"use client";

import { usePathname } from "next/navigation";
import { useEffect, useSyncExternalStore } from "react";

import { AUDIENCES, type AudienceId } from "@/content/site";
import { cn } from "@/lib/utils";

const KEY = "interactup-audience";
const listeners = new Set<() => void>();
let memory: AudienceId | null = null;

const isAudience = (v: unknown): v is AudienceId => AUDIENCES.some((a) => a.id === v);

function read(): AudienceId {
  if (memory) return memory;
  try {
    const saved = localStorage.getItem(KEY);
    if (isAudience(saved)) memory = saved;
  } catch {
    // storage can be blocked; the choice then lasts for this visit only
  }
  return memory ?? "student";
}

function write(id: AudienceId) {
  memory = id;
  try {
    localStorage.setItem(KEY, id);
  } catch {
    // see read()
  }
  listeners.forEach((l) => l());
}

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => void listeners.delete(l);
};

/** Pages made for one audience are always lit in that audience's colour. */
const PAGE: Record<string, AudienceId> = { "/colleges": "college", "/companies": "company", "/founders": "founder" };

export function useAudience() {
  const chosen = useSyncExternalStore(subscribe, read, () => "student" as AudienceId);
  const id = PAGE[usePathname()] ?? chosen;
  return { audience: AUDIENCES.find((a) => a.id === id)!, choose: write };
}

export function GelSync() {
  const { audience } = useAudience();
  useEffect(() => {
    document.documentElement.dataset.gel = audience.id;
  }, [audience.id]);
  return null;
}

export function AudiencePicker({ className }: { className?: string }) {
  const { audience, choose } = useAudience();
  return (
    <div role="group" aria-label="I'm here as a" className={cn("flex flex-wrap items-center gap-2", className)}>
      <span className="mr-1 w-full sm:w-auto">I&apos;m here as a</span>
      {AUDIENCES.map((a) => {
        const on = a.id === audience.id;
        return (
          <button
            key={a.id}
            type="button"
            aria-pressed={on}
            onClick={() => choose(a.id)}
            className={cn(
              "min-h-11 rounded-[1.4rem_1.4rem_1.4rem_0.2rem] px-4 text-[0.98rem] font-semibold transition-colors duration-200",
              on ? "bg-gel text-white" : "bg-secondary hover:bg-white",
            )}
          >
            {a.label}
          </button>
        );
      })}
    </div>
  );
}
