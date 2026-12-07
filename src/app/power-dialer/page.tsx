import { routes } from "@/config/site";
import { ProductLanding } from "@/components/product-landing";
import { pageMetadata } from "@/lib/seo";
import { FeatureClip } from "@/components/presentation-video";

export const metadata = pageMetadata({
  title: "Power dialer – ring flere samtaler fra browseren",
  description: "Magnora Outbounds power dialer lægger næste lead klar med alle oplysninger, så sælgeren ringer op med ét klik, gemmer resultatet og går videre. Ingen installation.",
  path: routes.powerDialer,
  keywords: ["power dialer", "outbound dialer", "telemarketing software", "dialer til salg"],
});

export default function PowerDialerPage() {
  return (
    <ProductLanding
      path={routes.powerDialer} name="Power Dialer" eyebrow="Power Dialer" shot="dialer"
      title={<>En power dialer, der holder <span className="text-gradient">tempoet oppe</span></>}
      text="Sælgeren vælger kampagne og leadliste – og så står næste virksomhed klar med kontaktperson, branche, noter og tidligere kontakt. Ring op, vælg resultat, og gå videre."
      points={[
        { icon: "Zap", title: "Næste lead klar", text: "Køen henter automatisk næste virksomhed, så ingen tid går med at lede." },
        { icon: "Headphones", title: "Ring i browseren", text: "Opkald via WebRTC med headset – intet at installere." },
        { icon: "ListChecks", title: "Resultat med ét klik", text: "Ikke interesseret, callback, møde booket og flere resultater direkte i opkaldet." },
        { icon: "CalendarClock", title: "Callbacks først", text: "Opfølgninger, der er forfaldne, kommer frem på det rigtige tidspunkt." },
      ]}
      spotlights={[
        { eyebrow: "Opkaldskø", title: "Alt om virksomheden, før du ringer", text: "Dialeren viser kontaktperson, telefonnummer, branche, antal ansatte, by og tidligere noter, så samtalen starter godt.", bullets: ["Vælg kampagne og leadliste", "Spring over eller ring op med ét klik", "Se tidligere opkald og noter på virksomheden"], shot: "dialer" },
        { eyebrow: "Under samtalen", title: "Live status, timer og noter", text: "Når opkaldet er forbundet, ser sælgeren timeren og kan skrive noter. Resultatet vælges, mens kunden stadig er i tankerne.", bullets: ["Tydelig status: ringer, forbundet, afsluttet", "Book møde eller planlæg callback fra samtalen", "Send opfølgningsmail fra kampagnens skabelon"], shot: "call", link: { href: routes.outboundCalling, label: "Læs om outbound calling" } },
        { eyebrow: "Manuelle opkald", title: "Dialpad, når du skal ringe til et bestemt nummer", text: "Ud over køen kan sælgeren ringe manuelt fra dialpad'en med kampagnens udgående nummer.", bullets: ["Ring til et vilkårligt nummer", "Samme browseropkald som i køen", "Opkaldet logges i historikken"], shot: "dialpad" },
      ]}
      faqs={[
        { q: "Hvad er forskellen på en power dialer og en predictive dialer?", a: "En power dialer ringer ét lead op ad gangen, når sælgeren er klar. En predictive dialer ringer flere numre samtidig og risikerer, at kunden møder stilhed. Magnora Outbound er en power dialer – sælgeren har altid kontrollen." },
        { q: "Kræver dialeren særligt udstyr?", a: "Nej. Et headset og en moderne browser som Chrome, Edge, Safari eller Firefox er nok." },
        { q: "Kan vi bruge vores eget nummer?", a: "Hver kampagne kan have sit eget udgående nummer, som administratoren tildeler i systemet." },
      ]}
      related={[
        { href: routes.leadManagement, title: "Lead Management", text: "Sådan holder Magnora Outbound styr på leads og status." },
        { href: "/blog/hvad-er-en-power-dialer", title: "Hvad er en power dialer?", text: "Guide til power dialere og hvornår de giver mening." },
        { href: routes.demo, title: "Produktdemo", text: "Prøv dialeren i den interaktive demo." },
      ]}
    >
      <FeatureClip video="dialer" title="Se dialeren i brug" text="På et halvt minut: sælgeren ringer fra browseren, næste lead står klar, og noter, resultater og callbacks gemmes, mens der arbejdes. Vist i det rigtige system med fiktive demodata." />
    </ProductLanding>
  );
}
