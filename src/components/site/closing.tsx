import { useState } from "react";
import { Plus } from "lucide-react";

import { COLLEGE_BENEFITS, FAQS, NAV, PARTNER_OFFERS, SITE_URL } from "@/lib/content";
import { cn } from "@/lib/utils";
import { ButtonLink, Eyebrow, LogoMark, Title } from "./bits";

export function Colleges() {
  return (
    <section id="colleges" aria-labelledby="colleges-title" className="py-20 sm:py-28">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <Eyebrow className="text-signal-deep">College &amp; university partnerships</Eyebrow>
            <Title id="colleges-title" className="mt-4">
              Launch an official chapter <em>on your campus.</em>
            </Title>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-ink/80">
              Partner with our National Committees to bring verified campus visibility, student-support R&amp;D, live
              industry projects, curated internships and international delegation pathways to students across every
              academic stream.
            </p>
            <ButtonLink href={SITE_URL} className="mt-8 w-full sm:w-auto">
              Start a college chapter
            </ButtonLink>
          </div>
        </div>

        <ol className="lg:col-span-7">
          {COLLEGE_BENEFITS.map((b, i) => (
            <li
              key={b.title}
              className="grid gap-x-6 gap-y-2 border-t border-ink/15 py-7 last:border-b sm:grid-cols-[3.5rem_1fr]"
            >
              <span aria-hidden="true" className="font-display text-4xl leading-none font-extrabold tracking-[-0.04em] text-signal-strong">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <p className="font-mono text-[11px] tracking-[0.16em] text-ink/65 uppercase">{b.tag}</p>
                <h3 className="mt-1.5 font-display text-2xl leading-tight font-bold tracking-tight sm:text-3xl">{b.title}</h3>
                <p className="mt-2 max-w-xl text-base leading-relaxed text-ink/80">{b.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Partners() {
  return (
    <section id="partners" aria-labelledby="partners-title" className="px-3 sm:px-5">
      <div className="zone-dark mx-auto max-w-[1500px] rounded-[2rem] bg-ink px-5 py-16 text-paper sm:px-10 sm:py-20 lg:px-14">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Eyebrow className="text-signal">Companies, brands &amp; partners</Eyebrow>
            <Title id="partners-title" className="mt-4">
              Need real people <em>in real cities?</em>
            </Title>
          </div>
          <p className="text-lg leading-relaxed text-paper/75 lg:col-span-4">
            Companies collaborate with InteractUp on national events, youth engagement, market research and Pan-India
            live audits.
          </p>
        </div>

        <ul className="mt-12 grid gap-px overflow-hidden rounded-2xl bg-paper/15 sm:grid-cols-2 lg:grid-cols-4">
          {PARTNER_OFFERS.map((o) => {
            const Icon = o.icon;
            return (
              <li key={o.title} className="flex flex-col gap-10 bg-ink p-6 transition-colors duration-300 hover:bg-night">
                <Icon className="size-7 text-signal" aria-hidden="true" />
                <div>
                  <h3 className="font-display text-2xl leading-tight font-bold tracking-tight">{o.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-paper/75">{o.body}</p>
                </div>
              </li>
            );
          })}
        </ul>

        <ButtonLink href={SITE_URL} variant="signal" className="mt-10 w-full sm:w-auto">
          Talk to InteractUp about partnering
        </ButtonLink>
      </div>
    </section>
  );
}

export function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" aria-labelledby="faq-title" className="py-20 sm:py-28">
      <div className="mx-auto grid max-w-[1400px] gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <Eyebrow className="text-signal-deep">Before you step up</Eyebrow>
          <Title id="faq-title" className="mt-4">
            Questions, <em>answered out loud.</em>
          </Title>
        </div>
        <div className="lg:col-span-7">
          {FAQS.map((f, i) => {
            const expanded = open === i;
            return (
              <div key={f.q} className="border-t border-ink/15 last:border-b">
                <h3>
                  <button
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={`faq-${i}`}
                    onClick={() => setOpen(expanded ? -1 : i)}
                    className="flex w-full items-start justify-between gap-6 py-6 text-left font-display text-xl leading-snug font-bold tracking-tight sm:text-2xl"
                  >
                    {f.q}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "mt-0.5 grid size-9 shrink-0 place-items-center rounded-full border transition-all duration-300",
                        expanded ? "rotate-45 border-signal bg-signal" : "border-ink/25",
                      )}
                    >
                      <Plus className="size-4" />
                    </span>
                  </button>
                </h3>
                <div
                  id={`faq-${i}`}
                  inert={!expanded}
                  className={cn(
                    "grid transition-[grid-template-rows] duration-300 ease-out",
                    expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-2xl pb-7 text-base leading-relaxed text-ink/80 sm:text-lg">{f.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="zone-dark bg-night text-paper">
      <div className="mx-auto max-w-[1400px] px-5 pt-20 pb-10 sm:px-8 sm:pt-28">
        <Eyebrow className="text-signal">Your turn</Eyebrow>
        <p className="mt-5 font-display text-[clamp(3rem,11vw,10rem)] leading-[0.88] font-extrabold tracking-[-0.05em]">
          Start <em className="font-serif font-normal tracking-[-0.02em] text-signal">to be great.</em>
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={SITE_URL} variant="signal" className="h-14 px-7 text-base">
            Join the community, free
          </ButtonLink>
          <ButtonLink href="#booth" variant="outline" className="h-14 px-7 text-base">
            Warm up in the booth
          </ButtonLink>
        </div>

        <div className="mt-20 grid gap-10 border-t border-paper/15 pt-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <a href="#top" className="inline-flex items-center gap-2.5 rounded-md">
              <LogoMark className="size-7 text-signal" />
              <span className="font-display text-xl font-extrabold tracking-tight">InteractUp</span>
            </a>
            <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-paper/70">
              A 100% free global public speaking and leadership community. 6,000+ members, 45+ campus chapters.
            </p>
          </div>
          <nav aria-label="Footer" className="lg:col-span-4">
            <p className="font-mono text-[11px] tracking-[0.16em] text-paper/60 uppercase">Explore</p>
            <ul className="mt-3 grid grid-cols-2 gap-x-6">
              {NAV.map((n) => (
                <li key={n.id}>
                  <a href={`#${n.id}`} className="inline-flex min-h-11 items-center text-[15px] text-paper/85 hover:text-signal">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="lg:col-span-3">
            <p className="font-mono text-[11px] tracking-[0.16em] text-paper/60 uppercase">Official site</p>
            <a
              href={SITE_URL}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-flex min-h-11 items-center text-[15px] text-paper/85 underline decoration-paper/30 underline-offset-4 hover:text-signal"
            >
              www.interactup.in<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>

        <p className="mt-12 text-sm leading-relaxed text-paper/60">
          A concept redesign built for the InteractUp National Hackathon. Community details are taken from
          interactup.in.
        </p>
      </div>
    </footer>
  );
}
