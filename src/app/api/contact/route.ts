import { NextResponse } from "next/server";
import { site } from "@/config/site";

// Handles the contact and demo forms. Validates and limits input on the server, drops bots
// (honeypot + time trap + simple rate limit) and delivers via Resend when it is configured.

export const runtime = "nodejs";

const hits = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((time) => now - time < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

const clean = (value: unknown, max: number) => typeof value === "string" ? value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").trim().slice(0, max) : "";
const escapeHtml = (value: string) => value.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c] as string));

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (origin && host && new URL(origin).host !== host) {
    return NextResponse.json({ ok: false, error: "Ugyldig forespørgsel." }, { status: 403 });
  }
  if (Number(request.headers.get("content-length") ?? 0) > 20_000) {
    return NextResponse.json({ ok: false, error: "Beskeden er for lang." }, { status: 413 });
  }
  const ip = (request.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json({ ok: false, error: "For mange henvendelser på kort tid. Prøv igen om lidt." }, { status: 429 });
  }

  const body = await request.json().catch(() => null) as Record<string, unknown> | null;
  if (!body) return NextResponse.json({ ok: false, error: "Ugyldige data." }, { status: 400 });

  // Bots: filled honeypot or submitted faster than a person can type. Pretend success.
  if (clean(body.website, 200) || Number(body.elapsed ?? 0) < 2500) return NextResponse.json({ ok: true });

  const kind = body.kind === "demo" ? "demo" : body.kind === "beregner" ? "beregner" : "kontakt";
  const data = {
    name: clean(body.name, 120),
    company: clean(body.company, 160),
    email: clean(body.email, 200),
    phone: clean(body.phone, 40),
    topic: clean(body.topic, 40),
    team_size: clean(body.team_size, 10),
    preferred_time: clean(body.preferred_time, 20),
    message: clean(body.message, 4000),
    configuration: clean(body.configuration, 3000),
  };
  const errors: string[] = [];
  if (kind !== "beregner" && data.name.length < 2) errors.push("navn");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email)) errors.push("e-mail");
  if (kind !== "kontakt" && data.company.length < 2) errors.push("firmanavn");
  if (kind === "beregner" && data.phone.replace(/\D/g, "").length < 8) errors.push("telefon");
  if (kind !== "demo" && data.message.length < 5) errors.push(kind === "beregner" ? "beskrivelse" : "besked");
  if (kind !== "beregner" && body.consent !== "yes") errors.push("samtykke");
  if (errors.length) return NextResponse.json({ ok: false, error: `Tjek venligst: ${errors.join(", ")}.` }, { status: 422 });

  const apiKey = process.env.RESEND_API_KEY;
  // Calculator leads go to Magnora Marketing; other forms to the general inbox.
  const to = kind === "beregner" ? (process.env.LEAD_TO_EMAIL || site.leadEmail) : (process.env.CONTACT_TO_EMAIL || site.email);
  const from = process.env.CONTACT_FROM_EMAIL || "Magnora Outbound <noreply@magnoramarketing.dk>";
  if (!apiKey) {
    console.warn("Contact form: RESEND_API_KEY is not set; offering mailto fallback.");
    return NextResponse.json({ ok: false, fallback: "mailto", error: "Formularen er ikke koblet til e-mail endnu." }, { status: 503 });
  }

  const subject = kind === "demo" ? `Demoanmodning: ${data.company} (${data.name})`
    : kind === "beregner" ? `Nyt lead fra prisberegneren: ${data.company}`
    : `Henvendelse fra outbound.magnoramarketing.dk: ${data.name}`;
  const rows = Object.entries(data).filter(([, v]) => v).map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;color:#5d6a84">${k}</td><td style="padding:4px 0">${escapeHtml(v).replace(/\n/g, "<br>")}</td></tr>`).join("");
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from, to: [to], reply_to: data.email, subject,
      html: `<h2 style="font-family:sans-serif">${escapeHtml(subject)}</h2><table style="font-family:sans-serif;font-size:14px">${rows}</table>`,
      text: Object.entries(data).filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join("\n"),
    }),
  }).catch(() => null);

  if (!response?.ok) {
    console.error("Contact form: Resend delivery failed", response?.status);
    return NextResponse.json({ ok: false, fallback: "mailto", error: "Beskeden kunne ikke sendes lige nu." }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
