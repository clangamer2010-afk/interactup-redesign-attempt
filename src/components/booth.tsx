"use client";

import { Keyboard, Mic, RotateCcw, Shuffle, Square } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

import { saveRun } from "@/app/actions";
import { LINKS, PROMPTS } from "@/content/site";
import { createRecognition, diagnose, FILLER_RE, transcriptOf, type Recognition, type Report } from "@/lib/speech";
import { cn } from "@/lib/utils";

const LENGTH = 30;
type Phase = "ready" | "count" | "live" | "done";
type Mode = "speak" | "type";

export function Booth({ start }: { start: number }) {
  const [topic, setTopic] = useState(start);
  const [phase, setPhase] = useState<Phase>("ready");
  const [mode, setMode] = useState<Mode>("speak");
  const [count, setCount] = useState(3);
  const [left, setLeft] = useState(LENGTH);
  const [words, setWords] = useState("");
  const [notice, setNotice] = useState("");
  const [report, setReport] = useState<Report | null>(null);
  const [heard, setHeard] = useState(true);
  const [playback, setPlayback] = useState("");
  const [nick, setNick] = useState("");
  const [saved, setSaved] = useState<"" | "saving" | "yes">("");
  const [saveError, setSaveError] = useState("");

  const promptEl = useRef<HTMLParagraphElement>(null);
  const area = useRef<HTMLTextAreaElement>(null);
  const resultEl = useRef<HTMLHeadingElement>(null);
  const text = useRef("");
  const stream = useRef<MediaStream | null>(null);
  const audio = useRef<AudioContext | null>(null);
  const recorder = useRef<MediaRecorder | null>(null);
  const recognition = useRef<Recognition | null>(null);
  const live = useRef(false);
  const attempt = useRef(0);
  const voice = useRef({ on: 0, total: 0 });
  const t0 = useRef(0);

  const release = useCallback(() => {
    live.current = false;
    recognition.current?.stop();
    recognition.current = null;
    if (recorder.current?.state === "recording") recorder.current.stop();
    stream.current?.getTracks().forEach((t) => t.stop());
    stream.current = null;
    void audio.current?.close();
    audio.current = null;
    promptEl.current?.style.removeProperty("--vol");
  }, []);

  useEffect(
    () => () => {
      attempt.current++;
      release();
    },
    [release],
  );
  useEffect(() => () => void (playback && URL.revokeObjectURL(playback)), [playback]);

  const finish = useCallback(
    (m: Mode) => {
      if (!live.current) return;
      const seconds = Math.min(LENGTH, (performance.now() - t0.current) / 1000);
      release();
      const share = m === "speak" ? voice.current.on / Math.max(1, voice.current.total) : null;
      setHeard(m === "type" || text.current.trim().length > 0);
      setReport(diagnose(text.current, seconds, share));
      setPhase("done");
      requestAnimationFrame(() => resultEl.current?.focus());
    },
    [release],
  );

  /** The topic grows wider and heavier as you get louder. */
  const listenToLevel = (s: MediaStream) => {
    const ctx = new AudioContext();
    const analyser = ctx.createAnalyser();
    analyser.fftSize = 1024;
    ctx.createMediaStreamSource(s).connect(analyser);
    audio.current = ctx;
    const buf = new Float32Array(analyser.fftSize);
    let smooth = 0;
    const loop = () => {
      if (audio.current !== ctx) return;
      analyser.getFloatTimeDomainData(buf);
      let sum = 0;
      for (const v of buf) sum += v * v;
      const rms = Math.sqrt(sum / buf.length);
      smooth += (Math.min(1, rms * 9) - smooth) * 0.22;
      promptEl.current?.style.setProperty("--vol", smooth.toFixed(3));
      if (live.current) {
        voice.current.total++;
        if (rms > 0.012) voice.current.on++;
      }
      requestAnimationFrame(loop);
    };
    loop();
  };

  const begin = async (m: Mode) => {
    const mine = ++attempt.current;
    setMode(m);
    setNotice("");
    setWords("");
    setReport(null);
    setSaved("");
    setSaveError("");
    setPlayback("");
    text.current = "";
    voice.current = { on: 0, total: 0 };

    if (m === "speak") {
      try {
        const s = await navigator.mediaDevices.getUserMedia({ audio: true });
        if (attempt.current !== mine) return s.getTracks().forEach((t) => t.stop());
        stream.current = s;
        listenToLevel(s);
      } catch {
        setNotice("We couldn't reach a microphone. Allow it in your browser's address bar, or type your answer instead.");
        return;
      }
    }

    setPhase("count");
    for (let n = 3; n > 0; n--) {
      setCount(n);
      await new Promise((r) => setTimeout(r, 700));
      if (attempt.current !== mine) return;
    }

    t0.current = performance.now();
    live.current = true;
    setLeft(LENGTH);
    setPhase("live");

    if (m === "type") {
      requestAnimationFrame(() => area.current?.focus());
      return;
    }
    const s = stream.current!;
    if (typeof MediaRecorder !== "undefined") {
      const chunks: Blob[] = [];
      const r = new MediaRecorder(s);
      r.ondataavailable = (e) => void chunks.push(e.data);
      r.onstop = () => chunks.length && attempt.current === mine && setPlayback(URL.createObjectURL(new Blob(chunks, { type: r.mimeType })));
      r.start();
      recorder.current = r;
    }
    const rec = createRecognition();
    if (rec) {
      let before = "";
      rec.continuous = true;
      rec.onresult = (e) => {
        text.current = `${before} ${transcriptOf(e)}`.trim();
        setWords(text.current);
      };
      // some browsers stop at the first pause, so pick the thread back up while time is left
      rec.onend = () => {
        if (!live.current) return;
        before = text.current;
        try {
          rec.start();
        } catch {
          // already restarting
        }
      };
      rec.onerror = () => {
        rec.onend = null;
      };
      rec.start();
      recognition.current = rec;
    }
  };

  useEffect(() => {
    if (phase !== "live") return;
    const id = setInterval(() => {
      const rest = LENGTH - (performance.now() - t0.current) / 1000;
      setLeft(Math.max(0, Math.ceil(rest)));
      if (rest <= 0) finish(mode);
    }, 100);
    return () => clearInterval(id);
  }, [phase, mode, finish]);

  const cancel = () => {
    attempt.current++;
    release();
    setPhase("ready");
  };

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!report) return;
    setSaved("saving");
    setSaveError("");
    const { score, wpm, fillers } = report;
    const res = await saveRun({ nickname: nick, prompt: PROMPTS[topic], mode, score, wpm: Math.min(wpm, 400), fillers });
    if (res.ok) setSaved("yes");
    else {
      setSaved("");
      setSaveError(res.error);
    }
  };

  const onAir = phase === "live" || phase === "count";

  return (
    <section className={cn("transition-colors duration-500", onAir ? "on-gel bg-gel text-white" : "")}>
      <div className="wrap grid min-h-[calc(100svh-4.5rem)] content-between gap-10 pb-12 pt-8 md:pt-12">
        <div className="flex min-h-20 items-start justify-between gap-6">
          <h1 className={cn("max-w-[34rem]", onAir ? "text-lg font-semibold" : "text-xl leading-normal")}>
            {phase === "live" ? (mode === "speak" ? "You're on. Keep going until the clock runs out." : "Write it as you'd say it.") : phase === "count" ? "Breathe in." : phase === "done" ? "Your topic was" : <><strong>The speaker booth.</strong> One topic, 30 seconds, nobody watching. You&apos;ll see your pace, your filler words and how much of the time you used.</>}
          </h1>
          {onAir && (
            <p role="timer" aria-label={phase === "live" ? `${left} seconds left` : "Starting"} className="loud text-[clamp(4rem,11vw,9rem)] leading-[0.8] tabular-nums">
              {phase === "count" ? count : left}
            </p>
          )}
        </div>

        <p
          ref={promptEl}
          aria-live="polite"
          className={cn("max-w-[17ch]", phase === "done" ? "firm max-w-none text-[clamp(1.5rem,3vw,2.4rem)]" : "text-[clamp(2.6rem,8vw,7.6rem)] leading-[0.98] tracking-[-0.035em]")}
          style={phase === "done" ? undefined : onAir && mode === "speak" ? { fontWeight: "calc(250 + var(--vol, 0) * 650)", fontStretch: "calc(66% + var(--vol, 0) * 59%)" } : { fontWeight: 800, fontStretch: "118%" }}
        >
          {PROMPTS[topic]}
        </p>

        {phase === "ready" && (
          <div>
            <div className="flex flex-wrap gap-3">
              <button type="button" onClick={() => begin("speak")} className="bubble bubble-gel"><Mic aria-hidden className="size-5" />Start speaking</button>
              <button type="button" onClick={() => begin("type")} className="bubble bubble-line"><Keyboard aria-hidden className="size-5" />Type instead</button>
              <button type="button" onClick={() => setTopic((t) => (t + 1) % PROMPTS.length)} className="bubble"><Shuffle aria-hidden className="size-5" />Another topic</button>
            </div>
            {notice && <p role="alert" className="mt-5 max-w-[38rem] font-semibold text-destructive">{notice}</p>}
            <p className="mt-6 max-w-[42rem] text-base text-muted-foreground">
              Your recording stays in this tab and is never sent to InteractUp. Some browsers use their own online service to turn speech into words.
            </p>
          </div>
        )}

        {onAir && (
          <div className="min-h-36">
            {phase === "live" && mode === "type" ? (
              <textarea
                ref={area}
                aria-label="Your answer"
                value={words}
                onChange={(e) => {
                  setWords(e.target.value);
                  text.current = e.target.value;
                }}
                rows={4}
                className="field mb-4 text-lg"
              />
            ) : (
              <p className="mb-4 line-clamp-3 min-h-[5rem] max-w-[52rem] text-lg">{words}</p>
            )}
            <button type="button" onClick={phase === "live" ? () => finish(mode) : cancel} className="bubble bubble-paper">
              <Square aria-hidden className="size-4 fill-current" />
              {phase === "live" ? "I'm done" : "Cancel"}
            </button>
          </div>
        )}

        {phase === "done" && report && (
          <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr]">
            <div>
              <h2 ref={resultEl} tabIndex={-1} className="outline-none">
                <span className="loud block text-[clamp(7rem,19vw,15rem)] leading-[0.8] text-gel">{report.score}</span>
                <span className="mt-5 block text-xl font-semibold">out of 100</span>
              </h2>
              {!heard && (
                <p className="mt-5 max-w-[26rem]">
                  This browser didn&apos;t turn your speech into words, so only your voice time counts. Chrome and Edge usually can, or you can type your answer.
                </p>
              )}
              <div className="mt-8 flex flex-wrap gap-3">
                <button type="button" onClick={() => begin(mode)} className="bubble bubble-gel"><RotateCcw aria-hidden className="size-5" />Same topic again</button>
                <button type="button" onClick={() => { setTopic((t) => (t + 1) % PROMPTS.length); setPhase("ready"); }} className="bubble bubble-line"><Shuffle aria-hidden className="size-5" />New topic</button>
              </div>
            </div>
            <div>
              <dl className="border-b border-foreground/80">
                {report.parts.map((p) => (
                  <div key={p.label} className="grid grid-cols-[1fr_auto] gap-x-6 border-t border-foreground/80 py-4">
                    <dt className="firm text-xl">{p.label}</dt>
                    <dd className="firm text-xl tabular-nums">{p.got} / {p.of}</dd>
                    <dd className="col-span-2">{p.tip}</dd>
                  </div>
                ))}
              </dl>
              {words && (
                <p className="mt-6 rounded-[1.5rem_1.5rem_1.5rem_0.3rem] bg-card p-5 text-lg">
                  {words.split(FILLER_RE).map((bit, i) => (i % 2 ? <mark key={i} className="rounded bg-gel px-1 text-white">{bit}</mark> : bit))}
                </p>
              )}
              {playback && <audio controls src={playback} className="mt-5 w-full" aria-label="Listen back to your turn" />}
              {saved === "yes" ? (
                <p role="status" className="mt-7 text-lg font-semibold">
                  Added below. Take it to the group next: <a href={LINKS.boothGroup} target="_blank" rel="noreferrer" className="link">open the booth chat on WhatsApp</a>.
                </p>
              ) : (
                <form onSubmit={save} className="mt-7">
                  <label htmlFor="nick" className="font-semibold">Share your score on this page</label>
                  <div className="mt-2 flex flex-wrap gap-3">
                    <input id="nick" value={nick} onChange={(e) => setNick(e.target.value)} maxLength={24} minLength={2} required placeholder="Nickname" autoComplete="nickname" className="field max-w-60 flex-1" />
                    <button disabled={saved === "saving"} className="bubble bubble-ink min-h-12 py-2">{saved === "saving" ? "Adding…" : "Add my score"}</button>
                  </div>
                  {saveError && <p role="alert" className="mt-3 font-semibold text-destructive">{saveError}</p>}
                </form>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
