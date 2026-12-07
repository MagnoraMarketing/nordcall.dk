import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { routes } from "@/config/site";
import { industries } from "@/content/industries";
import { CtaBand, JsonLd, PageHero } from "@/components/sections";
import { Icon } from "@/components/icon";
import { Reveal } from "@/components/reveal";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

const crumbs = [{ name: "Forside", path: "/" }, { name: "Brancher", path: routes.industries }];

export const metadata = pageMetadata({
  title: "Brancher – Magnora Outbound til mødebooking, SaaS, energi og flere",
  description: "Se hvordan Magnora Outbound bruges af mødebooking-bureauer, SaaS-virksomheder, energi- og solcellefirmaer, rådgivere, forsikring og rekruttering.",
  path: routes.industries,
});

export default function IndustriesPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <PageHero eyebrow="Brancher" crumbs={crumbs}
        title={<>Til teams, der lever af <span className="text-gradient">den første samtale</span></>}
        text="Magnora Outbound bruges overalt, hvor B2B-salg starter med et opkald. Vælg jeres branche og se, hvordan systemet passer til jeres hverdag." />
      <section className="py-20 sm:py-24">
        <div className="container grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((industry, i) => (
            <Reveal key={industry.slug} delay={(i % 3) * 70} className="h-full">
              <Link href={`${routes.industries}/${industry.slug}`} className="card card-hover group flex h-full flex-col p-7">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-electric-50 text-electric-600 ring-1 ring-electric-100 transition group-hover:bg-electric-500 group-hover:text-white"><Icon name={industry.icon} className="h-[22px] w-[22px]" /></span>
                <h2 className="mt-6 text-xl font-bold">{industry.name}</h2>
                <p className="mt-2 flex-1 leading-relaxed text-ink-500">{industry.short}</p>
                <span className="mt-6 inline-flex items-center gap-2 font-bold text-electric-600">Læs mere <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden /></span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
