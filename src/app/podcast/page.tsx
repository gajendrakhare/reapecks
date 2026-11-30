import type { Metadata } from "next";
import Link from "next/link";
import ClipCard from "@/components/ClipCard";
import EpisodeCard from "@/components/EpisodeCard";
import PlayButton from "@/components/PlayButton";
import YouTubeEmbed from "@/components/YouTubeEmbed";
import Carousel from "@/components/fx/Carousel";
import Marquee from "@/components/fx/Marquee";
import Spotlight from "@/components/fx/Spotlight";
import Visualizer from "@/components/fx/Visualizer";
import { Section, SectionHeader, Stat, btnGhost, btnPrimary } from "@/components/ui";
import { fmtDate, fmtDuration } from "@/lib/format";
import { clips, episodeViews, fullEpisodes, getRealData, guests } from "@/lib/real-data";
import type { Track } from "@/lib/tracks";

export const revalidate = 300; // 5 min - YouTube uploads refresh instantly via /api/youtube-push
export const metadata: Metadata = {
  title: "Podcast: Don't Tell Anyone",
  description: "Don't Tell Anyone (DTA) Podcast — conversations with producers about the music industry. Every episode, on YouTube and Spotify.",
};

const field =
  "w-full px-space-sm py-2.5 rounded bg-[rgba(11,11,18,0.8)] border border-white/10 shadow-[inset_0_1px_3px_rgba(0,0,0,0.5)] text-on-surface placeholder:text-[#6B7280] font-body-sm text-body-sm focus:outline-none focus:border-secondary-container";
const label = "block mb-1 font-label-sm text-label-sm text-on-surface-variant uppercase";

const viewAll = (
  <Link href="/podcast/episodes" className="inline-flex items-center gap-1 font-label-md text-label-md uppercase text-secondary hover:underline whitespace-nowrap">
    View all episodes <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
  </Link>
);

