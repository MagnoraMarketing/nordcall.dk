import { routes } from "@/config/site";
import { integrations } from "@/content/product";
import { CtaBand, JsonLd, PageHero } from "@/components/sections";
import { Icon } from "@/components/icon";
import { Reveal } from "@/components/reveal";
import { SectionHeading, StatusBadge } from "@/components/ui";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

const crumbs = [{ name: "Forside", path: "/" }, { name: "Integrationer", path: routes.integrations }];

export const metadata = pageMetadata({
  title: "Integrationer – telefoni, kalender, e-mail og import",
  description: "Magnora Outbound har sin egen indbyggede telefoni og arbejder sammen med kalenderfeeds (ICS), bookinglinks, e-mail fra jeres eget domæne og import fra CSV og Excel. Se hvad der virker i dag, og hvad der kommer.",
  path: routes.integrations,
});

export default function IntegrationsPage() {
  const live = integrations.filter((i) => i.status === "live" || i.status === "addon-live");
  const soon = integrations.filter((i) => i.status !== "live" && i.status !== "addon-live");
  const Grid = ({ items }: { items: typeof integrations }) => (
    <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item, i) => (
        <Reveal key={item.name} delay={(i % 3) * 70} className="h-full">
          <article className={`card h-full p-7 ${item.status !== "live" ? "border-dashed" : ""}`}>
            <div className="flex items-start justify-between gap-4">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-electric-50 text-electric-600 ring-1 ring-electric-100"><Icon name={item.icon} className="h-[22px] w-[22px]" /></span>
              <StatusBadge status={item.status} />
            </div>
            <p className="mt-6 text-xs font-bold uppercase tracking-[0.14em] text-ink-400">{item.category}</p>
            <h3 className="mt-1 text-lg font-bold">{item.name}</h3>
            <p className="mt-2 leading-relaxed text-ink-500">{item.text}</p>
          </article>
        </Reveal>
      ))}
    </div>
  );
  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <PageHero eyebrow="Integrationer" crumbs={crumbs} shot="campaigns"
        title={<>Bygget til at <span className="text-gradient">spille sammen</span></>}
        text="Telefoni, kalender, e-mail og data er koblet ind i Magnora Outbound, så sælgeren kan ringe, booke og følge op uden at skifte værktøj." />
      <section className="py-20 sm:py-24">
        <div className="container">
          <SectionHeading eyebrow="Tilgængelig i dag" title="Det virker allerede" text="Disse integrationer er en del af Magnora Outbound i dag – nogle som tilkøb." />
          <Grid items={live} />
        </div>
      </section>
      <section className="bg-ink-50 py-20 sm:py-24">
        <div className="container">
          <SectionHeading eyebrow="Tilkøbsmoduler og kommende muligheder" title="På vej" text="Disse muligheder er ikke en del af Magnora Outbound i dag. Skriv dig på ventelisten via kontaktformularen." />
          <Grid items={soon} />
        </div>
      </section>
      <CtaBand title="Mangler I en integration?" text="Fortæl os, hvilke systemer jeres team bruger, så viser vi, hvordan Magnora Outbound passer ind i dag." />
    </>
  );
}
