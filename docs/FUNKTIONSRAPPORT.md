# Nordcall – funktionsrapport (fase 1–2)

Grundlag for al tekst på nordcall.dk. Ingen funktioner er opfundet: hver funktion er fundet i kildekoden til
`MagnoraMarketing/outbound-dialer12` (commit `9364912`) og vist på et screenshot af den rigtige brugerflade.

## Sådan blev systemet undersøgt

| Kilde | Resultat |
|---|---|
| Live-system `https://outbound-dialer12.vercel.app/` | Svarer 200. Siden er klient-renderet og viser login (titel "Nordcall — B2B salg, der føles enkelt"). Build-id og metadata svarer til repoets seneste commit. Alt indhold bag login kræver en konto. |
| GitHub-repo `outbound-dialer12` | Next.js 15 (App Router), React 19, Supabase (auth + Postgres med RLS), Telnyx WebRTC, Resend, Tailwind. Alle 19 sider i arbejdsområdet, partnerportalen og 50+ API-ruter er gennemgået. |
| Screenshots | Den nøjagtige brugerflade fra repoet er bygget lokalt og vist i Playwright med **fiktive data** (fiktive firmaer, personer og numre). Login, Supabase-svar og API-svar er simuleret i browseren; der er ikke foretaget rigtige opkald, og der er ikke læst eller ændret data i produktion. |

Hvorfor ikke screenshots fra produktion: Der var ingen loginoplysninger, og et screenshot fra produktion ville vise rigtige
kundedata, som ikke må offentliggøres. Ønskes screenshots fra en demokonto i produktion, kan de tages igen med samme script,
når der er en demokonto med fiktive data.

## Roller

- **Administrator** – opsætter team, kampagner, leads, numre, partnere, budgetter og godkender indtjening (`/admin`).
- **Sælger (bruger)** – ringer, booker møder, følger op, ser eget budget (`/`).
- **Samarbejdspartner (kunde)** – egen portal med de møder, der er booket til dem, og giver feedback (`/kunde`).

## Funktioner

Status: ✅ verificeret i kode og vist i UI · ⚠️ findes i kode, men ikke tilgængelig/vist i UI · 🔜 findes ikke (kommende mulighed)

### Opkald og dialer

| Funktion | Hvad den gør | For hvem | Hvordan | Screenshot | Status |
|---|---|---|---|---|---|
| Opkaldskø (Opkald) | Viser næste lead i køen for valgt kampagne/leadliste med alle virksomhedsoplysninger | Sælger | Vælg kampagne og evt. leadliste → "Ring op". Leads med fremtidig callback, "ring ikke" og ugyldige numre holdes ude af køen, og tom kø forklares | `dialer.webp` | ✅ |
| Opkald i browseren | Ringer direkte fra browseren med headset, ingen ekstra software | Sælger | Telnyx WebRTC; serveren vælger udgående nummer fra kampagnen | `call-interface.webp` | ✅ |
| Live opkaldsstatus | Viser "Ringer …/Forbundet", timer og lydbølge; forklarer hvorfor et opkald blev afvist | Sælger/admin | Status fra telefoniudbyderen; admins får teknisk detalje | `call-interface.webp` | ✅ |
| Resultat på opkald | Interesseret, Møde booket, Ring tilbage, Intet svar, Ikke interesseret, Forkert nummer | Sælger | Knapper efter samtalen; resultat gemmes med noter | `call-interface.webp` | ✅ |
| Samtalenoter | Noter under samtalen, gemmes med resultatet | Sælger | Tekstfelt i dialeren | `call-interface.webp` | ✅ |
| Callback fra opkald | Planlæg et tilbageopkald med dato/tid direkte fra samtalen | Sælger | Dato-felt + "Gem callback" | `call-interface.webp` | ✅ |
| Kundehistorik i dialeren | Tidligere opkald, noter og møder på virksomheden | Sælger | Hentes automatisk for aktivt lead | `call-interface.webp` | ✅ (se fund nedenfor) |
| Spring over | Gå videre til næste lead uden at ringe | Sælger | "Spring over" | `dialer.webp` | ✅ |
| Opret lead fra dialeren | Opret et nyt lead direkte på valgt kampagne/liste og læg det i køen | Sælger | Formular når køen er tom | – | ✅ |
| Manuelt opkald / Dialpad | Ring til et frit nummer uden lead | Sælger (kan slås fra pr. sælger) | Dialpad-side og felt i dialeren | `dialpad.webp` | ✅ |
| Opkaldsoptagelse | Valgfri optagelse pr. sælger; sælger skal bekræfte, at modparten er informeret | Admin styrer | Optages i browseren og gemmes sikkert til administratoren | – | ✅ (kræver at admin slår det til) |
| Opkaldshistorik | Alle opkald med status, resultat, varighed; eksport til CSV | Sælger/admin | Side "Opkaldshistorik" | `call-history.webp` | ✅ |
| Opfølgningsmail | Send en e-mail efter samtalen ud fra kampagnens skabelon | Sælger | "Send e-mail" i dialeren (når kampagnen har e-mail slået til) | – | ✅ (kræver Resend-opsætning) |

