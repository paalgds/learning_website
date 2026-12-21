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
fagkart.html               Interaktivt tre over økonomifagene
gjett-selskapet.html       Spillet
investment-banking.html    Kursside (bruker kursmotoren)
aksjer.html                Kursside (bruker kursmotoren)

css/style.css              Felles stil (lys/mørk modus)
css/game.css               Stil for spillet
css/fagkart.css            Stil for fagkartet

js/site.js                 Meny, seksjonsliste, lagring og fremdrift
js/game.js                 Spillogikk for «Gjett selskapet»
js/learn.js                Kursmotor: oversikt, leksjoner, quiz og ordliste
js/widgets.js              Kalkulatorer (DCF, LBO, nøkkeltall, renters rente)
js/fagkart.js              Logikk for fagkartet (tre, søk, detaljpanel)
js/data/fagkart.js         Innholdet i fagkartet
js/data/selskaper.js       Selskaper og hint til spillet
js/data/investment-banking.js   Kursinnhold
js/data/aksjer.js               Kursinnhold
```

## Slik utvider du siden

### Nytt selskap i spillet
Legg til et objekt i `js/data/selskaper.js` med `name`, `ticker`, `aliases`, `about` og seks `hints`, sortert fra vagest til mest avslørende.

### Ny disiplin i fagkartet
Legg til et objekt i riktig `children`-liste i `js/data/fagkart.js`. Du trenger bare `title` og `desc`, men kan også ha med `en`, `jobs`, `examples` og `links`. Disiplinen får automatisk en egen lenke, for eksempel `fagkart.html#private-equity`.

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
