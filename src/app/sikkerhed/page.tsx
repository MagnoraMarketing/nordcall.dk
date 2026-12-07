import Link from "next/link";
import { routes } from "@/config/site";
import { securityAreas, securityNote } from "@/content/security";
import { CtaBand, Faq, JsonLd, PageHero } from "@/components/sections";
import { Reveal } from "@/components/reveal";
import { SecurityCard } from "@/components/security";
import { SectionHeading } from "@/components/ui";
import { breadcrumbSchema, faqSchema, pageMetadata } from "@/lib/seo";

const crumbs = [{ name: "Forside", path: "/" }, { name: "Sikkerhed og GDPR", path: routes.security }];

export const metadata = pageMetadata({
  title: "Sikkerhed og GDPR – certificeret hosting og databehandling",
  description: "Magnora Outbound drives hos leverandører med SOC 2 Type II, ISO 27001 og GDPR-databehandleraftaler. Data er adskilt pr. team, og adgang styres efter rolle.",
  path: routes.security,
});

const faqs = [
  { q: "Er Magnora Outbound selv certificeret?", a: "Nej. Certificeringerne tilhører de leverandører, platformen drives hos: hosting, database og kodehåndtering. Selve platformen er bygget med adskilte data pr. team, rollebaseret adgang og logning af følsomme handlinger." },
  { q: "Hvem kan se vores leads og opkald?", a: "Kun brugere på jeres eget team. Sælgere ser de kampagner, de er tildelt, partnere ser kun deres egne møder, og administratorer ser hele teamet." },
  { q: "Optager I samtaler?", a: "Kun hvis jeres administrator slår optagelse til for en sælger. Sælgeren bekræfter, at kunden er informeret." },
  { q: "Hvad gør hjemmesiden med mine oplysninger?", a: "Hjemmesiden sætter ikke cookies til statistik eller markedsføring. Det, du skriver i en formular, bruges kun til at svare dig. Læs mere i privatlivspolitikken." },
];

export default function SecurityPage() {
  return (
    <>
      <JsonLd data={[breadcrumbSchema(crumbs), faqSchema(faqs)]} />
      <PageHero eyebrow="Sikkerhed og GDPR" crumbs={crumbs} actions={false}
        title={<>Jeres data i <span className="text-gradient">certificerede rammer</span></>}
        text="Magnora Outbound drives hos leverandører med anerkendte sikkerhedscertificeringer. I selve platformen er data adskilt pr. team, og adgang styres efter rolle." />

      <section className="py-20 sm:py-24">
        <div className="container">
          <SectionHeading eyebrow="Overblik" title="Fire lag, der beskytter jeres data" text="Hosting, database, kodehåndtering og GDPR i selve platformen – med vores egen vurdering af hvert område." />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {securityAreas.map((area, i) => <Reveal key={area.title} delay={(i % 2) * 70} className="h-full"><SecurityCard area={area} detailed /></Reveal>)}
          </div>
          <p className="mx-auto mt-8 max-w-3xl text-center text-sm text-ink-400">{securityNote}</p>
        </div>
      </section>

      <Faq items={faqs} title="Spørgsmål om sikkerhed" />
      <section className="pb-20">
        <p className="container max-w-3xl text-center text-ink-500">Læs også vores <Link href={routes.privacy} className="font-bold text-electric-600 hover:text-electric-700">privatlivspolitik</Link>, eller <Link href={routes.contact} className="font-bold text-electric-600 hover:text-electric-700">kontakt os</Link> med spørgsmål om databehandling.</p>
      </section>
      <CtaBand />
    </>
  );
}
