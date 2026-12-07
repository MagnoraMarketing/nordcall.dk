"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** Fades content in once it scrolls into view. Content is visible without JS (no-js class is removed on mount). */
export function Reveal({ children, delay = 0, className = "", as: Tag = "div" }: {
  children: ReactNode; delay?: number; className?: string; as?: "div" | "section" | "li" | "article";
}) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.classList.add("reveal");
    if (!("IntersectionObserver" in window)) { el.classList.add("is-visible"); return; }
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) { el.classList.add("is-visible"); observer.disconnect(); }
      }
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return <Tag ref={ref as never} className={className} style={delay ? { transitionDelay: `${delay}ms` } : undefined}>{children}</Tag>;
}
