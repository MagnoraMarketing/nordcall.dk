import Link from "next/link";
import { appLinks, routes, site } from "@/config/site";
import { CtaBand, FeatureSpotlight, JsonLd, PageHero } from "@/components/sections";
import { Icon } from "@/components/icon";
import { Reveal } from "@/components/reveal";
import { ButtonLink, SectionHeading } from "@/components/ui";
import { PresentationVideo } from "@/components/presentation-video";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

const crumbs = [{ name: "Forside", path: "/" }, { name: "Om os", path: routes.about }];
const dev = site.developer;

export const metadata = pageMetadata({
  title: "Om os – bygget på 20 års salgserfaring",
  description: `Magnora Outbound er udviklet af ${dev.domain} og bygger på over 20 års egen salgserfaring kombineret med viden om CRM, virksomhedsstruktur og webudvikling.`,
  path: routes.about,
});

/** The four areas of experience the concept is built on. */
const foundations = [
  {
    icon: "PhoneCall", label: "20+ år", title: "Egen salgserfaring",
    text: "Telesalg, mødebooking og outsourcet salg på tværs af brancher. Vi kender kampen om den første samtale, fordi vi selv tager den.",
  },
  {
    icon: "Database", label: "CRM", title: "Struktur på leads",
    text: "Statusser, opfølgning, historik og callbacks bygget op, så intet lead falder mellem to stole – og så data kan bruges bagefter.",
  },
  {
    icon: "Building2", label: "Organisation", title: "Virksomhedsstruktur",
    text: "Roller, rettigheder og ansvar: admin, sælger og samarbejdspartner ser hver især det, de skal – i bureauet og hos freelanceren.",
  },
  {
    icon: "Laptop", label: "Web", title: "Webudvikling",
    text: "Et hurtigt, browserbaseret system uden installation – udviklet af de samme folk, der kender salgsarbejdet indefra.",
  },
];

/** Lessons from the sales floor and where they ended up in the product. */
const lessons = [
  { icon: "Zap", lesson: "Sælgere skal ringe – ikke administrere.", feature: "Power dialer med opkaldskø, resultatknapper og noter i ét flow.", href: routes.powerDialer },
  { icon: "Users", lesson: "Et bureau har mange kunder og mange sælgere.", feature: "Kampagner, tildeling af leads og brugerroller styret fra admin.", href: routes.bureau },
  { icon: "Handshake", lesson: "Et booket møde er kun værd noget, hvis det bliver holdt.", feature: "Partner-app, hvor samarbejdspartneren giver status og feedback efter mødet.", href: routes.partnerApp },
  { icon: "BadgeCheck", lesson: "Provision skal være gennemsigtig for begge parter.", feature: "Registrering af møder, salg og mersalg med godkendelse af indtjening.", href: routes.features },
  { icon: "Rocket", lesson: "En freelancer har ikke tid til opsætning.", feature: "Plug and play: sælger og admin i samme login.", href: routes.freelancer },
  { icon: "Target", lesson: "Det, der ikke måles, bliver ikke bedre.", feature: "Overblik over opkald, samtaler, møder og budget pr. sælger og kampagne.", href: routes.leadManagement },
];

const principles = [
  { icon: "Zap", title: "Fart i hverdagen", text: "Hvert klik, der ikke handler om kunden, er et klik for meget. Vi bygger til tempo." },
  { icon: "Users", title: "Til hele teamet", text: "Sælgere, ledere og samarbejdspartnere ser hver især det, der er relevant for dem." },
  { icon: "ShieldCheck", title: "Data i trygge rammer", text: "Hvert teams data er adskilt, og adgang styres efter rolle." },
  { icon: "Handshake", title: "Ærlighed om produktet", text: "Vi viser, hvad Magnora Outbound kan i dag – og markerer tydeligt, hvad der er på vej." },
];

