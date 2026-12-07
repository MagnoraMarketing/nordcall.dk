import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import { routes } from "@/config/site";
import { industries } from "@/content/industries";
import { posts } from "@/content/blog";
import { CtaBand, JsonLd, PageHero } from "@/components/sections";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/ui";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return industries.map((industry) => ({ slug: industry.slug }));
}

export async function generateMetadata({ params }: Params) {
  const { slug } = await params;
  const industry = industries.find((i) => i.slug === slug);
  if (!industry) return {};
  return pageMetadata({ title: industry.title, description: industry.intro.slice(0, 158), path: `${routes.industries}/${industry.slug}`, keywords: [industry.keyword] });
}

const shotFor: Record<string, "partnerPortal" | "dialer" | "callbacks" | "meetings" | "leads" | "statistics"> = {
  "moedebooking-bureauer": "partnerPortal", "saas-og-it": "dialer", "energi-og-solceller": "callbacks",
  "raadgivning-og-revision": "meetings", "forsikring-og-finans": "leads", "rekruttering-og-bemanding": "statistics",
};

export default async function IndustryPage({ params }: Params) {
  const { slug } = await params;
  const industry = industries.find((i) => i.slug === slug);
  if (!industry) notFound();
  const crumbs = [{ name: "Forside", path: "/" }, { name: "Brancher", path: routes.industries }, { name: industry.name, path: `${routes.industries}/${industry.slug}` }];
  const others = industries.filter((i) => i.slug !== industry.slug).slice(0, 3);
  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <PageHero eyebrow={industry.name} crumbs={crumbs} title={industry.title} text={industry.intro} shot={shotFor[industry.slug] ?? "dashboard"} />
      <section className="py-20 sm:py-24">
        <div className="container grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <Reveal>
            <span className="eyebrow">Udfordringer</span>
            <h2 className="h-section mt-4">Det kender I sikkert</h2>
            <ul className="mt-8 space-y-4">
              {industry.challenges.map((c) => (
                <li key={c} className="flex gap-3 text-ink-700"><AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-warm-400" aria-hidden />{c}</li>
              ))}
            </ul>
          </Reveal>
          <div>
            <span className="eyebrow">Sådan hjælper Magnora Outbound</span>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              {industry.solutions.map((s, i) => (
                <Reveal key={s.title} delay={i * 70} className="h-full">
                  <div className="card h-full p-6">
                    <CheckCircle2 className="h-6 w-6 text-mint-500" aria-hidden />
                    <h3 className="mt-4 text-lg font-bold">{s.title}</h3>
                    <p className="mt-2 leading-relaxed text-ink-500">{s.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="bg-ink-50 py-20">
        <div className="container">
          <SectionHeading eyebrow="Andre brancher" title="Se også" />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {others.map((o) => (
              <Link key={o.slug} href={`${routes.industries}/${o.slug}`} className="card card-hover p-7">
                <h3 className="text-lg font-bold">{o.name} →</h3>
                <p className="mt-2 text-ink-500">{o.short}</p>
              </Link>
            ))}
          </div>
          <p className="mt-10 text-center text-ink-500">Læs også: <Link href={`${routes.blog}/${posts[0].slug}`} className="font-semibold text-electric-600 hover:underline">{posts[0].title}</Link></p>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
