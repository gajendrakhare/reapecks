// Fetches Reapecks' real, public data from the official profiles.
// Used by `npm run fetch-data` (writes the src/data/real.json snapshot) and by the site at runtime
// (refreshed every 5 minutes, and instantly when a YouTube video is uploaded; the snapshot is the
// fallback if a platform changes its page format).
//
// Sources (public, no login):
//   Spotify artist  https://open.spotify.com/artist/1cJDuxx4WeP2RvwWZX7Ohq
//   Spotify episode https://open.spotify.com/episode/0UnRChrHsLwiHxdsdSQgzv  (-> show)
//   YouTube         https://www.youtube.com/@donttellanyonemusicpodcast
//   Instagram       https://www.instagram.com/therealreapecks  (link only – Instagram requires login for data)

export const LINKS = {
  spotifyArtist: "https://open.spotify.com/artist/1cJDuxx4WeP2RvwWZX7Ohq",
  spotifyEpisode: "https://open.spotify.com/episode/0UnRChrHsLwiHxdsdSQgzv",
  youtube: "https://www.youtube.com/@donttellanyonemusicpodcast",
  instagram: "https://www.instagram.com/therealreapecks",
};

const ARTIST_ID = "1cJDuxx4WeP2RvwWZX7Ohq";
const EPISODE_ID = "0UnRChrHsLwiHxdsdSQgzv";
const YT_HANDLE = "donttellanyonemusicpodcast";

const BROWSER_UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130 Safari/537.36";
// Spotify only server-renders artist meta (monthly listeners) for crawlers
const CRAWLER_UA = "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)";

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/** Platform data is re-fetched at most this often. YouTube uploads also refresh it instantly (see /api/youtube-push). */
export const REFRESH_SECONDS = 300;
/** Cache tag on every platform request, so the site can be refreshed on demand (src/lib/refresh.ts). */
export const DATA_TAG = "real-data";

/** GET with retries (platforms occasionally refuse bursts of requests). */
async function get(url, ua = BROWSER_UA, tries = 3) {
  for (let i = 1; ; i++) {
    try {
      const res = await fetch(url, {
        headers: { "user-agent": ua, "accept-language": "en-US,en;q=0.9" },
        next: { revalidate: REFRESH_SECONDS, tags: [DATA_TAG] },
        signal: AbortSignal.timeout(15000),
      });
      if (!res.ok) throw new Error(`${res.status} ${url}`);
      return await res.text();
    } catch (e) {
      if (i >= tries) throw e;
      await sleep(600 * i);
    }
  }
}

/** Runs async jobs a few at a time. */
async function pool(items, size, fn) {
  const out = new Array(items.length);
  let next = 0;
  await Promise.all(Array.from({ length: size }, async () => {
    while (next < items.length) {
      const i = next++;
      out[i] = await fn(items[i], i);
    }
  }));
  return out;
}

const decode = (s = "") =>
  s.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
const meta = (html, prop) => decode(html.match(new RegExp(`<meta[^>]+(?:property|name)="${prop}"[^>]+content="([^"]*)"`))?.[1]);

function spotifyEmbedEntity(html) {
  const m = html.match(/<script id="__NEXT_DATA__"[^>]*>([\s\S]*?)<\/script>/);
  if (!m) throw new Error("Spotify embed format changed");
  return JSON.parse(m[1]).props.pageProps.state.data.entity;
}
const bestImage = (imgs = []) => [...imgs].sort((a, b) => (b.maxWidth ?? 0) - (a.maxWidth ?? 0))[0]?.url ?? null;
const spotifyUrl = (uri) => {
  const [, type, id] = uri.split(":");
  return `https://open.spotify.com/${type}/${id}`;
};

