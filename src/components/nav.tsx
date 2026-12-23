"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { Ask } from "@/components/ask";
import { Mark } from "@/components/mark";
import { LINKS } from "@/content/site";
import { cn } from "@/lib/utils";

const ITEMS = [
  { href: "/booth", label: "Speaker booth" },
  { href: "/explore", label: "Explore" },
  { href: "/colleges", label: "Colleges" },
  { href: "/companies", label: "Companies" },
  { href: "/founders", label: "Founders" },
];

export function Nav() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 bg-background/95 backdrop-blur-sm">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2">
        Skip to content
      </a>
      <div className="wrap flex h-[4.5rem] items-center gap-3">
        <Link href="/" onClick={() => setOpen(false)} className="mr-auto flex min-h-11 items-center gap-2.5 text-xl font-bold tracking-tight font-stretch-semi-expanded">
          <Mark className="block h-8 w-9 text-gel" />
          InteractUp
        </Link>
        <nav aria-label="Main" className="hidden items-center lg:flex">
          {ITEMS.map((i) => (
            <Link
              key={i.href}
              href={i.href}
              aria-current={path === i.href ? "page" : undefined}
              className="flex min-h-11 items-center px-3.5 font-medium underline-offset-8 hover:underline aria-[current=page]:font-bold aria-[current=page]:underline aria-[current=page]:decoration-gel aria-[current=page]:decoration-3"
            >
              {i.label}
            </Link>
          ))}
        </nav>
        <Ask />
        <a href={LINKS.community} target="_blank" rel="noreferrer" className="bubble bubble-ink hidden min-h-11 py-2 sm:inline-flex">
          Join free
        </a>
        <button
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
          className="grid size-11 place-items-center rounded-full hover:bg-white lg:hidden"
        >
          {open ? <X aria-hidden /> : <Menu aria-hidden />}
        </button>
      </div>
      <nav id="mobile-menu" aria-label="Mobile" className={cn("absolute inset-x-0 top-full border-t bg-background pb-8 shadow-xl lg:hidden", !open && "hidden")}>
        <ul className="wrap">
          {ITEMS.map((i) => (
            <li key={i.href} className="border-b">
              <Link href={i.href} onClick={() => setOpen(false)} aria-current={path === i.href ? "page" : undefined} className="firm flex min-h-16 items-center text-2xl aria-[current=page]:text-gel">
                {i.label}
              </Link>
            </li>
          ))}
          <li className="pt-6">
            <a href={LINKS.community} target="_blank" rel="noreferrer" className="bubble bubble-ink w-full">
              Join free on WhatsApp
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
