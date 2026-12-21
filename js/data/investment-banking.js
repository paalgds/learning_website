/* ==========================================================================
   Kurs: Investment banking
   --------------------------------------------------------------------------
   Struktur:  modules → lessons. Hver leksjon har:
     id       unik id (brukes i URL-en, f.eks. investment-banking.html#dcf)
     title    tittel
     minutes  omtrentlig lesetid
     content  HTML-innhold (bruk gjerne .callout, .formula, table.data)
     widget   (valgfritt) navn på kalkulator fra js/widgets.js
     quiz     (valgfritt) [{ q, options: [...], answer: indeks, explain }]
   ========================================================================== */

window.COURSES = window.COURSES || {};

COURSES["investment-banking"] = {
  title: "Investment banking",
  icon: "🏦",
  intro: `
    <p>Investment banking handler om å hjelpe selskaper, investorer og stater med
    <strong>store finansielle beslutninger</strong>: kjøp og salg av selskaper, børsnoteringer,
    emisjoner og lån i kapitalmarkedet.</p>
    <p>Kurset bygger seg opp steg for steg: først hva bransjen er, deretter regnskapet som
    alt bygger på, så verdsettelse, transaksjoner og til slutt intervjuforberedelse.
    Hver leksjon avsluttes med en liten quiz.</p>`,
  modules: [
    /* ------------------------------------------------------------------ */
    {
      title: "Bransjen",
      description: "Hva investment banks gjør, hvem som jobber der og hvordan hverdagen ser ut.",
      lessons: [
        {
          id: "hva-er-ib",
          title: "Hva er investment banking?",
          minutes: 6,
          content: `
            <p>En investment bank er en <strong>rådgiver og mellommann</strong> i kapitalmarkedet. Kundene er
            typisk selskaper, oppkjøpsfond (private equity), stater og store investorer.
            Banken tjener hovedsakelig penger på <em>honorarer</em> knyttet til transaksjoner.</p>

            <h3>De viktigste avdelingene</h3>
            <div class="table-wrap"><table class="data">
              <thead><tr><th>Avdeling</th><th>Hva de gjør</th></tr></thead>
              <tbody>
                <tr><td><strong>M&amp;A / Corporate Finance</strong></td><td>Rådgir ved kjøp, salg og fusjoner av selskaper.</td></tr>
                <tr><td><strong>ECM</strong> (Equity Capital Markets)</td><td>Hjelper selskaper å hente egenkapital: børsnoteringer (IPO) og emisjoner.</td></tr>
                <tr><td><strong>DCM</strong> (Debt Capital Markets)</td><td>Hjelper selskaper å låne penger ved å utstede obligasjoner.</td></tr>
                <tr><td><strong>Leveraged Finance</strong></td><td>Strukturerer gjeldsfinansiering til oppkjøp, ofte for private equity.</td></tr>
                <tr><td><strong>Sales &amp; Trading</strong></td><td>Kjøper og selger verdipapirer for kunder (aksjer, renter, valuta, råvarer).</td></tr>
                <tr><td><strong>Research</strong></td><td>Analytikere som skriver anbefalinger og kursmål for børsnoterte selskaper.</td></tr>
              </tbody>
            </table></div>
            <p>Når folk sier «investment banking» mener de ofte bare de rådgivende delene:
            M&amp;A, ECM og DCM. Dette kalles gjerne <em>front office</em> eller <em>the sell side</em>.</p>

            <h3>Typer banker</h3>
            <ul>
              <li><strong>Bulge bracket</strong>: de største globale bankene som Goldman Sachs, J.P. Morgan og Morgan Stanley.</li>
              <li><strong>Elite boutiques</strong>: rene rådgivningshus uten utlån, som Evercore, Lazard og PJT Partners.</li>
              <li><strong>Nordiske aktører</strong>: DNB Carnegie, Pareto Securities, Arctic Securities, ABG Sundal Collier, SEB, Nordea og Danske Bank.
              I Norge er de rene meglerhusene ekstra sterke innen ECM og høyrenteobligasjoner.</li>
            </ul>

            <div class="callout"><strong>Sell side vs. buy side</strong>
              <p>Investment banks er på <em>sell side</em>: de selger tjenester og verdipapirer.
              <em>Buy side</em> er de som investerer pengene, for eksempel private equity-fond, hedgefond,
              pensjonsfond og fondsforvaltere. Mange starter i IB og går senere over til buy side.</p>
            </div>
            <div class="callout tip"><strong>Se det store bildet</strong>
              <p>I <a href="fagkart.html#investment-banking">fagkartet</a> ser du hvor investment banking hører hjemme sammen med private equity, kapitalforvaltning og resten av finansbransjen.</p>
            </div>`,
          quiz: [
            {
              q: "Hvilken avdeling hjelper et selskap med å børsnotere seg?",
              options: ["DCM", "ECM", "Sales & Trading", "Research"],
              answer: 1,
              explain: "ECM (Equity Capital Markets) håndterer egenkapitaltransaksjoner, blant annet IPO-er.",
            },
            {
              q: "Hvordan tjener en investment bank hovedsakelig penger på rådgivning?",
              options: ["Renteinntekter på boliglån", "Honorarer knyttet til transaksjoner", "Abonnement fra privatkunder", "Gebyrer på kortbetaling"],
              answer: 1,
              explain: "Rådgivningshonorarer betales gjerne som en prosentandel av transaksjonsverdien når avtalen er gjennomført («success fee»).",
            },
            {
              q: "Hvilken av disse er et typisk buy side-selskap?",
              options: ["Et private equity-fond", "En elite boutique", "Et meglerhus", "En bulge bracket-bank"],
              answer: 0,
              explain: "Private equity-fond investerer kapital, så de er buy side.",
            },
          ],
        },
        {
          id: "karriere",
          title: "Roller og hverdagen",
          minutes: 5,
          content: `
            <p>IB er hierarkisk. Rollene er omtrent like over hele verden:</p>
            <div class="table-wrap"><table class="data">
              <thead><tr><th>Tittel</th><th>Typisk erfaring</th><th>Hovedoppgaver</th></tr></thead>
              <tbody>
                <tr><td>Analyst</td><td>0–3 år</td><td>Finansielle modeller, presentasjoner (pitchbooks), research, datarom.</td></tr>
                <tr><td>Associate</td><td>3–6 år</td><td>Kvalitetssikrer analytikernes arbeid, styrer arbeidsflyten, mer kundekontakt.</td></tr>
                <tr><td>Vice President (VP)</td><td>6–9 år</td><td>Prosjektleder for transaksjoner, daglig kundekontakt.</td></tr>
                <tr><td>Director / Executive Director</td><td>9+ år</td><td>Kunderelasjoner, starter å skaffe nye oppdrag.</td></tr>
                <tr><td>Managing Director (MD) / Partner</td><td>12+ år</td><td>Henter inn oppdrag og har ansvaret for kundene.</td></tr>
              </tbody>
            </table></div>

            <h3>Hva en analyst faktisk gjør</h3>
            <ul>
              <li><strong>Pitchbooks</strong>: presentasjoner som skal vinne nye oppdrag («hvorfor skal dere velge oss?»).</li>
              <li><strong>Finansielle modeller</strong> i Excel: verdsettelse (DCF, multipler), LBO-modeller, fusjonsmodeller.</li>
              <li><strong>Transaksjonsdokumenter</strong>: teaser, informasjonsmemorandum (IM), managementpresentasjoner.</li>
              <li><strong>Prosessarbeid</strong>: kjøperlister, datarom, kontakt med advokater og revisorer.</li>
            </ul>

            <div class="callout tip"><strong>Ferdigheter som betyr mest</strong>
              <p>Excel og PowerPoint må sitte, du må kunne regnskap og verdsettelse godt, og du må
              være svært nøyaktig. Én feil i en modell kan koste tillit hos en kunde.</p>
            </div>`,
          quiz: [
            {
              q: "Hvem har ansvaret for å hente inn nye oppdrag?",
              options: ["Analyst", "Associate", "Managing Director", "Research-analytiker"],
              answer: 2,
              explain: "MD-er og partnere eier kunderelasjonene og henter inn oppdrag.",
            },
            {
              q: "Hva er en pitchbook?",
              options: ["En regnskapsrapport", "En presentasjon for å vinne et oppdrag", "En låneavtale", "En liste over kjøpere"],
              answer: 1,
              explain: "Pitchbooks brukes for å overbevise en kunde om at banken bør få oppdraget.",
            },
          ],
        },
      ],
    },

    /* ------------------------------------------------------------------ */
    {
      title: "Regnskap",
      description: "Grunnmuren: de tre regnskapsoppstillingene og nøkkelbegrepene som går igjen.",
      lessons: [
        {
          id: "tre-oppstillinger",
          title: "De tre regnskapsoppstillingene",
          minutes: 9,
          content: `
            <p>Alt i IB bygger på regnskapet. Du må forstå de tre oppstillingene, og
            <strong>hvordan de henger sammen</strong>.</p>

            <h3>1. Resultatregnskapet</h3>
            <p>Viser inntekter og kostnader <em>over en periode</em>, for eksempel et år, og ender i årsresultatet.</p>
            <div class="table-wrap"><table class="data">
              <tbody>
                <tr><td>Driftsinntekter</td><td class="num">1 000</td></tr>
                <tr><td>– Varekostnad og driftskostnader</td><td class="num">(700)</td></tr>
                <tr class="total"><td>= EBITDA</td><td class="num">300</td></tr>
                <tr><td>– Avskrivninger</td><td class="num">(100)</td></tr>
                <tr class="total"><td>= EBIT (driftsresultat)</td><td class="num">200</td></tr>
                <tr><td>– Netto finanskostnader</td><td class="num">(20)</td></tr>
                <tr class="total"><td>= Resultat før skatt</td><td class="num">180</td></tr>
                <tr><td>– Skatt (22 %)</td><td class="num">(40)</td></tr>
                <tr class="total"><td>= Årsresultat</td><td class="num">140</td></tr>
              </tbody>
            </table></div>

            <h3>2. Balansen</h3>
            <p>Et øyeblikksbilde <em>på en bestemt dato</em>: hva selskapet eier (eiendeler) og hvordan det er finansiert (gjeld og egenkapital).</p>
            <code class="formula">Eiendeler = Gjeld + Egenkapital</code>

            <h3>3. Kontantstrømoppstillingen</h3>
            <p>Viser hvordan kontantbeholdningen har endret seg, fordelt på tre deler:</p>
            <ul>
              <li><strong>Operasjonelle aktiviteter</strong>: årsresultat + ikke-kontante poster (som avskrivninger) ± endring i arbeidskapital.</li>
              <li><strong>Investeringsaktiviteter</strong>: kjøp og salg av driftsmidler (capex) og selskaper.</li>
              <li><strong>Finansieringsaktiviteter</strong>: opptak og nedbetaling av gjeld, emisjoner og utbytte.</li>
            </ul>

            <h3>Hvordan de henger sammen</h3>
            <ol>
              <li>Årsresultatet fra resultatregnskapet er <strong>første linje</strong> i kontantstrømmen.</li>
              <li>Årsresultatet (minus utbytte) legges til <strong>opptjent egenkapital</strong> i balansen.</li>
              <li>Endringen i kontanter fra kontantstrømmen gir <strong>kontantlinjen</strong> i balansen.</li>
            </ol>

            <div class="callout"><strong>Klassisk intervjuspørsmål: «Avskrivningene øker med 100. Hva skjer?»</strong>
              <p>Med 22 % skatt:</p>
              <ul>
                <li><strong>Resultat:</strong> EBIT går ned 100, skatten går ned 22, så årsresultatet går ned <strong>78</strong>.</li>
                <li><strong>Kontantstrøm:</strong> årsresultatet er –78, men avskrivningen på +100 legges tilbake, så kontantene øker med <strong>22</strong>. Det er skattebesparelsen.</li>
                <li><strong>Balanse:</strong> kontanter +22 og varige driftsmidler –100 gir eiendeler –78. Egenkapitalen (opptjent) faller 78. Balansen går opp ✔</li>
              </ul>
            </div>`,
          quiz: [
            {
              q: "Hvilken oppstilling viser et øyeblikksbilde på én bestemt dato?",
              options: ["Resultatregnskapet", "Balansen", "Kontantstrømoppstillingen", "Noter"],
              answer: 1,
              explain: "Balansen viser eiendeler, gjeld og egenkapital på en gitt dato. De to andre viser en periode.",
            },
            {
              q: "Avskrivningene øker med 100 og skattesatsen er 22 %. Hva skjer med kontantbeholdningen?",
              options: ["Faller med 100", "Faller med 78", "Øker med 22", "Uendret"],
              answer: 2,
              explain: "Avskrivninger er ikke-kontante, men gir lavere skatt. Kontantene øker derfor med 100 × 22 % = 22.",
            },
            {
              q: "Hvor havner kjøp av en ny maskin (capex) i kontantstrømoppstillingen?",
              options: ["Operasjonelle aktiviteter", "Investeringsaktiviteter", "Finansieringsaktiviteter", "Den havner ikke der"],
              answer: 1,
              explain: "Capex er en investeringsaktivitet. Kostnaden kommer gradvis inn i resultatet gjennom avskrivninger.",
            },
          ],
        },
        {
          id: "nokkelbegreper",
          title: "EBITDA, arbeidskapital og fri kontantstrøm",
          minutes: 7,
          content: `
            <h3>EBITDA</h3>
            <p><em>Earnings Before Interest, Taxes, Depreciation and Amortization</em>, altså resultat før renter, skatt
            og av- og nedskrivninger. Det er et mye brukt mål på driftsinntjening fordi det ikke påvirkes av hvordan
            selskapet er finansiert, skatteregler eller avskrivningsmetoder. Derfor er det lett å sammenligne mellom selskaper.</p>
            <div class="callout warn"><strong>Pass på</strong>
              <p>EBITDA er <em>ikke</em> kontantstrøm. Det ignorerer investeringer (capex), endringer i arbeidskapital og skatt.
              Et kapitalintensivt selskap kan ha høy EBITDA og likevel lite penger igjen.</p>
            </div>

            <h3>Arbeidskapital</h3>
            <p>Kapitalen som er bundet i den daglige driften:</p>
            <code class="formula">Netto arbeidskapital = Kundefordringer + Varelager − Leverandørgjeld</code>
            <p>Når arbeidskapitalen <strong>øker</strong>, binder selskapet mer penger, og det <strong>reduserer</strong> kontantstrømmen.
            Et voksende selskap trenger ofte mer arbeidskapital.</p>

            <h3>Netto rentebærende gjeld (NIBD)</h3>
            <code class="formula">NIBD = Rentebærende gjeld − Kontanter</code>

            <h3>Fri kontantstrøm til selskapet (FCFF / UFCF)</h3>
            <p>Dette er kontantstrømmen som er tilgjengelig for <em>alle</em> kapitaleiere, både långivere og aksjonærer. Det er den vi bruker i en DCF:</p>
            <code class="formula">UFCF = EBIT × (1 − skattesats) + Avskrivninger − Capex − Økning i arbeidskapital</code>

            <h3>Fri kontantstrøm til egenkapitalen (FCFE)</h3>
            <p>Kontantstrømmen som er igjen til aksjonærene etter at renter er betalt og gjelden endret:</p>
            <code class="formula">FCFE = UFCF − Renter × (1 − skattesats) + Netto opptak av gjeld</code>`,
          quiz: [
            {
              q: "Varelageret øker med 50. Hva skjer med kontantstrømmen fra driften?",
              options: ["Øker med 50", "Reduseres med 50", "Uendret", "Øker med 39"],
              answer: 1,
              explain: "Mer varelager betyr at det er bundet mer penger i arbeidskapital, og det reduserer kontantstrømmen.",
            },
            {
              q: "Hvorfor er EBITDA populært for å sammenligne selskaper?",
              options: [
                "Det er lik kontantstrømmen",
                "Det påvirkes ikke av kapitalstruktur, skatt eller avskrivningsmetoder",
                "Det inkluderer capex",
                "Det er pålagt av IFRS",
              ],
              answer: 1,
              explain: "EBITDA ser bort fra finansiering, skatt og avskrivninger, så det blir lettere å sammenligne driften på tvers av selskaper.",
            },
          ],
        },
      ],
    },

    /* ------------------------------------------------------------------ */
    {
      title: "Verdsettelse",
      description: "Hvordan man setter en pris på et selskap. Dette er kjernen i nesten alt IB-arbeid.",
      lessons: [
        {
          id: "ev-vs-ek",
          title: "Enterprise value vs. egenkapitalverdi",
          minutes: 6,
          content: `
            <p>Det finnes to måter å måle verdien av et selskap på:</p>
            <ul>
              <li><strong>Egenkapitalverdi</strong> (equity value / market cap): verdien som tilhører <em>aksjonærene</em>.</li>
              <li><strong>Enterprise value (EV)</strong>: verdien av <em>hele virksomheten</em>, som tilhører både aksjonærer og långivere.</li>
            </ul>
            <code class="formula">EV = Egenkapitalverdi + Netto rentebærende gjeld + Minoritetsinteresser + Preferanseaksjer</code>

            <div class="callout"><strong>Eksempel</strong>
              <p>Et selskap har 100 mill. aksjer til 50 kr, 2 000 MNOK i gjeld og 500 MNOK i kontanter.</p>
              <p>Egenkapitalverdi = 100 × 50 = <strong>5 000 MNOK</strong><br/>
              EV = 5 000 + 2 000 − 500 = <strong>6 500 MNOK</strong></p>
            </div>

            <h3>Husk-regelen: tenk på å kjøpe et hus</h3>
            <p>Du kjøper et hus til 5 mill. Du betaler 1 mill. i egenkapital, og 4 mill. er boliglån. Husets verdi (EV) er 5 mill.
            uansett hvordan du finansierte kjøpet, mens <em>din</em> egenkapital er 1 mill.</p>

            <h3>Hvilken multippel hører sammen med hvilken verdi?</h3>
            <p>Telleren og nevneren må gjelde de samme kapitaleierne:</p>
            <div class="table-wrap"><table class="data">
              <thead><tr><th>EV-multipler (alle kapitaleiere)</th><th>Egenkapitalmultipler (kun aksjonærer)</th></tr></thead>
              <tbody>
                <tr><td>EV / Omsetning</td><td>P/E (pris / resultat)</td></tr>
                <tr><td>EV / EBITDA</td><td>P/B (pris / bokført EK)</td></tr>
                <tr><td>EV / EBIT</td><td>Pris / FCFE</td></tr>
              </tbody>
            </table></div>
            <p>EBITDA er inntjening <em>før</em> renter, så den tilhører alle kapitaleiere og hører sammen med EV.
            Årsresultatet er <em>etter</em> renter, så det tilhører kun aksjonærene og hører sammen med egenkapitalverdien.</p>`,
          quiz: [
            {
              q: "Market cap er 800, gjeld 300 og kontanter 100. Hva er EV?",
              options: ["800", "1 000", "1 100", "1 200"],
              answer: 1,
              explain: "EV = 800 + 300 − 100 = 1 000.",
            },
            {
              q: "Hvilken kombinasjon er riktig?",
              options: ["EV / Årsresultat", "Market cap / EBITDA", "EV / EBITDA", "Market cap / EBIT"],
              answer: 2,
              explain: "EBITDA er før renter og tilhører alle kapitaleiere, akkurat som EV.",
            },
            {
              q: "Selskapet bruker 200 i kontanter til å nedbetale gjeld. Hva skjer med EV?",
              options: ["Øker med 200", "Faller med 200", "Uendret", "Faller med 400"],
              answer: 2,
              explain: "Både kontanter og gjeld faller med 200, så netto gjeld er uendret og EV er uendret.",
            },
          ],
        },
        {
          id: "multipler",
          title: "Multippelanalyse (comps)",
          minutes: 7,
          content: `
            <p>Multippelanalyse er <strong>relativ verdsettelse</strong>: du ser hva lignende selskaper er verdt
            og bruker det til å prise selskapet ditt. Det finnes to hovedvarianter:</p>

            <h3>1. Trading comparables («comps»)</h3>
            <p>Sammenligner med <strong>børsnoterte</strong> konkurrenter.</p>
            <ol>
              <li>Velg en gruppe sammenlignbare selskaper med samme bransje, størrelse, vekst, geografi og marginer.</li>
              <li>Hent markedsverdi, gjeld og estimater for omsetning, EBITDA og resultat.</li>
              <li>Regn ut multipler, for eksempel EV/EBITDA for neste år.</li>
              <li>Bruk median eller snitt (eller et intervall) på selskapets egne tall.</li>
            </ol>

            <h3>2. Precedent transactions («transaksjonsmultipler»)</h3>
            <p>Ser på hva som er <strong>betalt for hele selskaper</strong> i tidligere oppkjøp. Disse multiplene er som regel
            <em>høyere</em> enn trading comps fordi kjøperen betaler en <strong>kontrollpremie</strong> (ofte 20–40 %)
            for å få full kontroll og ta ut synergier.</p>

            <div class="callout"><strong>Eksempel</strong>
              <p>Sammenlignbare selskaper handles til 8x–10x EV/EBITDA. Målselskapet har EBITDA på 150 MNOK.</p>
              <p>EV-intervall: 150 × 8 = <strong>1 200</strong> til 150 × 10 = <strong>1 500 MNOK</strong>.
              Trekk fra netto gjeld for å komme til egenkapitalverdien.</p>
            </div>

            <h3>Football field</h3>
            <p>I praksis presenterer bankene resultatet fra flere metoder (comps, transaksjoner, DCF, 52-ukers kursintervall
            og så videre) som stolper i ett diagram, kalt et <em>football field</em>. Det gir et samlet verdiintervall.</p>

            <div class="callout warn"><strong>Svakheter</strong>
              <p>Det finnes sjelden selskaper som er helt like. Markedet kan også være feilpriset, og multipler forteller
              ingenting om <em>hvorfor</em> et selskap er verdt noe.</p>
            </div>`,
          quiz: [
            {
              q: "Hvorfor er transaksjonsmultipler normalt høyere enn trading comps?",
              options: ["Høyere skatt", "Kjøperen betaler en kontrollpremie", "De bruker bokførte verdier", "De ser bort fra gjeld"],
              answer: 1,
              explain: "Ved oppkjøp betaler kjøperen for kontroll og forventede synergier.",
            },
            {
              q: "Peers handles til 9x EV/EBITDA. EBITDA er 50, netto gjeld er 100. Hva er implisitt egenkapitalverdi?",
              options: ["350", "450", "550", "100"],
              answer: 0,
              explain: "EV = 9 × 50 = 450. Egenkapitalverdi = 450 − 100 = 350.",
            },
          ],
        },
        {
          id: "dcf",
          title: "DCF – diskontert kontantstrøm",
          minutes: 10,
          widget: "dcf",
          content: `
            <p>En DCF er en <strong>absolutt verdsettelse</strong>: et selskap er verdt nåverdien av alle fremtidige frie
            kontantstrømmer. Det er den mest teoretisk riktige metoden, men den er også svært følsom for antakelsene.</p>

            <h3>Stegene</h3>
            <ol>
              <li><strong>Prognoser</strong> fri kontantstrøm (UFCF) for 5–10 år.</li>
              <li>Beregn <strong>diskonteringsrenten (WACC)</strong>.</li>
              <li>Beregn <strong>terminalverdien</strong>, altså verdien av alle kontantstrømmer etter prognoseperioden.</li>
              <li><strong>Diskonter</strong> alt tilbake til i dag og summer. Det gir <strong>EV</strong>.</li>
              <li>Trekk fra netto gjeld for å få egenkapitalverdi, og del på antall aksjer.</li>
            </ol>

            <h3>WACC – kapitalkostnaden</h3>
            <code class="formula">WACC = E/(D+E) × kEK + D/(D+E) × kGjeld × (1 − skatt)</code>
            <p>Egenkapitalkostnaden finner man vanligvis med <strong>CAPM</strong>:</p>
            <code class="formula">kEK = Risikofri rente + β × Markedets risikopremie</code>
            <p>Gjeld er billigere enn egenkapital fordi långivere får betalt først, og fordi renter gir skattefradrag.</p>

            <h3>Terminalverdi</h3>
            <p>To vanlige metoder:</p>
            <ul>
              <li><strong>Gordons vekstmodell:</strong> <code>TV = FCF<sub>n</sub> × (1 + g) / (WACC − g)</code>. Her er g en evig vekstrate, typisk 1,5–3 %.</li>
              <li><strong>Exit-multippel:</strong> <code>TV = EBITDA<sub>n</sub> × EV/EBITDA-multippel</code></li>
            </ul>
            <div class="callout warn"><strong>Følsomhet</strong>
              <p>Terminalverdien utgjør ofte <strong>60–80 %</strong> av EV. Små endringer i WACC eller g gir store utslag.
              Derfor viser bankene alltid en sensitivitetstabell.</p>
            </div>
            <p>Prøv selv i kalkulatoren under:</p>`,
          quiz: [
            {
              q: "Hva skjer med DCF-verdien hvis WACC øker?",
              options: ["Den øker", "Den faller", "Uendret", "Avhenger kun av gjeld"],
              answer: 1,
              explain: "Høyere diskonteringsrente gir lavere nåverdi av fremtidige kontantstrømmer.",
            },
            {
              q: "Hvorfor ganges gjeldskostnaden med (1 − skatt) i WACC?",
              options: ["Fordi gjeld er risikofri", "Fordi renter gir skattefradrag", "For å justere for inflasjon", "Fordi banker krever det"],
              answer: 1,
              explain: "Rentekostnader er fradragsberettiget, så den effektive kostnaden etter skatt er lavere.",
            },
            {
              q: "Hvilken kontantstrøm diskonteres med WACC?",
              options: ["Fri kontantstrøm til egenkapitalen (FCFE)", "Fri kontantstrøm til selskapet (UFCF)", "Årsresultat", "Utbytte"],
              answer: 1,
              explain: "UFCF tilhører alle kapitaleiere, så den diskonteres med WACC og gir EV. FCFE diskonteres med egenkapitalkostnaden.",
            },
          ],
        },
      ],
    },

    /* ------------------------------------------------------------------ */
    {
      title: "Transaksjoner",
      description: "M&A-prosesser, oppkjøp med belåning og kapitalinnhenting.",
      lessons: [
        {
          id: "ma-prosess",
          title: "M&A-prosessen",
          minutes: 8,
          content: `
            <p>Når et selskap skal selges, bruker selgeren ofte en investment bank som rådgiver (<strong>sell-side</strong>).
            Den vanligste formen er en <strong>strukturert auksjon</strong> med flere budrunder:</p>
            <ol>
              <li><strong>Forberedelse</strong> (4–8 uker): forstå selskapet, bygge en finansiell modell, lage kjøperliste og skrive salgsmateriell.</li>
              <li><strong>Teaser</strong>: et kort, anonymt dokument som sendes til mulige kjøpere.</li>
              <li><strong>NDA</strong>: interesserte kjøpere signerer en konfidensialitetsavtale.</li>
              <li><strong>Informasjonsmemorandum (IM)</strong>: et detaljert dokument om virksomheten og tallene.</li>
              <li><strong>Indikative bud</strong> (ikke-bindende): selgeren velger ut de beste budgiverne.</li>
              <li><strong>Due diligence</strong>: kjøperne får tilgang til datarom og ledelsespresentasjoner, og går gjennom finans, juss, skatt og drift.</li>
              <li><strong>Bindende bud</strong> og forhandling av kjøpsavtalen (SPA).</li>
              <li><strong>Signering og closing</strong>: når nødvendige godkjenninger er på plass, for eksempel fra konkurransetilsynet.</li>
            </ol>

            <h3>Strategiske kjøpere vs. finansielle kjøpere</h3>
            <ul>
              <li><strong>Strategiske</strong>: selskaper i samme eller nærliggende bransje. De kan ofte betale mer fordi de får <em>synergier</em>, for eksempel lavere kostnader eller økt salg.</li>
              <li><strong>Finansielle</strong>: private equity-fond. De betaler ut fra hvilken avkastning de kan oppnå (se LBO).</li>
            </ul>

            <h3>Accretion / dilution</h3>
            <p>Når et børsnotert selskap kjøper et annet, spør man: <em>Øker eller faller kjøperens resultat per aksje (EPS)?</em></p>
            <ul>
              <li><strong>Accretive</strong>: EPS øker etter oppkjøpet.</li>
              <li><strong>Dilutive</strong>: EPS faller.</li>
            </ul>
            <div class="callout tip"><strong>Tommelfingerregel</strong>
              <p>Ved oppkjøp betalt med aksjer er handelen accretive hvis kjøperens P/E er <em>høyere</em> enn
              P/E-en som betales for målselskapet. Kjøperen bruker da «dyr» valuta til å kjøpe «billig» inntjening.</p>
            </div>`,
          quiz: [
            {
              q: "Hva sendes vanligvis ut først til mulige kjøpere?",
              options: ["Informasjonsmemorandum", "Teaser", "Kjøpsavtale (SPA)", "Datarom-tilgang"],
              answer: 1,
              explain: "Teaseren er et kort, anonymt dokument som skal vekke interesse før kjøperne signerer en NDA.",
            },
            {
              q: "Hvorfor kan strategiske kjøpere ofte betale mer enn private equity?",
              options: ["De har alltid mer penger", "De kan ta ut synergier", "De slipper due diligence", "De betaler ikke skatt"],
              answer: 1,
              explain: "Synergier gjør at selskapet er verdt mer for en strategisk kjøper enn for en finansiell kjøper.",
            },
          ],
        },
        {
          id: "lbo",
          title: "LBO – oppkjøp med belåning",
          minutes: 8,
          widget: "lbo",
          content: `
            <p>I en <strong>leveraged buyout (LBO)</strong> kjøper et private equity-fond et selskap og finansierer en stor del
            av kjøpet med <strong>gjeld</strong>, ofte 40–70 %. Gjelden betjenes med selskapets egen kontantstrøm. Etter 3–7 år
            selges selskapet, og fondet sitter igjen med det som er igjen etter at gjelden er betalt.</p>

            <h3>Hvorfor gjeld?</h3>
            <p>Jo mindre egenkapital fondet legger inn, jo høyere blir <em>avkastningen</em> på egenkapitalen når det går bra.
            Det samme gjelder motsatt vei: gjeld øker risikoen.</p>

            <h3>Tre kilder til avkastning</h3>
            <ol>
              <li><strong>Vekst i EBITDA</strong>: omsetningsvekst og bedre marginer.</li>
              <li><strong>Nedbetaling av gjeld</strong>: kontantstrømmen gjør at aksjonærenes andel av EV øker.</li>
              <li><strong>Multippelekspansjon</strong>: selskapet selges til en høyere multippel enn det ble kjøpt for.</li>
            </ol>

            <div class="callout"><strong>Eksempel</strong>
              <p>Kjøp: EBITDA 100 × 10x = EV <strong>1 000</strong>, finansiert med 600 gjeld og 400 egenkapital.</p>
              <p>Salg etter 5 år: EBITDA 150 × 10x = EV 1 500. Gjelden er nedbetalt til 300, så egenkapitalen er <strong>1 200</strong>.</p>
              <p>MOIC = 1 200 / 400 = <strong>3,0x</strong>. IRR = 3,0<sup>1/5</sup> − 1 ≈ <strong>24,6 %</strong>.</p>
            </div>

            <h3>Begreper</h3>
            <ul>
              <li><strong>MOIC</strong> (multiple on invested capital): hvor mange ganger pengene er multiplisert.</li>
              <li><strong>IRR</strong> (internrente): årlig avkastning. PE-fond sikter typisk mot 20–25 %.</li>
              <li>Tommelfingerregler: 2x på 5 år ≈ 15 % IRR, 3x på 5 år ≈ 25 % IRR.</li>
            </ul>
            <p>Lek med tallene:</p>`,
          quiz: [
            {
              q: "Hvilken av disse er IKKE en kilde til avkastning i en LBO?",
              options: ["EBITDA-vekst", "Nedbetaling av gjeld", "Multippelekspansjon", "Høyere rentekostnader"],
              answer: 3,
              explain: "Høyere renter reduserer kontantstrømmen og avkastningen.",
            },
            {
              q: "Et fond tredobler pengene på 5 år. Omtrent hva er IRR?",
              options: ["15 %", "20 %", "25 %", "60 %"],
              answer: 2,
              explain: "3^(1/5) ≈ 1,246, altså ca. 25 % i året.",
            },
          ],
        },
        {
          id: "ecm-dcm",
          title: "Kapitalmarkeder: IPO, emisjoner og obligasjoner",
          minutes: 7,
          content: `
            <h3>Børsnotering (IPO)</h3>
            <p>På Euronext Oslo Børs ser en typisk IPO-prosess slik ut:</p>
            <ol>
              <li>Banken utnevnes og selskapet forberedes: due diligence, finansiell historikk, styring og rapportering.</li>
              <li><strong>Prospekt</strong> skrives og godkjennes av Finanstilsynet.</li>
              <li>Bankenes analytikere skriver research. Selskapet møter investorer (<em>pre-sounding / early look</em>).</li>
              <li><strong>Bookbuilding</strong>: investorer legger inn ordre innenfor et prisintervall.</li>
              <li>Prising og tildeling. Deretter <strong>første handelsdag</strong>.</li>
            </ol>
            <p><strong>Euronext Growth Oslo</strong> er en markedsplass med lettere krav, populær blant mindre vekstselskaper.</p>

            <h3>Emisjoner i børsnoterte selskaper</h3>
            <ul>
              <li><strong>Rettet emisjon (private placement)</strong>: nye aksjer selges til utvalgte investorer, ofte gjennom en
              <em>accelerated bookbuilding</em> over natten. Dette er svært vanlig i Norge.</li>
              <li><strong>Reparasjonsemisjon</strong>: gir eksisterende aksjonærer som ikke fikk delta en mulighet til å kjøpe til samme kurs.</li>
              <li><strong>Fortrinnsrettsemisjon</strong>: alle aksjonærer får tegningsretter i forhold til eierandelen sin.</li>
            </ul>

            <h3>Obligasjoner (DCM)</h3>
            <p>En obligasjon er et lån som er delt opp i omsettelige andeler. Utsteder betaler rente (kupong) og tilbakebetaler hovedstolen ved forfall.</p>
            <ul>
              <li><strong>Investment grade</strong>: høy kredittverdighet, lav rente.</li>
              <li><strong>High yield</strong>: lavere kredittverdighet, høyere rente. Det nordiske high yield-markedet,
              med obligasjoner under norsk lov og <em>Nordic Trustee</em> som tillitsmann, er stort internasjonalt og
              mye brukt av blant annet shipping-, offshore- og eiendomsselskaper.</li>
              <li>Renten er ofte flytende: <code>NIBOR + margin</code>.</li>
            </ul>`,
          quiz: [
            {
              q: "Hvem godkjenner prospektet ved en børsnotering i Norge?",
              options: ["Norges Bank", "Finanstilsynet", "Oslo Børs' styre", "Brønnøysundregistrene"],
              answer: 1,
              explain: "Finanstilsynet godkjenner prospekter i Norge.",
            },
            {
              q: "Hva er en reparasjonsemisjon?",
              options: [
                "En emisjon for å redde et konkursbo",
                "En emisjon der aksjonærer som ikke fikk delta i en rettet emisjon kan kjøpe til samme kurs",
                "Tilbakekjøp av aksjer",
                "Et obligasjonslån",
              ],
              answer: 1,
              explain: "Reparasjonsemisjonen begrenser utvanningen for aksjonærene som ble utelatt i den rettede emisjonen.",
            },
          ],
        },
      ],
    },

    /* ------------------------------------------------------------------ */
    {
      title: "Intervju",
      description: "Vanlige tekniske spørsmål og hvordan du svarer på dem.",
      lessons: [
        {
          id: "intervju",
          title: "Vanlige intervjuspørsmål",
          minutes: 10,
          content: `
            <p>Tekniske IB-intervjuer går nesten alltid gjennom de samme temaene. Øv på å svare <strong>strukturert og kort</strong>, ofte på 1–2 minutter.</p>

            <h3>«Walk me through a DCF»</h3>
            <p>«Vi prognoserer selskapets frie kontantstrøm, typisk for fem til ti år. Deretter beregner vi en terminalverdi,
            enten med Gordons vekstmodell eller en exit-multippel. Vi diskonterer kontantstrømmene og terminalverdien tilbake
            med WACC. Summen er enterprise value. Vi trekker fra netto gjeld for å komme til egenkapitalverdien, og deler på
            antall aksjer for å få verdi per aksje.»</p>

            <h3>«Hvordan henger de tre regnskapsoppstillingene sammen?»</h3>
            <p>Årsresultatet starter kontantstrømmen og går inn i opptjent egenkapital. Endringen i kontanter fra kontantstrømmen
            gir kontantlinjen i balansen. Avskrivninger, capex og arbeidskapital kobler også oppstillingene sammen.</p>

            <h3>«Hvilken metode gir høyest verdi?»</h3>
            <p>Normalt gir <strong>transaksjonsmultipler</strong> høyest verdi på grunn av kontrollpremien. DCF kan gi hva som
            helst, avhengig av antakelsene. Trading comps ligger ofte lavest.</p>

            <h3>«Kan EV være negativ?» (lurespørsmål)</h3>
            <p>Den <em>kan</em> være negativ, for eksempel når et selskap har mer kontanter enn markedsverdien og ingen gjeld.
            Markedet tror da at driften ødelegger verdier.</p>

            <h3>«Et selskap har høy EBITDA, men går tom for penger. Hvordan?»</h3>
            <p>Store investeringer (capex), økende arbeidskapital, høye rentekostnader eller nedbetaling av gjeld, eller skatt.
            EBITDA er ikke kontantstrøm.</p>

            <h3>Atferdsspørsmål</h3>
            <ul>
              <li>«Hvorfor investment banking?» Vær konkret: læringskurve, transaksjoner, ansvar.</li>
              <li>«Hvorfor oss?» Nevn transaksjoner banken har gjort nylig, og folk du har snakket med.</li>
              <li>«Fortell om en transaksjon du har fulgt.» Ha 1–2 ferske norske transaksjoner klare, og vit hvem som var kjøper og selger, hvorfor avtalen ble gjort og omtrent hvilken prising.</li>
            </ul>

            <div class="callout tip"><strong>Tips</strong>
              <p>Følg med på E24, DN og Finansavisen. Bruk «Gjett selskapet» på denne siden til å bli kjent med selskapene på Oslo Børs!</p>
            </div>`,
          quiz: [
            {
              q: "Hvilken verdsettelsesmetode gir normalt høyest verdi?",
              options: ["Trading comps", "Transaksjonsmultipler", "Bokført verdi", "52-ukers lav"],
              answer: 1,
              explain: "Transaksjonsmultipler inkluderer en kontrollpremie.",
            },
            {
              q: "Kan EV være negativ?",
              options: ["Nei, aldri", "Ja, hvis kontantene er større enn markedsverdi + gjeld", "Bare hvis aksjekursen er negativ", "Bare under IFRS"],
              answer: 1,
              explain: "Hvis netto kontanter er større enn markedsverdien, blir EV negativ.",
            },
          ],
        },
      ],
    },
  ],

  glossary: [
    { term: "Accretion / dilution", def: "Om et oppkjøp øker (accretive) eller reduserer (dilutive) kjøperens resultat per aksje." },
    { term: "Bookbuilding", def: "Prosess der banken samler inn ordre fra investorer for å fastsette prisen i en emisjon eller IPO." },
    { term: "Capex", def: "Capital expenditures – investeringer i varige driftsmidler som maskiner og bygg." },
    { term: "CAPM", def: "Capital Asset Pricing Model: kEK = risikofri rente + β × markedets risikopremie." },
    { term: "Comps", def: "Trading comparables – verdsettelse basert på multipler for sammenlignbare børsnoterte selskaper." },
    { term: "DCF", def: "Discounted cash flow – verdsettelse basert på nåverdien av fremtidige frie kontantstrømmer." },
    { term: "Due diligence", def: "Grundig gjennomgang av et selskap (finans, juss, skatt, drift) før en transaksjon." },
    { term: "EBITDA", def: "Resultat før renter, skatt, avskrivninger og nedskrivninger." },
    { term: "ECM", def: "Equity Capital Markets – avdeling for egenkapitaltransaksjoner (IPO, emisjoner)." },
    { term: "DCM", def: "Debt Capital Markets – avdeling for gjeldsfinansiering gjennom obligasjoner." },
    { term: "Enterprise value (EV)", def: "Verdien av hele virksomheten: egenkapitalverdi + netto gjeld (+ minoriteter og preferanseaksjer)." },
    { term: "Football field", def: "Diagram som viser verdiintervaller fra flere verdsettelsesmetoder side om side." },
    { term: "IPO", def: "Initial public offering – første gang et selskap selger aksjer til allmennheten og blir notert på børs." },
    { term: "IRR", def: "Internrente – den årlige avkastningen som gjør nåverdien av alle kontantstrømmer lik null." },
    { term: "LBO", def: "Leveraged buyout – oppkjøp finansiert med en stor andel gjeld." },
    { term: "MOIC", def: "Multiple on invested capital – hvor mange ganger investert beløp er multiplisert." },
    { term: "NDA", def: "Non-disclosure agreement – konfidensialitetsavtale." },
    { term: "NIBD", def: "Netto rentebærende gjeld = rentebærende gjeld − kontanter." },
    { term: "Pitchbook", def: "Presentasjon banken bruker for å vinne et oppdrag." },
    { term: "Precedent transactions", def: "Verdsettelse basert på multipler betalt i tidligere oppkjøp." },
    { term: "SPA", def: "Share purchase agreement – kjøpsavtalen for aksjene ved et oppkjøp." },
    { term: "Synergier", def: "Gevinster ved å slå sammen to selskaper, for eksempel lavere kostnader eller høyere inntekter." },
    { term: "Teaser", def: "Kort, ofte anonymt dokument som sendes til mulige kjøpere i en salgsprosess." },
    { term: "Terminalverdi", def: "Verdien av alle kontantstrømmer etter prognoseperioden i en DCF." },
    { term: "UFCF", def: "Unlevered free cash flow – fri kontantstrøm til alle kapitaleiere, før renter." },
    { term: "WACC", def: "Weighted average cost of capital – vektet gjennomsnittlig kapitalkostnad." },
  ],
};
