// Central configuration for every link on nordcall.dk.
// External links to the existing Nordcall system are defined ONLY here.

const appUrl = (process.env.NEXT_PUBLIC_APP_URL || "https://outbound-dialer12.vercel.app").replace(/\/+$/, "");

export const site = {
  name: "Nordcall",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://nordcall.dk").replace(/\/+$/, ""),
  locale: "da_DK",
  description:
    "Nordcall samler outbound calling, power dialer, lead management og mødebooking i én dansk salgsplatform. Ring direkte fra browseren, følg op til tiden og giv dit salgsteam overblik.",
  email: "hej@nordcall.dk",
  phoneDisplay: null as string | null,
  city: "København",
};

/** Links into the existing Nordcall system (backend). Never change its routes from here. */
export const appLinks = {
  base: appUrl,
  login: `${appUrl}/`,
  open: `${appUrl}/`,
  tryIt: `${appUrl}/`,
  dialer: `${appUrl}/`,
  admin: `${appUrl}/admin`,
  partnerPortal: `${appUrl}/kunde`,
} as const;

/** Internal routes on nordcall.dk. */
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
  about: "/om-nordcall",
  contact: "/kontakt",
  bookDemo: "/book-demo",
  quote: "/kontakt?emne=tilbud",
  privacy: "/privatlivspolitik",
} as const;

export const productNav = [
  { href: routes.powerDialer, title: "Power Dialer", text: "Opkaldskø og browseropkald i ét flow", icon: "PhoneCall" },
  { href: routes.leadManagement, title: "Lead Management", text: "Kampagner, lister, status og import", icon: "Building2" },
  { href: routes.outboundCalling, title: "Outbound Calling", text: "Ring fra browseren med eget nummer", icon: "Headphones" },
  { href: routes.outreach, title: "Outreach", text: "Visionen om samlet kontakt og opfølgning", icon: "Workflow" },
  { href: routes.features, title: "Alle funktioner", text: "Det komplette overblik", icon: "LayoutGrid" },
  { href: routes.integrations, title: "Integrationer", text: "Telefoni, kalender, e-mail og import", icon: "Plug" },
] as const;

export const mainNav = [
  { href: routes.features, label: "Funktioner" },
  { href: routes.demo, label: "Produktdemo" },
  { href: routes.industries, label: "Brancher" },
  { href: routes.pricing, label: "Priser" },
  { href: routes.blog, label: "Blog" },
] as const;

export const footerNav = [
  {
    title: "Produkt",
    links: [
      { href: routes.features, label: "Funktioner" },
      { href: routes.demo, label: "Produktdemo" },
      { href: routes.powerDialer, label: "Power Dialer" },
      { href: routes.leadManagement, label: "Lead Management" },
      { href: routes.outboundCalling, label: "Outbound Calling" },
      { href: routes.outreach, label: "Outreach" },
      { href: routes.integrations, label: "Integrationer" },
    ],
  },
  {
    title: "Virksomhed",
    links: [
      { href: routes.home, label: "Forside" },
      { href: routes.about, label: "Om Nordcall" },
      { href: routes.industries, label: "Brancher" },
      { href: routes.pricing, label: "Priser" },
      { href: routes.blog, label: "Blog" },
      { href: routes.contact, label: "Kontakt" },
    ],
  },
  {
    title: "Kom i gang",
    links: [
      { href: routes.bookDemo, label: "Book en demo" },
      { href: routes.quote, label: "Få et tilbud" },
      { href: appLinks.login, label: "Log ind", external: true },
      { href: appLinks.partnerPortal, label: "Partnerportal", external: true },
      { href: routes.privacy, label: "Privatlivspolitik" },
    ],
  },
] as const;
