import { useRef, useState } from "react";
import { Check } from "lucide-react";

import { AUDIENCES } from "@/lib/content";
import { cn } from "@/lib/utils";
import { ButtonLink, Eyebrow, Title } from "./bits";

export function Audiences() {
  const [index, setIndex] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const current = AUDIENCES[index];
  const Icon = current.icon;

  const onKeyDown = (e: React.KeyboardEvent) => {
    const step = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (index + step + AUDIENCES.length) % AUDIENCES.length;
    setIndex(next);
    tabs.current[next]?.focus();
  };

  return (
    <section id="pathways" aria-labelledby="pathways-title" className="py-20 sm:py-28">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Eyebrow className="text-signal-deep">Development &amp; happiness</Eyebrow>
            <Title id="pathways-title" className="mt-4">
              Five doors. <em>One stage.</em>
            </Title>
          </div>
          <p className="text-lg leading-relaxed text-ink/80 lg:col-span-5">
            Dedicated pathways built to accelerate career readiness, real-world execution and authentic growth for every
            member. Tell us who you are and we&rsquo;ll show you your way in.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-12 lg:gap-8">
          <div
            role="tablist"
            aria-label="Who are you?"
            aria-orientation="vertical"
            onKeyDown={onKeyDown}
            className="flex flex-wrap gap-2 lg:col-span-4 lg:flex-col lg:flex-nowrap lg:gap-0"
          >
            {AUDIENCES.map((a, i) => {
              const selected = i === index;
              return (
                <button
                  key={a.id}
                  ref={(el) => {
                    tabs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`tab-${a.id}`}
                  aria-selected={selected}
                  aria-controls="pathway-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setIndex(i)}
                  className={cn(
                    "group flex h-11 items-center gap-3 rounded-full border px-5 text-[15px] font-medium transition-colors duration-200",
                    "lg:h-auto lg:w-full lg:justify-between lg:rounded-none lg:border-0 lg:border-t lg:border-ink/15 lg:px-1 lg:py-5 lg:last:border-b",
                    selected
                      ? "border-ink bg-ink text-paper lg:bg-transparent lg:text-ink"
                      : "border-ink/20 text-ink/75 hover:border-ink/50 hover:text-ink lg:text-ink/45 lg:hover:text-ink",
                  )}
                >
                  <span className="lg:font-display lg:text-4xl lg:font-extrabold lg:tracking-tight">{a.label}</span>
                  <span
                    aria-hidden="true"
                    className={cn(
                      "hidden font-mono text-xs lg:inline-flex lg:items-center lg:gap-2",
                      selected ? "text-signal-deep" : "text-ink/45",
                    )}
                  >
                    {selected && <span className="size-2 rounded-full bg-signal" />}0{i + 1}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            key={current.id}
            role="tabpanel"
            id="pathway-panel"
            aria-labelledby={`tab-${current.id}`}
            className="zone-dark animate-rise rounded-[2rem] bg-ink p-6 text-paper sm:p-10 lg:col-span-8 lg:min-h-[30rem]"
          >
            <div className="flex items-center justify-between">
              <span className="grid size-12 place-items-center rounded-2xl bg-signal text-ink">
                <Icon className="size-6" aria-hidden="true" />
              </span>
              <span className="font-mono text-xs tracking-[0.16em] text-paper/60 uppercase">
                For {current.label.toLowerCase()}
              </span>
            </div>
            <h3 className="mt-8 max-w-2xl font-display text-3xl leading-[1.02] font-extrabold tracking-[-0.03em] text-balance sm:text-5xl">
              {current.title}
            </h3>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-paper/75 sm:text-lg">{current.blurb}</p>
            <ul className="mt-8 grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {current.items.map((item) => (
                <li key={item} className="flex items-start gap-3 border-t border-paper/15 pt-3 text-[15px] leading-snug">
                  <Check className="mt-0.5 size-4 shrink-0 text-signal" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <ButtonLink href={current.cta.href} variant="signal" className="mt-10 w-full sm:w-auto">
              {current.cta.label}
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
