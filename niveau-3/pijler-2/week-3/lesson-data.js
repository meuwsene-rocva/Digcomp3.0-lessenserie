/**
 * DigComp 3.0 MBO Lessenserie — n3-p2-w3 (Co-Creatie Studio)
 * Classic IIFE-free registration via window.DigComp.registerLesson() (offline/file:// compatible).
 */
window.DigComp.registerLesson({
  "id": "n3-p2-w3",
  "level": 3,
  "pillar": 2,
  "pillarAnchor": 2,
  "week": 3,
  "title": "Co-Creatie Studio",
  "subtitle": "Samenwerkingsstack kiezen, versieconflicten oplossen en ethische mens-AI taakverdeling",
  "durationMinutes": 90,
  "competences": [
    "2.4"
  ],
  "loIds": [
    "LO2.4.13",
    "LO2.4.14",
    "LO2.4.15",
    "LO2.4.16",
    "LO2.4.17"
  ],
  "ksaTags": [
    "Kennis",
    "Vaardigheid",
    "Houding"
  ],
  "aiFocus": "AI-Expliciet",
  "mboLinks": [
    "Keuzedeel K0022/K0023",
    "Vakopleiding MBO-3"
  ],
  "phases": {
    "intro": {
      "minutes": 10,
      "hookTitle": "Co-creatie van een campagnehandboek bij Bureau Klaproos",
      "hookScenario": "Met een multidisciplinair team (vormgeving, tekst, techniek en AI-ondersteuning) werk je aan een nieuwe klantcampagne. Er dreigen knelpunten op het bord, een onopgemerkt versieconflict en een niet-goedgekeurde AI-tekst.",
      "starterQuestions": [
        "Hoe voorkom je knelpunten (\"bottlenecks\") als te veel taken tegelijk in \"Bezig\" blijven hangen?",
        "Wie is eindverantwoordelijk als een AI-suggestie in een gezamenlijk document een fout bevat?"
      ],
      "learningGoals": [
        "Ik coördineer werkstromen op een Kanban-bord inclusief roltoewijzing en WIP-bewaking.",
        "Ik los inhoudelijke versieconflicten en tegenstrijdige aanpassingen tussen collega’s op.",
        "Ik borg menselijke eindredactie op AI-co-creatie in gezamenlijke documenten."
      ]
    },
    "instruction": {
      "minutes": 15,
      "demoTip": "Leg uit wat een WIP-limiet (Work In Progress) is: liever 2 taken netjes afronden dan 8 half open laten staan.",
      "cheatSheet": [
        {
          "title": "Professionele Co-creatie",
          "points": [
            "Gebruik Suggestie-/Opmerkingenmodus voor wijzigingen aan andermans tekst.",
            "Voeg bij conflicten altijd de juiste onderdelen van beide collega’s samen.",
            "Laat een mens elke AI-bijdrage aftekenen in Review vóór status Klaar."
          ]
        }
      ]
    },
    "game": {
      "minutes": 50,
      "engine": "m07",
      "title": "Co-Creatie Studio",
      "introText": "Stuur het team en de documentversies aan in de Co-Creatie Studio van Bureau Klaproos!",
      "stages": [
        {
          "title": "Ronde 1: Basis — Bottlenecks oplossen & rollen verdelen",
          "hints": [
            "Wijs elk taaktype toe aan het juiste specialisme (Vormgeving, Tekst, Techniek) en verplaats ze naar de juiste kolom."
          ],
          "missionTitle": "Verdeel de campagnetaken zonder dubbele verantwoordelijkheid",
          "instruction": "Wijs de juiste eigenaar toe en zet elke taakkaart in de passende kolom.",
          "owners": [
            "Eva (Vormgeving)",
            "Tariq (Tekst)",
            "Daan (Techniek)"
          ],
          "cards": [
            {
              "id": "c1",
              "title": "Landingspagina testen op mobiel",
              "detail": "Klaar voor eindcontrole door klant.",
              "initialColumn": "doing",
              "targetColumn": "review",
              "targetOwner": "Daan (Techniek)"
            },
            {
              "id": "c2",
              "title": "Klantquote en persbericht schrijven",
              "detail": "Tariq is dit nu aan het schrijven.",
              "initialColumn": "backlog",
              "targetColumn": "doing",
              "targetOwner": "Tariq (Tekst)"
            },
            {
              "id": "c3",
              "title": "Kleurpalet & WCAG-contrast vastleggen",
              "detail": "Goedgekeurd door team en klant!",
              "initialColumn": "review",
              "targetColumn": "done",
              "targetOwner": "Eva (Vormgeving)"
            }
          ]
        },
        {
          "title": "Ronde 2: Kernmissie — Dubbel versieconflict in klantofferte samenvoegen",
          "hints": [
            "Zet de offerte op Review en kies bij beide conflicten de zorgvuldig samengevoegde versie."
          ],
          "missionTitle": "Voeg twee parallelle wijzigingen van tekst en calculatie samen",
          "instruction": "Zet de offerte op de juiste status en los beide versieconflicten foutloos op.",
          "cards": [
            {
              "id": "c4",
              "title": "Klantofferte v2.1 samenvoegen",
              "detail": "Na oplossen conflicten klaar voor review door accountmanager.",
              "initialColumn": "doing",
              "targetColumn": "review"
            }
          ],
          "versionConflicts": [
            {
              "id": "vc1",
              "section": "Prijs & Levertermijn",
              "context": "Calculatie paste de prijs aan (€4.800); Planning paste de levertijd aan (3 weken).",
              "correctChoiceId": "merge",
              "choices": [
                {
                  "id": "calc",
                  "label": "Alleen Calculatie behouden (levertijd blijft fout op 1 week)"
                },
                {
                  "id": "merge",
                  "label": "Samenvoegen: nieuwe prijs €4.800 + realistische levertijd 3 weken"
                }
              ]
            },
            {
              "id": "vc2",
              "section": "Auteursrechtclausule",
              "context": "Juridische review voegde CC/gebruiksrechten toe; AI-herschrijver schrapte die alinea per ongeluk.",
              "correctChoiceId": "keep_legal",
              "choices": [
                {
                  "id": "ai",
                  "label": "Kortere AI-versie kiezen (juridische clausule verdwijnt)"
                },
                {
                  "id": "keep_legal",
                  "label": "Juridische gebruiksrechten behouden in heldere B1/B2-taal"
                }
              ]
            }
          ]
        },
        {
          "title": "Ronde 3: Verdieping — Mens-AI co-creatie pipeline bewaken",
          "hints": [
            "Verplaats de gecontroleerde WCAG-banner naar Klaar en de nieuwe AI-blogpost naar Review (nooit direct naar Klaar!).",
            "Los het conflict op door de AI-claim te vervangen door geverifieerde klantdata."
          ],
          "missionTitle": "Beheer mens-AI samenwerking bij de lancering",
          "instruction": "Zet beide kaarten op de veilige status en kies de juiste eindredactiekeuze.",
          "cards": [
            {
              "id": "c5",
              "title": "AI-concept socialmedia-serie",
              "detail": "Gegenereerd door AI; nog niet geverifieerd door eindredacteur.",
              "initialColumn": "done",
              "targetColumn": "review"
            },
            {
              "id": "c6",
              "title": "WCAG-gekeurde campagnebanner",
              "detail": "Getest, voorzien van alt-tekst en akkoord.",
              "initialColumn": "review",
              "targetColumn": "done"
            }
          ],
          "versionConflicts": [
            {
              "id": "vc3",
              "section": "Socialmedia-post #2 — Duurzaamheidsclaim",
              "context": "AI schreef \"100% klimaatneutraal gecertificeerd!\", maar het product heeft alleen 40% gerecycled materiaal.",
              "correctChoiceId": "fact",
              "choices": [
                {
                  "id": "hype",
                  "label": "AI-claim laten staan voor meer likes"
                },
                {
                  "id": "fact",
                  "label": "Corrigeren naar feitelijke claim: \"gemaakt van 40% gerecycled materiaal\""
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
        "Welk risico loop je juridisch en voor je reputatie als een AI-claim \"100% klimaatneutraal\" ongezien online gaat?"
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
        "teacherRole": "Leg uit wat een WIP-limiet (Work In Progress) is: liever 2 taken netjes afronden dan 8 half open laten staan."
      },
      {
        "minutes": "25-75",
        "activity": "Praktische HTML-game (Co-Creatie Studio)",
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
      "Hoe gebruik je op stage versiegeschiedenis om een per ongeluk gewiste alinea terug te halen?"
    ],
    "differentiation": {
      "support": "Lees de context van elk versieconflict rustig na.",
      "challenge": "Laat studenten een korte checklist van 4 punten schrijven voor een \"Definition of Done\" in hun projectteam."
    },
    "solutionKey": [
      "Ronde 1: c1=review/Daan, c2=doing/Tariq, c3=done/Eva.",
      "Ronde 2: c4=review, vc1=merge, vc2=keep_legal.",
      "Ronde 3: c5=review, c6=done, vc3=fact."
    ],
    "commonMistakes": [
      "AI-concept op \"Klaar\" laten staan in Ronde 3."
    ],
    "rubric": {
      "beginner": "Verplaatst kaarten met aanwijzingen.",
      "developing": "Coördineert taken, rollen en versieconflicten zelfstandig.",
      "proficient": "Bewaakt effectieve co-creatie en voorkomt juridische en inhoudelijke AI-fouten."
    }
  }
});
