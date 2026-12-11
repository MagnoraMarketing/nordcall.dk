// YouTube channel graphics: thumbnails (1280×720), channel banner (2560×1440) and profile picture (800×800).
//   node scripts/video-guide/youtube-assets.mjs   → docs/youtube/assets/
import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "../..");
const out = path.join(root, "docs/youtube/assets");
fs.mkdirSync(out, { recursive: true });

const img = (f) => "file://" + path.join(root, `public/images/product/${f}.webp`);
const thumbs = [
  ["guide-da", "Guide", "Hele systemet", "i 10 trin", "dialer"],
  ["guide-en", "Guide", "The whole system", "in 10 steps", "dialer"],
  ["guide-de", "Anleitung", "Das ganze System", "in 10 Schritten", "dialer"],
  ["guide-es", "Guía", "Todo el sistema", "en 10 pasos", "dialer"],
  ["guide-pt", "Guia", "Todo o sistema", "em 10 passos", "dialer"],
  ["historie-da", "Historien", "Bygget af", "mødebookere", "meetings"],
  ["freelance-da", "Freelance", "Kom i gang", "som freelancer", "dashboard"],
  ["bureau-da", "Bureau", "Hele bureauet", "i ét system", "statistics"],
  ["clip-dialer-da", "Power dialer", "Ring direkte", "fra browseren", "call-interface"],
  ["clip-kampagner-da", "Kampagner", "Én kampagne", "pr. kunde", "campaigns"],
  ["clip-partner-da", "Partner-app", "Kunderne", "følger med", "partner-portal"],
  ["clip-spil-da", "Spil", "Konkurrence", "i teamet", "games"],
];

const LOGO = (id) => `<svg viewBox="0 0 64 64"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#596CE7"/><stop offset="1" stop-color="#3249CE"/></linearGradient></defs><rect width="64" height="64" rx="18" fill="url(#${id})"/><rect x="18.5" y="23.5" width="7" height="17" rx="3.5" fill="#fff" opacity=".75"/><rect x="28.5" y="17" width="7" height="30" rx="3.5" fill="#fff"/><rect x="38.5" y="20.5" width="7" height="23" rx="3.5" fill="#fff" opacity=".85"/></svg>`;
const fonts = `
  @font-face { font-family: "Manrope"; src: url("file://${root}/node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2"); font-weight: 200 800; }
  @font-face { font-family: "Manrope"; src: url("file://${root}/node_modules/@fontsource-variable/manrope/files/manrope-latin-ext-wght-normal.woff2"); font-weight: 200 800; unicode-range: U+0100-024F; }
  @font-face { font-family: "DM Sans"; src: url("file://${root}/node_modules/@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2"); font-weight: 100 1000; }
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { background: #0B1328; color: #fff; font-family: "DM Sans"; overflow: hidden; }
  .bg { position: absolute; inset: 0; background: radial-gradient(ellipse 60% 70% at 30% 40%, rgba(64,88,221,.45), rgba(11,19,40,0) 70%), #0B1328; }
  .word { font-family: "Manrope"; font-weight: 800; letter-spacing: -.035em; } .word b { color: #8F9CFF; }
  .frame { position: absolute; border-radius: 18px; overflow: hidden; background: #fff; box-shadow: 0 40px 100px rgba(0,0,0,.6), 0 0 0 2px rgba(143,156,255,.35); }
  .frame .bar { height: 30px; background: linear-gradient(#fff,#F1F3F8); display: flex; gap: 7px; align-items: center; padding: 0 14px; }
  .frame .bar i { width: 10px; height: 10px; border-radius: 50%; display: block; }
  .frame img { display: block; width: 100%; }`;
const bar = `<div class="bar"><i style="background:#FF5F57"></i><i style="background:#FEBC2E"></i><i style="background:#28C840"></i></div>`;

