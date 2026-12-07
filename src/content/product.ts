// Every feature below exists in the Nordcall system and is documented in docs/FUNKTIONSRAPPORT.md.
// Status "soon" is used ONLY for ideas that are not built yet.

export const shots = {
  dashboard: { src: "/images/product/dashboard.webp", alt: "Nordcall-overblik med opkald i dag, samtaler, bookede møder, budget og opkaldsaktivitet" },
  dialer: { src: "/images/product/dialer.webp", alt: "Nordcall power dialer med næste lead i opkaldskøen og virksomhedsoplysninger" },
  call: { src: "/images/product/call-interface.webp", alt: "Aktivt opkald i Nordcall med status Forbundet, timer, resultatknapper og samtalenoter" },
  leads: { src: "/images/product/leads.webp", alt: "Virksomhedslisten i Nordcall med leadstatus, filtre og eksport" },
  statistics: { src: "/images/product/statistics.webp", alt: "Administratoroverblik med opkald, forbundne samtaler, bookede møder og resultater pr. kampagne" },
  adminHome: { src: "/images/product/admin-home.webp", alt: "Administrators forside med systemtjek og status for hver kampagne" },
  campaigns: { src: "/images/product/campaigns.webp", alt: "Kampagner i Nordcall med kalender, opfølgningsmail og udgående nummer" },
  settings: { src: "/images/product/settings.webp", alt: "Indstillinger i Nordcall med profil, adgangskode og mikrofontjek" },
  budget: { src: "/images/product/budget.webp", alt: "Sælgerens budget med møder pr. dag, provision og fremdrift" },
  budgetAdmin: { src: "/images/product/budget-admin.webp", alt: "Budgetadministration med standardbudget og budget pr. sælger" },
  callbacks: { src: "/images/product/callbacks.webp", alt: "Callbacks i Nordcall med tidspunkt, virksomhed og noter" },
  meetings: { src: "/images/product/meetings.webp", alt: "Møder i Nordcall med mødetype, status og partnerfeedback" },
  history: { src: "/images/product/call-history.webp", alt: "Opkaldshistorik med status, resultat og varighed" },
  messages: { src: "/images/product/messages.webp", alt: "Teambeskeder i Nordcall" },
  dialpad: { src: "/images/product/dialpad.webp", alt: "Dialpad til manuelle opkald direkte fra browseren" },
  games: { src: "/images/product/games.webp", alt: "WhoIsTheBest – pausespil med fælles leaderboard i Nordcall" },
  team: { src: "/images/product/team.webp", alt: "Brugere og tildelinger: roller, kampagneadgang og opkaldsrettigheder" },
  partners: { src: "/images/product/partners.webp", alt: "Samarbejdspartnere med kampagner og kundelogins" },
  feedback: { src: "/images/product/meeting-feedback.webp", alt: "Mødefeedback fra samarbejdspartnere med overskredne møder" },
  earnings: { src: "/images/product/earnings.webp", alt: "Godkendelse af møder, salg og mersalg" },
  numbers: { src: "/images/product/phone-numbers.webp", alt: "Telefonnumre og udgående nummer pr. kampagne" },
  subscription: { src: "/images/product/subscription.webp", alt: "Abonnement med plan og forbrugte taleminutter" },
  import: { src: "/images/product/import.webp", alt: "Import af leads fra CSV eller Excel til en kampagne" },
  partnerPortal: { src: "/images/product/partner-portal.webp", alt: "Partnerportalen med kalender over bookede møder" },
  login: { src: "/images/product/login.webp", alt: "Login til Nordcall med QR-kode til mobilappen" },
  mobile: { src: "/images/product/mobile-dashboard.webp", alt: "Nordcall-overblikket på en mobiltelefon" },
} as const;

export type ShotKey = keyof typeof shots;

export type Feature = {
  title: string; text: string; icon: string; shot?: ShotKey; audience: string;
};

