/**
 * DigComp 3.0 MBO Lessenserie — n1-w3 (Werkvloer-Poster Studio & AI-Check)
 * Classic IIFE-free registration via window.DigComp.registerLesson() (offline/file:// compatible).
 */
window.DigComp.registerLesson({
  "id": "n1-w3",
  "level": 1,
  "pillar": 0,
  "pillarAnchor": 3,
  "week": 3,
  "title": "Werkvloer-Poster Studio & AI-Check",
  "subtitle": "Een leesbare flyer maken, rechten checken en AI herkennen",
  "durationMinutes": 90,
  "competences": [
    "3.1",
    "3.2",
    "3.3",
    "3.4"
  ],
  "loIds": [
    "LO3.1.06",
    "LO3.1.07",
    "LO3.2.04",
    "LO3.3.05",
    "LO3.3.07",
    "LO3.4.05",
    "LO3.4.07"
  ],
  "aiFocus": "AI-Expliciet",
  "mboLinks": [
    "Entree Basis",
    "Loopbaan & Burgerschap"
  ],
  "ksaTags": [
    "Kennis",
    "Vaardigheid",
    "Houding"
  ],
  "phases": {
    "intro": {
      "minutes": 15,
      "hookTitle": "Een duidelijke poster maken voor de kantine",
      "hookScenario": "Op je stageplek in een buurthuis mag je een aankondigingsposter maken voor de open lunch. Op het eerste ontwerp is lichtgrijze tekst op geel bijna onleesbaar en is een AI-plaatje gebruikt zonder vermelding. Daarna help je met een simpel stappenplan voor de koffiemachine.",
      "starterQuestions": [
        "Wanneer kun je een poster op een prikbord goed lezen van een afstand?",
        "Waarom is het netjes om erbij te zetten als een plaatje met AI is gemaakt?"
      ],
      "learningGoals": [
        "Ik kies duidelijke kleuren met hoog contrast en een goed leesbare lettergrootte.",
        "Ik vul een korte beschrijving (alt-tekst) in en zet een AI-label bij AI-afbeeldingen.",
        "Ik zet werkstappen in de juiste logische volgorde in een simpel stroomschema."
      ]
    },
    "instruction": {
      "minutes": 15,
      "demoTip": "Laat op het scherm zien hoe de contrastmeter van rood (< 4.5:1) naar groen springt zodra je donkere tekst op een lichte achtergrond kiest.",
      "cheatSheet": [
        {
          "title": "Goed leesbare poster maken",
          "points": [
            "Zorg voor donkere letters op lichte achtergrond (of wit op donkerblauw).",
            "Gebruik letters van minstens 16px en een echte hoofdkop (H1).",
            "Schrijf bij een afbeelding altijd kort wat erop staat (alt-tekst) en vermeld AI-gebruik."
          ]
        },
        {
          "title": "Stappenplan in goede volgorde",
          "points": [
            "Begin altijd met de controle vóór je een apparaat aanzet.",
            "Gebruik een \"ALS ... DAN ...\"-stap om fouten te voorkomen."
          ]
        }
      ]
    },
    "game": {
      "minutes": 45,
      "engine": "capstone",
      "title": "Werkvloer-Poster Studio & AI-Check",
      "introText": "Maak de lunchposter goed leesbaar en eerlijk (Ronde 1 & 2) en zet daarna een eenvoudig werkvloer-stappenplan in de goede volgorde (Ronde 3).",
      "stages": [
        {
          "title": "Ronde 1: Basis — Maak de poster leesbaar (kleur & grootte)",
          "subEngine": "m09",
          "hints": [
            "Kies een witte achtergrond met donkerblauwe tekst (of donkerblauw met witte tekst).",
            "Schuif de tekstgrootte naar minimaal 16px en kies H1 voor de hoofdkop.",
            "Typ bij alt-tekst wat op de afbeelding staat, bijvoorbeeld: \"Bezoekers aan lunchtafel in buurthuis\"."
          ],
          "subConfig": {
            "missionTitle": "Verbeter de leesbaarheid van de lunchposter",
            "instruction": "Kies kleuren met hoog contrast (≥ 4.5:1), zet tekstgrootte op ≥ 16px, kies H1 en vul een duidelijke alt-tekst in.",
            "previewHeadline": "Open Buurtlunch — Elke woensdag 12:00",
            "previewBody": "Iedereen is welkom voor verse soep en broodjes in Buurthuis De Hoek.",
            "initialBg": "#fef08a",
            "initialFg": "#cbd5e1",
            "initialFontSize": 12,
            "initialHeadingTag": "h4",
            "requireAiLabel": false,
            "minContrast": 4.5,
            "minFontSize": 16,
            "altPlaceholder": "Bijv. Tafel met verse lunch en soep in het buurthuis",
            "successSummary": "Super leesbaar! Iedereen in het buurthuis kan de poster nu goed lezen."
          }
        },
        {
          "title": "Ronde 2: Kernmissie — Poster met AI-illustratie eerlijk labelen",
          "subEngine": "m09",
          "hints": [
            "Zorg opnieuw voor hoog contrast (≥ 4.5:1), tekstgrootte ≥ 16px en hoofdkop H1.",
            "Vul een duidelijke alt-tekst in (minstens 10 tekens).",
            "Vink onderaan het verplichte AI-label aan omdat de illustratie met AI is gemaakt."
          ],
          "subConfig": {
            "missionTitle": "Maak de poster met AI-plaatje eerlijk & toegankelijk",
            "instruction": "De illustratie op deze poster is gemaakt met AI. Maak de poster toegankelijk én schakel het verplichte AI-label in.",
            "previewHeadline": "Vrijwilligers gezocht voor de tuin!",
            "previewBody": "Help op vrijdagochtend mee in de moestuin van het buurthuis.",
            "initialBg": "#e0f2fe",
            "initialFg": "#94a3b8",
            "initialFontSize": 13,
            "initialHeadingTag": "p",
            "requireAiLabel": true,
            "minContrast": 4.5,
            "minFontSize": 16,
            "altPlaceholder": "Bijv. Illustratie van een moestuin met groenten",
            "successSummary": "Top! Je poster is toegankelijk én eerlijk voorzien van een AI-vermelding."
          }
        },
        {
          "title": "Ronde 3: Verdieping — Stappenplan voor de koffiemachine",
          "subEngine": "m12",
          "hints": [
            "Begin met: 1. Controleer waterreservoir en bonen.",
            "Daarna: 2. ALS reservoir leeg → vul water bij.",
            "Dan: 3. Zet kopje onder uitloop en kies drank, en als laatste 4. Maak lekbakje schoon."
          ],
          "subConfig": {
            "missionTitle": "Bouw het logische stappenplan voor het openen van de koffiecorner",
            "instruction": "Voeg de 4 juiste werkstappen toe in de logische volgorde en draai de simulatie.",
            "blocks": [
              {
                "id": "check",
                "label": "1. Controleer waterreservoir en bonen",
                "kind": "action",
                "detail": "Startcontrole"
              },
              {
                "id": "cond",
                "label": "2. ALS water bijna op is → vul eerst bij",
                "kind": "condition",
                "detail": "Beslisstap"
              },
              {
                "id": "brew",
                "label": "3. Plaats kopje en druk op startknop",
                "kind": "action",
                "detail": "Uitvoering"
              },
              {
                "id": "clean",
                "label": "4. Maak uitloop en lekbakje schoon",
                "kind": "action",
                "detail": "Afsluiting"
              },
              {
                "id": "skip",
                "label": "Sla watercontrole over en zet direct aan",
                "kind": "action",
                "detail": "Risico op storing"
              }
            ],
            "expectedSequence": [
              "check",
              "cond",
              "brew",
              "clean"
            ],
            "forbiddenBlockIds": [
              "skip"
            ],
            "testCases": [
              {
                "label": "Reservoir is leeg",
                "input": "Water = 0%",
                "expectedOutput": "Water wordt eerst bijgevuld; geen droogkookstoring!",
                "requireBlocksInOrder": [
                  "check",
                  "cond",
                  "brew"
                ]
              },
              {
                "label": "Einde dienst",
                "input": "Laatste kopje klaar",
                "expectedOutput": "Machine blijft schoon voor de volgende collega.",
                "requireBlocksInOrder": [
                  "brew",
                  "clean"
                ]
              }
            ],
            "successSummary": "Helder stappenplan! De koffiemachine werkt zonder storing en blijft netjes."
          }
        }
      ]
    },
    "reflection": {
      "minutes": 15,
      "prompts": [
        "Waarom kon je de eerste poster slecht lezen?",
        "Waarom zetten we erbij wanneer een plaatje met AI is gemaakt?",
        "Hoe helpt een duidelijk stappenplan je op je stageplek?"
      ],
      "plenaryQuestions": [
        "Voor wie is een alt-tekst bij een afbeelding extra belangrijk?",
        "Welk stappenplan op jouw stage zou je in 4 duidelijke blokken kunnen zetten?"
      ]
    }
  },
  "teacherGuide": {
    "timeline": [
      {
        "minutes": "0-15",
        "activity": "Voorbeeld goede vs slechte poster",
        "teacherRole": "Laat studenten op afstand proberen tekst met laag contrast te lezen."
      },
      {
        "minutes": "15-30",
        "activity": "Uitleg contrastmeter, alt-tekst & stappenplan",
        "teacherRole": "Leg kort uit wat een schermlezer doet en wat een ALS-DAN stap is."
      },
      {
        "minutes": "30-75",
        "activity": "Praktische HTML-game (3 rondes)",
        "teacherRole": "Begeleid bij het vinden van contrast ≥ 4.5:1 en het testen van het stappenplan."
      },
      {
        "minutes": "75-90",
        "activity": "Nabespreking & Lesbewijs",
        "teacherRole": "Bekijk samen enkele geschreven alt-teksten."
      }
    ],
    "preparation": [
      "Browser, offline klaar."
    ],
    "discussionPrompts": [
      "Hoe merk je zelf dat een poster of bord op straat goed gemaakt is?"
    ],
    "differentiation": {
      "support": "Help met de formulering van een korte, duidelijke alt-tekst in één zin.",
      "challenge": "Laat studenten testen welke kleurcombinaties net wél en net níet 4.5:1 halen."
    },
    "solutionKey": [
      "Ronde 1: Hoog contrast (bijv. #0f172a op #ffffff), ≥16px, H1, beschrijvende alt-tekst.",
      "Ronde 2: Zelfde WCAG-eisen + AI-label aanvinken.",
      "Ronde 3: Volgorde check → cond → brew → clean (zonder skip)."
    ],
    "commonMistakes": [
      "Alleen \"foto\" invullen als alt-tekst.",
      "Vergeten het AI-label aan te vinken in Ronde 2."
    ],
    "rubric": {
      "beginner": "Past met hulp kleuren en tekstgrootte aan.",
      "developing": "Maakt zelfstandig een toegankelijke poster met AI-label en ordent een 4-staps proces.",
      "proficient": "Legt uit waarom contrast, alt-tekst en logische volgorde belangrijk zijn voor collega’s en bezoekers."
    }
  }
});
