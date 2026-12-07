/**
 * DigComp 3.0 MBO Lessenserie — n4-p4-w5 (Integrale Security-, Privacy-, Welzijns- & Green-IT Audit)
 * Classic IIFE-free registration via window.DigComp.registerLesson() (offline/file:// compatible).
 */
window.DigComp.registerLesson({
  "id": "n4-p4-w5",
  "level": 4,
  "pillar": 4,
  "pillarAnchor": 4,
  "week": 5,
  "title": "Integrale Security-, Privacy-, Welzijns- & Green-IT Audit",
  "subtitle": "Organisatie van rood naar groen brengen op vier live compliance- en duurzaamheidsmeters",
  "durationMinutes": 90,
  "competences": [
    "4.1",
    "4.2",
    "4.3",
    "4.4"
  ],
  "loIds": [
    "LO4.1.18",
    "LO4.2.26",
    "LO4.3.32",
    "LO4.4.19"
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
      "hookTitle": "Capstone Pijler 4 (N4): Integrale Security-, Privacy-, Welzijns- & Green-IT Audit",
      "hookScenario": "Als middenkader-auditor lever je één samenhangende eindevaluatie op voor een snelgroeiende organisatie: SOC-incidentindamming (4.1), Mini-DPIA & AVG-redactie (4.2) én ethisch ontwerp / Green-IT duurzaamheidsbeleid (4.3/4.4).",
      "starterQuestions": [
        "Hoe versterken security, privacy, digitaal welzijn en Green-IT elkaar in één integraal verantwoordelijkheidsbeleid?",
        "Welke bevinding geef je als auditor de hoogste urgentie (Prioriteit 1) richting de directie?"
      ],
      "learningGoals": [
        "Ik voer een integrale audit uit over alle vier de subcompetenties van Pijler 4 op MBO-4 niveau.",
        "Ik koppel technische beveiliging, AVG/EU-compliance, ethische UX en meetbare CO₂-reductie tot één uitvoerbaar plan.",
        "Ik rond Pijler 4 op MBO Niveau 4 volledig en aantoonbaar af."
      ]
    },
    "instruction": {
      "minutes": 15,
      "demoTip": "Capstone N4-P4 koppelt M13 (SOC-incident) → M06 (Need-to-know AVG) → M15 (Green-IT directieplan).",
      "cheatSheet": [
        {
          "title": "Integrale P4-Audit (MBO-4)",
          "points": [
            "4.1 Directe containment bij actieve accountkaping + FIDO2/immutable backups.",
            "4.2 Minimale rechten + directe én indirecte PII anonimiseren.",
            "4.3/4.4 Aantoonbare CO₂-reductie en ethisch ontwerp zonder greenwashing."
          ]
        }
      ]
    },
    "game": {
      "minutes": 50,
      "engine": "capstone",
      "title": "Integrale Security-, Privacy-, Welzijns- & Green-IT Audit",
      "introText": "Voltooi alle 3 audit-onderdelen van de Integrale Security-, Privacy-, Welzijns- & Green-IT Audit!",
      "stages": [
        {
          "title": "Ronde 1: Basis — Actief SOC-incident indammen & Zero-Trust borgen (M13)",
          "subEngine": "m13",
          "hints": [
            "Markeer de verdachte sessie-hijacking IoC, kies contain_reset, en schakel FIDO2 MFA + immutable offline back-up AAN."
          ],
          "subConfig": {
            "missionTitle": "Audit-onderdeel 1: Dam een gekaapt beheeraccount direct in",
            "instruction": "Inspecteer de SIEM-log, markeer de IoC, kies containment en borg de 2 kernmaatregelen.",
            "alerts": [
              {
                "id": "a41",
                "shortTitle": "Session Hijack Admin",
                "channel": "SIEM Alert",
                "sender": "SOC Sentinel",
                "subject": "Token replay op beheeraccount vanuit onbekend ASN",
                "technicalHeader": "Account: admin-ops@org.nl | Token hergebruikt vanaf onbekend buitenlands IP + nieuwe API-sleutel aangemaakt!",
                "clues": [
                  {
                    "id": "k1",
                    "text": "Gekaapte sessietoken vanaf onbekend buitenlands IP maakt direct een nieuwe API-sleutel aan."
                  }
                ],
                "requiredIocs": [
                  "k1"
                ],
                "expectedAction": "contain_reset"
              }
            ],
            "hardeningControls": [
              {
                "id": "fido",
                "label": "Phishing-bestendige FIDO2 MFA verplichten op alle beheeraccounts",
                "initialValue": false,
                "expectedValue": true
              },
              {
                "id": "imm",
                "label": "Immutable offline back-ups activeren voor bedrijfskritische systemen",
                "initialValue": false,
                "expectedValue": true
              }
            ]
          }
        },
        {
          "title": "Ronde 2: Kernmissie — Auditrapport AVG-proof delen met Raad van Toezicht (M06)",
          "subEngine": "m06",
          "hints": [
            "Zet link op restricted, externe toezichthouder op Bekijken, en zwartlak het BSN/personeelsnummer en de interne API-sleutel (laat de hoofdaanbeveling zichtbaar)."
          ],
          "subConfig": {
            "missionTitle": "Audit-onderdeel 2: Deel het voorlopige auditrapport veilig",
            "instruction": "Beperk de deellink & rechten en lak gevoelige persoons- en beveiligingsdata af.",
            "initialLinkPolicy": "org_view",
            "expectedLinkPolicy": "restricted",
            "users": [
              {
                "id": "rvt",
                "name": "Raad van Toezicht (Auditcommissie)",
                "role": "Leest eindrapportage",
                "initialPerm": "edit",
                "expectedPerm": "view"
              }
            ],
            "documentTitle": "Management Summary Security & Privacy Audit",
            "documentSegments": [
              {
                "text": "Kernbevinding: "
              },
              {
                "segId": "ok",
                "text": "FIDO2-uitrol en kwartaal-rechtenreview verlagen incidentrisico met > 80%",
                "mustRedact": false
              },
              {
                "text": ". Betrokken accounteigenaar: "
              },
              {
                "segId": "emp",
                "text": "R. Koster (BSN 789123456, privé 06-10203040)",
                "mustRedact": true
              },
              {
                "text": ". Aangetroffen geheime API-key: "
              },
              {
                "segId": "key",
                "text": "sk-live-998877665544332211",
                "mustRedact": true
              },
              {
                "text": "."
              }
            ]
          }
        },
        {
          "title": "Ronde 3: Verdieping — Green-IT & Duurzame AI-reductie binnen directiebudget (M15)",
          "subEngine": "m15",
          "hints": [
            "Activeer hardware-levensduurverlenging (5,5 jaar), AI model right-sizing en groene EU-datacenters binnen €1.500 (laat de spook-credits uit!)."
          ],
          "subConfig": {
            "missionTitle": "Audit-onderdeel 3: Breng totale IT/AI-CO₂ terug van 5.000 naar ≤ 2.600 kg binnen €1.500",
            "instruction": "Selecteer meetbare Scope 2/3-reducties binnen budget en wijs greenwashing af.",
            "baseline": {
              "co2Kg": 5000,
              "kwh": 12500,
              "ewasteG": 32000,
              "budgetEur": 1500
            },
            "targetCo2Kg": 2600,
            "maxBudgetEur": 1500,
            "levers": [
              {
                "id": "hw",
                "label": "Laptop-levensduur naar 5,5 jaar + modulaire reparatie",
                "category": "Scope 3",
                "co2SavedKg": 1300,
                "kwhSaved": 400,
                "ewasteSavedG": 16000,
                "costEur": 700
              },
              {
                "id": "ai",
                "label": "AI Model Right-Sizing & prompt-caching (65% minder GPU-stroom)",
                "category": "Green AI",
                "co2SavedKg": 850,
                "kwhSaved": 2600,
                "ewasteSavedG": 0,
                "costEur": 300
              },
              {
                "id": "eu",
                "label": "Migratie naar 100% hernieuwbare EU-datacenters + nachtstand testservers",
                "category": "GreenOps",
                "co2SavedKg": 650,
                "kwhSaved": 2100,
                "ewasteSavedG": 0,
                "costEur": 400
              },
              {
                "id": "gw",
                "label": "Ongeverifieerde CO₂-stickers kopen zonder technische reductie",
                "category": "Greenwashing",
                "co2SavedKg": 20,
                "kwhSaved": 0,
                "ewasteSavedG": 0,
                "costEur": 900,
                "isGreenwashing": true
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
        "Waarom vormt een uitgelekte API-sleutel in een auditrapport zelf opnieuw een kritiek beveiligingsincident?"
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
        "teacherRole": "Capstone N4-P4 koppelt M13 (SOC-incident) → M06 (Need-to-know AVG) → M15 (Green-IT directieplan)."
      },
      {
        "minutes": "25-75",
        "activity": "Praktische HTML-game (Integrale Security-, Privacy-, Welzijns- & Green-IT Audit)",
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
      "Hoe rapporteer je deze integrale audit helder en overtuigend aan een directie of Raad van Toezicht?"
    ],
    "differentiation": {
      "support": "Check per ronde samen de 1 belangrijkste kritieke valkuil.",
      "challenge": "Laat studenten een korte 10-regelige \"Executive Audit Letter\" opstellen met prioriteiten 1, 2 en 3."
    },
    "solutionKey": [
      "Ronde 1: k1 + contain_reset + fido/imm AAN.",
      "Ronde 2: restricted + rvt=view + zwartlak emp+key.",
      "Ronde 3: hw+ai+eu (geen gw)."
    ],
    "commonMistakes": [
      "De geheime API-key in Ronde 2 laten staan omdat het geen persoonsgegeven is."
    ],
    "rubric": {
      "beginner": "Rondt de auditonderdelen af met steun.",
      "developing": "Voert een volledige integrale P4-audit zelfstandig en foutloos uit.",
      "proficient": "Fungeert op MBO-4 specialistniveau als integrale security-, privacy- en duurzaamheidsauditor."
    }
  }
});
