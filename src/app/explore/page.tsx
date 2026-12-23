import type { Metadata } from "next";

import { Explorer } from "@/components/explorer";
import { TIMES, WANTS, WHO } from "@/content/site";

export const metadata: Metadata = {
  title: "Find your circle",
  description: "Finish one sentence and see which of InteractUp's 13 groups fits you, what it costs and how often it meets.",
};

const pick = <T extends string>(list: { id: T }[], v: unknown, fallback: T): T => list.find((x) => x.id === v)?.id ?? fallback;

export default async function ExplorePage({ searchParams }: PageProps<"/explore">) {
  const q = await searchParams;
  return (
    <Explorer
      key={JSON.stringify(q)}
      who={pick(WHO, q.who, "student")}
      want={pick(WANTS, q.want, "speak")}
      time={pick(TIMES, q.time, "weekly")}
      open={typeof q.open === "string" ? q.open : null}
    />
  );
}
