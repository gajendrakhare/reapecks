import { STREAMING } from "@/lib/site";

/** "Listen on" buttons for every official streaming platform. */
export default function StreamingLinks({ size = "md", exclude = [] as string[], className = "" }: { size?: "sm" | "md" | "lg"; exclude?: string[]; className?: string }) {
  const pad = size === "lg" ? "h-14 px-space-lg gap-space-sm" : size === "sm" ? "h-9 px-space-sm gap-1.5" : "h-11 px-space-md gap-2";
  const icon = size === "lg" ? "text-[26px]" : size === "sm" ? "text-[18px]" : "text-[20px]";
  return (
    <ul className={`flex flex-wrap gap-space-xs ${className}`} aria-label="Listen on">
      {STREAMING.filter((s) => !exclude.includes(s.label)).map((s) => (
        <li key={s.label}>
          <a
            href={s.href}
            target="_blank"
            rel="noreferrer"
            style={{ "--brand": s.color } as React.CSSProperties}
            className={`rpk-lift group inline-flex items-center ${pad} rounded-full bg-surface-container/80 backdrop-blur border border-white/10 hover:border-[var(--brand)] hover:shadow-[0_8px_24px_-8px_var(--brand)] transition-all`}
          >
            <span className={`material-symbols-outlined ${icon}`} style={{ color: s.color }}>
              {s.icon}
            </span>
            <span className={`${size === "sm" ? "font-label-sm text-label-sm" : "font-label-md text-label-md"} uppercase text-on-surface whitespace-nowrap`}>{s.label}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
