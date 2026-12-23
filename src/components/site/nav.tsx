import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";

import { NAV, SITE_URL } from "@/lib/content";
import { cn } from "@/lib/utils";
import { ButtonLink, LogoMark } from "./bits";

export function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const bar = useRef<HTMLDivElement>(null);

  // One scroll handler, at most once a frame: the progress bar is written straight to the element,
  // and the active link is the last section whose top has passed the upper part of the viewport.
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = document.documentElement;
      const max = el.scrollHeight - el.clientHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? Math.min(1, el.scrollTop / max) : 0})`;
      const line = window.innerHeight * 0.4;
      let current = "";
      for (const n of NAV) {
        const section = document.getElementById(n.id);
        if (section && section.getBoundingClientRect().top <= line) current = n.id;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-ink/10 bg-paper/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-4 px-5 sm:px-8">
          <a href="#top" onClick={() => setOpen(false)} className="flex items-center gap-2.5 rounded-md">
            <LogoMark className="size-7 text-signal" />
            <span className="font-display text-xl font-extrabold tracking-tight">InteractUp</span>
          </a>

          <nav aria-label="Sections" className="hidden lg:block">
            <ul className="flex items-center gap-0.5">
              {NAV.map((n) => (
                <li key={n.id}>
                  <a
                    href={`#${n.id}`}
                    aria-current={active === n.id ? "true" : undefined}
                    className={cn(
                      "block rounded-full px-3.5 py-2 text-sm transition-colors duration-200",
                      active === n.id ? "bg-ink text-paper" : "text-ink/75 hover:bg-ink/5 hover:text-ink",
                    )}
                  >
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <ButtonLink href={SITE_URL} className="hidden h-10 px-5 text-sm sm:inline-flex">
              Join free
            </ButtonLink>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="grid size-11 place-items-center rounded-full border border-ink/15 transition-colors hover:bg-ink/5 lg:hidden"
            >
              {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
              <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            </button>
          </div>
        </div>
        <div
          ref={bar}
          aria-hidden="true"
          className="absolute inset-x-0 -bottom-px h-0.5 origin-left bg-signal"
          style={{ transform: "scaleX(0)" }}
        />
      </header>

      {open && (
        <div id="mobile-menu" className="fixed inset-0 top-16 z-40 overflow-y-auto bg-paper lg:hidden">
          <nav aria-label="Sections" className="px-5 pt-4 pb-10 sm:px-8">
            <ul>
              {NAV.map((n, i) => (
                <li key={n.id} className="animate-rise border-b border-ink/10" style={{ animationDelay: `${i * 35}ms` }}>
                  <a
                    href={`#${n.id}`}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline justify-between py-4 font-display text-4xl font-extrabold tracking-tight"
                  >
                    {n.label}
                    <span className="font-mono text-xs font-normal text-ink/60">0{i + 1}</span>
                  </a>
                </li>
              ))}
            </ul>
            <ButtonLink href={SITE_URL} className="mt-8 w-full" onClick={() => setOpen(false)}>
              Join the community, free
            </ButtonLink>
          </nav>
        </div>
      )}
    </>
  );
}
