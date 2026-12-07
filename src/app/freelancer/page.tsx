import { appLinks, routes } from "@/config/site";
import { CtaBand, Faq, FeatureSpotlight, JsonLd, PageHero } from "@/components/sections";
import { AddonModules, LinkedInModuleBand, PartnerAppSection } from "@/components/solutions";
import { Icon } from "@/components/icon";
import { Reveal } from "@/components/reveal";
import { ButtonLink, SectionHeading } from "@/components/ui";
import { breadcrumbSchema, faqSchema, pageMetadata } from "@/lib/seo";

const crumbs = [{ name: "Forside", path: "/" }, { name: "Solo / freelancer", path: routes.freelancer }];

export const metadata = pageMetadata({
  title: "Nordcall til freelancere – plug and play outbound dialer",
  description: "Arbejder du alene som mødebooker eller telemarketing-freelancer? Opret en konto, importér en liste og ring fra browseren samme dag. Kunden giver feedback i partner-appen.",
  path: routes.freelancer,
  keywords: ["freelance mødebooker", "telemarketing freelancer", "dialer til freelancere", "power dialer"],
});

const steps = [
  { icon: "UserPlus", title: "Opret konto", text: "Opret dit eget team på få minutter – prøv 7 dage gratis uden kreditkort." },
  { icon: "FileSpreadsheet", title: "Importér din liste", text: "Upload kundens CSV- eller Excel-fil, og læg den i en kampagne." },
  { icon: "PhoneCall", title: "Ring fra browseren", text: "Tag headsettet på og ring. Næste lead står altid klar." },
  { icon: "CalendarCheck", title: "Book og få feedback", text: "Book mødet i kundens kalender. Kunden giver feedback i partner-appen." },
];

const faqs = [
  { q: "Kan jeg bruge Nordcall alene?", a: "Ja. Du opretter dit eget team og er selv administrator. Prisen er den samme som for et bureau." },
  { q: "Skal jeg installere noget?", a: "Nej. Du ringer direkte fra browseren med et headset." },
  { q: "Kan jeg arbejde for flere kunder?", a: "Ja. Opret en kampagne pr. kunde med eget nummer, bookinglink og partnerlogin." },
  { q: "Kan jeg registrere mine timer til fakturering?", a: "Et tilkøbsmodul til timer og fakturering er under udvikling. I dag kan du se dine møder, salg og forbrugte minutter i Nordcall." },
];

export default function FreelancerPage() {
  return (
    <>
      <JsonLd data={[breadcrumbSchema(crumbs), faqSchema(faqs)]} />
      <PageHero eyebrow="Løsning · Solo / freelancer" crumbs={crumbs} shot="dialer" actions={false}
        title={<>Plug and play outbound – <span className="text-gradient">for dig, der arbejder alene</span></>}
        text="Ingen opsætning, ingen IT-afdeling. Opret en konto, importér kundens liste, og ring fra browseren samme dag. Nordcall holder styr på leads, callbacks og møder for dig.">
        <div className="mt-9 flex flex-wrap gap-3">
          <ButtonLink href={appLinks.tryIt} size="lg" external>Prøv gratis i 7 dage</ButtonLink>
          <ButtonLink href={routes.bookDemo} size="lg" variant="secondary" arrow>Book en demo</ButtonLink>
        </div>
      </PageHero>

      <section className="py-20 sm:py-24">
        <div className="container">
          <SectionHeading eyebrow="Kom i gang" title="Fire trin fra konto til første møde" />
          <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 80} className="h-full">
                <div className="card h-full p-6">
                  <div className="flex items-center justify-between">
                    <span className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-electric-400 to-electric-600 text-white"><Icon name={s.icon} className="h-5 w-5" /></span>
                    <span className="font-display text-3xl font-extrabold text-ink-100">{i + 1}</span>
                  </div>
                  <h2 className="mt-5 text-lg font-bold">{s.title}</h2>
                  <p className="mt-2 leading-relaxed text-ink-500">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-ink-50 py-20 sm:py-28">
        <div className="container space-y-24 sm:space-y-32">
          <FeatureSpotlight eyebrow="Din dag" title="Ét overblik – opkald, møder og mål" text="Dashboardet viser dagens opkald, samtaler, bookede møder og dit budget. Du ser med det samme, hvor du står." bullets={["Dagens tal og aktivitet", "Callbacks, der venter", "Mål og provision"]} shot="dashboard" />
          <FeatureSpotlight reverse eyebrow="Power dialer" title="Ring mere, skriv mindre" text="Vælg kampagne og ring op med ét klik. Resultat, noter og callback gemmes, og næste lead står klar." bullets={["Opkald direkte i browseren", "Resultat med ét klik", "Callbacks på det rigtige tidspunkt"]} shot="call" link={{ href: routes.powerDialer, label: "Mere om power dialeren" }} />
          <FeatureSpotlight eyebrow="Salg" title="Registrér møder og salg" text="Når du booker et møde eller lukker et salg, registrerer du det i Nordcall – så har du og kunden samme tal." bullets={["Møder, salg og mersalg", "Kalenderfeed til kunden", "Overblik over forbrugte minutter"]} shot="budget" />
        </div>
      </section>

      <PartnerAppSection />
      <LinkedInModuleBand />

      <section className="py-20 sm:py-24">
        <div className="container">
          <SectionHeading eyebrow="Tilkøbsmoduler" title="Flere leads og nemmere fakturering" text="Begge moduler er under udvikling og kan tilkøbes ved lancering." />
          <div className="mt-12"><AddonModules /></div>
          <div className="mt-12 text-center"><ButtonLink href={routes.pricing} variant="secondary" arrow>Se priser – samme pris som for bureauer</ButtonLink></div>
        </div>
      </section>
      <Faq items={faqs} title="Spørgsmål fra freelancere" />
      <CtaBand title="Klar til at ringe i dag?" text="Prøv Nordcall gratis i 7 dage, eller book en kort demo, så viser vi, hvordan du kommer i gang." />
    </>
  );
}
