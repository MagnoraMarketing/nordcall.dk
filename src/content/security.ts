// Security and GDPR facts shown on /sikkerhed and the front page.
// Suppliers are deliberately not named. Certifications listed here belong to the suppliers the
// platform runs on; only list one the supplier actually holds. The stars are our own assessment.

export type SecurityArea = {
  icon: string;
  title: string;
  stars: number;
  text: string;
  certifications: string[];
  points: string[];
};

export const securityAreas: SecurityArea[] = [
  {
    icon: "Globe", title: "Hosting og drift", stars: 5,
    text: "Hjemmesiden og platformen kører hos en international hostingleverandør med drift døgnet rundt.",
    certifications: ["SOC 2 Type II", "ISO 27001", "GDPR-databehandleraftale"],
    points: ["Krypteret forbindelse (HTTPS/TLS) på alle sider", "Beskyttelse mod overbelastningsangreb", "Automatisk skalering, når trafikken stiger"],
  },
  {
    icon: "Database", title: "Database", stars: 5,
    text: "Leads, opkald og møder ligger i en administreret database hos en certificeret leverandør.",
    certifications: ["SOC 2 Type II", "GDPR-databehandleraftale"],
    points: ["Data krypteres, når de er gemt", "Hvert teams data er adskilt i databasen", "Adgang styres efter rolle"],
  },
  {
    icon: "Workflow", title: "Kode og udrulning", stars: 5,
    text: "Al kode versionsstyres hos en certificeret leverandør, og ændringer udrulles automatisk.",
    certifications: ["SOC 2 Type II", "ISO 27001"],
    points: ["Fuld historik over hver ændring", "Typetjek og kodegennemgang før udrulning", "Adskilte miljøer til test og drift"],
  },
  {
    icon: "ShieldCheck", title: "GDPR i platformen", stars: 5,
    text: "Platformen er bygget, så I kun ser og gemmer det, I har brug for.",
    certifications: ["GDPR"],
    points: ["Sælgere og partnere ser kun deres egne data", "Følsomme handlinger er forbeholdt administratorer og logges", "Optagelse af opkald kun, når den er slået til, og kunden er informeret"],
  },
];

export const securityNote =
  "Certificeringerne tilhører de leverandører, platformen drives hos – Magnora Outbound er ikke selv certificeret. Stjernerne er vores egen vurdering.";
