"use client";

import { useEffect, useState } from "react";
import { Globe } from "lucide-react";
import { eurPrice } from "@/content/pricing";

/**
 * Lightweight site translation. Danish is the source language and is rendered by the server.
 * For other languages the visible text, a few attributes and the page title are swapped
 * from a pre-translated dictionary in /public/i18n/<lang>.json. The language comes from the
 * visitor's own choice (localStorage) or, on the first visit, from the browser's languages.
 */
export const languages = [
  { code: "da", label: "Dansk", short: "DA" },
  { code: "en", label: "English", short: "EN" },
  { code: "de", label: "Deutsch", short: "DE" },
  { code: "es", label: "Español", short: "ES" },
  { code: "pt", label: "Português", short: "PT" },
] as const;
export type Lang = (typeof languages)[number]["code"];

export const LANG_KEY = "nordcall-lang";
const supported = languages.map((l) => l.code) as readonly string[];

/** Inline script for <head>: hides the page briefly while a non-Danish page is translated. Keep in sync with detectLanguage(). */
export const languageBootScript = `(function(){try{var s=localStorage.getItem("${LANG_KEY}"),l=s;var ok=${JSON.stringify(supported)};if(ok.indexOf(l)<0){l="da";var n=navigator.languages||[navigator.language||""];for(var i=0;i<n.length;i++){var c=String(n[i]).slice(0,2).toLowerCase();if(ok.indexOf(c)>=0){l=c;break}}}if(l!=="da"){var d=document.documentElement;d.lang=l;d.classList.add("i18n-pending");setTimeout(function(){d.classList.remove("i18n-pending")},2500)}}catch(e){}})();`;

export function detectLanguage(): Lang {
  try {
    const stored = localStorage.getItem(LANG_KEY);
    if (stored && supported.includes(stored)) return stored as Lang;
    for (const entry of navigator.languages ?? [navigator.language]) {
      const code = String(entry).slice(0, 2).toLowerCase();
      if (supported.includes(code)) return code as Lang;
    }
  } catch { /* storage blocked */ }
  return "da";
}

export function chooseLanguage(lang: Lang) {
  try { localStorage.setItem(LANG_KEY, lang); } catch { /* storage blocked */ }
  window.location.reload();
}

// ---- translation engine ----------------------------------------------------------

type Dict = Record<string, string>;
const NUM = /\d+(?:[.,]\d+)*/g;
const ATTRS = ["alt", "placeholder", "aria-label", "title"] as const;
const SKIP = "script,style,textarea,code,pre,[translate=no],.notranslate";
const SKIP_ATTR = "script,style,[translate=no],.notranslate";

const parseDanishNumber = (v: string) => Number(v.replace(/\./g, "").replace(",", "."));
let numberLocale = "da-DK";
function toEuro(dkk: string): string {
  const value = parseDanishNumber(dkk);
  if (!Number.isFinite(value)) return dkk;
  return new Intl.NumberFormat(numberLocale, { maximumFractionDigits: 0 }).format(eurPrice(value));
}
/** A text node holding only an amount (e.g. "2.800", "+1.000" or "500–800") that is followed by a currency unit. */
const AMOUNT = /^(\s*\+?)(\d[\d.,]*)(?:(\s*[–-]\s*)(\d[\d.,]*))?(\s*)$/;
const UNIT_AFTER = /^\s*(kr\b|€|DKK)/;
function textAfter(node: Node): string {
  let next: Node | null = node.nextSibling;
  while (next && next.nodeType === Node.COMMENT_NODE) next = next.nextSibling;
  if (!next) {
    const parent = node.parentElement;
    if (!parent || parent.childNodes.length > 3) return "";
    let el = parent.nextSibling;
    while (el && el.nodeType === Node.COMMENT_NODE) el = el.nextSibling;
    return el?.textContent ?? "";
  }
  return next.textContent ?? "";
}

/** With `ready`, amounts are already in euro (the price calculator converts per unit) and are kept as they are. */
function translateText(dict: Dict, value: string, ready = false): string | null {
  const core = value.trim();
  if (!core || !/[A-Za-zÆØÅæøå]/.test(core)) return null;
  const normalized = core.replace(/\s+/g, " ");
  const numbers = normalized.match(NUM) ?? [];
  let i = 0;
  const key = normalized.replace(NUM, () => `{${i++}}`);
  const hit = dict[key];
  if (hit === undefined) return null;
  const out = hit.replace(/\{(\d+)(\|eur)?\}/g, (_, n, eur) => {
    const v = numbers[Number(n)] ?? "";
    return eur && !ready ? toEuro(v) : v;
  });
  const lead = value.match(/^\s*/)?.[0] ?? "";
  const trail = value.match(/\s*$/)?.[0] ?? "";
  return lead + out + trail;
}

