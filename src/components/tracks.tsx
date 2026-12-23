"use client";

import Link from "next/link";

import { useAudience } from "@/components/audience";
import { GlowCard } from "@/components/ui/spotlight-card";
import { TRACKS } from "@/content/site";

export function Tracks({ heading, body }: { heading: string; body: string }) {
  const { audience } = useAudience();
  return (
    <section id="tracks" className="on-stage bg-stage text-white">
      <div className="wrap grid gap-12 py-20 md:py-28 xl:grid-cols-[22rem_1fr] xl:gap-16">
        <div className="xl:sticky xl:top-28 xl:self-start">
          <h2 className="loud text-[clamp(2.3rem,4.6vw,3.6rem)]">{heading}</h2>
          <p className="mt-5 max-w-[32rem] text-lg text-white/80">{body}</p>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TRACKS.map((t) => (
            <li key={t.id}>
              <Link href={`/companies?track=${t.id}#brief`} className="block h-full rounded-2xl" aria-label={`${t.name}: start a brief`}>
                <GlowCard customSize glowColor={audience.glow} className="h-full min-h-[17rem] touch-auto! p-6!">
                  <div>
                    <p className={t.status === "Delivered" ? "text-base text-white" : "text-base text-white/75"}>
                      {t.status === "Delivered" ? "Done across India" : "Open for partners"}
                    </p>
                    <h3 className="firm mt-2 text-[1.65rem]">{t.name}</h3>
                  </div>
                  <p className="text-white/80">{t.body}</p>
                </GlowCard>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
