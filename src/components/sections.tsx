import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, ChevronRight, Plus } from "lucide-react";
import type { ReactNode } from "react";
import { appLinks, routes } from "@/config/site";
import { shots, type Feature } from "@/content/product";
import { ButtonLink, Pill, SectionHeading } from "@/components/ui";
import { Icon } from "@/components/icon";
import { Reveal } from "@/components/reveal";
import { BrowserFrame } from "@/components/browser-frame";

export function JsonLd({ data }: { data: object | object[] }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export function Breadcrumbs({ items }: { items: { name: string; path: string }[] }) {
  return (
    <nav aria-label="Brødkrummer" className="text-sm text-ink-400">
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((item, index) => (
          <li key={item.path} className="flex items-center gap-1.5">
            {index > 0 && <ChevronRight className="h-3.5 w-3.5" aria-hidden />}
            {index === items.length - 1
              ? <span aria-current="page" className="font-semibold text-ink-700">{item.name}</span>
              : <Link href={item.path} className="hover:text-electric-600">{item.name}</Link>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** Hero for sub pages. */
export function PageHero({ eyebrow, title, text, crumbs, children, shot, actions = true }: {
  eyebrow: string; title: ReactNode; text: ReactNode; crumbs: { name: string; path: string }[];
  children?: ReactNode; shot?: keyof typeof shots; actions?: boolean;
}) {
  return (
    <section className="relative overflow-hidden bg-ink-50 pb-20 pt-10 sm:pb-24">
      <div className="bg-grid pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,#000,transparent_85%)]" aria-hidden />
      <div className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-electric-300/25 blur-3xl" aria-hidden />
      <div className="container relative">
        <Breadcrumbs items={crumbs} />
        <div className={`mt-10 grid items-center gap-14 ${shot ? "lg:grid-cols-[1fr_1.15fr]" : ""}`}>
          <div className={shot ? "" : "max-w-3xl"}>
            <span className="eyebrow">{eyebrow}</span>
            <h1 className="mt-4 font-display text-4xl font-extrabold leading-[1.06] tracking-[-0.04em] sm:text-[3.4rem]">{title}</h1>
            <p className="lead mt-6 max-w-2xl">{text}</p>
            {actions && (
              <div className="mt-9 flex flex-wrap gap-3">
                <ButtonLink href={routes.bookDemo} size="lg" arrow>Book en personlig demo</ButtonLink>
                <ButtonLink href={routes.demo} size="lg" variant="secondary">Se systemet i aktion</ButtonLink>
              </div>
            )}
            {children}
          </div>
          {shot && (
            <Reveal><BrowserFrame src={shots[shot].src} alt={shots[shot].alt} priority /></Reveal>
          )}
        </div>
      </div>
    </section>
  );
}

export function FeatureCard({ feature, index = 0 }: { feature: Feature; index?: number }) {
  return (
    <Reveal delay={(index % 3) * 80} className="h-full">
      <article className="card card-hover group flex h-full flex-col p-7">
        <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-electric-50 to-electric-100 text-electric-600 ring-1 ring-electric-100 transition group-hover:from-electric-400 group-hover:to-electric-600 group-hover:text-white">
          <Icon name={feature.icon} className="h-[22px] w-[22px]" />
        </span>
        <h3 className="mt-6 text-lg font-bold">{feature.title}</h3>
        <p className="mt-2.5 flex-1 leading-relaxed text-ink-500">{feature.text}</p>
        <p className="mt-5 text-xs font-bold uppercase tracking-[0.14em] text-ink-400">For {feature.audience.toLowerCase()}</p>
      </article>
    </Reveal>
  );
}

/** Large alternating block: text + real screenshot. */
export function FeatureSpotlight({ eyebrow, title, text, bullets, shot, reverse = false, link }: {
  eyebrow: string; title: string; text: string; bullets: string[]; shot: keyof typeof shots; reverse?: boolean; link?: { href: string; label: string };
}) {
  return (
    <div className={`grid items-center gap-12 lg:grid-cols-2 lg:gap-20 ${reverse ? "lg:[&>*:first-child]:order-2" : ""}`}>
      <Reveal>
        <span className="eyebrow">{eyebrow}</span>
        <h3 className="mt-4 text-3xl font-extrabold leading-tight sm:text-[2.35rem]">{title}</h3>
        <p className="lead mt-5 !text-lg">{text}</p>
        <ul className="mt-7 space-y-3.5">
          {bullets.map((bullet) => (
            <li key={bullet} className="flex gap-3 text-ink-700">
              <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-electric-50 text-electric-600 ring-1 ring-electric-100"><Check className="h-3.5 w-3.5" aria-hidden /></span>
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
        {link && <Link href={link.href} className="mt-8 inline-flex items-center gap-2 font-bold text-electric-600 hover:gap-3 hover:text-electric-700">{link.label} <ArrowRight className="h-4 w-4" aria-hidden /></Link>}
      </Reveal>
      <Reveal delay={120}>
        <div className="relative">
          <div className="pointer-events-none absolute -inset-3 rounded-[2.5rem] lg:-inset-6 bg-gradient-to-br from-electric-100 via-white to-electric-50" aria-hidden />
          <BrowserFrame src={shots[shot].src} alt={shots[shot].alt} className="relative" sizes="(min-width: 1024px) 600px, 100vw" />
        </div>
      </Reveal>
    </div>
  );
}

export function CtaBand({ title = "Se, hvad Magnora Outbound kan gøre for jeres salg", text = "Book en personlig demo på 30 minutter. Vi viser systemet med jeres egen proces og svarer på alt – helt uforpligtende." }: { title?: string; text?: string }) {
  return (
    <section className="py-20 sm:py-28">
      <div className="container">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.25rem] bg-navy-900 px-6 py-16 text-center sm:px-16 sm:py-20">
            <div className="bg-grid-dark pointer-events-none absolute inset-0 opacity-60" aria-hidden />
            <div className="pointer-events-none absolute -bottom-48 left-1/2 h-96 w-[860px] -translate-x-1/2 rounded-full bg-electric-500/40 blur-3xl" aria-hidden />
            <div className="pointer-events-none absolute -top-24 right-10 h-64 w-64 rounded-full bg-electric-300/20 blur-3xl" aria-hidden />
            <div className="relative mx-auto max-w-2xl">
              <Pill dark><span className="h-1.5 w-1.5 rounded-full bg-mint-500" /> Vi vender hurtigt tilbage</Pill>
              <h2 className="mt-6 font-display text-3xl font-extrabold leading-tight !text-white sm:text-5xl">{title}</h2>
              <p className="mt-5 text-lg text-ink-300">{text}</p>
              <div className="mt-10 flex flex-wrap justify-center gap-3">
                <ButtonLink href={routes.bookDemo} size="lg" variant="light" arrow>Book en personlig demo</ButtonLink>
                <ButtonLink href={appLinks.tryIt} size="lg" variant="outline-light" external>Prøv systemet</ButtonLink>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Faq({ items, title = "Ofte stillede spørgsmål" }: { items: readonly { q: string; a: string }[]; title?: string }) {
  return (
    <section className="py-20 sm:py-28">
      <div className="container grid gap-12 lg:grid-cols-[1fr_1.6fr]">
        <div>
          <SectionHeading align="left" eyebrow="FAQ" title={title} text="Fandt du ikke svaret? Skriv til os, så vender vi hurtigt tilbage." />
          <ButtonLink href={routes.contact} variant="secondary" className="mt-8" arrow>Kontakt os</ButtonLink>
        </div>
        <div className="divide-y divide-ink-100 rounded-3xl border border-ink-100 bg-white px-6 shadow-card sm:px-8">
          {items.map((item) => (
            <details key={item.q} className="group py-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-display text-lg font-bold text-ink-900 [&::-webkit-details-marker]:hidden">
                {item.q}
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-ink-50 text-electric-600 transition group-open:rotate-45 group-open:bg-electric-500 group-open:text-white"><Plus className="h-4 w-4" aria-hidden /></span>
              </summary>
              <p className="mt-4 leading-relaxed text-ink-500">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function GettingStarted() {
  const steps = [
    { icon: "Rocket", title: "Book en demo eller prøv selv", text: "Vi viser systemet med jeres proces – eller I opretter et team og prøver 7 dage gratis." },
    { icon: "FileSpreadsheet", title: "Importér jeres leads", text: "Upload jeres lister fra CSV eller Excel, og læg dem i en kampagne med eget nummer." },
    { icon: "PhoneCall", title: "Start dagens opkald", text: "Invitér sælgerne, tildel kampagner, og ring direkte fra browseren samme dag." },
  ];
  return (
    <section className="py-20 sm:py-28">
      <div className="container">
        <SectionHeading eyebrow="Kom i gang" title="Fra liste til første samtale på samme dag" text="Ingen installation, ingen lang implementering. Bare log ind, importér og ring." />
        <ol className="relative mt-16 grid gap-6 md:grid-cols-3">
          <div className="pointer-events-none absolute left-[16%] right-[16%] top-9 hidden h-px bg-gradient-to-r from-transparent via-electric-200 to-transparent md:block" aria-hidden />
          {steps.map((step, index) => (
            <Reveal as="li" key={step.title} delay={index * 100} className="relative text-center">
              <span className="relative mx-auto grid h-[72px] w-[72px] place-items-center rounded-3xl bg-white text-electric-600 shadow-lift ring-1 ring-ink-100">
                <Icon name={step.icon} className="h-7 w-7" />
                <span className="absolute -right-2 -top-2 grid h-7 w-7 place-items-center rounded-full bg-electric-500 text-xs font-bold text-white ring-4 ring-white">{index + 1}</span>
              </span>
              <h3 className="mt-6 text-xl font-bold">{step.title}</h3>
              <p className="mx-auto mt-3 max-w-xs leading-relaxed text-ink-500">{step.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function MobileAppSection() {
  return (
    <section className="py-20 sm:py-24">
      <div className="container">
        <div className="relative grid items-center gap-10 overflow-hidden rounded-[2.25rem] bg-gradient-to-br from-electric-50 via-white to-electric-100 px-6 py-14 ring-1 ring-electric-100 sm:px-14 lg:grid-cols-[1.2fr_1fr]">
          <Reveal>
            <span className="eyebrow">Magnora Outbound på mobilen</span>
            <h2 className="mt-4 font-display text-3xl font-extrabold sm:text-4xl">Hav overblikket med i lommen</h2>
            <p className="lead mt-4 !text-lg">Magnora Outbound kan føjes til hjemmeskærmen som en app. Scan QR-koden på loginsiden, og hav dagens tal, callbacks og møder lige ved hånden.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href={appLinks.login} external>Åbn Magnora Outbound</ButtonLink>
              <ButtonLink href={routes.demo} variant="secondary" arrow>Se flere skærmbilleder</ButtonLink>
            </div>
          </Reveal>
          <Reveal delay={120} className="relative flex justify-center lg:justify-end">
            <div className="absolute bottom-0 right-6 hidden w-[340px] translate-y-10 lg:block">
              <Image src={shots.login.src} alt={shots.login.alt} width={1200} height={750} className="rounded-2xl opacity-90 shadow-frame ring-1 ring-ink-100" />
            </div>
            <div className="relative animate-float lg:mr-40">
              <div className="w-[230px] rounded-[2.4rem] bg-navy-950 p-2.5 shadow-frame ring-1 ring-white/10">
                <div className="relative aspect-[1170/1992] overflow-hidden rounded-[1.9rem] bg-white">
                  <Image src={shots.mobile.src} alt={shots.mobile.alt} fill sizes="230px" className="object-cover object-top" />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
