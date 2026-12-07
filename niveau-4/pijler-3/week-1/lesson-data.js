/**
 * DigComp 3.0 MBO Lessenserie — n4-p3-w1 (Campagne- & WCAG-Productieleider)
 * Classic IIFE-free registration via window.DigComp.registerLesson() (offline/file:// compatible).
 */
window.DigComp.registerLesson({
  "id": "n4-p3-w1",
  "level": 4,
  "pillar": 3,
  "pillarAnchor": 3,
  "week": 1,
  "title": "Campagne- & WCAG-Productieleider",
  "subtitle": "Cross-media campagne auditen op WCAG-toegankelijkheid en ethisch AI-beleid",
  "durationMinutes": 90,
  "competences": [
    "3.1"
  ],
  "loIds": [
    "LO3.1.18",
    "LO3.1.19",
    "LO3.1.20",
    "LO3.1.22",
    "LO3.1.23",
    "LO3.1.24"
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
      "hookTitle": "Campagne- & WCAG-Productieleider (European Accessibility Act)",
      "hookScenario": "Sinds juni 2025 verplicht de European Accessibility Act (EAA) digitale dienstverleners, webshops en portals tot aantoonbare WCAG 2.1 AA-toegankelijkheid. Als productieleider keur je 3 campagne-deliverables op contrast, semantiek, alternatieve tekst en verplichte AI-transparantie.",
      "starterQuestions": [
        "Wat zijn de juridische én zakelijke gevolgen als een nieuwe webshop of klantportal niet aan de EAA / WCAG 2.1 AA voldoet?",
        "Waarom is achteraf \"toegankelijkheid repareren\" 5× duurder dan Accessible-by-Design vanaf schets 1?"
      ],
      "learningGoals": [
        "Ik stuur digitale contentproductie aan op volledige WCAG 2.1 AA/AAA- en EAA-compliance.",
        "Ik borg semantische kopstructuren, nauwkeurige alt-teksten en transparante AI-labels als vaste vrijgave-eisen.",
        "Ik maak bewuste afwegingen tussen huisstijl, leesbaarheid en inclusief bereik."
      ]
    },
    "instruction": {
      "minutes": 15,
      "demoTip": "Koppel WCAG 2.1 AA aan de European Accessibility Act (EAA) die per juni 2025 voor zakelijke e-commerce en digitale diensten geldt.",
      "cheatSheet": [
        {
          "title": "EAA & WCAG Productie-Audit (MBO-4)",
          "points": [
            "EAA verplicht WCAG 2.1 AA: contrast ≥ 4.5:1 (streef AAA ≥ 7:1 voor kernacties).",
            "Eén heldere H1 per pagina zonder overgeslagen kopniveaus.",
            "Alt-tekst geeft functionele context bij grafieken, knoppen en visuals.",
            "EU AI Act Art. 50: synthetische of AI-bewerkte media transparant labelen."
          ]
        }
      ]
    },
    "game": {
      "minutes": 50,
      "engine": "m09",
      "title": "Campagne- & WCAG-Productieleider",
      "introText": "Keur en corrigeer 3 producties als Campagne- & WCAG-Productieleider!",
      "stages": [
        {
          "title": "Ronde 1: Basis — EAA-toets op e-commerce landingspagina",
          "hints": [
            "Stel contrast ≥ 4.5:1, tekst ≥ 16px, H1 en een functionele alt-tekst met \"product\" of \"bestel\" in."
          ],
          "missionTitle": "Maak de publieke product-landingspagina EAA/WCAG AA-compliant",
          "instruction": "Herstel contrast, tekstschaal, kopstructuur en alt-tekst vóór publicatie.",
          "previewHeadline": "Zakelijk Service-Abonnement 2026 — Direct Vergelijken",
          "previewBody": "Volledig transparante tarieven, 24/7 ondersteuning en maandelijks opzegbaar.",
          "initialBg": "#fef08a",
          "initialFg": "#cbd5e1",
          "initialFontSize": 11,
          "initialHeadingTag": "p",
          "minContrast": 4.5,
          "minFontSize": 16,
          "requireAiLabel": false,
          "requireAltKeywords": [
            "service",
            "abonnement",
            "vergelijk",
            "tarief",
            "product"
          ],
          "altPlaceholder": "Bijv. Overzichtstabel met tarieven zakelijk service-abonnement"
        },
        {
          "title": "Ronde 2: Kernmissie — AI-campagnevisual keuren (WCAG AA + Art. 50 AI-label)",
          "hints": [
            "Contrast ≥ 4.5:1, ≥ 16px, H1, alt-tekst met \"campagne\" of \"duurzaam\", én vink het verplichte AI-label aan."
          ],
          "missionTitle": "Voldoe aan zowel WCAG 2.1 AA als EU AI Act Art. 50 transparantie",
          "instruction": "Corrigeer alle toegankelijkheidspunten én schakel het verplichte AI-label in.",
          "previewHeadline": "Circulair Ondernemen — Regio-Campagne 2026",
          "previewBody": "Sluit aan bij 120 bedrijven die hun digitale keten verduurzamen.",
          "initialBg": "#e0f2fe",
          "initialFg": "#94a3b8",
          "initialFontSize": 12,
          "initialHeadingTag": "h4",
          "minContrast": 4.5,
          "minFontSize": 16,
          "requireAiLabel": true,
          "requireAltKeywords": [
            "circulair",
            "campagne",
            "duurzaam",
            "bedrijf"
          ],
          "altPlaceholder": "Bijv. Campagnevisual circulaire bedrijven in de regio"
        },
        {
          "title": "Ronde 3: Verdieping — Publiek crisis- & toegankelijkheidsportaal (AAA ≥ 7:1)",
          "hints": [
            "Kies AAA-contrast (≥ 7:1, bijv. wit op donkerblauw), ≥ 18px tekst, H1, beschrijvende alt-tekst en AI-label AAN."
          ],
          "missionTitle": "Bereik AAA-leesbaarheid voor hoog-contrast publiekscommunicatie",
          "instruction": "Behaal ≥ 7:1 contrast, ≥ 18px lettergrootte, H1, alt-tekst en AI-label.",
          "previewHeadline": "Publieksportaal — Toegankelijke Dienstverlening",
          "previewBody": "Alle formulieren, handleidingen en statusupdates in heldere B1-taal en hoog contrast.",
          "initialBg": "#0f172a",
          "initialFg": "#94a3b8",
          "initialFontSize": 13,
          "initialHeadingTag": "h4",
          "minContrast": 7,
          "minFontSize": 18,
          "requireAiLabel": true,
          "altPlaceholder": "Bijv. Overzicht digitale loketten in hoog contrast"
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
        "Hoe verdedig je WCAG-contrasteisen als een vormgever of opdrachtgever vasthoudt aan lichtgrijze tekst op pastelgeel?"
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
        "teacherRole": "Koppel WCAG 2.1 AA aan de European Accessibility Act (EAA) die per juni 2025 voor zakelijke e-commerce en digitale diensten geldt."
      },
      {
        "minutes": "25-75",
        "activity": "Praktische HTML-game (Campagne- & WCAG-Productieleider)",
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
      "Welke stappen horen in een toegankelijkheidsverklaring van een organisatie?"
    ],
    "differentiation": {
      "support": "Bespreek het verschil tussen AA (4.5:1) en AAA (7:1).",
      "challenge": "Laat studenten de 4 WCAG-principes (Waarneembaar, Bedienbaar, Begrijpelijk, Robuust — POUR) koppelen aan deze studio."
    },
    "solutionKey": [
      "Ronde 1: AA ≥4.5:1, ≥16px, H1, alt met sleutelwoord.",
      "Ronde 2: AA ≥4.5:1, ≥16px, H1, alt + AI-label.",
      "Ronde 3: AAA ≥7:1, ≥18px, H1, alt + AI-label."
    ],
    "commonMistakes": [
      "Vergeten dat de alt-tekst inhoudelijk moet aansluiten bij het onderwerp."
    ],
    "rubric": {
      "beginner": "Past waarden aan op aanwijzing.",
      "developing": "Stelt EAA/WCAG AA- & AAA-publicaties zelfstandig samen.",
      "proficient": "Stuurt toegankelijke en AI-transparante contentproductie aan op productieleiderniveau."
    }
  }
});
