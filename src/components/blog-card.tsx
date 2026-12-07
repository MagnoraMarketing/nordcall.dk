import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { categories, getCategory, type Post } from "@/content/blog";
import { routes } from "@/config/site";

const tones = ["from-electric-500 to-navy-900", "from-electric-400 to-electric-700", "from-navy-800 to-electric-500", "from-electric-600 to-navy-950", "from-electric-300 to-electric-600"];

export const formatDate = (date: string) => new Date(date).toLocaleDateString("da-DK", { day: "numeric", month: "long", year: "numeric" });

export function BlogCard({ post, index = 0 }: { post: Post; index?: number }) {
  const category = getCategory(post.category);
  return (
    <article className="card card-hover group relative flex h-full flex-col overflow-hidden">
      <div className={`relative flex h-40 items-end bg-gradient-to-br p-6 ${tones[index % tones.length]}`}>
        <div className="bg-grid-dark pointer-events-none absolute inset-0 opacity-50" aria-hidden />
        <span className="relative rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-white ring-1 ring-white/25 backdrop-blur">{category?.name}</span>
        <ArrowUpRight className="absolute right-6 top-6 h-6 w-6 text-white/70 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" aria-hidden />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-sm text-ink-400"><time dateTime={post.date}>{formatDate(post.date)}</time> · {post.readingMinutes} min. læsning</p>
        <h3 className="mt-3 text-lg font-bold leading-snug"><Link href={`${routes.blog}/${post.slug}`} className="after:absolute after:inset-0 group-hover:text-electric-700">{post.title}</Link></h3>
        <p className="mt-3 flex-1 leading-relaxed text-ink-500">{post.excerpt}</p>
      </div>
    </article>
  );
}

export function CategoryNav({ active }: { active?: string }) {
  const base = "whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold ring-1 transition";
  const on = "bg-electric-500 text-white ring-electric-500";
  const off = "bg-white text-ink-600 ring-ink-100 hover:bg-electric-50 hover:text-electric-700";
  return (
    <nav aria-label="Kategorier" className="flex flex-wrap gap-2">
      <Link href={routes.blog} className={`${base} ${!active ? on : off}`}>Alle artikler</Link>
      {categories.map((c) => (
        <Link key={c.slug} href={`${routes.blog}/kategori/${c.slug}`} className={`${base} ${active === c.slug ? on : off}`}>{c.name}</Link>
      ))}
    </nav>
  );
}
