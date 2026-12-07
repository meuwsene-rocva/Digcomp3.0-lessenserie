/**
 * DigComp 3.0 MBO Lessenserie — n4-p3-w3 (IP-Compliance & Licentiebeleid Desk)
 * Classic IIFE-free registration via window.DigComp.registerLesson() (offline/file:// compatible).
 */
window.DigComp.registerLesson({
  "id": "n4-p3-w3",
  "level": 4,
  "pillar": 3,
  "pillarAnchor": 3,
  "week": 3,
  "title": "IP-Compliance & Licentiebeleid Desk",
  "subtitle": "Bedrijfsrelease auditen op auteursrecht, softwarelicenties en AI-aansprakelijkheid",
  "durationMinutes": 90,
  "competences": [
    "3.3"
  ],
  "loIds": [
    "LO3.3.21",
    "LO3.3.22",
    "LO3.3.23",
    "LO3.3.26",
    "LO3.3.27"
  ],
  "ksaTags": [
    "Kennis",
    "Vaardigheid",
    "Houding"
  ],
  "aiFocus": "AI-Expliciet",
  "mboLinks": [
    "Keuzedeel K0023",
    "Middenkader / Specialist MBO-4"
  ],
  "phases": {
    "intro": {
      "minutes": 10,
      "hookTitle": "IP-Compliance & Licentiebeleid Desk (Auteursrecht, OSS & AI-IP)",
      "hookScenario": "Als specialist stel je het intellectueel-eigendomsbeleid op voor een nieuw digitaal product: open-source licentiecompatibiliteit (MIT vs GPL vs propriëtair), tekst- en datamining-bezwaar (TDM opt-out), databankenrecht en AI-transparantie.",
      "starterQuestions": [
        "Waarom mag je GPL-gelicentieerde open-source code niet zomaar ongemerkt verwerken in gesloten (propriëtaire) commerciële software?",
        "Heeft ruwe, volledig door AI gegenereerde output zonder menselijke creatieve keuzes auteursrechtelijke bescherming in de EU?"
      ],
      "learningGoals": [
        "Ik toets complexe open-source-, database-, media- en AI-licentieconflicten op zakelijke inzetbaarheid.",
        "Ik ontwerp een organisatiebrede licentie- en bronvermeldingsstrategie (CC / OSS / AI-disclosure).",
        "Ik herken juridische grenzen rondom auteursrecht op AI-output en hergebruik van andermans content."
      ]
    },
    "instruction": {
      "minutes": 15,
      "demoTip": "Leg kort de kernregel van EU-auteursrecht uit: voor auteursrecht is menselijke creatieve inbreng vereist — pure AI-output valt daar in principe buiten.",
      "cheatSheet": [
        {
          "title": "IP- & OSS-Compliance (MBO-4)",
          "points": [
            "MIT/Apache/BSD: permissief (zakelijk inzetbaar met behoud van licentie/notice).",
            "GPLv3 / AGPL (sterke copyleft): afgeleide software moet doorgaans ook onder GPL worden vrijgegeven.",
            "CC BY-NC / ND: ongeschikt voor commerciële remix-producten.",
            "Documenteer altijd een SBOM / licentieregister + AI-herkomstlabel."
          ]
        }
      ]
    },
    "game": {
      "minutes": 50,
      "engine": "m11",
      "title": "IP-Compliance & Licentiebeleid Desk",
      "introText": "Voer een specialistische IP- & licentiebeoordeling uit aan de IP-Compliance & Licentiebeleid Desk!",
      "stages": [
        {
          "title": "Ronde 1: Basis — Open-source (GPL vs Apache) & databankenrecht toetsen",
          "hints": [
            "Apache 2.0 component mag in commercieel product mét behoud van licentie/NOTICE.",
            "Sterke copyleft GPLv3-code mag je NIET stiekem in gesloten propriëtaire software verpakken zonder broncode vrij te geven!",
            "Een AI-gegenereerde gebruikersinterface-illustratie vereist een AI-label."
          ],
          "missionTitle": "Keur de software- en mediacomponenten voor een gesloten zakelijke app",
          "instruction": "Beoordeel alle 3 componenten op juridische inzetbaarheid.",
          "assets": [
            {
              "id": "o1",
              "title": "PDF-exportmodule (Apache License 2.0)",
              "licenseTag": "Apache 2.0 (Permissive OSS)",
              "usageContext": "Commercieel product; licentietekst en NOTICE-bestand worden meegeleverd.",
              "expectedDecision": "use_credit"
            },
            {
              "id": "o2",
              "title": "Planner-engine (GNU GPLv3)",
              "licenseTag": "GPLv3 (Strong Copyleft)",
              "usageContext": "Team wil deze code integreren in gesloten betaalde software zonder broncode openbaar te maken.",
              "expectedDecision": "ask_or_replace",
              "errorHint": "GPLv3 vereist dat afgeleide verspreide software ook onder GPLv3 open source wordt gedeeld!"
            },
            {
              "id": "o3",
              "title": "Onboarding-illustraties (AI-gegenereerd + nabewerkt)",
              "licenseTag": "AI-ondersteunde media",
              "usageContext": "Wordt opgenomen in de app voor zakelijke gebruikers.",
              "expectedDecision": "use_ai_label"
            }
          ]
        },
        {
          "title": "Ronde 2: Kernmissie — Licentiestrijdigheid (NC+SA) & open kennisbeleid ontwerpen",
          "hints": [
            "Een geschrapte database van een concurrent valt onder databankenrecht → niet gebruiken/vervangen!",
            "Configureer rechts CC BY 4.0 (NC/SA/ND uit) + AI-label AAN + bronvermelding voor een open mbo-standaard (zoals DigComp 3.0 zelf!)."
          ],
          "missionTitle": "Beoordeel webscraping van een concurrent én kies een open standaardlicentie",
          "instruction": "Toets het scraping-dossier links en configureer rechts CC BY 4.0 + AI-label + bronvermelding.",
          "assets": [
            {
              "id": "o4",
              "title": "Gescrapete prijs- en productdatabase van concurrent",
              "licenseTag": "Databankenrecht + TDM opt-out",
              "usageContext": "Opgehaald met scraper ondanks robots.txt en algemene voorwaarden.",
              "expectedDecision": "ask_or_replace",
              "errorHint": "Substantiële overname uit een beschermde database schendt databankenrecht!"
            }
          ],
          "licenseBuilder": {
            "scenario": "Jouw organisatie publiceert een open branche-standaard (vergelijkbaar met JRC DigComp 3.0) die maximaal herbruikbaar moet zijn — ook door scholen en bedrijven — met naamsvermelding én AI-transparantie (CC BY 4.0).",
            "expectNc": false,
            "expectSa": false,
            "expectNd": false,
            "expectAiTag": true,
            "requireAuthorText": true,
            "defaultTitle": "Branchestandaard Digitale Kwaliteit"
          }
        },
        {
          "title": "Ronde 3: Verdieping — Copyleft-beleid (CC BY-NC-SA 4.0) voor non-profit alliantie",
          "hints": [
            "Stel CC BY-NC-SA 4.0 in (NC én SA aan, ND uit) + AI-label AAN + volledige bronvermelding."
          ],
          "missionTitle": "Ontwerp de licentie voor een gedeeld non-profit onderwijsplatform",
          "instruction": "Configureer CC BY-NC-SA 4.0 + AI-label + bronvermelding zodat open doorontwikkeling binnen non-profit geborgd blijft.",
          "licenseBuilder": {
            "scenario": "Een alliantie van mbo-scholen deelt open simulaties: niet-commercieel (NC), bewerkingen toegestaan mits onder dezelfde voorwaarden gedeeld (SA), inclusief AI-vermelding.",
            "expectNc": true,
            "expectSa": true,
            "expectNd": false,
            "expectAiTag": true,
            "requireAuthorText": true,
            "defaultTitle": "MBO Open Simulatiebank"
          }
        }
      ]
    },
    "reflection": {
      "minutes": 15,
      "prompts": [
        "Welke praktische handeling in de simulatie lukte het beste en waarom?",
        "Welke fout of waarschuwing kwam je tegen en wat heb je daarvan geleerd?",
        "Hoe pas je deze DigComp 3.0-vaardigheid direct toe op je stage of werkplek?"
      ],
      "plenaryQuestions": [
        "Waarom kiest de Europese Commissie voor DigComp 3.0 juist voor CC BY 4.0 (zonder NC en zonder ND)?"
      ]
    }
  },
  "teacherGuide": {
    "timeline": [
      {
        "minutes": "0-10",
        "activity": "Beroepshaakje & activering",
        "teacherRole": "Introduceer het werkvloerscenario en bespreek de 2 startvragen klassikaal."
      },
      {
        "minutes": "10-25",
        "activity": "Kerninstructie + Spiekkaart",
        "teacherRole": "Leg kort de kernregel van EU-auteursrecht uit: voor auteursrecht is menselijke creatieve inbreng vereist — pure AI-output valt daar in principe buiten."
      },
      {
        "minutes": "25-75",
        "activity": "Praktische HTML-game (IP-Compliance & Licentiebeleid Desk)",
        "teacherRole": "Coach studenten tijdens Ronde 1 (Basis), Ronde 2 (Kernmissie) en Ronde 3 (Verdieping)."
      },
      {
        "minutes": "75-90",
        "activity": "Nabespreking, reflectie & Lesbewijs",
        "teacherRole": "Bespreek veelgemaakte fouten, laat studenten het Lesbewijs opslaan en op gedeelde pc’s de voortgang wissen."
      }
    ],
    "preparation": [
      "Alleen een moderne browser nodig (werkt 100% offline via file:// én GitHub Pages).",
      "Studenten op gedeelde pc’s: herinner aan het opslaan van het Lesbewijs en klikken op \"Wis voortgang (gedeelde pc)\"."
    ],
    "discussionPrompts": [
      "Hoe voorkom je met een SBOM (Software Bill of Materials) verrassingen tijdens een externe audit?"
    ],
    "differentiation": {
      "support": "Zet de 3 categorieën Permissief (MIT/Apache) vs Copyleft (GPL/SA) vs Beschermd naast elkaar.",
      "challenge": "Laat studenten onderzoeken waarom deze eigen lessenserie onder CC BY 4.0 expliciet de JRC-bron moet vermelden en géén EU-logo mag tonen."
    },
    "solutionKey": [
      "Ronde 1: o1=use_credit, o2=ask_or_replace, o3=use_ai_label.",
      "Ronde 2: o4=ask_or_replace; CC BY 4.0 + AI-label + bron.",
      "Ronde 3: CC BY-NC-SA 4.0 (NC+SA aan) + AI-label + bron."
    ],
    "commonMistakes": [
      "GPLv3 toestaan in gesloten propriëtaire software in Ronde 1."
    ],
    "rubric": {
      "beginner": "Herkent basale CC-regels met hulp.",
      "developing": "Toetst OSS-, database- en CC-licenties zelfstandig.",
      "proficient": "Ontwerpt en auditeert organisatiebreed IP- en AI-transparantiebeleid op MBO-4 niveau."
    }
  }
});
