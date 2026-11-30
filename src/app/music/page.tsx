import type { Metadata } from "next";
import PlayButton from "@/components/PlayButton";
import TrackCard from "@/components/TrackCard";
import TrackList from "@/components/TrackList";
import Carousel from "@/components/fx/Carousel";
import CoverFan from "@/components/fx/CoverFan";
import Marquee from "@/components/fx/Marquee";
import Spotlight from "@/components/fx/Spotlight";
import Visualizer from "@/components/fx/Visualizer";
import { Section, SectionHeader, Stat, btnGhost, btnPrimary } from "@/components/ui";
import { toPlayable } from "@/lib/playable";
import { collaborators, getRealData } from "@/lib/real-data";

export const revalidate = 300; // 5 min - YouTube uploads refresh instantly via /api/youtube-push
export const metadata: Metadata = {
  title: "Music",
  description: "Reapecks' most popular tracks on Spotify, with previews, release dates and collaborators.",
};

const SPOTIFY_ARTIST_ID = "1cJDuxx4WeP2RvwWZX7Ohq";

export default async function MusicPage() {
  const d = await getRealData();
  const tracks = d.spotify.topTracks;
  const byDate = [...tracks].filter((t) => t.release).sort((a, b) => b.release!.localeCompare(a.release!));
  const collabs = collaborators(d);
  const first = tracks.find((t) => t.previewUrl);
  const years = byDate.length ? `${byDate.at(-1)!.release!.slice(0, 4)}–${byDate[0].release!.slice(0, 4)}` : "";

  return (
    <>
      {/* HERO */}
      <Spotlight className="relative w-full overflow-hidden bg-surface-container-lowest -mt-20">
        <div className="pointer-events-none absolute inset-0 rpk-grid" />
        <div className="pointer-events-none absolute -top-40 right-0 w-[620px] h-[620px] max-w-[120vw] rounded-full bg-primary-container/25 blur-[150px] rpk-float" />
        <div className="pointer-events-none absolute bottom-0 -left-40 w-[520px] h-[520px] max-w-[120vw] rounded-full bg-tertiary/10 blur-[160px] rpk-float-slow" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[34%] opacity-60 [mask-image:linear-gradient(to_top,#000_35%,transparent)]">
          <Visualizer bars={96} />
        </div>

        <div className="relative z-[2] max-w-[1440px] mx-auto px-gutter-mobile sm:px-gutter pt-28 md:pt-32 pb-20 md:pb-24 grid lg:grid-cols-12 gap-x-space-xl gap-y-14 items-center">
          <div className="lg:col-span-6 space-y-space-lg">
            <div className="flex flex-wrap gap-space-xs">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface-container-highest/80 backdrop-blur font-label-sm text-label-sm text-tertiary uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-tertiary animate-pulse" />
                {d.spotify.monthlyListeners} monthly listeners
              </span>
              <span className="px-2.5 py-1 rounded-full bg-surface-container-highest/80 backdrop-blur font-label-sm text-label-sm text-primary uppercase">Spotify artist</span>
            </div>
            <h1 className="font-headline-xl-mobile text-headline-xl-mobile md:font-headline-xl md:text-headline-xl uppercase leading-[0.95]">
              The
              <br />
              <span className="bg-gradient-to-r from-primary via-secondary to-tertiary bg-clip-text text-transparent">Music</span>
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-xl">
              {tracks.length} most-played tracks on Spotify{years ? `, released ${years}` : ""}, made with {collabs.length} collaborating artists. Every track has a 30-second preview right here.
            </p>
            <div className="flex flex-wrap gap-space-sm items-center">
              {first && (
                <span className="inline-flex items-center gap-space-sm pr-space-md rounded-full bg-surface-container-high/80 backdrop-blur border border-white/10">
                  <PlayButton track={toPlayable(first)} />
                  <span className="font-label-md text-label-md uppercase">Play top tracks</span>
                </span>
              )}
              <a href={d.spotify.url} target="_blank" rel="noreferrer" className={btnPrimary}>
                <span className="material-symbols-outlined text-[18px]">graphic_eq</span>Follow on Spotify
              </a>
            </div>
          </div>
          <div className="lg:col-span-6">
            <CoverFan tracks={tracks} />
          </div>
        </div>
      </Spotlight>

      <Marquee
        label="Collaborating artists"
        items={collabs.map((c, i) => ({ text: c, tone: (["secondary", "primary", "tertiary"] as const)[i % 3] }))}
      />

      {/* NUMBERS */}
      <Section className="!py-10">
        <div data-reveal-stagger className="grid grid-cols-2 lg:grid-cols-4 gap-space-md">
          <Stat value={d.spotify.monthlyListeners ?? "—"} label="Monthly listeners" source="Spotify" href={d.spotify.url} accent="text-tertiary" />
          <Stat value={String(tracks.length)} label="Top tracks" source="Spotify" href={d.spotify.url} accent="text-primary" />
          <Stat value={String(collabs.length)} label="Collaborating artists" source="Spotify credits" href={d.spotify.url} accent="text-secondary" />
          <Stat value={byDate[0]?.release?.slice(0, 4) ?? "—"} label={`Latest release: ${byDate[0]?.title ?? ""}`} source="Spotify" href={byDate[0]?.url ?? d.spotify.url} />
        </div>
      </Section>

      {/* TRACKLIST */}
      <Section>
        <SectionHeader
          kicker="Popular"
          title="Top tracks"
          action={
            <a href={d.spotify.url} target="_blank" rel="noreferrer" className={btnGhost}>
              <span className="material-symbols-outlined text-[18px]">open_in_new</span>Full songs on Spotify
            </a>
          }
        >
          Ranked the way Spotify ranks them. The track that&apos;s playing lights up.
        </SectionHeader>
        <TrackList tracks={tracks} />
      </Section>

      {/* NEWEST — carousel */}
      <Section className="bg-surface-container-lowest">
        <SectionHeader kicker="Release timeline" title="Newest releases">
          Latest first. Swipe or use the arrows.
        </SectionHeader>
        <div data-reveal>
          <Carousel label="Releases, newest first" itemClass="w-[70%] sm:w-[42%] md:w-[31%] lg:w-[23.5%] xl:w-[18.8%]">
            {byDate.map((t) => (
              <TrackCard key={t.id} t={t} />
            ))}
          </Carousel>
        </div>
      </Section>

      {/* COLLABORATORS */}
      <Section>
        <SectionHeader kicker="Credits" title="Collaborators">
          Artists credited alongside Reapecks on these releases, with the tracks they appear on.
        </SectionHeader>
        <ul data-reveal-stagger className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-space-sm">
          {collabs.map((c) => {
            const on = tracks.filter((t) => t.artists.includes(c));
            return (
              <li key={c} className="rpk-lift flex items-center gap-space-sm p-space-sm rounded-xl bg-surface-container/70 border border-white/[0.06] hover:border-primary-container/40">
                <span className="flex -space-x-3 shrink-0">
                  {on
                    .filter((t) => t.cover)
                    .slice(0, 2)
                    .map((t) => (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img key={t.id} src={t.cover!} alt="" loading="lazy" className="w-10 h-10 rounded-full object-cover ring-2 ring-surface-container" />
                    ))}
                </span>
                <span className="min-w-0">
                  <span className="block font-body-md text-body-md text-on-surface font-semibold truncate">{c}</span>
                  <span className="block font-label-sm text-label-sm text-outline truncate">{on.map((t) => t.title).join(" · ")}</span>
                </span>
              </li>
            );
          })}
        </ul>
      </Section>

      {/* OFFICIAL SPOTIFY PLAYER */}
      <Section className="!pt-0">
        <SectionHeader kicker="Full songs" title="Listen on Spotify" />
        <div data-reveal className="relative">
          <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-[#1DB954]/30 via-primary-container/20 to-secondary-container/20 blur-xl opacity-60" />
          <iframe
            title="Reapecks on Spotify"
            src={`https://open.spotify.com/embed/artist/${SPOTIFY_ARTIST_ID}?utm_source=generator&theme=0`}
            className="relative w-full h-[452px] rounded-xl border-0"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
          />
        </div>
      </Section>

      {/* OFFICIAL SOUNDCLOUD PLAYER */}
      <Section className="!pt-0">
        <SectionHeader
          kicker="Official profile"
          title="Listen on SoundCloud"
          action={
            <a href="https://soundcloud.com/user-112001355" target="_blank" rel="noreferrer" className={btnGhost}>
              <span className="material-symbols-outlined text-[18px]">open_in_new</span>Open SoundCloud
            </a>
          }
        />
        <div data-reveal className="relative">
          <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-[#FF5500]/25 via-primary-container/20 to-secondary-container/20 blur-xl opacity-60" />
          <iframe
            title="Reapecks on SoundCloud"
            src="https://w.soundcloud.com/player/?url=https%3A//soundcloud.com/user-112001355&color=%23ff5500&auto_play=false&hide_related=false&show_comments=true&show_user=true&show_reposts=false&show_teaser=true"
            className="relative w-full h-[450px] rounded-xl border-0"
            allow="autoplay"
            loading="lazy"
          />
        </div>
      </Section>
    </>
  );
}