// ───────── Spotify ─────────
async function spotifyArtist() {
  const [embedHtml, pageHtml] = await Promise.all([
    get(`https://open.spotify.com/embed/artist/${ARTIST_ID}`),
    get(`https://open.spotify.com/artist/${ARTIST_ID}`, CRAWLER_UA).catch(() => ""),
  ]);
  const e = spotifyEmbedEntity(embedHtml);
  const listeners = meta(pageHtml, "og:description")?.match(/([\d.,]+[KM]?) monthly listeners/)?.[1] ?? null;

  const tracks = await pool(e.trackList, 3, async (t) => {
      const id = t.uri.split(":")[2];
      let release = null;
      let cover = null;
      try {
        const te = spotifyEmbedEntity(await get(`https://open.spotify.com/embed/track/${id}`));
        release = te.releaseDate?.isoString?.slice(0, 10) ?? null;
        cover = bestImage(te.visualIdentity?.image);
      } catch {}
      return {
        id,
        title: t.title,
        artists: t.subtitle.split(",").map((s) => s.trim()),
        durationMs: t.duration,
        explicit: !!t.isExplicit,
        previewUrl: t.audioPreview?.url ?? null,
        url: spotifyUrl(t.uri),
        cover,
        release,
      };
  });

  return {
    name: e.name,
    url: LINKS.spotifyArtist,
    image: meta(pageHtml, "og:image") || bestImage(e.visualIdentity?.image),
    monthlyListeners: listeners,
    topTracks: tracks,
  };
}

async function spotifyPodcast() {
  const ep = spotifyEmbedEntity(await get(`https://open.spotify.com/embed/episode/${EPISODE_ID}`));
  const showId = ep.relatedEntityUri?.split(":")[2];
  let latest = null;
  try {
    const le = spotifyEmbedEntity(await get(`https://open.spotify.com/embed/show/${showId}`));
    latest = {
      id: le.id,
      title: le.title,
      url: spotifyUrl(le.uri),
      release: le.releaseDate?.isoString?.slice(0, 10) ?? null,
      durationMs: le.duration,
      clipUrl: le.audioPreview?.url || null,
    };
  } catch {}
  return {
    showName: ep.subtitle,
    showUrl: `https://open.spotify.com/show/${showId}`,
    cover: bestImage(ep.relatedEntityCoverArt ?? ep.visualIdentity?.image),
    firstEpisode: {
      id: ep.id,
      title: ep.title,
      url: LINKS.spotifyEpisode,
      release: ep.releaseDate?.isoString?.slice(0, 10) ?? null,
      durationMs: ep.duration,
      clipUrl: ep.audioPreview?.url || null,
    },
    latestEpisode: latest,
  };
}

// ───────── YouTube ─────────
function ytInitialData(html) {
  const m = html.match(/var ytInitialData = (\{[\s\S]*?\});<\/script>/);
  if (!m) throw new Error("YouTube page format changed");
  return JSON.parse(m[1]);
}

function walk(obj, fn) {
  JSON.stringify(obj, (k, v) => (fn(k, v), v));
}

