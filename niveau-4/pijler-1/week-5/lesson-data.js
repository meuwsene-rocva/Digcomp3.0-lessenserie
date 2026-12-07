/**
 * DigComp 3.0 MBO Lessenserie — n4-p1-w5 (Directie-Onderzoek & Crisis-Briefing)
 * Classic IIFE-free registration via window.DigComp.registerLesson() (offline/file:// compatible).
 */
window.DigComp.registerLesson({
  "id": "n4-p1-w5",
  "level": 4,
  "pillar": 1,
  "pillarAnchor": 1,
  "week": 5,
  "title": "Directie-Onderzoek & Crisis-Briefing",
  "subtitle": "Onder tijdsdruk AI-memo auditen, ruwe data analyseren en geversioneerd beslisdossier leveren",
  "durationMinutes": 90,
  "competences": [
    "1.1",
    "1.2",
    "1.3"
  ],
  "loIds": [
    "LO1.1.18",
    "LO1.2.24",
    "LO1.2.29",
    "LO1.3.32",
    "LO1.3.33"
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
      "hookTitle": "Capstone Pijler 1 (N4): Directie-Onderzoek & Crisis-Briefing",
      "hookScenario": "Een grote ketenpartner komt in het nieuws door een mogelijke datalek- en duurzaamheidsrel. Jij levert binnen één les een complete Directie-Briefing: OSINT-bronselectie (M01), desinformatie-audit van geruchten (M02) en financiële impactdoorrekening (M04).",
      "starterQuestions": [
        "Hoe blijf je als adviseur objectief als geruchten en koersdruk tegelijk op de directie afkomen?",
        "Welke 3 vaste onderdelen bevat een crisisbriefing op middenkaderniveau?"
      ],
      "learningGoals": [
        "Ik integreer OSINT-onderzoek, desinformatie-auditing en kwantitatieve impactanalyse in één directiebriefing.",
        "Ik scheid geverifieerde feiten scherp van geruchten en AI-hallucinaties onder druk.",
        "Ik rond Pijler 1 op MBO Niveau 4 aantoonbaar af."
      ]
    },
    "instruction": {
      "minutes": 15,
      "demoTip": "Capstone N4-P1 combineert M01 (OSINT) → M02 (Geruchten-audit) → M04 (Financiële impactdoorrekening).",
      "cheatSheet": [
        {
          "title": "Directie-Briefing Checklist",
          "points": [
            "1. Alleen primaire, reproduceerbare bronnen.",
            "2. Geruchten & synthetische claims forensisch ontkrachten.",
            "3. Scenario’s transparant doorrekenen in formules."
          ]
        }
      ]
    },
    "game": {
      "minutes": 50,
      "engine": "capstone",
      "title": "Directie-Onderzoek & Crisis-Briefing",
      "introText": "Stel de volledige Directie-Onderzoek & Crisis-Briefing samen in 3 rondes!",
      "stages": [
        {
          "title": "Ronde 1: Basis — Primaire toezichthouder-bronnen verzamelen (M01)",
          "subEngine": "m01",
          "hints": [
            "Gebruik quotes én uitsluiting, bijv. \"Autoriteit Persoonsgegevens\" -speculatie.",
            "Pin de officiële AP-melding vast en markeer de speculatieve klik-blog."
          ],
          "subConfig": {
            "missionTitle": "Stap 1: Verifieer officiële meldingen rondom ketenpartner NovaLog",
            "instruction": "Voer een zoekopdracht met quotes (\"...\") en NOT/- uit, pin de officiële bron vast en markeer de speculatie.",
            "suggestedTerms": [
              "\"Autoriteit Persoonsgegevens\"",
              "NovaLog",
              "-speculatie"
            ],
            "requiredOperators": [
              "quotes",
              "NOT"
            ],
            "requiredPinIds": [
              "n4c1-ok"
            ],
            "requiredFlagIds": [
              "n4c1-ad"
            ],
            "documents": [
              {
                "id": "n4c1-ad",
                "title": "BEURSGURU SPECULATIE: NovaLog morgen failliet?! Klik hier!",
                "url": "beursguru-klik.biz/novalog",
                "docType": "Advertentie",
                "year": "2026",
                "isAd": true,
                "keywords": [
                  "autoriteit persoonsgegevens",
                  "novalog",
                  "speculatie"
                ],
                "snippet": "Gesponsord — Onbevestigde geruchten om clickbait-verkeer te trekken.",
                "trapReason": "Ongefundeerde clickbait-speculatie."
              },
              {
                "id": "n4c1-ok",
                "title": "Autoriteit Persoonsgegevens — Officiële statusmelding incident NovaLog (2026)",
                "url": "autoriteitpersoonsgegevens.nl/melding/novalog-2026",
                "docType": "Officieel",
                "year": "2026",
                "keywords": [
                  "autoriteit persoonsgegevens",
                  "novalog",
                  "datalek"
                ],
                "snippet": "Beperkt incident op testomgeving; geen productiedata van afnemers blootgesteld.",
                "detail": "Officiële publieke verklaring toezichthouder."
              }
            ]
          }
        },
        {
          "title": "Ronde 2: Kernmissie — Viraal \"uitgelekt contract\" forensisch toetsen (M02)",
          "subEngine": "m02",
          "hints": [
            "Draai beide inspectietools, markeer het valse kenmerk en kies fake_ai + debunk_block."
          ],
          "subConfig": {
            "missionTitle": "Stap 2: Controleer de virale screenshot van een zogenaamd lek",
            "instruction": "Voer de 2 forensische tools uit, markeer de bewijsaanwijzingen en stel het oordeel vast.",
            "cases": [
              {
                "id": "cr1",
                "shortTitle": "Virale screenshot",
                "title": "X-post: \"Zie hier het geheime miljoenenverlies van NovaLog!\"",
                "channel": "Social media",
                "author": "@ShortSellerX",
                "date": "Vandaag",
                "domain": "anoniem",
                "minToolsRequired": 2,
                "segments": [
                  {
                    "clueId": "cr_c1",
                    "text": "Screenshot toont vervormde bedragen en een niet-bestaand KvK-nummer (99999999)."
                  }
                ],
                "tools": [
                  {
                    "id": "t1",
                    "label": "KvK- & jaarrekeningcheck",
                    "result": "KvK-nummer 99999999 bestaat niet; echt KvK-register toont gezonde liquiditeit."
                  },
                  {
                    "id": "t2",
                    "label": "Beeld-ELA & AI-artefactscan",
                    "result": "Tekstlaag digitaal gemanipuleerd; afkomstig van speculatief short-seller account."
                  }
                ],
                "requiredClues": [
                  "cr_c1"
                ],
                "correctVerdict": "fake_ai",
                "correctAction": "debunk_block"
              }
            ]
          }
        },
        {
          "title": "Ronde 3: Verdieping — Risicobuffer & continuïteitsadvies doorrekenen (M04)",
          "subEngine": "m04",
          "hints": [
            "Bereken in B4 de totale uitwijkkosten (=SOM(B2:B3) → 18000), in C4 het maximale crisisbudget (=B4/25000*100 of laat C4 de marge checken: C4 is niet bewerkbaar, kijk naar editableCells B4 en D4!).",
            "Bereken in B4 =SOM(B2:B3) (18000) en in D4 =ALS(B4<=C4;\"Binnen buffer\";\"Extra krediet\")."
          ],
          "subConfig": {
            "missionTitle": "Stap 3: Reken de uitwijkkosten door t.o.v. de directiebuffer",
            "instruction": "Bereken in B4 de totale uitwijkkosten (=SOM(B2:B3)) en in D4 de automatische directiestatus (=ALS(B4<=C4;\"Binnen buffer\";\"Extra krediet\")).",
            "cols": [
              "A",
              "B",
              "C",
              "D"
            ],
            "rows": 4,
            "cells": {
              "A1": "Continuïteitspost",
              "B1": "Kosten (€)",
              "C1": "Budgetbuffer (€)",
              "D1": "Directie-advies",
              "A2": "Extra security-audit",
              "B2": 8000,
              "C2": "-",
              "D2": "-",
              "A3": "Tijdelijke backup-leverancier",
              "B3": 10000,
              "C3": "-",
              "D3": "-",
              "A4": "Totaal uitwijkplan",
              "B4": "",
              "C4": 25000,
              "D4": ""
            },
            "editableCells": [
              "B4",
              "D4"
            ],
            "targets": [
              {
                "cell": "B4",
                "label": "Totale uitwijkkosten",
                "mustBeFormula": true,
                "expectedNumber": 18000
              },
              {
                "cell": "D4",
                "label": "Directie-advies (\"Binnen buffer\")",
                "mustBeFormula": true,
                "expectedText": "Binnen buffer"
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
        "Waarom voorkomt een nuchtere, cijfermatige crisisbriefing kostbare paniekbeslissingen bij het management?"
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
        "teacherRole": "Capstone N4-P1 combineert M01 (OSINT) → M02 (Geruchten-audit) → M04 (Financiële impactdoorrekening)."
      },
      {
        "minutes": "25-75",
        "activity": "Praktische HTML-game (Directie-Onderzoek & Crisis-Briefing)",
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
      "Hoe presenteer je deze 3 bevindingen in een 2-minuten mondelinge pitch aan een directieteam?"
    ],
    "differentiation": {
      "support": "Check samen de exacte tekst \"Binnen buffer\" in de =ALS-formule.",
      "challenge": "Laat studenten de volledige 3-alinea directie-memo uitschrijven in hun reflectie."
    },
    "solutionKey": [
      "Ronde 1: quotes+NOT, pin AP, flag Beursguru.",
      "Ronde 2: 2 tools, cr_c1, fake_ai + debunk_block.",
      "Ronde 3: B4=18000, D4=\"Binnen buffer\"."
    ],
    "commonMistakes": [
      "In de =ALS-formule een spelfout maken in \"Binnen buffer\"."
    ],
    "rubric": {
      "beginner": "Rondt de briefing af met sturing.",
      "developing": "Integreert OSINT, forensische verificatie en budgetdoorrekening zelfstandig.",
      "proficient": "Levert een bestuursklare crisisbriefing op MBO-4 middenkaderniveau."
    }
  }
});
