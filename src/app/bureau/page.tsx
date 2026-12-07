import { routes } from "@/config/site";
import { CtaBand, Faq, FeatureSpotlight, JsonLd, PageHero } from "@/components/sections";
import { AddonModules, LinkedInModuleBand, PartnerAppSection } from "@/components/solutions";
import { Icon } from "@/components/icon";
import { PriceCalculator } from "@/components/price-calculator";
import { FeatureClip, PresentationVideo } from "@/components/presentation-video";
import { Reveal } from "@/components/reveal";
import { ButtonLink, SectionHeading } from "@/components/ui";
import { breadcrumbSchema, faqSchema, pageMetadata } from "@/lib/seo";

const crumbs = [{ name: "Forside", path: "/" }, { name: "Telemarketing-bureau", path: routes.bureau }];

export const metadata = pageMetadata({
  title: "Magnora Outbound til telemarketing-bureauer – kampagner, sælgere og kunder",
  description: "Styr kampagner, leads og sælgere på tværs af kunder. Tildel kampagner, følg resultater, få feedback fra kunderne i partner-appen, og godkend møder og salg.",
  path: routes.bureau,
  keywords: ["telemarketing bureau", "mødebooking bureau", "callcenter software", "kampagnestyring"],
});

const pillars = [
  { icon: "KeyRound", title: "Admin-login", text: "Log ind som admin, og opret brugere, kampagner og partnere. Sælgerne får deres eget login." },
  { icon: "Users", title: "Kampagnetildeling", text: "Bestem, hvilke sælgere der arbejder på hvilke kampagner. Sælgeren ser kun det, der er tildelt." },
  { icon: "Building2", title: "Lead management", text: "Leadlister pr. kunde, faste statusser og filtre på by, branche, størrelse og sælger." },
  { icon: "Handshake", title: "Partner-app til kunderne", text: "Hver kunde ser sine møder og giver feedback, når mødet er holdt." },
  { icon: "BadgeCheck", title: "Salg og godkendelse", text: "Sælgerne registrerer møder, salg og mersalg. I godkender, før det tæller." },
];

const faqs = [
  { q: "Kan vi køre kampagner for flere kunder samtidig?", a: "Ja. Hver kunde kan have sine egne kampagner, leadlister, udgående nummer, bookinglink og partnerlogin." },
  { q: "Kan sælgerne se hinandens leads?", a: "Sælgere ser de kampagner, de er tildelt. Administratorer ser hele teamet og kan filtrere leads pr. sælger." },
  { q: "Hvordan ved kunden, hvad der er booket?", a: "Kunden logger ind i partner-appen og ser alle møder i en kalender. Efter mødet giver kunden status og feedback." },
  { q: "Kan vi fakturere kunderne ud fra Magnora Outbound?", a: "I dag har I overblik over godkendte møder og salg pr. kampagne. Et tilkøbsmodul, der sender fakturaen via jeres eksisterende fakturasystem gennem en API-integration, er under udvikling." },
  { q: "Hvem opretter brugere og kampagner?", a: "Administratoren logger ind i admin og opretter brugere, kampagner, samarbejdspartnere og numre. Bureaupakken afregnes pr. bruger, så I kan tilføje og fjerne brugere efter behov." },
];

