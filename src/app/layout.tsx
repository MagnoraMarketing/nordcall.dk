import type { Metadata, Viewport } from "next";
import "@fontsource-variable/manrope";
import "@fontsource-variable/dm-sans";
import "./globals.css";
import { site } from "@/config/site";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { JsonLd } from "@/components/sections";
import { organizationSchema, websiteSchema } from "@/lib/seo";
import { SiteTranslator, languageBootScript } from "@/components/i18n";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Magnora Outbound – Power dialer, outbound calling og lead management",
    template: "%s | Magnora Outbound",
  },
  description: site.description,
  applicationName: site.name,
  alternates: { canonical: "/" },
  openGraph: { siteName: site.name, locale: site.locale, type: "website", url: site.url },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: "#121D38", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="da" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: languageBootScript }} />
      </head>
      <body>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <JsonLd data={[organizationSchema, websiteSchema]} />
        <SiteTranslator />
      </body>
    </html>
  );
}
