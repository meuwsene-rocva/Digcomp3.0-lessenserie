/**
 * DigComp 3.0 MBO Lessenserie — n4-p2-w3 (Projectregie & Mens-AI Workflow Architect)
 * Classic IIFE-free registration via window.DigComp.registerLesson() (offline/file:// compatible).
 */
window.DigComp.registerLesson({
  "id": "n4-p2-w3",
  "level": 4,
  "pillar": 2,
  "pillarAnchor": 2,
  "week": 3,
  "title": "Projectregie & Mens-AI Workflow Architect",
  "subtitle": "Multi-team samenwerkingsstrategie en ethische AI-copilot workflows ontwerpen",
  "durationMinutes": 90,
  "competences": [
    "2.4"
  ],
  "loIds": [
    "LO2.4.16",
    "LO2.4.17",
    "LO2.4.20",
    "LO2.4.22"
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
      "hookTitle": "Projectregie & Mens-AI Workflow Architect op middenkaderniveau",
      "hookScenario": "Als projectregisseur stuur je een multidisciplinair verandertraject aan waarin teams co-creëren met AI-tools. Je bewaakt afhankelijkheden op het Kanban-bord, regelt eigenaarschap en lost strategische document- en governance-conflicten op.",
      "starterQuestions": [
        "Hoe borg je kwaliteitsbewaking en eigenaarschap als een projectteam deels met AI-gegenereerde deliverables werkt?",
        "Wanneer schuif je een deliverable door naar \"Klaar\" (Definition of Done)?"
      ],
      "learningGoals": [
        "Ik regisseer complexe projectstromen, afhankelijkheden en specialistenrollen op een Kanban-bord.",
        "Ik beslecht strategische versie- en governanceconflicten met oog voor kwaliteit, juridische compliance en budget.",
        "Ik ontwerp een expliciete mens-AI reviewgate vóór elke oplevering."
      ]
    },
    "instruction": {
      "minutes": 15,
      "demoTip": "Introduceer het begrip \"Release Gate / Definition of Done\": zonder security-, AVG- en menselijke feitenreview gaat geen deliverable naar Klaar.",
      "cheatSheet": [
        {
          "title": "Projectregie & Mens-AI Governance",
          "points": [
            "Scheid conceptproductie (mens+AI) altijd van onafhankelijke eindreview.",
            "Verlies bij versieconflicten nooit juridische of budgettaire randvoorwaarden.",
            "Wijs voor elke kritieke deliverable één eindverantwoordelijke aan (RACI: Accountable)."
          ]
        }
      ]
    },
    "game": {
      "minutes": 50,
      "engine": "m07",
      "title": "Projectregie & Mens-AI Workflow Architect",
      "introText": "Regisseer het veranderproject als Projectregie & Mens-AI Workflow Architect!",
      "stages": [
        {
          "title": "Ronde 1: Basis — RACI-eigenaarschap & Release-Gates inrichten",
          "hints": [
            "Wijs elke specialistische taak toe aan de juiste lead (Security, Privacy/FG, Product Owner) en plaats in de exacte statuskolom."
          ],
          "missionTitle": "Synchroniseer de kritieke pad-taken voor de nieuwe klantportal-release",
          "instruction": "Wijs de eindverantwoordelijke eigenaren toe en zet de 3 deliverables in de juiste statuskolom.",
          "owners": [
            "Nora (Security Lead)",
            "Bram (Privacy / FG)",
            "Sander (Product Owner)"
          ],
          "cards": [
            {
              "id": "p1",
              "title": "Mini-DPIA goedkeuren",
              "detail": "Ingediend, wacht op definitieve aftekening.",
              "initialColumn": "doing",
              "targetColumn": "review",
              "targetOwner": "Bram (Privacy / FG)"
            },
            {
              "id": "p2",
              "title": "Penetratietest afgerond",
              "detail": "0 kritieke bevindingen, rapport ondertekend!",
              "initialColumn": "review",
              "targetColumn": "done",
              "targetOwner": "Nora (Security Lead)"
            },
            {
              "id": "p3",
              "title": "Stakeholder-acceptatietest coördineren",
              "detail": "Start vandaag met 5 kerngebruikers.",
              "initialColumn": "backlog",
              "targetColumn": "doing",
              "targetOwner": "Sander (Product Owner)"
            }
          ]
        },
        {
          "title": "Ronde 2: Kernmissie — Strategisch versieconflict tussen Financiën, IT & AI-samenvatting",
          "hints": [
            "Zet het directievoorstel op Review en los beide conflicten op door budget, beveiligingseisen en realistische planning zuiver te combineren."
          ],
          "missionTitle": "Beslecht twee complexe conflicten in het businesscase-document",
          "instruction": "Zet de businesscase in Review en kies bij beide conflicten de integrale oplossing.",
          "cards": [
            {
              "id": "p4",
              "title": "Directievoorstel Portal v3.0",
              "detail": "Moet na samenvoegen nog formeel geaccordeerd worden.",
              "initialColumn": "doing",
              "targetColumn": "review"
            }
          ],
          "versionConflicts": [
            {
              "id": "c1",
              "section": "Budget & Security-budget",
              "context": "IT voegde €12.000 security-testing toe; een AI-verkorter schrapte die post om onder €50.000 te blijven.",
              "correctChoiceId": "full",
              "choices": [
                {
                  "id": "cut",
                  "label": "AI-versie kiezen (security-testing schrappen voor lager totaal)"
                },
                {
                  "id": "full",
                  "label": "Security-testing (€12.000) behouden en transparant opnemen in de totale investering"
                }
              ]
            },
            {
              "id": "c2",
              "section": "Livegang & Training",
              "context": "HR plant 2 weken medewerkerstraining; Planning wilde livegang 2 weken eerder.",
              "correctChoiceId": "align",
              "choices": [
                {
                  "id": "rush",
                  "label": "Livegaan zonder training zodat planning op papier sneller lijkt"
                },
                {
                  "id": "align",
                  "label": "Livegang afstemmen ná 2 weken training (hogere adoptie, minder fouten)"
                }
              ]
            }
          ]
        },
        {
          "title": "Ronde 3: Verdieping — AI-beleidsdocument tegenhouden op Release Gate",
          "hints": [
            "Haal het niet-gevalideerde AI-handboek terug uit Klaar naar Review!",
            "Vervang in het conflict de Amerikaanse wetgevingstekst door Nederlandse AVG & EU AI Act regels."
          ],
          "missionTitle": "Handhaaf de mens-AI reviewgate vóór publicatie",
          "instruction": "Corrigeer de status van het AI-handboek en herstel de juridische jurisdictiefout.",
          "cards": [
            {
              "id": "p5",
              "title": "AI-gegenereerd Privacyhandboek",
              "detail": "Nog niet gecontroleerd door FG — verwijst naar US-wetgeving!",
              "initialColumn": "done",
              "targetColumn": "review"
            }
          ],
          "versionConflicts": [
            {
              "id": "c3",
              "section": "Toepasselijke Wetgeving",
              "context": "AI-model citeerde Californische CCPA-regels in plaats van Nederlandse AVG & EU AI Act.",
              "correctChoiceId": "eu",
              "choices": [
                {
                  "id": "us",
                  "label": "CCPA-tekst laten staan; klinkt wel professioneel"
                },
                {
                  "id": "eu",
                  "label": "Herschrijven naar geldende Nederlandse AVG/UAVG en EU AI Act (2024/1689)"
                }
              ]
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
        "Waarom citeren Engelstalig getrainde AI-modellen soms Amerikaanse wetgeving (CCPA/HIPAA) in Nederlandse beleidsstukken?"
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
        "teacherRole": "Introduceer het begrip \"Release Gate / Definition of Done\": zonder security-, AVG- en menselijke feitenreview gaat geen deliverable naar Klaar."
      },
      {
        "minutes": "25-75",
        "activity": "Praktische HTML-game (Projectregie & Mens-AI Workflow Architect)",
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
      "Hoe bewaak je als projectregisseur dat security en training niet als eerste worden wegbezuinigd?"
    ],
    "differentiation": {
      "support": "Bespreek kort wat RACI-verantwoordelijkheid betekent.",
      "challenge": "Laat studenten een 5-punts \"Mens-AI Release Gate\" opstellen voor hun eigen projecten."
    },
    "solutionKey": [
      "Ronde 1: p1=review/Bram, p2=done/Nora, p3=doing/Sander.",
      "Ronde 2: p4=review, c1=full, c2=align.",
      "Ronde 3: p5=review, c3=eu."
    ],
    "commonMistakes": [
      "In Ronde 2 kiezen om security-testing te schrappen voor het budget."
    ],
    "rubric": {
      "beginner": "Beheert losse taken met steun.",
      "developing": "Regisseert rollen, conflicten en mens-AI reviewgates zelfstandig.",
      "proficient": "Bewaakt integrale projectkwaliteit, jurisdictie en adoptie op MBO-4 niveau."
    }
  }
});
