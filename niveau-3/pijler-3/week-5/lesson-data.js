/**
 * DigComp 3.0 MBO Lessenserie — n3-p3-w5 (Afdelings-Microsite & Automatisering)
 * Classic IIFE-free registration via window.DigComp.registerLesson() (offline/file:// compatible).
 */
window.DigComp.registerLesson({
  "id": "n3-p3-w5",
  "level": 3,
  "pillar": 3,
  "pillarAnchor": 3,
  "week": 5,
  "title": "Afdelings-Microsite & Automatisering",
  "subtitle": "Toegankelijke microsite met eerlijke datavisualisatie, licentie-audit en werkende routing",
  "durationMinutes": 90,
  "competences": [
    "3.1",
    "3.2",
    "3.3",
    "3.4"
  ],
  "loIds": [
    "LO3.1.18",
    "LO3.2.17",
    "LO3.3.21",
    "LO3.4.32"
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
      "hookTitle": "Capstone Pijler 3 (N3): Afdelings-Microsite & Automatisering",
      "hookScenario": "Als vakspecialist lever je een complete afdelings-microsite op voor het nieuwe duurzaamheidsloket: WCAG-toegankelijk ontwerp, volledige IP/licentie-audit én een geautomatiseerde aanvraagflow met menselijke controle.",
      "starterQuestions": [
        "Welke 3 kwaliteitscontroles voer je altijd uit voordat een afdelings-microsite live gaat?",
        "Hoe voorkom je dat een mooie pagina toch faalt op toegankelijkheid of auteursrecht?"
      ],
      "learningGoals": [
        "Ik integreer WCAG-ontwerp, auteursrecht/AI-labels en veilige workflow-automatisering in één lancering.",
        "Ik test en documenteer elk onderdeel zelfstandig op MBO-3 vakniveau.",
        "Ik rond Pijler 3 aantoonbaar af."
      ]
    },
    "instruction": {
      "minutes": 15,
      "demoTip": "Capstone N3-P3 combineert M09 (WCAG Studio) → M11 (Licentie-audit) → M12 (Aanvraag-automatisering).",
      "cheatSheet": [
        {
          "title": "Microsite Go-Live Checklist",
          "points": [
            "1. Contrast ≥ 4.5:1, H1, beschrijvende alt-tekst, AI-label.",
            "2. Licenties & bronvermelding 100% vrij van claims.",
            "3. Aanvraag-workflow getest met AVG-check en menselijke controle."
          ]
        }
      ]
    },
    "game": {
      "minutes": 50,
      "engine": "capstone",
      "title": "Afdelings-Microsite & Automatisering",
      "introText": "Breng de Afdelings-Microsite live in 3 geïntegreerde rondes!",
      "stages": [
        {
          "title": "Ronde 1: Basis — Microsite WCAG AA + AI-label inrichten (M09)",
          "subEngine": "m09",
          "hints": [
            "Contrast ≥ 4.5:1, tekst ≥ 16px, H1, alt-tekst over duurzaamheidsloket en AI-label AAN."
          ],
          "subConfig": {
            "missionTitle": "Maak de landingspagina van het Duurzaamheidsloket toegankelijk",
            "instruction": "Configureer hoog contrast, H1, ≥16px, duidelijke alt-tekst en het verplichte AI-label.",
            "previewHeadline": "Duurzaamheidsloket — Advies voor energie & isolatie",
            "previewBody": "Vraag gratis advies aan voor uw woning of bedrijfspand in onze gemeente.",
            "initialBg": "#fef08a",
            "initialFg": "#cbd5e1",
            "initialFontSize": 12,
            "initialHeadingTag": "h4",
            "minContrast": 4.5,
            "minFontSize": 16,
            "requireAiLabel": true,
            "altPlaceholder": "Bijv. Adviseur bespreekt isolatieplan met bewoner"
          }
        },
        {
          "title": "Ronde 2: Kernmissie — Licentiecheck & open publicatielicentie (M11)",
          "subEngine": "m11",
          "hints": [
            "Vervang het \"Personal use only\"-font; gebruik het MIT-script met bronvermelding; stel CC BY-SA 4.0 + AI-label + bronvermelding in."
          ],
          "subConfig": {
            "missionTitle": "Rond de licentie-audit van de microsite af",
            "instruction": "Beoordeel de 2 componenten en stel rechts CC BY-SA 4.0 + AI-label + bronvermelding in.",
            "assets": [
              {
                "id": "m1",
                "title": "Formulier-script Valid8.js",
                "licenseTag": "MIT License",
                "usageContext": "Open-source validatiescript met licentieheader.",
                "expectedDecision": "use_credit"
              },
              {
                "id": "m2",
                "title": "Sierlettertype EcoScript.otf",
                "licenseTag": "Free for Personal Use Only",
                "usageContext": "Gepland voor zakelijke gemeentelijke microsite.",
                "expectedDecision": "ask_or_replace"
              }
            ],
            "licenseBuilder": {
              "scenario": "De microsite-handleiding wordt gedeeld onder CC BY-SA 4.0 mét AI-label zodat andere gemeenten mogen meebouwen onder dezelfde voorwaarden.",
              "expectNc": false,
              "expectSa": true,
              "expectNd": false,
              "expectAiTag": true,
              "requireAuthorText": true,
              "defaultTitle": "Handboek Duurzaamheidsloket"
            }
          }
        },
        {
          "title": "Ronde 3: Verdieping — Geautomatiseerde adviesaanvraag testen (M12)",
          "subEngine": "m12",
          "hints": [
            "Volgorde: Aanvraag valideren → ALS zakelijk grootpand → Routeer naar specialist → Menselijke controle & afspraak bevestigen → Log AVG-conform."
          ],
          "subConfig": {
            "missionTitle": "Test de aanvraag-workflow van het Duurzaamheidsloket",
            "instruction": "Bouw de 4-staps aanvraagflow op en draai de testcases.",
            "blocks": [
              {
                "id": "x1",
                "label": "1. Controleer verplichte velden & vraag AVG-toestemming",
                "kind": "action"
              },
              {
                "id": "x2",
                "label": "2. ALS bedrijfspand > 500 m² → wijs toe aan senior adviseur",
                "kind": "condition"
              },
              {
                "id": "x3",
                "label": "3. MENSELIJKE CONTROLE: adviseur verifieert aanvraag & plant bezoek",
                "kind": "human"
              },
              {
                "id": "x4",
                "label": "4. Stuur bevestiging met duidelijke bewaartermijn",
                "kind": "action"
              }
            ],
            "expectedSequence": [
              "x1",
              "x2",
              "x3",
              "x4"
            ],
            "testCases": [
              {
                "label": "Groot bedrijfspand (800 m²)",
                "input": "Bedrijf 800 m²",
                "expectedOutput": "Met AVG-toestemming direct doorgestuurd naar senior adviseur.",
                "requireBlocksInOrder": [
                  "x1",
                  "x2",
                  "x3",
                  "x4"
                ]
              }
            ]
          }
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
        "Wat maakt het verschil tussen \"even een site online zetten\" en een professionele, verantwoorde lancering?"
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
        "teacherRole": "Capstone N3-P3 combineert M09 (WCAG Studio) → M11 (Licentie-audit) → M12 (Aanvraag-automatisering)."
      },
      {
        "minutes": "25-75",
        "activity": "Praktische HTML-game (Afdelings-Microsite & Automatisering)",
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
      "Welke fout zou de meeste kosten of reputatieschade hebben veroorzaakt als hij niet was opgevangen?"
    ],
    "differentiation": {
      "support": "Benoem per ronde de 3 checks op het bord.",
      "challenge": "Laat studenten ook bedenken hoe de microsite maandelijks actueel gehouden wordt."
    },
    "solutionKey": [
      "Ronde 1: WCAG AA + H1 + ≥16px + alt + AI-label.",
      "Ronde 2: MIT=use_credit, PersonalFont=replace, CC BY-SA 4.0 + AI-label + bron.",
      "Ronde 3: x1→x2→x3→x4."
    ],
    "commonMistakes": [
      "Vergeten SA aan te vinken in Ronde 2."
    ],
    "rubric": {
      "beginner": "Rondt de 3 rondes af met begeleiding.",
      "developing": "Levert zelfstandig een toegankelijke, licentiezuivere microsite + workflow op.",
      "proficient": "Beheerst end-to-end contentcreatie op MBO-3 vakniveau."
    }
  }
});
