"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";

import { EnquiryForm } from "@/components/enquiry-form";
import { CHAPTER, GAMES, INCLUDED, RATE } from "@/content/site";
import { cn } from "@/lib/utils";

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;
const KINDS = ["All", "Strategy", "Leadership", "Technical"] as const;

export function CollegePlanner() {
  const [students, setStudents] = useState(40);
  const [days, setDays] = useState(3);
  const [kind, setKind] = useState<(typeof KINDS)[number]>("All");
  const [picked, setPicked] = useState<string[]>([]);
  const [interest, setInterest] = useState<"Immersion" | "Chapter" | "Both">("Immersion");
  const [copied, setCopied] = useState(false);
  const total = students * days * RATE;

  const summary = [
    "InteractUp immersion, New Delhi",
    `${students} students for ${days} days`,
    `Starting estimate: ${inr(total)} (${inr(days * RATE)} per student)`,
    `Rate used: ${inr(RATE)} per student per day, as published by InteractUp`,
    `Includes: ${INCLUDED.join(", ").toLowerCase()}`,
    picked.length ? `Simulations we like: ${picked.join(", ")}` : "",
    "The final quote depends on accommodation, custom workshops and industry visits.",
  ].filter(Boolean).join("\n");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.prompt("Copy this summary", summary);
    }
  };

  const toggle = (name: string) => setPicked((p) => (p.includes(name) ? p.filter((x) => x !== name) : [...p, name]));

  const details: Record<string, string> = { Interest: interest };
  if (interest !== "Chapter") {
    details.Cohort = `${students} students, ${days} days`;
    details.Estimate = inr(total);
    if (picked.length) details.Simulations = picked.join(", ").slice(0, 400);
  }

  return (
    <>
      <section id="estimate" className="on-gel bg-gel text-white">
        <div className="wrap grid gap-14 py-16 md:py-24 lg:grid-cols-[1fr_1.25fr] lg:items-end">
          <div className="grid gap-9">
            <h2 className="firm text-3xl">What would a cohort cost?</h2>
            <label className="block">
              <span className="flex items-baseline justify-between text-lg font-semibold">Students <output className="loud text-4xl tabular-nums">{students}</output></span>
              <input type="range" min={20} max={200} step={5} value={students} onChange={(e) => setStudents(+e.target.value)} className="mt-2 accent-white!" />
            </label>
            <fieldset>
              <legend className="flex w-full items-baseline justify-between text-lg font-semibold">Days <span className="loud text-4xl tabular-nums">{days}</span></legend>
              <div className="mt-3 grid grid-cols-6 gap-1.5">
                {[2, 3, 4, 5, 6, 7].map((d) => (
                  <button key={d} type="button" aria-pressed={d === days} aria-label={`${d} days`} onClick={() => setDays(d)} className={cn("h-12 rounded-lg font-semibold transition-colors", d <= days ? "bg-white text-foreground" : "bg-black/20 hover:bg-black/35")}>
                    {d}
                  </button>
                ))}
              </div>
              <p className="mt-3 min-h-[3.2rem] text-base">
                {days === 2 ? "The two-day core programme: market challenge, simulations and workshops." : "The two-day core, plus industry visits, technical sprints and more of Delhi."}
              </p>
            </fieldset>
          </div>
          <div>
            <p aria-live="polite">
              <span className="text-lg">Starting from</span>
              <span className="loud mt-1 block text-[clamp(3.2rem,8.6vw,8rem)] leading-[0.9] tabular-nums">{inr(total)}</span>
            </p>
            <p className="mt-5 max-w-[34rem] text-lg">
              {inr(days * RATE)} per student, at InteractUp&apos;s published rate of {inr(RATE)} a day. The final quote depends on accommodation, custom workshops and industry visits.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#propose" onClick={() => setInterest("Immersion")} className="bubble bubble-paper">Request this cohort</a>
              <button type="button" onClick={copy} className="bubble bubble-line">
                {copied ? <Check aria-hidden className="size-5" /> : <Copy aria-hidden className="size-5" />}
                {copied ? "Summary copied" : "Copy for my HOD"}
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap grid gap-10 py-20 md:py-28 lg:grid-cols-[1fr_1.6fr]">
        <h2 className="loud text-[clamp(2.1rem,4.4vw,3.6rem)]">All of this is in the price.</h2>
        <ul className="grid content-start gap-x-10 text-xl sm:grid-cols-2">
          {INCLUDED.map((x) => (
            <li key={x} className="flex items-center gap-3 border-b border-foreground/25 py-4"><Check aria-hidden className="size-5 shrink-0 text-gel" />{x}</li>
          ))}
        </ul>
      </section>

      <section id="games" className="wrap pb-20 md:pb-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 className="loud text-[clamp(2.1rem,4.4vw,3.6rem)]">Pick the simulations.</h2>
            <p className="mt-4 max-w-[36rem] text-lg">Choose the ones that suit your department. They&apos;ll be added to your request.</p>
          </div>
          <div role="group" aria-label="Filter simulations" className="flex flex-wrap gap-1.5">
            {KINDS.map((k) => (
              <button key={k} type="button" aria-pressed={k === kind} onClick={() => setKind(k)} className={cn("min-h-11 rounded-full px-4 font-semibold", k === kind ? "bg-foreground text-white" : "bg-secondary hover:bg-white")}>{k}</button>
            ))}
          </div>
        </div>
        <ul className="mt-10 border-b border-foreground/80">
          {GAMES.filter((g) => kind === "All" || g.kind === kind).map((g) => {
            const on = picked.includes(g.name);
            return (
              <li key={g.name} className="border-t border-foreground/80">
                <button type="button" aria-pressed={on} onClick={() => toggle(g.name)} className="group -mx-4 grid w-[calc(100%+2rem)] grid-cols-[1fr_auto] items-center gap-x-8 gap-y-1.5 rounded-lg px-4 py-5 text-left hover:bg-card md:grid-cols-[1fr_1.7fr_12rem_auto]">
                  <span className="firm text-xl">{g.name}</span>
                  <span className="order-3 col-span-2 md:order-none md:col-span-1">{g.body}</span>
                  <span className="order-4 col-span-2 text-base text-muted-foreground md:order-none md:col-span-1">{g.fit}</span>
                  <span className={cn("grid size-9 place-items-center rounded-full border-2", on ? "border-gel bg-gel text-white" : "border-input group-hover:border-foreground")}>{on && <Check aria-hidden className="size-5" />}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="on-stage bg-stage text-white">
        <div className="wrap grid gap-12 py-20 md:py-28 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <h2 className="loud text-[clamp(2.1rem,4.4vw,3.6rem)]">Or stay all year.</h2>
            <p className="mt-4 max-w-[28rem] text-lg text-white/80">An official chapter gives your campus a standing place in the network.</p>
          </div>
          <dl className="grid gap-x-12 gap-y-9 sm:grid-cols-2">
            {CHAPTER.map((c) => (
              <div key={c.name}><dt className="firm text-2xl">{c.name}</dt><dd className="mt-1.5 text-white/80">{c.body}</dd></div>
            ))}
          </dl>
        </div>
      </section>

      <section id="propose" className="wrap grid gap-12 py-20 md:py-28 lg:grid-cols-[1fr_1.6fr]">
        <div>
          <h2 className="loud text-[clamp(2.1rem,4.4vw,3.6rem)]">Start the conversation.</h2>
          <div role="group" aria-label="What are you interested in?" className="mt-7 flex flex-wrap gap-2">
            {(["Immersion", "Chapter", "Both"] as const).map((x) => (
              <button key={x} type="button" aria-pressed={x === interest} onClick={() => setInterest(x)} className={cn("min-h-11 rounded-[1.4rem_1.4rem_1.4rem_0.2rem] px-4 font-semibold", x === interest ? "bg-gel text-white" : "bg-secondary hover:bg-white")}>{x}</button>
            ))}
          </div>
          <dl className="mt-8 max-w-[26rem] space-y-3">
            {Object.entries(details).map(([k, v]) => (
              <div key={k} className="grid grid-cols-[7rem_1fr] gap-3"><dt className="text-muted-foreground">{k}</dt><dd className="font-semibold">{v}</dd></div>
            ))}
          </dl>
        </div>
        <EnquiryForm kind="college" orgLabel="College or university" messageLabel="Department, dates or anything else" submit="Send to InteractUp" details={details} />
      </section>
    </>
  );
}
