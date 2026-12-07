/**
 * DigComp 3.0 MBO Lessenserie — n2-p1-w5 (Stage-Onderzoek Missie)
 * Classic IIFE-free registration via window.DigComp.registerLesson() (offline/file:// compatible).
 */
window.DigComp.registerLesson({
  "id": "n2-p1-w5",
  "level": 2,
  "pillar": 1,
  "pillarAnchor": 1,
  "week": 5,
  "title": "Stage-Onderzoek Missie",
  "subtitle": "Leveranciers zoeken, nepaanbod filteren, prijzen berekenen en opslaan",
  "durationMinutes": 90,
  "competences": [
    "1.1",
    "1.2",
    "1.3"
  ],
  "loIds": [
    "LO1.1.11",
    "LO1.2.20",
    "LO1.3.14",
    "LO1.3.18"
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
      "hookTitle": "Capstone Pijler 1: Stage-Onderzoek voor Kantoorinrichting",
      "hookScenario": "Je stagebedrijf (Lunchroom & Catering De Smulhoek) wil 4 ergonomische barkrukken en nieuwe menuborden inkopen. Jij doet de volledige inkoopvoorbereiding: leverancier zoeken, nepaanbod checken, prijzen berekenen en de offerte netjes archiveren.",
      "starterQuestions": [
        "Welke 4 stappen doorloop je voordat een bedrijf veilig iets inkoopt?",
        "Waarom sla je de definitieve offerte niet op onder \"offerte123.pdf\"?"
      ],
      "learningGoals": [
        "Ik combineer zoeken, bronchecken, rekenen in een spreadsheet en archiveren in één beroepsopdracht.",
        "Ik voorkom inkoop bij onbetrouwbare webshops en bereken totaalprijzen met formules.",
        "Ik archiveer het inkoopdossier foutloos voor mijn leidinggevende."
      ]
    },
    "instruction": {
      "minutes": 15,
      "demoTip": "Bespreek kort dat in Week 5 alle vaardigheden uit Week 1 t/m 4 samenkomen in één doorlopende stage-opdracht.",
      "cheatSheet": [
        {
          "title": "Inkoop-checklist Pijler 1",
          "points": [
            "1. Zoek betrouwbare leverancier (geen reclame/AI-gok).",
            "2. Reken totaalprijs uit met =SOM en vermenigvuldiging.",
            "3. Archiveer onder JJJJ-MM-DD_onderwerp in de juiste map."
          ]
        }
      ]
    },
    "game": {
      "minutes": 50,
      "engine": "capstone",
      "title": "Stage-Onderzoek Missie",
      "introText": "Rond de volledige Stage-Onderzoek Missie af in 3 verschillende simulaties (Zoeken → Spreadsheet → Archiveren)!",
      "stages": [
        {
          "title": "Ronde 1: Basis — Betrouwbare horecaleverancier vinden",
          "subEngine": "m01",
          "hints": [
            "Zoek op \"barkruk horeca\".",
            "Pin de erkende groothandel vast en markeer de verdachte aanbieding zonder KvK-nummer."
          ],
          "subConfig": {
            "missionTitle": "Stap 1 van inkoopmissie: vind een betrouwbare leverancier",
            "instruction": "Zoek naar horeca-barkrukken, pin de betrouwbare leverancier vast en markeer de verdachte dump-advertentie.",
            "suggestedTerms": [
              "barkruk",
              "horeca",
              "keurmerk"
            ],
            "requiredPinIds": [
              "cap1-ok"
            ],
            "requiredFlagIds": [
              "cap1-bad"
            ],
            "documents": [
              {
                "id": "cap1-bad",
                "title": "SPOTGOEDKOPE Barkrukken €19 — Alleen vooruitbetalen via crypto!",
                "url": "mega-stoelen-snel.top",
                "docType": "Advertentie",
                "year": "2026",
                "isAd": true,
                "keywords": [
                  "barkruk",
                  "horeca"
                ],
                "snippet": "Gesponsord — Geen KvK, geen retour, direct betalen!",
                "trapReason": "Duidelijke nepaanbieding zonder KvK en keurmerk."
              },
              {
                "id": "cap1-ok",
                "title": "HorecaTotaal Groothandel — Ergonomische Barkruk EN-16139",
                "url": "horecatotaal.nl/meubilair/barkruk",
                "docType": "Vakbron",
                "year": "2026",
                "keywords": [
                  "barkruk",
                  "horeca",
                  "keurmerk"
                ],
                "snippet": "Gecertificeerd horecameubilair, €95 per stuk, 3 jaar garantie, KvK gecontroleerd.",
                "detail": "Erkende Nederlandse horecaleverancier."
              }
            ]
          }
        },
        {
          "title": "Ronde 2: Kernmissie — Inkoopbegroting berekenen in spreadsheet",
          "subEngine": "m04",
          "hints": [
            "Reken in D2 (=B2*C2) en D3 (=B3*C3) de subtotalen uit.",
            "Tel in D4 het totaal op met =SOM(D2:D3)."
          ],
          "subConfig": {
            "missionTitle": "Stap 2: Bereken het totale inkoopbedrag met formules",
            "instruction": "Bereken met echte formules de subtotalen (D2, D3) en het eindtotaal (D4) voor De Smulhoek.",
            "cols": [
              "A",
              "B",
              "C",
              "D"
            ],
            "rows": 4,
            "cells": {
              "A1": "Product",
              "B1": "Aantal",
              "C1": "Stukprijs (€)",
              "D1": "Totaal (€)",
              "A2": "Barkruk EN-16139",
              "B2": 4,
              "C2": 95,
              "D2": "",
              "A3": "Menubord krijt",
              "B3": 2,
              "C3": 40,
              "D3": "",
              "A4": "Eindtotaal",
              "B4": "-",
              "C4": "-",
              "D4": ""
            },
            "editableCells": [
              "D2",
              "D3",
              "D4"
            ],
            "targets": [
              {
                "cell": "D2",
                "label": "Subtotaal barkrukken",
                "mustBeFormula": true,
                "expectedNumber": 380
              },
              {
                "cell": "D3",
                "label": "Subtotaal menuborden",
                "mustBeFormula": true,
                "expectedNumber": 80
              },
              {
                "cell": "D4",
                "label": "Eindtotaal inkoop",
                "mustBeFormula": true,
                "expectedNumber": 460
              }
            ]
          }
        },
        {
          "title": "Ronde 3: Verdieping — Inkoopdossier foutloos archiveren",
          "subEngine": "m03",
          "hints": [
            "Maak eerst de nieuwe map \"2026_Inkoop\" aan.",
            "Hernoem \"offerte:barkruk.pdf\" naar bijv. 2026-03-22_offerte_barkruk.pdf en verplaats beide bestanden."
          ],
          "subConfig": {
            "missionTitle": "Stap 3: Archiveer offerte en begroting voor je leidinggevende",
            "instruction": "Maak map \"2026_Inkoop\" aan, verwijder de dubbele punt uit de offertenaam en zet beide bestanden in de nieuwe map.",
            "requiredNewFolders": [
              "2026_Inkoop"
            ],
            "newFolderPlaceholder": "Typ exact: 2026_Inkoop",
            "folders": [
              {
                "id": "prullenbak",
                "name": "Oud_Vervallen",
                "hint": "Niet voor actuele inkoop"
              }
            ],
            "files": [
              {
                "id": "cf1",
                "name": "offerte:barkruk.pdf",
                "description": "Goedgekeurde offerte HorecaTotaal.",
                "needsRename": true,
                "renamePattern": "^2026-[0-9]{2}-[0-9]{2}_[a-z0-9_-]+\\.pdf$",
                "renameHint": "Gebruik formaat 2026-03-22_offerte_barkruk.pdf.",
                "targetFolder": "2026_Inkoop"
              },
              {
                "id": "cf2",
                "name": "2026-03-22_begroting_smulhoek.xlsx",
                "description": "Berekende spreadsheet.",
                "targetFolder": "2026_Inkoop"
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
        "Welke van de 3 stappen kostte het meeste aandacht en waarom?"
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
        "teacherRole": "Bespreek kort dat in Week 5 alle vaardigheden uit Week 1 t/m 4 samenkomen in één doorlopende stage-opdracht."
      },
      {
        "minutes": "25-75",
        "activity": "Praktische HTML-game (Stage-Onderzoek Missie)",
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
      "Hoe presenteer je dit afgeronde inkoopdossier aan je stagebegeleider?"
    ],
    "differentiation": {
      "support": "Laat studenten de Spiekkaart geopend houden als checklist per stap.",
      "challenge": "Laat studenten in de reflectie berekenen wat het bedrag inclusief 21% BTW zou zijn (€556,60)."
    },
    "solutionKey": [
      "Ronde 1: Zoek \"barkruk horeca\", pin HorecaTotaal, markeer crypto-dump.",
      "Ronde 2: D2=380, D3=80, D4=460 via formules.",
      "Ronde 3: Map 2026_Inkoop, hernoem offerte met ISO-datum, beide bestanden in 2026_Inkoop."
    ],
    "commonMistakes": [
      "Vergeten de nieuwe map \"2026_Inkoop\" exact zo te spellen.",
      "Getal 460 handmatig invullen i.p.v. =SOM(D2:D3)."
    ],
    "rubric": {
      "beginner": "Voert de losse stappen uit met coaching.",
      "developing": "Combineert zoeken, rekenen en archiveren zelfstandig.",
      "proficient": "Levert een volledig, gecontroleerd en direct bruikbaar inkoopdossier af."
    }
  }
});
