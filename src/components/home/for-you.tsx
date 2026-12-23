"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { useAudience } from "@/components/audience";

export function ForYou() {
  const { audience } = useAudience();
  return (
    <section className="wrap py-20 md:py-28">
      <h2 key={audience.id} className="loud pop max-w-[16ch] text-[clamp(2.3rem,5.4vw,4.6rem)]">{audience.heading}</h2>
      <ul className="mt-12 border-b border-foreground/80">
        {audience.rows.map((r) => (
          <li key={r.title} className="border-t border-foreground/80">
            <Link
              href={r.href}
              className="group -mx-4 grid gap-x-10 gap-y-2 rounded-lg px-4 py-7 transition-colors duration-200 hover:bg-gel hover:text-white md:grid-cols-[1.15fr_1.2fr_11rem_auto] md:items-center"
            >
              <h3 className="firm text-[clamp(1.4rem,2.2vw,1.9rem)]">{r.title}</h3>
              <p className="max-w-[34rem]">{r.body}</p>
              <p className="font-semibold">{r.takes}</p>
              <ArrowUpRight aria-hidden className="hidden size-8 transition-transform duration-200 group-hover:-translate-y-1 group-hover:translate-x-1 md:block" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
