import { routes } from "@/config/site";
import { ProductLanding } from "@/components/product-landing";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Outbound calling – ring fra browseren med eget nummer",
  description: "Ring til B2B-leads direkte fra browseren med Magnora Outbound. Eget udgående nummer pr. kampagne, opkaldshistorik, callbacks og opfølgning i samme flow.",
  path: routes.outboundCalling,
  keywords: ["outbound calling", "outbound salg", "telemarketing", "opkald fra browseren"],
});

export default function OutboundCallingPage() {
  return (
    <ProductLanding
      path={routes.outboundCalling} name="Outbound Calling" eyebrow="Outbound Calling" shot="call"
      title={<>Ring direkte fra browseren – <span className="text-gradient">uden ekstra software</span></>}
      text="Magnora Outbound har sin egen indbyggede telefoni i browseren. Sælgeren tager headsettet på, logger ind og ringer – med kampagnens eget nummer og fuld historik."
      points={[
        { icon: "Globe", title: "WebRTC i browseren", text: "Chrome, Edge, Safari eller Firefox – intet at installere." },
        { icon: "Phone", title: "Eget nummer", text: "Hver kampagne kan ringe ud fra sit eget nummer." },
        { icon: "Activity", title: "Opkaldshistorik", text: "Status, resultat og varighed på alle opkald." },
        { icon: "Repeat", title: "Opfølgning", text: "Callbacks, møder og opfølgningsmail fra samtalen." },
      ]}
      spotlights={[
        { eyebrow: "Opkaldet", title: "Forbundet på sekunder", text: "Opkaldsskærmen viser status og timer og samler resultatknapper og noter, så samtalen kan afsluttes korrekt.", bullets: ["Live status og timer", "Tydelig besked, hvis et opkald afvises", "Mikrofontjek i indstillingerne"], shot: "call" },
        { eyebrow: "Historik", title: "Hvert opkald logget", text: "Opkaldshistorikken viser status, resultat og varighed, så både sælger og leder kan se aktiviteten.", bullets: ["Status, resultat og varighed pr. opkald", "Eksport til CSV", "Valgfri optagelse af opkald, hvis teamet slår det til"], shot: "history" },
        { eyebrow: "Numre", title: "Udgående numre pr. kampagne", text: "Administratoren tildeler udgående numre til kampagnerne, så kunden ser et nummer, der passer til henvendelsen.", bullets: ["Overblik over teamets numre", "Tildel nummer pr. kampagne", "Styres af administratoren"], shot: "numbers" },
      ]}
      faqs={[
        { q: "Hvilken telefoni bruger Magnora Outbound?", a: "Magnora Outbound har sin egen indbyggede telefoni. Opkaldene går direkte i browseren via WebRTC – I skal ikke have en separat telefoniudbyder." },
        { q: "Kan vi optage opkald?", a: "Optagelse er valgfri og kan slås til af teamet. Husk at informere kunderne, hvis I optager." },
        { q: "Virker det på mobilen?", a: "Magnora Outbound kan føjes til hjemmeskærmen som app til overblik. Selve opkaldsarbejdet er tænkt til computer med headset." },
      ]}
      related={[
        { href: routes.powerDialer, title: "Power Dialer", text: "Opkaldskøen, der lægger næste lead klar." },
        { href: "/blog/outbound-sales-guide", title: "Guide til outbound salg", text: "Struktur og ledelse af outbound-teams." },
        { href: routes.integrations, title: "Integrationer", text: "Telefoni, kalender, e-mail og import." },
      ]}
    />
  );
}
