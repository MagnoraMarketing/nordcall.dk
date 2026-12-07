"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { appLinks, mainNav, productNav, routes, solutions } from "@/config/site";
import { ButtonLink, Logo } from "@/components/ui";
import { LanguageSwitcher } from "@/components/i18n";
import { Icon } from "@/components/icon";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [productOpen, setProductOpen] = useState(false);
  const [solutionOpen, setSolutionOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => { setOpen(false); setProductOpen(false); setSolutionOpen(false); }, [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const isActive = (href: string) => href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? "border-b border-ink-100/80 bg-white/85 shadow-[0_8px_30px_-20px_rgba(10,20,51,.25)] backdrop-blur-xl" : "bg-white/0"}`}>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2">Spring til indhold</a>
      <div className="container flex h-[72px] items-center justify-between gap-6">
        <Link href={routes.home} aria-label="Magnora Outbound forside" className="shrink-0"><Logo /></Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Hovedmenu">
          <div className="relative" onMouseEnter={() => setSolutionOpen(true)} onMouseLeave={() => setSolutionOpen(false)}>
            <button
              type="button"
              className={`inline-flex h-10 items-center gap-1 rounded-full px-4 text-[0.92rem] font-semibold transition ${solutionOpen || solutions.some((x) => isActive(x.href)) ? "bg-ink-50 text-navy-900" : "text-ink-700 hover:text-navy-900"}`}
              aria-expanded={solutionOpen}
              aria-controls="loesning-menu"
              onClick={() => setSolutionOpen((value) => !value)}
            >
              Løsninger <ChevronDown className={`h-4 w-4 transition ${solutionOpen ? "rotate-180" : ""}`} aria-hidden />
            </button>
            <div id="loesning-menu" className={`absolute left-0 top-full w-[540px] pt-3 transition duration-200 ${solutionOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"}`}>
              <div className="rounded-3xl border border-ink-100 bg-white p-3 shadow-lift">
                <p className="px-3.5 pb-2 pt-1 text-xs font-bold uppercase tracking-[0.14em] text-ink-400">Vælg din løsning</p>
                <div className="grid grid-cols-2 gap-2">
                  {solutions.map((item) => (
                    <Link key={item.href} href={item.href} className={`group rounded-2xl p-4 ring-1 transition hover:bg-electric-50/70 hover:ring-electric-200 ${isActive(item.href) ? "bg-electric-50 ring-electric-200" : "ring-ink-100"}`}>
                      <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-electric-400 to-electric-600 text-white"><Icon name={item.icon} className="h-5 w-5" /></span>
                      <span className="mt-3 block font-bold text-navy-900">{item.title}</span>
                      <span className="mt-1 block text-[0.8rem] leading-snug text-ink-500">{item.text}</span>
                    </Link>
                  ))}
                </div>
                <Link href={routes.linkedin} className="mt-2 flex items-center justify-between rounded-2xl bg-navy-900 px-5 py-3.5 text-white transition hover:bg-navy-800">
                  <span><span className="block text-sm font-bold">LinkedIn Outreach-modul</span><span className="text-[0.8rem] text-ink-300">Tilkøb til begge løsninger · lanceres snart</span></span>
                  <span className="text-sm font-semibold text-electric-300">Læs mere →</span>
                </Link>
              </div>
            </div>
          </div>
          <div className="relative" onMouseEnter={() => setProductOpen(true)} onMouseLeave={() => setProductOpen(false)}>
            <button
              type="button"
              className={`inline-flex h-10 items-center gap-1 rounded-full px-4 text-[0.92rem] font-semibold transition ${productOpen ? "bg-ink-50 text-navy-900" : "text-ink-700 hover:text-navy-900"}`}
              aria-expanded={productOpen}
              aria-controls="produkt-menu"
              onClick={() => setProductOpen((value) => !value)}
            >
              Produkt <ChevronDown className={`h-4 w-4 transition ${productOpen ? "rotate-180" : ""}`} aria-hidden />
            </button>
            <div
              id="produkt-menu"
              className={`absolute left-1/2 top-full w-[620px] -translate-x-1/2 pt-3 transition duration-200 ${productOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"}`}
            >
              <div className="grid grid-cols-2 gap-1 rounded-3xl border border-ink-100 bg-white p-3 shadow-lift">
                {productNav.map((item) => (
                  <Link key={item.href} href={item.href} className="group flex gap-3.5 rounded-2xl p-3.5 transition hover:bg-electric-50/70">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-electric-50 text-electric-600 ring-1 ring-electric-100 transition group-hover:bg-electric-500 group-hover:text-white">
                      <Icon name={item.icon} className="h-[18px] w-[18px]" />
                    </span>
                    <span>
                      <span className="block text-sm font-bold text-navy-900">{item.title}</span>
                      <span className="mt-0.5 block text-[0.8rem] leading-snug text-ink-500">{item.text}</span>
                    </span>
                  </Link>
                ))}
                <Link href={routes.demo} className="col-span-2 mt-1 flex items-center justify-between rounded-2xl bg-navy-900 px-5 py-4 text-white transition hover:bg-navy-800">
                  <span><span className="block text-sm font-bold">Se systemet i aktion</span><span className="text-[0.8rem] text-ink-300">Interaktiv demo med fiktive data</span></span>
                  <span className="text-sm font-semibold text-electric-300">Åbn demo →</span>
                </Link>
              </div>
            </div>
          </div>
          {mainNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`inline-flex h-10 items-center rounded-full px-4 text-[0.92rem] font-semibold transition ${isActive(item.href) ? "text-electric-600" : "text-ink-700 hover:text-navy-900"}`}
              aria-current={isActive(item.href) ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <LanguageSwitcher />
          <a href={appLinks.login} className="inline-flex h-10 items-center gap-1 rounded-full px-4 text-[0.92rem] font-semibold text-ink-700 transition hover:text-navy-900" target="_blank" rel="noopener">
            Log ind <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
          </a>
          <ButtonLink href={routes.bookDemo} size="sm" arrow className="!h-10 !px-5">Book en demo</ButtonLink>
        </div>

        <button type="button" className="grid h-11 w-11 place-items-center rounded-full text-navy-900 ring-1 ring-ink-200 lg:hidden" aria-label={open ? "Luk menu" : "Åbn menu"} aria-expanded={open} aria-controls="mobilmenu" onClick={() => setOpen((value) => !value)}>
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <div id="mobilmenu" className={`fixed inset-x-0 bottom-0 top-[72px] z-40 overflow-y-auto bg-white px-5 pb-10 pt-4 transition lg:hidden ${open ? "visible opacity-100" : "invisible opacity-0"}`}>
        <div className="mb-5 flex items-center justify-between"><p className="eyebrow">Sprog</p><LanguageSwitcher full /></div>
        <p className="eyebrow mb-3">Vælg din løsning</p>
        <div className="mb-6 grid grid-cols-2 gap-2">
          {solutions.map((item) => (
            <Link key={item.href} href={item.href} className={`rounded-2xl p-4 ring-1 ${isActive(item.href) ? "bg-electric-50 ring-electric-200" : "ring-ink-100"}`}>
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-electric-400 to-electric-600 text-white"><Icon name={item.icon} className="h-[18px] w-[18px]" /></span>
              <span className="mt-3 block font-bold leading-tight text-navy-900">{item.title}</span>
            </Link>
          ))}
        </div>
        <p className="eyebrow mb-3">Produkt</p>
        <div className="grid gap-1">
          {productNav.map((item) => (
            <Link key={item.href} href={item.href} className="flex items-center gap-3 rounded-2xl p-3 hover:bg-ink-50">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-electric-50 text-electric-600"><Icon name={item.icon} className="h-[18px] w-[18px]" /></span>
              <span><span className="block font-bold text-navy-900">{item.title}</span><span className="text-sm text-ink-500">{item.text}</span></span>
            </Link>
          ))}
        </div>
        <div className="mt-6 grid gap-1 border-t border-ink-100 pt-6">
          {[{ href: routes.features, label: "Funktioner" }, ...mainNav, { href: routes.about, label: "Om os" }, { href: routes.contact, label: "Kontakt" }].map((item) => (
            <Link key={item.href} href={item.href} className="rounded-xl px-3 py-3 text-lg font-bold text-navy-900 hover:bg-ink-50">{item.label}</Link>
          ))}
        </div>
        <div className="mt-8 grid gap-3">
          <ButtonLink href={routes.bookDemo} size="lg" arrow>Book en personlig demo</ButtonLink>
          <ButtonLink href={appLinks.login} variant="secondary" size="lg" external>Log ind i Magnora Outbound</ButtonLink>
        </div>
      </div>
    </header>
  );
}
