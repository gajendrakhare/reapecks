"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV, SOCIALS } from "@/lib/site";
import LanguageSwitcher from "./LanguageSwitcher";
import { useLive } from "./LiveProvider";

// official Reapecks wordmark (generated from the Spotify artwork by scripts/make-logo.mjs)
const LOGO = "/brand/reapecks-logo.png";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { online, connected } = useLive();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // a section stays highlighted on its sub-pages (e.g. /podcast/episodes)
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/"));

  const base = "whitespace-nowrap rounded px-space-sm py-1.5 transition-colors";
  const active = `${base} text-secondary bg-surface-container-high`;
  const idle = `${base} text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low`;

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-surface/85 backdrop-blur-2xl shadow-[0_4px_30px_rgba(0,0,0,0.5)]">
      <div className="h-20 w-full max-w-[1920px] mx-auto px-gutter-mobile sm:px-gutter flex items-center justify-between gap-space-md">
        <Link href="/" className="flex items-center gap-space-md shrink-0" aria-label="Reapecks home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="Reapecks" width={627} height={229} className="h-11 sm:h-12 w-auto object-contain drop-shadow-[0_0_12px_rgba(220,184,255,0.25)]" src={LOGO} />
          {connected && (
            <span className="hidden lg:inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-surface-container-highest font-label-sm text-label-sm text-tertiary" title="Visitors on the site right now">
              <span className="w-1.5 h-1.5 rounded-full bg-tertiary animate-pulse" />
              {online} LIVE NOW
            </span>
          )}
        </Link>

        <nav aria-label="Main" className="hidden md:flex flex-1 min-w-0 items-center justify-center gap-space-xs 2xl:gap-space-sm font-label-md text-label-md">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} title={n.label} aria-current={isActive(n.href) ? "page" : undefined} className={isActive(n.href) ? active : idle}>
              {n.short}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-space-sm sm:gap-space-md shrink-0">
          <div className="hidden xl:flex items-center gap-space-xs">
            {SOCIALS.map((so) => (
              <a key={so.label} aria-label={so.label} title={so.label} className={`w-9 h-9 rounded flex items-center justify-center bg-surface-container-low text-on-surface-variant ${so.hover} hover:bg-surface-container-high transition-all`} href={so.href} rel="noreferrer" target="_blank">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`https://cdn.simpleicons.org/${so.logo}`} alt="" width={18} height={18} className="w-[18px] h-[18px] opacity-80 group-hover:opacity-100" />
              </a>
            ))}
          </div>
          <LanguageSwitcher />
          <Link translate="no" className="notranslate hidden sm:inline-flex whitespace-nowrap items-center gap-2 px-space-md py-2 rounded bg-primary-container text-on-primary-container font-label-md text-label-md uppercase tracking-wider hover:bg-primary hover:text-on-primary transition-all shadow-[0_0_20px_rgba(138,43,226,0.4)]" href="/contact">
            <span className="material-symbols-outlined text-[18px]">electric_bolt</span>
            Book / Collab
          </Link>
          <button
            type="button"
            className="md:hidden w-10 h-10 rounded flex items-center justify-center bg-surface-container-low text-on-surface hover:bg-surface-container-high transition-all"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <span className="material-symbols-outlined">{open ? "close" : "menu"}</span>
          </button>
        </div>
      </div>

      {open && (
        <nav aria-label="Mobile" className="md:hidden border-t border-white/5 bg-surface-container-lowest/95 backdrop-blur-2xl px-gutter-mobile sm:px-gutter py-space-md flex flex-col gap-1 font-label-md text-label-md uppercase tracking-wider">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className={`px-space-sm py-3 rounded ${isActive(n.href) ? "text-secondary bg-surface-container-high" : "text-on-surface-variant hover:text-on-surface hover:bg-surface-container"}`}>
              {n.label}
            </Link>
          ))}
          <Link href="/contact" className="sm:hidden mt-space-sm inline-flex items-center justify-center gap-2 px-space-md py-3 rounded bg-primary-container text-on-primary-container">
            <span className="material-symbols-outlined text-[18px]">electric_bolt</span>Book / Collab
          </Link>
          <div className="mt-space-sm pt-space-md border-t border-white/5 flex items-center justify-between gap-space-md">
            <div className="flex items-center gap-space-xs">
              {SOCIALS.map((so) => (
                <a key={so.label} aria-label={so.label} className={`w-10 h-10 rounded flex items-center justify-center bg-surface-container-low text-on-surface-variant ${so.hover} transition-all`} href={so.href} rel="noreferrer" target="_blank">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`https://cdn.simpleicons.org/${so.logo}`} alt="" width={20} height={20} className="w-5 h-5 opacity-80" />
                </a>
              ))}
            </div>
            {connected && (
              <span className="inline-flex items-center gap-1.5 text-tertiary font-label-sm text-label-sm normal-case">
                <span className="w-1.5 h-1.5 rounded-full bg-tertiary animate-pulse" />
                {online} live now
              </span>
            )}
          </div>
        </nav>
      )}
    </header>
  );
}
