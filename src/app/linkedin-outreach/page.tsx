import { routes } from "@/config/site";
import { CtaBand, Faq, FeatureSpotlight, JsonLd, PageHero } from "@/components/sections";
import { LinkedInFlow } from "@/components/solutions";
import { Icon } from "@/components/icon";
import { Reveal } from "@/components/reveal";
import { ButtonLink, SectionHeading, StatusBadge } from "@/components/ui";
import { breadcrumbSchema, faqSchema, pageMetadata } from "@/lib/seo";

const crumbs = [{ name: "Forside", path: "/" }, { name: "LinkedIn Outreach", path: routes.linkedin }];

export const metadata = pageMetadata({
  title: "LinkedIn Outreach-modul – leadgenerering direkte ind i jeres kampagner",
  description: "Tilkøbsmodul til Magnora Outbound: automatisk LinkedIn-outreach, hvor svar og bookinger bliver til en kampagne, I kan ringe op med power dialeren. Lanceres snart – skriv dig på ventelisten.",
  path: routes.linkedin,
  keywords: ["LinkedIn outreach", "LinkedIn leadgenerering", "B2B leadgenerering", "outreach automatisering"],
});

const benefits = [
  { icon: "Zap", title: "Varme leads til dialeren", text: "Ring til folk, der allerede har accepteret jeres forbindelse eller svaret på en besked." },
  { icon: "LayoutGrid", title: "Kampagne oprettes for jer", text: "Svar og bookinger lander som en kampagne i Magnora Outbound – ingen eksport og import." },
  { icon: "CalendarClock", title: "Ring op eller book", text: "Følg op med power dialeren, eller book mødet direkte i kalenderen." },
  { icon: "Building2", title: "Til bureau og freelancer", text: "Brug modulet for jeres egne kunder eller for jer selv." },
];

const faqs = [
  { q: "Er LinkedIn Outreach en del af Magnora Outbound i dag?", a: "Nej. Modulet er under udvikling og lanceres som et tilkøb. Skriv dig på ventelisten, så hører du fra os, når det er klar." },
  { q: "Hvad koster modulet?", a: "Prisen oplyses ved lancering. Det kan tilkøbes til både bureau- og freelancerløsningen." },
  { q: "Hvad kan jeg gøre i dag?", a: "I dag kan du importere leads fra CSV og Excel, ringe dem op med power dialeren, booke møder og få feedback i partner-appen." },
];

export default function LinkedInPage() {
  return (
    <>
      <JsonLd data={[breadcrumbSchema(crumbs), faqSchema(faqs)]} />
      <PageHero eyebrow="Tilkøbsmodul · LinkedIn Outreach" crumbs={crumbs} actions={false}
        title={<>Fra LinkedIn-forbindelse <span className="text-gradient">til booket møde</span></>}
        text="LinkedIn Outreach-modulet kontakter jeres målgruppe på LinkedIn, samler svar og bookinger og opretter dem som en kampagne i Magnora Outbound – så I kan ringe dem op eller booke mødet direkte i kalenderen.">
        <div className="mt-6"><StatusBadge status="addon" /></div>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href={routes.waitlist} size="lg" arrow>Skriv dig på ventelisten</ButtonLink>
          <ButtonLink href={routes.bookDemo} size="lg" variant="secondary">Book en demo af Magnora Outbound</ButtonLink>
        </div>
      </PageHero>

      <section className="py-20 sm:py-24">
        <div className="container">
          <SectionHeading eyebrow="Sådan kommer det til at virke" title="Syv trin fra målgruppe til registreret salg" text="Trin 1–4 er tilkøbsmodulet. Trin 5–7 findes i Magnora Outbound i dag." />
          <div className="mt-12"><LinkedInFlow /></div>
        </div>
      </section>

      <section className="bg-ink-50 py-20 sm:py-24">
        <div className="container grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((b, i) => (
            <Reveal key={b.title} delay={i * 70} className="h-full">
              <div className="card h-full p-6">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-electric-50 text-electric-600 ring-1 ring-electric-100"><Icon name={b.icon} className="h-5 w-5" /></span>
                <h2 className="mt-5 text-lg font-bold">{b.title}</h2>
                <p className="mt-2 leading-relaxed text-ink-500">{b.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="container space-y-24">
          <FeatureSpotlight eyebrow="I dag · kampagner" title="Leadsene lander i en kampagne, I kender" text="Kampagnen er den samme som jeres øvrige: eget udgående nummer, bookinglink og opfølgningsmail. Sælgerne ringer op med power dialeren." bullets={["Kampagner med eget nummer", "Bookinglink og kalenderfeed", "Opfølgningsmail fra skabelon"]} shot="campaigns" />
          <FeatureSpotlight reverse eyebrow="I dag · opkald" title="Ring op, mens interessen er varm" text="Power dialeren lægger næste lead klar med alle oplysninger. Resultat og noter gemmes med ét klik." bullets={["Opkald direkte i browseren", "Resultat og noter med ét klik", "Book mødet under samtalen"]} shot="call" link={{ href: routes.powerDialer, label: "Mere om power dialeren" }} />
        </div>
      </section>
      <Faq items={faqs} title="Spørgsmål om LinkedIn Outreach" />
      <CtaBand title="Vær med fra starten" text="Skriv dig på ventelisten til LinkedIn Outreach – eller book en demo af den Magnora Outbound-platform, modulet bygger på." />
    </>
  );
}
