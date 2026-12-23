import { GlassIconReveal } from "@/components/ui/liquid-glass-logo-reveal";
import { SITE_URL, TICKER } from "@/lib/content";
import { ButtonLink, INTERACTUP_MARK } from "./bits";

export function Hero() {
  return (
    <section id="top" className="relative pt-16">
      <div className="mx-auto grid max-w-[1400px] gap-x-8 px-5 sm:px-8 lg:grid-cols-12 lg:items-center">
        <div className="pt-12 pb-4 sm:pt-16 lg:col-span-7 lg:py-24">
          <p className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[11px] font-medium uppercase tracking-[0.18em]">
            <span className="inline-flex w-full items-center gap-2 sm:w-auto">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-signal opacity-70" />
                <span className="relative inline-flex size-2 rounded-full bg-signal" />
              </span>
              Global &amp; Pan-India ecosystem
            </span>
            <span aria-hidden="true" className="hidden text-ink/30 sm:inline">/</span>
            <span>6,000+ members</span>
            <span aria-hidden="true" className="text-ink/30">/</span>
            <span>45+ campuses</span>
          </p>

          <h1 className="mt-7 font-display text-[clamp(2.6rem,6.3vw,5.75rem)] font-extrabold leading-[0.93] tracking-[-0.04em] text-balance">
            You don&rsquo;t have to be great to{" "}
            <em className="font-serif font-normal tracking-[-0.02em] text-signal-strong">start,</em> but you have to{" "}
            <em className="font-serif font-normal tracking-[-0.02em] text-signal-strong">start</em> to be great.
          </h1>

          <p className="mt-7 max-w-[38rem] text-lg leading-relaxed text-ink/80 sm:text-xl">
            A 100% free global public speaking and leadership community for students across every discipline, working
            professionals and founders. Conquer stage fear, master impromptu speaking and debate, execute live industry
            projects, and connect worldwide.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={SITE_URL} className="h-14 px-7 text-base">
              Join the community, free
            </ButtonLink>
            <ButtonLink href="#booth" variant="outline" className="h-14 px-7 text-base">
              Speak for 30 seconds
            </ButtonLink>
          </div>

          <p className="mt-10 max-w-md border-l-2 border-signal pl-4 text-[15px] leading-relaxed text-ink/80">
            <span className="block font-serif text-2xl leading-tight text-ink italic">Do you want to make friends?</span>
            Connect with genuine, supportive student builders.
          </p>
        </div>

        <div className="relative lg:col-span-5">
          <GlassIconReveal
            logo={INTERACTUP_MARK}
            label="InteractUp mark: a speech bubble with an upward arrow, revealed through a glass tile"
            look="light"
            background="#efece4"
            logoColor="#ff4a1c"
            logoScale={0.6}
            finalScale={0.85}
            tileSize={300}
            hold={1.6}
            tuning={{ startZoom: 2.3 }}
            className="h-[340px] w-full sm:h-[440px] lg:h-[620px]"
          />
          <p className="pointer-events-none absolute inset-x-0 bottom-3 flex justify-between font-mono text-[11px] uppercase tracking-[0.16em] text-ink/60 lg:bottom-8">
            <span>Say it out loud</span>
            <span>Tap the glass to replay</span>
          </p>
        </div>
      </div>
    </section>
  );
}

/** A slow band of what the community runs, between the hero and the pathways. */
export function Ticker() {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {TICKER.map(([name, what]) => (
        <li key={name} className="flex items-center gap-4 pr-10 whitespace-nowrap">
          <span aria-hidden="true" className="size-2.5 rotate-45 bg-signal" />
          <span className="font-display text-2xl font-bold tracking-tight sm:text-3xl">{name}</span>
          <span className="font-serif text-2xl text-paper/75 italic sm:text-3xl">{what}</span>
        </li>
      ))}
    </ul>
  );
  return (
    <div className="zone-dark overflow-hidden bg-ink py-5 text-paper motion-reduce:overflow-x-auto">
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
