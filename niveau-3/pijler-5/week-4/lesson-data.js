/**
 * DigComp 3.0 MBO Lessenserie — n3-p5-w4 (Team-Leercoach & Trend-Radar)
 * Classic IIFE-free registration via window.DigComp.registerLesson() (offline/file:// compatible).
 */
window.DigComp.registerLesson({
  "id": "n3-p5-w4",
  "level": 3,
  "pillar": 5,
  "pillarAnchor": 5,
  "week": 4,
  "title": "Team-Leercoach & Trend-Radar",
  "subtitle": "Leervragen van collega’s herkennen, leermiddelen kiezen en digitale trends duiden",
  "durationMinutes": 90,
  "competences": [
    "5.4"
  ],
  "loIds": [
    "LO5.4.11",
    "LO5.4.13",
    "LO5.4.14"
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
      "hookTitle": "Team-Leercoach & Trend-Radar (DigComp 5.4 op vakniveau)",
      "hookScenario": "Als ervaren mbo-3 vakspecialist ben je niet alleen verantwoordelijk voor je eigen digitale groei, maar help je ook nieuwe collega’s en stagiairs mee te komen met nieuwe tools, security-updates en AI-ontwikkelingen.",
      "starterQuestions": [
        "Hoe signaleer je op tijd een digitaal vaardigheidstekort binnen jouw team?",
        "Hoe scheid je blijvende technologische trends van voorbijgaande hypes?"
      ],
      "learningGoals": [
        "Ik analyseer digitale vaardigheidstekorten op zowel persoonlijk als teamniveau (DigComp 5.4, LO5.4.13).",
        "Ik ontwerp korte, praktijkgerichte peer-coaching en micro-leersessies voor collega’s.",
        "Ik volg technologische en AI-trends kritisch via betrouwbare vakbronnen."
      ]
    },
    "instruction": {
      "minutes": 15,
      "demoTip": "Koppel aan erratum LO5.4.13 (\"problem-solving capabilities\"): teamontwikkeling draait om het vergroten van gezamenlijk probleemoplossend vermogen.",
      "cheatSheet": [
        {
          "title": "Team-Leercoach (MBO-3)",
          "points": [
            "Oefen nieuwe tools in korte \"15-minuten lunch & learn\" sessies op eigen praktijkvoorbeelden.",
            "Koppel sterke en beginnende collega’s als buddy (peer-coaching).",
            "Toets elke nieuwe trend op: meerwaarde, privacy, toegankelijkheid en duurzaamheid."
          ]
        }
      ]
    },
    "game": {
      "minutes": 50,
      "engine": "m16",
      "title": "Team-Leercoach & Trend-Radar",
      "introText": "Coach je team en bouw een duurzame leerroutine in de Team-Leercoach & Trend-Radar!",
      "stages": [
        {
          "title": "Ronde 1: Basis — Teamknelpunt signaleren & micro-training plannen",
          "hints": [
            "Kijk naar de lage teamscore op Phishing & AVG-delen (40%).",
            "Kies de 3 constructieve, laagdrempelige teamacties en schakel \"Openlijk aan de schandpaal nagelen\" UIT."
          ],
          "mode": "compass",
          "missionTitle": "Pak het grootste digitale knelpunt van je afdeling aan",
          "instruction": "Analyseer de teambalken en selecteer de meest effectieve coachingsacties.",
          "personaText": "Teamscan afdeling Verkoop (8 collega’s): klantcontact gaat top (88%), maar bij AVG-veilig delen en phishing-herkenning valt het team terug (40%).",
          "skillBars": [
            {
              "label": "Klantcommunicatie & kassa",
              "score": 88
            },
            {
              "label": "Bestandsbeheer",
              "score": 72
            },
            {
              "label": "Phishing & AVG-veilig delen",
              "score": 40
            }
          ],
          "tools": [
            {
              "id": "l1",
              "label": "Organiseer een korte 15-minuten praktijkdemo tijdens het weekoverleg",
              "expectedEnabled": true
            },
            {
              "id": "l2",
              "label": "Hang een visuele 3-stappen spiekkaart (BCC + Domeincheck) bij de werkplekken",
              "expectedEnabled": true
            },
            {
              "id": "l3",
              "label": "Werk met peer-buddies zodat collega’s laagdrempelig vragen kunnen stellen",
              "expectedEnabled": true
            },
            {
              "id": "l4",
              "label": "Hang een \"Wall of Shame\" op met namen van collega’s die een fout maakten",
              "initialEnabled": true,
              "expectedEnabled": false
            }
          ]
        },
        {
          "title": "Ronde 2: Kernmissie — Nieuwe stagiair begeleiden bij AI & vaktools",
          "hints": [
            "Kies voordoen-samen-zelf (scaffolding), duidelijke AI-spelregels en veilig feedbackmoment; zet \"Zoek het zelf maar uit op TikTok\" UIT."
          ],
          "mode": "compass",
          "missionTitle": "Ontwerp een korte digitale inwerkroute voor een nieuwe MBO-2 stagiair",
          "instruction": "Kies de effectieve begeleidingsstappen als praktijkcoach.",
          "personaText": "Een nieuwe stagiair is handig met social media maar heeft nog nooit gewerkt met zakelijke spreadsheets, BCC of AVG-veilig AI-gebruik.",
          "skillBars": [
            {
              "label": "Basis smartphone/apps",
              "score": 82
            },
            {
              "label": "Zakelijke spreadsheets & AVG/AI",
              "score": 30
            }
          ],
          "tools": [
            {
              "id": "s1",
              "label": "Voordoen → Samen doen → Zelf proberen op een echte oefenopdracht",
              "expectedEnabled": true
            },
            {
              "id": "s2",
              "label": "Duidelijk uitleggen welke AI-tools wel/niet mogen en waarom geen klantdata",
              "expectedEnabled": true
            },
            {
              "id": "s3",
              "label": "Na 1 week een kort positief evaluatiemoment plannen (10 min)",
              "expectedEnabled": true
            },
            {
              "id": "s4",
              "label": "Zeggen: \"Zoek maar een willekeurige TikTok-video op en regel het zelf\"",
              "initialEnabled": true,
              "expectedEnabled": false
            }
          ]
        },
        {
          "title": "Ronde 3: Verdieping — Trend-radar: betrouwbare vakbronnen vs AI-hype",
          "hints": [
            "Selecteer betrouwbare kennisbronnen (NCSC/Digital Trust Center, vakvereniging, gestructureerd testen) en zet ongefundeerde hype-clicks UIT."
          ],
          "mode": "compass",
          "missionTitle": "Richt jouw eigen betrouwbare Trend-Radar in",
          "instruction": "Kies duurzame manieren om digitaal vakbekwaam te blijven.",
          "personaText": "Elke week verschijnen tientallen nieuwe AI-tools. Hoe blijf je als vakspecialist bij zonder tijd te verliezen aan hypes?",
          "skillBars": [
            {
              "label": "Huidige vakkennis",
              "score": 80
            },
            {
              "label": "Gestructureerd bijblijven (Trend-Radar)",
              "score": 45
            }
          ],
          "tools": [
            {
              "id": "r1",
              "label": "Volg officiële meldingen van Digital Trust Center (DTC) en branchevereniging",
              "expectedEnabled": true
            },
            {
              "id": "r2",
              "label": "Plan 1× per maand 30 minuten om één relevante tool gestructureerd te testen op meerwaarde & AVG",
              "expectedEnabled": true
            },
            {
              "id": "r3",
              "label": "Deel bewezen slimme werkwijzen in de afdelingskennisbank",
              "expectedEnabled": true
            },
            {
              "id": "r4",
              "label": "Installeer elke dag de nieuwste virale AI-extensie op je werk-pc om \"voorop te lopen\"",
              "initialEnabled": true,
              "expectedEnabled": false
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
        "Waarom werkt een \"Wall of Shame\" averechts op de digitale veiligheid van een bedrijf?"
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
        "teacherRole": "Koppel aan erratum LO5.4.13 (\"problem-solving capabilities\"): teamontwikkeling draait om het vergroten van gezamenlijk probleemoplossend vermogen."
      },
      {
        "minutes": "25-75",
        "activity": "Praktische HTML-game (Team-Leercoach & Trend-Radar)",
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
      "Hoe vind jij het om als bijna-gediplomeerde een jongere stagiair digitaal te coachen?"
    ],
    "differentiation": {
      "support": "Bespreek het 3-stappen model: Voordoen → Samen → Zelf.",
      "challenge": "Laat studenten één betrouwbare vakbron uit hun eigen sector noteren."
    },
    "solutionKey": [
      "Ronde 1: l1+l2+l3 AAN, l4 UIT.",
      "Ronde 2: s1+s2+s3 AAN, s4 UIT.",
      "Ronde 3: r1+r2+r3 AAN, r4 UIT."
    ],
    "commonMistakes": [
      "Virale extensies op de werk-pc toestaan in Ronde 3."
    ],
    "rubric": {
      "beginner": "Kiest standaard leerstappen met steun.",
      "developing": "Stelt zelfstandig veilige peer-coaching en een betrouwbare trend-radar samen.",
      "proficient": "Fungeert als constructieve digitale leercoach binnen het team."
    }
  }
});
