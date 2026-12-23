"use client";

import { useState } from "react";

import { EnquiryForm } from "@/components/enquiry-form";
import { TRACKS } from "@/content/site";
import { cn } from "@/lib/utils";

const REACH = ["One city", "2 to 5 cities", "6 or more cities", "Not sure yet"];
const WHEN = ["This month", "Next 3 months", "Later this year", "Just exploring"];

function Choice({ legend, options, value, onPick }: { legend: string; options: string[]; value: string[]; onPick: (v: string) => void }) {
  return (
    <fieldset>
      <legend className="firm text-xl">{legend}</legend>
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map((o) => {
          const on = value.includes(o);
          return (
            <button key={o} type="button" aria-pressed={on} onClick={() => onPick(o)} className={cn("min-h-11 rounded-[1.4rem_1.4rem_1.4rem_0.2rem] px-4 font-semibold", on ? "bg-gel text-white" : "bg-secondary hover:bg-white")}>
              {o}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

export function BriefBuilder({ track }: { track?: string }) {
  const [work, setWork] = useState<string[]>(() => [TRACKS.find((t) => t.id === track)?.name ?? TRACKS[0].name]);
  const [reach, setReach] = useState(REACH[1]);
  const [when, setWhen] = useState(WHEN[1]);
  const list = work.length ? new Intl.ListFormat("en", { type: "conjunction" }).format(TRACKS.filter((t) => work.includes(t.name)).map((t) => t.phrase)) : "something we haven't settled on";
  const place = reach === "Not sure yet" ? "in cities we'll decide together" : `in ${reach.toLowerCase()}`;
  const time = when === "Just exploring" ? "with no fixed date" : when === "Next 3 months" ? "in the next 3 months" : when.toLowerCase();

  return (
    <section id="brief" className="wrap py-20 md:py-28">
      <h2 className="loud text-[clamp(2.3rem,5.4vw,4.6rem)]">Build your brief.</h2>
      <div className="mt-12 grid gap-14 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
        <div className="space-y-9">
          <Choice legend="What do you need?" options={TRACKS.map((t) => t.name)} value={work} onPick={(v) => setWork((w) => (w.includes(v) ? w.filter((x) => x !== v) : [...w, v]))} />
          <Choice legend="How far should it reach?" options={REACH} value={[reach]} onPick={setReach} />
          <Choice legend="When?" options={WHEN} value={[when]} onPick={setWhen} />
        </div>
        <div>
          <p aria-live="polite" className="firm rounded-[2rem_2rem_2rem_0.4rem] bg-gel p-7 text-[clamp(1.4rem,2.3vw,2rem)] leading-[1.25] text-white md:p-9">
            We&apos;re looking for {list} {place}, {time}.
          </p>
          <div className="mt-9">
            <EnquiryForm kind="company" orgLabel="Company or brand" messageLabel="What would a good result look like?" submit="Send the brief" details={{ Work: work.join(", ") || "Undecided", Reach: reach, Timing: when }} />
          </div>
        </div>
      </div>
    </section>
  );
}
