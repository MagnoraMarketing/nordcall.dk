import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { appLinks, footerNav, routes, site } from "@/config/site";
import { ButtonLink, Logo } from "@/components/ui";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden bg-navy-950 text-ink-300">
      <div className="bg-grid-dark pointer-events-none absolute inset-0 opacity-40" aria-hidden />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[900px] -translate-x-1/2 rounded-full bg-electric-500/20 blur-3xl" aria-hidden />
      <div className="container relative">
        <div className="grid gap-12 border-b border-white/10 py-16 lg:grid-cols-[1.3fr_2fr]">
          <div>
            <Logo dark />
            <p className="mt-5 max-w-sm leading-relaxed">
              Dansk salgsplatform til outbound calling, lead management og mødebooking. Bygget til gode samtaler.
            </p>
            <a href={`mailto:${site.email}`} className="mt-6 inline-flex items-center gap-2 font-semibold text-white hover:text-electric-300">
              <Mail className="h-4 w-4" aria-hidden /> {site.email}
            </a>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href={routes.bookDemo} size="sm" arrow>Book en demo</ButtonLink>
              <ButtonLink href={appLinks.login} variant="outline-light" size="sm" external>Log ind</ButtonLink>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            {footerNav.map((group) => (
              <nav key={group.title} aria-label={group.title}>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-white">{group.title}</p>
                <ul className="mt-5 space-y-3 text-[0.93rem]">
                  {group.links.map((link) => (
                    <li key={link.href + link.label}>
                      {"external" in link && link.external
                        ? <a href={link.href} target="_blank" rel="noopener" className="inline-flex items-center gap-1 transition hover:text-white">{link.label} <ArrowUpRight className="h-3.5 w-3.5" aria-hidden /></a>
                        : <Link href={link.href} className="transition hover:text-white">{link.label}</Link>}
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-3 py-8 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Nordcall. Alle rettigheder forbeholdes.</p>
          <p className="text-ink-400">Designet og udviklet i {site.city}.</p>
        </div>
      </div>
    </footer>
  );
}