async function youtube() {
  const [channelHtml, videosHtml] = await Promise.all([
    get(`https://www.youtube.com/@${YT_HANDLE}`),
    get(`https://www.youtube.com/@${YT_HANDLE}/videos`),
  ]);
  const ch = ytInitialData(channelHtml);
  const md = ch.metadata?.channelMetadataRenderer ?? {};
  const all = JSON.stringify(ch);
  const channelId = md.externalId ?? all.match(/"channelId":"(UC[\w-]{22})"/)?.[1];

  // Long-form uploads (episodes) from the Videos tab
  const episodes = [];
  walk(ytInitialData(videosHtml), (k, v) => {
    const lv = v?.richItemRenderer?.content?.lockupViewModel;
    if (!lv) return;
    const meta = lv.metadata?.lockupMetadataViewModel;
    const rows = (meta?.metadata?.contentMetadataViewModel?.metadataRows ?? []).flatMap((r) => (r.metadataParts ?? []).map((p) => p.accessibilityLabel ?? p.text?.content));
    let duration = null;
    walk(lv.contentImage, (kk, vv) => {
      if (!duration && vv?.thumbnailBadgeViewModel?.text && /^\d+(:\d+)+$/.test(vv.thumbnailBadgeViewModel.text)) duration = vv.thumbnailBadgeViewModel.text;
    });
    episodes.push({
      id: lv.contentId,
      title: (meta?.title?.content ?? "").replace(/\s*@\S+\s*$/, "").trim(),
      duration,
      views: rows.find((r) => /view/i.test(r ?? "")) ?? null,
      published: rows.find((r) => /ago/i.test(r ?? "")) ?? null,
      viewCount: Number((rows.find((r) => /view/i.test(r ?? "")) ?? "").replace(/[^\d]/g, "")) || 0,
    });
  });

  // RSS gives exact dates + view counts for the latest 15 uploads (episodes and shorts)
  const rss = await get(`https://www.youtube.com/feeds/videos.xml?channel_id=${channelId}`).catch(() => "");
  const feed = rss
    .split("<entry>")
    .slice(1)
    .map((e) => ({
      id: e.match(/<yt:videoId>(.*?)</)?.[1],
      title: decode(e.match(/<title>(.*?)</)?.[1]),
      date: e.match(/<published>(.*?)T/)?.[1] ?? null,
      views: Number(e.match(/views="(\d+)"/)?.[1] ?? 0),
    }));
  const byId = new Map(feed.map((f) => [f.id, f]));
  const epIds = new Set(episodes.map((e) => e.id));

  for (const ep of episodes) {
    const f = byId.get(ep.id);
    if (f) {
      ep.date = f.date;
      ep.viewCount = Math.max(ep.viewCount ?? 0, f.views);
    }
    ep.guest = ep.title.match(/\(([^)]+)\)\s*$/)?.[1] ?? null;
    ep.number = Number(ep.title.match(/Episode\s+(\d+)/i)?.[1]) || null;
    ep.thumbnail = `https://i.ytimg.com/vi/${ep.id}/hqdefault.jpg`;
    ep.url = `https://www.youtube.com/watch?v=${ep.id}`;
  }

  const shorts = feed
    .filter((f) => f.id && !epIds.has(f.id))
    .map((f) => ({ ...f, url: `https://www.youtube.com/shorts/${f.id}`, thumbnail: `https://i.ytimg.com/vi/${f.id}/hqdefault.jpg` }));

  const avatar = meta(channelHtml, "og:image") || md.avatar?.thumbnails?.at(-1)?.url || null;
  const banner = all.match(/"(https:\/\/yt3\.googleusercontent\.com\/[^"]*=w1060[^"]*)"/)?.[1] ?? null;

  return {
    name: md.title ?? "Don't Tell Anyone Podcast",
    url: LINKS.youtube,
    channelId,
    description: md.description ?? "",
    subscribers: all.match(/"content":"([\d.,]+[KM]? subscribers?)"/)?.[1] ?? null,
    videoCount: all.match(/"content":"([\d,]+ videos?)"/)?.[1] ?? null,
    avatar,
    banner,
    episodes,
    shorts,
  };
}

/** Each source is fetched independently so one broken platform never blanks the others. */
export async function fetchAll(previous = null) {
  const settle = async (name, fn) => {
    try {
      return await fn();
    } catch (e) {
      console.warn(`[real-data] ${name} failed: ${e.message}`);
      return previous?.[name] ?? null;
    }
  };
  const spotify = await settle("spotify", spotifyArtist);
  const podcastSpotify = await settle("podcastSpotify", spotifyPodcast);
  const youtubeData = await settle("youtube", youtube);
  return {
    fetchedAt: new Date().toISOString(),
    links: LINKS,
    spotify,
    podcastSpotify,
    youtube: youtubeData,
    instagram: { url: LINKS.instagram, handle: "therealreapecks" },
  };
}
