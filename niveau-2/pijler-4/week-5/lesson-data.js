/**
 * DigComp 3.0 MBO Lessenserie — n2-p4-w5 (Veilige Stage-Checkup)
 * Classic IIFE-free registration via window.DigComp.registerLesson() (offline/file:// compatible).
 */
window.DigComp.registerLesson({
  "id": "n2-p4-w5",
  "level": 2,
  "pillar": 4,
  "pillarAnchor": 4,
  "week": 5,
  "title": "Veilige Stage-Checkup",
  "subtitle": "Werkdag vol phishing, AVG-checks, dark patterns en duurzaam afsluiten",
  "durationMinutes": 90,
  "competences": [
    "4.1",
    "4.2",
    "4.3",
    "4.4"
  ],
  "loIds": [
    "LO4.1.10",
    "LO4.2.20",
    "LO4.3.22",
    "LO4.4.12"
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
      "hookTitle": "Capstone Pijler 4: Veilige Stage-Checkup",
      "hookScenario": "Je voert een complete veiligheidscheck uit bij je stagebedrijf (Bakkerij & Lunchroom De Korenschoof): phishing afweren, kassalijst AVG-veilig delen én het energie-/welzijnsbeleid verbeteren.",
      "starterQuestions": [
        "Waarom horen cybersecurity, privacy, welzijn en duurzaamheid alle vier in één pijler samen?",
        "Welke zwakke plek zie jij het vaakst op een werkplek?"
      ],
      "learningGoals": [
        "Ik combineer phishing-detectie, AVG-dataminimalisatie en duurzame/gezonde ICT-keuzes in één bedrijfsscan.",
        "Ik bescherm zowel bedrijfs- en klantgegevens als mijn eigen welzijn en het milieu.",
        "Ik rond Pijler 4 op MBO Niveau 2 zelfstandig en aantoonbaar af."
      ]
    },
    "instruction": {
      "minutes": 15,
      "demoTip": "Loop kort de 3 onderdelen van de checkup langs: M13 Security → M06 Privacy → M15 Green-IT.",
      "cheatSheet": [
        {
          "title": "Veilige Stage-Checkup (4.1–4.4)",
          "points": [
            "4.1 Phishing checken op domein + MFA aan.",
            "4.2 Minimale rechten + BSN/IBAN zwartlakken.",
            "4.3/4.4 Gezonde schermgrenzen + apparaten langer gebruiken."
          ]
        }
      ]
    },
    "game": {
      "minutes": 50,
      "engine": "capstone",
      "title": "Veilige Stage-Checkup",
      "introText": "Voer de volledige Veilige Stage-Checkup uit in 3 gecombineerde praktijksimulaties!",
      "stages": [
        {
          "title": "Ronde 1: Basis — Phishing-SMS & kassa-beveiliging (4.1)",
          "subEngine": "m13",
          "hints": [
            "Markeer het valse bankdomein en de tijdsdruk, kies quarantaine/melden en zet MFA + updates AAN."
          ],
          "subConfig": {
            "missionTitle": "Weer een nep-bankbericht af en beveilig de kassa-iPad",
            "instruction": "Markeer de 2 signalen, kies de juiste actie en schakel MFA en updates in.",
            "alerts": [
              {
                "id": "cap4a",
                "shortTitle": "Nep-bank SMS",
                "channel": "SMS",
                "sender": "Bank-Veilig",
                "subject": "Pinapparaat wordt over 1 uur geblokkeerd",
                "technicalHeader": "Linkdoel: http://pin-update-direct.xyz (vals domein!)",
                "clues": [
                  {
                    "id": "x1",
                    "text": "Binnen 1 uur inloggen anders stopt uw pinapparaat!"
                  },
                  {
                    "id": "x2",
                    "text": "Link: http://pin-update-direct.xyz"
                  }
                ],
                "requiredIocs": [
                  "x1",
                  "x2"
                ],
                "expectedAction": "quarantine_report"
              }
            ],
            "hardeningControls": [
              {
                "id": "mfa",
                "label": "MFA aanzetten op zakelijk kassa-account",
                "initialValue": false,
                "expectedValue": true
              },
              {
                "id": "upd",
                "label": "Automatische beveiligingsupdates aanzetten",
                "initialValue": false,
                "expectedValue": true
              }
            ]
          }
        },
        {
          "title": "Ronde 2: Kernmissie — Personeelsrooster AVG-veilig delen (4.2)",
          "subEngine": "m06",
          "hints": [
            "Zet link op Alleen uitgenodigd, stagiair op Bekijken, en zwartlak het IBAN + telefoonnummer."
          ],
          "subConfig": {
            "missionTitle": "Deel het rooster zonder privégegevens te lekken",
            "instruction": "Beperk link & rechten en anonimiseer privégegevens op de roosterlijst.",
            "initialLinkPolicy": "public_edit",
            "expectedLinkPolicy": "restricted",
            "users": [
              {
                "id": "st",
                "name": "Stagiair bakkerij",
                "role": "Leest eigen tijden",
                "initialPerm": "edit",
                "expectedPerm": "view"
              }
            ],
            "documentTitle": "Weekrooster De Korenschoof",
            "documentSegments": [
              {
                "text": "Dienst: "
              },
              {
                "segId": "tijd",
                "text": "Zaterdag 07:00–13:00 (winkelbalie)",
                "mustRedact": false
              },
              {
                "text": ". Loonrekening medewerker: "
              },
              {
                "segId": "iban",
                "text": "NL12ABNA0987654321",
                "mustRedact": true
              },
              {
                "text": ", privé: "
              },
              {
                "segId": "tel",
                "text": "06-55443322",
                "mustRedact": true
              },
              {
                "text": "."
              }
            ]
          }
        },
        {
          "title": "Ronde 3: Verdieping — Duurzaam energie- & hardwareplan (4.4)",
          "subEngine": "m15",
          "hints": [
            "Kies slaapstand kassascherms, gerepareerde iPad-accu en cloud-opschoning binnen €150."
          ],
          "subConfig": {
            "missionTitle": "Breng de winkel-ICT onder 200 kg CO₂e binnen €150 budget",
            "instruction": "Activeer echte duurzame maatregelen en vermijd greenwashing.",
            "baseline": {
              "co2Kg": 350,
              "kwh": 780,
              "ewasteG": 1500,
              "budgetEur": 150
            },
            "targetCo2Kg": 200,
            "maxBudgetEur": 150,
            "levers": [
              {
                "id": "sl",
                "label": "Menuschermen automatisch uit na sluitingstijd",
                "category": "Energie",
                "co2SavedKg": 80,
                "kwhSaved": 220,
                "ewasteSavedG": 0,
                "costEur": 0
              },
              {
                "id": "rep",
                "label": "Accu van kassa-tablet laten vervangen i.p.v. nieuwe kopen",
                "category": "Circulair",
                "co2SavedKg": 90,
                "kwhSaved": 30,
                "ewasteSavedG": 500,
                "costEur": 95
              },
              {
                "id": "gw",
                "label": "Elk jaar een nieuw menuscherm kopen",
                "category": "Greenwashing",
                "co2SavedKg": -20,
                "kwhSaved": 0,
                "ewasteSavedG": -800,
                "costEur": 140,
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
        "Welke van de 3 veiligheidsgebieden (security, privacy, duurzaamheid) had de meeste aandacht nodig?"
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
        "teacherRole": "Loop kort de 3 onderdelen van de checkup langs: M13 Security → M06 Privacy → M15 Green-IT."
      },
      {
        "minutes": "25-75",
        "activity": "Praktische HTML-game (Veilige Stage-Checkup)",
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
      "Hoe houd je veiligheid leuk en praktisch met je collega’s op de werkvloer?"
    ],
    "differentiation": {
      "support": "Werk de 3 rondes rustig één voor één af met de Spiekkaart.",
      "challenge": "Laat studenten een korte 4-punten poster ontwerpen voor de kantine van hun eigen stagebedrijf."
    },
    "solutionKey": [
      "Ronde 1: x1+x2 + quarantine_report + MFA/updates AAN.",
      "Ronde 2: restricted + view + zwartlak IBAN/06.",
      "Ronde 3: sl + rep (zonder gw)."
    ],
    "commonMistakes": [
      "Vergeten MFA en updates aan te vinken in Ronde 1."
    ],
    "rubric": {
      "beginner": "Rondt de checkup af met hulp.",
      "developing": "Voert de security-, privacy- en duurzaamheidsscan zelfstandig uit.",
      "proficient": "Beschermt mensen, data en milieu integraal en verantwoord op de werkvloer."
    }
  }
});
