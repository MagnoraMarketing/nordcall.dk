import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { appLinks, footerNav, routes, site, solutions } from "@/config/site";
import { LanguageSwitcher } from "@/components/i18n";
import { Icon } from "@/components/icon";
import { ButtonLink, Logo } from "@/components/ui";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden bg-navy-950 text-ink-300">
      <div className="bg-grid-dark pointer-events-none absolute inset-0 opacity-40" aria-hidden />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[900px] -translate-x-1/2 rounded-full bg-electric-500/20 blur-3xl" aria-hidden />
      <div className="container relative">
        <div className="grid gap-4 border-b border-white/10 py-12 sm:grid-cols-2">
          {solutions.map((item) => (
            <Link key={item.href} href={item.href} className="group flex items-center gap-4 rounded-3xl bg-white/[0.04] p-6 ring-1 ring-white/10 transition hover:bg-white/[0.08]">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-electric-400 to-electric-600 text-white"><Icon name={item.icon} className="h-5 w-5" /></span>
              <span className="flex-1"><span className="block text-xs font-bold uppercase tracking-[0.14em] text-electric-300">Løsning</span><span className="block font-display text-lg font-bold text-white">{item.title}</span><span className="block text-sm">{item.text}</span></span>
              <span className="text-electric-300 transition group-hover:translate-x-1" aria-hidden>→</span>
            </Link>
          ))}
        </div>
        <div className="grid gap-12 border-b border-white/10 py-16 lg:grid-cols-[1fr_2.4fr]">
          <div>
            <Logo dark />
            <p className="mt-5 max-w-sm leading-relaxed">
              Dansk salgsplatform til telemarketing-bureauer og freelancere: outbound dialer, lead management, kampagner og partnerfeedback.
            </p>
            <a href={`mailto:${site.email}`} className="mt-6 inline-flex items-center gap-2 font-semibold text-white hover:text-electric-300">
              <Mail className="h-4 w-4" aria-hidden /> {site.email}
            </a>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href={routes.bookDemo} size="sm" arrow>Book en demo</ButtonLink>
              <ButtonLink href={appLinks.login} variant="outline-light" size="sm" external>Log ind</ButtonLink>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-4">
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
          <p>© {year} Magnora Outbound. Alle rettigheder forbeholdes.</p>
          <div className="flex flex-wrap items-center gap-4"><LanguageSwitcher dark full /><p className="text-ink-400">Udviklet af <a href={site.developer.url} target="_blank" rel="noopener" className="font-semibold text-ink-300 transition hover:text-white">{site.developer.domain}</a></p></div>
        </div>
      </div>
    </footer>
  );
}
