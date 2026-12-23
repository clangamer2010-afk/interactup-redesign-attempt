"use client";

import Link from "next/link";

import { AudiencePicker, useAudience } from "@/components/audience";
import { MARK_SVG } from "@/components/mark";
import { GlassIconReveal } from "@/components/ui/liquid-glass-logo-reveal";

export function Hero() {
  const { audience } = useAudience();
  return (
    <section className="relative overflow-hidden [--u:min(1vw,15.3px)]">
      <GlassIconReveal
        logo={MARK_SVG}
        label="InteractUp's two speech bubbles, seen through glass"
        title="Click to replay"
        background="#e9e9eb"
        logoColor={audience.gel}
        logoScale={0.66}
        finalScale={0.95}
        tileSize={300}
        hold={3.5}
        tuning={{ startZoom: 2.3 }}
        className="-mt-3 h-[13.5rem] w-full sm:h-[20rem] lg:absolute lg:right-[max(0px,calc(50vw-44rem))] lg:top-0 lg:mt-[calc(var(--u)*-4)] lg:h-[calc(var(--u)*29)] lg:w-[calc(var(--u)*42)]"
      />
      <div className="wrap pointer-events-none relative pb-14 lg:pb-20 lg:pt-[calc(var(--u)*5)]">
        <h1 className="tracking-[-0.03em]">
          <span className="speak-up block text-[1.6rem] sm:text-[clamp(2rem,calc(var(--u)*3.4),3.3rem)] font-light leading-[1.1] font-stretch-semi-condensed">You don&apos;t have</span>{" "}
          <span className="speak-up block text-[2.7rem] sm:text-[clamp(3.2rem,calc(var(--u)*6),5.8rem)] font-semibold leading-[1.02] font-stretch-normal [animation-delay:220ms]">to be great</span>{" "}
          <span className="speak-up -ml-[0.04em] block whitespace-nowrap text-[clamp(3.4rem,calc(var(--u)*16.2),15.5rem)] font-black leading-[0.86] lg:mt-[calc(var(--u)*4.2)] tracking-[-0.05em] font-stretch-expanded [animation-delay:440ms]">to start.</span>
        </h1>
        <div className="pointer-events-auto mt-7 grid gap-x-14 gap-y-7 lg:mt-14 lg:grid-cols-[auto_1fr] lg:items-end">
          <AudiencePicker className="lg:max-w-[25rem]" />
          <div className="lg:max-w-[46rem] lg:justify-self-end">
            <p key={audience.id} className="pop max-w-[38rem] text-xl leading-normal">{audience.intro}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href={audience.primary.href} className="bubble bubble-gel">{audience.primary.label}</Link>
              <Link href={audience.secondary.href} className="bubble bubble-line">{audience.secondary.label}</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
