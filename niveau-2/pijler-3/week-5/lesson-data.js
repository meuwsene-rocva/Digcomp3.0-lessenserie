/**
 * DigComp 3.0 MBO Lessenserie — n2-p3-w5 (Stage-Infopagina Maken)
 * Classic IIFE-free registration via window.DigComp.registerLesson() (offline/file:// compatible).
 */
window.DigComp.registerLesson({
  "id": "n2-p3-w5",
  "level": 2,
  "pillar": 3,
  "pillarAnchor": 3,
  "week": 5,
  "title": "Stage-Infopagina Maken",
  "subtitle": "Toegankelijke infokaart met cijfers, correcte licenties, AI-label en FAQ-stroomschema",
  "durationMinutes": 90,
  "competences": [
    "3.1",
    "3.2",
    "3.3",
    "3.4"
  ],
  "loIds": [
    "LO3.1.14",
    "LO3.2.11",
    "LO3.3.16",
    "LO3.4.24"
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
      "hookTitle": "Capstone Pijler 3: Stage-Infopagina Maken",
      "hookScenario": "Als afsluiting van Pijler 3 bouw je een complete digitale infopagina voor nieuwe stagiairs bij Installatiebedrijf GroenTechniek: WCAG-toegankelijk ontwerp, juiste licenties & AI-label én een slim inwerk-stroomschema.",
      "starterQuestions": [
        "Hoe komen toegankelijkheid, auteursrecht en slimme processtappen samen op één bedrijfspagina?",
        "Welke controle doe je altijd als allerlaatste vóór publicatie?"
      ],
      "learningGoals": [
        "Ik combineer toegankelijke contentcreatie (WCAG), licentiebeheer en algoritmisch denken in één eindproduct.",
        "Ik zorg voor transparante AI-vermelding en juridisch veilige media.",
        "Ik test een interactieve inwerk-workflow voordat nieuwe stagiairs die gebruiken."
      ]
    },
    "instruction": {
      "minutes": 15,
      "demoTip": "Leg kort de opbouw van de 3 capstone-rondes uit (M09 WCAG → M11 Licenties → M12 Inwerk-workflow).",
      "cheatSheet": [
        {
          "title": "Publicatie-checklist Pijler 3",
          "points": [
            "1. Contrast ≥ 4.5:1, H1, alt-tekst, AI-label.",
            "2. Alleen vrije/gelicentieerde media + bronvermelding.",
            "3. Heldere inwerkstappen mét begeleider-check."
          ]
        }
      ]
    },
    "game": {
      "minutes": 50,
      "engine": "capstone",
      "title": "Stage-Infopagina Maken",
      "introText": "Bouw en keur de complete Stage-Infopagina van GroenTechniek in 3 gecombineerde studio’s!",
      "stages": [
        {
          "title": "Ronde 1: Basis — Toegankelijke welkomstpagina bouwen (WCAG)",
          "subEngine": "m09",
          "hints": [
            "Zorg voor contrast ≥ 4.5:1, tekstgrootte ≥ 16px, H1, duidelijke alt-tekst en vink het AI-label aan."
          ],
          "subConfig": {
            "missionTitle": "Maak de welkomstpagina voor nieuwe stagiairs toegankelijk",
            "instruction": "Configureer hoog contrast, leesbare tekst, H1, alt-tekst en het verplichte AI-label.",
            "previewHeadline": "Welkom stagiair bij GroenTechniek!",
            "previewBody": "Hier vind je jouw veiligheidsinstructie, gereedschapslijst en contactpersoon.",
            "initialBg": "#fef08a",
            "initialFg": "#cbd5e1",
            "initialFontSize": 12,
            "initialHeadingTag": "h4",
            "minContrast": 4.5,
            "minFontSize": 16,
            "requireAiLabel": true,
            "altPlaceholder": "Bijv. Stagiair en monteur bekijken zonnepaneel-schema"
          }
        },
        {
          "title": "Ronde 2: Kernmissie — Licentie & bronvermelding op orde brengen",
          "subEngine": "m11",
          "hints": [
            "Vervang de beschermde stockfoto zonder toestemming; gebruik de CC BY-foto mét bronvermelding.",
            "Stel rechts CC BY 4.0 in (NC/SA/ND uit) + AI-label AAN + bronvermelding."
          ],
          "subConfig": {
            "missionTitle": "Check de gebruikte afbeeldingen en kies de licentie van je infopagina",
            "instruction": "Beoordeel de 2 media-items en stel rechts CC BY 4.0 + AI-label + bronvermelding in.",
            "assets": [
              {
                "id": "c1",
                "title": "Foto warmtepomp van concurrent",
                "licenseTag": "© Alle rechten voorbehouden",
                "usageContext": "Gekopieerd van andere website zonder akkoord.",
                "expectedDecision": "ask_or_replace"
              },
              {
                "id": "c2",
                "title": "Iconenset gereedschap (CC BY 4.0)",
                "licenseTag": "CC BY 4.0",
                "usageContext": "Vrij te gebruiken met naamsvermelding.",
                "expectedDecision": "use_credit"
              }
            ],
            "licenseBuilder": {
              "scenario": "GroenTechniek deelt de nieuwe stagegids onder CC BY 4.0 met AI-transparantielabel zodat ook scholen hem mogen gebruiken.",
              "expectNc": false,
              "expectSa": false,
              "expectNd": false,
              "expectAiTag": true,
              "requireAuthorText": true,
              "defaultTitle": "Stagegids GroenTechniek"
            }
          }
        },
        {
          "title": "Ronde 3: Verdieping — Digitale inwerk-workflow testen",
          "subEngine": "m12",
          "hints": [
            "Volgorde: Veiligheidsquiz lezen → ALS gereedschap compleet → Begeleider-check → Werkvloer op."
          ],
          "subConfig": {
            "missionTitle": "Test de digitale inwerk-workflow voor dag 1",
            "instruction": "Plaats de 4 inwerkstappen in de juiste volgorde en draai de simulatie.",
            "blocks": [
              {
                "id": "s1",
                "label": "1. Lees de digitale veiligheidsinstructie",
                "kind": "action"
              },
              {
                "id": "s2",
                "label": "2. ALS PBM-set (helm/schoenen) ontbreekt → vraag magazijn",
                "kind": "condition"
              },
              {
                "id": "s3",
                "label": "3. MENSELIJKE CONTROLE: praktijkbegeleider tekent af",
                "kind": "human"
              },
              {
                "id": "s4",
                "label": "4. Start eerste klus samen met monteur",
                "kind": "action"
              }
            ],
            "expectedSequence": [
              "s1",
              "s2",
              "s3",
              "s4"
            ],
            "testCases": [
              {
                "label": "Nieuwe stagiair zonder schoenen",
                "input": "PBM = onvolledig",
                "expectedOutput": "Haalt eerst PBM bij magazijn en begeleider tekent af.",
                "requireBlocksInOrder": [
                  "s1",
                  "s2",
                  "s3",
                  "s4"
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
        "Wat maakt een digitale bedrijfspagina professioneel én betrouwbaar?"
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
        "teacherRole": "Leg kort de opbouw van de 3 capstone-rondes uit (M09 WCAG → M11 Licenties → M12 Inwerk-workflow)."
      },
      {
        "minutes": "25-75",
        "activity": "Praktische HTML-game (Stage-Infopagina Maken)",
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
      "Hoe kun je deze 3 checks toepassen als je straks een presentatie of website voor school maakt?"
    ],
    "differentiation": {
      "support": "Bespreek per ronde kort welke 1 regel centraal staat.",
      "challenge": "Laat studenten bedenken hoe ze de pagina ook voor NT2-collega’s nog duidelijker maken."
    },
    "solutionKey": [
      "Ronde 1: WCAG AA contrast, ≥16px, H1, alt-tekst, AI-label.",
      "Ronde 2: Concurrentfoto=replace, iconen=use_credit, CC BY 4.0 + AI-label + bron.",
      "Ronde 3: s1 → s2 → s3 → s4."
    ],
    "commonMistakes": [
      "Per ongeluk NC of SA aanvinken terwijl CC BY 4.0 werd gevraagd."
    ],
    "rubric": {
      "beginner": "Rondt de 3 deelstudio’s af met steun.",
      "developing": "Publiceert zelfstandig toegankelijke, licentieveilige content.",
      "proficient": "Integreert WCAG, auteursrecht, AI-transparantie en logische workflow foutloos."
    }
  }
});
