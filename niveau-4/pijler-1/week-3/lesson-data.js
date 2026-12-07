/**
 * DigComp 3.0 MBO Lessenserie — n4-p1-w3 (Informatie-Architectuur & Data-Governance)
 * Classic IIFE-free registration via window.DigComp.registerLesson() (offline/file:// compatible).
 */
window.DigComp.registerLesson({
  "id": "n4-p1-w3",
  "level": 4,
  "pillar": 1,
  "pillarAnchor": 1,
  "week": 3,
  "title": "Informatie-Architectuur & Data-Governance",
  "subtitle": "Bedrijfsbrede mappen-, bewaartermijn- en migratie-architectuur met metadata inrichten",
  "durationMinutes": 90,
  "competences": [
    "1.3"
  ],
  "loIds": [
    "LO1.3.26",
    "LO1.3.29",
    "LO1.3.32"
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
      "hookTitle": "Informatie-Architectuur & Data-Governance voor een middelgroot bedrijf",
      "hookScenario": "Als specialist informatiebeheer ontwerp je de dataclassificatie (Openbaar, Intern, Vertrouwelijk, Zeer Vertrouwelijk), los je retentie- en metadata-inconsistenties op en richt je een audit-proof archiefstructuur in.",
      "starterQuestions": [
        "Waarom is een duidelijke dataclassificatie (Openbaar / Intern / Vertrouwelijk / Strikt Vertrouwelijk) de basis voor zowel security als AVG?",
        "Wat gaat er mis bij een audit als documenten geen eigenaar, versie of bewaartermijn hebben?"
      ],
      "learningGoals": [
        "Ik classificeer en structureer bedrijfsinformatie volgens informatiebeveiligings- en AVG-retentieregels.",
        "Ik handhaaf metadata- en versieconventies (`JJJJ-MM-DD_class_onderwerp_vX.Y`) zonder ongeldige tekens.",
        "Ik ontwerp een schaalbare mappen- en governance-architectuur."
      ]
    },
    "instruction": {
      "minutes": 15,
      "demoTip": "Koppel de 4 classificatieniveaus direct aan concrete voorbeelden: Brochure (Openbaar), Intranet (Intern), Contract (Vertrouwelijk), DPIA/Medisch/BSN (Strikt Vertrouwelijk).",
      "cheatSheet": [
        {
          "title": "Data-Governance Architectuur (MBO-4)",
          "points": [
            "Label elk dossier met classificatie: PUB / INT / CONF / STRICT.",
            "Scheid actieve werkruimte, wettelijk archief (7 jr) en geplande vernietiging.",
            "Voer kwartaal-audits uit op naamgeving, eigenaarschap en retentie."
          ]
        }
      ]
    },
    "game": {
      "minutes": 50,
      "engine": "m03",
      "title": "Informatie-Architectuur & Data-Governance",
      "introText": "Bouw en herstel de bedrijfsbrede Informatie-Architectuur & Data-Governance in 3 rondes!",
      "stages": [
        {
          "title": "Ronde 1: Basis — 4-laags dataclassificatie toepassen",
          "hints": [
            "Sorteer elk document exact in zijn classificatiezone: Openbaar, Intern, Vertrouwelijk of Strikt Vertrouwelijk."
          ],
          "missionTitle": "Classificeer 4 bedrijfsdocumenten volgens informatiebeleid",
          "instruction": "Verplaats elk bestand naar de juiste classificatiemap.",
          "folders": [
            {
              "id": "pub",
              "name": "01_Openbaar (PUB)",
              "hint": "Vrij extern te publiceren"
            },
            {
              "id": "int",
              "name": "02_Intern (INT)",
              "hint": "Alleen eigen medewerkers"
            },
            {
              "id": "conf",
              "name": "03_Vertrouwelijk (CONF)",
              "hint": "Contracten, marges, offertes"
            },
            {
              "id": "strict",
              "name": "04_Strikt_Vertrouwelijk (STRICT)",
              "hint": "BSN, medisch, DPIA, security-keys"
            }
          ],
          "files": [
            {
              "id": "g1",
              "name": "2026-05-01_PUB_brochure_diensten.pdf",
              "description": "Vrije voorlichtingsbrochure voor website.",
              "targetFolder": "pub"
            },
            {
              "id": "g2",
              "name": "2026-05-01_INT_handboek_inwerken.pdf",
              "description": "Algemene interne werkafspraken.",
              "targetFolder": "int"
            },
            {
              "id": "g3",
              "name": "2026-05-01_CONF_inkoopcontract_2026.pdf",
              "description": "Commerciële tariefafspraken leverancier.",
              "targetFolder": "conf"
            },
            {
              "id": "g4",
              "name": "2026-05-01_STRICT_dpia_gezondheidsapp.pdf",
              "description": "Risicoanalyse met bijzondere persoonsgegevens.",
              "targetFolder": "strict"
            }
          ]
        },
        {
          "title": "Ronde 2: Kernmissie — Governance-naamgeving & metadata herstellen",
          "hints": [
            "Hernoem beide foutieve bestanden naar het strakke governance-patroon zonder verboden tekens (bijv. 2026-05-10_STRICT_dataleklog_v1.0.xlsx en 2026-05-10_CONF_sla_v2.0.pdf) en plaats ze in de juiste map."
          ],
          "missionTitle": "Herstel niet-conforme bestandsnamen voor de ISO-audit",
          "instruction": "Verwijder verboden tekens, pas de classificatiecode (STRICT/CONF) toe en verplaats naar de juiste map.",
          "folders": [
            {
              "id": "strict",
              "name": "STRICT_Compliance",
              "hint": "Security & AVG-incidenten"
            },
            {
              "id": "conf",
              "name": "CONF_Contracten",
              "hint": "Klant- en leverancierscontracten"
            }
          ],
          "files": [
            {
              "id": "a1",
              "name": "datalek:log*2026.xlsx",
              "description": "Strikt vertrouwelijk incidentregister (10 mei 2026).",
              "needsRename": true,
              "renamePattern": "^2026-05-10_STRICT_[a-z0-9_-]+\\.xlsx$",
              "renameHint": "Gebruik bijv. 2026-05-10_STRICT_dataleklog_v1.0.xlsx.",
              "targetFolder": "strict"
            },
            {
              "id": "a2",
              "name": "SLA/klant?.pdf",
              "description": "Vertrouwelijke service-overeenkomst (10 mei 2026).",
              "needsRename": true,
              "renamePattern": "^2026-05-10_CONF_[a-z0-9_-]+\\.pdf$",
              "renameHint": "Gebruik bijv. 2026-05-10_CONF_sla_klant_v2.0.pdf.",
              "targetFolder": "conf"
            }
          ]
        },
        {
          "title": "Ronde 3: Verdieping — Retentie- & vernietigingszone opzetten",
          "hints": [
            "Maak een nieuwe map \"RETENTIE_Vernietigen\" aan.",
            "Hernoem het verlopen dossier zonder \"|\" en verplaats het naar RETENTIE_Vernietigen; plaats het actieve beleid in Governance_Actief."
          ],
          "missionTitle": "Richt een controleerbare vernietigingswachtrij in voor AVG-retentie",
          "instruction": "Maak map \"RETENTIE_Vernietigen\" aan, hernoem het bestand zonder verboden teken en sorteer beide dossiers.",
          "requiredNewFolders": [
            "RETENTIE_Vernietigen"
          ],
          "newFolderPlaceholder": "Typ exact: RETENTIE_Vernietigen",
          "folders": [
            {
              "id": "gov",
              "name": "Governance_Actief",
              "hint": "Geldig beleid 2026"
            }
          ],
          "files": [
            {
              "id": "r1",
              "name": "oud_sollicitant|2023.pdf",
              "description": "Bewaartermijn verstreken → vernietigen!",
              "needsRename": true,
              "renamePattern": "^[a-z0-9._-]+\\.pdf$",
              "renameHint": "Verwijder |, bijv. 2023_verlopen_sollicitant.pdf.",
              "targetFolder": "RETENTIE_Vernietigen"
            },
            {
              "id": "r2",
              "name": "2026-05-12_INT_retentiebeleid_v3.0.pdf",
              "description": "Geldig bedrijfsbreed bewaarbeleid.",
              "targetFolder": "gov"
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
        "Hoe verlaagt een uniforme classificatiecode (PUB/INT/CONF/STRICT) het risico op datalekken bij het gebruik van AI-tools?"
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
        "teacherRole": "Koppel de 4 classificatieniveaus direct aan concrete voorbeelden: Brochure (Openbaar), Intranet (Intern), Contract (Vertrouwelijk), DPIA/Medisch/BSN (Strikt Vertrouwelijk)."
      },
      {
        "minutes": "25-75",
        "activity": "Praktische HTML-game (Informatie-Architectuur & Data-Governance)",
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
      "Wie is in een organisatie eigenaar van data-governance: IT, directie of elke medewerker?"
    ],
    "differentiation": {
      "support": "Zet het exacte patroon 2026-05-10_STRICT_naam.xlsx op het bord.",
      "challenge": "Laat studenten een 4-koloms retentietabel ontwerpen voor hun eigen sector (documenttype, classificatie, bewaartermijn, eigenaar)."
    },
    "solutionKey": [
      "Ronde 1: 4 bestanden exact naar PUB/INT/CONF/STRICT.",
      "Ronde 2: Hernoem naar 2026-05-10_STRICT_...xlsx en 2026-05-10_CONF_...pdf + sorteer.",
      "Ronde 3: Map RETENTIE_Vernietigen + hernoem zonder | + sorteer."
    ],
    "commonMistakes": [
      "Vergeten de classificatiecode STRICT of CONF in de bestandsnaam op te nemen in Ronde 2."
    ],
    "rubric": {
      "beginner": "Classificeert basisdocumenten met steun.",
      "developing": "Past 4-laags classificatie, naamgeving en retentie zelfstandig toe.",
      "proficient": "Ontwerpt en beheert audit-proof informatie-architectuur op MBO-4 niveau."
    }
  }
});
