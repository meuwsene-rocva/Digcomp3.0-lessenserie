/**
 * DigComp 3.0 MBO Lessenserie — n3-p4-w4 (Duurzame Werkplek Optimizer)
 * Classic IIFE-free registration via window.DigComp.registerLesson() (offline/file:// compatible).
 */
window.DigComp.registerLesson({
  "id": "n3-p4-w4",
  "level": 3,
  "pillar": 4,
  "pillarAnchor": 4,
  "week": 4,
  "title": "Duurzame Werkplek Optimizer",
  "subtitle": "CO₂- en e-waste-voetafdruk van een afdeling verlagen via inkoop, cloud en bewuste AI",
  "durationMinutes": 90,
  "competences": [
    "4.4"
  ],
  "loIds": [
    "LO4.4.12",
    "LO4.4.14",
    "LO4.4.15"
  ],
  "ksaTags": [
    "Kennis",
    "Vaardigheid",
    "Houding"
  ],
  "aiFocus": "AI-Impliciet",
  "mboLinks": [
    "Keuzedeel K0022/K0023",
    "Vakopleiding MBO-3"
  ],
  "phases": {
    "intro": {
      "minutes": 10,
      "hookTitle": "Duurzame Werkplek Optimizer voor een MKB-kantoor (15 werkplekken)",
      "hookScenario": "Als vakspecialist krijg je €1.000 budget om de jaarlijkse digitale CO₂-uitstoot van een kantoor met 15 werkplekken fors te verlagen: circulaire hardware, slankere video-/cloudopslag, bewust AI-modelgebruik en verantwoorde e-waste-afvoer.",
      "starterQuestions": [
        "Waarom verbruikt een enorm AI-videomodel veel meer stroom en koelwater dan een klein tekstmodel of gewone databasezoekopdracht?",
        "Wat houdt \"Right to Repair\" (recht op reparatie) in voor zakelijke laptops en smartphones?"
      ],
      "learningGoals": [
        "Ik vergelijk CO₂-, kWh-, e-waste- en kosteneffecten van hardware-, cloud- en AI-maatregelen.",
        "Ik optimaliseer een afdelingsplan binnen een realistisch budget zonder in greenwashing te trappen.",
        "Ik betrek collega’s bij duurzaam digitaal werkgedrag."
      ]
    },
    "instruction": {
      "minutes": 15,
      "demoTip": "Wijs op de 4 KPI-tegels in M15 (CO₂e, kWh, E-waste, Budget): de beste keuze combineert vaak €0 gedrags-/instellingswinst met gerichte levensduurverlenging.",
      "cheatSheet": [
        {
          "title": "Duurzame Werkplek (MBO-3)",
          "points": [
            "Levensduur van 3 naar 5+ jaar + refurbished monitoren geeft de hoogste CO₂- & e-waste-winst.",
            "Kies het kleinste geschikte digitale hulpmiddel (database > klein taalmodel > zware video-AI).",
            "Stel automatische opschoning in voor tijdelijke cloudbestanden en opnames."
          ]
        }
      ]
    },
    "game": {
      "minutes": 50,
      "engine": "m15",
      "title": "Duurzame Werkplek Optimizer",
      "introText": "Optimaliseer het duurzaamheidsplan voor 15 werkplekken in de Duurzame Werkplek Optimizer!",
      "stages": [
        {
          "title": "Ronde 1: Basis — Hardware-levensduur & energiebeheer op 15 werkplekken",
          "hints": [
            "Activeer slaapstandbeleid, levensduurverlenging (RAM/SSD-upgrade) en refurbished monitoren binnen €600.",
            "Vermijd het vervroegd weggooien van 2 jaar oude laptops!"
          ],
          "missionTitle": "Breng afdelings-CO₂ terug van 1.200 naar ≤ 720 kg binnen €600",
          "instruction": "Kies de meest effectieve circulaire en energiemaatregelen binnen budget.",
          "baseline": {
            "co2Kg": 1200,
            "kwh": 2800,
            "ewasteG": 9000,
            "budgetEur": 600
          },
          "targetCo2Kg": 720,
          "maxBudgetEur": 600,
          "levers": [
            {
              "id": "pwr",
              "label": "Centraal energiebeheer: monitoren uit na 10 min, pc’s uit om 18:30",
              "category": "Energie",
              "co2SavedKg": 190,
              "kwhSaved": 580,
              "ewasteSavedG": 0,
              "costEur": 0
            },
            {
              "id": "upg",
              "label": "Levensduur 10 laptops verlengen van 3 naar 5 jaar met accu/SSD-upgrade",
              "category": "Circulair",
              "co2SavedKg": 340,
              "kwhSaved": 120,
              "ewasteSavedG": 4200,
              "costEur": 450
            },
            {
              "id": "refm",
              "label": "2 kapotte monitoren vervangen door refurbished A-grade modellen",
              "category": "Circulair",
              "co2SavedKg": 110,
              "kwhSaved": 40,
              "ewasteSavedG": 1800,
              "costEur": 140
            },
            {
              "id": "swap",
              "label": "Alle 15 werkende laptops na 2 jaar vervangen door \"groene marketingeditie\"",
              "category": "Greenwashing",
              "co2SavedKg": -200,
              "kwhSaved": 0,
              "ewasteSavedG": -6000,
              "costEur": 550,
              "isGreenwashing": true
            }
          ]
        },
        {
          "title": "Ronde 2: Kernmissie — Cloud-hygiëne & proportioneel AI-gebruik",
          "hints": [
            "Activeer cloud-opschoning, standaard 720p-opnames i.p.v. 4K en \"Right-sizing AI\" (lichte tools voor simpele taken) binnen €250."
          ],
          "missionTitle": "Verlaag datacenter- en AI-uitstoot van 950 naar ≤ 580 kg binnen €250",
          "instruction": "Optimaliseer opslag, streaming en AI-gebruik zonder onnodige kosten of verspilling.",
          "baseline": {
            "co2Kg": 950,
            "kwh": 2400,
            "ewasteG": 1500,
            "budgetEur": 250
          },
          "targetCo2Kg": 580,
          "maxBudgetEur": 250,
          "levers": [
            {
              "id": "dedup",
              "label": "Automatische opschoning: verwijder dubbele exports en vergaderopnames > 90 dagen",
              "category": "Cloud",
              "co2SavedKg": 140,
              "kwhSaved": 380,
              "ewasteSavedG": 0,
              "costEur": 50
            },
            {
              "id": "ai_sm",
              "label": "AI-richtlijn: gebruik sjablonen/zoekfunctie voor standaardvragen, AI alleen voor meerwaarde",
              "category": "AI-energie",
              "co2SavedKg": 160,
              "kwhSaved": 420,
              "ewasteSavedG": 0,
              "costEur": 0
            },
            {
              "id": "vid",
              "label": "Standaard HD (720p) bij interne online meetings + camera uit bij grote luisterwebinars",
              "category": "Netwerk",
              "co2SavedKg": 95,
              "kwhSaved": 260,
              "ewasteSavedG": 0,
              "costEur": 0
            },
            {
              "id": "crypto",
              "label": "Alle afdelings-pc’s ’s nachts AI-training laten draaien voor hobbyproject",
              "category": "Verspilling",
              "co2SavedKg": -100,
              "kwhSaved": -400,
              "ewasteSavedG": 0,
              "costEur": 0,
              "isGreenwashing": true
            }
          ]
        },
        {
          "title": "Ronde 3: Verdieping — Integraal circulair afdelingsplan met e-waste certificering",
          "hints": [
            "Combineer gecertificeerde herbestemming (datavernietiging + donatie/recycling), modulaire inkoop (repareerbaarheidsscore ≥ 8) en slanke webpagina’s binnen €500."
          ],
          "missionTitle": "Behaal het jaardoel (≤ 650 kg CO₂e) binnen €500 budget",
          "instruction": "Stel een volledig circulair pakket samen zonder greenwashing.",
          "baseline": {
            "co2Kg": 1150,
            "kwh": 2600,
            "ewasteG": 8000,
            "budgetEur": 500
          },
          "targetCo2Kg": 650,
          "maxBudgetEur": 500,
          "levers": [
            {
              "id": "mod",
              "label": "Inkoopregel: nieuwe apparaten moeten modulair en repareerbaar zijn (score ≥ 8/10)",
              "category": "Circulair",
              "co2SavedKg": 260,
              "kwhSaved": 100,
              "ewasteSavedG": 3200,
              "costEur": 200
            },
            {
              "id": "cert",
              "label": "Afgeschreven werkende laptops veilig wissen & doneren aan lokale scholen/stichting",
              "category": "Hergebruik",
              "co2SavedKg": 180,
              "kwhSaved": 80,
              "ewasteSavedG": 3500,
              "costEur": 120
            },
            {
              "id": "lean",
              "label": "Comprimeer afbeeldingen en pdf’s op het afdelingsportaal (80% minder dataverkeer)",
              "category": "Web-eco",
              "co2SavedKg": 95,
              "kwhSaved": 240,
              "ewasteSavedG": 0,
              "costEur": 80
            },
            {
              "id": "offset",
              "label": "Niets veranderen maar voor €400 een vaag \"CO₂-vrij sticker-certificaat\" kopen",
              "category": "Greenwashing",
              "co2SavedKg": 10,
              "kwhSaved": 0,
              "ewasteSavedG": 0,
              "costEur": 400,
              "isGreenwashing": true,
              "warningReason": "Een vaag sticker-certificaat zonder echte reductie is klassieke greenwashing!"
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
        "Waarom is echte reductie (langer gebruiken, slankere data) altijd beter dan alleen een vaag compensatie-certificaat?"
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
        "teacherRole": "Wijs op de 4 KPI-tegels in M15 (CO₂e, kWh, E-waste, Budget): de beste keuze combineert vaak €0 gedrags-/instellingswinst met gerichte levensduurverlenging."
      },
      {
        "minutes": "25-75",
        "activity": "Praktische HTML-game (Duurzame Werkplek Optimizer)",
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
      "Hoe kun je collega’s enthousiasmeren voor duurzame ICT zonder dat het voelt als \"bezuinigen\"?"
    ],
    "differentiation": {
      "support": "Vergelijk per maatregel de verhouding tussen kosten (€) en bespaarde kg CO₂.",
      "challenge": "Laat studenten de € per bespaarde kg CO₂ voor elke maatregel uitrekenen."
    },
    "solutionKey": [
      "Ronde 1: pwr+upg+refm (geen swap).",
      "Ronde 2: dedup+ai_sm+vid (geen crypto).",
      "Ronde 3: mod+cert+lean (geen offset)."
    ],
    "commonMistakes": [
      "Het \"CO₂-vrij sticker-certificaat\" aanvinken in Ronde 3."
    ],
    "rubric": {
      "beginner": "Kiest enkele basismaatregelen met hulp.",
      "developing": "Optimaliseert CO₂ en e-waste binnen budget zonder greenwashing.",
      "proficient": "Ontwerpt een realistisch, circulair afdelingsplan inclusief proportioneel AI-gebruik."
    }
  }
});
