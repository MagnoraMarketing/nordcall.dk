// Merges new translations into public/i18n/<lang>.json.
// Input: i18n/new/<lang>.json, an object { "<Danish key from i18n/missing.json>": "<translation>" }.
// Keys use {0}, {1} … for numbers. Write prices like the Danish ("{0} kr."): amounts next to "kr" are
// marked for euro automatically, and "DKK" or "kr." in the translation becomes "€".
import fs from "node:fs";

const langs = ["en", "de", "es", "pt"];

function priceIndexes(key) {
  const idx = new Set();
  for (const m of key.matchAll(/\{(\d+)\}(?=\s*kr\b)/g)) idx.add(m[1]);
  for (const m of key.matchAll(/\{(\d+)\}\s*(?:–|-|til)\s*\{(\d+)\}\s*kr\b/g)) idx.add(m[1]);
  return idx;
}

export function toEuroTemplate(lang, key, value) {
  const idx = priceIndexes(key);
  let v = value;
  if (!idx.size && !/\bDKK\b|\bkr\./.test(v)) return v;
  for (const n of idx) v = v.replaceAll(`{${n}}`, `{${n}|eur}`);
  v = v.replace(/\bkr\./g, "DKK");
  if (lang === "en") {
    v = v.replace(/(\{\d+\|eur\})\s*DKK/g, "€$1").replace(/(?<!€)(\{\d+\|eur\})/g, "€$1");
  }
  return v.replace(/\bDKK\b/g, "€");
}

let merged = 0;
for (const lang of langs) {
  const src = `i18n/new/${lang}.json`;
  const target = `public/i18n/${lang}.json`;
  const dict = JSON.parse(fs.readFileSync(target, "utf8"));
  const add = fs.existsSync(src) ? JSON.parse(fs.readFileSync(src, "utf8")) : {};
  for (const [k, v] of Object.entries(add)) {
    if (!v) continue;
    dict[k] = toEuroTemplate(lang, k, v);
    merged++;
  }
  // Social titles (og:title) are the page title without the " | Magnora Outbound" suffix.
  for (const [k, v] of Object.entries(dict)) {
    const m = k.match(/^(.*) \| Magnora Outbound$/);
    if (m && dict[m[1]] === undefined) dict[m[1]] = v.replace(/ \| Magnora Outbound$/, "");
  }
  fs.writeFileSync(target, JSON.stringify(dict));
  console.log(`${lang}: ${Object.keys(add).length} merged, ${Object.keys(dict).length} in total`);
}
if (!merged) console.log("Nothing to merge: put translations in i18n/new/<lang>.json");
