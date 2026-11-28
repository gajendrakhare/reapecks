"use client";

import { useEffect, useState } from "react";
import { playTrack } from "@/lib/events";
import type { Track } from "@/lib/tracks";
import { EqBars } from "./fx/VinylDeck";

/** Plays a real preview in the master player and mirrors the player's state. */
export default function PlayButton({ track, className = "", size = "md" }: { track: Track; className?: string; size?: "sm" | "md" | "lg" }) {
  const [state, setState] = useState<"idle" | "playing" | "paused">("idle");

  useEffect(() => {
    const on = (e: Event) => {
      const { id, playing } = (e as CustomEvent<{ id?: string; playing: boolean }>).detail;
      setState(id === track.id ? (playing ? "playing" : "paused") : "idle");
    };
    window.addEventListener("rpk:now", on);
    return () => window.removeEventListener("rpk:now", on);
  }, [track.id]);

  const dims = size === "lg" ? "w-14 h-14 text-[30px]" : size === "sm" ? "w-9 h-9 text-[20px]" : "w-11 h-11 text-[24px]";
  return (
    <button
      type="button"
      onClick={() => playTrack(track)}
      aria-label={`${state === "playing" ? "Pause" : "Play"} ${track.title} preview`}
      className={`group/play ${dims} rounded-full flex items-center justify-center transition-all shadow-md ${
        state === "playing" ? "bg-secondary-container text-on-secondary-container shadow-[0_0_20px_rgba(0,238,252,0.5)]" : "bg-primary-container text-on-primary-container hover:scale-110"
      } ${className}`}
    >
      {state === "playing" ? (
        <>
          {/* live equalizer while playing; pause icon on hover/focus */}
          <EqBars className="h-[45%] group-hover/play:hidden group-focus-visible/play:hidden" />
          <span className="material-symbols-outlined hidden group-hover/play:inline group-focus-visible/play:inline" style={{ fontVariationSettings: "'FILL' 1", fontSize: "inherit" }}>
            pause
          </span>
        </>
      ) : (
        <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1", fontSize: "inherit" }}>
          play_arrow
        </span>
      )}
    </button>
  );
}
