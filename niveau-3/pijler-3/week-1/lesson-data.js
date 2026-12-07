/**
 * DigComp 3.0 MBO Lessenserie — n3-p3-w1 (Multi-Format Content Studio)
 * Classic IIFE-free registration via window.DigComp.registerLesson() (offline/file:// compatible).
 */
window.DigComp.registerLesson({
  "id": "n3-p3-w1",
  "level": 3,
  "pillar": 3,
  "pillarAnchor": 3,
  "week": 1,
  "title": "Multi-Format Content Studio",
  "subtitle": "Content afstemmen op doelgroep en WCAG-eisen met doelgerichte ethische AI-inzet",
  "durationMinutes": 90,
  "competences": [
    "3.1"
  ],
  "loIds": [
    "LO3.1.13",
    "LO3.1.14",
    "LO3.1.16",
    "LO3.1.18",
    "LO3.1.19",
    "LO3.1.20"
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
      "hookTitle": "Multi-format toegankelijke webcontent bij Sportportaal RegioWest",
      "hookScenario": "Als vakspecialist maak je dezelfde boodschap geschikt voor meerdere kanalen (webpagina, narrowcasting-scherm en mobiele nieuwsbrief). Alle versies moeten voldoen aan WCAG 2.1 AA/AAA, heldere koppenhiërarchie, beschrijvende alt-teksten en transparante AI-vermelding.",
      "starterQuestions": [
        "Waarom werkt één standaard poster niet automatisch goed op zowel een smartphone als een groot scherm in de hal?",
        "Welk verschil maakt een goede H1-koppenstructuur voor iemand die met een schermlezer navigeert?"
      ],
      "learningGoals": [
        "Ik ontwerp multi-format digitale content die voldoet aan WCAG 2.1 AA en AAA-contrasteisen.",
        "Ik schrijf functionele alt-teksten die aansluiten bij het doel van de pagina.",
        "Ik pas verplichte AI-transparantie toe bij AI-gegenereerde visuals en conceptteksten."
      ]
    },
    "instruction": {
      "minutes": 15,
      "demoTip": "Laat studenten vergelijken wat het verschil is tussen decoratieve vs informatieve alt-tekst (en hoe schermlezers H1 vs dikgedrukte `<p>` behandelen).",
      "cheatSheet": [
        {
          "title": "Multi-Format WCAG-regels (MBO-3)",
          "points": [
            "Web & mobiel: minimaal 4.5:1 contrast en ≥ 16px basisletter.",
            "Groot hal-scherm / slechtziend: streef naar AAA (≥ 7:1) en ≥ 18px.",
            "Altijd echte semantische koppen (H1 → H2 → H3), nooit kopniveaus overslaan.",
            "AI-element gebruikt? Altijd duidelijk en vindbaar labelen."
          ]
        }
      ]
    },
    "game": {
      "minutes": 50,
      "engine": "m09",
      "title": "Multi-Format Content Studio",
      "introText": "Bouw 3 kanaalspecifieke, volledig toegankelijke publicaties in de Multi-Format Content Studio!",
      "stages": [
        {
          "title": "Ronde 1: Basis — Mobiele webpagina zwemrooster (AA ≥ 4.5:1)",
          "hints": [
            "Kies hoog contrast (≥ 4.5:1), minimaal 16px, H1 en een alt-tekst met \"zwembad\" of \"rooster\"."
          ],
          "missionTitle": "Optimaliseer de mobiele roosterpagina voor alle bezoekers",
          "instruction": "Stel hoog contrast, tekstgrootte ≥ 16px, H1 en een informatieve alt-tekst in.",
          "previewHeadline": "Zwemrooster & Banenzwemmen Voorjaar 2026",
          "previewBody": "Bekijk rustige uren voor doelgroepzwemmen, rolstoelhelling en prikkelarm zwemmen.",
          "initialBg": "#fef08a",
          "initialFg": "#cbd5e1",
          "initialFontSize": 12,
          "initialHeadingTag": "p",
          "minContrast": 4.5,
          "minFontSize": 16,
          "requireAiLabel": false,
          "requireAltKeywords": [
            "zwem",
            "rooster",
            "bad",
            "baan"
          ],
          "altPlaceholder": "Bijv. Overzicht banenzwemmen en zwembadtijden"
        },
        {
          "title": "Ronde 2: Kernmissie — Nieuwsbrief met AI-visual (AA + AI-label)",
          "hints": [
            "Haal contrast ≥ 4.5:1, tekst ≥ 16px, H1, alt-tekst met \"sport\" of \"jeugd\", én vink het AI-label aan."
          ],
          "missionTitle": "Publiceer de kwartaalnieuwsbrief inclusief AI-vermelding",
          "instruction": "Maak de nieuwsbrief WCAG AA-proof én schakel het transparante AI-label in.",
          "previewHeadline": "Jeugdsportfonds: Gratis proeflessen in mei",
          "previewBody": "Alle jongeren van 12 t/m 18 jaar kunnen 3 gratis proeflessen volgen bij 14 clubs.",
          "initialBg": "#e0f2fe",
          "initialFg": "#94a3b8",
          "initialFontSize": 13,
          "initialHeadingTag": "h4",
          "minContrast": 4.5,
          "minFontSize": 16,
          "requireAiLabel": true,
          "requireAltKeywords": [
            "sport",
            "jeugd",
            "les",
            "club"
          ],
          "altPlaceholder": "Bijv. Jongeren doen mee aan proefles sportclub"
        },
        {
          "title": "Ronde 3: Verdieping — Hal-infobord op afstand (AAA ≥ 7:1 & ≥ 18px)",
          "hints": [
            "Kies donkerblauw (#0f172a) + wit (#ffffff) voor AAA-contrast (>15:1), schuif tekst naar ≥ 18px, kies H1, vul alt-tekst in en vink het AI-label aan."
          ],
          "missionTitle": "Ontwerp het narrowcasting-scherm voor de sporthal-entree",
          "instruction": "Voldoe aan AAA-contrast (≥ 7:1), lettergrootte ≥ 18px, H1, alt-tekst en AI-label.",
          "previewHeadline": "Zaalindeling Vandaag — Bekijk direct jouw veld",
          "previewBody": "Veld 1: Rolstoelbasketbal · Veld 2: Volleybal · Veld 3: Jeugdtraining.",
          "initialBg": "#0f172a",
          "initialFg": "#94a3b8",
          "initialFontSize": 13,
          "initialHeadingTag": "h4",
          "minContrast": 7,
          "minFontSize": 18,
          "requireAiLabel": true,
          "altPlaceholder": "Bijv. Plattegrond met veld 1 tot en met 3 van de sporthal"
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
        "Wanneer kies je voor een donkere achtergrond met witte tekst versus een lichte achtergrond met donkere tekst?"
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
        "teacherRole": "Laat studenten vergelijken wat het verschil is tussen decoratieve vs informatieve alt-tekst (en hoe schermlezers H1 vs dikgedrukte `<p>` behandelen)."
      },
      {
        "minutes": "25-75",
        "activity": "Praktische HTML-game (Multi-Format Content Studio)",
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
      "Hoe test je een eigen presentatie of webpagina snel op toegankelijkheid?"
    ],
    "differentiation": {
      "support": "Wijs op de specifieke trefwoorden die in de alt-tekst helpen voor duidelijkheid.",
      "challenge": "Laat studenten bedenken welke extra aanpassing nodig is voor kleurenblinde gebruikers in een grafiek (patronen/labels naast kleur)."
    },
    "solutionKey": [
      "Ronde 1: Contrast ≥4.5:1, ≥16px, H1, alt met zwem/rooster.",
      "Ronde 2: Contrast ≥4.5:1, ≥16px, H1, alt met sport/jeugd, AI-label AAN.",
      "Ronde 3: Contrast ≥7:1, ≥18px, H1, alt, AI-label AAN."
    ],
    "commonMistakes": [
      "Vergeten de lettergrootte naar 18px te schuiven in Ronde 3."
    ],
    "rubric": {
      "beginner": "Past contrast aan met hulp.",
      "developing": "Maakt multi-format content zelfstandig WCAG AA-toegankelijk.",
      "proficient": "Stem ontwerp, AAA-contrast, semantiek en AI-transparantie nauwkeurig af op het kanaal."
    }
  }
});
