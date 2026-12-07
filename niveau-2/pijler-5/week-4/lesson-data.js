/**
 * DigComp 3.0 MBO Lessenserie — n2-p5-w4 (Mijn DigComp-Kompas)
 * Classic IIFE-free registration via window.DigComp.registerLesson() (offline/file:// compatible).
 */
window.DigComp.registerLesson({
  "id": "n2-p5-w4",
  "level": 2,
  "pillar": 5,
  "pillarAnchor": 5,
  "week": 4,
  "title": "Mijn DigComp-Kompas",
  "subtitle": "Eigen digitale vaardigheden eerlijk meten en een persoonlijk leerplan opstellen",
  "durationMinutes": 90,
  "competences": [
    "5.4"
  ],
  "loIds": [
    "LO5.4.08",
    "LO5.4.09",
    "LO5.4.10"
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
      "hookTitle": "Jouw eigen groeiplan: Mijn DigComp-Kompas",
      "hookScenario": "Digitale tools en AI op de werkvloer veranderen snel. Als mbo-student hoef je niet alles uit je hoofd te weten, zolang je zelf kunt ontdekken wat je nog mist en hoe je veilig en effectief bijleert.",
      "starterQuestions": [
        "Op welke digitale vaardigheid voel jij je al sterk, en waar wil je nog in groeien?",
        "Hoe zoek je betrouwbaar uit hoe een nieuwe app of functie op je stage werkt?"
      ],
      "learningGoals": [
        "Ik herken mijn eigen digitale sterktes en ontwikkelpunten aan de hand van DigComp 3.0.",
        "Ik kies gerichte, haalbare leeracties (korte oefening, collega vragen, officiële handleiding) bij een knelpunt.",
        "Ik houd mijn digitale en AI-vaardigheden actief bij voor mijn beroep."
      ]
    },
    "instruction": {
      "minutes": 15,
      "demoTip": "Bespreek dat digitaal bijblijven (DigComp 5.4) geen eenmalige toets is, maar een doorlopende beroepshouding.",
      "cheatSheet": [
        {
          "title": "Slim bijleren op de werkvloer",
          "points": [
            "1. Benoem precies wat je nog niet kunt (bijv. =SOM of BCC).",
            "2. Kies een korte, betrouwbare leerbron (officiële handleiding of 10-min oefening).",
            "3. Oefen direct in een veilige oefenomgeving of vraag 5 min hulp aan een collega."
          ]
        }
      ]
    },
    "game": {
      "minutes": 50,
      "engine": "m16",
      "title": "Mijn DigComp-Kompas",
      "introText": "Analyseer 3 praktijkprofielen en kies telkens het slimste leer- en groeiplan in Mijn DigComp-Kompas!",
      "stages": [
        {
          "title": "Ronde 1: Basis — Eigen leerdoel kiezen bij spreadsheet-knelpunt",
          "hints": [
            "Kijk links naar de lage score bij Spreadsheets (35%).",
            "Kies de concrete oefenstappen (oefenmodule + collega 10 min meekijken) en zet \"Alles maar laten doen door anderen\" UIT."
          ],
          "mode": "compass",
          "missionTitle": "Stel een haalbaar oefenplan op voor je stage",
          "instruction": "Bekijk de vaardigheidsbalken links en vink rechts de effectieve leeracties aan.",
          "personaText": "Profiel: Stagiair Administratie. Communicatie en veilig werken gaan super (85%), maar voorraadtabellen met formules kosten nog veel tijd (35%).",
          "skillBars": [
            {
              "label": "Pijler 2: Communicatie",
              "score": 85
            },
            {
              "label": "Pijler 4: Veilig werken",
              "score": 80
            },
            {
              "label": "Pijler 1: Spreadsheets & data",
              "score": 35
            }
          ],
          "tools": [
            {
              "id": "t1",
              "label": "Oefen 20 minuten met =SOM en =GEMIDDELDE in een oefenbestand",
              "expectedEnabled": true
            },
            {
              "id": "t2",
              "label": "Vraag collega om 10 minuten mee te kijken bij het weekoverzicht",
              "expectedEnabled": true
            },
            {
              "id": "t3",
              "label": "Noteer de 3 handigste formules op een eigen spiekkaart",
              "expectedEnabled": true
            },
            {
              "id": "t4",
              "label": "Zeg niets en laat collega’s elke week stiekem jouw tabel invullen",
              "initialEnabled": true,
              "expectedEnabled": false
            }
          ]
        },
        {
          "title": "Ronde 2: Kernmissie — Nieuw kassasysteem & AI-functie op de werkvloer",
          "hints": [
            "Kies de officiële introductievideo, oefenmodus en teamafspraken over AI-gebruik.",
            "Zet \"Direct zonder uitleg op echte klantaccounts testen\" UIT."
          ],
          "mode": "compass",
          "missionTitle": "Bereid je voor op een digitale vernieuwing in de winkel",
          "instruction": "Kies de slimme leerstappen om een nieuw systeem met AI-voorraadadvies onder de knie te krijgen.",
          "personaText": "De winkel stapt volgende maand over op een nieuw kassasysteem met automatische bestelsuggesties (AI).",
          "skillBars": [
            {
              "label": "Huidige kassa-ervaring",
              "score": 90
            },
            {
              "label": "Nieuw systeem & AI-suggesties controleren",
              "score": 30
            }
          ],
          "tools": [
            {
              "id": "u1",
              "label": "Volg de officiële 15-minuten oefenmodule in de testomgeving",
              "expectedEnabled": true
            },
            {
              "id": "u2",
              "label": "Leer hoe je een AI-bestelsuggestie handmatig controleert op fouten",
              "expectedEnabled": true
            },
            {
              "id": "u3",
              "label": "Plan met je begeleider een kort oefenmoment op een rustige ochtend",
              "expectedEnabled": true
            },
            {
              "id": "u4",
              "label": "Sla de uitleg over en klik maar wat aan tijdens zaterdagdrukte",
              "initialEnabled": true,
              "expectedEnabled": false
            }
          ]
        },
        {
          "title": "Ronde 3: Verdieping — Persoonlijk DigComp 3.0-groeiplan voor na je diplomering",
          "hints": [
            "Selecteer de 3 realistische gewoontes om digitaal sterk te blijven (veiligheidsupdates volgen, peer-leren, nieuwe tools kritisch testen)."
          ],
          "mode": "compass",
          "missionTitle": "Maak jouw duurzame leerroutine compleet",
          "instruction": "Selecteer de sterke leergewoontes en schakel de valkuil uit.",
          "personaText": "Je rondt bijna je MBO-2 opleiding af en wilt digitaal bijblijven op je werk (DigComp 5.4).",
          "skillBars": [
            {
              "label": "DigComp Basis (P1–P4)",
              "score": 78
            },
            {
              "label": "Doorlopend bijleren (5.4)",
              "score": 45
            }
          ],
          "tools": [
            {
              "id": "v1",
              "label": "Volg betrouwbare branche-updates over nieuwe digitale tools & veiligheid",
              "expectedEnabled": true
            },
            {
              "id": "v2",
              "label": "Deel handige tips met collega’s en vraag feedback op je eigen aanpak",
              "expectedEnabled": true
            },
            {
              "id": "v3",
              "label": "Test nieuwe AI-tools altijd eerst op privacy (AVG) en betrouwbaarheid",
              "expectedEnabled": true
            },
            {
              "id": "v4",
              "label": "Ga ervan uit dat je na school nooit meer iets digitaals hoeft te leren",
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
        "Wat is het eerste dat jij doet als je morgen op stage een onbekend programma moet gebruiken?"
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
        "teacherRole": "Bespreek dat digitaal bijblijven (DigComp 5.4) geen eenmalige toets is, maar een doorlopende beroepshouding."
      },
      {
        "minutes": "25-75",
        "activity": "Praktische HTML-game (Mijn DigComp-Kompas)",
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
      "Hoe kun je op een werkplek op een prettige manier hulp vragen zonder onzeker over te komen?"
    ],
    "differentiation": {
      "support": "Laat studenten één concreet eigen leerdoel in de reflectie opschrijven.",
      "challenge": "Laat studenten een 4-weken micro-leerplanning voor zichzelf maken."
    },
    "solutionKey": [
      "Ronde 1: t1+t2+t3 AAN, t4 UIT.",
      "Ronde 2: u1+u2+u3 AAN, u4 UIT.",
      "Ronde 3: v1+v2+v3 AAN, v4 UIT."
    ],
    "commonMistakes": [
      "Een valkuil-optie per ongeluk aangevinkt laten staan."
    ],
    "rubric": {
      "beginner": "Benoemt met steun één eigen ontwikkelpunt.",
      "developing": "Kiest passende, realistische leeracties bij een digitaal knelpunt.",
      "proficient": "Stuurt actief het eigen digitaal leren en evalueert nieuwe tools kritisch."
    }
  }
});
