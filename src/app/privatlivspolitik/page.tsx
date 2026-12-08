import Link from "next/link";
import { appLinks, routes, site } from "@/config/site";
import { PageHero } from "@/components/sections";
import { pageMetadata } from "@/lib/seo";

const crumbs = [{ name: "Forside", path: "/" }, { name: "Privatlivspolitik", path: routes.privacy }];

export const metadata = pageMetadata({
  title: "Privatlivspolitik",
  description: "Sådan behandler Magnora Outbound personoplysninger, når du bruger outbound.magnoramarketing.dk og kontaktformularerne.",
  path: routes.privacy,
});

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Privatliv" crumbs={crumbs} actions={false} title="Privatlivspolitik" text="Her kan du læse, hvilke oplysninger vi behandler, når du besøger outbound.magnoramarketing.dk og kontakter os." />
      <section className="py-16">
        <div className="container max-w-3xl prose-nc">
          <h2>Dataansvarlig</h2>
          <p>Magnora Outbound, {site.city}. Kontakt: <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
          <h2>Kontakt- og demoformularer</h2>
          <p>Når du udfylder en formular, behandler vi de oplysninger, du selv giver: navn, virksomhed, e-mail, eventuelt telefonnummer og din besked. Formålet er at besvare din henvendelse eller aftale en demo. Grundlaget er dit samtykke, som du giver ved at sætte flueben i formularen, og vores legitime interesse i at besvare henvendelser.</p>
          <p>Oplysningerne sendes som e-mail til vores indbakke via en ekstern e-mailtjeneste, som behandler dem som vores databehandler. Vi gemmer ikke formularens indhold i en database på hjemmesiden. Henvendelser slettes, når de ikke længere er relevante for dialogen.</p>
          <h2>Cookies og statistik</h2>
          <p>outbound.magnoramarketing.dk sætter ikke cookies til statistik eller markedsføring. Teknisk logning hos vores hostingudbyder kan forekomme for at drive og sikre siden.</p>
          <h2>Magnora Outbound-systemet</h2>
          <p>Når du logger ind i selve Magnora Outbound-systemet via <a href={appLinks.login} target="_blank" rel="noopener">Log ind</a>, foregår det i en separat løsning med sine egne vilkår for behandling af data.</p>
          <h2>Dine rettigheder</h2>
          <p>Du har ret til indsigt, berigtigelse, sletning, begrænsning og indsigelse samt til at trække dit samtykke tilbage. Skriv til <a href={`mailto:${site.email}`}>{site.email}</a>. Du kan klage til Datatilsynet på datatilsynet.dk.</p>
          <p>Har du spørgsmål, så <Link href={routes.contact}>kontakt os</Link>.</p>
        </div>
      </section>
    </>
  );
}
