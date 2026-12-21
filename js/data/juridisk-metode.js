/* ==========================================================================
   Kurs: Juridisk metode
   --------------------------------------------------------------------------
   Tilpasset JUS215 Juridisk metode ved UiB (og JUS100-1), men nyttig for alle
   jusstudenter. Samme struktur som de andre kursene – se investment-banking.js.
   Eksemplene er laget for å illustrere metode; sjekk alltid kildene selv på
   lovdata.no og i kjernelitteraturen (Leganto).
   ========================================================================== */

window.COURSES = window.COURSES || {};

COURSES["juridisk-metode"] = {
  title: "Juridisk metode",
  icon: "📜",
  intro: `
    <p>Juridisk metode er verktøykassen du bruker i <strong>alle</strong> fag og på alle eksamener: hvordan du finner
    rettskildene, tolker dem, veier dem mot hverandre og bruker dem på et konkret saksforhold. Det skiller en god
    besvarelse fra en middelmådig, og det kan trenes opp systematisk.</p>
    <p>Kurset følger læringsutbyttet i <a href="https://www.uib.no/emner/jus215" target="_blank" rel="noopener">JUS215 Juridisk metode</a>
    ved UiB. Det har tre deler:</p>
    <ol>
      <li><strong>Grunnlaget</strong>: verdiene bak metoden og rettskildeprinsippene.</li>
      <li><strong>Rettskildene</strong>: lov, forarbeider, rettspraksis, ulovfestet rett, andre kilder, EØS og EMK, og hvordan metoden varierer mellom rettsområder.</li>
      <li><strong>Skriving og anvendelse</strong>: praktikum, teorioppgave, dommeanalyse, språk og henvisninger, og vanlige feil.</li>
    </ol>
    <div class="callout tip"><strong>Slik bruker du kurset</strong>
      <p>Les én leksjon og gjør quizen. Ta deretter fram en gammel eksamensoppgave eller en fersk høyesterettsdom og prøv
      verktøyet på den. I <a href="fagkart-juss.html#juridisk-metode">jusskartet</a> finner du en avkrysningsliste over alt
      læringsutbyttet i JUS215.</p>
    </div>`,
  modules: [
    /* ------------------------------------------------------------------ */
    {
      title: "Grunnlaget",
      description: "Hva metoden er, hvorfor den ser ut som den gjør, og prinsippene som styrer bruken av rettskildene.",
      lessons: [
        {
          id: "hva-er-juridisk-metode",
          title: "Hva er juridisk metode?",
          minutes: 8,
          content: `
            <p>Juridisk metode er måten jurister begrunner standpunkter om <strong>hva som er gjeldende rett</strong>
            (<em>de lege lata</em>). Det er ikke en mekanisk oppskrift, men en <em>argumentasjonsmåte</em> som er felles for
            dommere, advokater, forvaltningen og forskere. Nettopp fordi alle bruker den samme metoden, kan andre etterprøve
            og kritisere resonnementene.</p>

            <h3>Verdigrunnlaget</h3>
            <p>Metoden er ikke verdinøytral. Den er formet av verdier som ofte trekker i ulike retninger:</p>
            <div class="table-wrap"><table class="data">
              <thead><tr><th>Verdi</th><th>Hva den tilsier i metoden</th></tr></thead>
              <tbody>
                <tr><td><strong>Rettsstat og legalitet</strong></td><td>Inngrep krever hjemmel. Lovteksten får særlig vekt der det offentlige griper inn overfor borgerne.</td></tr>
                <tr><td><strong>Demokrati</strong></td><td>Stortinget lager lovene. Derfor veier lovtekst og forarbeider tungt, og domstolene skal ikke overta lovgivers rolle.</td></tr>
                <tr><td><strong>Forutberegnelighet</strong></td><td>Folk skal kunne innrette seg etter retten. Det tilsier vekt på ordlyd, fast praksis og prejudikater.</td></tr>
                <tr><td><strong>Likhet</strong></td><td>Like saker skal behandles likt. Det tilsier å følge prejudikater og fast praksis.</td></tr>
                <tr><td><strong>Rimelighet og riktige resultater</strong></td><td>Retten skal gi gode løsninger i den enkelte saken. Det gir rom for reelle hensyn og formålsbetraktninger.</td></tr>
              </tbody>
            </table></div>
            <p>Mye av metodelæren handler om å forstå <strong>hvordan disse verdiene veies</strong>. I strafferett og skatterett
            veier forutberegnelighet og legalitet svært tungt. I alminnelig kontraktsrett og tingsrett er det mer rom for rimelighet og reelle hensyn.</p>

            <h3>Rettsanvendelsesprosessen</h3>
            <ol>
              <li><strong>Identifiser rettsspørsmålet</strong>: hva er det partene er uenige om, rettslig sett?</li>
              <li><strong>Finn rettsgrunnlaget (hjemmelen)</strong>: hvilken regel kan gi svar?</li>
              <li><strong>Fastlegg innholdet i regelen</strong> ved hjelp av rettskildene, altså tolkning. Del regelen opp i vilkår.</li>
              <li><strong>Subsumer</strong>: anvend hvert vilkår på faktum. Er vilkåret oppfylt?</li>
              <li><strong>Konkluder</strong> på hvert vilkår og samlet, og angi rettsvirkningen.</li>
            </ol>
            <div class="callout"><strong>Rett og faktum</strong>
              <p>Rettsanvendelse forutsetter et faktum. I praksis er bevisvurderingen ofte like viktig som jussen. I eksamensoppgaver
              er faktum som regel gitt, og da er jobben å bruke faktum aktivt i subsumsjonen.</p>
            </div>

            <h3>Hvorfor er dette vanskelig?</h3>
            <p>Fordi rettskildene sjelden gir ett klart svar. Ordlyden er vag, forarbeidene sier lite, og dommene gjelder litt andre
            faktum. Den gode juristen viser <em>hvordan</em> hun kommer fram til svaret og hvor sikkert det er. Hun skiller tydelig
            mellom klare og tvilsomme spørsmål, og bruker mest plass på de tvilsomme.</p>`,
          quiz: [
            {
              q: "Hva betyr «de lege lata»?",
              options: ["Slik retten bør være", "Slik retten er (gjeldende rett)", "Loven går foran", "Den yngre loven går foran"],
              answer: 1,
              explain: "De lege lata er gjeldende rett. De lege ferenda er slik retten bør være, altså rettspolitikk.",
            },
            {
              q: "Hvilken verdi trekker særlig i retning av å legge vekt på ordlyden?",
              options: ["Rimelighet", "Forutberegnelighet", "Effektivitet", "Fleksibilitet"],
              answer: 1,
              explain: "Ordlyden er det borgerne kan lese og innrette seg etter, så forutberegnelighet taler for vekt på ordlyden.",
            },
            {
              q: "Hva er subsumsjon?",
              options: ["Å finne hjemmelen", "Å anvende regelens vilkår på det konkrete faktum", "Å lese forarbeidene", "Å skrive konklusjonen"],
              answer: 1,
              explain: "Subsumsjon er å vurdere om faktum oppfyller vilkårene i rettsregelen.",
            },
          ],
        },
        {
          id: "rettskildeprinsippene",
          title: "Rettskildeprinsippene",
          minutes: 9,
          content: `
            <p>Torstein Eckhoff delte rettskildelæren inn i tre typer prinsipper. JUS215 legger til <em>harmonisering</em> som eget ledd.
            Bruker du denne inndelingen bevisst, blir både metodeoppgaver og praktikum mer strukturerte.</p>

            <div class="table-wrap"><table class="data">
              <thead><tr><th>Prinsipp</th><th>Spørsmålet det besvarer</th><th>Eksempel</th></tr></thead>
              <tbody>
                <tr><td><strong>Relevans</strong></td><td>Kan argumentet brukes i det hele tatt?</td><td>Forarbeider er relevante. En avisartikkel om hva folk flest mener, er normalt ikke det.</td></tr>
                <tr><td><strong>Slutning</strong></td><td>Hva kan utledes av kilden?</td><td>Hva sier egentlig avsnitt 45 i dommen? Er det ratio eller obiter? Hva betyr ordet «vesentlig» i loven?</td></tr>
                <tr><td><strong>Vekt</strong></td><td>Hvor tungt veier argumentet?</td><td>En klar ordlyd veier tungt. En gammel tingrettsdom veier lite.</td></tr>
                <tr><td><strong>Harmonisering</strong></td><td>Hvordan samordnes kilder som peker i ulike retninger?</td><td>Lex superior, lex specialis og lex posterior, og at norsk rett tolkes i samsvar med folkeretten.</td></tr>
              </tbody>
            </table></div>

            <h3>Rettskildefaktorene</h3>
            <p>De vanlige relevante rettskildefaktorene i norsk rett er:</p>
            <ol>
              <li><strong>Lovtekst</strong>: Grunnloven, formelle lover og forskrifter.</li>
              <li><strong>Lovforarbeider</strong>: NOU, proposisjon og innstilling.</li>
              <li><strong>Rettspraksis</strong>: særlig Høyesterett.</li>
              <li><strong>Forvaltningspraksis</strong>.</li>
              <li><strong>Sedvanerett og annen praksis</strong>, inkludert privat praksis og standardvilkår.</li>
              <li><strong>Juridisk litteratur</strong>.</li>
              <li><strong>Internasjonale kilder</strong>: EØS-retten, EMK og andre traktater.</li>
              <li><strong>Reelle hensyn</strong>: vurderinger av hva som er en god regel.</li>
            </ol>

            <h3>Vekt er ikke en fast rangering</h3>
            <p>Det er en vanlig misforståelse at kildene har en fast rekkefølge. Vekten avhenger blant annet av:</p>
            <ul>
              <li><strong>Hvor klar kilden er</strong>. En tydelig uttalelse veier mer enn en antydning.</li>
              <li><strong>Hvor direkte den treffer spørsmålet</strong>.</li>
              <li><strong>Hvor gammel den er</strong>, og om samfunnet eller rettstilstanden har endret seg.</li>
              <li><strong>Hvem som står bak</strong>: Høyesterett i plenum eller en tingrett, departementet eller én forfatter.</li>
              <li><strong>Rettsområdet</strong>: på legalitetsområdene veier ordlyden tyngre, og reelle hensyn kan ikke begrunne inngrep.</li>
            </ul>
            <div class="callout tip"><strong>Bruk dette i praksis</strong>
              <p>Når du drøfter et tolkningsspørsmål, gå gjennom faktorene i rekkefølge: <em>ordlyd → sammenheng/formål → forarbeider →
              rettspraksis → annen praksis/litteratur → reelle hensyn</em>. Ta bare med det som faktisk sier noe om spørsmålet, og si
              eksplisitt hvor mye hvert argument veier.</p>
            </div>`,
          quiz: [
            {
              q: "Hvilket prinsipp avgjør hva som kan utledes av en kilde?",
              options: ["Relevansprinsippet", "Slutningsprinsippet", "Vektprinsippet", "Harmoniseringsprinsippet"],
              answer: 1,
              explain: "Slutningsprinsippene handler om tolkningen av selve kilden, altså hva den faktisk sier.",
            },
            {
              q: "Hvilken påstand er riktig?",
              options: [
                "Rettskildene har en fast rangering som alltid gjelder",
                "Vekten avhenger blant annet av klarhet, alder, avsender og rettsområde",
                "Reelle hensyn er ikke en relevant rettskildefaktor",
                "Juridisk litteratur veier alltid tyngre enn forarbeider",
              ],
              answer: 1,
              explain: "Vekten vurderes konkret. Det finnes ingen fast rangeringsliste.",
            },
          ],
        },
      ],
    },

    /* ------------------------------------------------------------------ */
    {
      title: "Rettskildene",
      description: "Hver rettskildefaktor for seg, og hvordan metoden endrer seg fra rettsområde til rettsområde.",
      lessons: [
        {
          id: "lovtolkning",
          title: "Lovtolkning",
          minutes: 11,
          content: `
            <h3>Ordlyden er utgangspunktet</h3>
            <p>Tolkningen starter med lovteksten, forstått etter <strong>alminnelig språkforståelse</strong>. Unntaket er ord som har
            en særlig juridisk betydning, for eksempel «grov uaktsomhet» eller «mangel». Spør deg selv:</p>
            <ul>
              <li>Hva er den naturlige forståelsen av ordet, sett i sammenheng med setningen og paragrafen?</li>
              <li>Er ordet <em>vagt</em> (glidende grenser, som «vesentlig») eller <em>flertydig</em> (flere betydninger)?</li>
              <li>Brukes samme uttrykk andre steder i loven? Da taler det for samme forståelse.</li>
            </ul>

            <h3>Sammenheng og formål</h3>
            <ul>
              <li><strong>Systematisk tolkning</strong>: paragrafens plass i loven, overskrifter og sammenhengen med andre bestemmelser.</li>
              <li><strong>Formålsbetraktninger</strong>: hva skal regelen oppnå? Formålet kan gå fram av formålsparagrafen, forarbeidene eller regelen selv.</li>
            </ul>

            <h3>Tolkningsresultater</h3>
            <div class="table-wrap"><table class="data">
              <thead><tr><th>Resultat</th><th>Hva det betyr</th></tr></thead>
              <tbody>
                <tr><td><strong>Presiserende</strong></td><td>Du velger én av flere mulige forståelser innenfor ordlyden. Dette er det vanligste.</td></tr>
                <tr><td><strong>Innskrenkende</strong></td><td>Regelen anvendes på færre tilfeller enn ordlyden dekker, fordi formålet eller andre hensyn tilsier det.</td></tr>
                <tr><td><strong>Utvidende</strong></td><td>Regelen anvendes på flere tilfeller enn ordlyden naturlig dekker.</td></tr>
                <tr><td><strong>Analogi</strong></td><td>En regel brukes på et tilfelle den ikke dekker, fordi hensynene er de samme.</td></tr>
                <tr><td><strong>Antitetisk tolkning</strong></td><td>Det motsatte resonnementet: når loven bare nevner A, gjelder regelen ikke for B.</td></tr>
              </tbody>
            </table></div>
            <div class="callout warn"><strong>Legalitetsprinsippet setter grenser</strong>
              <p>Inngrep overfor borgerne krever hjemmel i lov (Grunnloven § 113). Straff krever lov (Grunnloven § 96 og EMK artikkel 7).
              Skatt pålegges av Stortinget (Grunnloven § 75 bokstav a). På disse områdene er det lite rom for utvidende tolkning
              og analogi <em>til ugunst</em> for borgeren, og kravet til klar hjemmel øker med hvor inngripende tiltaket er.</p>
            </div>

            <h3>Motstrid: harmoniseringsprinsippene</h3>
            <ul>
              <li><strong>Lex superior</strong>: høyere rang går foran. Grunnloven går foran lov, og lov går foran forskrift.</li>
              <li><strong>Lex specialis</strong>: den spesielle regelen går foran den generelle.</li>
              <li><strong>Lex posterior</strong>: den yngre regelen går foran den eldre.</li>
              <li>Særlige forrangsregler: <em>menneskerettsloven § 3</em> og <em>EØS-loven § 2</em>.</li>
              <li>Men prøv først å <strong>tolke deg bort fra motstriden</strong>. Ekte motstrid er sjeldnere enn man tror.</li>
            </ul>
            <p>Når prinsippene peker i ulike retninger, for eksempel en eldre spesialregel mot en yngre generell regel, må du vurdere
            hva lovgiver mest sannsynlig mente.</p>`,
          quiz: [
            {
              q: "Loven sier «hund». Domstolen anvender regelen også på katter fordi hensynene er de samme. Hva er dette?",
              options: ["Presiserende tolkning", "Antitetisk tolkning", "Analogi", "Innskrenkende tolkning"],
              answer: 2,
              explain: "Regelen brukes på et tilfelle den ikke dekker, fordi hensynene slår til på samme måte. Det er analogi.",
            },
            {
              q: "Hvilken bestemmelse i Grunnloven fastslår det alminnelige legalitetsprinsippet?",
              options: ["§ 89", "§ 96", "§ 113", "§ 100"],
              answer: 2,
              explain: "Grunnloven § 113 sier at myndighetenes inngrep overfor den enkelte må ha grunnlag i lov.",
            },
            {
              q: "En forskrift er i strid med en lov. Hva går foran?",
              options: ["Forskriften, fordi den er mer spesiell", "Loven (lex superior)", "Den yngste", "Det avhenger av forarbeidene"],
              answer: 1,
              explain: "Lov har høyere rang enn forskrift.",
            },
          ],
        },
        {
          id: "forarbeider",
          title: "Forarbeider",
          minutes: 7,
          content: `
            <p>Forarbeidene er dokumentene fra lovarbeidet. De forteller hva lovgiver ville oppnå, og hvordan bestemmelsene er ment å forstås.
            I norsk rett veier de <strong>tyngre enn i mange andre land</strong>. Det henger sammen med demokratihensynet og med at
            norske lover ofte er korte og åpne.</p>

            <h3>Typiske forarbeider, i kronologisk rekkefølge</h3>
            <ol>
              <li><strong>NOU</strong> (Norges offentlige utredninger): et utvalg utreder og foreslår lovtekst.</li>
              <li><strong>Høringsnotat og høringsuttalelser</strong>.</li>
              <li><strong>Proposisjon til Stortinget</strong>, for eksempel «Prop. 100 L (2019–2020)»: departementets endelige forslag med
              <em>spesielle merknader</em> til hver paragraf. Før 2009 het dette Ot.prp.</li>
              <li><strong>Innstilling fra stortingskomiteen</strong> («Innst. L»): hva Stortinget sluttet seg til, eller endret.</li>
              <li><strong>Stortingsdebatten</strong>: har sjelden selvstendig vekt.</li>
            </ol>

            <h3>Hva påvirker vekten?</h3>
            <ul>
              <li><strong>Hvor klar og konkret uttalelsen er</strong>. Spesialmotivene i proposisjonen er ofte gull.</li>
              <li><strong>Om den har kommet til uttrykk i lovteksten</strong>. Forarbeidene kan ikke uten videre gå mot en klar ordlyd.</li>
              <li><strong>Alder</strong>. Vekten avtar når samfunnet og rettsutviklingen har gått videre.</li>
              <li><strong>Om Stortinget sluttet seg til</strong>. Innstillingen kan bekrefte eller fravike proposisjonen.</li>
              <li><strong>Legalitetsområdene</strong>. Forarbeider kan ikke alene skape hjemmel for inngrep som ikke har støtte i ordlyden.</li>
            </ul>
            <div class="callout"><strong>Etterarbeider</strong>
              <p>Uttalelser fra departementet eller Stortinget <em>etter</em> at loven ble vedtatt, for eksempel i forbindelse med en senere endring,
              er ikke forarbeider til den opprinnelige loven. De har mindre og mer usikker vekt.</p>
            </div>`,
          quiz: [
            {
              q: "Hvilket dokument inneholder vanligvis departementets merknader til hver enkelt paragraf?",
              options: ["NOU", "Proposisjonen", "Høringsuttalelsene", "Stortingsdebatten"],
              answer: 1,
              explain: "Proposisjonen inneholder spesielle merknader til de enkelte bestemmelsene.",
            },
            {
              q: "Hva skjer typisk med forarbeidenes vekt over tid?",
              options: ["Den øker", "Den avtar", "Den er alltid den samme", "Den forsvinner etter fem år"],
              answer: 1,
              explain: "Eldre forarbeider veier normalt mindre, særlig når samfunnet og rettsutviklingen har endret seg.",
            },
          ],
        },
        {
          id: "rettspraksis",
          title: "Rettspraksis og prejudikater",
          minutes: 10,
          content: `
            <p>Høyesteretts avgjørelser har stor vekt som <strong>prejudikater</strong>. De gir føringer for hvordan senere saker skal
            løses, selv om det ikke finnes en formell regel om bundethet som i engelsk rett. Begrunnelsen er likhet, forutberegnelighet
            og Høyesteretts rolle som rettsskapende domstol.</p>

            <h3>Hvor tungt veier en dom?</h3>
            <div class="table-wrap"><table class="data">
              <thead><tr><th>Faktor</th><th>Veier tyngre</th><th>Veier lettere</th></tr></thead>
              <tbody>
                <tr><td>Domstol</td><td>Høyesterett</td><td>Lagmannsrett og tingrett</td></tr>
                <tr><td>Sammensetning</td><td>Plenum eller storkammer</td><td>Avdeling (5 dommere) og ankeutvalget</td></tr>
                <tr><td>Uttalelsen</td><td>Nødvendig for resultatet (<em>ratio decidendi</em>)</td><td>Bemerkninger i forbifarten (<em>obiter dictum</em>)</td></tr>
                <tr><td>Enighet</td><td>Enstemmig</td><td>Dissens, særlig 3–2</td></tr>
                <tr><td>Faktum</td><td>Likt faktum som i din sak</td><td>Annet faktum</td></tr>
                <tr><td>Alder og etterfølgende praksis</td><td>Fulgt opp i senere dommer</td><td>Gammel dom eller endret lovgivning</td></tr>
                <tr><td>Begrunnelse</td><td>Prinsipiell og generell</td><td>Svært konkret («under tvil, etter en helhetsvurdering»)</td></tr>
              </tbody>
            </table></div>

            <h3>Henvisninger</h3>
            <ul>
              <li>Fra 2016 siteres Høyesteretts avgjørelser med <strong>HR-nummer</strong>, for eksempel <code>HR-2020-1234-A avsnitt 45</code>.
              Bokstaven viser sammensetningen: <strong>A</strong> = avdeling, <strong>S</strong> = storkammer, <strong>P</strong> = plenum og <strong>U</strong> = ankeutvalget.</li>
              <li>Eldre dommer siteres fra Norsk Retstidende: <code>Rt. 2008 s. 1234 avsnitt 45</code>.</li>
              <li>Lagmannsrettsdommer siteres med bokstavkode for lagmannsretten, for eksempel <code>LB-</code> for Borgarting og <code>LG-</code> for Gulating.</li>
              <li>Henvis alltid til <strong>avsnitt</strong>, ikke bare til dommen.</li>
            </ul>

            <h3>Ratio eller obiter?</h3>
            <p>Spør: ville resultatet blitt det samme om uttalelsen ble strøket? Hvis ja, er den trolig obiter. Men en grundig
            og prinsipiell obiter-uttalelse fra Høyesterett kan likevel veie mye, og Høyesterett formulerer ofte generelle
            utgangspunkter nettopp for å veilede senere saker.</p>

            <div class="callout tip"><strong>Slik bruker du dommer i en besvarelse</strong>
              <p>Ikke gjenfortell dommen. Si kort hva Høyesterett slo fast, med avsnittshenvisning, og <strong>hvorfor</strong> det er relevant
              for ditt spørsmål. Er det likheter med faktum, eller forskjeller som kan begrunne et annet resultat?</p>
            </div>`,
          quiz: [
            {
              q: "Hva viser bokstaven «S» i HR-2021-1234-S?",
              options: ["Straffesak", "Storkammer", "Sivil sak", "Særavdeling"],
              answer: 1,
              explain: "A = avdeling, S = storkammer, P = plenum og U = ankeutvalget.",
            },
            {
              q: "Hva er et obiter dictum?",
              options: ["Den bærende begrunnelsen", "En uttalelse som ikke var nødvendig for resultatet", "En dissens", "Domsslutningen"],
              answer: 1,
              explain: "Obiter dictum er en bemerkning i forbifarten, og den veier normalt mindre enn ratio decidendi.",
            },
            {
              q: "Hvilken dom veier normalt tyngst?",
              options: ["En enstemmig avdelingsdom fra Høyesterett", "En lagmannsrettsdom", "En høyesterettsdom med dissens 3–2", "En tingrettsdom"],
              answer: 0,
              explain: "Høyesterett veier tyngst, og dissens svekker vekten.",
            },
          ],
        },
        {
          id: "ulovfestet-rett",
          title: "Ulovfestet rett og lovtomme områder",
          minutes: 8,
          content: `
            <p>Store deler av privatretten er <strong>ulovfestet</strong>, eller bare delvis lovfestet. Eksempler er det alminnelige
            culpaansvaret i erstatningsretten, ulovfestet objektivt ansvar, læren om bristende forutsetninger, mange
            alminnelige kontraktsrettslige prinsipper, motregning og deler av tingsretten.</p>

            <h3>Hvordan finner man en ulovfestet regel?</h3>
            <ol>
              <li><strong>Rettspraksis</strong>. Høyesterett formulerer og utvikler de ulovfestede reglene. Dette er hovedkilden.</li>
              <li><strong>Analogi fra lovfestede regler</strong>. For eksempel brukes kjøpslovens regler ofte som uttrykk for
              alminnelige kontraktsrettslige prinsipper utenfor kjøpslovens område.</li>
              <li><strong>Sedvane og fast praksis</strong>.</li>
              <li><strong>Juridisk litteratur</strong>, som systematiserer praksis.</li>
              <li><strong>Reelle hensyn</strong>, som får større plass når det finnes lite annet å bygge på.</li>
            </ol>

            <h3>Hvordan skriver man om ulovfestet rett?</h3>
            <ul>
              <li><strong>Slå fast at regelen gjelder</strong>, med henvisning til rettspraksis. Eksempel: «Det følger av fast rettspraksis at …»</li>
              <li><strong>Formuler vilkårene</strong> slik praksis har utviklet dem.</li>
              <li><strong>Tolk vilkårene</strong> med de kildene som finnes. Ofte blir dette en helhetsvurdering der Høyesterett har pekt ut momenter.</li>
              <li><strong>Subsumer</strong> som ellers.</li>
            </ul>
            <div class="callout"><strong>Lovtomme områder</strong>
              <p>Når verken lov eller praksis gir svar, må du begrunne en løsning ut fra beslektede regler, prinsipper og reelle hensyn.
              Vis hvilke hensyn som trekker i hvilken retning, og ta et standpunkt. Det er nettopp dette læringsutbyttet i JUS215
              kaller «normdanning på lovtomme områder».</p>
            </div>`,
          quiz: [
            {
              q: "Hva er normalt hovedkilden til ulovfestede regler?",
              options: ["Forarbeider", "Rettspraksis", "Forskrifter", "Stortingsdebatter"],
              answer: 1,
              explain: "Ulovfestet rett utvikles først og fremst gjennom rettspraksis, særlig fra Høyesterett.",
            },
            {
              q: "Hvorfor brukes kjøpsloven ofte utenfor sitt eget område?",
              options: ["Fordi den er Grunnlov", "Fordi den kan uttrykke alminnelige kontraktsrettslige prinsipper", "Fordi den gjelder alle avtaler direkte", "Fordi den er EØS-rett"],
              answer: 1,
              explain: "Kjøpsloven anses ofte å gi uttrykk for alminnelige prinsipper, og brukes derfor analogisk.",
            },
          ],
        },
        {
          id: "andre-rettskilder",
          title: "Andre rettskildefaktorer",
          minutes: 7,
          content: `
            <h3>Forvaltningspraksis</h3>
            <p>Hvordan forvaltningen fast og langvarig har praktisert en regel, kan ha vekt, særlig når praksisen er
            <strong>fast, langvarig og kjent</strong>, og når den er <strong>til gunst for borgeren</strong>. Praksis som går
            borgeren imot, kan ikke alene begrunne inngrep. Rundskriv og tolkningsuttalelser, for eksempel fra Lovavdelingen,
            har vekt etter kvaliteten på argumentasjonen.</p>

            <h3>Sedvanerett og privat praksis</h3>
            <p>Langvarig og alminnelig praksis som oppfattes som rettslig bindende, kan bli sedvanerett. Mer praktisk er
            <strong>standardkontrakter og bransjepraksis</strong>, som kan bidra til å fastlegge hva som er avtalt eller
            hva som er bakgrunnsrett.</p>

            <h3>Juridisk litteratur</h3>
            <p>Litteraturen har ingen autoritet i seg selv. Vekten bygger på <strong>argumentenes kvalitet</strong> og forfatterens
            gjennomslag. Brukes ofte til å systematisere praksis og til å finne argumenter. Unngå å skrive «X mener …» som om det avgjør
            spørsmålet. Bruk heller argumentet.</p>

            <h3>Reelle hensyn</h3>
            <p>Vurderinger av hva som er en <strong>god regel</strong>: rimelighet, forutberegnelighet, praktikabilitet, konsekvenser,
            harmoni med resten av rettssystemet og formålet med regelen. Reelle hensyn er en selvstendig rettskildefaktor og ikke din personlige mening.</p>
            <ul>
              <li>Formuler dem <strong>generelt</strong>: «En slik regel vil gi insentiver til …», ikke «det virker urettferdig for A».</li>
              <li>Vekten er større der andre kilder er tause, og mindre på legalitetsområdene.</li>
              <li>Tenk på <strong>begge sider</strong>, for eksempel skadelidtes behov for vern mot skadevolders behov for forutberegnelighet.</li>
            </ul>`,
          quiz: [
            {
              q: "Når har forvaltningspraksis størst vekt?",
              options: ["Når den er ny og til ugunst for borgeren", "Når den er fast, langvarig og til gunst for borgeren", "Når én saksbehandler har uttalt seg", "Aldri"],
              answer: 1,
              explain: "Fast og langvarig praksis til gunst for borgeren kan ha betydelig vekt.",
            },
            {
              q: "Hvordan bør reelle hensyn formuleres?",
              options: ["Som personlige meninger", "Generelt, som vurderinger av hva som er en god regel", "Bare i konklusjonen", "Med sitat fra media"],
              answer: 1,
              explain: "Reelle hensyn er generelle vurderinger av regelens kvalitet og konsekvenser.",
            },
          ],
        },
        {
          id: "eos-og-emk",
          title: "EØS-rett og EMK i norsk metode",
          minutes: 10,
          content: `
            <h3>EØS-retten</h3>
            <ul>
              <li><strong>Homogenitet</strong> er hovedmålet: reglene i EØS skal tolkes og anvendes likt som tilsvarende regler i EU.</li>
              <li><strong>EU-domstolens praksis</strong> er derfor en sentral rettskilde. Etter EØS-avtalen artikkel 6 skal eldre praksis følges.
              Nyere praksis skal tas tilbørlig hensyn til, og i praksis følger norske domstoler også den.</li>
              <li><strong>EFTA-domstolen</strong> gir rådgivende uttalelser til norske domstoler. Uttalelsene er ikke formelt bindende, men har stor vekt.</li>
              <li><strong>Direktiver</strong> må gjennomføres i norsk rett. Norsk rett skal tolkes i samsvar med direktivet så langt det er mulig (direktivkonform tolkning).</li>
              <li><strong>EØS-loven § 2</strong>: lovbestemmelser som gjennomfører EØS-forpliktelser, går foran andre lovbestemmelser som regulerer samme forhold.
              Forrangen gjelder <em>gjennomførte</em> regler. EØS-retten har ikke direkte virkning slik EU-retten har.</li>
              <li>Hvis staten ikke har gjennomført et direktiv riktig, kan det gi <strong>erstatningsansvar for staten</strong>.</li>
            </ul>

            <h3>EMK og andre menneskerettigheter</h3>
            <ul>
              <li><strong>Menneskerettsloven § 2</strong> gjør blant annet EMK til norsk lov. <strong>§ 3</strong> gir den forrang foran annen lovgivning ved motstrid.</li>
              <li><strong>Grunnloven kapittel E</strong> (§§ 92–113) inneholder menneskerettigheter som skal tolkes i lys av de internasjonale forbildene.</li>
              <li><strong>EMDs praksis</strong> er hovedkilden ved tolkningen av EMK. EMD tolker konvensjonen <em>dynamisk</em>, som et «levende instrument».</li>
              <li>Norske domstoler skal anvende EMK slik EMD gjør. Ved tvil om rekkevidden skal de normalt ikke gå lenger i dynamisk tolkning enn EMD selv har gjort.</li>
            </ul>

            <h3>Presumsjonsprinsippet</h3>
            <p>Norsk rett <strong>presumeres å være i samsvar med folkeretten</strong>. Ved tvil velger man den tolkningen av norsk rett som ikke strider
            mot Norges internasjonale forpliktelser.</p>

            <div class="callout tip"><strong>Eksamenstips</strong>
              <p>Spør alltid om spørsmålet har en EØS- eller EMK-side. Det gjelder særlig i forbrukerrett, konkurranserett, personvern,
              arbeidsrett, immaterialrett, straffeprosess og barnevernsrett. Vis at du kjenner forrangsreglene og tolkningsprinsippene, men bruk plass bare når de faktisk spiller inn.</p>
            </div>`,
          quiz: [
            {
              q: "Hva er hovedmålet med EØS-avtalen når det gjelder tolkning?",
              options: ["Nasjonal suverenitet", "Homogenitet med EU-retten", "Å følge Grunnloven", "Å følge forarbeidene"],
              answer: 1,
              explain: "Like regler skal tolkes og anvendes likt i hele EØS.",
            },
            {
              q: "Hvilken bestemmelse gir EMK forrang foran annen norsk lov?",
              options: ["EØS-loven § 2", "Menneskerettsloven § 3", "Grunnloven § 113", "Tvisteloven § 1-1"],
              answer: 1,
              explain: "Menneskerettsloven § 3 gir de inkorporerte konvensjonene forrang ved motstrid.",
            },
            {
              q: "Har EØS-retten direkte virkning i Norge slik EU-retten har i EU-landene?",
              options: ["Ja", "Nei, forrangen gjelder gjennomførte regler (EØS-loven § 2)", "Bare for forordninger", "Bare i strafferett"],
              answer: 1,
              explain: "EØS-retten virker gjennom norsk gjennomføring, og EØS-loven § 2 gir gjennomførte regler forrang.",
            },
          ],
        },
        {
          id: "rettsomrader",
          title: "Metode på ulike rettsområder",
          minutes: 7,
          content: `
            <p>Rettskildebildet er ikke likt overalt. JUS215 legger særlig vekt på forskjellen mellom områder med <strong>strenge krav
            til hjemmel</strong> og områder med <strong>lite lovregulering</strong>.</p>
            <div class="table-wrap"><table class="data">
              <thead><tr><th>Område</th><th>Kjennetegn ved metoden</th></tr></thead>
              <tbody>
                <tr><td><strong>Strafferett</strong></td><td>Strengt legalitetsprinsipp (Grunnloven § 96 og EMK artikkel 7). Ordlyden setter en ytre grense. Det er ingen analogi til ugunst for tiltalte, og tvil skal komme tiltalte til gode.</td></tr>
                <tr><td><strong>Skatterett</strong></td><td>Hjemmelskrav (Grunnloven § 75 bokstav a), men med en viss plass for formålsbetraktninger og ulovfestet omgåelsesnorm, som nå er lovfestet.</td></tr>
                <tr><td><strong>Forvaltningsrett</strong></td><td>Hjemmelskravet øker med hvor inngripende tiltaket er. Forvaltningspraksis har vekt. Domstolene prøver forvaltningens frie skjønn bare begrenset.</td></tr>
                <tr><td><strong>Forbrukerkontraktsrett</strong></td><td>Tett lovregulert, med ufravikelige regler og sterkt EU-preg. Direktivene og EU-domstolens praksis får stor betydning.</td></tr>
                <tr><td><strong>Alminnelig kontraktsrett</strong></td><td>Avtalefrihet. Avtalen er den primære kilden, og bakgrunnsretten er ofte ulovfestet eller bygger på analogier. Reelle hensyn og bransjepraksis får større plass.</td></tr>
                <tr><td><strong>Erstatningsrett</strong></td><td>Delvis lovfestet. Ansvarsgrunnlagene er i stor grad utviklet i rettspraksis, med helhetsvurderinger.</td></tr>
                <tr><td><strong>Tingsrett</strong></td><td>Blanding av eldre lover, ulovfestet rett og sterke hensyn til omsetning og notoritet.</td></tr>
              </tbody>
            </table></div>
            <div class="callout"><strong>Hvorfor varierer det?</strong>
              <p>Fordi verdigrunnlaget veies ulikt. Der staten griper inn overfor borgerne, veier rettssikkerhet og forutberegnelighet tyngst.
              Mellom likestilte private parter er det viktigere å finne rimelige og effektive løsninger.</p>
            </div>`,
          quiz: [
            {
              q: "På hvilket område er det minst rom for analogi til ugunst for borgeren?",
              options: ["Alminnelig kontraktsrett", "Strafferett", "Tingsrett", "Erstatningsrett"],
              answer: 1,
              explain: "Strafferetten har det strengeste legalitetsprinsippet.",
            },
            {
              q: "Hvorfor får reelle hensyn større plass i alminnelig kontraktsrett enn i strafferett?",
              options: ["Fordi kontraktsrett er mindre viktig", "Fordi det er lite lovregulering, og forholdet er mellom likestilte private parter", "Fordi det ikke finnes rettspraksis", "Fordi EMK ikke gjelder"],
              answer: 1,
              explain: "Verdiene veies ulikt. Uten statlig inngrep og med lite lovregulering blir rimelighetshensyn viktigere.",
            },
          ],
        },
      ],
    },

    /* ------------------------------------------------------------------ */
    {
      title: "Skriving og anvendelse",
      description: "Hvordan du får metoden ned på papiret: praktikum, teorioppgave, dommeanalyse, språk og vanlige feil.",
      lessons: [
        {
          id: "praktikum",
          title: "Praktikumsoppgaver",
          minutes: 12,
          content: `
            <p>I en praktikumsoppgave skal du løse en konkret tvist. Sensor ser etter om du <strong>finner de riktige spørsmålene</strong>,
            <strong>bruker rettskildene riktig</strong>, <strong>bruker faktum aktivt</strong> og <strong>prioriterer</strong> det som er tvilsomt.</p>

            <h3>Før du skriver</h3>
            <ol>
              <li>Les oppgaven <strong>to ganger</strong>. Merk partenes påstander og anførsler. De forteller deg hvilke spørsmål sensor vil ha drøftet.</li>
              <li>Legg merke til faktum som virker «unødvendig». Det er nesten alltid med for å brukes i en subsumsjon.</li>
              <li>Lag en <strong>disposisjon</strong>: én overskrift per rettsspørsmål, med vilkårene under.</li>
              <li>Fordel ordene. Med absolutt ordgrense må du bestemme på forhånd hvor mye plass hvert spørsmål skal få.</li>
            </ol>

            <h3>Mal for hvert spørsmål</h3>
            <div class="table-wrap"><table class="data">
              <thead><tr><th>Steg</th><th>Innhold</th><th>Eksempel</th></tr></thead>
              <tbody>
                <tr><td>1. Problemstilling</td><td>Presist, knyttet til partene og til regelen.</td><td>«Spørsmålet er om B kan heve kjøpet fordi bilen hadde en mangel.»</td></tr>
                <tr><td>2. Rettslig grunnlag</td><td>Hjemmel, med de relevante ordene i lovteksten.</td><td>«Etter kjøpsloven § 39 første ledd kan kjøperen heve dersom mangelen er et vesentlig kontraktsbrudd.»</td></tr>
                <tr><td>3. Tolkning</td><td>Bare der vilkåret er tvilsomt. Bruk rettskildene i en bevisst rekkefølge.</td><td>«Hva som er "vesentlig", beror på en helhetsvurdering … (forarbeider, rettspraksis)».</td></tr>
                <tr><td>4. Subsumsjon</td><td>Bruk faktum aktivt og vurder argumenter for og mot.</td><td>«Mangelen gjorde bilen ubrukelig i tre uker, men selgeren tilbød retting …»</td></tr>
                <tr><td>5. Konklusjon</td><td>Klar, på det spørsmålet du stilte.</td><td>«B kan derfor ikke heve.»</td></tr>
              </tbody>
            </table></div>

            <h3>Prioritering er alt</h3>
            <ul>
              <li><strong>Uproblematiske vilkår</strong> fortjener én setning: «Det er klart at A er "selger" etter § 2.»</li>
              <li><strong>Tvilsomme vilkår</strong> skal ha mesteparten av plassen. Det er der karakteren avgjøres.</li>
              <li>Ikke drøft spørsmål partene ikke er uenige om, med mindre oppgaven ber om det.</li>
            </ul>

            <h3>Subsidiære drøftelser</h3>
            <p>Hvis du konkluderer på et spørsmål slik at resten faller bort, men oppgaven tydelig forutsetter at senere spørsmål skal drøftes,
            drøft dem <strong>subsidiært</strong>: «Dersom … likevel skulle anses oppfylt, blir spørsmålet …». Står det i oppgaveteksten at
            du skal drøfte alle spørsmål, gjør du det uansett.</p>

            <div class="callout tip"><strong>Det sensor elsker</strong>
              <p>Presise problemstillinger, korte og treffende henvisninger, faktum brukt i subsumsjonen, argumenter på begge sider
              og en tydelig konklusjon. Du skal være hakket mer sikker der kildene er klare og ærlig usikker der de ikke er det.</p>
            </div>`,
          quiz: [
            {
              q: "Hvordan bør et uproblematisk vilkår behandles?",
              options: ["Grundig drøftelse med alle rettskilder", "Kort konstatering i én setning", "Det skal utelates helt", "Det skal behandles subsidiært"],
              answer: 1,
              explain: "Vis at du har sett vilkåret, men bruk plassen på det som er tvilsomt.",
            },
            {
              q: "Hva er den beste kilden til å finne ut hvilke spørsmål som skal drøftes?",
              options: ["Pensumlisten", "Partenes påstander og anførsler i oppgaveteksten", "Forrige års eksamen", "Lengden på faktum"],
              answer: 1,
              explain: "Anførslene viser hva partene er uenige om, og det er dette sensor forventer drøftet.",
            },
            {
              q: "Du konkluderer med at det ikke foreligger en mangel, men oppgaven spør også om heving. Hva gjør du?",
              options: ["Stopper der", "Drøfter heving subsidiært", "Endrer konklusjonen", "Skriver at spørsmålet ikke kan løses"],
              answer: 1,
              explain: "Subsidiære drøftelser sikrer at du får vist kunnskap om alle spørsmålene oppgaven legger opp til.",
            },
          ],
        },
        {
          id: "teorioppgave",
          title: "Teorioppgaver",
          minutes: 8,
          content: `
            <p>En teorioppgave tester om du forstår et rettsområde eller et metodetema i <strong>sammenheng</strong>. Sensor ser etter
            struktur, presisjon, egne refleksjoner og evnen til å se linjer mellom reglene. Det handler ikke om å skrive ned alt du kan.</p>

            <h3>Les oppgaveteksten nøye</h3>
            <ul>
              <li><strong>«Gi en fremstilling av …»</strong>: systematisk oversikt, med drøftelse av de viktigste tolkningsspørsmålene.</li>
              <li><strong>«Drøft …»</strong>: krever problematisering, argumenter for og mot, og egne standpunkter.</li>
              <li><strong>«… og vurder …»</strong>: ofte en åpning for rettspolitiske vurderinger (de lege ferenda). Hold dem atskilt fra gjeldende rett.</li>
            </ul>

            <h3>Struktur</h3>
            <ol>
              <li><strong>Innledning</strong>: tema, presisering av hva oppgaven spør om, avgrensning og en kort plan for besvarelsen.</li>
              <li><strong>Hoveddel</strong>: en logisk inndeling, for eksempel etter vilkår, etter rettsvirkninger eller etter hovedproblemer.
              Overskriftene bør vise at du har forstått systemet.</li>
              <li><strong>Avslutning</strong>: kort sammenfatning av hovedlinjer eller vurderinger. Ikke gjenta hele besvarelsen.</li>
            </ol>

            <h3>Slik løfter du besvarelsen</h3>
            <ul>
              <li>Forklar <strong>hvorfor</strong> reglene er som de er, ved å vise til hensynene bak.</li>
              <li>Vis <strong>sammenhenger</strong> med beslektede regler og rettsområder.</li>
              <li>Bruk <strong>små eksempler</strong> for å konkretisere vage vilkår.</li>
              <li>Pek på <strong>uavklarte spørsmål</strong> og ta stilling til dem.</li>
              <li>I metodeoppgaver (JUS215): knytt drøftelsen til verdigrunnlaget og rettskildeprinsippene.</li>
            </ul>
            <div class="callout warn"><strong>Avgrensning med vett</strong>
              <p>Avgrens bare mot det som naturlig kunne vært tatt med, og begrunn kort hvorfor. Lange avgrensninger stjeler ord og signaliserer usikkerhet.</p>
            </div>`,
          quiz: [
            {
              q: "Hva kjennetegner en god teorioppgave?",
              options: ["Mest mulig pensumstoff", "Struktur som viser forståelse av systemet, og egne refleksjoner", "Lange sitater fra lærebøker", "Ingen overskrifter"],
              answer: 1,
              explain: "Struktur og forståelse av sammenhenger er det sensor ser etter.",
            },
            {
              q: "Hvordan skal rettspolitiske vurderinger behandles?",
              options: ["Blandes inn i gjeldende rett", "Holdes atskilt fra fremstillingen av gjeldende rett", "Aldri tas med", "Bare i innledningen"],
              answer: 1,
              explain: "Skill tydelig mellom de lege lata og de lege ferenda.",
            },
          ],
        },
        {
          id: "dommeanalyse",
          title: "Dommeanalyse: lese en dom i rettskildeperspektiv",
          minutes: 8,
          content: `
            <p>Å kunne lese og analysere juridiske tekster, særlig dommer, i et rettskildeperspektiv er et eget læringsutbytte i JUS215.
            Det er også en ferdighet du bruker hele karrieren.</p>

            <h3>Sjekkliste for dommeanalyse</h3>
            <ol>
              <li><strong>Saksforholdet</strong>: hva skjedde, og hvem er partene? Skriv det med 2–3 setninger.</li>
              <li><strong>Rettsspørsmålet</strong>: hva skulle Høyesterett ta stilling til? Er det et tolkningsspørsmål, et subsumsjonsspørsmål eller et bevisspørsmål?</li>
              <li><strong>Partenes anførsler</strong>: hvilke argumenter ble fremmet?</li>
              <li><strong>Rettskildebruken</strong>: hvilke kilder bruker retten (ordlyd, forarbeider, praksis, EMK/EØS, reelle hensyn)? Hvilken vekt får de, og hvordan løses konflikter mellom dem?</li>
              <li><strong>Den generelle regelen</strong>: formuler den rettssetningen dommen kan stå for (ratio). Hva er obiter?</li>
              <li><strong>Subsumsjonen</strong>: hvilke faktiske forhold var avgjørende?</li>
              <li><strong>Dissens</strong>: hvor ligger uenigheten? Er den metodisk eller konkret?</li>
              <li><strong>Prejudikatverdi</strong>: hvor langt rekker dommen? Hvilke saker vil den få betydning for?</li>
              <li><strong>Vurdering</strong>: er rettskildebruken overbevisende? Hvilke alternativer fantes?</li>
            </ol>
            <div class="callout tip"><strong>Øvelse</strong>
              <p>Velg en fersk avdelingsdom fra Høyesterett på et fag du har hatt (finnes gratis på domstol.no og lovdata.no). Skriv en analyse
              på én side etter sjekklisten. Gjør dette én gang i uken, så blir du raskt god.</p>
            </div>`,
          quiz: [
            {
              q: "Hvilket punkt handler om hvor langt en dom rekker for senere saker?",
              options: ["Saksforholdet", "Partenes anførsler", "Prejudikatverdi", "Subsumsjonen"],
              answer: 2,
              explain: "Prejudikatverdien sier noe om hvilke senere saker dommen får betydning for.",
            },
            {
              q: "Hva er viktigst å få fram i en rettskildeanalyse av en dom?",
              options: ["Navnene på dommerne", "Hvilke kilder retten brukte, hvilken vekt de fikk og hvordan konflikter ble løst", "Hvor lang dommen er", "Hvem som vant"],
              answer: 1,
              explain: "Rettskildeperspektivet handler om hvordan retten begrunnet resultatet med rettskildene.",
            },
          ],
        },
        {
          id: "sprak-og-henvisning",
          title: "Juridisk språk og henvisningsteknikk",
          minutes: 7,
          content: `
            <h3>Klart språk vinner</h3>
            <ul>
              <li><strong>Korte setninger</strong>. Én tanke per setning.</li>
              <li><strong>Presise ord</strong>. Bruk lovens begreper konsekvent: skriver loven «vesentlig kontraktsbrudd», skal du ikke skrive «alvorlig mislighold».</li>
              <li><strong>Aktive formuleringer</strong>: «Høyesterett la vekt på …» i stedet for «Det ble lagt vekt på …».</li>
              <li><strong>Unngå fyllord</strong> som «det kan sies at», «på mange måter» og «i utgangspunktet» (med mindre du faktisk mener et rettslig utgangspunkt).</li>
              <li><strong>Signalord</strong> som viser argumentasjonen: «Etter ordlyden …», «Dette støttes av …», «I motsatt retning trekker …», «Etter en samlet vurdering …».</li>
            </ul>

            <h3>Henvisninger</h3>
            <div class="table-wrap"><table class="data">
              <thead><tr><th>Kilde</th><th>Slik henviser du</th></tr></thead>
              <tbody>
                <tr><td>Lov</td><td><code>avtaleloven § 36 første ledd første punktum</code></td></tr>
                <tr><td>Grunnloven</td><td><code>Grunnloven § 113</code></td></tr>
                <tr><td>Forarbeider</td><td><code>Prop. 100 L (2019–2020) s. 45</code>, <code>NOU 2019: 5 s. 120</code>, <code>Innst. 200 L (2019–2020)</code></td></tr>
                <tr><td>Høyesterett etter 2016</td><td><code>HR-2020-1234-A avsnitt 45</code></td></tr>
                <tr><td>Høyesterett før 2016</td><td><code>Rt. 2008 s. 1234 avsnitt 45</code></td></tr>
                <tr><td>EMD</td><td>Sakens navn og år, for eksempel <code>Strand Lobben m.fl. mot Norge (2019)</code></td></tr>
                <tr><td>Litteratur</td><td>Forfatter, tittel, utgave, år og side</td></tr>
              </tbody>
            </table></div>
            <p>Under skoleeksamen holder det med korte, presise henvisninger. Bruk kortnavn på lovene konsekvent, og husk avsnittsnummer for dommer.</p>

            <div class="callout"><strong>Ordgrenser</strong>
              <p>UiB bruker absolutte ordgrenser på skoleeksamen (JUS215: 3000 ord, JUS214-1: 4000 ord, JUS347: 4500 ord).
              Klart, kort språk er derfor ikke bare pent. Det frigjør ord til drøftelsene som gir uttelling.</p>
            </div>`,
          quiz: [
            {
              q: "Hvordan henviser du til en høyesterettsdom avsagt i 2020?",
              options: ["Rt. 2020 s. 1234", "HR-2020-1234-A avsnitt 45", "Høyesterett 2020", "NOU 2020: 1234"],
              answer: 1,
              explain: "Fra 2016 brukes HR-nummer med avsnittshenvisning.",
            },
            {
              q: "Loven bruker begrepet «vesentlig kontraktsbrudd». Hva bør du gjøre?",
              options: ["Variere med synonymer", "Bruke lovens begrep konsekvent", "Oversette til engelsk", "Unngå begrepet"],
              answer: 1,
              explain: "Konsekvent begrepsbruk viser presisjon og unngår misforståelser.",
            },
          ],
        },
        {
          id: "vanlige-feil",
          title: "Vanlige feil og en sjekkliste",
          minutes: 6,
          content: `
            <h3>De vanligste feilene</h3>
            <ol>
              <li><strong>Drøfting uten hjemmel</strong>: du drøfter rimelighet før du har funnet regelen.</li>
              <li><strong>Gjengivelse i stedet for tolkning</strong>: du siterer lovteksten, men tolker ikke det tvilsomme ordet.</li>
              <li><strong>Manglende subsumsjon</strong>: du har perfekt rettsregel, men bruker ikke faktum.</li>
              <li><strong>Feil prioritering</strong>: lang drøftelse av det opplagte og kort behandling av det vanskelige.</li>
              <li><strong>Kildelister uten vekting</strong>: du skriver «forarbeidene sier X, en dom sier Y, litteraturen sier Z» uten å si hva som veier mest og hvorfor.</li>
              <li><strong>Obiter behandlet som ratio</strong>, eller gamle dommer brukt uten å vurdere senere utvikling.</li>
              <li><strong>Reelle hensyn som synsing</strong>: «Det virker urimelig» uten generell begrunnelse.</li>
              <li><strong>Sammenblanding av de lege lata og de lege ferenda</strong>.</li>
              <li><strong>Problemstillinger som ikke stemmer med konklusjonen</strong>: du spør om én ting og svarer på en annen.</li>
              <li><strong>EØS- og EMK-siden overses</strong> der den er relevant, eller brukes der den ikke er det.</li>
            </ol>

            <h3>Sjekkliste før innlevering</h3>
            <ul>
              <li>☐ Har hvert spørsmål en presis problemstilling og en konklusjon som svarer på den?</li>
              <li>☐ Er hjemmelen angitt for hver regel?</li>
              <li>☐ Har jeg brukt mest plass på de tvilsomme spørsmålene?</li>
              <li>☐ Har jeg brukt faktum aktivt i subsumsjonen?</li>
              <li>☐ Har jeg vektet kildene og ikke bare listet dem opp?</li>
              <li>☐ Er henvisningene presise, med avsnitt og ledd?</li>
              <li>☐ Er jeg innenfor ordgrensen?</li>
            </ul>`,
          quiz: [
            {
              q: "Hva er feilen i «Forarbeidene sier X, en dom sier Y, og litteraturen sier Z. Svaret er derfor X»?",
              options: ["For mange kilder", "Kildene er ikke vektet eller begrunnet", "Litteratur er ikke relevant", "Det er ingen feil"],
              answer: 1,
              explain: "Du må forklare hvorfor én kilde veier tyngre enn de andre.",
            },
            {
              q: "Hva er manglende subsumsjon?",
              options: ["Å glemme hjemmelen", "Å ikke anvende regelen på faktum", "Å skrive for kort konklusjon", "Å ikke sitere litteratur"],
              answer: 1,
              explain: "Uten subsumsjon blir drøftelsen teori uten anvendelse på saken.",
            },
          ],
        },
      ],
    },
  ],

  glossary: [
    { term: "Analogi", def: "Å anvende en regel på et tilfelle den ikke dekker, fordi hensynene er de samme." },
    { term: "Antitetisk tolkning", def: "Motsetningsslutning: når regelen bare nevner A, gjelder den ikke B." },
    { term: "De lege ferenda", def: "Slik retten bør være (rettspolitikk)." },
    { term: "De lege lata", def: "Slik retten er (gjeldende rett)." },
    { term: "Direktivkonform tolkning", def: "Norsk rett tolkes så langt det er mulig i samsvar med EØS-direktiver den gjennomfører." },
    { term: "Dissens", def: "Uenighet mellom dommerne. Dissens svekker normalt en doms vekt som prejudikat." },
    { term: "EØS-loven § 2", def: "Gir lovbestemmelser som gjennomfører EØS-forpliktelser, forrang foran andre lovbestemmelser om samme forhold." },
    { term: "Forarbeider", def: "Dokumentene fra lovarbeidet: NOU, høringsnotat, proposisjon og innstilling." },
    { term: "Harmoniseringsprinsipper", def: "Prinsipper for å samordne kilder som peker i ulike retninger, som lex superior, lex specialis og lex posterior." },
    { term: "Hjemmel", def: "Rettslig grunnlag for et krav eller et inngrep." },
    { term: "Homogenitet", def: "Målet om at EØS-reglene skal tolkes og anvendes likt som tilsvarende regler i EU." },
    { term: "Innskrenkende tolkning", def: "Regelen anvendes på færre tilfeller enn ordlyden dekker." },
    { term: "Legalitetsprinsippet", def: "Inngrep overfor borgerne krever hjemmel i lov (Grunnloven § 113)." },
    { term: "Lex posterior", def: "Den yngre regelen går foran den eldre." },
    { term: "Lex specialis", def: "Den spesielle regelen går foran den generelle." },
    { term: "Lex superior", def: "Regelen med høyest rang går foran (Grunnloven, så lov, så forskrift)." },
    { term: "Menneskerettsloven § 3", def: "Gir EMK og de andre inkorporerte konvensjonene forrang foran annen norsk lov." },
    { term: "Obiter dictum", def: "Uttalelse i en dom som ikke var nødvendig for resultatet." },
    { term: "Plenum / storkammer", def: "Høyesterett med alle dommerne (plenum) eller 11 dommere (storkammer) i særlig viktige saker." },
    { term: "Prejudikat", def: "Avgjørelse, særlig fra Høyesterett, som gir føringer for senere saker." },
    { term: "Presiserende tolkning", def: "Valg av én av flere mulige forståelser innenfor ordlyden." },
    { term: "Presumsjonsprinsippet", def: "Norsk rett presumeres å være i samsvar med folkeretten." },
    { term: "Ratio decidendi", def: "Den bærende begrunnelsen for resultatet i en dom." },
    { term: "Reelle hensyn", def: "Vurderinger av hva som er en god regel: rimelighet, konsekvenser og praktikabilitet." },
    { term: "Rettskildefaktor", def: "En type argument som er relevant for å fastlegge gjeldende rett, for eksempel lov, forarbeider eller rettspraksis." },
    { term: "Sedvanerett", def: "Langvarig og alminnelig praksis som oppfattes som rettslig bindende." },
    { term: "Subsumsjon", def: "Å anvende vilkårene i en rettsregel på et konkret faktum." },
    { term: "Utvidende tolkning", def: "Regelen anvendes på flere tilfeller enn ordlyden naturlig dekker." },
  ],
};
