/**
 * DigComp 3.0 MBO Lessenserie — n3-p5-w5 (Team-Support & Innovatie-Missie)
 * Classic IIFE-free registration via window.DigComp.registerLesson() (offline/file:// compatible).
 */
window.DigComp.registerLesson({
  "id": "n3-p5-w5",
  "level": 3,
  "pillar": 5,
  "pillarAnchor": 5,
  "week": 5,
  "title": "Team-Support & Innovatie-Missie",
  "subtitle": "Storing oplossen, inclusieve werkplek inrichten, proces vernieuwen en team bijscholen",
  "durationMinutes": 90,
  "competences": [
    "5.1",
    "5.2",
    "5.3",
    "5.4"
  ],
  "loIds": [
    "LO5.1.12",
    "LO5.2.12",
    "LO5.3.11",
    "LO5.4.13"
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
      "hookTitle": "Capstone Pijler 5 (N3): Team-Support & Innovatie-Missie",
      "hookScenario": "In de eindopdracht van MBO Niveau 3 los je een team-brede netwerkstoring op (5.1), ontwerp je een geautomatiseerde verbeterworkflow met menselijk toezicht (5.3) én stel je een AVG-veilige innovatie-handleiding op met AI-redactie (5.2/5.4).",
      "starterQuestions": [
        "Hoe verbind je dagelijkse storingshulp direct aan structurele procesverbetering?",
        "Welke vaardigheden uit alle 5 pijlers van Niveau 3 komen hier samen?"
      ],
      "learningGoals": [
        "Ik los zelfstandig een teamstoring op, borg de structurele procesverbetering en documenteer die helder.",
        "Ik combineer probleemoplossing, creativiteit en veilige mens-AI samenwerking op MBO-3 niveau.",
        "Ik rond alle 5 pijlers van MBO Niveau 3 aantoonbaar af."
      ]
    },
    "instruction": {
      "minutes": 15,
      "demoTip": "Capstone N3-P5 koppelt M16 (Team-support) → M12 (Procesverbetering) → M10 (AI-handleiding redigeren).",
      "cheatSheet": [
        {
          "title": "Eindcheck Niveau 3",
          "points": [
            "1. Diagnose op feiten en veilig herstel.",
            "2. Structurele verbetering met noodrem/menselijke controle.",
            "3. Handleiding zonder privégegevens én foutloos nagelezen."
          ]
        }
      ]
    },
    "game": {
      "minutes": 50,
      "engine": "capstone",
      "title": "Team-Support & Innovatie-Missie",
      "introText": "Voltooi de 3 geïntegreerde missies van de Team-Support & Innovatie-Missie!",
      "stages": [
        {
          "title": "Ronde 1: Basis — Gedeelde cloudmap synchroniseert niet meer (M16)",
          "subEngine": "m16",
          "hints": [
            "Voer schijfruimte- en sync-client check uit.",
            "De lokale C-schijf zit 100% vol door 40 GB aan oude video-exports!"
          ],
          "subConfig": {
            "mode": "diagnostics",
            "missionTitle": "Ticket #399: Cloud-synchronisatie op gedeelde afdelings-pc staat stil",
            "instruction": "Voer 2 probes uit, stel de oorzaak vast en voer het veilige herstel uit.",
            "ticketText": "Team: \"Nieuwe offertes verschijnen niet meer bij collega’s; het cloud-icoon toont een rood kruis.\"",
            "minProbesRequired": 2,
            "probes": [
              {
                "id": "c1",
                "label": "Check lokale schijfruimte (C:)",
                "output": "C-schijf: 0 MB vrij! Map Downloads bevat 42 GB aan dubbele oude video-exports."
              },
              {
                "id": "c2",
                "label": "Check internetverbinding & cloudstatus",
                "output": "Internet werkt prima; cloudservice geeft melding \"Onvoldoende lokale schijfruimte voor sync\"."
              }
            ],
            "rootCauseOptions": [
              {
                "value": "diskfull",
                "label": "Lokale schijf is vol door oude dubbele downloads, waardoor sync blokkeert"
              },
              {
                "value": "hack",
                "label": "Alle bedrijfsbestanden zijn gegijzeld"
              }
            ],
            "correctRootCause": "diskfull",
            "fixSteps": [
              {
                "id": "fx1",
                "label": "Verwijder geverifieerde dubbele oude video-exports uit Downloads en leeg prullenbak",
                "required": true
              },
              {
                "id": "fx2",
                "label": "Herstart de cloud-sync en controleer dat nieuwe offertes weer bijwerken",
                "required": true
              }
            ]
          }
        },
        {
          "title": "Ronde 2: Kernmissie — Automatische schijf- & archiefwaarschuwing bouwen (M12)",
          "subEngine": "m12",
          "hints": [
            "Volgorde: Wekelijkse schijfcheck → ALS vrij < 15% → Stuur waarschuwing naar team → Menselijke controle vóór opschonen → Log resultaat."
          ],
          "subConfig": {
            "missionTitle": "Voorkom herhaling met een slimme opslag-bewakingsflow",
            "instruction": "Zet de 4 preventiestappen in volgorde en laat blind automatisch wissen weg!",
            "blocks": [
              {
                "id": "p1",
                "label": "1. Controleer wekelijks vrije schijfruimte en oude tijdelijke bestanden",
                "kind": "action"
              },
              {
                "id": "p2",
                "label": "2. ALS vrije ruimte < 15% → stuur melding naar afdelingscontactpersoon",
                "kind": "condition"
              },
              {
                "id": "p3",
                "label": "3. MENSELIJKE CONTROLE: controleer welke bestanden veilig weg mogen",
                "kind": "human"
              },
              {
                "id": "p4",
                "label": "4. Ruim op, verifieer cloud-sync en noteer in logboek",
                "kind": "action"
              },
              {
                "id": "p5",
                "label": "Wis automatisch elke vrijdag alle bestanden ouder dan 7 dagen zonder controle",
                "kind": "action"
              }
            ],
            "expectedSequence": [
              "p1",
              "p2",
              "p3",
              "p4"
            ],
            "forbiddenBlockIds": [
              "p5"
            ],
            "testCases": [
              {
                "label": "Schijf op 10% vrij",
                "input": "Vrij = 10%",
                "expectedOutput": "Waarschuwing gestuurd, medewerker keurt opschoning goed zonder dataverlies!",
                "requireBlocksInOrder": [
                  "p1",
                  "p2",
                  "p3",
                  "p4"
                ]
              }
            ]
          }
        },
        {
          "title": "Ronde 3: Verdieping — Korte team-instructie met AI opstellen & redigeren (M10)",
          "subEngine": "m10",
          "hints": [
            "Verwijder het privé e-mailadres uit de prompt, kies beide verplichte bouwblokken, genereer en herstel de foute instructie om de hele map Documenten te verwijderen."
          ],
          "subConfig": {
            "missionTitle": "Maak een veilige 1-pagina handleiding \"Cloud-sync controleren\"",
            "instruction": "Schoon de prompt op, genereer en herstel het gevaarlijke AI-advies.",
            "initialPrompt": "Schrijf een korte teamhandleiding voor cloud-sync herstel (vragen aan tim.prive@gmail.com).",
            "promptBlocks": [
              {
                "id": "a1",
                "label": "Helder stappenplan met veiligheidswaarschuwing",
                "snippet": "Geef 4 heldere stappen zonder risico op dataverlies.",
                "required": true
              },
              {
                "id": "a2",
                "label": "Geen privégegevens van collega’s",
                "snippet": "Verwijs naar het algemene interne supportloket.",
                "required": true
              }
            ],
            "aiDraftIssues": [
              {
                "id": "ai1",
                "flawedText": "Stap 2: Verwijder de volledige map \"Documenten\" om snel ruimte te maken.",
                "correctedText": "Stap 2: Controleer uitsluitend grote tijdelijke bestanden in Downloads en verifieer eerst of alles in de cloud staat.",
                "explanation": "De hele map Documenten wissen zou onherstelbaar dataverlies veroorzaken!"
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
        "Wat heb jij als vakspecialist geleerd over het verbinden van techniek, menselijke controle en duidelijk communiceren?"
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
        "teacherRole": "Capstone N3-P5 koppelt M16 (Team-support) → M12 (Procesverbetering) → M10 (AI-handleiding redigeren)."
      },
      {
        "minutes": "25-75",
        "activity": "Praktische HTML-game (Team-Support & Innovatie-Missie)",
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
      "Hoe kun je deze aanpak inzetten tijdens je examen of BPV-eindopdracht?"
    ],
    "differentiation": {
      "support": "Loop kort de 3 rondes langs als mini-project.",
      "challenge": "Laat studenten ook benoemen welke groene ICT-winst (4.4) ontstaat door geen 42 GB dubbele video’s te bewaren."
    },
    "solutionKey": [
      "Ronde 1: diskfull + fx1/fx2.",
      "Ronde 2: p1→p2→p3→p4 (geen p5).",
      "Ronde 3: verwijder mail, a1+a2, fix map Documenten wissen."
    ],
    "commonMistakes": [
      "Automatisch wissen zonder menselijke controle toevoegen in Ronde 2."
    ],
    "rubric": {
      "beginner": "Rondt de missie af met coaching.",
      "developing": "Lost storing op, voorkomt herhaling en documenteert veilig.",
      "proficient": "Fungeert op volledig MBO-3 vakniveau als zelfstandige, innovatieve team-ondersteuner."
    }
  }
});
