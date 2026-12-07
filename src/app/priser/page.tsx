import Link from "next/link";
import { Check, Minus, Sparkles } from "lucide-react";
import { appLinks, routes } from "@/config/site";
import { aiVoice, bureauFeatures, bureauTiers, enterprise, freelancePlans, fromPrice, kr, modulesLive, phoneNumber, trial } from "@/content/pricing";
import { CtaBand, Faq, JsonLd, PageHero } from "@/components/sections";
import { PriceCalculator } from "@/components/price-calculator";
import { AddonModules } from "@/components/solutions";
import { Icon } from "@/components/icon";
import { Reveal } from "@/components/reveal";
import { ButtonLink, SectionHeading, StatusBadge } from "@/components/ui";
import { breadcrumbSchema, faqSchema, pageMetadata, softwareSchema } from "@/lib/seo";

const crumbs = [{ name: "Forside", path: "/" }, { name: "Priser", path: routes.pricing }];

export const metadata = pageMetadata({
  title: "Priser – Freelance, Bureau og Enterprise",
  description: "Ringesystem og mødebooking til freelancere fra 500 kr./md. Bureau fra 500 kr. pr. bruger pr. måned og Enterprise fra 1.000 kr./md. Telefonnumre 99 kr./md. 7 dages gratis prøve med fuld adgang.",
  path: routes.pricing,
});

const priceFaqs = [
  { q: "Hvordan fungerer prøveperioden?", a: `Alle nye konti får ${trial.days} dages gratis adgang til hele platformen: kampagner, import, power dialer, partner-app og statistik. Taletid og telefonnumre er ikke med i prøven. Har I egen SIP-trunk eller telefoni-API, kan den kobles på dialeren – kontakt os, så hjælper vi med opsætningen. Ellers tilkøber I taletid og telefonnumre. Der er ingen betaling for selve prøven, og når den udløber, vælger I en pakke.` },
  { q: "Hvad koster et telefonnummer?", a: `Et telefonnummer koster ${kr(phoneNumber.price)} pr. nummer pr. måned. Hver kampagne kan have sit eget udgående nummer, og I tilkøber kun de numre, I bruger.` },
  { q: "Kan vi bruge vores egen telefoni?", a: "Ja. Har I egen SIP-trunk eller telefoni-API, kan den kobles på dialeren i stedet for vores telefonnumre og taletid. Kontakt os, så gennemgår vi opsætningen med jer." },
  { q: "Hvordan beregnes bureauprisen?", a: `Bureauer betaler pr. bruger fra ${kr(fromPrice.bureau)} pr. måned. Prisen pr. bruger falder, jo flere brugere I er, og gælder alle brugere på kontoen. Brug prisberegneren, eller kontakt os for et konkret tilbud.` },
  { q: "Kan vi tilføje og fjerne brugere?", a: "Ja. Bureaupakken er fleksibel, så I kan tilføje og fjerne brugere efter behov. Prisen følger det aktuelle antal brugere." },
  { q: "Hvordan virker AI Voice?", a: `AI Voice er et tilkøbsmodul til ${kr(aiVoice.price)} pr. bruger pr. måned. Det aktiveres individuelt for hver bruger og lægges oven i abonnementet. Det kan tilkøbes på både freelance- og bureaupakkerne.` },
  { q: "Hvad er Enterprise?", a: `Enterprise er en opgradering til bureaupakken fra ${kr(enterprise.price)} pr. måned for hele kontoen. Den giver helt ubegrænset AI Voice-forbrug.` },
  { q: "Kan vi få et skriftligt tilbud?", a: "Ja. Kontakt os, så sender vi et tilbud med de aktuelle vilkår." },
];

