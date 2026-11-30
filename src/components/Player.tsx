"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { getEngine, hash } from "@/lib/audio-engine";
import { toast } from "@/lib/events";
import { fmtTime, type Track } from "@/lib/tracks";

const BARS = 48;

export default function Player({ tracks }: { tracks: Track[] }) {
  const [queue, setQueue] = useState<Track[]>(tracks);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [pos, setPos] = useState(0);
  const [duration, setDuration] = useState(30);
  const [volume, setVolume] = useState(0.8);
  const [levels, setLevels] = useState<number[]>([]);
  const [hover, setHover] = useState<{ x: number; t: number } | null>(null);
  const waveRef = useRef<HTMLDivElement>(null);
  const volRef = useRef<HTMLDivElement>(null);
  const track = queue[index];

  const shape = useMemo(() => {
    let s = hash(track?.title ?? "");
    return Array.from({ length: BARS }, (_, i) => {
      s = (s * 1664525 + 1013904223) >>> 0;
      const env = 0.55 + 0.45 * Math.sin((i / BARS) * Math.PI);
      return 0.2 + 0.8 * env * (s / 4294967296);
    });
  }, [track?.title]);

  const start = useCallback(async (q: Track[], i: number) => {
    const e = getEngine();
    e.load(q[i]);
    setPos(0);
    try {
      await e.play();
      setPlaying(true);
    } catch {
      setPlaying(false);
    }
  }, []);

  const next = useCallback(() => {
    const i = (index + 1) % queue.length;
    setIndex(i);
    start(queue, i);
  }, [index, queue, start]);

  const prev = useCallback(() => {
    const e = getEngine();
    if (e.position() > 3) return e.seek(0);
    const i = (index - 1 + queue.length) % queue.length;
    setIndex(i);
    start(queue, i);
  }, [index, queue, start]);

  const toggle = useCallback(async () => {
    const e = getEngine();
    if (!track) return;
    if (e.track?.id !== track.id) return start(queue, index);
    if (e.playing) {
      e.pause();
      setPlaying(false);
    } else {
      await e.play().catch(() => {});
      setPlaying(e.playing);
    }
  }, [track, queue, index, start]);

  // play requests from buttons on the pages
  useEffect(() => {
    const onPlay = (ev: Event) => {
      const t = (ev as CustomEvent<Track>).detail;
      if (getEngine().track?.id === t.id) return void toggle();
      let i = queue.findIndex((q) => q.id === t.id);
      let q = queue;
      if (i === -1) {
        i = index + 1;
        q = [...queue.slice(0, i), t, ...queue.slice(i)];
        setQueue(q);
      }
      setIndex(i);
      start(q, i);
    };
    const onToggle = () => toggle();
    window.addEventListener("rpk:play", onPlay);
    window.addEventListener("rpk:toggle", onToggle);
    return () => {
      window.removeEventListener("rpk:play", onPlay);
      window.removeEventListener("rpk:toggle", onToggle);
    };
  }, [queue, index, start, toggle]);

  useEffect(() => {
    const e = getEngine();
    e.onEnded = next;
    e.onError = () => {
      setPlaying(false);
      toast("This preview couldn't load — opening the full track instead", "error");
      if (e.track) window.open(e.track.url, "_blank", "noopener,noreferrer");
    };
  }, [next]);

  // tell the page which track is playing (cards show a "playing" state)
  useEffect(() => {
    window.dispatchEvent(new CustomEvent("rpk:now", { detail: { id: track?.id, playing } }));
  }, [track?.id, playing]);

  // playhead + meters
  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    const loop = () => {
      const e = getEngine();
      setPos(e.position());
      setDuration(e.duration());
      setLevels(e.levels(8));
      if (!e.playing) setPlaying(false);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [playing]);

  // keyboard: space toggles (ignored while typing or on focused controls)
  useEffect(() => {
    const onKey = (ev: KeyboardEvent) => {
      if ((ev.target as HTMLElement).closest("input, textarea, select, [contenteditable], button, a, iframe")) return;
      if (ev.code === "Space") {
        ev.preventDefault();
        toggle();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [toggle]);

  if (!track) return null;
  const progress = duration ? Math.min(1, pos / duration) : 0;

  const ratioFromEvent = (ev: React.PointerEvent, el: HTMLElement | null) => {
    if (!el) return 0;
    const r = el.getBoundingClientRect();
    return Math.max(0, Math.min(1, (ev.clientX - r.left) / r.width));
  };

  const seekTo = async (ratio: number) => {
    const e = getEngine();
    if (e.track?.id !== track.id) await start(queue, index);
    e.seek(ratio * e.duration());
    setPos(ratio * e.duration());
  };

  const setVol = (ev: React.PointerEvent) => {
    const v = ratioFromEvent(ev, volRef.current);
    getEngine().setVolume(v);
    setVolume(v);
  };

  const meter = levels.length ? levels.reduce((a, b) => a + b, 0) / levels.length : 0;

  return (
    <aside className="fixed bottom-0 left-0 w-full z-40 bg-surface-container-lowest/90 backdrop-blur-2xl shadow-[0_-8px_32px_rgba(0,0,0,0.8)]" aria-label="Master audio player">
      <div className="sm:hidden absolute top-0 left-0 right-0 h-1 bg-surface-variant cursor-pointer" onPointerDown={(ev) => seekTo(ratioFromEvent(ev, ev.currentTarget))} aria-hidden>
        <div className="h-full bg-gradient-to-r from-primary-container to-secondary-container" style={{ width: `${progress * 100}%` }} />
      </div>
      <div className="h-20 sm:h-24 w-full px-gutter-mobile sm:px-gutter flex items-center justify-between gap-space-md sm:gap-space-lg">
        <div className="flex items-center gap-space-md min-w-0 flex-1 sm:flex-none sm:w-[220px] lg:w-auto lg:min-w-[240px] max-w-[340px]">
          <a href={track.url} target="_blank" rel="noreferrer" title="Open on Spotify / YouTube" className="relative w-12 h-12 rounded bg-surface-container-high overflow-hidden shrink-0 flex items-center justify-center">
            {track.cover ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={track.cover} alt="" className="absolute inset-0 w-full h-full object-cover" />
            ) : (
              <span className="material-symbols-outlined text-secondary">album</span>
            )}
            <div className="absolute bottom-0 left-0 right-0 flex items-end gap-px h-full pointer-events-none opacity-80">
              {levels.slice(0, 6).map((l, i) => (
                <div key={i} className="flex-1 bg-gradient-to-t from-tertiary via-secondary-container to-primary-container" style={{ height: `${Math.min(100, l * 120)}%` }} />
              ))}
            </div>
          </a>
          <div className="overflow-hidden">
            <div className="flex items-center gap-space-xs">
              <span className="font-label-sm text-label-sm text-tertiary uppercase truncate">{playing ? "On Air" : track.tag}</span>
              <span className={`w-1 h-1 rounded-full shrink-0 ${playing ? "bg-tertiary animate-pulse" : "bg-outline"}`} />
            </div>
            <div className="notranslate font-headline-sm text-body-md font-bold truncate text-on-surface" translate="no">{track.title}</div>
            <div className="notranslate font-label-sm text-label-sm truncate text-on-surface-variant" translate="no">{track.artist}</div>
          </div>
        </div>

        <div className="sm:flex-1 max-w-2xl flex flex-col items-center justify-center gap-1 shrink-0 sm:shrink sm:min-w-0">
          <div className="flex items-center gap-space-md">
            <button aria-label="Previous track" onClick={prev} className="text-on-surface-variant hover:text-on-surface transition-colors" type="button">
              <span className="material-symbols-outlined text-[20px]">skip_previous</span>
            </button>
            <button
              aria-label={playing ? "Pause" : "Play"}
              onClick={toggle}
              className="w-11 h-11 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center hover:bg-secondary-container hover:text-on-secondary-container transition-all"
              style={{ boxShadow: `0 0 ${16 + meter * 40}px rgba(0,238,252,${0.4 + meter * 0.5})` }}
              type="button"
            >
              <span className="material-symbols-outlined text-[24px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                {playing ? "pause" : "play_arrow"}
              </span>
            </button>
            <button aria-label="Next track" onClick={next} className="text-on-surface-variant hover:text-on-surface transition-colors" type="button">
              <span className="material-symbols-outlined text-[20px]">skip_next</span>
            </button>
          </div>
          <div className="w-full hidden sm:flex items-center gap-space-sm">
            <span className="font-label-sm text-label-sm text-on-surface-variant font-mono tabular-nums">{fmtTime(pos)}</span>
            <div
              ref={waveRef}
              role="slider"
              aria-label="Seek"
              aria-valuemin={0}
              aria-valuemax={Math.round(duration)}
              aria-valuenow={Math.round(pos)}
              tabIndex={0}
              onKeyDown={(ev) => {
                if (ev.key === "ArrowRight") seekTo((pos + 5) / duration);
                if (ev.key === "ArrowLeft") seekTo(Math.max(0, pos - 5) / duration);
              }}
              onPointerDown={(ev) => seekTo(ratioFromEvent(ev, waveRef.current))}
              onPointerMove={(ev) => {
                const r = ratioFromEvent(ev, waveRef.current);
                setHover({ x: r * 100, t: r * duration });
              }}
              onPointerLeave={() => setHover(null)}
              className="relative flex-1 min-w-0 h-6 flex items-center justify-between gap-px cursor-pointer group"
            >
              {shape.map((h, i) => {
                const played = i / BARS < progress;
                const head = played && (i + 1) / BARS >= progress - 3 / BARS;
                const live = playing && levels.length ? 0.75 + 0.5 * levels[i % levels.length] : 1;
                return (
                  <div
                    key={i}
                    className={`w-1 shrink rounded-sm transition-[height] duration-100 ${head ? "bg-primary" : played ? "bg-secondary" : "bg-surface-variant group-hover:bg-outline-variant"}`}
                    // rounded so the server HTML and the browser's CSS normalisation match (hydration)
                    style={{ height: `${Math.round(Math.max(4, Math.min(24, h * 24 * live)) * 10) / 10}px` }}
                  />
                );
              })}
              {hover && (
                <>
                  <div className="absolute top-0 bottom-0 w-px bg-secondary-container pointer-events-none" style={{ left: `${hover.x}%` }} />
                  <div className="absolute -top-6 -translate-x-1/2 px-1.5 py-0.5 rounded bg-surface-container-highest text-secondary font-label-sm text-label-sm font-mono pointer-events-none" style={{ left: `${hover.x}%` }}>
                    {fmtTime(hover.t)}
                  </div>
                </>
              )}
            </div>
            <span className="font-label-sm text-label-sm text-on-surface-variant font-mono tabular-nums">{fmtTime(duration)}</span>
          </div>
        </div>

        <div className="hidden lg:flex items-center gap-space-md shrink-0 justify-end">
          <div className="flex items-center gap-1 text-on-surface-variant">
            <button
              type="button"
              aria-label={volume ? "Mute" : "Unmute"}
              onClick={() => {
                const v = volume ? 0 : 0.8;
                getEngine().setVolume(v);
                setVolume(v);
              }}
            >
              <span className="material-symbols-outlined text-[18px]">{volume === 0 ? "volume_off" : volume < 0.4 ? "volume_down" : "volume_up"}</span>
            </button>
            <div
              ref={volRef}
              role="slider"
              aria-label="Volume"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(volume * 100)}
              className="w-16 h-3 flex items-center cursor-pointer"
              onPointerDown={(ev) => {
                (ev.target as HTMLElement).setPointerCapture(ev.pointerId);
                setVol(ev);
              }}
              onPointerMove={(ev) => ev.buttons === 1 && setVol(ev)}
            >
              <div className="w-full h-1 rounded-full bg-surface-variant overflow-hidden">
                <div className="h-full bg-tertiary" style={{ width: `${volume * 100}%` }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
