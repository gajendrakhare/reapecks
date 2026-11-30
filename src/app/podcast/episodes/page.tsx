import type { Metadata } from "next";
import Link from "next/link";
import EpisodeBrowser from "@/components/EpisodeBrowser";
import Visualizer from "@/components/fx/Visualizer";
import { btnPrimary } from "@/components/ui";
import { episodeViews, fullEpisodes, getRealData } from "@/lib/real-data";

export const revalidate = 300; // 5 min - YouTube uploads refresh instantly via /api/youtube-push
export const metadata: Metadata = {
  title: "All episodes · Don't Tell Anyone",
  description: "Every episode of the Don't Tell Anyone (DTA) podcast hosted by Reapecks — search by guest, sort by newest or most viewed.",
};

export default async function AllEpisodesPage() {
  const d = await getRealData();
  const eps = fullEpisodes(d);
  const first = eps.at(-1);

  return (
    <>
      <section className="relative w-full overflow-hidden bg-surface-container-lowest -mt-20 pt-28 pb-12 px-gutter-mobile sm:px-gutter">
        <div className="pointer-events-none absolute inset-0 rpk-grid" />
        <div className="pointer-events-none absolute -top-32 left-1/3 w-[520px] h-[520px] max-w-[120vw] rounded-full bg-primary-container/20 blur-[150px] rpk-float" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 opacity-40 [mask-image:linear-gradient(to_top,#000_30%,transparent)]">
          <Visualizer bars={84} intensity={0.7} />
        </div>
        <div className="relative max-w-[1440px] mx-auto space-y-space-md">
          <nav aria-label="Breadcrumb" className="font-label-sm text-label-sm uppercase text-outline flex items-center gap-1">
            <Link href="/podcast" className="hover:text-secondary inline-flex items-center gap-1">
              <span className="material-symbols-outlined text-[16px]">arrow_back</span>Podcast
            </Link>
            <span>/</span>
            <span className="text-on-surface-variant">All episodes</span>
          </nav>
          <h1 className="font-headline-xl-mobile text-headline-xl-mobile md:font-headline-xl md:text-headline-xl uppercase leading-none">
            All <span className="bg-gradient-to-r from-primary via-secondary to-tertiary bg-clip-text text-transparent">episodes</span>
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
            {eps.length} full episodes of Don&apos;t Tell Anyone
            {first?.guest ? `, starting with ${first.guest} in Episode 1` : ""}. {episodeViews(d).toLocaleString("en-IN")} views on YouTube so far.
          </p>
        </div>
      </section>

      <section className="relative w-full px-gutter-mobile sm:px-gutter py-12 md:py-16">
        <div className="max-w-[1440px] mx-auto">
          <EpisodeBrowser episodes={eps} />
          <div className="mt-space-xl flex flex-wrap justify-center gap-space-sm">
            <a href={`${d.youtube.url}/videos`} target="_blank" rel="noreferrer" className={btnPrimary}>
              <span className="material-symbols-outlined text-[18px]">smart_display</span>Open the channel on YouTube
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
