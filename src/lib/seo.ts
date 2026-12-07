import type { Metadata } from "next";
import { bureauTiers, freelancePlans } from "@/content/pricing";
import { site } from "@/config/site";

export function pageMetadata({ title, description, path, image, type = "website", keywords }: {
  title: string; description: string; path: string; image?: string; type?: "website" | "article"; keywords?: string[];
}): Metadata {
  const url = `${site.url}${path}`;
  return {
    title,
    description,
    keywords,
    alternates: { canonical: path },
    openGraph: {
      title, description, url, type, siteName: site.name, locale: site.locale,
      ...(image ? { images: [{ url: image, width: 1200, height: 630, alt: title }] } : {}),
    },
    twitter: { card: "summary_large_image", title, description, ...(image ? { images: [image] } : {}) },
  };
}

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.url,
  logo: `${site.url}/icon.svg`,
  email: site.email,
  address: { "@type": "PostalAddress", addressLocality: site.city, addressCountry: "DK" },
};

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: site.name,
  url: site.url,
  inLanguage: "da-DK",
};

export const softwareSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Magnora Outbound",
  applicationCategory: "BusinessApplication",
  applicationSubCategory: "Power dialer og lead management",
  operatingSystem: "Web (Chrome, Edge, Safari, Firefox)",
  url: site.url,
  inLanguage: "da",
  description: site.description,
  offers: [
    ...freelancePlans.map((plan) => ({ "@type": "Offer", name: plan.name, price: String(plan.price), priceCurrency: "DKK" })),
    ...bureauTiers.map((tier) => ({ "@type": "Offer", name: `Bureau ${tier.label} (pr. bruger)`, price: String(tier.price), priceCurrency: "DKK" })),
  ],
};

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem", position: index + 1, name: item.name, item: `${site.url}${item.path}`,
    })),
  };
}

export function faqSchema(items: readonly { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })),
  };
}
