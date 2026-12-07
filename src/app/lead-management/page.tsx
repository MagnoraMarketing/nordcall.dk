import { routes } from "@/config/site";
import { ProductLanding } from "@/components/product-landing";
import { pageMetadata } from "@/lib/seo";
import { FeatureClip } from "@/components/presentation-video";

export const metadata = pageMetadata({
  title: "Lead management – kampagner, leadlister og status",
  description: "Importér leads fra CSV og Excel, organisér dem i kampagner og leadlister, og følg status på hver virksomhed. Lead management bygget til outbound salg.",
  path: routes.leadManagement,
  keywords: ["lead management", "leadstyring", "B2B leads", "import af leads"],
});

export default function LeadManagementPage() {
  return (
    <ProductLanding
      path={routes.leadManagement} name="Lead Management" eyebrow="Lead Management" shot="leads"
      title={<>Hele pipelinen <span className="text-gradient">samlet ét sted</span></>}
      text="Kampagner, leadlister og status på hver virksomhed – så hele teamet ved, hvem der er ringet til, hvad der blev sagt, og hvad næste skridt er."
      points={[
        { icon: "FileSpreadsheet", title: "Import på minutter", text: "Upload CSV, TSV, TXT eller Excel og match kolonnerne." },
        { icon: "LayoutGrid", title: "Kampagner og lister", text: "Del leads op pr. kunde, produkt eller område." },
        { icon: "BadgeCheck", title: "Tydelig status", text: "Faste leadstatusser fra ny til møde booket og afsluttet." },
        { icon: "ShieldCheck", title: "Adgangsstyring", text: "Sælgere ser de kampagner, de er tildelt." },
      ]}
      spotlights={[
        { eyebrow: "Virksomhedslisten", title: "Søg, filtrér og eksportér", text: "Alle virksomheder med status, kontaktperson og seneste aktivitet. Filtrér på kampagne og status, og eksportér til CSV.", bullets: ["Filtre på status, by, branche, størrelse og sælger", "Eksport til CSV"], shot: "leads" },
        { eyebrow: "Import", title: "Fra regneark til kampagne", text: "Vælg filen, match kolonnerne, og læg leads direkte i en kampagne og leadliste. Dubletter i filen springes over, og virksomheder I allerede har, flyttes til den valgte liste.", bullets: ["CSV, TSV, TXT og .xlsx", "Kolonnematch med forhåndsvisning", "Ugyldige numre holdes ude af opkaldskøen"], shot: "import" },
        { eyebrow: "Kampagner", title: "Hver kampagne med sit eget setup", text: "Kampagner samler leadlister, udgående nummer, bookinglink og opfølgningsmail, så sælgeren har alt klar.", bullets: ["Eget udgående nummer pr. kampagne", "Bookinglink og kalenderfeed", "Skabelon til opfølgningsmail"], shot: "campaigns", link: { href: routes.integrations, label: "Se integrationerne" } },
      ]}
      faqs={[
        { q: "Hvilke filformater kan vi importere?", a: "CSV, TSV, TXT og Excel (.xlsx). Du matcher selv kolonnerne til felterne i Magnora Outbound." },
        { q: "Synkroniserer Magnora Outbound med vores CRM?", a: "Ikke i dag. CRM-synkronisering er en kommende mulighed. I dag kan leads og opkald eksporteres til CSV." },
        { q: "Kan sælgerne se alle leads?", a: "Sælgere ser de kampagner, de er tildelt. Administratorer ser hele teamet." },
      ]}
      related={[
        { href: routes.powerDialer, title: "Power Dialer", text: "Ring leads igennem i en fast kø." },
        { href: "/blog/lead-management-guide", title: "Guide til lead management", text: "Sådan holder du styr på B2B-leads." },
        { href: routes.features, title: "Alle funktioner", text: "Det komplette overblik over Magnora Outbound." },
      ]}
    >
      <FeatureClip video="kampagner" title="En kampagne pr. kunde" text="Se, hvordan hver kunde får sin egen kampagne med leadliste og udgående nummer – og hvordan sælgerne kun ser de leads, de er tildelt. Vist med fiktive demodata." />
    </ProductLanding>
  );
}
