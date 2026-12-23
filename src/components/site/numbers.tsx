import { useState } from "react";

import { WARP_CAROUSEL_CARDS, WarpCarousel, type WarpCard } from "@/components/ui/warp-carousel";
import { STATS } from "@/lib/content";
import { cn } from "@/lib/utils";
import { Eyebrow, Title } from "./bits";

// The carousel's own four mesh gradients, carrying InteractUp's numbers. Same order as STATS.
const [blue, violet, citrus, crimson] = WARP_CAROUSEL_CARDS;
const CARDS: WarpCard[] = [
  { ...citrus, title: "Community\nmembers", value: "6K", unit: "+", footer: "Students, pros and founders" },
  { ...violet, title: "Campus\nchapters", value: "45", unit: "+", footer: "Reach across India", labels: ["Pan-India"] },
  { ...blue, title: "Free for\nevery member", value: "100", unit: "%", footer: "No fee to join", labels: ["Paid", "Free"] },
  { ...crimson, title: "Community\nverticals", value: "13", footer: "One membership" },
];

export function Numbers() {
  const [index, setIndex] = useState(0);

  return (
    <section id="numbers" aria-labelledby="numbers-title" className="pb-20 sm:pb-28">
      <div className="mx-auto grid max-w-[1400px] gap-6 px-5 sm:px-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <Eyebrow className="text-signal-deep">The community so far</Eyebrow>
          <Title id="numbers-title" className="mt-4">
            Six thousand voices. <em>And counting.</em>
          </Title>
        </div>
        <p className="text-lg leading-relaxed text-ink/80 lg:col-span-5">
          Drag the cards, use the arrow keys, or pick a number below to bring it to the front.
        </p>
      </div>

      {/* The stage is kept at least 640px wide so the cards stay readable on phones; the lens flare simply runs off the sides. */}
      <div className="relative mt-12 h-[440px] overflow-hidden border-y border-ink/10 sm:h-[520px] lg:h-[600px]">
        <div className="absolute inset-y-0 left-1/2 w-full min-w-[640px] -translate-x-1/2">
          <WarpCarousel
            cards={CARDS}
            index={index}
            onIndexChange={setIndex}
            step={1}
            interval={4.5}
            background="#efece4"
            ariaLabel="InteractUp in numbers"
            className="focus-visible:outline-2! focus-visible:-outline-offset-4! focus-visible:outline-signal-deep!"
            style={{ aspectRatio: "auto" }}
          />
        </div>
      </div>

      <ul className="mx-auto mt-10 grid max-w-[1400px] grid-cols-2 gap-x-5 gap-y-8 px-5 sm:px-8 lg:grid-cols-4 lg:gap-x-8">
        {STATS.map((s, i) => {
          const selected = i === index;
          return (
            <li key={s.label}>
              <button
                type="button"
                aria-pressed={selected}
                onClick={() => setIndex(i)}
                className={cn(
                  "block w-full border-t-2 pt-4 text-left transition-colors duration-300",
                  selected ? "border-signal" : "border-ink/15 hover:border-ink/50",
                )}
              >
                <span className="block font-display text-5xl leading-none font-extrabold tracking-[-0.04em] sm:text-6xl lg:text-7xl">
                  {s.value}
                </span>
                <span className="mt-3 block text-base font-semibold">{s.label}</span>
                <span className="mt-1 block text-sm leading-snug text-ink/70">{s.note}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
