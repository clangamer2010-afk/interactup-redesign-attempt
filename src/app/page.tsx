import { Plus } from "lucide-react";

import { BoothTeaser } from "@/components/home/booth-teaser";
import { ForYou } from "@/components/home/for-you";
import { Hero } from "@/components/home/hero";
import { Numbers } from "@/components/home/numbers";
import { Posters } from "@/components/home/posters";
import { Tracks } from "@/components/tracks";
import { FAQ } from "@/content/site";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ForYou />
      <BoothTeaser />
      <Numbers />
      <Tracks
        heading="Then go and do something real."
        body="Companies bring the work, students do it on the ground. Three kinds of audit are already behind us, and three more tracks are open for partners."
      />
      <Posters />
      <section id="questions" className="wrap grid gap-10 pb-24 md:pb-32 lg:grid-cols-[1fr_1.6fr]">
        <h2 className="loud text-[clamp(2.3rem,5.4vw,4.6rem)]">Before you ask.</h2>
        <div className="border-b border-foreground/80">
          {FAQ.map((f) => (
            <details key={f.q} className="group border-t border-foreground/80">
              <summary className="firm flex min-h-16 list-none items-center justify-between gap-6 py-4 text-xl [&::-webkit-details-marker]:hidden">
                {f.q}
                <Plus aria-hidden className="size-6 shrink-0 transition-transform duration-200 group-open:rotate-45" />
              </summary>
              <p className="max-w-[42rem] pb-7 text-lg">{f.a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
