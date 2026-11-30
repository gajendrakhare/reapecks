import type { SpotifyTrack } from "@/lib/real-data";
import { fmtYear } from "@/lib/format";
import { toPlayable } from "@/lib/playable";
import PlayButton from "./PlayButton";

const mmss = (ms: number) => `${Math.floor(ms / 60000)}:${String(Math.round((ms % 60000) / 1000)).padStart(2, "0")}`;

export default function TrackCard({ t }: { t: SpotifyTrack }) {
  const others = t.artists.filter((a) => a.toLowerCase() !== "reapecks");
  return (
    <article className="rpk-lift group flex flex-col rounded-xl bg-surface-container/70 border border-white/[0.06] overflow-hidden hover:border-primary-container/50 hover:shadow-[0_8px_32px_-4px_rgba(138,43,226,0.35)] transition-all duration-300">
      <div className="relative aspect-square w-full overflow-hidden bg-surface-container-lowest">
        {t.cover && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={t.cover} alt={`${t.title} cover art`} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        )}
        {t.explicit && <span className="absolute top-2 left-2 px-1.5 py-0.5 rounded bg-surface-container-lowest/80 text-on-surface-variant font-label-sm text-label-sm">E</span>}
        {t.previewUrl && <PlayButton track={toPlayable(t)} className="absolute bottom-3 right-3" />}
      </div>
      <div className="p-space-md flex flex-col gap-1 flex-1">
        <div className="flex items-center justify-between font-label-sm text-label-sm text-outline font-mono">
          <span>{fmtYear(t.release) ?? "Single"}</span>
          <span>{mmss(t.durationMs)}</span>
        </div>
        <h3 className="notranslate font-headline-sm text-headline-sm text-on-surface font-bold truncate group-hover:text-secondary transition-colors" translate="no" title={t.title}>
          {t.title}
        </h3>
        <p className="notranslate font-body-sm text-body-sm text-on-surface-variant truncate" translate="no" title={t.artists.join(", ")}>
          {others.length ? `with ${others.join(", ")}` : "Reapecks"}
        </p>
        <a href={t.url} target="_blank" rel="noreferrer" className="mt-auto pt-space-sm inline-flex items-center gap-1 font-label-sm text-label-sm uppercase text-on-surface-variant hover:text-[#1DB954] transition-colors">
          <span className="material-symbols-outlined text-[16px]">graphic_eq</span> Listen on Spotify
        </a>
      </div>
    </article>
  );
}
