/**
 * DigComp 3.0 MBO Lessenserie — n4-p4-w3 (Digitaal Welzijn & Ethisch Ontwerp Auditor)
 * Classic IIFE-free registration via window.DigComp.registerLesson() (offline/file:// compatible).
 */
window.DigComp.registerLesson({
  "id": "n4-p4-w3",
  "level": 4,
  "pillar": 4,
  "pillarAnchor": 4,
  "week": 3,
  "title": "Digitaal Welzijn & Ethisch Ontwerp Auditor",
  "subtitle": "Intranet auditen op deceptive design en uitsluiting en UX-aanpassingen doorvoeren",
  "durationMinutes": 90,
  "competences": [
    "4.3"
  ],
  "loIds": [
    "LO4.3.25",
    "LO4.3.26",
    "LO4.3.28",
    "LO4.3.29",
    "LO4.3.31",
    "LO4.3.32"
  ],
  "ksaTags": [
    "Kennis",
    "Vaardigheid",
    "Houding"
  ],
  "aiFocus": "AI-Impliciet",
  "mboLinks": [
    "Keuzedeel K0023",
    "Middenkader / Specialist MBO-4"
  ],
  "phases": {
    "intro": {
      "minutes": 10,
      "hookTitle": "Digitaal Welzijn & Ethisch Ontwerp Auditor (DSA & Deceptive Design)",
      "hookScenario": "Als ethisch ontwerp-auditor toets je zakelijke apps en online platforms aan het Europese verbod op misleidende interfaces (Digital Services Act art. 25 & DigComp 3.0 LO4.3.18/22), psychologische veiligheid en duurzaam digitaal welzijnsbeleid voor de hele organisatie.",
      "starterQuestions": [
        "Waarom verbiedt de Europese Digital Services Act (DSA art. 25) expliciet \"dark patterns\" (deceptive design) op online platforms?",
        "Hoe vertaal je \"digitaal welzijn\" van een individuele tip naar structureel organisatiebeleid?"
      ],
      "learningGoals": [
        "Ik auditeer complexe digitale interfaces op wettelijke verboden vormen van deceptive design (DSA art. 25 / ACM-richtlijnen).",
        "Ik ontwerp organisatiebeleid rondom digitale bereikbaarheid, ergonomie, psychosociale veiligheid en gezonde AI-interactie.",
        "Ik adviseer productteams over ethisch ontwerp dat gebruikersautonomie respecteert."
      ]
    },
    "instruction": {
      "minutes": 15,
      "demoTip": "Koppel deze les aan de Leidraad Bescherming Online Consument (ACM) en DSA art. 25: interfaces mogen geen vrije, geïnformeerde beslissingen verstoren.",
      "cheatSheet": [
        {
          "title": "Ethisch Ontwerp Audit (MBO-4)",
          "points": [
            "DSA art. 25 / ACM: geen verborgen kosten, geen asymmetrische keuze-architectuur, geen herhaaldelijk zeuren (\"nagging\").",
            "Zorg bij AI-chatbots voor duidelijke grenzen (geen emotionele manipulatie of schijn-vriendschap).",
            "Organisatiebeleid: meetbare afspraken over focusuren, onbereikbaarheid en ergonomie."
          ]
        }
      ]
    },
    "game": {
      "minutes": 50,
      "engine": "m14",
      "title": "Digitaal Welzijn & Ethisch Ontwerp Auditor",
      "introText": "Voer een professionele interface- en beleidsaudit uit als Digitaal Welzijn & Ethisch Ontwerp Auditor!",
      "stages": [
        {
          "title": "Ronde 1: Basis — DSA art. 25 / ACM-audit op zakelijke SaaS-checkout",
          "hints": [
            "Neutraliseer Drip Pricing (verborgen kosten pas bij de laatste klik) en Nagging (herhaaldelijk zeuren na weigeren).",
            "Laat de heldere proefperiode-uitleg met rust! Zet rechts het beleid rondom ethische ontwerp-checks en recht op onbereikbaarheid AAN."
          ],
          "missionTitle": "Audit een SaaS-abonnementsflow op verboden deceptive design",
          "instruction": "Exposeer en neutraliseer de 2 verboden patronen links en borg de beleidsmaatregelen rechts.",
          "mockAppTitle": "SaaS Checkout — CloudPro Zakelijk",
          "darkPatterns": [
            {
              "id": "e1",
              "title": "Verborgen servicekosten",
              "isDeceptive": true,
              "patternType": "Drip Pricing",
              "deceptiveText": "€19/mnd* (*pas op de allerlaatste betaalknop verschijnt +€14,50 verplichte platformtoeslag).",
              "ethicalVersion": "Direct vanaf scherm 1 transparante all-in prijs: €33,50/mnd incl. alle kosten."
            },
            {
              "id": "e2",
              "title": "Herhaaldelijk zeuren om tracking",
              "isDeceptive": true,
              "patternType": "Nagging",
              "deceptiveText": "Na klikken op \"Weigeren\" verschijnt bij elke paginawissel opnieuw een schermvullende pop-up.",
              "ethicalVersion": "Keuze \"Alleen noodzakelijk\" wordt direct gerespecteerd en onthouden."
            },
            {
              "id": "ok",
              "title": "Proefperiode",
              "isDeceptive": false,
              "deceptiveText": "14 dagen gratis proberen; stopt automatisch zonder automatische incasso."
            }
          ],
          "wellbeingControls": [
            {
              "id": "ux",
              "label": "Vaste \"Ethisch Ontwerp & DSA-check\" opnemen in elke product-release",
              "initialValue": false,
              "expectedValue": true
            },
            {
              "id": "disc",
              "label": "Organisatiebreed recht op onbereikbaarheid opnemen in het personeelshandboek",
              "initialValue": false,
              "expectedValue": true
            }
          ]
        },
        {
          "title": "Ronde 2: Kernmissie — Persuasieve AI & aandachtseconomie auditen",
          "hints": [
            "Neutraliseer de gepersonaliseerde kwetsbaarheids-targeting én de oneindige push-feed; schakel transparante tijd-inzichten en ergonomie-budget AAN, en \"gamified overwerk-ranglijst\" UIT."
          ],
          "missionTitle": "Toets persuasieve AI-functies en werkvloer-gamification op welzijnsrisico’s",
          "instruction": "Herstel beide schadelijke ontwerppatronen en richt gezond organisatiebeleid in.",
          "mockAppTitle": "Consumentenapp & Werkvloer-Dashboard",
          "darkPatterns": [
            {
              "id": "e3",
              "title": "Kwetsbaarheids-targeting (AI)",
              "isDeceptive": true,
              "patternType": "Manipulatieve personalisatie",
              "deceptiveText": "AI detecteert vermoeidheid om 01:00 ’s nachts en stuurt direct een \"eenmalige krediet-aanbieding\".",
              "ethicalVersion": "Geen uitbuiting van kwetsbare momenten; neutrale aanbiedingen op normale tijden."
            },
            {
              "id": "e4",
              "title": "Verborgen uitschakeling aanbevelingen",
              "isDeceptive": true,
              "patternType": "Algorithmic lock-in",
              "deceptiveText": "Geen chronologische feed mogelijk; algoritme optimaliseert uitsluitend op maximale kijktijd en ophef.",
              "ethicalVersion": "Gebruiker kan eenvoudig kiezen voor een niet-geprofileerde chronologische weergave (DSA-eis)."
            }
          ],
          "wellbeingControls": [
            {
              "id": "erg",
              "label": "Periodieke werkplek-ergonomiecheck + budget voor goede thuiswerk-opstelling",
              "initialValue": false,
              "expectedValue": true
            },
            {
              "id": "rank",
              "label": "Openbare \"wie werkt de meeste avonduren\"-ranglijst tonen om druk op te voeren",
              "initialValue": true,
              "expectedValue": false
            }
          ]
        },
        {
          "title": "Ronde 3: Verdieping — Psychosociale veiligheid & AI-grens in HR-beleid",
          "hints": [
            "Neutraliseer de misleidende \"verplichte\" feedback-pop-up die stiekem anonimiteit opheft.",
            "Activeer het meldpunt online grensoverschrijdend gedrag, pauzenormen en duidelijke AI-grenzen."
          ],
          "missionTitle": "Borg psychosociale veiligheid in interne digitale tools",
          "instruction": "Corrigeer de misleidende interne tool en borg het organisatiebeleid.",
          "mockAppTitle": "Interne Medewerker-Feedbacktool",
          "darkPatterns": [
            {
              "id": "e5",
              "title": "Schijn-anonimiteit",
              "isDeceptive": true,
              "patternType": "Misleidende privacyclaim",
              "deceptiveText": "\"Vul anoniem je klacht in!\" (ondertussen wordt stilletjes gebruikers-ID meegestuurd naar manager).",
              "ethicalVersion": "Echt geanonimiseerd via onafhankelijke vertrouwenspersoon met transparante uitleg."
            }
          ],
          "wellbeingControls": [
            {
              "id": "safe",
              "label": "Helder protocol & onafhankelijk meldpunt bij online pesten of intimidatie",
              "initialValue": false,
              "expectedValue": true
            },
            {
              "id": "pause",
              "label": "Vergadervrije lunchpauze & max 45-min blokken bij online meetings",
              "initialValue": false,
              "expectedValue": true
            },
            {
              "id": "mon",
              "label": "Continue toetsaanslag- en muisbeweging-tracking aanzetten op thuiswerklaptops",
              "initialValue": true,
              "expectedValue": false
            }
          ]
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
        "Waarom ondermijnt continue toetsaanslag-tracking (bossware) zowel de AVG-proportionaliteit als het vertrouwen en welzijn op de werkvloer?"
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
        "teacherRole": "Koppel deze les aan de Leidraad Bescherming Online Consument (ACM) en DSA art. 25: interfaces mogen geen vrije, geïnformeerde beslissingen verstoren."
      },
      {
        "minutes": "25-75",
        "activity": "Praktische HTML-game (Digitaal Welzijn & Ethisch Ontwerp Auditor)",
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
      "Hoe overtuig je een commerciële marketingafdeling dat ethisch ontwerp op de lange termijn meer loyale klanten oplevert dan dark patterns?"
    ],
    "differentiation": {
      "support": "Bespreek kort de termen Drip Pricing, Nagging en Bossware.",
      "challenge": "Laat studenten een 5-punts \"Ethisch Digitaal Manifest\" opstellen voor een eigen organisatie."
    },
    "solutionKey": [
      "Ronde 1: e1+e2 klikken (ok laten staan), ux+disc AAN.",
      "Ronde 2: e3+e4 klikken, erg AAN, rank UIT.",
      "Ronde 3: e5 klikken, safe+pause AAN, mon UIT."
    ],
    "commonMistakes": [
      "Op de eerlijke proefperiode klikken in Ronde 1."
    ],
    "rubric": {
      "beginner": "Herkent bekende dark patterns met steun.",
      "developing": "Auditeert interfaces op DSA/ACM-normen en stelt organisatiebeleid op.",
      "proficient": "Borgt ethisch ontwerp, gebruikersautonomie en psychosociale veiligheid op middenkaderniveau."
    }
  }
});
