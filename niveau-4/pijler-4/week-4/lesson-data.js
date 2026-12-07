/**
 * DigComp 3.0 MBO Lessenserie — n4-p4-w4 (Green-IT Beleidsmaker & Carbon-Simulator)
 * Classic IIFE-free registration via window.DigComp.registerLesson() (offline/file:// compatible).
 */
window.DigComp.registerLesson({
  "id": "n4-p4-w4",
  "level": 4,
  "pillar": 4,
  "pillarAnchor": 4,
  "week": 4,
  "title": "Green-IT Beleidsmaker & Carbon-Simulator",
  "subtitle": "Duurzaamheidsbudget inrichten voor hardware, datacenters, AI-modellen en e-waste",
  "durationMinutes": 90,
  "competences": [
    "4.4"
  ],
  "loIds": [
    "LO4.4.14",
    "LO4.4.15",
    "LO4.4.18",
    "LO4.4.19"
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
      "hookTitle": "Green-IT Beleidsmaker & Carbon-Simulator (Scope 2/3 & AI-Footprint)",
      "hookScenario": "Als middenkader-beleidsmaker ontwerp je het 3-jaren Green-IT plan voor 80 medewerkers: Scope 3 hardware-inkoop, groene EU-datacenters (lage PUE + hernieuwbare stroom), duurzame AI-governance (kleinere gespecialiseerde modellen + caching) en e-waste-certificering — alles aantoonbaar binnen directiebudget zonder greenwashing.",
      "starterQuestions": [
        "Wat is het verschil tussen Scope 2 (eigen stroomverbruik) en Scope 3 (productie van laptops en externe cloud/AI-datacenters) in een IT-voetafdruk?",
        "Waarom is \"model right-sizing\" (een klein efficiënt model of cache i.p.v. een gigantisch frontier-LLM) zowel duurzamer als goedkoper?"
      ],
      "learningGoals": [
        "Ik modelleer en optimaliseer Scope 2 & Scope 3 IT- en AI-CO₂-uitstoot binnen strategische budgetkaders.",
        "Ik stel duurzame inkoopcriteria op (TCO Certified / EPEAT, modulariteit, 5–6 jaar levensduur, groene PUE-datacenters).",
        "Ik ontmasker greenwashing en onderbouw een directiewaardige Green-IT businesscase."
      ]
    },
    "instruction": {
      "minutes": 15,
      "demoTip": "Leg uit dat bij de meeste kantoororganisaties 60–80% van de IT-uitstoot in Scope 3 zit (productie van nieuwe hardware + externe cloud/AI-servers).",
      "cheatSheet": [
        {
          "title": "Strategisch Green-IT Beleid (MBO-4)",
          "points": [
            "Scope 3 hardware: verleng afschrijving van 3 naar 5–6 jaar + kies repareerbare/refurbished modellen.",
            "Cloud & AI: EU-datacenters met lage PUE + 100% hernieuwbare energie + model right-sizing & prompt-caching.",
            "Vermijd onbewezen compensatie-stickers (greenwashing); stuur op aantoonbare bronreductie (kWh & kg CO₂e)."
          ]
        }
      ]
    },
    "game": {
      "minutes": 50,
      "engine": "m15",
      "title": "Green-IT Beleidsmaker & Carbon-Simulator",
      "introText": "Bouw en optimaliseer het 3-jaren duurzaamheidsbeleid in de Green-IT Beleidsmaker & Carbon-Simulator!",
      "stages": [
        {
          "title": "Ronde 1: Basis — Scope 3 Hardware-levensduur & circulaire aanbesteding",
          "hints": [
            "Activeer 5-jaar hardwarebeleid + modulaire reparatie, refurbished inkooppool en gecertificeerd hergebruik binnen €2.000; vermijd vroege vervanging!"
          ],
          "missionTitle": "Reduceer jaarlijkse hardware-CO₂ van 6.000 naar ≤ 3.400 kg binnen €2.000",
          "instruction": "Optimaliseer de hardware-levenscyclus zonder greenwashing.",
          "baseline": {
            "co2Kg": 6000,
            "kwh": 12000,
            "ewasteG": 45000,
            "budgetEur": 2000
          },
          "targetCo2Kg": 3400,
          "maxBudgetEur": 2000,
          "levers": [
            {
              "id": "lc5",
              "label": "Afschrijftermijn 80 laptops verlengen van 3 naar 5,5 jaar + accu/RAM-reparatiepool",
              "category": "Scope 3 Hardware",
              "co2SavedKg": 1850,
              "kwhSaved": 500,
              "ewasteSavedG": 22000,
              "costEur": 1200
            },
            {
              "id": "ref",
              "label": "Standaard refurbished A-grade monitoren & docks bij nieuwe werkplekken",
              "category": "Circulair",
              "co2SavedKg": 650,
              "kwhSaved": 200,
              "ewasteSavedG": 11000,
              "costEur": 500
            },
            {
              "id": "pm",
              "label": "GPO energiebeleid: automatische slaapstand + netwerk-switches in nachtstand",
              "category": "Scope 2 Energie",
              "co2SavedKg": 480,
              "kwhSaved": 1400,
              "ewasteSavedG": 0,
              "costEur": 150
            },
            {
              "id": "gw1",
              "label": "Alle 80 laptops na 2 jaar vervangen door \"bamboe-kleurige eco-behuizing\"",
              "category": "Greenwashing",
              "co2SavedKg": -900,
              "kwhSaved": 0,
              "ewasteSavedG": -25000,
              "costEur": 1900,
              "isGreenwashing": true
            }
          ]
        },
        {
          "title": "Ronde 2: Kernmissie — Duurzame Cloud- & AI-architectuur (FinOps + GreenOps)",
          "hints": [
            "Combineer AI Model Right-Sizing & caching, migratie naar groene EU-regio (lage PUE) en data-lifecycle retentie binnen €1.200."
          ],
          "missionTitle": "Halveer Cloud- & AI-voetafdruk (4.800 → ≤ 2.400 kg CO₂e) binnen €1.200",
          "instruction": "Pas GreenOps- en duurzame AI-principes toe binnen budget.",
          "baseline": {
            "co2Kg": 4800,
            "kwh": 14500,
            "ewasteG": 4000,
            "budgetEur": 1200
          },
          "targetCo2Kg": 2400,
          "maxBudgetEur": 1200,
          "levers": [
            {
              "id": "rs",
              "label": "AI Model Right-Sizing: gebruik compacte modellen & caching i.p.v. zware frontier-modellen voor routinetaken",
              "category": "Green AI",
              "co2SavedKg": 1150,
              "kwhSaved": 3600,
              "ewasteSavedG": 0,
              "costEur": 350
            },
            {
              "id": "dc",
              "label": "Cloud-workloads verplaatsen naar 100% hernieuwbare EU-datacenters met lage PUE (< 1.2) + nachtelijke testservers uit",
              "category": "GreenOps Cloud",
              "co2SavedKg": 980,
              "kwhSaved": 3100,
              "ewasteSavedG": 0,
              "costEur": 550
            },
            {
              "id": "ret",
              "label": "Automatische data-lifecycle: koude archieflaag & opschonen van ongebruikte test-snapshots (60% minder opslag)",
              "category": "Data-hygiëne",
              "co2SavedKg": 540,
              "kwhSaved": 1700,
              "ewasteSavedG": 0,
              "costEur": 150
            },
            {
              "id": "unlim",
              "label": "Onbeperkte 4K AI-videogeneratie inschakelen voor elke interne teamupdate",
              "category": "AI-verspilling",
              "co2SavedKg": -400,
              "kwhSaved": -1500,
              "ewasteSavedG": 0,
              "costEur": 200,
              "isGreenwashing": true
            }
          ]
        },
        {
          "title": "Ronde 3: Verdieping — Integraal CSRD/Green-IT directieplan met ketenverantwoording",
          "hints": [
            "Combineer duurzame aanbesteding (TCO Certified/EPEAT Gold), gecertificeerde ITAD-herbestemming en duurzaam software-/webontwerp binnen €1.800; laat de twijfelachtige compensatie-offset uit!"
          ],
          "missionTitle": "Behaal het integrale 3-jarendoel (≤ 2.800 kg CO₂e) binnen €1.800",
          "instruction": "Stel een auditbaar CSRD-proof Green-IT pakket samen zonder greenwashing.",
          "baseline": {
            "co2Kg": 5500,
            "kwh": 13000,
            "ewasteG": 38000,
            "budgetEur": 1800
          },
          "targetCo2Kg": 2800,
          "maxBudgetEur": 1800,
          "levers": [
            {
              "id": "tco",
              "label": "Inkoopbeleid: verplicht TCO Certified / EPEAT Gold + repareerbaarheidsgarantie (5 jr onderdelen)",
              "category": "Aanbesteding",
              "co2SavedKg": 1450,
              "kwhSaved": 900,
              "ewasteSavedG": 18000,
              "costEur": 700
            },
            {
              "id": "itad",
              "label": "Gecertificeerde ITAD-partner: veilige datavernietiging + 2e leven via maatschappelijke herbestemming",
              "category": "Circulair/ITAD",
              "co2SavedKg": 920,
              "kwhSaved": 300,
              "ewasteSavedG": 15000,
              "costEur": 600
            },
            {
              "id": "sw",
              "label": "Green Coding & slanke web-assets: paginagrootte 70% verkleinen + efficiënte queries",
              "category": "Green Software",
              "co2SavedKg": 610,
              "kwhSaved": 1900,
              "ewasteSavedG": 0,
              "costEur": 400
            },
            {
              "id": "fakeoff",
              "label": "Niets reduceren maar voor €1.500 niet-geverifieerde \"spookbos-credits\" inkopen om 0 kg te claimen",
              "category": "Greenwashing",
              "co2SavedKg": 20,
              "kwhSaved": 0,
              "ewasteSavedG": 0,
              "costEur": 1500,
              "isGreenwashing": true,
              "warningReason": "Ongeverifieerde compensatie claimen als \"CO₂-neutraal\" zonder echte reductie is verboden greenwashing (EU Empowering Consumers Directive)!"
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
        "Hoe verlaagt GreenOps (testservers ’s nachts uit, kleinere AI-modellen, opschonen opslag) tegelijk zowel de CO₂-uitstoot als de maandelijkse cloudrekening?"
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
        "teacherRole": "Leg uit dat bij de meeste kantoororganisaties 60–80% van de IT-uitstoot in Scope 3 zit (productie van nieuwe hardware + externe cloud/AI-servers)."
      },
      {
        "minutes": "25-75",
        "activity": "Praktische HTML-game (Green-IT Beleidsmaker & Carbon-Simulator)",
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
      "Waarom verbiedt nieuwe EU-regelgeving bedrijven om zichzelf \"100% klimaatneutraal\" te noemen op basis van alleen vage compensatiecredits?"
    ],
    "differentiation": {
      "support": "Bespreek het verschil tussen Scope 2 en Scope 3 aan de hand van de live KPI’s.",
      "challenge": "Laat studenten de € per ton bespaarde CO₂ uitrekenen voor Ronde 2."
    },
    "solutionKey": [
      "Ronde 1: lc5+ref+pm (geen gw1).",
      "Ronde 2: rs+dc+ret (geen unlim).",
      "Ronde 3: tco+itad+sw (geen fakeoff)."
    ],
    "commonMistakes": [
      "De goedkoop ogende \"spookbos-credits\" aanvinken in Ronde 3."
    ],
    "rubric": {
      "beginner": "Kiest voor de hand liggende energiebesparing met steun.",
      "developing": "Optimaliseert Scope 2/3, Green AI en circulaire hardware binnen budget.",
      "proficient": "Ontwerpt een CSRD-ready Green-IT beleidsplan zonder greenwashing."
    }
  }
});
