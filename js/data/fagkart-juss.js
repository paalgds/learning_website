/* ==========================================================================
   Fagkart: Juss i Norge
   --------------------------------------------------------------------------
   Nodeformat som i de andre fagkartene. Her brukes:
     papers    sentrale lover og rettskilder
     examples  hvor man typisk jobber med området
     jobs      typiske roller
   Lovverket endres – sjekk lovdata.no for gjeldende regler.
   ========================================================================== */

window.MAPS = window.MAPS || {};

MAPS.juss = {
  sectionId: "fagkart-juss",
  title: "Fagkart over juss i Norge",
  lead:
    "Hvor hører arbeidsrett, skatterett og EØS-rett hjemme? Treet viser hvordan rettsområdene i norsk rett henger sammen. Juridisk metode og formuerett er tilpasset masterprogrammet i rettsvitenskap ved UiB, med lenker til emnene og avkrysningslister («Dette må du kunne») bygd på læringsutbyttet. Lenger ned finner du en oversikt over arbeidsplasser og stillinger.",
  searchPlaceholder: "Søk, f.eks. «konkurs», «aksjeloven» eller «statsadvokat» …",
  examplesTitle: "Hvor jobber man med dette?",
  papersTitle: "Sentrale lover og kilder",
  coursesTitle: "Emner ved UiB",
  quick: ["juridisk-metode", "allmenn-formuerett", "pengekravsrett", "obligasjonsrett", "forvaltningsrett", "strafferett", "selskapsrett", "eu-og-eos-rett"],

  root: {
    title: "Norsk rett",
    en: "Norwegian law",
    desc:
      "Rettsreglene som gjelder i Norge, og faget som studerer dem (rettsvitenskap). Den klassiske hovedinndelingen er privatrett, som gjelder forholdet mellom private parter, og offentlig rett, som gjelder forholdet til staten og det offentlige. I tillegg kommer prosessrett (reglene for rettssaker), internasjonal rett og grunnlagsfagene som lærer deg å tenke juridisk.",
    papers: ["Grunnloven (1814)", "lovdata.no – alle gjeldende lover og forskrifter"],
    children: [
      /* ================================================================ */
      {
        title: "Grunnlagsfag og metode",
        en: "Legal method & jurisprudence",
        color: "#64748b",
        desc: "Verktøyene alle jurister bruker uansett rettsområde: hvordan man finner, tolker og avveier rettskildene.",
        children: [
          {
            title: "Juridisk metode",
            en: "Legal method",
            desc:
              "Læren om hvordan man løser rettsspørsmål: hvilke argumenter som er relevante rettskilder, hvordan de tolkes, hvor tungt de veier, og hvordan motstrid løses. Metoden er felles for alle rettsområder og avgjør hvor godt du gjør det på nesten alle eksamener. Den kan trenes opp systematisk. Se kurset «Juridisk metode» her på siden.",
            papers: [
              "Eckhoff/Helgesen: Rettskildelære",
              "Nygaard: Rettsgrunnlag og standpunkt",
              "Boe: Grunnleggende juridisk metode",
              "Skoghøy: Rettskildelære",
              "Kjernelitteraturen for emnet publiseres i Leganto",
            ],
            courses: [
              { code: "JUS100-1", title: "Juridisk argumentasjon i rettsstaten", url: "https://www.uib.no/emne/JUS100-1", meta: "Grunnlaget JUS215 bygger på" },
              { code: "JUS215", title: "Juridisk metode", url: "https://www.uib.no/emner/jus215", meta: "8 sp · vår · 4 t skoleeksamen, absolutt grense 3000 ord" },
            ],
            checklist: [
              "Forklare verdigrunnlaget for metodelæren (rettsstat, forutberegnelighet, demokrati, likhet, rimelighet) og hvordan verdiene rangeres",
              "Beskrive rettsanvendelsesprosessen: fra rettsspørsmål til rettsregel, subsumsjon og konklusjon",
              "Kunne prinsippene for lovtolkning: ordlyd, sammenheng, formål, forarbeider og tolkningsresultater",
              "Kunne prinsippene for ulovfestet rett og hvordan regler dannes på lovtomme områder",
              "Kjenne hovedtrekkene i hvordan EØS-avtalen og EMK virker inn på norsk rett og metode",
              "Forklare kravene til rettslig grunnlag (hjemmel) i norsk metode, og legalitetsprinsippet",
              "Forklare hvordan tolkningen av en lovtekst kan ende i ulike resultater (presiserende, innskrenkende, utvidende)",
              "Forklare hvorfor ulovfestet rett er hovedkilden på noen områder, og hvordan den begrunnes",
              "Gjennomføre en selvstendig drøftelse av et metodetema (teorioppgave)",
              "Lese og analysere en dom eller annen juridisk tekst i et rettskildeperspektiv",
              "Bruke juridisk metode til å løse konkrete rettsspørsmål (praktikum)",
              "Presentere en analyse av rettskildebildet skriftlig og muntlig",
              "Vurdere om rettskildene er brukt riktig, både av domstolen og av deg selv",
              "Vurdere egne og andres juridiske resonnementer kritisk",
              "Forklare hvorfor metoden varierer mellom rettsområder (f.eks. strafferett og skatterett mot alminnelig kontraktsrett og tingsrett)",
            ],
            links: [{ href: "juridisk-metode.html", label: "Kurs: Juridisk metode" }],
            children: [
              {
                title: "Verdigrunnlag og rettsanvendelse",
                en: "Values & the legal reasoning process",
                desc: "Hvorfor metoden ser ut som den gjør (rettsstat, demokrati, forutberegnelighet, likhet og rimelighet), og hvordan et rettsspørsmål løses steg for steg.",
                links: [{ href: "juridisk-metode.html#hva-er-juridisk-metode", label: "Leksjon: Hva er juridisk metode?" }],
              },
              {
                title: "Rettskildeprinsippene",
                en: "Principles of relevance, inference, weight & harmonisation",
                desc: "Relevansprinsippene (hva kan brukes), slutningsprinsippene (hva kan utledes), vektprinsippene (hvor tungt veier det) og harmoniseringsprinsippene (hvordan motstrid løses).",
                links: [{ href: "juridisk-metode.html#rettskildeprinsippene", label: "Leksjon: Rettskildeprinsippene" }],
              },
              {
                title: "Lovtolkning",
                en: "Statutory interpretation",
                desc: "Ordlyden som utgangspunkt, sammenheng og formål, tolkningsresultater, analogi og antitetisk tolkning, og løsning av motstrid (lex superior, lex specialis, lex posterior).",
                papers: ["Grunnloven §§ 96, 97 og 113"],
                links: [{ href: "juridisk-metode.html#lovtolkning", label: "Leksjon: Lovtolkning" }],
              },
              {
                title: "Forarbeider",
                en: "Preparatory works",
                desc: "NOU, høringsnotat, proposisjon og innstilling. Hvorfor forarbeidene veier tungt i Norge, og når vekten svekkes.",
                links: [{ href: "juridisk-metode.html#forarbeider", label: "Leksjon: Forarbeider" }],
              },
              {
                title: "Rettspraksis",
                en: "Case law & precedent",
                desc: "Høyesteretts prejudikatvirkning, ratio decidendi og obiter dictum, dissenser, avdeling, storkammer og plenum, og hvordan man leser og analyserer en dom.",
                links: [
                  { href: "juridisk-metode.html#rettspraksis", label: "Leksjon: Rettspraksis" },
                  { href: "juridisk-metode.html#dommeanalyse", label: "Leksjon: Dommeanalyse" },
                ],
              },
              {
                title: "Ulovfestet rett",
                en: "Unwritten law",
                desc: "Rettsdannelse uten lovtekst: ulovfestede prinsipper, sedvane, analogi og reelle hensyn. Dette er sentralt i blant annet avtalerett, erstatningsrett og tingsrett.",
                links: [{ href: "juridisk-metode.html#ulovfestet-rett", label: "Leksjon: Ulovfestet rett" }],
              },
              {
                title: "Andre rettskildefaktorer",
                en: "Other sources of law",
                desc: "Forvaltningspraksis, sedvanerett, juridisk litteratur, privat autonomi og standardkontrakter, og reelle hensyn.",
                links: [{ href: "juridisk-metode.html#andre-rettskilder", label: "Leksjon: Andre rettskildefaktorer" }],
              },
              {
                title: "EØS-rett og EMK i metoden",
                en: "EEA law & ECHR in Norwegian method",
                desc: "Homogenitet, EU- og EFTA-domstolens praksis, direktivkonform tolkning og EØS-loven § 2. EMK gjennom menneskerettsloven, EMDs dynamiske tolkning og presumsjonsprinsippet.",
                links: [{ href: "juridisk-metode.html#eos-og-emk", label: "Leksjon: EØS-rett og EMK" }],
              },
              {
                title: "Juridisk skriving",
                en: "Legal writing",
                desc: "Praktikum- og teorioppgaver, disposisjon, problemstillinger, subsumsjon, henvisningsteknikk og presist juridisk språk under absolutte ordgrenser.",
                links: [
                  { href: "juridisk-metode.html#praktikum", label: "Leksjon: Praktikumsoppgaver" },
                  { href: "juridisk-metode.html#teorioppgave", label: "Leksjon: Teorioppgaver" },
                  { href: "juridisk-metode.html#sprak-og-henvisning", label: "Leksjon: Språk og henvisninger" },
                ],
              },
            ],
          },
          {
            title: "Rettshistorie og rettsfilosofi",
            en: "Legal history & philosophy",
            desc: "Hvordan retten har utviklet seg, og grunnleggende spørsmål om hva rett er, hva som gjør den legitim og hva rettferdighet betyr.",
          },
          {
            title: "Rettssosiologi og kriminologi",
            en: "Sociology of law & criminology",
            desc: "Hvordan retten virker i praksis i samfunnet, og hvorfor kriminalitet oppstår og hvordan samfunnet reagerer på den.",
          },
          {
            title: "Rettsøkonomi",
            en: "Law & economics",
            desc: "Bruker økonomisk teori til å analysere regler, for eksempel hvilke insentiver erstatningsregler eller kontraktsregler gir.",
            links: [{ href: "fagkart.html#mikrookonomi", label: "Økonomikart: Mikroøkonomi" }],
          },
          {
            title: "Rettsinformatikk og KI",
            en: "Legal tech & AI",
            desc:
              "Teknologi i jussen: digitale rettskilder, automatiserte vedtak i forvaltningen og språkmodeller som hjelper med research og dokumentutkast. Det reiser nye spørsmål om ansvar, personvern og rettssikkerhet.",
            year: 2023,
            links: [{ href: "fagkart-ki.html#regulering", label: "KI-kart: Regulering av KI" }],
          },
        ],
      },

      /* ================================================================ */
      {
        title: "Privatrett",
        en: "Private law",
        color: "#2563eb",
        desc: "Regler for forholdet mellom private parter, altså personer og selskaper: avtaler, eiendom, erstatning, familie, arv, arbeid og selskaper.",
        children: [
          {
            title: "Formuerett",
            en: "Property & obligations law",
            desc:
              "Regler om økonomiske verdier og forpliktelser. Obligasjonsretten handler om krav mellom bestemte personer, som kontrakter, pengekrav og erstatning. Tingsretten og den allmenne formueretten handler om rettigheter i formuesgoder, og om hvem som vinner når flere har krav på samme gode. Ved UiB er faget fordelt på avtalerett, erstatningsrett, tings- og immaterialrett, obligasjonsrett og allmenn formuerett.",
            courses: [
              { code: "JUS212-1", title: "Avtalerett", url: "https://www.uib.no/emne/JUS212-1" },
              { code: "JUS213-1", title: "Erstatningsrett", url: "https://www.uib.no/emne/JUS213-1" },
              { code: "JUS214-1", title: "Tings- og immaterialrett", url: "https://www.uib.no/emne/JUS214-1" },
              { code: "JUS231", title: "Obligasjonsrett", url: "https://www.uib.no/studier/emner/jus231" },
              { code: "JUS347", title: "Allmenn formuerett", url: "https://www.uib.no/emne/JUS347" },
            ],
            children: [
              {
                title: "Avtalerett",
                en: "Contract formation & validity",
                desc:
                  "Hvordan avtaler blir til (tilbud og aksept, andre avtalemekanismer), fullmakt, ugyldighet (for eksempel svik, tvang og urimelighet) og tolkning og utfylling av avtaler. Mislighold og oppgjør hører til obligasjonsretten.",
                papers: ["Avtaleloven", "Ulovfestede avtalerettslige prinsipper"],
                courses: [{ code: "JUS212-1", title: "Avtalerett", url: "https://www.uib.no/emne/JUS212-1" }],
              },
              {
                title: "Obligasjonsrett",
                en: "Law of obligations",
                desc:
                  "Plikter og krav mellom bestemte personer, enten de bygger på kontrakt eller på andre grunnlag. Ved UiB omfatter emnet både kontraktsrett (innhold i forpliktelser og misligholdsbeføyelser) og pengekravsrett (oppgjør, motregning, renter, foreldelse og partsskifte). Avtaleinngåelse og ugyldighet hører til avtaleretten, og ansvarsgrunnlaget utenfor kontrakt til erstatningsretten.",
                courses: [{ code: "JUS231", title: "Obligasjonsrett", url: "https://www.uib.no/studier/emner/jus231", meta: "28 sp · høst · 6 t skoleeksamen · obligatorisk 7-dagersoppgave (3000 ord)" }],
                checklist: [
                  "Gjøre rede for obligasjonsrettslige plikter og krav, både avtalebaserte og ikke-avtalebaserte",
                  "Kjenne de metodiske utfordringene og grunnprinsippene i obligasjonsretten",
                  "Forklare samspillet mellom kontrakten, deklaratorisk bakgrunnsrett og ufravikelige regler",
                  "Bruke EUs forbrukerdirektiver som rettskilde",
                  "Forklare samspillet mellom lovregler og ulovfestede prinsipper",
                  "Skille mellom sikre og usikre løsninger, og vurdere reglenes rimelighet kritisk",
                  "Formulere og drøfte obligasjonsrettslige spørsmål presist, skriftlig og muntlig",
                  "Skaffe seg ny kunnskap og systematisere komplisert stoff selvstendig og i gruppe",
                ],
                links: [{ href: "obligasjonsrett.html", label: "Kurs: Obligasjonsrett (JUS231)" }],
                children: [
                  {
                    title: "Kontraktsrett",
                    en: "Contract law: performance & breach",
                    desc:
                      "Hva partene skylder hverandre etter avtalen og bakgrunnsretten, og hva som skjer ved kontraktsbrudd: oppfyllelse, tilbakeholdelse, retting, prisavslag, heving, erstatning, renter og dagbøter. Kjøpsretten er modellen for mye av faget.",
                    papers: ["Kjøpsloven", "Forbrukerkjøpsloven", "Avhendingslova", "Håndverkertjenesteloven", "Avtaleloven § 36", "Husleieloven"],
                    checklist: [
                      "Fastlegge innholdet i en forpliktelse ut fra avtalen og bakgrunnsretten",
                      "Tolke ulike kontraktstyper",
                      "Kunne misligholdsbeføyelsene: oppfyllelse, tilbakeholdelse, retting og omlevering, prisavslag, heving, erstatning, renter og dagbøter",
                      "Skyldnerens rett til å slippe å oppfylle (avbestilling og lignende)",
                      "Revisjon og lemping av kontrakter: avtaleloven § 36 og læren om bristende forutsetninger",
                      "Erstatning for kontraktsbrudd og for brudd på plikter før avtalen er inngått",
                      "Direktekrav mot tidligere ledd i en kontraktskjede",
                      "Når krav faller bort: oppfyllelse, reklamasjon og foreldelse",
                      "Forbrukervernregler og forbrukerdirektivene",
                    ],
                    links: [
                      { href: "obligasjonsrett.html#mislighold", label: "Leksjon: Mislighold" },
                      { href: "obligasjonsrett.html#kontraktserstatning", label: "Leksjon: Erstatning i kontrakt" },
                      { href: "obligasjonsrett.html#revisjon-og-lemping", label: "Leksjon: § 36 og bristende forutsetninger" },
                    ],
                    children: [
                      {
                        title: "Forbrukerrett",
                        en: "Consumer law",
                        desc: "Ekstra vern for forbrukere: ufravikelige regler, reklamasjon, angrerett, urimelige vilkår og markedsføring. Mye av dette bygger på EU-direktiver.",
                        papers: ["Forbrukerkjøpsloven", "Angrerettloven", "Markedsføringsloven"],
                        examples: ["Forbrukerrådet", "Forbrukertilsynet", "Forbrukerklageutvalget"],
                      },
                      {
                        title: "Entrepriserett",
                        en: "Construction law",
                        desc: "Kontrakter om bygge- og anleggsprosjekter, ofte basert på standardkontrakter (NS 8405, NS 8407). Det er mange og store tvister på dette feltet.",
                        papers: ["NS 8405 / NS 8407", "Bustadoppføringslova"],
                      },
                      {
                        title: "Internasjonal kjøpsrett",
                        en: "International sales",
                        desc: "Internasjonale tendenser i kjøpsretten (FNs kjøpskonvensjon, CISG), og voldgift, verneting og lovvalg i internasjonale kjøp.",
                        papers: ["Kjøpsloven (bygger delvis på CISG)", "Voldgiftsloven"],
                      },
                    ],
                  },
                  {
                    title: "Pengekravsrett",
                    en: "Law of monetary claims",
                    desc:
                      "Allmenne regler for krav, særlig pengekrav: hvordan de gjøres opp, når de faller bort, renter, motregning, flere skyldnere og bytte av kreditor eller debitor. Ved UiB var dette tidligere et eget emne (JUS132 Pengekravsrett). Nå inngår det i JUS231 Obligasjonsrett. Rettsvern ved overdragelse av krav og pant i pengekrav hører til allmenn formuerett.",
                    papers: ["Gjeldsbrevloven", "Foreldelsesloven", "Forsinkelsesrenteloven", "Finansavtaleloven", "Deponeringsloven", "Ulovfestet motregningsrett"],
                    checklist: [
                      "Oppgjør av pengekrav: betalingstid, betalingssted og betalingsmåte, og betaling til rett person med frigjørende virkning",
                      "Motregning: vilkårene (gjensidige krav, likeartede ytelser, motkravet må kunne kreves oppfylt) og konneksitet",
                      "Renter: avtalt rente, forsinkelsesrente (forsinkelsesrenteloven) og «leie» av kreditt",
                      "Foreldelse: alminnelig frist på 3 år, fristens utgangspunkt, særregler for erstatningskrav, tilleggsfrist og avbrudd",
                      "Korreksjon av oppgjør: tilbakesøking av feilutbetalinger (condictio indebiti)",
                      "Ugrunnet berikelse som selvstendig grunnlag for krav",
                      "Solidaransvar og regress mellom flere skyldnere",
                      "Partsskifte: overdragelse av krav (kreditorskifte) og gjeldsovertakelse (debitorskifte), og skyldnerens innsigelser og motregning etter overdragelse",
                      "Gjeldsbrev: forskjellen på enkle gjeldsbrev og omsetningsgjeldsbrev",
                    ],
                    links: [
                      { href: "obligasjonsrett.html#motregning", label: "Leksjon: Motregning" },
                      { href: "obligasjonsrett.html#bortfall-av-krav", label: "Leksjon: Reklamasjon og foreldelse" },
                      { href: "obligasjonsrett.html#personskifte", label: "Leksjon: Personskifte" },
                      { href: "fagkart-juss.html#prioritet-og-rettsvern", label: "Rettsvern ved overdragelse av pengekrav" },
                    ],
                  },
                ],
              },
              {
                title: "Erstatningsrett",
                en: "Tort law",
                desc:
                  "Når må noen betale for skade de har påført andre utenfor en kontrakt? Vilkårene er ansvarsgrunnlag (skyld, objektivt ansvar, arbeidsgiveransvar), økonomisk tap og årsakssammenheng (adekvans). I tillegg kommer utmåling, lemping og medvirkning. Erstatning for kontraktsbrudd hører til obligasjonsretten.",
                papers: ["Skadeserstatningsloven", "Bilansvarsloven", "Yrkesskadeforsikringsloven", "Ulovfestet culpaansvar og objektivt ansvar"],
                courses: [{ code: "JUS213-1", title: "Erstatningsrett", url: "https://www.uib.no/emne/JUS213-1" }],
              },
              {
                title: "Tingsrett",
                en: "Property law",
                desc:
                  "Rettigheter i fast eiendom og løsøre: hvordan de oppstår, hvilket innhold de har, og grensene som privatrett og offentlig rett setter for utøvelsen av dem. Ved UiB undervises tingsrett sammen med immaterialrett.",
                papers: ["Tinglysingsloven", "Sameigelova", "Grannelova", "Servituttlova", "Hevdslova", "Friluftsloven (allemannsrett)", "Tomtefesteloven"],
                courses: [{ code: "JUS214-1", title: "Tings- og immaterialrett", url: "https://www.uib.no/emne/JUS214-1", meta: "16 sp · vår · 6 t skoleeksamen, absolutt grense 4000 ord" }],
                checklist: [
                  "Forstå hva eiendomsrett og andre tingsrettigheter er, og hvilken funksjon de har",
                  "Hvordan offentligrettslig regulering begrenser private rettigheter",
                  "Hvordan eiendomsretten reguleres, og grensene for den",
                  "Servitutter og andre bruksretter",
                  "Sameie",
                  "Naborett (grannelova)",
                  "Hevd",
                  "Allemannsretten",
                  "Samle og systematisere stoff, identifisere problemstillinger og resonnere seg fram til et forsvarlig standpunkt",
                  "Identifisere etiske sider ved tingsrettslige spørsmål",
                ],
              },
              {
                title: "Immaterialrett",
                en: "Intellectual property",
                desc:
                  "Vern av åndsverk, oppfinnelser og kjennetegn: opphavsrett, patenter, varemerker og design. Delen har et sterkt EØS-preg. KI reiser nye spørsmål både om hva som kan vernes og om bruk av verk som treningsdata.",
                papers: ["Åndsverkloven", "Patentloven", "Varemerkeloven", "Designloven"],
                examples: ["Patentstyret", "Teknologi- og IP-avdelinger i advokatfirmaer"],
                courses: [{ code: "JUS214-1", title: "Tings- og immaterialrett", url: "https://www.uib.no/emne/JUS214-1" }],
                checklist: [
                  "Hvilke skapende innsatser som vernes, og hvordan rettighetene forholder seg til hverandre",
                  "Vilkårene for patent, og hva som er patentinngrep",
                  "Hvordan varemerkerett oppstår, og kravet til særpreg",
                  "Kravet til verkshøyde i opphavsretten, og hva som er inngrep",
                  "KI i skapende prosesser: kan resultatet få vern?",
                  "Er det lovlig å bruke vernede verk til å trene KI?",
                ],
                links: [{ href: "fagkart-ki.html#grunnmodeller", label: "KI-kart: Grunnmodeller" }],
              },
              {
                id: "allmenn-formuerett",
                title: "Allmenn formuerett",
                en: "General property law (dynamic property law, security & insolvency)",
                desc:
                  "Samlebetegnelse for reglene om rettigheter i formuesgoder: eiendomsrett, bruksrett, panterett og andre rettigheter. Faget handler om hvordan rettighetene oppstår, hvem som vinner når flere rettigheter kolliderer (eldste rett går foran, men med unntak for godtroerverv og for vern mot kreditorbeslag), hvordan kreditorer kan søke dekning gjennom utlegg og konkurs, og når disposisjoner kan omstøtes. Faget er krevende fordi reglene henger tett sammen, og du må forstå systemet, ikke bare enkeltreglene. Ved UiB er det et masteremne i 4. studieår.",
                papers: ["Tinglysingsloven", "Godtroervervsloven", "Gjeldsbrevloven", "Panteloven", "Dekningsloven", "Konkursloven", "Tvangsfullbyrdelsesloven"],
                jobs: ["Bostyrer", "Insolvensadvokat", "Bankjurist"],
                courses: [{ code: "JUS347", title: "Allmenn formuerett", url: "https://www.uib.no/emne/JUS347", meta: "20 sp · master · vår · 6 t skoleeksamen, absolutt grense 4500 ord · 100 % overlapp med JUS243" }],
                checklist: [
                  "Reglene om de ulike typene formuesrettigheter, hva som gir grunnlag for dem, og hvordan de overdras",
                  "Panterett i fast eiendom, løsøre og enkle pengekrav",
                  "Legitimasjons-, publisitets- og notoritetsprinsippene",
                  "Prioritetsreglene ved kolliderende rettigheter",
                  "Godtroerverv (ekstinksjon)",
                  "Rettsvern mot kreditorbeslag, både ved utlegg og konkurs",
                  "Objektiv og subjektiv omstøtelse (unntatt omstøtelse av motregning)",
                  "Etiske utfordringer i allmenn formuerett",
                  "Plassere reglene i en større sammenheng, og forklare hvordan de henger sammen og hvordan regelsettene er bygd opp",
                  "Bruke kunnskapen på konkrete rettsspørsmål og vurdere løsningene kritisk",
                  "Håndtere kompliserte partskonstellasjoner, der tre eller flere parter har krav på samme gode",
                  "Skille mellom hva som er rimelig i den enkelte saken og hvordan regelen bør utformes generelt",
                  "Løse ukjente rettsspørsmål uten å ha sett kildene til problemet på forhånd",
                ],
                children: [
                  {
                    title: "Rettighetstyper og stiftelse",
                    en: "Types of property rights",
                    desc: "Eiendomsrett og begrensede rettigheter som bruksrett, servitutt, forkjøpsrett og panterett. Hvordan de stiftes og overdras ved avtale eller på annet grunnlag, og hvorfor typen rettighet avgjør hvilke regler som gjelder.",
                  },
                  {
                    title: "Prioritet og rettsvern",
                    en: "Priority & perfection",
                    desc:
                      "Hovedregelen er at eldste rett går foran. Rettsvern skaffes gjennom en rettsvernsakt som passer godet: tinglysing for fast eiendom, registrering i registre, overlevering av løsøre, og underretning til skyldneren ved overdragelse og pantsettelse av enkle pengekrav. Prinsippene om legitimasjon, publisitet og notoritet forklarer hvorfor reglene ser slik ut.",
                    papers: ["Tinglysingsloven", "Gjeldsbrevloven", "Panteloven"],
                  },
                  {
                    title: "Godtroerverv",
                    en: "Good-faith acquisition (extinction)",
                    desc: "Når en godtroende erverver får bedre rett enn den opprinnelige rettighetshaveren. Vilkårene varierer med typen gode: fast eiendom (tinglysing), løsøre (godtroervervsloven, normalt med krav om overlevering) og omsetningsgjeldsbrev.",
                    papers: ["Tinglysingsloven", "Godtroervervsloven", "Gjeldsbrevloven"],
                  },
                  {
                    title: "Panterett",
                    en: "Security interests",
                    desc: "Avtalepant, legalpant og utleggspant i fast eiendom, løsøre (blant annet driftstilbehør, varelager og salgspant) og enkle pengekrav. Faget dekker spesialitetsprinsippet, rettsvern, prioritet og hvordan panthaveren kan realisere panteretten.",
                    papers: ["Panteloven", "Tvangsfullbyrdelsesloven"],
                  },
                  {
                    title: "Kreditorvern: utlegg og konkurs",
                    en: "Creditor protection, enforcement & bankruptcy",
                    desc: "Hvilke eiendeler kreditorene kan ta beslag i, hvem som har rettsvern mot beslaget, og hvordan konkursboet forholder seg til skyldnerens avtaler. Det dekker også fortrinnsrett, dekningsrekkefølge og konkursvilkårene.",
                    papers: ["Dekningsloven", "Konkursloven", "Tvangsfullbyrdelsesloven"],
                  },
                  {
                    title: "Omstøtelse",
                    en: "Avoidance (clawback)",
                    desc: "Når konkursboet kan omstøte disposisjoner skyldneren gjorde før konkursen, som gaver, ekstraordinære betalinger, sikkerhet for eldre gjeld og rettsvern som ble sikret for sent. Det finnes objektive omstøtelsesregler med frister regnet fra fristdagen, og en subjektiv regel for uforsvarlige disposisjoner der motparten var i ond tro.",
                    papers: ["Dekningsloven kapittel 5"],
                  },
                ],
              },
              {
                title: "Forsikringsrett",
                en: "Insurance law",
                desc: "Forholdet mellom forsikringsselskap og kunde: dekning, opplysningsplikt, regress og tvister om utbetaling.",
                papers: ["Forsikringsavtaleloven"],
                examples: ["Forsikringsselskaper", "Finansklagenemnda"],
              },
            ],
          },
          {
            title: "Person-, familie- og arverett",
            en: "Family & inheritance law",
            desc: "Regler om enkeltpersoner og familier: vergemål, ekteskap og samboerskap, foreldreansvar, samvær og bosted for barn, og arv og skifte.",
            papers: ["Vergemålsloven", "Ekteskapsloven", "Barneloven", "Arveloven", "Skifteloven"],
            jobs: ["Advokat i alminnelig praksis", "Saksbehandler hos statsforvalteren"],
            examples: ["Mindre advokatfirmaer", "Statsforvalteren", "Familievernkontor"],
          },
          {
            title: "Selskapsrett",
            en: "Company law",
            desc:
              "Hvordan selskaper stiftes, styres og avvikles: styrets og daglig leders ansvar, generalforsamling, aksjonærrettigheter, kapitalendringer, fusjon og fisjon. Det er et kjerneområde for forretningsadvokater.",
            papers: ["Aksjeloven", "Allmennaksjeloven", "Selskapsloven"],
            examples: ["Forretningsadvokatfirmaer", "Juridiske avdelinger i børsnoterte selskaper"],
            children: [
              {
                title: "Transaksjoner (M&A)",
                en: "Mergers & acquisitions",
                desc:
                  "Juridisk bistand ved kjøp og salg av selskaper: due diligence, forhandling av kjøpsavtalen (SPA), garantier og regulatoriske godkjenninger. Advokatene jobber tett med investment banks og private equity.",
                jobs: ["M&A-advokat", "Transaksjonsadvokat"],
                links: [
                  { href: "investment-banking.html#ma-prosess", label: "Leksjon: M&A-prosessen" },
                  { href: "fagkart.html#m-og-a-radgivning", label: "Økonomikart: M&A-rådgivning" },
                ],
              },
              {
                title: "Kapitalmarkeds- og finansrett",
                en: "Capital markets & financial regulation",
                desc:
                  "Børsnoteringer, emisjoner, obligasjonslån, verdipapirhandel og regulering av banker, forsikring og fond. Det omfatter også innsidehandel, markedsmisbruk og hvitvasking.",
                papers: ["Verdipapirhandelloven", "Finansforetaksloven", "Hvitvaskingsloven", "Verdipapirfondloven"],
                examples: ["Finanstilsynet", "Euronext Oslo Børs", "Banker og meglerhus"],
                links: [{ href: "investment-banking.html#ecm-dcm", label: "Leksjon: Kapitalmarkeder" }],
              },
            ],
          },
          {
            title: "Arbeidsrett",
            en: "Employment law",
            desc:
              "Forholdet mellom arbeidsgiver og arbeidstaker. Individuell arbeidsrett handler om ansettelse, arbeidstid, oppsigelse og avskjed. Kollektiv arbeidsrett handler om tariffavtaler, fagforeninger, streik og lockout.",
            papers: ["Arbeidsmiljøloven", "Ferieloven", "Arbeidstvistloven", "Hovedavtalen LO–NHO"],
            examples: ["LO og fagforbund", "NHO og arbeidsgiverorganisasjoner", "Arbeidsretten", "Arbeidstilsynet"],
          },
          {
            title: "Sjø- og transportrett",
            en: "Maritime & transport law",
            desc:
              "Skipsfart, offshore og transport: befraktning (certepartier), skipskjøp og -bygging, kollisjoner, forsikring og sjøpant. Norge er et av verdens sterkeste miljøer på sjørett.",
            papers: ["Sjøloven", "Nordisk sjøforsikringsplan"],
            examples: ["Shippingavdelinger i advokatfirmaer", "Skipsassurandører", "Nordisk institutt for sjørett (UiO)"],
          },
        ],
      },

      /* ================================================================ */
      {
        title: "Offentlig rett",
        en: "Public law",
        color: "#059669",
        desc: "Regler om organiseringen av staten og forholdet mellom det offentlige og borgerne: maktfordeling, forvaltningens vedtak, straff og skatt.",
        children: [
          {
            title: "Statsrett",
            en: "Constitutional law",
            desc:
              "Grunnloven og forholdet mellom Stortinget, regjeringen og domstolene, inkludert domstolenes prøvingsrett og menneskerettighetene i Grunnloven.",
            papers: ["Grunnloven", "Menneskerettsloven"],
          },
          {
            title: "Forvaltningsrett",
            en: "Administrative law",
            desc:
              "Regler for hvordan offentlige organer fatter vedtak: saksbehandling, habilitet, begrunnelse, klage, innsyn og grensene for forvaltningens skjønn. Den alminnelige forvaltningsretten gjelder overalt, mens den spesielle gjelder hvert enkelt fagområde.",
            papers: ["Forvaltningsloven", "Offentleglova", "Sivilombudsloven"],
            examples: ["Departementer og direktorater", "Kommuner", "Statsforvalteren", "Sivilombudet"],
            children: [
              {
                title: "Velferds- og trygderett",
                en: "Social security law",
                desc: "Rettigheter til ytelser fra folketrygden og NAV: sykepenger, arbeidsavklaringspenger, uføretrygd og sosialhjelp.",
                papers: ["Folketrygdloven", "Sosialtjenesteloven"],
                examples: ["NAV", "Trygderetten"],
              },
              {
                title: "Utlendingsrett",
                en: "Immigration law",
                desc: "Opphold, asyl, familiegjenforening, statsborgerskap og utvisning.",
                papers: ["Utlendingsloven", "Statsborgerloven", "Flyktningkonvensjonen"],
                examples: ["UDI", "UNE", "NOAS"],
              },
              {
                title: "Barnevernsrett",
                en: "Child welfare law",
                desc: "Barnevernets tiltak, omsorgsovertakelse og foreldres og barns rettigheter. Feltet er sterkt preget av dommer fra Den europeiske menneskerettsdomstolen (EMD) mot Norge.",
                papers: ["Barnevernsloven", "Barnekonvensjonen"],
                examples: ["Kommunalt barnevern", "Barneverns- og helsenemnda"],
              },
              {
                title: "Helserett",
                en: "Health law",
                desc: "Pasientrettigheter, helsepersonells plikter, tvang i psykisk helsevern og tilsyn med helsetjenesten.",
                papers: ["Pasient- og brukerrettighetsloven", "Helsepersonelloven", "Psykisk helsevernloven"],
                examples: ["Helseforetak", "Statens helsetilsyn", "Norsk pasientskadeerstatning"],
              },
              {
                title: "Plan-, bygnings- og miljørett",
                en: "Planning & environmental law",
                desc: "Arealplanlegging, byggetillatelser, naturvern og forurensning.",
                papers: ["Plan- og bygningsloven", "Naturmangfoldloven", "Forurensningsloven"],
                examples: ["Kommuner", "Miljødirektoratet"],
              },
              {
                title: "Energi- og naturressursrett",
                en: "Energy & natural resources law",
                desc: "Petroleumsvirksomhet, vannkraft, havvind, mineraler og fiskeri. Dette er et stort felt i Norge.",
                papers: ["Petroleumsloven", "Energiloven", "Havenergilova", "Havressurslova"],
                examples: ["Energidepartementet", "Sokkeldirektoratet", "Energiselskaper"],
              },
              {
                title: "Kommunalrett",
                en: "Municipal law",
                desc: "Organiseringen av kommuner og fylkeskommuner, folkevalgte organer, selvstyre og statlig kontroll.",
                papers: ["Kommuneloven"],
                jobs: ["Kommuneadvokat", "Juridisk rådgiver i kommune"],
              },
              {
                title: "Offentlige anskaffelser",
                en: "Public procurement",
                desc: "Regler for hvordan det offentlige kjøper varer og tjenester gjennom konkurranse, likebehandling og åpenhet. Mange tvister ender i KOFA eller i retten.",
                papers: ["Anskaffelsesloven", "Anskaffelsesforskriften"],
                examples: ["KOFA", "Innkjøpsavdelinger i stat og kommune"],
              },
            ],
          },
          {
            title: "Strafferett",
            en: "Criminal law",
            desc:
              "Hvilke handlinger som er straffbare, vilkårene for straff (som skyld og tilregnelighet) og hvilke reaksjoner som kan ilegges. Den alminnelige delen gjelder for alle straffbare handlinger, mens den spesielle delen beskriver de enkelte lovbruddene.",
            papers: ["Straffeloven"],
            examples: ["Politiet og påtalemyndigheten", "Forsvarsadvokater", "Domstolene"],
            children: [
              {
                title: "Økonomisk kriminalitet",
                en: "White-collar crime",
                desc: "Bedrageri, korrupsjon, skattesvik, innsidehandel, hvitvasking og miljøkriminalitet.",
                examples: ["Økokrim", "Granskingsgrupper i advokatfirmaer"],
                jobs: ["Granskingsadvokat", "Statsadvokat i Økokrim"],
              },
            ],
          },
          {
            title: "Skatterett",
            en: "Tax law",
            desc:
              "Skatt på inntekt og formue for personer og selskaper, merverdiavgift, internasjonal skatterett og skatt ved omorganiseringer og transaksjoner. Det er et stort og godt betalt rådgivningsfelt.",
            papers: ["Skatteloven", "Skatteforvaltningsloven", "Merverdiavgiftsloven", "Skatteavtaler"],
            examples: ["Skatteetaten", "Skatteavdelinger i Big 4 og advokatfirmaer", "Finansdepartementets skattelovavdeling"],
            links: [{ href: "aksjer.html#skatt", label: "Leksjon: Skatt på aksjer" }],
          },
          {
            title: "Konkurranserett",
            en: "Competition law",
            desc: "Forbud mot kartellsamarbeid og misbruk av dominerende stilling, og kontroll med fusjoner og oppkjøp. Reglene bygger i stor grad på EØS-retten.",
            papers: ["Konkurranseloven", "EØS-avtalen art. 53–54"],
            examples: ["Konkurransetilsynet", "ESA", "Konkurranseavdelinger i advokatfirmaer"],
          },
          {
            title: "Personvern og teknologirett",
            en: "Data protection & technology law",
            desc: "Behandling av personopplysninger, informasjonssikkerhet og regulering av digitale tjenester og KI.",
            papers: ["Personopplysningsloven (GDPR)", "Ekomloven", "EUs KI-forordning"],
            examples: ["Datatilsynet", "Personvernnemnda", "Teknologiselskaper"],
            jobs: ["Personvernombud (DPO)", "Teknologiadvokat"],
          },
        ],
      },

      /* ================================================================ */
      {
        title: "Prosessrett",
        en: "Procedural law",
        color: "#f59e0b",
        desc: "Reglene for hvordan saker behandles i domstolene og andre tvisteløsningsorganer. Dette er «spillereglene» for rettssaker.",
        children: [
          {
            title: "Sivilprosess",
            en: "Civil procedure",
            desc:
              "Behandlingen av tvister mellom private parter eller mellom private og det offentlige: forliksråd, mekling, tingrett, lagmannsrett og Høyesterett. Saksomkostninger og bevisregler hører også med.",
            papers: ["Tvisteloven", "Domstolloven"],
            children: [
              {
                title: "Voldgift og alternativ tvisteløsning",
                en: "Arbitration & ADR",
                desc: "Private domstoler der partene selv velger dommere. Saksbehandlingen er ofte konfidensiell og vanlig i store kommersielle og internasjonale tvister. Mekling hører også med her.",
                papers: ["Voldgiftsloven"],
              },
            ],
          },
          {
            title: "Straffeprosess",
            en: "Criminal procedure",
            desc:
              "Hvordan en straffesak går fra anmeldelse til dom: etterforskning, tvangsmidler (som pågripelse, varetekt og ransaking), påtalevedtak, hovedforhandling og anke. Feltet omfatter også rettighetene til siktede og fornærmede.",
            papers: ["Straffeprosessloven", "Påtaleinstruksen"],
          },
        ],
      },

      /* ================================================================ */
      {
        title: "Internasjonal rett",
        en: "International & European law",
        color: "#8b5cf6",
        desc: "Regler som går på tvers av landegrenser: forholdet mellom stater, menneskerettigheter, EØS-retten og hvilket lands lov som gjelder i internasjonale saker.",
        children: [
          {
            id: "eu-og-eos-rett",
            title: "EU- og EØS-rett",
            en: "EU / EEA law",
            desc:
              "Gjennom EØS-avtalen er Norge en del av EUs indre marked: fri flyt av varer, tjenester, personer og kapital. Store deler av norsk lovgivning kommer fra EU, blant annet innen finans, konkurranse, personvern, energi og anskaffelser.",
            papers: ["EØS-avtalen", "EØS-loven"],
            examples: ["EFTA-domstolen (Luxembourg)", "ESA (Brussel)", "Utenriksdepartementet"],
          },
          {
            title: "Menneskerettigheter",
            en: "Human rights",
            desc: "Den europeiske menneskerettskonvensjonen (EMK) og FN-konvensjonene gjelder som norsk lov, og de går foran annen lov ved motstrid.",
            papers: ["EMK", "SP (FNs konvensjon om sivile og politiske rettigheter)", "Barnekonvensjonen", "Menneskerettsloven"],
            examples: ["EMD (Strasbourg)", "Norges institusjon for menneskerettigheter", "Norsk senter for menneskerettigheter (UiO)"],
          },
          {
            title: "Folkerett",
            en: "Public international law",
            desc: "Rettsforholdet mellom stater og internasjonale organisasjoner: traktater, havrett, krigens folkerett, statsimmunitet og internasjonale domstoler.",
            papers: ["FN-pakten", "Havrettskonvensjonen", "Wienkonvensjonen om traktatretten"],
            examples: ["Utenriksdepartementet", "FN", "Den internasjonale domstolen (ICJ)"],
            children: [
              {
                title: "Samerett og urfolksrett",
                en: "Sámi & indigenous law",
                desc: "Samenes rettigheter til land, ressurser, språk og kultur, både i norsk rett og etter folkeretten. Fosen-saken i Høyesterett (2021) er et sentralt eksempel.",
                papers: ["Grunnloven § 108", "Sameloven", "Finnmarksloven", "ILO-konvensjon nr. 169"],
              },
            ],
          },
          {
            title: "Internasjonal privatrett",
            en: "Private international law",
            desc: "Hvilket lands domstoler som skal behandle en sak, hvilket lands lov som gjelder, og om utenlandske dommer kan fullbyrdes i Norge.",
            papers: ["Luganokonvensjonen"],
          },
        ],
      },
    ],
  },

  /* ---------------- Arbeidsplasser og stillinger ---------------- */

  sections: [
    {
      title: "Arbeidsplasser og stillinger",
      intro:
        "Med en master i rettsvitenskap kan du jobbe svært mange steder. Her er de vanligste arbeidsplassene, hvilke stillinger som finnes der og hva de innebærer i praksis. Klikk på et rettsområde for å se det i treet.",
      rolesTitle: "Stillinger",
      relatedTitle: "Typiske rettsområder",
      cards: [
        {
          icon: "🏢",
          title: "Forretningsadvokatfirmaer",
          text:
            "Store firmaer som bistår selskaper, banker, fond og det offentlige med transaksjoner, tvister og regulatoriske spørsmål. De er kjent for høyt tempo, lange dager, god lønn og en tydelig karrierestige. Firmaene rekrutterer mange nyutdannede, ofte via sommerjobber.",
          examples: ["Wiersholm", "BAHR", "Thommessen", "Wikborg Rein", "Schjødt", "Arntzen de Besche", "Selmer", "Kvale"],
          roles: [
            { title: "Advokatfullmektig", text: "Første jobb etter studiet. Du jobber under en advokat med research, notater, avtaleutkast og due diligence, og fører etter hvert egne saker i retten. Dette gir praksisen som kreves for advokatbevilling." },
            { title: "Advokat", text: "Har advokatbevilling og selvstendig ansvar for saker og klienter. Leder deler av transaksjoner eller rettssaker og følger opp fullmektiger." },
            { title: "Senioradvokat / managing associate", text: "Erfaren advokat som leder større prosjekter og team og har tett klientkontakt. Er ofte på vei mot partnerskap." },
            { title: "Partner", text: "Medeier i firmaet. Har ansvar for klientforhold, henter inn oppdrag, priser arbeidet og har det endelige faglige ansvaret." },
          ],
          related: ["selskapsrett", "transaksjoner-m-og-a", "kapitalmarkeds-og-finansrett", "konkurranserett", "skatterett", "sivilprosess"],
        },
        {
          icon: "⚖️",
          title: "Mindre firmaer og alminnelig praksis",
          text:
            "Advokater som bistår privatpersoner og mindre bedrifter. Det gir mer variasjon, mye klientkontakt og ofte tidlig rettssalserfaring. Mye av arbeidet er betalt av staten gjennom fri rettshjelp eller oppnevning.",
          roles: [
            { title: "Forsvarsadvokat", text: "Oppnevnes for siktede i straffesaker. Gjennomgår bevis, møter klienten (også i varetekt), og fører saken i retten." },
            { title: "Bistandsadvokat", text: "Ivaretar interessene til fornærmede, for eksempel ved vold eller seksuallovbrudd. Hjelper klienten gjennom etterforskning og rettssak og fremmer erstatningskrav." },
            { title: "Advokat i familie- og arvesaker", text: "Skilsmisse, foreldretvister om bosted og samvær, skifte og arv. Sakene er ofte følelsesmessig krevende for klientene." },
          ],
          related: ["strafferett", "straffeprosess", "person-familie-og-arverett", "erstatningsrett", "utlendingsrett", "barnevernsrett"],
        },
        {
          icon: "🏛️",
          title: "Domstolene",
          text:
            "Tingrettene er første instans. Anker går til en av de seks lagmannsrettene og til slutt til Høyesterett, som har 20 dommere. I tillegg finnes særdomstoler som jordskifterettene, Arbeidsretten og Trygderetten, og forliksrådene for mindre tvister.",
          examples: ["Tingretter", "Lagmannsretter", "Høyesterett", "Jordskifterettene", "Arbeidsretten", "Domstoladministrasjonen"],
          roles: [
            { title: "Dommerfullmektig", text: "En midlertidig stilling i tingretten, ofte for to år, med veiledning fra en erfaren dommer. Du leder egne rettsmøter og hovedforhandlinger i både sivile saker og straffesaker, og skriver dommer og kjennelser. Stillingen regnes som en svært god læreplass." },
            { title: "Utreder i Høyesterett", text: "Forbereder saker for høyesterettsdommerne: gjennomgår ankesaker, utreder rettsspørsmål og skriver interne notater. Stillingen gir dyp innsikt i rettsutviklingen." },
            { title: "Dommer", text: "Fast utnevnt av Kongen i statsråd: tingrettsdommer, lagdommer eller høyesterettsdommer. Leder forhandlinger, avgjør saker og skriver avgjørelser. Krever vanligvis lang og bred erfaring." },
            { title: "Domstolleder", text: "Leder en domstol (sorenskriver i tingretten, førstelagmann i lagmannsretten) og har ansvar for drift og saksavvikling i tillegg til egne saker." },
          ],
          related: ["sivilprosess", "straffeprosess", "juridisk-metode"],
        },
        {
          icon: "🚓",
          title: "Påtalemyndigheten og politiet",
          text:
            "Påtalemyndigheten bestemmer om en sak skal etterforskes og om noen skal tiltales. Den er hierarkisk: Riksadvokaten øverst, statsadvokatene i midten og påtalejuristene i politiet nederst. Økokrim er en egen enhet for økonomisk kriminalitet og miljøkriminalitet.",
          examples: ["Politidistriktene", "Statsadvokatembetene", "Riksadvokaten", "Økokrim", "Spesialenheten for politisaker"],
          roles: [
            { title: "Politiadvokat / politifullmektig", text: "Påtalejurist i politiet. Leder etterforskningen juridisk, beslutter tvangsmidler som pågripelse og ransaking, tar påtaleavgjørelser og er aktor i tingretten." },
            { title: "Statsadvokat", text: "Behandler de alvorligste sakene, som drap, voldtekt og grov narkotika- og økonomisk kriminalitet. Tar ut tiltale, er aktor, særlig i lagmannsretten, og fører fagtilsyn med politiets straffesaksbehandling." },
            { title: "Riksadvokaten", text: "Øverste leder av påtalemyndigheten. Fastsetter prioriteringer og retningslinjer, og er aktor i straffesaker for Høyesterett." },
          ],
          related: ["strafferett", "straffeprosess", "okonomisk-kriminalitet"],
        },
        {
          icon: "📋",
          title: "Offentlig forvaltning",
          text:
            "Den største arbeidsgiveren for jurister. Arbeidsplassene er departementer, direktorater, tilsyn, kommuner og statsforvaltere. Arbeidet handler om saksbehandling, regelverksutvikling og rådgivning. Arbeidstiden er ofte mer forutsigbar, og du får jobbe tett på politikk og samfunn.",
          examples: ["Departementene", "Skatteetaten", "NAV", "UDI og UNE", "Finanstilsynet", "Konkurransetilsynet", "Datatilsynet", "Kommuner", "Statsforvalteren"],
          roles: [
            { title: "Rådgiver / seniorrådgiver", text: "Saksbehandling og vedtak, klagebehandling, utredninger, høringsnotater og arbeid med nye lover og forskrifter. Dette er den vanligste stillingstittelen for jurister i staten." },
            { title: "Lovrådgiver i Lovavdelingen", text: "Justisdepartementets lovavdeling gir tolkningsuttalelser til hele forvaltningen og kvalitetssikrer lovforslag. Den regnes som et faglig tungt miljø." },
            { title: "Advokat hos Regjeringsadvokaten", text: "Fører statens rettssaker, ofte prinsipielle saker for Høyesterett, innen for eksempel menneskerettigheter, skatt og erstatning." },
            { title: "Utreder hos Sivilombudet", text: "Kontrollerer forvaltningen etter klager fra borgerne, og undersøker om myndighetene har fulgt loven og god forvaltningsskikk." },
            { title: "Kommuneadvokat", text: "Kommunens egen advokat. Gir råd om alt fra plan- og byggesaker til arbeidsrett og anskaffelser, og fører kommunens saker i retten." },
          ],
          related: ["forvaltningsrett", "statsrett", "velferds-og-trygderett", "utlendingsrett", "skatterett", "offentlige-anskaffelser"],
        },
        {
          icon: "💼",
          title: "Næringslivet (in-house)",
          text:
            "Jurister ansatt direkte i selskaper som banker, energiselskaper, teknologiselskaper, rederier og forsikringsselskaper. Du blir en del av virksomheten og jobber forebyggende, ikke bare når noe har gått galt.",
          examples: ["Banker og finans", "Energi og olje", "Teknologi", "Shipping", "Big 4 (Deloitte, EY, KPMG, PwC)"],
          roles: [
            { title: "Internadvokat / bedriftsjurist", text: "Kontrakter, selskapsrett, personvern, arbeidsrett og tvister for egen arbeidsgiver. Samarbeider med eksterne advokatfirmaer ved store saker." },
            { title: "General counsel / juridisk direktør", text: "Leder den juridiske avdelingen og sitter ofte i konsernledelsen. Har ansvar for juridisk risiko i hele selskapet." },
            { title: "Compliance officer", text: "Sørger for at selskapet følger regelverket, særlig innen finans: hvitvasking, sanksjoner, markedsmisbruk og personvern. Lager rutiner, holder opplæring og har kontakt med tilsynsmyndighetene." },
            { title: "Skatterådgiver", text: "Rådgivning om skatt ved transaksjoner, omorganiseringer og internasjonal virksomhet. Mange jobber i Big 4 og i advokatfirmaenes skatteavdelinger." },
          ],
          related: ["selskapsrett", "kapitalmarkeds-og-finansrett", "personvern-og-teknologirett", "arbeidsrett", "kontraktsrett", "skatterett"],
        },
        {
          icon: "🤝",
          title: "Organisasjoner og rettshjelp",
          text:
            "Interesseorganisasjoner, fagforeninger og ideelle organisasjoner som jobber med rettigheter for medlemmer eller grupper. Studentdrevne rettshjelptiltak er en populær måte å få erfaring under studiet.",
          examples: ["LO og fagforbund", "NHO", "Forbrukerrådet", "Jussbuss", "Jusshjelpa i Nord-Norge", "Jussformidlingen", "NOAS", "Advokatforeningen"],
          roles: [
            { title: "Organisasjonsadvokat", text: "Bistår medlemmer i for eksempel arbeidsrettssaker, forhandler tariffavtaler og påvirker lovgivning gjennom høringer." },
            { title: "Saksbehandler i studentrettshjelp", text: "Gir gratis rettshjelp til folk som ikke har råd til advokat, ofte i husleie-, gjeld-, trygde- og utlendingssaker. Du får tidlig praktisk erfaring og ansvar." },
          ],
          related: ["arbeidsrett", "forbrukerrett", "utlendingsrett", "velferds-og-trygderett"],
        },
        {
          icon: "🎓",
          title: "Akademia",
          text:
            "Forskning og undervisning ved de juridiske fakultetene ved UiO, UiB og UiT, og ved forskningsinstitutter. Juridisk teori og litteratur er selv en rettskilde, så forskere påvirker hvordan retten forstås.",
          examples: ["Det juridiske fakultet ved UiO", "UiB", "UiT", "Nordisk institutt for sjørett", "Norsk senter for menneskerettigheter"],
          roles: [
            { title: "Stipendiat", text: "Skriver doktorgrad (ph.d.) over tre til fire år, ofte med litt undervisning." },
            { title: "Førsteamanuensis / professor", text: "Forsker, underviser, veileder og skriver lærebøker og artikler som brukes av både studenter og praktikere." },
            { title: "Vitenskapelig assistent", text: "Deltidsjobb for studenter som hjelper forskere med kildesøk og research. Den gir en god smakebit på forskning." },
          ],
          related: ["juridisk-metode", "rettshistorie-og-rettsfilosofi", "menneskerettigheter"],
        },
        {
          icon: "🌍",
          title: "Internasjonalt",
          text:
            "Utenrikstjenesten, internasjonale domstoler og organisasjoner, og EØS-institusjonene. Det krever ofte gode språkkunnskaper og gjerne erfaring med folkerett eller EU/EØS-rett.",
          examples: ["Utenriksdepartementet", "EFTA-domstolen", "ESA", "EMD", "FN", "NATO"],
          roles: [
            { title: "Diplomat", text: "Utenrikstjenesten tar inn aspiranter fra mange fag. Jurister jobber ofte med folkerett, traktater og forhandlinger." },
            { title: "Jurist i EFTA-domstolen eller ESA", text: "Utreder saker om EØS-avtalen, for eksempel om norsk lov er i strid med EØS-retten." },
          ],
          related: ["eu-og-eos-rett", "folkerett", "menneskerettigheter"],
        },
      ],
    },
  ],

  flowTitle: "Veien til advokatbevilling",
  flowIntro:
    "Advokat er en beskyttet tittel. Den nye advokatloven trådte i kraft 1. januar 2025. Sjekk advokattilsynet.no for de nøyaktige og gjeldende kravene.",
  flow: [
    { when: "5 år", who: "Master i rettsvitenskap", id: "juridisk-metode", text: "Femårig mastergrad i rettsvitenskap. Juridisk metode går som en rød tråd gjennom hele studiet." },
    { when: "Studiet", who: "Erfaring ved siden av", text: "Sommerjobb i advokatfirma, studentrettshjelp (Jussbuss, Jusshjelpa, Jussformidlingen), vitenskapelig assistent, utveksling. Mange får tilbud om første jobb gjennom sommerjobben." },
    { when: "Jobb", who: "Advokatfullmektig eller annen praksis", text: "Du jobber under en advokats ansvar. Visse andre juridiske stillinger kan også gi godkjent praksis, for eksempel som dommerfullmektig." },
    { when: "Kurs", who: "Advokatutdanningen", text: "Et obligatorisk kurs og en eksamen som må være bestått før du kan få bevilling." },
    { when: "Praksis", who: "Praksis og prosedyrekrav", id: "sivilprosess", text: "Normalt minst to års relevant juridisk praksis, og erfaring med å føre saker i retten. Den som har minst ett år som dommer eller dommerfullmektig, er unntatt fra prosedyrekravet." },
    { when: "Bevilling", who: "Søknad til Advokattilsynet", text: "Advokattilsynet behandler søknaden og gir advokatbevilling. Først da kan du kalle deg advokat." },
    { when: "Videre", who: "Etterutdanning og karriere", text: "Det er krav om etterutdanning hvert år. Videre karrierer går mot senioradvokat og partner, in-house, dommer eller offentlig sektor." },
  ],

  confusionsTitle: "Vanlige forvekslinger",
  confusions: [
    {
      title: "Jurist vs. advokat",
      text: "Jurist er alle med juridisk embetseksamen eller master i rettsvitenskap. Advokat er en beskyttet tittel som krever advokatbevilling. De fleste jurister er ikke advokater, og jobber for eksempel i forvaltningen eller næringslivet.",
    },
    {
      title: "Privatrett vs. offentlig rett",
      text: "Privatretten regulerer forholdet mellom likestilte parter, som to selskaper eller to naboer. Offentlig rett regulerer forholdet der det offentlige utøver makt, som vedtak, skatt og straff. Mange saker berører begge deler.",
    },
    {
      title: "Sivil sak vs. straffesak",
      text: "I en sivil sak går to parter til retten mot hverandre, for eksempel om penger eller en kontrakt. I en straffesak er det påtalemyndigheten som tar ut tiltale mot noen på vegne av samfunnet. Kravet til bevis er strengere i straffesaker.",
    },
    {
      title: "Aktor, forsvarer og bistandsadvokat",
      text: "Aktor representerer påtalemyndigheten og fører saken mot tiltalte. Forsvareren er tiltaltes advokat. Bistandsadvokaten er fornærmedes advokat. Alle tre møter i samme rettssak, men har helt ulike roller.",
    },
    {
      title: "Lov, forskrift og forarbeider",
      text: "Lover vedtas av Stortinget. Forskrifter gis av regjeringen eller et departement med hjemmel i lov, og utfyller loven. Forarbeidene er dokumentene fra lovarbeidet, som NOU-er og proposisjoner. De er ikke lov, men er en viktig rettskilde for tolkningen.",
    },
    {
      title: "EU-rett vs. EØS-rett",
      text: "Norge er ikke med i EU og er ikke bundet av all EU-rett, bare det som tas inn i EØS-avtalen. Det gjelder likevel svært mye, særlig om det indre markedet. Tvister går til EFTA-domstolen, ikke EU-domstolen.",
    },
  ],
};
