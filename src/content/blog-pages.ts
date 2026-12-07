// Blog articles that each belong to a page on the site and end with a call to action to that page.
// Prices are only written as unit prices from src/content/pricing.ts (no totals), so the euro
// figures in the other languages always match the price page.
import type { Post } from "@/content/blog";
import { aiVoice, bureauTiers, freelancePlans, phoneNumber, trial } from "@/content/pricing";

const n = (value: number) => value.toLocaleString("da-DK");
const [starter, professional] = freelancePlans;
const [tier1, tier2, tier3] = bureauTiers;

export const pagePosts: Post[] = [
  {
    slug: "ringesystem-til-freelancere",
    title: "Ringesystem til freelancere: sådan vælger du den rigtige pakke",
    description: "Arbejder du alene med telemarketing eller mødebooking? Her er, hvad et ringesystem skal kunne for en freelancer – og hvordan du vælger mellem pakkerne.",
    category: "telemarketing", date: "2026-12-07", readingMinutes: 5,
    keywords: ["ringesystem freelancer", "telemarketing freelancer", "dialer til freelancere"],
    excerpt: "En freelancer har ikke tid til opsætning. Sådan vælger du et ringesystem og en pakke, der passer til dit volumen.",
    related: ["hvad-koster-et-ringesystem", "hvad-er-en-power-dialer"],
    cta: { title: "Se pakkerne til freelancere", text: "Sælger og admin i samme login – kom i gang samme dag.", href: "/freelancer", label: "Se freelance-løsningen" },
    body: `Som freelancer er du både sælger, planlægger og administrator. Et ringesystem skal derfor være hurtigt at komme i gang med og må ikke kræve en IT-afdeling.

## Det skal et ringesystem kunne for en freelancer

- **Ét login:** Du skal kunne oprette kampagner og importere lister og derefter ringe – uden at skifte system.
- **Power dialer:** Næste lead skal stå klar, så du bruger tiden på samtaler.
- **Kunden ser møderne:** Når du booker møder for en kunde, skal kunden kunne se dem og give feedback.
- **Ingen installation:** Opkald direkte fra browseren med et headset.

## Hvilken pakke passer til dig?

Vælg efter, hvor meget du ringer:

- **${starter.name}** koster ${n(starter.price)} kr./md. med ${n(starter.minutes)} minutter inkluderet. Til dig, der ringer fast hver uge.
- **${professional.name}** koster ${n(professional.price)} kr./md. med ${n(professional.minutes)} minutter inkluderet. Til dig med flere kunder og et højt opkaldsvolumen.

Telefonnumre koster ${n(phoneNumber.price)} kr. pr. nummer pr. måned, og AI Voice kan tilkøbes for ${n(aiVoice.price)} kr. pr. måned. Har du egen SIP-trunk eller telefoni-API, kan den kobles på dialeren.

## Prøv før du vælger

Alle starter med ${trial.days} dages gratis prøve med fuld adgang til platformen. Taletid og telefonnumre tilkøbes, når du er klar til at ringe.`,
  },
  {
    slug: "telemarketing-bureau-system",
    title: "Sådan styrer et telemarketing-bureau mange kunder i ét system",
    description: "Et bureau ringer for mange kunder med mange sælgere. Her er strukturen, der holder styr på kampagner, leads og resultater pr. kunde.",
    category: "outbound-salg", date: "2026-12-06", readingMinutes: 5,
    keywords: ["telemarketing bureau", "callcenter system", "kampagnestyring"],
    excerpt: "Kampagner pr. kunde, faste roller og godkendelse af møder: sådan holder et bureau styr på det hele.",
    related: ["lead-management-guide", "kundefeedback-paa-moeder"],
    cta: { title: "Se løsningen til bureauer", text: "Admin-login, kampagner pr. kunde og partner-app til kunderne.", href: "/bureau", label: "Se bureau-løsningen" },
    body: `Et telemarketing-bureau har to ting, en almindelig salgsafdeling ikke har: mange kunder og et ansvar for at vise hver kunde, hvad der bliver leveret.

## Én kampagne pr. kunde

Giv hver kunde sin egen kampagne med eget udgående nummer, bookinglink og opfølgningsmail. Så ringer sælgerne altid med den rigtige afsender, og resultaterne kan følges pr. kunde.

## Klare roller

- **Administratoren** opretter brugere, kampagner og samarbejdspartnere.
- **Sælgerne** ser kun de kampagner, de er tildelt.
- **Kunderne** logger ind i partner-appen og ser deres egne møder.

## Godkend før det tæller

Lad sælgerne registrere møder, salg og mersalg, men godkend dem, før de tæller som indtjening. Så bliver provision og rapportering til kunden den samme sandhed.

## Prisen følger teamet

En bureauløsning betales typisk pr. bruger. Hos os koster det ${n(tier1.price)} kr. pr. bruger pr. måned for ${tier1.label}, ${n(tier2.price)} kr. for ${tier2.label} og ${n(tier3.price)} kr. for ${tier3.label}.`,
  },
  {
    slug: "kundefeedback-paa-moeder",
    title: "Kundefeedback på bookede møder: derfor skal kunden have sin egen app",
    description: "Et booket møde er kun noget værd, hvis det bliver holdt og er relevant. Feedback fra kunden gør sælgerne bedre og leverancen synlig.",
    category: "moedebooking", date: "2026-12-05", readingMinutes: 4,
    keywords: ["mødefeedback", "partner-app", "mødebooking kvalitet"],
    excerpt: "Når kunden giver status på hvert møde, lærer sælgerne, hvad et godt møde er – og kunden ser, hvad de betaler for.",
    related: ["effektiv-moedebooking", "telemarketing-bureau-system"],
    cta: { title: "Se partner-appen", text: "Kunden ser møderne i en kalender og giver status efter hvert møde.", href: "/partner-app", label: "Læs om partner-appen" },
    body: `Mange bureauer måler på antal bookede møder. Men kunden betaler for møder, der bliver holdt og giver mening. Den eneste, der ved det, er kunden selv.

## Giv kunden sit eget login

Når kunden har sit eget login, kan de se alle møder, der er booket til dem, og abonnere på et kalenderfeed. Efter mødet giver de en status: godt møde, mindre godt møde eller ikke kvalificeret.

## Feedbacken skal lande hos sælgeren

Feedback hjælper kun, hvis sælgeren ser den. Vis status og kundens note direkte ved mødet og på sælgerens forside. Så kan sælgeren justere kvalificeringen allerede i næste samtale.

## Hold øje med manglende status

Marker tydeligt de møder, hvor kunden ikke har givet status efter et par dage. Det er et naturligt tidspunkt at tage kontakt til kunden.

> De bedste mødebookere er dem, der ved, hvordan møderne gik.`,
  },
  {
    slug: "opkald-fra-browseren",
    title: "Opkald fra browseren: hvad kræver det, og hvad koster et telefonnummer?",
    description: "Ring direkte fra browseren uden installation. Her er, hvad du skal bruge, hvordan numre fungerer, og hvornår egen telefoni giver mening.",
    category: "telemarketing", date: "2026-12-04", readingMinutes: 4,
    keywords: ["opkald fra browser", "webrtc", "udgående nummer"],
    excerpt: "Et headset og en moderne browser er nok. Her er resten af det, du skal vide om numre og telefoni.",
    related: ["hvad-er-en-power-dialer", "indbygget-telefoni-eller-egen-sip"],
    cta: { title: "Se outbound calling", text: "Ring fra browseren med kampagnens eget nummer.", href: "/outbound-calling", label: "Læs om outbound calling" },
    body: `Moderne ringesystemer kræver ingen software. Opkaldet går direkte gennem browseren, og sælgeren bruger et almindeligt headset.

## Det skal du bruge

- Et headset med mikrofon
- Chrome, Edge, Safari eller Firefox
- En stabil internetforbindelse

## Udgående numre

Hver kampagne kan ringe fra sit eget nummer. Det giver genkendelighed for kunden, og du kan se resultaterne pr. kampagne. Et telefonnummer koster ${n(phoneNumber.price)} kr. pr. nummer pr. måned, og du tilkøber kun de numre, du bruger.

## Egen telefoni

Har I allerede en SIP-trunk eller et telefoni-API, kan det kobles på dialeren i stedet for vores numre og taletid. Opsætningen aftales med os.

## Prøv det selv

Med ${trial.days} dages gratis prøve kan du teste hele platformen. Taletid og numre tilkøbes, når du vil ringe rigtige opkald.`,
  },
  {
    slug: "hvad-koster-et-ringesystem",
    title: "Hvad koster et ringesystem? Sådan regner du prisen ud",
    description: "Pris pr. bruger, minutter, telefonnumre og tilkøb: her er, hvad prisen på et ringesystem består af, og hvordan du beregner din egen.",
    category: "outbound-salg", date: "2026-12-03", readingMinutes: 5,
    keywords: ["pris ringesystem", "dialer pris", "telemarketing software pris"],
    excerpt: "Prisen på et ringesystem består af nogle få dele. Sådan regner du din egen pris ud.",
    related: ["ringesystem-til-freelancere", "telemarketing-bureau-system"],
    cta: { title: "Beregn din pris", text: "Vælg solo eller bureau, forbrug og tilvalg – og få et konkret tilbud.", href: "/priser#beregner", label: "Åbn prisberegneren" },
    body: `Prisen på et ringesystem afhænger af, hvor mange der ringer, hvor meget de ringer, og hvilke tilvalg I har brug for.

## Prisen består af

- **Abonnement:** Fast pris for en freelancer eller pris pr. bruger for et bureau.
- **Taletid:** Minutter inkluderet i pakken eller friforbrug efter aftale.
- **Telefonnumre:** ${n(phoneNumber.price)} kr. pr. nummer pr. måned.
- **Tilkøb:** For eksempel AI Voice til ${n(aiVoice.price)} kr. pr. bruger pr. måned.

## Freelance

${starter.name} koster ${n(starter.price)} kr./md. og ${professional.name} ${n(professional.price)} kr./md. Begge er én bruger, hvor du er sælger og admin i samme login.

## Bureau

Bureauer betaler pr. bruger, og prisen falder med antallet: ${n(tier1.price)} kr. for ${tier1.label}, ${n(tier2.price)} kr. for ${tier2.label} og ${n(tier3.price)} kr. for ${tier3.label}. Prisen gælder alle brugere på kontoen.

## Beregn din egen pris

Prisberegneren lægger delene sammen for dig og sender din opsætning til os, så vi kan give et konkret tilbud.`,
  },
  {
    slug: "tjekliste-opkaldssystem",
    title: "Tjekliste: 10 ting et opkaldssystem skal kunne",
    description: "Skal I vælge et nyt opkaldssystem? Brug denne tjekliste til at sammenligne – fra opkaldskø og import til feedback og adgangsstyring.",
    category: "telemarketing", date: "2026-12-02", readingMinutes: 4,
    keywords: ["opkaldssystem", "dialer tjekliste", "telemarketing system"],
    excerpt: "Ti spørgsmål, du bør stille, før I vælger et opkaldssystem.",
    related: ["hvad-er-en-power-dialer", "lead-management-guide"],
    cta: { title: "Se alle funktioner", text: "Power dialer, leads, møder og teamoverblik i ét system.", href: "/funktioner", label: "Se funktionerne" },
    body: `Et opkaldssystem skal gøre det lettere at ringe, ikke sværere. Brug listen her, når I sammenligner.

## Tjeklisten

1. Står næste lead klar, når et opkald er slut?
2. Holdes callbacks, afsluttede leads og ugyldige numre ude af køen?
3. Kan I ringe direkte fra browseren uden installation?
4. Kan I importere lister fra CSV og Excel?
5. Kan hver kampagne have sit eget udgående nummer?
6. Gemmes resultat og noter med ét klik?
7. Kan møder bookes direkte fra opkaldet?
8. Kan kunden se møderne og give feedback?
9. Kan I styre, hvem der ser hvilke leads?
10. Kan I følge opkald, samtaler og møder pr. sælger og kampagne?

## Sådan bruger I listen

Giv hvert punkt et ja eller nej, og bed om at se det i praksis. En demo med jeres egen proces siger mere end en funktionsliste.`,
  },
  {
    slug: "faa-mest-ud-af-en-demo",
    title: "Prøv før du køber: sådan får du mest ud af en demo og prøveperioden",
    description: "En god demo viser systemet med jeres egen proces. Her er, hvad du skal forberede, og hvordan du bruger prøveperioden bedst.",
    category: "outbound-salg", date: "2026-12-01", readingMinutes: 4,
    keywords: ["demo salgssystem", "gratis prøve dialer", "produktdemo"],
    excerpt: "Forbered tre ting før demoen, og brug prøveperioden på en rigtig kampagne.",
    related: ["tjekliste-opkaldssystem", "hvad-koster-et-ringesystem"],
    cta: { title: "Se produktdemoen", text: "Klik rundt i en interaktiv version med fiktive data.", href: "/produktdemo", label: "Åbn produktdemoen" },
    body: `Et nyt system skal passe til den måde, I arbejder på. Derfor er en demo og en prøveperiode den bedste måde at vælge på.

## Forbered demoen

- **Jeres proces:** Hvordan går et lead fra liste til møde i dag?
- **Jeres lister:** Hvilke kolonner og formater arbejder I med?
- **Jeres kunder:** Skal kunderne kunne se møderne og give feedback?

## Brug prøveperioden

Med ${trial.days} dages gratis prøve har I fuld adgang til platformen. Opret en kampagne, importér en rigtig liste, og lad en sælger arbejde i den. Taletid og telefonnumre tilkøbes, når I vil ringe rigtige opkald – eller I kobler jeres egen telefoni på.

## Se det uden at oprette noget

Den interaktive produktdemo viser hele flowet med fiktive data. Der foretages ingen rigtige opkald.`,
  },
  {
    slug: "outbound-i-din-branche",
    title: "Outbound i praksis: sådan tilpasser du opkaldene til din branche",
    description: "Et opkald til en rådgiver lyder anderledes end et opkald til en installatør. Sådan tilpasser du lister, timing og opfølgning til branchen.",
    category: "leadgenerering", date: "2026-11-30", readingMinutes: 4,
    keywords: ["outbound branche", "telemarketing brancher", "b2b opkald"],
    excerpt: "Samme system, forskellige samtaler: sådan tilpasser du outbound til din branche.",
    related: ["b2b-leadgenerering", "effektiv-telemarketing"],
    cta: { title: "Se jeres branche", text: "Se, hvordan systemet bruges i jeres branche.", href: "/brancher", label: "Se brancherne" },
    body: `Den grundlæggende proces er den samme i alle brancher: liste, opkald, resultat og næste skridt. Men indholdet af samtalen og timingen er forskellig.

## Tilpas listen

Opdel listen efter det, der betyder noget for budskabet: størrelse, område eller type af virksomhed. Det gør samtalen mere relevant.

## Tilpas timingen

- **Rådgivning og revision:** Lange beslutningsprocesser med mange opfølgninger.
- **Energi og solceller:** Mange samtaler og hurtig booking af besigtigelser.
- **SaaS og IT:** Demoer til account executives, booket mens kunden er i røret.
- **Rekruttering:** Opfølgning på det aftalte tidspunkt.

## Tilpas opfølgningen

Brug faste callbacks og en opfølgningsmail fra kampagnens skabelon. Så bliver opfølgningen ens for alle sælgere, uanset branche.`,
  },
  {
    slug: "gdpr-i-telemarketing",
    title: "GDPR i telemarketing: det skal I have styr på",
    description: "Telemarketing til virksomheder kræver styr på data. Her er de vigtigste punkter om lister, adgang, optagelse og sletning.",
    category: "outbound-salg", date: "2026-11-29", readingMinutes: 5,
    keywords: ["gdpr telemarketing", "databeskyttelse salg", "persondata b2b"],
    excerpt: "Fem punkter, der gør jeres telemarketing mere sikker og mere troværdig.",
    related: ["lead-management-guide", "b2b-leadgenerering"],
    cta: { title: "Læs om sikkerhed og GDPR", text: "Certificeret hosting og database, adskilte data og rollebaseret adgang.", href: "/sikkerhed", label: "Se sikkerhed og GDPR" },
    body: `Selv om I ringer til virksomheder, behandler I personoplysninger: navne, telefonnumre og noter om kontaktpersoner. Her er de vigtigste punkter. Tjek altid de regler, der gælder for jeres marked.

## 1. Brug data, I må bruge

Vid, hvor jeres lister kommer fra, og respektér altid et nej.

## 2. Registrér "ring ikke"

Når nogen siger nej, skal det registreres, så de ikke bliver ringet op igen.

## 3. Begræns adgangen

Sælgere skal kun se de kampagner, de arbejder på, og følsomme handlinger bør være forbeholdt administratorer.

## 4. Optag kun med omtanke

Optag kun samtaler, når der er et formål, og informér altid kunden.

## 5. Vælg leverandører med styr på sikkerheden

Spørg efter certificeringer og databehandleraftaler hos de leverandører, systemet drives hos.`,
  },
  {
    slug: "hvorfor-vi-byggede-vores-eget-ringesystem",
    title: "Hvorfor vi byggede vores eget ringesystem",
    description: "Over 20 års salgserfaring viste os, hvad der koster tid i telemarketing. Her er historien bag Magnora Outbound.",
    category: "outbound-salg", date: "2026-11-28", readingMinutes: 4,
    keywords: ["om magnora outbound", "salgserfaring", "telemarketing system"],
    excerpt: "Regneark, separate telefonsystemer og kalendere, der ikke taler sammen. Derfor samlede vi det hele ét sted.",
    related: ["telemarketing-bureau-system", "ringesystem-til-freelancere"],
    cta: { title: "Læs om os", text: "Bygget af sælgere – til sælgere.", href: "/om-os", label: "Læs historien" },
    body: `Magnora Outbound er udviklet af magnoramarketing.dk. Vi har arbejdet med telesalg, mødebooking og outsourcet salg i over 20 år, og vi kender kampen om den første samtale, fordi vi selv tager den.

## Det, der kostede tid

- Lister i regneark, der ikke var opdaterede
- Telefonsystemer, der ikke vidste noget om leadet
- Kalendere og opfølgning, der lå forskellige steder
- Kunder, der ikke kunne se de møder, de betalte for

## Det, vi byggede

Et system, hvor næste lead står klar, opkaldet går fra browseren, resultatet gemmes med ét klik, og kunden giver feedback på hvert møde. Både til bureauer med mange sælgere og til freelancere, der arbejder alene.

## Det, vi lover

Vi viser, hvad systemet kan i dag, og markerer tydeligt, hvad der er på vej.`,
  },
  {
    slug: "indbygget-telefoni-eller-egen-sip",
    title: "Indbygget telefoni eller egen SIP-trunk?",
    description: "Skal I bruge systemets indbyggede telefoni eller koble jeres egen SIP-trunk på? Her er fordele og ulemper ved begge.",
    category: "telemarketing", date: "2026-11-27", readingMinutes: 4,
    keywords: ["sip trunk", "indbygget telefoni", "telefoni integration"],
    excerpt: "Begge dele kan fungere. Valget afhænger af, hvad I har i forvejen.",
    related: ["opkald-fra-browseren", "hvad-koster-et-ringesystem"],
    cta: { title: "Se integrationerne", text: "Telefoni, kalender, e-mail og import.", href: "/integrationer", label: "Se integrationerne" },
    body: `Et ringesystem skal have en vej ud til telefonnettet. Den kan være indbygget, eller I kan bruge jeres egen.

## Indbygget telefoni

- Klar til brug: tilkøb taletid og numre, og ring
- Telefonnumre til ${n(phoneNumber.price)} kr. pr. nummer pr. måned
- Ét sted at få hjælp

## Egen SIP-trunk eller telefoni-API

- Behold jeres nuværende aftale og numre
- Godt, hvis I allerede har en leverandør med gode priser
- Kræver en opsætning, som vi aftaler med jer

## Sådan vælger I

Har I ingen telefoniaftale i dag, er den indbyggede telefoni den hurtigste vej. Har I allerede en SIP-trunk, så kontakt os, og lad os se på opkoblingen sammen.`,
  },
];