export const featureGroups: { id: string; eyebrow: string; title: string; text: string; features: Feature[] }[] = [
  {
    id: "opkald",
    eyebrow: "Opkald og dialer",
    title: "Ring mere. Skriv mindre.",
    text: "Sælgeren åbner sin kø og ringer direkte fra browseren. Resultat, noter og næste skridt gemmes i samme bevægelse.",
    features: [
      { title: "Power dialer med opkaldskø", text: "Næste lead står klar med alle oplysninger. Vælg kampagne og leadliste, tryk Ring op, og gå videre.", icon: "PhoneCall", shot: "dialer", audience: "Sælgere" },
      { title: "Opkald direkte i browseren", text: "Ring med headset uden ekstra software. Live status, timer og en klar besked, hvis et opkald afvises.", icon: "Headphones", shot: "call", audience: "Sælgere" },
      { title: "Resultat med ét klik", text: "Interesseret, Møde booket, Ring tilbage, Intet svar, Ikke interesseret eller Forkert nummer – med noter.", icon: "ListChecks", shot: "call", audience: "Sælgere" },
      { title: "Manuelle opkald og dialpad", text: "Ring til et nummer uden for listen. Administrator bestemmer, hvem der må ringe manuelt.", icon: "Phone", shot: "dialpad", audience: "Sælgere" },
      { title: "Opkaldshistorik og eksport", text: "Alle opkald med status, resultat og varighed. Eksportér til CSV med ét klik.", icon: "Activity", shot: "history", audience: "Sælgere og ledere" },
      { title: "Valgfri opkaldsoptagelse", text: "Slås til pr. sælger af administratoren. Sælgeren bekræfter, at modparten er informeret.", icon: "ShieldCheck", audience: "Administratorer" },
    ],
  },
  {
    id: "leads",
    eyebrow: "Leads og kampagner",
    title: "Hele pipelinen samlet ét sted.",
    text: "Kampagner, leadlister og virksomheder er bygget til outbound – med status, filtre og import, der faktisk virker.",
    features: [
      { title: "Lead management", text: "Virksomheder med 11 statusser, filtre på by, branche, antal ansatte, sælger og seneste kontakt.", icon: "Building2", shot: "leads", audience: "Ledere og administratorer" },
      { title: "Import fra CSV og Excel", text: "Upload, match kolonner – også danske kolonnenavne – og importér. Dubletter i filen springes over.", icon: "FileSpreadsheet", shot: "import", audience: "Administratorer" },
      { title: "Kampagner og leadlister", text: "Organisér leads i kampagner og lister, og tildel sælgere præcis de lister, de skal ringe på.", icon: "Megaphone", shot: "campaigns", audience: "Administratorer" },
      { title: "Eget nummer pr. kampagne", text: "Hver kampagne ringer fra sit eget udgående nummer, valgt af administratoren.", icon: "PhoneForwarded", shot: "numbers", audience: "Administratorer" },
      { title: "Opfølgningsmail efter samtalen", text: "Send en mail fra kampagnens skabelon med flettefelter – direkte fra dialeren.", icon: "Mail", shot: "campaigns", audience: "Sælgere" },
      { title: "Adgangsstyring", text: "Giv sælgere adgang til alle kampagner eller kun de tildelte. Data er altid adskilt pr. team.", icon: "KeyRound", shot: "team", audience: "Administratorer" },
    ],
  },
  {
    id: "moeder",
    eyebrow: "Møder og opfølgning",
    title: "Ingen opfølgning falder mellem to stole.",
    text: "Callbacks, møder og partnerfeedback hænger sammen, så hver samtale fører til et næste skridt.",
    features: [
      { title: "Callbacks til tiden", text: "Planlæg tilbageopkald fra samtalen. Leads med fremtidige callbacks holdes ude af køen til tiden kommer.", icon: "CalendarClock", shot: "callbacks", audience: "Sælgere" },
      { title: "Mødebooking", text: "Book online-, fysiske og telefonmøder direkte fra opkaldet – med kampagnens bookinglink ved hånden.", icon: "CalendarDays", shot: "meetings", audience: "Sælgere" },
      { title: "Partner-app", text: "Jeres kunder ser alle møder booket til dem i en kalender og kan abonnere på et kalenderfeed.", icon: "Handshake", shot: "partnerPortal", audience: "Samarbejdspartnere" },
      { title: "Feedback på hvert møde", text: "Partneren vurderer mødet: godt, mindre godt eller ikke kvalificeret – og sælgeren ser noten.", icon: "ClipboardCheck", shot: "feedback", audience: "Sælgere og partnere" },
    ],
  },
  {
    id: "ledelse",
    eyebrow: "Overblik og motivation",
    title: "Mål, der motiverer. Tal, man kan stole på.",
    text: "Ledere ser hele teamet og hver kampagne. Sælgere ser deres eget tempo, budget og provision – live.",
    features: [
      { title: "Personligt dashboard", text: "Opkald i dag, samtaler, møder, konverteringsrate, ugens aktivitet og dagens mål.", icon: "Gauge", shot: "dashboard", audience: "Sælgere" },
      { title: "Teamoverblik pr. kampagne", text: "Opkald, forbundne samtaler, møder og taletid de seneste 30 dage – for hele teamet og hver kampagne.", icon: "BarChart3", shot: "statistics", audience: "Ledere" },
      { title: "Budget og provision", text: "Møder pr. dag, uge- og månedsmål og provision pr. møde og salg med live fremdrift.", icon: "Target", shot: "budget", audience: "Sælgere og ledere" },
      { title: "Godkend indtjening", text: "Administrator godkender møder, salg og mersalg, før de tæller som indtjening.", icon: "BadgeCheck", shot: "earnings", audience: "Administratorer" },
      { title: "Teambeskeder", text: "Send en besked til hele teamet, en kampagne eller en enkelt leadliste.", icon: "MessageSquareText", shot: "messages", audience: "Ledere" },
      { title: "Spil og konkurrence", text: "Magnora Empire og WhoIsTheBest gør resultater synlige og pauserne sjovere.", icon: "Trophy", shot: "games", audience: "Hele teamet" },
    ],
  },
];

