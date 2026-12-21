/* ==========================================================================
   Kurs: Obligasjonsrett (JUS231 ved UiB)
   --------------------------------------------------------------------------
   Følger læringsutbyttet i JUS231 Obligasjonsrett (28 sp, høst), som dekker
   både kontraktsrett og pengekravsrett (tidligere JUS131 og JUS132).
   Samme struktur som de andre kursene – se investment-banking.js.
   Paragrafhenvisninger er til gjeldende lover på lovdata.no; sjekk alltid
   lovteksten selv, og bruk kjernelitteraturen i Leganto.
   ========================================================================== */

window.COURSES = window.COURSES || {};

COURSES["obligasjonsrett"] = {
  title: "Obligasjonsrett",
  icon: "🤝",
  intro: `
    <p>Obligasjonsretten handler om <strong>skyldforhold</strong>: at én person kan kreve noe av en annen. Sett fra kreditor
    er det et krav, sett fra debitor en forpliktelse. Ytelsen kan være en naturalytelse (levere en bil, bygge et hus) eller
    en pengeytelse (betale kjøpesummen).</p>
    <p>Kurset følger læringsutbyttet i <a href="https://www.uib.no/studier/emner/jus231" target="_blank" rel="noopener">JUS231 Obligasjonsrett</a>
    ved UiB. Emnet har tre hovedspørsmål, og kurset er bygget rundt dem:</p>
    <ol>
      <li><strong>Hva skal ytes?</strong> Avtalen, tolkning og bakgrunnsretten.</li>
      <li><strong>Hva kan kreves når ytelsen svikter?</strong> Misligholdsbeføyelsene.</li>
      <li><strong>Når faller kravet bort på annen måte enn ved oppfyllelse?</strong> Reklamasjon, passivitet og foreldelse.</li>
    </ol>
    <p>I tillegg kommer de allmenne reglene som gjelder alle krav uansett grunnlag: betaling, motregning, renter, samskyld og
    regress, oppgjørskorreksjon og personskifte.</p>
    <div class="callout"><strong>Avgrensning</strong>
      <p>Avtaleinngåelse og ugyldighet (avtaleloven §§ 28–33) forutsettes kjent fra JUS212 Avtalerett, og stiftelse av
      erstatningskrav utenfor kontrakt fra JUS213 Erstatningsrett. Erstatning for kontraktsbrudd og for brudd på plikter
      før avtalen er inngått, hører derimot til JUS231. Rettsvern og prioritet mellom flere som vil ha det samme kravet,
      hører til <a href="fagkart-juss.html#allmenn-formuerett">JUS347 Allmenn formuerett</a>.</p>
    </div>
    <div class="callout tip"><strong>Slik bruker du kurset</strong>
      <p>Ha lovteksten åpen på Lovdata mens du leser, særlig kjøpsloven, forbrukerkjøpsloven og foreldelsesloven. Les
      paragrafene det vises til, og prøv deretter verktøyet på en gammel eksamensoppgave. I
      <a href="fagkart-juss.html#obligasjonsrett">jusskartet</a> kan du krysse av for læringsutbyttet. Kurset bygger på
      <a href="juridisk-metode.html">juridisk metode</a>.</p>
    </div>`,
  modules: [
    /* ------------------------------------------------------------------ */
    {
      title: "Grunnlaget",
      description: "Hva obligasjonsrett er, hvilke hensyn som styrer faget, og hvordan du finner ut hva som skal ytes.",
      lessons: [
        {
          id: "oblig-hva-er",
          title: "Hva er obligasjonsrett?",
          minutes: 8,
          content: `
            <p>Et <strong>skyldforhold</strong> er et rettsforhold der en kreditor kan kreve en ytelse av en debitor. I en
            gjensidig kontrakt er begge parter både kreditor og debitor: selgeren skylder tingen og har krav på betaling,
            kjøperen skylder betaling og har krav på tingen.</p>

            <h3>Grunnlaget for kravet</h3>
            <div class="table-wrap"><table class="data">
              <thead><tr><th>Grunnlag</th><th>Eksempler</th></tr></thead>
              <tbody>
                <tr><td><strong>Kontrakt</strong></td><td>Kjøp, tjenester (håndverker, rådgiver), entreprise, leie, lån. Dette er kjernen i faget.</td></tr>
                <tr><td><strong>Erstatning</strong></td><td>Skadeerstatning utenfor kontrakt. Stiftelsen hører til erstatningsretten, men kravet følger deretter de allmenne kravsreglene.</td></tr>
                <tr><td><strong>Enkeltvedtak</strong></td><td>For eksempel et krav på tilbakebetaling av en offentlig ytelse.</td></tr>
                <tr><td><strong>Regress</strong></td><td>En av flere skyldnere har betalt hele gjelden og krever sin andel av de andre.</td></tr>
                <tr><td><strong>Ugrunnet berikelse</strong></td><td>Noen har fått en fordel på bekostning av en annen uten rettslig grunn.</td></tr>
              </tbody>
            </table></div>

            <h3>Grunnleggende hensyn</h3>
            <p>Læringsutbyttet krever at du kjenner hensynene bak reglene. Dem bruker du når du tolker reglene og når du
            vurderer dem kritisk:</p>
            <ul>
              <li><strong>Avtalefrihet og avtalebundethet</strong> (<em>pacta sunt servanda</em>): partene bestemmer selv, og avtaler skal holdes.</li>
              <li><strong>Lojalitet</strong>: partene skal ta rimelig hensyn til hverandres interesser, både før og under kontraktsforholdet.</li>
              <li><strong>Risikoplassering</strong>: hvem bør bære risikoen for en hendelse? Ofte den som best kan kontrollere, forutse eller forsikre seg mot den.</li>
              <li><strong>Balanse mellom ytelsene</strong>: kontrakten er et bytte, og misligholdsbeføyelsene skal gjenopprette balansen.</li>
              <li><strong>Effektivitet og omsetningshensyn</strong>: partene trenger raske og forutsigbare avklaringer. Derfor finnes reklamasjonsfrister og foreldelse.</li>
              <li><strong>Vern av den svakere parten</strong>: forbrukere og andre i en svakere stilling vernes av ufravikelige regler.</li>
            </ul>

            <div class="callout"><strong>Fakta om emnet</strong>
              <p>28 studiepoeng, høst. Undervisningen består av forelesninger, storgrupper og oppgaveinnleveringer med kommentering
              av andres besvarelser. Det er én obligatorisk midtveisoppgave (7 dager, 3000 ord) som må være godkjent før eksamen.
              Eksamen er en digital skoleeksamen på 6 timer.</p>
            </div>`,
          quiz: [
            {
              q: "Hvilket av disse er IKKE et grunnlag for krav som JUS231 omfatter?",
              options: ["Kontrakt", "Ugrunnet berikelse", "Regress", "Arverett etter loven"],
              answer: 3,
              explain: "Arv hører til arveretten. JUS231 omfatter kontraktskrav og krav på andre grunnlag som erstatning, enkeltvedtak, regress og ugrunnet berikelse.",
            },
            {
              q: "Hvor hører reglene om ugyldighet etter avtaleloven §§ 28–33 hjemme i studiet?",
              options: ["JUS231 Obligasjonsrett", "JUS212 Avtalerett", "JUS347 Allmenn formuerett", "JUS213 Erstatningsrett"],
              answer: 1,
              explain: "Avtaleinngåelse og ugyldighet forutsettes kjent fra JUS212. JUS231 bygger videre på dem.",
            },
          ],
        },
        {
          id: "oblig-metode",
          title: "Avtale, bakgrunnsrett og metode",
          minutes: 10,
          content: `
            <p>Obligasjonsretten har egne metodiske utfordringer. Det er disse læringsutbyttet sikter til når det snakker om
            «obligasjonsrettens særlige metodiske utfordringer».</p>

            <h3>1. Avtalen først, så bakgrunnsretten</h3>
            <p>Utgangspunktet er alltid <strong>avtalen</strong>. Den tolkes etter de reglene du kjenner fra JUS212. Der avtalen
            ikke gir svar, fylles den ut med <strong>bakgrunnsrett</strong>: lovfestede eller ulovfestede regler. Bakgrunnsretten
            er som regel <em>deklaratorisk</em>, det vil si at partene kan avtale noe annet (se for eksempel kjøpsloven § 3).</p>

            <h3>2. Ufravikelige regler går foran avtalen</h3>
            <p>Noen regler er <em>preseptoriske</em> og kan ikke fravikes til skade for den de skal verne. Viktigst er
            forbrukerlovgivningen (for eksempel forbrukerkjøpsloven § 3). Da blir rekkefølgen:</p>
            <ol>
              <li>Ufravikelige regler.</li>
              <li>Avtalen, slik den tolkes og eventuelt fylles ut.</li>
              <li>Deklaratorisk bakgrunnsrett, lovfestet eller ulovfestet.</li>
            </ol>

            <h3>3. Lovgivningen er fragmentarisk</h3>
            <p>Norge har ingen alminnelig obligasjonslov. Vi har lover for enkelte kontraktstyper: kjøpsloven,
            forbrukerkjøpsloven, avhendingslova, håndverkertjenesteloven, bustadoppføringslova, husleieloven og
            finansavtaleloven. Mange kontrakter (for eksempel konsulentavtaler, tjenester mellom næringsdrivende og
            de fleste entrepriser) har ingen lov. Da må du spørre:</p>
            <ul>
              <li>Finnes det et <strong>ulovfestet prinsipp</strong> som gjelder for kontrakter generelt?</li>
              <li>Kan en lovregel brukes <strong>analogisk</strong>? Kjøpsloven er ofte modell for andre kontraktstyper, men vurder om hensynene passer.</li>
              <li>Er det en <strong>standardkontrakt</strong> eller bransjepraksis (for eksempel NS 8405 og NS 8407 i entreprise) som gir uttrykk for hva som er normalt?</li>
            </ul>

            <h3>4. Lov og ulovfestede prinsipper virker sammen</h3>
            <p>Lovene bygger på og påvirker de ulovfestede prinsippene. Et eksempel er kontrollansvaret i kjøpsloven § 27, som
            har fått betydning langt utenfor kjøpsretten. Du må kunne argumentere for <em>når</em> en lovregel gir uttrykk for et
            alminnelig prinsipp, og når den er en særregel.</p>

            <h3>5. Sikre og usikre løsninger</h3>
            <p>Læringsutbyttet krever at du skiller mellom sikre og usikre løsninger, og argumenterer forsvarlig når svaret er
            usikkert. I praksis betyr det: slå raskt fast det som er klart, bruk plassen på det som er tvilsomt, og si fra hvor
            sikker konklusjonen er.</p>

            <div class="callout tip"><strong>Eksamenstips</strong>
              <p>Start drøftelsen med å slå fast hvilket regelsett som gjelder: Er det et forbrukerkjøp? Er loven fravikelig? Har
              partene avtalt noe? Det avgjør hele resten av besvarelsen, og mange mister poeng fordi de bruker kjøpsloven der
              forbrukerkjøpsloven gjelder.</p>
            </div>`,
          quiz: [
            {
              q: "En næringsdrivende selger en maskin til en annen næringsdrivende. Kontrakten sier at kjøper ikke kan heve. Hva er utgangspunktet?",
              options: [
                "Klausulen er ugyldig fordi kjøpsloven er ufravikelig",
                "Klausulen gjelder fordi kjøpsloven er deklaratorisk (§ 3), med forbehold for avtaleloven § 36",
                "Forbrukerkjøpsloven gjelder",
                "Kjøper kan alltid heve ved vesentlig mislighold",
              ],
              answer: 1,
              explain: "Kjøpsloven kan fravikes ved avtale. Klausulen kan likevel tenkes satt til side eller lempet etter § 36 hvis den er urimelig.",
            },
            {
              q: "Hva gjør du når det ikke finnes noen lov for kontraktstypen?",
              options: [
                "Konkluderer med at det ikke finnes regler",
                "Bruker kjøpsloven direkte",
                "Ser etter ulovfestede prinsipper, vurderer analogi fra lovregler og ser på standardkontrakter og praksis",
                "Bruker forbrukerkjøpsloven",
              ],
              answer: 2,
              explain: "Lovgivningen er fragmentarisk. Da bygger du på ulovfestede prinsipper, analogier der hensynene passer, og bransjepraksis.",
            },
          ],
        },
        {
          id: "kontraktstyper-og-tolkning",
          title: "Kontraktstyper og hva som skal ytes",
          minutes: 8,
          content: `
            <p>For å vite om det foreligger mislighold, må du først vite <strong>hva som skulle ytes</strong>. Det fastlegges ved
            tolkning av avtalen og utfylling med bakgrunnsretten.</p>

            <h3>De viktigste kontraktstypene</h3>
            <div class="table-wrap"><table class="data">
              <thead><tr><th>Type</th><th>Regelverk</th><th>Særtrekk</th></tr></thead>
              <tbody>
                <tr><td><strong>Kjøp av løsøre</strong></td><td>Kjøpsloven / forbrukerkjøpsloven</td><td>Modellen for mye av faget. Forbrukerkjøp er ufravikelig.</td></tr>
                <tr><td><strong>Fast eiendom</strong></td><td>Avhendingslova</td><td>Stor vekt på opplysningsplikt og undersøkelsesplikt. Mye praksis om «som den er».</td></tr>
                <tr><td><strong>Tjenester til forbruker</strong></td><td>Håndverkertjenesteloven</td><td>Arbeid på ting og fast eiendom.</td></tr>
                <tr><td><strong>Ny bolig til forbruker</strong></td><td>Bustadoppføringslova</td><td>Lovfestet dagmulkt og avbestilling.</td></tr>
                <tr><td><strong>Entreprise mellom profesjonelle</strong></td><td>Ingen lov. NS 8405 og NS 8407 m.fl.</td><td>Endringer, varsler og preklusjon står sentralt.</td></tr>
                <tr><td><strong>Leie</strong></td><td>Husleieloven (bolig er delvis ufravikelig)</td><td>Langvarig forhold. Lojalitetsplikt.</td></tr>
                <tr><td><strong>Lån og kreditt</strong></td><td>Finansavtaleloven</td><td>Sterkt forbrukervern og EU-basert.</td></tr>
              </tbody>
            </table></div>

            <h3>Hva er kontraktsmessig ytelse?</h3>
            <p>Ved kjøp avgjør kjøpsloven § 17 om tingen er i samsvar med kontrakten. Den skal svare til avtalen om art,
            mengde, kvalitet og andre egenskaper, og i tillegg passe for vanlige formål og for et særlig formål selgeren
            forsto. Kjøpsloven § 18 gjelder opplysninger fra selgeren, og § 19 gjelder salg «som den er». For tjenester er
            standarden ofte at arbeidet skal utføres <strong>fagmessig</strong> og med tilbørlig omsorg for oppdragsgiverens
            interesser.</p>

            <h3>Tolkning av ulike kontraktstyper</h3>
            <ul>
              <li><strong>Individuelt framforhandlede avtaler</strong>: partenes felles forståelse og formålet veier tungt.</li>
              <li><strong>Standardkontrakter («agreed documents»)</strong>: tolkes mer objektivt, med vekt på ordlyd og systematikk, fordi de skal forstås likt av alle i bransjen.</li>
              <li><strong>Standardvilkår laget av én part</strong>: uklarhetsregelen kan slå inn mot den som utformet vilkårene, særlig overfor forbrukere.</li>
              <li><strong>Langvarige kontrakter</strong>: lojalitet og partenes etterfølgende opptreden har større betydning.</li>
            </ul>`,
          quiz: [
            {
              q: "Hvilken bestemmelse avgjør hovedsakelig om en solgt ting har en mangel i et kjøp mellom næringsdrivende?",
              options: ["Avtaleloven § 36", "Kjøpsloven § 17", "Forbrukerkjøpsloven § 15", "Foreldelsesloven § 2"],
              answer: 1,
              explain: "Kjøpsloven § 17 angir kravene til tingen. Forbrukerkjøpsloven § 15 er den tilsvarende regelen i forbrukerkjøp.",
            },
            {
              q: "Hvorfor tolkes standardkontrakter som NS 8407 mer objektivt enn individuelle avtaler?",
              options: [
                "Fordi de er lover",
                "Fordi de skal forstås likt av alle som bruker dem, uavhengig av partene",
                "Fordi uklarhetsregelen ikke gjelder",
                "Fordi de alltid er ufravikelige",
              ],
              answer: 1,
              explain: "Standardkontrakter brukes av mange. Forutberegnelighet tilsier at de tolkes likt, med vekt på ordlyd og systematikk.",
            },
          ],
        },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      title: "Kontraktsbrudd og beføyelser",
      description: "Hva som er mislighold, og hvilke krav den andre parten da kan gjøre gjeldende.",
      lessons: [
        {
          id: "mislighold",
          title: "Mislighold: forsinkelse og mangel",
          minutes: 9,
          content: `
            <p><strong>Mislighold</strong> (kontraktsbrudd) er at en part ikke oppfyller som avtalt. Det er det felles
            vilkåret for alle misligholdsbeføyelsene. De viktigste formene er:</p>
            <div class="table-wrap"><table class="data">
              <thead><tr><th>Form</th><th>Innhold</th><th>Kjøpsloven</th></tr></thead>
              <tbody>
                <tr><td><strong>Forsinkelse</strong></td><td>Ytelsen kommer ikke til rett tid.</td><td>§ 22 flg.</td></tr>
                <tr><td><strong>Mangel</strong></td><td>Ytelsen er ikke som avtalt.</td><td>§§ 17–21 og § 30 flg.</td></tr>
                <tr><td><strong>Rettsmangel</strong></td><td>En tredjeperson har rett til tingen.</td><td>§ 41</td></tr>
                <tr><td><strong>Kjøperens mislighold</strong></td><td>Betaler ikke eller medvirker ikke.</td><td>§ 51 flg.</td></tr>
              </tbody>
            </table></div>

            <h3>Risiko og tidspunkt</h3>
            <p>Om tingen er mangelfull, avgjøres som hovedregel på det tidspunktet <strong>risikoen går over</strong> på kjøperen
            (kjøpsloven § 21). Risikoen går normalt over ved levering (§ 13). Etter risikoovergangen må kjøperen betale selv om
            tingen blir skadet eller går tapt ved en hendelig begivenhet.</p>

            <h3>Kjøperens kunnskap</h3>
            <p>Kjøperen kan ikke påberope seg som mangel det hun kjente eller måtte kjenne til da avtalen ble inngått, eller det hun
            burde ha oppdaget ved en undersøkelse før kjøpet (kjøpsloven § 20).</p>

            <h3>Arbeidsmetode</h3>
            <ol>
              <li>Hva skulle ytes? (avtale, tolkning og bakgrunnsrett)</li>
              <li>Hva ble ytt?</li>
              <li>Er avviket et mislighold, og på hvilket tidspunkt skal det vurderes?</li>
              <li>Er det noe som gjør at kreditor ikke kan påberope seg det? (kunnskap, «som den er», reklamasjon)</li>
              <li>Hvilke beføyelser kan kreditor gjøre gjeldende, og er vilkårene for hver av dem oppfylt?</li>
            </ol>`,
          quiz: [
            {
              q: "Når skal det som hovedregel avgjøres om tingen har en mangel etter kjøpsloven?",
              options: ["Når avtalen inngås", "Når risikoen går over", "Når kjøperen reklamerer", "Når saken kommer for retten"],
              answer: 1,
              explain: "Kjøpsloven § 21: mangelsvurderingen knyttes til risikoovergangen, som normalt skjer ved levering (§ 13).",
            },
          ],
        },
        {
          id: "oppfyllelse-og-avhjelp",
          title: "Oppfyllelse, tilbakeholdsrett og avhjelp",
          minutes: 9,
          content: `
            <h3>Krav på oppfyllelse (naturaloppfyllelse)</h3>
            <p>Utgangspunktet er at kreditor kan kreve at debitor gjør det hun har lovet (kjøpsloven § 23). Det følger av
            avtalebundetheten. Retten har grenser: debitor slipper hvis det foreligger en <strong>hindring</strong> hun ikke kan
            overvinne, eller hvis oppfyllelse vil volde så store ulemper eller kostnader at det står i vesentlig misforhold til
            kreditors interesse i oppfyllelse.</p>

            <h3>Tilbakeholdsrett</h3>
            <p>I gjensidige kontrakter er utgangspunktet <strong>ytelse mot ytelse</strong>. En part kan holde tilbake sin egen
            ytelse så lenge motparten ikke oppfyller, men bare så mye som trengs for å sikre kravet (for kjøperen, se kjøpsloven
            § 42). Tilbakeholdsretten er et effektivt pressmiddel. Holder du tilbake mer enn du har rett til, misligholder du
            selv.</p>

            <h3>Avhjelp: retting og omlevering</h3>
            <p>Ved mangel kan det være aktuelt å rette mangelen eller levere en ny ting:</p>
            <ul>
              <li><strong>Kjøperens krav</strong> på retting eller omlevering (kjøpsloven § 36). Omlevering forutsetter at mangelen er vesentlig.</li>
              <li><strong>Selgerens rett</strong> til å rette (kjøpsloven § 34). Selgeren kan ofte avverge prisavslag og heving ved å tilby retting uten urimelig ulempe for kjøperen.</li>
            </ul>
            <p>Selgerens rett til å rette viser at beføyelsene henger sammen. Kjøperen må ofte gi selgeren en sjanse før hun kan
            kreve prisavslag eller heve.</p>`,
          quiz: [
            {
              q: "Hvilken grense gjelder for kravet på naturaloppfyllelse etter kjøpsloven § 23?",
              options: [
                "Ingen grense",
                "Debitor slipper ved hindring hun ikke kan overvinne, eller når kostnadene står i vesentlig misforhold til kreditors interesse",
                "Debitor slipper alltid hvis hun betaler erstatning",
                "Kravet gjelder bare i forbrukerkjøp",
              ],
              answer: 1,
              explain: "Oppfyllelseskravet er utgangspunktet, men det har grenser ved hindring og ved vesentlig misforhold.",
            },
            {
              q: "Hvorfor er selgerens rett til å rette (kjøpsloven § 34) viktig?",
              options: [
                "Den gir kjøperen rett til å heve",
                "Den kan avskjære kjøperens krav på prisavslag og heving hvis selgeren tilbyr retting",
                "Den forlenger foreldelsesfristen",
                "Den gjelder bare ved forsinkelse",
              ],
              answer: 1,
              explain: "Tilbud om retting kan avverge de mer inngripende beføyelsene, så lenge rettingen skjer uten urimelig ulempe for kjøperen.",
            },
          ],
        },
        {
          id: "prisavslag-og-heving",
          title: "Prisavslag og heving",
          minutes: 10,
          widget: "prisavslag",
          content: `
            <h3>Prisavslag</h3>
            <p>Prisavslag gjenoppretter balansen mellom ytelsene når tingen er mangelfull. Etter kjøpsloven § 38 settes prisen ned
            <strong>forholdsmessig</strong>: den nye prisen skal stå i samme forhold til avtalt pris som verdien i mangelfull stand
            står til verdien i kontraktsmessig stand på leveringstiden. Dette kalles den relative metoden. Prisavslag krever ikke
            skyld og er ikke erstatning.</p>
            <p>Prøv kalkulatoren under. Se hvordan avslaget blir mindre enn verdiforskjellen når kjøperen har gjort et godt kjøp.</p>

            <h3>Heving</h3>
            <p>Heving betyr at kontrakten oppløses: partene slipper å oppfylle videre, og det som er ytt, skal leveres tilbake.
            Fordi heving er så inngripende, er vilkåret strengt:</p>
            <ul>
              <li><strong>Kjøpsloven</strong>: misligholdet må være <strong>vesentlig</strong> (§ 25 for forsinkelse, § 39 for mangel).</li>
              <li><strong>Forbrukerkjøpsloven</strong>: forbrukeren kan heve med mindre mangelen er <strong>uvesentlig</strong> (§ 32). Dette er et lavere krav.</li>
            </ul>
            <p>I vesentlighetsvurderingen ser du blant annet på hvor viktig ytelsen var for kreditor (og om debitor forsto det),
            om mangelen kan rettes og hvor lang tid det tar, hvor store ulemper heving gir debitor, og om det var lagt opp til at
            tiden var avgjørende.</p>

            <h3>Virkninger av heving</h3>
            <p>Partene skal tilbakelevere det de har mottatt, med vederlag for avkastning og bruk (kjøpsloven §§ 64–66). Heving
            kan kombineres med erstatning for tap som hevingen ikke dekker.</p>

            <h3>Heving før oppfyllelsestiden</h3>
            <p>Er det klart at det vil oppstå et vesentlig kontraktsbrudd, kan den andre parten heve allerede før forfall.
            Dette kalles <em>antesipert</em> mislighold.</p>`,
          quiz: [
            {
              q: "Avtalt pris 400 000, verdi uten mangel 500 000, verdi med mangel 450 000. Hva er prisavslaget etter relativ metode?",
              options: ["50 000", "40 000", "100 000", "10 000"],
              answer: 1,
              explain: "Verdien er redusert med 10 % (450/500 = 0,9). Prisen settes ned med 10 % av 400 000, altså 40 000.",
            },
            {
              q: "Hva er hevingsvilkåret for en forbruker ved mangel etter forbrukerkjøpsloven?",
              options: ["Vesentlig mangel", "At mangelen ikke er uvesentlig", "At selger har utvist skyld", "At tingen er helt ubrukelig"],
              answer: 1,
              explain: "Forbrukerkjøpsloven § 32 setter terskelen lavere enn kjøpsloven: forbrukeren kan heve med mindre mangelen er uvesentlig.",
            },
          ],
        },
        {
          id: "kontraktserstatning",
          title: "Erstatning i kontrakt og dagmulkt",
          minutes: 11,
          content: `
            <p>Erstatning skal stille kreditor økonomisk som om kontrakten var oppfylt riktig (den <strong>positive
            kontraktsinteressen</strong>). Vilkårene ligner dem du kjenner fra erstatningsretten: ansvarsgrunnlag, økonomisk tap
            og årsakssammenheng.</p>

            <h3>Ansvarsgrunnlag</h3>
            <div class="table-wrap"><table class="data">
              <thead><tr><th>Grunnlag</th><th>Innhold</th></tr></thead>
              <tbody>
                <tr><td><strong>Kontrollansvar</strong></td><td>Kjøpsloven § 27: debitor er ansvarlig med mindre misligholdet skyldes en hindring utenfor hennes kontroll, som hun ikke med rimelighet kunne ventes å ha tatt i betraktning da avtalen ble inngått, eller å unngå eller overvinne følgene av. Ansvaret er strengt og har fått betydning også utenfor kjøpsretten.</td></tr>
                <tr><td><strong>Skyld (culpa)</strong></td><td>Ansvar for uaktsomhet. Det er hovedregelen for tjenesteytelser uten lov, og grunnlaget for ansvar for indirekte tap etter kjøpsloven.</td></tr>
                <tr><td><strong>Garanti</strong></td><td>Har debitor garantert for en egenskap, svarer hun uansett.</td></tr>
                <tr><td><strong>Objektivt ansvar</strong></td><td>For eksempel for egne løfter om egenskaper eller etter særlige lovregler.</td></tr>
              </tbody>
            </table></div>

            <h3>Direkte og indirekte tap</h3>
            <p>Kjøpsloven § 67 skiller mellom direkte og indirekte tap. Indirekte tap er blant annet tap som følge av at
            produksjonen stanser, tapt fortjeneste på avtaler med tredjepersoner, og tap som følge av at tingen ikke kan brukes som
            forutsatt. Indirekte tap dekkes bare hvis debitor har vært uaktsom eller har gitt en garanti. Direkte tap dekkes etter
            kontrollansvaret.</p>

            <h3>Begrensninger</h3>
            <ul>
              <li><strong>Tapsbegrensningsplikt</strong>: kreditor må gjøre det som er rimelig for å begrense tapet (kjøpsloven § 70 første ledd).</li>
              <li><strong>Lemping</strong>: erstatningen kan settes ned hvis den blir urimelig, ut fra tapets størrelse og forholdene ellers (§ 70 annet ledd).</li>
              <li><strong>Adekvans og påregnelighet</strong>: fjerne og upåregnelige tap dekkes ikke.</li>
              <li><strong>Avtalte ansvarsbegrensninger</strong>: vanlige mellom næringsdrivende, men de kan settes til side ved grov uaktsomhet eller etter avtaleloven § 36.</li>
            </ul>

            <h3>Dagmulkt</h3>
            <p>Dagmulkt er et avtalt, standardisert beløp per dag ved forsinkelse. Det er vanlig i entreprise. Fordelen er at
            kreditor slipper å bevise tapet. Dagmulkten er ofte <em>eksklusiv</em>, altså i stedet for erstatning for
            forsinkelsen, og som regel med et tak. Bustadoppføringslova har lovfestet dagmulkt overfor forbrukere.</p>

            <h3>Brudd på plikter før avtalen er inngått</h3>
            <p>Partene har en lojalitetsplikt også under forhandlingene, for eksempel en plikt til å gi opplysninger og ikke
            skape uberettigede forventninger. Brudd kan gi erstatning (<em>culpa in contrahendo</em>). Fordi avtale ofte ikke
            er inngått, er utgangspunktet her den <strong>negative kontraktsinteressen</strong>: kreditor skal stilles som om
            forhandlingene aldri var innledet.</p>`,
          quiz: [
            {
              q: "Hva skal til for at selgeren må erstatte kjøperens indirekte tap etter kjøpsloven?",
              options: ["Kontrollansvar er nok", "Uaktsomhet eller garanti", "Bare forsett", "Indirekte tap dekkes aldri"],
              answer: 1,
              explain: "Direkte tap dekkes etter kontrollansvaret. Indirekte tap (§ 67) dekkes bare ved uaktsomhet eller garanti.",
            },
            {
              q: "Hva er en vanlig fordel med dagmulkt for kreditor?",
              options: ["Den er ubegrenset", "Kreditor slipper å bevise tapet", "Den gjelder alle typer mislighold", "Den gjør heving lettere"],
              answer: 1,
              explain: "Dagmulkt er standardisert erstatning for forsinkelse. Kreditor får beløpet uten å dokumentere et konkret tap.",
            },
            {
              q: "Hvilken interesse er utgangspunktet ved erstatning for brudd på plikter under forhandlinger?",
              options: ["Den positive kontraktsinteressen", "Den negative kontraktsinteressen", "Oppfyllelsesinteressen", "Ingen erstatning gis"],
              answer: 1,
              explain: "Ved culpa in contrahendo stilles skadelidte som om forhandlingene ikke var innledet: den negative kontraktsinteressen.",
            },
          ],
        },
        {
          id: "avbestilling",
          title: "Avbestilling",
          minutes: 5,
          content: `
            <p>Den som har bestilt en ytelse, kan ombestemme seg. <strong>Avbestilling</strong> betyr at kjøperen eller bestilleren
            sier fra seg ytelsen før den er levert, uten at selgeren har misligholdt. Det er ikke mislighold, men en egen
            rettighet.</p>
            <ul>
              <li><strong>Kjøpsloven § 52</strong>: kjøperen kan avbestille før levering. Selgeren kan da ikke fastholde kjøpet og kreve oppfyllelse, men kan kreve erstatning for tapet sitt.</li>
              <li><strong>Håndverkertjenesteloven og bustadoppføringslova</strong> har egne avbestillingsregler for forbrukere, med regler om hva forbrukeren må betale for utført arbeid og tap.</li>
              <li><strong>Entreprise og ulovfestet rett</strong>: avbestillingsrett er vanlig og avtales ofte, gjerne med en avbestillingsgodtgjørelse.</li>
            </ul>
            <div class="callout"><strong>Hvorfor en slik regel?</strong>
              <p>Det er samfunnsøkonomisk sløsing å tvinge fram produksjon av noe kjøperen ikke vil ha. Selgerens interesse er
              økonomisk og ivaretas fullt ut gjennom erstatning. Hensynet til effektivitet tilsier derfor at kjøperen kan
              avbestille.</p>
            </div>`,
          quiz: [
            {
              q: "Hva kan selgeren kreve når kjøperen avbestiller etter kjøpsloven § 52?",
              options: ["Full oppfyllelse", "Erstatning for tapet", "Ingenting", "Dobbel kjøpesum"],
              answer: 1,
              explain: "Selgeren kan ikke kreve oppfyllelse etter en avbestilling, men får dekket tapet sitt gjennom erstatning.",
            },
          ],
        },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      title: "Endring, kjeder og forbrukere",
      description: "Revisjon av kontrakter, direktekrav, forbrukervern med EU-bakgrunn og internasjonal kjøpsrett.",
      lessons: [
        {
          id: "revisjon-og-lemping",
          title: "Revisjon og lemping: § 36 og bristende forutsetninger",
          minutes: 9,
          content: `
            <p>Avtaler skal holdes, men ikke for enhver pris. To rettsgrunnlag åpner for å endre eller sette til side en avtale:</p>

            <h3>Avtaleloven § 36</h3>
            <p>En avtale kan settes helt eller delvis til side eller endres hvis det vil virke <strong>urimelig</strong> eller
            være i strid med god forretningsskikk å gjøre den gjeldende. I vurderingen tar du hensyn til avtalens innhold,
            partenes stilling, forholdene ved avtaleinngåelsen, senere inntrådte forhold og omstendighetene ellers. Terskelen er
            høy, særlig mellom profesjonelle parter. Den er lavere i forbrukerforhold.</p>

            <h3>Læren om bristende forutsetninger</h3>
            <p>Dette er en ulovfestet lære. En part kan bli løst fra avtalen hvis en forutsetning svikter, eller ikke slår til, og
            forutsetningen var:</p>
            <ol>
              <li><strong>Motiverende</strong>: parten ville ikke ha inngått avtalen på disse vilkårene uten den.</li>
              <li><strong>Synbar</strong> for motparten.</li>
              <li><strong>Relevant</strong>: det er rimelig at motparten bærer risikoen for at den svikter. Dette er hovedvurderingen.</li>
            </ol>
            <p>Læren gjelder både uriktige forutsetninger ved avtaleinngåelsen og senere endrede forhold. I dag brukes den ofte
            sammen med § 36, men den har fortsatt selvstendig betydning.</p>

            <h3>Grensen mot andre regler</h3>
            <ul>
              <li><strong>Kontrollansvar og force majeure</strong> handler om debitor kan fritas for erstatningsansvar ved hindring. Revisjon handler om selve avtalen skal endres.</li>
              <li><strong>Ugyldighet</strong> (avtaleloven §§ 28–33) gjelder forhold ved avtaleinngåelsen og hører til JUS212.</li>
            </ul>
            <div class="callout tip"><strong>Søk selv</strong>
              <p>Finn de ledende høyesterettsdommene om bristende forutsetninger og om § 36 i forretningsforhold ved å søke i
              HR-praksis på Lovdata. På eksamen har du tilgang til høyesterettspraksis. Lag derfor gjerne et eget utvalg med de
              sentrale dommene.</p>
            </div>`,
          quiz: [
            {
              q: "Hva er hovedvurderingen i læren om bristende forutsetninger?",
              options: [
                "Om forutsetningen var skriftlig",
                "Om det er rimelig at motparten bærer risikoen for at forutsetningen svikter (relevans)",
                "Om parten var forbruker",
                "Om avtalen er eldre enn ti år",
              ],
              answer: 1,
              explain: "Forutsetningen må være motiverende og synbar, men hovedspørsmålet er risikofordelingen: er det rimelig at motparten bærer den?",
            },
          ],
        },
        {
          id: "direktekrav",
          title: "Direktekrav",
          minutes: 7,
          content: `
            <p>Et <strong>direktekrav</strong> er et krav mot en som ikke er din direkte kontraktspart, men et tidligere ledd i
            en kontraktskjede, for eksempel produsenten eller importøren. Det er et unntak fra prinsippet om at kontrakter bare
            binder partene.</p>

            <h3>Hvorfor direktekrav?</h3>
            <ul>
              <li>Selgeren kan være konkurs eller borte.</li>
              <li>Det er ofte tidligere ledd som har skapt mangelen.</li>
              <li>Det sparer kostnader å gå direkte til den som til slutt skal bære tapet, i stedet for en kjede av regresskrav.</li>
            </ul>

            <h3>Lovfestede direktekrav</h3>
            <p>Kjøpsloven § 84 og forbrukerkjøpsloven § 35 gir kjøperen direktekrav mot tidligere salgsledd for mangler.
            Avhendingslova og bustadoppføringslova har tilsvarende regler.</p>

            <h3>Rammene for kravet</h3>
            <p>Hovedregelen er at kravet er <strong>dobbelt begrenset</strong>. Kjøperen kan ikke få mer enn hun kunne krevd av
            sin egen selger, og det tidligere leddet kan gjøre gjeldende de innsigelsene det har i sin egen kontrakt. Det betyr at
            du må sjekke begge kontraktene.</p>

            <h3>Ulovfestede direktekrav</h3>
            <p>Høyesterett har akseptert direktekrav også uten lovhjemmel der hensynene slår til med samme styrke, for eksempel i
            entrepriseforhold. Du må kunne argumentere for når det er grunnlag for et slikt krav: hvor nær tilknytningen er
            mellom leddene, kravets art og hensynene bak de lovfestede reglene.</p>`,
          quiz: [
            {
              q: "Hva betyr det at et direktekrav er «dobbelt begrenset»?",
              options: [
                "Det kan bare fremmes to ganger",
                "Kjøperen får ikke mer enn mot egen selger, og det tidligere leddet kan bruke innsigelser fra sin egen kontrakt",
                "Det gjelder bare for to salgsledd",
                "Det er begrenset til halve kjøpesummen",
              ],
              answer: 1,
              explain: "Direktekravet begrenses både av kjøperens kontrakt og av kontrakten mellom de tidligere leddene.",
            },
          ],
        },
        {
          id: "forbrukervern",
          title: "Forbrukervern og EUs forbrukerdirektiver",
          minutes: 9,
          content: `
            <p>Forbrukerlovgivningen er <strong>ufravikelig</strong> til fordel for forbrukeren. Mye av den gjennomfører
            EU-direktiver i norsk rett gjennom EØS-avtalen. Læringsutbyttet krever at du kan bruke direktivene som rettskilde og se
            når et spørsmål krever en EU/EØS-rettslig vurdering.</p>

            <h3>Viktige regler i forbrukerkjøp</h3>
            <ul>
              <li><strong>Reklamasjonsfrist</strong>: forbrukerkjøpsloven § 27. Fristen er 2 år, og 5 år for ting som skal vare vesentlig lenger.</li>
              <li><strong>Heving</strong> med mindre mangelen er uvesentlig (§ 32).</li>
              <li><strong>Direktekrav</strong> mot tidligere salgsledd (§ 35).</li>
              <li><strong>Angrerett</strong> ved fjernsalg og salg utenom faste forretningslokaler (angrerettloven).</li>
              <li><strong>Urimelige vilkår</strong> i standardavtaler kan settes til side.</li>
            </ul>

            <h3>Sentrale direktiver</h3>
            <div class="table-wrap"><table class="data">
              <thead><tr><th>Direktiv</th><th>Tema</th><th>Norsk lov</th></tr></thead>
              <tbody>
                <tr><td>Varekjøpsdirektivet (2019/771)</td><td>Mangler ved varekjøp</td><td>Forbrukerkjøpsloven</td></tr>
                <tr><td>Direktivet om digitalt innhold (2019/770)</td><td>Digitale ytelser</td><td>Digitalytelsesloven</td></tr>
                <tr><td>Forbrukerrettighetsdirektivet (2011/83)</td><td>Opplysninger og angrerett</td><td>Angrerettloven</td></tr>
                <tr><td>Direktivet om urimelige avtalevilkår (93/13)</td><td>Urimelige vilkår</td><td>Avtaleloven og markedsføringsloven</td></tr>
                <tr><td>Forbrukerkredittdirektivene</td><td>Kreditt</td><td>Finansavtaleloven</td></tr>
              </tbody>
            </table></div>

            <h3>Metode: direktivet som rettskilde</h3>
            <ol>
              <li>Slå fast at den norske regelen gjennomfører et direktiv. Det står gjerne i forarbeidene.</li>
              <li>Er direktivet <strong>totalharmonisering</strong> eller <strong>minimumsharmonisering</strong>? Ved totalharmonisering kan ikke Norge gi forbrukeren et sterkere vern på området.</li>
              <li>Tolk den norske regelen i samsvar med direktivet og med EU-domstolens praksis (presumsjonsprinsippet, se kurset i <a href="juridisk-metode.html#eos-og-emk">juridisk metode</a>).</li>
              <li>Vær oppmerksom på at begreper i direktivet er <em>autonome</em>, slik at «forbruker» kan ha en EU-rettslig betydning.</li>
            </ol>`,
          quiz: [
            {
              q: "Hva er den lange reklamasjonsfristen i forbrukerkjøp for ting som skal vare vesentlig lenger enn vanlig?",
              options: ["2 år", "3 år", "5 år", "10 år"],
              answer: 2,
              explain: "Forbrukerkjøpsloven § 27: 2 år som hovedregel og 5 år for ting som er ment å vare vesentlig lenger.",
            },
            {
              q: "Hvorfor er det viktig om et direktiv er totalharmonisering?",
              options: [
                "Da gjelder det ikke i Norge",
                "Da kan Norge verken gi lavere eller høyere vern enn direktivet på området",
                "Da er det bare veiledende",
                "Da gjelder det bare mellom næringsdrivende",
              ],
              answer: 1,
              explain: "Ved totalharmonisering kan nasjonal rett ikke avvike i noen retning på det harmoniserte området.",
            },
          ],
        },
        {
          id: "internasjonal-kjopsrett",
          title: "Internasjonal kjøpsrett",
          minutes: 7,
          content: `
            <p>Læringsutbyttet nevner internasjonale utviklingstrekk og grunnleggende trekk ved voldgift, verneting og lovvalg
            ved internasjonale kjøp.</p>

            <h3>CISG og harmonisering</h3>
            <p><strong>FNs kjøpskonvensjon (CISG, Wien 1980)</strong> er gjennomført i norsk rett, og kjøpsloven av 1988 bygger i
            stor grad på den. Det er grunnen til at kontrollansvaret og vesentlighetskravet for heving har internasjonal
            parallell. Utenlandsk rettspraksis om CISG kan derfor ha vekt ved tolkning av kjøpsloven. I tillegg finnes ikke-bindende
            regelsett som <em>UNIDROIT Principles</em>, <em>Principles of European Contract Law (PECL)</em> og <em>DCFR</em>. De
            brukes i argumentasjon og i voldgift.</p>

            <h3>Tre spørsmål i en internasjonal kjøpstvist</h3>
            <div class="table-wrap"><table class="data">
              <thead><tr><th>Spørsmål</th><th>Hva det gjelder</th><th>Kilder</th></tr></thead>
              <tbody>
                <tr><td><strong>Verneting</strong></td><td>Hvilket lands domstol skal avgjøre saken?</td><td>Luganokonvensjonen, tvisteloven</td></tr>
                <tr><td><strong>Lovvalg</strong></td><td>Hvilket lands rett skal brukes?</td><td>Partenes avtale, lovvalgsregler for kjøp, CISG</td></tr>
                <tr><td><strong>Voldgift</strong></td><td>Skal saken avgjøres av private voldgiftsdommere i stedet for domstolene?</td><td>Voldgiftsloven, New York-konvensjonen om anerkjennelse og fullbyrding</td></tr>
              </tbody>
            </table></div>
            <p>I praksis avtaler profesjonelle parter nesten alltid lovvalg og verneting eller voldgift. Da blir det første
            spørsmålet om avtalen om dette er gyldig og hvor langt den rekker.</p>`,
          quiz: [
            {
              q: "Hvorfor kan utenlandsk praksis om CISG ha betydning ved tolkning av kjøpsloven?",
              options: [
                "Fordi kjøpsloven er en EU-forordning",
                "Fordi kjøpsloven i stor grad bygger på CISG",
                "Fordi norske domstoler er bundet av utenlandske dommer",
                "Det har den ikke",
              ],
              answer: 1,
              explain: "Kjøpsloven bygger på CISG, og hensynet til internasjonal rettsenhet taler for å se hen til hvordan konvensjonen forstås.",
            },
          ],
        },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      title: "Pengekrav og alminnelige kravsregler",
      description: "Regler som gjelder alle krav uansett grunnlag: betaling, motregning, renter, bortfall, korreksjon, samskyld og personskifte.",
      lessons: [
        {
          id: "oppgjor-av-pengekrav",
          title: "Oppgjør av pengekrav",
          minutes: 7,
          content: `
            <p>De fleste krav ender som pengekrav. Reglene om oppgjør er dels lovfestet og dels ulovfestede prinsipper.</p>
            <h3>Hovedspørsmålene</h3>
            <ul>
              <li><strong>Når</strong> skal det betales (forfall)? Er ikke tiden avtalt, kan kreditor som regel kreve betaling når som helst etter påkrav.</li>
              <li><strong>Hvor</strong> skal det betales? Utgangspunktet er at pengeskyld er en <em>bringeskyld</em>: debitor må sørge for at pengene kommer fram til kreditor.</li>
              <li><strong>Hvordan</strong> skal det betales? I dag er det normalt overføring til konto. Kreditor kan ikke uten videre nekte å ta imot vanlige betalingsmåter.</li>
              <li><strong>Til hvem</strong>? Betaling har bare <strong>frigjørende virkning</strong> hvis den skjer til rett person: kreditor eller noen med fullmakt. Betaler debitor til feil person, risikerer hun å måtte betale to ganger.</li>
            </ul>
            <h3>Delbetaling og avregning</h3>
            <p>Skylder debitor flere poster, oppstår spørsmålet om hvilken post en innbetaling skal gå til. Som utgangspunkt kan
            debitor bestemme det ved betalingen. Ellers går betalingen normalt først til renter og kostnader og deretter til
            den eldste eller mest tyngende gjelden.</p>
            <h3>Deponering</h3>
            <p>Kan debitor ikke betale med frigjørende virkning, fordi kreditor er ukjent, ikke vil ta imot eller flere krever det
            samme, kan hun deponere beløpet etter deponeringsloven og dermed bli fri.</p>`,
          quiz: [
            {
              q: "Hva betyr det at pengeskyld som utgangspunkt er en bringeskyld?",
              options: [
                "Kreditor må hente pengene",
                "Debitor må sørge for at pengene kommer fram til kreditor",
                "Betalingen skjer i kontanter",
                "Betalingen må skje i banken til debitor",
              ],
              answer: 1,
              explain: "Ved bringeskyld bærer debitor ansvaret og risikoen for at betalingen kommer fram.",
            },
          ],
        },
        {
          id: "motregning",
          title: "Motregning",
          minutes: 9,
          content: `
            <p>Ved <strong>motregning</strong> gjør en debitor opp gjelden sin ved å bruke et krav hun selv har mot kreditor.
            Begrepene er:</p>
            <ul>
              <li><strong>Hovedkravet</strong>: kravet det motregnes <em>i</em>, det vil si den gjelden som skal betales.</li>
              <li><strong>Motkravet</strong>: kravet det motregnes <em>med</em>, det vil si den som motregner sitt krav.</li>
            </ul>
            <p>Motregning er i hovedsak ulovfestet. Den virker både som en betalingsmåte og som en sikkerhet.</p>

            <h3>Vilkårene for motregning</h3>
            <ol>
              <li><strong>Gjensidighet</strong>: partene må skylde hverandre. Du kan ikke motregne med et krav mot noen andre.</li>
              <li><strong>Likeartede krav</strong>: normalt penger mot penger.</li>
              <li><strong>Motkravet må være forfalt</strong> og kunne kreves oppfylt. Hovedkravet må kunne betales, men trenger ikke være forfalt.</li>
              <li><strong>Motkravet må være tilstrekkelig klart og dokumentert</strong>. Et omstridt og usikkert krav kan normalt ikke brukes.</li>
            </ol>
            <p>Et foreldet motkrav kan likevel brukes til motregning hvis kravene kunne motregnes før foreldelse inntrådte
            (foreldelsesloven § 26).</p>

            <h3>Konneksitet</h3>
            <p>Er kravene <strong>konnekse</strong>, det vil si at de springer ut av samme rettsforhold, slik som kjøpesum og
            erstatning for mangel ved samme kjøp, er det større adgang til å motregne. Vilkårene om at motkravet skal være
            forfalt og klart, praktiseres da mildere.</p>

            <h3>Begrensninger</h3>
            <ul>
              <li>Avtale kan utelukke motregning.</li>
              <li>Lovregler begrenser motregning, for eksempel i lønnskrav (arbeidsmiljøloven § 14-15).</li>
              <li>Motregning etter at kravet er overdratt eller utlegg er tatt, reiser særlige spørsmål. Se personskifte, og konkurs i allmenn formuerett.</li>
            </ul>`,
          quiz: [
            {
              q: "Hvilket krav må som hovedregel være forfalt ved motregning?",
              options: ["Hovedkravet", "Motkravet", "Begge", "Ingen av dem"],
              answer: 1,
              explain: "Den som motregner, må kunne kreve sitt eget krav (motkravet) oppfylt. Hovedkravet må bare kunne betales.",
            },
            {
              q: "Kan et foreldet krav brukes til motregning?",
              options: [
                "Nei, aldri",
                "Ja, hvis kravene kunne motregnes mot hverandre før foreldelsen inntrådte",
                "Ja, alltid",
                "Bare i konkurs",
              ],
              answer: 1,
              explain: "Foreldelsesloven § 26 lar et foreldet krav brukes til motregning når motregningsadgangen forelå før foreldelsen.",
            },
          ],
        },
        {
          id: "renter",
          title: "Renter og rentetapserstatning",
          minutes: 8,
          widget: "forsinkelsesrente",
          content: `
            <h3>Avtalt rente</h3>
            <p>Rente er vederlag for å ha bruk av andres penger, altså «leie» av kreditt. I lånekontrakter avtales renten, og i
            forbrukerforhold setter finansavtaleloven rammer.</p>

            <h3>Forsinkelsesrente</h3>
            <p>Betaler debitor for sent, skal hun betale <strong>forsinkelsesrente</strong> etter forsinkelsesrenteloven. Det
            krever ikke skyld og ikke at kreditor har lidt et tap.</p>
            <ul>
              <li><strong>Fra når?</strong> Normalt fra 30 dager etter at kreditor har sendt påkrav. Er forfallsdagen fastsatt på forhånd, løper renten fra forfall (§ 2).</li>
              <li><strong>Hvor mye?</strong> Norges Banks styringsrente pluss 8 prosentpoeng. Finansdepartementet fastsetter satsen for hvert halvår (§ 3).</li>
              <li>Loven gjelder krav på penger generelt, også erstatningskrav, og kan i forbrukerforhold ikke fravikes til skade for forbrukeren.</li>
            </ul>
            <p>Prøv kalkulatoren. Sjekk gjeldende sats før du bruker den på en reell sak.</p>

            <h3>Rentetapserstatning og rentekompensasjon</h3>
            <p>Utenfor forsinkelsesrenteloven finnes det lovfestede og ulovfestede regler som skal kompensere for at en part har
            hatt bruk av den andres penger. Eksempler er rente på kjøpesummen som skal betales tilbake ved heving (kjøpsloven
            §§ 64–66) og rentekompensasjon ved tilbakebetaling av feilutbetalinger. Spørsmålet er hvem som skal bære rentetapet,
            og fra hvilket tidspunkt.</p>`,
          quiz: [
            {
              q: "Hvordan fastsettes forsinkelsesrenten?",
              options: [
                "Partene avtaler den alltid",
                "Styringsrenten pluss 8 prosentpoeng, fastsatt halvårlig av Finansdepartementet",
                "Den er fast 10 %",
                "Domstolen fastsetter den skjønnsmessig",
              ],
              answer: 1,
              explain: "Forsinkelsesrenteloven § 3: satsen bygger på styringsrenten pluss 8 prosentpoeng og fastsettes for hvert halvår.",
            },
            {
              q: "Når begynner forsinkelsesrenten normalt å løpe hvis forfallsdagen ikke er fastsatt på forhånd?",
              options: ["Samme dag kravet oppstår", "30 dager etter påkrav", "Etter ett år", "Når saken anlegges"],
              answer: 1,
              explain: "Forsinkelsesrenteloven § 2: renten løper fra 30 dager etter at kreditor har sendt skriftlig påkrav.",
            },
          ],
        },
        {
          id: "bortfall-av-krav",
          title: "Bortfall: reklamasjon, passivitet og foreldelse",
          minutes: 10,
          content: `
            <p>Et krav faller normalt bort ved <strong>oppfyllelse</strong>. Men det kan også falle bort fordi kreditor er for sen.
            Dette er det tredje hovedspørsmålet i faget.</p>

            <h3>Reklamasjon</h3>
            <p>Den som vil påberope seg en mangel, må gi beskjed innen fristen. Ellers tapes retten til å gjøre mangelen gjeldende.</p>
            <div class="table-wrap"><table class="data">
              <thead><tr><th>Lov</th><th>Relativ frist</th><th>Absolutt frist</th></tr></thead>
              <tbody>
                <tr><td>Kjøpsloven § 32</td><td>Rimelig tid etter at mangelen ble eller burde blitt oppdaget</td><td>2 år</td></tr>
                <tr><td>Forbrukerkjøpsloven § 27</td><td>Rimelig tid. Reklamasjon innen to måneder etter at mangelen ble oppdaget, er alltid i tide</td><td>2 år, eller 5 år for ting ment å vare vesentlig lenger</td></tr>
                <tr><td>Avhendingslova § 4-19</td><td>Rimelig tid</td><td>5 år</td></tr>
              </tbody>
            </table></div>
            <p>Næringsdrivende kjøpere har også en <strong>undersøkelsesplikt</strong> etter levering (kjøpsloven § 31). Den
            relative fristen løper da fra når mangelen <em>burde</em> vært oppdaget. Selgeren kan ikke påberope seg fristene hvis hun
            har opptrådt grovt uaktsomt eller i strid med redelighet og god tro (kjøpsloven § 33). Det finnes også regler om
            reklamasjon ved forsinkelse.</p>

            <h3>Passivitet</h3>
            <p>Ulovfestet: en kreditor som lar være å gjøre kravet gjeldende over lang tid, slik at debitor med god grunn har innrettet
            seg på at kravet ikke vil bli fremmet, kan tape kravet. Terskelen er høy.</p>

            <h3>Foreldelse</h3>
            <p>Foreldelsesloven gjelder krav på penger eller andre ytelser.</p>
            <ul>
              <li><strong>Alminnelig frist: 3 år</strong> (§ 2), regnet fra den dagen kreditor tidligst har rett til å kreve oppfyllelse (§ 3).</li>
              <li><strong>Erstatningskrav</strong> (§ 9): 3 år fra skadelidte fikk eller burde skaffet seg nødvendig kunnskap om skaden og den ansvarlige, men senest 20 år etter den skadevoldende handlingen.</li>
              <li><strong>Tilleggsfrist</strong> (§ 10): 1 år fra kreditor fikk eller burde skaffet seg kunnskap om kravet eller skyldneren, med en ytre grense.</li>
              <li><strong>Avbrudd</strong>: debitor erkjenner kravet (§ 14), eller kreditor tar rettslige skritt (§ 15 flg.). Et påkrav avbryter ikke foreldelsen.</li>
            </ul>
            <div class="callout warn"><strong>Vanlig feil</strong>
              <p>Reklamasjon og foreldelse er to forskjellige ting. Begge må drøftes hvis faktum gir grunn til det. En kjøper kan ha
              reklamert i tide og likevel ha latt kravet bli foreldet.</p>
            </div>`,
          quiz: [
            {
              q: "Hva er den alminnelige foreldelsesfristen?",
              options: ["1 år", "3 år", "5 år", "10 år"],
              answer: 1,
              explain: "Foreldelsesloven § 2: 3 år, regnet fra tidligste forfall (§ 3).",
            },
            {
              q: "Avbryter et vanlig skriftlig påkrav foreldelsesfristen?",
              options: ["Ja", "Nei, det krever erkjennelse fra debitor eller rettslige skritt", "Bare i forbrukerforhold", "Bare hvis det sendes rekommandert"],
              answer: 1,
              explain: "Foreldelse avbrytes ved debitors erkjennelse (§ 14) eller ved at kreditor tar rettslige skritt (§ 15 flg.), ikke ved påkrav.",
            },
            {
              q: "Hva er den absolutte reklamasjonsfristen i kjøpsloven § 32?",
              options: ["6 måneder", "1 år", "2 år", "5 år"],
              answer: 2,
              explain: "Kjøpsloven § 32 annet ledd: 2 år etter at kjøperen overtok tingen, med mindre selgeren har påtatt seg ansvar for lengre tid.",
            },
          ],
        },
        {
          id: "oppgjorskorreksjon-og-berikelse",
          title: "Oppgjørskorreksjon og ugrunnet berikelse",
          minutes: 8,
          content: `
            <h3>Oppgjørskorreksjon (condictio indebiti)</h3>
            <p>Hva skjer når noen har betalt for mye eller til feil person? Spørsmålet er om betaleren kan kreve pengene tilbake.
            Reglene er i hovedsak ulovfestede. Utgangspunktet er at en <strong>feilutbetaling kan kreves tilbake</strong>, men
            avgjørelsen beror på en <strong>helhetsvurdering</strong> der blant annet disse momentene inngår:</p>
            <ul>
              <li>Hvem som har skylden for feilen, og om mottakeren forsto eller burde forstått at utbetalingen var feil (god eller ond tro).</li>
              <li>Hvor lang tid som har gått.</li>
              <li>Om mottakeren har innrettet seg eller brukt pengene.</li>
              <li>Hva slags utbetaling det er (for eksempel lønn eller trygd), og partenes stilling.</li>
            </ul>
            <p>Det motsatte tilfellet er at noen har betalt <em>for lite</em> og vil kreve etterbetaling. Da reiser det seg
            tilsvarende spørsmål.</p>

            <h3>Ugrunnet berikelse</h3>
            <p>Ugrunnet berikelse er et selvstendig grunnlag for krav, men det brukes med varsomhet. Kjerneområdet er at noen har
            fått en formuesfordel på en annens bekostning uten rettslig grunn, og det framstår som urimelig at fordelen beholdes.
            Typiske vilkår er:</p>
            <ol>
              <li>Berikelse hos den ene.</li>
              <li>Tap eller tilsvarende innsats hos den andre.</li>
              <li>Sammenheng mellom berikelsen og tapet.</li>
              <li>Ingen rettslig grunn, og at det er urimelig om berikelsen beholdes.</li>
            </ol>
            <p>Et eksempel er påkostninger på en annens eiendom i den tro at man selv eier den. Der det finnes en kontrakt, er det
            som regel kontrakten som avgjør risikofordelingen, og da er det liten plass for berikelseskrav.</p>`,
          quiz: [
            {
              q: "Hva er utgangspunktet når en betaling skjedde ved en feil?",
              options: [
                "Mottakeren kan alltid beholde pengene",
                "Den kan kreves tilbake, men det beror på en helhetsvurdering",
                "Den kan bare kreves tilbake hvis mottakeren var i ond tro",
                "Den kan bare kreves tilbake innen 30 dager",
              ],
              answer: 1,
              explain: "Condictio indebiti: utgangspunktet er tilbakesøking, men god tro, tid, innretning og skyld inngår i en helhetsvurdering.",
            },
          ],
        },
        {
          id: "samskyld-og-regress",
          title: "Samskyld og regress",
          minutes: 6,
          content: `
            <p>Når flere skylder det samme, oppstår to spørsmål: hva kan kreditor kreve av hver av dem (<strong>det ytre
            forholdet</strong>), og hvordan skal byrden fordeles mellom skyldnerne (<strong>det indre forholdet</strong>)?</p>
            <h3>Det ytre forholdet</h3>
            <ul>
              <li><strong>Solidarisk ansvar</strong>: hver skyldner hefter for hele beløpet. Kreditor kan velge hvem hun krever, men får ikke mer enn kravet totalt. Det er hovedregelen når flere har påtatt seg samme forpliktelse, og etter skadeserstatningsloven § 5-3 når flere er ansvarlige for samme skade.</li>
              <li><strong>Delt ansvar (pro rata)</strong>: hver hefter bare for sin del. Det må normalt følge av avtale eller særlig grunnlag.</li>
            </ul>
            <h3>Det indre forholdet: regress</h3>
            <p>Har én skyldner betalt mer enn sin andel, kan hun kreve resten av de andre (<strong>regress</strong>). Fordelingen
            følger av avtale mellom dem, av lov (for eksempel skadeserstatningsloven § 5-3 nr. 2) eller av en
            rimelighetsvurdering. Uten holdepunkter for noe annet skal byrden fordeles likt.</p>
            <div class="callout"><strong>Kausjon</strong>
              <p>En kausjonist hefter for en annens gjeld og har regress mot hovedskyldneren hvis hun må betale. Kausjon til
              finansforetak reguleres i finansavtaleloven.</p>
            </div>`,
          quiz: [
            {
              q: "Hva innebærer solidarisk ansvar?",
              options: [
                "Hver skyldner hefter bare for sin del",
                "Kreditor kan kreve hele beløpet av hvem som helst av skyldnerne",
                "Kreditor må kreve alle skyldnerne samtidig",
                "Kreditor kan få dobbelt betalt",
              ],
              answer: 1,
              explain: "Ved solidaransvar hefter hver for hele beløpet utad. Den som betaler, har regress mot de andre i det indre forholdet.",
            },
          ],
        },
        {
          id: "personskifte",
          title: "Personskifte: overdragelse av krav og gjeldsovertakelse",
          minutes: 8,
          content: `
            <h3>Kreditorskifte (overdragelse av krav)</h3>
            <p>Pengekrav kan som utgangspunkt <strong>overdras fritt</strong>, uten debitors samtykke. Unntak gjelder for krav av
            personlig art og der avtalen forbyr overdragelse. Når kravet overdras, oppstår tre spørsmål om debitors stilling:</p>
            <ol>
              <li><strong>Betaling</strong>: debitor blir fri hvis hun betaler til den opprinnelige kreditoren i god tro, før hun har fått
              varsel om overdragelsen. Etter varsel må hun betale til erververen.</li>
              <li><strong>Innsigelser</strong>: debitor kan gjøre gjeldende de samme innsigelsene mot erververen som hun hadde mot den
              opprinnelige kreditoren. Erververen får ikke en bedre rett enn den som overdro kravet (gjeldsbrevloven kap. 2 om enkle
              gjeldsbrev, som brukes analogisk på pengekrav generelt).</li>
              <li><strong>Motregning</strong>: debitor kan under visse vilkår motregne med krav hun har mot den opprinnelige kreditoren,
              også etter overdragelsen.</li>
            </ol>
            <p><strong>Omsetningsgjeldsbrev</strong> er et unntak. For å gjøre dem omsettelige kan erververen i god tro få en bedre
            rett, fordi debitor mister visse innsigelser.</p>

            <h3>Debitorskifte (gjeldsovertakelse)</h3>
            <p>Debitor kan <strong>ikke</strong> skifte seg ut uten kreditors samtykke. Det er kreditor som bærer risikoen for at
            debitor kan betale, og hun må få velge hvem hun vil ha som skyldner. Uten samtykke blir den nye skyldneren bare ansvarlig
            ved siden av den gamle, eller bare overfor den gamle skyldneren i det indre forholdet.</p>

            <h3>Kontraktsoverdragelse</h3>
            <p>Overdras en hel kontraktsposisjon med både rettigheter og plikter, er det debitorskiftet som setter grensene: det
            krever samtykke fra motparten, med mindre avtalen eller loven gir noe annet.</p>

            <div class="callout"><strong>Grensen mot allmenn formuerett</strong>
              <p>Hvem som vinner hvis kravet overdras to ganger, eller hvis overdragerens kreditorer tar beslag i det, er et
              spørsmål om <a href="fagkart-juss.html#prioritet-og-rettsvern">rettsvern</a> og hører til JUS347.</p>
            </div>`,
          quiz: [
            {
              q: "Kan en debitor overlate gjelden sin til en annen uten kreditors samtykke?",
              options: ["Ja, alltid", "Nei, gjeldsovertakelse krever kreditors samtykke", "Ja, hvis den nye debitoren er solvent", "Bare for små beløp"],
              answer: 1,
              explain: "Kreditor bærer risikoen for debitors betalingsevne og må samtykke til debitorskifte.",
            },
            {
              q: "Debitor betaler til den opprinnelige kreditoren uten å vite at kravet er overdratt. Hva er utgangspunktet?",
              options: [
                "Debitor må betale på nytt til erververen",
                "Debitor er fri hvis hun var i god tro og ikke hadde fått varsel",
                "Betalingen er ugyldig",
                "Erververen må kreve den opprinnelige kreditoren for dobbelt beløp",
              ],
              answer: 1,
              explain: "Betaling i god tro til den opprinnelige kreditoren før varsel har frigjørende virkning. Erververen må da holde seg til overdrageren.",
            },
          ],
        },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      title: "Eksamen",
      description: "Hvordan du løser en obligasjonsrettslig praktikumsoppgave, og hvordan du forbereder deg til skoleeksamen.",
      lessons: [
        {
          id: "oblig-praktikum",
          title: "Praktikum i obligasjonsrett",
          minutes: 10,
          content: `
            <p>Obligasjonsrettslige oppgaver er nesten alltid tvister: parten A krever noe, og B protesterer. Bruk den generelle
            praktikummetoden fra <a href="juridisk-metode.html#praktikum">juridisk metode</a>, men med en fast mal for hvert krav:</p>

            <h3>Malen for et kontraktsrettslig krav</h3>
            <ol>
              <li><strong>Hvilket regelsett?</strong> Forbruker eller næringsdrivende? Kjøp, tjeneste, entreprise eller noe ulovregulert? Er reglene ufravikelige? Hva har partene avtalt?</li>
              <li><strong>Hva skulle ytes?</strong> Tolk avtalen og fyll ut med bakgrunnsretten.</li>
              <li><strong>Mislighold?</strong> Forsinkelse eller mangel, vurdert på riktig tidspunkt.</li>
              <li><strong>Avskåret?</strong> Kjøperens kunnskap, «som den er», reklamasjon og foreldelse.</li>
              <li><strong>Beføyelsen</strong> som kreves: vilkårene for akkurat den (for eksempel vesentlighet ved heving, ansvarsgrunnlag ved erstatning).</li>
              <li><strong>Utmåling</strong>: prisavslag etter relativ metode, erstatningens omfang, tapsbegrensning, lemping og renter.</li>
              <li><strong>Motkrav og oppgjør</strong>: motregning og tilbakeholdsrett.</li>
            </ol>

            <h3>Typiske feller</h3>
            <ul>
              <li>Feil lov: kjøpsloven brukt på et forbrukerkjøp, eller omvendt.</li>
              <li>Hopper over reklamasjon når faktum nevner datoer. <strong>Datoer i faktum er nesten alltid et hint.</strong></li>
              <li>Blander prisavslag (ingen skyld kreves) og erstatning (ansvarsgrunnlag kreves).</li>
              <li>Glemmer at selgeren kan ha rett til å rette før kjøperen kan heve.</li>
              <li>Drøfter heving uten å ta stilling til virkningene: tilbakelevering og erstatning i tillegg.</li>
              <li>Bruker en analogi fra kjøpsloven uten å vurdere om hensynene passer på kontraktstypen.</li>
            </ul>

            <h3>Hjelpemidler og forberedelse</h3>
            <p>På skoleeksamen i JUS231 (6 timer, digitalt i Inspera) har du tilgang til regelverk fra Lovdata og
            høyesterettspraksis, men ikke litteratur. Fra høsten 2025 kan du lage <strong>egne utvalg</strong> i Lovdata
            (titler på inntil 30 tegn). Bruk dem bevisst:</p>
            <ul>
              <li>Lag et utvalg med kjøpsloven, forbrukerkjøpsloven, avhendingslova, håndverkertjenesteloven, foreldelsesloven, forsinkelsesrenteloven, gjeldsbrevloven og avtaleloven.</li>
              <li>Lag et utvalg med de sentrale høyesterettsdommene sortert etter tema.</li>
              <li>Øv på å finne fram raskt. Tid du bruker på å lete, mangler du til å skrive.</li>
            </ul>
            <p>Sjekk alltid gjeldende regler om hjelpemidler på emnesiden og i fakultetets utfyllende regler før eksamen.</p>

            <div class="callout tip"><strong>Midtveisoppgaven</strong>
              <p>Den obligatoriske oppgaven (7 dager, 3000 ord) må være godkjent før du kan gå opp til eksamen, og et underkjent
              arbeidskrav kan ikke tas på nytt før neste kurs. Bruk den som en generalprøve: skriv etter malen over, og les
              kommentarene du får nøye.</p>
            </div>`,
          quiz: [
            {
              q: "Faktum oppgir at kjøperen oppdaget mangelen i mars og klaget i oktober. Hva bør du drøfte?",
              options: ["Ingenting særlig", "Om det er reklamert innen rimelig tid", "Bare foreldelse", "Bare erstatning"],
              answer: 1,
              explain: "Datoer i faktum er et hint om frister. Sju måneder kan være for sent etter kjøpsloven § 32, og det må drøftes.",
            },
            {
              q: "Hvilket hjelpemiddel er IKKE tillatt på JUS231-eksamen etter emnebeskrivelsen?",
              options: ["Regelverk fra Lovdata", "Høyesterettspraksis", "Egne utvalg i Lovdata", "Lærebøker"],
              answer: 3,
              explain: "Tillatt er regelverk og høyesterettspraksis i Lovdata, med egne utvalg. Litteratur er ikke tillatt.",
            },
          ],
        },
      ],
    },
  ],
  glossary: [
    { term: "Antesipert mislighold", def: "Det er klart før forfall at det vil oppstå et vesentlig kontraktsbrudd. Kan gi hevingsrett allerede før forfall." },
    { term: "Avbestilling", def: "Kjøperens eller bestillerens rett til å si fra seg ytelsen før levering, mot å erstatte motpartens tap." },
    { term: "Avhjelp", def: "Retting av mangelen eller omlevering av en ny ting." },
    { term: "Bakgrunnsrett", def: "Lovfestede og ulovfestede regler som fyller ut avtalen der den ikke gir svar." },
    { term: "Bringeskyld", def: "Debitor må sørge for at ytelsen kommer fram til kreditor. Utgangspunktet for pengeskyld." },
    { term: "Bristende forutsetninger", def: "Ulovfestet lære: en part kan løses fra avtalen når en motiverende, synbar og relevant forutsetning svikter." },
    { term: "Condictio indebiti", def: "Tilbakesøking av en betaling som skjedde ved en feil." },
    { term: "Dagmulkt", def: "Avtalt beløp per dag ved forsinkelse. Ofte eksklusiv og med tak." },
    { term: "Debitor", def: "Den som skylder en ytelse." },
    { term: "Deklaratorisk regel", def: "Regel som kan fravikes ved avtale." },
    { term: "Direktekrav", def: "Krav mot et tidligere ledd i kontraktskjeden, for eksempel produsent eller importør." },
    { term: "Forsinkelsesrente", def: "Rente ved for sen betaling etter forsinkelsesrenteloven: styringsrenten + 8 prosentpoeng." },
    { term: "Foreldelse", def: "Kravet faller bort fordi kreditor ikke har avbrutt fristen i tide. Hovedregelen er 3 år." },
    { term: "Frigjørende virkning", def: "Betalingen fører til at debitor blir fri fra kravet." },
    { term: "Heving", def: "Oppløsning av kontrakten ved vesentlig mislighold, med tilbakelevering av det som er ytt." },
    { term: "Hovedkrav", def: "Ved motregning: kravet det motregnes i." },
    { term: "Indirekte tap", def: "Følgetap som produksjonsstans og tapt fortjeneste. Etter kjøpsloven krever det uaktsomhet eller garanti." },
    { term: "Konneksitet", def: "Kravene springer ut av samme rettsforhold. Gir større adgang til motregning." },
    { term: "Kontrollansvar", def: "Strengt ansvar med unntak for hindringer utenfor debitors kontroll (kjøpsloven § 27)." },
    { term: "Kreditor", def: "Den som har krav på en ytelse." },
    { term: "Mangel", def: "Ytelsen er ikke i samsvar med kontrakten." },
    { term: "Motkrav", def: "Ved motregning: kravet det motregnes med." },
    { term: "Motregning", def: "Oppgjør ved at to gjensidige krav avregnes mot hverandre." },
    { term: "Negativ kontraktsinteresse", def: "Skadelidte stilles som om avtalen eller forhandlingene ikke hadde funnet sted." },
    { term: "Passivitet", def: "Kravet tapes fordi kreditor har ventet så lenge at debitor med god grunn har innrettet seg." },
    { term: "Positiv kontraktsinteresse", def: "Skadelidte stilles som om kontrakten var riktig oppfylt." },
    { term: "Preseptorisk regel", def: "Ufravikelig regel, typisk til vern for forbrukeren." },
    { term: "Prisavslag", def: "Forholdsmessig nedsettelse av prisen ved mangel. Krever ikke skyld." },
    { term: "Reklamasjon", def: "Melding om at man vil påberope seg en mangel eller forsinkelse. Må gis innen fristen." },
    { term: "Regress", def: "En skyldner som har betalt mer enn sin andel, krever resten av medskyldnerne." },
    { term: "Solidaransvar", def: "Hver av flere skyldnere hefter for hele beløpet overfor kreditor." },
    { term: "Tilbakeholdsrett", def: "Rett til å holde tilbake egen ytelse så lenge motparten ikke oppfyller." },
    { term: "Ugrunnet berikelse", def: "Selvstendig grunnlag for krav når noen urimelig har fått en fordel på en annens bekostning uten rettslig grunn." },
  ],
};
