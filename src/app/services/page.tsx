import type { Metadata } from "next";
import Link from "next/link";
import Marquee from "@/components/fx/Marquee";
import Spotlight from "@/components/fx/Spotlight";
import Visualizer from "@/components/fx/Visualizer";
import { Section, SectionHeader, btnGhost, btnPrimary } from "@/components/ui";
import { SERVICES } from "@/lib/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "EDM music production, ghost production, mixing & mastering, remixes, sound design, vocal production, promotion, video editing, album cover design and DJ bookings by Reapecks.",
};

const UPWORK_URL = "https://www.upwork.com/freelancers/~0173815a1ca6b6211b?viewMode=1";

const GENRES = ["Trap", "Bass", "Dubstep", "Future Bass", "Melodic Bass", "Cinematic EDM", "Hybrid Trap", "Big Room", "House", "Midtempo", "Riddim", "Hardstyle"];

const STEPS = [
  { icon: "chat", title: "Brief", text: "Pick a service, share references, deadline and budget." },
  { icon: "request_quote", title: "Quote", text: "You get a clear price, timeline and what's delivered." },
  { icon: "piano", title: "Production", text: "The work starts, with previews shared along the way." },
  { icon: "rate_review", title: "Revisions", text: "Feedback rounds until it sounds exactly right." },
  { icon: "download_done", title: "Delivery", text: "Final WAV / MP3, stems or video files, ready to release." },
];

const TOOLS = [
  { name: "FL Studio", icon: "piano" },
  { name: "Ableton Live", icon: "graphic_eq" },
  { name: "Adobe Premiere Pro", icon: "movie_edit" },
  { name: "Adobe Premiere Elements", icon: "video_library" },
];

