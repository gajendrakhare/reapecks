import "server-only";
import snapshotJson from "@/data/real.json";
// @ts-expect-error – plain JS module shared with scripts/fetch-real-data.mjs
import { fetchAll } from "./sources.mjs";

export interface SpotifyTrack {
  id: string;
  title: string;
  artists: string[];
  durationMs: number;
  explicit: boolean;
  previewUrl: string | null;
  url: string;
  cover: string | null;
  release: string | null;
}

export interface Episode {
  id: string;
  title: string;
  duration: string | null;
  views: string | null;
  published: string | null;
  viewCount: number;
  date?: string | null;
  guest: string | null;
  number: number | null;
  thumbnail: string;
  url: string;
}

export interface Short {
  id: string;
  title: string;
  date: string | null;
  views: number;
  url: string;
  thumbnail: string;
}

interface SpotifyEpisode {
  id: string;
  title: string;
  url: string;
  release: string | null;
  durationMs: number;
  clipUrl: string | null;
}

export interface RealData {
  fetchedAt: string;
  links: { spotifyArtist: string; spotifyEpisode: string; youtube: string; instagram: string };
  spotify: { name: string; url: string; image: string | null; monthlyListeners: string | null; topTracks: SpotifyTrack[] };
  podcastSpotify: { showName: string; showUrl: string; cover: string | null; firstEpisode: SpotifyEpisode; latestEpisode: SpotifyEpisode | null } | null;
  youtube: {
    name: string;
    url: string;
    channelId: string;
    description: string;
    subscribers: string | null;
    videoCount: string | null;
    avatar: string | null;
    banner: string | null;
    episodes: Episode[];
    shorts: Short[];
  };
  instagram: { url: string; handle: string };
}

const snapshot = snapshotJson as unknown as RealData;

/**
 * Live data from the official profiles, refreshed at most hourly (fetch cache).
 * Any source that fails falls back to the committed snapshot (src/data/real.json),
 * so the site never shows invented placeholders.
 */
export async function getRealData(): Promise<RealData> {
  if (process.env.REAL_DATA_LIVE === "0") return snapshot;
  try {
    const live = (await fetchAll(snapshot)) as RealData;
    return {
      ...snapshot,
      ...live,
      spotify: live.spotify?.topTracks?.length ? live.spotify : snapshot.spotify,
      // YouTube sometimes answers without the channel images even when the episode list is fine —
      // keep the podcast logo (avatar) and banner from the snapshot instead of dropping them.
      youtube: live.youtube?.episodes?.length
        ? {
            ...live.youtube,
            avatar: live.youtube.avatar || snapshot.youtube.avatar,
            banner: live.youtube.banner || snapshot.youtube.banner,
          }
        : snapshot.youtube,
      podcastSpotify: live.podcastSpotify
        ? { ...live.podcastSpotify, cover: live.podcastSpotify.cover || snapshot.podcastSpotify?.cover || null }
        : snapshot.podcastSpotify,
    };
  } catch {
    return snapshot;
  }
}

/** Numbered full episodes, newest first. */
export const fullEpisodes = (d: RealData) => d.youtube.episodes.filter((e) => e.number).sort((a, b) => (b.number ?? 0) - (a.number ?? 0));

/** Short clips: highlight videos (no episode number) + YouTube Shorts. */
export const clips = (d: RealData) => [
  ...d.youtube.shorts.map((s) => ({ id: s.id, title: s.title, url: s.url, thumbnail: s.thumbnail, views: s.views, date: s.date })),
  ...d.youtube.episodes.filter((e) => !e.number).map((e) => ({ id: e.id, title: e.title, url: e.url, thumbnail: e.thumbnail, views: e.viewCount, date: e.date ?? null })),
];

/** Artists Reapecks has released with (from the Spotify credits). */
export const collaborators = (d: RealData) => [...new Set(d.spotify.topTracks.flatMap((t) => t.artists))].filter((a) => a.toLowerCase() !== "reapecks");

/** Podcast guests, in episode order. */
export const guests = (d: RealData) =>
  fullEpisodes(d)
    .slice()
    .reverse()
    .map((e) => e.guest)
    .filter((g): g is string => !!g);

/** Total views across all full episodes (sum of YouTube counts). */
export const episodeViews = (d: RealData) => fullEpisodes(d).reduce((n, e) => n + (e.viewCount ?? 0), 0);
