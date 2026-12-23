"use client";

import { ArrowRight, Mic, Search, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";

import { FAQ, GAMES, INITIATIVES, TRACKS } from "@/content/site";
import { createRecognition, transcriptOf, type Recognition } from "@/lib/speech";
import { cn } from "@/lib/utils";

interface Entry {
  title: string;
  line: string;
  href: string;
  words: string;
}

const ENTRIES: Entry[] = [
  { title: "Speaker booth", line: "Speak for 30 seconds and see how you did", href: "/booth", words: "speak practice mic record talk stage fear public speaking" },
  { title: "Find your circle", line: "Three answers, a short list of groups", href: "/explore", words: "explore initiatives groups join student quiz match" },
  { title: "Estimate a cohort", line: "Price a New Delhi immersion", href: "/colleges#estimate", words: "college university immersion delhi cost price budget fee students trip" },
  { title: "Start a campus chapter", line: "Send a proposal for your college", href: "/colleges#propose", words: "college university chapter campus partner faculty hod dean" },
  { title: "Build a project brief", line: "For companies and brands", href: "/companies#brief", words: "company brand partner sponsor hire audit research business" },
  { title: "Idea board", line: "Find a co-founder or offer your skills", href: "/founders", words: "startup founder cofounder idea pitch build" },
  { title: "Past events", line: "Posters from talks, battles and meetups", href: "/#events", words: "gallery photos speakers bain paytm volvo events past" },
  ...INITIATIVES.map((i) => ({ title: i.name, line: i.line, href: `/explore?open=${i.id}#${i.id}`, words: `${i.words} ${i.rhythm} ${i.cost}` })),
  ...TRACKS.map((t) => ({ title: t.name, line: t.body, href: `/companies?track=${t.id}#brief`, words: "company live project" })),
  ...GAMES.map((g) => ({ title: g.name, line: g.body, href: "/colleges#games", words: `${g.focus} ${g.fit} game simulation college` })),
  ...FAQ.map((f) => ({ title: f.q, line: f.a, href: "/#questions", words: "" })),
];

const STOP = new Set("i a an the to for of my me is are am in on at and or with want need how do can you it get be some find".split(" "));

function search(q: string): Entry[] {
  const terms = q.toLowerCase().replace(/[^a-z0-9₹ ]/g, " ").split(/\s+/).filter((t) => t.length > 1 && !STOP.has(t));
  if (!terms.length) return ENTRIES.slice(0, 7);
  return ENTRIES.map((e) => {
    const title = e.title.toLowerCase();
    const words = e.words.toLowerCase();
    const line = e.line.toLowerCase();
    let s = 0;
    for (const t of terms) {
      const stem = t.length > 4 ? t.replace(/(ing|ies|es|s)$/, "") : t;
      if (title.includes(stem)) s += 5;
      if (words.includes(stem)) s += 3;
      if (line.includes(stem)) s += 1;
    }
    return { e, s };
  })
    .filter((x) => x.s > 0)
    .sort((a, b) => b.s - a.s)
    .slice(0, 7)
    .map((x) => x.e);
}

export function Ask({ className }: { className?: string }) {
  const router = useRouter();
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const rec = useRef<Recognition | null>(null);
  const [q, setQ] = useState("");
  const [listening, setListening] = useState(false);
  const [noMic, setNoMic] = useState(false);
  const [at, setAt] = useState(0);
  const results = useMemo(() => search(q), [q]);

  const open = () => {
    dialog.current?.showModal();
    input.current?.select();
  };
  const close = () => dialog.current?.close();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = (e.target as HTMLElement).closest?.("input, textarea, select, [contenteditable]");
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing)) {
        e.preventDefault();
        dialog.current?.showModal();
        input.current?.select();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const listen = () => {
    if (listening) return rec.current?.stop();
    const r = createRecognition();
    if (!r) return setNoMic(true);
    r.onresult = (e) => {
      setQ(transcriptOf(e));
      setAt(0);
    };
    r.onend = () => setListening(false);
    r.onerror = () => {
      setListening(false);
      setNoMic(true);
    };
    rec.current = r;
    setNoMic(false);
    setListening(true);
    r.start();
  };

  const go = (e: Entry) => {
    close();
    router.push(e.href);
  };

  return (
    <>
      <button type="button" onClick={open} className={cn("flex min-h-11 items-center gap-2 rounded-full px-3 font-semibold hover:bg-white", className)}>
        <Search aria-hidden className="size-5" />
        <span>Ask</span>
      </button>

      <dialog
        ref={dialog}
        aria-label="Ask InteractUp"
        onClose={() => rec.current?.stop()}
        onClick={(e) => e.target === dialog.current && close()}
        className="mt-[8vh] w-[min(42rem,calc(100vw-2rem))] rounded-[1.75rem] bg-card p-0 text-foreground shadow-2xl"
      >
        <div className="flex max-h-[80vh] flex-col">
          <form
            className="flex items-center gap-2 border-b p-3 pl-5"
            onSubmit={(e) => {
              e.preventDefault();
              if (results[at]) go(results[at]);
            }}
          >
            <input
              ref={input}
              value={q}
              onChange={(e) => {
                setQ(e.target.value);
                setAt(0);
              }}
              onKeyDown={(e) => {
                if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
                e.preventDefault();
                setAt((i) => Math.max(0, Math.min(results.length - 1, i + (e.key === "ArrowDown" ? 1 : -1))));
              }}
              role="combobox"
              aria-expanded="true"
              aria-controls="ask-results"
              aria-activedescendant={results[at] ? `ask-${at}` : undefined}
              aria-label="What do you need?"
              placeholder={listening ? "Listening…" : "I get nervous on stage"}
              className="min-w-0 flex-1 bg-transparent py-2 text-xl font-semibold outline-none placeholder:font-normal placeholder:text-muted-foreground"
            />
            <button
              type="button"
              onClick={listen}
              aria-pressed={listening}
              aria-label={listening ? "Stop listening" : "Say it instead"}
              className={cn("grid size-11 shrink-0 place-items-center rounded-full", listening ? "bg-gel text-white" : "bg-secondary hover:bg-border")}
            >
              <Mic aria-hidden className="size-5" />
            </button>
            <button type="button" onClick={close} aria-label="Close" className="grid size-11 shrink-0 place-items-center rounded-full hover:bg-secondary">
              <X aria-hidden className="size-5" />
            </button>
          </form>
          {noMic && <p className="px-5 pt-3 text-base text-muted-foreground">Voice isn&apos;t available in this browser right now. Typing works the same way.</p>}
          <ul id="ask-results" role="listbox" aria-label="Results" className="overflow-y-auto p-2">
            {results.map((e, i) => (
              <li
                key={e.title + e.href}
                id={`ask-${i}`}
                role="option"
                aria-selected={i === at}
                onMouseEnter={() => setAt(i)}
                onClick={() => go(e)}
                className={cn("flex cursor-pointer items-center gap-4 rounded-2xl px-4 py-3", i === at && "bg-gel text-white")}
              >
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold">{e.title}</span>
                  <span className={cn("line-clamp-1 text-base", i === at ? "text-white" : "text-muted-foreground")}>{e.line}</span>
                </span>
                <ArrowRight aria-hidden className={cn("size-5 shrink-0", i !== at && "invisible")} />
              </li>
            ))}
            {!results.length && (
              <li className="px-4 py-8 text-muted-foreground">Nothing matches that. Try one word, such as &ldquo;friends&rdquo;, &ldquo;audit&rdquo; or &ldquo;Delhi&rdquo;.</li>
            )}
          </ul>
        </div>
      </dialog>
    </>
  );
}
