export type Industry = {
  slug: string; name: string; icon: string; short: string; title: string; intro: string;
  challenges: string[]; solutions: { title: string; text: string }[]; keyword: string;
};

export const industries: Industry[] = [
  {
    slug: "moedebooking-bureauer",
    name: "Mødebooking og telemarketing",
    icon: "Handshake",
    keyword: "mødebooking system",
    short: "Book møder for jeres kunder – og vis dem resultatet i deres egen portal.",
    title: "Mødebooking-system til bureauer og callcentre",
    intro: "Når I booker møder for andre virksomheder, skal både sælgere og kunder kunne se, hvad der sker. Magnora Outbound er bygget til præcis det: kampagner pr. kunde, et eget udgående nummer pr. kampagne og en partnerportal, hvor kunden ser og vurderer hvert møde.",
    challenges: ["Kunderne vil se de møder, de betaler for", "Sælgerne mangler feedback på mødernes kvalitet", "Mange kampagner og lister på én gang", "Provision skal godkendes, før den udbetales"],
    solutions: [
      { title: "En kampagne pr. kunde", text: "Opret partneren, kampagnen og upload leads i samme flow." },
      { title: "Partner-app", text: "Kunden ser alle møder i en kalender og kan abonnere på et kalenderfeed." },
      { title: "Mødefeedback", text: "Kunden vurderer hvert møde, og sælgeren ser noten i Magnora Outbound." },
      { title: "Godkend indtjening", text: "Møder og salg tæller først som indtjening, når administratoren har godkendt dem." },
    ],
  },
  {
    slug: "saas-og-it",
    name: "SaaS og IT",
    icon: "Laptop",
    keyword: "B2B salgssoftware",
    short: "Fyld kalenderen med demoer til jeres account executives.",
    title: "Outbound salg for SaaS- og IT-virksomheder",
    intro: "SDR-teams lever af mange samtaler og hurtig opfølgning. Med Magnora Outbound ringer jeres SDR'er direkte fra browseren, booker demoen, mens kunden er i røret, og sender en opfølgningsmail fra kampagnens skabelon.",
    challenges: ["For meget tid går med at finde næste nummer", "Demoer bookes uden kontekst", "Opfølgning glemmes efter en god samtale"],
    solutions: [
      { title: "Power dialer", text: "Næste lead står klar med kontaktperson, branche og antal ansatte." },
      { title: "Bookinglink pr. kampagne", text: "Åbn kalenderen, mens kunden er i røret, og book demoen." },
      { title: "Opfølgningsmail", text: "Send materialet med det samme fra en skabelon med flettefelter." },
    ],
  },
  {
    slug: "energi-og-solceller",
    name: "Energi og solceller",
    icon: "Sun",
    keyword: "telemarketing software",
    short: "Ring til erhvervskunder og book besigtigelser med fuldt overblik.",
    title: "Telemarketing-software til energi og grøn omstilling",
    intro: "Erhvervskunder skal ofte kontaktes flere gange, før de er klar. Magnora Outbound holder styr på callbacks og leadstatus, så jeres sælgere ringer på det rigtige tidspunkt – og ikke ringer til dem, der har sagt nej.",
    challenges: ["Lange beslutningsprocesser med mange opfølgninger", "Store lister fra mange regioner", "Behov for at undgå at ringe til de samme igen"],
    solutions: [
      { title: "Callbacks i køen", text: "Leads med fremtidige callbacks holdes uden for køen, til tiden kommer." },
      { title: "Leadlister pr. region", text: "Opdel kampagnen i lister og tildel sælgerne præcis de områder, de skal ringe på." },
      { title: "Ring ikke-status", text: "Afsluttede leads – ring ikke, forkert nummer – kommer ikke i køen igen." },
    ],
  },
  {
    slug: "raadgivning-og-revision",
    name: "Rådgivning og revision",
    icon: "Briefcase",
    keyword: "lead management",
    short: "Professionel kontakt til beslutningstagere uden tunge CRM-systemer.",
    title: "Lead management til rådgivere, revisorer og konsulenter",
    intro: "Rådgivere skal bruge tiden på kunderne, ikke på systemer. Magnora Outbound giver et enkelt overblik over virksomheder, historik og næste skridt – og importerer jeres eksisterende lister på få minutter.",
    challenges: ["Lister ligger spredt i regneark", "Historikken på hver virksomhed er svær at finde", "Mødebooking sker i flere kalendere"],
    solutions: [
      { title: "Import fra Excel", text: "Upload jeres lister og match kolonnerne – også danske kolonnenavne." },
      { title: "Kundehistorik", text: "Tidligere opkald, noter og møder vises i dialeren på hver virksomhed." },
      { title: "Kalenderfeed", text: "Se kampagnens møder i jeres egen kalender." },
    ],
  },
  {
    slug: "forsikring-og-finans",
    name: "Forsikring og finans",
    icon: "Landmark",
    keyword: "outbound dialer",
    short: "Struktureret opkaldsarbejde med styr på adgang og optagelser.",
    title: "Outbound dialer til forsikring og finans",
    intro: "I regulerede brancher er struktur og adgangsstyring afgørende. I Magnora Outbound bestemmer administratoren, hvem der ser hvilke kampagner, hvem der må ringe manuelt, og om samtaler optages.",
    challenges: ["Krav om styr på, hvem der ser hvilke data", "Behov for optagelse af udvalgte samtaler", "Mange sælgere på samme lister"],
    solutions: [
      { title: "Adgangsstyring", text: "Alle eller kun tildelte kampagner og leadlister pr. sælger." },
      { title: "Opkaldsoptagelse efter behov", text: "Slås til pr. sælger. Sælgeren bekræfter, at kunden er informeret." },
      { title: "Logning", text: "Følsomme handlinger er forbeholdt administratorer og logges." },
    ],
  },
  {
    slug: "rekruttering-og-bemanding",
    name: "Rekruttering og bemanding",
    icon: "Users",
    keyword: "salgsautomatisering",
    short: "Hold kontakten med virksomheder og kandidater ved lige.",
    title: "Opkaldssystem til rekruttering og bemanding",
    intro: "Bemanding handler om timing. Med Magnora Outbound følger I op på det aftalte tidspunkt, holder styr på dialogen med hver virksomhed og ser teamets aktivitet på ét dashboard.",
    challenges: ["Mange korte samtaler hver dag", "Timing er afgørende", "Ledere mangler overblik over aktiviteten"],
    solutions: [
      { title: "Hurtige resultater", text: "Vælg resultat med ét klik og gå videre til næste samtale." },
      { title: "Callbacks", text: "Planlæg tilbageopkaldet, mens I stadig taler sammen." },
      { title: "Teamets performance", text: "Opkald, møder og taletid pr. sælger på dashboardet." },
    ],
  },
];
