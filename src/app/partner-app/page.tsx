import { appLinks, routes } from "@/config/site";
import { CtaBand, Faq, FeatureSpotlight, JsonLd, PageHero } from "@/components/sections";
import { ButtonLink } from "@/components/ui";
import { FeatureClip } from "@/components/presentation-video";
import { breadcrumbSchema, faqSchema, pageMetadata } from "@/lib/seo";

const crumbs = [{ name: "Forside", path: "/" }, { name: "Partner-app", path: routes.partnerApp }];

export const metadata = pageMetadata({
  title: "Partner-app – status og feedback efter hvert møde",
  description: "Magnora Outbounds partner-app giver jeres kunder og samarbejdspartnere eget login, hvor de ser bookede møder i en kalender og giver status og feedback efter mødet.",
  path: routes.partnerApp,
  keywords: ["mødefeedback", "partnerportal", "kundeportal mødebooking"],
});

const faqs = [
  { q: "Hvem bruger partner-appen?", a: "Jeres kunder eller samarbejdspartnere – dem, I booker møder for. De får deres eget login og ser kun deres egne møder." },
  { q: "Hvad sker der med feedbacken?", a: "Den gemmes på mødet i Magnora Outbound, så sælgeren og administratoren kan se den med det samme." },
  { q: "Kan partneren få møderne i sin egen kalender?", a: "Ja. Partneren kan abonnere på et kalenderfeed i Google Kalender, Outlook eller Apple Kalender." },
  { q: "Kan den bruges på mobilen?", a: "Ja. Partner-appen åbnes i browseren og fungerer på både mobil og computer." },
];

export default function PartnerAppPage() {
  return (
    <>
      <JsonLd data={[breadcrumbSchema(crumbs), faqSchema(faqs)]} />
      <PageHero eyebrow="Partner-app" crumbs={crumbs} shot="partnerPortal" actions={false}
        title={<>Kunden giver feedback – <span className="text-gradient">sælgeren lærer</span></>}
        text="Sælger-/partner-appen er jeres kunders og partneres eget login til Magnora Outbound. De ser alle bookede møder, og efter mødet giver de status og feedback, som sælgeren ser med det samme. Tilgængelig i dag for både bureauer og freelancere.">
        <div className="mt-9 flex flex-wrap gap-3">
          <ButtonLink href={routes.bookDemo} size="lg" arrow>Book en demo</ButtonLink>
          <ButtonLink href={appLinks.partnerPortal} size="lg" variant="secondary" external>Log ind som partner</ButtonLink>
        </div>
      </PageHero>
      <FeatureClip video="partner" tinted title="Se partner-appen på et halvt minut" text="Kunden ser sine møder og giver status efter hvert møde – og bureauet kan se, hvilke møder der mangler feedback. Vist med fiktive demodata." />
      <section className="py-20 sm:py-28">
        <div className="container space-y-24 sm:space-y-32">
          <FeatureSpotlight eyebrow="For partneren" title="Alle møder i en kalender" text="Partneren ser de møder, der er booket til dem, med tidspunkt, virksomhed og mødetype – og kan filtrere og abonnere på et kalenderfeed." bullets={["Kalender og liste over møder", "Kalenderfeed til egen kalender", "Kun egne møder er synlige"]} shot="partnerPortal" />
          <FeatureSpotlight reverse eyebrow="Efter mødet" title="Status og feedback med det samme" text="Når mødet er holdt, giver partneren en status og en kort note. Mangler et møde status efter 12 timer, markeres det tydeligt." bullets={["Status og note pr. møde", "Tydelig markering af manglende feedback", "Feedback lander hos sælgeren"]} shot="feedback" />
          <FeatureSpotlight eyebrow="For bureauet" title="Opret partnere og tilknyt kampagner" text="Administratoren opretter samarbejdspartnere, tilknytter kampagner og sender login. Sælgerne ser feedbacken på deres møder." bullets={["Samarbejdspartnere pr. kampagne", "Mødefeedback samlet ét sted", "Bedre møder over tid"]} shot="partners" />
        </div>
      </section>
      <Faq items={faqs} title="Spørgsmål om partner-appen" />
      <CtaBand />
    </>
  );
}