### Leads, kampagner og import

| Funktion | Hvad den gør | For hvem | Hvordan | Screenshot | Status |
|---|---|---|---|---|---|
| Virksomheder (leads) | Liste over leads med status, filtre (by, branche, antal ansatte, sælger, sidst kontaktet, callback), søgning, redigering, sletning og CSV-eksport | Admin/manager | Side "Virksomheder" | `leads.webp` | ✅ |
| 11 leadstatusser | Ny, Skal ringes, Ringet, Intet svar, Ring tilbage, Interesseret, Møde booket, Ikke interesseret, Forkert nummer, Ring ikke, Konverteret | Alle | Sættes af opkaldsresultat eller manuelt | `leads.webp` | ✅ |
| Import af leads | Import af CSV, TSV, TXT og Excel (.xlsx) med kolonnematch (også danske kolonnenavne), dubletter/ugyldige numre frasorteres, eksisterende virksomheder flyttes til kampagnen | Admin | Trin 1 vælg kampagne → upload → match kolonner → importér | `import.webp` | ✅ |
| Kampagner og leadlister | Opret kampagner og leadlister; leads ligger i kampagne og evt. liste | Admin | Side "Kampagner" / import | `campaigns.webp` | ✅ |
| Kalender pr. kampagne | Bookinglink pr. kampagne (åbnes, når sælgeren booker et møde) + ICS-kalenderfeed med kampagnens møder | Admin | Side "Kampagner" | `campaigns.webp` | ✅ |
| E-mailskabelon pr. kampagne | Afsendernavn, svar-til, emne og tekst med flettefelter | Admin | Side "Kampagner" | `campaigns.webp` | ✅ |
| Nummer pr. kampagne | Hver kampagne ringer fra sit eget udgående nummer | Admin | Side "Telefonnumre" / "Kampagner" | `phone-numbers.webp` | ✅ |
| Adgangsstyring | Sælgere får adgang til alle eller kun tildelte kampagner/leadlister | Admin | Side "Team" | `team.webp` | ✅ |

### Møder, callbacks og partnerfeedback

