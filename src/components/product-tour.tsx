"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Lock, Pause, Play } from "lucide-react";
import { shots, tour } from "@/content/product";

/** "Se hele systemet på 1 minut": real screenshots presented as chapters that play automatically. */
export function ProductTour() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const listRef = useRef<HTMLOListElement>(null);
  const duration = 6000;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const started = performance.now() - progress * duration;
    let frame = 0;
    const tick = (now: number) => {
      const value = (now - started) / duration;
      if (value >= 1) {
        setProgress(0);
        setActive((current) => (current + 1) % tour.length);
        return;
      }
      setProgress(value);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing, active]);

  useEffect(() => {
    const list = listRef.current;
    const item = list?.children[active] as HTMLElement | undefined;
    if (list && item && window.innerWidth < 1024) list.scrollTo({ left: item.offsetLeft - 16, behavior: "smooth" });
  }, [active]);

  const chapter = tour[active];
  const shot = shots[chapter.shot];
  return (
    <div className="grid gap-6 lg:grid-cols-[1.75fr_1fr]">
      <figure className="overflow-hidden rounded-[1.35rem] bg-white shadow-frame ring-1 ring-navy-900/10">
        <div className="flex h-10 items-center gap-3 border-b border-ink-100 bg-gradient-to-b from-white to-ink-50 px-4">
          <span className="flex gap-1.5" aria-hidden><i className="h-3 w-3 rounded-full bg-[#FF5F57]" /><i className="h-3 w-3 rounded-full bg-[#FEBC2E]" /><i className="h-3 w-3 rounded-full bg-[#28C840]" /></span>
          <span className="mx-auto flex h-6 max-w-xs flex-1 items-center justify-center gap-1.5 rounded-md bg-white px-3 text-[0.7rem] font-medium text-ink-400 ring-1 ring-ink-100"><Lock className="h-3 w-3" aria-hidden /> app.magnora-outbound.dk</span>
          <button type="button" onClick={() => setPlaying((value) => !value)} className="grid h-7 w-7 place-items-center rounded-full text-ink-500 hover:bg-ink-100" aria-label={playing ? "Sæt rundvisningen på pause" : "Afspil rundvisningen"}>
            {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          </button>
        </div>
        <div className="relative aspect-[16/10] bg-ink-50">
          {tour.map((item, index) => (
            <Image
              key={item.shot}
              src={shots[item.shot].src}
              alt={shots[item.shot].alt}
              fill
              sizes="(min-width: 1024px) 760px, 100vw"
              className={`object-cover object-top transition-opacity duration-700 ${index === active ? "opacity-100" : "opacity-0"}`}
              priority={index === 0}
            />
          ))}
          <div className="absolute inset-x-0 bottom-0 h-1 bg-ink-100"><div className="h-full bg-electric-500 transition-[width] duration-100" style={{ width: `${progress * 100}%` }} /></div>
        </div>
        <figcaption className="sr-only" aria-live="polite">{chapter.title}: {chapter.text} {shot.alt}</figcaption>
      </figure>
      <ol ref={listRef} className="flex gap-2 overflow-x-auto pb-2 lg:block lg:space-y-1 lg:overflow-visible lg:pb-0" aria-label="Kapitler i rundvisningen">
        {tour.map((item, index) => (
          <li key={item.shot} className="w-64 shrink-0 lg:w-auto">
            <button
              type="button"
              onClick={() => { setActive(index); setProgress(0); }}
              aria-current={index === active ? "step" : undefined}
              className={`flex w-full gap-3 rounded-2xl p-3.5 text-left transition ${index === active ? "bg-white shadow-card ring-1 ring-electric-100" : "hover:bg-white/70"}`}
            >
              <span className={`mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full font-display text-xs font-bold ${index === active ? "bg-electric-500 text-white" : "bg-ink-100 text-ink-500"}`}>{String(index + 1).padStart(2, "0")}</span>
              <span>
                <span className={`block font-display text-[0.95rem] font-bold ${index === active ? "text-ink-900" : "text-ink-700"}`}>{item.title}</span>
                <span className={`mt-0.5 block text-sm leading-snug text-ink-500 ${index === active ? "" : "lg:hidden"}`}>{item.text}</span>
              </span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
