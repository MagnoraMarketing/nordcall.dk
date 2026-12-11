// Single source of truth for every price on outbound.magnoramarketing.dk.
// Change prices here only – the pricing page, the calculator and the structured data all read from this file.

/** Free trial: full access to the platform for 7 days, including 10 test minutes (matches the backend trial plan). Phone numbers are not included. */
export const trial = { days: 7, price: 0, minutes: 10 } as const;

/** Phone numbers are bought per number. Teams with their own SIP trunk or telephony API can connect it instead. */
export const phoneNumber = { name: "Telefonnummer", price: 99, unit: "pr. nummer pr. måned" } as const;

export type FreelancePlan = {
  id: "freelance_starter" | "freelance_professional"; name: string; price: number; minutes: number; text: string; features: string[]; highlight: boolean;
};

export const freelancePlans: FreelancePlan[] = [
  {
    id: "freelance_starter", name: "Freelance Starter", price: 500, minutes: 1000, highlight: false,
    text: "Til dig, der ringer fast hver uge og vil i gang med det samme.",
    features: ["1 bruger – sælger og admin i samme login", "1.000 minutter inkluderet pr. måned", "Power dialer og opkald i browseren", "Lead management, kampagner og import", "Sælger-/partner-app med status og feedback", "Mulighed for tilkøbsmoduler"],
  },
  {
    id: "freelance_professional", name: "Freelance Professional", price: 800, minutes: 2000, highlight: true,
    text: "Til freelanceren med flere kunder og et højt opkaldsvolumen.",
    features: ["1 bruger – sælger og admin i samme login", "2.000 minutter inkluderet pr. måned", "Alt i Freelance Starter", "Eget nummer pr. kampagne", "Registrering af møder, salg og mersalg", "Mulighed for tilkøbsmoduler"],
  },
];

/** Bureau: price per user per month. The tier is set by the total number of users and applies to all users. */
export const bureauTiers = [
  { from: 1, to: 5, price: 800, label: "1–5 brugere" },
  { from: 6, to: 10, price: 600, label: "6–10 brugere" },
  { from: 11, to: Infinity, price: 500, label: "11+ brugere" },
] as const;

export const bureauFeatures = [
  "Admin-login: opret brugere, kampagner og partnere",
  "Ubegrænset brugerbaseret anvendelse efter planen",
  "Tilføj og fjern brugere efter behov",
  "Kampagnetildeling og lead management på tværs af kunder",
  "Partner-app til jeres kunder",
  "Budgetter, provision og godkendelse af møder og salg",
  "Teamoverblik pr. sælger og kampagne",
];

export const aiVoice = { name: "AI Voice", price: 300, unit: "pr. bruger pr. måned", text: "Tilkøbsmodul, der aktiveres individuelt for hver bruger. Kan tilkøbes på både freelance- og bureaupakkerne." } as const;

/** LinkedIn Outreach: an agent that writes with the target audience on LinkedIn. Add-on to every plan. */
export const linkedinAgent = { name: "LinkedIn Outreach", price: 499, unit: "pr. agent pr. måned", text: "Tilkøb til alle pakker: en agent, der skriver med jeres målgruppe på LinkedIn og lægger leads og møder i en kampagne." } as const;

export const enterprise = {
  name: "Enterprise", price: 1000, unit: "pr. måned for hele bureauets konto",
  text: "Opgradering til bureaupakken med helt ubegrænset AI Voice-forbrug for hele kontoen.",
  features: ["Gælder hele bureauets konto", "Helt ubegrænset AI Voice-forbrug", "Separat tilvalg til bureaupakken"],
} as const;

/**
 * Whether AI Voice and Enterprise can be bought in the Magnora Outbound system today.
 * Set to true when the modules are live in the system and in billing; the site then drops the "lanceres snart" label.
 */
export const modulesLive = { aiVoice: false, enterprise: false } as const;

/** "From" prices shown on the site. Exact prices per plan and tier are given in the price calculator and in quotes. */
export const fromPrice = {
  freelance: Math.min(...freelancePlans.map((p) => p.price)),
  bureau: Math.min(...bureauTiers.map((t) => t.price)),
  enterprise: enterprise.price,
} as const;

export const bureauPricePerUser = (users: number) =>
  (bureauTiers.find((tier) => users >= tier.from && users <= tier.to) ?? bureauTiers[bureauTiers.length - 1]).price;

export type Selection =
  | { kind: "freelance"; planId: FreelancePlan["id"]; aiVoice: boolean }
  | { kind: "bureau"; users: number; aiVoiceUsers: number; enterprise: boolean };

export type Line = { label: string; detail: string; amount: number };

/** Monthly price lines and total (DKK, excl. any taxes) for a selection. */
export function monthlyPrice(selection: Selection, conv: (dkk: number) => number = (n) => n): { lines: Line[]; total: number } {
  const lines: Line[] = [];
  if (selection.kind === "freelance") {
    const plan = freelancePlans.find((p) => p.id === selection.planId) ?? freelancePlans[0];
    lines.push({ label: plan.name, detail: `1 bruger · ${plan.minutes.toLocaleString("da-DK")} minutter`, amount: conv(plan.price) });
    if (selection.aiVoice) lines.push({ label: aiVoice.name, detail: `1 bruger × ${conv(aiVoice.price)} kr.`, amount: conv(aiVoice.price) });
  } else {
    const users = Math.max(1, Math.round(selection.users));
    const perUser = conv(bureauPricePerUser(users));
    lines.push({ label: "Bureau", detail: `${users} ${users === 1 ? "bruger" : "brugere"} × ${perUser.toLocaleString("da-DK")} kr.`, amount: users * perUser });
    const voiceUsers = Math.min(users, Math.max(0, Math.round(selection.aiVoiceUsers)));
    if (voiceUsers > 0) lines.push({ label: aiVoice.name, detail: `${voiceUsers} ${voiceUsers === 1 ? "bruger" : "brugere"} × ${conv(aiVoice.price)} kr.`, amount: voiceUsers * conv(aiVoice.price) });
    if (selection.enterprise) lines.push({ label: enterprise.name, detail: "Hele kontoen · ubegrænset AI Voice", amount: conv(enterprise.price) });
  }
  return { lines, total: lines.reduce((sum, line) => sum + line.amount, 0) };
}

/** Danish kroner are pegged to the euro. Outside Danish every price is shown in euro, rounded to whole euros per unit price. */
export const DKK_PER_EUR = 7.46;
export const eurPrice = (dkk: number) => Math.round(dkk / DKK_PER_EUR);

export const kr = (amount: number) => `${amount.toLocaleString("da-DK")} kr.`;
