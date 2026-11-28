"use client";

import type { Track } from "./tracks";

/**
 * Streams real audio (Spotify previews / podcast clips) through an <audio> element.
 * The element is routed through Web Audio so the player can show live level meters;
 * both Spotify CDNs send `Access-Control-Allow-Origin: *`, which makes that possible.
 */
export class AudioEngine {
  private el: HTMLAudioElement | null = null;
  private ctx: AudioContext | null = null;
  private analyser: AnalyserNode | null = null;
  private routed = false;
  private volume = 0.8;

  track: Track | null = null;
  onEnded: () => void = () => {};
  onError: () => void = () => {};

  private ensure() {
    if (this.el) return this.el;
    const el = new Audio();
    el.crossOrigin = "anonymous";
    el.preload = "auto";
    el.volume = this.volume;
    el.addEventListener("ended", () => this.onEnded());
    el.addEventListener("error", () => this.onError());
    this.el = el;
    return el;
  }

  private route() {
    if (this.routed || !this.el) return;
    try {
      const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new Ctx();
      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 256;
      this.analyser.smoothingTimeConstant = 0.7;
      this.ctx.createMediaElementSource(this.el).connect(this.analyser).connect(this.ctx.destination);
      this.routed = true;
    } catch {
      // meters are optional – playback still works without Web Audio
    }
  }

  load(track: Track) {
    const el = this.ensure();
    this.track = track;
    el.src = track.src;
    el.load();
  }

  get playing() {
    return !!this.el && !this.el.paused && !this.el.ended;
  }

  async play() {
    const el = this.ensure();
    this.route();
    if (this.ctx?.state === "suspended") await this.ctx.resume();
    await el.play();
  }

  pause() {
    this.el?.pause();
  }

  seek(seconds: number) {
    if (!this.el) return;
    const d = this.duration();
    this.el.currentTime = Math.max(0, Math.min(d ? d - 0.05 : 0, seconds));
  }

  setVolume(v: number) {
    this.volume = Math.max(0, Math.min(1, v));
    if (this.el) this.el.volume = this.volume;
  }

  position() {
    return this.el?.currentTime ?? 0;
  }

  duration() {
    const d = this.el?.duration;
    return d && Number.isFinite(d) ? d : 30;
  }

  /** 0..1 levels for `bands` frequency bands (empty while paused). */
  levels(bands: number): number[] {
    if (!this.analyser || !this.playing) return [];
    const data = new Uint8Array(this.analyser.frequencyBinCount);
    this.analyser.getByteFrequencyData(data);
    const per = Math.max(1, Math.floor((data.length * 0.75) / bands));
    return Array.from({ length: bands }, (_, b) => {
      let sum = 0;
      for (let i = 0; i < per; i++) sum += data[b * per + i] ?? 0;
      return sum / per / 255;
    });
  }
}

export function hash(str: string) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) h = Math.imul(h ^ str.charCodeAt(i), 16777619);
  return h >>> 0;
}

/** One shared engine for the whole site (player + visualizers read the same analyser). */
let shared: AudioEngine | null = null;
export const getEngine = () => (shared ??= new AudioEngine());
