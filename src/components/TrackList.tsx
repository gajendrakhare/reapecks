"use client";

import { useEffect, useState } from "react";
import type { SpotifyTrack } from "@/lib/real-data";
import { fmtDate } from "@/lib/format";
import { toPlayable } from "@/lib/playable";
import PlayButton from "./PlayButton";
import { EqBars } from "./fx/VinylDeck";

const mmss = (ms: number) => `${Math.floor(ms / 60000)}:${String(Math.round((ms % 60000) / 1000)).padStart(2, "0")}`;

/** Ranked tracklist; the row that is playing in the master player lights up with a live equalizer. */
export default function TrackList({ tracks }: { tracks: SpotifyTrack[] }) {
  const [now, setNow] = useState<{ id?: string; playing: boolean }>({ playing: false });

  useEffect(() => {
    const on = (e: Event) => setNow((e as CustomEvent<{ id?: string; playing: boolean }>).detail);
    window.addEventListener("rpk:now", on);
    return () => window.removeEventListener("rpk:now", on);
  }, []);

  return (
    <ol data-reveal-stagger className="rounded-xl border border-white/[0.06] bg-surface-container/50 backdrop-blur-xl divide-y divide-white/[0.06] overflow-hidden">
      {tracks.map((t, i) => {
        const active = now.id === t.id;
        return (
          <li
            key={t.id}
            className={`group relative grid grid-cols-[auto_1fr] sm:grid-cols-[2.5rem_auto_1fr_auto_auto_auto] items-center gap-space-md px-space-md py-space-sm transition-colors ${
              active ? "bg-primary-container/15" : "hover:bg-surface-container-high/60"
            }`}
          >
            {active && <span className="absolute left-0 inset-y-0 w-1 bg-gradient-to-b from-primary-container to-secondary-container" aria-hidden />}
            <span className={`hidden sm:flex justify-end font-label-md text-label-md font-mono ${active ? "text-secondary" : "text-outline"}`}>
              {active && now.playing ? <EqBars className="h-4" /> : String(i + 1).padStart(2, "0")}
            </span>
            <div className="flex items-center gap-space-sm">
              {t.previewUrl ? <PlayButton track={toPlayable(t)} size="sm" /> : <span className="w-9" />}
              {t.cover && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={t.cover} alt="" loading="lazy" className={`w-12 h-12 rounded object-cover shrink-0 transition-transform ${active ? "scale-105 shadow-[0_0_20px_rgba(138,43,226,0.5)]" : ""}`} />
              )}
            </div>
            <div className="min-w-0 hidden sm:block notranslate" translate="no">
              <div className={`font-body-md text-body-md font-semibold truncate ${active ? "text-secondary" : "text-on-surface"}`}>
                {t.title}
                {t.explicit && <span className="ml-2 px-1 rounded bg-surface-container-highest font-label-sm text-label-sm text-on-surface-variant align-middle">E</span>}
              </div>
              <div className="font-body-sm text-body-sm text-on-surface-variant truncate">{t.artists.join(", ")}</div>
            </div>
            {/* mobile: title next to the cover */}
            <div className="min-w-0 sm:hidden notranslate" translate="no">
              <div className={`font-body-md text-body-md font-semibold truncate ${active ? "text-secondary" : "text-on-surface"}`}>{t.title}</div>
              <div className="font-body-sm text-body-sm text-on-surface-variant truncate">{t.artists.join(", ")}</div>
            </div>
            <span className="hidden md:block font-label-sm text-label-sm text-outline font-mono">{fmtDate(t.release)}</span>
            <span className="hidden sm:block font-label-sm text-label-sm text-outline font-mono">{mmss(t.durationMs)}</span>
            <a
              href={t.url}
              target="_blank"
              rel="noreferrer"
              aria-label={`${t.title} on Spotify`}
              className="hidden sm:flex w-9 h-9 rounded-full items-center justify-center text-on-surface-variant hover:text-[#1DB954] hover:bg-surface-container-highest transition-colors"
            >
              <span className="material-symbols-outlined text-[20px]">open_in_new</span>
            </a>
          </li>
        );
      })}
    </ol>
  );
}
