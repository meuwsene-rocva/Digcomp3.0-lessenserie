/**
 * DigComp 3.0 MBO Lessenserie — n2-p3-w1 (Toegankelijke Poster & Nieuwsbrief Bouwer)
 * Classic IIFE-free registration via window.DigComp.registerLesson() (offline/file:// compatible).
 */
window.DigComp.registerLesson({
  "id": "n2-p3-w1",
  "level": 2,
  "pillar": 3,
  "pillarAnchor": 3,
  "week": 1,
  "title": "Toegankelijke Poster & Nieuwsbrief Bouwer",
  "subtitle": "Sjabloon opmaken met goed contrast, alt-tekst en kritisch bewerkte AI-tekst",
  "durationMinutes": 90,
  "competences": [
    "3.1"
  ],
  "loIds": [
    "LO3.1.12",
    "LO3.1.13",
    "LO3.1.14",
    "LO3.1.15",
    "LO3.1.16"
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
      "hookTitle": "Nieuwsbrief & actieposter voor Kapsalon KnipKracht",
      "hookScenario": "Kapsalon KnipKracht wil een nieuwe actienieuwsbrief en een digitaal raambord publiceren. De huidige opzet heeft veel te laag contrast, mist alt-teksten voor slechtziende klanten en gebruikt een AI-achtergrond zonder vermelding.",
      "starterQuestions": [
        "Waarom haken lezers met slechter zicht af bij pastelkleuren op een witte achtergrond?",
        "Welke 3 vaste onderdelen maken elke digitale flyer direct toegankelijk (WCAG)?"
      ],
      "learningGoals": [
        "Ik pas WCAG 2.1 AA-kleurcontrast (≥ 4.5:1), leesbare tekstgrootte en juiste H1-koppenstructuur toe.",
        "Ik schrijf informatieve alt-teksten voor visuele elementen.",
        "Ik plaats een eerlijk AI-label wanneer AI-beeld of AI-tekst is gebruikt."
      ]
    },
    "instruction": {
      "minutes": 15,
      "demoTip": "Laat studenten live zien hoe de contrastverhouding verspringt bij elke kleurknop in de WCAG Studio.",
      "cheatSheet": [
        {
          "title": "WCAG Basis-checklist",
          "points": [
            "Contrast tekst/achtergrond ≥ 4.5:1.",
            "Lettergrootte ≥ 16px, hoofdkop altijd H1.",
            "Alt-tekst beschrijft de inhoud (niet \"foto1.jpg\").",
            "AI gebruikt? Vermeld dat duidelijk en eerlijk."
          ]
        }
      ]
    },
    "game": {
      "minutes": 50,
      "engine": "m09",
      "title": "Toegankelijke Poster & Nieuwsbrief Bouwer",
      "introText": "Bouw 3 volledig toegankelijke publicaties in de Toegankelijke Poster & Nieuwsbrief Studio.",
      "stages": [
        {
          "title": "Ronde 1: Basis — Actieposter met hoog contrast & H1",
          "hints": [
            "Kies donkerblauwe tekst op wit (of wit op donkerblauw).",
            "Zet de lettergrootte op minimaal 16px, kies H1 en typ een beschrijvende alt-tekst."
          ],
          "missionTitle": "Maak de zomeractie-poster van Kapsalon KnipKracht leesbaar",
          "instruction": "Stel hoog contrast (≥ 4.5:1), lettergrootte ≥ 16px, H1 en een duidelijke alt-tekst in.",
          "previewHeadline": "Zomeractie KnipKracht — Studenten 15% korting",
          "previewBody": "Maak online een afspraak op dinsdag t/m zaterdag bij onze kappers in opleiding.",
          "initialBg": "#fef08a",
          "initialFg": "#cbd5e1",
          "initialFontSize": 12,
          "initialHeadingTag": "h4",
          "minContrast": 4.5,
          "minFontSize": 16,
          "requireAiLabel": false,
          "altPlaceholder": "Bijv. Kapper knipt klant in lichte kapsalon"
        },
        {
          "title": "Ronde 2: Kernmissie — Nieuwsbrief met AI-sfeerbeeld eerlijk labelen",
          "hints": [
            "Zorg voor contrast ≥ 4.5:1, tekstgrootte ≥ 16px en H1.",
            "Schrijf een duidelijke alt-tekst over het verzorgingspakket en schakel het verplichte AI-label in."
          ],
          "missionTitle": "Publiceer de nieuwsbrief inclusief AI-transparantie",
          "instruction": "Verbeter de toegankelijkheid én vink het verplichte AI-label aan voor de AI-header.",
          "previewHeadline": "Nieuwe natuurlijke haarverzorgingslijn",
          "previewBody": "Ontdek onze nieuwe hervulbare flessen zonder microplastics in de salon.",
          "initialBg": "#e0f2fe",
          "initialFg": "#94a3b8",
          "initialFontSize": 13,
          "initialHeadingTag": "p",
          "minContrast": 4.5,
          "minFontSize": 16,
          "requireAiLabel": true,
          "altPlaceholder": "Bijv. Hervulbare shampoofles op houten plank"
        },
        {
          "title": "Ronde 3: Verdieping — Donkere modus (hoog contrast AAA ≥ 7:1)",
          "hints": [
            "Kies donkerblauw (#0f172a) als achtergrond met wit (#ffffff) als tekst — dat haalt meer dan 15:1 contrast!",
            "Zet lettergrootte op minimaal 18px, kies H1, vul een goede alt-tekst in en vink het AI-label aan."
          ],
          "missionTitle": "Ontwerp het avond-raambord in hoog-contrast donkere modus",
          "instruction": "Haal minimaal 7:1 contrast (AAA) voor goede leesbaarheid van buitenaf + tekst ≥ 18px + AI-label.",
          "previewHeadline": "Openingstijden Avondsalon — Donderdag tot 21:00",
          "previewBody": "Loop gerust binnen of reserveer via de QR-code bij de voordeur.",
          "initialBg": "#0f172a",
          "initialFg": "#94a3b8",
          "initialFontSize": 14,
          "initialHeadingTag": "h4",
          "minContrast": 7,
          "minFontSize": 18,
          "requireAiLabel": true,
          "altPlaceholder": "Bijv. Overzicht openingstijden avondsalon donderdag"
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
        "Waarom vereist een digitaal scherm in de etalage vaak nog hoger contrast (≥ 7:1)?"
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
        "teacherRole": "Laat studenten live zien hoe de contrastverhouding verspringt bij elke kleurknop in de WCAG Studio."
      },
      {
        "minutes": "25-75",
        "activity": "Praktische HTML-game (Toegankelijke Poster & Nieuwsbrief Bouwer)",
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
      "Welke websites of flyers vind jij zelf lastig leesbaar en waarom?"
    ],
    "differentiation": {
      "support": "Test samen welke 2 kleurknoppen direct groen worden.",
      "challenge": "Laat studenten ook alt-tekst schrijven voor een grafiek of kortingsbon."
    },
    "solutionKey": [
      "Ronde 1: Contrast ≥4.5:1, ≥16px, H1, alt-tekst ≥10 tekens.",
      "Ronde 2: Zelfde + AI-label AAN.",
      "Ronde 3: Contrast ≥7:1 (bijv. #ffffff op #0f172a), ≥18px, H1, alt-tekst + AI-label AAN."
    ],
    "commonMistakes": [
      "Vergeten H1 te kiezen in de keuzelijst.",
      "Alleen \"afbeelding\" typen als alt-tekst."
    ],
    "rubric": {
      "beginner": "Past kleuren aan met hulp van de contrastmeter.",
      "developing": "Maakt zelfstandig WCAG AA-publicaties met alt-tekst en AI-label.",
      "proficient": "Ontwerpt bewust voor verschillende kijkomstandigheden inclusief AAA-contrast."
    }
  }
});
