import type { ReactNode } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { cn } from "@/lib/utils";

/* The InteractUp mark used on this page: a speech bubble with an upward arrow cut out of it. */
const MARK_PATH =
  "M26 8H74A18 18 0 0 1 92 26V62A18 18 0 0 1 74 80H46L24 96L26 80A18 18 0 0 1 8 62V26A18 18 0 0 1 26 8ZM50 20L72 44H57V66H43V44H28Z";

/** The same mark as SVG markup, for the glass reveal in the hero. */
export const INTERACTUP_MARK = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 104"><path fill-rule="evenodd" d="${MARK_PATH}"/></svg>`;

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 104" fill="currentColor" aria-hidden="true" className={className}>
      <path fillRule="evenodd" d={MARK_PATH} />
    </svg>
  );
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn("font-mono text-[11px] font-medium uppercase tracking-[0.18em]", className)}>{children}</p>
  );
}

/** Section heading. Wrap a phrase in <em> to set it in the italic serif. */
export function Title({ children, className, id }: { children: ReactNode; className?: string; id?: string }) {
  return (
    <h2
      id={id}
      className={cn(
        "font-display text-[clamp(2.25rem,5.2vw,4.5rem)] font-extrabold leading-[0.95] tracking-[-0.035em] text-balance",
        "[&_em]:font-serif [&_em]:font-normal [&_em]:tracking-[-0.01em]",
        className,
      )}
    >
      {children}
    </h2>
  );
}

const variants = {
  ink: "bg-ink text-paper hover:bg-signal hover:text-ink",
  signal: "bg-signal text-ink hover:bg-paper",
  paper: "bg-paper text-ink hover:bg-signal",
  outline: "border border-current/30 hover:border-current/70 hover:bg-current/5",
};

export function ButtonLink({
  href,
  children,
  variant = "ink",
  className,
  onClick,
}: {
  href: string;
  children: ReactNode;
  variant?: keyof typeof variants;
  className?: string;
  onClick?: () => void;
}) {
  const external = /^https?:/.test(href);
  const Icon = external ? ArrowUpRight : ArrowRight;
  return (
    <a
      href={href}
      onClick={onClick}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      className={cn(
        "group inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-[15px] font-medium whitespace-nowrap transition-colors duration-200",
        variants[variant],
        className,
      )}
    >
      {children}
      <Icon
        aria-hidden="true"
        className={cn(
          "size-4 shrink-0 transition-transform duration-200",
          external ? "group-hover:translate-x-0.5 group-hover:-translate-y-0.5" : "group-hover:translate-x-1",
        )}
      />
      {external && <span className="sr-only">(opens in a new tab)</span>}
    </a>
  );
}
