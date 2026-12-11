// Renders the product demo guide video ("Hele systemet i 10 trin") in every site language:
// public/videos/magnora-outbound-guide-<lang>.{mp4,jpg,vtt}, plus chapters.json for the page and YouTube.
//
//   node scripts/video-guide/render.mjs [da en de es pt] [--fast]
//
// Needs ffmpeg and Playwright with Chromium (`require("playwright")` must resolve). The music is taken
// from the story video (public/videos/magnora-outbound-historie-da.mp4). Captions use the page's own
// tour texts and their translations in public/i18n; everything else is in content.json.
import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "../..");
const out = path.join(root, "public/videos");
const content = JSON.parse(fs.readFileSync(path.join(here, "content.json"), "utf8"));
const args = process.argv.slice(2);
const fast = args.includes("--fast");
const langs = args.filter((a) => !a.startsWith("--"));
const FPS = fast ? 10 : 30;

// Shot files, as in src/content/product.ts.
const shotFiles = { adminHome: "admin-home", import: "import", dashboard: "dashboard", dialer: "dialer", call: "call-interface", callbacks: "callbacks", meetings: "meetings", statistics: "statistics", budget: "budget", partnerPortal: "partner-portal" };

export const INTRO = 6, CHAPTER = 10, OUTRO = 8;
const total = INTRO + CHAPTER * content.shots.length + OUTRO;

/** Splits a caption into two balanced lines when it is long. */
function lines(text) {
  if (text.length <= 46) return text;
  const mid = text.length / 2;
  let best = -1;
  for (let i = 0; i < text.length; i++) if (text[i] === " " && (best < 0 || Math.abs(i - mid) < Math.abs(best - mid))) best = i;
  return best < 0 ? text : text.slice(0, best) + "\n" + text.slice(best + 1);
}
const tr = (dict, key) => (dict ? dict[key] ?? (() => { throw new Error(`Missing translation: ${key}`); })() : key);
const stamp = (s) => { const ms = Math.round(s * 1000); const h = Math.floor(ms / 3600000), m = Math.floor(ms / 60000) % 60, sec = Math.floor(ms / 1000) % 60; return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}.${String(ms % 1000).padStart(3, "0")}`; };

function plan(lang) {
  const L = content.lang[lang];
  const dict = lang === "da" ? null : JSON.parse(fs.readFileSync(path.join(root, `public/i18n/${lang}.json`), "utf8"));
  const chapters = content.shots.map((shot, i) => ({
    shot, src: "file://" + path.join(root, `public/images/product/${shotFiles[shot]}.webp`),
    title: tr(dict, content.titles[i]), text: tr(dict, content.texts[i]), headline: L.headlines[i],
  }));
  const timeline = [{ id: "intro", start: 0, end: INTRO }];
  chapters.forEach((_, i) => timeline.push({ id: `ch${i}`, start: INTRO + i * CHAPTER, end: INTRO + (i + 1) * CHAPTER }));
  timeline.push({ id: "outro", start: total - OUTRO, end: total });
  const cues = [{ start: 0.6, end: INTRO - 0.4, text: lines(L.introCaption) }];
  chapters.forEach((c, i) => cues.push({ start: INTRO + i * CHAPTER + 0.7, end: INTRO + (i + 1) * CHAPTER - 0.4, text: lines(c.text) }));
  cues.push({ start: total - OUTRO + 1.2, end: total - 0.3, text: L.outroCaption.join("\n") });
  return { L, chapters, timeline, cues };
}

function ffmpeg(argv) {
  const p = spawn("ffmpeg", ["-v", "error", "-y", ...argv], { stdio: ["pipe", "inherit", "inherit"] });
  const done = new Promise((res, rej) => p.on("close", (code) => (code === 0 ? res() : rej(new Error(`ffmpeg exited ${code}`)))));
  return { stdin: p.stdin, done };
}

async function render(browser, lang) {
  const data = plan(lang);
  const base = path.join(out, `magnora-outbound-guide-${lang}`);
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
  const html = fs.readFileSync(path.join(here, "scene.html"), "utf8").replaceAll("__ROOT__", "file://" + root);
  const tmp = path.join(here, `.scene-${lang}.html`);
  fs.writeFileSync(tmp, html);
  await page.goto("file://" + tmp);
  await page.evaluate((d) => window.build(d), data);
  const stills = args.find((a) => a.startsWith("--stills="));
  if (stills) { // Preview: a few frames as PNG in the given folder, no video.
    const dir = stills.slice(9); fs.mkdirSync(dir, { recursive: true });
    for (const t of [0.3, 3, 4.2, 8, 14, 40, 90.5, 96]) { await page.evaluate((x) => window.setTime(x), t); await page.screenshot({ path: path.join(dir, `${lang}-${t}.png`) }); }
    await page.close(); fs.rmSync(tmp); return null;
  }

  // Poster: the intro title with its caption, like the other videos.
  await page.evaluate((t) => window.setTime(t), 4.2);
  const poster = await page.screenshot({ type: "png" });
  const p = ffmpeg(["-f", "png_pipe", "-i", "-", "-vf", "scale=1280:720", "-q:v", "3", `${base}.jpg`]);
  p.stdin.end(poster); await p.done;

  const music = path.join(out, "magnora-outbound-historie-da.mp4");
  const enc = ffmpeg([
    "-f", "image2pipe", "-framerate", String(FPS), "-i", "-", "-i", music,
    "-map", "0:v", "-map", "1:a", "-t", String(total),
    "-af", `afade=t=in:d=1,afade=t=out:st=${total - 3}:d=3`,
    "-c:v", "libx264", "-preset", fast ? "veryfast" : "slow", "-crf", "24", "-pix_fmt", "yuv420p", "-r", "30",
    "-c:a", "aac", "-b:a", "128k", "-movflags", "+faststart", `${base}.mp4`,
  ]);
  const frames = Math.round(total * FPS);
  for (let f = 0; f < frames; f++) {
    await page.evaluate((t) => window.setTime(t), f / FPS);
    const buf = await page.screenshot({ type: "jpeg", quality: 92 });
    if (!enc.stdin.write(buf)) await new Promise((r) => enc.stdin.once("drain", r));
    if (f % 300 === 0) console.log(`${lang}: ${Math.round((f / frames) * 100)}%`);
  }
  enc.stdin.end(); await enc.done;
  await page.close(); fs.rmSync(tmp);

  fs.writeFileSync(`${base}.vtt`, "WEBVTT\n\n" + data.cues.map((c) => `${stamp(c.start)} --> ${stamp(c.end)}\n${c.text}\n`).join("\n"));
  console.log(`${lang}: done (${total}s)`);
  return { lang, chapters: [{ start: 0, title: data.L.title }, ...data.chapters.map((c, i) => ({ start: INTRO + i * CHAPTER, title: c.title, headline: c.headline })), { start: total - OUTRO, title: data.L.cta }] };
}

const browser = await chromium.launch();
const results = await Promise.all((langs.length ? langs : Object.keys(content.lang)).map((l) => render(browser, l)));
await browser.close();
if (results.every((r) => !r)) process.exit(0);
const chaptersFile = path.join(here, "chapters.json");
const all = fs.existsSync(chaptersFile) ? JSON.parse(fs.readFileSync(chaptersFile, "utf8")) : {};
for (const r of results.filter(Boolean)) all[r.lang] = r.chapters;
fs.writeFileSync(chaptersFile, JSON.stringify({ ...all, duration: total }, null, 2) + "\n");
