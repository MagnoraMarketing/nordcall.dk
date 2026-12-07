"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Activity, ArrowRight, BarChart3, Building2, CalendarClock, CalendarDays, Check, LayoutDashboard, Phone,
  PhoneCall, PhoneOff, RotateCcw, Search, Target,
} from "lucide-react";

// Presentation only. Fictional data; nothing here talks to the real Magnora Outbound system or places a call.

type Tab = "overblik" | "leads" | "dialer" | "statistik" | "moeder";
type Lead = { id: number; company: string; contact: string; city: string; industry: string; employees: number; status: string; phone: string; note: string };

const statusLabels: Record<string, { label: string; tone: string }> = {
  new: { label: "Ny", tone: "bg-slate-100 text-slate-600" },
  to_call: { label: "Skal ringes", tone: "bg-electric-50 text-electric-700" },
  callback: { label: "Ring tilbage", tone: "bg-violet-50 text-violet-700" },
  interested: { label: "Interesseret", tone: "bg-emerald-50 text-emerald-700" },
  meeting_booked: { label: "Møde booket", tone: "bg-sky-50 text-sky-700" },
  no_answer: { label: "Intet svar", tone: "bg-amber-50 text-amber-700" },
  not_interested: { label: "Ikke interesseret", tone: "bg-rose-50 text-rose-700" },
};

const initialLeads: Lead[] = [
  { id: 1, company: "Solvang Byg ApS", contact: "Mette Holm", city: "Roskilde", industry: "Byggeri", employees: 34, status: "to_call", phone: "+45 70 11 21 31", note: "Har nævnt solceller på taget. Spørg til budget." },
  { id: 2, company: "Kystlys Elektrik A/S", contact: "Jonas Bech", city: "Aarhus", industry: "El-installation", employees: 52, status: "callback", phone: "+45 70 12 22 32", note: "Vil tale med økonomichefen først." },
  { id: 3, company: "Granhøj Logistik", contact: "Sara Lund", city: "Kolding", industry: "Transport", employees: 88, status: "interested", phone: "+45 70 13 23 33", note: "Interesseret i en demo i januar." },
  { id: 4, company: "Bølgen Arkitekter", contact: "Peter Dahl", city: "København", industry: "Arkitektur", employees: 21, status: "meeting_booked", phone: "+45 70 14 24 34", note: "Møde torsdag kl. 10." },
  { id: 5, company: "Lindegaard Mejeri", contact: "Camilla Krogh", city: "Odense", industry: "Fødevarer", employees: 140, status: "new", phone: "+45 70 15 25 35", note: "" },
  { id: 6, company: "Nordlys Software ApS", contact: "Anders Friis", city: "Aalborg", industry: "Software", employees: 45, status: "no_answer", phone: "+45 70 16 26 36", note: "Prøv igen før kl. 10." },
  { id: 7, company: "Skovbryn VVS", contact: "Ida Nørgaard", city: "Vejle", industry: "VVS", employees: 17, status: "to_call", phone: "+45 70 19 29 39", note: "" },
  { id: 8, company: "Klitgaard Revision", contact: "Thomas Wind", city: "Randers", industry: "Revision", employees: 38, status: "new", phone: "+45 70 20 30 40", note: "" },
];

const outcomes = [
  { value: "interested", label: "Interesseret", tone: "border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100" },
  { value: "meeting_booked", label: "Møde booket", tone: "border-electric-200 bg-electric-50 text-electric-700 hover:bg-electric-100" },
  { value: "callback", label: "Ring tilbage", tone: "border-violet-200 bg-violet-50 text-violet-700 hover:bg-violet-100" },
  { value: "no_answer", label: "Intet svar", tone: "border-ink-200 bg-white text-ink-700 hover:bg-ink-50" },
  { value: "not_interested", label: "Ikke interesseret", tone: "border-ink-200 bg-white text-ink-700 hover:bg-ink-50" },
];

