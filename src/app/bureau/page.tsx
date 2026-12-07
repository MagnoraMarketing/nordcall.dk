import { routes } from "@/config/site";
import { CtaBand, Faq, FeatureSpotlight, JsonLd, PageHero } from "@/components/sections";
import { AddonModules, LinkedInModuleBand, PartnerAppSection } from "@/components/solutions";
import { Icon } from "@/components/icon";
import { Reveal } from "@/components/reveal";
import { ButtonLink, SectionHeading } from "@/components/ui";
import { breadcrumbSchema, faqSchema, pageMetadata } from "@/lib/seo";

const crumbs = [{ name: "Forside", path: "/" }, { name: "Telemarketing-bureau", path: routes.bureau }];

export const metadata = pageMetadata({
  title: "Nordcall til telemarketing-bureauer – kampagner, sælgere og kunder",
  description: "Styr kampagner, leads og sælgere på tværs af kunder. Tildel kampagner, følg resultater, få feedback fra kunderne i partner-appen, og godkend møder og salg.",
  path: routes.bureau,
  keywords: ["telemarketing bureau", "mødebooking bureau", "callcenter software", "kampagnestyring"],
});

const pillars = [
  { icon: "Users", title: "Kampagnetildeling", text: "Bestem, hvilke sælgere der arbejder på hvilke kampagner. Sælgeren ser kun det, der er tildelt." },
  { icon: "Building2", title: "Lead management", text: "Leadlister pr. kunde, faste statusser og filtre på by, branche, størrelse og sælger." },
  { icon: "Handshake", title: "Partner-app til kunderne", text: "Hver kunde ser sine møder og giver feedback, når mødet er holdt." },
  { icon: "BadgeCheck", title: "Salg og godkendelse", text: "Sælgerne registrerer møder, salg og mersalg. I godkender, før det tæller." },
];

const faqs = [
  { q: "Kan vi køre kampagner for flere kunder samtidig?", a: "Ja. Hver kunde kan have sine egne kampagner, leadlister, udgående nummer, bookinglink og partnerlogin." },
  { q: "Kan sælgerne se hinandens leads?", a: "Sælgere ser de kampagner, de er tildelt. Administratorer ser hele teamet og kan filtrere leads pr. sælger." },
  { q: "Hvordan ved kunden, hvad der er booket?", a: "Kunden logger ind i partner-appen og ser alle møder i en kalender. Efter mødet giver kunden status og feedback." },
  { q: "Kan vi fakturere kunderne ud fra Nordcall?", a: "I dag har I overblik over godkendte møder og salg pr. kampagne. Et tilkøbsmodul til timer og fakturering er under udvikling." },
];

export default function BureauPage() {
  return (
    <>
      <JsonLd data={[breadcrumbSchema(crumbs), faqSchema(faqs)]} />
      <PageHero eyebrow="Løsning · Telemarketing-bureau" crumbs={crumbs} shot="statistics"
        title={<>Styr alle kampagner og sælgere <span className="text-gradient">ét sted</span></>}
        text="Til bureauer og callcentre, der ringer for flere kunder. Tildel kampagner, hold styr på leads, se resultater pr. kampagne – og lad kunderne give feedback i deres egen partner-app." />

      <section className="py-20 sm:py-24">
        <div className="container grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 70} className="h-full">
              <div className="card h-full p-6">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-electric-50 text-electric-600 ring-1 ring-electric-100"><Icon name={p.icon} className="h-5 w-5" /></span>
                <h2 className="mt-5 text-lg font-bold">{p.title}</h2>
                <p className="mt-2 leading-relaxed text-ink-500">{p.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-ink-50 py-20 sm:py-28">
        <div className="container space-y-24 sm:space-y-32">
          <FeatureSpotlight eyebrow="Kampagnehåndtering" title="En kampagne pr. kunde – med sit eget setup" text="Hver kampagne samler leadlister, udgående nummer, bookinglink og opfølgningsmail. Tildel sælgerne, og de kan ringe med det samme." bullets={["Eget udgående nummer pr. kampagne", "Bookinglink og kalenderfeed pr. kampagne", "Tildel kampagner til de rigtige sælgere"]} shot="campaigns" />
          <FeatureSpotlight reverse eyebrow="Lead management" title="Overblik over tusindvis af leads" text="Importér lister fra kunderne, læg dem i kampagner og følg status på hver virksomhed. Filtrér på sælger, by, branche og størrelse." bullets={["Import fra CSV og Excel med kolonnematch", "11 faste leadstatusser", "Tildel leads til en bestemt sælger"]} shot="leads" link={{ href: routes.leadManagement, label: "Mere om lead management" }} />
          <FeatureSpotlight eyebrow="Team og resultater" title="Se hvem der leverer – og belønn det" text="Følg opkald, samtaler og møder pr. sælger og kampagne. Sæt budgetter og provision, og godkend møder og salg, før de tæller." bullets={["Teamoverblik pr. kampagne", "Budget og provision pr. sælger", "Godkendelse af møder, salg og mersalg"]} shot="earnings" />
          <FeatureSpotlight reverse eyebrow="Samarbejdspartnere" title="Kunderne som partnere – med eget login" text="Opret kunden som samarbejdspartner, tilknyt kampagnerne, og send et login til partner-appen." bullets={["Partnere tilknyttes kampagner", "Kunden ser kun sine egne møder", "Feedback lander hos sælgeren"]} shot="partners" />
        </div>
      </section>

      <PartnerAppSection />
      <LinkedInModuleBand />

      <section className="py-20 sm:py-24">
        <div className="container">
          <SectionHeading eyebrow="Tilkøbsmoduler" title="Udvid med flere leads og nem fakturering" text="Begge moduler er under udvikling og kan tilkøbes ved lancering." />
          <div className="mt-12"><AddonModules /></div>
          <div className="mt-12 text-center"><ButtonLink href={routes.pricing} variant="secondary" arrow>Se priser</ButtonLink></div>
        </div>
      </section>
      <Faq items={faqs} title="Spørgsmål fra bureauer" />
      <CtaBand title="Se Nordcall med jeres kampagner" />
    </>
  );
}
