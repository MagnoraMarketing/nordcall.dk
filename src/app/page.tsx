import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check, Headphones, PhoneCall, ShieldCheck, Sparkles } from "lucide-react";
import { appLinks, routes, solutions } from "@/config/site";
import { faqs, featureGroups, shots, stats } from "@/content/product";
import { industries } from "@/content/industries";
import { posts, getCategory } from "@/content/blog";
import { ButtonLink, Pill, SectionHeading } from "@/components/ui";
import { HeroVisual } from "@/components/hero-visual";
import { ProductTour } from "@/components/product-tour";
import { PresentationVideo } from "@/components/presentation-video";
import { SecurityBand } from "@/components/security";
import { CtaBand, Faq, FeatureCard, FeatureSpotlight, GettingStarted, JsonLd, MobileAppSection } from "@/components/sections";
import { Reveal } from "@/components/reveal";
import { Icon } from "@/components/icon";
import { LinkedInModuleBand, PartnerAppSection, SolutionChooser } from "@/components/solutions";
import { faqSchema, pageMetadata, softwareSchema } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Magnora Outbound – Power dialer, outbound calling og lead management",
  description: "Få mere ud af hvert eneste salgslead. Magnora Outbound samler outbound calling, power dialer, lead management og mødebooking i én dansk salgsplatform.",
  path: "/",
  keywords: ["power dialer", "outbound dialer", "telemarketing software", "mødebooking system", "lead management", "B2B salgssoftware", "outbound calling", "salgsautomatisering"],
});

const highlights = [
  featureGroups[0].features[0], featureGroups[1].features[0], featureGroups[1].features[2],
  featureGroups[2].features[2], featureGroups[2].features[3], featureGroups[3].features[3],
];

const benefits = [
  { icon: "Timer", title: "Mere tid i røret", text: "Næste lead står klar, og resultatet gemmes med ét klik. Sælgerne bruger tiden på samtaler – ikke på administration." },
  { icon: "Target", title: "Ingen tabte opfølgninger", text: "Callbacks styrer køen, og hver samtale ender med et næste skridt: møde, callback eller afslutning." },
  { icon: "BarChart3", title: "Overblik i realtid", text: "Ledere ser hele teamet og hver kampagne. Sælgere ser deres eget tempo, mål og provision." },
  { icon: "Handshake", title: "Tættere på kunderne", text: "Samarbejdspartnere ser de bookede møder og giver feedback, så sælgerne lærer hvad der virker." },
];

