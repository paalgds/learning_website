# Finanslab

En personlig nettside for å lære om finans, med spillet «Gjett selskapet» og læringsdeler om investment banking og aksjer.

Siden er ren HTML, CSS og JavaScript. Den trenger ingen installasjon eller byggesteg.

## Kom i gang

Åpne `index.html` i nettleseren. Du kan også starte en lokal server:

```bash
python3 -m http.server 8000
# åpne http://localhost:8000
```

Fremdrift i kursene og statistikk fra spillet lagres i nettleseren (localStorage).

## Struktur

```
index.html                 Forside – kortene bygges automatisk fra js/site.js
fagkart.html               Fagkart: økonomi
fagkart-ki.html            Fagkart: kunstig intelligens
fagkart-juss.html          Fagkart: juss i Norge (med arbeidsplasser og stillinger)
gjett-selskapet.html       Spillet
investment-banking.html    Kursside (bruker kursmotoren)
aksjer.html                Kursside (bruker kursmotoren)
juridisk-metode.html       Kursside (bruker kursmotoren) – tilpasset JUS215 ved UiB
obligasjonsrett.html       Kursside (bruker kursmotoren) – tilpasset JUS231 ved UiB

css/style.css              Felles stil (lys/mørk modus)
css/game.css               Stil for spillet
css/fagkart.css            Stil for fagkartet

js/site.js                 Meny, seksjonsliste, lagring og fremdrift
js/game.js                 Spillogikk for «Gjett selskapet»
js/learn.js                Kursmotor: oversikt, leksjoner, quiz og ordliste
js/widgets.js              Kalkulatorer (DCF, LBO, nøkkeltall, renters rente, aksjeverdi, forsinkelsesrente, prisavslag)
js/fagkart.js              Fagkart-motor (tre, søk, detaljpanel, tidslinje) – brukes av alle kart
js/data/fagkart.js         Innholdet i økonomikartet
js/data/fagkart-ki.js      Innholdet i KI-kartet
js/data/fagkart-juss.js    Innholdet i jusskartet
js/data/selskaper.js       Selskaper og hint til spillet
js/data/investment-banking.js   Kursinnhold
js/data/aksjer.js               Kursinnhold
js/data/juridisk-metode.js      Kursinnhold
js/data/obligasjonsrett.js      Kursinnhold
```

## Slik utvider du siden

### Nytt selskap i spillet
Legg til et objekt i `js/data/selskaper.js` med `name`, `ticker`, `aliases`, `about` og seks `hints`, sortert fra vagest til mest avslørende.

### Ny disiplin i et fagkart
Legg til et objekt i riktig `children`-liste i `js/data/fagkart.js` eller `js/data/fagkart-ki.js`. Du trenger bare `title` og `desc`, men kan også ha med `en`, `jobs`, `examples`, `papers`, `links` og `year`. Med `year` blir disiplinen merket ✨ hvis kartet har `newSince`. Med `courses` får noden lenker til emner (f.eks. på uib.no), og med `checklist` får den en avkrysningsliste («Dette må du kunne») som lagres i nettleseren. Disiplinen får automatisk en egen lenke, for eksempel `fagkart-ki.html#transformer`.

### Nytt fagkart
1. Lag `js/data/fagkart-<emne>.js` som definerer `MAPS["<emne>"] = { sectionId, title, lead, root, quick, ... }`. Bruk `fagkart-ki.js` eller `fagkart-juss.js` som mal, siden alle feltene er forklart øverst i `js/fagkart.js`. Med `sections` kan du legge til kortseksjoner, slik som arbeidsplassene i jusskartet.
2. Kopier `fagkart-ki.html`, og bytt `data-map` og script-filen.
3. Legg til en seksjon med `kind: "map"` i `SITE.sections` i `js/site.js`. Da dukker kartet opp i menyen, på forsiden og i kartbytteren.

### Ny leksjon i et kurs
Legg til et objekt i `lessons` i riktig modul i `js/data/<kurs>.js`:

```js
{
  id: "min-leksjon",            // blir URL-en: aksjer.html#min-leksjon
  title: "Tittel",
  minutes: 5,
  content: `<p>HTML-innhold …</p>`,
  widget: "dcf",                // valgfritt, se js/widgets.js
  quiz: [{ q: "Spørsmål?", options: ["A", "B"], answer: 0, explain: "Fordi …" }],
}
```

Nyttige klasser i innholdet: `.callout`, `.callout.tip`, `.callout.warn`, `.formula`, og `table.data` inne i `.table-wrap`.

### Nytt kurs eller en helt ny del av siden
1. Lag `js/data/nytt-kurs.js` som definerer `COURSES["nytt-kurs"] = { title, icon, intro, modules, glossary }`.
2. Kopier `aksjer.html` til `nytt-kurs.html`, og bytt `data-course` og script-filen.
3. Legg til en seksjon i `SITE.sections` i `js/site.js` (med `courseId: "nytt-kurs"`). Da vises den i menyen og på forsiden.
4. Vil du vise fremdrift på forsiden, legg til `<script src="js/data/nytt-kurs.js">` i `index.html`.

For andre typer sider, for eksempel et nytt spill, lager du en egen HTML-side, kaller `renderSiteChrome("din-id")` og legger den til i `SITE.sections`.
