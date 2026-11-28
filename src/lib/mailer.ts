import "server-only";
import path from "node:path";
import nodemailer from "nodemailer";
import { CONTACT, PODCAST_SPOTIFY_URL, SOCIALS } from "./site";
import { FORM_TYPES, type Submission } from "./submissions";

const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, MAIL_FROM, MAIL_TO, MAIL_TRANSPORT, SENDMAIL_PATH } = process.env;

// MAIL_TRANSPORT=sendmail → hand mail to the server's own MTA (Exim on cPanel). Needed where WHM's
// "Restrict outgoing SMTP" is on, which silently redirects user connections to smtp.gmail.com to local Exim.
// Otherwise → authenticated SMTP (e.g. Google Workspace with an app password).
const useSendmail = MAIL_TRANSPORT === "sendmail";

const transport = useSendmail
  ? nodemailer.createTransport({ sendmail: true, newline: "unix", path: SENDMAIL_PATH ?? "/usr/sbin/sendmail" })
  : SMTP_HOST && SMTP_USER && SMTP_PASS
    ? nodemailer.createTransport({
        host: SMTP_HOST,
        port: Number(SMTP_PORT ?? 465),
        secure: Number(SMTP_PORT ?? 465) === 465,
        auth: { user: SMTP_USER, pass: SMTP_PASS },
      })
    : null;

const from = MAIL_FROM ?? `Reapecks <${SMTP_USER}>`;
const to = MAIL_TO ?? SMTP_USER;

/** The white Reapecks logo is embedded in every mail (cid), so it shows even before the site is live. */
const LOGO_CID = "reapecks-logo";
const logoAttachment = { filename: "reapecks-logo.png", path: path.join(process.cwd(), "public", "brand", "reapecks-logo.png"), cid: LOGO_CID };

const C = {
  page: "#f3f2f7",
  card: "#ffffff",
  ink: "#16141f",
  body: "#3d3a4a",
  muted: "#8a8699",
  line: "#e7e5ee",
  soft: "#f7f6fb",
  dark: "#0b0b12",
  purple: "#8a2be2",
  cyan: "#00c8d7",
};
const FONT = "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif";

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
const nl2br = (s: string) => esc(s).replace(/\r?\n/g, "<br>");
const nice = (k: string) => (k === "inquiry" ? "Service" : k.replace(/[-_]/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()));
const emailOf = (f: Record<string, string>) => Object.entries(f).find(([k]) => /email/i.test(k))?.[1] ?? "";
const when = (iso: string) =>
  new Date(iso).toLocaleString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" }) + " IST";

function button(href: string, label: string, primary = true) {
  return `<a href="${esc(href)}" target="_blank" style="display:inline-block;padding:12px 22px;margin:0 6px 8px 0;border-radius:6px;font-family:${FONT};font-size:14px;font-weight:600;text-decoration:none;${
    primary ? `background:${C.purple};color:#ffffff;` : `background:#ffffff;color:${C.ink};border:1px solid ${C.line};`
  }">${esc(label)}</a>`;
}

