import Link from "next/link";
import { notFound } from "next/navigation";
import { appLinks, routes, site } from "@/config/site";
import { getCategory, getPost, posts } from "@/content/blog";
import { BlogCard, formatDate } from "@/components/blog-card";
import { Breadcrumbs, CtaBand, JsonLd } from "@/components/sections";
import { ButtonLink } from "@/components/ui";
import { headings, Markdown } from "@/lib/markdown";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

type Params = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return posts.map((p) => ({ slug: p.slug })); }

export async function generateMetadata({ params }: Params) {
  const post = getPost((await params).slug);
  if (!post) return {};
  return pageMetadata({ title: post.title, description: post.description, path: `${routes.blog}/${post.slug}`, type: "article", keywords: post.keywords });
}

export default async function PostPage({ params }: Params) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  const category = getCategory(post.category);
  const toc = headings(post.body);
  const related = post.related.map(getPost).filter((p): p is NonNullable<typeof p> => Boolean(p));
  const path = `${routes.blog}/${post.slug}`;
  const crumbs = [{ name: "Forside", path: "/" }, { name: "Blog", path: routes.blog }, { name: post.title, path }];
  const schema = {
    "@context": "https://schema.org", "@type": "BlogPosting", headline: post.title, description: post.description,
    datePublished: post.date, dateModified: post.date, inLanguage: "da-DK", keywords: post.keywords.join(", "),
    mainEntityOfPage: `${site.url}${path}`, author: { "@type": "Organization", name: site.name, url: site.url },
    publisher: { "@type": "Organization", name: site.name, logo: { "@type": "ImageObject", url: `${site.url}/icon.svg` } },
  };
  return (
    <>
      <JsonLd data={[breadcrumbSchema(crumbs), schema]} />
      <article>
        <header className="relative overflow-hidden bg-ink-50 pb-16 pt-10">
          <div className="bg-grid pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,#000,transparent_85%)]" aria-hidden />
          <div className="container relative max-w-4xl">
            <Breadcrumbs items={crumbs} />
            {category && <Link href={`${routes.blog}/kategori/${category.slug}`} className="mt-10 inline-block rounded-full bg-electric-50 px-3 py-1 text-xs font-bold text-electric-700 ring-1 ring-electric-100">{category.name}</Link>}
            <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.08] tracking-[-0.035em] sm:text-5xl">{post.title}</h1>
            <p className="lead mt-6">{post.description}</p>
            <p className="mt-6 text-sm text-ink-400">Af Magnora Outbound · <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.readingMinutes} min. læsning</p>
          </div>
        </header>
        <div className="container grid max-w-6xl gap-12 py-16 lg:grid-cols-[1fr_260px]">
          <div className="min-w-0 max-w-3xl">
            <Markdown body={post.body} />
            {post.cta && (
              <div className="mt-12 flex flex-col gap-5 rounded-3xl bg-electric-50 p-7 ring-1 ring-electric-100 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-electric-600">Næste skridt</p>
                  <p className="mt-1 font-display text-xl font-bold text-navy-900">{post.cta.title}</p>
                  <p className="mt-1 text-ink-600">{post.cta.text}</p>
                </div>
                <ButtonLink href={post.cta.href} arrow className="shrink-0">{post.cta.label}</ButtonLink>
              </div>
            )}
          </div>
          <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            {toc.length > 0 && (
              <nav aria-label="Indhold" className="card p-6">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-ink-400">Indhold</p>
                <ol className="mt-4 space-y-2.5 text-sm">
                  {toc.map((h) => <li key={h.id}><a href={`#${h.id}`} className="text-ink-600 hover:text-electric-600">{h.text}</a></li>)}
                </ol>
              </nav>
            )}
            <div className="rounded-3xl bg-navy-900 p-6 text-white">
              <p className="font-display text-lg font-bold">Se Magnora Outbound i aktion</p>
              <p className="mt-2 text-sm text-ink-300">Power dialer, leads og møder i ét system.</p>
              <div className="mt-5 flex flex-col gap-2">
                <ButtonLink href={routes.bookDemo} variant="light" size="sm" arrow>Book en demo</ButtonLink>
                <ButtonLink href={appLinks.tryIt} variant="outline-light" size="sm" external>Prøv systemet</ButtonLink>
              </div>
            </div>
          </aside>
        </div>
      </article>
      {related.length > 0 && (
        <section className="bg-ink-50 py-20">
          <div className="container">
            <h2 className="h-section text-center">Læs også</h2>
            <div className="mx-auto mt-10 grid max-w-5xl gap-6 md:grid-cols-2">
              {related.map((p, i) => <BlogCard key={p.slug} post={p} index={i + 1} />)}
            </div>
          </div>
        </section>
      )}
      <CtaBand />
    </>
  );
}
