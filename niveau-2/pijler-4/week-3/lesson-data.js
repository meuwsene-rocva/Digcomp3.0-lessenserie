/**
 * DigComp 3.0 MBO Lessenserie — n2-p4-w3 (Schermbalans & Dark-Pattern Spotter)
 * Classic IIFE-free registration via window.DigComp.registerLesson() (offline/file:// compatible).
 */
window.DigComp.registerLesson({
  "id": "n2-p4-w3",
  "level": 2,
  "pillar": 4,
  "pillarAnchor": 4,
  "week": 3,
  "title": "Schermbalans & Dark-Pattern Spotter",
  "subtitle": "Meldingen in balans brengen, misleidend ontwerp herkennen en online pesten stoppen",
  "durationMinutes": 90,
  "competences": [
    "4.3"
  ],
  "loIds": [
    "LO4.3.18",
    "LO4.3.21",
    "LO4.3.22"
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
      "hookTitle": "Misleidende apps en avondmeldingen bij Elektrowinkel VoltPlus",
      "hookScenario": "In de winkel zie je hoe klanten via slimme verkooptrucs (dark patterns) ongemerkt een duur abonnement afsluiten. Zelf merk je dat werk-appjes om 23:00 uur en slechte schermhouding zorgen voor vermoeidheid.",
      "starterQuestions": [
        "Welke trucs gebruiken apps of webshops om je langer te laten scrollen of sneller te laten betalen?",
        "Wat zijn gezonde afspraken over bereikbaarheid buiten werktijd?"
      ],
      "learningGoals": [
        "Ik herken en neutraliseer vormen van deceptive design (confirmshaming, valse urgentie, vooraf aangevinkte kosten, verborgen opzeggen).",
        "Ik stel gezonde schermtijd-, pauze- en notificatiegrenzen in voor werk en privé.",
        "Ik herken de ergonomische basisregels (20-20-20 oogregel, houding) en grijp respectvol in bij online pesten."
      ]
    },
    "instruction": {
      "minutes": 15,
      "demoTip": "Leg de term \"deceptive design\" (DigComp 3.0 LO4.3.18/22) uit aan de hand van een herkenbare confirmshaming-knop.",
      "cheatSheet": [
        {
          "title": "Deceptive Design herkennen",
          "points": [
            "Confirmshaming: schuldgevoel aanpraten (\"Nee, ik blijf liever dom\").",
            "Valse schaarste/timer: kunstmatige druk om snel te kopen.",
            "Verborgen opzegknop (Roach Motel): makkelijk lid worden, onvindbaar opzeggen."
          ]
        }
      ]
    },
    "game": {
      "minutes": 50,
      "engine": "m14",
      "title": "Schermbalans & Dark-Pattern Spotter",
      "introText": "Ontmasker dark patterns en bescherm je digitale balans in de Schermbalans & Dark-Pattern Spotter.",
      "stages": [
        {
          "title": "Ronde 1: Basis — Webshop-trucs herkennen & rusturen instellen",
          "hints": [
            "Klik op de vooraf aangevinkte garantie en de confirmshaming-knop.",
            "Laat de normale totaalprijs met rust (eerlijke info!) en zet rechts Niet Storen + oogpauze AAN."
          ],
          "missionTitle": "Maak de afrekenpagina eerlijk en stel je schermbalans in",
          "instruction": "Neutraliseer de 2 dark patterns links en activeer gezonde welzijnsinstellingen rechts.",
          "mockAppTitle": "Webshop Afrekenen — GadgetMega",
          "darkPatterns": [
            {
              "id": "d1",
              "title": "Verzekering in winkelmand",
              "isDeceptive": true,
              "patternType": "Sneak into basket",
              "deceptiveText": "[✓] €14,95 Extra valgarantie (automatisch toegevoegd)",
              "ethicalVersion": "[ ] Optioneel: voeg zelf valgarantie toe als je wilt."
            },
            {
              "id": "d2",
              "title": "Nieuwsbrief pop-up",
              "isDeceptive": true,
              "patternType": "Confirmshaming",
              "deceptiveText": "Nee bedankt, ik gooi liever mijn eigen geld weg.",
              "ethicalVersion": "Nee, geen nieuwsbrief ontvangen."
            },
            {
              "id": "ok",
              "title": "Prijsopgave",
              "isDeceptive": false,
              "deceptiveText": "Totaalprijs: €49,95 inclusief 21% BTW en gratis verzending."
            }
          ],
          "wellbeingControls": [
            {
              "id": "quiet",
              "label": "Werkmeldingen dempen na werktijd (recht op onbereikbaarheid)",
              "initialValue": false,
              "expectedValue": true
            },
            {
              "id": "ergo",
              "label": "20-20-20 oogregel en korte beweegpauze instellen",
              "initialValue": false,
              "expectedValue": true
            }
          ]
        },
        {
          "title": "Ronde 2: Kernmissie — Opzeg-doolhof & eindeloos scrollen",
          "hints": [
            "Klik de verborgen opzeglink en autoplay/eindeloze feed weg.",
            "Zet schermtijdlimiet en blauwlicht-/avondmodus AAN, en constante rode badges UIT."
          ],
          "missionTitle": "Doorbreek verslavend app-ontwerp",
          "instruction": "Neutraliseer beide verslavende/misleidende patronen en zet je focusinstellingen op orde.",
          "mockAppTitle": "Streaming & Nieuwsapp",
          "darkPatterns": [
            {
              "id": "d3",
              "title": "Abonnement opzeggen",
              "isDeceptive": true,
              "patternType": "Roach Motel",
              "deceptiveText": "Lid worden in 1 klik — opzeggen alleen per aangetekende brief tussen 09:00 en 09:15.",
              "ethicalVersion": "Opzeggen kan met 1 duidelijke knop in je accountinstellingen."
            },
            {
              "id": "d4",
              "title": "Volgende video",
              "isDeceptive": true,
              "patternType": "Autoplay / oneindige scroll",
              "deceptiveText": "Volgende clip start automatisch over 2 seconden zonder pauze…",
              "ethicalVersion": "Autoplay uit: jij kiest bewust of je nog een video kijkt."
            }
          ],
          "wellbeingControls": [
            {
              "id": "limit",
              "label": "Dagelijkse app-tijdlimiet instellen voor sociale media",
              "initialValue": false,
              "expectedValue": true
            },
            {
              "id": "badges",
              "label": "Rode notificatiebolletjes aan laten op alle entertainment-apps",
              "initialValue": true,
              "expectedValue": false
            }
          ]
        },
        {
          "title": "Ronde 3: Verdieping — Omstander-actie bij online pesten & ergonomie",
          "hints": [
            "Neutraliseer de nep-urgentie in het spelscherm.",
            "Zet steun aan gepeste collega, melden bij vertrouwenspersoon en goede zithouding AAN; meelachen in groepsapp UIT."
          ],
          "missionTitle": "Bescherm psychosociaal en fysiek welzijn in de teamapp",
          "instruction": "Haal het misleidende element weg en kies gezonde, veilige gedrags- en ergonomieregels.",
          "mockAppTitle": "Kortingsspel in winkelapp",
          "darkPatterns": [
            {
              "id": "d5",
              "title": "Valse schaarste",
              "isDeceptive": true,
              "patternType": "Fake scarcity",
              "deceptiveText": "Nog maar 1 stuks! 47 mensen bekijken dit product NU (nepteller)!",
              "ethicalVersion": "Actuele voorraad: op voorraad in magazijn."
            }
          ],
          "wellbeingControls": [
            {
              "id": "support",
              "label": "Gepeste stagiair in teamchat privé steunen en pestgedrag melden",
              "initialValue": false,
              "expectedValue": true
            },
            {
              "id": "laugh",
              "label": "Meelachen met een gemene meme over een collega",
              "initialValue": true,
              "expectedValue": false
            },
            {
              "id": "posture",
              "label": "Beeldscherm op ooghoogte zetten en polsen ontspannen houden",
              "initialValue": false,
              "expectedValue": true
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
        "Waarom bouwen grote platforms bewust autoplay en rode notificatiebolletjes in?"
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
        "teacherRole": "Leg de term \"deceptive design\" (DigComp 3.0 LO4.3.18/22) uit aan de hand van een herkenbare confirmshaming-knop."
      },
      {
        "minutes": "25-75",
        "activity": "Praktische HTML-game (Schermbalans & Dark-Pattern Spotter)",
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
      "Wat kun jij als collega doen als iemand belachelijk wordt gemaakt in een werk-appgroep?"
    ],
    "differentiation": {
      "support": "Benoem samen de 4 termen: vooraf aangevinkt, confirmshaming, valse schaarste, opzeg-doolhof.",
      "challenge": "Laat studenten één app op hun eigen telefoon noemen waarbij ze notificaties gaan aanpassen."
    },
    "solutionKey": [
      "Ronde 1: d1+d2 klikken (ok laten staan), quiet+ergo AAN.",
      "Ronde 2: d3+d4 klikken, limit AAN, badges UIT.",
      "Ronde 3: d5 klikken, support+posture AAN, laugh UIT."
    ],
    "commonMistakes": [
      "Op de eerlijke prijsopgave klikken in Ronde 1."
    ],
    "rubric": {
      "beginner": "Herkent opvallende neptimers met steun.",
      "developing": "Neutraliseert deceptive design en stelt gezonde melding- en pauzeregels in.",
      "proficient": "Beschermt eigen én andermans digitaal welzijn en herkent manipulatieve UI direct."
    }
  }
});
