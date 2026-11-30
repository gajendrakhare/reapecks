"use client";

import { useEffect, useState } from "react";

/** "12,345 visitors" in the footer. Counts this browser once (see /api/visit). */
export default function VisitorCount() {
  const [total, setTotal] = useState<number | null>(null);

  useEffect(() => {
    let alive = true;
    fetch("/api/visit", { method: "POST" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => alive && typeof d?.total === "number" && setTotal(d.total))
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  if (total === null) return null;

  return (
    <p className="inline-flex items-center gap-1.5 font-label-sm text-label-sm text-outline" title="Unique visitors to reapecks.com">
      <span className="material-symbols-outlined text-[16px] text-tertiary">visibility</span>
      <span className="text-on-surface-variant tabular-nums">{total.toLocaleString("en-IN")}</span> visitors
    </p>
  );
}
