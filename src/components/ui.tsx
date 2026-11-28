import type { ReactNode } from "react";
import CountUp from "./fx/CountUp";

export function Section({ id, children, className = "" }: { id?: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} className={`relative w-full px-gutter-mobile sm:px-gutter py-16 md:py-20 ${className}`}>
      <div className="relative max-w-[1440px] mx-auto">{children}</div>
    </section>
  );
}

export function SectionHeader({ kicker, title, children, action }: { kicker: string; title: ReactNode; children?: ReactNode; action?: ReactNode }) {
  return (
    <div data-reveal className="flex flex-col md:flex-row md:items-end justify-between gap-space-md mb-space-xl">
      <div className="space-y-space-sm max-w-3xl">
        <span className="font-label-sm text-label-sm text-secondary uppercase tracking-widest">{"// "}{kicker}</span>
        <h2 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-on-surface uppercase tracking-tight">{title}</h2>
        {children && <p className="font-body-md text-body-md text-on-surface-variant">{children}</p>}
      </div>
      {action}
    </div>
  );
}

/** A real, sourced number. The source label links to where the number comes from. */
export function Stat({ value, label, source, href, accent = "text-on-surface" }: { value: string; label: string; source: string; href: string; accent?: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="rpk-lift group relative overflow-hidden p-space-lg rounded-xl bg-surface-container/60 backdrop-blur-xl border border-white/[0.06] hover:border-secondary-container/40 hover:shadow-[0_8px_32px_-4px_rgba(0,240,255,0.2)] flex flex-col gap-1"
    >
      <span className={`font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg font-extrabold ${accent}`}>
        <CountUp value={value} />
      </span>
      <span className="font-body-sm text-body-sm text-on-surface-variant">{label}</span>
      <span className="mt-auto pt-space-sm font-label-sm text-label-sm text-outline uppercase inline-flex items-center gap-1 group-hover:text-secondary transition-colors">
        {source} <span className="material-symbols-outlined text-[12px]">north_east</span>
      </span>
    </a>
  );
}

export function Glows() {
  return (
    <>
      <div className="pointer-events-none absolute -top-32 -left-20 w-[600px] h-[600px] max-w-full bg-primary-container/20 rounded-full blur-[140px]" />
      <div className="pointer-events-none absolute top-1/4 -right-24 w-[500px] h-[500px] max-w-full bg-secondary-container/10 rounded-full blur-[160px]" />
    </>
  );
}

export const btnPrimary =
  "inline-flex items-center justify-center gap-2 px-space-lg py-3 rounded bg-primary-container text-on-primary-container font-label-md text-label-md uppercase tracking-wider hover:bg-primary hover:text-on-primary hover:-translate-y-px transition-all shadow-[0_0_20px_rgba(138,43,226,0.4)]";
export const btnGhost =
  "inline-flex items-center justify-center gap-2 px-space-lg py-3 rounded bg-surface-container-low border border-white/15 text-on-surface font-label-md text-label-md uppercase tracking-wider hover:border-secondary-container hover:bg-secondary-container/10 transition-all";
