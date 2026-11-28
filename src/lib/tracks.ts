/** A playable item in the master player — always real audio from the official profiles. */
export interface Track {
  id: string;
  title: string;
  artist: string;
  cover?: string | null;
  /** 30-second preview (Spotify) or podcast clip */
  src: string;
  /** where the full version lives */
  url: string;
  tag: string;
}

export { fmtTime } from "./format";
