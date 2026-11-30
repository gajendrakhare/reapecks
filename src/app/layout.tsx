import type { Metadata, Viewport } from "next";
import "./globals.css";
import Footer from "@/components/Footer";
import FormHandler from "@/components/FormHandler";
import RevealObserver from "@/components/fx/RevealObserver";
import Header from "@/components/Header";
import LiveProvider from "@/components/LiveProvider";
import Player from "@/components/Player";
import Toaster from "@/components/Toaster";
import WhatsAppButton from "@/components/WhatsAppButton";
import { toPlayable } from "@/lib/playable";
import { getRealData } from "@/lib/real-data";

export const revalidate = 300; // 5 min - YouTube uploads refresh instantly via /api/youtube-push

export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL ?? "http://localhost:3000"),
  title: { default: "Reapecks — Official Website", template: "%s · Reapecks" },
  description: "Reapecks — music on Spotify and the Don't Tell Anyone (DTA) podcast. Listen to previews, watch every episode, and get in touch.",
  openGraph: { siteName: "Reapecks", type: "website" },
};

export const viewport: Viewport = { themeColor: "#13131a", colorScheme: "dark" };

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const d = await getRealData();
  const queue = d.spotify.topTracks.filter((t) => t.previewUrl).map(toPlayable);

  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Space+Mono:ital,wght@0,400;0,700;1,400&family=Syne:wght@600;700;800&display=swap" rel="stylesheet" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=block" rel="stylesheet" />
      </head>
      <body
        className="bg-background font-body-md text-on-surface antialiased selection:bg-primary selection:text-on-primary"
        suppressHydrationWarning
      >
        <LiveProvider>
          <Header />
          <main className="w-full pt-20 bg-background">{children}</main>
          <Footer fetchedAt={d.fetchedAt} />
          <Player tracks={queue} />
          <WhatsAppButton />
          <Toaster />
          <FormHandler />
          <RevealObserver />
        </LiveProvider>
      </body>
    </html>
  );
}
