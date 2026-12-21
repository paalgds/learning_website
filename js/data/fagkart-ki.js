/* ==========================================================================
   Fagkart: Kunstig intelligens
   --------------------------------------------------------------------------
   Samme nodeformat som fagkart.js, pluss:
     id       (valgfritt) egen id i stedet for automatisk fra tittelen
     year     årstall – noder med year >= newSince merkes «✨ nytt»
     papers   nøkkelarbeider/milepæler (tekst)
   Sist gjennomgått: desember 2026. Frontlinjen endrer seg raskt – oppdater
   gjerne med nye noder og årstall.
   ========================================================================== */

window.MAPS = window.MAPS || {};

MAPS.ki = {
  sectionId: "fagkart-ki",
  title: "Fagkart over kunstig intelligens",
  lead:
    "Fra søk og logikk til resonneringsmodeller og KI-agenter. Treet viser hvordan feltene henger sammen: KI ⊃ maskinlæring ⊃ dyp læring ⊃ grunnmodeller. Klassiske emner er kort beskrevet. Nyere framskritt er merket ✨, og knappen «Bare det nyeste» viser bare dem.",
  searchPlaceholder: "Søk, f.eks. «diffusjon», «RLHF» eller «AlphaFold» …",
  examplesTitle: "Eksempler",
  newSince: 2023,
  quick: ["transformer", "grunnmodeller", "resonneringsmodeller", "ki-agenter", "diffusjonsmodeller", "forsterkende-laering", "tolkbarhet"],

  root: {
    title: "Kunstig intelligens",
    en: "Artificial intelligence",
    desc:
      "Feltet som lager systemer som løser oppgaver vi forbinder med intelligens: å resonnere, planlegge, lære, oppfatte og kommunisere. Det har to hovedtradisjoner. Symbolsk KI programmerer inn kunnskap og regler. Maskinlæring lærer mønstre fra data. Nesten alle gjennombrudd siden 2012 kommer fra maskinlæring, og særlig fra dyp læring.",
    children: [
      /* ================================================================ */
      {
        title: "Symbolsk og klassisk KI",
        en: "Symbolic / classical AI («GOFAI»)",
        color: "#8b5cf6",
        desc:
          "KI basert på eksplisitt representert kunnskap, regler og søk. Den dominerte fra 1956 til rundt 1990. Ideene lever videre i planlegging, verifisering og løsere, og i dag kombineres de ofte med nevrale nett (nevrosymbolsk KI).",
        children: [
          {
            title: "Søk",
            en: "Search",
            desc:
              "Å finne en vei gjennom et tilstandsrom: uinformert søk (BFS, DFS), informert søk med heuristikker (A*) og lokalt søk (hill climbing, simulert avkjøling).",
            papers: ["A* (Hart, Nilsson & Raphael, 1968)"],
          },
          {
            title: "Spill og motstandersøk",
            en: "Adversarial search",
            desc:
              "Minimaks og alfa-beta-beskjæring for tomannsspill, og Monte Carlo-tresøk (MCTS). Med læring fra MCTS og nevrale nett kom AlphaGo og AlphaZero.",
            papers: ["Deep Blue slår Kasparov (1997)", "AlphaGo slår Lee Sedol (2016)"],
          },
          {
            title: "Begrensningsproblemer",
            en: "Constraint satisfaction (CSP) & SAT",
            desc:
              "Problemer med variabler og begrensninger, som timeplaner, sudoku og ressursplanlegging. Moderne SAT- og SMT-løsere brukes mye i maskinvare- og programverifisering.",
          },
          {
            title: "Logikk og kunnskapsrepresentasjon",
            en: "Logic & knowledge representation",
            desc:
              "Utsagnslogikk og førsteordens logikk, inferens, ekspertsystemer og ontologier. Kunnskapsgrafer er en moderne arv og brukes blant annet sammen med språkmodeller.",
          },
          {
            title: "Automatisk planlegging",
            en: "Automated planning",
            desc: "Å finne en sekvens av handlinger som når et mål (STRIPS, PDDL). Dette er relevant igjen for KI-agenter som skal løse oppgaver i flere steg.",
          },
          {
            title: "Probabilistisk resonnering",
            en: "Reasoning under uncertainty",
            desc:
              "Bayesianske nettverk, skjulte Markov-modeller (HMM) og beslutningsteori. Markov-beslutningsprosesser (MDP) er broen over til forsterkende læring.",
            papers: ["Pearl: Probabilistic Reasoning in Intelligent Systems (1988)"],
          },
          {
            title: "Nevrosymbolsk KI",
            en: "Neuro-symbolic AI",
            desc:
              "Kombinerer nevrale nett med symbolske metoder. Et eksempel er AlphaGeometry og AlphaProof, som bruker en språkmodell til å foreslå steg og en formell bevisassistent (Lean) til å sjekke dem.",
            year: 2024,
            papers: ["AlphaGeometry (2024)", "AlphaProof + AlphaGeometry 2: sølvnivå i IMO (2024)"],
          },
        ],
      },

      /* ================================================================ */
      {
        title: "Maskinlæring",
        en: "Machine learning",
        color: "#1d4ed8",
        desc:
          "Systemer som lærer fra data i stedet for å bli eksplisitt programmert. Maskinlæring kan deles etter læringssignal (paradigmer) og etter modelltype (klassiske modeller og dyp læring).",
        children: [
          {
            title: "Læringsparadigmer",
            en: "Learning paradigms",
            desc: "Hva slags tilbakemelding modellen lærer fra. Moderne systemer kombinerer ofte flere, som et LLM gjør med selvveiledet forhåndstrening, veiledet finjustering og forsterkende læring.",
            children: [
              {
                title: "Veiledet læring",
                en: "Supervised learning",
                desc: "Lærer en funksjon fra eksempler med fasit: klassifisering og regresjon.",
              },
              {
                title: "Ikke-veiledet læring",
                en: "Unsupervised learning",
                desc: "Finner struktur uten fasit: klynging (k-means), dimensjonsreduksjon (PCA, t-SNE, UMAP) og tetthetsestimering.",
              },
              {
                title: "Selvveiledet læring",
                en: "Self-supervised learning",
                desc:
                  "Lager fasiten fra dataene selv, for eksempel ved å forutsi neste ord eller et maskert bildeutsnitt. Det gjør det mulig å trene på enorme mengder umerket data, og det er grunnlaget for alle store grunnmodeller.",
                papers: ["word2vec (2013)", "BERT (2018)", "SimCLR / kontrastiv læring (2020)"],
              },
              {
                id: "forsterkende-laering",
                title: "Forsterkende læring",
                en: "Reinforcement learning (RL)",
                desc:
                  "En agent lærer ved å handle i et miljø og få belønning. Klassiske metoder er Q-læring og policy-gradient (PPO). RL ga AlphaGo og AlphaZero, og fra 2024 er RL motoren bak resonneringsmodellene.",
                papers: ["DQN på Atari (2013/2015)", "AlphaZero (2017)", "PPO (2017)", "MuZero (2019)"],
                children: [
                  {
                    title: "RL med verifiserbare belønninger",
                    en: "RL from verifiable rewards (RLVR)",
                    desc:
                      "RL på oppgaver der svaret kan sjekkes automatisk, som matematikk med fasit og kode med tester. Modellen belønnes for riktige svar og lærer selv å resonnere lenger, sjekke seg selv og prøve nye strategier.",
                    year: 2024,
                    papers: ["OpenAI o1 (2024)", "DeepSeek-R1 (2025)"],
                  },
                  {
                    title: "Prosessbelønning",
                    en: "Process reward models (PRM)",
                    desc: "Belønner hvert steg i et resonnement, ikke bare sluttsvaret. Det gir tettere tilbakemelding og bedre søk over løsningsveier.",
                    year: 2023,
                    papers: ["Let's Verify Step by Step (OpenAI, 2023)"],
                  },
                ],
              },
            ],
          },
          {
            title: "Klassiske modeller",
            en: "Classical ML models",
            desc:
              "Lineær og logistisk regresjon, kNN, Naive Bayes, SVM, beslutningstrær og ensembler (random forest, gradient boosting). På tabelldata slår gradient boosting fortsatt ofte dyp læring.",
            papers: ["Random forest (Breiman, 2001)", "XGBoost (2016)"],
          },
          {
            title: "Dyp læring",
            en: "Deep learning",
            desc:
              "Nevrale nett med mange lag som lærer representasjoner direkte fra rådata. Gjennombruddet kom med AlexNet i 2012. Det skyldtes en kombinasjon av GPU-er, store datasett (ImageNet) og bedre treningsteknikker.",
            papers: ["Backpropagation (Rumelhart, Hinton & Williams, 1986)", "AlexNet (2012)", "Nobelprisen i fysikk til Hopfield og Hinton (2024)"],
            children: [
              {
                title: "Byggeklosser",
                en: "Building blocks",
                desc:
                  "Backpropagation, aktiveringsfunksjoner (ReLU, GELU), optimalisatorer (SGD, Adam), normalisering (batch- og lagnormalisering), residualkoblinger og regularisering (dropout, weight decay).",
                papers: ["Adam (2014)", "ResNet (2015)"],
              },
              {
                title: "Arkitekturer",
                en: "Architectures",
                desc: "Hvordan nettene er bygd opp. Arkitekturen bestemmer hvilke antakelser (inductive bias) modellen har om dataene.",
                children: [
                  { title: "MLP", en: "Multilayer perceptron", desc: "Fullt koblede lag. Den enkleste arkitekturen, og en byggekloss i alle de andre." },
                  {
                    title: "CNN",
                    en: "Convolutional neural networks",
                    desc: "Konvolusjoner som utnytter lokal struktur og deling av vekter. Dette var standarden for bilder fram til Vision Transformers.",
                    papers: ["LeNet (1998)", "AlexNet (2012)", "ResNet (2015)"],
                  },
                  {
                    title: "RNN og LSTM",
                    en: "Recurrent networks",
                    desc: "Prosesserer sekvenser steg for steg med en skjult tilstand. RNN-er ble i stor grad erstattet av transformere, fordi de er vanskelige å parallellisere.",
                    papers: ["LSTM (Hochreiter & Schmidhuber, 1997)"],
                  },
                  {
                    title: "Transformer",
                    en: "Transformer",
                    desc:
                      "Bygger på selvoppmerksomhet (self-attention): hvert token ser på alle andre og vekter hvor relevante de er. Arkitekturen er svært parallelliserbar og skalerer godt. Den er grunnlaget for nesten alle moderne språk-, bilde- og multimodale modeller.",
                    papers: ["Attention Is All You Need (Vaswani m.fl., 2017)", "Vision Transformer (2020)"],
                  },
                  {
                    title: "Mixture of Experts",
                    en: "Mixture of Experts (MoE)",
                    desc:
                      "Mange «ekspert»-delnett der en ruter bare aktiverer noen få per token. Det gir svært mange parametre, men lav beregningskostnad per token. Dette er vanlig i de største modellene i dag.",
                    year: 2023,
                    papers: ["Switch Transformer (2021)", "Mixtral (2023)", "DeepSeek-V3 (2024)"],
                  },
                  {
                    title: "Tilstandsrom-modeller",
                    en: "State space models (SSM)",
                    desc:
                      "Et alternativ til attention med lineær kompleksitet i sekvenslengden, som gjør dem effektive på svært lange sekvenser. De brukes ofte i hybrider sammen med transformer-lag.",
                    year: 2023,
                    papers: ["Mamba (2023)"],
                  },
                  {
                    title: "Grafnevrale nett",
                    en: "Graph neural networks (GNN)",
                    desc: "Nevrale nett for data som er grafer, som molekyler, sosiale nettverk og transportnett. De er viktige innen KI for vitenskap.",
                  },
                ],
              },
              {
                title: "Generative modeller",
                en: "Generative models",
                desc: "Modeller som lærer en sannsynlighetsfordeling og kan lage nye eksempler: tekst, bilder, lyd, video og molekyler.",
                children: [
                  {
                    title: "Autoregressive modeller",
                    en: "Autoregressive models",
                    desc: "Genererer ett token av gangen, betinget på alt som kom før. Store språkmodeller er autoregressive transformere.",
                  },
                  {
                    title: "VAE og GAN",
                    en: "Variational autoencoders & GANs",
                    desc: "VAE lærer et latent rom med en sannsynlighetsmodell. GAN lar en generator og en diskriminator konkurrere. GAN dominerte bildegenerering fram til rundt 2021.",
                    papers: ["VAE (2013)", "GAN (Goodfellow m.fl., 2014)", "StyleGAN (2018)"],
                  },
                  {
                    title: "Diffusjonsmodeller",
                    en: "Diffusion & flow matching",
                    desc:
                      "Lærer å fjerne støy steg for steg, fra ren støy til et bilde, en video eller et molekyl. Flow matching er en nær slektning som gir raskere sampling. Dette er standarden for bilde- og videogenerering.",
                    papers: ["DDPM (2020)", "Stable Diffusion (2022)", "Flow matching (2022)", "Diffusion Transformer (2022)"],
                  },
                ],
              },
              {
                title: "Representasjonslæring",
                en: "Representation learning & embeddings",
                desc:
                  "Å lære vektorrepresentasjoner der like ting havner nær hverandre. Det brukes til søk, anbefalinger, klynging og RAG. Kontrastiv læring kobler for eksempel bilder og tekst i samme rom (CLIP).",
                papers: ["word2vec (2013)", "CLIP (2021)"],
              },
              {
                id: "grunnmodeller",
                title: "Grunnmodeller og store språkmodeller",
                en: "Foundation models & LLMs",
                desc:
                  "Svært store modeller som er forhåndstrent på enorme datamengder og kan tilpasses mange oppgaver. De store språkmodellene (LLM) er autoregressive transformere trent på tekst og kode. I dag er de ofte multimodale og trent videre med RL. Dette er det feltet som har endret seg mest siden 2020.",
                examples: ["Claude (Anthropic)", "GPT (OpenAI)", "Gemini (Google)", "Llama (Meta)", "Qwen (Alibaba)", "DeepSeek", "Mistral"],
                papers: ["GPT-3 (2020)", "ChatGPT (2022)"],
                children: [
                  {
                    title: "Forhåndstrening og skalering",
                    en: "Pretraining & scaling laws",
                    desc:
                      "Neste-token-prediksjon på store mengder tekst. Skaleringslovene viser at tapet faller forutsigbart med mer data, flere parametre og mer regnekraft. Det har drevet investeringene i stadig større modeller.",
                    papers: ["Scaling Laws (Kaplan m.fl., 2020)", "Chinchilla (Hoffmann m.fl., 2022)"],
                  },
                  {
                    title: "Etter-trening og justering",
                    en: "Post-training",
                    desc:
                      "Gjør en råmodell om til en nyttig assistent: instruksjonsfinjustering (SFT), forsterkende læring fra menneskelige preferanser (RLHF) og alternativer som DPO og konstitusjonell KI (der modellen gir tilbakemelding ut fra et sett prinsipper).",
                    papers: ["InstructGPT / RLHF (2022)", "Constitutional AI (Anthropic, 2022)", "DPO (2023)"],
                  },
                  {
                    title: "Resonneringsmodeller",
                    en: "Reasoning models & test-time compute",
                    desc:
                      "Modeller som «tenker» i en lang intern tankekjede før de svarer, trent med RL på verifiserbare oppgaver. Det åpnet en ny skaleringsakse: mer regnekraft ved svartidspunktet gir bedre svar. Det ga store hopp i matematikk, koding og naturvitenskap. I 2025 nådde modeller fra både OpenAI og Google DeepMind gullnivå i Den internasjonale matematikkolympiaden (IMO).",
                    year: 2024,
                    papers: ["Chain-of-thought prompting (2022)", "OpenAI o1 (2024)", "DeepSeek-R1, åpne vekter (2025)", "Gullnivå i IMO (2025)"],
                  },
                  {
                    title: "Multimodale modeller",
                    en: "Multimodal models",
                    desc:
                      "Én modell som forstår og genererer tekst, bilder, lyd og video. De nyeste er trent multimodalt fra start og kan føre samtaler med tale i sanntid.",
                    year: 2023,
                    papers: ["GPT-4 med bildeforståelse (2023)", "Gemini (2023)", "GPT-4o (2024)"],
                  },
                  {
                    title: "Lang kontekst og minne",
                    en: "Long context & memory",
                    desc:
                      "Kontekstvinduene har gått fra noen tusen til hundretusener eller millioner av tokens. Det krever effektiv attention og posisjonskoding. Et aktivt forskningsfelt er hvordan modeller kan huske og lære over tid, utover én samtale.",
                    year: 2024,
                  },
                  {
                    title: "Effektivitet",
                    en: "Efficiency: distillation, quantization, small models",
                    desc:
                      "Teknikker som gjør modellene billigere og raskere: destillasjon fra store til små modeller, kvantisering til 8 eller 4 bit, spekulativ dekoding og FlashAttention. Små modeller kan nå kjøre direkte på mobil og PC.",
                    year: 2023,
                    papers: ["FlashAttention (2022)", "Spekulativ dekoding (2022)", "QLoRA (2023)"],
                  },
                  {
                    title: "Åpne vekter",
                    en: "Open-weight models",
                    desc:
                      "Modeller der vektene er offentlige, så alle kan kjøre og finjustere dem selv. Avstanden til de lukkede toppmodellene har krympet. DeepSeek-R1 i januar 2025 var et vendepunkt fordi den matchet ledende resonneringsmodeller.",
                    year: 2023,
                    examples: ["Llama", "Qwen", "DeepSeek", "Mistral", "Gemma"],
                  },
                ],
              },
              {
                title: "Verdensmodeller",
                en: "World models",
                desc:
                  "Modeller som lærer hvordan verden utvikler seg, og kan simulere hva som skjer når man handler. De brukes til å trene agenter og roboter i simulering og til interaktive, genererte miljøer. Yann LeCun startet i 2026 selskapet AMI Labs for å satse på JEPA-baserte verdensmodeller som et alternativ til ren tekstprediksjon.",
                year: 2025,
                papers: ["World Models (Ha & Schmidhuber, 2018)", "JEPA (LeCun, 2022)", "Genie (Google DeepMind, 2024–2025)", "AMI Labs (2026)"],
              },
            ],
          },
        ],
      },

      /* ================================================================ */
      {
        id: "ki-agenter",
        title: "KI-agenter og systemer",
        en: "AI agents & compound systems",
        color: "#0d9488",
        desc:
          "En språkmodell alene svarer bare på tekst. En agent setter modellen i en løkke der den planlegger, bruker verktøy, observerer resultatet og prøver igjen, ofte over mange steg. Fra 2024 har dette vært et av de raskest voksende feltene. Den største utfordringen er pålitelighet over lange oppgaver, fordi små feil hoper seg opp.",
        year: 2024,
        children: [
          {
            title: "Verktøybruk",
            en: "Tool use / function calling",
            desc: "Modellen kaller eksterne funksjoner, som søk, kalkulator, kodekjøring og API-er, i stedet for å gjette.",
            year: 2023,
            papers: ["Toolformer (2023)", "ReAct (2022)"],
          },
          {
            title: "RAG",
            en: "Retrieval-augmented generation",
            desc:
              "Modellen henter relevante dokumenter, ofte med embedding-søk, og svarer ut fra dem. Det gir mer oppdaterte svar, færre hallusinasjoner og kildehenvisninger, uten at modellen må trenes på nytt.",
            papers: ["RAG (Lewis m.fl., 2020)"],
          },
          {
            title: "Kodeagenter",
            en: "Coding agents",
            desc:
              "Agenter som leser kodebaser, skriver og kjører kode, kjører tester og retter feil på egen hånd. Programvareutvikling har vært det området der agenter har slått gjennom mest.",
            year: 2025,
            examples: ["Claude Code", "OpenAI Codex", "Cursor", "GitHub Copilot"],
            papers: ["SWE-bench (2023)"],
          },
          {
            title: "Datamaskinbruk",
            en: "Computer & browser use",
            desc: "Agenter som styrer et skrivebord eller en nettleser ved å se på skjermbilder og klikke og skrive, slik et menneske gjør.",
            year: 2024,
          },
          {
            title: "Multiagentsystemer",
            en: "Multi-agent systems",
            desc: "Flere agenter med ulike roller, for eksempel planlegger, utfører og kontrollør, som samarbeider eller deler opp en stor oppgave.",
            year: 2024,
          },
          {
            title: "Protokoller og standarder",
            en: "Agent protocols",
            desc:
              "Felles standarder for hvordan agenter kobles til verktøy og data og til hverandre. Model Context Protocol (MCP) ble raskt bredt tatt i bruk.",
            year: 2024,
            papers: ["Model Context Protocol (Anthropic, 2024)", "Agent2Agent (Google, 2025)"],
          },
          {
            title: "Dyp research",
            en: "Deep research agents",
            desc: "Agenter som søker, leser og sammenstiller mange kilder over flere minutter og skriver en rapport med kildehenvisninger.",
            year: 2025,
          },
        ],
      },

      /* ================================================================ */
      {
        title: "Anvendelsesområder",
        en: "Application areas",
        color: "#f59e0b",
        desc: "Hvor KI brukes. Mange av disse var egne forskningsfelt med egne metoder, men går nå i stor grad over til felles grunnmodeller.",
        children: [
          {
            title: "Språkteknologi",
            en: "Natural language processing (NLP)",
            desc: "Oversettelse, oppsummering, spørsmålsbesvarelse og tale-til-tekst. Feltet ble nærmest slukt av de store språkmodellene etter 2020.",
            papers: ["Seq2seq (2014)", "BERT (2018)", "Whisper (2022)"],
          },
          {
            title: "Datasyn",
            en: "Computer vision",
            desc: "Klassifisering, objektdeteksjon, segmentering, 3D-rekonstruksjon og bilde- og videogenerering.",
            papers: ["ImageNet (2009)", "YOLO (2015)", "NeRF (2020)"],
            children: [
              {
                title: "Segmentering av alt",
                en: "Promptable segmentation",
                desc: "Grunnmodeller som segmenterer et hvilket som helst objekt ut fra et klikk eller en tekst, uten trening per oppgave.",
                year: 2023,
                papers: ["Segment Anything (Meta, 2023)", "SAM 2 for video (2024)"],
              },
              {
                title: "Videogenerering",
                en: "Video generation",
                desc: "Diffusjonstransformere som lager video fra tekst, i økende grad med lyd og konsistent fysikk.",
                year: 2024,
                papers: ["Sora (OpenAI, 2024)", "Veo (Google DeepMind, 2024–2025)"],
              },
            ],
          },
          {
            title: "Robotikk og fysisk KI",
            en: "Robotics & embodied AI",
            desc:
              "KI som handler i den fysiske verden. Den store trenden er grunnmodeller for roboter som tar inn bilder og instruksjoner og gir ut handlinger, og mye forskning på humanoide roboter.",
            children: [
              {
                title: "Visjon-språk-handling-modeller",
                en: "Vision-language-action (VLA) models",
                desc:
                  "Bygger videre på bilde- og språkmodeller, men gir ut robotbevegelser. Målet er generelle roboter som kan følge instruksjoner i nye omgivelser.",
                year: 2023,
                papers: ["RT-2 (Google DeepMind, 2023)", "π0 (Physical Intelligence, 2024)"],
              },
              {
                title: "Sim-to-real",
                en: "Sim-to-real transfer",
                desc: "Robotene trenes i simulering (ofte med RL) og overføres til virkeligheten. Det er viktig for gange, manipulering og droner.",
              },
            ],
          },
          {
            title: "KI for vitenskap",
            en: "AI for science",
            desc: "KI som akselererer forskning: proteinstruktur, værvarsling, nye materialer, matematikk og legemiddelutvikling.",
            children: [
              {
                title: "Proteinstruktur",
                en: "Protein structure & design",
                desc:
                  "AlphaFold løste i praksis problemet med å forutsi proteinstrukturer, og det ga Nobelprisen i kjemi i 2024 (Hassabis og Jumper, sammen med David Baker for proteindesign). AlphaFold 3 utvidet metoden til interaksjoner med DNA, RNA og små molekyler.",
                year: 2024,
                papers: ["AlphaFold 2 (2020/2021)", "AlphaFold 3 (2024)", "Nobelprisen i kjemi (2024)"],
              },
              {
                title: "Værvarsling",
                en: "Weather forecasting",
                desc: "Læringsbaserte værmodeller som kan konkurrere med de tradisjonelle fysikkmodellene, til en brøkdel av regnekraften.",
                year: 2023,
                papers: ["GraphCast (2023)", "GenCast (2024)"],
              },
              {
                title: "Matematikk",
                en: "AI for mathematics",
                desc:
                  "Fra sølvnivå i IMO med formelle bevis (2024) til gullnivå i naturlig språk (2025). Resonneringsmodeller brukes i økende grad som hjelpere for forskende matematikere.",
                year: 2024,
              },
              {
                title: "Materialer og kjemi",
                en: "Materials & chemistry",
                desc: "Modeller som foreslår nye stabile materialer og molekyler. De brukes til batterier, katalysatorer og legemidler.",
                year: 2023,
                papers: ["GNoME (Google DeepMind, 2023)"],
              },
            ],
          },
          {
            title: "Anbefalingssystemer",
            en: "Recommender systems",
            desc: "Personlige anbefalinger i strømmetjenester, nettbutikker og sosiale medier. Dette er en av de mest økonomisk betydningsfulle bruksområdene for maskinlæring.",
          },
          {
            title: "Spill",
            en: "Game playing",
            desc: "Spill har lenge vært en testarena for KI, fra sjakk og Go til komplekse dataspill.",
            papers: ["Deep Blue (1997)", "AlphaGo (2016)", "AlphaZero (2017)", "OpenAI Five og AlphaStar (2019)"],
          },
        ],
      },

      /* ================================================================ */
      {
        title: "Sikkerhet, etikk og styring",
        en: "Safety, ethics & governance",
        color: "#dc2626",
        desc:
          "Hvordan vi sikrer at KI-systemer gjør det vi faktisk vil, ikke kan misbrukes, behandler folk rettferdig og reguleres fornuftig. Feltet har vokst raskt i takt med at modellene har blitt kraftigere.",
        children: [
          {
            title: "Justering",
            en: "Alignment",
            desc:
              "Å få modellene til å følge menneskers intensjoner og verdier, også i situasjoner de ikke er trent på. Metoder er blant annet RLHF, konstitusjonell KI og skalerbart tilsyn (scalable oversight), der man bruker KI til å hjelpe mennesker å vurdere KI.",
            papers: ["Concrete Problems in AI Safety (2016)", "Constitutional AI (2022)"],
          },
          {
            title: "Tolkbarhet",
            en: "Interpretability",
            desc: "Å forstå hva som faktisk skjer inne i modellene.",
            children: [
              {
                title: "Mekanistisk tolkbarhet",
                en: "Mechanistic interpretability",
                desc:
                  "Å reverse-engineere nevrale nett til forståelige mekanismer. Med sparse autoencoders kan man finne tolkbare «features» i store språkmodeller, og circuit tracing følger hvordan de kombineres til et svar.",
                year: 2024,
                papers: ["Towards Monosemanticity (Anthropic, 2023)", "Scaling Monosemanticity (2024)", "Circuit tracing / «biology of an LLM» (2025)"],
              },
              {
                title: "Forklarbar KI",
                en: "Explainable AI (XAI)",
                desc: "Metoder som forklarer enkeltprediksjoner, som SHAP, LIME og saliency maps. De er mye brukt i finans og helse, der beslutninger må begrunnes.",
                papers: ["LIME (2016)", "SHAP (2017)"],
              },
            ],
          },
          {
            title: "Robusthet og misbruk",
            en: "Robustness & security",
            desc:
              "Adversarielle eksempler, jailbreaks, prompt injection (skjulte instrukser i data som agenten leser), red teaming og evaluering av farlige evner, for eksempel innen cybersikkerhet og biologi, før lansering.",
            year: 2023,
            papers: ["Adversarial examples (Szegedy m.fl., 2013)"],
          },
          {
            title: "Rettferdighet og personvern",
            en: "Fairness & privacy",
            desc: "Skjevheter (bias) i data og modeller, differensielt personvern og føderert læring, der modellen trenes uten at dataene samles på ett sted.",
          },
          {
            title: "Regulering",
            en: "Regulation & policy",
            desc:
              "EUs KI-forordning (AI Act) trådte i kraft i 2024 og innføres gradvis. Den stiller krav etter risikonivå og har egne regler for generelle KI-modeller. Norge skal innføre regelverket via EØS-avtalen.",
            year: 2024,
            examples: ["EU AI Act", "GDPR", "Datatilsynet"],
          },
        ],
      },

      /* ================================================================ */
      {
        title: "Infrastruktur",
        en: "Compute & infrastructure",
        color: "#64748b",
        desc: "Maskinvaren og systemene som gjør det mulig å trene og kjøre modellene. Regnekraft er blitt en av de viktigste flaskehalsene og en stor økonomisk og geopolitisk faktor.",
        children: [
          {
            title: "Maskinvare",
            en: "Hardware",
            desc: "GPU-er (særlig fra Nvidia), Googles TPU-er og andre spesialbrikker for KI. Minnebåndbredde er ofte en større begrensning enn ren regnekraft.",
          },
          {
            title: "Distribuert trening",
            en: "Distributed training",
            desc: "Data-, tensor- og pipeline-parallellisering over titusenvis av brikker. De største treningskjøringene krever egne datasentre og enorme mengder strøm.",
          },
          {
            title: "Inferens og drift",
            en: "Inference & MLOps",
            desc:
              "Å kjøre modeller effektivt i produksjon: batching, KV-cache, kvantisering, overvåking og evaluering. Resonneringsmodeller og agenter gjør at inferens står for en stadig større andel av regnekraften.",
            year: 2024,
          },
        ],
      },
    ],
  },

  flowTitle: "Tidslinje: de store milepælene",
  flowIntro: "Klikk på en milepæl for å se hvor den hører hjemme i treet.",
  flow: [
    { when: "1956", who: "Dartmouth-konferansen", id: "symbolsk-og-klassisk-ki", text: "Begrepet «artificial intelligence» tas i bruk, og KI blir et eget forskningsfelt." },
    { when: "1986", who: "Backpropagation", id: "byggeklosser", text: "Rumelhart, Hinton og Williams gjør det praktisk å trene nevrale nett med flere lag." },
    { when: "1997", who: "Deep Blue", id: "spill-og-motstandersok", text: "IBMs sjakkmaskin slår verdensmester Garri Kasparov, med søk og håndlagde evalueringsfunksjoner." },
    { when: "2012", who: "AlexNet", id: "cnn", text: "Et dypt CNN trent på GPU-er knuser konkurrentene i ImageNet. Det starter dyp læring-bølgen." },
    { when: "2016", who: "AlphaGo", id: "forsterkende-laering", text: "DeepMind slår Lee Sedol i Go med dyp læring, MCTS og forsterkende læring." },
    { when: "2017", who: "Transformeren", id: "transformer", text: "«Attention Is All You Need» introduserer arkitekturen nesten alt moderne bygger på." },
    { when: "2020", who: "GPT-3 og AlphaFold 2", id: "forhandstrening-og-skalering", text: "Skalering gir overraskende evner i språkmodeller, og AlphaFold løser i praksis proteinstruktur." },
    { when: "2022", who: "ChatGPT", id: "etter-trening-og-justering", text: "RLHF-trente chatmodeller når hundrevis av millioner brukere. Samme år kommer gjennombruddet for bildegenerering med diffusjon." },
    { when: "2023", who: "Multimodale og åpne modeller", id: "multimodale-modeller", text: "Modellene får syn, og sterke modeller med åpne vekter gjør feltet langt mer tilgjengelig." },
    { when: "2024", who: "Resonneringsmodeller", id: "resonneringsmodeller", text: "RL og regnekraft ved svartidspunktet gir store hopp i matematikk og koding. Nobelprisene i fysikk og kjemi går til KI-forskere." },
    { when: "2025", who: "Agenter og IMO-gull", id: "kodeagenter", text: "DeepSeek-R1 viser at åpne modeller kan resonnere på toppnivå, kodeagenter får bred bruk, og KI-modeller når gullnivå i IMO." },
    { when: "2026", who: "Agenter og verdensmodeller", id: "verdensmodeller", text: "Agenter som jobber selvstendig over lengre tid, og verdensmodeller som alternativ vei, er blant de store temaene." },
  ],

  confusionsTitle: "Vanlige forvekslinger",
  confusions: [
    {
      title: "KI vs. maskinlæring vs. dyp læring",
      text: "Dette er nøstede begreper. KI er hele feltet. Maskinlæring er den delen av KI som lærer fra data. Dyp læring er maskinlæring med dype nevrale nett. Store språkmodeller er igjen én type dyp læring.",
    },
    {
      title: "Språkmodell vs. chatbot vs. agent",
      text: "Språkmodellen er selve det trente nettet som forutsier tekst. En chatbot er modellen pakket inn i et grensesnitt med etter-trening for samtale. En agent er en modell i en løkke med verktøy, som kan handle over mange steg for å nå et mål.",
    },
    {
      title: "Forhåndstrening vs. etter-trening",
      text: "Forhåndstrening på enorme tekstmengder gir modellen kunnskap og evner. Etter-trening med SFT, RLHF og RL på verifiserbare oppgaver bestemmer hvordan modellen oppfører seg og hvor godt den resonnerer. En stadig større del av framgangen kommer nå fra etter-treningen.",
    },
    {
      title: "Finjustering vs. RAG",
      text: "Finjustering endrer vektene i modellen og er best for å lære stil, format eller ferdigheter. RAG endrer ikke modellen, men gir den relevante dokumenter i konteksten. Det er best for fakta som endrer seg og når du trenger kildehenvisninger.",
    },
    {
      title: "Åpne vekter vs. åpen kildekode",
      text: "Med åpne vekter kan du laste ned og kjøre modellen, men treningsdata og treningskode er ofte hemmelige. Ekte åpen kildekode-KI deler også data og kode, og det er mye sjeldnere.",
    },
    {
      title: "Generativ vs. diskriminativ",
      text: "En diskriminativ modell lærer å skille mellom klasser, for eksempel «er dette en katt?». En generativ modell lærer fordelingen til dataene og kan lage nye eksempler. Grensen er mindre skarp i dag, fordi store generative modeller også brukes til klassifisering.",
    },
  ],
};
