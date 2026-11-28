"use client";

import { useEffect, useRef, useState } from "react";
import { submitForm } from "@/lib/api";
import { toast } from "@/lib/events";
import { OTHER_INQUIRIES, SERVICES } from "@/lib/services";

const OPTIONS = [
  ...SERVICES.map((s) => ({ value: s.title, slug: s.slug, icon: s.icon, brief: s.brief })),
  ...OTHER_INQUIRIES.map((o) => ({ ...o, slug: "" })),
];
const MAX = 2000;

const field =
  "peer w-full h-12 pl-11 pr-space-sm rounded-lg bg-[rgba(11,11,18,0.8)] border border-white/10 shadow-[inset_0_1px_3px_rgba(0,0,0,0.5)] text-on-surface placeholder:text-[#6B7280] font-body-md text-body-md focus:outline-none focus:border-secondary-container focus:shadow-[0_0_0_3px_rgba(0,240,255,0.12)] transition-all";
const label = "block mb-1.5 font-label-sm text-label-sm text-on-surface-variant uppercase";

function Field({ id, name, label: l, icon, ...rest }: { id: string; name: string; label: string; icon: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label className={label} htmlFor={id}>
        {l}
      </label>
      <div className="relative">
        <input id={id} name={name} className={field} {...rest} />
        <span className="material-symbols-outlined pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[20px] text-outline peer-focus:text-secondary transition-colors">{icon}</span>
      </div>
    </div>
  );
}

