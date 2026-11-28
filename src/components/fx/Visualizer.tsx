"use client";

import { useEffect, useRef } from "react";
import { getEngine } from "@/lib/audio-engine";

/**
 * Full-width spectrum visualizer.
 * - Idle: a slow, breathing wave so the hero always feels alive.
 * - While the master player is playing: driven by the real audio analyser (same audio the visitor hears).
 * Pauses when off-screen or the tab is hidden; draws a single still frame for "reduce motion" users.
 */
export default function Visualizer({ bars = 72, className = "", intensity = 1 }: { bars?: number; className?: string; intensity?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const half = Math.ceil(bars / 2);
    const smooth = new Float32Array(half);
    let w = 0, h = 0, raf = 0, visible = true, beat = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (t: number) => {
      const engine = getEngine();
      const live = engine.playing ? engine.levels(half) : [];
      ctx.clearRect(0, 0, w, h);

      // bass energy drives a soft pulse behind the bars
      const bass = live.length ? (live[0] + live[1] + live[2]) / 3 : 0;
      beat += (bass - beat) * 0.2;
      if (beat > 0.05) {
        const g = ctx.createRadialGradient(w / 2, h, 0, w / 2, h, Math.max(w, h) * 0.7);
        g.addColorStop(0, `rgba(138,43,226,${0.25 * beat * intensity})`);
        g.addColorStop(1, "rgba(138,43,226,0)");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
      }

      const gap = 3;
      const bw = Math.max(2, (w - gap * (bars - 1)) / bars);
      const grad = ctx.createLinearGradient(0, h, 0, 0);
      grad.addColorStop(0, "rgba(138,43,226,0.85)");
      grad.addColorStop(0.55, "rgba(0,238,252,0.7)");
      grad.addColorStop(1, "rgba(78,222,163,0.55)");

      for (let i = 0; i < half; i++) {
        // low frequencies in the centre, highs towards the edges
        const idle = 0.12 + 0.1 * (Math.sin(t * 0.0011 + i * 0.32) + 1) * (Math.sin(t * 0.0006 - i * 0.12) + 1.2) / 2;
        const target = live.length ? Math.min(1, live[i] * 1.35 + 0.04) : idle * (1 - i / half * 0.5);
        smooth[i] += (target - smooth[i]) * (live.length ? 0.35 : 0.08);
        const bh = Math.max(3, smooth[i] * h * 0.92 * intensity);
        for (const side of [-1, 1]) {
          const idx = side === 1 ? half + i : half - 1 - i;
          if (idx < 0 || idx >= bars) continue;
          const x = idx * (bw + gap);
          ctx.fillStyle = grad;
          ctx.globalAlpha = 0.9 - (i / half) * 0.45;
          ctx.beginPath();
          ctx.roundRect(x, h - bh, bw, bh, Math.min(3, bw / 2));
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    };

    const loop = (t: number) => {
      if (visible && !document.hidden) draw(t);
      raf = requestAnimationFrame(loop);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(canvas);
    if (reduce) draw(1200);
    else raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, [bars, intensity]);

  return <canvas ref={ref} aria-hidden className={`block w-full h-full ${className}`} />;
}
