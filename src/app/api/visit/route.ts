import { NextResponse } from "next/server";
import { addVisitor, visitorTotal } from "@/lib/visits";

/**
 * Footer visitor counter. A browser is counted once: the first visit sets the `rpk_seen` cookie
 * (1 year), later visits only read the total. Bots and crawlers are never counted.
 */
export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const COOKIE = "rpk_seen";
const BOT = /bot|crawl|spider|slurp|preview|facebookexternalhit|whatsapp|telegram|discord|curl|wget|python|headless|lighthouse/i;

export async function POST(req: Request) {
  const seen = req.headers.get("cookie")?.split(/;\s*/).some((c) => c.startsWith(`${COOKIE}=`));
  const ua = req.headers.get("user-agent") ?? "";

  try {
    if (seen || !ua || BOT.test(ua)) return NextResponse.json({ total: await visitorTotal(), counted: false });

    const total = await addVisitor();
    const res = NextResponse.json({ total, counted: true });
    res.cookies.set(COOKIE, "1", { maxAge: 365 * 24 * 3600, path: "/", sameSite: "lax", httpOnly: true, secure: req.url.startsWith("https") });
    return res;
  } catch (err) {
    console.error("[visit] counter unavailable:", err);
    return NextResponse.json({ total: null }, { status: 503 });
  }
}
