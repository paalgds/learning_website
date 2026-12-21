/* ==========================================================================
   Fagkart – hvordan økonomifagene henger sammen
   --------------------------------------------------------------------------
   Hver node kan ha:
     title     Norsk navn (blir også id i URL-en, f.eks. fagkart.html#private-equity)
     en        Engelsk navn (valgfritt – mange begreper brukes på engelsk)
     desc      Kort forklaring
     jobs      Typiske jobber/roller (valgfritt)
     examples  Eksempler i Norge (valgfritt)
     links     Lenker til leksjoner på siden (valgfritt): [{ href, label }]
     children  Underområder (valgfritt)
   Legg til en ny disiplin ved å legge et nytt objekt inn i riktig children-liste.
   ========================================================================== */

window.FAGKART = {
  title: "Økonomi",
  en: "Economics & business",
  desc:
    "Økonomi handler om hvordan knappe ressurser fordeles: mellom mennesker, bedrifter og land, og over tid. Faget deles gjerne i tre store grener. Samfunnsøkonomi ser på hele samfunnet. Bedriftsøkonomi ser på hvordan den enkelte virksomheten drives. Finans handler om penger, verdier og risiko over tid.",
  children: [
    /* ================================================================== */
    {
      title: "Samfunnsøkonomi",
      en: "Economics",
      color: "#8b5cf6",
      desc:
        "Studerer økonomien som helhet: hvordan markeder fungerer, hva som skaper vekst, inflasjon og arbeidsledighet, og hvordan politikk påvirker samfunnet. Spørsmålet er «hva er best for samfunnet?», ikke «hva tjener bedriften mest på?».",
      jobs: ["Samfunnsøkonom", "Makroanalytiker", "Utreder i departement", "Forsker"],
      examples: ["Norges Bank", "Finansdepartementet", "SSB", "Frischsenteret", "Sjeføkonomer i bankene"],
      children: [
        {
          title: "Mikroøkonomi",
          en: "Microeconomics",
          desc:
            "Hvordan enkeltpersoner og bedrifter tar valg: tilbud og etterspørsel, prisdannelse, konkurranse og monopol. Mikroøkonomi er grunnlaget for mye av bedriftsøkonomien og finansteorien.",
          jobs: ["Konkurranseøkonom", "Regulatorisk rådgiver"],
          examples: ["Konkurransetilsynet", "Oslo Economics", "Menon Economics"],
        },
        {
          title: "Makroøkonomi",
          en: "Macroeconomics",
          desc:
            "Økonomien som helhet: BNP, vekst, inflasjon, renter, arbeidsledighet og konjunkturer. Makro er avgjørende for aksjemarkedet. Renter og konjunkturer påvirker hvordan alle selskaper prises.",
          jobs: ["Makroøkonom", "Sjeføkonom", "Strateg i bank"],
          children: [
            {
              title: "Pengepolitikk",
              en: "Monetary policy",
              desc:
                "Sentralbankens styring av renten for å holde inflasjonen stabil, i Norge med et mål om inflasjon på 2 % over tid. Når styringsrenten endres, påvirker det boliglån, valuta og aksjekurser.",
              examples: ["Norges Bank", "ECB", "Federal Reserve"],
            },
            {
              title: "Finanspolitikk",
              en: "Fiscal policy",
              desc:
                "Statens bruk av skatter og offentlige utgifter for å styre økonomien. I Norge er handlingsregelen for bruk av oljepenger sentral.",
              examples: ["Finansdepartementet", "Statsbudsjettet"],
            },
          ],
        },
        {
          title: "Internasjonal økonomi",
          en: "International economics",
          desc: "Handel mellom land, valutakurser, tollsatser og kapitalstrømmer over landegrenser.",
        },
        {
          title: "Offentlig økonomi",
          en: "Public economics",
          desc: "Hvordan skatter, velferdsordninger og offentlige tjenester bør utformes, og hvordan de påvirker atferd.",
        },
        {
          title: "Atferdsøkonomi",
          en: "Behavioural economics",
          desc:
            "Kombinerer økonomi og psykologi. Mennesker er ikke alltid rasjonelle: vi har tapsaversjon og flokkmentalitet, og vi forankrer oss til tall. Delfeltet atferdsfinans forklarer mange feil investorer gjør.",
          links: [{ href: "aksjer.html#psykologi", label: "Leksjon: Investorpsykologi" }],
        },
        {
          title: "Økonometri",
          en: "Econometrics",
          desc:
            "Statistiske metoder for å teste økonomiske teorier og lage prognoser fra data. Økonometri er verktøykassen bak både forskning og kvantitativ finans.",
        },
        {
          title: "Anvendte felt",
          en: "Applied economics",
          desc:
            "Samfunnsøkonomi brukt på konkrete områder, blant annet arbeidsmarkedsøkonomi, helseøkonomi, miljø- og ressursøkonomi, energi- og petroleumsøkonomi og utviklingsøkonomi.",
        },
      ],
    },

    /* ================================================================== */
    {
      title: "Bedriftsøkonomi",
      en: "Business administration",
      color: "#f59e0b",
      desc:
        "Hvordan en virksomhet styres, måles og utvikles. Dette er «økonomi og administrasjon», som på NHH, BI og handelshøyskolene. Formelt hører også finans inn her, men finans er vist som egen gren fordi den er så stor.",
      jobs: ["Controller", "Økonomisjef / CFO", "Revisor", "Konsulent"],
      children: [
        {
          title: "Regnskap og revisjon",
          en: "Accounting & auditing",
          desc:
            "Hvordan økonomiske hendelser registreres og rapporteres, og kontrollen av at rapportene stemmer. Regnskapet er «språket» som finans og investment banking bygger på.",
          links: [{ href: "investment-banking.html#tre-oppstillinger", label: "Leksjon: De tre regnskapsoppstillingene" }],
          children: [
            {
              title: "Finansregnskap",
              en: "Financial accounting",
              desc:
                "Regnskapet som rapporteres til omverdenen (resultat, balanse og kontantstrøm) etter regler som IFRS eller regnskapsloven.",
              jobs: ["Regnskapsfører", "Rapporteringsansvarlig"],
            },
            {
              title: "Revisjon",
              en: "Audit",
              desc:
                "En uavhengig kontroll av at regnskapet gir et riktig bilde. Store selskaper er pålagt å ha revisor.",
              jobs: ["Revisor", "Statsautorisert revisor"],
              examples: ["Deloitte", "EY", "KPMG", "PwC", "BDO"],
            },
            {
              title: "Skatt og avgift",
              en: "Tax",
              desc: "Rådgivning om skatteregler for selskaper og personer, blant annet ved transaksjoner og omorganiseringer.",
              jobs: ["Skatterådgiver", "Skatteadvokat"],
            },
          ],
        },
        {
          title: "Økonomistyring",
          en: "Management accounting / controlling",
          desc:
            "Internt regnskap for å styre virksomheten: budsjetter, prognoser, kostnadskontroll og lønnsomhetsanalyser. Det skal svare på spørsmål som «hvilke produkter tjener vi faktisk penger på?».",
          jobs: ["Controller", "Business controller", "FP&A-analytiker"],
        },
        {
          title: "Strategi og ledelse",
          en: "Strategy & management",
          desc:
            "Hvordan en virksomhet skaper konkurransefortrinn: hvilke markeder den skal være i, hvordan den skal vinne og hva den skal kjøpe eller selge.",
          jobs: ["Strategianalytiker", "Leder"],
        },
        {
          title: "Markedsføring",
          en: "Marketing",
          desc: "Kundeforståelse, merkevare, prising og salg.",
        },
        {
          title: "Organisasjon og HR",
          en: "Organisation & HR",
          desc: "Organisering, ledelse, rekruttering og insentiver, for eksempel bonus- og opsjonsprogrammer.",
        },
        {
          title: "Logistikk og drift",
          en: "Operations & supply chain",
          desc: "Effektiv produksjon, innkjøp og vareflyt, ofte med matematisk optimering.",
        },
        {
          title: "Rådgivning",
          en: "Consulting",
          desc:
            "Eksterne rådgivere som hjelper bedrifter med strategi, effektivisering og transaksjoner. Investment banking er også rådgivning, men hører til under finans fordi den handler om kapitalmarkeder og transaksjoner.",
          children: [
            {
              title: "Strategirådgivning",
              en: "Management consulting",
              desc: "Rådgivning til toppledelse om strategi, vekst og omstilling.",
              jobs: ["Analyst / Business analyst", "Consultant", "Partner"],
              examples: ["McKinsey", "BCG", "Bain"],
            },
            {
              title: "Transaksjonsrådgivning",
              en: "Transaction services / deal advisory",
              desc:
                "Revisjons- og rådgivningshusenes støtte ved oppkjøp, først og fremst finansiell due diligence, verdsettelse og strukturering. Her samarbeider de tett med investment banks og private equity.",
              jobs: ["Associate i Transaction Services", "Valuation-analytiker"],
              examples: ["Deloitte", "EY", "KPMG", "PwC"],
            },
          ],
        },
      ],
    },

    /* ================================================================== */
    {
      title: "Finans",
      en: "Finance",
      color: "#1d4ed8",
      desc:
        "Hvordan penger og verdier flyttes over tid og mellom aktører, og hvordan risiko prises. Grunnideen er at en krone i dag er verdt mer enn en krone i morgen, og at høyere risiko krever høyere forventet avkastning.",
      children: [
        {
          title: "Bedriftsfinans",
          en: "Corporate finance",
          desc:
            "Finansielle beslutninger inne i et selskap: Hvilke prosjekter skal vi investere i? Hvordan skal vi finansiere oss med gjeld og egenkapital? Hvor mye utbytte skal vi dele ut? Verktøyene, som verdsettelse, DCF og WACC, er de samme som i investment banking.",
          jobs: ["Finansanalytiker", "M&A-ansvarlig i selskap", "CFO"],
          children: [
            {
              title: "Verdsettelse",
              en: "Valuation",
              desc: "Å anslå hva et selskap eller prosjekt er verdt, med DCF, multipler og transaksjonsmultipler.",
              links: [
                { href: "investment-banking.html#dcf", label: "Leksjon: DCF" },
                { href: "investment-banking.html#multipler", label: "Leksjon: Multipler" },
              ],
            },
            {
              title: "Kapitalstruktur",
              en: "Capital structure",
              desc: "Hvordan selskapet bør balansere gjeld og egenkapital, med tanke på skattefordelen ved gjeld mot risikoen for konkurs.",
            },
            {
              title: "Treasury",
              en: "Treasury",
              desc: "Selskapets finansavdeling: likviditetsstyring, bankrelasjoner, låneopptak og sikring mot valuta- og renterisiko.",
              jobs: ["Treasury-analytiker", "Finanssjef"],
            },
          ],
        },

        {
          title: "Finansmarkeder og -institusjoner",
          en: "Financial markets & institutions",
          desc:
            "Aktørene som kobler de som har penger med de som trenger penger. Det er nyttig å dele dem i sell side (rådgivere og formidlere), buy side (investorer), banker, forsikring og infrastrukturen som får markedet til å fungere.",
          children: [
            {
              title: "Sell side",
              en: "Sell side",
              desc:
                "De som selger tjenester og verdipapirer: rådgivning, emisjoner, handel og analyser. De tjener penger på honorarer og kurtasje, ikke på å eie investeringene selv.",
              examples: ["DNB Carnegie", "Pareto Securities", "Arctic Securities", "ABG Sundal Collier", "Fearnley Securities", "SEB", "Nordea"],
              children: [
                {
                  title: "Investment banking",
                  en: "Investment banking (IBD)",
                  desc:
                    "Rådgir selskaper, eiere og fond ved store transaksjoner: kjøp og salg av selskaper, børsnoteringer, emisjoner og obligasjonslån. Banken tar betalt i honorarer, ofte som en prosent av transaksjonen.",
                  jobs: ["Analyst", "Associate", "VP", "Director", "Managing Director"],
                  links: [{ href: "investment-banking.html", label: "Kurs: Investment banking" }],
                  children: [
                    {
                      title: "M&A-rådgivning",
                      en: "Mergers & acquisitions",
                      desc: "Rådgivning ved kjøp, salg og fusjoner av selskaper, enten for selger (sell-side) eller kjøper (buy-side).",
                      links: [{ href: "investment-banking.html#ma-prosess", label: "Leksjon: M&A-prosessen" }],
                    },
                    {
                      title: "ECM",
                      en: "Equity capital markets",
                      desc: "Hjelper selskaper å hente egenkapital: børsnoteringer (IPO), rettede emisjoner og fortrinnsrettsemisjoner.",
                      links: [{ href: "investment-banking.html#ecm-dcm", label: "Leksjon: Kapitalmarkeder" }],
                    },
                    {
                      title: "DCM",
                      en: "Debt capital markets",
                      desc: "Hjelper selskaper å låne penger i obligasjonsmarkedet. I Norge er high yield-markedet stort.",
                      links: [{ href: "investment-banking.html#ecm-dcm", label: "Leksjon: Kapitalmarkeder" }],
                    },
                    {
                      title: "Leveraged finance",
                      en: "Leveraged finance",
                      desc: "Setter sammen lånefinansieringen når private equity kjøper selskaper med mye gjeld (LBO).",
                      links: [{ href: "investment-banking.html#lbo", label: "Leksjon: LBO" }],
                    },
                  ],
                },
                {
                  title: "Sales & Trading",
                  en: "Sales & trading / Markets",
                  desc:
                    "Kjøper og selger aksjer, obligasjoner, valuta og råvarer på vegne av kunder, og stiller priser (market making). Selgerne har kontakt med investorene, og traderne utfører handlene.",
                  jobs: ["Aksjemegler", "Trader", "Institusjonell selger"],
                },
                {
                  title: "Equity research",
                  en: "Equity research",
                  desc:
                    "Analytikere som følger børsnoterte selskaper tett, bygger modeller og publiserer anbefalinger (kjøp/hold/selg) og kursmål til investorene.",
                  jobs: ["Aksjeanalytiker"],
                  links: [{ href: "aksjer.html#nokkeltall", label: "Leksjon: Nøkkeltall" }],
                },
              ],
            },
            {
              title: "Buy side",
              en: "Buy side",
              desc:
                "De som faktisk investerer pengene, enten sine egne eller andres. De tjener penger på at investeringene stiger i verdi, og på forvaltningshonorarer. Mange som starter i investment banking, går senere over til buy side.",
              children: [
                {
                  title: "Kapitalforvaltning",
                  en: "Asset management",
                  desc: "Forvalter andres penger i fond og mandater, hovedsakelig i børsnoterte aksjer og obligasjoner.",
                  jobs: ["Porteføljeforvalter", "Analytiker", "Kunderådgiver"],
                  examples: ["DNB Asset Management", "Storebrand Asset Management", "ODIN Forvaltning", "Skagen", "KLP Kapitalforvaltning"],
                  children: [
                    {
                      title: "Aktiv forvaltning",
                      en: "Active management",
                      desc: "Forvalteren velger aksjer selv og prøver å slå markedet. Det koster mer, og de fleste klarer det ikke over tid.",
                      links: [{ href: "aksjer.html#analysemetoder", label: "Leksjon: Analysemetoder" }],
                    },
                    {
                      title: "Passiv forvaltning",
                      en: "Passive / index investing",
                      desc: "Fond som følger en indeks til lav kostnad. Målet er å gi markedets avkastning, ikke å slå den.",
                      links: [{ href: "aksjer.html#langsiktig-sparing", label: "Leksjon: Langsiktig sparing" }],
                    },
                  ],
                },
                {
                  title: "Alternative investeringer",
                  en: "Alternative investments",
                  desc:
                    "Investeringer utenfor vanlige børsnoterte aksjer og obligasjoner, ofte i unoterte selskaper og eiendeler. De er mindre likvide og har ofte lang bindingstid.",
                  children: [
                    {
                      title: "Private equity",
                      en: "Private equity (buyout)",
                      desc:
                        "Fond som kjøper modne selskaper (ofte majoritet), gjerne finansiert med mye gjeld (LBO). Fondet utvikler selskapet i 3–7 år og selger det videre, for eksempel til en industriell kjøper eller gjennom børsnotering. Pengene kommer fra pensjonsfond, forsikringsselskaper og formuende investorer.",
                      jobs: ["Associate", "Investment manager", "Partner"],
                      examples: ["HitecVision", "Herkules Capital", "FSN Capital", "Norvestor", "Summa Equity", "EQT"],
                      links: [{ href: "investment-banking.html#lbo", label: "Leksjon: LBO" }],
                    },
                    {
                      title: "Venture capital",
                      en: "Venture capital (VC)",
                      desc:
                        "Investerer i unge vekstselskaper og oppstartsbedrifter, vanligvis som minoritetseier og uten gjeld. De fleste investeringene feiler, men noen få kan gi mange ganger pengene igjen.",
                      jobs: ["Analyst", "Investment manager", "Partner"],
                      examples: ["Investinor", "Alliance Venture", "Idekapital", "Skyfall Ventures"],
                    },
                    {
                      title: "Vekstkapital",
                      en: "Growth equity",
                      desc: "En mellomting mellom VC og PE: investerer i selskaper som allerede tjener penger og vokser raskt, ofte som minoritetseier.",
                      examples: ["Verdane", "Viking Venture"],
                    },
                    {
                      title: "Hedgefond",
                      en: "Hedge funds",
                      desc:
                        "Fond med friere mandat: de kan shorte aksjer, bruke belåning og derivater, og tjene penger både når markedet stiger og når det faller. De tar ofte høye honorarer, ofte omtalt som «2 og 20».",
                      jobs: ["Analytiker", "Porteføljeforvalter", "Trader"],
                    },
                    {
                      title: "Private credit",
                      en: "Private credit / direct lending",
                      desc: "Fond som låner ut penger direkte til selskaper i stedet for at bankene gjør det. Markedet har vokst mye det siste tiåret.",
                    },
                    {
                      title: "Eiendom og infrastruktur",
                      en: "Real estate & infrastructure",
                      desc: "Investeringer i næringseiendom, boliger, energianlegg, nett og andre langsiktige fysiske eiendeler.",
                    },
                  ],
                },
                {
                  title: "Institusjonelle investorer",
                  en: "Institutional investors",
                  desc:
                    "Store investorer som forvalter enorme summer over lang tid. De investerer både direkte og gjennom fondene over, og er dermed «kundene» til både kapitalforvaltere og private equity-fond.",
                  examples: ["Oljefondet (NBIM)", "Folketrygdfondet", "KLP", "Storebrand", "Ferd", "Canica"],
                  children: [
                    {
                      title: "Statlige investeringsfond",
                      en: "Sovereign wealth funds",
                      desc: "Fond eid av staten. Statens pensjonsfond utland (Oljefondet) er et av verdens største fond.",
                      examples: ["NBIM", "Folketrygdfondet"],
                    },
                    {
                      title: "Pensjonsfond",
                      en: "Pension funds",
                      desc: "Forvalter pensjonssparing for arbeidstakere med svært lang tidshorisont.",
                      examples: ["KLP", "Statens pensjonskasse"],
                    },
                    {
                      title: "Family offices og investeringsselskaper",
                      en: "Family offices",
                      desc: "Selskaper som forvalter formuen til én familie eller person, ofte med aktivt eierskap.",
                      examples: ["Ferd", "Canica", "Aker", "Kistefos"],
                    },
                  ],
                },
              ],
            },
            {
              title: "Bank",
              en: "Commercial & retail banking",
              desc:
                "Vanlig bankvirksomhet: ta imot innskudd og låne ut penger. Banken tjener på forskjellen mellom utlånsrenten og innskuddsrenten. Dette er noe annet enn investment banking, selv om store banker ofte har begge deler.",
              examples: ["DNB", "SpareBank 1-alliansen", "Nordea", "Handelsbanken", "Danske Bank"],
              children: [
                {
                  title: "Personmarked",
                  en: "Retail banking",
                  desc: "Boliglån, sparing, kort og betaling for privatpersoner.",
                  jobs: ["Kunderådgiver", "Finansiell rådgiver"],
                },
                {
                  title: "Bedriftsmarked og kreditt",
                  en: "Corporate banking & credit",
                  desc: "Lån og banktjenester til bedrifter, og kredittvurdering: hvor sannsynlig er det at et selskap betaler tilbake?",
                  jobs: ["Kredittanalytiker", "Relationship manager"],
                },
              ],
            },
            {
              title: "Forsikring og pensjon",
              en: "Insurance & pensions",
              desc:
                "Selskaper som tar over risiko mot betaling (premie). Forsikringsselskapene sitter på store fond og er derfor også store investorer.",
              jobs: ["Aktuar", "Skadebehandler", "Risikoanalytiker"],
              examples: ["Gjensidige", "Storebrand", "If", "Tryg", "KLP"],
            },
            {
              title: "Markedsinfrastruktur",
              en: "Market infrastructure",
              desc: "Børser, oppgjørs- og verdipapirsentraler som sørger for at handler blir gjennomført og registrert.",
              examples: ["Euronext Oslo Børs", "Euronext Securities Oslo (tidl. VPS)", "Nordic Trustee"],
              links: [{ href: "aksjer.html#borsen", label: "Leksjon: Hvordan børsen fungerer" }],
            },
            {
              title: "Regulering og tilsyn",
              en: "Regulation & compliance",
              desc: "Myndigheter som fører tilsyn med finansmarkedene, og compliance-funksjonene i selskapene som skal sørge for at reglene følges.",
              jobs: ["Compliance officer", "Tilsynsrådgiver", "Finansjurist"],
              examples: ["Finanstilsynet", "Økokrim", "ESMA (EU)"],
            },
          ],
        },

        {
          title: "Kvantitativ finans og risikostyring",
          en: "Quantitative finance & risk management",
          desc:
            "Matematikk, statistikk og programmering brukt på finans, for eksempel til å prise derivater, bygge handelsstrategier og måle risiko.",
          jobs: ["Quant", "Risikoanalytiker", "Data scientist"],
          children: [
            {
              title: "Derivater",
              en: "Derivatives",
              desc: "Kontrakter som opsjoner, futures og swapper, der verdien avhenger av noe annet. De brukes både til sikring og til spekulasjon.",
            },
            {
              title: "Risikostyring",
              en: "Risk management",
              desc: "Måling og styring av markeds-, kreditt-, likviditets- og operasjonell risiko i banker, forsikring og fond.",
              links: [{ href: "aksjer.html#risiko", label: "Leksjon: Risiko og diversifisering" }],
            },
          ],
        },

        {
          title: "Personlig økonomi",
          en: "Personal finance",
          desc:
            "Finans for privatpersoner: budsjett, sparing, aksjer og fond, boliglån, pensjon og skatt. Det er her de fleste møter finans i hverdagen.",
          links: [{ href: "aksjer.html", label: "Kurs: Aksjer" }],
        },

        {
          title: "Fintech",
          en: "Financial technology",
          desc:
            "Teknologiselskaper som utfordrer eller fornyer finanstjenester, innen betaling, nettmegling, lån og regnskapsprogrammer.",
          examples: ["Vipps MobilePay", "Nordnet", "Tripletex", "Fiken"],
        },
      ],
    },
  ],
};

