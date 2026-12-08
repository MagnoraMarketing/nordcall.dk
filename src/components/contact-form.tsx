"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { CheckCircle2, Loader2, Mail, Send } from "lucide-react";
import { routes, site } from "@/config/site";
import Link from "next/link";

type Kind = "demo" | "kontakt";
const topics = [
  { value: "demo", label: "Book en demo" },
  { value: "tilbud", label: "Få et tilbud" },
  { value: "linkedin", label: "LinkedIn Outreach-modul (venteliste)" },
  { value: "timer", label: "Fakturering via API (venteliste)" },
  { value: "spoergsmaal", label: "Spørgsmål til Magnora Outbound" },
  { value: "support", label: "Hjælp til eksisterende konto" },
  { value: "partner", label: "Samarbejde" },
];

export function ContactForm({ kind, defaultTopic }: { kind: Kind; defaultTopic?: string }) {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [message, setMessage] = useState("");
  const [mailto, setMailto] = useState("");
  const startedAt = useRef(0);
  useEffect(() => { startedAt.current = Date.now(); }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    setState("sending");
    setMessage("");
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    const payload = { ...data, kind, elapsed: Date.now() - startedAt.current };
    try {
      const response = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const body = await response.json().catch(() => null);
      if (response.ok && body?.ok) { setState("sent"); form.reset(); return; }
      setState("error");
      setMessage(body?.error ?? "Beskeden kunne ikke sendes lige nu.");
      if (body?.fallback === "mailto") {
        const subject = encodeURIComponent(kind === "demo" ? `Demo af Magnora Outbound – ${data.company || data.name}` : `Henvendelse fra outbound.magnoramarketing.dk – ${data.name}`);
        const text = encodeURIComponent(`Navn: ${data.name}\nVirksomhed: ${data.company ?? ""}\nE-mail: ${data.email}\nTelefon: ${data.phone ?? ""}\nEmne: ${data.topic ?? kind}\nTeamstørrelse: ${data.team_size ?? ""}\n\n${data.message ?? ""}`);
        setMailto(`mailto:${site.email}?subject=${subject}&body=${text}`);
      }
    } catch {
      setState("error");
      setMessage("Der er ingen forbindelse lige nu. Prøv igen, eller skriv direkte til os.");
      setMailto(`mailto:${site.email}`);
    }
  }

  if (state === "sent") {
    return (
      <div className="card p-10 text-center" role="status">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-emerald-50 text-emerald-600"><CheckCircle2 className="h-8 w-8" aria-hidden /></span>
        <h2 className="mt-6 text-2xl font-extrabold">Tak – vi har modtaget din besked</h2>
        <p className="mt-3 text-ink-500">{kind === "demo" ? "Vi kontakter dig snarest for at finde et tidspunkt til demoen." : "Vi vender tilbage hurtigst muligt."}</p>
        <Link href={routes.demo} className="mt-8 inline-flex font-bold text-electric-600 hover:underline">Se produktdemoen imens →</Link>
      </div>
    );
  }

  const input = "mt-2 block w-full rounded-xl border border-ink-200 bg-white px-4 py-3 text-ink-900 shadow-sm outline-none transition placeholder:text-ink-300 focus:border-electric-400 focus:ring-4 focus:ring-electric-100";
  const label = "block text-sm font-semibold text-ink-700";
  return (
    <form onSubmit={submit} className="card grid gap-5 p-7 sm:grid-cols-2 sm:p-9" noValidate={false}>
      <label className={label}>Navn *<input name="name" required maxLength={120} autoComplete="name" className={input} placeholder="Dit fulde navn" /></label>
      <label className={label}>Virksomhed{kind === "demo" ? " *" : ""}<input name="company" required={kind === "demo"} maxLength={160} autoComplete="organization" className={input} placeholder="Virksomhedens navn" /></label>
      <label className={label}>Arbejdsmail *<input name="email" type="email" required maxLength={200} autoComplete="email" className={input} placeholder="dig@virksomhed.dk" /></label>
      <label className={label}>Telefon<input name="phone" type="tel" maxLength={40} autoComplete="tel" className={input} placeholder="+45 12 34 56 78" /></label>
      {kind === "demo" ? (
        <>
          <label className={label}>Antal sælgere
            <select name="team_size" className={input} defaultValue="2-5">
              <option value="1">1</option><option value="2-5">2–5</option><option value="6-15">6–15</option><option value="16+">16 eller flere</option>
            </select>
          </label>
          <label className={label}>Hvornår passer det?
            <select name="preferred_time" className={input} defaultValue="hurtigst">
              <option value="hurtigst">Hurtigst muligt</option><option value="formiddag">Formiddag</option><option value="eftermiddag">Eftermiddag</option><option value="naeste-uge">Næste uge</option>
            </select>
          </label>
        </>
      ) : (
        <label className={`${label} sm:col-span-2`}>Emne
          <select name="topic" className={input} defaultValue={defaultTopic && topics.some((t) => t.value === defaultTopic) ? defaultTopic : "spoergsmaal"}>
            {topics.map((topic) => <option key={topic.value} value={topic.value}>{topic.label}</option>)}
          </select>
        </label>
      )}
      <label className={`${label} sm:col-span-2`}>{kind === "demo" ? "Hvad vil I gerne se?" : "Besked *"}
        <textarea name="message" rows={5} required={kind !== "demo"} maxLength={4000} className={input} placeholder={kind === "demo" ? "Fortæl kort om jeres salgsteam og hvad I ringer om" : "Hvordan kan vi hjælpe?"} />
      </label>
      {/* Honeypot: hidden from people, tempting for bots. */}
      <div className="hidden" aria-hidden><label>Websted<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <label className="flex gap-3 text-sm text-ink-500 sm:col-span-2">
        <input type="checkbox" name="consent" value="yes" required className="mt-1 h-4 w-4 rounded border-ink-300 accent-electric-500" />
        <span>Jeg accepterer, at Magnora Outbound bruger mine oplysninger til at besvare henvendelsen, jf. <Link href={routes.privacy} className="font-semibold text-electric-600 underline">privatlivspolitikken</Link>. *</span>
      </label>
      {state === "error" && (
        <div className="rounded-xl bg-rose-50 p-4 text-sm text-rose-800 ring-1 ring-rose-100 sm:col-span-2" role="alert">
          {message}{" "}
          {mailto && <a href={mailto} className="inline-flex items-center gap-1 font-bold underline"><Mail className="h-4 w-4" aria-hidden /> Send som e-mail i stedet</a>}
        </div>
      )}
      <div className="flex flex-wrap items-center justify-between gap-4 sm:col-span-2">
        <p className="text-xs text-ink-400">* Skal udfyldes. Vi vender hurtigt tilbage.</p>
        <button type="submit" disabled={state === "sending"} className="inline-flex h-12 items-center gap-2 rounded-full bg-electric-500 px-7 font-semibold text-white shadow-glow transition hover:bg-electric-600 disabled:opacity-60">
          {state === "sending" ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <Send className="h-4 w-4" aria-hidden />}
          {kind === "demo" ? "Book demo" : "Send besked"}
        </button>
      </div>
    </form>
  );
}
