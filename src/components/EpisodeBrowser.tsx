"use client";

import { useMemo, useState } from "react";
import type { Episode } from "@/lib/real-data";
import EpisodeCard from "./EpisodeCard";

const SORTS = [
  ["new", "Newest"],
  ["old", "Oldest"],
  ["views", "Most viewed"],
] as const;

/** Searchable, sortable list of every published episode. */
export default function EpisodeBrowser({ episodes }: { episodes: Episode[] }) {
  const [q, setQ] = useState("");
  const [sort, setSort] = useState<(typeof SORTS)[number][0]>("new");
  const shown = useMemo(() => {
    const term = q.toLowerCase().trim();
    const list = episodes.filter((e) => !term || `${e.title} ${e.guest ?? ""}`.toLowerCase().includes(term));
    return [...list].sort((a, b) =>
      sort === "views" ? (b.viewCount ?? 0) - (a.viewCount ?? 0) : sort === "old" ? (a.number ?? 0) - (b.number ?? 0) : (b.number ?? 0) - (a.number ?? 0),
    );
  }, [episodes, q, sort]);

  return (
    <div className="space-y-space-lg">
      <div className="flex flex-col sm:flex-row gap-space-sm sm:items-center justify-between">
        <label className="relative w-full sm:max-w-sm">
          <span className="sr-only">Search episodes</span>
          <span className="material-symbols-outlined pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[18px] text-outline">search</span>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search by guest or title…"
            className="w-full h-11 pl-10 pr-space-sm rounded bg-[rgba(11,11,18,0.8)] border border-white/10 text-on-surface placeholder:text-[#6B7280] font-body-sm text-body-sm focus:outline-none focus:border-secondary-container"
          />
        </label>
        <div className="flex gap-space-xs font-label-md text-label-md uppercase" role="group" aria-label="Sort episodes">
          {SORTS.map(([k, l]) => (
            <button
              key={k}
              type="button"
              onClick={() => setSort(k)}
              aria-pressed={sort === k}
              className={`px-space-md py-2 rounded transition-colors whitespace-nowrap ${sort === k ? "bg-primary-container text-on-primary-container" : "bg-surface-container text-on-surface-variant hover:text-secondary"}`}
            >
              {l}
            </button>
          ))}
        </div>
      </div>
      {shown.length ? (
        <div data-reveal-stagger className="grid gap-space-md sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {shown.map((e) => (
            <EpisodeCard key={e.id} e={e} />
          ))}
        </div>
      ) : (
        <p className="font-body-md text-body-md text-on-surface-variant">No episode matches “{q}”.</p>
      )}
    </div>
  );
}
