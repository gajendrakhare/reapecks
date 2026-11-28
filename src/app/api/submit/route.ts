import { NextResponse } from "next/server";
import { broadcast } from "@/lib/live-hub";
import { sendSubmissionMails } from "@/lib/mailer";
import { CONTACT } from "@/lib/site";
import { FORM_TYPES, type FormType, type Submission } from "@/lib/submissions";

export const runtime = "nodejs";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 8;
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "local";
  if (rateLimited(ip)) return NextResponse.json({ error: "Too many transmissions — try again in a minute." }, { status: 429 });

  const body = await req.json().catch(() => null);
  const type = body?.type as FormType;
  if (!body || !(type in FORM_TYPES)) return NextResponse.json({ error: "Unknown form." }, { status: 400 });

  const fields: Record<string, string> = {};
  for (const [k, v] of Object.entries(body.fields ?? {})) {
    if (typeof v !== "string" || k.length > 60) continue;
    if (Object.keys(fields).length >= 30) break;
    fields[k] = v.trim().slice(0, 4000);
  }
  const email = Object.entries(fields).find(([k, v]) => /email/i.test(k) || EMAIL.test(v))?.[1];
  if (!email || !EMAIL.test(email)) return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });

  const id = crypto.randomUUID();
  const sub: Submission = {
    id,
    ref: `RPK-${type.slice(0, 3).toUpperCase()}-${id.slice(0, 5).toUpperCase()}`,
    type,
    page: String(body.page ?? "").slice(0, 100),
    fields,
    createdAt: new Date().toISOString(),
  };
  // Submissions are not stored anywhere — the email to Reapecks is the only record, so it must go out.
  const delivered = await sendSubmissionMails(sub);
  if (!delivered) {
    return NextResponse.json(
      { error: `Sorry, your message couldn't be sent right now. Please email ${CONTACT.email} or WhatsApp ${CONTACT.phoneDisplay}.` },
      { status: 502 },
    );
  }

  // Public feed is anonymous — never personal data.
  broadcast("activity", { id, type, message: FORM_TYPES[type].public, at: Date.now(), origin: body.origin });

  return NextResponse.json({ ref: sub.ref, message: FORM_TYPES[type].message });
}
