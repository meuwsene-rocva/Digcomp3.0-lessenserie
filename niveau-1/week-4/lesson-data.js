/**
 * DigComp 3.0 MBO Lessenserie — n1-w4 (Veilige Smartphone Simulator)
 * Classic IIFE-free registration via window.DigComp.registerLesson() (offline/file:// compatible).
 */
window.DigComp.registerLesson({
  "id": "n1-w4",
  "level": 1,
  "pillar": 0,
  "pillarAnchor": 4,
  "week": 4,
  "title": "Veilige Smartphone Simulator",
  "subtitle": "Veilig inloggen, nepberichten stoppen, schermbalans en energie sparen",
  "durationMinutes": 90,
  "competences": [
    "4.1",
    "4.2",
    "4.3",
    "4.4"
  ],
  "loIds": [
    "LO4.1.06",
    "LO4.2.03",
    "LO4.2.08",
    "LO4.3.11",
    "LO4.3.12",
    "LO4.4.06"
  ],
  "aiFocus": "AI-Expliciet",
  "mboLinks": [
    "Entree Basis",
    "Loopbaan & Burgerschap"
  ],
  "ksaTags": [
    "Kennis",
    "Vaardigheid",
    "Houding"
  ],
  "phases": {
    "intro": {
      "minutes": 15,
      "hookTitle": "Nep-Tikkie, schermtijd en rust na je werkdag",
      "hookScenario": "Na je stage krijg je een sms over een \"pakketje dat €2,50 kost\". Even later blijf je in een winkelapp hangen door knipperende timers en meldingen die ’s avonds laat blijven piepen.",
      "starterQuestions": [
        "Heb je zelf weleens een nep-sms over een pakketje of bank ontvangen?",
        "Wat doet het met je slaap als je telefoon de hele avond meldingen geeft?"
      ],
      "learningGoals": [
        "Ik herken een nep-sms (phishing) en weet wat ik moet doen.",
        "Ik maak een sterke wachtwoordzin en zet schermvergrendeling en updates aan.",
        "Ik herken slimme verkooptrucs (dark patterns) en stel rusturen in op mijn telefoon."
      ]
    },
    "instruction": {
      "minutes": 15,
      "demoTip": "Laat zien hoe je een sterke maar makkelijke wachtwoordzin bedenkt met 3 willekeurige woorden + cijfer + teken (bijv. GroeneFiets!2026).",
      "cheatSheet": [
        {
          "title": "Phishing & Veilige Telefoon",
          "points": [
            "Haast + onbekende link + geld betalen = bijna altijd phishing!",
            "Gebruik nooit \"Welkom123\", maar een lange wachtwoordzin (≥ 12 tekens).",
            "Zet schermvergrendeling, automatische updates en tweestapsverificatie (MFA) aan."
          ]
        },
        {
          "title": "Gezond schermgebruik",
          "points": [
            "Neptimers (\"Nog 30 seconden!\") proberen je op te jagen — trap er niet in.",
            "Zet ’s avonds Niet Storen / Rusturen aan zodat je goed uitrust voor stage."
          ]
        }
      ]
    },
    "game": {
      "minutes": 45,
      "engine": "capstone",
      "title": "Veilige Smartphone Simulator",
      "introText": "Ontmasker een nep-pakketbericht (Ronde 1), beveilig je stagetelefoon met een sterke wachtwoordzin (Ronde 2) en schakel vervelende trucs & avondmeldingen uit (Ronde 3).",
      "stages": [
        {
          "title": "Ronde 1: Basis — Ontmasker de nep-pakket-SMS",
          "subEngine": "m13",
          "hints": [
            "Klik op \"Inspecteer technische header\" om het echte webadres te zien.",
            "Klik in het bericht op de twee rode vlaggen (haast/dreiging én de rare link).",
            "Kies als actie: \"Niet klikken + in quarantaine zetten & melden\"."
          ],
          "subConfig": {
            "missionTitle": "Check deze verdachte SMS over een pakketje",
            "instruction": "Markeer de 2 phishing-signalen in de SMS en kies de veilige actie.",
            "alerts": [
              {
                "id": "sms1",
                "shortTitle": "Pakket-SMS",
                "channel": "SMS",
                "sender": "+31 6 99887766",
                "subject": "PostNL-levering geblokkeerd",
                "technicalHeader": "Echte linkdoel: http://pakket-betalen-snel.top/login-bank (NIET postnl.nl!)",
                "clues": [
                  {
                    "id": "c1",
                    "text": "BETAAL BINNEN 2 UUR €2,50 anders wordt uw pakket vernietigd!"
                  },
                  {
                    "id": "c2",
                    "text": "Klik hier: http://pakket-betalen-snel.top/login-bank"
                  }
                ],
                "requiredIocs": [
                  "c1",
                  "c2"
                ],
                "expectedAction": "quarantine_report",
                "errorHint": "Klik nooit op een betaallink uit een onbekende SMS; meld en verwijder het bericht."
              }
            ],
            "successSummary": "Goed gezien! Je herkende de haast en de valse link direct."
          }
        },
        {
          "title": "Ronde 2: Kernmissie — Beveilig je telefoon & wachtwoordzin",
          "subEngine": "m13",
          "hints": [
            "Typ een lange wachtwoordzin (minstens 12 tekens) met een hoofdletter, cijfer en uitroepteken, bijv. RodeFiets!2026#Stage.",
            "Zet Schermvergrendeling, Tweestapsverificatie (MFA) en Automatische updates AAN.",
            "Zet \"Wachtwoord op plakbriefje op scherm\" UIT."
          ],
          "subConfig": {
            "missionTitle": "Maak je telefoon veilig voor stage",
            "instruction": "Bedenk een sterke wachtwoordzin (≥ 75% sterkte) en zet de juiste beveiligingsinstellingen aan.",
            "requirePassphrase": true,
            "initialPassphrase": "",
            "hardeningControls": [
              {
                "id": "lock",
                "label": "Schermvergrendeling met pincode/vingerafdruk",
                "initialValue": false,
                "expectedValue": true
              },
              {
                "id": "mfa",
                "label": "Tweestapsverificatie (MFA) op school- en stageaccount",
                "initialValue": false,
                "expectedValue": true
              },
              {
                "id": "upd",
                "label": "Automatische beveiligingsupdates aanzetten",
                "initialValue": false,
                "expectedValue": true
              },
              {
                "id": "postit",
                "label": "Pincode op een briefje achter op je telefoon plakken",
                "initialValue": true,
                "expectedValue": false
              }
            ],
            "successSummary": "Je telefoon en wachtwoordzin zijn nu supersterk beveiligd!"
          }
        },
        {
          "title": "Ronde 3: Verdieping — Verkooptrucs wegklikken & rusturen instellen",
          "subEngine": "m14",
          "hints": [
            "Klik in de nep-webshop links op de neptimer en het stiekem aangevinkte vakje.",
            "Laat de normale retourinformatie staan (dat is eerlijke info!).",
            "Zet rechts \"Niet Storen na 22:00\" en \"Schermpauze na 1 uur\" AAN."
          ],
          "subConfig": {
            "missionTitle": "Ontmasker verkooptrucs en bescherm je nachtrust",
            "instruction": "Klik de 2 misleidende trucs (deceptive design) in de app weg en zet je gezonde schermregels aan.",
            "mockAppTitle": "Simulatie-app: Snelle Sneakers Shop",
            "darkPatterns": [
              {
                "id": "dp1",
                "title": "Knipperende teller",
                "isDeceptive": true,
                "patternType": "Valse urgentie",
                "deceptiveText": "NOG 00:49 SECONDEN! Koop nu of je mist deze deal voor altijd!",
                "ethicalVersion": "Aanbieding geldig t/m zondag 23:59."
              },
              {
                "id": "dp2",
                "title": "Extra verzekering",
                "isDeceptive": true,
                "patternType": "Stiekem vooraf aangevinkt",
                "deceptiveText": "[✓] Ja, voeg automatisch €9,95/maand VIP-club toe aan mijn mandje.",
                "ethicalVersion": "[ ] Optioneel: kies zelf of je extra garantie wilt."
              },
              {
                "id": "ok1",
                "title": "Retourinformatie",
                "isDeceptive": false,
                "deceptiveText": "Je mag je bestelling binnen 14 dagen gratis terugsturen."
              }
            ],
            "wellbeingControls": [
              {
                "id": "sleep",
                "label": "Niet Storen / Rusturen instellen vanaf 22:00 uur",
                "initialValue": false,
                "expectedValue": true
              },
              {
                "id": "break",
                "label": "Herinnering voor korte oog- en beweegpauze",
                "initialValue": false,
                "expectedValue": true
              },
              {
                "id": "allnot",
                "label": "Elke 5 minuten reclame-meldingen op vergrendelscherm",
                "initialValue": true,
                "expectedValue": false
              }
            ],
            "successSummary": "Sterk gedaan! Je herkent online trucs en bewaakt je eigen rust."
          }
        }
      ]
    },
    "reflection": {
      "minutes": 15,
      "prompts": [
        "Waaraan herkende je direct dat de pakket-SMS nep was?",
        "Welke truc in een app of webshop kom je zelf vaak tegen?",
        "Welke instelling op je telefoon helpt jou om uitgerust op stage te komen?"
      ],
      "plenaryQuestions": [
        "Waarom is een lange wachtwoordzin beter dan een kort moeilijk woord?",
        "Wat doe je met een oude telefoon die nog prima werkt of stuk is (milieu/inleveren)?"
      ]
    }
  },
  "teacherGuide": {
    "timeline": [
      {
        "minutes": "0-15",
        "activity": "Ervaringen met nep-sms & schermtijd",
        "teacherRole": "Inventariseer echte voorbeelden uit de klas."
      },
      {
        "minutes": "15-30",
        "activity": "Uitleg phishing, wachtwoordzin & dark patterns",
        "teacherRole": "Toon de 3 kenmerken van phishing en wat deceptive design is."
      },
      {
        "minutes": "30-75",
        "activity": "Praktische HTML-game (3 rondes)",
        "teacherRole": "Let op dat studenten geen echt eigen wachtwoord invullen in de tester!"
      },
      {
        "minutes": "75-90",
        "activity": "Nabespreking, duurzaamheidstip & Lesbewijs",
        "teacherRole": "Bespreek kort ook zuinig opladen en inleveren van oude apparaten (4.4)."
      }
    ],
    "preparation": [
      "Waarschuw studenten om een oefen-wachtwoordzin te testen, nooit hun echte persoonlijke wachtwoord."
    ],
    "discussionPrompts": [
      "Hoe voelt het als een app je onder druk zet met een neptimer?"
    ],
    "differentiation": {
      "support": "Geef op het bord de formule [Kleur]+[Dier]+!+[Jaar] voor een sterke oefen-wachtwoordzin.",
      "challenge": "Laat studenten nog 2 andere dark patterns bedenken uit games of webshops."
    },
    "solutionKey": [
      "Ronde 1: Beide IoC-clausules markeren + actie \"Niet klikken + in quarantaine zetten & melden\".",
      "Ronde 2: Oefen-wachtwoordzin ≥ 75%, lock/MFA/updates AAN, post-it UIT.",
      "Ronde 3: Knipperende teller & vooraf aangevinkte VIP-club wegklikken (retourinfo laten staan), rusturen & pauze AAN, reclame-meldingen UIT."
    ],
    "commonMistakes": [
      "Op de eerlijke retourinformatie klikken in Ronde 3.",
      "Een te kort wachtwoord invullen (< 12 tekens)."
    ],
    "rubric": {
      "beginner": "Herken met steun een phishing-link en zet basisbeveiliging aan.",
      "developing": "Stelt zelfstandig een veilige telefoon, sterke wachtwoordzin en rusturen in.",
      "proficient": "Herken phishing en deceptive design direct en legt uit waarom dit belangrijk is voor veiligheid en welzijn."
    }
  }
});
