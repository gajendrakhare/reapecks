import type { Metadata } from "next";
import Link from "next/link";
import PlatformLogo from "@/components/PlatformLogo";
import Marquee from "@/components/fx/Marquee";
import Spotlight from "@/components/fx/Spotlight";
import Visualizer from "@/components/fx/Visualizer";
import { Section, SectionHeader, Stat, btnGhost, btnPrimary } from "@/components/ui";
import { collaborators, getRealData, guests } from "@/lib/real-data";

export const revalidate = 300; // 5 min - YouTube uploads refresh instantly via /api/youtube-push
export const metadata: Metadata = {
  title: "About",
  description:
    "Reapecks (Siddhartha K.) is a music producer and DJ from New Delhi, India, blending cinematic energy with heavy trap, bass and electronic drops. Creator and host of the Don't Tell Anyone podcast.",
};

const UPWORK_URL = "https://www.upwork.com/freelancers/~0173815a1ca6b6211b?viewMode=1";

const featuredTracks = [
  { title: "Mumbattan" },
  { title: "Coffin", credit: "with Killer Beats & Nyukyung" },
  { title: "KING" },
];

const skills = [
  "Music Production",
  "Brand Management",
  "FL Studio",
  "Ableton Live",
  "Adobe Premiere Pro",
  "Adobe Premiere Elements",
  "Solution Oriented",
  "Accountable for Outcomes",
];

