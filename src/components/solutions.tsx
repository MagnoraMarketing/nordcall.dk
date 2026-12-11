import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import { appLinks, routes, solutions } from "@/config/site";
import { shots } from "@/content/product";
import { kr, linkedinAgent } from "@/content/pricing";
import { Icon } from "@/components/icon";
import { Reveal } from "@/components/reveal";
import { ButtonLink, SectionHeading, StatusBadge } from "@/components/ui";

const solutionPoints: Record<string, string[]> = {
  [routes.bureau]: ["Log ind som admin, og opret brugere, kampagner og partnere", "Tildel kampagner og leads til hver sælger", "Overskuelig lead management på tværs af kunder", "Partner-app: status og feedback efter hvert møde", "Godkend møder, salg og mersalg før provision"],
  [routes.freelancer]: ["Altid admin-adgang – sælger og admin i samme login", "Opret konto, importér en liste og ring samme dag", "Sælger-/partner-app med status og feedback efter mødet", "Send fakturaen via dit eget fakturasystem (API) – tilkøb, lanceres snart", "LinkedIn-agent, der skaffer leads og booker møder – tilkøb"],
};

/** Big two-way choice: bureau or solo/freelancer. */
export function SolutionChooser({ title = "Vælg den løsning, der passer til jer", text = "Samme platform – tilpasset, om I er et bureau med ansatte eller arbejder alene som freelancer. Freelancere har faste abonnementer, bureauer betaler pr. bruger." }: { title?: string; text?: string }) {
  return (
    <section className="py-20 sm:py-24">
      <div className="container">
        <SectionHeading eyebrow="To løsninger" title={title} text={text} />
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {solutions.map((item, i) => (
            <Reveal key={item.href} delay={i * 100} className="h-full">
              <Link href={item.href} className={`group relative flex h-full flex-col overflow-hidden rounded-[2rem] p-8 ring-1 transition hover:-translate-y-1 sm:p-10 ${i === 0 ? "bg-navy-900 text-white ring-white/10 hover:shadow-glow" : "bg-white ring-ink-100 shadow-card hover:shadow-lift"}`}>
                {i === 0 && <div className="bg-grid-dark pointer-events-none absolute inset-0 opacity-50" aria-hidden />}
                <div className="relative flex items-center gap-4">
                  <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-electric-400 to-electric-600 text-white shadow-glow"><Icon name={item.icon} className="h-6 w-6" /></span>
                  <div>
                    <p className={`text-xs font-bold uppercase tracking-[0.16em] ${i === 0 ? "text-electric-300" : "text-electric-600"}`}>{i === 0 ? "Til teams med ansatte" : "Til dig, der arbejder alene"}</p>
                    <h3 className={`font-display text-2xl font-extrabold ${i === 0 ? "!text-white" : ""}`}>{item.title}</h3>
                  </div>
                </div>
                <ul className="relative mt-8 flex-1 space-y-3.5">
                  {solutionPoints[item.href].map((p) => (
                    <li key={p} className={`flex gap-3 ${i === 0 ? "text-ink-200" : "text-ink-700"}`}><Check className={`mt-0.5 h-5 w-5 shrink-0 ${i === 0 ? "text-electric-300" : "text-electric-500"}`} aria-hidden />{p}</li>
                  ))}
                </ul>
                <span className={`relative mt-8 inline-flex items-center gap-2 font-bold ${i === 0 ? "text-white" : "text-electric-600"}`}>Se løsningen <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden /></span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/** The LinkedIn Outreach add-on, step by step. Steps marked "addon" are the agent (add-on); "live" steps are in every plan. */
export const linkedinFlow = [
  { icon: "Target", title: "Vælg mål og målgruppe", text: "Nye kunder, samarbejdspartnere eller mødebooking – og titel, branche og område på dem, I vil i kontakt med.", status: "addon" as const },
  { icon: "Send", title: "Agenten skriver med folk", text: "Agenten sender invitationer, personlige beskeder og opfølgninger ud fra jeres skabeloner.", status: "addon" as const },
  { icon: "Inbox", title: "Svar bliver til leads", text: "Interesserede svar oprettes automatisk som leads med navn, titel og samtale.", status: "addon" as const },
  { icon: "CalendarClock", title: "Leads og møder i kampagnen", text: "Leads lander i den kampagne, I har tildelt – og ved mødebooking ligger mødet i sælgerens kalender.", status: "addon" as const },
  { icon: "PhoneCall", title: "Ring op eller book", text: "Power dialeren ringer leadsene op, og møder bookes i kalenderen.", status: "live" as const },
  { icon: "Handshake", title: "Partner giver feedback", text: "Efter mødet giver partneren status i partner-appen.", status: "live" as const },
  { icon: "TrendingUp", title: "Salg registreres", text: "Møder, salg og mersalg registreres og godkendes i Magnora Outbound.", status: "live" as const },
];

/** The three goals a LinkedIn agent can work towards. */
export const linkedinGoals = [
  { icon: "Target", title: "Nye kunder", text: "Agenten finder beslutningstagere i jeres målgruppe og skaber samtaler. Interesserede lander som leads, klar til opkald." },
  { icon: "Handshake", title: "Samarbejdspartnere", text: "Agenten finder virksomheder, der kan henvise kunder eller sælge sammen med jer, og lægger dem i en partnerkampagne." },
  { icon: "CalendarClock", title: "Mødebooking", text: "Agenten skriver med folk, til de siger ja, og booker mødet direkte i den tildelte sælgers kalender." },
];

export function LinkedInGoals({ dark = false }: { dark?: boolean }) {
  return (
    <div className="mt-12 grid gap-4 md:grid-cols-3">
      {linkedinGoals.map((g, i) => (
        <Reveal key={g.title} delay={i * 70} className="h-full">
          <div className={`h-full rounded-2xl p-6 ring-1 ${dark ? "bg-white/[0.06] ring-white/10" : "bg-white shadow-card ring-ink-100"}`}>
            <span className={`grid h-11 w-11 place-items-center rounded-xl ${dark ? "bg-electric-500/20 text-electric-300" : "bg-electric-50 text-electric-600 ring-1 ring-electric-100"}`}><Icon name={g.icon} className="h-5 w-5" /></span>
            <h3 className={`mt-4 font-display text-lg font-bold ${dark ? "!text-white" : ""}`}>{g.title}</h3>
            <p className={`mt-2 leading-relaxed ${dark ? "text-ink-300" : "text-ink-500"}`}>{g.text}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

export function LinkedInFlow({ dark = false }: { dark?: boolean }) {
  return (
    <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-7 lg:gap-3">
      {linkedinFlow.map((step, i) => (
        <Reveal as="li" key={step.title} delay={i * 60} className="h-full">
          <div className={`flex h-full flex-col rounded-2xl p-4 ring-1 ${step.status === "addon" ? (dark ? "bg-white/[0.04] ring-electric-300/40 [border:1.5px_dashed_rgba(143,156,255,.45)]" : "bg-electric-50/50 ring-electric-100 [border:1.5px_dashed_#C7CEFF]") : dark ? "bg-white/[0.07] ring-white/10" : "bg-white shadow-card ring-ink-100"}`}>
            <span className={`grid h-11 w-11 place-items-center rounded-xl ${step.status === "live" ? "bg-gradient-to-br from-electric-400 to-electric-600 text-white" : dark ? "bg-navy-800 text-electric-300" : "bg-white text-electric-600 ring-1 ring-electric-100"}`}><Icon name={step.icon} className="h-5 w-5" /></span>
            <span className={`mt-4 font-display text-xs font-extrabold ${dark ? "text-electric-300" : "text-electric-500"}`}>TRIN {i + 1}</span>
            <h3 className={`mt-1 font-display text-[0.98rem] font-bold leading-snug ${dark ? "!text-white" : ""}`}>{step.title}</h3>
            <p className={`mt-2 flex-1 text-sm leading-relaxed [overflow-wrap:anywhere] hyphens-auto ${dark ? "text-ink-300" : "text-ink-500"}`}>{step.text}</p>
            <span className={`mt-3 text-[0.68rem] font-bold uppercase tracking-wider ${step.status === "live" ? "text-emerald-500" : dark ? "text-electric-300" : "text-electric-600"}`}>{step.status === "live" ? "● I alle pakker" : "◌ Tilkøb · LinkedIn-agent"}</span>
          </div>
        </Reveal>
      ))}
    </ol>
  );
}

/** Dark band that sells the LinkedIn Outreach add-on (agent per month). */
export function LinkedInModuleBand() {
  return (
    <section className="relative overflow-hidden bg-navy-900 py-20 text-white sm:py-28">
      <div className="bg-grid-dark pointer-events-none absolute inset-0 opacity-60" aria-hidden />
      <div className="pointer-events-none absolute -right-40 top-0 h-[480px] w-[480px] rounded-full bg-electric-500/30 blur-3xl" aria-hidden />
      <div className="container relative">
        <div className="mx-auto max-w-3xl text-center">
          <StatusBadge status="addon-live" />
          <h2 className="mt-5 font-display text-3xl font-extrabold leading-tight !text-white sm:text-5xl">LinkedIn Outreach: en agent, der skaffer leads og booker møder</h2>
          <p className="mt-5 text-lg text-ink-300">Sæt en agent op med et mål, en målgruppe og jeres beskeder. Agenten skriver med folk på LinkedIn, og hver interesseret bliver et lead i den kampagne, I har tildelt – eller et møde direkte i kalenderen.</p>
        </div>
        <LinkedInGoals dark />
        <div className="mt-14"><LinkedInFlow dark /></div>
        <p className="mx-auto mt-8 max-w-2xl text-center text-sm text-ink-400">Trin med stiplet ramme er LinkedIn-agenten, som tilkøbes for {kr(linkedinAgent.price)} pr. agent pr. måned. Trin 5–7 er med i alle pakker.</p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <ButtonLink href={routes.linkedin} variant="light" size="lg" arrow>Læs om LinkedIn Outreach</ButtonLink>
          <ButtonLink href={routes.bookDemo} variant="outline-light" size="lg">Book en demo</ButtonLink>
        </div>
      </div>
    </section>
  );
}

/** Partner app: the client/partner gives status and feedback after each meeting (exists today). */
export function PartnerAppSection() {
  return (
    <section className="py-20 sm:py-28">
      <div className="container grid items-center gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
        <Reveal>
          <span className="eyebrow">Partner-app</span>
          <h2 className="h-section mt-4">Status og feedback efter hvert møde</h2>
          <p className="lead mt-5 !text-lg">Sælger-/partner-appen giver jeres kunder og samarbejdspartnere deres eget login. Her ser de alle bookede møder i en kalender og giver status og feedback, når mødet er holdt – og feedbacken lander direkte hos sælgeren i Magnora Outbound.</p>
          <ul className="mt-7 space-y-3">
            {["Alle møder i en kalender – også som kalenderfeed", "Status og feedback efter mødet med én knap", "Tydelig markering, når et møde mangler status efter 12 timer", "Sælgeren ser feedbacken direkte i Magnora Outbound"].map((b) => (
              <li key={b} className="flex gap-3 text-ink-700"><Check className="mt-0.5 h-5 w-5 shrink-0 text-electric-500" aria-hidden />{b}</li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href={routes.partnerApp} arrow>Om partner-appen</ButtonLink>
            <ButtonLink href={appLinks.partnerPortal} variant="secondary" external>Log ind som partner</ButtonLink>
          </div>
        </Reveal>
        <Reveal delay={120} className="relative">
          <div className="pointer-events-none absolute -inset-3 rounded-[2.5rem] bg-gradient-to-br from-electric-100 via-white to-electric-50 lg:-inset-6" aria-hidden />
          <div className="relative overflow-hidden rounded-2xl shadow-frame ring-1 ring-ink-100">
            <Image src={shots.partnerPortal.src} alt={shots.partnerPortal.alt} width={1440} height={900} className="w-full" sizes="(min-width: 1024px) 640px, 100vw" />
          </div>
          <div className="absolute -bottom-6 left-6 w-60 overflow-hidden rounded-2xl bg-white shadow-lift ring-1 ring-ink-100 sm:left-10">
            <Image src={shots.feedback.src} alt={shots.feedback.alt} width={1440} height={900} className="w-full" sizes="240px" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/** Add-on modules overview used on pricing and solution pages. */
export function AddonModules() {
  const modules = [
    { icon: "Send", title: "LinkedIn Outreach", text: `En agent skriver med jeres målgruppe på LinkedIn og lægger leads og møder i en kampagne. ${kr(linkedinAgent.price)} pr. agent pr. måned.`, href: routes.linkedin, cta: "Læs om LinkedIn Outreach", live: true },
    { icon: "Timer", title: "Timer og fakturering via API", text: "Registrér timer, møder og salg pr. kunde, og send fakturaen direkte via jeres eksisterende fakturasystem gennem en API-integration.", href: "/kontakt?emne=timer", cta: "Skriv dig på ventelisten", live: false },
  ];
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {modules.map((m, i) => (
        <Reveal key={m.title} delay={i * 80} className="h-full">
          <div className="card flex h-full flex-col border-dashed p-7">
            <div className="flex items-start justify-between gap-4">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-electric-50 text-electric-600 ring-1 ring-electric-100"><Icon name={m.icon} className="h-[22px] w-[22px]" /></span>
              <StatusBadge status={m.live ? "addon-live" : "addon"} />
            </div>
            <h3 className="mt-6 text-xl font-bold">{m.title}</h3>
            <p className="mt-2 flex-1 leading-relaxed text-ink-500">{m.text}</p>
            <p className="mt-4 text-sm text-ink-400">{m.live ? `${kr(linkedinAgent.price)} ${linkedinAgent.unit}` : "Pris oplyses ved lancering."}</p>
            <Link href={m.href} className="mt-5 inline-flex items-center gap-2 font-bold text-electric-600 hover:gap-3">{m.cta} <ArrowRight className="h-4 w-4" aria-hidden /></Link>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
