import Link from "next/link";
import { Check } from "lucide-react";
import { appLinks, routes, solutions } from "@/config/site";
import { plans } from "@/content/product";
import { CtaBand, Faq, JsonLd, PageHero } from "@/components/sections";
import { MinutesCalculator } from "@/components/minutes-calculator";
import { AddonModules } from "@/components/solutions";
import { Icon } from "@/components/icon";
import { Reveal } from "@/components/reveal";
import { ButtonLink, SectionHeading } from "@/components/ui";
import { breadcrumbSchema, faqSchema, pageMetadata, softwareSchema } from "@/lib/seo";

const crumbs = [{ name: "Forside", path: "/" }, { name: "Priser", path: routes.pricing }];

export const metadata = pageMetadata({
  title: "Priser – enkle planer efter taletid",
  description: "Prøv Nordcall gratis i 7 dage. Vælg derefter Outbound 1.000 (500 kr./md.) eller Outbound 2.000 (800 kr./md.) efter, hvor meget taletid teamet bruger.",
  path: routes.pricing,
});

const priceFaqs = [
  { q: "Kan vi få et skriftligt tilbud?", a: "Ja. Kontakt os, så sender vi et tilbud med de aktuelle vilkår for jeres team." },
  { q: "Hvad sker der, når prøveperioden udløber?", a: "Prøveperioden giver 10 minutters taletid i 7 dage. Derefter vælger I en plan for at fortsætte med at ringe." },
  { q: "Koster det det samme for en freelancer og et bureau?", a: "Ja. Indtil videre er prisen den samme, uanset om I er én freelancer eller et bureau med flere sælgere." },
  { q: "Hvad hvis vi bruger mere end 2.000 minutter?", a: "Kontakt os for et tilbud, der passer til jeres teams størrelse og opkaldsvolumen." },
  { q: "Skal vi bruge et kreditkort for at prøve?", a: "Nej. Prøveperioden kræver ikke kreditkort." },
];

export default function PricingPage() {
  return (
    <>
      <JsonLd data={[breadcrumbSchema(crumbs), faqSchema(priceFaqs), softwareSchema]} />
      <PageHero eyebrow="Priser" crumbs={crumbs} actions={false}
        title={<>Enkle priser <span className="text-gradient">efter taletid</span></>}
        text="Samme pris, uanset om du er freelancer med én bruger eller et telemarketing-bureau med ansatte. Start gratis, og vælg derefter plan efter taletid.">
        <div className="mt-8 flex flex-wrap gap-3">
          {solutions.map((item) => (
            <Link key={item.href} href={item.href} className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-bold text-navy-900 shadow-card ring-1 ring-ink-100 transition hover:ring-electric-300">
              <Icon name={item.icon} className="h-4 w-4 text-electric-600" />{item.title}: samme pris
            </Link>
          ))}
        </div>
      </PageHero>

      <section className="-mt-10 pb-20 sm:pb-24">
        <div className="container grid gap-6 lg:grid-cols-3">
          {plans.map((plan, i) => (
            <Reveal key={plan.id} delay={i * 80} className="h-full">
              <article className={`relative flex h-full flex-col rounded-[2rem] p-8 ${plan.highlight ? "bg-navy-900 text-white shadow-glow ring-1 ring-electric-400/40" : "bg-white shadow-card ring-1 ring-ink-100"}`}>
                {plan.highlight && <span className="absolute -top-3 left-8 rounded-full bg-electric-500 px-3 py-1 text-xs font-bold text-white">Mest valgt</span>}
                <h2 className={`text-xl font-bold ${plan.highlight ? "!text-white" : ""}`}>{plan.name}</h2>
                <p className={`mt-2 ${plan.highlight ? "text-ink-300" : "text-ink-500"}`}>{plan.text}</p>
                <p className="mt-6 flex items-end gap-2"><span className="font-display text-5xl font-extrabold">{plan.price}</span><span className={plan.highlight ? "text-ink-300" : "text-ink-500"}>{plan.unit}</span></p>
                <p className={`text-sm ${plan.highlight ? "text-ink-300" : "text-ink-400"}`}>{plan.period} · {plan.minutes}</p>
                <ul className="mt-7 flex-1 space-y-3">
                  {plan.features.map((f) => (
                    <li key={f} className="flex gap-3"><Check className={`mt-0.5 h-5 w-5 shrink-0 ${plan.highlight ? "text-electric-300" : "text-electric-500"}`} aria-hidden />{f}</li>
                  ))}
                </ul>
                <div className="mt-8">
                  {plan.cta.app
                    ? <ButtonLink href={appLinks.tryIt} external variant="secondary" className="w-full justify-center">{plan.cta.label}</ButtonLink>
                    : <ButtonLink href={plan.id === "2000" ? routes.bookDemo : routes.quote} variant={plan.highlight ? "light" : "primary"} className="w-full justify-center" arrow>{plan.cta.label}</ButtonLink>}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <p className="container mt-8 text-center text-sm text-ink-400">Priserne er pr. team pr. måned. Større behov eller spørgsmål om vilkår? <Link className="font-semibold text-electric-600 hover:underline" href={routes.quote}>Få et tilbud</Link>.</p>
      </section>

      <section className="pb-20 sm:pb-24">
        <div className="container">
          <SectionHeading eyebrow="Tilkøbsmoduler" title="Udvid jeres plan" text="Modulerne kan tilkøbes til både freelancer- og bureauløsningen. De er under udvikling, og prisen oplyses ved lancering." />
          <div className="mt-12"><AddonModules /></div>
        </div>
      </section>

      <section className="bg-ink-50 py-20 sm:py-24">
        <div className="container">
          <SectionHeading eyebrow="Beregner" title="Hvor meget taletid har I brug for?" text="Et groft estimat ud fra jeres egne tal. Det er ikke et løfte om resultater – kun en hjælp til at vælge plan." />
          <div className="mt-12"><MinutesCalculator /></div>
        </div>
      </section>
      <Faq items={priceFaqs} title="Spørgsmål om priser" />
      <CtaBand />
    </>
  );
}
