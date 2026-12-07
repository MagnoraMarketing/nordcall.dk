import { appLinks, routes } from "@/config/site";
import { CtaBand, Faq, FeatureSpotlight, JsonLd, PageHero } from "@/components/sections";
import { AddonModules, LinkedInModuleBand, PartnerAppSection } from "@/components/solutions";
import { Icon } from "@/components/icon";
import { PriceCalculator } from "@/components/price-calculator";
import { Reveal } from "@/components/reveal";
import { ButtonLink, SectionHeading, StatusBadge } from "@/components/ui";
import { PresentationVideo } from "@/components/presentation-video";
import { breadcrumbSchema, faqSchema, pageMetadata } from "@/lib/seo";

const crumbs = [{ name: "Forside", path: "/" }, { name: "Solo / freelancer", path: routes.freelancer }];

export const metadata = pageMetadata({
  title: "Magnora Outbound til freelancere – plug and play outbound dialer",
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
  { q: "Kan jeg bruge Magnora Outbound alene?", a: "Ja. Du opretter dit eget team og er selv administrator. Freelance starter fra 500 kr./md. med 1.000 minutter inkluderet. Ringer du meget, giver Freelance Professional 2.000 minutter – se prisen i prisberegneren." },
  { q: "Skal jeg installere noget?", a: "Nej. Du ringer direkte fra browseren med et headset." },
  { q: "Kan jeg arbejde for flere kunder?", a: "Ja. Opret en kampagne pr. kunde med eget nummer, bookinglink og partnerlogin." },
  { q: "Kan jeg fakturere mine kunder fra Magnora Outbound?", a: "Et tilkøbsmodul, der sender fakturaen direkte via dit eksisterende fakturasystem gennem en API-integration, er under udvikling. I dag kan du se dine møder, salg og forbrugte minutter i Magnora Outbound." },
  { q: "Skal jeg have et særskilt admin-login?", a: "Nej. Som freelancer er du både sælger og administrator i samme login – du skifter bare visning." },
];

export default function FreelancerPage() {
  return (
    <>
      <JsonLd data={[breadcrumbSchema(crumbs), faqSchema(faqs)]} />
      <PageHero eyebrow="Løsning · Solo / freelancer" crumbs={crumbs} shot="dialer" actions={false}
        title={<>Plug and play outbound – <span className="text-gradient">for dig, der arbejder alene</span></>}
        text="Ingen opsætning, ingen IT-afdeling. Du er både sælger og admin i samme login: opret en konto, importér kundens liste, og ring fra browseren samme dag. Kunden giver status og feedback i sælger-/partner-appen.">
        <div className="mt-9 flex flex-wrap gap-3">
          <ButtonLink href={appLinks.tryIt} size="lg" external>Prøv gratis i 7 dage</ButtonLink>
          <ButtonLink href={routes.bookDemo} size="lg" variant="secondary" arrow>Book en demo</ButtonLink>
        </div>
      </PageHero>

      <PresentationVideo video="freelance" primary="trial" title="Se hvordan du kommer i gang på 1½ minut"
        text="Fra ny konto til første møde: sæt din kunde op, ring fra browseren, og lad kunden følge med i partner-appen – vist i det rigtige system med fiktive demodata." />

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
          <FeatureSpotlight eyebrow="Ét login" title="Sælger og admin i samme login" text="Som freelancer har du altid admin-adgang. Opret kampagner, importér leads, tilknyt dine kunder som partnere og hold øje med abonnementet – og skift tilbage til sælgervisningen og ring." bullets={["Altid admin-adgang – intet ekstra login", "Opret kampagner og partnere selv", "Skift mellem admin- og sælgervisning"]} shot="adminHome" />
          <FeatureSpotlight reverse eyebrow="Din dag" title="Ét overblik – opkald, møder og mål" text="Dashboardet viser dagens opkald, samtaler, bookede møder og dit budget. Du ser med det samme, hvor du står." bullets={["Dagens tal og aktivitet", "Callbacks, der venter", "Mål og provision"]} shot="dashboard" />
          <FeatureSpotlight eyebrow="Power dialer" title="Ring mere, skriv mindre" text="Vælg kampagne og ring op med ét klik. Resultat, noter og callback gemmes, og næste lead står klar." bullets={["Opkald direkte i browseren", "Resultat med ét klik", "Callbacks på det rigtige tidspunkt"]} shot="call" link={{ href: routes.powerDialer, label: "Mere om power dialeren" }} />
          <FeatureSpotlight reverse eyebrow="Salg" title="Registrér møder og salg" text="Når du booker et møde eller lukker et salg, registrerer du det i Magnora Outbound – så har du og kunden samme tal." bullets={["Møder, salg og mersalg", "Kalenderfeed til kunden", "Overblik over forbrugte minutter"]} shot="budget" />
        </div>
      </section>

      <PartnerAppSection />

      <section className="py-20 sm:py-24">
        <div className="container">
          <div className="relative overflow-hidden rounded-[2.25rem] bg-gradient-to-br from-electric-50 via-white to-electric-100 p-8 ring-1 ring-electric-100 sm:p-14">
            <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
              <div>
                <StatusBadge status="addon" />
                <h2 className="mt-5 font-display text-3xl font-extrabold sm:text-4xl">Fakturér direkte via dit eget fakturasystem</h2>
                <p className="lead mt-4 !text-lg">Når mødet er holdt, og partneren har givet status i sælger-/partner-appen, sender du fakturaen via dit eksisterende fakturasystem gennem en API-integration – baseret på dine møder, salg og timer.</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <ButtonLink href="/kontakt?emne=timer" arrow>Skriv dig på ventelisten</ButtonLink>
                  <ButtonLink href={routes.pricing} variant="secondary">Se priser</ButtonLink>
                </div>
              </div>
              <ol className="space-y-3">
                {[["Book mødet", "I Magnora Outbound i dag"], ["Partneren giver status og feedback", "I Magnora Outbound i dag"], ["Møder og salg registreres", "I Magnora Outbound i dag"], ["Fakturaen sendes via dit fakturasystem (API)", "Tilkøb · lanceres snart"]].map(([t, n], i) => (
                  <li key={t} className="flex items-center gap-4 rounded-2xl bg-white p-4 shadow-card ring-1 ring-ink-100">
                    <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full text-sm font-bold ${i < 3 ? "bg-electric-500 text-white" : "bg-white text-electric-600 [border:1.5px_dashed_#8F9CFF]"}`}>{i + 1}</span>
                    <span><span className="block font-bold text-navy-900">{t}</span><span className={`text-xs font-bold uppercase tracking-wider ${i < 3 ? "text-emerald-600" : "text-electric-600"}`}>{n}</span></span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      <LinkedInModuleBand />

      <section className="py-20 sm:py-24">
        <div className="container">
          <SectionHeading eyebrow="Tilkøbsmoduler" title="Flere leads og nemmere fakturering" text="Begge moduler er under udvikling og kan tilkøbes ved lancering." />
          <div className="mt-12"><AddonModules /></div>
          <div className="mt-12 text-center"><ButtonLink href={`${routes.pricing}#freelance`} variant="secondary" arrow>Se freelance-priserne</ButtonLink></div>
        </div>
      </section>
      <section id="beregner" className="scroll-mt-24 bg-ink-50 py-20 sm:py-24">
        <div className="container">
          <SectionHeading eyebrow="Prisberegner" title="Beregn din pris som freelancer" text="Sammensæt løsningen og send forespørgslen – så vender vi tilbage med et konkret tilbud." />
          <div className="mx-auto mt-12 max-w-5xl"><PriceCalculator initialKind="solo" /></div>
        </div>
      </section>
      <Faq items={faqs} title="Spørgsmål fra freelancere" />
      <CtaBand title="Klar til at ringe i dag?" text="Prøv Magnora Outbound gratis i 7 dage, eller book en kort demo, så viser vi, hvordan du kommer i gang." />
    </>
  );
}
