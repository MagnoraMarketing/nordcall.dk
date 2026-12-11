import { routes } from "@/config/site";
import { CtaBand, Faq, FeatureSpotlight, JsonLd, PageHero } from "@/components/sections";
import { LinkedInFlow, LinkedInGoals } from "@/components/solutions";
import { kr, linkedinAgent } from "@/content/pricing";
import { Icon } from "@/components/icon";
import { Reveal } from "@/components/reveal";
import { ButtonLink, SectionHeading, StatusBadge } from "@/components/ui";
import { breadcrumbSchema, faqSchema, pageMetadata } from "@/lib/seo";

const crumbs = [{ name: "Forside", path: "/" }, { name: "LinkedIn Outreach", path: routes.linkedin }];

export const metadata = pageMetadata({
  title: "LinkedIn Outreach – en agent, der skaffer leads og booker møder",
  description: "Tilkøb til Magnora Outbound for 499 kr. pr. agent pr. måned: en LinkedIn-agent, der skriver med jeres målgruppe og lægger leads og møder direkte i en kampagne – til nye kunder, samarbejdspartnere eller mødebooking.",
  path: routes.linkedin,
  keywords: ["LinkedIn outreach", "LinkedIn agent", "LinkedIn leadgenerering", "LinkedIn mødebooking", "B2B leadgenerering", "outreach automatisering"],
});

const benefits = [
  { icon: "Zap", title: "Varme leads til dialeren", text: "Ring til folk, der allerede har accepteret jeres forbindelse eller svaret på en besked." },
  { icon: "LayoutGrid", title: "Direkte i jeres kampagne", text: "Leads lander i den kampagne og hos den sælger, I har tildelt – ingen eksport og import." },
  { icon: "CalendarClock", title: "Møder i kalenderen", text: "Ved mødebooking aftaler agenten tidspunktet og lægger mødet i sælgerens kalender." },
  { icon: "Building2", title: "Til bureau og freelancer", text: "Én agent pr. mål eller kunde. Tilføj og fjern agenter efter behov." },
];

const faqs = [
  { q: "Hvad koster LinkedIn Outreach?", a: `${kr(linkedinAgent.price)} pr. agent pr. måned ekskl. moms. Det kan tilkøbes på både freelance- og bureaupakkerne, og I kan have flere agenter – fx én til nye kunder og én til mødebooking.` },
  { q: "Hvad kan agenten bruges til?", a: "Tre mål: nye kunder, samarbejdspartnere og mødebooking. Ved nye kunder og samarbejdspartnere lander interesserede som leads i kampagnen, klar til opkald. Ved mødebooking aftaler agenten tidspunktet og lægger mødet i den tildelte sælgers kalender." },
  { q: "Hvad indstiller vi selv?", a: "Mål, målgruppe (titler, brancher, områder og virksomhedsstørrelse), kampagne og sælger, antal invitationer pr. dag og beskederne: invitation, første besked og opfølgninger med flettefelter som fornavn og firma." },
  { q: "Kan vi prøve det, før vi går live?", a: "Ja. Hver agent kan køres i testtilstand med fiktive personer og virksomheder, så I kan se samtaler, leads og møder i kampagnen, før der skrives til rigtige personer. Testagenter faktureres ikke." },
  { q: "Hvordan kommer vi i gang?", a: "Log ind i Magnora Outbound, åbn LinkedIn Outreach, og opret en agent. Har I spørgsmål, så book en demo, og vi gennemgår opsætningen med jer." },
];

export default function LinkedInPage() {
  return (
    <>
      <JsonLd data={[breadcrumbSchema(crumbs), faqSchema(faqs)]} />
      <PageHero eyebrow={`Tilkøb · ${kr(linkedinAgent.price)} pr. agent pr. måned`} crumbs={crumbs} actions={false}
        title={<>En LinkedIn-agent, der <span className="text-gradient">skaffer leads og booker møder</span></>}
        text="Sæt en agent op med et mål, en målgruppe og jeres beskeder. Agenten skriver med folk på LinkedIn – og hver interesseret lander som et lead i den kampagne, I har tildelt, eller som et møde direkte i sælgerens kalender.">
        <div className="mt-6"><StatusBadge status="addon-live" /></div>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href={routes.bookDemo} size="lg" arrow>Book en demo</ButtonLink>
          <ButtonLink href={routes.linkedinOrder} size="lg" variant="secondary">Bestil LinkedIn Outreach</ButtonLink>
        </div>
      </PageHero>

      <section className="py-20 sm:py-24">
        <div className="container">
          <SectionHeading eyebrow="Tre mål" title="Vælg, hvad agenten skal skaffe" text="Én agent arbejder mod ét mål. Opret flere agenter, hvis I vil det hele." />
          <LinkedInGoals />
          <div className="mt-20"><SectionHeading eyebrow="Sådan virker det" title="Syv trin fra målgruppe til registreret salg" text="Trin 1–4 er LinkedIn-agenten. Trin 5–7 er med i alle pakker." /></div>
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
      <CtaBand title="Få jeres første LinkedIn-agent i gang" text={`Book en demo, så viser vi agenten i jeres egen kampagne. ${kr(linkedinAgent.price)} pr. agent pr. måned.`} />
    </>
  );
}
