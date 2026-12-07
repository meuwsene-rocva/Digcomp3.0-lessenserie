/**
 * DigComp 3.0 MBO Lessenserie — n3-p1-w5 (Afdelingsadvies Datamissie)
 * Classic IIFE-free registration via window.DigComp.registerLesson() (offline/file:// compatible).
 */
window.DigComp.registerLesson({
  "id": "n3-p1-w5",
  "level": 3,
  "pillar": 1,
  "pillarAnchor": 1,
  "week": 5,
  "title": "Afdelingsadvies Datamissie",
  "subtitle": "Meerdere bronnen onderzoeken, AI-claims verifiëren, dataset analyseren en adviseren",
  "durationMinutes": 90,
  "competences": [
    "1.1",
    "1.2",
    "1.3"
  ],
  "loIds": [
    "LO1.1.15",
    "LO1.2.25",
    "LO1.3.26",
    "LO1.3.28"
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
      "hookTitle": "Capstone Pijler 1 (N3): Afdelingsadvies Datamissie",
      "hookScenario": "Als vakspecialist adviseer je het management over een nieuwe elektrische bestelbus: eerst een Booleaanse bronnenselectie, daarna een factcheck van een misleidende leveranciersclaim en tot slot een kostenvergelijking in de spreadsheet.",
      "starterQuestions": [
        "Welke 3 bewijsstukken wil een manager zien voordat hij €35.000 investeert?",
        "Hoe voorkom je dat een mooie verkoopbrochure je berekening kleurt?"
      ],
      "learningGoals": [
        "Ik combineer Booleaans zoeken, factchecking en spreadsheet-kostenanalyse tot een gedegen afdelingsadvies.",
        "Ik doorprik commerciële en AI-claims met primaire bronnen en eigen rekenwerk.",
        "Ik lever een reproduceerbaar, foutloos onderbouwd advies op MBO-3 niveau."
      ]
    },
    "instruction": {
      "minutes": 15,
      "demoTip": "Capstone N3-P1 combineert M01 (Booleaans zoeken) → M02 (Factcheck claim) → M04 (Kostenmodel).",
      "cheatSheet": [
        {
          "title": "Adviesdossier MBO-3",
          "points": [
            "1. Zoek met Booleaanse operatoren naar onafhankelijke testdata.",
            "2. Factcheck opvallende claims uit offertes of AI-samenvattingen.",
            "3. Onderbouw met dynamische spreadsheetformules (=SOM, =ALS)."
          ]
        }
      ]
    },
    "game": {
      "minutes": 50,
      "engine": "capstone",
      "title": "Afdelingsadvies Datamissie",
      "introText": "Voltooi de 3 fases van de Afdelingsadvies Datamissie!",
      "stages": [
        {
          "title": "Ronde 1: Basis — Onafhankelijke TCO-bronnen vinden (AND + NOT)",
          "subEngine": "m01",
          "hints": [
            "Zoek met AND en uitsluiting, bijv. bestelbus AND praktijktest -reclame.",
            "Pin de onafhankelijke praktijktest vast en markeer de gesponsorde leasestunt."
          ],
          "subConfig": {
            "missionTitle": "Stap 1: Zoek onafhankelijke praktijkcijfers voor elektrische bestelbussen",
            "instruction": "Gebruik AND én NOT/- in de zoekbalk, pin de onafhankelijke bron vast en markeer de advertentie.",
            "suggestedTerms": [
              "bestelbus",
              "AND",
              "praktijktest",
              "-reclame"
            ],
            "requiredOperators": [
              "AND",
              "NOT"
            ],
            "requiredPinIds": [
              "n3c1-ok"
            ],
            "requiredFlagIds": [
              "n3c1-ad"
            ],
            "documents": [
              {
                "id": "n3c1-ad",
                "title": "LeaseKnaller: Rijd GRATIS elektrisch! (Reclame)",
                "url": "leaseknaller.top/stunt",
                "docType": "Advertentie",
                "year": "2026",
                "isAd": true,
                "keywords": [
                  "bestelbus",
                  "praktijktest",
                  "reclame"
                ],
                "snippet": "Gesponsord — Exclusief onderhoud, stroom en hoge slottermijn in kleine lettertjes.",
                "trapReason": "Misleidende lease-advertentie."
              },
              {
                "id": "n3c1-ok",
                "title": "ANWB & TNO Praktijktest Elektrische Bestelbussen 2026",
                "url": "tno.nl/mobiliteit/praktijktest-bestelbus-2026",
                "docType": "Vakbron",
                "year": "2026",
                "keywords": [
                  "bestelbus",
                  "praktijktest",
                  "tno",
                  "actieradius"
                ],
                "snippet": "Gemiddelde winteractieradius bij volle belading: 245 km; stroomkosten €0,09/km.",
                "detail": "Onafhankelijk onderzoeksrapport 2026."
              }
            ]
          }
        },
        {
          "title": "Ronde 2: Kernmissie — Verkoopclaim leverancier factchecken",
          "subEngine": "m02",
          "hints": [
            "Draai de WLTP vs praktijk-tool, markeer de overdreven 500 km claim en kies misleading + verify_first."
          ],
          "subConfig": {
            "missionTitle": "Stap 2: Factcheck de offerteclaim \"500 km winterbereik\"",
            "instruction": "Voer de inspectietool uit, markeer de betwiste claim en bepaal het juiste oordeel + actie.",
            "cases": [
              {
                "id": "bus1",
                "shortTitle": "Offerte-claim",
                "title": "Brochure VoltVan Pro: \"Gegarandeerd 500 km zonder laden!\"",
                "channel": "Leveranciersbrochure",
                "author": "VoltVan Sales",
                "date": "2026",
                "domain": "voltvan-sales.nl",
                "minToolsRequired": 1,
                "segments": [
                  {
                    "clueId": "b1",
                    "text": "Met één acculading rijdt u 500 km — ook volgeladen in de winter!"
                  }
                ],
                "tools": [
                  {
                    "id": "tb1",
                    "label": "TNO Praktijkmeting & WLTP-check",
                    "result": "WLTP leeg bij 23°C is 360 km; volgeladen bij 0°C meet TNO 245 km (de helft van de claim!)."
                  }
                ],
                "requiredClues": [
                  "b1"
                ],
                "correctVerdict": "misleading",
                "correctAction": "verify_first"
              }
            ]
          }
        },
        {
          "title": "Ronde 3: Verdieping — 3-jaars kostenvergelijking berekenen",
          "subEngine": "m04",
          "hints": [
            "Bereken in B4 totale dieselkosten (=SOM(B2:B3)), in C4 totale elektrische kosten (=SOM(C2:C3)) en in D4 het advies (=ALS(C4<B4;\"Elektrisch\";\"Diesel\"))."
          ],
          "subConfig": {
            "missionTitle": "Stap 3: Reken de 3-jaars TCO uit voor het afdelingsadvies",
            "instruction": "Bereken met echte formules het totaal voor Diesel (B4), Elektrisch (C4) en het automatische advies in D4.",
            "cols": [
              "A",
              "B",
              "C",
              "D"
            ],
            "rows": 4,
            "cells": {
              "A1": "Kostenpost (3 jr)",
              "B1": "Diesel (€)",
              "C1": "Elektrisch (€)",
              "D1": "Advies",
              "A2": "Energie/brandstof",
              "B2": 14500,
              "C2": 5400,
              "D2": "-",
              "A3": "Onderhoud & belasting",
              "B3": 7500,
              "C3": 4100,
              "D3": "-",
              "A4": "Totaal 3 jaar",
              "B4": "",
              "C4": "",
              "D4": ""
            },
            "editableCells": [
              "B4",
              "C4",
              "D4"
            ],
            "chartCells": [
              {
                "ref": "B4",
                "label": "Diesel €"
              },
              {
                "ref": "C4",
                "label": "Elektrisch €"
              }
            ],
            "targets": [
              {
                "cell": "B4",
                "label": "Totaal Diesel",
                "mustBeFormula": true,
                "expectedNumber": 22000
              },
              {
                "cell": "C4",
                "label": "Totaal Elektrisch",
                "mustBeFormula": true,
                "expectedNumber": 9500
              },
              {
                "cell": "D4",
                "label": "Advies (\"Elektrisch\")",
                "mustBeFormula": true,
                "expectedText": "Elektrisch"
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
        "Waarom blijft de elektrische bus financieel aantrekkelijk ondanks dat de 500 km-verkoopclaim niet klopte?"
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
        "teacherRole": "Capstone N3-P1 combineert M01 (Booleaans zoeken) → M02 (Factcheck claim) → M04 (Kostenmodel)."
      },
      {
        "minutes": "25-75",
        "activity": "Praktische HTML-game (Afdelingsadvies Datamissie)",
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
      "Hoe presenteer je eerlijk zowel de besparing (€12.500) als de echte winteractieradius (245 km) aan de directie?"
    ],
    "differentiation": {
      "support": "Begeleid kort de overgang van M02 naar de =ALS-formule in M04.",
      "challenge": "Laat studenten berekenen hoeveel km de bestelbus per werkdag maximaal kan rijden inclusief 20% veiligheidsmarge."
    },
    "solutionKey": [
      "Ronde 1: AND+NOT, pin TNO, flag LeaseKnaller.",
      "Ronde 2: TNO-check, b1 markeren, misleading + verify_first.",
      "Ronde 3: B4=22000, C4=9500, D4=\"Elektrisch\"."
    ],
    "commonMistakes": [
      "Vergeten dat C4<B4 waar is → \"Elektrisch\"."
    ],
    "rubric": {
      "beginner": "Rondt de 3 fases af met hints.",
      "developing": "Combineert zoeken, factcheck en TCO-spreadsheet zelfstandig.",
      "proficient": "Levert een realistisch, kritisch en cijfermatig waterdicht vakadvies."
    }
  }
});