/** Table-based, inline-styled shell that renders consistently in Gmail, Outlook and Apple Mail. */
function shell({ preheader, body, footerNote }: { preheader: string; body: string; footerNote: string }) {
  const socials = SOCIALS.map((s) => `<a href="${s.href}" target="_blank" style="color:${C.muted};text-decoration:none;margin:0 8px">${s.label}</a>`).join("·");
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>Reapecks</title></head>
<body style="margin:0;padding:0;background:${C.page};-webkit-text-size-adjust:100%">
<div style="display:none;max-height:0;overflow:hidden;opacity:0">${esc(preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${C.page}">
  <tr><td align="center" style="padding:32px 16px">
    <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;background:${C.card};border-radius:12px;overflow:hidden;box-shadow:0 2px 12px rgba(22,20,31,0.06)">
      <tr><td align="center" style="background:${C.dark};padding:28px 24px">
        <img src="cid:${LOGO_CID}" width="170" alt="Reapecks" style="display:block;width:170px;max-width:60%;height:auto;border:0">
      </td></tr>
      <tr><td style="height:4px;line-height:4px;font-size:0;background:${C.purple};background-image:linear-gradient(90deg,${C.purple},${C.cyan})">&nbsp;</td></tr>
      <tr><td style="padding:36px 40px 32px;font-family:${FONT};color:${C.body};font-size:15px;line-height:1.65">
        ${body}
      </td></tr>
      <tr><td style="padding:24px 40px;background:${C.soft};border-top:1px solid ${C.line};font-family:${FONT};font-size:12px;line-height:1.7;color:${C.muted};text-align:center">
        <div style="font-weight:700;color:${C.ink};letter-spacing:1px">REAPECKS</div>
        <div>Music Producer &amp; DJ · Host of Don&rsquo;t Tell Anyone · Noida / New Delhi, India</div>
        <div><a href="mailto:${CONTACT.email}" style="color:${C.purple};text-decoration:none">${CONTACT.email}</a> · <a href="tel:${CONTACT.phoneTel}" style="color:${C.muted};text-decoration:none">${CONTACT.phoneDisplay}</a></div>
        <div style="margin-top:10px">${socials}</div>
        <div style="margin-top:14px;font-size:11px;color:#a8a5b5">${footerNote}</div>
      </td></tr>
    </table>
  </td></tr>
</table>
</body></html>`;
}

function detailsTable(rows: [string, string][]) {
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid ${C.line};border-radius:8px;border-collapse:separate;overflow:hidden">
    ${rows
      .map(
        ([k, v], i) => `<tr>
        <td style="padding:12px 16px;width:130px;vertical-align:top;font-size:12px;font-weight:600;letter-spacing:.5px;text-transform:uppercase;color:${C.muted};background:${i % 2 ? "#ffffff" : C.soft}">${esc(k)}</td>
        <td style="padding:12px 16px;vertical-align:top;font-size:14px;color:${C.ink};background:${i % 2 ? "#ffffff" : C.soft};word-break:break-word">${nl2br(v)}</td>
      </tr>`,
      )
      .join("")}
  </table>`;
}

function badge(text: string) {
  return `<span style="display:inline-block;padding:4px 12px;border-radius:999px;background:#f1e8fd;color:${C.purple};font-size:12px;font-weight:700;letter-spacing:.5px;text-transform:uppercase">${esc(text)}</span>`;
}

// ───────────────────────── Mail to Reapecks ─────────────────────────

/** Every field of the submission; "Reply" goes straight to the sender. */
function notification(s: Submission) {
  const f = s.fields;
  const label = FORM_TYPES[s.type].label;
  const sender = f.name || emailOf(f);
  const topic = f.inquiry || label;
  const longKeys = ["message", "topic"];
  const rows = Object.entries(f).filter(([k]) => !longKeys.includes(k)).map(([k, v]) => [nice(k), v] as [string, string]);
  const long = Object.entries(f).filter(([k]) => longKeys.includes(k));
  const replyHref = `mailto:${emailOf(f)}?subject=${encodeURIComponent(`Re: ${topic} — Reapecks (${s.ref})`)}`;

  const body = `
    ${badge(topic)}
    <h1 style="margin:14px 0 6px;font-size:22px;line-height:1.3;color:${C.ink}">New ${esc(label.toLowerCase())} from ${esc(sender)}</h1>
    <p style="margin:0 0 24px;color:${C.muted};font-size:13px">${when(s.createdAt)} · via ${esc(s.page || "/")} · Ref <strong style="color:${C.ink}">${s.ref}</strong></p>
    ${detailsTable(rows)}
    ${long
      .map(
        ([k, v]) => `<p style="margin:24px 0 8px;font-size:12px;font-weight:600;letter-spacing:.5px;text-transform:uppercase;color:${C.muted}">${esc(nice(k))}</p>
      <div style="padding:16px 18px;border-left:3px solid ${C.purple};background:${C.soft};border-radius:0 8px 8px 0;font-size:15px;color:${C.ink};line-height:1.65">${nl2br(v)}</div>`,
      )
      .join("")}
    <div style="margin-top:28px">${emailOf(f) ? button(replyHref, `Reply to ${sender.split(" ")[0]}`) : ""}</div>
    <p style="margin:12px 0 0;font-size:12px;color:${C.muted}">An automatic confirmation has already been sent to the sender.</p>`;

  return {
    from,
    to,
    replyTo: emailOf(f) || undefined,
    subject: `New ${label}: ${topic === label ? "" : `${topic} — `}${sender} (${s.ref})`,
    text: [
      `New ${label.toLowerCase()} — ${topic}`,
      `Ref: ${s.ref} · ${when(s.createdAt)} · ${s.page}`,
      "",
      ...Object.entries(f).map(([k, v]) => `${nice(k)}: ${v}`),
    ].join("\n"),
    html: shell({ preheader: `${topic} · ${sender} · ${s.ref}`, body, footerNote: "Internal notification from the contact forms on the Reapecks website." }),
    attachments: [logoAttachment],
  };
}

// ───────────────────────── Auto-reply to the sender ─────────────────────────

const AUTO_REPLY: Record<Submission["type"], { subject: string; heading: string; intro: string; steps?: string[] }> = {
  booking: {
    subject: "We've received your inquiry — Reapecks",
    heading: "Thanks for reaching out",
    intro:
      "Your inquiry has reached Reapecks and will be reviewed personally. Here's a copy of what you sent, along with your reference number for any follow-up.",
    steps: [
      "Your brief is reviewed — usually within 1–2 working days.",
      "If it's a fit, you'll receive a reply with questions or a quote.",
      "Once everything is agreed, the work begins.",
    ],
  },
  "podcast-pitch": {
    subject: "Your Don't Tell Anyone pitch is in",
    heading: "Thanks for your pitch",
    intro:
      "Your pitch for the Don't Tell Anyone podcast has been received. Every pitch is listened to personally — if it's a fit for an upcoming episode, you'll hear back at this address.",
  },
  newsletter: {
    subject: "Welcome to the Reapecks list",
    heading: "You're on the list",
    intro: "Thanks for subscribing! You'll be the first to hear about new Reapecks releases, Don't Tell Anyone episodes and upcoming shows.",
  },
};

function autoReply(s: Submission) {
  const address = emailOf(s.fields);
  if (!address) return null;
  const f = s.fields;
  const first = (f.name ?? "").trim().split(/\s+/)[0];
  const r = AUTO_REPLY[s.type];
  const greeting = first ? `Hi ${first},` : "Hi there,";

  const summary: [string, string][] = [["Reference", s.ref]];
  if (f.inquiry) summary.push(["Service", f.inquiry]);
  if (f.organisation) summary.push(["Company / artist", f.organisation]);
  if (f.links) summary.push(["Links", f.links]);
  const yourMessage = f.message || f.topic;
  if (yourMessage) summary.push(["Your message", yourMessage.length > 600 ? `${yourMessage.slice(0, 600)}…` : yourMessage]);

  const spotify = SOCIALS.find((x) => x.label === "Spotify")?.href ?? "";

  const body = `
    <p style="margin:0 0 6px;font-size:15px;color:${C.muted}">${esc(greeting)}</p>
    <h1 style="margin:0 0 16px;font-size:24px;line-height:1.3;color:${C.ink}">${esc(r.heading)}</h1>
    <p style="margin:0 0 24px">${esc(r.intro)}</p>
    ${s.type === "newsletter" ? "" : detailsTable(summary)}
    ${
      r.steps
        ? `<p style="margin:28px 0 10px;font-size:12px;font-weight:600;letter-spacing:.5px;text-transform:uppercase;color:${C.muted}">What happens next</p>
      <table role="presentation" cellpadding="0" cellspacing="0" width="100%">${r.steps
        .map(
          (step, i) => `<tr>
          <td style="width:34px;padding:6px 0;vertical-align:top"><span style="display:inline-block;width:24px;height:24px;line-height:24px;border-radius:50%;background:#f1e8fd;color:${C.purple};font-size:12px;font-weight:700;text-align:center">${i + 1}</span></td>
          <td style="padding:6px 0;font-size:14px;color:${C.body};vertical-align:top;line-height:24px">${esc(step)}</td>
        </tr>`,
        )
        .join("")}</table>`
        : ""
    }
    <p style="margin:28px 0 14px">In the meantime, check out the latest music and episodes:</p>
    <div>${button(spotify, "Listen on Spotify")}${button(PODCAST_SPOTIFY_URL, "Don't Tell Anyone podcast", false)}</div>
    <p style="margin:28px 0 0">Best regards,</p>
    <p style="margin:4px 0 0;font-weight:700;color:${C.ink}">Reapecks</p>
    <p style="margin:0;font-size:13px;color:${C.muted}">Siddhartha K. · Music Producer &amp; DJ</p>`;

  const text = [
    greeting,
    "",
    r.intro,
    "",
    ...(s.type === "newsletter" ? [] : summary.map(([k, v]) => `${k}: ${v}`)),
    ...(r.steps ? ["", "What happens next:", ...r.steps.map((x, i) => `${i + 1}. ${x}`)] : []),
    "",
    `Listen on Spotify: ${spotify}`,
    "",
    "Best regards,",
    "Reapecks — Siddhartha K., Music Producer & DJ",
    `${CONTACT.email} · ${CONTACT.phoneDisplay}`,
  ].join("\n");

  return {
    from,
    to: address,
    replyTo: to,
    subject: r.subject,
    text,
    html: shell({
      preheader: `${r.heading} — reference ${s.ref}`,
      body,
      footerNote: "You're receiving this because you submitted a form on the Reapecks website. Just reply to this email if you have any questions.",
    }),
    attachments: [logoAttachment],
  };
}

/**
 * Emails the submission to Reapecks and sends the sender an auto-reply.
 * Email is the only place inquiries are kept, so this returns whether the mail to Reapecks
 * went out; a failed auto-reply is only logged.
 */
export async function sendSubmissionMails(s: Submission): Promise<boolean> {
  if (!transport) {
    console.error("[mailer] email not configured (set MAIL_TRANSPORT=sendmail or SMTP_*) — cannot deliver", s.ref);
    return false;
  }
  const reply = autoReply(s);
  const [notified, replied] = await Promise.allSettled([transport.sendMail(notification(s)), reply ? transport.sendMail(reply) : Promise.resolve(null)]);
  if (notified.status === "rejected") console.error(`[mailer] notification failed for ${s.ref}:`, notified.reason);
  if (replied.status === "rejected") console.error(`[mailer] auto-reply failed for ${s.ref}:`, replied.reason);
  return notified.status === "fulfilled";
}
