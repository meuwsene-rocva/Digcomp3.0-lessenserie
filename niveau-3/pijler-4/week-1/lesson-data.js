/**
 * DigComp 3.0 MBO Lessenserie — n3-p4-w1 (Cyber-Verdediging Werkplek)
 * Classic IIFE-free registration via window.DigComp.registerLesson() (offline/file:// compatible).
 */
window.DigComp.registerLesson({
  "id": "n3-p4-w1",
  "level": 3,
  "pillar": 4,
  "pillarAnchor": 4,
  "week": 1,
  "title": "Cyber-Verdediging Werkplek",
  "subtitle": "Spearphishing en AI-scams herkennen, netwerkbeveiliging updaten en collega helpen",
  "durationMinutes": 90,
  "competences": [
    "4.1"
  ],
  "loIds": [
    "LO4.1.09",
    "LO4.1.10",
    "LO4.1.13",
    "LO4.1.14",
    "LO4.1.15"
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
      "hookTitle": "Spearphishing, QR-phishing (quishing) & ransomware-preventie",
      "hookScenario": "Als eerste medewerker / systeemcontactpersoon merk je dat aanvallers gerichte spearphishing sturen naar de financiële administratie en zelfs neppe QR-stickers over parkeer- en inlogborden plakken. Je analyseert technische headers, damt een verdachte sessie in en scherpt werkplekbeveiliging aan.",
      "starterQuestions": [
        "Wat maakt spearphishing gevaarlijker dan gewone massa-spam?",
        "Waarom moet je een onbekende USB-stick of overgeplakte QR-code nooit op een bedrijfsapparaat testen?"
      ],
      "learningGoals": [
        "Ik herken spearphishing, quishing en verdachte aanmeldlogs via SPF/DKIM/URL-inspectie.",
        "Ik pas snelle containment-stappen toe bij een mogelijke accountkaping.",
        "Ik configureer apparaatbeveiliging (MFA, schijfversleuteling, updates, back-ups) op afdelingsniveau."
      ]
    },
    "instruction": {
      "minutes": 15,
      "demoTip": "Leg kort het verschil uit tussen SPF/DKIM (afzenderverificatie) en het visuele \"Van:\"-adres dat makkelijk te spoofen is.",
      "cheatSheet": [
        {
          "title": "Cyber-Verdediging Werkplek (MBO-3)",
          "points": [
            "Check SPF/DKIM en Reply-To in technische headers.",
            "Vermoeden van gekaapt account? Direct wachtwoord + MFA resetten & actieve sessies intrekken.",
            "Schijfversleuteling (BitLocker/FileVault) + MFA + offline back-up zijn onmisbaar tegen diefstal en ransomware."
          ]
        }
      ]
    },
    "game": {
      "minutes": 50,
      "engine": "m13",
      "title": "Cyber-Verdediging Werkplek",
      "introText": "Bescherm de afdeling in de Cyber-Verdediging Werkplek in 3 rondes!",
      "stages": [
        {
          "title": "Ronde 1: Basis — CEO-fraude (spearphishing) via header-inspectie ontmaskeren",
          "hints": [
            "Open de technische header!",
            "Markeer het vervalste Reply-To domein en de geheimhoudingsdruk (\"vertel niemand op financiën\").",
            "Kies quarantaine & melden bij IT/CERT."
          ],
          "missionTitle": "Ontmasker een gerichte CEO-fraude e-mail",
          "instruction": "Inspecteer de header, markeer beide IoC’s en kies de veilige actie.",
          "alerts": [
            {
              "id": "sp1",
              "shortTitle": "CEO-fraude mail",
              "channel": "E-mail (Spearphishing)",
              "sender": "Directeur R. Bakker <r.bakker@bedrijf-nl-directie.co>",
              "subject": "Vertrouwelijk: spoedoverboeking overname €14.500",
              "technicalHeader": "SPF: FAIL | DKIM: NONE | Reply-To: pay@offshore-transfer.biz (NIET eigen domein!)",
              "clues": [
                {
                  "id": "i1",
                  "text": "Afwijkend domein bedrijf-nl-directie.co en vreemde Reply-To in header"
                },
                {
                  "id": "i2",
                  "text": "Bespreek dit met niemand en maak het bedrag binnen 30 minuten over!"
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
          "title": "Ronde 2: Kernmissie — Accountkaping indammen + werkplek verharden",
          "hints": [
            "Markeer het onmogelijke reispatroon (Amsterdam 09:00 → Singapore 09:12) en kies \"Account blokkeren, sessies intrekken & MFA/wachtwoord resetten\".",
            "Stel een sterke oefen-wachtwoordzin in + schijfversleuteling, MFA en updates AAN; onbekende USB-sticks UIT."
          ],
          "missionTitle": "Reageer op een \"impossible travel\" inlogalert en verhard de afdelingslaptop",
          "instruction": "Dam het incident in, test een sterke wachtwoordzin (≥75%) en schakel de juiste beveiligingsregels in.",
          "requirePassphrase": true,
          "alerts": [
            {
              "id": "sp2",
              "shortTitle": "Impossible Travel Alert",
              "channel": "Cloud-inloglog",
              "sender": "Identity Guard",
              "subject": "Verdachte gelijktijdige sessie vanuit twee landen",
              "technicalHeader": "09:00 CET Amsterdam (bekend IP) -> 09:12 CET Singapore (onbekend IP, nieuwe doorstuurregel aangemaakt!)",
              "clues": [
                {
                  "id": "tr1",
                  "text": "Aanmelding vanuit Singapore 12 minuten na Amsterdam + automatische mail-doorstuurregel aangemaakt."
                }
              ],
              "requiredIocs": [
                "tr1"
              ],
              "expectedAction": "contain_reset"
            }
          ],
          "hardeningControls": [
            {
              "id": "enc",
              "label": "Volledige schijfversleuteling (BitLocker/FileVault) inschakelen",
              "initialValue": false,
              "expectedValue": true
            },
            {
              "id": "mfa",
              "label": "Phishing-bestendige MFA (authenticator-app/FIDO2) verplichten",
              "initialValue": false,
              "expectedValue": true
            },
            {
              "id": "usb",
              "label": "Gevonden USB-sticks op de parkeerplaats testen op een werk-pc",
              "initialValue": true,
              "expectedValue": false
            }
          ]
        },
        {
          "title": "Ronde 3: Verdieping — Quishing (nep-QR) vs legitieme IT-onderhoudsmelding",
          "hints": [
            "Dossier 1 (QR-sticker met vreemd inlogdomein) → quarantaine/melden.",
            "Dossier 2 (geplande onderhoudsmelding van eigen IT met PASS SPF/DKIM en zonder wachtwoordvraag) → legitiem doorlaten."
          ],
          "missionTitle": "Triage tussen een QR-phishingmelding en legitiem IT-onderhoud",
          "instruction": "Beoordeel beide meldingen, markeer de kernaanwijzingen en kies per melding de juiste respons.",
          "alerts": [
            {
              "id": "q1",
              "shortTitle": "QR-inlogbrief",
              "channel": "Scan / Brief",
              "sender": "Onbekend (post)",
              "subject": "Scan QR-code om uw zakelijke Microsoft-account te verlengen",
              "technicalHeader": "QR-URL: http://m365-verleng-nu.click/auth (GEEN microsoft.com of eigen domein!)",
              "clues": [
                {
                  "id": "qc1",
                  "text": "QR-code verwijst naar nep-inlogpagina m365-verleng-nu.click."
                }
              ],
              "requiredIocs": [
                "qc1"
              ],
              "expectedAction": "quarantine_report"
            },
            {
              "id": "q2",
              "shortTitle": "IT-onderhoud",
              "channel": "Intern bericht",
              "sender": "it-beheer@onsbedrijf.nl",
              "subject": "Gepland nachtelijk onderhoud zaterdag 02:00 (geen actie nodig)",
              "technicalHeader": "SPF: PASS | DKIM: PASS | Geen externe links, geen wachtwoordvraag.",
              "clues": [
                {
                  "id": "qc2",
                  "text": "Officieel intern adres, geldige SPF/DKIM, puur informatief zonder inloglink."
                }
              ],
              "requiredIocs": [
                "qc2"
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
        "Waarom maken aanvallers na het kapen van een mailbox vaak direct een verborgen \"doorstuurregel\" aan?"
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
        "teacherRole": "Leg kort het verschil uit tussen SPF/DKIM (afzenderverificatie) en het visuele \"Van:\"-adres dat makkelijk te spoofen is."
      },
      {
        "minutes": "25-75",
        "activity": "Praktische HTML-game (Cyber-Verdediging Werkplek)",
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
      "Hoe kun je op je stage controleren of een spoedverzoek van een leidinggevende echt is?"
    ],
    "differentiation": {
      "support": "Bespreek het begrip \"impossible travel\" kort aan de hand van de kloktijden.",
      "challenge": "Laat studenten uitleggen waarom een authenticator-app veiliger is dan SMS-codes."
    },
    "solutionKey": [
      "Ronde 1: i1+i2 + quarantine_report.",
      "Ronde 2: tr1 + contain_reset + wachtwoordzin ≥75% + enc/mfa AAN, usb UIT.",
      "Ronde 3: QR=quarantine_report; IT-onderhoud=allow_safe."
    ],
    "commonMistakes": [
      "Bij Impossible Travel kiezen voor \"quarantine\" i.p.v. direct account blokkeren & sessies intrekken (contain_reset)."
    ],
    "rubric": {
      "beginner": "Herkent CEO-fraude met hulp.",
      "developing": "Inspecteert headers, damt gekaapte sessies in en verhardt werkplekken.",
      "proficient": "Fungeert op de werkvloer als scherp eerste aanspreekpunt bij phishing en accountincidenten."
    }
  }
});
