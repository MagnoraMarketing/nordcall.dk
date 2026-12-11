"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { Building2, CheckCircle2, Loader2, Minus, Plus, Rocket, Send } from "lucide-react";
import { routes, site } from "@/config/site";
import { aiVoice, bureauPricePerUser, bureauTiers, enterprise, eurPrice, freelancePlans, kr, linkedinAgent, monthlyPrice, phoneNumber, trial, type FreelancePlan } from "@/content/pricing";
import { detectLanguage } from "@/components/i18n";

type Kind = "solo" | "bureau";
type Usage = "pakke" | "fri";
type Booking = "selv" | "hjaelp";
type Row = { label: string; detail: string; amount: number | null };

const emailOk = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
const phoneOk = (v: string) => v.replace(/\D/g, "").length >= 8;

/**
 * Price calculator that doubles as a lead form: the visitor builds a setup (solo or bureau,
 * usage, hours, booking, LinkedIn Outreach) and sends it with contact details to Magnora Marketing.
 */
export function PriceCalculator({ initialKind = "solo" }: { initialKind?: Kind }) {
  const [kind, setKind] = useState<Kind>(initialKind);
  const [usage, setUsage] = useState<Usage>("pakke");
  const [planId, setPlanId] = useState<FreelancePlan["id"]>("freelance_starter");
  const [users, setUsers] = useState(6);
  const [soloVoice, setSoloVoice] = useState(false);
  const [voiceUsers, setVoiceUsers] = useState(0);
  const [withEnterprise, setWithEnterprise] = useState(false);
  const [hours, setHours] = useState(initialKind === "solo" ? 40 : 240);
  const [booking, setBooking] = useState<Booking>("selv");
  const [linkedin, setLinkedin] = useState(false);
  const [agents, setAgents] = useState(1);
  const [numbers, setNumbers] = useState(1);
  const [ownSip, setOwnSip] = useState(false);

  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [description, setDescription] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");
  const [mailto, setMailto] = useState("");
  const startedAt = useRef(0);
  useEffect(() => { startedAt.current = Date.now(); }, []);

  // Outside Danish the calculator works in euro: unit prices are rounded first, so lines and totals add up.
  const [eurLang, setEurLang] = useState<string | null>(null);
  useEffect(() => { const lang = detectLanguage(); if (lang !== "da") setEurLang(lang); }, []);
  const conv = useMemo(() => (eurLang ? eurPrice : (n: number) => n), [eurLang]);
  const money = (n: number) => (eurLang ? `${n.toLocaleString(eurLang)} kr.` : kr(n));
  const plain = (n: number) => (eurLang ? `${n.toLocaleString("da-DK")} EUR` : kr(n));

  const chooseKind = (next: Kind) => {
    setKind(next);
    setHours(next === "solo" ? 40 : 240);
  };

  const { rows, total, open } = useMemo(() => {
    const rows: Row[] = [];
    if (kind === "solo") {
      if (usage === "pakke") rows.push(...monthlyPrice({ kind: "freelance", planId, aiVoice: false }, conv).lines);
      else rows.push({ label: "Solo · friforbrug", detail: "1 bruger · sælger og admin i samme login", amount: null });
      if (soloVoice) rows.push({ label: aiVoice.name, detail: `1 bruger × ${conv(aiVoice.price)} kr.`, amount: conv(aiVoice.price) });
    } else {
      rows.push(...monthlyPrice({ kind: "bureau", users, aiVoiceUsers: Math.min(voiceUsers, users), enterprise: withEnterprise }, conv).lines);
      if (usage === "fri") rows.push({ label: "Friforbrug", detail: "Ubegrænset taletid for bureauet", amount: null });
    }
    if (ownSip) rows.push({ label: "Egen telefoni (SIP/API)", detail: "Kobles på dialeren · opsætning efter aftale", amount: null });
    else if (numbers > 0) rows.push({ label: "Telefonnumre", detail: `${numbers} × ${conv(phoneNumber.price)} kr.`, amount: numbers * conv(phoneNumber.price) });
    if (booking === "hjaelp") rows.push({ label: "Hjælp til mødebooking", detail: "Mødebookere booker for jer", amount: null });
    if (linkedin) rows.push({ label: linkedinAgent.name, detail: `${agents} ${agents === 1 ? "agent" : "agenter"} × ${conv(linkedinAgent.price)} kr.`, amount: agents * conv(linkedinAgent.price) });
    const total = rows.reduce((sum, r) => sum + (r.amount ?? 0), 0);
    return { rows, total, open: rows.some((r) => r.amount === null) };
  }, [kind, usage, planId, users, soloVoice, voiceUsers, withEnterprise, booking, linkedin, agents, numbers, ownSip, conv]);

  const configuration = [
    `Løsning: ${kind === "solo" ? "SOLO / freelancer" : `Bureau (${users} brugere)`}`,
    `Forbrug: ${usage === "pakke" ? (kind === "solo" ? freelancePlans.find((p) => p.id === planId)?.name : "Pris pr. bruger") : "Friforbrug"}`,
    `Forventet antal timer pr. måned: ${hours}`,
    `Booking: ${booking === "selv" ? "Booker selv i Magnora Outbound" : "Ønsker hjælp til mødebooking"}`,
    `LinkedIn Outreach: ${linkedin ? `${agents} ${agents === 1 ? "agent" : "agenter"}` : "Nej"}`,
    `Telefoni: ${ownSip ? "Egen SIP-trunk / telefoni-API" : `${numbers} telefonnumre`}`,
    `AI Voice: ${kind === "solo" ? (soloVoice ? "Ja" : "Nej") : `${Math.min(voiceUsers, users)} brugere`}`,
    ...(kind === "bureau" ? [`Enterprise: ${withEnterprise ? "Ja" : "Nej"}`] : []),
    "",
    ...rows.map((r) => `${r.label} (${r.detail}): ${r.amount === null ? "efter tilbud" : plain(r.amount)}`),
    `Estimeret pris pr. måned: ${open ? "fra " : ""}${plain(total)}`,
  ].join("\n");

  const valid = company.trim().length >= 2 && phoneOk(phone) && emailOk(email) && description.trim().length >= 5;

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!valid || state === "sending") return;
    setState("sending");
    setError("");
    const honeypot = (new FormData(event.currentTarget).get("website") as string | null) ?? "";
    const payload = { kind: "beregner", company, phone, email, message: description, configuration, topic: "prisberegner", website: honeypot, elapsed: Date.now() - startedAt.current };
    try {
      const response = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const body = await response.json().catch(() => null);
      if (response.ok && body?.ok) { setState("sent"); return; }
      setState("error");
      setError(body?.error ?? "Forespørgslen kunne ikke sendes lige nu.");
      if (body?.fallback === "mailto") {
        const subject = encodeURIComponent(`Prisforespørgsel fra outbound.magnoramarketing.dk – ${company}`);
        const text = encodeURIComponent(`Firmanavn: ${company}\nTelefon: ${phone}\nE-mail: ${email}\n\nBeskrivelse:\n${description}\n\n${configuration}`);
        setMailto(`mailto:${site.leadEmail}?subject=${subject}&body=${text}`);
      }
    } catch {
      setState("error");
      setError("Der er ingen forbindelse lige nu. Prøv igen, eller skriv direkte til os.");
      setMailto(`mailto:${site.leadEmail}`);
    }
  }

  const option = (active: boolean) => `cursor-pointer rounded-2xl p-4 ring-1 transition ${active ? "bg-electric-50 ring-electric-300" : "ring-ink-100 hover:ring-ink-200"}`;
  const stepper = (value: number, set: (n: number) => void, min: number, max: number, label: string) => (
    <div className="flex items-center gap-3">
      <button type="button" aria-label={`Færre ${label}`} onClick={() => set(Math.max(min, value - 1))} className="grid h-10 w-10 place-items-center rounded-full ring-1 ring-ink-200 hover:bg-ink-50"><Minus className="h-4 w-4" /></button>
      <input type="number" inputMode="numeric" min={min} max={max} value={value} aria-label={label}
        onChange={(e) => set(Math.min(max, Math.max(min, Number(e.target.value) || min)))}
        className="h-10 w-20 rounded-xl border border-ink-200 text-center font-display text-lg font-bold" />
      <button type="button" aria-label={`Flere ${label}`} onClick={() => set(Math.min(max, value + 1))} className="grid h-10 w-10 place-items-center rounded-full ring-1 ring-ink-200 hover:bg-ink-50"><Plus className="h-4 w-4" /></button>
    </div>
  );
  const check = (checked: boolean, onChange: (v: boolean) => void, title: string, text: string) => (
    <label className={`flex gap-4 ${option(checked)}`}>
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="mt-1 h-5 w-5 accent-electric-500" />
      <span><span className="block font-bold text-navy-900">{title}</span><span className="text-sm text-ink-500">{text}</span></span>
    </label>
  );
  const step = (n: number, title: string) => (
    <span className="flex items-center gap-3 font-display font-bold text-navy-900"><span className="grid h-7 w-7 place-items-center rounded-full bg-navy-900 text-xs text-white">{n}</span>{title}</span>
  );
  const input = "mt-2 block w-full rounded-xl border border-ink-200 bg-white px-4 py-3 text-ink-900 shadow-sm outline-none transition placeholder:text-ink-300 focus:border-electric-400 focus:ring-4 focus:ring-electric-100";
  const label = "block text-sm font-semibold text-ink-700";
  const minHours = kind === "solo" ? 5 : 20;
  const maxHours = kind === "solo" ? 200 : 4000;

  if (state === "sent") {
    return (
      <div className="rounded-[2rem] bg-white p-10 text-center shadow-lift ring-1 ring-ink-100" role="status">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-emerald-50 text-emerald-600"><CheckCircle2 className="h-8 w-8" aria-hidden /></span>
        <h3 className="mt-6 text-2xl font-extrabold">Tak – vi har modtaget din forespørgsel</h3>
        <p className="mx-auto mt-3 max-w-lg text-ink-500">Vi ser på din opsætning og vender tilbage med et konkret tilbud på {email}.</p>
        <Link href={routes.demo} className="mt-8 inline-flex font-bold text-electric-600 hover:underline">Se produktdemoen imens →</Link>
      </div>
    );
  }

  return (
    <form onSubmit={submit} data-eur-ready={eurLang ? "" : undefined} className="grid gap-8 rounded-[2rem] bg-white p-6 shadow-lift ring-1 ring-ink-100 sm:p-10 lg:grid-cols-[1.35fr_1fr]">
      <div className="min-w-0 space-y-8">
        <fieldset>
          <legend>{step(1, "Hvem skal bruge Magnora Outbound?")}</legend>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {([["solo", "SOLO / freelancer", "Én bruger – sælger og admin i samme login", Rocket], ["bureau", "Bureau", "Flere brugere, kampagner og leadstyring", Building2]] as const).map(([value, title, text, Ico]) => (
              <label key={value} className={`flex gap-4 ${option(kind === value)}`}>
                <input type="radio" name="kind" className="sr-only" checked={kind === value} onChange={() => chooseKind(value)} />
                <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${kind === value ? "bg-navy-900 text-white" : "bg-ink-50 text-navy-900"}`}><Ico className="h-5 w-5" aria-hidden /></span>
                <span><span className="block font-bold text-navy-900">{title}</span><span className="text-sm text-ink-500">{text}</span></span>
              </label>
            ))}
          </div>
        </fieldset>

        {kind === "bureau" && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div><p className="font-semibold text-ink-700">Antal brugere</p><p className="text-sm text-ink-500">{money(conv(bureauPricePerUser(users)))} pr. bruger pr. måned</p></div>
              {stepper(users, setUsers, 1, 200, "brugere")}
            </div>
            <div className="grid grid-cols-3 gap-2 text-center text-xs">
              {bureauTiers.map((t) => {
                const active = users >= t.from && users <= t.to;
                return <div key={t.label} className={`rounded-xl px-2 py-2.5 ring-1 ${active ? "bg-navy-900 text-white ring-navy-900" : "text-ink-500 ring-ink-100"}`}><span className="block font-bold">{t.label}</span>{money(conv(t.price))}/bruger</div>;
              })}
            </div>
          </div>
        )}

        <fieldset>
          <legend>{step(2, "Forbrug")}</legend>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {kind === "solo"
              ? freelancePlans.map((p) => (
                <label key={p.id} className={option(usage === "pakke" && planId === p.id)}>
                  <input type="radio" name="usage" className="sr-only" checked={usage === "pakke" && planId === p.id} onChange={() => { setUsage("pakke"); setPlanId(p.id); }} />
                  <span className="block font-bold text-navy-900">{p.name}</span>
                  <span className="text-sm text-ink-500">{money(conv(p.price))}/md. · {p.minutes.toLocaleString("da-DK")} min.</span>
                </label>
              ))
              : (
                <label className={option(usage === "pakke")}>
                  <input type="radio" name="usage" className="sr-only" checked={usage === "pakke"} onChange={() => setUsage("pakke")} />
                  <span className="block font-bold text-navy-900">Pris pr. bruger</span>
                  <span className="text-sm text-ink-500">Fast månedspris efter antal brugere</span>
                </label>
              )}
            <label className={`${option(usage === "fri")} ${kind === "solo" ? "sm:col-span-2" : ""}`}>
              <input type="radio" name="usage" className="sr-only" checked={usage === "fri"} onChange={() => setUsage("fri")} />
              <span className="block font-bold text-navy-900">Friforbrug</span>
              <span className="text-sm text-ink-500">Ring uden at tænke på minutter – pris efter tilbud</span>
            </label>
          </div>
        </fieldset>

        <div>
          {step(3, "Forventet antal timer pr. måned")}
          <label className="mt-4 block">
            <span className="flex justify-between gap-3 text-sm text-ink-500">{kind === "solo" ? "Dine timer i telefonen" : "Teamets samlede timer i telefonen"} <strong className="whitespace-nowrap font-display text-lg text-navy-900">{hours.toLocaleString("da-DK")} timer</strong></span>
            <input type="range" min={minHours} max={maxHours} step={kind === "solo" ? 5 : 20} value={Math.min(Math.max(hours, minHours), maxHours)} onChange={(e) => setHours(Number(e.target.value))} className="mt-3 w-full accent-electric-500" aria-label="Forventet antal timer pr. måned" />
          </label>
          <p className="mt-2 text-xs text-ink-400">Bruges til at finde den rigtige pakke eller friforbrug – og til timeregistrering, der kan faktureres.</p>
        </div>

        <fieldset>
          <legend>{step(4, "Booking af møder")}</legend>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {([["selv", "Vi booker selv", "Møder bookes i kalenderen direkte fra Magnora Outbound"], ["hjaelp", "Vi ønsker hjælp til booking", "Erfarne mødebookere booker for jer – pris efter tilbud"]] as const).map(([value, title, text]) => (
              <label key={value} className={option(booking === value)}>
                <input type="radio" name="booking" className="sr-only" checked={booking === value} onChange={() => setBooking(value)} />
                <span className="block font-bold text-navy-900">{title}</span>
                <span className="text-sm text-ink-500">{text}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div>
          {step(5, "Tilvalg")}
          <div className="mt-4 grid gap-3">
            {check(linkedin, setLinkedin, `${linkedinAgent.name} · +${money(conv(linkedinAgent.price))}/md. pr. agent`, "En agent skriver med jeres målgruppe på LinkedIn og lægger leads og møder i en kampagne.")}
            {linkedin && <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl p-4 ring-1 ring-ink-100">
              <div><p className="font-bold text-navy-900">LinkedIn-agenter – antal</p><p className="text-sm text-ink-500">Fx én til nye kunder og én til mødebooking</p></div>
              {stepper(agents, setAgents, 1, 10, "LinkedIn-agenter")}
            </div>}
            {kind === "solo"
              ? check(soloVoice, setSoloVoice, `${aiVoice.name} · +${money(conv(aiVoice.price))}/md.`, "Aktiveres for din bruger.")
              : (
                <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl p-4 ring-1 ring-ink-100">
                  <div><p className="font-bold text-navy-900">{aiVoice.name} – antal brugere</p><p className="text-sm text-ink-500">+{money(conv(aiVoice.price))} pr. bruger pr. måned</p></div>
                  {stepper(Math.min(voiceUsers, users), setVoiceUsers, 0, users, "AI Voice-brugere")}
                </div>
              )}
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl p-4 ring-1 ring-ink-100">
              <div><p className="font-bold text-navy-900">Telefonnumre</p><p className="text-sm text-ink-500">+{money(conv(phoneNumber.price))} pr. nummer pr. måned</p></div>
              {ownSip ? <span className="text-sm font-semibold text-ink-500">Egen telefoni</span> : stepper(numbers, setNumbers, 0, 50, "telefonnumre")}
            </div>
            {check(ownSip, setOwnSip, "Vi har egen SIP-trunk eller telefoni-API", "Kobles på dialeren i stedet for vores numre og taletid. Opsætning efter aftale.")}
            {kind === "bureau" && check(withEnterprise, setWithEnterprise, `${enterprise.name} · +${money(conv(enterprise.price))}/md.`, "Hele bureauets konto · ubegrænset AI Voice-forbrug.")}
          </div>
        </div>
      </div>

      <div className="flex min-w-0 flex-col gap-6">
        <div className="rounded-3xl bg-navy-900 p-7 text-white">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-electric-300">Din estimerede pris</p>
          <ul className="mt-4 divide-y divide-white/10" aria-live="polite">
            {rows.map((r) => (
              <li key={r.label} className="flex items-start justify-between gap-4 py-3">
                <span><span className="block font-semibold">{r.label}</span><span className="text-sm text-ink-300">{r.detail}</span></span>
                <span className="whitespace-nowrap font-semibold">{r.amount === null ? "Tilbud" : money(r.amount)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-3 border-t border-white/20 pt-5">
            <div className="flex items-end justify-between gap-4">
              <span className="text-ink-300">{open ? "Fra pr. måned" : "I alt pr. måned"}</span>
              <span className="font-display text-4xl font-extrabold">{money(total)}</span>
            </div>
            <p className="mt-2 text-xs text-ink-400">{open ? "Punkter markeret “Tilbud” prissættes i dit personlige tilbud. " : ""}{trial.days} dages gratis prøve med fuld adgang og {trial.minutes} testminutter. Telefonnumre tilkøbes.</p>
          </div>
        </div>

        <div className="space-y-4 rounded-3xl bg-ink-50 p-6 ring-1 ring-ink-100">
          <p className="font-display font-bold text-navy-900">Send forespørgslen – vi vender tilbage med et tilbud</p>
          <label className={label}>Firmanavn *<input value={company} onChange={(e) => setCompany(e.target.value)} required maxLength={160} autoComplete="organization" className={input} placeholder="Firmanavn ApS" /></label>
          <label className={label}>Telefon *<input value={phone} onChange={(e) => setPhone(e.target.value)} type="tel" required maxLength={40} autoComplete="tel" className={input} placeholder="+45 12 34 56 78" /></label>
          <label className={label}>E-mail *<input value={email} onChange={(e) => setEmail(e.target.value)} type="email" required maxLength={200} autoComplete="email" className={input} placeholder="dig@firma.dk" /></label>
          <label className={label}>Beskrivelse *<textarea value={description} onChange={(e) => setDescription(e.target.value)} required rows={4} maxLength={4000} className={input} placeholder="Fortæl kort om jeres salg, målgruppe og hvad I gerne vil opnå" /></label>
          <div className="hidden" aria-hidden><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
          <button type="submit" disabled={!valid || state === "sending"}
            className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-electric-500 font-semibold text-white transition hover:bg-electric-600 disabled:cursor-not-allowed disabled:bg-ink-200 disabled:text-ink-500">
            {state === "sending" ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <Send className="h-4 w-4" aria-hidden />}
            {state === "sending" ? "Sender …" : "Send forespørgsel"}
          </button>
          {!valid && <p className="text-xs text-ink-400">Udfyld firmanavn, telefon, e-mail og beskrivelse for at sende.</p>}
          {state === "error" && (
            <p className="text-sm text-red-600" role="alert">{error} {mailto && <a href={mailto} className="font-semibold underline">Send i stedet via e-mail</a>}</p>
          )}
          <p className="text-xs text-ink-400">Vi bruger kun oplysningerne til at besvare din forespørgsel. Se vores <Link href={routes.privacy} className="underline">privatlivspolitik</Link>.</p>
        </div>
      </div>
    </form>
  );
}