| Funktion | Hvad den gør | For hvem | Hvordan | Screenshot | Status |
|---|---|---|---|---|---|
| Callbacks | Planlagte tilbageopkald med noter; markér som udført | Sælger | Side "Callbacks" | `callbacks.webp` | ✅ |
| Møder | Book møder (online, fysisk, telefon) og se dem med status og feedback | Sælger | Side "Møder" + fra dialeren | `meetings.webp` | ✅ |
| Partnerportal (/kunde) | Partneren ser en kalender og liste over møder booket til dem, filtrerer og abonnerer på kalenderfeed | Partner | Eget login | `partner-portal.webp` | ✅ |
| Mødefeedback | Partneren vurderer hvert møde: Godt møde, Mindre godt møde, Ikke kvalificeret + note, som sælgeren ser | Partner → sælger | Portal + notifikation i Nordcall | `meetings.webp`, `partner-portal.webp` | ✅ |
| Overblik over feedback | Overskredne møder uden status (>12 timer) og al feedback pr. kampagne | Admin | Side "Mødefeedback" | `meeting-feedback.webp` | ✅ |
| Samarbejdspartnere | Opret partnere, tilknyt kampagner, opret login til portalen, upload leads i samme flow | Admin | Side "Samarbejdspartnere" | `partners.webp` | ✅ |

### Mål, budget og indtjening

| Funktion | Hvad den gør | For hvem | Hvordan | Screenshot | Status |
|---|---|---|---|---|---|
| Overblik (dashboard) | Opkald i dag, samtaler, møder, konverteringsrate, opkaldsaktivitet 7 dage, dagens mål, teamets performance | Sælger | Forside efter login | `dashboard.webp` | ✅ |
| Admin-overblik | Systemtjek (klar til at ringe?), kampagnestatus, 30-dages tal for hele teamet og pr. kampagne | Admin | `/admin` | `statistics.webp` | ✅ |
| Budget | Møder pr. dag, uge/måned-mål, provision pr. møde/salg, live fremdrift | Sælger | Side "Budget" | `budget.webp` | ✅ |
| Budgetadministration | Standardbudget og individuelle budgetter pr. bruger | Admin | Side "Budget" (admin) | `budget-admin.webp` | ✅ |
| Registrér salg/mersalg | Sælgeren registrerer møder, salg og mersalg | Sælger | Side "Budget" | `budget.webp` | ✅ |
| Godkend indtjening | Admin godkender/afviser møder, salg og mersalg; systemdækning pr. sælger | Admin | Side "Godkend indtjening" | `earnings.webp` | ✅ |

### Team, kommunikation og motivation

| Funktion | Hvad den gør | For hvem | Hvordan | Screenshot | Status |
|---|---|---|---|---|---|
| Team | Invitér kolleger, roller, adgang, optagelse, manuel opkaldsret | Admin | Side "Team" | `team.webp` | ✅ |
| Beskeder | Besked til hele teamet, en kampagne eller en leadliste; ulæst-markering | Admin → sælger | Side "Beskeder" | `messages.webp` | ✅ |
| Magnora Empire | Spil, hvor godkendte resultater vokser en virtuel virksomhed; marked mellem kolleger | Sælger | Side "Spil" | – | ✅ |
| WhoIsTheBest | Kort pausespil med fælles leaderboard | Sælger | Side "Spil" | `games.webp` | ✅ |
| Fejring af milepæle | Banner til hele teamet, når nogen runder en salgsmilepæl | Alle | Automatisk | – | ✅ |

### Konto, sikkerhed og drift

| Funktion | Hvad den gør | For hvem | Screenshot | Status |
|---|---|---|---|---|
| Login, opret team, glemt adgangskode, bekræftelsesmail | Supabase Auth | Alle | `login.webp` | ✅ |
| Separat admin-login (`/admin`) og "Se som sælger" | Samme konto, to visninger | Admin | `statistics.webp` | ✅ |
| Installérbar app (PWA) + QR-kode på login | Føj Nordcall til hjemmeskærmen på mobilen | Alle | `login.webp`, `mobile-dashboard.webp` | ✅ |
| Responsivt arbejdsområde | Mobilmenu og tilpasset layout | Alle | `mobile-dashboard.webp` | ✅ |
| Dataadskillelse pr. team | Row Level Security i databasen | – | – | ✅ |
| Audit-log | Følsomme handlinger logges | Admin | – | ✅ (tabel og politik i databasen) |
| Abonnement | Viser plan, status, periode og forbrugte taleminutter; administreres via AIbooking | Admin | `subscription.webp` | ✅ |
| Indstillinger | Profil, adgangskode, mikrofontjek | Alle | `settings.webp` | ✅ |

