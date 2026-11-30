import type { Metadata } from "next";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import Marquee from "@/components/fx/Marquee";
import Spotlight from "@/components/fx/Spotlight";
import Visualizer from "@/components/fx/Visualizer";
import { collaborators, getRealData, guests } from "@/lib/real-data";

export const revalidate = 300; // 5 min - YouTube uploads refresh instantly via /api/youtube-push
export const metadata: Metadata = {
  title: "Contact",
  description: "Hire Reapecks for EDM music production, ghost production, mixing & mastering, remixes, DJ bookings and more.",
};

export default async function ContactPage() {
  const d = await getRealData();
  const collabs = collaborators(d);

  const channels = [
    { href: d.instagram.url, icon: "photo_camera", color: "#F77796", kicker: "Instagram DM", title: `@${d.instagram.handle}`, external: true },
    { href: "/podcast#be-a-guest", icon: "mic", color: "#00eefc", kicker: "Be on the podcast", title: "Pitch yourself as a guest", external: false },
    { href: d.spotify.url, icon: "graphic_eq", color: "#1DB954", kicker: "Spotify", title: `${d.spotify.monthlyListeners} monthly listeners`, external: true },
    { href: d.youtube.url, icon: "smart_display", color: "#FF4E45", kicker: "YouTube", title: d.youtube.name, external: true },
  ];

  const steps = [
    { icon: "edit_note", title: "You send a message", text: "Pick a service from the dropdown and add the details." },
    { icon: "bolt", title: "It lands instantly", text: "Straight into Reapecks' inbox, with a reference number for you." },
    { icon: "forward_to_inbox", title: "Reply by email", text: "If it's a fit, you'll hear back at the address you gave." },
  ];

  return (
    <>
      <Spotlight className="relative w-full overflow-hidden bg-surface-container-lowest -mt-20">
        <div className="pointer-events-none absolute inset-0 rpk-grid" />
        <div className="pointer-events-none absolute -top-40 -left-32 w-[620px] h-[620px] max-w-[120vw] rounded-full bg-primary-container/25 blur-[150px] rpk-float" />
        <div className="pointer-events-none absolute top-1/2 -right-40 w-[560px] h-[560px] max-w-[120vw] rounded-full bg-secondary-container/12 blur-[170px] rpk-float-slow" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[30%] opacity-50 [mask-image:linear-gradient(to_top,#000_35%,transparent)]">
          <Visualizer bars={96} intensity={0.8} />
        </div>

        <div className="relative z-[2] max-w-[1440px] mx-auto px-gutter-mobile sm:px-gutter pt-28 md:pt-32 pb-24 grid lg:grid-cols-12 lg:grid-rows-[auto_1fr] gap-x-space-xl gap-y-12 items-start">
          {/* INTRO (1st on mobile) */}
          <div className="lg:col-start-1 lg:col-span-5 lg:row-start-1 space-y-space-md">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface-container-highest/80 backdrop-blur font-label-sm text-label-sm text-tertiary uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-tertiary animate-pulse" />
                Inbox open
              </span>
              {/* fluid size so the longest word always fits the column */}
              <h1 className="font-headline-xl uppercase leading-[0.95] tracking-tight text-[clamp(2rem,3.8vw,3.5rem)] font-extrabold">
                Let&apos;s work
                <br />
                <span className="bg-gradient-to-r from-primary via-secondary to-tertiary bg-clip-text text-transparent">together</span>
              </h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                EDM production, ghost production, mixing &amp; mastering, remixes, DJ bookings and more. Pick a service and tell
                Reapecks what you have in mind.
              </p>
              <Link href="/services" className="inline-flex items-center gap-1.5 font-label-md text-label-md uppercase text-secondary hover:text-on-surface transition-colors">
                See all services<span className="material-symbols-outlined text-[18px]">arrow_forward</span>
              </Link>
          </div>

          {/* FORM (2nd on mobile, right column on desktop) */}
          <div className="lg:col-start-6 lg:col-span-7 lg:row-start-1 lg:row-span-2 relative">
            <div className="pointer-events-none absolute -inset-4 rounded-3xl bg-gradient-to-br from-primary-container/30 via-transparent to-secondary-container/20 blur-2xl" />
            <div className="relative">
              <ContactForm />
            </div>
          </div>

          {/* STEPS + OTHER CHANNELS (3rd on mobile) */}
          <div className="lg:col-start-1 lg:col-span-5 lg:row-start-2 space-y-space-xl">

            <ol data-reveal-stagger className="relative space-y-space-md">
              <span aria-hidden className="absolute left-[19px] top-3 bottom-3 w-px bg-gradient-to-b from-primary-container via-secondary-container to-tertiary opacity-50" />
              {steps.map((s, i) => (
                <li key={s.title} className="relative flex gap-space-md">
                  <span className="relative z-[1] w-10 h-10 shrink-0 rounded-full bg-surface-container-high border border-white/10 flex items-center justify-center text-secondary">
                    <span className="material-symbols-outlined text-[20px]">{s.icon}</span>
                  </span>
                  <div>
                    <div className="font-label-sm text-label-sm text-outline uppercase">Step {i + 1}</div>
                    <div className="font-body-md text-body-md font-semibold text-on-surface">{s.title}</div>
                    <div className="font-body-sm text-body-sm text-on-surface-variant">{s.text}</div>
                  </div>
                </li>
              ))}
            </ol>

            <div className="space-y-space-sm">
              <div className="font-label-sm text-label-sm text-outline uppercase">Other ways to reach out</div>
              <div data-reveal-stagger className="grid sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-space-sm">
                {channels.map((c) => {
                  const inner = (
                    <>
                      <span className="w-11 h-11 shrink-0 rounded-lg flex items-center justify-center" style={{ background: `${c.color}22`, color: c.color }}>
                        <span className="material-symbols-outlined">{c.icon}</span>
                      </span>
                      <span className="min-w-0">
                        <span className="block font-label-sm text-label-sm text-outline uppercase">{c.kicker}</span>
                        <span className="block font-body-sm text-body-sm text-on-surface font-semibold truncate">{c.title}</span>
                      </span>
                      <span className="material-symbols-outlined ml-auto text-[18px] text-outline group-hover:text-on-surface group-hover:translate-x-0.5 transition-all">north_east</span>
                    </>
                  );
                  const cls = "rpk-lift group flex items-center gap-space-sm p-space-sm rounded-xl bg-surface-container/70 backdrop-blur border border-white/[0.06] hover:border-white/20";
                  return c.external ? (
                    <a key={c.kicker} href={c.href} target="_blank" rel="noreferrer" className={cls}>
                      {inner}
                    </a>
                  ) : (
                    <Link key={c.kicker} href={c.href} className={cls}>
                      {inner}
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>

        </div>
      </Spotlight>

      <div className="pb-space-xl">
        <div className="max-w-[1440px] mx-auto px-gutter-mobile sm:px-gutter pt-space-lg pb-space-sm font-label-sm text-label-sm text-outline uppercase">Worked with &amp; talked to</div>
        <Marquee
          label="Collaborators and podcast guests"
          items={[...collabs.map((c) => ({ text: c, tone: "primary" as const })), ...guests(d).map((g) => ({ text: g, tone: "secondary" as const }))]}
        />
      </div>
    </>
  );
}
