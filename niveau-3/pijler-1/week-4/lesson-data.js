/**
 * DigComp 3.0 MBO Lessenserie — n3-p1-w4 (Data-Analyse Werkbank)
 * Classic IIFE-free registration via window.DigComp.registerLesson() (offline/file:// compatible).
 */
window.DigComp.registerLesson({
  "id": "n3-p1-w4",
  "level": 3,
  "pillar": 1,
  "pillarAnchor": 1,
  "week": 4,
  "title": "Data-Analyse Werkbank",
  "subtitle": "Verkoop- en enquêtedata opschonen met voorwaardelijke formules en afwijkingsanalyse",
  "durationMinutes": 90,
  "competences": [
    "1.3"
  ],
  "loIds": [
    "LO1.3.18",
    "LO1.3.19",
    "LO1.3.27",
    "LO1.3.28"
  ],
  "ksaTags": [
    "Kennis",
    "Vaardigheid",
    "Houding"
  ],
  "aiFocus": "AI-Impliciet",
  "mboLinks": [
    "Keuzedeel K0022/K0023",
    "Vakopleiding MBO-3"
  ],
  "phases": {
    "intro": {
      "minutes": 10,
      "hookTitle": "Klanttevredenheid & marge analyseren op de Data-Analyse Werkbank",
      "hookScenario": "Als eerste verkoper / afdelingsspecialist analyseer je de kwartaalcijfers van 4 productgroepen: omzet, inkoopkosten, nettomarge en uitzonderingen via geneste formules (=SOM, =GEMIDDELDE, =MIN, =MAX, =ALS).",
      "starterQuestions": [
        "Hoe voorkom je dat één extreme uitschieter in een dataset je conclusie vertekent?",
        "Wat is het verschil tussen totale omzet en werkelijke winstmarge?"
      ],
      "learningGoals": [
        "Ik bereken winst, gemiddelden, extremen (MIN/MAX) en voorwaardelijke acties (=ALS) in een spreadsheet.",
        "Ik herstel foutcodes (#DEEL/0!, #KRINGVERWIJZING!) zelfstandig.",
        "Ik vertaal spreadsheetcijfers en live grafieken naar een concreet afdelingsadvies."
      ]
    },
    "instruction": {
      "minutes": 15,
      "demoTip": "Toon hoe `=SOM(D2:D5)*1,21` en `=ALS(D2>=500;\"Groei\";\"Actie\")` live in M04 werken.",
      "cheatSheet": [
        {
          "title": "Data-analyse formules (MBO-3)",
          "points": [
            "Winst per regel: =B2-C2.",
            "Inclusief 21% BTW: =SOM(B2:B5)*1,21.",
            "Voorwaarde: =ALS(B6>=8;\"Doel gehaald\";\"Verbeteren\").",
            "Let op #DEEL/0! bij delen door een lege of 0-cel."
          ]
        }
      ]
    },
    "game": {
      "minutes": 50,
      "engine": "m04",
      "title": "Data-Analyse Werkbank",
      "introText": "Analyseer de kwartaaldata en los formulefouten op in de Data-Analyse Werkbank!",
      "stages": [
        {
          "title": "Ronde 1: Basis — Winst per productgroep & totaal berekenen",
          "hints": [
            "Bereken per rij Winst = Omzet - Inkoop: D2 (=B2-C2), D3 (=B3-C3), D4 (=B4-C4).",
            "Tel in D5 de totale winst op met =SOM(D2:D4)."
          ],
          "missionTitle": "Bereken de werkelijke winst per productgroep",
          "instruction": "Voer formules in voor D2, D3, D4 en de totale winst in D5.",
          "cols": [
            "A",
            "B",
            "C",
            "D"
          ],
          "rows": 5,
          "cells": {
            "A1": "Groep",
            "B1": "Omzet (€)",
            "C1": "Inkoop (€)",
            "D1": "Winst (€)",
            "A2": "Audio",
            "B2": 1200,
            "C2": 750,
            "D2": "",
            "A3": "Kabels",
            "B3": 600,
            "C3": 200,
            "D3": "",
            "A4": "Laptops",
            "B4": 2400,
            "C4": 1900,
            "D4": "",
            "A5": "Totaal",
            "B5": "=SOM(B2:B4)",
            "C5": "=SOM(C2:C4)",
            "D5": ""
          },
          "editableCells": [
            "D2",
            "D3",
            "D4",
            "D5"
          ],
          "chartCells": [
            {
              "ref": "D2",
              "label": "Audio"
            },
            {
              "ref": "D3",
              "label": "Kabels"
            },
            {
              "ref": "D4",
              "label": "Laptops"
            }
          ],
          "targets": [
            {
              "cell": "D2",
              "label": "Winst Audio",
              "mustBeFormula": true,
              "expectedNumber": 450
            },
            {
              "cell": "D3",
              "label": "Winst Kabels",
              "mustBeFormula": true,
              "expectedNumber": 400
            },
            {
              "cell": "D4",
              "label": "Winst Laptops",
              "mustBeFormula": true,
              "expectedNumber": 500
            },
            {
              "cell": "D5",
              "label": "Totale winst",
              "mustBeFormula": true,
              "expectedNumber": 1350
            }
          ]
        },
        {
          "title": "Ronde 2: Kernmissie — Uitschieters opsporen met MIN, MAX & GEMIDDELDE",
          "hints": [
            "Bereken in B6 het gemiddelde (=GEMIDDELDE(B2:B5)), in C6 de laagste score (=MIN(B2:B5)) en in D6 de hoogste score (=MAX(B2:B5))."
          ],
          "missionTitle": "Analyseer de klantbeoordelingen van 4 filialen",
          "instruction": "Bereken gemiddelde (B6), laagste score (C6) en hoogste score (D6) met formules.",
          "cols": [
            "A",
            "B",
            "C",
            "D"
          ],
          "rows": 6,
          "cells": {
            "A1": "Filiaal",
            "B1": "Score (1-10)",
            "C1": "Laagste",
            "D1": "Hoogste",
            "A2": "Noord",
            "B2": 8,
            "C2": "-",
            "D2": "-",
            "A3": "Zuid",
            "B3": 6,
            "C3": "-",
            "D3": "-",
            "A4": "Oost",
            "B4": 9,
            "C4": "-",
            "D4": "-",
            "A5": "West",
            "B5": 9,
            "C5": "-",
            "D5": "-",
            "A6": "Analyse",
            "B6": "",
            "C6": "",
            "D6": ""
          },
          "editableCells": [
            "B6",
            "C6",
            "D6"
          ],
          "chartCells": [
            {
              "ref": "B2",
              "label": "Noord"
            },
            {
              "ref": "B3",
              "label": "Zuid"
            },
            {
              "ref": "B4",
              "label": "Oost"
            },
            {
              "ref": "B5",
              "label": "West"
            }
          ],
          "targets": [
            {
              "cell": "B6",
              "label": "Gemiddelde",
              "mustBeFormula": true,
              "expectedNumber": 8
            },
            {
              "cell": "C6",
              "label": "Laagste (MIN)",
              "mustBeFormula": true,
              "expectedNumber": 6
            },
            {
              "cell": "D6",
              "label": "Hoogste (MAX)",
              "mustBeFormula": true,
              "expectedNumber": 9
            }
          ]
        },
        {
          "title": "Ronde 3: Verdieping — #DEEL/0! oplossen & automatische adviesstatus",
          "hints": [
            "Cel C4 deelt nu door B4 (0) → pas B4 aan naar de echte 4 werkdagen (of verander C4 naar =A4/4) — nee, B4 is al ingevuld? Let op: alleen C4 en D4 zijn bewerkbaar! Cel B3 bevat 4 medewerkers; gebruik =B4/B3 in C4 (1200/4 = 300).",
            "Zet in D4 een =ALS-formule: =ALS(C4>=250;\"Op koers\";\"Onder doel\")."
          ],
          "missionTitle": "Herstel een #DEEL/0!-fout en maak een automatische KPI-status",
          "instruction": "Cel C4 deelt per ongeluk door de lege/0-cel C2! Bereken in C4 de omzet per medewerker (=B4/B3) en in D4 de status met =ALS(C4>=250;\"Op koers\";\"Onder doel\").",
          "cols": [
            "A",
            "B",
            "C",
            "D"
          ],
          "rows": 4,
          "cells": {
            "A1": "KPI",
            "B1": "Waarde",
            "C1": "Omzet/medew.",
            "D1": "Status",
            "A2": "Lege hulpcel",
            "B2": 0,
            "C2": 0,
            "D2": "-",
            "A3": "Aantal medewerkers",
            "B3": 4,
            "C3": "-",
            "D3": "-",
            "A4": "Dagomzet (€)",
            "B4": 1200,
            "C4": "=B4/C2",
            "D4": ""
          },
          "editableCells": [
            "C4",
            "D4"
          ],
          "targets": [
            {
              "cell": "C4",
              "label": "Omzet per medewerker (=B4/B3)",
              "mustBeFormula": true,
              "expectedNumber": 300
            },
            {
              "cell": "D4",
              "label": "KPI-status (\"Op koers\")",
              "mustBeFormula": true,
              "expectedText": "Op koers"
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
        "Waarom zegt een gemiddelde van 8,0 over 4 filialen nog niet alles als één filiaal een 6,0 scoort?"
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
        "teacherRole": "Toon hoe `=SOM(D2:D5)*1,21` en `=ALS(D2>=500;\"Groei\";\"Actie\")` live in M04 werken."
      },
      {
        "minutes": "25-75",
        "activity": "Praktische HTML-game (Data-Analyse Werkbank)",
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
      "Hoe voorkom je #DEEL/0!-fouten in gedeelde afdelingsspreadsheets?"
    ],
    "differentiation": {
      "support": "Bespreek kort welke cellen bij Omzet/medewerker horen (B4 gedeeld door B3).",
      "challenge": "Laat studenten ook de winstmarge in % (=D5/B5*100) berekenen in hun reflectie."
    },
    "solutionKey": [
      "Ronde 1: D2=450, D3=400, D4=500, D5=1350.",
      "Ronde 2: B6=8, C6=6, D6=9.",
      "Ronde 3: C4==B4/B3 (300), D4==ALS(C4>=250;\"Op koers\";\"Onder doel\")."
    ],
    "commonMistakes": [
      "Verkeerde deler kiezen in C4 (B2 i.p.v. B3)."
    ],
    "rubric": {
      "beginner": "Gebruikt basisformules met hulp.",
      "developing": "Analyseert datasets met MIN/MAX/GEMIDDELDE en herstelt foutcodes.",
      "proficient": "Bouwt foutloze KPI-modellen en trekt onderbouwde afdelingsconclusies."
    }
  }
});
