import Link from "next/link";
import EpisodeCard from "@/components/EpisodeCard";
import TrackCard from "@/components/TrackCard";
import YouTubeEmbed from "@/components/YouTubeEmbed";
import Marquee from "@/components/fx/Marquee";
import Spotlight from "@/components/fx/Spotlight";
import VinylDeck from "@/components/fx/VinylDeck";
import Visualizer from "@/components/fx/Visualizer";
import { Section, SectionHeader, Stat, btnGhost, btnPrimary } from "@/components/ui";
import { fmtDate } from "@/lib/format";
import { toPlayable } from "@/lib/playable";
import { collaborators, fullEpisodes, getRealData, guests } from "@/lib/real-data";

export const revalidate = 300; // 5 min - YouTube uploads refresh instantly via /api/youtube-push

const list = (xs: string[]) => (xs.length > 1 ? `${xs.slice(0, -1).join(", ")} and ${xs.at(-1)}` : xs[0] ?? "");
/** "A, B, C, D and 10 more artists" */
const listMore = (xs: string[], n: number) => (xs.length > n ? `${xs.slice(0, n).join(", ")} and ${xs.length - n} more artists` : list(xs));

export default async function Home() {
  const d = await getRealData();
  const tracks = d.spotify.topTracks;
  const latestRelease = [...tracks].filter((t) => t.release && t.previewUrl).sort((a, b) => b.release!.localeCompare(a.release!))[0] ?? tracks[0];
  const eps = fullEpisodes(d);
  const latestEp = eps[0];
  const collabs = collaborators(d);
  const guestList = guests(d);

  return (
    <>
      {/* HERO */}
      <Spotlight className="relative w-full overflow-hidden bg-surface-container-lowest -mt-20">
        {/* ambience */}
        <div className="pointer-events-none absolute inset-0 rpk-grid" />
        <div className="pointer-events-none absolute -top-40 -left-32 w-[640px] h-[640px] max-w-[120vw] rounded-full bg-primary-container/25 blur-[150px] rpk-float" />
        <div className="pointer-events-none absolute top-1/3 -right-40 w-[560px] h-[560px] max-w-[120vw] rounded-full bg-secondary-container/12 blur-[170px] rpk-float-slow" />
        {/* live spectrum along the bottom – reacts to the music when something plays */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[34%] opacity-60 [mask-image:linear-gradient(to_top,#000_35%,transparent)]">
          <Visualizer bars={96} />
        </div>

        <div className="relative z-[2] max-w-[1440px] mx-auto px-gutter-mobile sm:px-gutter pt-28 md:pt-32 pb-24 md:pb-28 grid lg:grid-cols-12 gap-x-space-xl gap-y-16 items-center">
          <div className="lg:col-span-7 space-y-space-lg">
            <div className="flex flex-wrap gap-space-xs">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface-container-highest/80 backdrop-blur font-label-sm text-label-sm text-tertiary uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-tertiary animate-pulse" />
                {d.spotify.monthlyListeners} monthly listeners
              </span>
              <span className="px-2.5 py-1 rounded-full bg-surface-container-highest/80 backdrop-blur font-label-sm text-label-sm text-primary uppercase">
                Host · Don&apos;t Tell Anyone
              </span>
            </div>

            <h1 className="relative">
              <span className="sr-only">{d.spotify.name}</span>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/reapecks-logo.png" alt="" width={627} height={229} className="rpk-logo-glow w-full max-w-[560px] h-auto -ml-2" />
            </h1>

            <div className="space-y-space-sm max-w-2xl font-body-lg text-body-lg text-on-surface-variant">
              <p>
                Music on Spotify with <span className="text-on-surface">{listMore(collabs, 4)}</span>.
              </p>
              <p>
                Host of <span className="text-on-surface">Don&apos;t Tell Anyone</span>: {eps.length} episodes of conversations with guests like{" "}
                <span className="text-on-surface">{list(guestList.slice(-4).reverse())}</span>.
              </p>
            </div>

            <div className="flex flex-wrap gap-space-sm">
              <a href={d.spotify.url} target="_blank" rel="noreferrer" className={btnPrimary}>
                <span className="material-symbols-outlined text-[18px]">graphic_eq</span>Listen on Spotify
              </a>
              <Link href="/podcast" className={btnGhost}>
                <span className="material-symbols-outlined text-[18px]">podcasts</span>Watch the podcast
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 pb-20 lg:pb-16">
            {latestRelease?.previewUrl && <VinylDeck track={toPlayable(latestRelease)} caption={`Latest release · ${fmtDate(latestRelease.release) ?? ""}`} />}
          </div>
        </div>
      </Spotlight>

      <Marquee
        label="Collaborators and podcast guests"
        items={[
          ...collabs.map((c) => ({ text: c, tone: "primary" as const })),
          ...guestList.slice().reverse().map((g) => ({ text: g, tone: "secondary" as const })),
        ]}
      />

      {/* REAL NUMBERS */}
      <Section className="!py-10">
        <div data-reveal-stagger className="grid grid-cols-2 lg:grid-cols-4 gap-space-md">
          <Stat value={d.spotify.monthlyListeners ?? "—"} label="Monthly listeners" source="Spotify" href={d.spotify.url} accent="text-tertiary" />
          <Stat value={String(eps.length)} label="Podcast episodes" source="YouTube" href={d.youtube.url} accent="text-primary" />
          <Stat value={d.youtube.subscribers?.replace(/ subscribers?/, "") ?? "—"} label="Podcast subscribers" source="YouTube" href={d.youtube.url} accent="text-secondary" />
          <Stat value={String(collabs.length)} label="Collaborating artists" source="Spotify credits" href={d.spotify.url} />
        </div>
      </Section>

      {/* TOP TRACKS */}
      <Section>
        <SectionHeader
          kicker="Popular on Spotify"
          title="Top Tracks"
          action={
            <Link href="/music" className="inline-flex items-center gap-1 font-label-md text-label-md uppercase text-secondary hover:underline whitespace-nowrap">
              All music <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </Link>
          }
        >
          Press play for a 30-second preview, or open the full track on Spotify.
        </SectionHeader>
        <div data-reveal-stagger className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-space-md">
          {tracks.slice(0, 5).map((t) => (
            <TrackCard key={t.id} t={t} />
          ))}
        </div>
      </Section>

      {/* PODCAST */}
      <Section className="bg-surface-container-lowest">
        <SectionHeader
          kicker={d.podcastSpotify?.showName ?? d.youtube.name}
          title={<>Don&apos;t Tell Anyone</>}
          action={
            <Link href="/podcast" className="inline-flex items-center gap-1 font-label-md text-label-md uppercase text-secondary hover:underline whitespace-nowrap">
              All {eps.length} episodes <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </Link>
          }
        >
          {d.youtube.description.split("\n")[0]}
        </SectionHeader>
        <div className="grid lg:grid-cols-12 gap-space-lg">
          {latestEp && (
            <div className="lg:col-span-7 space-y-space-sm">
              <YouTubeEmbed id={latestEp.id} title={latestEp.title} />
              <div className="flex items-center justify-between gap-space-sm">
                <span className="font-label-sm text-label-sm text-tertiary uppercase">Latest · Episode {latestEp.number}</span>
                <span className="font-label-sm text-label-sm text-outline">{latestEp.viewCount.toLocaleString("en-IN")} views</span>
              </div>
              <h3 className="font-headline-sm text-headline-sm">{latestEp.title}</h3>
            </div>
          )}
          <div className="lg:col-span-5 grid sm:grid-cols-2 lg:grid-cols-1 gap-space-md content-start">
            {eps.slice(1, 3).map((e) => (
              <EpisodeCard key={e.id} e={e} />
            ))}
          </div>
        </div>
      </Section>

      {/* PLATFORMS */}
      <Section>
        <SectionHeader kicker="Official profiles" title="Follow Reapecks" />
        <div data-reveal-stagger className="grid md:grid-cols-2 xl:grid-cols-4 gap-space-md">
          {[
            { name: "Spotify", handle: d.spotify.name, href: d.spotify.url, icon: "graphic_eq", color: "#1DB954", meta: `${d.spotify.monthlyListeners} monthly listeners` },
            { name: "SoundCloud", handle: "Reapecks", href: "https://soundcloud.com/user-112001355", icon: "graphic_eq", color: "#FF5500", meta: "Official SoundCloud profile" },
            { name: "YouTube", handle: d.youtube.name, href: d.youtube.url, icon: "smart_display", color: "#FF4E45", meta: `${d.youtube.subscribers} · ${d.youtube.videoCount}` },
            { name: "Instagram", handle: `@${d.instagram.handle}`, href: d.instagram.url, icon: "photo_camera", color: "#F77796", meta: "Official Instagram" },
          ].map((p) => (
            <a key={p.name} href={p.href} target="_blank" rel="noreferrer" className="group p-space-lg rounded-xl bg-surface-container/70 border border-white/[0.06] hover:border-white/20 transition-all flex flex-col gap-space-sm">
              <span className="w-12 h-12 rounded-lg flex items-center justify-center" style={{ background: `${p.color}22`, color: p.color }}>
                <span className="material-symbols-outlined">{p.icon}</span>
              </span>
              <span className="font-label-sm text-label-sm text-outline uppercase">{p.name}</span>
              <span className="font-headline-sm text-headline-sm text-on-surface">{p.handle}</span>
              <span className="font-body-sm text-body-sm text-on-surface-variant">{p.meta}</span>
              <span className="mt-auto pt-space-sm inline-flex items-center gap-1 font-label-sm text-label-sm uppercase" style={{ color: p.color }}>
                Open <span className="material-symbols-outlined text-[16px] group-hover:translate-x-1 transition-transform">arrow_forward</span>
              </span>
            </a>
          ))}
        </div>
      </Section>

      {/* CONTACT */}
      <Section className="!pt-0">
        <div className="relative overflow-hidden p-space-xl rounded-xl bg-surface-container border border-white/[0.06] flex flex-col lg:flex-row items-start lg:items-center justify-between gap-space-lg">
          <div className="pointer-events-none absolute -right-20 -top-20 w-80 h-80 bg-primary-container/20 rounded-full blur-[100px]" />
          <div className="relative space-y-space-sm max-w-2xl">
            <span className="font-label-sm text-label-sm text-secondary uppercase">Work with Reapecks</span>
            <h2 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg uppercase">Bookings, collabs &amp; licensing</h2>
            <p className="font-body-md text-body-md text-on-surface-variant">Send a message and it goes straight to Reapecks.</p>
          </div>
          <Link href="/contact" className={`relative ${btnPrimary}`}>
            <span className="material-symbols-outlined text-[18px]">send</span>Get in touch
          </Link>
        </div>
      </Section>
    </>
  );
}
