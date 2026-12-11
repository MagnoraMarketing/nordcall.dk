import Link from "next/link";
import { routes } from "@/config/site";
import { outreachSteps, OutreachFlow } from "@/components/outreach-flow";
import { CtaBand, FeatureSpotlight, JsonLd, PageHero } from "@/components/sections";
import { SectionHeading, StatusBadge } from "@/components/ui";
import { Reveal } from "@/components/reveal";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

const crumbs = [{ name: "Forside", path: "/" }, { name: "Outreach", path: routes.outreach }];

export const metadata = pageMetadata({
  title: "Outreach – fra første kontakt til lukket aftale",
  description: "Magnora Outbounds outreach-koncept i 7 trin: find leads, kontakt, registrér respons, ring op, registrér samtalen, planlæg opfølgning og følg salgsprocessen. Se hvad der findes i dag, og hvad der kommer.",
  path: routes.outreach,
  keywords: ["outreach", "salgsopfølgning", "B2B outreach", "LinkedIn outreach"],
});

export default function OutreachPage() {
  const live = outreachSteps.filter((s) => s.status === "live").length;
  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <PageHero eyebrow="Outreach" crumbs={crumbs}
        title={<>Ét flow fra første kontakt <span className="text-gradient">til lukket aftale</span></>}
        text="Visionen for Magnora Outbound er at samle al kontakt med et lead – opkald, beskeder og opfølgning – i ét flow. Her er de syv trin, og ærligt markeret, hvad der findes i dag, og hvad der er kommende muligheder." />

      <section className="relative overflow-hidden bg-navy-900 py-20 text-white sm:py-28">
        <div className="bg-grid-dark pointer-events-none absolute inset-0 opacity-60" aria-hidden />
        <div className="container relative">
          <SectionHeading dark eyebrow="Outreach-konceptet" title="Syv trin i ét system" text={`${live} af 7 trin er tilgængelige i Magnora Outbound i dag. Trin med stiplet ramme er kommende muligheder.`} />
          <div className="mt-14"><OutreachFlow dark /></div>
          <div className="mt-10 flex flex-wrap justify-center gap-3"><StatusBadge status="live" /><StatusBadge status="soon" /></div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="container space-y-24">
          <FeatureSpotlight eyebrow="Trin 1 · i dag" title="Find og organisér potentielle kunder" text="I dag importeres leads fra CSV eller Excel og fordeles i kampagner og leadlister. Søgning direkte i eksterne kanaler er en kommende mulighed." bullets={["Import med kolonnematch", "Kampagner og leadlister", "Status på hver virksomhed"]} shot="import" link={{ href: routes.leadManagement, label: "Læs om lead management" }} />
          <FeatureSpotlight reverse eyebrow="Trin 4-5 · i dag" title="Følg op med et opkald – og registrér samtalen" text="Power dialeren lægger næste lead klar. Resultat og noter gemmes på virksomheden, så historikken er samlet." bullets={["Opkald direkte fra browseren", "Resultat med ét klik", "Noter og historik på virksomheden"]} shot="call" link={{ href: routes.powerDialer, label: "Læs om power dialeren" }} />
          <FeatureSpotlight eyebrow="Trin 6-7 · i dag" title="Planlæg opfølgning og følg processen" text="Callbacks, møder og opfølgningsmails planlægges fra samtalen. Partnerfeedback, mål og godkendt indtjening viser, hvor salget står." bullets={["Callbacks til tiden", "Møder med partnerfeedback", "Budget, mål og indtjening"]} shot="meetings" />
        </div>
      </section>

      <section className="bg-ink-50 py-20 sm:py-24">
        <div className="container max-w-3xl">
          <Reveal>
            <div className="card p-8 sm:p-10">
              <StatusBadge status="addon-live" />
              <h2 className="mt-4 text-2xl font-extrabold">Om LinkedIn og andre kanaler</h2>
              <p className="mt-4 leading-relaxed text-ink-500">Kontakt via LinkedIn (trin 2 og 3) klares af tilkøbet LinkedIn Outreach: en agent skriver med jeres målgruppe, og interesserede svar lander som leads i kampagnen med hele samtalen. Andre kanaler er kommende muligheder; indtil da kan sælgerne skrive noter på virksomheden om kontakt, der er sket andre steder.</p>
              <p className="mt-4 leading-relaxed text-ink-500"><Link href={routes.linkedin} className="font-semibold text-electric-600 hover:underline">Læs om LinkedIn Outreach</Link>, eller <Link href={routes.contact} className="font-semibold text-electric-600 hover:underline">skriv til os</Link> med ønsker til andre kanaler.</p>
            </div>
          </Reveal>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
