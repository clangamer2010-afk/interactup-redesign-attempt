import { desc } from "drizzle-orm";
import type { Metadata } from "next";

import { Booth } from "@/components/booth";
import { PROMPTS } from "@/content/site";
import { db } from "@/db";
import { boothRuns } from "@/db/schema";

export const metadata: Metadata = {
  title: "30-second speaker booth",
  description: "Get a surprise topic, speak for 30 seconds, and see your pace and filler words. Free, with no sign-up.",
};

export default async function BoothPage({ searchParams }: PageProps<"/booth">) {
  const { topic } = await searchParams;
  const n = Number(topic);
  const start = Number.isInteger(n) && n >= 0 && n < PROMPTS.length ? n : new Date().getDate() % PROMPTS.length;
  const runs = await db
    .select({ id: boothRuns.id, nickname: boothRuns.nickname, prompt: boothRuns.prompt, mode: boothRuns.mode, score: boothRuns.score })
    .from(boothRuns)
    .orderBy(desc(boothRuns.createdAt))
    .limit(8);

  return (
    <>
      <Booth start={start} />
      <section className="wrap grid gap-10 py-20 md:py-28 lg:grid-cols-[1fr_1.6fr]">
        <div>
          <h2 className="loud text-[clamp(2.1rem,4.4vw,3.6rem)]">Who else had a go</h2>
          <p className="mt-4 max-w-[26rem] text-lg">Only scores people chose to share appear here. Yours stays on your screen unless you add it.</p>
        </div>
        {runs.length ? (
          <ul className="border-b border-foreground/80">
            {runs.map((r) => (
              <li key={r.id} className="grid grid-cols-[1fr_auto] items-center gap-6 border-t border-foreground/80 py-5">
                <div className="min-w-0">
                  <p className="firm truncate text-xl">{r.nickname}</p>
                  <p className="text-muted-foreground">{r.prompt}{r.mode === "type" && " (typed)"}</p>
                </div>
                <p className="loud text-5xl tabular-nums">{r.score}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="firm self-center rounded-[2rem_2rem_2rem_0.4rem] bg-card p-10 text-2xl">Nobody has shared a score yet. Finish a turn above and yours will be the first.</p>
        )}
      </section>
    </>
  );
}
