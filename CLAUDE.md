# Notes for working on this site

## Every text must exist in all five languages

The site is written in Danish. English, German, Spanish and Portuguese are shown by
`src/components/i18n.tsx`, which swaps visible text from the dictionaries in
`public/i18n/{en,de,es,pt}.json` (key: the Danish text with numbers as `{0}`, `{1}` …).

Whenever a page, blog post or any visible text is added or changed, the translations must be
added in the same change. Do this before committing:

1. `npm run build && npm start` (keep it running), then `npm run i18n:check`.
   It crawls every page in the sitemap at desktop and mobile width and writes `i18n/missing.json`.
2. Translate each missing key into `i18n/new/en.json`, `de.json`, `es.json` and `pt.json`
   (`{ "<Danish key>": "<translation>" }`, keep the `{n}` placeholders).
3. `npm run i18n:merge`, rebuild, and run `npm run i18n:check` again until it reports 0.

New pages must be in `src/app/sitemap.ts`, or the check will not see them.

## Prices

- All prices live in `src/content/pricing.ts`. Change them there only.
- Danish shows DKK. Every other language shows euro: `eurPrice()` rounds each unit price to whole
  euros (fixed rate `DKK_PER_EUR`). The merge script marks amounts written next to "kr" for
  conversion, so write prices in translations like the Danish (`{0} kr.`).
- A number shown in its own element must be followed by its unit ("kr.") so it is converted too.

## Content rules

- Use fictional data in screenshots and examples. No real customer data.
- Features that are not live are marked as add-on or coming ("tilkøb", "lanceres snart").
- Do not name third-party suppliers (hosting, database, telephony) in marketing copy. Telephony is
  described as Magnora Outbound's own, built-in telephony.

## Development

`npm install`, `cp .env.example .env.local`, `npm run dev`. Before pushing: `npm run lint && npm run typecheck && npm run build`.
Environment variables are documented in `.env.example`. The README is a non-technical presentation for visitors; keep technical notes here.

## Videos

Product videos live in `public/videos/<file>-<lang>.{mp4,jpg,vtt}` in all five languages and are listed in
`src/components/presentation-video.tsx`. The product demo guide (10 chapters) is rendered from code:
`node scripts/video-guide/render.mjs` (texts in `scripts/video-guide/content.json`; chapter times must match
`guideChapters`). YouTube channel texts and graphics are in `docs/youtube/`.