export default async function AboutPage() {
  const d = await getRealData();
  const collabs = collaborators(d);
  const podcastGuests = guests(d);
  const featuredTitles = featuredTracks.map((track) => track.title.toLowerCase());
  const latestTrack =
    d.spotify.topTracks.find((track) => track.cover && featuredTitles.includes(track.title.toLowerCase())) ??
    d.spotify.topTracks.find((track) => track.cover) ??
    d.spotify.topTracks[0];
  const moreTracks = d.spotify.topTracks.filter((track) => track.id !== latestTrack?.id && track.cover).slice(0, 4);

  const platforms = [
    { name: "Upwork", href: UPWORK_URL, slug: "upwork", color: "#14A800", label: "Hire Reapecks" },
    { name: "Spotify", href: d.spotify.url, slug: "spotify", color: "#1DB954", label: "Listen" },
    { name: "Apple Music", href: "https://music.apple.com/us/artist/reapecks/1540550098", slug: "applemusic", color: "#FA425E", label: "Listen" },
    { name: "Amazon Music", href: "https://music.amazon.com/artists/B08D9P6LG3/reapecks", slug: "amazonmusic", color: "#25D1DA", label: "Listen" },
    { name: "SoundCloud", href: "https://soundcloud.com/user-112001355", slug: "soundcloud", color: "#FF5500", label: "Listen" },
    { name: "JioSaavn", href: "https://www.jiosaavn.com/artist/reapecks-songs/-XyplZ9nMp8_", slug: "jiosaavn", color: "#2BC5B4", label: "Listen" },
    { name: "YouTube", href: d.youtube.url, slug: "youtube", color: "#FF4E45", label: "Watch" },
    { name: "Instagram", href: d.instagram.url, slug: "instagram", color: "#F77796", label: "Follow" },
  ];

  const services = [
    { icon: "music_note", title: "Music Production", text: "Cinematic, genre-bending production across trap, bass and electronic music, built in FL Studio and Ableton Live." },
    { icon: "album", title: "DJ Sets", text: "High-intensity sets packed with heavy drops, atmosphere and the raw power of the Reapecks sound." },
    { icon: "mic", title: "Podcast Hosting", text: "Creator and host of Don't Tell Anyone — conversations with artists worldwide about creativity, struggles and the stories behind their art." },
    { icon: "campaign", title: "Brand & Video", text: "Brand management and video editing in Adobe Premiere Pro and Premiere Elements for artists and creators." },
  ];

  return (
    <>
      <Spotlight className="relative w-full overflow-hidden bg-surface-container-lowest -mt-20">
        <div className="pointer-events-none absolute inset-0 rpk-grid" />
        <div className="pointer-events-none absolute -top-40 -left-32 w-[620px] h-[620px] max-w-[120vw] rounded-full bg-primary-container/25 blur-[150px] rpk-float" />
        <div className="pointer-events-none absolute bottom-0 right-0 w-[580px] h-[580px] max-w-[120vw] rounded-full bg-secondary-container/12 blur-[160px] rpk-float-slow" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[28%] opacity-40 [mask-image:linear-gradient(to_top,#000_30%,transparent)]">
          <Visualizer bars={96} intensity={0.8} />
        </div>

        <div className="relative z-[2] max-w-[1440px] mx-auto px-gutter-mobile sm:px-gutter pt-28 md:pt-32 pb-20 md:pb-24 grid lg:grid-cols-12 gap-x-space-xl gap-y-14 items-center">
          <div className="lg:col-span-7 space-y-space-lg">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface-container-highest/80 backdrop-blur font-label-sm text-label-sm text-tertiary uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-tertiary animate-pulse" />
                Music Producer · DJ · Podcast Host
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-surface-container-highest/80 backdrop-blur font-label-sm text-label-sm text-on-surface-variant uppercase">
                <span className="material-symbols-outlined text-[15px] text-secondary">location_on</span>
                Noida / New Delhi, India
              </span>
            </div>
            <div className="space-y-space-sm">
              <h1 className="font-headline-xl-mobile text-headline-xl-mobile md:font-headline-xl md:text-headline-xl uppercase leading-[0.95]">
                <span className="notranslate bg-gradient-to-r from-primary via-secondary to-tertiary bg-clip-text text-transparent" translate="no">Reapecks</span>
              </h1>
              <p className="font-label-md text-label-md text-on-surface-variant uppercase tracking-widest">a.k.a. Siddhartha K.</p>
            </div>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-xl">
              Cinematic energy meets heavy, genre-bending drops — music that blurs the lines between{" "}
              <span className="text-on-surface font-semibold">trap, bass and electronic</span>, and feels both massive and
              deeply personal.
            </p>
            <div className="flex flex-wrap gap-space-sm">
              <Link href="/contact" className={btnPrimary}>
                <span className="material-symbols-outlined text-[18px]">electric_bolt</span>Book / Collaborate
              </Link>
              <a href={UPWORK_URL} target="_blank" rel="noreferrer" className={btnGhost}>
                <span className="material-symbols-outlined text-[18px]">work</span>View Upwork profile
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative max-w-[340px] sm:max-w-[420px] mx-auto lg:ml-auto">
              <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-primary-container/35 via-secondary-container/10 to-tertiary/20 blur-2xl" />
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-white/10 bg-surface-container shadow-[0_30px_100px_rgba(0,0,0,0.55)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/brand/reapecks-portrait.jpeg"
                  alt="Reapecks (Siddhartha K.) in a red Reapecks hoodie"
                  width={853}
                  height={1280}
                  className="absolute inset-0 w-full h-full object-cover object-[center_20%]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-transparent to-transparent" />
                <div className="absolute left-space-lg right-space-lg bottom-space-lg">
                  <div className="inline-flex items-center gap-2 px-3 py-2 rounded-full bg-surface-container-lowest/85 backdrop-blur border border-white/10">
                    <span className="w-2 h-2 rounded-full bg-tertiary animate-pulse" />
                    <span className="font-label-sm text-label-sm text-on-surface uppercase">Available for work</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Spotlight>

      <Marquee
        label="Creative network"
        items={[
          ...collabs.map((name) => ({ text: name, tone: "primary" as const })),
          ...podcastGuests.map((name) => ({ text: name, tone: "secondary" as const })),
        ]}
      />

      <Section className="!py-10">
        <div data-reveal-stagger className="grid grid-cols-2 lg:grid-cols-4 gap-space-md">
          <Stat value={d.spotify.monthlyListeners ?? "—"} label="Monthly listeners" source="Spotify" href={d.spotify.url} accent="text-tertiary" />
          <Stat value={String(collabs.length)} label="Collaborating artists" source="Spotify credits" href={d.spotify.url} accent="text-primary" />
          <Stat value={String(d.spotify.topTracks.length)} label="Featured tracks" source="Spotify" href={d.spotify.url} accent="text-secondary" />
          <Stat value={d.youtube.subscribers?.replace(/ subscribers?/, "") ?? "—"} label="Podcast subscribers" source="YouTube" href={d.youtube.url} />
        </div>
      </Section>

      <Section>
        <div data-reveal className="grid lg:grid-cols-[1.2fr_0.8fr] gap-space-xl items-start">
          <div className="space-y-space-md">
            <span className="font-label-sm text-label-sm text-secondary uppercase tracking-widest">The story</span>
            <h2 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg uppercase">
              Raw power, atmosphere &amp; storytelling
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Drawing inspiration from the worlds of orchestral sound design, modern electronic production, and underground
              trap culture, he continues to push sonic boundaries with every release. His tracks like Mumbattan, Coffin
              (with Killer Beats &amp; Nyukyung), and KING showcase his evolving sound — a mix of raw power, atmosphere, and
              storytelling.
            </p>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Beyond production, Reapecks is also the creator and host of the{" "}
              <Link href="/podcast" className="text-on-surface font-semibold hover:text-primary transition-colors">
                Don&apos;t Tell Anyone
              </Link>{" "}
              music podcast, where he sits down with artists from around the world to discuss creativity, struggles, and the
              stories behind their art.
            </p>
            <p className="font-body-md text-body-md text-on-surface">
              Relentlessly experimental and emotionally charged, Reapecks represents a new wave of producers redefining what
              electronic music can sound like.
            </p>
          </div>
          <div className="space-y-space-md">
            <div className="p-space-lg rounded-xl bg-surface-container/70 border border-white/[0.06]">
              <span className="font-label-sm text-label-sm text-tertiary uppercase tracking-widest">Featured tracks</span>
              <ul className="notranslate mt-space-sm divide-y divide-white/[0.06]" translate="no">
                {featuredTracks.map((track, i) => (
                  <li key={track.title} className="flex items-baseline gap-space-sm py-3">
                    <span className="font-label-sm text-label-sm text-on-surface-variant w-6">{String(i + 1).padStart(2, "0")}</span>
                    <span className="font-headline-sm text-headline-sm text-on-surface uppercase">{track.title}</span>
                    {track.credit && <span className="font-body-sm text-body-sm text-on-surface-variant">{track.credit}</span>}
                  </li>
                ))}
              </ul>
            </div>
            <Link
              href="/podcast"
              className="rpk-lift flex items-center gap-space-md p-space-lg rounded-xl bg-surface-container/70 border border-white/[0.06] hover:border-secondary/40 transition-all"
            >
              <span className="w-12 h-12 shrink-0 rounded-lg bg-secondary-container/20 text-secondary flex items-center justify-center">
                <span className="material-symbols-outlined text-[26px]">podcasts</span>
              </span>
              <span>
                <span className="block font-label-sm text-label-sm text-secondary uppercase">Podcast · Creator &amp; Host</span>
                <span className="block font-headline-sm text-headline-sm text-on-surface">Don&apos;t Tell Anyone</span>
              </span>
            </Link>
          </div>
        </div>
      </Section>

      <Section className="!pt-0">
        <SectionHeader
          kicker="What Reapecks does"
          title="Creative services"
          action={
            <Link href="/services" className={btnGhost}>
              All services<span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </Link>
          }
        >
          From a first idea to the final release, the focus stays on original sound and professional presentation.
        </SectionHeader>
        <div data-reveal-stagger className="grid sm:grid-cols-2 lg:grid-cols-4 gap-space-md">
          {services.map((service) => (
            <article key={service.title} className="rpk-lift p-space-lg rounded-xl bg-surface-container/70 border border-white/[0.06] hover:border-primary-container/40 transition-all">
              <span className="w-12 h-12 rounded-lg bg-primary-container/15 text-secondary flex items-center justify-center mb-space-md">
                <span className="material-symbols-outlined text-[26px]">{service.icon}</span>
              </span>
              <h3 className="font-headline-sm text-headline-sm text-on-surface mb-space-xs">{service.title}</h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant">{service.text}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section className="!pt-0">
        <div data-reveal className="grid lg:grid-cols-[1.25fr_0.75fr] overflow-hidden rounded-2xl border border-white/[0.08] bg-surface-container-lowest">
          <div className="p-space-lg md:p-space-xl space-y-space-md border-b lg:border-b-0 lg:border-r border-white/[0.08]">
            <span className="font-label-sm text-label-sm text-[#14A800] uppercase tracking-widest">Professional profile</span>
            <h2 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg uppercase">Skills &amp; tools</h2>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl">
              Music producer &amp; DJ available for production, brand and video projects — solution oriented and accountable
              for outcomes.
            </p>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span key={skill} className="px-3 py-1.5 rounded-full bg-surface-container-high border border-white/[0.08] font-label-sm text-label-sm text-on-surface-variant">
                  {skill}
                </span>
              ))}
            </div>
          </div>
          <div className="p-space-lg md:p-space-xl flex flex-col justify-between gap-space-lg bg-[linear-gradient(135deg,rgba(20,168,0,0.12),rgba(11,11,18,0))]">
            <div className="space-y-space-sm">
              <div className="w-14 h-14 rounded-2xl bg-[#14A800]/15 border border-[#14A800]/30 flex items-center justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="https://cdn.simpleicons.org/upwork/14A800" alt="" width={30} height={30} className="w-[30px] h-[30px]" />
              </div>
              <h3 className="font-headline-sm text-headline-sm text-on-surface">Upwork freelancer profile</h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant">View professional experience, portfolio and project availability.</p>
            </div>
            <a href={UPWORK_URL} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 h-12 px-space-lg rounded border border-[#14A800]/50 bg-[#14A800]/10 text-[#14A800] font-label-md text-label-md uppercase hover:bg-[#14A800] hover:text-white transition-all">
              Open Upwork
              <span className="material-symbols-outlined text-[18px]">north_east</span>
            </a>
          </div>
        </div>
      </Section>

      <Section className="bg-surface-container-lowest">
        <SectionHeader kicker="Official ecosystem" title="Find Reapecks everywhere">
          Verified profile links with direct access to music, podcast episodes and professional work.
        </SectionHeader>
        <div data-reveal-stagger className="grid grid-cols-2 md:grid-cols-4 gap-space-md">
          {platforms.map((platform) => (
            <a
              key={platform.name}
              href={platform.href}
              target="_blank"
              rel="noreferrer"
              className="group rpk-lift min-h-44 p-space-lg rounded-xl bg-surface-container/70 border border-white/[0.06] hover:border-white/20 flex flex-col items-center justify-center text-center gap-space-sm"
              style={{ "--brand": platform.color } as React.CSSProperties}
            >
              <span className="w-16 h-16 rounded-2xl flex items-center justify-center bg-surface-container-low border border-white/[0.06] group-hover:border-[var(--brand)] group-hover:shadow-[0_10px_30px_-12px_var(--brand)] transition-all">
                <PlatformLogo name={platform.name} slug={platform.slug} color={platform.color} className="w-8 h-8" />
              </span>
              <span className="font-headline-sm text-headline-sm text-on-surface">{platform.name}</span>
              <span className="font-label-sm text-label-sm uppercase" style={{ color: platform.color }}>
                {platform.label}
                <span className="material-symbols-outlined align-middle ml-1 text-[15px]">north_east</span>
              </span>
            </a>
          ))}
        </div>
      </Section>

      {latestTrack && (
        <Section>
          <SectionHeader kicker="Listen" title="The music">
            Cinematic trap, bass and electronic — straight from Reapecks&apos; most played releases on Spotify.
          </SectionHeader>
          <div data-reveal className="grid lg:grid-cols-[1.1fr_0.9fr] gap-space-md">
            <a
              href={latestTrack.url}
              target="_blank"
              rel="noreferrer"
              className="group relative overflow-hidden rounded-2xl border border-white/[0.06] bg-surface-container p-space-lg md:p-space-xl grid sm:grid-cols-[200px_1fr] gap-space-lg items-center hover:border-primary-container/40 transition-all"
            >
              <div className="pointer-events-none absolute -right-20 -top-20 w-80 h-80 rounded-full bg-primary-container/20 blur-[100px]" />
              {latestTrack.cover && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={latestTrack.cover}
                  alt={`${latestTrack.title} cover art`}
                  className="relative w-full max-w-[240px] aspect-square rounded-xl object-cover shadow-2xl group-hover:scale-[1.02] transition-transform"
                />
              )}
              <div className="relative space-y-space-sm">
                <span className="font-label-sm text-label-sm text-secondary uppercase">Featured track</span>
                <h3 className="notranslate font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg uppercase leading-none" translate="no">
                  {latestTrack.title}
                </h3>
                <p className="notranslate font-body-sm text-body-sm text-on-surface-variant" translate="no">
                  {latestTrack.artists.join(", ")}
                  {latestTrack.release ? ` · ${latestTrack.release.slice(0, 4)}` : ""}
                </p>
                <span className={`${btnPrimary} mt-space-xs`}>
                  <span className="material-symbols-outlined text-[18px]">play_arrow</span>Play on Spotify
                </span>
              </div>
            </a>

            <div className="grid grid-cols-2 gap-space-md">
              {moreTracks.map((track) => (
                <a
                  key={track.id}
                  href={track.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group relative overflow-hidden rounded-xl border border-white/[0.06] bg-surface-container aspect-square"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={track.cover!}
                    alt={`${track.title} cover art`}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                  <span className="absolute top-3 right-3 w-9 h-9 rounded-full bg-primary text-on-primary flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="material-symbols-outlined text-[20px]">play_arrow</span>
                  </span>
                  <span className="notranslate absolute left-3 right-3 bottom-3 font-label-md text-label-md text-white uppercase truncate" translate="no">{track.title}</span>
                </a>
              ))}
            </div>
          </div>
          <div className="mt-space-lg flex justify-center">
            <Link href="/music" className={btnGhost}>
              All music<span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </Link>
          </div>
        </Section>
      )}
    </>
  );
}
