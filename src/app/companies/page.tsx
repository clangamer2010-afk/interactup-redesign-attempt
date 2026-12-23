import type { Metadata } from "next";

import { BriefBuilder } from "@/components/brief-builder";
import { Tracks } from "@/components/tracks";

export const metadata: Metadata = {
  title: "For companies",
  description: "Audits, market research, campus activations and competitions, run by student teams across India. Build a brief in a minute.",
};

export default async function CompaniesPage({ searchParams }: PageProps<"/companies">) {
  const { track } = await searchParams;
  return (
    <>
      <section className="wrap pb-16 pt-12 md:pb-24 md:pt-20">
        <h1 className="loud max-w-[14ch] text-[clamp(2.8rem,8vw,7.4rem)]">Your eyes and ears on 45+ campuses.</h1>
        <p className="mt-8 max-w-[40rem] text-xl leading-normal">
          InteractUp puts trained student teams into stores, warehouses and colleges. You get the counts, reports and conversations. They get experience they can talk about.
        </p>
        <a href="#brief" className="bubble bubble-gel mt-8">Build a brief</a>
      </section>
      <Tracks heading="Six kinds of work." body="Audits have already been delivered across India. Research, activations and competitions are open for partners. Pick one to start a brief." />
      <BriefBuilder key={String(track)} track={typeof track === "string" ? track : undefined} />
    </>
  );
}
