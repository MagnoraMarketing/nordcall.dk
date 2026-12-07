import { notFound } from "next/navigation";
import { routes } from "@/config/site";
import { categories, getCategory, postsInCategory } from "@/content/blog";
import { BlogCard, CategoryNav } from "@/components/blog-card";
import { CtaBand, JsonLd, PageHero } from "@/components/sections";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

type Params = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return categories.map((c) => ({ slug: c.slug })); }

export async function generateMetadata({ params }: Params) {
  const category = getCategory((await params).slug);
  if (!category) return {};
  return pageMetadata({ title: `${category.name} – artikler`, description: category.description, path: `${routes.blog}/kategori/${category.slug}` });
}

export default async function CategoryPage({ params }: Params) {
  const category = getCategory((await params).slug);
  if (!category) notFound();
  const list = postsInCategory(category.slug);
  const crumbs = [{ name: "Forside", path: "/" }, { name: "Blog", path: routes.blog }, { name: category.name, path: `${routes.blog}/kategori/${category.slug}` }];
  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <PageHero eyebrow="Kategori" crumbs={crumbs} actions={false} title={category.name} text={category.description}>
        <div className="mt-9"><CategoryNav active={category.slug} /></div>
      </PageHero>
      <section className="py-20 sm:py-24">
        <div className="container grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((post, i) => <BlogCard key={post.slug} post={post} index={i} />)}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
