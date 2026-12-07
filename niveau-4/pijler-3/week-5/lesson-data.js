/**
 * DigComp 3.0 MBO Lessenserie — n4-p3-w5 (Digitale Productlancering (End-to-End))
 * Classic IIFE-free registration via window.DigComp.registerLesson() (offline/file:// compatible).
 */
window.DigComp.registerLesson({
  "id": "n4-p3-w5",
  "level": 4,
  "pillar": 3,
  "pillarAnchor": 3,
  "week": 5,
  "title": "Digitale Productlancering (End-to-End)",
  "subtitle": "Klanttool opleveren met WCAG-audit, KPI-visuals, IP-compliance en human-in-the-loop",
  "durationMinutes": 90,
  "competences": [
    "3.1",
    "3.2",
    "3.3",
    "3.4"
  ],
  "loIds": [
    "LO3.1.24",
    "LO3.2.25",
    "LO3.3.27",
    "LO3.4.38"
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
      "hookTitle": "Capstone Pijler 3 (N4): Digitale Productlancering (End-to-End)",
      "hookScenario": "Als productieleider lanceer je een nieuw publiek digitaal adviesproduct van A tot Z: EAA/WCAG AAA-toegankelijkheid (M09), OSS/CC IP-vrijgave (M11) en een human-oversight automatiseringsarchitectuur (M12).",
      "starterQuestions": [
        "Welke 3 go/no-go vrijgavecriteria moet elk digitaal product op MBO-4 niveau doorstaan vóór lancering?",
        "Hoe voorkom je last-minute vertraging door toegankelijkheid en IP-compliance vanaf dag 1 in te bouwen?"
      ],
      "learningGoals": [
        "Ik leid een volledige digitale productlancering langs EAA/WCAG-, IP/OSS- en human-oversight kwaliteitspoorten.",
        "Ik borg transparantie over AI-inzet in zowel UI, licentie als backend-workflow.",
        "Ik rond Pijler 3 op MBO Niveau 4 integraal af."
      ]
    },
    "instruction": {
      "minutes": 15,
      "demoTip": "Capstone N4-P3 combineert M09 (EAA/WCAG AAA) → M11 (IP/OSS-vrijgave) → M12 (Human-oversight lancering).",
      "cheatSheet": [
        {
          "title": "End-to-End Launch Gate (N4-P3)",
          "points": [
            "1. WCAG AAA (≥ 7:1) + H1 + alt-tekst + Art. 50 AI-label.",
            "2. OSS/Media licentie-audit + open licentie/bronvermelding.",
            "3. Productie-workflow met PII-filter, drempelwaarde, human-oversight en auditlog."
          ]
        }
      ]
    },
    "game": {
      "minutes": 50,
      "engine": "capstone",
      "title": "Digitale Productlancering (End-to-End)",
      "introText": "Breng het nieuwe digitale adviesproduct door alle 3 Launch Gates!",
      "stages": [
        {
          "title": "Ronde 1: Basis — Launch Gate 1: EAA/WCAG AAA & AI-transparantie (M09)",
          "subEngine": "m09",
          "hints": [
            "Stel AAA-contrast (≥ 7:1), ≥ 18px tekst, H1, functionele alt-tekst én het verplichte AI-label in."
          ],
          "subConfig": {
            "missionTitle": "Launch Gate 1: Publieke productpagina naar AAA-kwaliteit",
            "instruction": "Haal ≥ 7:1 contrast, ≥ 18px lettergrootte, H1, beschrijvende alt-tekst en AI-label.",
            "previewHeadline": "EnergieCheck Zakelijk — Interactieve Adviestool",
            "previewBody": "Bereken direct uw besparingspotentieel en subsidiekansen conform actuele regelgeving.",
            "initialBg": "#0f172a",
            "initialFg": "#94a3b8",
            "initialFontSize": 12,
            "initialHeadingTag": "p",
            "minContrast": 7,
            "minFontSize": 18,
            "requireAiLabel": true,
            "altPlaceholder": "Bijv. Dashboard-voorbeeld van de zakelijke energiecheck"
          }
        },
        {
          "title": "Ronde 2: Kernmissie — Launch Gate 2: OSS/IP-compliance vrijgave (M11)",
          "subEngine": "m11",
          "hints": [
            "Apache 2.0-lib=use_credit, GPLv3-in-gesloten-app=ask_or_replace; configureer CC BY 4.0 + AI-label + bronvermelding voor de publieke documentatie."
          ],
          "subConfig": {
            "missionTitle": "Launch Gate 2: Juridische vrijgave van code & publieke documentatie",
            "instruction": "Beoordeel de 2 softwarecomponenten en stel CC BY 4.0 + AI-label + bronvermelding in voor de gebruikersgids.",
            "assets": [
              {
                "id": "l1",
                "title": "Rekenkern CalcCore (Apache 2.0)",
                "licenseTag": "Apache 2.0",
                "usageContext": "Licentietekst en NOTICE inbegrepen.",
                "expectedDecision": "use_credit"
              },
              {
                "id": "l2",
                "title": "Kaartmodule MapPro (GPLv3)",
                "licenseTag": "GPLv3 Strong Copyleft",
                "usageContext": "Gepland in gesloten product zonder openbaarmaking broncode.",
                "expectedDecision": "ask_or_replace"
              }
            ],
            "licenseBuilder": {
              "scenario": "De publieke handleiding en rekenmethodiek worden vrij gedeeld onder CC BY 4.0 mét AI-transparantielabel.",
              "expectNc": false,
              "expectSa": false,
              "expectNd": false,
              "expectAiTag": true,
              "requireAuthorText": true,
              "defaultTitle": "Methodiek EnergieCheck Zakelijk"
            }
          }
        },
        {
          "title": "Ronde 3: Verdieping — Launch Gate 3: Productie-workflow met fallback (M12)",
          "subEngine": "m12",
          "hints": [
            "Volgorde: PII-filter vóór AI → ALS afwijkend profiel / onzekerheid → Menselijke expertcontrole → Definitief advies + auditlog."
          ],
          "subConfig": {
            "missionTitle": "Launch Gate 3: Valideer de advies-pipeline met menselijk toezicht",
            "instruction": "Bouw de 4 productiestappen in de juiste volgorde en voer de simulatie uit.",
            "blocks": [
              {
                "id": "f1",
                "label": "1. Valideer invoer & strip persoonsgegevens vóór modelberekening",
                "kind": "action"
              },
              {
                "id": "f2",
                "label": "2. ALS subsidiebedrag > €25.000 OF lage betrouwbaarheid → escaleer",
                "kind": "condition"
              },
              {
                "id": "f3",
                "label": "3. MENSELIJKE CONTROLE: energie-adviseur valideert eindrapport",
                "kind": "human"
              },
              {
                "id": "f4",
                "label": "4. Publiceer transparant advies met bronverwijzing & auditlog",
                "kind": "action"
              }
            ],
            "expectedSequence": [
              "f1",
              "f2",
              "f3",
              "f4"
            ],
            "testCases": [
              {
                "label": "Grote zakelijke aanvraag (€40.000)",
                "input": "Subsidie = €40.000",
                "expectedOutput": "Automatisch geëscaleerd naar specialist voor menselijke validatie!",
                "requireBlocksInOrder": [
                  "f1",
                  "f2",
                  "f3",
                  "f4"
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
        "Welke Launch Gate zou in een echte organisatie zonder goede regie het snelst worden overgeslagen — en wat is dan het risico?"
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
        "teacherRole": "Capstone N4-P3 combineert M09 (EAA/WCAG AAA) → M11 (IP/OSS-vrijgave) → M12 (Human-oversight lancering)."
      },
      {
        "minutes": "25-75",
        "activity": "Praktische HTML-game (Digitale Productlancering (End-to-End))",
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
      "Hoe bewijs je aan een opdrachtgever dat jouw digitale product aantoonbaar EAA-, IP- en AI-compliant is?"
    ],
    "differentiation": {
      "support": "Loop kort alle 3 gate-eisen langs vóór de start.",
      "challenge": "Laat studenten een 1-pagina \"Release Sign-Off\" checklist schrijven voor hun eigen afstudeerproduct."
    },
    "solutionKey": [
      "Ronde 1: AAA ≥7:1, ≥18px, H1, alt, AI-label.",
      "Ronde 2: Apache=use_credit, GPLv3=replace, CC BY 4.0 + AI-label + bron.",
      "Ronde 3: f1→f2→f3→f4."
    ],
    "commonMistakes": [
      "In Ronde 1 op AA (4.5:1) blijven hangen terwijl AAA (7.0:1) vereist was."
    ],
    "rubric": {
      "beginner": "Doorloopt gates met ondersteuning.",
      "developing": "Voert alle 3 Launch Gates zelfstandig en foutloos uit.",
      "proficient": "Stuurt een volledige, verantwoorde digitale productlancering aan op MBO-4 niveau."
    }
  }
});
