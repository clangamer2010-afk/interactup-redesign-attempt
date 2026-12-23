import { useEffect, useState } from "react";
import { ArrowUpRight, Play, RotateCcw, Shuffle, Square } from "lucide-react";

import { BOOTH_CHECKS, BOOTH_FORMATS, BOOTH_MOTIONS, BOOTH_PROMPTS, BOOTH_URL } from "@/lib/content";
import { cn } from "@/lib/utils";
import { Eyebrow, Title } from "./bits";

type Phase = "idle" | "ready" | "live" | "done";

const SECONDS = 30;
const RING = 2 * Math.PI * 52;

export function Booth() {
  const [format, setFormat] = useState(0);
  const [topic, setTopic] = useState(0);
  const [phase, setPhase] = useState<Phase>("idle");
  const [count, setCount] = useState(3);
  const [elapsed, setElapsed] = useState(0);
  const [checks, setChecks] = useState<boolean[]>(BOOTH_CHECKS.map(() => false));

  const mode = BOOTH_FORMATS[format];
  const turncoat = mode.id === "turncoat";
  const pool = turncoat ? BOOTH_MOTIONS : BOOTH_PROMPTS;
  const text = pool[topic % pool.length];
  const flipped = turncoat && elapsed >= SECONDS / 2;

  // 3, 2, 1 before the clock starts.
  useEffect(() => {
    if (phase !== "ready") return;
    const t = window.setTimeout(() => {
      if (count <= 1) setPhase("live");
      else setCount((c) => c - 1);
    }, 700);
    return () => window.clearTimeout(t);
  }, [phase, count]);

  // The clock runs on real time, so a throttled tab can't stretch the thirty seconds.
  useEffect(() => {
    if (phase !== "live") return;
    const t0 = performance.now();
    let raf = 0;
    const tick = () => {
      const e = (performance.now() - t0) / 1000;
      if (e >= SECONDS) {
        setElapsed(SECONDS);
        setPhase("done");
        return;
      }
      setElapsed(e);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [phase]);

  const reset = () => {
    setPhase("idle");
    setElapsed(0);
  };
  const start = () => {
    setChecks(BOOTH_CHECKS.map(() => false));
    setElapsed(0);
    setCount(3);
    setPhase("ready");
  };
  const nextTopic = () => {
    setTopic((t) => t + 1);
    reset();
  };
  const pickFormat = (i: number) => {
    setFormat(i);
    setTopic(0);
    reset();
  };

  const busy = phase === "ready" || phase === "live";
  const remaining = Math.max(0, Math.ceil(SECONDS - elapsed));
  const dial = phase === "ready" ? count : phase === "idle" ? SECONDS : remaining;
  const status =
    phase === "ready"
      ? "Get ready."
      : phase === "live"
        ? flipped
          ? "Switch sides. Now argue against the motion."
          : "You are live. Start speaking."
        : phase === "done"
          ? "Time. Thirty seconds done."
          : "";

  return (
    <section id="booth" aria-labelledby="booth-title" className="zone-signal bg-signal py-20 text-ink sm:py-28">
      <div className="mx-auto grid max-w-[1400px] gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <Eyebrow>Practice booth</Eyebrow>
          <Title id="booth-title" className="mt-4">
            Thirty seconds. <em>Say something.</em>
          </Title>
          <p className="mt-6 max-w-md text-lg leading-relaxed">
            Stage fear shrinks every time you speak. Pick a format, take a topic and talk for thirty seconds. Out loud,
            right where you are.
          </p>

          <div role="radiogroup" aria-label="Speaking format" className="mt-8 grid gap-2">
            {BOOTH_FORMATS.map((f, i) => {
              const selected = i === format;
              return (
                <button
                  key={f.id}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => pickFormat(i)}
                  className={cn(
                    "rounded-2xl border px-5 py-4 text-left transition-colors duration-200",
                    selected ? "border-ink bg-ink text-paper" : "border-ink/30 hover:border-ink hover:bg-ink/10",
                  )}
                >
                  <span className="flex items-center justify-between gap-4">
                    <span className="font-display text-2xl font-extrabold tracking-tight">{f.name}</span>
                    <span
                      aria-hidden="true"
                      className={cn("size-3 rounded-full border-2", selected ? "border-signal bg-signal" : "border-ink/50")}
                    />
                  </span>
                  <span className={cn("mt-1 block text-sm leading-snug", selected ? "text-paper/75" : "text-ink/85")}>
                    {f.rule}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="zone-dark flex flex-col rounded-[2rem] bg-ink p-6 text-paper sm:p-10 lg:col-span-7">
          <div className="flex items-center justify-between font-mono text-xs tracking-[0.16em] uppercase">
            <span className="inline-flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className={cn("size-2.5 rounded-full", phase === "live" ? "animate-pulse bg-signal" : "bg-paper/30")}
              />
              {phase === "live" ? "On air" : phase === "ready" ? "Get ready" : phase === "done" ? "Time" : "Standby"}
            </span>
            <span className="text-paper/60">
              {mode.name} / {SECONDS} sec
            </span>
          </div>

          <div className="mt-8 grid flex-1 items-center gap-8 sm:grid-cols-[1fr_auto]">
            <div>
              <p className="font-mono text-[11px] tracking-[0.16em] text-paper/60 uppercase">
                {turncoat ? "The motion" : "Your topic"}
              </p>
              <p
                key={`${format}-${topic}`}
                className="mt-3 animate-rise font-display text-3xl leading-[1.05] font-extrabold tracking-[-0.03em] text-balance sm:text-[2.75rem]"
              >
                {text}
              </p>
              {turncoat && (
                <p className="mt-5 inline-flex items-center gap-3 text-sm">
                  <span className="text-paper/60">You argue</span>
                  <span
                    key={String(flipped)}
                    className={cn(
                      "animate-rise rounded-full px-3 py-1 font-mono text-xs font-medium tracking-[0.14em] uppercase",
                      flipped ? "bg-paper text-ink" : "bg-signal text-ink",
                    )}
                  >
                    {flipped ? "Against" : "For"}
                  </span>
                </p>
              )}
            </div>

            <div className="relative mx-auto size-44 sm:size-52" aria-hidden="true">
              <svg viewBox="0 0 120 120" className="size-full -rotate-90">
                <circle cx="60" cy="60" r="52" fill="none" strokeWidth="6" className="stroke-paper/15" />
                <circle
                  cx="60"
                  cy="60"
                  r="52"
                  fill="none"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeDasharray={RING}
                  strokeDashoffset={RING * (elapsed / SECONDS)}
                  className="stroke-signal"
                />
              </svg>
              <div className="absolute inset-0 grid place-items-center">
                <span className="font-display text-7xl font-extrabold tracking-[-0.05em] tabular-nums">{dial}</span>
              </div>
            </div>
          </div>

          {phase === "done" && (
            <fieldset className="mt-8 animate-rise rounded-2xl border border-paper/15 p-5">
              <legend className="px-2 font-mono text-[11px] tracking-[0.16em] text-paper/60 uppercase">
                Be honest with yourself
              </legend>
              <div className="grid gap-1">
                {BOOTH_CHECKS.map((c, i) => (
                  <label key={c} className="flex min-h-11 cursor-pointer items-center gap-3 text-[15px]">
                    <input
                      type="checkbox"
                      checked={checks[i]}
                      onChange={() => setChecks((s) => s.map((v, j) => (j === i ? !v : v)))}
                      className="size-5 shrink-0 accent-signal"
                    />
                    {c}
                  </label>
                ))}
              </div>
              <a
                href={BOOTH_URL}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex min-h-11 items-center gap-2 text-[15px] font-medium text-signal underline decoration-signal/40 underline-offset-4 hover:decoration-signal"
              >
                Get pace and filler-word feedback in the full Speaker Booth
                <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </fieldset>
          )}

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            {busy ? (
              <button
                type="button"
                onClick={reset}
                className="inline-flex h-14 items-center justify-center gap-2.5 rounded-full border border-paper/30 px-7 text-base font-medium transition-colors hover:border-paper hover:bg-paper/10"
              >
                <Square className="size-4 fill-current" aria-hidden="true" />
                Stop
              </button>
            ) : (
              <button
                type="button"
                onClick={start}
                className="inline-flex h-14 items-center justify-center gap-2.5 rounded-full bg-signal px-7 text-base font-medium text-ink transition-colors hover:bg-paper"
              >
                {phase === "done" ? (
                  <RotateCcw className="size-4" aria-hidden="true" />
                ) : (
                  <Play className="size-4 fill-current" aria-hidden="true" />
                )}
                {phase === "done" ? "Go again" : "Start speaking"}
              </button>
            )}
            <button
              type="button"
              onClick={nextTopic}
              className="inline-flex h-14 items-center justify-center gap-2.5 rounded-full border border-paper/30 px-7 text-base font-medium transition-colors hover:border-paper hover:bg-paper/10"
            >
              <Shuffle className="size-4" aria-hidden="true" />
              {turncoat ? "New motion" : "New topic"}
            </button>
          </div>

          <p className="mt-5 text-sm leading-relaxed text-paper/65">
            This is a prompt and a timer. Your microphone stays off and nothing is recorded.
          </p>
          <p aria-live="polite" className="sr-only">
            {status}
          </p>
        </div>
      </div>
    </section>
  );
}
