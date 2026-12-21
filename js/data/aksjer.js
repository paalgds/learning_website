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
            </div>`,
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
