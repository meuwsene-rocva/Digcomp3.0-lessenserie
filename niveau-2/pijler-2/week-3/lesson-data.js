/**
 * DigComp 3.0 MBO Lessenserie — n2-p2-w3 (Team-Taakbord & Gedeeld Document)
 * Classic IIFE-free registration via window.DigComp.registerLesson() (offline/file:// compatible).
 */
window.DigComp.registerLesson({
  "id": "n2-p2-w3",
  "level": 2,
  "pillar": 2,
  "pillarAnchor": 2,
  "week": 3,
  "title": "Team-Taakbord & Gedeeld Document",
  "subtitle": "Samenwerken op een Kanban-bord, suggesties verwerken en AI-samenvatting checken",
  "durationMinutes": 90,
  "competences": [
    "2.4"
  ],
  "loIds": [
    "LO2.4.07",
    "LO2.4.08",
    "LO2.4.09",
    "LO2.4.10",
    "LO2.4.11"
  ],
  "ksaTags": [
    "Kennis",
    "Vaardigheid",
    "Houding"
  ],
  "aiFocus": "AI-Expliciet",
  "mboLinks": [
    "Keuzedeel K0022",
    "Loopbaan & Burgerschap"
  ],
  "phases": {
    "intro": {
      "minutes": 10,
      "hookTitle": "Open Dag organiseren met het team van Sportclub De Voorsprong",
      "hookScenario": "Met 4 collega’s organiseer je de Open Dag. Taken liggen door elkaar op losse briefjes en in een gedeeld draaiboek heeft iemand een verkeerde eindtijd laten staan uit een AI-concept.",
      "starterQuestions": [
        "Wat is het voordeel van een digitaal Kanban-bord (Te doen / Bezig / Review / Klaar)?",
        "Hoe voorkom je dat twee collega’s elkaars tekst overschrijven in een gedeeld document?"
      ],
      "learningGoals": [
        "Ik werk samen via een Kanban-bord door taken naar de juiste statuskolom te verplaatsen en eigenaren toe te wijzen.",
        "Ik los versieconflicten in een gedeeld document op zonder waardevol werk te verliezen.",
        "Ik controleer AI-voorstellen in een gezamenlijk document voordat ik ze goedkeur."
      ]
    },
    "instruction": {
      "minutes": 15,
      "demoTip": "Toon hoe je een kaart zowel kunt verslepen als met klik-en-plaats of het kolom-menu kunt verplaatsen.",
      "cheatSheet": [
        {
          "title": "Samenwerken op een Kanban-bord",
          "points": [
            "Elke taak heeft 1 duidelijke eigenaar.",
            "Klaar voor controle? Zet de kaart in Review, niet meteen in Klaar.",
            "Bewaar bij een versieconflict altijd de actuele en gecontroleerde informatie van beide collega’s."
          ]
        }
      ]
    },
    "game": {
      "minutes": 50,
      "engine": "m07",
      "title": "Team-Taakbord & Gedeeld Document",
      "introText": "Coördineer de Open Dag van Sportclub De Voorsprong op het Team-Taakbord & Gedeeld Document.",
      "stages": [
        {
          "title": "Ronde 1: Basis — Taken op de juiste plek zetten",
          "hints": [
            "De zaalreservering is al bevestigd → zet in Klaar.",
            "De poster is af maar moet nog nagekeken worden → zet in Review.",
            "Het draaiboek is nog niet gestart → blijft in Te doen."
          ],
          "missionTitle": "Breng het taakbord op orde voor de weekstart",
          "instruction": "Verplaats elke taakkaart naar de statuskolom die bij de beschrijving past.",
          "cards": [
            {
              "id": "k1",
              "title": "Zaalreservering bevestigen",
              "detail": "Bevestigingsmail van gemeente is al binnen!",
              "initialColumn": "doing",
              "targetColumn": "done"
            },
            {
              "id": "k2",
              "title": "Flyer Open Dag nakijken",
              "detail": "Ontwerp is klaar, wacht op controle van teamleider.",
              "initialColumn": "backlog",
              "targetColumn": "review"
            },
            {
              "id": "k3",
              "title": "Vrijwilligersrooster maken",
              "detail": "Collega Amir is hier nu mee bezig.",
              "initialColumn": "backlog",
              "targetColumn": "doing"
            }
          ]
        },
        {
          "title": "Ronde 2: Kernmissie — Eigenaren toewijzen & versieconflict oplossen",
          "hints": [
            "Wijs EHBO-tas toe aan Lotte (BHV) en Geluidsinstallatie aan Bram (Techniek).",
            "Zet beide taken in de juiste kolom en kies onderaan de samengevoegde versie met zowel de openingstijd als de EHBO-post."
          ],
          "missionTitle": "Verdeel taken en voeg twee versies van het draaiboek samen",
          "instruction": "Verplaats de kaarten, kies de juiste eigenaar én los het versieconflict onderaan op.",
          "owners": [
            "Lotte (BHV)",
            "Bram (Techniek)",
            "Youssef (PR)"
          ],
          "cards": [
            {
              "id": "k4",
              "title": "EHBO-tas en AED controleren",
              "detail": "Wordt vandaag uitgevoerd door BHV’er.",
              "initialColumn": "backlog",
              "targetColumn": "doing",
              "targetOwner": "Lotte (BHV)"
            },
            {
              "id": "k5",
              "title": "Microfoon & boxen testen",
              "detail": "Al getest en werkt 100%!",
              "initialColumn": "doing",
              "targetColumn": "done",
              "targetOwner": "Bram (Techniek)"
            }
          ],
          "versionConflicts": [
            {
              "id": "vc1",
              "section": "Draaiboek Sectie 1 — Opening & Veiligheid",
              "context": "Versie A (Youssef) heeft de juiste starttijd 10:00 uur; Versie B (Lotte) voegde de locatie van de EHBO-post toe.",
              "correctChoiceId": "merge",
              "choices": [
                {
                  "id": "onlyA",
                  "label": "Alleen Versie A bewaren (EHBO-locatie vervalt)"
                },
                {
                  "id": "onlyB",
                  "label": "Alleen Versie B bewaren (oude foutieve starttijd 09:00 blijft staan)"
                },
                {
                  "id": "merge",
                  "label": "Samenvoegen: starttijd 10:00 uur + EHBO-post bij hoofdingang"
                }
              ]
            }
          ]
        },
        {
          "title": "Ronde 3: Verdieping — Mens-AI co-redactie controleren",
          "hints": [
            "Verplaats de AI-concepttekst naar Review (niet zomaar naar Klaar!).",
            "Kies bij het versieconflict de menselijk gecontroleerde versie zonder het verzonnen gratis parkeerterrein."
          ],
          "missionTitle": "Beoordeel een door AI geschreven aankondiging in het teamdocument",
          "instruction": "Zet de AI-tekst op Review voor eindcontrole en los het inhoudelijke AI-conflict op.",
          "cards": [
            {
              "id": "k6",
              "title": "AI-aankondiging parkeren & route",
              "detail": "Net door AI gemaakt — nog NIET gecontroleerd op feiten.",
              "initialColumn": "done",
              "targetColumn": "review",
              "errorHint": "Ongecontroleerde AI-tekst mag nooit direct op Klaar!"
            }
          ],
          "versionConflicts": [
            {
              "id": "vc2",
              "section": "Bereikbaarheid & Parkeren",
              "context": "AI-concept beweert \"500 gratis parkeerplaatsen voor de deur\". Werkelijkheid: alleen betaald parkeren en fietsenstalling.",
              "correctChoiceId": "human",
              "choices": [
                {
                  "id": "ai",
                  "label": "AI-tekst ongewijzigd publiceren"
                },
                {
                  "id": "human",
                  "label": "Aanpassen naar echte situatie: kom met fiets/OV of betaald parkeren bij P-West"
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
        "Waarom moet AI-tekst in een teamproject altijd eerst langs de kolom \"Review\"?"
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
        "teacherRole": "Toon hoe je een kaart zowel kunt verslepen als met klik-en-plaats of het kolom-menu kunt verplaatsen."
      },
      {
        "minutes": "25-75",
        "activity": "Praktische HTML-game (Team-Taakbord & Gedeeld Document)",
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
      "Hoe voorkom je misverstanden wanneer 3 mensen tegelijk in hetzelfde document werken?"
    ],
    "differentiation": {
      "support": "Bespreek kort het verschil tussen \"Bezig\" en \"Review\".",
      "challenge": "Laat studenten bedenken welke 3 kolommen zij op hun eigen stagebord zouden gebruiken."
    },
    "solutionKey": [
      "Ronde 1: Zaal=Klaar, Flyer=Review, Rooster=Bezig.",
      "Ronde 2: EHBO=Bezig/Lotte, Microfoon=Klaar/Bram, conflict=Samenvoegen.",
      "Ronde 3: AI-aankondiging=Review, conflict=Menselijk aangepaste bereikbaarheid."
    ],
    "commonMistakes": [
      "AI-tekst op \"Klaar\" laten staan.",
      "Bij versieconflict één collega volledig overschrijven."
    ],
    "rubric": {
      "beginner": "Verplaatst taken met aanwijzingen.",
      "developing": "Houdt het Kanban-bord actueel en voegt conflicten netjes samen.",
      "proficient": "Combineert taakverdeling, versiebeheer en kritische mens-AI eindcontrole."
    }
  }
});
