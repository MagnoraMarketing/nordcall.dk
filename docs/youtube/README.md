# YouTube-kanal for Magnora Outbound – opsætning

Alt, der skal bruges for at oprette kanalen og lægge de første videoer op. Teksterne kan kopieres direkte.
Titler, beskrivelser og tags til hver video står i [videoer.md](videoer.md). Grafikken ligger i [assets/](assets/).

## 1. Opret kanalen

Opret kanalen som en **brandkonto** (youtube.com → profil → *Opret en kanal* → *Brug et virksomhedsnavn eller andet navn*),
så flere fra Magnora Marketing kan administrere den uden at dele et personligt login.

| Felt | Værdi |
| --- | --- |
| Kanalnavn | `Magnora Outbound` |
| Handle | `@magnoraoutbound` (alternativ: `@magnora-outbound`) |
| Profilbillede | `assets/profilbillede-800x800.png` |
| Banner | `assets/kanalbanner-2560x1440.jpg` (tekst og logo ligger inden for YouTubes sikre område på 1546 × 423 px) |
| Vandmærke | `assets/profilbillede-800x800.png` – vis i hele videoen |
| Land | Danmark |
| Kontakt-e-mail | `mail@magnoramarketing.dk` |

### Kanalbeskrivelse (Om)

```text
Magnora Outbound er en dansk salgsplatform til outbound salg. Her finder du korte guides til power dialer, lead management, kampagner, mødebooking og partner-appen – vist med fiktive data direkte fra systemet.

Kanalen er til telemarketing-bureauer, SDR-teams og freelance-mødebookere, der vil ringe mere og skrive mindre:
• Ring direkte fra browseren med headset – intet at installere
• Importér leads fra CSV og Excel og fordel dem på kampagner
• Callbacks, møder og feedback fra kunderne samlet ét sted
• Budget, provision og teamets resultater live

Prøv Magnora Outbound gratis i 7 dage: https://outbound.magnoramarketing.dk

Magnora Outbound er udviklet af Magnora Marketing i Aarhus.
```

### Links på kanalen

| Titel | URL |
| --- | --- |
| Prøv gratis i 7 dage | https://outbound.magnoramarketing.dk |
| Interaktiv produktdemo | https://outbound.magnoramarketing.dk/produktdemo |
| Book en demo | https://outbound.magnoramarketing.dk/book-demo |
| Priser | https://outbound.magnoramarketing.dk/priser |
| Magnora Marketing | https://magnoramarketing.dk |

### Kanalsøgeord (Indstillinger → Kanal → Søgeord)

```text
"Magnora Outbound" "Magnora Marketing" "power dialer" "outbound salg" telemarketing mødebooking "B2B mødebooking" "lead management" "salgsplatform" "telemarketing system" "ringesystem" "dialer software" "opkaldssystem" "kold kanvas" "SDR" "freelance mødebooker" "telemarketing bureau" "CRM til salg" "salgsværktøj"
```

## 2. Standardindstillinger for upload

YouTube Studio → Indstillinger → *Standardindstillinger for upload*. Så får alle videoer de samme grundoplysninger.

- **Kategori:** Videnskab og teknologi
- **Videosprog og sprog for titel/beskrivelse:** Dansk
- **Licens:** Standard YouTube-licens
- **Kommentarer:** Slået til, med *Hold potentielt upassende kommentarer til gennemgang*
- **Tags (basis):** `Magnora Outbound, power dialer, outbound salg, telemarketing, mødebooking`
- **Beskrivelsens sidste linjer:**

```text
Prøv Magnora Outbound gratis i 7 dage: https://outbound.magnoramarketing.dk
#MagnoraOutbound #OutboundSalg
```

## 3. Playlister

| Playliste | Beskrivelse | Videoer |
| --- | --- | --- |
| Kom i gang med Magnora Outbound | Guides til at sætte systemet op og komme i gang – for freelancere og bureauer. | Guide i 10 trin, Freelance, Bureau, Historien |
| Funktioner på 30 sekunder | Korte klip om én funktion ad gangen. | Power dialer, Kampagner, Partner-app, Spil |
| Magnora Outbound in English / Deutsch / Español / Português | Én playliste pr. sprog med de oversatte versioner (se trin 5). | Guiden på sproget |

## 4. Kanalforside (Tilpas kanal → Layout)

1. **Trailer til nye besøgende:** *Magnora Outbound – historien bag systemet*
2. **Fremhævet video for abonnenter:** *Magnora Outbound guide i 10 trin*
3. Sektioner: *Kom i gang* → *Funktioner på 30 sekunder* → *Uploads*

## 5. Upload – tjekliste pr. video

1. Upload mp4-filen fra `public/videos/` (fx `magnora-outbound-guide-da.mp4`).
2. Indsæt titel, beskrivelse og tags fra [videoer.md](videoer.md). Behold tidsstemplerne i beskrivelsen: de bliver til **kapitler**
   på YouTube (første kapitel skal starte på 0:00, og hvert kapitel skal vare mindst 10 sekunder – det gør guidens kapitler).
3. Upload thumbnail fra `assets/` (1280 × 720). Kræver, at kanalen er telefonbekræftet.
4. **Undertekster:** Undertekster → Tilføj sprog → Dansk → *Upload fil* → *Med tidsangivelse* → `public/videos/<fil>.vtt`.
   Teksten er også brændt ind i billedet, men undertekstfilen gør den søgbar for YouTube.
5. **Oversatte titler og beskrivelser:** Undertekster → *Tilføj sprog* (engelsk, tysk, spansk, portugisisk) → *Titel og beskrivelse*.
   Teksterne står i [videoer.md](videoer.md). Seere med de sprog ser så titlen og beskrivelsen på deres eget sprog.
6. Videoerne på engelsk, tysk, spansk og portugisisk har teksten brændt ind på det sprog. Læg dem op som **selvstændige videoer**
   (fx `magnora-outbound-guide-en.mp4`) med metadata på samme sprog, og sæt dem i playlisten for sproget.
7. **Slutskærm** (de sidste 8 sekunder er en slutskærm med logo og link): tilføj *Abonner* + *Bedste til seeren* + *Playliste: Kom i gang*.
8. **Kort** (cards): ved 0:36 (power dialer) → klippet *Power dialer: ring fra browseren*; ved 1:36 (partner-app) → klippet *Partner-appen*.
9. Synlighed: *Offentlig*. Planlæg videoerne med 2–3 dages mellemrum, så kanalen har jævn aktivitet de første uger.

## 6. Efter upload

- Sæt YouTube-linket ind som `sameAs` i sitets organisationsdata (`src/lib/seo.ts`), så Google forbinder kanalen med sitet.
- Videoerne bliver ved med at ligge på sitet (`/produktdemo`, forsiden, `/freelancer`, `/bureau`, `/om-os`) med egne VideoObject-data.
  YouTube-videoerne er et ekstra sted at blive fundet – der skal ikke indlejres en YouTube-afspiller på sitet.
- Følg *Søgeord fra YouTube-søgning* under Analyse → Indhold efter 2–4 uger, og justér titler og tags efter de ord, seerne faktisk bruger.

## Opdatér videoer og grafik

```bash
node scripts/video-guide/render.mjs          # guiden på alle sprog → public/videos/magnora-outbound-guide-*
node scripts/video-guide/youtube-assets.mjs  # thumbnails, banner og profilbillede → docs/youtube/assets/
```

Teksterne i guiden står i `scripts/video-guide/content.json`. Kapitlernes tider på sitet står i `guideChapters` i
`src/components/presentation-video.tsx` og skal passe med `render.mjs`.
