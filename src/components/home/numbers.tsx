"use client";

import Link from "next/link";
import { useState } from "react";

import { WARP_CAROUSEL_CARDS as BASE, WarpCarousel, type WarpCard } from "@/components/ui/warp-carousel";

// The component's own mesh artwork, carrying figures InteractUp publishes.
const CARDS: WarpCard[] = [
  { ...BASE[3], title: "Members\nacross India", value: "6k", unit: "+", footer: "As published by InteractUp" },
  { ...BASE[0], title: "Cost of joining\nthe community", value: "₹0", unit: undefined, footer: "Free for everyone", labels: ["Free", "Paid"] },
  { ...BASE[2], title: "Campuses\nreached", value: "45", unit: "+", footer: "As published by InteractUp" },
  { ...BASE[1], title: "Your first turn\nin the booth", value: "30", unit: "s", footer: "Any time, no sign-up", labels: ["Booth", "in", "out"] },
];
const NOTES = [
  { text: "Engineers, doctors in training, lawyers, managers, artists. The mix is the point.", link: "See the groups", href: "/explore" },
  { text: "One programme is paid, and it says so. The speaking practice never is.", link: "Check what's free", href: "/#questions" },
  { text: "Chapters bring competitions, internships and live projects to students where they already are.", link: "Start one at yours", href: "/colleges#propose" },
  { text: "Long enough to feel it. Short enough to do again.", link: "Take a turn", href: "/booth" },
];
const FONT = '"Archivo Variable", "Helvetica Neue", Arial, sans-serif';

export function Numbers() {
  const [i, setI] = useState(0);
  return (
    <section className="overflow-hidden pt-20 md:pt-28">
      <div className="wrap">
        <h2 className="loud max-w-[15ch] text-[clamp(2.3rem,5.4vw,4.6rem)]">You won&apos;t be the only nervous one.</h2>
      </div>
      <WarpCarousel
        cards={CARDS}
        step={1}
        interval={5}
        background="#e9e9eb"
        font={FONT}
        onIndexChange={setI}
        ariaLabel="InteractUp in numbers. Use the arrow keys to turn."
        style={{
          height: "clamp(440px, 56vw, 660px)",
          // on phones the ring is wider than the screen, so the front card stays readable
          width: "max(100%, 660px)",
          marginLeft: "calc((100% - max(100%, 660px)) / 2)",
          maskImage: "linear-gradient(transparent, #000 28px, #000 calc(100% - 28px), transparent)",
        }}
      />
      <div className="wrap pb-20 text-center md:pb-28">
        <p key={i} className="pop mx-auto min-h-[5.5rem] max-w-[34rem] text-xl">
          {NOTES[i].text}{" "}
          <Link href={NOTES[i].href} className="link font-semibold">{NOTES[i].link}</Link>
        </p>
      </div>
    </section>
  );
}