export const allFeatures = featureGroups.flatMap((group) => group.features);

/** Product tour chapters (like a video with chapters, but real screenshots). */
export const tour: { shot: ShotKey; title: string; text: string }[] = [
  { shot: "adminHome", title: "Systemtjek", text: "Se med det samme, om kampagner, leads, numre og sælgere er klar til at ringe." },
  { shot: "import", title: "Importér leads", text: "Upload en CSV- eller Excel-fil, match kolonnerne og læg leads direkte i en kampagne." },
  { shot: "dashboard", title: "Overblik", text: "Sælgerens dag: opkald, samtaler, møder, budget og aktivitet." },
  { shot: "dialer", title: "Power dialer", text: "Næste lead står klar med alle oplysninger og tidligere kontakt." },
  { shot: "call", title: "Opkald i browseren", text: "Forbundet på sekunder. Vælg resultat, skriv noter, planlæg callback." },
  { shot: "callbacks", title: "Callbacks", text: "Opfølgninger på det rigtige tidspunkt – ingen glemte aftaler." },
  { shot: "meetings", title: "Møder og feedback", text: "Bookede møder med partnerens vurdering, når mødet er holdt." },
  { shot: "statistics", title: "Teamets resultater", text: "Opkald, forbundne samtaler og møder fordelt på kampagner." },
  { shot: "budget", title: "Budget og provision", text: "Mål og indtjening opdateres live, hver gang et møde bookes." },
  { shot: "partnerPortal", title: "Partner-app", text: "Jeres kunder ser deres møder i en kalender og giver feedback." },
];

export const integrations: { name: string; text: string; icon: string; status: "live" | "soon" | "addon"; category: string }[] = [
  { name: "Telefoni via Telnyx", text: "Opkald direkte i browseren (WebRTC), udgående numre pr. kampagne og opkaldsstatus i realtid.", icon: "PhoneCall", status: "live", category: "Telefoni" },
  { name: "Kalenderfeed (ICS)", text: "Abonnér på en kampagnes møder i Google Kalender, Outlook eller Apple Kalender.", icon: "CalendarDays", status: "live", category: "Kalender" },
  { name: "Bookinglink pr. kampagne", text: "Tilknyt jeres eget bookinglink, så sælgeren kan åbne kalenderen, mens kunden er i røret.", icon: "CalendarClock", status: "live", category: "Kalender" },
  { name: "E-mail via Resend", text: "Opfølgningsmails efter samtalen fra kampagnens skabelon og jeres eget domæne.", icon: "Mail", status: "live", category: "E-mail" },
  { name: "CSV og Excel", text: "Import af CSV, TSV, TXT og .xlsx med kolonnematch. Eksport af leads og opkald til CSV.", icon: "FileSpreadsheet", status: "live", category: "Data" },
  { name: "Mobilapp (PWA)", text: "Føj Nordcall til hjemmeskærmen på mobilen – scan QR-koden på loginsiden.", icon: "Smartphone", status: "live", category: "Apps" },
  { name: "LinkedIn Outreach-modul", text: "Automatisk outreach på LinkedIn. Svar og bookinger oprettes som en kampagne i Nordcall, klar til opkald.", icon: "Send", status: "addon", category: "Tilkøbsmodul" },
  { name: "Timer og fakturering", text: "Registrér arbejdstimer pr. kunde og kampagne, og få et overblik, der nemt kan faktureres.", icon: "Timer", status: "addon", category: "Tilkøbsmodul" },
  { name: "CRM-synkronisering", text: "Synkronisering af leads og resultater med eksterne CRM-systemer.", icon: "Repeat", status: "soon", category: "CRM" },
];

