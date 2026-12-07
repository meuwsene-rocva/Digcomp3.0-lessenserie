/**
 * DigComp 3.0 MBO Lessenserie — n3-p4-w2 (AVG-Werkvloer Inspector)
 * Classic IIFE-free registration via window.DigComp.registerLesson() (offline/file:// compatible).
 */
window.DigComp.registerLesson({
  "id": "n3-p4-w2",
  "level": 3,
  "pillar": 4,
  "pillarAnchor": 4,
  "week": 2,
  "title": "AVG-Werkvloer Inspector",
  "subtitle": "Privacyrisico’s in werkprocessen en AI-tools opsporen en AVG-rechten toepassen",
  "durationMinutes": 90,
  "competences": [
    "4.2"
  ],
  "loIds": [
    "LO4.2.18",
    "LO4.2.20",
    "LO4.2.22",
    "LO4.2.23"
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
      "hookTitle": "AVG-Werkvloer Inspector: shadow-AI, cameratoezicht & datalekken",
      "hookScenario": "Als vakspecialist voer je een periodieke AVG-ronde uit op de afdeling. Collega’s gebruiken ongemerkt een eigen gratis AI-notuleerapp in klantgesprekken (\"shadow-AI\"), er slingeren geprinte dossiers rond en een verwerkersovereenkomst ontbreekt.",
      "starterQuestions": [
        "Wat is \"shadow-AI\" en waarom vormt het een groot AVG-risico op de werkvloer?",
        "Binnen hoeveel uur moet een ernstig datalek gemeld worden bij de Autoriteit Persoonsgegevens?"
      ],
      "learningGoals": [
        "Ik herken AVG-risico’s op de werkvloer: shadow-AI, onbeveiligde printouts, missende grondslag en datalekken.",
        "Ik stel technische en organisatorische privacymaatregelen (clean desk, opt-out AI-training, 72-uur meldplicht) correct in.",
        "Ik classificeer dagelijkse AVG-dilemma’s correct voor mijn team."
      ]
    },
    "instruction": {
      "minutes": 15,
      "demoTip": "Benoem de 72-uur meldplicht voor datalekken en leg uit waarom een eigen gratis AI-app zonder verwerkersovereenkomst verboden is voor klantdata.",
      "cheatSheet": [
        {
          "title": "AVG-Werkvloer Inspectie (MBO-3)",
          "points": [
            "Geen klant- of patiëntdata in gratis AI-tools zonder verwerkersovereenkomst.",
            "Clean desk & clean screen: geen gevoelige dossiers onbeheerd laten liggen.",
            "Datalek (bijv. mail naar verkeerde ontvanger of verloren USB)? Direct intern melden (72-uursklok!)."
          ]
        }
      ]
    },
    "game": {
      "minutes": 50,
      "engine": "m08",
      "title": "AVG-Werkvloer Inspector",
      "introText": "Inspecteer de afdeling en neem de juiste AVG-maatregelen als AVG-Werkvloer Inspector!",
      "stages": [
        {
          "title": "Ronde 1: Basis — Shadow-AI & Clean Desk op orde brengen",
          "hints": [
            "Zet Clean Desk, Zakelijke AI met opt-out van training en 72-uur meldprotocol AAN.",
            "Zet Gratis privé-AI-notuleerapp voor klantgesprekken UIT."
          ],
          "missionTitle": "Richt de AVG-werkafspraken voor de afdeling in",
          "instruction": "Activeer alle vereiste AVG-beschermingen en schakel de risicovolle praktijk uit.",
          "toggles": [
            {
              "id": "cd",
              "label": "Clean Desk & Clean Screen beleid (vergrendelen bij weglopen)",
              "initialValue": false,
              "expectedValue": true
            },
            {
              "id": "aiopt",
              "label": "Alleen goedgekeurde zakelijke AI gebruiken waarbij trainingsdata-opslag UIT staat",
              "initialValue": false,
              "expectedValue": true
            },
            {
              "id": "meld",
              "label": "Intern datalek-meldloket hanteren (binnen 24u intern / 72u AP)",
              "initialValue": false,
              "expectedValue": true
            },
            {
              "id": "shadow",
              "label": "Gratis privé-AI-notuleerbot laten meeluisteren bij vertrouwelijke klantgesprekken",
              "initialValue": true,
              "expectedValue": false
            }
          ]
        },
        {
          "title": "Ronde 2: Kernmissie — AVG-dilemma’s op de werkvloer beoordelen",
          "hints": [
            "Een verkeerd verstuurde e-mail met klantgegevens is een datalek → direct intern melden + ontvanger vragen te verwijderen.",
            "Gegevens verzamelen voor een nieuwsbrief zonder opt-in/grondslag mag niet onder de AVG."
          ],
          "missionTitle": "Beoordeel 2 concrete AVG-situaties op de werkvloer",
          "instruction": "Kies voor beide dilemma’s de juridisch juiste aanpak.",
          "classifications": [
            {
              "id": "dl",
              "title": "Een collega mailde per ongeluk een Excel met 40 klantadressen naar de verkeerde externe persoon",
              "scenario": "Wat moet je direct doen?",
              "expectedValue": "report_breach",
              "options": [
                {
                  "value": "quiet",
                  "label": "Stilhouden in de hoop dat niemand het merkt"
                },
                {
                  "value": "report_breach",
                  "label": "Direct melden bij privacy-contactpersoon/FG (datalekregister) en ontvanger vragen bestand direct te wissen"
                }
              ]
            },
            {
              "id": "gr",
              "title": "Een verkoper wil alle e-mailadressen van garantiebonnen automatisch op een commerciële reclamelijst zetten",
              "scenario": "Klanten hebben geen toestemming gegeven voor reclame.",
              "expectedValue": "need_consent",
              "options": [
                {
                  "value": "allow",
                  "label": "Mag altijd, want we hebben hun e-mailadres al"
                },
                {
                  "value": "need_consent",
                  "label": "Niet toegestaan zonder geldige AVG-grondslag / duidelijke opt-in en afmeldlink"
                }
              ]
            }
          ]
        },
        {
          "title": "Ronde 3: Verdieping — Verwerkersovereenkomst & bijzondere gegevens",
          "hints": [
            "Zet verwerkersovereenkomst en dataminimalisatie AAN; zet vingerafdruk-inklokken zonder zwaarwegende grondslag UIT.",
            "Classificeer biometrische gegevens als bijzonder persoonsgegeven (verboden tenzij strikte wettelijke uitzondering)."
          ],
          "missionTitle": "Toets een nieuw personeelssysteem op bijzondere persoonsgegevens",
          "instruction": "Stel de AVG-randvoorwaarden in en beoordeel het voorstel voor vingerafdruk-tijdregistratie.",
          "toggles": [
            {
              "id": "dpa",
              "label": "Verwerkersovereenkomst afsluiten vóór een externe cloudleverancier klantdata verwerkt",
              "initialValue": false,
              "expectedValue": true
            },
            {
              "id": "min",
              "label": "Alleen noodzakelijke velden opslaan (geen BSN vragen voor een simpele klantenkaart)",
              "initialValue": false,
              "expectedValue": true
            }
          ],
          "classifications": [
            {
              "id": "bio",
              "title": "Een filiaal wil medewerkers verplichten met hun vingerafdruk in te klokken bij de kassa",
              "scenario": "Een gewone toegangspas of pincode werkt ook prima.",
              "expectedValue": "forbidden_biometric",
              "options": [
                {
                  "value": "ok",
                  "label": "Prima, vingerafdrukken zijn altijd handig voor personeelsregistratie"
                },
                {
                  "value": "forbidden_biometric",
                  "label": "Niet toegestaan: biometrie is een bijzonder persoonsgegeven en hier niet noodzakelijk (gebruik pas/pincode)"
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
        "Waarom mag een winkel medewerkers niet verplichten om met hun vingerafdruk in te klokken voor een kassa?"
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
        "teacherRole": "Benoem de 72-uur meldplicht voor datalekken en leg uit waarom een eigen gratis AI-app zonder verwerkersovereenkomst verboden is voor klantdata."
      },
      {
        "minutes": "25-75",
        "activity": "Praktische HTML-game (AVG-Werkvloer Inspector)",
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
      "Welke gratis apps of AI-tools worden in de praktijk soms ongemerkt gebruikt met werkgegevens?"
    ],
    "differentiation": {
      "support": "Bespreek het begrip \"bijzondere persoonsgegevens\" met 3 voorbeelden (gezondheid, biometrie, religie).",
      "challenge": "Laat studenten opzoeken hoe een echt datalek bij de Autoriteit Persoonsgegevens wordt beoordeeld."
    },
    "solutionKey": [
      "Ronde 1: cd+aiopt+meld AAN, shadow UIT.",
      "Ronde 2: report_breach + need_consent.",
      "Ronde 3: dpa+min AAN, forbidden_biometric."
    ],
    "commonMistakes": [
      "Denken dat vingerafdruk-inklokken voor gemak altijd mag."
    ],
    "rubric": {
      "beginner": "Herken basisregels rondom clean desk met hulp.",
      "developing": "Spoor shadow-AI, datalekken en ontbrekende grondslagen zelfstandig op.",
      "proficient": "Voert een degelijke werkvloer-AVG-inspectie uit en adviseert collega’s helder."
    }
  }
});
