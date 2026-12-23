import Link from "next/link";

import { LINKS } from "@/content/site";

export function Footer() {
  return (
    <footer className="on-gel bg-gel text-white">
      <div className="wrap pb-10 pt-20 md:pt-28">
        <p className="loud max-w-[14ch] text-[clamp(2.6rem,8.2vw,7.5rem)]">But you have to start to be great.</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <a href={LINKS.community} target="_blank" rel="noreferrer" className="bubble bubble-paper">
            Join free on WhatsApp
          </a>
          <Link href="/booth" className="bubble bubble-line">
            Speak for 30 seconds
          </Link>
        </div>
        <div className="mt-20 grid gap-8 border-t border-white/40 pt-8 md:grid-cols-[1fr_auto] md:items-end">
          <ul className="flex flex-wrap gap-x-7 gap-y-1">
            {[
              ["Explore", "/explore"],
              ["Colleges", "/colleges"],
              ["Companies", "/companies"],
              ["Founders", "/founders"],
            ].map(([label, href]) => (
              <li key={href}>
                <Link href={href} className="flex min-h-11 items-center font-semibold underline-offset-4 hover:underline">{label}</Link>
              </li>
            ))}
            {[
              ["LinkedIn", LINKS.linkedin],
              ["Instagram", LINKS.instagram],
              ["Message the team", LINKS.whatsapp],
            ].map(([label, href]) => (
              <li key={href}>
                <a href={href} target="_blank" rel="noreferrer" className="flex min-h-11 items-center underline-offset-4 hover:underline">{label}</a>
              </li>
            ))}
          </ul>
          <p className="max-w-sm text-base">
            A redesign concept for the InteractUp National Hackathon. The current site is at{" "}
            <a href={LINKS.site} className="font-semibold underline underline-offset-4">interactup.in</a>.
          </p>
        </div>
      </div>
    </footer>
  );
}
