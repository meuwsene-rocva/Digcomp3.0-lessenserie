/**
 * DigComp 3.0 MBO Lessenserie — n3-p2-w5 (Projectcoördinatie onder Druk)
 * Classic IIFE-free registration via window.DigComp.registerLesson() (offline/file:// compatible).
 */
window.DigComp.registerLesson({
  "id": "n3-p2-w5",
  "level": 3,
  "pillar": 2,
  "pillarAnchor": 2,
  "week": 5,
  "title": "Projectcoördinatie onder Druk",
  "subtitle": "Hybride project met boze klant, versieconflict, lekke link en gerucht integraal oplossen",
  "durationMinutes": 90,
  "competences": [
    "2.1",
    "2.2",
    "2.3",
    "2.4",
    "2.5",
    "2.6"
  ],
  "loIds": [
    "LO2.1.24",
    "LO2.2.15",
    "LO2.3.27",
    "LO2.4.16",
    "LO2.5.14",
    "LO2.6.25"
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
      "hookTitle": "Capstone Pijler 2 (N3): Projectcoördinatie onder Druk",
      "hookScenario": "Een groot regionaal beroepenevent dreigt uit de rails te lopen: een spreker valt uit, een deelnemerslijst staat te open gedeeld en in het draaiboek botst een AI-tekst met de echte veiligheidsvoorschriften. Jij herstelt de rust in 3 fases!",
      "starterQuestions": [
        "Wat pak je onder tijdsdruk als allereerste aan: het datalek, de communicatie of de taakverdeling?",
        "Hoe blijf je als vakspecialist rustig en zorgvuldig onder druk?"
      ],
      "learningGoals": [
        "Ik coördineer communicatie, AVG-veilig delen en versiebeheer onder tijdsdruk.",
        "Ik voorkom datalekken én reputatieschade door kalm en gestructureerd te handelen.",
        "Ik rond Pijler 2 op MBO Niveau 3 zelfstandig en integraal af."
      ]
    },
    "instruction": {
      "minutes": 15,
      "demoTip": "Capstone N3-P2 koppelt M05 (Crisiscommunicatie) → M06 (Datalek dichten) → M07 (Draaiboek-conflict).",
      "cheatSheet": [
        {
          "title": "Projectcoördinatie onder druk",
          "points": [
            "1. Eerst datalek dichten (link dicht + persoonsdata weg).",
            "2. Helder en empathisch communiceren via het juiste kanaal.",
            "3. Draaiboekconflicten gecontroleerd samenvoegen."
          ]
        }
      ]
    },
    "game": {
      "minutes": 50,
      "engine": "capstone",
      "title": "Projectcoördinatie onder Druk",
      "introText": "Red het regionale beroepenevent in 3 opeenvolgende praktijksimulaties!",
      "stages": [
        {
          "title": "Ronde 1: Basis — Openbare deelnemerslijst direct beveiligen (M06)",
          "subEngine": "m06",
          "hints": [
            "Zet de link op restricted, externe cateraar op Alleen bekijken en zwartlak de medische dieetnamen/telefoonnummers (laat het aantal vegetarische lunches staan)."
          ],
          "subConfig": {
            "missionTitle": "Dicht het datalek van de deelnemerslijst",
            "instruction": "Beperk de deellink, stel rechten in en anonimiseer de privégegevens van deelnemers.",
            "initialLinkPolicy": "public_edit",
            "expectedLinkPolicy": "restricted",
            "users": [
              {
                "id": "cat",
                "name": "Externe Cateraar",
                "role": "Moet aantallen weten",
                "initialPerm": "edit",
                "expectedPerm": "view"
              }
            ],
            "documentTitle": "Lijst Deelnemers & Catering",
            "documentSegments": [
              {
                "text": "Bestelling: "
              },
              {
                "segId": "num",
                "text": "85 lunches (waarvan 12 vegetarisch, 3 glutenvrij)",
                "mustRedact": false
              },
              {
                "text": ". Persoonlijke gegevens gasten: "
              },
              {
                "segId": "pii",
                "text": "S. Bakker (06-99881122, diabetes type 1) & L. Smit (06-22334455)",
                "mustRedact": true
              },
              {
                "text": "."
              }
            ]
          }
        },
        {
          "title": "Ronde 2: Kernmissie — Deelnemers & sprekers kalm informeren (M05)",
          "subEngine": "m05",
          "hints": [
            "Kies Zakelijke e-mail, zet de 85 bezoekers in BCC en de eventmanager in CC.",
            "Vul een duidelijk onderwerp in met \"programma\" of \"update\"."
          ],
          "subConfig": {
            "missionTitle": "Verstuur een professionele programma-update naar 85 bezoekers",
            "instruction": "Kies zakelijke e-mail, zet ontvangers AVG-veilig (BCC!) en stel een heldere update op.",
            "incomingFrom": "Eventmanager",
            "incomingMessage": "Spreker 2 is ziek; workshop B schuift 30 minuten op. Mail alle 85 bezoekers snel en netjes.",
            "correctChannel": "email",
            "requireSubjectKeywords": [
              "programma",
              "update",
              "tijd"
            ],
            "recipients": [
              {
                "id": "vis",
                "name": "85 bezoekers (verzendlijst)",
                "initialRole": "cc",
                "expectedRole": "bcc"
              },
              {
                "id": "mgr",
                "name": "Eventmanager",
                "initialRole": "none",
                "expectedRole": "cc"
              }
            ],
            "messageSlots": [
              {
                "id": "u1",
                "label": "Heldere communicatie",
                "initialOptionId": "bad",
                "correctOptionId": "ok",
                "options": [
                  {
                    "id": "bad",
                    "text": "Chaos hier, spreker is ziek, kijk zelf maar wanneer je komt."
                  },
                  {
                    "id": "ok",
                    "text": "Beste bezoeker, door overmacht start workshop B om 14:30 uur in zaal 2. De overige onderdelen blijven ongewijzigd."
                  }
                ]
              }
            ]
          }
        },
        {
          "title": "Ronde 3: Verdieping — Draaiboek-taakbord & AI-conflict rechtzetten (M07)",
          "subEngine": "m07",
          "hints": [
            "Zet de programma-update in Klaar en het AI-persbericht in Review.",
            "Kies de feitelijke versie met de gecorrigeerde zaal- en tijdgegevens."
          ],
          "subConfig": {
            "missionTitle": "Synchroniseer taakbord en draaiboek voor het hele team",
            "instruction": "Verplaats de kaarten naar de juiste kolom en los het versieconflict op.",
            "cards": [
              {
                "id": "e1",
                "title": "Bezoekersmail programmawijziging",
                "detail": "Net verstuurd via BCC!",
                "initialColumn": "doing",
                "targetColumn": "done"
              },
              {
                "id": "e2",
                "title": "AI-samenvatting voor persbericht",
                "detail": "Bevat nog oude tijdstippen — eerst controleren!",
                "initialColumn": "done",
                "targetColumn": "review"
              }
            ],
            "versionConflicts": [
              {
                "id": "evc1",
                "section": "Tijdschema Zaal 2",
                "context": "AI-versie noemt nog 14:00; bijgewerkte versie noemt 14:30 + extra pauze.",
                "correctChoiceId": "updated",
                "choices": [
                  {
                    "id": "old",
                    "label": "AI-versie met 14:00 laten staan"
                  },
                  {
                    "id": "updated",
                    "label": "Bijgewerkte tijd 14:30 in zaal 2 vastleggen en oud AI-concept vervangen"
                  }
                ]
              }
            ]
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
        "Hoe zorg je dat stress op een eventdag niet leidt tot een AVG-fout zoals CC i.p.v. BCC?"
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
        "teacherRole": "Capstone N3-P2 koppelt M05 (Crisiscommunicatie) → M06 (Datalek dichten) → M07 (Draaiboek-conflict)."
      },
      {
        "minutes": "25-75",
        "activity": "Praktische HTML-game (Projectcoördinatie onder Druk)",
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
      "Welke rol zou jij in zo’n projectteam het liefst oppakken?"
    ],
    "differentiation": {
      "support": "Bespreek kort waarom Ronde 1 eerst het datalek dicht.",
      "challenge": "Laat studenten een draaiboek-checklist van 5 regels voor crisiscommunicatie schrijven."
    },
    "solutionKey": [
      "Ronde 1: restricted, cat=view, zwartlak pii.",
      "Ronde 2: email, vis=BCC, mgr=CC, onderwerp met programma/update, heldere toon.",
      "Ronde 3: e1=done, e2=review, evc1=updated."
    ],
    "commonMistakes": [
      "85 bezoekers in CC laten staan onder tijdsdruk."
    ],
    "rubric": {
      "beginner": "Voert de 3 delen uit met aanwijzingen.",
      "developing": "Coördineert privacy, communicatie en versiebeheer zelfstandig.",
      "proficient": "Houdt onder druk overzicht en levert foutloze, AVG-veilige projectcoördinatie."
    }
  }
});
