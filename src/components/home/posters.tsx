"use client";

import { ArrowLeft, ArrowRight, X } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";

import { POSTERS } from "@/content/site";

export function Posters() {
  const strip = useRef<HTMLUListElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [at, setAt] = useState(0);
  const p = POSTERS[at];
  const slide = (d: number) => strip.current?.scrollBy({ left: d * strip.current.clientWidth * 0.7, behavior: "smooth" });
  const turn = (d: number) => setAt((i) => (i + d + POSTERS.length) % POSTERS.length);

  return (
    <section id="events" className="overflow-hidden py-20 md:py-28">
      <div className="wrap flex flex-wrap items-end justify-between gap-6">
        <div>
          <h2 className="loud text-[clamp(2.3rem,5.4vw,4.6rem)]">Already happened.</h2>
          <p className="mt-4 max-w-[34rem] text-lg">Original posters from InteractUp talks, battles and meetups. New dates are announced in the WhatsApp community.</p>
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={() => slide(-1)} aria-label="Earlier posters" className="grid size-12 place-items-center rounded-full bg-secondary hover:bg-white">
            <ArrowLeft aria-hidden />
          </button>
          <button type="button" onClick={() => slide(1)} aria-label="More posters" className="grid size-12 place-items-center rounded-full bg-secondary hover:bg-white">
            <ArrowRight aria-hidden />
          </button>
        </div>
      </div>
      <ul ref={strip} className="mt-10 flex snap-x scroll-px-(--edge) gap-5 overflow-x-auto px-(--edge) [--edge:calc(max(0px,(100vw-84rem)/2)+clamp(1.25rem,4vw,3.5rem))] pb-4 [scrollbar-width:thin]">
        {POSTERS.map((x, i) => (
          <li key={x.id} className="shrink-0 snap-start">
            <button
              type="button"
              onClick={() => {
                setAt(i);
                dialog.current?.showModal();
              }}
              className="group flex h-full flex-col items-stretch justify-start text-left"
              style={{ width: `${(x.w / x.h) * 23}rem` }}
            >
              <Image src={`/events/${x.id}.webp`} alt={`Poster: ${x.title}`} width={x.w} height={x.h} unoptimized className="h-[23rem] w-full rounded-lg object-cover transition-transform duration-300 group-hover:-translate-y-1.5" />
              <span className="firm mt-4 block text-lg">{x.title}</span>
              <span className="mt-0.5 block text-base text-muted-foreground">{x.note}</span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        aria-label={p.title}
        onClick={(e) => e.target === dialog.current && dialog.current?.close()}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") turn(1);
          if (e.key === "ArrowLeft") turn(-1);
        }}
        className="max-h-[94vh] max-w-[min(34rem,calc(100vw-1.5rem))] rounded-2xl bg-card p-0 text-foreground"
      >
        <Image src={`/events/${p.id}.webp`} alt={`Poster: ${p.title}. ${p.note}`} width={p.w} height={p.h} unoptimized className="mx-auto max-h-[72vh] w-auto" />
        <div className="flex items-center gap-2 p-4">
          <p className="mr-auto min-w-0">
            <span className="firm block text-lg">{p.title}</span>
            <span className="block text-base text-muted-foreground">{p.note}</span>
          </p>
          <button type="button" onClick={() => turn(-1)} aria-label="Previous poster" className="grid size-11 shrink-0 place-items-center rounded-full hover:bg-secondary"><ArrowLeft aria-hidden /></button>
          <button type="button" onClick={() => turn(1)} aria-label="Next poster" className="grid size-11 shrink-0 place-items-center rounded-full hover:bg-secondary"><ArrowRight aria-hidden /></button>
          <button type="button" onClick={() => dialog.current?.close()} aria-label="Close" className="grid size-11 shrink-0 place-items-center rounded-full hover:bg-secondary"><X aria-hidden /></button>
        </div>
      </dialog>
    </section>
  );
}