export const plans = [
  {
    id: "trial", name: "Prøveperiode", price: "0", unit: "kr.", period: "7 dage", minutes: "10 minutters taletid",
    text: "Prøv hele platformen med dit eget team – uden kreditkort.", highlight: false,
    features: ["Alle funktioner", "Opkald direkte i browseren", "Import af leads", "Uden kreditkort"],
    cta: { label: "Prøv systemet", app: true },
  },
  {
    id: "1000", name: "Outbound 1.000", price: "500", unit: "kr./md.", period: "pr. freelancer eller team", minutes: "1.000 minutters taletid pr. måned",
    text: "Til det mindre salgsteam, der ringer fast hver uge.", highlight: false,
    features: ["Power dialer og dialpad", "Kampagner, leadlister og import", "Callbacks, møder og partnerportal", "Budget, mål og teamoverblik"],
    cta: { label: "Få et tilbud", app: false },
  },
  {
    id: "2000", name: "Outbound 2.000", price: "800", unit: "kr./md.", period: "pr. freelancer eller team", minutes: "2.000 minutters taletid pr. måned",
    text: "Til teams med flere sælgere og flere kampagner i gang.", highlight: true,
    features: ["Alt i Outbound 1.000", "Dobbelt så meget taletid", "Eget nummer pr. kampagne", "Godkendelse af indtjening"],
    cta: { label: "Book en demo", app: false },
  },
] as const;

export const faqs = [
  { q: "Hvad er Nordcall?", a: "Nordcall er en dansk salgsplatform til outbound salg. Den samler power dialer, opkald i browseren, lead management, callbacks, mødebooking, partnerfeedback og teamets mål i ét system." },
  { q: "Skal vi installere noget for at ringe?", a: "Nej. Sælgerne ringer direkte fra browseren med et headset. Telefonien kører via Telnyx, og hver kampagne kan have sit eget udgående nummer." },
  { q: "Kan vi importere vores eksisterende leads?", a: "Ja. Upload en CSV-, TSV-, TXT- eller Excel-fil, match kolonnerne, og vælg kampagne. Dubletter i filen springes over, og ugyldige numre holdes ude af opkaldskøen." },
  { q: "Kan vores kunder se de møder, vi booker for dem?", a: "Ja. Samarbejdspartnere får deres eget login til partner-appen, hvor de ser alle møder i en kalender, kan abonnere på et kalenderfeed og giver feedback på hvert møde." },
  { q: "Understøtter Nordcall LinkedIn?", a: "LinkedIn Outreach er et tilkøbsmodul, der lanceres snart. Det kontakter jeres målgruppe på LinkedIn og opretter svar og bookinger som en kampagne, I kan ringe op. Skriv dig på ventelisten for at høre mere." },
  { q: "Er Nordcall til bureauer eller freelancere?", a: "Begge. Bureauer får kampagnetildeling, lead management på tværs af kunder og godkendelse af møder og salg. Freelancere kommer i gang på få minutter alene. Prisen er den samme." },
  { q: "Hvordan er vores data beskyttet?", a: "Hvert teams data er adskilt i databasen. Sælgere og partnere ser kun det, der er relevant for dem, og følsomme handlinger er forbeholdt administratorer og logges." },
  { q: "Hvad koster Nordcall?", a: "Der er en gratis prøveperiode med 10 minutters taletid i 7 dage. Derefter vælger I en plan efter, hvor meget taletid teamet bruger. Se priserne, eller kontakt os for et tilbud." },
  { q: "Hvordan logger jeg ind?", a: "Brug knappen Log ind øverst på siden. Den fører til Nordcall-systemet, hvor sælgere og administratorer logger ind. Partnere logger ind via partner-appen." },
];

export const stats = [
  { value: "1 klik", label: "fra lead til opkald" },
  { value: "11", label: "leadstatusser ud af boksen" },
  { value: "0", label: "programmer at installere" },
  { value: "3", label: "roller: sælger, admin og partner" },
];
