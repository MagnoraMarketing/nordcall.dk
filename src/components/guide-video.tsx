"use client";

import { useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";
import { detectLanguage, languages, type Lang } from "@/components/i18n";
import type { VideoChapter } from "@/components/presentation-video";

const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

/**
 * The product demo guide video with clickable chapters. A link with ?t=<seconds> (used by the chapters
 * in the page's VideoObject data) opens the video at that chapter.
 */
export function GuideVideo({ file, label, chapters }: { file: string; label: string; chapters: VideoChapter[] }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [lang, setLang] = useState<Lang>("da");
  const [active, setActive] = useState(-1);
  useEffect(() => setLang(detectLanguage()), []);

  useEffect(() => {
    const t = Number(new URLSearchParams(window.location.search).get("t"));
    const video = ref.current;
    if (!video || !Number.isFinite(t) || t <= 0) return;
    video.preload = "metadata";
    const seek = () => { video.currentTime = t; };
    if (video.readyState >= 1) seek(); else video.addEventListener("loadedmetadata", seek, { once: true });
  }, [lang]);

  const jump = (start: number) => {
    const video = ref.current;
    if (!video) return;
    const go = () => { video.currentTime = start; void video.play().catch(() => undefined); };
    if (video.readyState >= 1) go(); else { video.preload = "metadata"; video.addEventListener("loadedmetadata", go, { once: true }); video.load(); }
    video.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  const onTime = () => {
    const t = ref.current?.currentTime ?? 0;
    let current = -1;
    chapters.forEach((c, i) => { if (t >= c.start) current = i; });
    setActive(current);
  };

  const base = `/videos/${file}-${lang}`;
  const name = languages.find((l) => l.code === lang)?.label ?? "Dansk";
  return (
    <div className="grid gap-6 lg:grid-cols-[1.75fr_1fr]">
      <video key={lang} ref={ref} onTimeUpdate={onTime} controls preload="none" playsInline poster={`${base}.jpg`} aria-label={label}
        className="aspect-video w-full rounded-[1.35rem] bg-navy-950 shadow-glow ring-1 ring-electric-100">
        <source src={`${base}.mp4`} type="video/mp4" />
        <track kind="captions" srcLang={lang} label={name} src={`${base}.vtt`} />
      </video>
      <ol className="space-y-1" aria-label="Kapitler i videoen">
        {chapters.map((c, i) => (
          <li key={c.start}>
            <button type="button" onClick={() => jump(c.start)} aria-current={i === active ? "step" : undefined}
              className={`flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left transition ${i === active ? "bg-white shadow-card ring-1 ring-electric-100" : "hover:bg-white/70"}`}>
              <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full ${i === active ? "bg-electric-500 text-white" : "bg-ink-100 text-electric-600"}`}><Play className="h-3 w-3" aria-hidden /></span>
              <span className="w-10 shrink-0 font-display text-sm font-bold tabular-nums text-electric-600" translate="no">{clock(c.start)}</span>
              <span className="min-w-0">
                <span className="block font-display text-[0.95rem] font-bold text-ink-800">{c.title}</span>
                {c.headline && <span className="block truncate text-sm text-ink-500">{c.headline}</span>}
              </span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
