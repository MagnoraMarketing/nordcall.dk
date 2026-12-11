import { Mail, MapPin, Clock } from "lucide-react";
import { appLinks, routes, site } from "@/config/site";
import { ContactForm } from "@/components/contact-form";
import { JsonLd, PageHero } from "@/components/sections";
import { ButtonLink } from "@/components/ui";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

const crumbs = [{ name: "Forside", path: "/" }, { name: "Kontakt", path: routes.contact }];
const allowed = ["demo", "tilbud", "linkedin", "timer", "spoergsmaal", "support", "partner"];

export const metadata = pageMetadata({
  title: "Kontakt Magnora Outbound",
  description: "Kontakt Magnora Outbound om en demo, et tilbud, spørgsmål til systemet eller hjælp til en eksisterende konto. Vi vender hurtigt tilbage.",
  path: routes.contact,
});

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ emne?: string | string[] }> }) {
  const raw = (await searchParams).emne;
  const topic = typeof raw === "string" && allowed.includes(raw) ? raw : "spoergsmaal";
  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <PageHero eyebrow="Kontakt" crumbs={crumbs} actions={false}
        title={topic === "tilbud" ? <>Få et <span className="text-gradient">tilbud</span></> : topic === "linkedin" ? <>Kom i gang med <span className="text-gradient">LinkedIn Outreach</span></> : topic === "timer" ? <>Skriv dig på <span className="text-gradient">ventelisten</span></> : <>Lad os <span className="text-gradient">tale sammen</span></>}
        text="Skriv til os om en demo, et tilbud eller spørgsmål til Magnora Outbound. Vi vender hurtigt tilbage." />
      <section className="-mt-8 pb-24">
        <div className="container grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div className="rounded-[2rem] bg-white p-7 shadow-lift ring-1 ring-ink-100 sm:p-10">
            <ContactForm kind="kontakt" defaultTopic={topic} />
          </div>
          <aside className="space-y-6">
            <div className="card p-7">
              <h2 className="text-lg font-bold">Kontaktoplysninger</h2>
              <ul className="mt-5 space-y-4 text-ink-600">
                <li className="flex gap-3"><Mail className="h-5 w-5 text-electric-500" aria-hidden /><a href={`mailto:${site.email}`} className="font-semibold hover:text-electric-600">{site.email}</a></li>
                <li className="flex gap-3"><MapPin className="h-5 w-5 text-electric-500" aria-hidden />{site.city}, Danmark</li>
                <li className="flex gap-3"><Clock className="h-5 w-5 text-electric-500" aria-hidden />Vi vender hurtigt tilbage</li>
              </ul>
            </div>
            <div className="rounded-3xl bg-navy-900 p-7 text-white">
              <h2 className="text-lg font-bold !text-white">Er du allerede kunde?</h2>
              <p className="mt-2 text-ink-300">Log ind i systemet, eller åbn partner-appen.</p>
              <div className="mt-5 flex flex-wrap gap-2">
                <ButtonLink href={appLinks.login} variant="light" size="sm" external>Log ind</ButtonLink>
                <ButtonLink href={appLinks.partnerPortal} variant="outline-light" size="sm" external>Partner-app</ButtonLink>
              </div>
            </div>
            <div className="card p-7">
              <h2 className="text-lg font-bold">Hellere se systemet?</h2>
              <p className="mt-2 text-ink-500">Book en personlig demo på 30 minutter.</p>
              <ButtonLink href={routes.bookDemo} className="mt-5" arrow>Book en demo</ButtonLink>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
