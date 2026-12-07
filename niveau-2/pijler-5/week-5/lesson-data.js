/**
 * DigComp 3.0 MBO Lessenserie — n2-p5-w5 (Helpdesk & Slimmer Werken Dag)
 * Classic IIFE-free registration via window.DigComp.registerLesson() (offline/file:// compatible).
 */
window.DigComp.registerLesson({
  "id": "n2-p5-w5",
  "level": 2,
  "pillar": 5,
  "pillarAnchor": 5,
  "week": 5,
  "title": "Helpdesk & Slimmer Werken Dag",
  "subtitle": "Storingen verhelpen, werkplek aanpassen, proces verbeteren en leerdoel kiezen",
  "durationMinutes": 90,
  "competences": [
    "5.1",
    "5.2",
    "5.3",
    "5.4"
  ],
  "loIds": [
    "LO5.1.09",
    "LO5.2.09",
    "LO5.3.09",
    "LO5.4.09"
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
      "hookTitle": "Capstone Pijler 5: Helpdesk & Slimmer Werken Dag",
      "hookScenario": "Op de jaarlijkse \"Slimmer Werken Dag\" bij Buurtzorg & Servicepunt los je een printer-/netwerkstoring op, verbeter je een werkproces met een stroomschema én stel je een veilige AI-hulp prompt op voor de helpdesk.",
      "starterQuestions": [
        "Hoe versterken storingen oplossen, slimmer organiseren en blijven leren elkaar op de werkvloer?",
        "Welke vaardigheid uit Pijler 5 gaf jou het meeste zelfvertrouwen?"
      ],
      "learningGoals": [
        "Ik los zelfstandig een werkplekstoring op met systematische diagnose.",
        "Ik ontwerp een logische procesverbetering met menselijke controle.",
        "Ik gebruik een AI-schrijfhulp AVG-veilig om een heldere storingskaart te maken."
      ]
    },
    "instruction": {
      "minutes": 15,
      "demoTip": "Deze laatste Niveau-2 capstone combineert M16 (Helpdesk) → M12 (Workflow) → M10 (AI Prompt-Lab).",
      "cheatSheet": [
        {
          "title": "Eindcheck Pijler 5",
          "points": [
            "1. Diagnose vóór conclusie.",
            "2. Proces verbeteren mét menselijke controle.",
            "3. AI-handleiding altijd zonder klantdata én menselijk nagelezen."
          ]
        }
      ]
    },
    "game": {
      "minutes": 50,
      "engine": "capstone",
      "title": "Helpdesk & Slimmer Werken Dag",
      "introText": "Voltooi de 3 integrale opdrachten van de Helpdesk & Slimmer Werken Dag!",
      "stages": [
        {
          "title": "Ronde 1: Basis — Helpdeskticket: barcodescanner typt niets",
          "subEngine": "m16",
          "hints": [
            "Voer minstens 2 diagnosechecks uit (USB-aansluiting + Test in Kladblok).",
            "De USB-stekker zit los aan de achterkant van de pc!"
          ],
          "subConfig": {
            "mode": "diagnostics",
            "missionTitle": "Ticket #299: Barcodescanner werkt niet meer aan de balie",
            "instruction": "Voer diagnosechecks uit, kies de oorzaak en vink de juiste herstelstappen aan.",
            "ticketText": "Collega: \"Als ik een pasje scan hoor ik geen piepje en verschijnt er niets in beeld.\"",
            "minProbesRequired": 2,
            "probes": [
              {
                "id": "s1",
                "label": "Check USB-stekker & lampje scanner",
                "output": "Lampje op scanner is uit; USB-kabel is losgeraakt achter de monitor."
              },
              {
                "id": "s2",
                "label": "Test invoer in Kladblok",
                "output": "Geen tekeninvoer omdat scanner geen stroom/verbinding heeft."
              }
            ],
            "rootCauseOptions": [
              {
                "value": "usb",
                "label": "USB-kabel van de scanner zit los"
              },
              {
                "value": "internet",
                "label": "Het internet is uitgevallen"
              }
            ],
            "correctRootCause": "usb",
            "fixSteps": [
              {
                "id": "fx1",
                "label": "Steek USB-kabel stevig in de poort en wacht op piepje",
                "required": true
              },
              {
                "id": "fx2",
                "label": "Scan een testkaart in Kladblok ter controle",
                "required": true
              }
            ]
          }
        },
        {
          "title": "Ronde 2: Kernmissie — Storingsmeldings-workflow verbeteren",
          "subEngine": "m12",
          "hints": [
            "Volgorde: Storing melden met foto/foutcode → ALS simpel (kabel/herstart) → los direct op → Menselijke controle IT bij complexe storing → Sluit ticket + noteer oplossing."
          ],
          "subConfig": {
            "missionTitle": "Bouw de verbeterde storingsworkflow voor de afdeling",
            "instruction": "Zet de 4 stappen logisch achter elkaar en draai de simulatie.",
            "blocks": [
              {
                "id": "w1",
                "label": "1. Leg foutmelding en al geteste stappen vast",
                "kind": "action"
              },
              {
                "id": "w2",
                "label": "2. ALS basisstoring (kabel/cache) → los zelf op met spiekkaart",
                "kind": "condition"
              },
              {
                "id": "w3",
                "label": "3. MENSELIJKE CONTROLE: complexe storing escaleren naar IT-beheer",
                "kind": "human"
              },
              {
                "id": "w4",
                "label": "4. Noteer oplossing in de team-kennisbank",
                "kind": "action"
              }
            ],
            "expectedSequence": [
              "w1",
              "w2",
              "w3",
              "w4"
            ],
            "testCases": [
              {
                "label": "Terugkerende printerstoring",
                "input": "Foutcode E04",
                "expectedOutput": "Wordt netjes gedocumenteerd zodat elke collega het volgende keer direct kan oplossen.",
                "requireBlocksInOrder": [
                  "w1",
                  "w2",
                  "w3",
                  "w4"
                ]
              }
            ]
          }
        },
        {
          "title": "Ronde 3: Verdieping — Korte storingskaart schrijven met AI-hulp",
          "subEngine": "m10",
          "hints": [
            "Haal het telefoonnummer van de beheerder uit de prompt.",
            "Selecteer de 2 goede bouwblokken, genereer en herstel het foute AI-advies om de scanner met nat water schoon te maken."
          ],
          "subConfig": {
            "missionTitle": "Maak een veilige 1-pagina spiekkaart voor de barcodescanner",
            "instruction": "Verwijder privégegevens uit de prompt, bouw de prompt, genereer en corrigeer de onveilige AI-tip.",
            "initialPrompt": "Maak een korte uitleg voor de barcodescanner (bel anders Jan op 06-11223344).",
            "promptBlocks": [
              {
                "id": "p1",
                "label": "Taal: korte B1-stappen voor baliemedewerkers",
                "snippet": "Schrijf 4 korte B1-stappen.",
                "required": true
              },
              {
                "id": "p2",
                "label": "Veiligheid: geen gevaarlijke schoonmaaktips",
                "snippet": "Geef veilige onderhoudstips voor elektronica.",
                "required": true
              }
            ],
            "aiDraftIssues": [
              {
                "id": "ai1",
                "flawedText": "Stap 4: Spoel de USB-scanner elke vrijdag af onder de warme kraan met afwasmiddel.",
                "correctedText": "Stap 4: Maak het leesvenster voorzichtig schoon met een droge of licht vochtige microvezeldoek (nooit onder water!).",
                "explanation": "Water en elektronica veroorzaken kortsluiting!"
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
        "Wat is het grote voordeel van oplossingen vastleggen in een team-kennisbank?"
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
        "teacherRole": "Deze laatste Niveau-2 capstone combineert M16 (Helpdesk) → M12 (Workflow) → M10 (AI Prompt-Lab)."
      },
      {
        "minutes": "25-75",
        "activity": "Praktische HTML-game (Helpdesk & Slimmer Werken Dag)",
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
      "Hoe merk je na 5 pijlers (25 lessen) dat je digitaal sterker staat op MBO-2 niveau?"
    ],
    "differentiation": {
      "support": "Bespreek kort welke engine elke ronde gebruikt.",
      "challenge": "Laat studenten één echte storing van hun eigen stage uitwerken tot een korte kennisbankkaart."
    },
    "solutionKey": [
      "Ronde 1: usb + beide herstelstappen.",
      "Ronde 2: w1→w2→w3→w4.",
      "Ronde 3: verwijder 06-nummer, kies p1+p2, genereer, herstel water-schoonmaaktip."
    ],
    "commonMistakes": [
      "Het 06-nummer in de prompt laten staan in Ronde 3."
    ],
    "rubric": {
      "beginner": "Rondt de 3 taken af met steun.",
      "developing": "Lost storingen op, verbetert processen en redigeert AI-documentatie zelfstandig.",
      "proficient": "Fungeert op MBO-2 niveau als een betrouwbare, probleemoplossende digitale collega."
    }
  }
});