export default function BureauPage() {
  return (
    <>
      <JsonLd data={[breadcrumbSchema(crumbs), faqSchema(faqs)]} />
      <PageHero eyebrow="Løsning · Telemarketing-bureau" crumbs={crumbs} shot="statistics"
        title={<>Styr alle kampagner og sælgere <span className="text-gradient">ét sted</span></>}
        text="Til bureauer og callcentre, der ringer for flere kunder. Log ind som admin, opret brugere og kampagner, tildel leads, se resultater pr. kampagne – og lad kunderne give status og feedback i partner-appen." />

      <PresentationVideo video="bureau" primary="demo" title="Se hele bureauløsningen på 1½ minut"
        text="Brugere, kampagner, sælgere, partner-app, godkendelse og spil i teamet – vist i det rigtige system med fiktive demodata." />

      <section className="py-20 sm:py-24">
        <div className="container grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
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
          <FeatureSpotlight eyebrow="Admin" title="Log ind som admin – opret brugere og kampagner" text="Administratoren styrer det hele fra ét sted: invitér sælgere, opret kampagner og partnere, tildel numre og se, om alt er klar til at ringe." bullets={["Invitér og fjern brugere efter behov", "Opret kampagner og samarbejdspartnere", "Systemtjek: er kampagner, leads og numre klar?"]} shot="team" />
          <FeatureSpotlight reverse eyebrow="Kampagnehåndtering" title="En kampagne pr. kunde – med sit eget setup" text="Hver kampagne samler leadlister, udgående nummer, bookinglink og opfølgningsmail. Tildel sælgerne, og de kan ringe med det samme." bullets={["Eget udgående nummer pr. kampagne", "Bookinglink og kalenderfeed pr. kampagne", "Tildel kampagner til de rigtige sælgere"]} shot="campaigns" />
          <FeatureSpotlight eyebrow="Lead management" title="Overblik over tusindvis af leads" text="Importér lister fra kunderne, læg dem i kampagner og følg status på hver virksomhed. Filtrér på sælger, by, branche og størrelse." bullets={["Import fra CSV og Excel med kolonnematch", "11 faste leadstatusser", "Tildel leads til en bestemt sælger"]} shot="leads" link={{ href: routes.leadManagement, label: "Mere om lead management" }} />
          <FeatureSpotlight reverse eyebrow="Team og resultater" title="Se hvem der leverer – og belønn det" text="Følg opkald, samtaler og møder pr. sælger og kampagne. Sæt budgetter og provision, og godkend møder og salg, før de tæller." bullets={["Teamoverblik pr. kampagne", "Budget og provision pr. sælger", "Godkendelse af møder, salg og mersalg"]} shot="earnings" />
          <FeatureSpotlight reverse eyebrow="Spil og konkurrence" title="Konkurrence i teamet – med spil" text="To spil gør resultaterne synlige og pauserne sjovere. Sælgerne dyster med kollegaerne i deres eget team." bullets={["Magnora Empire: tjen virtuelle kroner på møder og godkendte salg, og byg din virksomhed", "WhoIsTheBest: Snake med teamets rangliste – i dag, 7 dage og altid", "Magnora Market: handl virtuelle bygninger med kollegaerne, når markedet er låst op"]} shot="games" />
          <FeatureSpotlight eyebrow="Samarbejdspartnere" title="Kunderne som partnere – med eget login" text="Opret kunden som samarbejdspartner, tilknyt kampagnerne, og send et login til partner-appen." bullets={["Partnere tilknyttes kampagner", "Kunden ser kun sine egne møder", "Feedback lander hos sælgeren"]} shot="partners" />
        </div>
      </section>
      <FeatureClip video="spil" eyebrow="Spil og konkurrence" title="Se spillene i aktion" text="Magnora Empire og WhoIsTheBest: sælgerne tjener virtuelle kroner på møder og godkendte salg og dyster om førstepladsen på teamets rangliste – med kollegaerne i deres eget team." />

      <PartnerAppSection />
      <LinkedInModuleBand />

      <section className="py-20 sm:py-24">
        <div className="container">
          <SectionHeading eyebrow="Tilkøbsmoduler" title="Udvid med flere leads og nem fakturering" text="Begge moduler er under udvikling og kan tilkøbes ved lancering." />
          <div className="mt-12"><AddonModules /></div>
          <div className="mt-12 text-center"><ButtonLink href={`${routes.pricing}#bureau`} variant="secondary" arrow>Se bureaupriser – fra 500 kr. pr. bruger</ButtonLink></div>
        </div>
      </section>
      <section id="beregner" className="scroll-mt-24 bg-ink-50 py-20 sm:py-24">
        <div className="container">
          <SectionHeading eyebrow="Prisberegner" title="Beregn prisen for jeres bureau" text="Sammensæt løsningen og send forespørgslen – så vender vi tilbage med et konkret tilbud." />
          <div className="mx-auto mt-12 max-w-5xl"><PriceCalculator initialKind="bureau" /></div>
        </div>
      </section>
      <Faq items={faqs} title="Spørgsmål fra bureauer" />
      <CtaBand title="Se Magnora Outbound med jeres kampagner" />
    </>
  );
}