type Cell = boolean | string;
const compare: { label: string; starter: Cell; pro: Cell; bureau: Cell; ent: Cell }[] = [
  { label: "Pris", starter: `Fra ${kr(fromPrice.freelance)}/md.`, pro: "Efter forbrug", bureau: `Fra ${kr(fromPrice.bureau)}/bruger/md.`, ent: `Fra ${kr(fromPrice.enterprise)}/md.` },
  { label: "Brugere", starter: "1", pro: "1", bureau: "Fleksibelt antal", ent: "Hele kontoen" },
  { label: "Anvendelse", starter: "1.000 min. / md.", pro: "2.000 min. / md.", bureau: "Ubegrænset pr. bruger", ent: "Ubegrænset pr. bruger" },
  { label: "Login", starter: "Sælger + admin i ét", pro: "Sælger + admin i ét", bureau: "Admin opretter brugere", ent: "Admin opretter brugere" },
  { label: "Power dialer og browseropkald", starter: true, pro: true, bureau: true, ent: true },
  { label: "Lead management og kampagner", starter: true, pro: true, bureau: true, ent: true },
  { label: "Sælger-/partner-app med status og feedback", starter: true, pro: true, bureau: true, ent: true },
  { label: "Registrering af møder og salg", starter: true, pro: true, bureau: true, ent: true },
  { label: "Kampagnetildeling til flere sælgere", starter: false, pro: false, bureau: true, ent: true },
  { label: "Godkendelse og provision pr. sælger", starter: false, pro: false, bureau: true, ent: true },
  { label: "Fakturering via API (tilkøb, snart)", starter: "Tilkøb", pro: "Tilkøb", bureau: "Tilkøb", ent: "Tilkøb" },
  { label: "AI Voice", starter: "+300 kr./md.", pro: "+300 kr./md.", bureau: "+300 kr./bruger", ent: "Ubegrænset forbrug" },
  { label: "Telefonnummer", starter: "+99 kr./md.", pro: "+99 kr./md.", bureau: "+99 kr./md. pr. nummer", ent: "+99 kr./md. pr. nummer" },
  { label: "Egen SIP-trunk / telefoni-API", starter: "Efter aftale", pro: "Efter aftale", bureau: "Efter aftale", ent: "Efter aftale" },
];

const cell = (value: Cell) => value === true
  ? <Check className="mx-auto h-5 w-5 text-electric-500" aria-label="Inkluderet" />
  : value === false ? <Minus className="mx-auto h-5 w-5 text-ink-200" aria-label="Ikke inkluderet" /> : <span>{value}</span>;

