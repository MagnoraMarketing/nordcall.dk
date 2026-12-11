import { appLinks, routes, site } from "@/config/site";
import { JsonLd } from "@/components/sections";
import { Reveal } from "@/components/reveal";
import { ButtonLink, SectionHeading } from "@/components/ui";
import { VideoPlayer } from "@/components/video-player";
import { tour } from "@/content/product";

/**
 * Product videos made from the real product with fictitious demo data. Each exists in every site language
 * (da, en, de, es, pt) as public/videos/<file>-<lang>.{mp4,jpg,vtt}; the player picks the visitor's language.
 */
export const videos = {
  historie: {
    name: "Magnora Outbound – historien bag systemet",
    description: "Se på 2 minutter, hvorfor Magnora Marketing byggede Magnora Outbound: lav fast pris, nem lead-import, møder booket direkte i kundens kalender og et klart overblik for både solo-sælgere og bureauer.",
    file: "magnora-outbound-historie", duration: "PT1M57S",
  },
  freelance: {
    name: "Magnora Outbound til freelancere",
    description: "Se på 1½ minut, hvordan du som freelancer opretter en konto, sætter din kunde op, ringer fra browseren og lader kunden følge med i partner-appen.",
    file: "magnora-outbound-freelance", duration: "PT1M22S",
  },
  bureau: {
    name: "Magnora Outbound til telemarketing-bureauer",
    description: "Se på 1½ minut, hvordan bureauet opretter brugere og kampagner, lader sælgerne ringe fra browseren, giver kunderne en partner-app og godkender møder og salg.",
    file: "magnora-outbound-bureau", duration: "PT1M30S",
  },
  dialer: {
    name: "Power dialer: ring fra browseren",
    description: "Kort klip: sælgeren ringer fra browseren, næste lead står klar, og noter, resultater og callbacks gemmes undervejs.",
    file: "magnora-outbound-clip-dialer", duration: "PT27S",
  },
  kampagner: {
    name: "En kampagne pr. kunde",
    description: "Kort klip: hver kunde får sin egen kampagne med leadliste og udgående nummer, og sælgerne ser kun det, de er tildelt.",
    file: "magnora-outbound-clip-kampagner", duration: "PT25S",
  },
  partner: {
    name: "Partner-appen: kunderne følger med",
    description: "Kort klip: kunderne ser deres møder i partner-appen og giver status efter hvert møde.",
    file: "magnora-outbound-clip-partner", duration: "PT23S",
  },
  spil: {
    name: "Spil og konkurrence i teamet",
    description: "Kort klip: Magnora Empire og WhoIsTheBest gør resultaterne synlige med konkurrence i teamet.",
    file: "magnora-outbound-clip-spil", duration: "PT26S",
  },
  guide: {
    name: "Magnora Outbound guide – hele systemet i 10 trin",
    description: "Se på under 2 minutter, hvordan Magnora Outbound virker: systemtjek, import af leads, overblik, power dialer, opkald i browseren, callbacks, møder og feedback, teamets resultater, budget og provision og partner-appen.",
    file: "magnora-outbound-guide", duration: "PT1M54S",
  },
} as const;

export type VideoChapter = { start: number; end: number; title: string; headline?: string };

/**
 * Chapters of the guide video. Times and headlines must match scripts/video-guide (content.json and
 * render.mjs: 6 s intro, 10 s per chapter, 8 s outro), which renders the video in every language.
 */
export const guideChapters: VideoChapter[] = [
  { title: "Intro", headline: "Hele systemet i 10 trin" },
  ...tour.map((t, i) => ({ title: t.title, headline: [
    "Klar til at ringe på ét blik", "Fra Excel til kampagne på minutter", "Sælgerens dag samlet ét sted", "Næste lead står altid klar",
    "Ring med headset – intet at installere", "Ingen glemte aftaler", "Partneren vurderer hvert møde", "Tal pr. kampagne for hele teamet",
    "Mål og indtjening opdateres live", "Kunderne følger med i deres møder"][i] })),
  { title: "Prøv selv", headline: "Prøv gratis i 7 dage" },
].map((c, i, all) => {
  const start = i === 0 ? 0 : 6 + (i - 1) * 10;
  const end = i === all.length - 1 ? 114 : 6 + i * 10;
  return { ...c, start, end };
});
export type VideoId = keyof typeof videos;

const uploadDate = "2026-12-07";
/** VideoObject data. With chapters (and the page they play on) Google can show them as key moments. */
export function videoSchema(id: VideoId, chapters?: { list: VideoChapter[]; path: string }) {
  const v = videos[id];
  return {
    "@context": "https://schema.org", "@type": "VideoObject", name: v.name, description: v.description, inLanguage: "da",
    thumbnailUrl: `${site.url}/videos/${v.file}-da.jpg`, contentUrl: `${site.url}/videos/${v.file}-da.mp4`, uploadDate: id === "guide" ? "2026-12-11" : uploadDate, duration: v.duration,
    ...(chapters && {
      hasPart: chapters.list.map((c) => ({
        "@type": "Clip", name: c.headline ? `${c.title}: ${c.headline}` : c.title, startOffset: c.start, endOffset: c.end,
        url: `${site.url}${chapters.path}?t=${c.start}#video`,
      })),
    }),
  };
}

const frame = "relative aspect-video w-full rounded-[1.75rem] bg-navy-950 shadow-glow ring-1 ring-electric-100";

export function PresentationVideo({ video, eyebrow = "Se præsentationen", title, text, primary }: {
  video: VideoId; eyebrow?: string; title: string; text: string; primary: "trial" | "demo";
}) {
  const v = videos[video];
  return (
    <section id="video" className="scroll-mt-24 py-20 sm:py-24">
      <JsonLd data={videoSchema(video)} />
      <div className="container">
        <SectionHeading eyebrow={eyebrow} title={title} text={text} />
        <Reveal>
          <div className="relative mx-auto mt-12 max-w-5xl">
            <div className="pointer-events-none absolute -inset-3 rounded-[2.5rem] bg-gradient-to-br from-electric-100 via-white to-electric-50 lg:-inset-6" aria-hidden />
            <VideoPlayer file={v.file} label={v.name} className={frame} />
          </div>
        </Reveal>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {primary === "trial"
            ? <><ButtonLink href={appLinks.tryIt} external arrow>Prøv gratis i 7 dage</ButtonLink><ButtonLink href={routes.bookDemo} variant="secondary">Book en demo</ButtonLink></>
            : <><ButtonLink href={routes.bookDemo} arrow>Book en demo</ButtonLink><ButtonLink href={appLinks.tryIt} external variant="secondary">Prøv gratis i 7 dage</ButtonLink></>}
        </div>
      </div>
    </section>
  );
}

/** A short feature clip (about half a minute) for a product page. */
export function FeatureClip({ video, eyebrow = "Se det i praksis", title, text, tinted = false }: {
  video: VideoId; eyebrow?: string; title: string; text: string; tinted?: boolean;
}) {
  const v = videos[video];
  return (
    <section className={`scroll-mt-24 py-20 sm:py-24 ${tinted ? "bg-ink-50" : ""}`}>
      <JsonLd data={videoSchema(video)} />
      <div className="container grid items-center gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
        <SectionHeading align="left" eyebrow={eyebrow} title={title} text={text} />
        <Reveal>
          <VideoPlayer file={v.file} label={v.name} className={frame} />
        </Reveal>
      </div>
    </section>
  );
}
