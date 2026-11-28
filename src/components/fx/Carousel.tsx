"use client";

import { Children, useCallback, useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Horizontal carousel: native swipe / trackpad scrolling with snap points,
 * arrow buttons, a progress bar and keyboard support (← → when focused).
 * `itemClass` sets the width of each slide per breakpoint.
 */
export default function Carousel({
  children,
  label,
  itemClass = "w-[82%] sm:w-[46%] lg:w-[31%] xl:w-[23.5%]",
}: {
  children: ReactNode;
  label: string;
  itemClass?: string;
}) {
  const track = useRef<HTMLDivElement>(null);
  const [state, setState] = useState({ start: true, end: false, progress: 0, visible: 1 });

  const measure = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setState({
      start: el.scrollLeft <= 4,
      end: el.scrollLeft >= max - 4,
      progress: max > 0 ? el.scrollLeft / max : 1,
      visible: el.scrollWidth > 0 ? el.clientWidth / el.scrollWidth : 1,
    });
  }, []);

  useEffect(() => {
    const el = track.current!;
    measure();
    el.addEventListener("scroll", measure, { passive: true });
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => {
      el.removeEventListener("scroll", measure);
      ro.disconnect();
    };
  }, [measure]);

  const go = (dir: 1 | -1) => {
    const el = track.current!;
    const first = el.firstElementChild as HTMLElement | null;
    const step = first ? first.getBoundingClientRect().width + 16 : el.clientWidth * 0.8;
    // move by as many whole slides as fit on screen
    const n = Math.max(1, Math.floor(el.clientWidth / step));
    el.scrollBy({ left: dir * step * n, behavior: "smooth" });
  };

  const arrow = "w-11 h-11 rounded-full flex items-center justify-center border transition-all disabled:opacity-30 disabled:cursor-not-allowed";

  return (
    <div className="relative" role="region" aria-roledescription="carousel" aria-label={label}>
      <div
        ref={track}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") (e.preventDefault(), go(1));
          if (e.key === "ArrowLeft") (e.preventDefault(), go(-1));
        }}
        className="flex gap-space-md overflow-x-auto snap-x snap-mandatory scroll-smooth pb-space-sm -mx-gutter-mobile px-gutter-mobile sm:mx-0 sm:px-0 [scrollbar-width:none] focus:outline-none focus-visible:ring-1 focus-visible:ring-secondary-container rounded-xl"
      >
        {Children.map(children, (child) => <div className={`snap-start shrink-0 ${itemClass}`}>{child}</div>)}
      </div>

      <div className="mt-space-md flex items-center gap-space-md">
        <div className="relative flex-1 h-1 rounded-full bg-surface-variant overflow-hidden" aria-hidden>
          <div
            className="absolute top-0 h-full rounded-full bg-gradient-to-r from-primary-container to-secondary-container transition-[left] duration-200"
            style={{ width: `${Math.max(8, state.visible * 100)}%`, left: `${state.progress * (100 - Math.max(8, state.visible * 100))}%` }}
          />
        </div>
        <div className="flex gap-space-xs">
          <button type="button" aria-label="Previous" disabled={state.start} onClick={() => go(-1)} className={`${arrow} border-white/15 bg-surface-container hover:border-secondary-container hover:text-secondary`}>
            <span className="material-symbols-outlined">chevron_left</span>
          </button>
          <button type="button" aria-label="Next" disabled={state.end} onClick={() => go(1)} className={`${arrow} border-transparent bg-primary-container text-on-primary-container hover:bg-secondary-container hover:text-on-secondary-container`}>
            <span className="material-symbols-outlined">chevron_right</span>
          </button>
        </div>
      </div>
    </div>
  );
}
