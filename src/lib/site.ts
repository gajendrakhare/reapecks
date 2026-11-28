// Shared by the header (client) and the server pages — plain data only.
// Only official profiles and contact details supplied by Reapecks are listed here.

// `short` is used in the desktop bar, `label` in menus and the footer.
export const NAV = [
  { href: "/", label: "Home", short: "Home" },
  { href: "/about", label: "About", short: "About" },
  { href: "/music", label: "Music", short: "Music" },
  { href: "/services", label: "Services", short: "Services" },
  { href: "/podcast", label: "Podcast: Don't Tell Anyone", short: "Podcast" },
  { href: "/contact", label: "Contact", short: "Contact" },
];

/** Header icon row */
export const SOCIALS = [
  { label: "Spotify", icon: "graphic_eq", logo: "spotify", hover: "hover:text-[#1DB954]", href: "https://open.spotify.com/artist/1cJDuxx4WeP2RvwWZX7Ohq" },
  { label: "YouTube", icon: "smart_display", logo: "youtube", hover: "hover:text-[#FF0000]", href: "https://www.youtube.com/@donttellanyonemusicpodcast" },
  { label: "SoundCloud", icon: "graphic_eq", logo: "soundcloud", hover: "hover:text-[#FF5500]", href: "https://soundcloud.com/user-112001355" },
  { label: "Instagram", icon: "photo_camera", logo: "instagram", hover: "hover:text-[#E4405F]", href: "https://www.instagram.com/therealreapecks" },
];

/** Where the music can be streamed. `color` is a readable tint of each brand colour on the dark UI. */
export const STREAMING = [
  { label: "Spotify", icon: "graphic_eq", color: "#1DB954", href: "https://open.spotify.com/artist/1cJDuxx4WeP2RvwWZX7Ohq" },
  { label: "SoundCloud", icon: "graphic_eq", color: "#FF5500", href: "https://soundcloud.com/user-112001355" },
  { label: "Apple Music", icon: "music_note", color: "#FF5A6E", href: "https://music.apple.com/us/artist/reapecks/1540550098" },
  { label: "Amazon Music", icon: "headphones", color: "#25D1DA", href: "https://music.amazon.com/artists/B08D9P6LG3/reapecks" },
  { label: "JioSaavn", icon: "library_music", color: "#2BC5B4", href: "https://www.jiosaavn.com/artist/reapecks-songs/-XyplZ9nMp8_" },
  { label: "YouTube", icon: "smart_display", color: "#FF4E45", href: "https://www.youtube.com/@donttellanyonemusicpodcast" },
];

export const PODCAST_SPOTIFY_URL = "https://open.spotify.com/show/5JW43UUIEbIWyP0CS108mQ";

export const CONTACT = {
  email: "info@reapecks.com",
  phoneDisplay: "+91 96544 32304",
  phoneTel: "+919654432304",
  /** wa.me format: country code + number, digits only */
  whatsapp: "919654432304",
  whatsappMessage: "Hi Reapecks! I found you on your website and I'd like to talk about a project.",
};
