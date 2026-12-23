import { count, desc, eq } from "drizzle-orm";
import type { Metadata } from "next";

import { IdeaBoard } from "@/components/idea-board";
import { db } from "@/db";
import { ideaHands, ideas } from "@/db/schema";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "For founders",
  description: "Post a startup idea, name the skills you're missing, and let builders from other disciplines raise a hand.",
};

export default async function FoundersPage() {
  const rows = await db
    .select({ id: ideas.id, title: ideas.title, pitch: ideas.pitch, stage: ideas.stage, lookingFor: ideas.lookingFor, founder: ideas.founder, hands: count(ideaHands.id) })
    .from(ideas)
    .leftJoin(ideaHands, eq(ideaHands.ideaId, ideas.id))
    .groupBy(ideas.id)
    .orderBy(desc(ideas.createdAt))
    .limit(60);
  return (
    <>
      <section className="wrap pb-16 pt-12 md:pb-24 md:pt-20">
        <h1 className="loud max-w-[13ch] text-[clamp(2.8rem,8vw,7.4rem)]">Say the idea out loud.</h1>
        <p className="mt-8 max-w-[40rem] text-xl leading-normal">
          Most ideas stall because one person is missing. Write yours down, name the skills you need, and someone from another discipline can offer to help.
        </p>
        <a href="#post" className="bubble bubble-gel mt-8">Post your idea</a>
      </section>
      <IdeaBoard ideas={rows} />
    </>
  );
}
