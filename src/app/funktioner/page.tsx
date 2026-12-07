import Link from "next/link";
import { featureGroups, shots } from "@/content/product";
import { routes } from "@/config/site";
import { CtaBand, FeatureCard, JsonLd, PageHero } from "@/components/sections";
import { BrowserFrame } from "@/components/browser-frame";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/ui";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

const crumbs = [{ name: "Forside", path: "/" }, { name: "Funktioner", path: routes.features }];
const groupShot: Record<string, keyof typeof shots> = { opkald: "dialer", leads: "leads", moeder: "meetings", ledelse: "statistics" };

export const metadata = pageMetadata({
  title: "Funktioner – power dialer, leads, møder og teamoverblik",
  description: "Se alle funktioner i Magnora Outbound: power dialer, opkald i browseren, lead management, import, callbacks, mødebooking, partnerportal, budget og teamstatistik.",
  path: routes.features,
  keywords: ["power dialer", "lead management", "telemarketing software", "mødebooking system"],
});

export default function FeaturesPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <PageHero eyebrow="Funktioner" crumbs={crumbs} title={<>Alt, hvad dit outbound-team bruger – <span className="text-gradient">i ét system</span></>}
        text="Magnora Outbound dækker hele vejen fra importeret leadliste til godkendt møde. Her er de funktioner, der findes i systemet i dag – vist med rigtige skærmbilleder og fiktive data." />

      <nav aria-label="Funktionsgrupper" className="sticky top-[72px] z-30 border-y border-ink-100 bg-white/90 backdrop-blur">
        <div className="container flex gap-2 overflow-x-auto py-3">
          {featureGroups.map((group) => (
            <a key={group.id} href={`#${group.id}`} className="whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold text-ink-600 ring-1 ring-ink-100 transition hover:bg-electric-50 hover:text-electric-700">{group.eyebrow}</a>
          ))}
        </div>
      </nav>

      {featureGroups.map((group, index) => (
        <section key={group.id} id={group.id} className={`scroll-mt-32 py-20 sm:py-24 ${index % 2 ? "bg-ink-50" : ""}`}>
          <div className="container">
            <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.2fr]">
              <SectionHeading align="left" eyebrow={group.eyebrow} title={group.title} text={group.text} />
              <Reveal><BrowserFrame src={shots[groupShot[group.id]].src} alt={shots[groupShot[group.id]].alt} sizes="(min-width: 1024px) 640px, 100vw" /></Reveal>
            </div>
            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {group.features.map((feature, i) => <FeatureCard key={feature.title} feature={feature} index={i} />)}
            </div>
          </div>
        </section>
      ))}

      <section className="py-16">
        <div className="container grid gap-6 md:grid-cols-3">
          {[
            { href: routes.powerDialer, title: "Power Dialer", text: "Sådan fungerer opkaldskøen i detaljer." },
            { href: routes.leadManagement, title: "Lead Management", text: "Kampagner, leadlister, status og import." },
            { href: routes.integrations, title: "Integrationer", text: "Telefoni, kalender, e-mail og data." },
          ].map((item) => (
            <Link key={item.href} href={item.href} className="card card-hover p-7">
              <h2 className="text-lg font-bold">{item.title} →</h2>
              <p className="mt-2 text-ink-500">{item.text}</p>
            </Link>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