export default async function PodcastPage() {
  const d = await getRealData();
  const eps = fullEpisodes(d);
  const latest = eps[0];
  const allClips = clips(d).sort((a, b) => (b.views ?? 0) - (a.views ?? 0));
  const guestList = guests(d);
  const descLines = d.youtube.description.split("\n").filter((l) => l.trim() && !l.trim().startsWith("#") && !/^inspired by/i.test(l.trim()));

  // a real audio clip of an episode (Spotify) for the site player
  const spotifyEp = d.podcastSpotify?.latestEpisode?.clipUrl ? d.podcastSpotify.latestEpisode : d.podcastSpotify?.firstEpisode;
  const clipTrack: Track | null = spotifyEp?.clipUrl
    ? { id: `ep-${spotifyEp.id}`, title: spotifyEp.title, artist: d.podcastSpotify!.showName, cover: d.podcastSpotify!.cover, src: spotifyEp.clipUrl, url: spotifyEp.url, tag: "Episode clip" }
    : null;

  return (
    <>
      {/* CHANNEL HEADER */}
      <Spotlight className="relative w-full overflow-hidden bg-surface-container-lowest -mt-20 pt-20">
        {/* logo + banner are served from /public: browsers don't reliably load hotlinked yt3.googleusercontent.com images */}
        <div className="absolute inset-x-0 top-0 h-56 md:h-72">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/podcast-banner.jpg" alt="" className="absolute inset-0 w-full h-full object-cover opacity-60" />
          <div className="absolute inset-0 bg-gradient-to-b from-surface-container-lowest/30 via-surface-container-lowest/50 to-surface-container-lowest" />
        </div>
        <div className="pointer-events-none absolute inset-0 rpk-grid" />
        <div className="pointer-events-none absolute top-1/3 -left-40 w-[560px] h-[560px] max-w-[120vw] rounded-full bg-secondary-container/12 blur-[160px] rpk-float" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 opacity-50 [mask-image:linear-gradient(to_top,#000_30%,transparent)]">
          <Visualizer bars={84} intensity={0.8} />
        </div>

        <div className="relative z-[2] max-w-[1440px] mx-auto px-gutter-mobile sm:px-gutter pt-28 md:pt-40 pb-16 grid lg:grid-cols-12 gap-space-xl items-end">
          <div className="lg:col-span-8 flex flex-col sm:flex-row sm:items-end gap-space-lg">
            <div className="relative shrink-0 w-32 h-32 md:w-44 md:h-44">
              <div className="absolute -inset-2 rounded-2xl bg-gradient-to-br from-primary-container via-secondary-container to-tertiary opacity-60 blur-xl rpk-float-slow" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/brand/podcast-logo.jpg"
                alt="Don't Tell Anyone podcast logo"
                width={400}
                height={400}
                className="relative w-full h-full rounded-2xl object-cover border border-white/15 bg-surface-container"
              />
            </div>
            <div className="space-y-space-sm">
              <div className="flex flex-wrap gap-space-xs">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface-container-highest/80 backdrop-blur font-label-sm text-label-sm text-tertiary uppercase">
                  <span className="w-1.5 h-1.5 rounded-full bg-tertiary animate-pulse" />
                  {eps.length} episodes
                </span>
                <span className="px-2.5 py-1 rounded-full bg-surface-container-highest/80 backdrop-blur font-label-sm text-label-sm text-primary uppercase">Hosted by Reapecks</span>
              </div>
              <h1 className="font-headline-xl-mobile text-headline-xl-mobile md:font-headline-xl md:text-headline-xl uppercase leading-[0.95]">
                Don&apos;t Tell
                <br />
                <span className="bg-gradient-to-r from-primary via-secondary to-tertiary bg-clip-text text-transparent">Anyone</span>
              </h1>
            </div>
          </div>
          <div className="lg:col-span-4 space-y-space-md">
            {descLines.map((l) => (
              <p key={l} className="font-body-md text-body-md text-on-surface-variant">
                {l}
              </p>
            ))}
            <div className="flex flex-wrap gap-space-sm">
              <a href={d.youtube.url} target="_blank" rel="noreferrer" className={btnPrimary}>
                <span className="material-symbols-outlined text-[18px]">smart_display</span>Subscribe
              </a>
              {d.podcastSpotify && (
                <a href={d.podcastSpotify.showUrl} target="_blank" rel="noreferrer" className={btnGhost}>
                  <span className="material-symbols-outlined text-[18px]">podcasts</span>Spotify
                </a>
              )}
            </div>
            {clipTrack && (
              <div className="flex items-center gap-space-sm p-space-sm pr-space-md rounded-full bg-surface-container-high/80 backdrop-blur border border-white/10 w-fit">
                <PlayButton track={clipTrack} size="sm" />
                <span className="font-label-sm text-label-sm uppercase">
                  <span className="text-outline">Hear a clip · </span>
                  <span className="text-on-surface">{clipTrack.title.replace(/^Don't Tell Anyone /, "")}</span>
                </span>
              </div>
            )}
          </div>
        </div>
      </Spotlight>

      <Marquee label="Podcast guests" items={guestList.slice().reverse().map((g, i) => ({ text: g, tone: i % 2 ? "secondary" : "primary" }))} />

      <Section className="!py-10">
        <div data-reveal-stagger className="grid grid-cols-2 lg:grid-cols-4 gap-space-md">
          <Stat value={String(eps.length)} label="Full episodes" source="YouTube" href={`${d.youtube.url}/videos`} accent="text-primary" />
          <Stat value={episodeViews(d).toLocaleString("en-IN")} label="Episode views" source="YouTube" href={`${d.youtube.url}/videos`} accent="text-secondary" />
          <Stat value={d.youtube.subscribers?.replace(/ subscribers?/, "") ?? "—"} label="Subscribers" source="YouTube" href={d.youtube.url} accent="text-tertiary" />
          <Stat value={d.youtube.videoCount?.replace(/ videos?/, "") ?? "—"} label="Videos incl. clips" source="YouTube" href={d.youtube.url} />
        </div>
      </Section>

      {/* LATEST */}
      {latest && (
        <Section className="!pt-4">
          <SectionHeader kicker={`Latest · Episode ${latest.number}`} title={latest.guest ? `with ${latest.guest}` : latest.title} />
          <div data-reveal className="grid lg:grid-cols-12 gap-space-lg items-start">
            <div className="lg:col-span-8 relative">
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-primary-container/40 via-secondary-container/20 to-tertiary/30 blur-xl opacity-60" />
              <div className="relative">
                <YouTubeEmbed id={latest.id} title={latest.title} />
              </div>
            </div>
            <div className="lg:col-span-4 p-space-lg rounded-xl bg-[rgba(25,25,42,0.75)] backdrop-blur-2xl border border-white/10 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12)] space-y-space-md">
              <dl className="grid grid-cols-2 gap-space-md font-body-sm text-body-sm">
                {[
                  ["Published", fmtDate(latest.date) ?? latest.published],
                  ["Length", latest.duration],
                  ["Views", latest.viewCount.toLocaleString("en-IN")],
                  ["Guest", latest.guest ?? "—"],
                ].map(([k, v]) => (
                  <div key={k}>
                    <dt className="font-label-sm text-label-sm text-outline uppercase">{k}</dt>
                    <dd className="text-on-surface font-body-md text-body-md">{v}</dd>
                  </div>
                ))}
              </dl>
              <div className="flex flex-col gap-space-xs">
                <a href={latest.url} target="_blank" rel="noreferrer" className={btnPrimary}>
                  <span className="material-symbols-outlined text-[18px]">smart_display</span>Watch on YouTube
                </a>
                {d.podcastSpotify?.latestEpisode && (
                  <a href={d.podcastSpotify.latestEpisode.url} target="_blank" rel="noreferrer" className={btnGhost}>
                    <span className="material-symbols-outlined text-[18px]">headphones</span>
                    Listen on Spotify{d.podcastSpotify.latestEpisode.durationMs ? ` · ${fmtDuration(d.podcastSpotify.latestEpisode.durationMs)}` : ""}
                  </a>
                )}
              </div>
            </div>
          </div>
        </Section>
      )}

      {/* EPISODES CAROUSEL */}
      <Section id="episodes" className="bg-surface-container-lowest">
        <SectionHeader kicker="Archive" title="All episodes" action={viewAll}>
          Every full episode so far, from Episode 1 to Episode {latest?.number}. Swipe or use the arrows.
        </SectionHeader>
        <div data-reveal>
          <Carousel label="Podcast episodes">
            {eps.map((e) => (
              <EpisodeCard key={e.id} e={e} />
            ))}
          </Carousel>
        </div>
        <div className="mt-space-xl flex justify-center">
          <Link href="/podcast/episodes" className={btnGhost}>
            <span className="material-symbols-outlined text-[18px]">grid_view</span>View all {eps.length} episodes
          </Link>
        </div>
      </Section>

      {/* CLIPS CAROUSEL */}
      {allClips.length > 0 && (
        <Section>
          <SectionHeader kicker="Shorts & highlights" title="Clips">
            Short moments from the conversations, most viewed first.
          </SectionHeader>
          <div data-reveal>
            <Carousel label="Podcast clips" itemClass="w-[44%] sm:w-[30%] md:w-[23%] lg:w-[18%] xl:w-[15%]">
              {allClips.map((c) => (
                <ClipCard key={c.id} c={c} />
              ))}
            </Carousel>
          </div>
        </Section>
      )}

      {/* GUEST PITCH */}
      <Section id="be-a-guest" className="!pt-0">
        <div data-reveal className="relative overflow-hidden grid lg:grid-cols-12 gap-space-xl p-space-lg md:p-space-xl rounded-xl bg-surface-container border border-white/[0.06]">
          <div className="pointer-events-none absolute -left-24 -bottom-24 w-80 h-80 rounded-full bg-primary-container/20 blur-[100px]" />
          <div className="relative lg:col-span-5 space-y-space-sm">
            <span className="font-label-sm text-label-sm text-secondary uppercase">Be on the show</span>
            <h2 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg uppercase">Record your Podcast Episode</h2>
            <p className="font-body-md text-body-md text-on-surface-variant">Producer or artist with a story to tell? Send your links and the topic you want to talk about.</p>
          </div>
          <form data-form="podcast-pitch" noValidate className="relative lg:col-span-7 grid sm:grid-cols-2 gap-space-md">
            <div>
              <label className={label} htmlFor="pitch-name">Name / artist name</label>
              <input id="pitch-name" name="name" required className={field} autoComplete="name" />
            </div>
            <div>
              <label className={label} htmlFor="pitch-email">Email</label>
              <input id="pitch-email" name="email" type="email" required className={field} autoComplete="email" />
            </div>
            <div className="sm:col-span-2">
              <label className={label} htmlFor="pitch-links">Your music (Spotify / YouTube / SoundCloud link)</label>
              <input id="pitch-links" name="links" type="url" required placeholder="https://" className={field} />
            </div>
            <div className="sm:col-span-2">
              <label className={label} htmlFor="pitch-topic">What do you want to talk about?</label>
              <textarea id="pitch-topic" name="topic" rows={4} required className={field} />
            </div>
            <button type="submit" className={`sm:col-span-2 ${btnPrimary}`}>
              <span className="material-symbols-outlined text-[18px]">send</span>Send pitch
            </button>
          </form>
        </div>
      </Section>
    </>
  );
}
