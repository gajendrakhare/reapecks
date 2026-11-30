# Reapecks — Official Website

Next.js site styled with the Stitch "Obsidian Signal" design (`stitch_reapecks_official_producer_website/`).
**All content is real data from Reapecks' official profiles.** Nothing is invented.

## Run

```bash
npm install
cp .env.example .env.local   # set the SMTP_* / MAIL_* email settings
npm run dev                  # http://localhost:3000
npm run build && npm start   # production
npm run build:cpanel         # upload-ready zip for cPanel → see DEPLOY.md
```

## Where the data comes from

| Source | Used for |
|---|---|
| [Spotify artist](https://open.spotify.com/artist/1cJDuxx4WeP2RvwWZX7Ohq) | name, photo, monthly listeners, top tracks (covers, release dates, collaborators, 30s previews) |
| [Spotify podcast episode](https://open.spotify.com/episode/0UnRChrHsLwiHxdsdSQgzv) | podcast show name, Spotify show link, latest episode |
| [YouTube @donttellanyonemusicpodcast](https://www.youtube.com/@donttellanyonemusicpodcast) | channel description, banner, logo, subscribers, video count, every episode (guest, length, views, date), clips |
| [Instagram @therealreapecks](https://www.instagram.com/therealreapecks) | link only. Instagram doesn't share public data without a login. |

- The pages refresh this data automatically **every 5 minutes** (`src/lib/sources.mjs`).
- **YouTube uploads appear within about a minute:** YouTube pushes a notification to `/api/youtube-push` (WebSub). The subscription is renewed daily by `.github/workflows/youtube-push.yml`.
- **New Spotify release?** Open `https://reapecks.com/api/refresh?key=<REFRESH_KEY>` to refresh immediately (Spotify has no push notifications).
- If a platform is unreachable, the site falls back to the last snapshot in `src/data/real.json`. It never shows placeholders.
- To refresh the snapshot by hand: `npm run fetch-data`
- New releases and new episodes appear on the site by themselves.

## Pages

| Route | Content |
|---|---|
| `/` | Hero, live stats, top tracks, latest podcast episodes, profiles |
| `/music` | Full top-tracks list with previews, newest releases, collaborators, official Spotify player |
| `/podcast` | Channel info, stats, latest episode (YouTube player), all episodes with search and sort, clips, guest-pitch form |
| `/services` | EDM production services, each with a "Get a quote" link that preselects it on the contact form |
| `/contact` | Inquiry form with a service / category dropdown, plus Instagram |

The mock-up pages with no real content behind them (`/film-score`, `/studio-tech`, `/live`) redirect to `/contact`.
Bring them back once there's real material for them (credits, show dates, press photos and so on).

## Logo

The official Reapecks wordmark is the Spotify artist artwork. `npm run make-logo` builds these files from it:
- `public/brand/reapecks-logo.png`: transparent wordmark (header and footer)
- `src/app/icon.png` and `src/app/apple-icon.png`: browser tab and phone home-screen icons

Re-run the script if the artwork on Spotify changes. If you have the original logo file (SVG or a high-res PNG), put it at `public/brand/reapecks-logo.png` instead, for a sharper result.

## Real-time features

- **Player:** plays the real 30-second Spotify previews, keeps playing across pages and has live level meters. Clicking the cover art opens the song on Spotify.
- **Live visitors and activity** (Server-Sent Events, `/api/live`): the header shows how many people are on the site, and visitors see anonymous activity notes.
- **Forms** (contact, podcast pitch, newsletter) are validated and rate-limited, then emailed to `MAIL_TO` with an automatic reply to the sender (`src/lib/mailer.ts`, SMTP via nodemailer). Nothing is stored in a database; the email is the record. If the email to Reapecks can't be sent, the visitor sees an error with the email address and WhatsApp number instead.
- **WhatsApp:** a floating chat button on every page (`src/components/WhatsAppButton.tsx`, number in `src/lib/site.ts`).

## Before going to production

- **Email:** add the `SMTP_*` and `MAIL_*` variables from `.env.example` to the host's environment variables. Without them every form shows an error.
- **Hosting:** the live visitor counter (`/api/live`) is in-memory and needs a single always-on Node server (VPS, Railway, Render). On serverless hosting the forms and email still work, but the live counter is unreliable.
