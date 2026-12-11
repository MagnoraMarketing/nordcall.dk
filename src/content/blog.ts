// Blog articles. Body uses a small markdown subset rendered by src/lib/markdown.tsx:
// ## heading, ### subheading, - list, 1. list, > quote, **bold**, [link](/path).

import { pagePosts } from "@/content/blog-pages";

export type Category = { slug: string; name: string; description: string };

export const categories: Category[] = [
  { slug: "telemarketing", name: "Telemarketing", description: "Power dialer, opkaldsflow og effektiv telemarketing for B2B-teams." },
  { slug: "leadgenerering", name: "Leadgenerering", description: "Sådan finder og kvalificerer du de rigtige B2B-leads." },
  { slug: "moedebooking", name: "Mødebooking", description: "Fra første opkald til et kvalificeret møde i kalenderen." },
  { slug: "outbound-salg", name: "Outbound salg", description: "Strategi, struktur og ledelse af outbound salgsteams." },
  { slug: "salgsautomatisering", name: "Salgsautomatisering", description: "Automatisér opfølgning og frigør tid til samtalerne." },
];

/** Every article ends with a call to action to the page it belongs to. */
export type PostCta = { title: string; text: string; href: string; label: string };

export type Post = {
  slug: string; title: string; description: string; category: string; date: string; readingMinutes: number;
  keywords: string[]; excerpt: string; body: string; related: string[]; cta?: PostCta;
};

const guideCtas: Record<string, PostCta> = {
  "hvad-er-en-power-dialer": { title: "Se power dialeren", text: "Næste lead står klar, og resultatet gemmes med ét klik.", href: "/power-dialer", label: "Læs om power dialeren" },
  "effektiv-telemarketing": { title: "Prøv den interaktive demo", text: "Ring en kø igennem med fiktive data.", href: "/produktdemo", label: "Åbn produktdemoen" },
  "b2b-leadgenerering": { title: "Se lead management", text: "Kampagner, leadlister og status på hver virksomhed.", href: "/lead-management", label: "Læs om lead management" },
  "effektiv-moedebooking": { title: "Se partner-appen", text: "Kunden ser møderne og giver status efter hvert møde.", href: "/partner-app", label: "Læs om partner-appen" },
  "outbound-sales-guide": { title: "Se outbound calling", text: "Ring fra browseren med kampagnens eget nummer.", href: "/outbound-calling", label: "Læs om outbound calling" },
  "lead-management-guide": { title: "Se lead management", text: "Kampagner, leadlister og status på hver virksomhed.", href: "/lead-management", label: "Læs om lead management" },
  "linkedin-outreach": { title: "LinkedIn Outreach", text: "Tilkøb: en agent, der skaffer leads og booker møder via LinkedIn.", href: "/linkedin-outreach", label: "Læs om LinkedIn Outreach" },
  "automatiseret-salgsopfoelgning": { title: "Se outreach-flowet", text: "Syv trin fra målgruppe til registreret salg.", href: "/outreach", label: "Se outreach-flowet" },
};

