import { Icon } from "@/components/icon";
import { Reveal } from "@/components/reveal";

export const outreachSteps = [
  { n: 1, icon: "Search", title: "Find potentielle kunder", text: "Importér lister fra CSV eller Excel og opdel dem i kampagner og leadlister.", status: "live" as const, note: "Import i dag · søgning i kanaler kommer" },
  { n: 2, icon: "Send", title: "Kontakt via LinkedIn og andre kanaler", text: "Send en personlig besked eller forbindelsesanmodning, før du ringer.", status: "live" as const, note: "LinkedIn Outreach · tilkøb" },
  { n: 3, icon: "Inbox", title: "Registrér kontakt og respons", text: "Saml svar fra alle kanaler på virksomheden, så hele teamet ser dem.", status: "live" as const, note: "LinkedIn-svar i dag · flere kanaler kommer" },
  { n: 4, icon: "PhoneCall", title: "Følg op med telefonopkald", text: "Ring direkte fra browseren via power dialeren med alle oplysninger klar.", status: "live" as const, note: "Tilgængelig i dag" },
  { n: 5, icon: "ListChecks", title: "Registrér samtalen", text: "Vælg resultat og skriv noter. Historikken gemmes på virksomheden.", status: "live" as const, note: "Tilgængelig i dag" },
  { n: 6, icon: "CalendarClock", title: "Planlæg opfølgning", text: "Callback, møde eller opfølgningsmail – direkte fra samtalen.", status: "live" as const, note: "Tilgængelig i dag" },
  { n: 7, icon: "TrendingUp", title: "Følg salgsprocessen", text: "Leadstatus, møder, partnerfeedback, mål og godkendt indtjening.", status: "live" as const, note: "Tilgængelig i dag" },
];

/** Graphic illustration of the full outreach concept, with honest availability per step. */
export function OutreachFlow({ dark = false }: { dark?: boolean }) {
  return (
    <div className="relative">
      <div className={`pointer-events-none absolute left-[27px] top-6 bottom-6 w-px lg:left-0 lg:right-0 lg:top-[27px] lg:bottom-auto lg:h-px lg:w-auto ${dark ? "bg-gradient-to-b from-electric-300/60 via-electric-300/30 to-electric-300/60 lg:bg-gradient-to-r" : "bg-gradient-to-b from-electric-300 via-electric-200 to-electric-300 lg:bg-gradient-to-r"}`} aria-hidden />
      <ol className="relative grid gap-5 lg:grid-cols-7 lg:gap-3">
        {outreachSteps.map((step, index) => (
          <Reveal as="li" key={step.n} delay={index * 70} className="relative flex gap-4 lg:flex-col lg:gap-0">
            <span className={`relative z-10 grid h-14 w-14 shrink-0 place-items-center rounded-2xl ring-4 ${step.status === "live"
              ? "bg-gradient-to-br from-electric-400 to-electric-600 text-white shadow-glow"
              : dark ? "bg-navy-800 text-electric-300 ring-offset-0 [border:1.5px_dashed_rgba(143,156,255,.6)]" : "bg-white text-electric-500 [border:1.5px_dashed_#8F9CFF]"} ${dark ? "ring-navy-900" : "ring-white"}`}>
              <Icon name={step.icon} className="h-6 w-6" />
            </span>
            <div className={`rounded-2xl p-4 lg:mt-5 lg:min-h-[208px] ${dark ? "bg-white/[0.04] ring-1 ring-white/10" : "bg-white shadow-card ring-1 ring-ink-100"}`}>
              <span className={`font-display text-xs font-extrabold ${dark ? "text-electric-300" : "text-electric-500"}`}>TRIN {step.n}</span>
              <h3 className={`mt-1.5 font-display text-[0.98rem] font-bold leading-snug ${dark ? "!text-white" : ""}`}>{step.title}</h3>
              <p className={`mt-2 text-sm leading-relaxed [overflow-wrap:anywhere] hyphens-auto ${dark ? "text-ink-300" : "text-ink-500"}`}>{step.text}</p>
              <span className={`mt-3 inline-flex items-start gap-1.5 rounded-lg px-2 py-1 leading-snug text-[0.68rem] font-bold ${step.status === "live" ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200" : "bg-amber-50 text-amber-700 ring-1 ring-amber-200"}`}>
                <span className={`mt-1 h-1.5 w-1.5 shrink-0 rounded-full ${step.status === "live" ? "bg-emerald-500" : "bg-amber-500"}`} />{step.note}
              </span>
            </div>
          </Reveal>
        ))}
      </ol>
    </div>
  );
}
