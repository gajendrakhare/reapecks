/** Endless scrolling strip of names (content is duplicated for a seamless loop; pauses on hover). */
export default function Marquee({ items, label }: { items: { text: string; tone: "primary" | "secondary" | "tertiary" }[]; label: string }) {
  const tone = { primary: "text-primary", secondary: "text-secondary", tertiary: "text-tertiary" };
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((it, i) => (
        <li key={i} className="flex items-center whitespace-nowrap font-headline-sm text-headline-sm uppercase tracking-tight">
          <span className={tone[it.tone]}>{it.text}</span>
          <span className="mx-space-lg text-outline-variant">✦</span>
        </li>
      ))}
    </ul>
  );
  return (
    // names (artists, guests, genres) are never machine-translated
    <div className="rpk-marquee notranslate relative overflow-hidden py-space-md border-y border-white/[0.06] bg-surface-container-lowest/80" translate="no" aria-label={label}>
      <div className="rpk-marquee-track flex w-max">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