const facts = [
  "Over 20 års erfaring – fra idéfase til gazelle",
  "Kontorer i Aarhus, Danmark og Valencia, Spanien",
  "Erfaring på tværs af brancher – fra tech og SaaS til energi og industri",
  "Salg, mødebooking, marketing, koncept og webudvikling",
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <PageHero eyebrow="Om os" crumbs={crumbs}
        title={<>Bygget af sælgere – <span className="text-gradient">til sælgere</span></>}
        text={`Magnora Outbound er udviklet af ${dev.domain}. Konceptet bygger på over 20 års egen salgserfaring kombineret med baggrundsviden inden for CRM, virksomhedsstruktur og webudvikling.`} />

      <section className="py-20 sm:py-28">
        <div className="container">
          <FeatureSpotlight eyebrow="Historien" title="Vi byggede det system, vi selv manglede"
            text={`Bag Magnora Outbound står ${dev.name} – et vækstbureau med speciale i B2B-telesalg, mødebooking og digitale løsninger. Erfaringen fra mange års salgsarbejde viste, at regneark, separate telefonsystemer og kalendere, der ikke taler sammen, koster tid og møder. Derfor samlede vi hele outbound-flowet ét sted – bygget ud fra, hvordan telemarketing faktisk foregår.`}
            bullets={["Udviklet ud fra praktisk erfaring med salgskampagner", "Til både telemarketing-bureauer og selvstændige sælgere", "Løbende forbedret ud fra erfaringer fra praksis"]}
            shot="dashboard" />
        </div>
      </section>

      <PresentationVideo video="historie" primary="trial" eyebrow="Se historien" title="Historien bag Magnora Outbound på 2 minutter"
        text="Over 20 års erfaring med mødebooking blev til et ringesystem med lav fast pris, nem lead-import, møder direkte i kundens kalender og et klart overblik for både solo-sælgere og bureauer. Vist i det rigtige system med fiktive demodata." />

      <section className="bg-ink-50 py-20 sm:py-24">
        <div className="container">
          <SectionHeading eyebrow="Fundamentet" title="Fire fagligheder i ét system" text="Et godt salgsværktøj kræver mere end en god telefon. Magnora Outbound er bygget på erfaring fra fire områder, der skal spille sammen." />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {foundations.map((f, i) => (
              <Reveal key={f.title} delay={i * 70} className="h-full">
                <div className="card h-full p-6">
                  <div className="flex items-center justify-between gap-3">
                    <span className="grid h-11 w-11 place-items-center rounded-2xl bg-electric-50 text-electric-600 ring-1 ring-electric-100"><Icon name={f.icon} className="h-5 w-5" /></span>
                    <span className="font-display text-xs font-extrabold uppercase tracking-wider text-electric-600">{f.label}</span>
                  </div>
                  <h3 className="mt-5 text-lg font-bold">{f.title}</h3>
                  <p className="mt-2 leading-relaxed text-ink-500">{f.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="container">
          <SectionHeading eyebrow="Fra erfaring til funktion" title="Hver funktion har en historie" text="Vi har ikke gættet os til, hvad et outbound-team har brug for. Her er nogle af de erfaringer, der blev til funktioner." />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {lessons.map((l, i) => (
              <Reveal key={l.lesson} delay={(i % 3) * 70} className="h-full">
                <Link href={l.href} className="card group flex h-full flex-col p-6 transition hover:-translate-y-0.5 hover:shadow-lift">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-navy-900 text-electric-300"><Icon name={l.icon} className="h-5 w-5" /></span>
                  <p className="mt-5 font-display text-lg font-bold leading-snug text-ink-900">“{l.lesson}”</p>
                  <p className="mt-3 flex-1 leading-relaxed text-ink-500">{l.feature}</p>
                  <span className="mt-5 text-sm font-bold text-electric-600 group-hover:text-electric-700">Se hvordan →</span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-20 sm:pb-28">
        <div className="container">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2.25rem] bg-navy-900 px-6 py-14 text-white sm:px-14">
              <div className="bg-grid-dark pointer-events-none absolute inset-0 opacity-60" aria-hidden />
              <div className="relative grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-center">
                <div>
                  <span className="eyebrow eyebrow-dark">Udviklet af</span>
                  <h2 className="mt-4 font-display text-3xl font-extrabold !text-white sm:text-4xl">{dev.domain}</h2>
                  <p className="mt-5 text-lg leading-relaxed text-ink-300">
                    {dev.name} er et resultatdrevet vækstbureau med speciale i B2B-telesalg, mødebooking, leadgenerering, webudvikling og AI-integration.
                    Den samme kombination af salgskraft og teknik ligger bag Magnora Outbound: et system, der er udviklet af folk, der selv har brugt årevis i telefonen.
                  </p>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <ButtonLink href={dev.aboutUrl} variant="light" external>Læs mere på {dev.domain}</ButtonLink>
                    <ButtonLink href={routes.contact} variant="outline-light" arrow>Kontakt os</ButtonLink>
                  </div>
                </div>
                <ul className="grid gap-3">
                  {facts.map((item) => (
                    <li key={item} className="flex gap-3 rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
                      <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-mint-500" aria-hidden />
                      <span className="text-ink-200">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-ink-50 py-20 sm:py-24">
        <div className="container">
          <SectionHeading eyebrow="Principper" title="Det styrer vi efter" />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {principles.map((p, i) => (
              <Reveal key={p.title} delay={i * 70} className="h-full">
                <div className="card h-full p-6">
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-electric-50 text-electric-600 ring-1 ring-electric-100"><Icon name={p.icon} className="h-5 w-5" /></span>
                  <h3 className="mt-5 text-lg font-bold">{p.title}</h3>
                  <p className="mt-2 leading-relaxed text-ink-500">{p.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container max-w-3xl text-center">
          <h2 className="h-section">Er du allerede kunde?</h2>
          <p className="lead mt-4">Log ind i Magnora Outbound-systemet, eller åbn partner-appen som samarbejdspartner.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ButtonLink href={appLinks.login} external>Log ind</ButtonLink>
            <ButtonLink href={appLinks.partnerPortal} variant="secondary" external>Partner-app</ButtonLink>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
