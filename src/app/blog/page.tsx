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
      <JsonLd data={[breadcrumbSchema(crumbs), { "@context": "https://schema.org", "@type": "Blog", name: "Nordcall Blog", url: `${site.url}${routes.blog}`, inLanguage: "da-DK" }]} />
      <PageHero eyebrow="Blog" crumbs={crumbs} actions={false}
        title={<>Viden til teams, der <span className="text-gradient">ringer ud</span></>}
        text="Praktiske guides om telemarketing, leadgenerering, mødebooking og outbound salg – skrevet til sælgere og salgsledere.">
        <div className="mt-9"><CategoryNav /></div>
      </PageHero>
      <section className="py-20 sm:py-24">
        <div className="container grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {sorted.map((post, i) => <Reveal key={post.slug} delay={(i % 3) * 70} className="h-full"><BlogCard post={post} index={i} /></Reveal>)}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
