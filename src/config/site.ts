// Central configuration for every link on outbound.magnoramarketing.dk.
// External links to the existing Magnora Outbound system are defined ONLY here.

const appUrl = (process.env.NEXT_PUBLIC_APP_URL || "https://app.magnoramarketing.dk").replace(/\/+$/, "");

export const site = {
  name: "Magnora Outbound",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://outbound.magnoramarketing.dk").replace(/\/+$/, ""),
  locale: "da_DK",
  description:
    "Magnora Outbound er en dansk outbound-platform til telemarketing-bureauer og freelancere: power dialer, lead management, kampagnestyring, mødebooking, partner-app med mødefeedback og registrering af salg.",
  email: "mail@magnoramarketing.dk",
  /** Leads from the price calculator are delivered here. */
  leadEmail: "mail@magnoramarketing.dk",
  phoneDisplay: null as string | null,
  city: "Aarhus",
  /** Magnora Outbound is developed by Magnora Marketing. */
  developer: { name: "Magnora Marketing", domain: "magnoramarketing.dk", url: "https://magnoramarketing.dk", aboutUrl: "https://magnoramarketing.dk/om-os" },
};

/** Links into the existing Magnora Outbound system (backend). Never change its routes from here. */
export const appLinks = {
  base: appUrl,
  login: `${appUrl}/`,
  open: `${appUrl}/`,
  tryIt: `${appUrl}/`,
  dialer: `${appUrl}/`,
  admin: `${appUrl}/admin`,
  partnerPortal: `${appUrl}/kunde`,
} as const;

/** Internal routes on outbound.magnoramarketing.dk. */
export const routes = {
  home: "/",
  features: "/funktioner",
  demo: "/produktdemo",
  powerDialer: "/power-dialer",
  leadManagement: "/lead-management",
  outboundCalling: "/outbound-calling",
  outreach: "/outreach",
  integrations: "/integrationer",
  industries: "/brancher",
  pricing: "/priser",
  blog: "/blog",
  about: "/om-os",
  contact: "/kontakt",
  bookDemo: "/book-demo",
  quote: "/kontakt?emne=tilbud",
  calculator: "/priser#beregner",
  privacy: "/privatlivspolitik",
  security: "/sikkerhed",
  bureau: "/bureau",
  freelancer: "/freelancer",
  linkedin: "/linkedin-outreach",
  partnerApp: "/partner-app",
  waitlist: "/kontakt?emne=linkedin",
  linkedinOrder: "/kontakt?emne=linkedin",
} as const;

/** The two ways to use Magnora Outbound. Chosen from the header and the footer. */
export const solutions = [
  { href: routes.bureau, title: "Telemarketing-bureau", short: "Bureau", text: "Log ind som admin, opret brugere og kampagner, og styr leads på tværs af kunder", icon: "Building2" },
  { href: routes.freelancer, title: "Solo / freelancer", short: "Freelancer", text: "Plug and play: sælger og admin i samme login – ring, book og fakturér", icon: "Rocket" },
] as const;

export const productNav = [
  { href: routes.powerDialer, title: "Power Dialer", text: "Opkaldskø og browseropkald i ét flow", icon: "PhoneCall" },
  { href: routes.leadManagement, title: "Lead Management", text: "Kampagner, lister, status og import", icon: "Building2" },
  { href: routes.outboundCalling, title: "Outbound Calling", text: "Ring fra browseren med eget nummer", icon: "Headphones" },
  { href: routes.linkedin, title: "LinkedIn Outreach", text: "Tilkøb: en agent skriver med jeres målgruppe og booker møder", icon: "Send" },
  { href: routes.partnerApp, title: "Partner-app", text: "Partneren giver status og feedback efter mødet", icon: "Handshake" },
  { href: routes.features, title: "Alle funktioner", text: "Det komplette overblik", icon: "LayoutGrid" },
] as const;

export const mainNav = [
  { href: routes.demo, label: "Produktdemo" },
  { href: routes.industries, label: "Brancher" },
  { href: routes.pricing, label: "Priser" },
  { href: routes.blog, label: "Blog" },
] as const;

export const footerNav = [
  {
    title: "Løsninger",
    links: [
      { href: routes.bureau, label: "Telemarketing-bureau" },
      { href: routes.freelancer, label: "Solo / freelancer" },
      { href: routes.linkedin, label: "LinkedIn Outreach" },
      { href: routes.partnerApp, label: "Partner-app" },
      { href: routes.pricing, label: "Priser" },
    ],
  },
  {
    title: "Produkt",
    links: [
      { href: routes.features, label: "Funktioner" },
      { href: routes.demo, label: "Produktdemo" },
      { href: routes.powerDialer, label: "Power Dialer" },
      { href: routes.leadManagement, label: "Lead Management" },
      { href: routes.outboundCalling, label: "Outbound Calling" },
      { href: routes.outreach, label: "Outreach-flowet" },
      { href: routes.integrations, label: "Integrationer" },
    ],
  },
  {
    title: "Virksomhed",
    links: [
      { href: routes.home, label: "Forside" },
      { href: routes.about, label: "Om os" },
      { href: routes.industries, label: "Brancher" },
      { href: routes.pricing, label: "Priser" },
      { href: routes.blog, label: "Blog" },
      { href: routes.security, label: "Sikkerhed og GDPR" },
      { href: routes.contact, label: "Kontakt" },
    ],
  },
  {
    title: "Kom i gang",
    links: [
      { href: routes.bookDemo, label: "Book en demo" },
      { href: routes.quote, label: "Få et tilbud" },
      { href: appLinks.login, label: "Log ind", external: true },
      { href: appLinks.partnerPortal, label: "Partner-app (log ind)", external: true },
      { href: routes.privacy, label: "Privatlivspolitik" },
    ],
  },
] as const;