/** Contact form with a service dropdown, live counter and an animated success state. Sent via /api/submit → email. */
export default function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [type, setType] = useState("");
  const [len, setLen] = useState(0);
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState<{ ref: string; name: string } | null>(null);
  const selected = OPTIONS.find((o) => o.value === type);

  // /contact?service=<slug> (from the services page) preselects that service
  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get("service");
    const match = OPTIONS.find((o) => o.slug && o.slug === slug);
    if (match) setType(match.value);
  }, []);

  if (sent) {
    return (
      <div className="relative flex flex-col items-center justify-center text-center gap-space-md min-h-[520px] p-space-xl rounded-2xl bg-[rgba(25,25,42,0.75)] backdrop-blur-2xl border border-white/10 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12)] rpk-page">
        <div className="relative w-24 h-24">
          <span className="absolute inset-0 rounded-full bg-tertiary/20 animate-ping" />
          <span className="relative w-24 h-24 rounded-full bg-tertiary/15 border border-tertiary/50 flex items-center justify-center text-tertiary shadow-[0_0_40px_rgba(78,222,163,0.45)]">
            <span className="material-symbols-outlined text-[52px]">check</span>
          </span>
        </div>
        <h2 className="font-headline-md text-headline-md uppercase">Message sent{sent.name ? `, ${sent.name.split(" ")[0]}` : ""}</h2>
        <p className="font-body-md text-body-md text-on-surface-variant max-w-md">It&apos;s now in Reapecks&apos; inbox. If it&apos;s a fit, you&apos;ll hear back by email.</p>
        <span className="px-space-md py-2 rounded-full bg-surface-container-highest font-label-md text-label-md text-secondary">Reference {sent.ref}</span>
        <button
          type="button"
          onClick={() => {
            setSent(null);
            setType("");
            setLen(0);
          }}
          className="mt-space-sm inline-flex items-center gap-2 font-label-md text-label-md uppercase text-on-surface-variant hover:text-secondary"
        >
          <span className="material-symbols-outlined text-[18px]">refresh</span>Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={async (e) => {
        e.preventDefault();
        const form = e.currentTarget;
        if (!type) {
          toast("Choose a service or what your message is about", "error");
          form.querySelector<HTMLSelectElement>('select[name="inquiry"]')?.focus();
          return;
        }
        if (!form.reportValidity()) return;
        const fields = Object.fromEntries(new FormData(form)) as Record<string, string>;
        setBusy(true);
        try {
          const r = await submitForm("booking", fields);
          setSent({ ref: r.ref, name: fields.name ?? "" });
          toast(`${r.message} · Ref ${r.ref}`);
        } catch (err) {
          toast((err as Error).message, "error");
        } finally {
          setBusy(false);
        }
      }}
      className="relative space-y-space-lg p-space-lg md:p-space-xl rounded-2xl bg-[rgba(25,25,42,0.75)] backdrop-blur-2xl border border-white/10 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12),0_30px_80px_-30px_rgba(138,43,226,0.45)]"
    >
      <div>
        <label className={label} htmlFor="c-inquiry">
          Service / category
        </label>
        <div className="relative">
          <select
            id="c-inquiry"
            name="inquiry"
            required
            value={type}
            onChange={(e) => setType(e.target.value)}
            className={`${field} appearance-none pr-10 cursor-pointer [&_option]:bg-surface-container [&_option]:text-on-surface [&_optgroup]:bg-surface-container-high [&_optgroup]:text-secondary`}
          >
            <option value="" disabled>
              Choose a service…
            </option>
            <optgroup label="EDM music services">
              {SERVICES.map((s) => (
                <option key={s.slug} value={s.title}>
                  {s.title}
                </option>
              ))}
            </optgroup>
            <optgroup label="Other inquiries">
              {OTHER_INQUIRIES.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.value}
                </option>
              ))}
            </optgroup>
          </select>
          <span className="material-symbols-outlined pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[20px] text-outline peer-focus:text-secondary transition-colors">
            {selected?.icon ?? "category"}
          </span>
          <span className="material-symbols-outlined pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[22px] text-outline">expand_more</span>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-space-md">
        <Field id="c-name" name="name" label="Your name" icon="person" required autoComplete="name" placeholder="Full name" />
        <Field id="c-email" name="email" label="Email" icon="mail" type="email" required autoComplete="email" placeholder="you@email.com" />
        <div className="sm:col-span-2">
          <Field id="c-org" name="organisation" label="Company / artist / event (optional)" icon="business_center" placeholder="Who are you writing for?" />
        </div>
      </div>

      <div>
        <div className="flex items-end justify-between">
          <label className={label} htmlFor="c-msg">
            Message
          </label>
          <span className={`mb-1.5 font-label-sm text-label-sm tabular-nums ${len > MAX * 0.9 ? "text-error" : "text-outline"}`}>
            {len}/{MAX}
          </span>
        </div>
        <textarea
          id="c-msg"
          name="message"
          rows={6}
          required
          maxLength={MAX}
          onChange={(e) => setLen(e.target.value.length)}
          placeholder={selected?.brief ?? "Tell Reapecks what you have in mind, with links if you have them…"}
          className="w-full px-space-md py-3 rounded-lg bg-[rgba(11,11,18,0.8)] border border-white/10 shadow-[inset_0_1px_3px_rgba(0,0,0,0.5)] text-on-surface placeholder:text-[#6B7280] font-body-md text-body-md focus:outline-none focus:border-secondary-container focus:shadow-[0_0_0_3px_rgba(0,240,255,0.12)] transition-all resize-y"
        />
      </div>

      <button
        type="submit"
        disabled={busy}
        className="group w-full h-14 inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-primary-container via-[#7a3cf0] to-primary-container bg-[length:200%_100%] bg-left hover:bg-right text-on-primary-container font-label-lg text-label-lg uppercase tracking-wider shadow-[0_0_24px_rgba(138,43,226,0.45)] hover:shadow-[0_8px_32px_-4px_rgba(0,240,255,0.4)] transition-all duration-500 disabled:opacity-60"
      >
        <span className={`material-symbols-outlined text-[20px] ${busy ? "animate-spin" : "group-hover:translate-x-1 transition-transform"}`}>{busy ? "progress_activity" : "send"}</span>
        {busy ? "Sending…" : "Send message"}
      </button>
      <p className="text-center font-label-sm text-label-sm text-outline normal-case tracking-normal">Your details are only used to reply to you.</p>
    </form>
  );
}
