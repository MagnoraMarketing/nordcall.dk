# magnora-outbound.dk

Salgs- og præsentationssitet for **Magnora Outbound** (tidligere Nordcall). Det er en selvstændig Next.js-frontend med forside, produktsider, interaktiv demo, priser, brancher, blog og kontakt.

Selve Magnora Outbound-systemet (dialer, Supabase, API'er og login) ligger i et separat repo og en separat deployment: [`outbound-dialer12`](https://github.com/MagnoraMarketing/outbound-dialer12). Dette site ændrer intet i systemet. Det linker kun til det, via **Log ind**, **Prøv systemet**, **Gå til dialer** og **Partnerportal**.

## Kom i gang

```bash
npm install
cp .env.example .env.local
npm run dev        # http://localhost:3000
npm run build      # produktionsbuild
npm run lint && npm run typecheck
```

## Miljøvariabler

| Variabel | Formål | Standard |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Sitets egen URL (canonical, sitemap, OG) | `https://nordcall.dk` |
| `NEXT_PUBLIC_APP_URL` | URL til Magnora Outbound-systemet (alle login-/app-links) | `https://outbound-dialer12.vercel.app` |
| `RESEND_API_KEY` | Sender kontakt- og demoformularer som e-mail | – |
| `CONTACT_TO_EMAIL` | Modtager af henvendelser | `hej@nordcall.dk` |
| `CONTACT_FROM_EMAIL` | Afsender (verificeret domæne i Resend) | `Magnora Outbound <noreply@magnora-outbound.dk>` |

Uden `RESEND_API_KEY` virker formularerne stadig: validering og spambeskyttelse kører, og brugeren får et udfyldt `mailto:`-link til `hej@nordcall.dk`.

## Deployment på Vercel

1. Opret et **nyt** Vercel-projekt fra repoet `MagnoraMarketing/nordcall.dk`. Den eksisterende deployment af `outbound-dialer12` skal ikke overskrives.
2. Framework: Next.js (registreres automatisk via `vercel.json`).
3. Sæt miljøvariablerne ovenfor.
4. Tilføj domænet `nordcall.dk` (og `www.nordcall.dk`) under *Domains*.
5. Når systemet får sit eget domæne (fx `app.nordcall.dk`), skal kun `NEXT_PUBLIC_APP_URL` ændres. Alle links styres fra `src/config/site.ts`.

## Struktur

- `src/config/site.ts` – central linkkonfiguration (interne ruter og links til systemet)
- `src/content/` – produktindhold, brancher og blogartikler
- `src/components/` – UI, sektioner, interaktiv demo, formularer
- `src/app/` – sider, `sitemap.ts`, `robots.ts`, `opengraph-image.tsx`, `api/contact`
- `public/images/product/` – skærmbilleder af systemet med **fiktive data**
- `docs/FUNKTIONSRAPPORT.md` – funktionsrapport og oversigt over skærmbilleder

Funktioner, der ikke findes i systemet i dag (fx LinkedIn-outreach og CRM-synkronisering), er markeret som **Kommende mulighed**.
