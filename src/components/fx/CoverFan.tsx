import type { SpotifyTrack } from "@/lib/real-data";
import { toPlayable } from "@/lib/playable";
import PlayButton from "../PlayButton";

/**
 * Real release covers fanned out like a hand of cards; they spread apart on hover.
 * The front card plays its preview.
 */
export default function CoverFan({ tracks }: { tracks: SpotifyTrack[] }) {
  // Spotify ranking: #1 goes in the middle (front), #2/#3 either side, #4/#5 at the back
  const top = tracks.filter((t) => t.cover).slice(0, 5);
  const cards = [top[3], top[1], top[0], top[2], top[4]].filter((t): t is SpotifyTrack => !!t);
  const mid = (cards.length - 1) / 2;
  return (
    <div className="group/fan relative w-full max-w-[460px] aspect-square mx-auto [perspective:1200px]">
      {cards.map((t, i) => {
        const off = i - mid; // -2..2
        const front = i === Math.round(mid);
        return (
          <div
            key={t.id}
            className="absolute left-1/2 top-1/2 w-[58%] aspect-square -translate-x-1/2 -translate-y-1/2 transition-transform duration-700 ease-[cubic-bezier(.2,.7,.2,1)] [transform:translate(calc(-50%+var(--x)),calc(-50%+var(--y)))_rotate(var(--r))] group-hover/fan:[transform:translate(calc(-50%+var(--hx)),calc(-50%+var(--y)))_rotate(var(--hr))]"
            style={
              {
                zIndex: 10 - Math.abs(off) * 2,
                "--x": `${off * 14}%`,
                "--hx": `${off * 30}%`,
                "--y": `${Math.abs(off) * 4}%`,
                "--r": `${off * 7}deg`,
                "--hr": `${off * 11}deg`,
              } as React.CSSProperties
            }
          >
            <div className={`relative w-full h-full rounded-xl overflow-hidden border border-white/15 shadow-[0_24px_60px_-12px_rgba(0,0,0,0.9)] ${front ? "ring-1 ring-primary/40" : "brightness-[0.7]"}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={t.cover!} alt={front ? `${t.title} cover art` : ""} className="w-full h-full object-cover" />
              {front && (
                <>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <div className="absolute bottom-0 inset-x-0 p-space-md flex items-end justify-between gap-space-sm">
                    <div className="min-w-0">
                      <div className="font-label-sm text-label-sm text-tertiary uppercase">#1 on Spotify</div>
                      <div className="notranslate font-headline-sm text-headline-sm text-on-surface truncate" translate="no">{t.title}</div>
                    </div>
                    {t.previewUrl && <PlayButton track={toPlayable(t)} />}
                  </div>
                </>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