/* Forklaringer av begreper som ofte blandes sammen */
window.FAGKART_FORVEKSLINGER = [
  {
    title: "Samfunnsøkonomi vs. bedriftsøkonomi",
    text: "Samfunnsøkonomi spør «hva er best for samfunnet?», for eksempel når det gjelder renter, skatter og arbeidsledighet. Bedriftsøkonomi spør «hvordan driver vi denne bedriften best?». En samfunnsøkonom jobber typisk i Norges Bank eller et departement, en bedriftsøkonom i et selskap.",
  },
  {
    title: "Sell side vs. buy side",
    text: "Sell side, som investment banks, meglere og analytikere, selger tjenester og tjener på honorarer. Buy side, som fond, private equity og pensjonsfond, investerer pengene og tjener på avkastningen. Banken rådgir og formidler, mens fondet eier.",
  },
  {
    title: "Investment banking vs. private equity",
    text: "En investment bank er rådgiveren som hjelper til med å kjøpe eller selge et selskap. Et private equity-fond er kjøperen som faktisk eier selskapet i flere år. PE-fondene er blant IB-bankenes viktigste kunder, og mange analytikere går fra IB til PE etter 2–3 år.",
  },
  {
    title: "Investment banking vs. vanlig bank",
    text: "En vanlig bank tar imot innskudd og gir lån. Investment banking handler om rådgivning og kapitalmarkedstransaksjoner. DNB driver med begge deler, mens Pareto og Arctic er rene meglerhus uten vanlige banktjenester.",
  },
  {
    title: "Private equity vs. venture capital",
    text: "PE kjøper modne, lønnsomme selskaper, ofte hele selskapet og med mye gjeld. VC investerer i unge vekstselskaper, tar en minoritetsandel og bruker ingen gjeld. PE tjener penger på mange av investeringene sine, mens VC lever av noen få store suksesser.",
  },
  {
    title: "Hedgefond vs. vanlig aksjefond",
    text: "Et aksjefond kjøper aksjer og følger markedet opp og ned. Et hedgefond kan også shorte, belåne seg og bruke derivater, og prøver å tjene penger uansett hvilken vei markedet går. Hedgefond er stort sett forbeholdt profesjonelle investorer.",
  },
];

