export default function PlatformLogo({ name, slug, color, className = "" }: { name: string; slug: string; color: string; className?: string }) {
  if (name === "Amazon Music") {
    return (
      <svg viewBox="0 0 80 80" aria-hidden="true" className={className}>
        <rect width="80" height="80" rx="20" fill="#101820" />
        <text x="40" y="35" textAnchor="middle" fill="white" fontSize="17" fontWeight="700" fontFamily="Arial, sans-serif">amazon</text>
        <text x="40" y="53" textAnchor="middle" fill="#25D1DA" fontSize="13" fontWeight="600" fontFamily="Arial, sans-serif">music</text>
        <path d="M20 61c13 9 29 9 41 1" fill="none" stroke="#FF9900" strokeWidth="3" strokeLinecap="round" />
        <path d="m57 59 6 2-4 5" fill="none" stroke="#FF9900" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (name === "JioSaavn") {
    return (
      <svg viewBox="0 0 80 80" aria-hidden="true" className={className}>
        <defs>
          <linearGradient id="jiosaavn-gradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#7928CA" />
            <stop offset="1" stopColor="#E41B7B" />
          </linearGradient>
        </defs>
        <rect width="80" height="80" rx="22" fill="url(#jiosaavn-gradient)" />
        <text x="40" y="39" textAnchor="middle" fill="white" fontSize="25" fontWeight="700" fontFamily="Arial, sans-serif">Jio</text>
        <text x="40" y="57" textAnchor="middle" fill="white" fontSize="12" fontWeight="600" fontFamily="Arial, sans-serif">Saavn</text>
      </svg>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`https://cdn.simpleicons.org/${slug}/${color.replace("#", "")}`}
      alt=""
      className={className}
      loading="lazy"
    />
  );
}
