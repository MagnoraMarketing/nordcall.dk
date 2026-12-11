import Image from "next/image";
import { appLinks, routes } from "@/config/site";
import { shots, tour } from "@/content/product";
import { CtaBand, JsonLd, PageHero } from "@/components/sections";
import { GuideVideo } from "@/components/guide-video";
import { InteractiveDemo } from "@/components/interactive-demo";
import { guideChapters, videos, videoSchema } from "@/components/presentation-video";
import { ProductTour } from "@/components/product-tour";
import { Reveal } from "@/components/reveal";
import { ButtonLink, SectionHeading } from "@/components/ui";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

const crumbs = [{ name: "Forside", path: "/" }, { name: "Produktdemo", path: routes.demo }];

export const metadata = pageMetadata({
  title: "Produktdemo – se Magnora Outbound i aktion",
  description: "Se videoguiden til Magnora Outbound i 10 trin, prøv en interaktiv demo med fiktive data, følg en guidet rundtur, og se skærmbilleder af alle vigtige funktioner.",
  path: routes.demo,
});

const gallery: (keyof typeof shots)[] = ["dashboard", "dialer", "call", "leads", "import", "campaigns", "callbacks", "meetings", "feedback", "statistics", "budget", "earnings", "history", "dialpad", "numbers", "team", "partners", "messages", "games", "partnerPortal", "settings", "budgetAdmin"];

export default function DemoPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <JsonLd data={videoSchema("guide", { list: guideChapters, path: routes.demo })} />
      <PageHero eyebrow="Produktdemo" crumbs={crumbs} actions={false}
        title={<>Se systemet <span className="text-gradient">i aktion</span></>}
        text="Se videoguiden, klik rundt i en interaktiv version af Magnora Outbound, følg den guidede rundtur, eller bladr i skærmbillederne. Alt er fiktive data – ingen rigtige kunder og ingen rigtige opkald.">
        <div className="mt-9 flex flex-wrap gap-3">
          <ButtonLink href="#video" size="lg" arrow>Se videoguiden</ButtonLink>
          <ButtonLink href="#interaktiv" size="lg" variant="secondary">Start den interaktive demo</ButtonLink>
          <ButtonLink href={routes.bookDemo} size="lg" variant="secondary">Book en personlig demo</ButtonLink>
        </div>
      </PageHero>

      <section id="video" className="scroll-mt-24 bg-ink-50 py-20 sm:py-24">
        <div className="container">
          <SectionHeading eyebrow="Videoguide" title="Hele systemet i 10 trin på under 2 minutter" text="Fra systemtjek og import af leads til opkald, møder og partner-app. Klik på et kapitel for at springe direkte til det." />
          <div className="mt-12"><GuideVideo file={videos.guide.file} label={videos.guide.name} chapters={guideChapters} /></div>
        </div>
      </section>

      <section id="interaktiv" className="scroll-mt-24 py-20 sm:py-24">
        <div className="container">
          <SectionHeading eyebrow="Interaktiv demo" title="Prøv at ringe en kø igennem" text="Vælg et resultat efter hvert simuleret opkald, og se leadstatus og nøgletal opdatere sig. Der foretages ingen rigtige opkald." />
          <div className="mt-12"><InteractiveDemo /></div>
        </div>
      </section>

      <section className="bg-ink-50 py-20 sm:py-24">
        <div className="container">
          <SectionHeading eyebrow="Guidet rundtur" title={`${tour.length} skærme, der viser hele flowet`} text="Rigtige skærmbilleder fra Magnora Outbound med fiktive data – fra systemtjek og import til møder og partnerportal." />
          <div className="mt-12"><ProductTour /></div>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="container">
          <SectionHeading eyebrow="Skærmbilleder" title="Bladr i systemet" text="Et udvalg af skærmene i Magnora Outbound for sælgere, administratorer og samarbejdspartnere." />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {gallery.map((key, i) => (
              <Reveal key={key} delay={(i % 3) * 60}>
                <figure className="card overflow-hidden">
                  <div className="relative aspect-[16/10] bg-ink-50">
                    <Image src={shots[key].src} alt={shots[key].alt} fill sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw" className="object-cover object-top" />
                  </div>
                  <figcaption className="border-t border-ink-100 p-4 text-sm leading-relaxed text-ink-500">{shots[key].alt}</figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
          <div className="mt-12 flex flex-wrap justify-center gap-3">
            <ButtonLink href={appLinks.tryIt} external>Prøv systemet</ButtonLink>
            <ButtonLink href={routes.features} variant="secondary" arrow>Se alle funktioner</ButtonLink>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