/* Ett eksempel som viser hvordan aktørene samarbeider */
window.FAGKART_EKSEMPEL = [
  { who: "Private equity", id: "private-equity", text: "Et PE-fond vil kjøpe et norsk industriselskap. Pengene kommer fra pensjonsfond og andre institusjonelle investorer." },
  { who: "Investment banking (M&A)", id: "m-og-a-radgivning", text: "Selgeren hyrer en investment bank som kjører salgsprosessen og forhandler pris." },
  { who: "Transaksjonsrådgivning", id: "transaksjonsradgivning", text: "Et revisjons- og rådgivningshus gjør finansiell due diligence for PE-fondet." },
  { who: "Leveraged finance og bank", id: "leveraged-finance", text: "Banker setter sammen lånepakken som finansierer oppkjøpet (LBO)." },
  { who: "Strategirådgivning", id: "strategiradgivning", text: "Etter oppkjøpet hjelper konsulenter med en plan for å øke lønnsomheten." },
  { who: "ECM", id: "ecm", text: "Fem år senere børsnoteres selskapet, og investment banken leder IPO-en." },
  { who: "Kapitalforvaltning", id: "kapitalforvaltning", text: "Aksjefond kjøper aksjer i børsnoteringen. Equity research-analytikere begynner å følge selskapet." },
];

/* Registrering av kartet – leses av js/fagkart.js */
window.MAPS = window.MAPS || {};
MAPS.okonomi = {
  sectionId: "fagkart",
  title: "Fagkart over økonomi",
  lead:
    "Hvor hører investment banking hjemme? Hva er forskjellen på private equity og venture capital? Klikk deg gjennom treet for å se hvordan disiplinene henger sammen. Velger du en disiplin, får du en forklaring og ser hvor den hører hjemme.",
  searchPlaceholder: "Søk, f.eks. «hedgefond» eller «revisor» …",
  examplesTitle: "Eksempler (Norge og Norden)",
  root: window.FAGKART,
  quick: ["investment-banking", "private-equity", "venture-capital", "kapitalforvaltning", "hedgefond", "revisjon", "makrookonomi"],
  flowTitle: "Slik samarbeider de – ett oppkjøp, mange aktører",
  flowIntro: "Klikk på navnet for å se hvor aktøren hører hjemme i treet.",
  flow: window.FAGKART_EKSEMPEL,
  confusionsTitle: "Vanlige forvekslinger",
  confusions: window.FAGKART_FORVEKSLINGER,
};
