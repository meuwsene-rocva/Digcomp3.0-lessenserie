/**
 * DigComp 3.0 MBO Lessenserie — n3-p1-w3 (Team-Archief & Sync-Beheerder)
 * Classic IIFE-free registration via window.DigComp.registerLesson() (offline/file:// compatible).
 */
window.DigComp.registerLesson({
  "id": "n3-p1-w3",
  "level": 3,
  "pillar": 1,
  "pillarAnchor": 1,
  "week": 3,
  "title": "Team-Archief & Sync-Beheerder",
  "subtitle": "Gedeelde projectstructuur opzetten, versieconflicten oplossen en back-ups inrichten",
  "durationMinutes": 90,
  "competences": [
    "1.3"
  ],
  "loIds": [
    "LO1.3.14",
    "LO1.3.16",
    "LO1.3.26",
    "LO1.3.29"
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
      "hookTitle": "Sync-conflicten en bewaartermijnen bij Logistiek Backoffice",
      "hookScenario": "Op de gedeelde teamomgeving zijn door offline werken conflict-kopieën ontstaan (\"contract (conflict copy).docx\"), verlopen bewaartermijnen en ontbreekt een archiefstructuur voor projectdossiers.",
      "starterQuestions": [
        "Hoe ontstaat een cloud sync-conflict als twee collega’s tegelijk offline in een bestand werken?",
        "Waarom mag je oude personeels- of klantbestanden niet \"voor de zekerheid voor altijd\" bewaren (AVG-bewaartermijn)?"
      ],
      "learningGoals": [
        "Ik richt een gestructureerde team-mappenstructuur in met aparte mappen voor Actief, Review en Archief/Vernietiging.",
        "Ik herstel bestandsnamen met versiecodering (v1.0, v2.0) en verwijder verboden tekens.",
        "Ik pas wettelijke bewaartermijnen en 3-2-1 back-upprincipes toe."
      ]
    },
    "instruction": {
      "minutes": 15,
      "demoTip": "Leg de 3-2-1 back-upregel uit (3 kopieën, 2 typen media, 1 extern/offline) én het verschil tussen fiscaal bewaren (7 jaar) en AVG-vernietigen.",
      "cheatSheet": [
        {
          "title": "Team-Archief & Sync-Regels",
          "points": [
            "Werk online in één gedeeld brondocument om sync-conflicten te voorkomen.",
            "Gebruik naamgeving: JJJJ-MM-DD_project_v1.0.ext.",
            "Scheid actieve dossiers, fiscaal archief (7 jr) en verlopen klantdata (verwijderen)."
          ]
        }
      ]
    },
    "game": {
      "minutes": 50,
      "engine": "m03",
      "title": "Team-Archief & Sync-Beheerder",
      "introText": "Herstel de structuur en hygiëne van het Team-Archief in 3 rondes.",
      "stages": [
        {
          "title": "Ronde 1: Basis — Actief, Fiscaal Archief en AVG-Vernietiging scheiden",
          "hints": [
            "Facturen (7 jaar bewaarplicht) gaan naar Fiscaal_Archief_7jr.",
            "Verlopen sollicitatiebrieven (> 4 weken zonder toestemming) gaan naar AVG_Verwijderen!"
          ],
          "missionTitle": "Sorteer 4 bedrijfsdossiers op bewaarbeleid",
          "instruction": "Verplaats elk bestand naar de juridisch en operationeel juiste map.",
          "folders": [
            {
              "id": "actief",
              "name": "01_Actieve_Projecten",
              "hint": "Lopende klantorders 2026"
            },
            {
              "id": "fiscaal",
              "name": "02_Fiscaal_Archief_7jr",
              "hint": "Wettelijke 7-jaar bewaarplicht (facturen/grootboek)"
            },
            {
              "id": "avgdel",
              "name": "03_AVG_Verwijderen",
              "hint": "Verlopen bewaartermijn persoonsgegevens"
            }
          ],
          "files": [
            {
              "id": "s1",
              "name": "2026-04-02_order_transport_v1.2.xlsx",
              "description": "Lopende zending deze week.",
              "targetFolder": "actief"
            },
            {
              "id": "s2",
              "name": "2023-12-31_jaarrekening_facturen.pdf",
              "description": "Valt onder 7 jaar fiscale bewaarplicht.",
              "targetFolder": "fiscaal"
            },
            {
              "id": "s3",
              "name": "2024-05-10_sollicitatiebrief_afgewezen.pdf",
              "description": "Afgewezen kandidaat zonder bewaartoestemming (> 4 weken oud!).",
              "targetFolder": "avgdel"
            },
            {
              "id": "s4",
              "name": "2025-11-01_btw_aangifte_q3.pdf",
              "description": "Belastingadministratie (7 jaar bewaren).",
              "targetFolder": "fiscaal"
            }
          ]
        },
        {
          "title": "Ronde 2: Kernmissie — Sync-conflict hernoemen & versiebeheer herstellen",
          "hints": [
            "Hernoem het conflictbestand met verboden tekens (?) naar een schone naam zoals 2026-04-10_sla_klant_v2.0.docx.",
            "Plaats de nieuwste v2.0 in Actief en de oude v1.0 in Versie_Archief."
          ],
          "missionTitle": "Los een cloud sync-conflict op met heldere versiecodering",
          "instruction": "Hernoem de conflicterende bestanden naar JJJJ-MM-DD_onderwerp_vX.Y.ext en verdeel ze over Actief en Versie_Archief.",
          "folders": [
            {
              "id": "actief",
              "name": "Actief_Definitief",
              "hint": "Alleen de meest recente gecontroleerde versie"
            },
            {
              "id": "oud",
              "name": "Versie_Archief",
              "hint": "Vorige versies ter naslag"
            }
          ],
          "files": [
            {
              "id": "c1",
              "name": "SLA:klant?(conflict_kopie).docx",
              "description": "Samengevoegde definitieve versie 2.0 van 10 april 2026.",
              "needsRename": true,
              "renamePattern": "^2026-04-10_[a-z0-9_-]+_v2(\\.0)?\\.docx$",
              "renameHint": "Hernoem naar bijv. 2026-04-10_sla_klant_v2.0.docx.",
              "targetFolder": "actief"
            },
            {
              "id": "c2",
              "name": "2026-03-01_sla_klant_v1.0.docx",
              "description": "Vorige versie — vervangen door v2.0.",
              "targetFolder": "oud"
            }
          ]
        },
        {
          "title": "Ronde 3: Verdieping — 3-2-1 Back-upmap aanmaken & inrichten",
          "hints": [
            "Maak een nieuwe map \"2026_Backup_Extern\" aan.",
            "Hernoem het herstelplan zonder \"*\" en plaats het in de nieuwe back-upmap."
          ],
          "missionTitle": "Richt een externe back-upstructuur in voor bedrijfscontinuïteit",
          "instruction": "Maak map \"2026_Backup_Extern\" aan, hernoem het bestand zonder verboden tekens en sorteer de bestanden.",
          "requiredNewFolders": [
            "2026_Backup_Extern"
          ],
          "newFolderPlaceholder": "Typ exact: 2026_Backup_Extern",
          "folders": [
            {
              "id": "werk",
              "name": "Werkmap_Lokaal",
              "hint": "Dagelijks bewerkbare bestanden"
            }
          ],
          "files": [
            {
              "id": "b1",
              "name": "noodplan*backup.pdf",
              "description": "Herstelplan voor externe back-up.",
              "needsRename": true,
              "renamePattern": "^[a-z0-9._-]+\\.pdf$",
              "renameHint": "Verwijder * uit de naam, bijv. 2026_noodplan_backup.pdf.",
              "targetFolder": "2026_Backup_Extern"
            },
            {
              "id": "b2",
              "name": "2026-04-12_dagrapport.xlsx",
              "description": "Actueel dagrapport in bewerking.",
              "targetFolder": "werk"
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
        "Waarom mag je een afgewezen sollicitatiebrief niet langer dan 4 weken bewaren zonder expliciete toestemming?"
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
        "teacherRole": "Leg de 3-2-1 back-upregel uit (3 kopieën, 2 typen media, 1 extern/offline) én het verschil tussen fiscaal bewaren (7 jaar) en AVG-vernietigen."
      },
      {
        "minutes": "25-75",
        "activity": "Praktische HTML-game (Team-Archief & Sync-Beheerder)",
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
      "Hoe richt jouw stagebedrijf back-ups en versiebeheer in?"
    ],
    "differentiation": {
      "support": "Zet het sjabloon JJJJ-MM-DD_naam_v2.0.docx op het bord.",
      "challenge": "Laat studenten uitleggen waarom alleen OneDrive-sync géén volledige 3-2-1 back-up is bij ransomware."
    },
    "solutionKey": [
      "Ronde 1: s1=actief, s2+s4=fiscaal, s3=avgdel.",
      "Ronde 2: hernoem conflict naar 2026-04-10_..._v2.0.docx in actief; v1.0 in oud.",
      "Ronde 3: map 2026_Backup_Extern + hernoemen zonder * + verplaatsen."
    ],
    "commonMistakes": [
      "Sollicitatiebrief in Fiscaal Archief zetten i.p.v. AVG_Verwijderen."
    ],
    "rubric": {
      "beginner": "Hernoemt bestanden met hulp.",
      "developing": "Scheidt actief, fiscaal en AVG-verwijdering en lost sync-conflicten op.",
      "proficient": "Past dataretentie, versiebeheer en 3-2-1 back-ups zelfstandig toe."
    }
  }
});
