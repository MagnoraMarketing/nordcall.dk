import Link from "next/link";
import { routes } from "@/config/site";
import { posts } from "@/content/blog";
import { BlogCard, CategoryNav } from "@/components/blog-card";
import { CtaBand, JsonLd, PageHero } from "@/components/sections";
import { Reveal } from "@/components/reveal";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";
import { site } from "@/config/site";

const crumbs = [{ name: "Forside", path: "/" }, { name: "Blog", path: routes.blog }];

export const metadata = pageMetadata({
  title: "Blog om telemarketing, leadgenerering og outbound salg",
  description: "Praktiske guides om power dialere, telemarketing, B2B-leadgenerering, mødebooking, lead management og salgsautomatisering.",
  path: routes.blog,
});

export default function BlogPage() {
  const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <>
      <JsonLd data={[breadcrumbSchema(crumbs), { "@context": "https://schema.org", "@type": "Blog", name: "Magnora Outbound Blog", url: `${site.url}${routes.blog}`, inLanguage: "da-DK" }]} />
      <PageHero eyebrow="Blog" crumbs={crumbs} actions={false}
        title={<>Viden til teams, der <span className="text-gradient">ringer ud</span></>}
        text="Praktiske guides om telemarketing, leadgenerering, mødebooking og outbound salg – skrevet til freelancere, bureauer, sælgere og salgsledere.">
        <div className="mt-9"><CategoryNav /></div>
      </PageHero>
      <section className="pt-16">
        <div className="container">
          <Link href={`${routes.blog}/ringesystem-til-freelancere`} className="group grid gap-6 rounded-[2rem] bg-navy-900 p-8 text-white transition hover:shadow-glow sm:p-10 lg:grid-cols-[1.4fr_1fr] lg:items-center">
            <div>
              <span className="eyebrow eyebrow-dark">Til freelancere</span>
              <h2 className="mt-4 font-display text-2xl font-extrabold !text-white sm:text-3xl">Ringesystem til freelancere: sådan vælger du den rigtige pakke</h2>
              <p className="mt-3 text-ink-300">Hvad et ringesystem skal kunne, når du arbejder alene – og hvordan du vælger mellem Freelance Starter og Freelance Professional.</p>
            </div>
            <span className="inline-flex items-center justify-self-start rounded-full bg-white px-6 py-3 font-semibold text-navy-900 transition group-hover:bg-electric-50 lg:justify-self-end">Læs guiden →</span>
          </Link>
        </div>
      </section>
      <section className="py-16 sm:py-20">
        <div className="container grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {sorted.map((post, i) => <Reveal key={post.slug} delay={(i % 3) * 70} className="h-full"><BlogCard post={post} index={i} /></Reveal>)}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
