"use client";

import Link from "next/link";
import { useState } from "react";
import { routes } from "@/config/site";

/** Estimates talk minutes from the team's own numbers and suggests a plan. Purely arithmetic – no promises. */
export function MinutesCalculator() {
  const [sellers, setSellers] = useState(3);
  const [calls, setCalls] = useState(40);
  const [minutes, setMinutes] = useState(1.5);
  const workdays = 21;
  const monthly = Math.round(sellers * calls * minutes * workdays);
  const plan = monthly <= 1000 ? "Freelance Starter" : monthly <= 2000 ? "Freelance Professional" : "Bureau – kontakt os for et tilbud";

  const slider = "mt-3 w-full accent-electric-500";
  return (
    <div className="grid gap-8 rounded-[2rem] bg-white p-7 shadow-lift ring-1 ring-ink-100 sm:p-10 lg:grid-cols-[1.3fr_1fr]">
      <div className="space-y-7">
        <label className="block">
          <span className="flex justify-between font-semibold text-ink-700">Antal sælgere <strong className="font-display text-ink-900">{sellers}</strong></span>
          <input type="range" min={1} max={25} value={sellers} onChange={(e) => setSellers(Number(e.target.value))} className={slider} />
        </label>
        <label className="block">
          <span className="flex justify-between font-semibold text-ink-700">Opkald pr. sælger pr. dag <strong className="font-display text-ink-900">{calls}</strong></span>
          <input type="range" min={5} max={120} step={5} value={calls} onChange={(e) => setCalls(Number(e.target.value))} className={slider} />
        </label>
        <label className="block">
          <span className="flex justify-between font-semibold text-ink-700">Gennemsnitlig taletid pr. opkald <strong className="font-display text-ink-900">{minutes.toLocaleString("da-DK")} min.</strong></span>
          <input type="range" min={0.5} max={6} step={0.5} value={minutes} onChange={(e) => setMinutes(Number(e.target.value))} className={slider} />
          <span className="mt-2 block text-sm text-ink-400">Mange opkald besvares ikke eller er korte, så gennemsnittet er ofte under 2 minutter.</span>
        </label>
      </div>
      <div className="flex flex-col justify-between rounded-3xl bg-navy-900 p-7 text-white">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-electric-300">Jeres estimat</p>
          <p className="mt-4 font-display text-5xl font-extrabold">{monthly.toLocaleString("da-DK")}</p>
          <p className="text-ink-300">minutters taletid pr. måned ({workdays} arbejdsdage)</p>
          <div className="mt-6 rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
            <p className="text-sm text-ink-300">Forslag</p>
            <p className="font-display text-xl font-bold">{plan}</p>
          </div>
        </div>
        <Link href={routes.quote} className="mt-6 inline-flex h-12 items-center justify-center rounded-full bg-white font-semibold text-navy-900 transition hover:bg-electric-50">Få et præcist tilbud</Link>
      </div>
    </div>
  );
}