const guides: Post[] = [
  {
    slug: "hvad-er-en-power-dialer",
    title: "Hvad er en power dialer? Sådan får dit salgsteam flere samtaler",
    description: "En power dialer ringer automatisk op til næste lead i køen, så sælgeren bruger tiden på samtaler i stedet for at taste numre. Læs hvordan den virker, og hvornår den giver mening.",
    category: "telemarketing",
    date: "2026-11-24",
    readingMinutes: 6,
    keywords: ["power dialer", "outbound dialer", "telemarketing software"],
    excerpt: "En power dialer fjerner alt det, der sker mellem to samtaler. Her er forskellen på manuel opkald, power dialer og predictive dialer – og hvad du skal kigge efter.",
    related: ["effektiv-telemarketing", "outbound-sales-guide"],
    body: `En sælger, der ringer manuelt, bruger overraskende meget tid på alt andet end at tale med kunder: finde næste nummer, slå virksomheden op, taste nummeret, notere resultatet og huske at følge op. En **power dialer** samler de trin i ét flow, så næste samtale altid ligger klar.

## Sådan fungerer en power dialer

En power dialer arbejder ud fra en opkaldskø. Når et opkald er afsluttet og resultatet registreret, står næste lead klar med alle oplysninger. Sælgeren trykker ring op – eller springer leadet over – og er i gang med næste samtale på få sekunder.

Det adskiller sig fra to andre typer opkaldssystemer:

- **Manuel opkald:** Sælgeren finder og taster selv hvert nummer. Fleksibelt, men langsomt.
- **Power dialer:** Ét opkald ad gangen fra en kø. Sælgeren er altid klar, når kunden svarer.
- **Predictive dialer:** Ringer flere numre op samtidig og stiller kun besvarede opkald igennem. Effektivt i store callcentre, men giver ofte en kort pause, før sælgeren er på – og det mærker B2B-kunder.

> I B2B-salg er den første sekund af samtalen afgørende. En power dialer giver tempo uden at ofre den personlige start.

## Hvad du skal kigge efter

### En kø, der tænker selv
Køen skal holde de rigtige leads ude: dem med en aftalt callback ude i fremtiden, dem der har sagt "ring ikke", og numre der er ugyldige. Ellers spilder sælgeren tid og risikerer at ringe til de forkerte.

### Alt om virksomheden på skærmen
Kontaktperson, branche, antal ansatte og tidligere kontakt skal stå klar, før kunden tager telefonen.

### Resultat med ét klik
Interesseret, møde booket, ring tilbage, intet svar. Jo hurtigere resultatet registreres, jo bedre bliver dataene – og jo bedre bliver ledelsens overblik.

### Opkald direkte i browseren
Moderne power dialers kræver ingen installation. Sælgeren ringer med headset direkte fra browseren.

## Sådan gør Magnora Outbound

[Magnora Outbounds power dialer](/power-dialer) samler opkaldskø, browseropkald og resultater i én skærm. Sælgeren vælger kampagne og eventuelt en leadliste, og Magnora Outbound sørger for, at callbacks, afsluttede leads og ugyldige numre holdes uden for køen. Efter samtalen vælges resultatet, noterne gemmes, og næste lead står klar.

Vil du se det i praksis? Prøv den [interaktive produktdemo](/produktdemo), eller [book en personlig demo](/book-demo).`,
  },
  {
    slug: "effektiv-telemarketing",
    title: "Sådan effektiviserer du telemarketing: 7 greb der virker",
    description: "Syv konkrete greb til mere effektiv B2B-telemarketing: bedre lister, faste opkaldsblokke, hurtig registrering, callbacks og målbare mål.",
    category: "telemarketing",
    date: "2026-11-17",
    readingMinutes: 7,
    keywords: ["telemarketing software", "telemarketing", "outbound calling"],
    excerpt: "Effektiv telemarketing handler mindre om at ringe hurtigere og mere om at fjerne friktion. Her er syv greb, du kan bruge i morgen.",
    related: ["hvad-er-en-power-dialer", "automatiseret-salgsopfoelgning"],
    body: `Telemarketing har ry for at være et talspil. Men de bedste teams vinder ikke kun på antal opkald – de vinder ved at fjerne alt det, der står mellem sælgeren og en god samtale.

## 1. Start med en ren liste
Dubletter, forkerte numre og virksomheder, der allerede er kunder, koster tid og energi. Rens listen ved import, og sørg for, at afsluttede leads ikke dukker op igen.

## 2. Del listen op
En kampagne med 3.000 virksomheder er svær at styre. Del den op i leadlister efter region, branche eller størrelse, og tildel sælgerne de lister, de skal ringe på.

## 3. Ring i faste blokke
Sæt faste opkaldsblokke i kalenderen. Det er lettere at holde tempoet, når dagen ikke afbrydes af mails og møder hvert tiende minut.

## 4. Registrér resultatet med det samme
Et opkald uden registreret resultat er et tabt datapunkt. Brug faste resultater – interesseret, møde booket, ring tilbage, intet svar, ikke interesseret – og noter det vigtigste, mens samtalen er frisk.

## 5. Lad callbacks styre køen
Når kunden siger "ring igen på torsdag", skal det ske. Et godt system holder leadet ude af køen indtil da og minder sælgeren om aftalen.

## 6. Mål det rigtige
Antal opkald er et aktivitetsmål. Kombinér det med forbundne samtaler, bookede møder og konverteringsrate, så I kan se, hvad der faktisk virker.

## 7. Gør fremgang synlig
Sælgere, der kan se deres egen fremdrift mod dagens og månedens mål, holder motivationen oppe. Gør det synligt for hele teamet – og fejr milepælene.

> Effektivitet i telemarketing er summen af mange små sekunder, der ikke længere går tabt.

## Værktøjet gør forskellen

Alle syv greb bliver lettere med det rigtige [telemarketing-system](/funktioner). I Magnora Outbound importerer I lister fra CSV eller Excel, deler dem i leadlister, ringer fra en [power dialer](/power-dialer) og følger resultaterne live på dashboardet.`,
  },
  {
    slug: "b2b-leadgenerering",
    title: "Bedre B2B-leadgenerering: fra kold liste til kvalificeret lead",
    description: "Sådan bygger du en B2B-leadgenerering, der giver kvalificerede leads: målgruppe, datakilder, segmentering, første kontakt og kvalificering.",
    category: "leadgenerering",
    date: "2026-11-10",
    readingMinutes: 7,
    keywords: ["B2B leadgenerering", "lead management", "B2B salgssoftware"],
    excerpt: "Gode leads kommer ikke af sig selv. En struktureret proces fra målgruppe til kvalificering gør forskellen på en travl uge og en produktiv uge.",
    related: ["lead-management-guide", "outbound-sales-guide"],
    body: `B2B-leadgenerering handler om at finde de virksomheder, der har et reelt behov – og komme i dialog med dem på det rigtige tidspunkt. Det kræver en klar proces.

## Definér den ideelle kunde
Start med at beskrive den virksomhed, I bedst kan hjælpe: branche, størrelse, geografi og typiske udfordringer. Jo skarpere beskrivelsen er, jo bedre bliver listerne.

## Find data, I må bruge
Leads kan komme fra jeres eget netværk, messer, hjemmesiden, offentlige virksomhedsregistre eller indkøbte lister. Sørg altid for, at I overholder markedsføringsloven og GDPR – og respektér altid et nej.

## Segmentér, før I ringer
Del listen op efter de kriterier, der betyder noget for budskabet. En samtale med en tandklinik lyder anderledes end en samtale med en logistikvirksomhed.

- Branche og antal ansatte
- Region
- Tidligere kontakt
- Prioritet

## Første kontakt
Den første samtale skal skabe nysgerrighed, ikke sælge. Præsentér dig, forklar kort hvorfor du ringer, og stil et godt spørgsmål. Notér svaret – det er guld til næste samtale.

## Kvalificér konsekvent
Brug de samme statusser for alle leads, så I kan se, hvor i processen hver virksomhed er: ny, interesseret, ring tilbage, møde booket, ikke interesseret.

> Et lead er først kvalificeret, når I ved, om der er behov, beslutningstager og timing.

## Saml det i ét system
Når lister, opkald og statusser ligger samme sted, bliver leadgenereringen målbar. Med [Magnora Outbounds lead management](/lead-management) importerer I lister, segmenterer i kampagner og leadlister og følger hver virksomheds status fra første opkald til møde.`,
  },
  {
    slug: "effektiv-moedebooking",
    title: "Effektiv mødebooking: sådan fylder du kalenderen med de rigtige møder",
    description: "Guide til effektiv B2B-mødebooking: forberedelse, åbningen, booking mens kunden er i røret, bekræftelse og feedback på mødets kvalitet.",
    category: "moedebooking",
    date: "2026-11-03",
    readingMinutes: 6,
    keywords: ["mødebooking system", "mødebooking", "B2B salgssoftware"],
    excerpt: "Et booket møde er kun værd noget, hvis det bliver holdt og er kvalificeret. Sådan booker du flere af de rigtige møder.",
    related: ["automatiseret-salgsopfoelgning", "hvad-er-en-power-dialer"],
    body: `Mødebooking er kernen i mange B2B-salgsprocesser – og for bureauer, der booker møder for andre, er det selve produktet. Men et møde i kalenderen er ikke nok. Det skal holdes, og det skal være relevant.

## Forbered dig på 30 sekunder
Kig på virksomheden, kontaktpersonen og tidligere kontakt, før du ringer. Det tager et halvt minut, når informationen står på skærmen.

## Book, mens kunden er i røret
Det største tab i mødebooking sker mellem "det lyder spændende" og den faktiske kalenderinvitation. Hav kalenderen eller bookinglinket klar, og aftal tidspunktet med det samme.

## Vælg den rigtige mødeform
Online, fysisk eller telefon? Spørg kunden. Et møde i den form, kunden foretrækker, bliver oftere holdt.

## Bekræft og forbered
Send en kort bekræftelse med det, I talte om. Det minder kunden om værdien og øger chancen for, at mødet bliver holdt.

## Få feedback på kvaliteten
Hvis I booker møder for andre, er feedback fra kunden afgørende. Var det et godt møde, et mindre godt møde – eller var kunden slet ikke kvalificeret? Den viden gør sælgerne bedre.

> De bedste mødebookere er dem, der får at vide, hvordan møderne gik.

## Mødebooking i Magnora Outbound
Magnora Outbound er bygget som et [mødebooking-system](/brancher/moedebooking-bureauer). Sælgeren booker mødet direkte fra opkaldet med kampagnens bookinglink ved hånden. Jeres kunder ser møderne i [partnerportalen](/funktioner#moeder), og efter mødet vurderer de det – så sælgeren kan se resultatet.`,
  },
  {
    slug: "outbound-sales-guide",
    title: "Outbound sales: den komplette guide til B2B-teams",
    description: "Alt om outbound sales i B2B: hvad det er, roller, processen fra lead til lukket aftale, nøgletal og hvordan du leder et outbound-team.",
    category: "outbound-salg",
    date: "2026-10-27",
    readingMinutes: 8,
    keywords: ["outbound calling", "outbound salg", "outbound dialer"],
    excerpt: "Outbound sales er den aktive vej til nye kunder. Her er processen, rollerne og nøgletallene, der skal til for at gøre det forudsigeligt.",
    related: ["hvad-er-en-power-dialer", "b2b-leadgenerering"],
    body: `Outbound sales betyder, at I selv tager den første kontakt til potentielle kunder – i stedet for at vente på, at de finder jer. Det giver kontrol over pipelinen, men kræver struktur.

## Inbound vs. outbound
Inbound er leads, der kommer til jer via hjemmeside, annoncer og anbefalinger. Outbound er de virksomheder, I selv vælger at kontakte. De fleste vækstvirksomheder har brug for begge.

## Processen
1. Definér målgruppen
2. Byg og rens listerne
3. Første kontakt – oftest telefon
4. Kvalificering
5. Møde eller demo
6. Opfølgning til beslutning

## Rollerne
I mange teams er opgaverne delt mellem dem, der skaber møder (SDR'er eller mødebookere), og dem, der lukker (account executives). I mindre teams er det samme person. Uanset model skal overleveringen være klar: hvad blev der sagt, og hvad er næste skridt?

## Nøgletal, der betyder noget
- **Opkald:** aktivitet
- **Forbundne samtaler:** kvaliteten af listen og timingen
- **Bookede møder:** resultatet
- **Konverteringsrate:** opkald til møde
- **Taletid:** hvor meget tid der går med rigtige samtaler

## Ledelse af et outbound-team
Gode outbound-teams har klare mål pr. dag, uge og måned, synlig fremdrift og hurtig feedback. Fejr resultaterne, og gør det let at se, hvor der skal justeres.

> Outbound bliver forudsigeligt, når aktivitet, resultater og opfølgning måles i samme system.

## Outbound calling med Magnora Outbound
[Magnora Outbound](/outbound-calling) giver jeres team browseropkald, en power dialer, mål og budget pr. sælger og et overblik over resultater pr. kampagne. Se det hele i [produktdemoen](/produktdemo).`,
  },
  {
    slug: "lead-management-guide",
    title: "Lead management: sådan holder du styr på hvert eneste lead",
    description: "Lead management forklaret: statusser, kampagner og lister, import, ejerskab og historik – og hvordan du undgår, at leads går tabt.",
    category: "leadgenerering",
    date: "2026-10-20",
    readingMinutes: 6,
    keywords: ["lead management", "lead management system", "B2B salgssoftware"],
    excerpt: "Leads går sjældent tabt, fordi de er dårlige. De går tabt, fordi ingen ved, hvem der har dem, og hvad der skete sidst.",
    related: ["b2b-leadgenerering", "automatiseret-salgsopfoelgning"],
    body: `Lead management er disciplinen at holde styr på hvert lead fra første kontakt til resultat. Det lyder enkelt, men uden et system ender leads i regneark, indbakker og gode intentioner.

## Faste statusser
Brug de samme statusser for alle. Eksempler: ny, skal ringes, ringet, intet svar, ring tilbage, interesseret, møde booket, ikke interesseret, forkert nummer, ring ikke og konverteret. Så kan alle se, hvor hvert lead står.

## Kampagner og lister
Gruppér leads i kampagner med et klart formål og del dem i lister. Det gør det let at fordele arbejdet og måle, hvilke lister der virker.

## Import uden besvær
De fleste teams har allerede leads i regneark. Et godt system lader dig importere dem, matche kolonnerne og frasortere dubletter og ugyldige numre.

## Ejerskab og adgang
Hvem må se og ringe på hvilke leads? Klare regler for adgang forhindrer, at to sælgere ringer til samme kunde – og beskytter data.

## Historik på hver virksomhed
Opkald, noter og møder skal kunne ses samlet, når næste samtale starter.

> Godt lead management betyder, at næste sælger kan tage over uden at starte forfra.

## Lead management i Magnora Outbound
Med [Magnora Outbounds lead management](/lead-management) får I virksomheder med 11 statusser, filtre, kampagner og leadlister, import fra CSV og Excel, adgangsstyring pr. sælger og historik direkte i dialeren.`,
  },
  {
    slug: "linkedin-outreach",
    title: "LinkedIn outreach og telefon: den stærke kombination",
    description: "Sådan kombinerer du LinkedIn outreach med telefonisk opfølgning i B2B-salg – og hvordan Magnora Outbound arbejder mod samlet outreach.",
    category: "outbound-salg",
    date: "2026-10-13",
    readingMinutes: 6,
    keywords: ["LinkedIn outreach", "outbound salg", "salgsautomatisering"],
    excerpt: "LinkedIn åbner døren, telefonen skaber dialogen. Her er en enkel proces for at kombinere de to kanaler.",
    related: ["outbound-sales-guide", "b2b-leadgenerering"],
    body: `LinkedIn er blevet en naturlig del af B2B-salg. Men en forbindelse er ikke en samtale. De stærkeste resultater opstår, når LinkedIn bruges til at varme op – og telefonen til at skabe dialogen.

## En enkel proces
1. Find de rette personer i målgruppen
2. Send en personlig forbindelsesanmodning eller besked
3. Registrér, om personen reagerer
4. Ring og følg op – med reference til kontakten
5. Notér samtalen
6. Planlæg næste skridt
7. Følg processen til resultat

## Hvorfor kombinationen virker
En kort, relevant besked på LinkedIn gør navnet kendt. Når du ringer bagefter, er du ikke længere en fremmed. Samtidig giver telefonen noget, beskeder ikke kan: tonen, spørgsmålene og muligheden for at aftale et møde med det samme.

## Gode råd
- Skriv personligt og kort – ingen salgstale i første besked
- Ring inden for få dage, mens kontakten er frisk
- Respektér et nej på begge kanaler
- Registrér alt samme sted, så hele teamet kan se historikken

> Den bedste outreach føles ikke som outreach for modtageren.

## Magnora Outbound og samlet outreach
Magnora Outbound håndterer telefondelen: opkald, noter, callbacks, møder og opfølgningsmail. Med tilkøbet **LinkedIn Outreach** får I en agent, der skriver med jeres målgruppe på LinkedIn og lægger interesserede som leads i en kampagne – eller booker mødet direkte i kalenderen. Så kan telefonen tage over, mens interessen er varm. Læs mere om [LinkedIn Outreach](/linkedin-outreach).`,
  },
  {
    slug: "automatiseret-salgsopfoelgning",
    title: "Automatiseret salgsopfølgning: følg op uden at glemme noget",
    description: "Sådan automatiserer du salgsopfølgning i B2B: callbacks, mails efter samtalen, kalenderfeeds og feedback – uden at miste det personlige.",
    category: "salgsautomatisering",
    date: "2026-10-06",
    readingMinutes: 5,
    keywords: ["salgsautomatisering", "automatiseret salgsopfølgning", "opfølgning"],
    excerpt: "De fleste aftaler bliver vundet i opfølgningen. Sådan automatiserer du det kedelige og bevarer det personlige.",
    related: ["effektiv-moedebooking", "lead-management-guide"],
    body: `Mange salg tabes ikke i første samtale, men i tiden efter. Kunden var interesseret, men ingen fulgte op på det aftalte tidspunkt. Salgsautomatisering handler om at sikre, at det ikke sker.

## Automatisér det, der kan automatiseres
- **Callbacks:** Når en opfølgning aftales, skal den ligge i systemet med tidspunkt og noter.
- **Mails efter samtalen:** En skabelon med flettefelter gør det let at sende materialet med det samme.
- **Kalender:** Møder skal automatisk kunne ses i de kalendere, der bruges.
- **Status:** Resultatet af samtalen skal opdatere leadets status uden ekstra arbejde.

## Bevar det personlige
Automatisering må ikke gøre opfølgningen upersonlig. Brug skabeloner som udgangspunkt, men tilpas dem til samtalen. Henvis til det, kunden sagde.

## Luk sløjfen
Spørg, hvordan mødet gik. Når kunden eller samarbejdspartneren giver feedback, lærer sælgerne, hvad et godt møde er.

> Automatisering skal fjerne glemsel, ikke nærvær.

## Opfølgning i Magnora Outbound
I Magnora Outbound planlægges [callbacks](/funktioner#moeder) direkte fra opkaldet, og leadet holdes ude af køen, til tiden kommer. Sælgeren kan sende en opfølgningsmail fra kampagnens skabelon, møderne kan abonneres på via kalenderfeed, og partnere giver feedback på hvert møde.`,
  },
];

export const posts: Post[] = [...pagePosts, ...guides.map((post) => ({ ...post, cta: guideCtas[post.slug] }))]
  .sort((a, b) => b.date.localeCompare(a.date));

export const getPost = (slug: string) => posts.find((post) => post.slug === slug);
export const getCategory = (slug: string) => categories.find((category) => category.slug === slug);
export const postsInCategory = (slug: string) => posts.filter((post) => post.category === slug);