const tabs: { id: Tab; label: string; icon: typeof LayoutDashboard }[] = [
  { id: "overblik", label: "Overblik", icon: LayoutDashboard },
  { id: "leads", label: "Virksomheder", icon: Building2 },
  { id: "dialer", label: "Opkald", icon: PhoneCall },
  { id: "statistik", label: "Statistik", icon: BarChart3 },
  { id: "moeder", label: "Møder", icon: CalendarDays },
];

function initials(name: string) { return name.split(/\s+/).slice(0, 2).map((p) => p[0]).join("").toUpperCase(); }

export function InteractiveDemo() {
  const [tab, setTab] = useState<Tab>("overblik");
  const [leads, setLeads] = useState(initialLeads);
  const [calls, setCalls] = useState(38);
  const [meetings, setMeetings] = useState(3);
  const [connected, setConnected] = useState(21);
  const [callState, setCallState] = useState<"idle" | "ringing" | "connected" | "ended">("idle");
  const [seconds, setSeconds] = useState(0);
  const [note, setNote] = useState("");
  const [toast, setToast] = useState("");
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");

  const queue = useMemo(() => leads.filter((lead) => ["to_call", "new", "no_answer"].includes(lead.status)), [leads]);
  const current = queue[0];

  useEffect(() => {
    if (callState === "ringing") {
      const t = setTimeout(() => setCallState("connected"), 1600);
      return () => clearTimeout(t);
    }
    if (callState === "connected") {
      const t = setInterval(() => setSeconds((s) => s + 1), 1000);
      return () => clearInterval(t);
    }
  }, [callState]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 2600);
    return () => clearTimeout(t);
  }, [toast]);

  function startCall() { setSeconds(0); setCallState("ringing"); setCalls((c) => c + 1); }
  function finish(outcome: string) {
    if (!current) return;
    setLeads((all) => all.map((lead) => lead.id === current.id ? { ...lead, status: outcome, note: note || lead.note } : lead));
    if (callState === "connected") setConnected((c) => c + 1);
    if (outcome === "meeting_booked") setMeetings((m) => m + 1);
    setToast(`Gemt: ${statusLabels[outcome].label} · ${current.company}. Næste lead er klar.`);
    setCallState("idle"); setSeconds(0); setNote("");
  }
  function reset() { setLeads(initialLeads); setCalls(38); setMeetings(3); setConnected(21); setCallState("idle"); setSeconds(0); setNote(""); setToast("Demoen er nulstillet."); }

  const visibleLeads = leads.filter((lead) =>
    (filter === "all" || lead.status === filter)
    && [lead.company, lead.contact, lead.city].some((value) => value.toLowerCase().includes(query.toLowerCase())));
  const week = [42, 55, 38, 61, 47];
  const weekConnected = [24, 31, 20, 35, 26];
  const timer = `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;

  return (
    <div className="overflow-hidden rounded-[1.5rem] bg-white shadow-frame ring-1 ring-navy-900/10">
      <div className="flex h-10 items-center gap-3 border-b border-ink-100 bg-gradient-to-b from-white to-ink-50 px-4">
        <span className="flex gap-1.5" aria-hidden><i className="h-3 w-3 rounded-full bg-[#FF5F57]" /><i className="h-3 w-3 rounded-full bg-[#FEBC2E]" /><i className="h-3 w-3 rounded-full bg-[#28C840]" /></span>
        <span className="mx-auto rounded-md bg-white px-3 py-0.5 text-[0.7rem] font-medium text-ink-400 ring-1 ring-ink-100">demo.magnora-outbound.dk · fiktive data</span>
        <button type="button" onClick={reset} className="inline-flex items-center gap-1 text-[0.7rem] font-semibold text-ink-500 hover:text-electric-600"><RotateCcw className="h-3 w-3" aria-hidden /> Nulstil</button>
      </div>
      <div className="grid min-h-[600px] md:grid-cols-[220px_1fr]">
        <aside className="bg-navy-900 p-4 text-ink-300">
          <div className="flex items-center gap-2 px-2 py-1">
            <span className="inline-flex h-7 w-7 items-center justify-center gap-[2px] rounded-lg bg-gradient-to-br from-electric-400 to-electric-600" aria-hidden><i className="h-2 w-[3px] rounded-full bg-white/75" /><i className="h-3.5 w-[3px] rounded-full bg-white" /><i className="h-2.5 w-[3px] rounded-full bg-white/85" /></span>
            <span className="font-display text-lg font-extrabold tracking-tight text-white">magnora<span className="text-electric-300">outbound</span></span>
          </div>
          <p className="mt-6 px-2 text-[0.62rem] font-bold uppercase tracking-[0.16em] text-ink-400">Arbejdsplads</p>
          <nav className="mt-2 flex gap-1 overflow-x-auto md:block md:space-y-1" role="tablist" aria-label="Demoens områder">
            {tabs.map(({ id, label, icon: TabIcon }) => (
              <button key={id} role="tab" aria-selected={tab === id} type="button" onClick={() => setTab(id)}
                className={`flex shrink-0 items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium transition md:w-full ${tab === id ? "bg-white/10 text-white ring-1 ring-white/10" : "hover:bg-white/5 hover:text-white"}`}>
                <TabIcon className="h-4 w-4" aria-hidden /> {label}
                {id === "dialer" && <span className="ml-auto rounded-full bg-electric-500 px-1.5 text-[0.65rem] font-bold text-white">{queue.length}</span>}
              </button>
            ))}
          </nav>
          <div className="mt-8 hidden rounded-xl bg-white/5 p-3 text-xs ring-1 ring-white/10 md:block">
            <strong className="block text-white">Dette er en demo</strong>
            Alle virksomheder og personer er fiktive. Der foretages ingen rigtige opkald.
          </div>
        </aside>

        <div className="relative bg-ink-50 p-5 sm:p-7" role="tabpanel">
          {toast && <div className="absolute left-1/2 top-4 z-10 -translate-x-1/2 rounded-xl bg-white px-4 py-2.5 text-sm font-medium text-emerald-700 shadow-lift ring-1 ring-emerald-100" role="status">{toast}</div>}

          {tab === "overblik" && (
            <div>
              <p className="text-[0.68rem] font-bold uppercase tracking-[0.14em] text-ink-400"><span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-mint-500 align-middle" />I dag</p>
              <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
                <h3 className="font-display text-2xl font-bold">God eftermiddag, Emma <span className="text-warm-400">✳</span></h3>
                <button type="button" onClick={() => setTab("dialer")} className="inline-flex items-center gap-2 rounded-lg bg-electric-500 px-4 py-2.5 text-sm font-semibold text-white shadow-glow hover:bg-electric-600"><Phone className="h-4 w-4" aria-hidden /> Start dagens opkald</button>
              </div>
              <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
                {[
                  { label: "Opkald i dag", value: calls, meta: `${connected} forbundne`, icon: PhoneCall },
                  { label: "Samtaler", value: connected - 7, meta: "Reelle dialoger", icon: Activity },
                  { label: "Møder booket", value: meetings, meta: "I dag", icon: CalendarDays },
                  { label: "Konvertering", value: `${Math.round((meetings / calls) * 100)}%`, meta: "Opkald → møde", icon: Target },
                ].map(({ label, value, meta, icon: MetricIcon }) => (
                  <div key={label} className="rounded-xl border border-ink-100 bg-white p-4">
                    <div className="flex items-center justify-between text-xs text-ink-500">{label}<MetricIcon className="h-4 w-4 text-electric-500" aria-hidden /></div>
                    <div className="mt-3 font-display text-3xl font-bold text-ink-900">{value}</div>
                    <div className="mt-1 text-xs text-ink-400">{meta}</div>
                  </div>
                ))}
              </div>
              <div className="mt-4 grid gap-4 lg:grid-cols-[1.6fr_1fr]">
                <div className="rounded-xl border border-ink-100 bg-white p-5">
                  <p className="text-[0.65rem] font-bold uppercase tracking-[0.14em] text-ink-400">Dit tempo</p>
                  <h4 className="font-display font-bold">Opkaldsaktivitet</h4>
                  <div className="mt-5 flex h-40 items-end gap-4">
                    {week.map((value, i) => (
                      <div key={i} className="flex flex-1 flex-col items-center gap-2">
                        <div className="flex h-32 w-full items-end justify-center gap-1">
                          <span className="w-3 rounded-t bg-electric-500" style={{ height: `${(value / 61) * 100}%` }} />
                          <span className="w-3 rounded-t bg-electric-200" style={{ height: `${(weekConnected[i] / 61) * 100}%` }} />
                        </div>
                        <span className="text-[0.7rem] text-ink-400">{["Man", "Tir", "Ons", "Tor", "Fre"][i]}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="rounded-xl border border-ink-100 bg-white p-5">
                  <p className="text-[0.65rem] font-bold uppercase tracking-[0.14em] text-ink-400">Dit budget</p>
                  <h4 className="font-display text-2xl font-bold">{(16000 + meetings * 500).toLocaleString("da-DK")} kr.</h4>
                  <p className="text-xs text-ink-500">af 21.000 kr. denne måned</p>
                  {[{ l: "I dag", v: Math.min(2, meetings - 2), t: 2 }, { l: "Denne uge", v: meetings + 3, t: 10 }, { l: "Denne måned", v: meetings + 21, t: 42 }].map((goal) => (
                    <div key={goal.l} className="mt-4">
                      <div className="flex justify-between text-xs"><span className="text-ink-500">{goal.l}</span><strong className="text-ink-900">{Math.max(0, goal.v)} / {goal.t} møder</strong></div>
                      <div className="mt-1.5 h-1.5 rounded-full bg-ink-100"><div className="h-full rounded-full bg-electric-500 transition-all" style={{ width: `${Math.min(100, (Math.max(0, goal.v) / goal.t) * 100)}%` }} /></div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {tab === "leads" && (
            <div>
              <h3 className="font-display text-2xl font-bold">Virksomheder</h3>
              <p className="text-sm text-ink-500">Søg og filtrér på status. Klik Ring op for at gå til dialeren.</p>
              <div className="mt-5 flex flex-wrap gap-2">
                <label className="flex h-10 flex-1 items-center gap-2 rounded-lg border border-ink-200 bg-white px-3 text-sm"><Search className="h-4 w-4 text-ink-400" aria-hidden /><span className="sr-only">Søg</span>
                  <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Søg virksomhed, kontakt eller by" className="w-full bg-transparent outline-none" /></label>
                <select aria-label="Filtrér på status" value={filter} onChange={(e) => setFilter(e.target.value)} className="h-10 rounded-lg border border-ink-200 bg-white px-3 text-sm">
                  <option value="all">Alle statusser</option>
                  {Object.entries(statusLabels).map(([value, { label }]) => <option key={value} value={value}>{label}</option>)}
                </select>
              </div>
              <div className="mt-4 overflow-x-auto rounded-xl border border-ink-100 bg-white">
                <table className="w-full min-w-[620px] text-left text-sm">
                  <thead className="border-b border-ink-100 text-[0.68rem] uppercase tracking-wider text-ink-400"><tr><th className="px-4 py-3">Virksomhed</th><th className="px-4 py-3">Kontakt</th><th className="px-4 py-3">By</th><th className="px-4 py-3">Status</th><th className="px-4 py-3"><span className="sr-only">Handling</span></th></tr></thead>
                  <tbody>
                    {visibleLeads.map((lead) => (
                      <tr key={lead.id} className="border-b border-ink-100 last:border-0 hover:bg-ink-50/60">
                        <td className="px-4 py-3"><strong className="block text-ink-900">{lead.company}</strong><span className="text-xs text-ink-400">{lead.industry} · {lead.employees} ansatte</span></td>
                        <td className="px-4 py-3 text-ink-700">{lead.contact}</td>
                        <td className="px-4 py-3 text-ink-500">{lead.city}</td>
                        <td className="px-4 py-3"><span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${statusLabels[lead.status].tone}`}>{statusLabels[lead.status].label}</span></td>
                        <td className="px-4 py-3 text-right"><button type="button" onClick={() => setTab("dialer")} className="text-xs font-bold text-electric-600 hover:underline">Ring op</button></td>
                      </tr>
                    ))}
                    {!visibleLeads.length && <tr><td colSpan={5} className="px-4 py-10 text-center text-ink-400">Ingen virksomheder matcher.</td></tr>}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {tab === "dialer" && (
            <div className="grid gap-4 lg:grid-cols-[1.5fr_1fr]">
              <div className="rounded-xl border border-ink-100 bg-white p-5 sm:p-6">
                {current ? <>
                  <div className="flex items-center justify-between text-[0.68rem] font-bold uppercase tracking-[0.14em] text-ink-400"><span>● Næste i køen</span><span>{queue.length} leads i kø</span></div>
                  <div className="mt-5 flex items-center gap-3">
                    <span className="grid h-12 w-12 place-items-center rounded-xl bg-electric-50 font-display text-sm font-bold text-electric-600 ring-1 ring-electric-100">{initials(current.company)}</span>
                    <div><h3 className="font-display text-xl font-bold">{current.company}</h3><p className="text-sm text-ink-500">{current.industry} · {current.city}</p></div>
                  </div>
                  <dl className="mt-5 grid grid-cols-2 gap-4 rounded-xl bg-ink-50 p-4 text-sm">
                    <div><dt className="text-[0.65rem] font-bold uppercase tracking-wider text-ink-400">Kontaktperson</dt><dd className="font-semibold text-ink-900">{current.contact}</dd></div>
                    <div><dt className="text-[0.65rem] font-bold uppercase tracking-wider text-ink-400">Telefon</dt><dd className="font-semibold text-electric-600">{current.phone}</dd></div>
                    <div><dt className="text-[0.65rem] font-bold uppercase tracking-wider text-ink-400">Medarbejdere</dt><dd className="font-semibold text-ink-900">{current.employees}</dd></div>
                    <div><dt className="text-[0.65rem] font-bold uppercase tracking-wider text-ink-400">Status</dt><dd><span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${statusLabels[current.status].tone}`}>{statusLabels[current.status].label}</span></dd></div>
                  </dl>
                  {callState === "idle" ? (
                    <div className="mt-5 flex gap-3">
                      <button type="button" onClick={startCall} className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-electric-500 py-4 font-semibold text-white shadow-glow hover:bg-electric-600"><PhoneCall className="h-5 w-5" aria-hidden /> Ring op (simuleret)</button>
                      <button type="button" onClick={() => finish("no_answer")} className="rounded-xl border border-ink-200 px-4 text-sm font-semibold text-ink-700 hover:bg-ink-50">Spring over <ArrowRight className="inline h-4 w-4" aria-hidden /></button>
                    </div>
                  ) : (
                    <div className="mt-5">
                      <div className="flex items-center justify-between">
                        <span className="flex items-center gap-2 text-sm font-semibold text-ink-700"><span className={`h-2.5 w-2.5 rounded-full ${callState === "connected" ? "bg-mint-500" : "animate-pulse bg-warm-400"}`} />{callState === "ringing" ? "Ringer …" : "Forbundet"}</span>
                        <span className="font-display text-xl font-bold tracking-widest text-ink-900">{timer}</span>
                      </div>
                      <div className="mt-3 flex h-8 items-center justify-center gap-1" aria-hidden>
                        {Array.from({ length: 28 }).map((_, i) => <i key={i} className={`w-1 rounded-full bg-electric-300 ${callState === "connected" ? "animate-wave" : ""}`} style={{ height: `${30 + ((i * 37) % 70)}%`, animationDelay: `${(i % 7) * 0.12}s` }} />)}
                      </div>
                      <p className="mt-4 text-[0.65rem] font-bold uppercase tracking-[0.14em] text-ink-400">Afslut samtale med et resultat</p>
                      <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3">
                        {outcomes.map((o) => <button key={o.value} type="button" onClick={() => finish(o.value)} className={`rounded-lg border px-2 py-2.5 text-xs font-semibold transition ${o.tone}`}>{o.label}</button>)}
                        <button type="button" onClick={() => { setCallState("idle"); setSeconds(0); }} className="flex items-center justify-center gap-1 rounded-lg border border-rose-200 bg-rose-50 px-2 py-2.5 text-xs font-semibold text-rose-700 hover:bg-rose-100"><PhoneOff className="h-3.5 w-3.5" aria-hidden /> Læg på</button>
                      </div>
                    </div>
                  )}
                  <label className="mt-5 block text-xs font-semibold text-ink-500">Samtalenoter
                    <textarea value={note} onChange={(e) => setNote(e.target.value)} rows={2} placeholder="Skriv et par ord, du vil huske til næste gang …" className="mt-1.5 w-full rounded-lg border border-ink-200 bg-white p-3 text-sm text-ink-900 outline-none focus:border-electric-400" />
                  </label>
                </> : (
                  <div className="grid h-full place-items-center py-16 text-center">
                    <div><span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-emerald-50 text-emerald-600"><Check className="h-7 w-7" aria-hidden /></span>
                      <h3 className="mt-4 font-display text-xl font-bold">Du er up to date</h3>
                      <p className="mt-1 text-sm text-ink-500">Køen er tom. Nulstil demoen for at prøve igen.</p>
                      <button type="button" onClick={reset} className="mt-5 rounded-lg bg-electric-500 px-4 py-2 text-sm font-semibold text-white">Nulstil demo</button></div>
                  </div>
                )}
              </div>
              <div className="space-y-4">
                <div className="rounded-xl border border-ink-100 bg-white p-5">
                  <p className="text-[0.65rem] font-bold uppercase tracking-[0.14em] text-ink-400">Leadnoter</p>
                  <p className="mt-2 text-sm text-ink-700">{current?.note || "Ingen noter endnu. Gode noter gør næste samtale endnu bedre."}</p>
                </div>
                <div className="rounded-xl border border-ink-100 bg-white p-5">
                  <p className="text-[0.65rem] font-bold uppercase tracking-[0.14em] text-ink-400">Opkaldskø</p>
                  <ul className="mt-3 space-y-2">
                    {queue.slice(0, 5).map((lead, i) => (
                      <li key={lead.id} className={`flex items-center gap-3 rounded-lg p-2 text-sm ${i === 0 ? "bg-electric-50" : ""}`}>
                        <span className="grid h-7 w-7 place-items-center rounded-md bg-white text-[0.65rem] font-bold text-electric-600 ring-1 ring-ink-100">{initials(lead.company)}</span>
                        <span className="flex-1 truncate font-medium text-ink-700">{lead.company}</span>
                        <span className="text-xs text-ink-400">{lead.city}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex gap-3 rounded-xl bg-emerald-50 p-4 text-xs text-emerald-800 ring-1 ring-emerald-100"><Check className="h-4 w-4 shrink-0" aria-hidden /> Gode opkald starter med respekt. Husk altid at præsentere dig og respektere et nej.</div>
              </div>
            </div>
          )}

          {tab === "statistik" && (
            <div>
              <p className="text-[0.68rem] font-bold uppercase tracking-[0.14em] text-ink-400">Administrator · seneste 30 dage</p>
              <h3 className="mt-1 font-display text-2xl font-bold">Hele teamet. Ét klart overblik.</h3>
              <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
                {[["Opkald", "4.821"], ["Forbundne", "2.410"], ["Bookede møder", "186"], ["Aktive brugere", "6"]].map(([l, v]) => (
                  <div key={l} className="rounded-xl border border-ink-100 bg-white p-4"><p className="text-xs text-ink-500">{l}</p><p className="mt-2 font-display text-3xl font-bold text-ink-900">{v}</p></div>
                ))}
              </div>
              <div className="mt-4 rounded-xl border border-ink-100 bg-white p-5">
                <h4 className="font-display font-bold">Resultater fordelt på kampagner</h4>
                <div className="mt-4 space-y-4">
                  {[["Nordisk Energi · Q1", 2310, 94], ["Fjordline IT · SMB", 1544, 57], ["Havbris Rådgivning", 967, 35]].map(([name, c, m]) => (
                    <div key={name as string}>
                      <div className="flex justify-between text-sm"><span className="font-semibold text-ink-700">{name}</span><span className="text-ink-500">{(c as number).toLocaleString("da-DK")} opkald · <strong className="text-ink-900">{m} møder</strong></span></div>
                      <div className="mt-2 h-2 rounded-full bg-ink-100"><div className="h-full rounded-full bg-gradient-to-r from-electric-400 to-electric-600" style={{ width: `${((c as number) / 2310) * 100}%` }} /></div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-4 rounded-xl border border-ink-100 bg-white p-5">
                <h4 className="font-display font-bold">Teamets performance i dag</h4>
                {[["Emma Jensen", calls, meetings], ["Mikkel Sørensen", 33, 2], ["Freja Olsen", 29, 2], ["Oliver Bach", 21, 1]].map(([n, c, m]) => (
                  <div key={n as string} className="mt-3 flex items-center gap-3 text-sm">
                    <span className="grid h-8 w-8 place-items-center rounded-full bg-electric-50 text-xs font-bold text-electric-600">{initials(n as string)}</span>
                    <span className="w-36 font-semibold text-ink-700">{n}</span>
                    <span className="h-1.5 flex-1 rounded-full bg-ink-100"><span className="block h-full rounded-full bg-electric-500" style={{ width: `${Math.min(100, (c as number) * 2.2)}%` }} /></span>
                    <span className="w-20 text-right text-ink-500">{c} opkald</span><span className="w-10 text-right font-bold text-ink-900">{m}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === "moeder" && (
            <div>
              <h3 className="font-display text-2xl font-bold">Møder</h3>
              <p className="text-sm text-ink-500">Bookede møder med partnerens feedback, når mødet er holdt.</p>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {[
                  { d: "TOR", n: "10", t: "10:00 · Online", c: "Bølgen Arkitekter", p: "Peter Dahl", s: "Kommende", tone: "bg-electric-50 text-electric-700" },
                  { d: "FRE", n: "11", t: "13:30 · Fysisk", c: "Granhøj Logistik", p: "Sara Lund", s: "Kommende", tone: "bg-electric-50 text-electric-700" },
                  { d: "MAN", n: "07", t: "09:00 · Online", c: "Kystlys Elektrik A/S", p: "Jonas Bech", s: "Godt møde", tone: "bg-emerald-50 text-emerald-700", fb: "Rigtig god dialog – vi sender tilbud." },
                  { d: "FRE", n: "04", t: "14:00 · Telefon", c: "Engholm Tandklinik", p: "Louise Bang", s: "Mindre godt møde", tone: "bg-amber-50 text-amber-700", fb: "Ikke beslutningstager. Ny dato aftales." },
                ].map((m) => (
                  <div key={m.c} className="flex gap-4 rounded-xl border border-ink-100 bg-white p-4">
                    <span className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-electric-50 text-center text-electric-600 ring-1 ring-electric-100"><span><strong className="block font-display text-lg leading-none">{m.n}</strong><span className="text-[0.6rem] font-bold">{m.d}</span></span></span>
                    <div className="min-w-0 flex-1">
                      <p className="text-[0.65rem] font-bold uppercase tracking-wider text-ink-400">{m.t}</p>
                      <p className="truncate font-display font-bold text-ink-900">{m.c}</p>
                      <p className="text-xs text-ink-500">{m.p}</p>
                      <span className={`mt-2 inline-block rounded-full px-2 py-0.5 text-[0.68rem] font-bold ${m.tone}`}>{m.s}</span>
                      {m.fb && <p className="mt-2 rounded-lg bg-ink-50 p-2 text-xs italic text-ink-700">“{m.fb}”</p>}
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex items-center gap-3 rounded-xl border border-dashed border-electric-200 bg-white p-4 text-sm text-ink-700"><CalendarClock className="h-5 w-5 text-electric-500" aria-hidden /> Samarbejdspartnere ser de samme møder i deres egen partnerportal og giver feedback efter mødet.</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
