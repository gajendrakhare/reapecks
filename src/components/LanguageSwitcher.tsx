"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Header language picker powered by Google Website Translator.
 * The choice is stored in Google's own `googtrans` cookie, so it sticks across pages and visits.
 * Google's script is only loaded once a visitor picks a language other than English.
 */
const LANGUAGES = [
  { code: "en", label: "English" },
  { code: "hi", label: "हिन्दी" },
  { code: "pa", label: "ਪੰਜਾਬੀ" },
  { code: "mr", label: "मराठी" },
  { code: "bn", label: "বাংলা" },
  { code: "gu", label: "ગુજરાતી" },
  { code: "ta", label: "தமிழ்" },
  { code: "te", label: "తెలుగు" },
  { code: "kn", label: "ಕನ್ನಡ" },
  { code: "ml", label: "മലയാളം" },
  { code: "ur", label: "اردو" },
  { code: "es", label: "Español" },
  { code: "fr", label: "Français" },
  { code: "de", label: "Deutsch" },
  { code: "pt", label: "Português" },
  { code: "ru", label: "Русский" },
  { code: "ar", label: "العربية" },
  { code: "ja", label: "日本語" },
  { code: "ko", label: "한국어" },
  { code: "zh-CN", label: "中文" },
];

const COOKIE = "googtrans";

function currentLang() {
  const m = document.cookie.match(/(?:^|;\s*)googtrans=\/[^/]*\/([^;]+)/);
  return m ? decodeURIComponent(m[1]) : "en";
}

function setLangCookie(code: string) {
  const host = location.hostname;
  const domains = ["", host, `.${host.replace(/^www\./, "")}`];
  for (const d of domains) {
    const domain = d ? `; domain=${d}` : "";
    document.cookie = code === "en" ? `${COOKIE}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domain}` : `${COOKIE}=/en/${code}; path=/${domain}`;
  }
}

/** Google Translate rewrites text nodes, which breaks React's DOM updates. Make those calls tolerant. */
function patchDomForTranslate() {
  const w = window as unknown as { __rpkDomPatched?: boolean };
  if (w.__rpkDomPatched) return;
  w.__rpkDomPatched = true;
  const removeChild = Node.prototype.removeChild;
  Node.prototype.removeChild = function <T extends Node>(this: Node, child: T): T {
    if (child.parentNode !== this) return child;
    return removeChild.call(this, child) as T;
  };
  const insertBefore = Node.prototype.insertBefore;
  Node.prototype.insertBefore = function <T extends Node>(this: Node, node: T, ref: Node | null): T {
    if (ref && ref.parentNode !== this) return node;
    return insertBefore.call(this, node, ref) as T;
  };
}

/** Icon ligatures ("electric_bolt") and the brand name must never be translated. */
function protectFromTranslation() {
  const tag = () =>
    document.querySelectorAll(".material-symbols-outlined:not(.notranslate)").forEach((el) => el.classList.add("notranslate"));
  tag();
  new MutationObserver(tag).observe(document.body, { childList: true, subtree: true });
}

/** Picks `code` in Google's (invisible) language dropdown — the reliable way to start the translation. */
function selectInWidget(code: string, tries = 50) {
  const combo = document.querySelector<HTMLSelectElement>("select.goog-te-combo");
  if (combo && combo.options.length > 1) {
    if (combo.value !== code) {
      combo.value = code;
      combo.dispatchEvent(new Event("change"));
    }
    return;
  }
  if (tries > 0) setTimeout(() => selectInWidget(code, tries - 1), 200);
}

function loadGoogleTranslate(code: string) {
  if (document.getElementById("google-translate-script")) return selectInWidget(code);
  const w = window as unknown as { googleTranslateElementInit?: () => void; google?: { translate: { TranslateElement: new (o: object, id: string) => unknown } } };
  w.googleTranslateElementInit = () => {
    if (!w.google) return;
    new w.google.translate.TranslateElement({ pageLanguage: "en", autoDisplay: false }, "google_translate_element");
    selectInWidget(code);
  };
  const s = document.createElement("script");
  s.id = "google-translate-script";
  s.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
  s.async = true;
  document.body.appendChild(s);
}

export default function LanguageSwitcher({ className = "" }: { className?: string }) {
  const [lang, setLang] = useState("en");
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const l = currentLang();
    setLang(l);
    if (l !== "en") {
      patchDomForTranslate();
      protectFromTranslation();
      loadGoogleTranslate(l);
    }
  }, []);

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => !box.current?.contains(e.target as Node) && setOpen(false);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);

  const choose = (code: string) => {
    setOpen(false);
    if (code === lang) return;
    setLangCookie(code);
    location.reload();
  };

  const current = LANGUAGES.find((l) => l.code === lang);

  return (
    <div ref={box} className={`relative notranslate ${className}`} translate="no">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Language: ${current?.label ?? "English"}. Change language`}
        title="Translate this site"
        className="h-10 px-2.5 rounded flex items-center gap-1 bg-surface-container-low text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-all"
      >
        <span className="material-symbols-outlined text-[20px]">translate</span>
        <span className="font-label-sm text-label-sm uppercase">{lang === "zh-CN" ? "ZH" : lang}</span>
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label="Choose a language"
          className="absolute right-0 top-full mt-2 w-48 max-h-[min(70vh,420px)] overflow-y-auto rounded-xl bg-surface-container-high border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.6)] py-1 z-[60]"
        >
          {LANGUAGES.map((l) => (
            <li key={l.code}>
              <button
                type="button"
                role="option"
                aria-selected={l.code === lang}
                onClick={() => choose(l.code)}
                className={`w-full flex items-center justify-between gap-2 px-4 py-2.5 text-left font-body-sm text-body-sm transition-colors ${
                  l.code === lang ? "text-secondary bg-surface-container-highest" : "text-on-surface hover:bg-surface-container-highest"
                }`}
              >
                {l.label}
                {l.code === lang && <span className="material-symbols-outlined text-[18px]">check</span>}
              </button>
            </li>
          ))}
          <li className="px-4 pt-2 pb-1.5 border-t border-white/5 mt-1 font-label-sm text-label-sm text-outline normal-case">Translated by Google</li>
        </ul>
      )}
      {/* Google's widget mounts here. It must stay rendered (Google's script crashes inside display:none),
          so it is just made invisible — the menu above replaces its dropdown. */}
      <div id="google_translate_element" aria-hidden className="absolute left-0 top-0 w-px h-px overflow-hidden opacity-0 pointer-events-none" />
    </div>
  );
}
