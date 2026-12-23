"use client";

import { Mic, Shuffle } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { PROMPTS } from "@/content/site";

export function BoothTeaser() {
  const [n, setN] = useState(3);
  return (
    <section className="on-gel bg-gel text-white" aria-label="Speaker booth">
      <div className="wrap grid min-h-[34rem] content-between gap-12 py-14 md:min-h-[42rem] md:py-20">
        <p className="max-w-[30rem] text-xl leading-normal">
          The speaker booth gives you a topic and half a minute. Nobody is watching, and nothing you say reaches us.
        </p>
        <p key={n} aria-live="polite" className="loud speak-up max-w-[17ch] text-[clamp(2.5rem,7.6vw,7rem)]">{PROMPTS[n]}</p>
        <div className="flex flex-wrap gap-3">
          <Link href={`/booth?topic=${n}`} className="bubble bubble-paper">
            <Mic aria-hidden className="size-5" />
            Answer in 30 seconds
          </Link>
          <button type="button" onClick={() => setN((v) => (v + 1) % PROMPTS.length)} className="bubble bubble-line">
            <Shuffle aria-hidden className="size-5" />
            Another topic
          </button>
        </div>
      </div>
    </section>
  );
}
