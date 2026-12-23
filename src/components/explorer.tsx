"use client";

import { ArrowUpRight, Check, Link2 } from "lucide-react";
import { useMemo, useState } from "react";

import { INITIATIVES, TIMES, WANTS, WHO, type Initiative, type Time, type Want, type Who } from "@/content/site";
import { cn } from "@/lib/utils";

function Blank<T extends string>({ label, value, options, onChange }: { label: string; value: T; options: { id: T; label: string }[]; onChange: (v: T) => void }) {
  return (
    <select
      aria-label={label}
      value={value}
      onChange={(e) => onChange(e.target.value as T)}
      className="max-w-full cursor-pointer appearance-none text-ellipsis border-b-[0.09em] border-gel bg-transparent leading-[1.12] text-gel [field-sizing:content] hover:bg-white [&>option]:bg-white [&>option]:text-base [&>option]:font-normal [&>option]:tracking-normal [&>option]:text-foreground"
    >
      {options.map((o) => (
        <option key={o.id} value={o.id}>{o.label}</option>
      ))}
    </select>
  );
}

function Row({ i, reasons, open }: { i: Initiative; reasons: string[]; open: boolean }) {
  return (
    <details id={i.id} open={open} className="group border-t border-foreground/80">
      <summary className="-mx-4 grid list-none gap-x-10 gap-y-2 rounded-lg px-4 py-6 hover:bg-card md:grid-cols-[1fr_1.3fr_13rem] md:items-center [&::-webkit-details-marker]:hidden">
        <h3 className="firm text-[clamp(1.35rem,2vw,1.75rem)]">{i.name}</h3>
        <p>{i.line}</p>
        <p className="md:text-right"><strong className="font-semibold">{i.cost}</strong><span className="block text-muted-foreground max-md:ml-2 max-md:inline">{i.rhythm}</span></p>
      </summary>
      <div className="grid gap-x-10 gap-y-5 pb-8 pt-2 md:grid-cols-[1fr_1.3fr_13rem]">
        <ul className="space-y-1">
          {reasons.map((r) => (
            <li key={r} className="flex items-start gap-2"><Check aria-hidden className="mt-1 size-5 shrink-0 text-gel" />{r}</li>
          ))}
        </ul>
        <p className="text-lg">{i.detail}</p>
        <a href={i.apply} target="_blank" rel="noreferrer" className="bubble bubble-gel self-start max-md:justify-self-start">{i.applyLabel}<ArrowUpRight aria-hidden className="size-5" /></a>
      </div>
    </details>
  );
}

export function Explorer(init: { who: Who; want: Want; time: Time; open: string | null }) {
  const [who, setWho] = useState(init.who);
  const [want, setWant] = useState(init.want);
  const [time, setTime] = useState(init.time);
  const [copied, setCopied] = useState(false);

  const ranked = useMemo(
    () =>
      INITIATIVES.map((i) => {
        const reasons: string[] = [];
        let score = 0;
        if (i.want.includes(want)) {
          score += i.want[0] === want ? 5 : 4;
          reasons.push(WANTS.find((w) => w.id === want)!.reason);
        }
        if (i.who.includes(who)) {
          score += 2;
          reasons.push(`Open to ${{ student: "students", professional: "working professionals", founder: "founders", creative: "writers and performers" }[who]}`);
        }
        if (i.time.includes(time)) {
          score += 2;
          reasons.push(TIMES.find((t) => t.id === time)!.reason);
        }
        return { i, reasons, fit: i.want.includes(want) && i.who.includes(who), score };
      }).sort((a, b) => b.score - a.score),
    [who, want, time],
  );
  const best = ranked.filter((r) => r.fit).slice(0, 3);
  const rest = ranked.filter((r) => !best.includes(r));

  const sync = (next: Partial<{ who: Who; want: Want; time: Time }>) => {
    const p = new URLSearchParams({ who, want, time, ...next });
    window.history.replaceState(null, "", `?${p}`);
    setCopied(false);
  };

  const copy = async () => {
    const url = `${location.origin}/explore?${new URLSearchParams({ who, want, time })}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {
      window.prompt("Copy this link", url);
    }
  };

  return (
    <div className="wrap pb-24 pt-10 md:pb-32 md:pt-16">
      <h1 className="text-xl">Finish the sentence and we&apos;ll point you to the right group.</h1>
      <p className="mt-6 max-w-[24ch] text-[1.5rem] font-extrabold leading-[1.45] tracking-[-0.03em] sm:text-[clamp(2.1rem,5.6vw,5rem)] sm:leading-[1.18] sm:tracking-[-0.035em] sm:font-stretch-semi-expanded">
        I&apos;m <Blank label="I am" value={who} options={WHO} onChange={(v) => { setWho(v); sync({ who: v }); }} />{" "}
        who wants to <Blank label="I want to" value={want} options={WANTS} onChange={(v) => { setWant(v); sync({ want: v }); }} />{" "}
        and can give <Blank label="I can give" value={time} options={TIMES} onChange={(v) => { setTime(v); sync({ time: v }); }} />.
      </p>

      <section className="mt-16" aria-live="polite">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5">
          <h2 className="firm text-2xl">{best.length ? "Start here" : "No exact match"}</h2>
          <button type="button" onClick={copy} className="flex min-h-11 items-center gap-2 font-semibold hover:text-gel">
            {copied ? <Check aria-hidden className="size-5" /> : <Link2 aria-hidden className="size-5" />}
            {copied ? "Link copied" : "Copy a link to this answer"}
          </button>
        </div>
        {best.length ? (
          <div className={cn("border-b border-foreground/80")}>
            {best.map((r, n) => (
              <Row key={r.i.id} {...r} open={init.open ? init.open === r.i.id : n === 0} />
            ))}
          </div>
        ) : (
          <p className="max-w-[40rem] border-y border-foreground/80 py-6 text-lg">Nothing is built for exactly that mix. The Weekend Showcases below are open to everyone, and a good place to ask around.</p>
        )}
      </section>

      <section className="mt-20">
        <h2 className="firm pb-5 text-2xl">Everything else</h2>
        <div className="border-b border-foreground/80">
          {rest.map((r) => (
            <Row key={r.i.id} {...r} open={init.open === r.i.id} />
          ))}
        </div>
      </section>
    </div>
  );
}
