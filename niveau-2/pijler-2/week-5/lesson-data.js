/**
 * DigComp 3.0 MBO Lessenserie — n2-p2-w5 (Stage-Projectweek)
 * Classic IIFE-free registration via window.DigComp.registerLesson() (offline/file:// compatible).
 */
window.DigComp.registerLesson({
  "id": "n2-p2-w5",
  "level": 2,
  "pillar": 2,
  "pillarAnchor": 2,
  "week": 5,
  "title": "Stage-Projectweek",
  "subtitle": "Integraal samenwerken, veilig delen en professioneel communiceren in een stageproject",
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
    "LO2.1.19",
    "LO2.2.12",
    "LO2.3.21",
    "LO2.4.10",
    "LO2.5.09",
    "LO2.6.17"
  ],
  "ksaTags": [
    "Kennis",
    "Vaardigheid",
    "Houding"
  ],
  "aiFocus": "AI-Impliciet",
  "mboLinks": [
    "Keuzedeel K0022",
    "Loopbaan & Burgerschap"
  ],
  "phases": {
    "intro": {
      "minutes": 10,
      "hookTitle": "Capstone Pijler 2: Stage-Projectweek buurtactiviteit",
      "hookScenario": "In de laatste week van Pijler 2 organiseer je met een projectgroep een buurtontbijt bij Zorgcentrum De Eik. Je verstuurt een AVG-veilige uitnodiging, schermt een bewonerslijst af en rondt het team-taakbord inclusief versieconflict af.",
      "starterQuestions": [
        "Welke 3 fouten kunnen een teamproject digitaal laten ontsporen?",
        "Hoe werken communicatie, privacy en taakverdeling samen in een project?"
      ],
      "learningGoals": [
        "Ik combineer respectvolle communicatie, AVG-veilig delen en gezamenlijk taakbeheer in één projectmissie.",
        "Ik voorkom datalekken bij het uitnodigen en delen van bewonersgegevens.",
        "Ik breng een gezamenlijk taakbord en document zonder conflicten naar de eindstreep."
      ]
    },
    "instruction": {
      "minutes": 15,
      "demoTip": "Wijs erop dat deze Week-5 Capstone achtereenvolgens M05, M06 en M07 combineert.",
      "cheatSheet": [
        {
          "title": "Projectweek-checklist Pijler 2",
          "points": [
            "1. Externe mailadressen in BCC + nette toon.",
            "2. Publieke link dicht + gevoelige bewonersdata zwartlakken.",
            "3. Taken op Review/Klaar + versieconflict netjes samenvoegen."
          ]
        }
      ]
    },
    "game": {
      "minutes": 50,
      "engine": "capstone",
      "title": "Stage-Projectweek",
      "introText": "Voltooi de 3 projectmissies van de Stage-Projectweek bij Zorgcentrum De Eik!",
      "stages": [
        {
          "title": "Ronde 1: Basis — Uitnodiging naar familieleden (BCC & toon)",
          "subEngine": "m05",
          "hints": [
            "Kies Zakelijke e-mail, zet familieleden in BCC en coördinator in CC.",
            "Vul een onderwerp in met \"buurtontbijt\" of \"uitnodiging\"."
          ],
          "subConfig": {
            "missionTitle": "Nodig familieleden AVG-veilig uit voor het buurtontbijt",
            "instruction": "Stuur een nette uitnodiging via het juiste kanaal met veilige BCC-instelling.",
            "incomingFrom": "Projectcoördinator",
            "incomingMessage": "Mail de 18 familieleden over het buurtontbijt van zaterdag 09:30 uur.",
            "correctChannel": "email",
            "requireSubjectKeywords": [
              "buurtontbijt",
              "uitnodiging"
            ],
            "recipients": [
              {
                "id": "fam",
                "name": "18 familieleden (e-maillijst)",
                "initialRole": "cc",
                "expectedRole": "bcc"
              },
              {
                "id": "coord",
                "name": "Coördinator Zorgcentrum",
                "initialRole": "none",
                "expectedRole": "cc"
              }
            ],
            "messageSlots": [
              {
                "id": "s1",
                "label": "Aanhef & toon",
                "initialOptionId": "bad",
                "correctOptionId": "ok",
                "options": [
                  {
                    "id": "bad",
                    "text": "Hoi, zaterdag ontbijt, wees op tijd."
                  },
                  {
                    "id": "ok",
                    "text": "Beste familieleden, u bent zaterdag om 09:30 uur van harte welkom bij ons buurtontbijt."
                  }
                ]
              }
            ]
          }
        },
        {
          "title": "Ronde 2: Kernmissie — Dieetlijst delen zonder privégegevens",
          "subEngine": "m06",
          "hints": [
            "Zet de deellink op Alleen uitgenodigd en de bakker op Alleen bekijken.",
            "Zwartlak het BSN en kamer-/telefoonnummer van de bewoner, maar laat \"glutenvrij brood\" zichtbaar!"
          ],
          "subConfig": {
            "missionTitle": "Deel alleen de nodige dieetwensen met de externe bakker",
            "instruction": "Stel de minimale rechten in en anonimiseer de privégegevens van de bewoner.",
            "initialLinkPolicy": "public_edit",
            "expectedLinkPolicy": "restricted",
            "users": [
              {
                "id": "bak",
                "name": "Bakkerij Brood & Co (Extern)",
                "role": "Levert broodjes",
                "initialPerm": "edit",
                "expectedPerm": "view"
              }
            ],
            "documentTitle": "Bestellijst Buurtontbijt",
            "documentSegments": [
              {
                "text": "Dieetwens: "
              },
              {
                "segId": "dieet",
                "text": "2× glutenvrij brood, 10× volkoren",
                "mustRedact": false
              },
              {
                "text": ". Bewoner: "
              },
              {
                "segId": "naam",
                "text": "Mevr. De Vries, BSN 234567891, kamer 14",
                "mustRedact": true
              },
              {
                "text": "."
              }
            ]
          }
        },
        {
          "title": "Ronde 3: Verdieping — Laatste sprint op het taakbord & versieconflict",
          "subEngine": "m07",
          "hints": [
            "Zet de boodschappen in Klaar en het programmaboekje in Review.",
            "Kies de samengevoegde versie zodat zowel tijdstip als rolstoeltoegang kloppen."
          ],
          "subConfig": {
            "missionTitle": "Rond het team-taakbord en draaiboek af",
            "instruction": "Werk de status van de taken bij en los het laatste versieconflict op.",
            "cards": [
              {
                "id": "p1",
                "title": "Boodschappen & servies klaarzetten",
                "detail": "Staat al klaar in de keuken!",
                "initialColumn": "doing",
                "targetColumn": "done"
              },
              {
                "id": "p2",
                "title": "Programmaboekje eindcontrole",
                "detail": "Wacht nog op laatste check door coördinator.",
                "initialColumn": "backlog",
                "targetColumn": "review"
              }
            ],
            "versionConflicts": [
              {
                "id": "pvc1",
                "section": "Welkom & Toegankelijkheid",
                "context": "Versie A bevat de juiste aanvangstijd 09:30; Versie B voegde de rolstoelingang toe.",
                "correctChoiceId": "both",
                "choices": [
                  {
                    "id": "a",
                    "label": "Alleen Versie A (rolstoelingang vervalt)"
                  },
                  {
                    "id": "both",
                    "label": "Samenvoegen: aanvang 09:30 + drempelvrije rolstoelingang aan achterzijde"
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
        "Welk onderdeel uit Pijler 2 ga je als eerste toepassen in je volgende groepsopdracht?"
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
        "teacherRole": "Wijs erop dat deze Week-5 Capstone achtereenvolgens M05, M06 en M07 combineert."
      },
      {
        "minutes": "25-75",
        "activity": "Praktische HTML-game (Stage-Projectweek)",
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
      "Hoe zorg je dat een externe leverancier precies genoeg weet zonder privacy te schenden?"
    ],
    "differentiation": {
      "support": "Loop elke overgang tussen de 3 deelmissies kort na.",
      "challenge": "Laat studenten een 5-regelige teamafspraak opstellen voor veilig digitaal samenwerken."
    },
    "solutionKey": [
      "Ronde 1: Email, Familie=BCC, Coördinator=CC, nette uitnodiging.",
      "Ronde 2: Link=restricted, Bakker=view, zwartlak bewoner/BSN/kamer, laat dieet staan.",
      "Ronde 3: Boodschappen=Klaar, Programmaboekje=Review, conflict=Samenvoegen."
    ],
    "commonMistakes": [
      "Dieetwens zwartlakken zodat de bakker niet weet wat te leveren."
    ],
    "rubric": {
      "beginner": "Voert de 3 projectstappen uit met begeleiding.",
      "developing": "Combineert veilig mailen, AVG-redactie en Kanban zelfstandig.",
      "proficient": "Coördineert een volledig veilig en foutloos teamproject op MBO-2 niveau."
    }
  }
});
