/**
 * DigComp 3.0 MBO Lessenserie — n2-p4-w1 (Phishing- & Apparaat-Schild)
 * Classic IIFE-free registration via window.DigComp.registerLesson() (offline/file:// compatible).
 */
window.DigComp.registerLesson({
  "id": "n2-p4-w1",
  "level": 2,
  "pillar": 4,
  "pillarAnchor": 4,
  "week": 1,
  "title": "Phishing- & Apparaat-Schild",
  "subtitle": "Phishing herkennen, sterke wachtwoordzin en MFA instellen en updates uitvoeren",
  "durationMinutes": 90,
  "competences": [
    "4.1"
  ],
  "loIds": [
    "LO4.1.06",
    "LO4.1.09",
    "LO4.1.10"
  ],
  "ksaTags": [
    "Kennis",
    "Vaardigheid",
    "Houding"
  ],
  "aiFocus": "AI-Expliciet",
  "mboLinks": [
    "Keuzedeel K0022",
    "Loopbaan & Burgerschap"
  ],
  "phases": {
    "intro": {
      "minutes": 10,
      "hookTitle": "Nepfacturen en phishing-mails bij Garage Van Leeuwen",
      "hookScenario": "Op de werkplaatscomputer komen steeds slimmere, met AI geschreven phishing-mails binnen zonder spelfouten! Ook staat de werkplaatslaptop nog zonder schermvergrendeling en met verouderde updates.",
      "starterQuestions": [
        "Waarom is \"spelfouten zoeken\" tegenwoordig niet meer genoeg om phishing te herkennen?",
        "Wat doe je als je toch per ongeluk op een verdachte link hebt geklikt?"
      ],
      "learningGoals": [
        "Ik inspecteer afzenderdomeinen, headers en echte URL’s van verdachte e-mails en QR-codes.",
        "Ik stel een sterke wachtwoordzin (≥ 12 tekens), MFA en automatische updates in.",
        "Ik meld een verdachte mail of mogelijke klik direct bij IT/leidinggevende zonder te schamen."
      ]
    },
    "instruction": {
      "minutes": 15,
      "demoTip": "Laat zien dat moderne AI-phishing vlekkeloos Nederlands schrijft — daarom is altijd de domein-/headercheck doorslaggevend.",
      "cheatSheet": [
        {
          "title": "Phishing & Apparaatschild",
          "points": [
            "Controleer altijd het domein ná de @ en het echte doel van een link.",
            "Wees extra alert bij spoed, geldoverboekingen of wachtwoordvragen.",
            "Gebruik lange wachtwoordzinnen + MFA + automatische updates."
          ]
        }
      ]
    },
    "game": {
      "minutes": 50,
      "engine": "m13",
      "title": "Phishing- & Apparaat-Schild",
      "introText": "Bescherm Garage Van Leeuwen in het Phishing- & Apparaat-Schild in 3 rondes.",
      "stages": [
        {
          "title": "Ronde 1: Basis — Herken de AI-geschreven nepfactuur",
          "hints": [
            "Open de technische header om het valse domein te zien.",
            "Markeer het afwijkende domein en de spoeddruk om direct €1.850 over te maken.",
            "Kies \"Niet klikken + in quarantaine zetten & melden bij IT/CERT\"."
          ],
          "missionTitle": "Beoordeel een foutloos geschreven factuurmail",
          "instruction": "Inspecteer de header, markeer beide IoC’s en kies de juiste beveiligingsactie.",
          "alerts": [
            {
              "id": "g1",
              "shortTitle": "Factuur Bandenleverancier",
              "channel": "E-mail",
              "sender": "boekhouding@banden-nl-factuur.net",
              "subject": "Spoed: nieuw rekeningnummer voor openstaande factuur",
              "technicalHeader": "SPF: FAIL | Echt domein leverancier is bandengroothandel.nl, NIET banden-nl-factuur.net!",
              "clues": [
                {
                  "id": "i1",
                  "text": "Afzender: boekhouding@banden-nl-factuur.net (lijkt echt, maar is vreemd domein)"
                },
                {
                  "id": "i2",
                  "text": "Maak €1.850 vandaag vóór 16:00 uur over naar ons nieuwe buitenlandse IBAN zonder te bellen."
                }
              ],
              "requiredIocs": [
                "i1",
                "i2"
              ],
              "expectedAction": "quarantine_report"
            }
          ]
        },
        {
          "title": "Ronde 2: Kernmissie — Werkplaatslaptop beveiligen + wachtwoordzin",
          "hints": [
            "Typ een oefen-wachtwoordzin van ≥ 12 tekens met hoofdletter, cijfer en teken (bijv. Sleutel!2026#Garage).",
            "Zet MFA, automatische updates, schermvergrendeling en back-up AAN; zet openbaar onbeveiligd wifi UIT."
          ],
          "missionTitle": "Hardening van de balie- en diagnoselaptop",
          "instruction": "Test een sterke oefen-wachtwoordzin (≥ 75%) en configureer alle beveiligingsinstellingen.",
          "requirePassphrase": true,
          "hardeningControls": [
            {
              "id": "mfa",
              "label": "Tweestapsverificatie (MFA) voor boekhouding en e-mail",
              "initialValue": false,
              "expectedValue": true
            },
            {
              "id": "upd",
              "label": "Automatische systeem- en browserupdates aanzetten",
              "initialValue": false,
              "expectedValue": true
            },
            {
              "id": "lock",
              "label": "Automatische schermvergrendeling na 5 min inactiviteit",
              "initialValue": false,
              "expectedValue": true
            },
            {
              "id": "openwifi",
              "label": "Automatisch verbinden met onbeveiligde openbare wifi-netwerken",
              "initialValue": true,
              "expectedValue": false
            }
          ]
        },
        {
          "title": "Ronde 3: Verdieping — Echt bericht onderscheiden van account-kaping",
          "hints": [
            "Dossier 1 (inlog vanaf onbekend buitenlands IP om 03:14) → Account blokkeren & MFA/wachtwoord resetten!",
            "Dossier 2 (officiële RDW-bevestiging vanaf rdw.nl) → Legitiem doorlaten."
          ],
          "missionTitle": "Beoordeel een verdachte inlogmelding én een legitieme mail",
          "instruction": "Onderzoek beide meldingen, markeer de IoC bij het incident en kies per melding de juiste respons.",
          "alerts": [
            {
              "id": "g3a",
              "shortTitle": "Onbekende login 03:14",
              "channel": "Beveiligingslog",
              "sender": "Microsoft 365 Alert",
              "subject": "Succesvolle aanmelding vanuit onbekend land",
              "technicalHeader": "IP: 185.220.x.x | Tijdstip: 03:14 uur | MFA uitgeschakeld op oud gastaccount",
              "clues": [
                {
                  "id": "lg1",
                  "text": "Aanmelding om 03:14 uur vanaf buitenlands IP op afdelingsaccount zonder MFA."
                }
              ],
              "requiredIocs": [
                "lg1"
              ],
              "expectedAction": "contain_reset"
            },
            {
              "id": "g3b",
              "shortTitle": "RDW APK-bevestiging",
              "channel": "E-mail",
              "sender": "noreply@rdw.nl",
              "subject": "Bevestiging APK-afmelding kenteken",
              "technicalHeader": "SPF: PASS | DKIM: PASS | Domein: rdw.nl (officieel)",
              "clues": [
                {
                  "id": "lg2",
                  "text": "Geverifieerde afzender noreply@rdw.nl zonder wachtwoord- of betaalverzoek."
                }
              ],
              "requiredIocs": [
                "lg2"
              ],
              "expectedAction": "allow_safe"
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
        "Wat doe je als een leverancier per mail vraagt om naar een nieuw IBAN over te maken?"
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
        "teacherRole": "Laat zien dat moderne AI-phishing vlekkeloos Nederlands schrijft — daarom is altijd de domein-/headercheck doorslaggevend."
      },
      {
        "minutes": "25-75",
        "activity": "Praktische HTML-game (Phishing- & Apparaat-Schild)",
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
      "Waarom is snel melden bij een fout veel veiliger dan het stilhouden?"
    ],
    "differentiation": {
      "support": "Lees de SPF/domeinregel in de technische header samen.",
      "challenge": "Laat studenten een korte bel-checkprocedure opstellen voor IBAN-wijzigingen."
    },
    "solutionKey": [
      "Ronde 1: i1+i2 markeren + quarantine_report.",
      "Ronde 2: Oefen-wachtwoordzin ≥75%, MFA/upd/lock AAN, openwifi UIT.",
      "Ronde 3: Login 03:14=contain_reset; RDW=allow_safe."
    ],
    "commonMistakes": [
      "Ook de legitieme RDW-mail in quarantaine zetten."
    ],
    "rubric": {
      "beginner": "Herkent phishing met aanwijzingen.",
      "developing": "Inspecteert headers, configureert MFA/updates en kiest juiste respons.",
      "proficient": "Onderscheidt feilloos AI-phishing, accountkaping en legitieme zakelijke mail."
    }
  }
});
