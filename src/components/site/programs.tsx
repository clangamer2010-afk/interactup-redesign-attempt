import { useState } from "react";

import { GlowCard } from "@/components/ui/spotlight-card";
import { CATEGORIES, PROGRAMS, SITE_URL, type Category } from "@/lib/content";
import { cn } from "@/lib/utils";
import { ButtonLink, Eyebrow, Title } from "./bits";

const GLOW: Record<Category, "orange" | "blue" | "green" | "purple"> = {
  stage: "orange",
  career: "blue",
  build: "green",
  belong: "purple",
};

const LABEL = Object.fromEntries(CATEGORIES.map((c) => [c.id, c.label])) as Record<Category, string>;

export function Programs() {
  const [filter, setFilter] = useState<Category | "all">("all");
  const filters: { id: Category | "all"; label: string; count: number }[] = [
    { id: "all", label: "All", count: PROGRAMS.length },
    ...CATEGORIES.map((c) => ({ id: c.id, label: c.label, count: PROGRAMS.filter((p) => p.cat === c.id).length })),
  ];
  const shown = PROGRAMS.map((p, i) => ({ ...p, num: i + 1 })).filter((p) => filter === "all" || p.cat === filter);

  return (
    <section id="programs" aria-labelledby="programs-title" className="zone-dark bg-night py-20 text-paper sm:py-28">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Eyebrow className="text-signal">Thirteen verticals, one membership</Eyebrow>
            <Title id="programs-title" className="mt-4">
              Thirteen rooms. <em>Walk into any.</em>
            </Title>
          </div>
          <p className="text-lg leading-relaxed text-paper/75 lg:col-span-5">
            Speaking is where it starts. From there the community branches into careers, startups, theatre, social work
            and a monthly international meet.
          </p>
        </div>

        <div role="group" aria-label="Filter programs" className="mt-10 flex flex-wrap gap-2">
          {filters.map((f) => {
            const selected = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                aria-pressed={selected}
                onClick={() => setFilter(f.id)}
                className={cn(
                  "inline-flex h-11 items-center gap-2 rounded-full border px-5 text-[15px] font-medium transition-colors duration-200",
                  selected
                    ? "border-paper bg-paper text-ink"
                    : "border-paper/25 text-paper/80 hover:border-paper/60 hover:text-paper",
                )}
              >
                {f.label}
                <span className={cn("font-mono text-xs", selected ? "text-ink/70" : "text-paper/60")}>{f.count}</span>
              </button>
            );
          })}
        </div>

        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {shown.map((p) => {
            const Icon = p.icon;
            return (
              <li key={p.name}>
                {/* No transform or animation on this wrapper: the card tracks the pointer with
                    background-attachment: fixed, which a transformed ancestor would break.
                    touch-pan-y! keeps the page scrollable when a finger lands on a card.
                    The card's backdrop blur is switched off here: over this flat background it is
                    invisible, and thirteen of them cost about a quarter of the frame time. */}
                <GlowCard
                  customSize
                  glowColor={GLOW[p.cat]}
                  className="h-full min-h-[16.5rem] w-full touch-pan-y! p-5! [backdrop-filter:none]! [-webkit-backdrop-filter:none]!"
                >
                  <div className="relative z-10 flex items-start justify-between">
                    <span className="grid size-11 place-items-center rounded-xl bg-paper/10">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs text-paper/60">{String(p.num).padStart(2, "0")}</span>
                  </div>
                  <div className="relative z-10">
                    <p className="font-mono text-[11px] tracking-[0.16em] text-paper/65 uppercase">{LABEL[p.cat]}</p>
                    <h3 className="mt-2 font-display text-2xl leading-[1.05] font-bold tracking-tight">{p.name}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-paper/75">{p.body}</p>
                  </div>
                </GlowCard>
              </li>
            );
          })}

          {filter === "all" && (
            <li className="zone-signal flex min-h-[16.5rem] flex-col justify-between gap-8 rounded-2xl bg-signal p-6 text-ink lg:col-span-2 xl:col-span-3">
              <p className="max-w-xl font-display text-3xl leading-[1.02] font-extrabold tracking-[-0.03em] text-balance sm:text-4xl">
                All thirteen are free. Join once, then walk into whichever room you need this week.
              </p>
              <ButtonLink href={SITE_URL} className="self-start hover:bg-paper hover:text-ink">
                Join InteractUp
              </ButtonLink>
            </li>
          )}
        </ul>
      </div>
    </section>
  );
}
