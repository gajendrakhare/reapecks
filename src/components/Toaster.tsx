"use client";

import { useEffect, useState } from "react";
import type { ToastKind } from "@/lib/events";

interface T {
  id: number;
  message: string;
  kind: ToastKind;
}

const STYLE: Record<ToastKind, { icon: string; cls: string }> = {
  success: { icon: "check_circle", cls: "text-tertiary shadow-[0_0_16px_0_rgba(16,185,129,0.4)]" },
  error: { icon: "error", cls: "text-error" },
  info: { icon: "tune", cls: "text-secondary shadow-[0_8px_32px_-4px_rgba(0,240,255,0.3)]" },
  live: { icon: "sensors", cls: "text-primary shadow-[0_8px_32px_-4px_rgba(138,43,226,0.35)]" },
};

export default function Toaster() {
  const [items, setItems] = useState<T[]>([]);

  useEffect(() => {
    let n = 0;
    const on = (e: Event) => {
      const { message, kind } = (e as CustomEvent<{ message: string; kind: ToastKind }>).detail;
      const id = ++n;
      setItems((xs) => [...xs.slice(-3), { id, message, kind }]);
      window.setTimeout(() => setItems((xs) => xs.filter((x) => x.id !== id)), kind === "error" ? 6000 : 4200);
    };
    window.addEventListener("rpk:toast", on);
    return () => window.removeEventListener("rpk:toast", on);
  }, []);

  return (
    <div className="fixed right-4 bottom-44 sm:bottom-48 z-[60] flex flex-col gap-2 max-w-[min(380px,calc(100vw-2rem))]" role="status" aria-live="polite">
      {items.map((t) => (
        <div key={t.id} className={`rpk-toast flex items-start gap-2 px-space-md py-3 rounded-lg bg-[rgba(25,25,42,0.92)] backdrop-blur-2xl border border-white/10 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12)] ${STYLE[t.kind].cls}`}>
          <span className="material-symbols-outlined text-[18px] shrink-0">{STYLE[t.kind].icon}</span>
          <span className="font-body-sm text-body-sm text-on-surface">{t.message}</span>
        </div>
      ))}
    </div>
  );
}
