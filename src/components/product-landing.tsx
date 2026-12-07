import Link from "next/link";
import type { ReactNode } from "react";
import { shots } from "@/content/product";
import { CtaBand, Faq, FeatureSpotlight, JsonLd, PageHero } from "@/components/sections";
import { Icon } from "@/components/icon";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/ui";
import { breadcrumbSchema, faqSchema } from "@/lib/seo";

export type ProductLandingProps = {
  path: string; name: string; eyebrow: string; title: ReactNode; text: string; shot: keyof typeof shots;
  points: { icon: string; title: string; text: string }[];
  spotlights: { eyebrow: string; title: string; text: string; bullets: string[]; shot: keyof typeof shots; link?: { href: string; label: string } }[];
  faqs: { q: string; a: string }[];
  related: { href: string; title: string; text: string }[];
  children?: ReactNode;
};

/** Shared layout for the product landing pages (Power Dialer, Lead Management, Outbound Calling). */
export function ProductLanding(props: ProductLandingProps) {
  const crumbs = [{ name: "Forside", path: "/" }, { name: props.name, path: props.path }];
  return (
    <>
      <JsonLd data={[breadcrumbSchema(crumbs), faqSchema(props.faqs)]} />
      <PageHero eyebrow={props.eyebrow} crumbs={crumbs} title={props.title} text={props.text} shot={props.shot} />

      <section className="py-20 sm:py-24">
        <div className="container grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {props.points.map((point, i) => (
            <Reveal key={point.title} delay={i * 70} className="h-full">
              <div className="card h-full p-6">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-electric-50 text-electric-600 ring-1 ring-electric-100"><Icon name={point.icon} className="h-5 w-5" /></span>
                <h2 className="mt-5 text-lg font-bold">{point.title}</h2>
                <p className="mt-2 leading-relaxed text-ink-500">{point.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-ink-50 py-20 sm:py-28">
        <div className="container space-y-24 sm:space-y-32">
          {props.spotlights.map((s, i) => <FeatureSpotlight key={s.title} {...s} reverse={i % 2 === 1} />)}
        </div>
      </section>

      {props.children}

      <Faq items={props.faqs} />

      <section className="pb-4">
        <div className="container">
          <SectionHeading eyebrow="Læs videre" title="Relateret" />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {props.related.map((item) => (
              <Link key={item.href} href={item.href} className="card card-hover p-7">
                <h3 className="text-lg font-bold">{item.title} →</h3>
                <p className="mt-2 text-ink-500">{item.text}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
