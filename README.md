# Realekonomiska rådet

Källkod för realekonomiskaradet.se. Byggd med [Astro](https://astro.build) som en statisk sajt: inga servrar och ingen databas.

## Så skriver du en text

Texterna är vanliga textfiler i Markdown. Du kan redigera dem direkt på GitHub: öppna filen, klicka på pennan, skriv och klicka på **Commit changes**.

| Vad | Fil |
|---|---|
| Stegen "Varifrån kommer arbetslösheten?" | `src/innehall/arbetsloshet-steg.md` |
| "Så betalar staten" | `src/innehall/sa-betalar-staten.md` |
| Om RER | `src/pages/om.md` |
| Förslag i policylabbet | `src/pages/policylab/*.md` |

Ett nytt förslag i policylabbet: kopiera en befintlig fil i `src/pages/policylab/`, byt namn och ändra uppgifterna överst (`titel`, `ingress`, `status`, `ordning`). Förslaget dyker då upp i listan automatiskt.

Markdown i korthet:

- `### Rubrik` ger en mellanrubrik.
- `*kursiv*` och `**fet**`.
- `[länktext](https://adress)` ger en länk.
- En tom rad mellan stycken.

## Siffror och antaganden

| Vad | Fil |
|---|---|
| Arbetskraft och arbetslöshet (hämtas automatiskt från SCB varje månad) | `src/data/aku.json` |
| Jämförelsenivåer (KI, lägsta sedan 1970, friktion) | `src/data/glapp.json` |
| "Vad motsvarar det?" (timmar per enhet, källor och metod) | `src/data/motsvarar.json` |
| Måtten i resursmonitorn | `src/data/matt.json` |

`aku.json` uppdateras den 25:e varje månad av GitHub Actions (`.github/workflows/hamta-data.yml`). Hämtningen kan också startas för hand under fliken **Actions** på GitHub: välj "Hämta data från SCB" och klicka på **Run workflow**.

KI:s jämviktsskattning i `glapp.json` förs in för hand efter varje Konjunkturläge (mars, juni, september, december). Ange sida i fältet `kalla`.

## Struktur

- `src/pages/` – en fil per sida. Adressen följer filnamnet.
- `src/layouts/` – sidhuvud, meny och sidfot.
- `src/components/` – glappräknaren, simulatorn och betalningsschemat.
- `src/styles/global.css` – utseendet.
- `public/` – filer som publiceras som de är, till exempel favoritikonen.

## Köra lokalt (frivilligt)

Kräver Node.js 22 eller senare.

```
npm install
npm run dev
```

Öppna sedan http://localhost:4321.

## Publicering

Sajten byggs med `npm run build`, och resultatet hamnar i mappen `dist/`. Cloudflare Pages eller Netlify kan bygga och publicera automatiskt vid varje ändring på huvudgrenen.

## Publicera en text

Alla texter ligger i `src/pages/publicerat/`, en Markdown-fil per text. Filnamnet blir adressen, till exempel `2027-02-12-riksbanken.md`. Börja filen så här:

```
---
layout: ../../layouts/Text.astro
typ: artikel
titel: Riksbanken höjer räntan trots att arbetslösheten är 8,6 procent
ingress: En eller två meningar som sammanfattar texten.
datum: 2027-02-12
ramverk: [5, 7]
---

Texten skrivs här, med ### för mellanrubriker.
```

- `typ` är en av `inlagg`, `artikel`, `extern`, `rapport` och `bok`. Typen visas som etikett och används i filtret.
- För ett inlägg från sociala medier, skriv `sammanhang:` med en hel mening om vad inlägget svarar på eller kommenterar, `original:` med länken till det inlägget och `kalla:` med länken till ditt eget inlägg. Ingressen kan då tas bort.
- En bild läggs i `public/bilder/publicerat/` och anges med `bild: /bilder/publicerat/filnamn.png`, `bildAlt:` (beskrivning för skärmläsare) och vid behov `bildtext:`. För ett inlägg passar en skärmbild av det inlägg som kommenteras.
- För en text i ett annat medium, använd `typ: extern` och lägg till `publicerad: Dagens Nyheter` och `externLank: https://...`. Då länkar listan dit.
- `ramverk` anger vilka punkter i Ramverket texten bygger på. Raden kan tas bort.
- `utvald: true` lyfter texten till raden Utvalt överst, högst tre texter.
- `utkast: true` sparar en text utan att den syns i listan.

## Lägga till en faktasida

Faktasidorna ligger i `src/pages/fakta/`. Listan på `/fakta/` finns överst i `src/pages/fakta/index.astro`. Ändra status till `Klar` och lägg till `url` när sidan finns.
