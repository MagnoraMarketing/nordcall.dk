"use client";

import { useEffect, useState } from "react";
import { detectLanguage, languages, type Lang } from "@/components/i18n";

/**
 * Plays the product video in the visitor's language. Every video exists in all site languages
 * (on-screen text, music and captions; no voiceover) as /videos/<file>-<lang>.{mp4,jpg,vtt}. Danish is rendered
 * by the server; other languages switch after the language is detected in the browser.
 */
export function VideoPlayer({ file, label, className = "" }: { file: string; label: string; className?: string }) {
  const [lang, setLang] = useState<Lang>("da");
  useEffect(() => setLang(detectLanguage()), []);
  const base = `/videos/${file}-${lang}`;
  const name = languages.find((l) => l.code === lang)?.label ?? "Dansk";
  return (
    <video key={lang} className={className} controls preload="none" playsInline poster={`${base}.jpg`} aria-label={label}>
      <source src={`${base}.mp4`} type="video/mp4" />
      <track kind="captions" srcLang={lang} label={name} src={`${base}.vtt`} />
    </video>
  );
}
