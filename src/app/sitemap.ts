import type { MetadataRoute } from "next";
import { routes, site } from "@/config/site";
import { categories, posts } from "@/content/blog";
import { industries } from "@/content/industries";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = Object.entries(routes).filter(([key]) => key !== "quote").map(([, path]) => path);
  const now = new Date();
  return [
    ...pages.map((path) => ({ url: `${site.url}${path}`, lastModified: now, changeFrequency: "monthly" as const, priority: path === "/" ? 1 : 0.8 })),
    ...industries.map((i) => ({ url: `${site.url}${routes.industries}/${i.slug}`, lastModified: now, priority: 0.7 })),
    ...categories.map((c) => ({ url: `${site.url}${routes.blog}/kategori/${c.slug}`, lastModified: now, priority: 0.5 })),
    ...posts.map((p) => ({ url: `${site.url}${routes.blog}/${p.slug}`, lastModified: new Date(p.date), priority: 0.7 })),
  ];
}
