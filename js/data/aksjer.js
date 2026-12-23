/* ==========================================================================
   Kurs: Aksjer
   --------------------------------------------------------------------------
   Samme struktur som investment-banking.js – se forklaring der.
   ========================================================================== */

window.COURSES = window.COURSES || {};

COURSES["aksjer"] = {
  title: "Aksjer",
  icon: "📈",
  intro: `
    <p>Her lærer du hvordan aksjer og aksjemarkedet fungerer, fra det helt grunnleggende til
    analyse, risiko, skatt og langsiktig sparing. Målet er å forstå hva du kjøper og hvorfor,
    ikke å finne raske tips.</p>
    <div class="callout warn"><strong>Ikke investeringsråd</strong>
      <p>Innholdet er laget for læring. Aksjer kan falle mye i verdi, og historisk avkastning er ingen garanti for fremtiden.</p>
    </div>
    <div class="callout tip"><strong>Lær å analysere en aksje</strong>
      <p>Modulen <a href="#analyse-framgangsmate">Aksjeanalyse steg for steg</a> gir deg en framgangsmåte i 8 steg, viser hvordan
      du presenterer en analyse, går gjennom et godt og et dårlig selskap, og avslutter med to oppgaver med fasit. Den ene handler om en ekte aksje fra Oslo Børs.</p>
    </div>`,
  modules: [
    /* ------------------------------------------------------------------ */
    {
      title: "Grunnleggende",
      description: "Hva en aksje er, hvordan børsen fungerer og hvordan du kommer i gang.",
      lessons: [
        {
          id: "hva-er-en-aksje",
          title: "Hva er en aksje?",
          minutes: 5,
          content: `
            <p>En aksje er en <strong>eierandel i et selskap</strong>. Har et selskap 1 000 aksjer og du eier 10,
            eier du 1 % av selskapet. Det gir deg en andel av verdiskapingen og som regel stemmerett på generalforsamlingen.</p>

            <h3>Hvordan tjener man penger på aksjer?</h3>
            <ol>
              <li><strong>Kursgevinst</strong>: aksjen stiger i verdi fordi selskapet blir mer verdt, eller fordi markedet tror det.</li>
              <li><strong>Utbytte</strong>: selskapet deler ut deler av overskuddet til eierne.</li>
            </ol>

            <h3>Hvorfor utsteder selskaper aksjer?</h3>
            <p>For å hente <strong>egenkapital</strong> til vekst, for eksempel nye fabrikker, oppkjøp eller forskning, uten å ta opp lån.
            Til gjengjeld må de dele eierskapet og overskuddet med nye aksjonærer.</p>

            <h3>AS og ASA</h3>
            <ul>
              <li><strong>AS</strong> (aksjeselskap): de fleste norske selskaper. Aksjene kan ikke tilbys bredt til allmennheten.</li>
              <li><strong>ASA</strong> (allmennaksjeselskap): kan hente penger fra allmennheten. Selskaper på hovedlisten på Oslo Børs er ASA.</li>
            </ul>

            <div class="callout"><strong>Aksjonærer står sist i køen</strong>
              <p>Går selskapet konkurs, får långivere og andre kreditorer betalt før aksjonærene. Derfor har aksjer høyere risiko
              enn obligasjoner, men også høyere forventet avkastning over tid. Til gjengjeld kan du aldri tape mer enn du investerte.</p>
            </div>`,
          quiz: [
            {
              q: "Hva er de to måtene å tjene penger på en aksje?",
              options: ["Renter og avdrag", "Kursgevinst og utbytte", "Kupong og hovedstol", "Provisjon og gebyrer"],
              answer: 1,
              explain: "Du tjener penger når aksjen stiger i verdi (kursgevinst) og når selskapet deler ut utbytte.",
            },
            {
              q: "Hvem får betalt først hvis et selskap går konkurs?",
              options: ["Aksjonærene", "Styret", "Långiverne / kreditorene", "Alle likt"],
              answer: 2,
              explain: "Aksjonærene får bare det som eventuelt er igjen når alle kreditorer har fått sitt.",
            },
          ],
        },
        {
          id: "borsen",
          title: "Hvordan børsen fungerer",
          minutes: 7,
          content: `
            <p>En børs er en markedsplass der kjøpere og selgere møtes. I Norge er den viktigste
            <strong>Euronext Oslo Børs</strong>, som ble en del av den europeiske børsgruppen Euronext i 2019.</p>

            <h3>Markedsplasser i Oslo</h3>
            <ul>
              <li><strong>Euronext Oslo Børs</strong>: hovedlisten med de største og mest etablerte selskapene.</li>
              <li><strong>Euronext Expand</strong>: for mindre selskaper med noe lettere krav.</li>
              <li><strong>Euronext Growth</strong>: vekstmarked med de enkleste kravene.</li>
            </ul>

            <h3>Indekser</h3>
            <ul>
              <li><strong>OSEBX</strong> (hovedindeksen): et representativt utvalg av selskapene på børsen.</li>
              <li><strong>OBX</strong>: de 25 mest omsatte aksjene.</li>
            </ul>

            <h3>Ordreboken</h3>
            <p>Alle kjøps- og salgsordrer samles i en <strong>ordrebok</strong>:</p>
            <div class="table-wrap"><table class="data">
              <thead><tr><th class="num">Kjøpere (bud)</th><th class="num">Pris</th><th class="num">Selgere (tilbud)</th></tr></thead>
              <tbody>
                <tr><td class="num"></td><td class="num">101,00</td><td class="num">2 000</td></tr>
                <tr><td class="num"></td><td class="num">100,50</td><td class="num">500</td></tr>
                <tr><td class="num">1 200</td><td class="num">100,00</td><td class="num"></td></tr>
                <tr><td class="num">3 000</td><td class="num">99,50</td><td class="num"></td></tr>
              </tbody>
            </table></div>
            <p>Høyeste bud er 100,00, og laveste tilbud er 100,50. Forskjellen kalles <strong>spread</strong>.
            Likvide aksjer har liten spread, mens små og lite omsatte aksjer ofte har stor spread.</p>

            <h3>Ordretyper</h3>
            <ul>
              <li><strong>Markedsordre</strong>: kjøp eller selg med én gang til beste tilgjengelige pris. Det går raskt, men du kontrollerer ikke prisen.</li>
              <li><strong>Limitordre</strong>: kjøp eller selg bare til en pris du bestemmer (eller bedre). Den kan bli liggende uten å bli utført.</li>
              <li><strong>Stop loss</strong>: blir en salgsordre hvis kursen faller under et visst nivå.</li>
            </ul>
            <p>Handelen på Oslo Børs foregår på hverdager, med åpningsauksjon om morgenen, kontinuerlig handel fra kl. 09:00
            og sluttauksjon om ettermiddagen (rundt kl. 16:20–16:25).</p>`,
          quiz: [
            {
              q: "Høyeste bud er 50,00 og laveste tilbud er 50,40. Hva er spreaden?",
              options: ["0,20", "0,40", "50,20", "100,40"],
              answer: 1,
              explain: "Spread = laveste tilbud − høyeste bud = 0,40.",
            },
            {
              q: "Du vil kjøpe en aksje, men ikke betale mer enn 120 kr. Hvilken ordretype bruker du?",
              options: ["Markedsordre", "Limitordre", "Stop loss", "Short"],
              answer: 1,
              explain: "En limitordre setter en maksimal kjøpspris.",
            },
            {
              q: "Hva er OBX?",
              options: ["En indeks over de 25 mest omsatte aksjene", "Børsens tilsynsorgan", "En ordretype", "Et aksjefond"],
              answer: 0,
              explain: "OBX består av de 25 mest likvide aksjene på Oslo Børs.",
            },
          ],
        },
        {
          id: "komme-i-gang",
          title: "Kom i gang: konto, megler og ASK",
          minutes: 6,
          content: `
            <h3>Det du trenger</h3>
            <ol>
              <li><strong>En nettmegler</strong>, for eksempel Nordnet, DNB, Nordea eller SpareBank 1. Sammenlign <em>kurtasje</em>,
              som er gebyret per handel, og hvilke markeder du får tilgang til.</li>
              <li><strong>En aksjesparekonto (ASK)</strong>: den beste kontotypen for de fleste som skal eie aksjer direkte i Norge.</li>
            </ol>

            <h3>Aksjesparekonto (ASK)</h3>
            <ul>
              <li>Du kan kjøpe og selge aksjer og aksjefond <strong>inne i kontoen uten å betale skatt på gevinsten</strong> før du tar pengene ut.</li>
              <li>Du kan ta ut det du har satt inn (innskuddet) <strong>skattefritt</strong> når som helst.</li>
              <li>Skatt på gevinst betales først når du tar ut <em>mer</em> enn du har satt inn.</li>
              <li>Kontoen kan inneholde aksjer notert i EØS og aksjefond med mer enn 80 % aksjer.</li>
              <li>Utbytte på aksjer i kontoen skattlegges likevel det året du mottar det.</li>
            </ul>

            <h3>Kostnader som spiser avkastning</h3>
            <ul>
              <li><strong>Kurtasje</strong> ved hver handel. Mange små handler blir dyrt.</li>
              <li><strong>Spread</strong>: du kjøper på tilbudet og selger på budet.</li>
              <li><strong>Valutapåslag</strong> når du handler utenlandske aksjer.</li>
              <li><strong>Forvaltningshonorar</strong> i fond, særlig aktive fond.</li>
            </ul>

            <div class="callout tip"><strong>Tips</strong>
              <p>Start i det små, før logg over hvorfor du kjøper hver aksje, og les selskapets kvartalsrapporter.
              Når du forstår et selskap godt, blir du roligere når kursen svinger.</p>
            </div>`,
          quiz: [
            {
              q: "Hva skjer skattemessig når du selger en aksje med gevinst inne på en ASK?",
              options: ["Gevinsten skattlegges umiddelbart", "Ingen skatt før du tar ut mer enn innskuddet", "Gevinsten er alltid skattefri", "Du betaler formuesskatt på gevinsten"],
              answer: 1,
              explain: "På en ASK utsettes skatten til du tar ut mer enn du har satt inn.",
            },
            {
              q: "Hva er kurtasje?",
              options: ["Utbytte", "Gebyret megleren tar per handel", "Forskjellen mellom bud og tilbud", "Skatt på gevinst"],
              answer: 1,
              explain: "Kurtasje er handelsgebyret megleren tar.",
            },
          ],
        },
      ],
    },

    /* ------------------------------------------------------------------ */
    {
      title: "Analyse",
      description: "Hvordan du vurderer om et selskap er bra og om aksjen er billig eller dyr.",
      lessons: [
        {
          id: "lese-regnskap",
          title: "Lese regnskap som investor",
          minutes: 7,
          content: `
            <p>Du trenger ikke være revisor, men du bør kunne svare på fire spørsmål når du leser en kvartalsrapport:</p>
            <ol>
              <li><strong>Vokser selskapet?</strong> Se på omsetningsveksten, gjerne sammenlignet med samme kvartal i fjor.</li>
              <li><strong>Er det lønnsomt?</strong> Se på marginer: EBITDA-margin, driftsmargin og nettomargin.</li>
              <li><strong>Genererer det kontanter?</strong> Se på kontantstrømmen fra driften og fri kontantstrøm.</li>
              <li><strong>Tåler det motgang?</strong> Se på gjeld, likviditet og egenkapitalandel.</li>
            </ol>

            <h3>Marginer</h3>
            <code class="formula">Driftsmargin = Driftsresultat (EBIT) / Omsetning</code>
            <p>En høy og stabil margin over tid kan tyde på et <strong>konkurransefortrinn</strong>, for eksempel en sterk merkevare,
            stordriftsfordeler, patenter eller høye byttekostnader for kundene. Warren Buffett kaller dette en «moat» (vollgrav).</p>

            <h3>Inntjening vs. kontantstrøm</h3>
            <p>Regnskapsmessig resultat kan påvirkes av mange vurderinger. Kontanter er vanskeligere å pynte på.
            Et selskap som over flere år har mye lavere kontantstrøm enn resultat, bør du se nærmere på.</p>

            <h3>Hvor finner du tallene?</h3>
            <ul>
              <li>Selskapets nettsider under «Investor relations»: kvartalsrapporter, årsrapporter og presentasjoner.</li>
              <li>Børsmeldinger på <em>Newsweb</em> (Oslo Børs sin meldingstjeneste).</li>
              <li>Nettmegleren din har ofte nøkkeltall og historikk.</li>
            </ul>`,
          quiz: [
            {
              q: "Omsetning 500, EBIT 75. Hva er driftsmarginen?",
              options: ["7,5 %", "15 %", "75 %", "6,7 %"],
              answer: 1,
              explain: "75 / 500 = 15 %.",
            },
            {
              q: "Hva er et varsko når du leser regnskap?",
              options: ["Høy driftsmargin", "Kontantstrømmen er over flere år mye lavere enn resultatet", "Økende omsetning", "Lav gjeld"],
              answer: 1,
              explain: "Det kan bety at resultatet er basert på regnskapsmessige vurderinger som ikke blir til kontanter.",
            },
          ],
        },
        {
          id: "nokkeltall",
          title: "Nøkkeltall: P/E, P/B, utbytte og ROE",
          minutes: 8,
          widget: "nokkeltall",
          content: `
            <p>Nøkkeltall hjelper deg å sammenligne aksjer og vurdere om prisen virker rimelig.</p>

            <div class="table-wrap"><table class="data">
              <thead><tr><th>Nøkkeltall</th><th>Formel</th><th>Hva det forteller</th></tr></thead>
              <tbody>
                <tr><td><strong>P/E</strong></td><td>Kurs / resultat per aksje</td><td>Hvor mange år med dagens inntjening du betaler for. Lav P/E kan bety billig, eller at markedet forventer fall i inntjeningen.</td></tr>
                <tr><td><strong>P/B</strong></td><td>Kurs / bokført egenkapital per aksje</td><td>Mye brukt for banker og eiendom. Under 1 betyr at aksjen prises under bokført verdi.</td></tr>
                <tr><td><strong>EV/EBITDA</strong></td><td>Enterprise value / EBITDA</td><td>Som P/E, men tar hensyn til gjeld. Bedre for å sammenligne selskaper med ulik gjeldsgrad.</td></tr>
                <tr><td><strong>Utbytteavkastning</strong></td><td>Utbytte per aksje / kurs</td><td>Hvor mye du får i utbytte i forhold til prisen.</td></tr>
                <tr><td><strong>ROE</strong></td><td>Resultat / egenkapital</td><td>Hvor godt selskapet forrenter eiernes kapital.</td></tr>
                <tr><td><strong>Gjeldsgrad</strong></td><td>Netto gjeld / EBITDA</td><td>Hvor mange år med EBITDA det tar å betale ned gjelden. Over 3–4x regnes ofte som høyt.</td></tr>
              </tbody>
            </table></div>

            <div class="callout warn"><strong>Sammenlign innen samme bransje</strong>
              <p>En bank med P/E 9 og et programvareselskap med P/E 35 kan begge være rimelig priset. Vekst, risiko og
              kapitalbehov er helt forskjellig. Sammenlign med konkurrenter og med selskapets egen historikk.</p>
            </div>

            <div class="callout"><strong>Verdifelle</strong>
              <p>En aksje kan se «billig» ut på nøkkeltall fordi inntjeningen er i ferd med å falle, for eksempel i sykliske
              bransjer som shipping og råvarer. Der er P/E ofte <em>lavest</em> når toppen er nådd.</p>
            </div>`,
          quiz: [
            {
              q: "Kurs 150, resultat per aksje 10. Hva er P/E?",
              options: ["10", "15", "1,5", "150"],
              answer: 1,
              explain: "P/E = 150 / 10 = 15.",
            },
            {
              q: "Kurs 200, utbytte 10 kr. Hva er utbytteavkastningen?",
              options: ["2 %", "5 %", "10 %", "20 %"],
              answer: 1,
              explain: "10 / 200 = 5 %.",
            },
            {
              q: "Hvorfor kan en syklisk aksje ha lavest P/E akkurat på toppen?",
              options: [
                "Fordi kursen alltid er lavest da",
                "Fordi inntjeningen er rekordhøy, og markedet venter at den skal falle",
                "Fordi utbyttet er null",
                "Det kan den ikke",
              ],
              answer: 1,
              explain: "På toppen av syklusen er resultatet (nevneren) svært høyt. Markedet priser inn at det ikke varer.",
            },
          ],
        },
        {
          id: "analysemetoder",
          title: "Fundamental og teknisk analyse",
          minutes: 6,
          content: `
            <h3>Fundamental analyse</h3>
            <p>Du prøver å finne selskapets <strong>reelle verdi</strong> ved å analysere virksomheten: forretningsmodell, marked,
            konkurrenter, ledelse, regnskap og fremtidsutsikter. Er verdien høyere enn kursen, kan aksjen være billig.</p>
            <ul>
              <li><strong>Verdiinvestering</strong>: lete etter solide selskaper som er priset lavt (lav P/E, P/B).</li>
              <li><strong>Vekstinvestering</strong>: betale mer for selskaper som vokser raskt og kan bli mye større.</li>
              <li><strong>Kvalitetsinvestering</strong>: selskaper med høy avkastning på kapitalen og sterke konkurransefortrinn.</li>
            </ul>

            <h3>Teknisk analyse</h3>
            <p>Du studerer <strong>kursgrafer og handelsvolum</strong> for å finne mønstre og trender. Typiske verktøy er glidende
            gjennomsnitt, støtte- og motstandsnivåer og RSI. Teknisk analyse sier ingenting om selskapet, bare om hvordan aksjen har bevegd seg.</p>

            <h3>Hva sier forskningen?</h3>
            <p>De fleste aktive forvaltere slår <strong>ikke</strong> indeksen over tid etter kostnader. Markedet er i stor grad
            effisient: kjent informasjon er raskt priset inn. Det betyr ikke at det er umulig å gjøre det bra, men at du bør
            være ydmyk og ha en klar grunn til at <em>du</em> vet noe markedet ikke har priset.</p>

            <div class="callout tip"><strong>Sett ord på caset ditt</strong>
              <p>Før du kjøper: skriv ned i tre setninger hvorfor aksjen skal stige, og hva som må skje for at du tar feil.
              Det gjør det lettere å selge av riktige grunner, og å holde når kursen faller av gale grunner.</p>
            </div>
            <p>I neste modul, <a href="#analyse-framgangsmate">Aksjeanalyse steg for steg</a>, lærer du en fast framgangsmåte for
            fundamental analyse, med to eksempler og to oppgaver med fasit, én av dem om en ekte aksje (Borregaard).</p>`,
          quiz: [
            {
              q: "Hva er kjernen i fundamental analyse?",
              options: ["Å studere kursmønstre", "Å vurdere selskapets reelle verdi ut fra virksomheten", "Å følge sosiale medier", "Å kjøpe det som har steget mest"],
              answer: 1,
              explain: "Fundamental analyse ser på selve virksomheten og verdien av den.",
            },
            {
              q: "Hva sier forskningen om aktive forvaltere?",
              options: ["De fleste slår indeksen", "De fleste slår ikke indeksen over tid etter kostnader", "De taper alltid penger", "De har lavere risiko"],
              answer: 1,
              explain: "Etter kostnader klarer et flertall av aktive fond ikke å slå sin referanseindeks over lang tid.",
            },
          ],
        },
      ],
    },

    /* ------------------------------------------------------------------ */
    {
      title: "Aksjeanalyse steg for steg",
      description:
        "En fast framgangsmåte for å analysere et selskap og en aksje, hvordan du presenterer analysen, to gjennomarbeidede eksempler og en oppgave med fasit.",
      lessons: [
        {
          id: "analyse-framgangsmate",
          title: "Framgangsmåten: aksjeanalyse i 8 steg",
          minutes: 9,
          content: `
            <p>En god aksjeanalyse svarer på to spørsmål som ofte blandes sammen:</p>
            <ol>
              <li><strong>Er dette et godt selskap?</strong> Tjener det gode penger, og vil det fortsette med det?</li>
              <li><strong>Er dette en god aksje til dagens pris?</strong> Er det gode allerede priset inn?</li>
            </ol>
            <p>Et fantastisk selskap kan være en dårlig investering hvis du betaler for mye. Et middelmådig selskap kan være en god
            investering hvis prisen er lav nok. Mange nybegynnere stopper etter spørsmål 1.</p>

            <div class="table-wrap"><table class="data">
              <thead><tr><th></th><th>Lav pris</th><th>Høy pris</th></tr></thead>
              <tbody>
                <tr><td><strong>Godt selskap</strong></td><td>✅ Drømmecaset, men sjelden</td><td>⚖️ Ofte fullt priset. Avhenger av om veksten fortsetter</td></tr>
                <tr><td><strong>Dårlig selskap</strong></td><td>⚠️ Kan være en verdifelle, eller en snuoperasjon</td><td>❌ Unngå</td></tr>
              </tbody>
            </table></div>

            <h3>De 8 stegene</h3>
            <div class="table-wrap"><table class="data">
              <thead><tr><th>#</th><th>Steg</th><th>Nøkkelspørsmål</th><th>Hva du ser på</th></tr></thead>
              <tbody>
                <tr><td>1</td><td><strong>Forstå virksomheten</strong></td><td>Hvordan tjener selskapet penger, og hvem betaler?</td><td>Produkter, kunder, segmenter, inntektsmodell (engangssalg eller abonnement)</td></tr>
                <tr><td>2</td><td><strong>Bransje og konkurransefortrinn</strong></td><td>Hvorfor kan ikke konkurrentene ta marginene?</td><td>Markedsvekst, konkurransesituasjon, vollgrav, syklikalitet</td></tr>
                <tr><td>3</td><td><strong>Ledelse og eierskap</strong></td><td>Kan vi stole på ledelsen, og bruker de pengene klokt?</td><td>Historikk, egne aksjer, oppkjøp, utbytte, tilbakekjøp, utvanning</td></tr>
                <tr><td>4</td><td><strong>Tallene</strong></td><td>Vokser det, er det lønnsomt, blir det kontanter, og tåler det motgang?</td><td>Vekst, marginer, ROIC, kontantstrøm, gjeld</td></tr>
                <tr><td>5</td><td><strong>Verdsettelse</strong></td><td>Hva betaler jeg, og hva priser markedet inn?</td><td>P/E, EV/EBIT, kontantstrømavkastning, sammenlignbare selskaper, historikk</td></tr>
                <tr><td>6</td><td><strong>Scenarioer</strong></td><td>Hva er aksjen verdt hvis det går bra, normalt og dårlig?</td><td>Pessimistisk, normal og optimistisk utvikling, sannsynligheter, forventet avkastning</td></tr>
                <tr><td>7</td><td><strong>Risiko og katalysatorer</strong></td><td>Hva kan gå galt, og hva får markedet til å endre syn?</td><td>Hovedrisikoer, kvartalsrapporter, kapitalmarkedsdager, regulering</td></tr>
                <tr><td>8</td><td><strong>Konklusjon</strong></td><td>Kjøp, hold eller unngå, og hvorfor?</td><td>Investeringscase i tre setninger, kursmål, hva som får deg til å ombestemme deg</td></tr>
              </tbody>
            </table></div>

            <h3>Analysemal du kan kopiere</h3>
            <div class="callout"><strong>Én side per selskap</strong>
              <p><strong>Selskap / ticker / kurs / dato:</strong> …<br>
              <strong>1. Hva gjør de?</strong> (to setninger) …<br>
              <strong>2. Konkurransefortrinn:</strong> … <em>Bevis i tallene:</em> …<br>
              <strong>3. Ledelse:</strong> eierandel …, kapitalallokering …<br>
              <strong>4. Tall (5 år):</strong> vekst … · EBIT-margin … · ROIC … · FCF/resultat … · netto gjeld/EBITDA …<br>
              <strong>5. Verdsettelse:</strong> P/E … · EV/EBIT … · FCF-avkastning … · mot sammenlignbare selskaper …<br>
              <strong>6. Scenarioer:</strong> pessimistisk … / normal … / optimistisk … → forventet avkastning …<br>
              <strong>7. Risiko:</strong> … <strong>Katalysatorer:</strong> …<br>
              <strong>8. Konklusjon:</strong> kjøp / hold / unngå. Jeg tar feil hvis …</p>
            </div>

            <div class="callout tip"><strong>Hvor lang tid?</strong>
              <p>En første vurdering (steg 1, 4 og 5) kan gjøres på en time. Med den kan du avvise de fleste selskapene. Bruk tid på
              en full analyse bare der første vurdering ser lovende ut.</p>
            </div>`,
          quiz: [
            {
              q: "Hva er den viktigste forskjellen mellom «godt selskap» og «god aksje»?",
              options: [
                "Det er det samme",
                "En god aksje krever at prisen er lav nok i forhold til hvor godt selskapet er",
                "Gode aksjer betaler alltid utbytte",
                "Gode selskaper har alltid lav P/E",
              ],
              answer: 1,
              explain: "Avkastningen din avhenger både av hvordan det går med selskapet og av hva du betalte. Et godt selskap kan være fullt priset.",
            },
            {
              q: "Hvilke steg bør en rask første vurdering inneholde?",
              options: ["Bare kursgrafen", "Forstå virksomheten, tallene og verdsettelsen", "Bare utbytte", "Bare hva analytikerne mener"],
              answer: 1,
              explain: "Med steg 1, 4 og 5 kan du raskt avgjøre om det er verdt å bruke mer tid på selskapet.",
            },
          ],
        },
        {
          id: "forsta-virksomheten",
          title: "Steg 1–3: Virksomheten, konkurransefortrinn og ledelse",
          minutes: 9,
          content: `
            <h3>Steg 1: Forstå virksomheten</h3>
            <p>Kan du forklare i to setninger hvordan selskapet tjener penger, til en som ikke kan noe om bransjen? Hvis ikke, er du
            ikke klar til å analysere tallene. Svar på dette:</p>
            <ul>
              <li><strong>Hva selger de, og til hvem?</strong> Privatpersoner eller bedrifter? Få store kunder eller mange små?</li>
              <li><strong>Hvordan får de betalt?</strong> Engangssalg, abonnement, provisjon, råvarepris? Gjentakende inntekter er mer verdt enn engangssalg.</li>
              <li><strong>Hva driver inntektene?</strong> Volum × pris. Hvem bestemmer prisen: selskapet, kunden eller markedet (råvarer)?</li>
              <li><strong>Hva er kostnadene?</strong> Mye faste kostnader gir stor <em>operasjonell giring</em>: små endringer i omsetning gir store endringer i resultatet.</li>
            </ul>

            <h3>Steg 2: Bransje og konkurransefortrinn</h3>
            <p>Høy lønnsomhet tiltrekker konkurrenter. Spørsmålet er hvorfor de ikke klarer å ta marginene. Svaret er et
            <strong>konkurransefortrinn</strong> («moat», vollgrav):</p>
            <div class="table-wrap"><table class="data">
              <thead><tr><th>Type</th><th>Eksempel</th><th>Bevis i tallene</th></tr></thead>
              <tbody>
                <tr><td><strong>Byttekostnader</strong></td><td>Regnskapssystemer, bankløsninger, ERP</td><td>Lav kundeavgang, prisøkninger uten tap av kunder</td></tr>
                <tr><td><strong>Nettverkseffekter</strong></td><td>Markedsplasser, børser, betalingsnettverk</td><td>Markedsandelen øker og marginene stiger med størrelsen</td></tr>
                <tr><td><strong>Merkevare</strong></td><td>Forbrukerprodukter folk betaler ekstra for</td><td>Høyere bruttomargin enn konkurrentene over tid</td></tr>
                <tr><td><strong>Kostnadsfordel</strong></td><td>Stordrift, beste ressurser, lav kost per enhet</td><td>Lønnsom selv når konkurrentene taper penger</td></tr>
                <tr><td><strong>Lisenser og regulering</strong></td><td>Konsesjoner, patenter</td><td>Stabil, høy avkastning på kapital</td></tr>
              </tbody>
            </table></div>
            <p>Se også på <strong>bransjen</strong>: Vokser markedet? Er det mange like konkurrenter som bare kan konkurrere på pris?
            Har kundene eller leverandørene makt? (Porters fem krefter er et nyttig rammeverk.) Er bransjen <strong>syklisk</strong>,
            som shipping, olje, sjømat og bygg? Da må du vurdere hvor i syklusen vi er.</p>

            <h3>Steg 3: Ledelse, eierskap og kapitalallokering</h3>
            <p>Ledelsen bestemmer hva overskuddet brukes til: investeringer, oppkjøp, utbytte, tilbakekjøp eller nedbetaling av gjeld.
            Over tid er dette avgjørende.</p>
            <ul>
              <li><strong>Eier ledelsen aksjer selv?</strong> Kjøpt for egne penger, ikke bare opsjoner.</li>
              <li><strong>Har de levert det de har lovet?</strong> Sammenlign gamle mål fra kapitalmarkedsdager med det som faktisk skjedde.</li>
              <li><strong>Oppkjøp:</strong> Har de kjøpt dyrt og skrevet ned goodwill senere? Mange oppkjøp kan skjule svak organisk vekst.</li>
              <li><strong>Utvanning:</strong> Øker antall aksjer år for år (emisjoner, opsjonsprogrammer)? Da får du en mindre del av selskapet.</li>
              <li><strong>Kommunikasjon:</strong> Er rapportene tydelige, eller skifter de nøkkeltall og «justeringer» fra år til år?</li>
            </ul>
            <div class="callout warn"><strong>Røde flagg</strong>
              <p>Hyppige bytter av finansdirektør eller revisor, store innsidesalg, ledelse som bare snakker om «justert EBITDA», og
              utbytte som betales med lånte penger.</p>
            </div>`,
          quiz: [
            {
              q: "Hvilket tegn i tallene tyder på sterke byttekostnader?",
              options: ["Høy kundeavgang", "Lav kundeavgang og at prisøkninger ikke gir tap av kunder", "Fallende bruttomargin", "Mange nye konkurrenter"],
              answer: 1,
              explain: "Når kundene blir selv om prisen øker, er det dyrt eller tungvint for dem å bytte. Det er et konkurransefortrinn.",
            },
            {
              q: "Hva er operasjonell giring?",
              options: [
                "At selskapet har mye gjeld",
                "At store faste kostnader gjør at resultatet svinger mer enn omsetningen",
                "At selskapet bruker opsjoner",
                "At ledelsen eier mange aksjer",
              ],
              answer: 1,
              explain: "Med høye faste kostnader gir en liten endring i omsetning en stor endring i resultatet, både opp og ned.",
            },
          ],
        },
        {
          id: "regnskapsanalyse",
          title: "Steg 4: Tallene – vekst, lønnsomhet, kontanter og gjeld",
          minutes: 10,
          content: `
            <p>Se alltid på <strong>minst fem år</strong>. Ett år forteller lite. Du leter etter trender og etter om fortellingen fra
            steg 1–3 stemmer med tallene.</p>

            <h3>1. Vekst: hvor kommer den fra?</h3>
            <code class="formula">Organisk vekst = (Omsetning i år − omsetning fra oppkjøp) / Omsetning i fjor − 1</code>
            <p>Skill mellom vekst fra egen drift (organisk), fra oppkjøp og fra valuta. Organisk vekst viser om kundene faktisk vil ha
            mer. Se også på <strong>ordreinngang og ordrereserve</strong> i selskaper som leverer prosjekter. De sier noe om
            omsetningen fremover.</p>

            <h3>2. Lønnsomhet: marginer og avkastning på kapital</h3>
            <code class="formula">EBIT-margin = EBIT / Omsetning</code>
            <code class="formula">ROIC = EBIT × (1 − skattesats) / (Egenkapital + Netto rentebærende gjeld)</code>
            <p>Stigende marginer tyder på stordriftsfordeler eller prismakt. Fallende marginer tyder på konkurranse eller
            kostnadspress. <strong>ROIC</strong> (avkastning på investert kapital) er det beste enkelttallet for kvalitet: et selskap
            som over tid tjener mer enn kapitalkostnaden (ofte 8–10 %), skaper verdier når det vokser. Et selskap som tjener mindre,
            ødelegger verdier når det vokser.</p>

            <h3>3. Kontanter: blir resultatet til penger?</h3>
            <code class="formula">Fri kontantstrøm (FCF) = Kontantstrøm fra drift − Investeringer (capex)</code>
            <code class="formula">Kontantkonvertering = FCF / Resultat etter skatt</code>
            <p>Over tid bør konverteringen ligge rundt 80–100 % eller mer. Er den lav år etter år, må du finne ut hvorfor: bindes det
            mer og mer penger i lager og kundefordringer? Aktiveres det mye kostnader i balansen? I selskaper med mye leieavtaler
            (IFRS 16) må du trekke fra leiebetalingene for å få den reelle kontantstrømmen til eierne.</p>

            <h3>4. Balansen: tåler selskapet motgang?</h3>
            <code class="formula">Gjeldsgrad = Netto rentebærende gjeld / EBITDA</code>
            <p>Under 1–2x er normalt trygt. Over 3x krever stabile kontantstrømmer. Se også på når gjelden forfaller og om det finnes
            lånebetingelser (covenants) som kan brytes hvis resultatet faller. Mye gjeld gir <strong>finansiell giring</strong>:
            aksjonærene får både oppsiden og nedsiden forsterket.</p>

            <h3>Røde flagg i regnskapet</h3>
            <ul>
              <li><strong>«Justerte» tall</strong> der «engangskostnader» kommer hvert år.</li>
              <li><strong>Lager og kundefordringer</strong> som vokser mye raskere enn omsetningen.</li>
              <li><strong>Fri kontantstrøm</strong> som er klart lavere enn resultatet over flere år.</li>
              <li><strong>Goodwill</strong> som er stor i forhold til egenkapitalen, etter dyre oppkjøp.</li>
              <li><strong>Utbytte høyere enn fri kontantstrøm</strong>, slik at det finansieres med gjeld.</li>
              <li><strong>Økende antall aksjer</strong> (utvanning).</li>
            </ul>
            <p>Se leksjonen <a href="#lese-regnskap">Lese regnskap som investor</a> for grunnbegrepene.</p>`,
          quiz: [
            {
              q: "Omsetningen økte fra 1 000 til 1 150. 100 av omsetningen i år kommer fra et oppkjøpt selskap. Hva er den organiske veksten?",
              options: ["15 %", "5 %", "10 %", "1,5 %"],
              answer: 1,
              explain: "(1 150 − 100) / 1 000 − 1 = 5 %. Den totale veksten på 15 % er mest kjøpt.",
            },
            {
              q: "Hvorfor er ROIC et godt mål på kvalitet?",
              options: [
                "Det viser hvor mye aksjen har steget",
                "Det viser om selskapet tjener mer enn kapitalkostnaden på pengene som er investert i driften",
                "Det viser utbyttet",
                "Det er det samme som omsetningsvekst",
              ],
              answer: 1,
              explain: "Høy ROIC over tid betyr at vekst skaper verdier. Lav ROIC betyr at vekst kan ødelegge verdier.",
            },
            {
              q: "Hva er et rødt flagg?",
              options: [
                "Kontantkonvertering på 100 %",
                "Lageret vokser 15 % mens omsetningen faller",
                "Fallende gjeld",
                "Ledelsen kjøper aksjer",
              ],
              answer: 1,
              explain: "Lager som vokser mens salget faller, kan bety at varene er vanskelige å selge, og at det kommer nedskrivninger.",
            },
          ],
        },
        {
          id: "verdsettelse-i-praksis",
          title: "Steg 5–6: Verdsettelse og scenarioer",
          minutes: 11,
          widget: "aksjeverdi",
          content: `
            <h3>Steg 5: Hva betaler du?</h3>
            <p>Start med noen få nøkkeltall og sammenlign dem på to måter: med <strong>sammenlignbare selskaper</strong> og med
            <strong>selskapets egen historikk</strong>.</p>
            <div class="table-wrap"><table class="data">
              <thead><tr><th>Nøkkeltall</th><th>Formel</th><th>Når det passer</th></tr></thead>
              <tbody>
                <tr><td><strong>P/E</strong></td><td>Markedsverdi / Resultat etter skatt</td><td>Stabile, lønnsomme selskaper</td></tr>
                <tr><td><strong>EV/EBIT</strong></td><td>(Markedsverdi + Netto gjeld) / EBIT</td><td>Sammenligne selskaper med ulik gjeld</td></tr>
                <tr><td><strong>FCF-avkastning</strong></td><td>Fri kontantstrøm / Markedsverdi</td><td>Hvor mye kontanter du «får» per krone</td></tr>
                <tr><td><strong>P/B</strong></td><td>Markedsverdi / Egenkapital</td><td>Banker, forsikring, eiendom</td></tr>
              </tbody>
            </table></div>
            <code class="formula">EV (enterprise value) = Markedsverdi + Netto rentebærende gjeld</code>
            <p>Bruk EV når selskapet har mye gjeld. En aksje med P/E 7 kan være dyr hvis selskapet har mye gjeld og fallende
            resultat. Det viser eksempelet med det dårlige selskapet senere i modulen.</p>
            <div class="callout warn"><strong>Normaliser inntjeningen</strong>
              <p>Bruk et «normalt» resultat, ikke toppen eller bunnen av en syklus. I sykliske bransjer er P/E ofte lavest på toppen,
              fordi resultatet da er unormalt høyt.</p>
            </div>

            <h3>Hva priser markedet inn?</h3>
            <p>Snu spørsmålet: i stedet for å spørre «hva er aksjen verdt?», spør «hvilken vekst må til for at dagens kurs skal gi en
            rimelig avkastning?» Dette kalles <strong>omvendt DCF</strong>. Er det svaret urealistisk høyt, er aksjen dyr, uansett
            hvor godt selskapet er. Kalkulatoren under hjelper deg med dette.</p>

            <h3>Steg 6: Scenarioer i stedet for ett tall</h3>
            <p>Framtiden er usikker. Lag derfor tre scenarioer og gi dem sannsynligheter:</p>
            <ol>
              <li><strong>Pessimistisk</strong>: det som rimelig kan gå galt, går galt.</li>
              <li><strong>Normal</strong>: din beste anslag.</li>
              <li><strong>Optimistisk</strong>: det meste går bra.</li>
            </ol>
            <p>For hvert scenario anslår du resultat per aksje om noen år og hvilken P/E aksjen da fortjener. Kurs = resultat per aksje
            × P/E. Vekt scenarioene med sannsynlighetene og regn ut <strong>forventet avkastning per år</strong>. Sammenlign den med
            ditt <strong>avkastningskrav</strong> (ofte 8–10 % for aksjer).</p>
            <code class="formula">Forventet kurs = Σ (sannsynlighet × kurs i scenarioet)</code>
            <p>Se også på <strong>asymmetrien</strong>: Hvor mye kan du tape i det pessimistiske scenarioet, og hvor mye kan du tjene i
            det optimistiske? De beste investeringene har begrenset nedside og stor oppside.</p>
            <div class="callout tip"><strong>Sikkerhetsmargin</strong>
              <p>Kjøp bare hvis kursen er klart under verdien du har regnet deg fram til, for eksempel 15–30 % under. Da tåler du at
              noen av antakelsene dine er feil.</p>
            </div>
            <p>Prøv kalkulatoren. Standardtallene er normalscenarioet fra oppgaven i siste leksjon. Bytt til pessimistiske og optimistiske tall og se
            hvor mye svaret endrer seg.</p>`,
          quiz: [
            {
              q: "Markedsverdi 800, netto gjeld 1 100, EBIT 235. Hva er EV/EBIT?",
              options: ["3,4", "8,1", "4,7", "1,4"],
              answer: 1,
              explain: "EV = 800 + 1 100 = 1 900. 1 900 / 235 ≈ 8,1.",
            },
            {
              q: "Scenarioer: 25 % sannsynlighet for kurs 80, 50 % for 60, 25 % for 30. Hva er forventet kurs?",
              options: ["60", "57,5", "56,7", "70"],
              answer: 1,
              explain: "0,25 × 80 + 0,5 × 60 + 0,25 × 30 = 20 + 30 + 7,5 = 57,5.",
            },
            {
              q: "Hva er tanken bak omvendt DCF?",
              options: [
                "Å regne ut gjelden",
                "Å finne ut hvilken vekst dagens kurs forutsetter, og vurdere om den er realistisk",
                "Å regne ut utbyttet",
                "Å se på kursgrafen baklengs",
              ],
              answer: 1,
              explain: "Du starter i kursen og spør hva som må skje for at den skal gi en rimelig avkastning.",
            },
          ],
        },
        {
          id: "aksjepitch",
          title: "Steg 7–8: Risiko, konklusjon og hva man sier",
          minutes: 9,
          content: `
            <h3>Steg 7: Risiko og katalysatorer</h3>
            <p>Skriv ned de <strong>2–4 viktigste risikoene</strong>, ikke en lang liste med alt som kan skje. For hver risiko: hvor
            sannsynlig er den, og hva betyr den for verdien? Typiske risikoer er konkurranse, teknologiskifte, regulering, kunder som
            står for mye av omsetningen, gjeld, råvarepriser og ledelsen.</p>
            <p>En <strong>katalysator</strong> er en hendelse som kan få markedet til å endre syn: en kvartalsrapport, en
            kapitalmarkedsdag, en stor kontrakt, en endring i regulering, et salg av en del av virksomheten eller nye mål fra
            ledelsen.</p>

            <h3>Steg 8: Konklusjonen</h3>
            <p>Analysen skal ende i et standpunkt: <strong>kjøp, hold eller unngå</strong>, med begrunnelse. Det viktigste er
            <strong>investeringscaset</strong> i tre setninger:</p>
            <ol>
              <li>Hva markedet tror.</li>
              <li>Hva du tror, og hvorfor du har rett (<em>variant perception</em>, altså hvorfor du ser noe annet enn markedet).</li>
              <li>Hva som må skje for at du tar feil.</li>
            </ol>

            <h3>Slik presenterer du en aksje (pitch på 2 minutter)</h3>
            <p>Dette er strukturen som brukes i intervjuer, aksjekonkurranser og investeringskomiteer:</p>
            <div class="table-wrap"><table class="data">
              <thead><tr><th>#</th><th>Del</th><th>Eksempel på hva man sier</th></tr></thead>
              <tbody>
                <tr><td>1</td><td><strong>Anbefaling og kursmål</strong></td><td>«Jeg anbefaler kjøp av X med kursmål 200 kroner, som gir 25 % oppside.»</td></tr>
                <tr><td>2</td><td><strong>Hva selskapet gjør</strong></td><td>«X selger regnskapsprogramvare som abonnement til 95 000 små bedrifter i Norden.»</td></tr>
                <tr><td>3</td><td><strong>2–3 argumenter</strong></td><td>«For det første … For det andre … Markedet undervurderer …»</td></tr>
                <tr><td>4</td><td><strong>Verdsettelse</strong></td><td>«Aksjen handles til 25x neste års resultat, mot 30x for sammenlignbare selskaper, selv om veksten er høyere.»</td></tr>
                <tr><td>5</td><td><strong>Risiko</strong></td><td>«Den største risikoen er … Jeg tar feil hvis kundeavgangen stiger over 8 %.»</td></tr>
                <tr><td>6</td><td><strong>Katalysatorer</strong></td><td>«Kapitalmarkedsdagen i mars kan utløse en ny vurdering av aksjen.»</td></tr>
              </tbody>
            </table></div>

            <h3>Begreper du bør kunne bruke</h3>
            <ul>
              <li><strong>Oppside / nedside</strong>: hvor mye aksjen kan stige eller falle til kursmålet eller i scenarioene.</li>
              <li><strong>Konsensus</strong>: gjennomsnittet av analytikernes anslag. Kursen reagerer på resultater <em>mot konsensus</em>, ikke mot fjoråret.</li>
              <li><strong>Re-rating / multippelekspansjon</strong>: markedet blir villig til å betale en høyere P/E.</li>
              <li><strong>De-rating</strong>: det motsatte. Multippelen faller.</li>
              <li><strong>Priset inn</strong>: forventningen er allerede reflektert i kursen.</li>
              <li><strong>Verdifelle (value trap)</strong>: ser billig ut, men blir billigere fordi virksomheten svekkes.</li>
              <li><strong>Inntjeningsrevisjoner</strong>: analytikere justerer anslagene sine opp eller ned. Kursen følger ofte etter.</li>
            </ul>
            <div class="callout warn"><strong>Unngå dette i en pitch</strong>
              <p>Å bruke det meste av tiden på å fortelle selskapets historie. Å si «aksjen er billig» uten å si hvorfor markedet tar feil.
              Å glemme risikoen. Å ikke ha en konklusjon.</p>
            </div>`,
          quiz: [
            {
              q: "Hva bør komme først i en aksjepitch?",
              options: ["Selskapets historie", "Anbefalingen og kursmålet", "Risikoene", "Ledelsens CV"],
              answer: 1,
              explain: "Start med konklusjonen. Da vet lytteren hva resten av argumentasjonen skal støtte.",
            },
            {
              q: "Hva er «variant perception»?",
              options: [
                "At aksjen svinger mye",
                "Hvorfor ditt syn avviker fra markedets, og hvorfor du har rett",
                "At analytikerne er uenige",
                "Et teknisk mønster i kursgrafen",
              ],
              answer: 1,
              explain: "Hvis du mener det samme som markedet, er det priset inn. Avkastning utover markedet krever at du ser noe markedet ikke ser.",
            },
          ],
        },
        {
          id: "case-godt-selskap",
          title: "Eksempel 1: Et godt selskap (Nordvik Programvare)",
          minutes: 11,
          content: `
            <div class="callout"><strong>Fiktivt selskap</strong>
              <p>Selskapene i eksemplene og oppgaven er oppdiktet, men tallene er realistiske for typen selskap. Det gjør at vi kan vise
              hele analysen uten at det blir en anbefaling av en ekte aksje.</p>
            </div>
            <p><strong>Nordvik Programvare ASA</strong> selger skybasert regnskaps- og faktureringsprogramvare som abonnement til små og
            mellomstore bedrifter i Norden. Kurs: <strong>160 kr</strong>. Antall aksjer: 100 millioner.</p>

            <div class="table-wrap"><table class="data">
              <thead><tr><th>MNOK</th><th>2021</th><th>2022</th><th>2023</th><th>2024</th><th>2025</th></tr></thead>
              <tbody>
                <tr><td>Omsetning</td><td>1 200</td><td>1 420</td><td>1 680</td><td>1 960</td><td>2 280</td></tr>
                <tr><td>Vekst</td><td>–</td><td>18,3 %</td><td>18,3 %</td><td>16,7 %</td><td>16,3 %</td></tr>
                <tr><td>EBIT</td><td>216</td><td>270</td><td>336</td><td>412</td><td>502</td></tr>
                <tr><td>EBIT-margin</td><td>18 %</td><td>19 %</td><td>20 %</td><td>21 %</td><td>22 %</td></tr>
                <tr><td>Fri kontantstrøm</td><td>200</td><td>245</td><td>300</td><td>370</td><td>450</td></tr>
              </tbody>
            </table></div>
            <p>Andre opplysninger: resultat etter skatt 2025: 406 MNOK. Netto kontanter: 600 MNOK (ingen gjeld). 92 % av inntektene er
            gjentakende. Kundeavgang 5 % per år. Netto inntektsbevaring 108 % (eksisterende kunder betaler 8 % mer enn i fjor).
            Gründeren er administrerende direktør og eier 12 %. Opsjonsprogrammer utvanner rundt 1 % per år.</p>

            <h3>Steg 1–3: Virksomheten</h3>
            <p><strong>Forretningsmodell:</strong> abonnement med høy andel gjentakende inntekter. Det gir forutsigbare inntekter.</p>
            <p><strong>Konkurransefortrinn:</strong> byttekostnader. Regnskapsdata, integrasjoner mot bank og samarbeid med
            regnskapsførere gjør det tungvint å bytte. <em>Bevis i tallene:</em> lav kundeavgang (5 %), netto inntektsbevaring over
            100 % og stigende marginer.</p>
            <p><strong>Ledelse:</strong> gründer med stor eierandel, så interessene er sammenfallende med aksjonærenes. Ingen store
            oppkjøp. Minus: opsjonsutvanning på 1 % per år må trekkes fra veksten i resultat per aksje.</p>

            <h3>Steg 4: Tallene</h3>
            <ul>
              <li><strong>Vekst:</strong> 16–18 % per år, organisk. Litt avtakende, som er normalt når selskapet blir større.</li>
              <li><strong>Lønnsomhet:</strong> EBIT-marginen har steget fra 18 % til 22 %. Det tyder på stordriftsfordeler. Med ingen gjeld og lite kapital bundet er ROIC svært høy.</li>
              <li><strong>Kontanter:</strong> FCF 450 mot resultat 406 gir konvertering på 111 %. Det er typisk for abonnement der kundene betaler på forskudd.</li>
              <li><strong>Balanse:</strong> netto kontanter. Ingen finansiell risiko.</li>
            </ul>
            <p><strong>Konklusjon så langt: dette er et veldig godt selskap.</strong> Men er det en god aksje?</p>

            <h3>Steg 5: Verdsettelse</h3>
            <ul>
              <li>Markedsverdi = 160 × 100 mill. = <strong>16 000 MNOK</strong>.</li>
              <li>P/E = 16 000 / 406 = <strong>39</strong>.</li>
              <li>EV = 16 000 − 600 = 15 400. EV/EBIT = 15 400 / 502 = <strong>31</strong>.</li>
              <li>FCF-avkastning = 450 / 16 000 = <strong>2,8 %</strong>.</li>
            </ul>
            <p>Markedet betaler mye. Det priser inn at veksten og marginforbedringen fortsetter lenge.</p>

            <h3>Steg 6: Scenarioer (5 år, resultat per aksje i dag 4,06 kr)</h3>
            <div class="table-wrap"><table class="data">
              <thead><tr><th>Scenario</th><th>Sannsynlighet</th><th>Vekst i resultat/aksje</th><th>P/E i 2030</th><th>Kurs 2030</th><th>Avkastning per år</th></tr></thead>
              <tbody>
                <tr><td>Optimistisk: vokser inn i nye markeder, margin 28 %</td><td>25 %</td><td>22 %</td><td>32</td><td>351 kr</td><td>17,0 %</td></tr>
                <tr><td>Normal: veksten avtar gradvis, margin 25 %</td><td>50 %</td><td>17 %</td><td>28</td><td>249 kr</td><td>9,2 %</td></tr>
                <tr><td>Pessimistisk: KI-baserte konkurrenter presser pris</td><td>25 %</td><td>8 %</td><td>18</td><td>107 kr</td><td>−7,7 %</td></tr>
              </tbody>
            </table></div>
            <p>Forventet kurs i 2030 = 0,25 × 351 + 0,5 × 249 + 0,25 × 107 ≈ <strong>239 kr</strong>. Det gir en forventet avkastning
            på rundt <strong>8,4 % per år</strong>. Med et avkastningskrav på 9 % er aksjen verdt rundt <strong>155 kr</strong> i dag,
            omtrent det den koster.</p>

            <h3>Steg 7: Risiko og katalysatorer</h3>
            <ul>
              <li><strong>Høy multippel:</strong> ved en P/E på 39 kan bare en liten skuffelse i veksten gi stort kursfall (de-rating).</li>
              <li><strong>Teknologiskifte:</strong> KI kan automatisere regnskap og senke byttekostnadene.</li>
              <li><strong>Renter:</strong> vekstaksjer med høy multippel er følsomme for høyere renter.</li>
              <li><strong>Katalysatorer:</strong> kvartalstall for kundeavgang og netto inntektsbevaring, og eventuell lansering i et nytt land.</li>
            </ul>

            <h3>Steg 8: Konklusjon</h3>
            <div class="callout tip"><strong>HOLD: godt selskap, rimelig priset</strong>
              <p>Markedet priser Nordvik som et kvalitetsselskap som skal vokse med mellom 15 og 20 % i mange år. Jeg er enig i at selskapet er
              svært godt, men ser ikke at markedet undervurderer det. Forventet avkastning er rundt 8 % per år, litt under kravet mitt.
              Jeg vil kjøpe under ca. 130 kr (15 % sikkerhetsmargin) eller hvis veksten holder seg over 18 %. Jeg tar feil
              om selskapet hvis kundeavgangen stiger over 8 %.</p>
            </div>
            <p><strong>Lærdommen:</strong> et godt selskap er ikke automatisk et godt kjøp. Den gode analysen skiller tydelig mellom
            kvaliteten på selskapet og prisen på aksjen.</p>`,
          quiz: [
            {
              q: "Hvorfor er konklusjonen «hold» selv om Nordvik er et svært godt selskap?",
              options: [
                "Fordi selskapet har for mye gjeld",
                "Fordi det gode allerede er priset inn, så forventet avkastning er omtrent lik avkastningskravet",
                "Fordi veksten er negativ",
                "Fordi det ikke betaler utbytte",
              ],
              answer: 1,
              explain: "Med P/E 39 betaler du for mange år med sterk vekst. Forventet avkastning er rundt 8 % per år, så aksjen er rimelig, ikke billig.",
            },
            {
              q: "Hva er det beste beviset for byttekostnader hos Nordvik?",
              options: ["Høy P/E", "Lav kundeavgang og netto inntektsbevaring over 100 %", "Kontanter i banken", "Gründeren eier aksjer"],
              answer: 1,
              explain: "At få kunder slutter, og at de som blir betaler mer år for år, viser at det er vanskelig å bytte.",
            },
          ],
        },
        {
          id: "case-darlig-selskap",
          title: "Eksempel 2: En verdifelle (Fjordhuset)",
          minutes: 11,
          content: `
            <p><strong>Fjordhuset ASA</strong> (fiktivt) er en butikkjede for interiør og hjem med 180 butikker i Norge og Sverige.
            Kurs: <strong>16 kr</strong>. Antall aksjer: 50 millioner. Utbytte: 1,50 kr per aksje.</p>

            <div class="table-wrap"><table class="data">
              <thead><tr><th>MNOK</th><th>2021</th><th>2022</th><th>2023</th><th>2024</th><th>2025</th></tr></thead>
              <tbody>
                <tr><td>Omsetning</td><td>5 200</td><td>5 350</td><td>5 100</td><td>4 850</td><td>4 700</td></tr>
                <tr><td>Vekst</td><td>–</td><td>2,9 %</td><td>−4,7 %</td><td>−4,9 %</td><td>−3,1 %</td></tr>
                <tr><td>EBIT</td><td>520</td><td>480</td><td>360</td><td>290</td><td>235</td></tr>
                <tr><td>EBIT-margin</td><td>10,0 %</td><td>9,0 %</td><td>7,1 %</td><td>6,0 %</td><td>5,0 %</td></tr>
                <tr><td>«Engangskostnader»</td><td>–</td><td>60</td><td>75</td><td>80</td><td>95</td></tr>
              </tbody>
            </table></div>
            <p>Andre opplysninger for 2025: netto renter 95 MNOK. Resultat etter skatt 109 MNOK. Selskapet rapporterer «justert EBIT»
            på 330 (uten engangskostnadene). Kontantstrøm fra drift 420, leiebetalinger (IFRS 16) 230, investeringer 150. Netto
            rentebærende gjeld (uten leieforpliktelser) 1 100 MNOK, opp fra 700 i 2023. EBITDA uten IFRS 16-effekt: 375. Lånebetingelse:
            gjeld/EBITDA under 3,5x. Sammenlignbare butikker har solgt 6 % mindre enn i fjor. Lageret har økt 15 %. Goodwill
            1 500 MNOK mot egenkapital 1 300. Finansdirektøren sluttet i høst, og to styremedlemmer har solgt aksjer.</p>

            <h3>Den dårlige analysen</h3>
            <div class="callout warn"><strong>«Kjøp – billig utbyttemaskin!»</strong>
              <p>«Fjordhuset handles til P/E 4,4 på justert resultat og gir 9,4 % i utbytte. Aksjen har falt 60 % på tre år, så nedsiden må
              være begrenset. Merkevaren er kjent, og når renten faller, vil folk handle igjen.»</p>
            </div>
            <p>Hva er galt? Analysen bruker ledelsens «justerte» tall, ser bort fra gjelden, antar at et kursfall gjør aksjen billig, og
            stoler på at utbyttet fortsetter uten å sjekke kontantstrømmen. Den sier heller ingenting om hvorfor salget faller.</p>

            <h3>Den gode analysen, steg for steg</h3>
            <p><strong>Steg 1–3: Virksomheten.</strong> Fysiske butikker med høye faste kostnader (husleie, ansatte), altså stor
            operasjonell giring. Konkurrerer med netthandel og lavpriskjeder. Ingen tydelig vollgrav: kundene kan lett handle andre
            steder. Ledelsen kaller kostnader «engangs» fire år på rad, og innsidesalg og en finansdirektør som slutter er røde flagg.</p>

            <p><strong>Steg 4: Tallene.</strong></p>
            <ul>
              <li><strong>Vekst:</strong> omsetningen faller, og sammenlignbare butikker faller enda mer (−6 %). Nye butikker skjuler svakheten.</li>
              <li><strong>Lønnsomhet:</strong> EBIT-marginen er halvert fra 10 % til 5 %. Operasjonell giring virker nå mot selskapet.</li>
              <li><strong>Justerte tall:</strong> kostnader som kommer hvert år, er ikke engangskostnader. Bruk rapportert EBIT på 235, ikke 330.</li>
              <li><strong>Kontanter:</strong> 420 − 230 (leie) − 150 (investeringer) = <strong>40 MNOK</strong> i fri kontantstrøm til eierne. Utbyttet koster 1,50 × 50 mill. = 75 MNOK. <strong>Utbyttet betales med lånte penger.</strong></li>
              <li><strong>Balanse:</strong> gjeld/EBITDA = 1 100 / 375 = <strong>2,9x</strong>, nær lånebetingelsen på 3,5x. Faller EBITDA med 15 %, brytes den. Goodwill er større enn egenkapitalen, så en nedskrivning kan gi negativ bokført egenkapital.</li>
              <li><strong>Lager +15 %</strong> mens salget faller, gir risiko for salg med rabatt og nedskrivninger.</li>
            </ul>

            <p><strong>Steg 5: Verdsettelse, riktig regnet.</strong></p>
            <ul>
              <li>Markedsverdi = 16 × 50 mill. = 800 MNOK. P/E på <em>rapportert</em> resultat = 800 / 109 = <strong>7,3</strong> (ikke 4,4).</li>
              <li>EV = 800 + 1 100 = 1 900. EV/EBIT = 1 900 / 235 = <strong>8,1</strong>. For et selskap med fallende resultat er det ikke billig.</li>
              <li>Utbytteavkastningen på 9,4 % er et varsel, ikke en fordel: markedet tror ikke at utbyttet vil vare.</li>
            </ul>

            <p><strong>Steg 6: Scenarioer (2 år).</strong> Verdien av egenkapitalen = EBIT × EV/EBIT − netto gjeld.</p>
            <div class="table-wrap"><table class="data">
              <thead><tr><th>Scenario</th><th>Sannsynlighet</th><th>EBIT</th><th>EV/EBIT</th><th>Netto gjeld</th><th>Verdi per aksje</th></tr></thead>
              <tbody>
                <tr><td>Pessimistisk: lånebetingelsen brytes, emisjon</td><td>35 %</td><td>150</td><td>6</td><td>1 250</td><td>≈ 0 kr</td></tr>
                <tr><td>Normal: fortsatt svak nedgang, utbytte kuttes</td><td>45 %</td><td>210</td><td>7</td><td>1 150</td><td>6,4 kr</td></tr>
                <tr><td>Optimistisk: vellykket snuoperasjon</td><td>20 %</td><td>340</td><td>8</td><td>950</td><td>35,4 kr</td></tr>
              </tbody>
            </table></div>
            <p>Forventet verdi ≈ 0,35 × 0 + 0,45 × 6,4 + 0,2 × 35,4 ≈ <strong>10 kr</strong>, godt under kursen på 16 kr, selv om du
            legger til et redusert utbytte. Legg merke til at det finnes en reell oppside: med en vellykket snuoperasjon kan aksjen
            mer enn dobles. Gjelden gjør at små endringer i EBIT gir store utslag i verdien av egenkapitalen (finansiell giring). Men
            sannsynligheten for den dårlige utviklingen er større.</p>

            <p><strong>Steg 7–8: Konklusjon.</strong></p>
            <div class="callout warn"><strong>UNNGÅ: verdifelle</strong>
              <p>Markedet priser Fjordhuset som billig fordi det ser på justert resultat og utbytte. Jeg mener resultatet fortsetter å
              falle, at utbyttet må kuttes fordi det betales med gjeld, og at gjelden kan tvinge fram en emisjon. Jeg tar feil hvis
              sammenlignbare butikker igjen vokser, lageret og gjelden går ned, og marginen stabiliserer seg over 6 %.</p>
            </div>

            <h3>Dårlig og god analyse side om side</h3>
            <div class="verdict">
              <div class="bad"><h4>❌ Dårlig analyse</h4>
                <ul>
                  <li>Bruker ledelsens justerte tall</li>
                  <li>Ser på P/E og ignorerer gjelden</li>
                  <li>«Har falt mye, må være billig»</li>
                  <li>Ser på utbyttet, ikke kontantstrømmen</li>
                  <li>Ett scenario: alt ordner seg</li>
                  <li>Ingen plan for når man tar feil</li>
                </ul>
              </div>
              <div class="good"><h4>✅ God analyse</h4>
                <ul>
                  <li>Bruker rapporterte tall og sjekker «engangskostnader»</li>
                  <li>Bruker EV og gjeld/EBITDA</li>
                  <li>Spør hvorfor kursen har falt</li>
                  <li>Sjekker at utbyttet dekkes av fri kontantstrøm</li>
                  <li>Flere scenarioer med sannsynligheter</li>
                  <li>Sier hva som må skje for å endre syn</li>
                </ul>
              </div>
            </div>`,
          quiz: [
            {
              q: "Hvorfor er utbyttet til Fjordhuset et varsel og ikke en fordel?",
              options: [
                "Fordi det er for lavt",
                "Fordi fri kontantstrøm (40) er lavere enn utbyttet (75), så det betales med lånte penger",
                "Fordi utbytte er skattefritt",
                "Fordi aksjen har steget",
              ],
              answer: 1,
              explain: "Et utbytte som ikke dekkes av fri kontantstrøm, øker gjelden og er sjelden bærekraftig.",
            },
            {
              q: "Fjordhuset rapporterer «engangskostnader» fire år på rad. Hva bør du gjøre?",
              options: [
                "Se bort fra dem, slik ledelsen gjør",
                "Behandle dem som vanlige kostnader og bruke rapportert resultat",
                "Legge dem til omsetningen",
                "Selge aksjen short umiddelbart",
              ],
              answer: 1,
              explain: "Kostnader som kommer hvert år, er en del av driften. Å se bort fra dem gjør selskapet kunstig billig.",
            },
          ],
        },
        {
          id: "oppgave-aksjeanalyse",
          title: "Oppgave: Analyser Brattli Industri (med fasit)",
          minutes: 25,
          content: `
            <p>Nå er det din tur. Gå gjennom de 8 stegene for <strong>Brattli Industri ASA</strong> (fiktivt). Skriv svarene dine på
            papir eller i et dokument <em>før</em> du åpner fasiten under hver deloppgave. Bruk kalkulatoren i leksjonen
            <a href="#verdsettelse-i-praksis">Verdsettelse og scenarioer</a> på steg 6.</p>

            <h3>Opplysninger om selskapet</h3>
            <p>Brattli Industri produserer pumper og ventiler. 40 % av salget går til havbruk og 60 % til industri og vann og avløp.
            Selskapet er markedsleder i Norden på pumper til havbruk. Service og reservedeler (ettermarkedet) utgjør 35 % av
            omsetningen og har høyere margin enn nysalg. Ny administrerende direktør fra 2024. Ledelse og styre eier til sammen 8 %.
            Havbrukskundene har redusert investeringene sine i 2025. I 2025 kjøpte Brattli et svensk ventilselskap for 400 MNOK,
            finansiert med lån. Det bidro med 120 MNOK i omsetning i 2025.</p>

            <div class="table-wrap"><table class="data">
              <thead><tr><th>MNOK</th><th>2022</th><th>2023</th><th>2024</th><th>2025</th></tr></thead>
              <tbody>
                <tr><td>Omsetning</td><td>2 400</td><td>2 650</td><td>2 900</td><td>3 150</td></tr>
                <tr><td>EBITDA</td><td>344</td><td>390</td><td>438</td><td>462</td></tr>
                <tr><td>Avskrivninger</td><td>80</td><td>85</td><td>90</td><td>100</td></tr>
                <tr><td>EBIT</td><td>264</td><td>305</td><td>348</td><td>362</td></tr>
                <tr><td>Netto finans</td><td>−20</td><td>−22</td><td>−25</td><td>−38</td></tr>
                <tr><td>Resultat etter skatt (22 %)</td><td>190</td><td>221</td><td>252</td><td>253</td></tr>
                <tr><td>Kontantstrøm fra drift</td><td>300</td><td>310</td><td>330</td><td>300</td></tr>
                <tr><td>Investeringer (capex)</td><td>90</td><td>100</td><td>110</td><td>120</td></tr>
                <tr><td>Ordrereserve ved årsslutt</td><td>–</td><td>–</td><td>1 600</td><td>1 450</td></tr>
              </tbody>
            </table></div>
            <p><strong>Balanse 2025:</strong> egenkapital 1 800 MNOK, netto rentebærende gjeld 650 MNOK (300 i 2024).
            <strong>Aksjen:</strong> 80 millioner aksjer, kurs 52 kr, utbytte for 2025 1,60 kr per aksje.
            <strong>Sammenlignbare selskaper:</strong> P/E 15–18, EV/EBIT 12–14. Bruk et avkastningskrav på 9 %.</p>

            <div class="task"><strong>Steg 1–3: Virksomheten, konkurransefortrinn og ledelse</strong>
              <p>Forklar i to setninger hvordan Brattli tjener penger. Hva kan være konkurransefortrinnet, og hva er positivt og negativt
              med ledelse og kapitalallokering?</p>
            </div>
            <details class="fasit"><summary>Vis fasit for steg 1–3</summary>
              <p><strong>Forretningsmodell:</strong> Brattli selger pumper og ventiler til havbruk og industri, og tjener deretter
              penger på service og reservedeler gjennom hele levetiden til utstyret. Nysalg er syklisk (avhenger av kundenes
              investeringer), mens ettermarkedet er stabilt.</p>
              <p><strong>Konkurransefortrinn:</strong> markedsleder i en nisje, en stor installert base som gir ettermarkedsinntekter
              (35 %), og kunder som er avhengige av driftssikkerhet (en pumpe som stopper i et oppdrett er dyrt). Bevis: stabil
              EBIT-margin på 11–12 %.</p>
              <p><strong>Ledelse:</strong> + ledelse og styre eier 8 %, så interessene er sammenfallende med aksjonærenes. − Ny
              administrerende direktør uten historikk i selskapet. − Første store oppkjøp er lånefinansiert. Det må følges med på om
              det skaper verdier.</p>
              <p><strong>Syklikalitet:</strong> 40 % havbruk gjør selskapet følsomt for investeringene i havbruksnæringen.</p>
            </details>

            <div class="task"><strong>Steg 4a: Vekst</strong>
              <p>Regn ut total vekst og organisk vekst i 2025. Hva sier ordrereserven?</p>
            </div>
            <details class="fasit"><summary>Vis fasit for steg 4a</summary>
              <p><strong>Total vekst 2025:</strong> 3 150 / 2 900 − 1 = <strong>8,6 %</strong>.</p>
              <p><strong>Organisk vekst:</strong> (3 150 − 120) / 2 900 − 1 = <strong>4,5 %</strong>. Mer enn halvparten av veksten er
              kjøpt.</p>
              <p><strong>Trend:</strong> veksten har avtatt fra 10,4 % (2023) og 9,4 % (2024) til 4,5 % organisk.</p>
              <p><strong>Ordrereserve:</strong> 1 450 / 1 600 − 1 = <strong>−9,4 %</strong>. Det tyder på at nysalget vil være svakt i
              2026. Det er et viktig varsel som totalveksten skjuler.</p>
            </details>

            <div class="task"><strong>Steg 4b: Lønnsomhet</strong>
              <p>Regn ut EBIT-marginen for hvert år, ROE og ROIC for 2025. Hva forteller utviklingen?</p>
            </div>
            <details class="fasit"><summary>Vis fasit for steg 4b</summary>
              <p><strong>EBIT-margin:</strong> 11,0 % → 11,5 % → 12,0 % → <strong>11,5 %</strong>. Marginen falt i 2025 etter å ha
              steget i flere år. Mulige årsaker: lavere salg til havbruk og at det oppkjøpte selskapet har lavere margin.</p>
              <p><strong>ROE:</strong> 253 / 1 800 = <strong>14,0 %</strong>.</p>
              <p><strong>ROIC:</strong> 362 × 0,78 / (1 800 + 650) = 282 / 2 450 = <strong>11,5 %</strong>. Det er over en kapitalkostnad på
              rundt 9 %, så selskapet skaper verdier, men ikke med god margin.</p>
            </details>

            <div class="task"><strong>Steg 4c: Kontantstrøm</strong>
              <p>Regn ut fri kontantstrøm og kontantkonvertering (FCF / resultat) for hvert år. Dekker kontantstrømmen utbyttet og
              oppkjøpet?</p>
            </div>
            <details class="fasit"><summary>Vis fasit for steg 4c</summary>
              <p><strong>FCF:</strong> 210 → 210 → 220 → <strong>180</strong>.</p>
              <p><strong>Konvertering:</strong> 110 % → 95 % → 87 % → <strong>71 %</strong>. Fallende i tre år. Det betyr at stadig mer
              penger bindes i driften, sannsynligvis i lager og kundefordringer. Dette må undersøkes i årsrapporten.</p>
              <p><strong>Utbytte:</strong> 1,60 × 80 mill. = 128 MNOK. Dekkes av FCF på 180. Men 180 − 128 = 52 MNOK er langt fra nok til
              oppkjøpet på 400. Derfor økte gjelden med 350.</p>
            </details>

            <div class="task"><strong>Steg 4d: Balanse</strong>
              <p>Regn ut netto gjeld/EBITDA for 2024 og 2025. Er gjelden et problem?</p>
            </div>
            <details class="fasit"><summary>Vis fasit for steg 4d</summary>
              <p><strong>2024:</strong> 300 / 438 = <strong>0,7x</strong>. <strong>2025:</strong> 650 / 462 = <strong>1,4x</strong>.</p>
              <p>Gjelden er fortsatt moderat og ikke et problem i seg selv. Men den har doblet seg, og rentekostnadene har økt (netto
              finans fra −25 til −38). Nye lånefinansierte oppkjøp vil gjøre selskapet mer sårbart i en nedgang.</p>
            </details>

            <div class="task"><strong>Steg 5: Verdsettelse</strong>
              <p>Regn ut markedsverdi, resultat per aksje, P/E, EV, EV/EBIT, FCF-avkastning og utbytteavkastning. Sammenlign med
              sammenlignbare selskaper.</p>
            </div>
            <details class="fasit"><summary>Vis fasit for steg 5</summary>
              <div class="table-wrap"><table class="data">
                <thead><tr><th>Nøkkeltall</th><th>Utregning</th><th>Svar</th></tr></thead>
                <tbody>
                  <tr><td>Markedsverdi</td><td>52 × 80 mill.</td><td>4 160 MNOK</td></tr>
                  <tr><td>Resultat per aksje</td><td>253 / 80</td><td>3,16 kr</td></tr>
                  <tr><td>P/E</td><td>52 / 3,16</td><td>16,5</td></tr>
                  <tr><td>EV</td><td>4 160 + 650</td><td>4 810 MNOK</td></tr>
                  <tr><td>EV/EBIT</td><td>4 810 / 362</td><td>13,3</td></tr>
                  <tr><td>EV/EBITDA</td><td>4 810 / 462</td><td>10,4</td></tr>
                  <tr><td>FCF-avkastning</td><td>180 / 4 160</td><td>4,3 %</td></tr>
                  <tr><td>Utbytteavkastning</td><td>1,60 / 52</td><td>3,1 %</td></tr>
                </tbody>
              </table></div>
              <p><strong>Vurdering:</strong> P/E 16,5 og EV/EBIT 13,3 ligger midt i intervallet for sammenlignbare selskaper. Aksjen er
              altså priset som et gjennomsnittlig selskap, selv om veksten avtar og ordrereserven faller. Den er ikke billig.</p>
            </details>

            <div class="task"><strong>Steg 6: Scenarioer (3 år)</strong>
              <p>Lag tre scenarioer for 2028. Bruk gjerne disse antakelsene, eller lag dine egne:
              optimistisk (25 %): resultat per aksje vokser 12 % per år, P/E 18 ·
              normal (50 %): 7 % per år, P/E 16 ·
              pessimistisk (25 %): faller 5 % per år, P/E 12.
              Regn ut forventet kurs og forventet årlig avkastning. Anta utbytte på 1,70, 1,80 og 1,90 kr.</p>
            </div>
            <details class="fasit"><summary>Vis fasit for steg 6</summary>
              <div class="table-wrap"><table class="data">
                <thead><tr><th>Scenario</th><th>Resultat/aksje 2028</th><th>× P/E</th><th>Kurs 2028</th></tr></thead>
                <tbody>
                  <tr><td>Optimistisk (25 %)</td><td>3,16 × 1,12³ = 4,44</td><td>18</td><td>79,9 kr</td></tr>
                  <tr><td>Normal (50 %)</td><td>3,16 × 1,07³ = 3,87</td><td>16</td><td>61,9 kr</td></tr>
                  <tr><td>Pessimistisk (25 %)</td><td>3,16 × 0,95³ = 2,71</td><td>12</td><td>32,5 kr</td></tr>
                </tbody>
              </table></div>
              <p><strong>Forventet kurs 2028:</strong> 0,25 × 79,9 + 0,5 × 61,9 + 0,25 × 32,5 ≈ <strong>59,1 kr</strong>.</p>
              <p><strong>Med utbytte</strong> (1,70 + 1,80 + 1,90 = 5,40): totalt ≈ 64,5 kr for en aksje som koster 52 kr.
              Forventet avkastning ≈ (64,5 / 52)^(1/3) − 1 ≈ <strong>7,4 % per år</strong>. (Kalkulatoren regner med internrente og tar
              hensyn til at utbyttet kommer underveis. Da blir svaret 7,6 %. Forskjellen spiller ingen rolle for konklusjonen.)</p>
              <p><strong>Verdi i dag</strong> ved 9 % avkastningskrav (nåverdien av utbyttene og forventet kurs) ≈ <strong>50 kr</strong>.</p>
              <p><strong>Asymmetri:</strong> oppside til 80 kr (+54 %) og nedside til 32,5 kr (−38 %). Ganske symmetrisk, altså
              ingen tydelig skjevhet i din favør.</p>
            </details>

            <div class="task"><strong>Steg 7: Risiko og katalysatorer</strong>
              <p>Hva er de 2–4 viktigste risikoene, og hva kan få markedet til å endre syn på aksjen?</p>
            </div>
            <details class="fasit"><summary>Vis fasit for steg 7</summary>
              <ul>
                <li><strong>Havbrukssyklusen:</strong> lavere investeringer hos kundene. Ordrereserven er allerede ned 9 %.</li>
                <li><strong>Oppkjøpet:</strong> integrasjonsrisiko og lavere margin. Mer lånefinansierte oppkjøp vil øke risikoen.</li>
                <li><strong>Arbeidskapital:</strong> fallende kontantkonvertering kan bety lager som må selges med rabatt.</li>
                <li><strong>Ny ledelse:</strong> strategien kan endres.</li>
              </ul>
              <p><strong>Katalysatorer:</strong> ordreinngangen i neste kvartalsrapport, kapitalmarkedsdag med mål for det nye
              selskapet, og signaler om at havbruksinvesteringene tar seg opp igjen.</p>
            </details>

            <div class="task"><strong>Steg 8: Konklusjon</strong>
              <p>Kjøp, hold eller unngå? Skriv investeringscaset i tre setninger, og si hva som får deg til å ombestemme deg.</p>
            </div>
            <details class="fasit"><summary>Vis fasit for steg 8</summary>
              <div class="callout"><strong>HOLD / NØYTRAL: solid selskap, ingen sikkerhetsmargin</strong>
                <p>Markedet priser Brattli som et gjennomsnittlig industriselskap (P/E 16,5), på linje med sammenlignbare selskaper. Jeg mener
                selskapet er solid med et stabilt ettermarked, men at den organiske veksten på 4,5 %, fallende ordrereserve og svakere
                kontantkonvertering ikke er godt nok reflektert. Forventet avkastning er rundt 7 % per år, under kravet på 9 %. Jeg vil
                vurdere kjøp under ca. 43 kr (15 % under verdien på 50 kr), eller hvis ordreinngangen snur og den organiske veksten
                kommer over 6 %.</p>
              </div>
              <p><strong>Vurder svaret ditt:</strong> fikk du med at mesteparten av veksten var kjøpt, at ordrereserven faller, og at
              kontantkonverteringen synker? Det er disse tre funnene som skiller en god analyse fra en overfladisk en. En overfladisk
              analyse ville sett «8,6 % vekst, P/E 16,5, 3 % utbytte, markedsleder» og konkludert med kjøp.</p>
              <p>Det finnes ikke ett riktig svar. Har du andre antakelser og kommer til en annen konklusjon, er det greit, så lenge du
              begrunner antakelsene og regner riktig.</p>
            </details>`,
          quiz: [
            {
              q: "Hva var det viktigste funnet i vekstanalysen av Brattli?",
              options: [
                "At veksten var 8,6 %",
                "At den organiske veksten bare var 4,5 % og ordrereserven falt",
                "At selskapet betaler utbytte",
                "At aksjen har lav P/E",
              ],
              answer: 1,
              explain: "Mer enn halvparten av veksten var kjøpt, og den fallende ordrereserven tyder på svakere salg fremover.",
            },
            {
              q: "Forventet avkastning er 7,4 % per år og avkastningskravet er 9 %. Hva tilsier det?",
              options: ["Kjøp", "At aksjen er litt dyr i forhold til kravet ditt, så hold eller vent på lavere kurs", "Selg alt", "At kravet er feil"],
              answer: 1,
              explain: "Når forventet avkastning er under kravet, gir dagens kurs ingen sikkerhetsmargin.",
            },
          ],
        },
        {
          id: "oppgave-borregaard",
          title: "Oppgave 2: Analyser Borregaard (ekte aksje på Oslo Børs)",
          minutes: 35,
          content: `
            <p>Nå skal du analysere et ekte selskap: <strong>Borregaard ASA</strong> (ticker BRG på Oslo Børs). Alle tallene er hentet fra
            <a href="https://www.borregaard.com/hubfs/Media/Investors/2025%20Annual%20Report.pdf" target="_blank" rel="noopener">Borregaards årsrapport for 2025</a>
            (særlig «Historical key figures» på side 218 og styrets beretning).</p>
            <div class="callout warn"><strong>Analysetidspunkt: 31. desember 2025, kurs 199,40 kr</strong>
              <p>Du analyserer aksjen slik en investor kunne gjort ved årsskiftet, med den informasjonen som da var kjent. Nederst kan
              du se hva som faktisk skjedde i 2026, og sammenligne med vurderingen din. Dette er en øvelse og ikke en anbefaling om å kjøpe
              eller selge aksjen.</p>
            </div>

            <h3>Om selskapet</h3>
            <p>Borregaard driver et av verdens mest avanserte bioraffinerier i Sarpsborg, og har i tillegg fabrikker i flere andre land. Selskapet
            bruker tømmer som råstoff og lager produkter som erstatter oljebaserte kjemikalier. Det har tre forretningsområder:</p>
            <div class="table-wrap"><table class="data">
              <thead><tr><th>Forretningsområde</th><th>Produkter</th><th>Driftsinntekter 2025</th><th>EBITDA 2025</th></tr></thead>
              <tbody>
                <tr><td><strong>BioSolutions</strong></td><td>Ligninbaserte biopolymerer (brukes blant annet i landbruk, dyrefôr og byggeprodukter) og biovanillin</td><td>4&nbsp;396&nbsp;(4&nbsp;241)</td><td>1&nbsp;209&nbsp;(1&nbsp;104)</td></tr>
                <tr><td><strong>BioMaterials</strong></td><td>Spesialcellulose (blant annet til mat, farmasi, personlig pleie, bioplast og byggeindustrien) og cellulosefibriller</td><td>2&nbsp;691&nbsp;(2&nbsp;622)</td><td>495&nbsp;(434)</td></tr>
                <tr><td><strong>Fine Chemicals</strong></td><td>Bioetanol og finkjemiske mellomprodukter</td><td>670&nbsp;(799)</td><td>174&nbsp;(336)</td></tr>
              </tbody>
            </table></div>
            <p class="small muted">MNOK. Tall i parentes er for 2024.</p>

            <h3>Nøkkeltall 2021–2025</h3>
            <div class="table-wrap"><table class="data">
              <thead><tr><th>MNOK</th><th>2021</th><th>2022</th><th>2023</th><th>2024</th><th>2025</th></tr></thead>
              <tbody>
                <tr><td>Driftsinntekter</td><td>5&nbsp;805</td><td>6&nbsp;881</td><td>7&nbsp;132</td><td>7&nbsp;617</td><td>7&nbsp;713</td></tr>
                <tr><td>EBITDA</td><td>1&nbsp;372</td><td>1&nbsp;643</td><td>1&nbsp;781</td><td>1&nbsp;874</td><td>1&nbsp;878</td></tr>
                <tr><td>EBITDA-margin</td><td>23,6&nbsp;%</td><td>23,9&nbsp;%</td><td>25,0&nbsp;%</td><td>24,6&nbsp;%</td><td>24,3&nbsp;%</td></tr>
                <tr><td>Av- og nedskrivninger</td><td>−420</td><td>−449</td><td>−490</td><td>−561</td><td>−591</td></tr>
                <tr><td>Andre inntekter og kostnader</td><td>–</td><td>−8</td><td>–</td><td>−30</td><td>–</td></tr>
                <tr><td>Driftsresultat</td><td>952</td><td>1&nbsp;186</td><td>1&nbsp;291</td><td>1&nbsp;283</td><td>1&nbsp;287</td></tr>
                <tr><td>Resultat før skatt</td><td>873</td><td>1&nbsp;118</td><td>1&nbsp;124</td><td>1&nbsp;079</td><td>864</td></tr>
                <tr><td>Årsresultat</td><td>660</td><td>851</td><td>856</td><td>829</td><td>600</td></tr>
                <tr><td>Resultat per aksje (kr)</td><td>6,94</td><td>8,92</td><td>8,71</td><td>8,25</td><td>6,22</td></tr>
                <tr><td>Kontantstrøm fra drift</td><td>1&nbsp;431</td><td>735</td><td>1&nbsp;563</td><td>1&nbsp;068</td><td>1&nbsp;356</td></tr>
                <tr><td>Netto rentebærende gjeld</td><td>1&nbsp;417</td><td>1&nbsp;836</td><td>1&nbsp;791</td><td>2&nbsp;240</td><td>2&nbsp;090</td></tr>
                <tr><td>Gjeld / EBITDA</td><td>1,03</td><td>1,12</td><td>1,01</td><td>1,20</td><td>1,11</td></tr>
                <tr><td>Avkastning på sysselsatt kapital (ROCE, før skatt)</td><td>16,1&nbsp;%</td><td>18,1&nbsp;%</td><td>18,3&nbsp;%</td><td>17,1&nbsp;%</td><td>15,7&nbsp;%</td></tr>
                <tr><td>Ordinært utbytte for året (kr)</td><td>2,75*</td><td>3,25</td><td>3,75</td><td>4,25</td><td>4,75</td></tr>
                <tr><td>Aksjekurs 31.12&nbsp;(kr)</td><td>222,00</td><td>152,00</td><td>171,40</td><td>182,40</td><td>199,40</td></tr>
              </tbody>
            </table></div>
            <p class="small muted">* I tillegg et ekstraordinært utbytte på 2,25 kr for 2021. Av- og nedskrivninger er summen av «depreciation and write-down» og
            «amortisation intangible assets».</p>

            <h3>Annen informasjon fra årsrapporten for 2025</h3>
            <ul>
              <li><strong>Nedskrivninger:</strong> netto finansposter (−423 MNOK) inkluderer nedskrivning av investeringer i oppstartsselskaper på
              245 MNOK, hvorav 225 MNOK gjelder Alginor. Uten disse var resultatet per aksje 8,67 kr og skattesatsen 24 % (rapportert 31 %). Nedskrivningene hadde ingen kontanteffekt i 2025.</li>
              <li><strong>Investeringer:</strong> 925 MNOK, hvorav 576 er vedlikeholdsinvesteringer og 349 er ekspansjonsinvesteringer (inkludert
              oppstartsselskaper). Kontantstrømoppstillingen viser investeringer i varige driftsmidler og immaterielle eiendeler på 793 MNOK.</li>
              <li><strong>Kapasitetsutvidelse:</strong> to investeringer på til sammen om lag 800 MNOK i Sarpsborg skal øke kapasiteten med 5–10 %. Produksjonen
              skal øke gradvis fra 2. kvartal 2027.</li>
              <li><strong>Aksjen:</strong> 100 millioner aksjer (99,7 millioner utenom egne aksjer). Markedsverdi 19 886 MNOK. Egenkapitalandel 60,8 %.</li>
              <li><strong>Finansielle mål:</strong> ROCE over 15 % før skatt. Internrente over 15 % før skatt på ekspansjonsinvesteringer.</li>
              <li><strong>Ledelse:</strong> ny administrerende direktør (Tom Erik Foss-Jacobsen) fra 1. august 2025, etter at Per A. Sørlie gikk av etter 26 år. Finanstilsynet har
              gjennomgått hvordan Borregaard har verdsatt investeringen i Alginor.</li>
              <li><strong>Antidumping:</strong> i august 2025 ba en amerikansk konkurrent og fagforening om antidumpingtoll på spesialcellulose fra Norge.
              Borregaard bestrider dette. Foreløpig avgjørelse var ventet i slutten av mai 2026 og endelig avgjørelse mot slutten av 2026. Eventuell toll kan gjelde 90 dager tilbake i tid.</li>
              <li><strong>Utsikter 2026:</strong> salgsvolum i BioSolutions ventes å bli rundt 340 000 tonn. I BioMaterials ventes 155–160 000 tonn og 3–4 % lavere snittpris. Prisene på bioetanol
              ventes å holde seg på 2025-nivå. Tømmerkostnadene ventes å bli om lag 15 % lavere i første halvår 2026. Europeiske kunder i byggesegmentet møter konkurranse fra Kina.</li>
              <li><strong>Risiko selskapet selv nevner:</strong> valuta (mest USD og EUR, delvis sikret), priser på energi, tømmer og andre råvarer, tilgang på ligninråstoff, og
              usikkerhet knyttet til toll og konflikter.</li>
            </ul>
            <p>Bruk et avkastningskrav på <strong>9 %</strong>. Gå gjennom de 8 stegene og skriv svarene dine før du åpner fasiten.</p>

            <div class="task"><strong>Steg 1–3: Virksomheten, konkurransefortrinn og ledelse</strong>
              <p>Hvordan tjener Borregaard penger? Hva kan være konkurransefortrinnet, og hvilke tall støtter det? Hva er positivt og negativt med
              ledelse og kapitalallokering?</p>
            </div>
            <details class="fasit"><summary>Vis fasit for steg 1–3</summary>
              <p><strong>Forretningsmodell:</strong> Borregaard kjøper tømmer og utnytter alle hovedkomponentene i veden (cellulose, lignin og sukker) til
              spesialiserte produkter som selges globalt til industrikunder. Inntektene kommer fra volum × pris, og strategien er å flytte salget mot
              stadig mer spesialiserte produkter med høyere pris.</p>
              <p><strong>Konkurransefortrinn:</strong> et integrert bioraffineri som er svært vanskelig og dyrt å kopiere, få konkurrenter innen ligninprodukter,
              og kunder i regulerte markeder (mat, farmasi, dyrefôr) som må godkjenne produktene før de kan bytte leverandør. Bevis i tallene: EBITDA-margin
              stabilt rundt 24–25 % og ROCE over 15 % i alle de fem årene.</p>
              <p><strong>BioSolutions er motoren:</strong> 1 209 av 1 878 MNOK, altså 64 % av EBITDA, med en margin på 27,5 %.</p>
              <p><strong>Ledelse og kapitalallokering:</strong></p>
              <ul>
                <li>+ Tydelige finansielle mål (ROCE og avkastningskrav på investeringer), som de i stor grad har levert på.</li>
                <li>+ Utbyttet har økt hvert år, fra 2,75 til 4,75 kr.</li>
                <li>− Nedskrivninger på 245 MNOK (om lag 2,50 kr per aksje) på oppstartsselskaper viser at ikke alle investeringer lykkes.</li>
                <li>− Ny toppsjef etter 26 år med samme leder. Han kommer innenfra, men strategien kan likevel endres.</li>
                <li>− Finanstilsynets gjennomgang av hvordan Alginor er verdsatt, er et lite varsel om at regnskapsvurderingene bør følges med på.</li>
              </ul>
            </details>

            <div class="task"><strong>Steg 4a: Vekst</strong>
              <p>Regn ut den årlige veksten i driftsinntekter og EBITDA, og den gjennomsnittlige årlige veksten 2021–2025. Hva ser du?</p>
            </div>
            <details class="fasit"><summary>Vis fasit for steg 4a</summary>
              <div class="table-wrap"><table class="data">
                <thead><tr><th></th><th>2022</th><th>2023</th><th>2024</th><th>2025</th></tr></thead>
                <tbody>
                  <tr><td>Vekst driftsinntekter</td><td>18,5&nbsp;%</td><td>3,6&nbsp;%</td><td>6,8&nbsp;%</td><td>1,3&nbsp;%</td></tr>
                  <tr><td>Vekst EBITDA</td><td>19,8&nbsp;%</td><td>8,4&nbsp;%</td><td>5,2&nbsp;%</td><td>0,2&nbsp;%</td></tr>
                </tbody>
              </table></div>
              <p><strong>Gjennomsnittlig årlig vekst (CAGR):</strong> (7 713 / 5 805)^(1/4) − 1 = <strong>7,4 %</strong> for driftsinntektene.</p>
              <p><strong>Tolkning:</strong> veksten har avtatt år for år, og EBITDA sto praktisk talt stille i 2025. Mye av veksten i 2022 var prisøkninger i en periode
              med høy inflasjon. Ny vekst er avhengig av spesialisering og av kapasitetsutvidelsen, som først gir effekt fra 2027. En del av
              2025-resultatet kom også fra positive valutaeffekter.</p>
            </details>

            <div class="task"><strong>Steg 4b: Lønnsomhet</strong>
              <p>Regn ut EBIT-marginen (EBITDA minus av- og nedskrivninger) for hvert år og marginen per forretningsområde i 2025. Hva sier utviklingen i ROCE?</p>
            </div>
            <details class="fasit"><summary>Vis fasit for steg 4b</summary>
              <p><strong>EBIT før andre inntekter og kostnader:</strong> 952 → 1 194 → 1 291 → 1 313 → 1 287. <strong>EBIT-margin:</strong> 16,4 % → 17,4 % → 18,1 % → 17,2 % → <strong>16,7 %</strong>.</p>
              <p><strong>Marginer per forretningsområde i 2025:</strong> BioSolutions 1 209 / 4 396 = <strong>27,5 %</strong>. BioMaterials 495 / 2 691 = <strong>18,4 %</strong>.
              Fine Chemicals 174 / 670 = <strong>26,0 %</strong> (ned fra 336 / 799 = 42,1 % i 2024, på grunn av fallende bioetanolpriser).</p>
              <p><strong>ROCE:</strong> 18,3 % (2023) → 17,1 % → <strong>15,7 %</strong>. Fortsatt over målet på 15 %, men trenden er fallende. Avskrivningene vokser raskere
              enn EBITDA (fra 420 til 591 MNOK), fordi selskapet har investert mye uten at resultatet har økt tilsvarende ennå. Lønnsomheten er høy, men den er ikke lenger på vei opp.</p>
            </details>

            <div class="task"><strong>Steg 4c: Kontantstrøm</strong>
              <p>Regn ut fri kontantstrøm for 2025 på to måter: med alle investeringer i driftsmidler og med bare vedlikeholdsinvesteringer. Dekker kontantstrømmen
              utbyttet? Hvorfor svinger kontantstrømmen fra drift så mye mellom årene?</p>
            </div>
            <details class="fasit"><summary>Vis fasit for steg 4c</summary>
              <p><strong>FCF (alle investeringer i driftsmidler):</strong> 1 356 − 793 = <strong>563 MNOK</strong>. Tar du med investeringer i oppstartsselskaper,
              blir det 1 356 − 925 = 431 MNOK.</p>
              <p><strong>«Vedlikeholds-FCF»:</strong> 1 356 − 576 = <strong>780 MNOK</strong>. Dette er det selskapet kunne betalt ut hvis det sluttet å vokse. Legg merke til at
              vedlikeholdsinvesteringene (576) er omtrent like store som avskrivningene (591). Det tyder på at avskrivningene gir et realistisk bilde av hva det
              koster å holde anlegget ved like.</p>
              <p><strong>Utbytte:</strong> 4,75 × 99,7 mill. ≈ 474 MNOK. Det dekkes av FCF på 563, men med liten margin. Resten av ekspansjonen må finansieres med lån eller vente.</p>
              <p><strong>Svingninger:</strong> kontantstrømmen fra drift var 735 i 2022 og 1 563 i 2023. Det skyldes i hovedsak arbeidskapital (lager og kundefordringer),
              som bandt mye kapital i 2022 da prisene steg. Bruk derfor gjennomsnittet over flere år. Det var 1 231 MNOK per år i 2021–2025.</p>
              <p><strong>Kapitalkrevende selskap:</strong> kontantstrømmen fra drift er mye høyere enn resultatet fordi avskrivningene er store. Derfor må du
              trekke fra investeringene før du sammenligner med resultatet.</p>
            </details>

            <div class="task"><strong>Steg 4d: Balanse</strong>
              <p>Er gjelden et problem?</p>
            </div>
            <details class="fasit"><summary>Vis fasit for steg 4d</summary>
              <p><strong>Gjeld/EBITDA:</strong> 2 090 / 1 878 = <strong>1,11x</strong>. Egenkapitalandel <strong>60,8 %</strong>. Gjelden har ligget stabilt på 1,0–1,2x i fem år, og selskapet
              har 1 500 MNOK i ubrukte lånerammer. Balansen er solid og gir rom for kapasitetsutvidelsen. All rentebærende gjeld har flytende rente, så høyere renter
              slår raskt inn i finanskostnadene, men med denne gjeldsgraden er effekten begrenset.</p>
            </details>

            <div class="task"><strong>Steg 5: Verdsettelse</strong>
              <p>Regn ut P/E på rapportert resultat og på resultat uten nedskrivninger, EV, EV/EBITDA, EV/EBIT, FCF-avkastning og utbytteavkastning. Sammenlign
              P/E med selskapets egen historikk. Hvilket resultat bør du bruke?</p>
            </div>
            <details class="fasit"><summary>Vis fasit for steg 5</summary>
              <div class="table-wrap"><table class="data">
                <thead><tr><th>Nøkkeltall</th><th>Utregning</th><th>Svar</th></tr></thead>
                <tbody>
                  <tr><td>P/E, rapportert</td><td>199,40 / 6,22</td><td>32,1</td></tr>
                  <tr><td>P/E uten nedskrivninger</td><td>199,40 / 8,67</td><td>23,0</td></tr>
                  <tr><td>EV</td><td>19&nbsp;886 + 2&nbsp;090</td><td>21&nbsp;976 MNOK</td></tr>
                  <tr><td>EV/EBITDA</td><td>21&nbsp;976 / 1&nbsp;878</td><td>11,7</td></tr>
                  <tr><td>EV/EBIT</td><td>21&nbsp;976 / 1&nbsp;287</td><td>17,1</td></tr>
                  <tr><td>FCF-avkastning</td><td>563 / 19&nbsp;886</td><td>2,8&nbsp;%</td></tr>
                  <tr><td>Utbytteavkastning</td><td>4,75 / 199,40</td><td>2,4&nbsp;%</td></tr>
                </tbody>
              </table></div>
              <p><strong>Hvilket resultat?</strong> Her er det rimelig å bruke resultatet uten nedskrivninger (8,67 kr). Nedskrivningene er klart spesifisert, har
              ingen kontanteffekt i 2025 og gjelder investeringer utenfor kjernevirksomheten. Det er en annen situasjon enn Fjordhuset, der «engangskostnadene»
              kom hvert år. Men husk at pengene faktisk er tapt. Nedskrivningene sier noe om kapitalallokeringen, selv om de ikke sier noe om fremtidig drift.</p>
              <p><strong>Historikk:</strong> P/E ved årsslutt har variert fra 17,0 (2022) til 32,0 (2021). Justert P/E på 23 ligger i det øvre midtsjiktet.</p>
              <p><strong>Vurdering:</strong> markedet priser Borregaard som et kvalitetsselskap. En FCF-avkastning på 2,8 % er lav, så aksjen er ikke billig, særlig
              når veksten har stoppet opp.</p>
            </details>

            <div class="task"><strong>Steg 6: Scenarioer (3 år, til utgangen av 2028)</strong>
              <p>Start med justert resultat per aksje på 8,67 kr. Bruk gjerne disse antakelsene, eller lag dine egne:
              optimistisk (25 %): 10 % årlig vekst, P/E 26 ·
              normal (50 %): 6 % årlig vekst, P/E 22 ·
              pessimistisk (25 %): ingen vekst, P/E 16.
              Anta utbytte på 5,00, 5,30 og 5,60 kr. Beskriv hva som må skje i hvert scenario.</p>
            </div>
            <details class="fasit"><summary>Vis fasit for steg 6</summary>
              <div class="table-wrap"><table class="data">
                <thead><tr><th>Scenario</th><th>Hva skjer</th><th>Resultat/aksje 2028</th><th>× P/E</th><th>Kurs 2028</th></tr></thead>
                <tbody>
                  <tr><td>Optimistisk (25&nbsp;%)</td><td>Ingen toll i USA, lavere tømmerkostnader, kapasitetsutvidelsen gir vekst fra 2027, mer spesialisering</td><td>8,67 × 1,10³ = 11,54</td><td>26</td><td>300 kr</td></tr>
                  <tr><td>Normal (50&nbsp;%)</td><td>Moderat vekst fra spesialisering og ny kapasitet, valuta og kostnader går omtrent i null</td><td>8,67 × 1,06³ = 10,33</td><td>22</td><td>227 kr</td></tr>
                  <tr><td>Pessimistisk (25&nbsp;%)</td><td>Toll i USA, kinesisk konkurranse i byggesegmentet, svake bioetanolpriser, sterk krone</td><td>8,67</td><td>16</td><td>139 kr</td></tr>
                </tbody>
              </table></div>
              <p><strong>Forventet kurs 2028:</strong> 0,25 × 300 + 0,5 × 227 + 0,25 × 139 ≈ <strong>223 kr</strong>. Med utbytte (15,90 kr) blir det totalt ≈ 239 kr.</p>
              <p><strong>Forventet avkastning:</strong> (239 / 199,40)^(1/3) − 1 ≈ <strong>6,3 % per år</strong> (6,4 % med internrente i kalkulatoren).</p>
              <p><strong>Verdi i dag:</strong> ≈ <strong>186 kr</strong> ved 9 % avkastningskrav, og ≈ 191 kr ved 8 %. Begge er under kursen på 199,40.</p>
              <p><strong>Asymmetri:</strong> oppside til 300 kr (+50 %) og nedside til 139 kr (−30 %). Rimelig balansert, men den forventede avkastningen er
              under kravet. Sjekk selv i kalkulatoren hvor følsomt svaret er for P/E-antakelsen. Bare ±2 i P/E endrer verdien med rundt 20 kr.</p>
            </details>

            <div class="task"><strong>Steg 7: Risiko og katalysatorer</strong>
              <p>Hva er de viktigste risikoene, og hvilke hendelser i 2026–2027 kan få markedet til å endre syn?</p>
            </div>
            <details class="fasit"><summary>Vis fasit for steg 7</summary>
              <ul>
                <li><strong>Antidumpingsaken i USA:</strong> toll på spesialcellulose vil svekke BioMaterials i USA. Den er binær: enten blir det toll, eller så blir det ikke.</li>
                <li><strong>Valuta:</strong> nesten alt salg skjer i USD og EUR, mens mye av kostnadene er i NOK. En sterkere krone gir lavere resultat. Sikringen
                demper effekten, men utsetter den bare.</li>
                <li><strong>Råvarer og energi:</strong> tømmer, energi og kjemikalier. Kostnadene økte mer enn inflasjonen i 2025.</li>
                <li><strong>Konsentrasjon:</strong> 64 % av EBITDA kommer fra BioSolutions, og mye av produksjonen skjer på ett anlegg i Sarpsborg.</li>
                <li><strong>Kapitalallokering:</strong> flere tap på oppstartsselskaper vil svekke tilliten.</li>
              </ul>
              <p><strong>Katalysatorer:</strong> avgjørelsene i antidumpingsaken (mai og slutten av 2026), effekten av lavere tømmerkostnader i kvartalstallene for 2026,
              kostnadsprogrammer under ny toppsjef, og oppstart av ny kapasitet fra 2. kvartal 2027.</p>
            </details>

            <div class="task"><strong>Steg 8: Konklusjon</strong>
              <p>Kjøp, hold eller unngå? Skriv investeringscaset i tre setninger.</p>
            </div>
            <details class="fasit"><summary>Vis fasit for steg 8</summary>
              <div class="callout"><strong>HOLD: kvalitetsselskap, fullt priset ved 199,40 kr</strong>
                <p>Markedet priser Borregaard som et kvalitetsselskap (justert P/E 23), og det er fortjent: stabile marginer rundt 24 %, ROCE over 15 % og en
                solid balanse. Men veksten har stoppet opp, ROCE faller, og antidumpingsaken gir en usikkerhet som kan gå begge veier. Med en forventet avkastning på
                rundt 6 % per år ser jeg ikke en sikkerhetsmargin. Jeg vil vurdere kjøp under ca. 160 kr (15 % under verdien på 186 kr), eller hvis
                antidumpingsaken ender uten toll og resultatene viser at veksten er tilbake.</p>
              </div>
              <p><strong>Vurder svaret ditt:</strong> fikk du med deg (1) forskjellen mellom rapportert og justert resultat, og hvorfor justeringen er rimelig her,
              (2) at veksten og ROCE har flatet ut, (3) at kontantstrømmen må vurderes over flere år, og (4) antidumpingsaken som en konkret, binær risiko? Kom du fram
              til «kjøp» med gode argumenter, for eksempel at lavere tømmerkostnader og ny kapasitet vil løfte resultatet mer enn i normalscenarioet, er det også et
              forsvarlig svar. Det viktige er at antakelsene er tydelige.</p>
            </details>

            <h3>Hva skjedde i 2026?</h3>
            <p>Åpne dette først når du har konkludert. Sammenlign med det du trodde.</p>
            <details class="fasit"><summary>Vis hva som skjedde etter analysetidspunktet</summary>
              <ul>
                <li><strong>3. kvartal 2026</strong> (rapportert 28. oktober 2026): rekordhøy EBITDA på 557 MNOK (440 MNOK i 3. kvartal 2025) på driftsinntekter
                på 1 894 MNOK (1 799). Det gir en EBITDA-margin på 29,4 %. Resultat per aksje var 2,96 kr (1,96). Selskapet forklarte forbedringen med prisøkninger og lavere
                kostnader i BioSolutions, høyere leveranser og god produksjon i BioMaterials, og besparelser fra et kostnadsprogram og bedre utnyttelse av energisystemet.</li>
                <li><strong>Antidumpingsaken:</strong> en foreløpig tollsats på 6,51 % ble kunngjort i oktober 2026. Men
                6. november 2026 avgjorde den amerikanske handelskommisjonen (USITC) at importen ikke hadde skadet eller truet amerikansk industri. Derfor blir det
                ingen antidumpingtoll. Borregaard ventet at den kortsiktige økonomiske effekten ville bli begrenset.</li>
              </ul>
              <p><strong>Lærdommen:</strong> to av punktene i det optimistiske scenarioet slo til: ingen toll og lavere kostnader. En god analyse handler ikke om å
              treffe på alt, men om å vite hvilke faktorer som betyr mest og følge med på dem. Merk også at ett sterkt kvartal ikke er en trend.</p>
              <p>Kilder: <a href="https://www.inderes.fi/en/releases/borregaard-asa-all-time-high-ebitda1-of-nok-557-million-in-the-3rd-quarter" target="_blank" rel="noopener">Borregaards børsmelding om 3. kvartal 2026</a> og
              <a href="https://www.inderes.fi/en/releases/borregaard-asa-no-us-anti-dumping-duties-on-speciality-cellulose" target="_blank" rel="noopener">børsmeldingen om antidumpingsaken</a> (via Inderes).</p>
            </details>

            <div class="callout tip"><strong>Ekstraoppgave: oppdater analysen selv</strong>
              <p>Finn dagens kurs og de siste kvartalstallene på <a href="https://www.borregaard.com/investors" target="_blank" rel="noopener">Borregaards investorsider</a>
              og <a href="https://newsweb.oslobors.no" target="_blank" rel="noopener">Newsweb</a>. Regn ut nøkkeltallene på nytt, juster scenarioene og bruk
              <a href="#verdsettelse-i-praksis">kalkulatoren</a>. Har konklusjonen endret seg? Årsrapporten for 2026 kommer i mars 2027.</p>
            </div>`,
          quiz: [
            {
              q: "Hvorfor er det rimelig å bruke resultat per aksje uten nedskrivninger (8,67 kr) for Borregaard, men ikke ledelsens justerte tall for Fjordhuset?",
              options: [
                "Fordi Borregaard er et ekte selskap",
                "Fordi Borregaards nedskrivninger er klart spesifisert, uten kontanteffekt og utenfor kjernedriften, mens Fjordhusets «engangskostnader» kom hvert år",
                "Fordi nedskrivninger aldri betyr noe",
                "Fordi P/E alltid skal være lav",
              ],
              answer: 1,
              explain: "Justering kan være riktig når posten virkelig er ekstraordinær og ikke sier noe om fremtidig drift. Kostnader som går igjen hvert år, er en del av driften.",
            },
            {
              q: "Hvorfor bør du se på flere års gjennomsnitt av kontantstrømmen fra drift for Borregaard?",
              options: [
                "Fordi tallene er feil",
                "Fordi endringer i arbeidskapital (lager og kundefordringer) får den til å svinge mye fra år til år",
                "Fordi selskapet ikke har gjeld",
                "Fordi utbyttet varierer",
              ],
              answer: 1,
              explain: "Kontantstrømmen var 735 MNOK i 2022 og 1 563 MNOK i 2023. Ett år alene kan gi et misvisende bilde.",
            },
            {
              q: "Hvilken risiko var mest binær for Borregaard ved årsskiftet 2025/2026?",
              options: ["Utbyttet", "Antidumpingsaken om spesialcellulose i USA", "Antall ansatte", "Aksjens likviditet"],
              answer: 1,
              explain: "Saken kunne ende med toll eller ingen toll. Den endte med at USITC avviste toll i november 2026.",
            },
          ],
        },
      ],
    },

    /* ------------------------------------------------------------------ */
    {
      title: "Strategi, risiko og skatt",
      description: "Hvordan du bygger en portefølje som tåler svingninger, og hva skatten betyr.",
      lessons: [
        {
          id: "risiko",
          title: "Risiko og diversifisering",
          minutes: 7,
          content: `
            <p>Risiko i aksjer handler om at verdien <strong>svinger</strong>, og om at du i verste fall taper mye på enkeltselskaper.</p>

            <h3>To typer risiko</h3>
            <ul>
              <li><strong>Selskapsspesifikk (usystematisk) risiko</strong>: en dårlig ledelse, en mislykket produktlansering, en ulykke.
              Denne kan du <em>diversifisere bort</em> ved å eie mange ulike aksjer.</li>
              <li><strong>Markedsrisiko (systematisk)</strong>: resesjoner, renteøkninger og finanskriser som rammer nesten alle aksjer.
              Denne kan du <em>ikke</em> diversifisere bort. Det er den du får betalt for å bære.</li>
            </ul>

            <h3>Beta</h3>
            <p><strong>Beta</strong> måler hvor mye en aksje svinger i forhold til markedet. Beta 1,5 betyr at aksjen i snitt har
            steget 1,5 % når markedet har steget 1 %, og falt tilsvarende mer når markedet har falt.</p>

            <h3>Diversifisering i praksis</h3>
            <ul>
              <li>Spre på <strong>mange selskaper</strong>. Med 15–20 aksjer i ulike bransjer er mye av den selskapsspesifikke risikoen borte.</li>
              <li>Spre på <strong>bransjer og land</strong>. Oslo Børs er tungt vektet mot energi, sjømat og finans.</li>
              <li>Spre over <strong>tid</strong>: å kjøpe fast hver måned gjør at du ikke satser alt på ett tidspunkt.</li>
              <li>Et globalt <strong>indeksfond</strong> gir diversifisering på tusenvis av selskaper i én handel.</li>
            </ul>

            <div class="callout warn"><strong>Hvor mye kan du tåle å tape?</strong>
              <p>Aksjemarkedet har historisk falt 30–50 % flere ganger, blant annet i 2008 og i starten av 2020.
              Penger du trenger de neste par årene, bør du ikke ha i aksjer.</p>
            </div>`,
          quiz: [
            {
              q: "Hvilken risiko kan du redusere ved å eie mange ulike aksjer?",
              options: ["Markedsrisiko", "Selskapsspesifikk risiko", "Renterisiko", "Inflasjon"],
              answer: 1,
              explain: "Selskapsspesifikk risiko jevner seg ut når du eier mange aksjer. Markedsrisiko gjør det ikke.",
            },
            {
              q: "Markedet faller 10 %. En aksje med beta 0,5 vil i snitt falle …",
              options: ["5 %", "10 %", "15 %", "20 %"],
              answer: 0,
              explain: "0,5 × 10 % = 5 %.",
            },
          ],
        },
        {
          id: "langsiktig-sparing",
          title: "Langsiktig sparing og renters rente",
          minutes: 6,
          widget: "renters-rente",
          content: `
            <p>Den viktigste kraften i langsiktig sparing er <strong>renters rente</strong>: avkastningen du får, gir selv avkastning.
            Over lang tid blir effekten enorm.</p>

            <div class="callout"><strong>Eksempel</strong>
              <p>Sparer du 1 000 kr i måneden i 30 år med 7 % årlig avkastning, har du skutt inn 360 000 kr,
              men ender med rundt <strong>1,2 millioner</strong>. Mer enn to tredjedeler er avkastning.</p>
            </div>

            <h3>72-regelen</h3>
            <p>Del 72 på den årlige avkastningen i prosent. Da får du omtrent hvor mange år det tar å doble pengene.
            Med 8 % tar det rundt 9 år.</p>

            <h3>Kostnader betyr mye</h3>
            <p>1 prosentpoeng i årlig kostnad høres lite ut, men over 30 år kan det spise over 20 % av sluttbeløpet.
            Prøv å trekke 1 prosentpoeng fra avkastningen i kalkulatoren og se forskjellen.</p>

            <h3>Indeksfond vs. enkeltaksjer</h3>
            <div class="table-wrap"><table class="data">
              <thead><tr><th></th><th>Indeksfond</th><th>Enkeltaksjer</th></tr></thead>
              <tbody>
                <tr><td>Diversifisering</td><td>Svært høy</td><td>Avhenger av deg</td></tr>
                <tr><td>Kostnad</td><td>Lav, ofte under 0,3 % i året</td><td>Kurtasje per handel</td></tr>
                <tr><td>Innsats</td><td>Minimal</td><td>Krever tid og kunnskap</td></tr>
                <tr><td>Mulighet til å slå markedet</td><td>Nei, du <em>er</em> markedet</td><td>Ja, men også til å gjøre det dårligere</td></tr>
                <tr><td>Læring</td><td>Lite</td><td>Mye</td></tr>
              </tbody>
            </table></div>
            <p>Mange kombinerer: en kjerne av indeksfond, og en mindre del i enkeltaksjer de vil lære av og følge tett.</p>`,
          quiz: [
            {
              q: "Omtrent hvor lang tid tar det å doble pengene med 6 % årlig avkastning?",
              options: ["6 år", "9 år", "12 år", "18 år"],
              answer: 2,
              explain: "72 / 6 = 12 år.",
            },
            {
              q: "Hva er den største fordelen med et globalt indeksfond?",
              options: ["Garanterer avkastning", "Bred diversifisering til lav kostnad", "Slår alltid markedet", "Ingen svingninger"],
              answer: 1,
              explain: "Indeksfond gir deg tusenvis av selskaper i én handel, til lav kostnad.",
            },
          ],
        },
        {
          id: "skatt",
          title: "Skatt på aksjer i Norge",
          minutes: 7,
          content: `
            <div class="callout warn"><strong>Satser endres</strong>
              <p>Tallene under er basert på reglene for 2025. Sjekk alltid <em>skatteetaten.no</em> for gjeldende satser.</p>
            </div>

            <h3>Utbytte og gevinst</h3>
            <p>For personlige aksjonærer skattlegges både utbytte og gevinst som <strong>alminnelig inntekt (22 %)</strong>, men
            beløpet ganges først opp med en <strong>oppjusteringsfaktor på 1,72</strong>:</p>
            <code class="formula">Effektiv skattesats = 22 % × 1,72 = 37,84 %</code>
            <p>Tap ved salg gir fradrag med samme sats.</p>

            <div class="callout"><strong>Eksempel</strong>
              <p>Du kjøper aksjer for 10 000 kr og selger for 15 000 kr. Gevinsten er 5 000 kr.</p>
              <p>Skatt: 5 000 × 1,72 × 22 % = <strong>1 892 kr</strong> (før eventuelt skjermingsfradrag).</p>
            </div>

            <h3>Skjermingsfradrag</h3>
            <p>En del av avkastningen er skattefri. Det tilsvarer omtrent en risikofri rente etter skatt (<em>skjermingsrenten</em>)
            multiplisert med kostprisen på aksjene. Fradraget gjelder både utbytte og gevinst.</p>

            <h3>Aksjesparekonto (ASK)</h3>
            <ul>
              <li>Gevinster inne i kontoen skattlegges først ved uttak over innskutt beløp.</li>
              <li>Du kan bytte mellom aksjer og fond uten at det utløser skatt.</li>
              <li>Utbytte skattlegges løpende, også på ASK.</li>
            </ul>

            <h3>Formuesskatt</h3>
            <p>Aksjer og aksjefond inngår i formuen, men med en <strong>verdsettelsesrabatt</strong>. Du betaler bare formuesskatt hvis
            nettoformuen din er over bunnfradraget.</p>

            <h3>Selskap og fritaksmetoden</h3>
            <p>Investerer du gjennom et eget <strong>AS</strong> (holdingselskap), er gevinster og utbytte i hovedsak skattefrie for
            selskapet etter <em>fritaksmetoden</em>, med en liten sjablongbeskatning av utbytte. Du skattlegges først når pengene tas
            ut til deg personlig. Dette er mest aktuelt for store beløp.</p>`,
          quiz: [
            {
              q: "Hva er den effektive skattesatsen på aksjegevinst for personer (2025)?",
              options: ["22 %", "27,5 %", "37,84 %", "47 %"],
              answer: 2,
              explain: "22 % × 1,72 = 37,84 %.",
            },
            {
              q: "Hva skjer hvis du selger et fond med gevinst og kjøper en aksje, alt inne på ASK?",
              options: ["Du må skatte av gevinsten nå", "Ingen skatt før uttak over innskudd", "Gevinsten er skattefri for alltid", "Du får skattefradrag"],
              answer: 1,
              explain: "Bytter innenfor ASK utløser ikke skatt.",
            },
          ],
        },
        {
          id: "psykologi",
          title: "Investorpsykologi og vanlige feil",
          minutes: 5,
          content: `
            <p>Den største risikoen for mange investorer er ikke markedet, men <strong>egne beslutninger</strong>.</p>

            <h3>Vanlige feller</h3>
            <ul>
              <li><strong>Tapsaversjon</strong>: tap svir omtrent dobbelt så mye som en like stor gevinst gleder. Derfor holder vi
              ofte på tapere for lenge og selger vinnere for tidlig.</li>
              <li><strong>Flokkmentalitet / FOMO</strong>: man kjøper det alle snakker om etter at det har steget mye.</li>
              <li><strong>Selvoverdrevenhet</strong>: etter noen gode handler tror man at man er bedre enn markedet, og så handler man for mye.</li>
              <li><strong>Bekreftelsesfeil</strong>: man leter bare etter informasjon som støtter det man allerede tror.</li>
              <li><strong>Forankring</strong>: man låser seg til kjøpskursen («jeg selger når den er tilbake på det jeg betalte»). Markedet bryr seg ikke om hva du betalte.</li>
              <li><strong>Å prøve å time markedet</strong>: noen av de beste dagene i markedet kommer rett etter de verste. Står du utenfor, går du glipp av dem.</li>
            </ul>

            <h3>Gode vaner</h3>
            <ol>
              <li>Ha en plan: hvor mye du sparer, hvor lenge, og hvordan porteføljen skal fordeles.</li>
              <li>Spar automatisk hver måned.</li>
              <li>Skriv ned caset ditt før du kjøper.</li>
              <li>Ikke sjekk kursene hele tiden.</li>
              <li>Ha en buffer i banken, slik at du aldri må selge aksjer når markedet er nede.</li>
            </ol>`,
          quiz: [
            {
              q: "«Jeg selger når den er tilbake på kjøpskursen.» Hvilken skjevhet er dette?",
              options: ["Flokkmentalitet", "Forankring", "Diversifisering", "Teknisk analyse"],
              answer: 1,
              explain: "Du forankrer deg til en tilfeldig pris, nemlig det du betalte, som ikke har noe med selskapets verdi å gjøre.",
            },
            {
              q: "Hvorfor er det risikabelt å prøve å time markedet?",
              options: ["Det er ulovlig", "De beste dagene kommer ofte rett etter de verste, og det er lett å gå glipp av dem", "Det koster ingenting", "Det fungerer alltid"],
              answer: 1,
              explain: "Går du glipp av noen få av de beste dagene, kan det redusere den langsiktige avkastningen betydelig.",
            },
          ],
        },
      ],
    },
  ],

  glossary: [
    { term: "Asymmetri", def: "Forholdet mellom mulig oppside og nedside. Gode investeringer har begrenset nedside og stor oppside." },
    { term: "Enterprise value (EV)", def: "Markedsverdi + netto rentebærende gjeld. Verdien av hele virksomheten." },
    { term: "EV/EBIT", def: "Enterprise value delt på driftsresultat. Sammenligner selskaper med ulik gjeld." },
    { term: "FCF-avkastning", def: "Fri kontantstrøm / markedsverdi. Hvor mye kontanter selskapet genererer per krone du betaler." },
    { term: "Investeringscase", def: "Hvorfor du mener aksjen er feilpriset, i noen få setninger, inkludert hva som må skje for at du tar feil." },
    { term: "Kapitalallokering", def: "Hva ledelsen bruker overskuddet til: investeringer, oppkjøp, utbytte, tilbakekjøp eller nedbetaling av gjeld." },
    { term: "Katalysator", def: "En hendelse som kan få markedet til å endre syn på aksjen, for eksempel en kvartalsrapport eller kapitalmarkedsdag." },
    { term: "Konkurransefortrinn (moat)", def: "Det som hindrer konkurrenter i å ta marginene: byttekostnader, nettverkseffekter, merkevare, kostnadsfordel eller lisenser." },
    { term: "Konsensus", def: "Gjennomsnittet av analytikernes anslag. Kursen reagerer på resultater sammenlignet med konsensus." },
    { term: "Kontantkonvertering", def: "Fri kontantstrøm / resultat etter skatt. Viser om resultatet blir til penger." },
    { term: "Kursmål", def: "Den kursen en analytiker mener aksjen er verdt, ofte om 12 måneder." },
    { term: "Omvendt DCF", def: "Å regne ut hvilken vekst dagens kurs forutsetter, og vurdere om den er realistisk." },
    { term: "Organisk vekst", def: "Vekst fra egen drift, uten oppkjøp og valutaeffekter." },
    { term: "Re-rating", def: "Markedet blir villig til å betale en høyere multippel (for eksempel P/E) for aksjen." },
    { term: "ROCE", def: "Avkastning på sysselsatt kapital: driftsresultat / (egenkapital + netto rentebærende gjeld), ofte før skatt. Borregaard har et mål om minst 15 %." },
    { term: "ROIC", def: "Avkastning på investert kapital: EBIT etter skatt / (egenkapital + netto rentebærende gjeld)." },
    { term: "Sikkerhetsmargin", def: "Hvor mye lavere kursen er enn verdien du har beregnet. Gir rom for feil i antakelsene." },
    { term: "Utvanning", def: "At antall aksjer øker (emisjoner, opsjoner), slik at hver aksje eier en mindre del av selskapet." },
    { term: "Verdifelle (value trap)", def: "Aksje som ser billig ut på nøkkeltall, men blir billigere fordi virksomheten svekkes." },
    { term: "Aksje", def: "En eierandel i et selskap." },
    { term: "ASK (aksjesparekonto)", def: "Kontotype der du kan kjøpe og selge aksjer og aksjefond uten skatt på gevinst før uttak over innskudd." },
    { term: "Beta", def: "Mål på hvor mye en aksje svinger i forhold til markedet." },
    { term: "Bud / tilbud", def: "Bud er hva kjøpere vil betale. Tilbud er hva selgere vil ha." },
    { term: "Diversifisering", def: "Å spre investeringene for å redusere risiko." },
    { term: "Emisjon", def: "Når et selskap utsteder nye aksjer for å hente penger." },
    { term: "Indeksfond", def: "Fond som følger en indeks, for eksempel verdensindeksen, til lav kostnad." },
    { term: "Kurtasje", def: "Gebyret megleren tar for hver handel." },
    { term: "Likviditet", def: "Hvor lett en aksje kan kjøpes og selges uten å påvirke prisen." },
    { term: "Limitordre", def: "Ordre som bare utføres til en bestemt pris eller bedre." },
    { term: "Markedsordre", def: "Ordre som utføres med én gang til beste tilgjengelige pris." },
    { term: "Markedsverdi (market cap)", def: "Aksjekurs × antall aksjer." },
    { term: "OBX", def: "Indeks over de 25 mest omsatte aksjene på Oslo Børs." },
    { term: "OSEBX", def: "Hovedindeksen på Oslo Børs." },
    { term: "P/B", def: "Kurs delt på bokført egenkapital per aksje." },
    { term: "P/E", def: "Kurs delt på resultat per aksje." },
    { term: "ROE", def: "Egenkapitalavkastning: resultat delt på egenkapital." },
    { term: "Short", def: "Å låne og selge en aksje i håp om å kjøpe den tilbake billigere senere." },
    { term: "Skjermingsfradrag", def: "Skattefri del av avkastningen på aksjer for personlige aksjonærer." },
    { term: "Spread", def: "Forskjellen mellom laveste tilbud og høyeste bud." },
    { term: "Utbytte", def: "Overskudd som selskapet deler ut til aksjonærene." },
    { term: "Utbytteavkastning", def: "Utbytte per aksje delt på aksjekursen." },
    { term: "Volatilitet", def: "Hvor mye kursen svinger, ofte målt som standardavvik." },
  ],
};