## Integrationer

| Integration | Brug | Status |
|---|---|---|
| Telnyx | WebRTC-opkald i browseren, telefonnumre, opkaldsstatus via webhook | ✅ |
| Supabase | Login, database, fillager til optagelser | ✅ |
| Resend | Opfølgningsmails til leads | ✅ (kræver API-nøgle og verificeret domæne) |
| Kalenderfeed (ICS) | Abonnér på kampagnens møder i Google Kalender, Outlook, Apple | ✅ |
| Bookinglink pr. kampagne | Vilkårligt bookinglink (fx Cal.com, Calendly) åbnes ved mødebooking | ✅ |
| CSV / Excel | Import og eksport | ✅ |
| AIbooking | Abonnementer håndteres via AIbooking | ✅ (link) |
| Cal.com OAuth | API-ruter til at forbinde en Cal.com-konto findes | ⚠️ Ikke tilgængelig i brugerfladen – vises ikke som integration |
| LinkedIn / anden outreach | – | 🔜 Findes ikke. Vises kun som kommende mulighed |
| CRM-synkronisering (HubSpot, Pipedrive m.fl.) | – | 🔜 Findes ikke. Nævnes ikke som integration |

## Fund og forbehold

1. **Kundehistorik i dialeren mangler styling.** Klasserne `lead-history-item` m.fl. har ingen CSS i `globals.css`, så historikken vises med standardtypografi (stor tekst, dato klistret på titlen). Synligt på `call-interface.webp`. Ikke rettet – backend må ikke ændres i denne opgave.
2. **Priser.** Planerne (prøve 10 min/7 dage, 1.000 og 2.000 minutter) er verificeret i databasen. Beløbene 500 og 800 kr./md. står kun i README – bekræft dem før lancering.
3. **Opkald i screenshots** er vist med en simuleret telefoniforbindelse. Selve flowet (WebRTC, Telnyx) er verificeret i koden, men ikke testet med et rigtigt opkald.
4. **Cal.com** er ikke markedsført som integration, da der ikke er en knap til det i brugerfladen.

## Screenshots (`public/images/product/`)

| Fil | Viser |
|---|---|
| `dashboard.webp` | Sælgerens overblik med nøgletal, budget og aktivitet |
| `dialer.webp` | Opkaldskø med næste lead, før opkald |
| `call-interface.webp` | Aktivt opkald: Forbundet, timer, resultater, noter, historik |
| `dialpad.webp` | Manuelt opkald |
| `leads.webp` | Virksomheder med status og filtre |
| `import.webp` | Import af leads |
| `campaigns.webp` | Kampagner med kalender, e-mail og nummer |
| `statistics.webp` | Admin-overblik med systemtjek og kampagnestatus |
| `budget.webp` / `budget-admin.webp` | Sælgerbudget / budgetadministration |
| `callbacks.webp` | Callbacks |
| `meetings.webp` | Møder med partnerfeedback |
| `call-history.webp` | Opkaldshistorik |
| `messages.webp` | Teambeskeder |
| `team.webp` | Brugere og tildelinger |
| `partners.webp` | Samarbejdspartnere |
| `meeting-feedback.webp` | Mødefeedback (admin) |
| `earnings.webp` | Godkend indtjening |
| `phone-numbers.webp` | Telefonnumre |
| `subscription.webp` | Abonnement og minutforbrug |
| `partner-portal.webp` | Partnerportalen |
| `games.webp` | WhoIsTheBest |
| `settings.webp` | Indstillinger |
| `login.webp` | Login med QR-kode til appen |
| `mobile-dashboard.webp` | Overblik på mobil |

Alle navne, firmaer, numre og e-mails på screenshots er fiktive (domæner ender på `.example`).
