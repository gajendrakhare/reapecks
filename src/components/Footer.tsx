import Link from "next/link";
import PlatformLogo from "@/components/PlatformLogo";
import VisitorCount from "@/components/VisitorCount";
import { CONTACT, NAV, PODCAST_SPOTIFY_URL, STREAMING } from "@/lib/site";

const PLATFORMS = [
  ...STREAMING.map((platform) => ({
    ...platform,
    logo: {
      Spotify: "spotify",
      "Apple Music": "applemusic",
      "Amazon Music": "amazonmusic",
      JioSaavn: "jiosaavn",
      YouTube: "youtube",
      SoundCloud: "soundcloud",
    }[platform.label] ?? platform.label.toLowerCase().replace(/\s+/g, ""),
  })),
  { label: "Instagram", icon: "photo_camera", color: "#F77796", href: "https://www.instagram.com/therealreapecks", logo: "instagram" },
  { label: "Podcast", icon: "podcasts", color: "#00eefc", href: PODCAST_SPOTIFY_URL, logo: "spotify" },
  { label: "Upwork", icon: "work", color: "#14A800", href: "https://www.upwork.com/freelancers/~0173815a1ca6b6211b?viewMode=1", logo: "upwork" },
];

const heading = "font-label-lg text-label-lg text-on-surface uppercase tracking-wider";
const linkCls = "text-on-surface-variant hover:text-on-surface transition-colors";

export default function Footer({ fetchedAt }: { fetchedAt?: string }) {
  return (
    <footer className="relative w-full overflow-hidden bg-surface-container-lowest text-on-surface-variant border-t border-white/[0.06]">
      <div className="pointer-events-none absolute -top-40 left-1/4 w-[520px] h-[320px] bg-primary-container/10 rounded-full blur-[120px]" />
      <div className="pointer-events-none absolute -top-px inset-x-0 h-px bg-gradient-to-r from-transparent via-secondary-container/40 to-transparent" />

      <div className="relative max-w-[1920px] mx-auto px-gutter-mobile sm:px-gutter pt-space-xl pb-space-lg grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.7fr_1fr_1.2fr] gap-x-space-xl gap-y-10">
        <div className="space-y-space-md sm:col-span-2 lg:col-span-1">
          <Link href="/" className="inline-flex" aria-label="Reapecks home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/reapecks-logo.png" alt="Reapecks" width={627} height={229} className="h-16 w-auto" />
          </Link>
          <p className="font-body-sm text-body-sm leading-relaxed max-w-md">
            <Link href="/about" className="hover:text-on-surface transition-colors">Artist on Spotify and host of the Don&apos;t Tell Anyone podcast.</Link>
          </p>
          <ul className="flex flex-wrap gap-space-xs" aria-label="Official profiles">
            {PLATFORMS.map((p) => (
              <li key={p.label}>
                <a
                  href={p.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 h-9 px-space-sm rounded-full bg-surface-container-low border border-white/[0.06] font-label-sm text-label-sm uppercase text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high hover:border-white/15 transition-all"
                >
                  <PlatformLogo name={p.label} slug={p.logo} color={p.color} className="w-[18px] h-[18px] shrink-0" />
                  {p.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Footer" className="space-y-space-sm">
          <div className={heading}>Explore</div>
          <ul className="space-y-2 font-body-sm text-body-sm">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link className={linkCls} href={n.href}>
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="space-y-space-sm">
          <div className={heading}>Contact</div>
          <ul className="space-y-2 font-body-sm text-body-sm">
            <li>
              <a href={`mailto:${CONTACT.email}`} className="group inline-flex items-center gap-2 text-on-surface-variant hover:text-on-surface transition-colors">
                <span className="material-symbols-outlined text-[18px] text-secondary">mail</span>
                {CONTACT.email}
              </a>
            </li>
            <li>
              <a href={`tel:${CONTACT.phoneTel}`} className="group inline-flex items-center gap-2 text-on-surface-variant hover:text-on-surface transition-colors">
                <span className="material-symbols-outlined text-[18px] text-tertiary">call</span>
                {CONTACT.phoneDisplay}
              </a>
            </li>
            <li>
              <Link href="/contact" className="inline-flex items-center gap-1 text-secondary hover:underline">
                Send a message <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </Link>
            </li>
          </ul>
        </div>

        <div className="space-y-space-sm">
          <div className={heading}>New music &amp; episodes</div>
          <p className="font-body-sm text-body-sm">Get an email when a new track or podcast episode comes out.</p>
          <form data-form="newsletter" noValidate className="flex items-stretch gap-space-xs max-w-md">
            <label className="relative flex-1 min-w-0">
              <span className="sr-only">Email address</span>
              <span className="material-symbols-outlined pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-[18px] text-outline">mail</span>
              <input
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="you@email.com"
                className="w-full h-10 pl-9 pr-space-sm rounded bg-[rgba(11,11,18,0.8)] border border-white/10 shadow-[inset_0_1px_3px_rgba(0,0,0,0.5)] text-on-surface placeholder:text-[#6B7280] font-body-sm text-body-sm focus:outline-none focus:border-secondary-container transition-all"
              />
            </label>
            <button type="submit" className="h-10 px-space-md rounded bg-primary-container text-on-primary-container font-label-md text-label-md uppercase tracking-wider hover:bg-primary hover:text-on-primary transition-all shrink-0">
              Join
            </button>
          </form>
        </div>
      </div>

      <div className="relative max-w-[1920px] mx-auto px-gutter-mobile sm:px-gutter border-t border-white/[0.06] pt-space-md pb-28 sm:pb-32 flex flex-col-reverse lg:flex-row items-center justify-between gap-space-sm text-center lg:text-left">
        <div className="flex flex-col sm:flex-row items-center gap-x-space-md gap-y-1">
          <p className="font-label-sm text-label-sm text-outline">© {new Date().getFullYear()} Reapecks. All rights reserved.</p>
          <VisitorCount />
        </div>
        {fetchedAt && (
          <p className="font-label-sm text-label-sm text-outline">
            Stats from Spotify &amp; YouTube · updated {new Date(fetchedAt).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", timeZone: "Asia/Kolkata" })} IST
          </p>
        )}
      </div>
    </footer>
  );
}
