import { timingSafeEqual } from "node:crypto";
import { refreshSiteData } from "@/lib/refresh";

/**
 * Manual "refresh now": open https://reapecks.com/api/refresh?key=<REFRESH_KEY> right after a new
 * Spotify release (Spotify has no push notifications; otherwise it shows up within 5 minutes).
 */
export const dynamic = "force-dynamic";
export const runtime = "nodejs";

function keyOk(given: string | null) {
  const key = process.env.REFRESH_KEY;
  if (!key || !given || given.length !== key.length) return false;
  return timingSafeEqual(Buffer.from(given), Buffer.from(key));
}

async function handle(req: Request) {
  if (!keyOk(new URL(req.url).searchParams.get("key"))) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const done = refreshSiteData("manual", 5_000);
  return Response.json({
    ok: true,
    message: done
      ? "Refreshed. Open the site — the newest Spotify and YouTube data loads on the next page view."
      : "Already refreshed a few seconds ago.",
  });
}

export const GET = handle;
export const POST = handle;
