/**
 * DigComp 3.0 MBO Lessenserie — n3-p4-w5 (Afdelings-Veiligheidsscan)
 * Classic IIFE-free registration via window.DigComp.registerLesson() (offline/file:// compatible).
 */
window.DigComp.registerLesson({
  "id": "n3-p4-w5",
  "level": 3,
  "pillar": 4,
  "pillarAnchor": 4,
  "week": 5,
  "title": "Afdelings-Veiligheidsscan",
  "subtitle": "Beveiligingslekken patchen, AVG herstellen, pestgedrag stoppen en CO₂ halveren",
  "durationMinutes": 90,
  "competences": [
    "4.1",
    "4.2",
    "4.3",
    "4.4"
  ],
  "loIds": [
    "LO4.1.14",
    "LO4.2.22",
    "LO4.3.28",
    "LO4.4.14"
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
      "hookTitle": "Capstone Pijler 4 (N3): Afdelings-Veiligheidsscan",
      "hookScenario": "Als vakspecialist voer je een volledige integrale scan uit op jouw afdeling (Logistiek & Klantenservice): een gekaapte sessie indammen (4.1), een uitgelekte personeelslijst AVG-proof maken (4.2) én het welzijns-/duurzaamheidsplan afronden (4.3/4.4).",
      "starterQuestions": [
        "Hoe hangen een phishing-incident, een datalek en hoge werkdruk (welzijn) in de praktijk met elkaar samen?",
        "Welke maatregel uit Pijler 4 heeft op jouw afdeling het grootste directe effect?"
      ],
      "learningGoals": [
        "Ik combineer incident-indamming, AVG-dataminimalisatie en duurzaam/ethisch beleid in één afdelingsscan.",
        "Ik handel zelfstandig en foutloos onder realistische MBO-3 praktijkomstandigheden.",
        "Ik rond Pijler 4 op MBO Niveau 3 aantoonbaar af."
      ]
    },
    "instruction": {
      "minutes": 15,
      "demoTip": "Capstone N3-P4 koppelt M13 (Cyber-incident) → M06 (AVG-redactie) → M14 (Deceptive design & welzijn).",
      "cheatSheet": [
        {
          "title": "Afdelings-Veiligheidsscan (4.1–4.4)",
          "points": [
            "4.1 Accountkaping direct indammen + MFA/versleuteling.",
            "4.2 Minimale rechten + bijzondere persoonsgegevens anonimiseren.",
            "4.3/4.4 Eerlijk ontwerp, recht op onbereikbaarheid & duurzame keuzes."
          ]
        }
      ]
    },
    "game": {
      "minutes": 50,
      "engine": "capstone",
      "title": "Afdelings-Veiligheidsscan",
      "introText": "Voer de complete Afdelings-Veiligheidsscan uit in 3 geïntegreerde rondes!",
      "stages": [
        {
          "title": "Ronde 1: Basis — Spearphishing & werkplek-hardening (M13)",
          "subEngine": "m13",
          "hints": [
            "Markeer beide aanvalssignalen in de nepmail, kies quarantaine/melden en zet MFA + schijfversleuteling AAN."
          ],
          "subConfig": {
            "missionTitle": "Weer gerichte phishing af en borg werkplekbeveiliging",
            "instruction": "Inspecteer de header, markeer de IoC’s, kies de juiste actie en schakel de 2 verplichte controles in.",
            "alerts": [
              {
                "id": "s3a",
                "shortTitle": "Spoed-salariëring",
                "channel": "E-mail",
                "sender": "hr@salariering-update.org",
                "subject": "Log binnen 1 uur in om uw loonstrook te behouden",
                "technicalHeader": "SPF: FAIL | Echt HR-domein is eigenbedrijf.nl, NIET salariering-update.org!",
                "clues": [
                  {
                    "id": "c1",
                    "text": "Vreemd extern domein salariering-update.org met SPF: FAIL"
                  },
                  {
                    "id": "c2",
                    "text": "Kunstmatige tijdsdruk: \"binnen 1 uur inloggen\""
                  }
                ],
                "requiredIocs": [
                  "c1",
                  "c2"
                ],
                "expectedAction": "quarantine_report"
              }
            ],
            "hardeningControls": [
              {
                "id": "mfa",
                "label": "MFA verplichten voor alle medewerkersaccounts",
                "initialValue": false,
                "expectedValue": true
              },
              {
                "id": "enc",
                "label": "Schijfversleuteling aanzetten op alle laptops",
                "initialValue": false,
                "expectedValue": true
              }
            ]
          }
        },
        {
          "title": "Ronde 2: Kernmissie — Verzuim- & planningsexport AVG-proof maken (M06)",
          "subEngine": "m06",
          "hints": [
            "Zet link op restricted, teamplanner op Bekijken en zwartlak medische reden + BSN (laat de open diensttijd zichtbaar)."
          ],
          "subConfig": {
            "missionTitle": "Beveilig een gedeelde afdelingsplanning",
            "instruction": "Beperk link en rechten en zwartlak de bijzondere persoonsgegevens.",
            "initialLinkPolicy": "public_view",
            "expectedLinkPolicy": "restricted",
            "users": [
              {
                "id": "pl",
                "name": "Teamplanner",
                "role": "Moet alleen open diensten zien",
                "initialPerm": "admin",
                "expectedPerm": "view"
              }
            ],
            "documentTitle": "Overzicht Open Diensten Week 20",
            "documentSegments": [
              {
                "text": "Open dienst: "
              },
              {
                "segId": "d1",
                "text": "Donderdag 08:00–16:30, magazijn Noord",
                "mustRedact": false
              },
              {
                "text": ". Medische uitval: "
              },
              {
                "segId": "d2",
                "text": "knieoperatie revalidatie, BSN 456789123",
                "mustRedact": true
              },
              {
                "text": "."
              }
            ]
          }
        },
        {
          "title": "Ronde 3: Verdieping — Klantportaal ethisch & team gezond inrichten (M14)",
          "subEngine": "m14",
          "hints": [
            "Neutraliseer de confirmshaming-knop en verborgen opzeglink; zet Gepland verzenden en Focusblokken AAN."
          ],
          "subConfig": {
            "missionTitle": "Verwijder misleidend ontwerp en borg gezond digitaal werken",
            "instruction": "Klik beide dark patterns weg en schakel de 2 welzijnsmaatregelen in.",
            "mockAppTitle": "Afdelings-Klantportaal",
            "darkPatterns": [
              {
                "id": "p1",
                "title": "Nieuwsbrief-afwijzing",
                "isDeceptive": true,
                "patternType": "Confirmshaming",
                "deceptiveText": "Nee, ik blijf liever slecht geïnformeerd.",
                "ethicalVersion": "Nee bedankt, geen nieuwsbrief."
              },
              {
                "id": "p2",
                "title": "Account verwijderen",
                "isDeceptive": true,
                "patternType": "Roach Motel",
                "deceptiveText": "Account sluiten alleen via verborgen formulier op pagina 9.",
                "ethicalVersion": "Direct en duidelijk zichtbaar in accountinstellingen."
              }
            ],
            "wellbeingControls": [
              {
                "id": "w1",
                "label": "Gepland verzenden buiten kantooruren (recht op onbereikbaarheid)",
                "initialValue": false,
                "expectedValue": true
              },
              {
                "id": "w2",
                "label": "Wekelijkse focusblokken zonder constante meldingen",
                "initialValue": false,
                "expectedValue": true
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
        "Waarom vergroot vermoeidheid (slecht digitaal welzijn) de kans dat iemand op een phishing-link klikt?"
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
        "teacherRole": "Capstone N3-P4 koppelt M13 (Cyber-incident) → M06 (AVG-redactie) → M14 (Deceptive design & welzijn)."
      },
      {
        "minutes": "25-75",
        "activity": "Praktische HTML-game (Afdelings-Veiligheidsscan)",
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
      "Welke bevinding uit deze veiligheidsscan zou je direct op je eigen stageplek willen invoeren?"
    ],
    "differentiation": {
      "support": "Bespreek kort het doel van elke ronde vóór de start.",
      "challenge": "Laat studenten ook een 4e adviespunt toevoegen rondom Green-IT (4.4) voor dezelfde afdeling."
    },
    "solutionKey": [
      "Ronde 1: c1+c2 + quarantine_report + mfa/enc AAN.",
      "Ronde 2: restricted + view + zwartlak d2.",
      "Ronde 3: p1+p2 klikken + w1/w2 AAN."
    ],
    "commonMistakes": [
      "Vergeten de open diensttijd in Ronde 2 leesbaar te laten."
    ],
    "rubric": {
      "beginner": "Voert de 3 onderdelen uit met hulp.",
      "developing": "Voert zelfstandig een integrale veiligheids-, privacy- en welzijnsscan uit.",
      "proficient": "Beheerst Pijler 4 integraal op MBO-3 niveau met scherp oog voor mens en techniek."
    }
  }
});
