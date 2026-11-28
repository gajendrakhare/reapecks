import type { Episode } from "@/lib/real-data";
import { fmtDate } from "@/lib/format";

export default function EpisodeCard({ e }: { e: Episode }) {
  return (
    <a
      href={e.url}
      target="_blank"
      rel="noreferrer"
      className="rpk-lift group flex flex-col rounded-xl bg-surface-container/70 border border-white/[0.06] overflow-hidden hover:border-secondary-container/40 hover:shadow-[0_8px_32px_-4px_rgba(0,240,255,0.25)] transition-all duration-300"
    >
      <div className="relative aspect-video overflow-hidden bg-surface-container-lowest">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={e.thumbnail} alt="" loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        {e.duration && <span className="absolute bottom-2 right-2 px-1.5 py-0.5 rounded bg-black/80 text-on-surface font-label-sm text-label-sm font-mono">{e.duration}</span>}
        <span className="absolute inset-0 m-auto w-12 h-12 rounded-full bg-primary-container/90 text-on-primary-container flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
            play_arrow
          </span>
        </span>
      </div>
      <div className="p-space-md flex flex-col gap-1 flex-1">
        <div className="flex items-center justify-between font-label-sm text-label-sm font-mono">
          <span className="text-tertiary">{e.number ? `EPISODE ${String(e.number).padStart(2, "0")}` : "CLIP"}</span>
          <span className="text-outline">{e.viewCount ? `${e.viewCount.toLocaleString("en-IN")} views` : ""}</span>
        </div>
        <h3 className="font-headline-sm text-headline-sm text-on-surface group-hover:text-secondary transition-colors">{e.guest ? `with ${e.guest}` : e.title}</h3>
        <p className="mt-auto pt-space-xs font-label-sm text-label-sm text-outline uppercase">{fmtDate(e.date) ?? e.published}</p>
      </div>
    </a>
  );
}
