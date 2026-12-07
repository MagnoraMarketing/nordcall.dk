"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Minus, Plus } from "lucide-react";
import { appLinks, routes } from "@/config/site";
import { aiVoice, bureauPricePerUser, bureauTiers, enterprise, freelancePlans, kr, monthlyPrice, type FreelancePlan, type Selection } from "@/content/pricing";

/** Lets the visitor build a subscription and see every add-on as its own line before choosing. */
export function PriceCalculator() {
  const [kind, setKind] = useState<"freelance" | "bureau">("freelance");
  const [planId, setPlanId] = useState<FreelancePlan["id"]>("freelance_starter");
  const [freelanceVoice, setFreelanceVoice] = useState(false);
  const [users, setUsers] = useState(6);
  const [voiceUsers, setVoiceUsers] = useState(0);
  const [withEnterprise, setWithEnterprise] = useState(false);

  const selection: Selection = kind === "freelance"
    ? { kind, planId, aiVoice: freelanceVoice }
    : { kind, users, aiVoiceUsers: Math.min(voiceUsers, users), enterprise: withEnterprise };
  const { lines, total } = useMemo(() => monthlyPrice(selection), [kind, planId, freelanceVoice, users, voiceUsers, withEnterprise]); // eslint-disable-line react-hooks/exhaustive-deps

  const tab = (value: "freelance" | "bureau", label: string) => (
    <button type="button" onClick={() => setKind(value)} aria-pressed={kind === value}
      className={`h-11 flex-1 rounded-full px-5 text-sm font-bold transition ${kind === value ? "bg-navy-900 text-white shadow-card" : "text-ink-600 hover:text-navy-900"}`}>{label}</button>
  );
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
    <label className={`flex cursor-pointer gap-4 rounded-2xl p-4 ring-1 transition ${checked ? "bg-electric-50 ring-electric-300" : "ring-ink-100 hover:ring-ink-200"}`}>
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="mt-1 h-5 w-5 accent-electric-500" />
      <span><span className="block font-bold text-navy-900">{title}</span><span className="text-sm text-ink-500">{text}</span></span>
    </label>
  );

  return (
    <div className="grid gap-8 rounded-[2rem] bg-white p-6 shadow-lift ring-1 ring-ink-100 sm:p-10 lg:grid-cols-[1.35fr_1fr]">
      <div>
        <div className="flex rounded-full bg-ink-50 p-1 ring-1 ring-ink-100">{tab("freelance", "Freelance")}{tab("bureau", "Bureau")}</div>

        {kind === "freelance" ? (
          <div className="mt-8 space-y-6">
            <fieldset>
              <legend className="font-semibold text-ink-700">Vælg abonnement</legend>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {freelancePlans.map((p) => (
                  <label key={p.id} className={`cursor-pointer rounded-2xl p-4 ring-1 transition ${planId === p.id ? "bg-electric-50 ring-electric-300" : "ring-ink-100 hover:ring-ink-200"}`}>
                    <input type="radio" name="freelance-plan" className="sr-only" checked={planId === p.id} onChange={() => setPlanId(p.id)} />
                    <span className="block font-bold text-navy-900">{p.name}</span>
                    <span className="text-sm text-ink-500">{kr(p.price)}/md. · {p.minutes.toLocaleString("da-DK")} min.</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <div>
              <p className="font-semibold text-ink-700">Tilvalg</p>
              <div className="mt-3">{check(freelanceVoice, setFreelanceVoice, `${aiVoice.name} · +${kr(aiVoice.price)}/md.`, "Aktiveres for din bruger.")}</div>
            </div>
          </div>
        ) : (
          <div className="mt-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div><p className="font-semibold text-ink-700">Antal brugere</p><p className="text-sm text-ink-500">{kr(bureauPricePerUser(users))} pr. bruger pr. måned</p></div>
              {stepper(users, setUsers, 1, 200, "brugere")}
            </div>
            <div className="grid grid-cols-3 gap-2 text-center text-xs">
              {bureauTiers.map((t) => {
                const active = users >= t.from && users <= t.to;
                return <div key={t.label} className={`rounded-xl px-2 py-2.5 ring-1 ${active ? "bg-navy-900 text-white ring-navy-900" : "text-ink-500 ring-ink-100"}`}><span className="block font-bold">{t.label}</span>{kr(t.price)}/bruger</div>;
              })}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div><p className="font-semibold text-ink-700">{aiVoice.name} – antal brugere</p><p className="text-sm text-ink-500">+{kr(aiVoice.price)} pr. bruger pr. måned</p></div>
              {stepper(Math.min(voiceUsers, users), setVoiceUsers, 0, users, "AI Voice-brugere")}
            </div>
            {check(withEnterprise, setWithEnterprise, `${enterprise.name} · +${kr(enterprise.price)}/md.`, "Hele bureauets konto · helt ubegrænset AI Voice-forbrug.")}
          </div>
        )}
      </div>

      <div className="flex flex-col rounded-3xl bg-navy-900 p-7 text-white">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-electric-300">Din månedlige pris</p>
        <ul className="mt-5 flex-1 divide-y divide-white/10" aria-live="polite">
          {lines.map((line) => (
            <li key={line.label} className="flex items-start justify-between gap-4 py-3">
              <span><span className="block font-semibold">{line.label}</span><span className="text-sm text-ink-300">{line.detail}</span></span>
              <span className="whitespace-nowrap font-semibold">{kr(line.amount)}</span>
            </li>
          ))}
        </ul>
        <div className="mt-4 border-t border-white/20 pt-5">
          <div className="flex items-end justify-between gap-4">
            <span className="text-ink-300">I alt pr. måned</span>
            <span className="font-display text-4xl font-extrabold">{kr(total)}</span>
          </div>
          <p className="mt-2 text-xs text-ink-400">Første 7 dage er gratis med 10 minutter. Ingen betaling i prøveperioden.</p>
        </div>
        <a href={appLinks.tryIt} target="_blank" rel="noopener" className="mt-6 inline-flex h-12 items-center justify-center rounded-full bg-white font-semibold text-navy-900 transition hover:bg-electric-50">Start 7 dages gratis prøve</a>
        <div className="mt-3 flex justify-center gap-5 text-sm font-semibold">
          <Link href={routes.bookDemo} className="text-electric-300 hover:text-white">Book en demo</Link>
          <Link href={routes.quote} className="text-electric-300 hover:text-white">Få et skriftligt tilbud</Link>
        </div>
      </div>
    </div>
  );
}
