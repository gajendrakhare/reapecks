"use client";

import { useEffect, useState } from "react";
import { playTrack } from "@/lib/events";
import type { Track } from "@/lib/tracks";

/**
 * Turntable showing a real release. The record spins and the tonearm drops
 * only while this track is actually playing in the master player.
 */
export default function VinylDeck({ track, caption }: { track: Track; caption: string }) {
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const on = (e: Event) => {
      const { id, playing } = (e as CustomEvent<{ id?: string; playing: boolean }>).detail;
      setPlaying(id === track.id && playing);
    };
    window.addEventListener("rpk:now", on);
    return () => window.removeEventListener("rpk:now", on);
  }, [track.id]);

  return (
    <div className="relative w-full max-w-[460px] mx-auto aspect-square select-none">
      {/* platter */}
      <div className="absolute inset-[4%] rounded-full bg-[#0b0b12] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9),inset_0_0_0_1px_rgba(255,255,255,0.06)]" />
      {/* record */}
      <button
        type="button"
        onClick={() => playTrack(track)}
        aria-label={`${playing ? "Pause" : "Play"} ${track.title} preview`}
        className={`group absolute inset-[7%] rounded-full rpk-spin ${playing ? "is-playing" : ""}`}
      >
        <span
          className="absolute inset-0 rounded-full"
          style={{
            background:
              "repeating-radial-gradient(circle at 50% 50%, #111118 0 2px, #191922 2px 3px), radial-gradient(circle, #1a1a24, #050508)",
          }}
        />
        {/* light sheen */}
        <span
          className="absolute inset-0 rounded-full opacity-60 mix-blend-screen"
          style={{ background: "conic-gradient(from 20deg, transparent 0 12%, rgba(220,184,255,0.18) 18%, transparent 26% 62%, rgba(0,238,252,0.14) 68%, transparent 76%)" }}
        />
        {/* label = real cover art */}
        <span className="absolute inset-[31%] rounded-full overflow-hidden ring-4 ring-black/60">
          {track.cover && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={track.cover} alt="" className="w-full h-full object-cover" />
          )}
        </span>
        <span className="absolute inset-[48.5%] rounded-full bg-[#0b0b12] ring-1 ring-white/20" />
      </button>

      {/* centre play control (doesn't spin) */}
      <span
        aria-hidden
        className={`pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300 ${
          playing ? "opacity-0 scale-75" : "bg-primary-container/90 text-on-primary-container shadow-[0_0_40px_rgba(138,43,226,0.7)]"
        }`}
      >
        <span className="material-symbols-outlined text-[36px]" style={{ fontVariationSettings: "'FILL' 1" }}>
          play_arrow
        </span>
      </span>

      {/* tonearm */}
      <svg
        aria-hidden
        viewBox="0 0 100 100"
        className="absolute right-[-2%] top-[2%] w-[44%] h-[44%] origin-[82%_14%] transition-transform duration-700 ease-out"
        style={{ transform: `rotate(${playing ? 24 : 0}deg)` }}
      >
        <circle cx="82" cy="14" r="9" fill="#2a2931" stroke="#4c4354" />
        <circle cx="82" cy="14" r="3.5" fill="#988ca0" />
        <path d="M82 14 L70 70 L58 88" fill="none" stroke="#cfc2d7" strokeWidth="2.6" strokeLinecap="round" />
        <rect x="50" y="84" width="14" height="9" rx="2" transform="rotate(-30 57 88)" fill="#8a2be2" />
      </svg>

      {/* caption */}
      <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 translate-y-full w-[88%] text-center pt-space-md">
        <div className="font-label-sm text-label-sm text-tertiary uppercase flex items-center justify-center gap-2">
          {playing ? <EqBars /> : <span className="w-1.5 h-1.5 rounded-full bg-tertiary" />}
          {playing ? "Now playing" : caption}
        </div>
        <div className="notranslate font-headline-sm text-headline-sm text-on-surface truncate" translate="no">{track.title}</div>
        <div className="notranslate font-body-sm text-body-sm text-on-surface-variant truncate" translate="no">{track.artist}</div>
      </div>
    </div>
  );
}

export function EqBars({ className = "h-3" }: { className?: string }) {
  return (
    <span aria-hidden className={`inline-flex items-end gap-[2px] ${className}`}>
      {[0, 1, 2, 3].map((i) => (
        <span key={i} className="rpk-eq w-[3px] rounded-sm bg-current" style={{ animationDelay: `${i * -0.22}s` }} />
      ))}
    </span>
  );
}
