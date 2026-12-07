/**
 * DigComp 3.0 MBO Lessenserie — n4-p1-w4 (KPI-Dashboard & Beslismodel)
 * Classic IIFE-free registration via window.DigComp.registerLesson() (offline/file:// compatible).
 */
window.DigComp.registerLesson({
  "id": "n4-p1-w4",
  "level": 4,
  "pillar": 1,
  "pillarAnchor": 1,
  "week": 4,
  "title": "KPI-Dashboard & Beslismodel",
  "subtitle": "Databronnen normaliseren, outliers en bias opsporen en scenario-beslismodel bouwen",
  "durationMinutes": 90,
  "competences": [
    "1.3"
  ],
  "loIds": [
    "LO1.3.28",
    "LO1.3.32",
    "LO1.3.33"
  ],
  "ksaTags": [
    "Kennis",
    "Vaardigheid",
    "Houding"
  ],
  "aiFocus": "AI-Impliciet",
  "mboLinks": [
    "Keuzedeel K0023",
    "Middenkader / Specialist MBO-4"
  ],
  "phases": {
    "intro": {
      "minutes": 10,
      "hookTitle": "KPI-Dashboard & Beslismodel bouwen voor het middenkader",
      "hookScenario": "Als middenkader-specialist bouw je een financieel-operationeel KPI-dashboard waarin marges, gewogen kosten, bezettingsgraad en automatische go/no-go beslisregels (=SOM, =GEMIDDELDE, =ALS, samengestelde rekenformules) dynamisch samenwerken.",
      "starterQuestions": [
        "Waarom mag een beleidsmodel nooit \"hardcoded\" uitkomsten bevatten in plaats van transparante formules?",
        "Hoe voorkom je spreadsheet-fouten die in grote organisaties soms tot tonnen aan beslisschade leiden?"
      ],
      "learningGoals": [
        "Ik bouw complexe samengestelde formules (inclusief BTW/margeberekening en =ALS-beslislogica) in een KPI-dashboard.",
        "Ik spoor fouten zoals #KRINGVERWIJZING! en #DEEL/0! op en los ze structureel op.",
        "Ik onderbouw een strategisch investeringsbesluit met dynamische data en grafieken."
      ]
    },
    "instruction": {
      "minutes": 15,
      "demoTip": "Laat zien dat M04 ook samengestelde formules zoals `=(B2-C2)/B2*100` en `=SOM(B2:B4)*1,21` volledig ondersteunt!",
      "cheatSheet": [
        {
          "title": "KPI- & Beslismodel Formules (MBO-4)",
          "points": [
            "Brutomarge %: =(B2-C2)/B2*100.",
            "Inclusief 21% BTW: =SOM(D2:D4)*1,21.",
            "Go/No-Go drempel: =ALS(D5>=25;\"GO\";\"HERZIEN\").",
            "Controleer altijd delers (> 0) en vermijd kringverwijzingen!"
          ]
        }
      ]
    },
    "game": {
      "minutes": 50,
      "engine": "m04",
      "title": "KPI-Dashboard & Beslismodel",
      "introText": "Bouw en valideer een dynamisch KPI-Dashboard & Beslismodel in 3 uitdagende rondes!",
      "stages": [
        {
          "title": "Ronde 1: Basis — Brutomarge (%) & totaalwinst per afdeling",
          "hints": [
            "Bereken in D2 de winst (=B2-C2) en in D3 (=B3-C3).",
            "Bereken in E2 het margepercentage (=(B2-C2)/B2*100 → 40) en in D4 de totale winst (=SOM(D2:D3))."
          ],
          "missionTitle": "Bereken afdelingswinst en brutomargepercentage",
          "instruction": "Voer dynamische formules in voor D2, D3, D4 en het margepercentage in E2.",
          "cols": [
            "A",
            "B",
            "C",
            "D",
            "E"
          ],
          "rows": 4,
          "cells": {
            "A1": "Unit",
            "B1": "Omzet",
            "C1": "Kosten",
            "D1": "Winst (€)",
            "E1": "Marge (%)",
            "A2": "Service",
            "B2": 5000,
            "C2": 3000,
            "D2": "",
            "E2": "",
            "A3": "Projecten",
            "B3": 8000,
            "C3": 5600,
            "D3": "",
            "E3": "=(B3-C3)/B3*100",
            "A4": "Totaal",
            "B4": "=SOM(B2:B3)",
            "C4": "=SOM(C2:C3)",
            "D4": "",
            "E4": "-"
          },
          "editableCells": [
            "D2",
            "D3",
            "D4",
            "E2"
          ],
          "chartCells": [
            {
              "ref": "D2",
              "label": "Service €"
            },
            {
              "ref": "D3",
              "label": "Projecten €"
            },
            {
              "ref": "D4",
              "label": "Totaal €"
            }
          ],
          "targets": [
            {
              "cell": "D2",
              "label": "Winst Service",
              "mustBeFormula": true,
              "expectedNumber": 2000
            },
            {
              "cell": "D3",
              "label": "Winst Projecten",
              "mustBeFormula": true,
              "expectedNumber": 2400
            },
            {
              "cell": "D4",
              "label": "Totale winst",
              "mustBeFormula": true,
              "expectedNumber": 4400
            },
            {
              "cell": "E2",
              "label": "Marge % Service",
              "mustBeFormula": true,
              "expectedNumber": 40
            }
          ]
        },
        {
          "title": "Ronde 2: Kernmissie — Businesscase incl. 21% BTW & terugverdientijd",
          "hints": [
            "Bereken in B4 het subtotaal (=SOM(B2:B3) → 10000).",
            "Bereken in B5 het bedrag incl. 21% BTW (=B4*1,21 → 12100).",
            "Bereken in C5 de terugverdientijd in maanden (=B4/C4 → 10) en in D5 het beslisadvies (=ALS(C5<=12;\"GO\";\"NO-GO\"))."
          ],
          "missionTitle": "Modelleer een IT-investering met BTW en terugverdientijd",
          "instruction": "Vul de formules in voor subtotaal (B4), incl. 21% BTW (B5), terugverdientijd in maanden (C5) en GO/NO-GO advies (D5).",
          "cols": [
            "A",
            "B",
            "C",
            "D"
          ],
          "rows": 5,
          "cells": {
            "A1": "Post",
            "B1": "Bedrag (€)",
            "C1": "Besparing/mnd",
            "D1": "Besluit",
            "A2": "Softwarelicenties",
            "B2": 6000,
            "C2": "-",
            "D2": "-",
            "A3": "Training & inrichting",
            "B3": 4000,
            "C3": "-",
            "D3": "-",
            "A4": "Investering excl. BTW",
            "B4": "",
            "C4": 1000,
            "D4": "-",
            "A5": "Incl. 21% BTW / TVT (mnd)",
            "B5": "",
            "C5": "",
            "D5": ""
          },
          "editableCells": [
            "B4",
            "B5",
            "C5",
            "D5"
          ],
          "targets": [
            {
              "cell": "B4",
              "label": "Subtotaal excl. BTW",
              "mustBeFormula": true,
              "expectedNumber": 10000
            },
            {
              "cell": "B5",
              "label": "Incl. 21% BTW",
              "mustBeFormula": true,
              "expectedNumber": 12100
            },
            {
              "cell": "C5",
              "label": "Terugverdientijd (mnd)",
              "mustBeFormula": true,
              "expectedNumber": 10
            },
            {
              "cell": "D5",
              "label": "Besluit (\"GO\")",
              "mustBeFormula": true,
              "expectedText": "GO"
            }
          ]
        },
        {
          "title": "Ronde 3: Verdieping — Audit op kapot directiemodel (#KRINGVERWIJZING! + #DEEL/0!)",
          "hints": [
            "Herstel B5 van =SOM(B2:B5) naar =SOM(B2:B4) (600).",
            "Herstel C5 van =B5/C2 naar =B5/C3 (600/3 = 200).",
            "Zet in D5 een go/review-beslisregel: =ALS(C5>=180;\"Akkoord\";\"Bijsturen\")."
          ],
          "missionTitle": "Audit & herstel een foutief directiemodel vóór de vergadering",
          "instruction": "Herstel de kringverwijzing in B5, verhelp de #DEEL/0! in C5 (deel totaal B5 door 3 kwartalen in C3) en bouw de beslisregel in D5.",
          "cols": [
            "A",
            "B",
            "C",
            "D"
          ],
          "rows": 5,
          "cells": {
            "A1": "Kwartaal",
            "B1": "Output",
            "C1": "Hulpwaarde",
            "D1": "Directie-oordeel",
            "A2": "Q1",
            "B2": 180,
            "C2": 0,
            "D2": "-",
            "A3": "Q2 (aantal kwartalen=3)",
            "B3": 200,
            "C3": 3,
            "D3": "-",
            "A4": "Q3",
            "B4": 220,
            "C4": "-",
            "D4": "-",
            "A5": "Totaal / Gem. per kwartaal",
            "B5": "=SOM(B2:B5)",
            "C5": "=B5/C2",
            "D5": ""
          },
          "editableCells": [
            "B5",
            "C5",
            "D5"
          ],
          "targets": [
            {
              "cell": "B5",
              "label": "Totaal zonder kringverwijzing",
              "mustBeFormula": true,
              "expectedNumber": 600
            },
            {
              "cell": "C5",
              "label": "Gemiddelde zonder #DEEL/0!",
              "mustBeFormula": true,
              "expectedNumber": 200
            },
            {
              "cell": "D5",
              "label": "Oordeel (\"Akkoord\")",
              "mustBeFormula": true,
              "expectedText": "Akkoord"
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
        "Hoe toets je als middenkader-specialist snel of een spreadsheet van een collega verborgen fouten of hardcoded getallen bevat?"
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
        "teacherRole": "Laat zien dat M04 ook samengestelde formules zoals `=(B2-C2)/B2*100` en `=SOM(B2:B4)*1,21` volledig ondersteunt!"
      },
      {
        "minutes": "25-75",
        "activity": "Praktische HTML-game (KPI-Dashboard & Beslismodel)",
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
      "Welke KPI’s zijn in jouw vakgebied doorslaggevend voor een GO/NO-GO investeringsbesluit?"
    ],
    "differentiation": {
      "support": "Schrijf de margeformule =(B2-C2)/B2*100 op het bord als voorbeeld.",
      "challenge": "Laat studenten beredeneren wat er met het GO-besluit gebeurt als de maandbesparing in Ronde 2 zakt naar €700."
    },
    "solutionKey": [
      "Ronde 1: D2=2000, D3=2400, D4=4400, E2=40.",
      "Ronde 2: B4=10000, B5=12100, C5=10, D5=\"GO\".",
      "Ronde 3: B5=600, C5=200, D5=\"Akkoord\"."
    ],
    "commonMistakes": [
      "Vergeten haakjes rond (B2-C2) bij margepercentage: =B2-C2/B2*100 geeft een fout resultaat door rekenvolgorde!"
    ],
    "rubric": {
      "beginner": "Rekenwerk lukt met hints.",
      "developing": "Bouwt samengestelde KPI-formules en herstelt model-fouten zelfstandig.",
      "proficient": "Ontwerpt en auditeert foutloze beslismodellen voor directiebesluitvorming."
    }
  }
});
