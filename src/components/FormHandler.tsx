"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { submitForm } from "@/lib/api";
import { toast } from "@/lib/events";

/**
 * Handles every <form data-form="…"> on the site: validates, POSTs to /api/submit
 * (emailed to Reapecks + auto-reply to the sender) and shows the result. Also scrolls to #hash targets
 * after client-side navigation.
 */
export default function FormHandler() {
  const pathname = usePathname();

  useEffect(() => {
    const onSubmit = async (ev: SubmitEvent) => {
      const form = (ev.target as HTMLElement).closest<HTMLFormElement>("form[data-form]");
      if (!form) return;
      ev.preventDefault();
      if (!form.reportValidity()) return;
      const fields: Record<string, string> = {};
      new FormData(form).forEach((v, k) => {
        if (typeof v === "string") fields[k] = v;
      });
      const button = form.querySelector<HTMLButtonElement>("button[type=submit]");
      button?.setAttribute("disabled", "");
      try {
        const r = await submitForm(form.dataset.form!, fields);
        form.reset();
        toast(`${r.message} · Ref ${r.ref}`);
      } catch (e) {
        toast((e as Error).message, "error");
      } finally {
        button?.removeAttribute("disabled");
      }
    };
    document.addEventListener("submit", onSubmit);
    return () => document.removeEventListener("submit", onSubmit);
  }, []);

  useEffect(() => {
    const id = decodeURIComponent(location.hash.slice(1));
    if (!id) return;
    const t = window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }), 80);
    return () => window.clearTimeout(t);
  }, [pathname]);

  return null;
}
