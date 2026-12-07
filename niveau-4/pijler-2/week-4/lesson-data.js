/**
 * DigComp 3.0 MBO Lessenserie — n4-p2-w4 (Digitale Rechten, EU AI Act & Organisatie-Reputatie)
 * Classic IIFE-free registration via window.DigComp.registerLesson() (offline/file:// compatible).
 */
window.DigComp.registerLesson({
  "id": "n4-p2-w4",
  "level": 4,
  "pillar": 2,
  "pillarAnchor": 2,
  "week": 4,
  "title": "Digitale Rechten, EU AI Act & Organisatie-Reputatie",
  "subtitle": "Verboden en hoog-risico AI toetsen aan wetgeving en identiteitsbeleid ontwerpen",
  "durationMinutes": 90,
  "competences": [
    "2.3",
    "2.6"
  ],
  "loIds": [
    "LO2.3.25",
    "LO2.3.26",
    "LO2.3.30",
    "LO2.3.33",
    "LO2.6.24",
    "LO2.6.27",
    "LO2.6.28"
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
      "hookTitle": "Digitale Rechten, EU AI Act & Organisatie-Reputatie (2.3 & 2.6)",
      "hookScenario": "Als specialist beoordeel je nieuwe AI-toepassingen van jouw organisatie aan de hand van de Europese AI-verordening (EU AI Act: Verboden / Hoog risico / Beperkt risico / Minimaal risico) én borg je organisatie-reputatie en digitale rechten.",
      "starterQuestions": [
        "Welke AI-praktijken zijn in de Europese Unie expliciet VERBODEN (zoals emotieherkenning op werk/school en social scoring)?",
        "Welke extra plichten gelden bij een Hoog-Risico AI-systeem (zoals werving/selectie of kredietbeoordeling)?"
      ],
      "learningGoals": [
        "Ik classificeer praktijk-AI-systemen accuraat in de 4 risicocategorieën van de EU AI Act.",
        "Ik herken verboden praktijken (Art. 5) en transparantie- & geletterdheidsplichten (Art. 4 & Art. 50).",
        "Ik borg digitale burgerrechten en organisatie-reputatie door transparante governance."
      ]
    },
    "instruction": {
      "minutes": 15,
      "demoTip": "Teken de 4-laags piramide van de EU AI Act op het bord: 1) Verboden (Art. 5), 2) Hoog risico (Annex III), 3) Beperkt risico (transparantieplicht), 4) Minimaal risico.",
      "cheatSheet": [
        {
          "title": "EU AI Act Risicopiramide (MBO-4)",
          "points": [
            "VERBODEN: emotieherkenning op werkplek/onderwijs, social scoring, ongerichte gezichtsscraping.",
            "HOOG RISICO: HR-werving/selectie, toelating onderwijs, kredietscoring (vereist menselijk toezicht, kwaliteitsdata, risicobeheer).",
            "BEPERKT RISICO: chatbots & deepfakes (verplichte transparantie/AI-label).",
            "MINIMAAL RISICO: spamfilter, spellingscontrole."
          ]
        }
      ]
    },
    "game": {
      "minutes": 50,
      "engine": "m08",
      "title": "Digitale Rechten, EU AI Act & Organisatie-Reputatie",
      "introText": "Classificeer AI-systemen en bescherm digitale rechten op de EU AI Act & Reputatie Desk!",
      "stages": [
        {
          "title": "Ronde 1: Basis — EU AI Act: Verboden vs Hoog Risico vs Beperkt Risico",
          "hints": [
            "Emotieherkenning op medewerkers via webcams = Verboden (Art. 5)!",
            "AI CV-selectietool bij sollicitaties = Hoog risico (Annex III)!",
            "Klantenservice-chatbot = Beperkt risico (transparantieplicht)!"
          ],
          "missionTitle": "Classificeer 3 voorgestelde AI-tools volgens de EU AI Act",
          "instruction": "Wijs elk voorgesteld AI-systeem toe aan de juiste EU AI Act-risicocategorie.",
          "classifications": [
            {
              "id": "ai1",
              "title": "Webcam-software die de emoties en vermoeidheid van callcenter-medewerkers scoort",
              "scenario": "Leverancier biedt \"MoodTrack Work\" aan om personeel te monitoren.",
              "expectedValue": "prohibited",
              "options": [
                {
                  "value": "prohibited",
                  "label": "Verboden AI-praktijk (EU AI Act Art. 5 — emotieherkenning op de werkplek)"
                },
                {
                  "value": "high",
                  "label": "Hoog risico — mag vrij gebruikt worden"
                },
                {
                  "value": "minimal",
                  "label": "Minimaal risico — geen regels"
                }
              ]
            },
            {
              "id": "ai2",
              "title": "AI-systeem dat sollicitanten rangschikt en automatisch afwijst",
              "scenario": "HR wil sneller selecteren uit 400 sollicitaties.",
              "expectedValue": "high",
              "options": [
                {
                  "value": "prohibited",
                  "label": "Verboden praktijk"
                },
                {
                  "value": "high",
                  "label": "Hoog risico (Annex III HR/Werving — strikte bias-audit, logging & menselijk toezicht vereist)"
                },
                {
                  "value": "limited",
                  "label": "Beperkt risico — alleen labeltje genoeg"
                }
              ]
            },
            {
              "id": "ai3",
              "title": "Klantenservice-chatbot voor openingstijden en retouren",
              "scenario": "Websitebezoekers chatten met een virtuele assistent.",
              "expectedValue": "limited",
              "options": [
                {
                  "value": "prohibited",
                  "label": "Verboden praktijk"
                },
                {
                  "value": "limited",
                  "label": "Beperkt risico (Art. 50 — gebruiker moet duidelijk weten met AI te spreken)"
                },
                {
                  "value": "high",
                  "label": "Hoog risico"
                }
              ]
            }
          ]
        },
        {
          "title": "Ronde 2: Kernmissie — AI-geletterdheidsplicht (Art. 4) & Organisatie-identiteit",
          "hints": [
            "Zet AI-geletterdheidstraining, AI-register, transparantielabels en DMARC/domeinbescherming AAN; zet ongereguleerde gezichtsscraping UIT."
          ],
          "missionTitle": "Richt EU AI Act-governance en reputatiebescherming in",
          "instruction": "Activeer alle vereiste governance- en identiteitsmaatregelen.",
          "toggles": [
            {
              "id": "art4",
              "label": "Structurele AI-geletterdheidstraining aanbieden aan medewerkers (EU AI Act Art. 4)",
              "initialValue": false,
              "expectedValue": true
            },
            {
              "id": "reg",
              "label": "Centraal AI-register bijhouden van alle gebruikte AI-tools en risico’s",
              "initialValue": false,
              "expectedValue": true
            },
            {
              "id": "dmarc",
              "label": "SPF/DKIM/DMARC afdwingen tegen e-mailspoofing van de organisatienaam",
              "initialValue": false,
              "expectedValue": true
            },
            {
              "id": "scrape",
              "label": "Gezichtsfoto’s van internet scrapen om eigen bezoekersdatabase te bouwen",
              "initialValue": true,
              "expectedValue": false
            }
          ]
        },
        {
          "title": "Ronde 3: Verdieping — Hoog-risico waarborgen & bezwaarrecht burgers",
          "hints": [
            "Zet menselijk toezicht en uitlegbaarheid AAN.",
            "Kies bij het bezwaar van een afgewezen sollicitant voor transparante uitleg + menselijke herbeoordeling."
          ],
          "missionTitle": "Borg burgerrechten bij een hoog-risico AI-ondersteund proces",
          "instruction": "Activeer de wettelijke waarborgen en kies de juiste afhandeling van een burgerbezwaar.",
          "toggles": [
            {
              "id": "ov",
              "label": "Effectief menselijk toezicht (\"stop-knop\" en onafhankelijk oordeel) bij hoog-risico AI",
              "initialValue": false,
              "expectedValue": true
            },
            {
              "id": "log",
              "label": "Automatische logging van AI-beslisstappen voor achteraf toetsbaarheid",
              "initialValue": false,
              "expectedValue": true
            }
          ],
          "classifications": [
            {
              "id": "bezwaar",
              "title": "Een afgewezen sollicitant vraagt waarom hij is afgewezen en of AI een rol speelde",
              "scenario": "Wat vereisen AVG art. 22 en de EU AI Act?",
              "expectedValue": "explain_human",
              "options": [
                {
                  "value": "secret",
                  "label": "Weigeren te antwoorden vanwege \"geheim algoritme van de leverancier\""
                },
                {
                  "value": "explain_human",
                  "label": "Transparant informeren over AI-rol, belangrijkste criteria en recht op menselijke herbeoordeling bieden"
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
        "Waarom verplicht Artikel 4 van de EU AI Act organisaties sinds 2025 om te zorgen voor AI-geletterdheid bij hun personeel?"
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
        "teacherRole": "Teken de 4-laags piramide van de EU AI Act op het bord: 1) Verboden (Art. 5), 2) Hoog risico (Annex III), 3) Beperkt risico (transparantieplicht), 4) Minimaal risico."
      },
      {
        "minutes": "25-75",
        "activity": "Praktische HTML-game (Digitale Rechten, EU AI Act & Organisatie-Reputatie)",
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
      "Welke AI-systemen in jouw eigen branche vallen mogelijk onder \"Hoog risico\"?"
    ],
    "differentiation": {
      "support": "Houd de 4-laags EU AI Act piramide op het digibord zichtbaar.",
      "challenge": "Laat studenten onderzoeken welke boetes en reputatieschade kleven aan het overtreden van Art. 5 (verboden AI)."
    },
    "solutionKey": [
      "Ronde 1: MoodTrack=prohibited, CV-screener=high, Chatbot=limited.",
      "Ronde 2: art4+reg+dmarc AAN, scrape UIT.",
      "Ronde 3: ov+log AAN, bezwaar=explain_human."
    ],
    "commonMistakes": [
      "Emotieherkenning op de werkplek classificeren als \"Hoog risico\" i.p.v. \"Verboden\" (Art. 5)."
    ],
    "rubric": {
      "beginner": "Herkent enkele verboden praktijken met hulp.",
      "developing": "Classificeert AI-systemen accuraat in de 4 EU AI Act-lagen.",
      "proficient": "Vertaalt de EU AI Act, AVG en digitale burgerrechten naar praktisch organisatiebeleid."
    }
  }
});
