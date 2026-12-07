import { CalendarCheck, Check, MonitorPlay, Users } from "lucide-react";
import { routes } from "@/config/site";
import { ContactForm } from "@/components/contact-form";
import { JsonLd, PageHero } from "@/components/sections";
import { ButtonLink } from "@/components/ui";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

const crumbs = [{ name: "Forside", path: "/" }, { name: "Book en demo", path: routes.bookDemo }];

export const metadata = pageMetadata({
  title: "Book en personlig demo af Magnora Outbound",
  description: "Book en uforpligtende demo af Magnora Outbound på 30 minutter. Vi viser power dialer, lead management og mødebooking med udgangspunkt i jeres proces.",
  path: routes.bookDemo,
});

const agenda = [
  "Jeres nuværende salgsproces og udfordringer",
  "Power dialer og opkald direkte fra browseren",
  "Import af leads, kampagner og opfølgning",
  "Møder, partnerportal og teamets resultater",
  "Spørgsmål, priser og næste skridt",
];

export default function BookDemoPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <PageHero eyebrow="Book en demo" crumbs={crumbs} actions={false}
        title={<>Se Magnora Outbound med <span className="text-gradient">jeres egen proces</span></>}
        text="Udfyld formularen, så kontakter vi dig for at finde et tidspunkt. Demoen tager cirka 30 minutter og foregår online." />
      <section className="-mt-8 pb-24">
        <div className="container grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div className="rounded-[2rem] bg-white p-7 shadow-lift ring-1 ring-ink-100 sm:p-10">
            <ContactForm kind="demo" />
          </div>
          <aside className="space-y-6">
            <div className="card p-7">
              <h2 className="text-lg font-bold">Det gennemgår vi</h2>
              <ul className="mt-5 space-y-3">
                {agenda.map((a) => <li key={a} className="flex gap-3 text-ink-600"><Check className="mt-0.5 h-5 w-5 shrink-0 text-mint-500" aria-hidden />{a}</li>)}
              </ul>
            </div>
            <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
              {[{ I: CalendarCheck, t: "Cirka 30 minutter" }, { I: MonitorPlay, t: "Online via skærmdeling" }, { I: Users, t: "Tag gerne kollegaer med" }].map(({ I, t }) => (
                <div key={t} className="flex items-center gap-3 rounded-2xl bg-ink-50 p-4 font-semibold text-ink-700"><I className="h-5 w-5 text-electric-500" aria-hidden />{t}</div>
              ))}
            </div>
            <div className="card p-7">
              <h2 className="text-lg font-bold">Vil du hellere klikke selv?</h2>
              <p className="mt-2 text-ink-500">Prøv den interaktive demo med fiktive data.</p>
              <ButtonLink href={routes.demo} variant="secondary" className="mt-5" arrow>Se systemet i aktion</ButtonLink>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
