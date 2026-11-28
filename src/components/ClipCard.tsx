import { fmtCount } from "@/lib/format";

export interface Clip {
  id: string;
  title: string;
  url: string;
  thumbnail: string;
  views: number;
}

/** Vertical short-video card (YouTube Shorts / highlight clips). */
export default function ClipCard({ c }: { c: Clip }) {
  return (
    <a href={c.url} target="_blank" rel="noreferrer" className="rpk-lift group block rounded-xl overflow-hidden bg-surface-container border border-white/[0.06] hover:border-secondary-container/40 hover:shadow-[0_8px_32px_-4px_rgba(0,240,255,0.25)]">
      <div className="relative aspect-[9/14] overflow-hidden bg-surface-container-lowest">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={c.thumbnail} alt="" loading="lazy" className="w-full h-full object-cover scale-[1.35] group-hover:scale-[1.45] transition-transform duration-500" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
        <span className="absolute top-2 left-2 inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-black/70 font-label-sm text-label-sm text-on-surface">
          <span className="material-symbols-outlined text-[14px]" style={{ fontVariationSettings: "'FILL' 1" }}>
            play_arrow
          </span>
          {fmtCount(c.views)}
        </span>
        <p className="absolute bottom-0 p-space-sm font-body-sm text-body-sm text-on-surface line-clamp-3">{c.title}</p>
      </div>
    </a>
  );
}
