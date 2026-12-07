// Finds visible Danish text on the site that has no translation in public/i18n/<lang>.json.
// Usage: npm run build && npm start   (in another terminal), then: npm run i18n:check [-- http://localhost:3000]
// Writes i18n/missing.json and exits with code 1 if anything is missing.
// Put the translations in i18n/new/<lang>.json and run `npm run i18n:merge`.
import fs from "node:fs";
import { createRequire } from "node:module";

const base = process.argv[2] || "http://localhost:3000";
const langs = ["en", "de", "es", "pt"];
const NUM = /\d+(?:[.,]\d+)*/g;
const key = (t) => { let i = 0; return t.replace(/\s+/g, " ").trim().replace(NUM, () => `{${i++}}`); };

let chromium;
try { ({ chromium } = createRequire(import.meta.url)("playwright")); } catch {
  console.error("Playwright is needed: npm i -D playwright && npx playwright install chromium");
  process.exit(2);
}

const xml = await (await fetch(`${base}/sitemap.xml`)).text();
const paths = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
const extra = ["/findes-ikke", "/kontakt?emne=tilbud", "/kontakt?emne=linkedin"];
const pages = [...new Set([...paths, ...extra])];

const browser = await chromium.launch();
const found = new Map();
const grab = async (page, url) => {
  const list = await page.evaluate(() => {
    const out = [document.title];
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let n;
    while ((n = walker.nextNode())) {
      const t = n.nodeValue.trim();
      if (t && /[A-Za-zÆØÅæøå]/.test(t) && !n.parentElement.closest("script,style,textarea,code,pre,[translate=no],.notranslate")) out.push(t);
    }
    document.querySelectorAll("[alt],[placeholder],[aria-label],[title]").forEach((e) => {
      if (e.closest("[translate=no],.notranslate")) return;
      for (const a of ["alt", "placeholder", "aria-label", "title"]) { const v = e.getAttribute(a); if (v && /[A-Za-zæøå]/.test(v)) out.push(v.trim()); }
    });
    for (const m of document.querySelectorAll('meta[name="description"],meta[property="og:title"],meta[property="og:description"]')) out.push(m.content.trim());
    return out;
  });
  for (const t of list) if (!found.has(key(t))) found.set(key(t), url);
};
for (const viewport of [{ width: 1440, height: 1000 }, { width: 390, height: 900 }]) {
  const page = await browser.newPage({ viewport, locale: "da-DK" });
  for (const url of pages) {
    await page.goto(base + url, { waitUntil: "networkidle" });
    await grab(page, url);
    // Open menus and calculator states so their text is checked too.
    for (const btn of await page.$$("header button[aria-expanded]")) {
      try { await btn.click({ timeout: 800 }); await page.waitForTimeout(150); await grab(page, url); } catch { /* not clickable at this width */ }
    }
    const calc = page.locator("#beregner");
    if (await calc.count()) {
      for (const t of ["Bureau", "SOLO / freelancer", "Friforbrug", "Vi ønsker hjælp til booking", "LinkedIn Outreach"]) {
        try { await calc.getByText(t, { exact: true }).first().click({ timeout: 800 }); await grab(page, url); } catch { /* option not shown */ }
      }
    }
  }
  await page.close();
}
await browser.close();

const missing = {};
for (const lang of langs) {
  const dict = JSON.parse(fs.readFileSync(`public/i18n/${lang}.json`, "utf8"));
  for (const [k, url] of found) {
    if (dict[k] === undefined && /[A-Za-zÆØÅæøå]/.test(k)) (missing[k] ??= { url, langs: [] }).langs.push(lang);
  }
}
fs.mkdirSync("i18n", { recursive: true });
fs.writeFileSync("i18n/missing.json", JSON.stringify(missing, null, 1));
const n = Object.keys(missing).length;
console.log(`${found.size} texts on ${pages.length} pages · ${n} without a full set of translations`);
for (const [k, v] of Object.entries(missing).slice(0, 40)) console.log(`  ${v.url} [${v.langs.join(",")}] ${k.slice(0, 90)}`);
process.exit(n ? 1 : 0);
