"use client";

import type { Track } from "./tracks";

export type ToastKind = "success" | "error" | "info" | "live";

export const playTrack = (track: Track) => window.dispatchEvent(new CustomEvent<Track>("rpk:play", { detail: track }));
export const togglePlayback = () => window.dispatchEvent(new Event("rpk:toggle"));
export const toast = (message: string, kind: ToastKind = "success") =>
  window.dispatchEvent(new CustomEvent("rpk:toast", { detail: { message, kind } }));
