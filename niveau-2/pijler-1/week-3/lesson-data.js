/**
 * DigComp 3.0 MBO Lessenserie — n2-p1-w3 (Cloud-Mappen Opruimer)
 * Classic IIFE-free registration via window.DigComp.registerLesson() (offline/file:// compatible).
 */
window.DigComp.registerLesson({
  "id": "n2-p1-w3",
  "level": 2,
  "pillar": 1,
  "pillarAnchor": 1,
  "week": 3,
  "title": "Cloud-Mappen Opruimer",
  "subtitle": "Bestanden hernoemen, mappenstructuur bouwen en e-mail beheren",
  "durationMinutes": 90,
  "competences": [
    "1.3"
  ],
  "loIds": [
    "LO1.3.14",
    "LO1.3.15",
    "LO1.3.16"
  ],
  "ksaTags": [
    "Kennis",
    "Vaardigheid",
    "Houding"
  ],
  "aiFocus": "Basis",
  "mboLinks": [
    "Keuzedeel K0022",
    "Loopbaan & Burgerschap"
  ],
  "phases": {
    "intro": {
      "minutes": 10,
      "hookTitle": "Chaos op de gedeelde schijf van Groothandel VersDirect",
      "hookScenario": "Op de gezamenlijke werkmap staan losse pakbonnen, facturen en roosters met namen als \"nieuw(2)FINAL!!.pdf\" en \"pakbon/maart.pdf\". Collega’s verliezen elke dag tijd met zoeken.",
      "starterQuestions": [
        "Welke vaste opbouw maakt een bestandsnaam direct sorteerbaar op datum?",
        "Waarom geeft een schuine streep (/) of vraagteken (?) fouten bij opslaan?"
      ],
      "learningGoals": [
        "Ik maak een logische mappenstructuur aan voor dagelijkse bedrijfsbestanden.",
        "Ik pas een vaste naamgevingsafspraak (JJJJ-MM-DD_onderwerp) toe zonder verboden tekens.",
        "Ik voorkom dubbele bestanden en houd de gedeelde cloudmap overzichtelijk."
      ]
    },
    "instruction": {
      "minutes": 15,
      "demoTip": "Leg uit waarom 2026-03-14 automatisch chronologisch sorteert en 14-03-2026 niet.",
      "cheatSheet": [
        {
          "title": "Naamgevingsregel (ISO-datum)",
          "points": [
            "Start met JJJJ-MM-DD, gevolgd door onderwerp: 2026-03-14_pakbon_klima.pdf.",
            "Gebruik alleen letters, cijfers, koppelteken (-) en underscore (_).",
            "Vermijd \"definitief2\" — gebruik v1, v2 of datum."
          ]
        }
      ]
    },
    "game": {
      "minutes": 50,
      "engine": "m03",
      "title": "Cloud-Mappen Opruimer",
      "introText": "Ruim de gedeelde cloudmappen van Groothandel VersDirect op in 3 rondes: sorteren, hernoemen en mappen uitbreiden.",
      "stages": [
        {
          "title": "Ronde 1: Basis — Losse documenten sorteren in hoofdmappen",
          "hints": [
            "Sleep of klik elk bestand naar de bijpassende map (Pakbonnen, Facturen, Roosters).",
            "Let op de korte beschrijving onder elke bestandsnaam."
          ],
          "missionTitle": "Verplaats de 4 binnengekomen bestanden naar de juiste map",
          "instruction": "Plaats alle 4 bestanden in de juiste map (sleep, klik-en-plaats of gebruik het keuzemenu).",
          "folders": [
            {
              "id": "pakbonnen",
              "name": "01_Pakbonnen",
              "hint": "Afleverbonnen magazijn"
            },
            {
              "id": "facturen",
              "name": "02_Facturen",
              "hint": "Rekeningen leveranciers"
            },
            {
              "id": "roosters",
              "name": "03_Roosters",
              "hint": "Dienstindeling team"
            }
          ],
          "files": [
            {
              "id": "f1",
              "name": "2026-03-10_pakbon_groente.pdf",
              "description": "Levering versproducten laadperron 2.",
              "targetFolder": "pakbonnen"
            },
            {
              "id": "f2",
              "name": "2026-03-11_factuur_koeling.pdf",
              "description": "Rekening onderhoud koelcel.",
              "targetFolder": "facturen"
            },
            {
              "id": "f3",
              "name": "2026-03-12_rooster_week12.xlsx",
              "description": "Werktijden magazijnteam.",
              "targetFolder": "roosters"
            },
            {
              "id": "f4",
              "name": "2026-03-12_pakbon_zuivel.pdf",
              "description": "Levering koelwagen ochtend.",
              "targetFolder": "pakbonnen"
            }
          ]
        },
        {
          "title": "Ronde 2: Kernmissie — Verboden tekens en ISO-datum herstellen",
          "hints": [
            "Verwijder verboden tekens zoals / en ? uit de bestandsnamen.",
            "Gebruik het formaat 2026-03-... zonder spaties of uitroeptekens.",
            "Zet daarna elk bestand in de goede map."
          ],
          "missionTitle": "Hernoem foutieve bestandsnamen volgens de bedrijfsregel",
          "instruction": "Hernoem de 3 foutieve bestanden naar het formaat JJJJ-MM-DD_onderwerp.ext (zonder verboden tekens) en sorteer ze.",
          "folders": [
            {
              "id": "klachten",
              "name": "Klachten",
              "hint": "Klantmeldingen"
            },
            {
              "id": "facturen",
              "name": "Facturen",
              "hint": "Financiële stukken"
            },
            {
              "id": "handleidingen",
              "name": "Handleidingen",
              "hint": "Apparatuur & werkinstructies"
            }
          ],
          "files": [
            {
              "id": "r1",
              "name": "factuur/maart?.pdf",
              "description": "Factuur van 15 maart 2026.",
              "needsRename": true,
              "renamePattern": "^2026-03-15_[a-z0-9_-]+\\.pdf$",
              "renameHint": "Gebruik bijv. 2026-03-15_factuur.pdf.",
              "targetFolder": "facturen"
            },
            {
              "id": "r2",
              "name": "klacht:koelbox*.docx",
              "description": "Melding van 18 maart 2026 over kapotte doos.",
              "needsRename": true,
              "renamePattern": "^2026-03-18_[a-z0-9_-]+\\.docx$",
              "renameHint": "Gebruik bijv. 2026-03-18_klacht_koelbox.docx.",
              "targetFolder": "klachten"
            },
            {
              "id": "r3",
              "name": "2026-03-01_scanner_gids.pdf",
              "description": "Handleiding handscanner.",
              "targetFolder": "handleidingen"
            }
          ]
        },
        {
          "title": "Ronde 3: Verdieping — Nieuwe archiefmap aanmaken & opruimen",
          "hints": [
            "Typ \"2026_Archief\" in het vak \"+ Nieuwe map\" en maak de map aan.",
            "Verplaats het afgeronde jaarverslag naar 2026_Archief en het actieve document naar Actief."
          ],
          "missionTitle": "Richt een nieuwe archiefmap in zonder verboden tekens",
          "instruction": "Maak de nieuwe map \"2026_Archief\" aan, hernoem het oude bestand met het verboden teken \"|\" en sorteer beide bestanden.",
          "requiredNewFolders": [
            "2026_Archief"
          ],
          "newFolderPlaceholder": "Typ exact: 2026_Archief",
          "folders": [
            {
              "id": "actief",
              "name": "Actief",
              "hint": "Lopende weekdocumenten"
            }
          ],
          "files": [
            {
              "id": "a1",
              "name": "jaaroverzicht|2025.pdf",
              "description": "Afgesloten overzicht voor het archief.",
              "needsRename": true,
              "renamePattern": "^[a-z0-9._-]+\\.pdf$",
              "renameHint": "Verwijder | uit de naam, bijv. 2025_jaaroverzicht.pdf.",
              "targetFolder": "2026_Archief",
              "targetFolderHint": "map 2026_Archief"
            },
            {
              "id": "a2",
              "name": "2026-03-20_dagplanning.xlsx",
              "description": "Planning van vandaag.",
              "targetFolder": "actief"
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
        "Waarom werkt JJJJ-MM-DD beter dan DD-MM-JJJJ in een gedeelde cloudmap?"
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
        "teacherRole": "Leg uit waarom 2026-03-14 automatisch chronologisch sorteert en 14-03-2026 niet."
      },
      {
        "minutes": "25-75",
        "activity": "Praktische HTML-game (Cloud-Mappen Opruimer)",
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
      "Wat spreek je met collega’s af zodat niemand meer \"definitief_EIND_v4\" opslaat?"
    ],
    "differentiation": {
      "support": "Schrijf het voorbeeld 2026-03-15_factuur.pdf op het bord.",
      "challenge": "Laat studenten een eigen 4-mappenstructuur voor hun stagebedrijf schetsen."
    },
    "solutionKey": [
      "Ronde 1: 4 bestanden in Pakbonnen (2), Facturen (1), Roosters (1).",
      "Ronde 2: Hernoem naar 2026-03-15_...pdf en 2026-03-18_...docx zonder verboden tekens en sorteer.",
      "Ronde 3: Map \"2026_Archief\" aanmaken, | verwijderen, bestanden verdelen over 2026_Archief en Actief."
    ],
    "commonMistakes": [
      "Vergeten op de knop \"Hernoem\" te klikken nadat de nieuwe naam is getypt.",
      "Verkeerde datumnotatie (15-03-2026 i.p.v. 2026-03-15)."
    ],
    "rubric": {
      "beginner": "Sorteert met hulp bestaande bestanden.",
      "developing": "Hernoemt bestanden foutloos en maakt nieuwe mappen aan.",
      "proficient": "Past ISO-naamgeving en archiefstructuur zelfstandig en foutloos toe."
    }
  }
});