function thumbHtml([, badge, l1, l2, shot]) {
  return `<html><head><meta charset="utf-8"><style>${fonts}
    .frame { left: 620px; top: 120px; width: 900px; transform: perspective(1600px) rotateY(-14deg) rotateX(4deg); }
    .logo { position: absolute; left: 64px; top: 56px; display: flex; gap: 16px; align-items: center; } .logo svg { width: 58px; height: 58px; } .logo .word { font-size: 46px; }
    .badge { position: absolute; left: 64px; top: 200px; font-family: "Manrope"; font-weight: 800; font-size: 34px; letter-spacing: .08em; text-transform: uppercase; background: #4058DD; padding: 8px 22px; border-radius: 12px; box-shadow: 0 10px 30px rgba(64,88,221,.6); }
    .big { position: absolute; left: 60px; top: 290px; width: 760px; font-family: "Manrope"; font-weight: 800; font-size: 104px; line-height: .98; letter-spacing: -.04em; text-shadow: 0 6px 30px rgba(0,0,0,.6); }
    .big span { display: block; color: #8F9CFF; }
  </style></head><body style="width:1280px;height:720px"><div class="bg"></div>
    <div class="frame">${bar}<img src="${img(shot)}"></div>
    <div class="logo">${LOGO("a")}<div class="word">magnora<b>outbound</b></div></div>
    <div class="badge">${badge}</div><div class="big">${l1}<span>${l2}</span></div></body></html>`;
}

const banner = `<html><head><meta charset="utf-8"><style>${fonts}
  .bg { background: radial-gradient(ellipse 40% 45% at 50% 50%, rgba(64,88,221,.5), rgba(11,19,40,0) 70%), #0B1328; }
  .side { position: absolute; top: 470px; width: 760px; opacity: .55; }
  .center { position: absolute; left: 507px; top: 508px; width: 1546px; height: 423px; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; }
  .logo { display: flex; gap: 26px; align-items: center; } .logo svg { width: 104px; height: 104px; } .logo .word { font-size: 96px; }
  .tag { font-family: "Manrope"; font-weight: 800; font-size: 62px; letter-spacing: -.03em; margin-top: 22px; }
  .sub { font-size: 34px; color: #C9D0FA; margin-top: 14px; }
</style></head><body style="width:2560px;height:1440px"><div class="bg"></div>
  <div class="frame side" style="left:-180px;transform:perspective(1800px) rotateY(18deg)">${bar}<img src="${img("dialer")}"></div>
  <div class="frame side" style="right:-180px;transform:perspective(1800px) rotateY(-18deg)">${bar}<img src="${img("partner-portal")}"></div>
  <div class="center"><div class="logo">${LOGO("b")}<div class="word">magnora<b>outbound</b></div></div>
  <div class="tag">Ring mere. Skriv mindre.</div><div class="sub">Guides til outbound salg, power dialer og mødebooking · outbound.magnoramarketing.dk</div></div></body></html>`;

const avatar = `<html><head><meta charset="utf-8"><style>${fonts}
  .bg { background: radial-gradient(circle at 50% 45%, rgba(64,88,221,.6), rgba(11,19,40,0) 65%), #0B1328; }
  svg { position: absolute; left: 190px; top: 190px; width: 420px; height: 420px; filter: drop-shadow(0 20px 60px rgba(64,88,221,.7)); }
</style></head><body style="width:800px;height:800px"><div class="bg"></div>${LOGO("c")}</body></html>`;

const browser = await chromium.launch();
async function shoot(html, w, h, file) {
  const page = await browser.newPage({ viewport: { width: w, height: h } });
  const tmp = path.join(here, ".youtube-asset.html"); // Loaded from a file so it may use local fonts and images.
  fs.writeFileSync(tmp, html);
  await page.goto("file://" + tmp, { waitUntil: "load" });
  await page.evaluate(() => Promise.all([...document.images].map((i) => i.decode())).then(() => document.fonts.ready));
  fs.rmSync(tmp);
  await page.screenshot({ path: path.join(out, file), type: file.endsWith(".png") ? "png" : "jpeg", ...(file.endsWith(".jpg") && { quality: 90 }) });
  await page.close();
}
for (const t of thumbs) await shoot(thumbHtml(t), 1280, 720, `thumbnail-${t[0]}.jpg`);
await shoot(banner, 2560, 1440, "kanalbanner-2560x1440.jpg");
await shoot(avatar, 800, 800, "profilbillede-800x800.png");
await browser.close();
console.log("written to", out);
