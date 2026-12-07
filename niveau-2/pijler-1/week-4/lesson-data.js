/**
 * DigComp 3.0 MBO Lessenserie — n2-p1-w4 (Rooster- & Voorraadgrid)
 * Classic IIFE-free registration via window.DigComp.registerLesson() (offline/file:// compatible).
 */
window.DigComp.registerLesson({
  "id": "n2-p1-w4",
  "level": 2,
  "pillar": 1,
  "pillarAnchor": 1,
  "week": 4,
  "title": "Rooster- & Voorraadgrid",
  "subtitle": "Werkblad opschonen, filteren en rekenen met basisformules",
  "durationMinutes": 90,
  "competences": [
    "1.3"
  ],
  "loIds": [
    "LO1.3.17",
    "LO1.3.18",
    "LO1.3.19"
  ],
  "ksaTags": [
    "Kennis",
    "Vaardigheid",
    "Houding"
  ],
  "aiFocus": "AI-Impliciet",
  "mboLinks": [
    "Keuzedeel K0022",
    "Loopbaan & Burgerschap"
  ],
  "phases": {
    "intro": {
      "minutes": 10,
      "hookTitle": "Voorraad- en urenstaat in Zorgmagazijn HartZorg",
      "hookScenario": "Elke vrijdag moet de voorraad verbandmiddelen en het weekrooster opgeteld worden in een spreadsheet. Als iemand bedragen met de hand optelt, klopt het totaal niet meer zodra één getal verandert.",
      "starterQuestions": [
        "Waarom begin je een berekening in Excel of Calc altijd met een = teken?",
        "Wat is het voordeel van =SOM(B2:B5) boven zelf optellen met een rekenmachine?"
      ],
      "learningGoals": [
        "Ik voer echte formules in (=SOM, =GEMIDDELDE, =MIN, =MAX) met celbereiken.",
        "Ik herken en herstel spreadsheetfouten zoals #KRINGVERWIJZING! en #FOUT!.",
        "Ik lees uit een live grafiek snel af welk product aangevuld moet worden."
      ]
    },
    "instruction": {
      "minutes": 15,
      "demoTip": "Laat op het bord zien hoe de live grafiek direct meebeweegt zodra je een cel met =SOM(B2:B4) toepast.",
      "cheatSheet": [
        {
          "title": "Basisformules (NL & EN)",
          "points": [
            "Optellen: =SOM(B2:B5) of =SUM(B2:B5).",
            "Gemiddelde: =GEMIDDELDE(B2:B5) of =AVERAGE(B2:B5).",
            "Laagste / hoogste: =MIN(B2:B5) en =MAX(B2:B5).",
            "Vermenigvuldigen: =B2*C2."
          ]
        }
      ]
    },
    "game": {
      "minutes": 50,
      "engine": "m04",
      "title": "Rooster- & Voorraadgrid",
      "introText": "Werk met echte formules in het Rooster- & Voorraadgrid van Zorgmagazijn HartZorg!",
      "stages": [
        {
          "title": "Ronde 1: Basis — Weekuren automatisch optellen",
          "hints": [
            "Klik op cel B6 (blauw vakje).",
            "Typ =SOM(B2:B5) in de formulebalk en druk op Toepassen.",
            "Gebruik geen los getal (32), maar een echte formule met =."
          ],
          "missionTitle": "Tel je gewerkte stage-uren van maandag t/m donderdag op",
          "instruction": "Bereken in cel B6 het totaal aantal uren met de formule =SOM(B2:B5).",
          "cols": [
            "A",
            "B"
          ],
          "rows": 6,
          "cells": {
            "A1": "Dag",
            "B1": "Uren",
            "A2": "Maandag",
            "B2": 8,
            "A3": "Dinsdag",
            "B3": 8,
            "A4": "Woensdag",
            "B4": 8,
            "A5": "Donderdag",
            "B5": 8,
            "A6": "Totaal uren",
            "B6": ""
          },
          "editableCells": [
            "B6"
          ],
          "chartCells": [
            {
              "ref": "B2",
              "label": "Ma"
            },
            {
              "ref": "B3",
              "label": "Di"
            },
            {
              "ref": "B4",
              "label": "Wo"
            },
            {
              "ref": "B5",
              "label": "Do"
            },
            {
              "ref": "B6",
              "label": "Totaal"
            }
          ],
          "targets": [
            {
              "cell": "B6",
              "label": "Totaal uren (=SOM(B2:B5))",
              "mustBeFormula": true,
              "expectedNumber": 32
            }
          ]
        },
        {
          "title": "Ronde 2: Kernmissie — Voorraadkosten & gemiddelde berekenen",
          "hints": [
            "Bereken per rij Aantal × Prijs in D2 (=B2*C2) en D3 (=B3*C3).",
            "Tel daarna in D4 de totaalkosten op met =SOM(D2:D3).",
            "Bereken in B4 de gemiddelde voorraad met =GEMIDDELDE(B2:B3)."
          ],
          "missionTitle": "Bereken de bestelwaarde van verbandmiddelen",
          "instruction": "Vul echte formules in voor D2, D3, D4 (totaal) en B4 (gemiddeld aantal).",
          "cols": [
            "A",
            "B",
            "C",
            "D"
          ],
          "rows": 4,
          "cells": {
            "A1": "Artikel",
            "B1": "Aantal",
            "C1": "Prijs (€)",
            "D1": "Subtotaal (€)",
            "A2": "Handschoenen (doos)",
            "B2": 10,
            "C2": 8,
            "D2": "",
            "A3": "Desinfectie (fles)",
            "B3": 6,
            "C3": 5,
            "D3": "",
            "A4": "Gemiddeld / Totaal",
            "B4": "",
            "C4": "-",
            "D4": ""
          },
          "editableCells": [
            "D2",
            "D3",
            "D4",
            "B4"
          ],
          "chartCells": [
            {
              "ref": "D2",
              "label": "Handsch."
            },
            {
              "ref": "D3",
              "label": "Desinf."
            },
            {
              "ref": "D4",
              "label": "Totaal €"
            }
          ],
          "targets": [
            {
              "cell": "D2",
              "label": "Subtotaal handschoenen",
              "mustBeFormula": true,
              "expectedNumber": 80
            },
            {
              "cell": "D3",
              "label": "Subtotaal desinfectie",
              "mustBeFormula": true,
              "expectedNumber": 30
            },
            {
              "cell": "D4",
              "label": "Totaalbedrag",
              "mustBeFormula": true,
              "expectedNumber": 110
            },
            {
              "cell": "B4",
              "label": "Gemiddeld aantal",
              "mustBeFormula": true,
              "expectedNumber": 8
            }
          ]
        },
        {
          "title": "Ronde 3: Verdieping — Kringverwijzing herstellen & bestelstatus met =ALS",
          "hints": [
            "Cel B5 bevat nu =SOM(B2:B5) — dat verwijst naar zichzelf (#KRINGVERWIJZING!)! Verander het naar =SOM(B2:B4).",
            "Cel C5 moet met =ALS(B5<20;\"Bestellen\";\"OK\") controleren of de voorraad te laag is."
          ],
          "missionTitle": "Herstel de kapotte formule en automatiseer de bestelmelding",
          "instruction": "Herstel de kringverwijzing in B5 (moet B2:B4 optellen) en zet in C5 een =ALS-formule die \"Bestellen\" toont bij minder dan 20 stuks.",
          "cols": [
            "A",
            "B",
            "C"
          ],
          "rows": 5,
          "cells": {
            "A1": "Magazijnvak",
            "B1": "Stuks",
            "C1": "Status",
            "A2": "Vak A",
            "B2": 5,
            "C2": "OK",
            "A3": "Vak B",
            "B3": 4,
            "C3": "Laag",
            "A4": "Vak C",
            "B4": 6,
            "C4": "OK",
            "A5": "Totaal voorraad",
            "B5": "=SOM(B2:B5)",
            "C5": ""
          },
          "editableCells": [
            "B5",
            "C5"
          ],
          "targets": [
            {
              "cell": "B5",
              "label": "Totaal zonder kringverwijzing",
              "mustBeFormula": true,
              "expectedNumber": 15
            },
            {
              "cell": "C5",
              "label": "ALS-status (\"Bestellen\")",
              "mustBeFormula": true,
              "expectedText": "Bestellen"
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
        "Waarom ontstaat een #KRINGVERWIJZING! als je B5 meeneemt in =SOM(B2:B5)?"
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
        "teacherRole": "Laat op het bord zien hoe de live grafiek direct meebeweegt zodra je een cel met =SOM(B2:B4) toepast."
      },
      {
        "minutes": "25-75",
        "activity": "Praktische HTML-game (Rooster- & Voorraadgrid)",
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
      "Waar kom je op jouw stage tabellen met optellingen of roosters tegen?"
    ],
    "differentiation": {
      "support": "Laat studenten de snelle functieknoppen (=SOM(), =GEMIDDELDE(), =ALS(;;)) aanklikken.",
      "challenge": "Laat studenten ook testen wat er gebeurt als ze een waarde in B2 tijdelijk veranderen."
    },
    "solutionKey": [
      "Ronde 1: B6 = =SOM(B2:B5) → 32.",
      "Ronde 2: D2 = =B2*C2 (80), D3 = =B3*C3 (30), D4 = =SOM(D2:D3) (110), B4 = =GEMIDDELDE(B2:B3) (8).",
      "Ronde 3: B5 = =SOM(B2:B4) (15), C5 = =ALS(B5<20;\"Bestellen\";\"OK\")."
    ],
    "commonMistakes": [
      "Los getal 32 typen zonder = formule.",
      "Vergeten aanhalingstekens om tekst in =ALS(B5<20;\"Bestellen\";\"OK\")."
    ],
    "rubric": {
      "beginner": "Voert =SOM in met hulp van de functieknop.",
      "developing": "Stelt zelfstandig =SOM, =GEMIDDELDE en vermenigvuldigingen op.",
      "proficient": "Herstelt kringverwijzingen en bouwt foutloze =ALS-beslisformules."
    }
  }
});
