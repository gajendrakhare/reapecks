"use client";

export function clientId() {
  let id = sessionStorage.getItem("rpk-client");
  if (!id) sessionStorage.setItem("rpk-client", (id = crypto.randomUUID()));
  return id;
}

/** POSTs a form to /api/submit (emailed to Reapecks + auto-reply to the sender). */
export async function submitForm(type: string, fields: Record<string, string>) {
  const res = await fetch("/api/submit", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ type, fields, origin: clientId(), page: location.pathname }),
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(json.error ?? "Transmission failed. Please try again.");
  return json as { ref: string; message: string };
}

export const slugFile = (s: string) =>
  s.replace(/[^a-z0-9]+/gi, "_").replace(/^_|_$/g, "");