const FAQ = [
  {
    q: "How do I get a price?",
    a: "Pick the service on the contact form and describe the project. Every quote is based on the track length, complexity and deadline.",
  },
  {
    q: "Do I own the music?",
    a: "For ghost production and custom tracks, full rights are transferred to you on delivery. For remixes, the rights depend on the original track's owner.",
  },
  {
    q: "What files do I get?",
    a: "High-quality WAV and MP3 by default. Stems and project files are available on request.",
  },
  {
    q: "How many revisions are included?",
    a: "Revisions are agreed in the quote up front, so you know exactly what's included before the work starts.",
  },
  {
    q: "Can I hire through Upwork?",
    a: "Yes. You can book directly through the contact form or hire Reapecks on Upwork.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <Spotlight className="relative w-full overflow-hidden bg-surface-container-lowest -mt-20">
        <div className="pointer-events-none absolute inset-0 rpk-grid" />
        <div className="pointer-events-none absolute -top-40 -left-32 w-[620px] h-[620px] max-w-[120vw] rounded-full bg-primary-container/25 blur-[150px] rpk-float" />
        <div className="pointer-events-none absolute bottom-0 right-0 w-[580px] h-[580px] max-w-[120vw] rounded-full bg-secondary-container/12 blur-[160px] rpk-float-slow" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[30%] opacity-40 [mask-image:linear-gradient(to_top,#000_30%,transparent)]">
          <Visualizer bars={96} intensity={0.8} />
        </div>

        <div className="relative z-[2] max-w-[1440px] mx-auto px-gutter-mobile sm:px-gutter pt-28 md:pt-32 pb-20 md:pb-24">
          <div className="max-w-4xl space-y-space-lg">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface-container-highest/80 backdrop-blur font-label-sm text-label-sm text-tertiary uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-tertiary animate-pulse" />
              Available for new projects
            </span>
            {/* "PRODUCTION" is the widest word on the site — a smaller fluid size keeps it on one line down to 320px */}
            <h1 className="font-headline-xl-mobile text-[clamp(22px,7.2vw,40px)] font-extrabold tracking-[-0.02em] md:font-headline-xl md:text-headline-xl uppercase leading-[0.95]">
              EDM music
              <br />
              <span className="bg-gradient-to-r from-primary via-secondary to-tertiary bg-clip-text text-transparent">production services</span>
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
              From the first idea to the final master — production, ghost production, mixing, remixes, sound design, cover art and visuals,
              with the cinematic energy and heavy drops of the Reapecks sound.
            </p>
            <div className="flex flex-wrap gap-space-sm">
              <Link href="/contact" className={btnPrimary}>
                <span className="material-symbols-outlined text-[18px]">electric_bolt</span>Start a project
              </Link>
              <a href="#services" className={btnGhost}>
                Browse services<span className="material-symbols-outlined text-[18px]">arrow_downward</span>
              </a>
            </div>
          </div>
        </div>
      </Spotlight>

      <Marquee label="Genres" items={GENRES.map((g, i) => ({ text: g, tone: i % 2 ? ("secondary" as const) : ("primary" as const) }))} />

      <Section id="services">
        <SectionHeader kicker="What you can hire Reapecks for" title="All services">
          Choose a service and hit &ldquo;Get a quote&rdquo; — the contact form opens with it already selected.
        </SectionHeader>
        <div data-reveal-stagger className="grid md:grid-cols-2 xl:grid-cols-3 gap-space-md">
          {SERVICES.map((s) => (
            <article
              key={s.slug}
              id={s.slug}
              className="rpk-lift group flex flex-col p-space-lg rounded-xl bg-surface-container/70 border border-white/[0.06] hover:border-primary-container/40 transition-all scroll-mt-28"
            >
              <div className="flex items-start gap-space-md mb-space-md">
                <span className="w-12 h-12 shrink-0 rounded-lg bg-primary-container/15 text-secondary flex items-center justify-center">
                  <span className="material-symbols-outlined text-[26px]">{s.icon}</span>
                </span>
                <div>
                  <h3 className="font-headline-sm text-headline-sm text-on-surface">{s.title}</h3>
                  <p className="font-body-sm text-body-sm text-secondary">{s.tagline}</p>
                </div>
              </div>
              <p className="font-body-sm text-body-sm text-on-surface-variant mb-space-md">{s.description}</p>
              <ul className="space-y-2 mb-space-lg">
                {s.includes.map((item) => (
                  <li key={item} className="flex items-start gap-2 font-body-sm text-body-sm text-on-surface">
                    <span className="material-symbols-outlined text-[18px] text-tertiary shrink-0">check_circle</span>
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href={`/contact?service=${s.slug}`}
                className="mt-auto inline-flex items-center justify-center gap-2 h-11 rounded border border-primary-container/50 bg-primary-container/10 text-on-surface font-label-md text-label-md uppercase tracking-wider hover:bg-primary-container hover:text-on-primary-container transition-all"
              >
                Get a quote<span className="material-symbols-outlined text-[18px]">arrow_forward</span>
              </Link>
            </article>
          ))}
        </div>
      </Section>

      <Section className="bg-surface-container-lowest">
        <SectionHeader kicker="How it works" title="From brief to release">
          A simple, transparent process for every project.
        </SectionHeader>
        <ol data-reveal-stagger className="grid sm:grid-cols-2 lg:grid-cols-5 gap-space-md">
          {STEPS.map((step, i) => (
            <li key={step.title} className="relative p-space-lg rounded-xl bg-surface-container/70 border border-white/[0.06]">
              <span className="absolute top-space-md right-space-md font-headline-sm text-headline-sm text-outline/40">{String(i + 1).padStart(2, "0")}</span>
              <span className="w-11 h-11 rounded-full bg-secondary-container/15 text-secondary flex items-center justify-center mb-space-md">
                <span className="material-symbols-outlined text-[22px]">{step.icon}</span>
              </span>
              <h3 className="font-headline-sm text-headline-sm text-on-surface mb-1">{step.title}</h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant">{step.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section>
        <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-space-xl items-start">
          <div data-reveal className="space-y-space-md">
            <span className="font-label-sm text-label-sm text-secondary uppercase tracking-widest">{"// "}Studio tools</span>
            <h2 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg uppercase">Built with pro tools</h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Every project is produced, mixed and edited with industry-standard software — and handled by someone who is
              solution oriented and accountable for outcomes.
            </p>
            <div className="grid grid-cols-2 gap-space-sm">
              {TOOLS.map((tool) => (
                <div key={tool.name} className="flex items-center gap-space-sm p-space-sm rounded-xl bg-surface-container/70 border border-white/[0.06]">
                  <span className="w-10 h-10 shrink-0 rounded-lg bg-primary-container/15 text-secondary flex items-center justify-center">
                    <span className="material-symbols-outlined text-[22px]">{tool.icon}</span>
                  </span>
                  <span className="font-body-sm text-body-sm font-semibold text-on-surface">{tool.name}</span>
                </div>
              ))}
            </div>
          </div>

          <div data-reveal className="space-y-space-sm">
            <span className="font-label-sm text-label-sm text-secondary uppercase tracking-widest">{"// "}FAQ</span>
            {FAQ.map((item) => (
              <details key={item.q} className="group rounded-xl bg-surface-container/70 border border-white/[0.06] open:border-primary-container/40 transition-colors">
                <summary className="flex items-center justify-between gap-space-md p-space-md cursor-pointer list-none font-body-md text-body-md font-semibold text-on-surface">
                  {item.q}
                  <span className="material-symbols-outlined text-[22px] text-outline group-open:rotate-45 transition-transform">add</span>
                </summary>
                <p className="px-space-md pb-space-md font-body-sm text-body-sm text-on-surface-variant">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </Section>

      <Section className="!pt-0">
        <div data-reveal className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-surface-container p-space-lg md:p-space-xl text-center">
          <div className="pointer-events-none absolute -left-20 -top-20 w-80 h-80 rounded-full bg-primary-container/25 blur-[100px]" />
          <div className="pointer-events-none absolute -right-20 -bottom-20 w-80 h-80 rounded-full bg-secondary-container/15 blur-[100px]" />
          <div className="relative space-y-space-md max-w-2xl mx-auto">
            <h2 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg uppercase">Have a track in mind?</h2>
            <p className="font-body-md text-body-md text-on-surface-variant">Tell Reapecks about your project and get a quote. Prefer a platform? Hire through Upwork.</p>
            <div className="flex flex-wrap justify-center gap-space-sm">
              <Link href="/contact" className={btnPrimary}>
                <span className="material-symbols-outlined text-[18px]">send</span>Get a quote
              </Link>
              <a href={UPWORK_URL} target="_blank" rel="noreferrer" className={btnGhost}>
                <span className="material-symbols-outlined text-[18px]">work</span>Hire on Upwork
              </a>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