function createTranslator(dict: Dict) {
  const written = new WeakMap<Node, string>();
  const writtenAttr = new WeakMap<Element, Record<string, string>>();

  const amount = (node: Text, current: string) => {
    const m = current.match(AMOUNT);
    if (!m || !UNIT_AFTER.test(textAfter(node))) return null;
    return m[1] + toEuro(m[2]) + (m[4] ? m[3] + toEuro(m[4]) : "") + m[5];
  };
  const textNode = (node: Text) => {
    const parent = node.parentElement;
    if (!parent || parent.closest(SKIP)) return;
    const current = node.nodeValue ?? "";
    if (written.get(node) === current) return;
    const ready = !!parent.closest("[data-eur-ready]");
    const next = translateText(dict, current, ready) ?? (ready ? null : amount(node, current));
    if (next !== null && next !== current) { written.set(node, next); node.nodeValue = next; }
  };
  const element = (el: Element) => {
    if (el.closest(SKIP_ATTR)) return;
    const done = writtenAttr.get(el) ?? {};
    for (const attr of ATTRS) {
      const current = el.getAttribute(attr);
      if (!current || done[attr] === current) continue;
      const next = translateText(dict, current);
      if (next !== null && next !== current) { done[attr] = next; el.setAttribute(attr, next); }
    }
    writtenAttr.set(el, done);
  };
  const tree = (root: Node) => {
    if (root.nodeType === Node.TEXT_NODE) return textNode(root as Text);
    if (root.nodeType !== Node.ELEMENT_NODE) return;
    const el = root as Element;
    element(el);
    if (el.closest(SKIP)) return;
    el.querySelectorAll("[alt],[placeholder],[aria-label],[title]").forEach(element);
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    let n: Node | null;
    while ((n = walker.nextNode())) textNode(n as Text);
  };
  const head = () => {
    const title = translateText(dict, document.title);
    if (title) document.title = title;
    document.querySelectorAll('meta[name="description"],meta[property="og:title"],meta[property="og:description"]').forEach((m) => {
      const next = translateText(dict, m.getAttribute("content") ?? "");
      if (next) m.setAttribute("content", next);
    });
  };
  return { tree, head };
}

/** Mounted once in the root layout. Does nothing for Danish visitors. */
export function SiteTranslator() {
  useEffect(() => {
    const lang = detectLanguage();
    const root = document.documentElement;
    if (lang === "da") { root.classList.remove("i18n-pending"); return; }
    root.lang = lang;
    numberLocale = lang;
    let observer: MutationObserver | undefined;
    let cancelled = false;
    fetch(`/i18n/${lang}.json`, { cache: "force-cache" })
      .then((r) => (r.ok ? r.json() : {}))
      .then((dict: Dict) => {
        if (cancelled) return;
        const t = createTranslator(dict);
        t.tree(document.body);
        t.head();
        let lastTitle = document.title;
        observer = new MutationObserver((mutations) => {
          for (const m of mutations) {
            if (m.type === "characterData") t.tree(m.target);
            else if (m.type === "attributes") t.tree(m.target);
            else m.addedNodes.forEach((node) => t.tree(node));
          }
          if (document.title !== lastTitle) { t.head(); lastTitle = document.title; }
        });
        observer.observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: [...ATTRS] });
        observer.observe(document.head, { subtree: true, childList: true, characterData: true });
      })
      .catch(() => { /* stay in Danish */ })
      .finally(() => root.classList.remove("i18n-pending"));
    return () => { cancelled = true; observer?.disconnect(); };
  }, []);
  return null;
}

/** Compact language picker used in the header, mobile menu and footer. */
export function LanguageSwitcher({ dark = false, full = false }: { dark?: boolean; full?: boolean }) {
  const [lang, setLang] = useState<Lang>("da");
  useEffect(() => setLang(detectLanguage()), []);
  return (
    <label translate="no" className={`notranslate relative inline-flex h-10 items-center gap-1.5 rounded-full px-3 text-[0.92rem] font-semibold ring-1 transition ${dark ? "text-ink-200 ring-white/15 hover:text-white" : "text-ink-700 ring-ink-200 hover:text-navy-900"}`}>
      <Globe className="h-4 w-4" aria-hidden />
      <span className="sr-only">Sprog / Language</span>
      <select value={lang} onChange={(e) => chooseLanguage(e.target.value as Lang)} aria-label="Sprog / Language"
        className={`cursor-pointer appearance-none bg-transparent pr-1 outline-none ${dark ? "[&>option]:text-navy-900" : ""}`}>
        {languages.map((l) => <option key={l.code} value={l.code}>{full ? l.label : l.short}</option>)}
      </select>
    </label>
  );
}
