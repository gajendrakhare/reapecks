import { createHmac, timingSafeEqual } from "node:crypto";
import snapshot from "@/data/real.json";
import { refreshSiteData } from "@/lib/refresh";

/**
 * YouTube push notifications (WebSub / PubSubHubbub) → the site refreshes within seconds of an upload.
 *
 *   GET  ?subscribe=1   (re)subscribes this site to the channel's upload feed. Subscriptions expire,
 *                       so .github/workflows/youtube-push.yml calls this every day.
 *   GET  ?hub.mode=…    the hub verifying the subscription — we echo hub.challenge.
 *   POST                the hub announcing a new / updated video — we refresh the site data.
 *
 * Env: SITE_URL (public https URL, used as the callback), YT_PUSH_SECRET (optional; when set,
 * notifications must carry a matching HMAC signature).
 */
export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const HUB = "https://pubsubhubbub.appspot.com/subscribe";
const CHANNEL_ID = (snapshot as { youtube?: { channelId?: string } }).youtube?.channelId ?? "";
const TOPIC = `https://www.youtube.com/xml/feeds/videos.xml?channel_id=${CHANNEL_ID}`;
const LEASE_SECONDS = 10 * 24 * 3600;

export async function GET(req: Request) {
  const q = new URL(req.url).searchParams;

  // 1) the hub confirming a (un)subscription
  const mode = q.get("hub.mode");
  if (mode) {
    const ok = (mode === "subscribe" || mode === "unsubscribe") && q.get("hub.topic") === TOPIC && q.get("hub.challenge");
    if (!ok) return new Response("Unknown topic", { status: 404 });
    console.log(`[youtube-push] hub confirmed ${mode}, lease ${q.get("hub.lease_seconds") ?? "?"}s`);
    return new Response(q.get("hub.challenge"), { headers: { "content-type": "text/plain" } });
  }

  // 2) (re)subscribe — harmless to call repeatedly; the hub only ever calls back our own URL
  if (q.get("subscribe")) {
    const site = process.env.SITE_URL;
    if (!site || !CHANNEL_ID) return Response.json({ error: "SITE_URL or channel id missing" }, { status: 500 });
    const form = new URLSearchParams({
      "hub.mode": "subscribe",
      "hub.topic": TOPIC,
      "hub.callback": `${site.replace(/\/$/, "")}/api/youtube-push`,
      "hub.verify": "async",
      "hub.lease_seconds": String(LEASE_SECONDS),
    });
    if (process.env.YT_PUSH_SECRET) form.set("hub.secret", process.env.YT_PUSH_SECRET);
    const res = await fetch(HUB, { method: "POST", body: form, signal: AbortSignal.timeout(15000) }).catch((e: Error) => e);
    if (res instanceof Error) return Response.json({ error: res.message }, { status: 502 });
    // 202 = accepted; the hub will now call GET ?hub.mode=subscribe to verify
    return Response.json({ hub: res.status, topic: TOPIC, callback: form.get("hub.callback") }, { status: res.ok ? 200 : 502 });
  }

  return new Response("YouTube push endpoint", { headers: { "content-type": "text/plain" } });
}

export async function POST(req: Request) {
  const body = await req.text();

  const secret = process.env.YT_PUSH_SECRET;
  if (secret) {
    const sig = req.headers.get("x-hub-signature") ?? "";
    const expected = `sha1=${createHmac("sha1", secret).update(body).digest("hex")}`;
    const valid = sig.length === expected.length && timingSafeEqual(Buffer.from(sig), Buffer.from(expected));
    // Per the WebSub spec, answer 2xx even when the signature is wrong — just ignore the message.
    if (!valid) return new Response(null, { status: 202 });
  }

  // Only react to notifications about our own channel
  if (CHANNEL_ID && !body.includes(CHANNEL_ID)) return new Response(null, { status: 202 });

  const videoId = body.match(/<yt:videoId>([^<]+)</)?.[1] ?? "unknown";
  refreshSiteData(`YouTube upload ${videoId}`);
  return new Response(null, { status: 204 });
}
