import Link from "next/link";
import { Star } from "lucide-react";
import { routes } from "@/config/site";
import { securityAreas, securityNote, type SecurityArea } from "@/content/security";
import { Icon } from "@/components/icon";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/ui";

export function Stars({ value, dark = false }: { value: number; dark?: boolean }) {
  return (
    <span className="inline-flex gap-0.5" role="img" aria-label={`${value} ud af 5 stjerner – vores vurdering`}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} aria-hidden className={`h-4 w-4 ${i < value ? "fill-amber-400 text-amber-400" : dark ? "text-white/20" : "text-ink-200"}`} />
      ))}
    </span>
  );
}

export function SecurityCard({ area, detailed = false }: { area: SecurityArea; detailed?: boolean }) {
  return (
    <div className="card flex h-full flex-col p-6">
      <div className="flex items-center justify-between gap-3">
        <span className="grid h-11 w-11 place-items-center rounded-2xl bg-electric-50 text-electric-600 ring-1 ring-electric-100"><Icon name={area.icon} className="h-5 w-5" /></span>
        <Stars value={area.stars} />
      </div>
      <h3 className="mt-5 text-lg font-bold">{area.title}</h3>
      {detailed && <p className="mt-2 leading-relaxed text-ink-500">{area.text}</p>}
      <div className="mt-4 flex flex-wrap gap-2">
        {area.certifications.map((c) => <span key={c} className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 ring-1 ring-emerald-100">{c}</span>)}
      </div>
      {detailed && (
        <ul className="mt-5 space-y-2 text-sm text-ink-600">
          {area.points.map((p) => <li key={p} className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-electric-500" aria-hidden />{p}</li>)}
        </ul>
      )}
    </div>
  );
}

/** Compact overview for the front page, linking to /sikkerhed. */
export function SecurityBand() {
  return (
    <section className="bg-ink-50 py-20 sm:py-24">
      <div className="container">
        <SectionHeading eyebrow="Sikkerhed og GDPR" title="Jeres data i certificerede rammer"
          text="Platformen drives hos leverandører med anerkendte sikkerhedscertificeringer, og GDPR er tænkt ind fra starten." />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {securityAreas.map((area, i) => <Reveal key={area.title} delay={i * 70} className="h-full"><SecurityCard area={area} /></Reveal>)}
        </div>
        <p className="mx-auto mt-6 max-w-3xl text-center text-xs text-ink-400">{securityNote}</p>
        <div className="mt-6 text-center"><Link href={routes.security} className="font-bold text-electric-600 hover:text-electric-700">Læs om sikkerhed og GDPR →</Link></div>
      </div>
    </section>
  );
}