export default function PricingPage() {
  return (
    <>
      <JsonLd data={[breadcrumbSchema(crumbs), faqSchema(priceFaqs), softwareSchema]} />
      <PageHero eyebrow="Priser" crumbs={crumbs} actions={false}
        title={<>Priser til <span className="text-gradient">freelancere og bureauer</span></>}
        text={`Vælg et fast abonnement som freelancer, eller betal pr. bruger som bureau. Alle starter med ${trial.days} dages gratis prøve med fuld adgang til platformen. Taletid og telefonnumre tilkøbes – eller kobl jeres egen SIP-trunk eller telefoni-API på.`}>
        <nav aria-label="Prissektioner" className="mt-8 flex flex-wrap gap-2">
          {[["#freelance", "1 · Freelance"], ["#bureau", "2 · Bureau"], ["#enterprise", "3 · Enterprise"], ["#beregner", "Beregn pris"]].map(([href, label]) => (
            <a key={href} href={href} className="rounded-full bg-white px-4 py-2.5 text-sm font-bold text-navy-900 shadow-card ring-1 ring-ink-100 transition hover:ring-electric-300">{label}</a>
          ))}
        </nav>
      </PageHero>

      {/* 1 · FREELANCE */}
      <section id="freelance" className="scroll-mt-24 py-20 sm:py-24">
        <div className="container">
          <SectionHeading eyebrow="1 · Freelance" title="To abonnementer til dig, der arbejder alene" text="Fast månedlig pris for én bruger med minutter inkluderet. Du er både sælger og admin i samme login – og kan tilkøbe AI Voice og fakturering via API." />
          <div className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-2">
            {freelancePlans.map((plan, i) => (
              <Reveal key={plan.id} delay={i * 80} className="h-full">
                <article className={`relative flex h-full flex-col rounded-[2rem] p-8 ${plan.highlight ? "bg-navy-900 text-white shadow-glow ring-1 ring-electric-400/40" : "bg-white shadow-card ring-1 ring-ink-100"}`}>
                  {plan.highlight && <span className="absolute -top-3 left-8 rounded-full bg-electric-500 px-3 py-1 text-xs font-bold text-white">Mest taletid</span>}
                  <h3 className={`text-xl font-bold ${plan.highlight ? "!text-white" : ""}`}>{plan.name}</h3>
                  <p className={`mt-2 ${plan.highlight ? "text-ink-300" : "text-ink-500"}`}>{plan.text}</p>
                  {i === 0
                    ? <p className="mt-6 flex items-end gap-2"><span className={`pb-1.5 text-lg font-bold ${plan.highlight ? "text-ink-300" : "text-ink-500"}`}>Fra</span><span className="font-display text-5xl font-extrabold">{fromPrice.freelance.toLocaleString("da-DK")}</span><span className={plan.highlight ? "text-ink-300" : "text-ink-500"}>kr./md.</span></p>
                    : <p className="mt-6 flex items-end gap-2"><span className="font-display text-3xl font-extrabold sm:text-4xl">Efter forbrug</span></p>}
                  <p className={`text-sm ${plan.highlight ? "text-ink-300" : "text-ink-400"}`}>{plan.minutes.toLocaleString("da-DK")} minutter inkluderet pr. måned{i > 0 && <> · <a href="#beregner" className="font-bold text-electric-300 hover:text-white">beregn din pris</a></>}</p>
                  <ul className="mt-7 flex-1 space-y-3">
                    {plan.features.map((f) => <li key={f} className="flex gap-3"><Check className={`mt-0.5 h-5 w-5 shrink-0 ${plan.highlight ? "text-electric-300" : "text-electric-500"}`} aria-hidden />{f}</li>)}
                  </ul>
                  <div className="mt-8 grid gap-2">
                    <ButtonLink href={appLinks.tryIt} external variant={plan.highlight ? "light" : "primary"} className="w-full justify-center">Start gratis prøve</ButtonLink>
                    <p className={`text-center text-xs ${plan.highlight ? "text-ink-400" : "text-ink-400"}`}>{trial.days} dages gratis prøve · fuld adgang</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 2 · BUREAU */}
      <section id="bureau" className="scroll-mt-24 bg-ink-50 py-20 sm:py-24">
        <div className="container">
          <SectionHeading eyebrow="2 · Bureau" title="Betal pr. bruger – jo flere, jo billigere" text="Fleksibel brugerbaseret pris. Tilføj og fjern brugere efter behov – prisen pr. bruger følger det samlede antal." />
          <p className="mt-6 text-center"><span className="text-lg font-bold text-ink-500">Fra </span><span className="font-display text-4xl font-extrabold text-navy-900">{fromPrice.bureau.toLocaleString("da-DK")}</span><span className="text-ink-500"> kr. pr. bruger pr. måned</span></p>
          <div className="mx-auto mt-12 grid max-w-5xl gap-6 lg:grid-cols-[1.2fr_1fr]">
            <Reveal>
              <div className="grid gap-4 sm:grid-cols-3">
                {bureauTiers.map((tier, i) => (
                  <div key={tier.label} className={`flex flex-col rounded-[1.75rem] p-6 text-center ${i === 2 ? "bg-navy-900 text-white shadow-glow" : "bg-white shadow-card ring-1 ring-ink-100"}`}>
                    <p className={`text-sm font-bold uppercase tracking-[0.12em] ${i === 2 ? "text-electric-300" : "text-electric-600"}`}>{tier.label}</p>
                    <p className="mt-4 font-display text-2xl font-extrabold">{["Startpris", "Mængderabat", "Laveste pris"][i]}</p>
                    <p className={`mt-1 text-sm ${i === 2 ? "text-ink-300" : "text-ink-500"}`}>{["pr. bruger pr. måned", "lavere pris pr. bruger", `fra ${kr(fromPrice.bureau)} pr. bruger`][i]}</p>
                  </div>
                ))}
              </div>
            </Reveal>
            <Reveal delay={100} className="h-full">
              <div className="card h-full p-7">
                <h3 className="text-lg font-bold">Alle brugere får</h3>
                <ul className="mt-5 space-y-3">
                  {bureauFeatures.map((f) => <li key={f} className="flex gap-3 text-ink-700"><Check className="mt-0.5 h-5 w-5 shrink-0 text-electric-500" aria-hidden />{f}</li>)}
                </ul>
                <div className="mt-7 flex flex-wrap gap-2">
                  <ButtonLink href={routes.bookDemo} arrow>Book en demo</ButtonLink>
                  <ButtonLink href={routes.bureau} variant="secondary">Om bureauløsningen</ButtonLink>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3 · ENTERPRISE + ADD-ONS */}
      <section id="enterprise" className="scroll-mt-24 py-20 sm:py-24">
        <div className="container">
          <SectionHeading eyebrow="3 · Enterprise og tilvalg" title="Opgradér med AI Voice og Enterprise" text="Tilvalg vises separat og lægges oven i abonnementet, så I altid kan se den samlede pris." />
          <div className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-2">
            <Reveal className="h-full">
              <article className="card flex h-full flex-col p-8">
                <div className="flex items-start justify-between gap-4">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-electric-50 text-electric-600 ring-1 ring-electric-100"><Icon name="Headphones" className="h-[22px] w-[22px]" /></span>
                  {!modulesLive.aiVoice && <StatusBadge status="addon" />}
                </div>
                <p className="mt-6 text-xs font-bold uppercase tracking-[0.14em] text-ink-400">Tilkøbsmodul · Freelance og Bureau</p>
                <h3 className="mt-1 text-2xl font-extrabold">{aiVoice.name}</h3>
                <p className="mt-3 flex items-end gap-2"><span className="font-display text-4xl font-extrabold">{aiVoice.price}</span><span className="text-ink-500">kr. {aiVoice.unit}</span></p>
                <ul className="mt-6 flex-1 space-y-3">
                  {["Aktiveres individuelt for hver bruger", "Lægges automatisk oven i abonnementet", "Kan tilkøbes på alle pakker"].map((f) => <li key={f} className="flex gap-3 text-ink-700"><Check className="mt-0.5 h-5 w-5 shrink-0 text-electric-500" aria-hidden />{f}</li>)}
                </ul>
              </article>
            </Reveal>
            <Reveal delay={100} className="h-full">
              <article className="relative flex h-full flex-col overflow-hidden rounded-[2rem] bg-navy-900 p-8 text-white shadow-glow">
                <div className="bg-grid-dark pointer-events-none absolute inset-0 opacity-50" aria-hidden />
                <div className="relative flex items-start justify-between gap-4">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-electric-400 to-electric-600"><Sparkles className="h-[22px] w-[22px]" aria-hidden /></span>
                  {modulesLive.enterprise ? <span className="rounded-full bg-electric-500 px-3 py-1 text-xs font-bold">Opgradering</span> : <StatusBadge status="addon" />}
                </div>
                <p className="relative mt-6 text-xs font-bold uppercase tracking-[0.14em] text-electric-300">Opgradering til Bureau</p>
                <h3 className="relative mt-1 text-2xl font-extrabold !text-white">{enterprise.name}</h3>
                <p className="relative mt-3 flex items-end gap-2"><span className="pb-1 text-lg font-bold text-ink-300">Fra</span><span className="font-display text-4xl font-extrabold">{fromPrice.enterprise.toLocaleString("da-DK")}</span><span className="text-ink-300">kr. {enterprise.unit}</span></p>
                <ul className="relative mt-6 flex-1 space-y-3">
                  {enterprise.features.map((f) => <li key={f} className="flex gap-3 text-ink-200"><Check className="mt-0.5 h-5 w-5 shrink-0 text-electric-300" aria-hidden />{f}</li>)}
                </ul>
                <div className="relative mt-8"><ButtonLink href={routes.quote} variant="light" arrow>Spørg om Enterprise</ButtonLink></div>
              </article>
            </Reveal>
          </div>

          <Reveal>
            <article className="card mx-auto mt-6 grid max-w-5xl gap-6 p-8 md:grid-cols-[auto_1fr_auto] md:items-center">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-electric-50 text-electric-600 ring-1 ring-electric-100"><Icon name="PhoneCall" className="h-[22px] w-[22px]" /></span>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-ink-400">Telefoni · alle pakker</p>
                <h3 className="mt-1 text-2xl font-extrabold">Telefonnumre og taletid</h3>
                <p className="mt-2 max-w-xl text-ink-500">Hver kampagne kan ringe fra sit eget nummer. Taletid og numre er ikke med i prøveperioden – eller kobl jeres egen SIP-trunk eller telefoni-API på dialeren.</p>
              </div>
              <p className="flex items-end gap-2 md:justify-end"><span className="font-display text-4xl font-extrabold">{phoneNumber.price}</span><span className="text-ink-500">kr. {phoneNumber.unit}</span></p>
            </article>
          </Reveal>

          {/* comparison */}
          <div className="mx-auto mt-16 max-w-5xl overflow-x-auto rounded-3xl bg-white shadow-card ring-1 ring-ink-100">
            <table className="w-full min-w-[720px] text-sm">
              <caption className="sr-only">Sammenligning af pakker</caption>
              <thead>
                <tr className="border-b border-ink-100 text-left">
                  <th scope="col" className="p-5 font-display text-base font-bold">Sammenlign pakker</th>
                  {["Freelance Starter", "Freelance Professional", "Bureau", "Bureau + Enterprise"].map((h) => <th key={h} scope="col" className="p-5 text-center font-display font-bold">{h}</th>)}
                </tr>
              </thead>
              <tbody className="divide-y divide-ink-100">
                {compare.map((row) => (
                  <tr key={row.label}>
                    <th scope="row" className="p-4 pl-5 text-left font-semibold text-ink-700">{row.label}</th>
                    <td className="p-4 text-center text-ink-600">{cell(row.starter)}</td>
                    <td className="p-4 text-center text-ink-600">{cell(row.pro)}</td>
                    <td className="p-4 text-center text-ink-600">{cell(row.bureau)}</td>
                    <td className="p-4 text-center text-ink-600">{cell(row.ent)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* CALCULATOR */}
      <section id="beregner" className="scroll-mt-24 bg-ink-50 py-20 sm:py-24">
        <div className="container">
          <SectionHeading eyebrow="Prisberegner" title="Beregn din pris – og få et tilbud" text="Vælg SOLO eller bureau, forbrug, forventede timer, booking og LinkedIn Outreach. Send forespørgslen, så vender vi tilbage med et konkret tilbud." />
          <div className="mx-auto mt-12 max-w-5xl"><PriceCalculator /></div>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="container">
          <SectionHeading eyebrow="Flere tilkøbsmoduler" title="På vej" text="Modulerne er under udvikling. Prisen oplyses ved lancering." />
          <div className="mx-auto mt-12 max-w-5xl"><AddonModules /></div>
          <p className="mt-10 text-center text-sm text-ink-400">Spørgsmål om vilkår eller større behov? <Link className="font-semibold text-electric-600 hover:underline" href={routes.quote}>Få et tilbud</Link>.</p>
        </div>
      </section>
      <Faq items={priceFaqs} title="Spørgsmål om priser" />
      <CtaBand />
    </>
  );
}
