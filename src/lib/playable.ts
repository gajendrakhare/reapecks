import type { SpotifyTrack } from "./real-data";
import type { Track } from "./tracks";

/** Converts a Spotify track (with a real 30s preview) into a master-player item. */
export const toPlayable = (t: SpotifyTrack): Track => ({
  id: t.id,
  title: t.title,
  artist: t.artists.join(", "),
  cover: t.cover,
  src: t.previewUrl!,
  url: t.url,
  tag: "Spotify Preview",
});
