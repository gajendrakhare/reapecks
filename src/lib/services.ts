// Shared by the /services page (server) and the contact form (client) — plain data only.
// The contact dropdown is built from this list, so a service added here shows up in both places.

export interface Service {
  slug: string;
  title: string;
  icon: string;
  tagline: string;
  description: string;
  includes: string[];
  /** Placeholder shown in the contact form's message box when this service is picked. */
  brief: string;
}

export const SERVICES: Service[] = [
  {
    slug: "edm-production",
    title: "EDM Music Production",
    icon: "graphic_eq",
    tagline: "Your idea, turned into a full release-ready EDM track.",
    description:
      "Original production built from scratch or from your demo — cinematic intros, heavy drops and festival energy across trap, bass, dubstep, future bass and melodic EDM.",
    includes: ["Full arrangement (intro → build → drop → outro)", "Custom sound design & synths", "Drums, bass & FX layering", "Stems + WAV / MP3 export"],
    brief: "Genre, reference tracks, BPM / key if you have them, deadline and budget…",
  },
  {
    slug: "ghost-production",
    title: "Ghost Production",
    icon: "visibility_off",
    tagline: "Release-ready tracks under your name — 100% rights to you.",
    description:
      "Exclusive tracks produced for DJs and artists to release as their own. Built to your sound, delivered with full ownership and complete confidentiality.",
    includes: ["Exclusive, never-resold track", "Full ownership & rights transfer", "Project file + stems on request", "Total confidentiality"],
    brief: "Your artist name/links, the style you want, references and how many tracks…",
  },
  {
    slug: "mixing-mastering",
    title: "Mixing & Mastering",
    icon: "equalizer",
    tagline: "Loud, clean and streaming-ready.",
    description:
      "Balanced, punchy mixes and masters tuned for EDM — tight low end, wide stereo image and competitive loudness for Spotify, SoundCloud and club systems.",
    includes: ["Stem mixing with EQ, compression & FX", "Low-end & sidechain control", "Master for streaming + club", "Revisions until it hits"],
    brief: "How many tracks, number of stems, genre and a reference master you like…",
  },
  {
    slug: "remix",
    title: "Remixes & Bootlegs",
    icon: "autorenew",
    tagline: "Any song, flipped into heavy EDM.",
    description:
      "Official remixes, remix-contest entries and bootlegs — your track reimagined in trap, bass, dubstep, house or any EDM style you want.",
    includes: ["Remix in any EDM style", "New drops & arrangement", "Vocal chops & processing", "Contest-ready delivery"],
    brief: "Link to the original track, the style you want and whether it's official, a contest or a bootleg…",
  },
  {
    slug: "sound-design",
    title: "Sound Design & Presets",
    icon: "tune",
    tagline: "Signature sounds for your productions.",
    description:
      "Custom synth patches, risers, impacts and cinematic textures — the orchestral-meets-electronic sound design that defines the Reapecks style.",
    includes: ["Custom synth presets", "Drops, risers & impacts", "Cinematic / orchestral textures", "Sample & loop packs"],
    brief: "What sounds you need, which synth / DAW you use and a reference…",
  },
  {
    slug: "vocal-production",
    title: "Vocal Production",
    icon: "mic_external_on",
    tagline: "Your vocals, polished for EDM.",
    description:
      "Editing, tuning and processing for singers and toplines, plus creative vocal chops and effects that sit perfectly on a heavy drop.",
    includes: ["Vocal editing & comping", "Pitch correction & timing", "Vocal FX & chops", "Mix-ready vocal stems"],
    brief: "How many vocal takes, the track they're for, and the vibe you want…",
  },
  {
    slug: "music-promotion",
    title: "Music Promotion & Branding",
    icon: "campaign",
    tagline: "Get your release heard by the right people.",
    description:
      "Organic release strategy and artist brand management — rollout plans, social content direction and positioning that fit your sound.",
    includes: ["Release & rollout plan", "Artist brand direction", "Social content strategy", "Organic growth, no fake streams"],
    brief: "Your track / artist links, release date and what you want to achieve…",
  },
  {
    slug: "video-editing",
    title: "Video Editing & Visualizers",
    icon: "movie_edit",
    tagline: "Visuals that hit as hard as the drop.",
    description:
      "Music videos, lyric videos, visualizers, reels and promo edits cut to the beat in Adobe Premiere Pro.",
    includes: ["Music & lyric videos", "Audio visualizers", "Reels / Shorts edits", "Beat-synced cuts & effects"],
    brief: "Type of video, length, the track it's for and links to your footage…",
  },
  {
    slug: "album-cover",
    title: "Album Cover Design",
    icon: "image",
    tagline: "Artwork that looks as big as your track sounds.",
    description:
      "Cover art for singles, EPs and albums — bold, cinematic visuals sized for Spotify, Apple Music, SoundCloud and social media.",
    includes: ["Single, EP & album covers", "Streaming-ready 3000×3000 artwork", "Matching social & Canvas formats", "Revisions on the design"],
    brief: "Track / release name, artist name, the mood or references you like, and your deadline…",
  },
  {
    slug: "dj-booking",
    title: "DJ Sets & Bookings",
    icon: "album",
    tagline: "High-energy EDM sets for your event.",
    description:
      "Live DJ sets for clubs, festivals, college fests and private events — cinematic energy and heavy drops, built around the crowd.",
    includes: ["Club, festival & private events", "Custom set length", "Reapecks originals & edits", "Noida / Delhi NCR and touring"],
    brief: "Date, city, venue, set length, expected crowd and budget…",
  },
];

/** Extra contact reasons that are not services. */
export const OTHER_INQUIRIES = [
  { value: "Collaboration", icon: "group", brief: "Who you are, links to your music and the idea you have in mind…" },
  { value: "Licensing / sync", icon: "movie", brief: "Project, usage, territory, timeline…" },
  { value: "Press / interview", icon: "mic", brief: "Publication / channel, topic and timeline…" },
  { value: "Other", icon: "chat", brief: "Tell Reapecks what you have in mind, with links if you have them…" },
];