export default function HomePage() {
  const latest = posts.slice(0, 3);
  return (
    <>
      <JsonLd data={[softwareSchema, faqSchema(faqs)]} />

      {/* HERO */}
      <section className="relative overflow-hidden pb-24 pt-14 sm:pt-20">
        <div className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,#000_20%,transparent_70%)]" aria-hidden />
        <div className="pointer-events-none absolute left-1/2 top-[-280px] h-[620px] w-[1100px] -translate-x-1/2 rounded-full bg-gradient-to-b from-electric-200/70 via-electric-100/40 to-transparent blur-3xl" aria-hidden />
        <div className="container relative">
          <div className="mx-auto max-w-4xl text-center">
            <Reveal>
              <Pill><Sparkles className="h-3.5 w-3.5" aria-hidden /> Dansk salgsplatform til outbound-teams</Pill>
            </Reveal>
            <Reveal delay={80}>
              <h1 className="h-display mt-7">Få mere ud af <span className="text-gradient">hvert eneste</span> salgslead</h1>
            </Reveal>
            <Reveal delay={160}>
              <p className="lead mx-auto mt-7 max-w-3xl">
                Magnora Outbound samler outbound calling, lead management og salgsopfølgning i én effektiv platform. Giv dit salgsteam bedre overblik, og brug tiden på de kunder, der betyder noget.
              </p>
            </Reveal>
            <Reveal delay={240}>
              <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <ButtonLink href={routes.bookDemo} size="lg" arrow>Book en personlig demo</ButtonLink>
                <ButtonLink href={routes.demo} size="lg" variant="secondary">Se systemet i aktion</ButtonLink>
              </div>
              <p className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-ink-500">
                <span className="inline-flex items-center gap-1.5"><Check className="h-4 w-4 text-mint-500" aria-hidden /> 7 dages gratis prøve</span>
                <span className="inline-flex items-center gap-1.5"><Check className="h-4 w-4 text-mint-500" aria-hidden /> Ingen installation</span>
                <span className="inline-flex items-center gap-1.5"><Check className="h-4 w-4 text-mint-500" aria-hidden /> Ring direkte fra browseren</span>
              </p>
              <div className="mx-auto mt-8 inline-flex flex-wrap items-center justify-center gap-1.5 rounded-full bg-white p-1.5 shadow-card ring-1 ring-ink-100">
                <span className="px-3 text-sm font-semibold text-ink-500">Jeg er:</span>
                {solutions.map((item) => (
                  <Link key={item.href} href={item.href} className="inline-flex h-9 items-center gap-2 rounded-full px-4 text-sm font-bold text-navy-900 transition hover:bg-electric-500 hover:text-white">
                    <Icon name={item.icon} className="h-4 w-4" />{item.title}
                  </Link>
                ))}
              </div>
            </Reveal>
          </div>
          <Reveal delay={200} className="mt-16 sm:mt-20"><HeroVisual /></Reveal>
        </div>
      </section>

      {/* STATS STRIP */}
      <section className="border-y border-ink-100 bg-ink-50/70">
        <div className="container grid grid-cols-2 gap-8 py-12 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <Reveal key={stat.label} delay={index * 60} className="text-center">
              <p className="font-display text-4xl font-extrabold tracking-tight text-navy-900">{stat.value}</p>
              <p className="mt-1 text-sm text-ink-500">{stat.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <SolutionChooser />

      {/* FEATURES */}
      <section className="py-24 sm:py-32">
        <div className="container">
          <SectionHeading eyebrow="Produktfunktioner" title={<>Alt hvad et outbound-team skal bruge. <span className="text-ink-400">Intet overflødigt.</span></>} text="Fra importeret liste til godkendt møde – i ét system, som både sælgere, ledere og jeres kunder kan arbejde i." />
          <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {highlights.map((feature, index) => <FeatureCard key={feature.title} feature={feature} index={index} />)}
          </div>
          <div className="mt-12 text-center"><ButtonLink href={routes.features} variant="secondary" arrow>Se alle funktioner</ButtonLink></div>
        </div>
      </section>

      {/* PRODUCT TOUR */}
      <section className="relative overflow-hidden bg-ink-50 py-24 sm:py-32">
        <div className="bg-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,transparent,#000_20%,#000_80%,transparent)]" aria-hidden />
        <div className="container relative">
          <SectionHeading eyebrow="Produktdemonstration" title="Se hele Magnora Outbound på ét minut" text="Rigtige skærmbilleder fra systemet – fra systemtjek og import til opkald, møder og resultater. Eksemplet bruger fiktive data." />
          <div className="mt-14"><ProductTour /></div>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <ButtonLink href={routes.demo} arrow>Prøv den interaktive demo</ButtonLink>
            <ButtonLink href={appLinks.tryIt} variant="secondary" external>Prøv systemet</ButtonLink>
          </div>
        </div>
      </section>

      {/* STORY VIDEO */}
      <PresentationVideo video="historie" primary="trial" eyebrow="Se videoen" title="Bygget af mødebookere – til mødebookere"
        text="Se på 2 minutter, hvordan du importerer leads, ringer fra browseren, booker møder direkte i kundens kalender og følger resultaterne – som solo-sælger eller bureau. Vist med fiktive demodata." />

      {/* HOW IT WORKS */}
      <section className="py-24 sm:py-32">
        <div className="container space-y-28">
          <SectionHeading eyebrow="Sådan fungerer Magnora Outbound" title="Ét flow fra første opkald til næste skridt" />
          <FeatureSpotlight
            eyebrow="1 · Ring" title="Næste gode samtale ligger altid klar"
            text="Vælg kampagne, og Magnora Outbounds power dialer viser næste lead med kontaktperson, branche, størrelse og tidligere kontakt. Tryk Ring op – opkaldet går direkte fra browseren."
            bullets={["Callbacks, afsluttede leads og ugyldige numre holdes ude af køen", "Eget udgående nummer pr. kampagne", "Manuelle opkald via dialpad, når det er nødvendigt"]}
            shot="dialer" link={{ href: routes.powerDialer, label: "Mere om power dialeren" }}
          />
          <FeatureSpotlight
            reverse eyebrow="2 · Registrér" title="Resultat, noter og opfølgning i samme bevægelse"
            text="Under samtalen ser sælgeren timer og status. Bagefter vælges resultatet med ét klik, noterne gemmes, og callback eller møde planlægges med det samme."
            bullets={["Interesseret, Møde booket, Ring tilbage, Intet svar og flere", "Kundehistorik med tidligere opkald, noter og møder", "Opfølgningsmail fra kampagnens skabelon"]}
            shot="call" link={{ href: routes.outboundCalling, label: "Mere om outbound calling" }}
          />
          <FeatureSpotlight
            eyebrow="3 · Følg op" title="Ledere ser resultaterne. Kunderne ser møderne."
            text="Administratorer følger opkald, forbundne samtaler og møder pr. kampagne. Samarbejdspartnere ser deres møder i partner-appen og vurderer hvert møde."
            bullets={["30-dages overblik for hele teamet og hver kampagne", "Budget, mål og provision pr. sælger – live", "Godkendelse af møder, salg og mersalg"]}
            shot="statistics" link={{ href: routes.leadManagement, label: "Mere om lead management" }}
          />
        </div>
      </section>

      {/* BENEFITS (dark) */}
      <section className="relative overflow-hidden bg-navy-900 py-24 text-white sm:py-32">
        <div className="bg-grid-dark pointer-events-none absolute inset-0 opacity-70" aria-hidden />
        <div className="pointer-events-none absolute -right-40 top-0 h-[500px] w-[500px] rounded-full bg-electric-500/25 blur-3xl" aria-hidden />
        <div className="container relative grid items-center gap-16 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <SectionHeading align="left" dark eyebrow="Fordele" title="Bygget til sælgere. Elsket af ledere." text="Magnora Outbound er bygget på over 20 års egen salgserfaring – til B2B-teams, der lever af gode samtaler, og som vil have et system, der føles let." />
            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              {benefits.map((benefit, index) => (
                <Reveal key={benefit.title} delay={index * 80} className="rounded-2xl bg-white/[0.04] p-5 ring-1 ring-white/10">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-electric-500/20 text-electric-300"><Icon name={benefit.icon} className="h-5 w-5" /></span>
                  <h3 className="mt-4 font-display text-lg font-bold !text-white">{benefit.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-300">{benefit.text}</p>
                </Reveal>
              ))}
            </div>
          </div>
          <Reveal delay={120} className="relative">
            <div className="relative overflow-hidden rounded-[1.5rem] shadow-frame ring-1 ring-white/10">
              <Image src={shots.budget.src} alt={shots.budget.alt} width={2400} height={1500} sizes="(min-width: 1024px) 640px, 100vw" className="h-auto w-full" />
            </div>
            <div className="absolute -bottom-6 -left-6 flex items-center gap-3 rounded-2xl bg-white p-4 text-navy-900 shadow-lift">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-emerald-50 text-emerald-600"><ShieldCheck className="h-5 w-5" aria-hidden /></span>
              <div><p className="text-sm font-bold">Data adskilt pr. team</p><p className="text-xs text-ink-500">Sælgere ser kun deres tildelte lister</p></div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* USE CASES / INDUSTRIES */}
      <section className="py-24 sm:py-32">
        <div className="container">
          <SectionHeading eyebrow="Anvendelsesområder" title="Til teams, der lever af den første samtale" text="Magnora Outbound bruges af mødebookere, SDR-teams og salgsafdelinger, der ringer til virksomheder hver dag." />
          <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {industries.map((industry, index) => (
              <Reveal key={industry.slug} delay={(index % 3) * 80}>
                <Link href={`/brancher/${industry.slug}`} className="card card-hover group flex h-full flex-col p-7">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-navy-900 text-electric-300 transition group-hover:bg-electric-500 group-hover:text-white"><Icon name={industry.icon} className="h-[22px] w-[22px]" /></span>
                  <h3 className="mt-6 text-lg font-bold">{industry.name}</h3>
                  <p className="mt-2 flex-1 leading-relaxed text-ink-500">{industry.short}</p>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-electric-600">Læs mere <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden /></span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <LinkedInModuleBand />
      <PartnerAppSection />

      <GettingStarted />

      {/* BLOG */}
      <section className="bg-ink-50 py-24 sm:py-28">
        <div className="container">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading align="left" eyebrow="Guides og viden" title="Bliv klogere på outbound salg" />
            <ButtonLink href={routes.blog} variant="secondary" arrow>Alle artikler</ButtonLink>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {latest.map((post, index) => (
              <Reveal key={post.slug} delay={index * 80}>
                <Link href={`/blog/${post.slug}`} className="card card-hover group flex h-full flex-col p-7">
                  <span className="eyebrow">{getCategory(post.category)?.name}</span>
                  <h3 className="mt-4 text-xl font-bold leading-snug group-hover:text-electric-700">{post.title}</h3>
                  <p className="mt-3 flex-1 text-ink-500">{post.excerpt}</p>
                  <span className="mt-6 text-sm text-ink-400">{post.readingMinutes} min. læsning</span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <MobileAppSection />
      <Faq items={faqs} />

      {/* LOGIN STRIP */}
      <section className="pb-4">
        <div className="container">
          <div className="flex flex-col items-center justify-between gap-6 rounded-3xl border border-ink-100 bg-white p-8 shadow-card md:flex-row">
            <div className="flex items-center gap-4">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-electric-50 text-electric-600"><Headphones className="h-6 w-6" aria-hidden /></span>
              <div><p className="font-display text-lg font-bold text-ink-900">Er du allerede kunde?</p><p className="text-ink-500">Log ind, og gå direkte til dagens opkald.</p></div>
            </div>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href={appLinks.dialer} external><PhoneCall className="h-4 w-4" aria-hidden /> Gå til dialer</ButtonLink>
              <ButtonLink href={appLinks.partnerPortal} variant="secondary" external>Partner-app</ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <SecurityBand />
      <CtaBand />
    </>
  );
}
