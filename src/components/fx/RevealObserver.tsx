"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Fades/lifts `[data-reveal]` elements (and the children of `[data-reveal-stagger]`) in as they scroll into view.
 * Only elements that start *below* the fold are hidden first, so there is never a flash of missing content.
 */
export default function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const els: HTMLElement[] = [];
    document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => els.push(el));
    document.querySelectorAll<HTMLElement>("[data-reveal-stagger]").forEach((group) =>
      [...group.children].forEach((c, i) => {
        (c as HTMLElement).style.setProperty("--rpk-delay", `${Math.min(i, 8) * 70}ms`);
        els.push(c as HTMLElement);
      }),
    );

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("rpk-in");
          io.unobserve(e.target);
        }),
      { rootMargin: "0px 0px -8% 0px" },
    );
    for (const el of els) {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.92) continue; // already visible: leave alone
      el.classList.add("rpk-reveal");
      io.observe(el);
    }
    return () => io.disconnect();
  }, [pathname]);

  return null;
}
