import { appLinks, routes, site } from "@/config/site";
import { CtaBand, FeatureSpotlight, JsonLd, PageHero } from "@/components/sections";
import { Icon } from "@/components/icon";
import { Reveal } from "@/components/reveal";
import { ButtonLink, SectionHeading } from "@/components/ui";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

const crumbs = [{ name: "Forside", path: "/" }, { name: "Om Nordcall", path: routes.about }];

export const metadata = pageMetadata({
  title: "Om Nordcall – dansk salgsplatform til outbound-teams",
  description: "Nordcall er en dansk salgsplatform fra København, bygget til teams, der lever af den første samtale. Læs om vores tilgang og principper.",
  path: routes.about,
});

const principles = [
  { icon: "Zap", title: "Fart i hverdagen", text: "Hvert klik, der ikke handler om kunden, er et klik for meget. Vi bygger til tempo." },
  { icon: "Users", title: "Til hele teamet", text: "Sælgere, ledere og samarbejdspartnere ser hver især det, der er relevant for dem." },
  { icon: "ShieldCheck", title: "Data i trygge rammer", text: "Hvert teams data er adskilt, og adgang styres efter rolle." },
  { icon: "Handshake", title: "Ærlighed om produktet", text: "Vi viser, hvad Nordcall kan i dag – og markerer tydeligt, hvad der er på vej." },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <PageHero eyebrow="Om Nordcall" crumbs={crumbs}
        title={<>Bygget til teams, der <span className="text-gradient">lever af samtaler</span></>}
        text={`Nordcall er en dansk salgsplatform fra ${site.city}. Vi samler det, et outbound-team bruger hver dag – opkald, leads, opfølgning, møder og mål – i ét system, der føles let at arbejde i.`} />
      <section className="py-20 sm:py-28">
        <div className="container">
          <FeatureSpotlight eyebrow="Hvorfor Nordcall" title="Færre værktøjer. Flere samtaler." text="Mange salgsteams jonglerer med regneark, telefoner, kalendere og noter i hver sin app. Nordcall er bygget for at samle det flow, så sælgeren kan fokusere på kunden, og lederen kan se, hvad der virker." bullets={["Ring direkte fra browseren", "Hver samtale ender med et næste skridt", "Ledelse med tal, man kan stole på"]} shot="dashboard" />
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
          <p className="lead mt-4">Log ind i Nordcall-systemet, eller åbn partnerportalen som samarbejdspartner.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ButtonLink href={appLinks.login} external>Log ind</ButtonLink>
            <ButtonLink href={appLinks.partnerPortal} variant="secondary" external>Partnerportal</ButtonLink>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
