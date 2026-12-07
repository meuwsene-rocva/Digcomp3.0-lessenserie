/**
 * DigComp 3.0 MBO Lessenserie — n1-w2 (Stage-Telefoon & Mailcoach)
 * Classic IIFE-free registration via window.DigComp.registerLesson() (offline/file:// compatible).
 */
window.DigComp.registerLesson({
  "id": "n1-w2",
  "level": 1,
  "pillar": 0,
  "pillarAnchor": 2,
  "week": 2,
  "title": "Stage-Telefoon & Mailcoach",
  "subtitle": "Netjes mailen, appen, veilig delen en je online profiel instellen",
  "durationMinutes": 90,
  "competences": [
    "2.1",
    "2.2",
    "2.5",
    "2.6"
  ],
  "loIds": [
    "LO2.1.10",
    "LO2.2.07",
    "LO2.5.05",
    "LO2.6.10"
  ],
  "aiFocus": "AI-Impliciet",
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
      "hookTitle": "Ziekmelden op stage: appje, bellen of mailen?",
      "hookScenario": "Je wordt om 07:15 wakker met koorts en kunt vandaag niet naar je stage bij Bakkerij Van Dijk. Later die week wil je iets opzoeken over je DigiD en zie je een openbare groepsfoto op social media. Welke keuze is netjes en veilig?",
      "starterQuestions": [
        "Stuur je je stagebegeleider bij ziekte een kort appje of bel je even op?",
        "Welke woorden klinken vriendelijk in een e-mail aan een klant of begeleider?"
      ],
      "learningGoals": [
        "Ik kies het juiste kanaal (bellen, appen of mailen) voor een situatie op stage.",
        "Ik schrijf een nette, respectvolle e-mail met duidelijke aanhef en afsluiting.",
        "Ik bescherm mijn eigen profiel en gegevens op telefoon en social media."
      ]
    },
    "instruction": {
      "minutes": 15,
      "demoTip": "Vergelijk samen een onbeleefd bericht (\"yo ik ben ziek doei\") met een net stagebericht (\"Goedemorgen mevrouw Van Dijk, ...\").",
      "cheatSheet": [
        {
          "title": "Kanaalkeuze op stage",
          "points": [
            "Spoed of ziekmelden? Altijd bellen!",
            "Korte praktische vraag tussendoor? Teamchat is prima.",
            "Afspraak bevestigen of verslag sturen? Gebruik zakelijke e-mail."
          ]
        },
        {
          "title": "Net digitaal gedrag & profiel",
          "points": [
            "Begin met \"Beste ...\" en sluit af met \"Met vriendelijke groet, [je naam]\".",
            "Deel geen foto’s van collega’s of klanten zonder toestemming.",
            "Houd je wachtwoord en DigiD altijd privé."
          ]
        }
      ]
    },
    "game": {
      "minutes": 45,
      "engine": "capstone",
      "title": "Stage-Telefoon & Mailcoach",
      "introText": "Oefen in 3 rondes met het kiezen van het goede kanaal, het schrijven van een beleefde stagemails en het veilig instellen van je online profiel.",
      "stages": [
        {
          "title": "Ronde 1: Basis — Ziekmelden bij je stagebegeleider",
          "subEngine": "m05",
          "hints": [
            "Bij ziekmelden op dezelfde ochtend is Bellen (Telefoon) altijd het beste kanaal.",
            "Zet je stagebegeleider (Mevrouw Van Dijk) in \"Aan\" en voeg de onbekende klant NIET toe.",
            "Kies een rustige, beleefde begroeting en duidelijke melding."
          ],
          "subConfig": {
            "missionTitle": "Meld je netjes ziek voor je ochtenddienst",
            "instruction": "Kies het snelste passende kanaal, wijs de juiste persoon toe en stel een beleefd bericht samen.",
            "incomingFrom": "Situatie 07:15 uur",
            "incomingMessage": "Je dienst bij Bakkerij Van Dijk start om 08:00 uur, maar je hebt koorts.",
            "correctChannel": "phone",
            "channelFeedback": "Een mail of appje wordt om 07:15 vaak te laat gelezen. Bij ziekmelden op dezelfde dag moet je bellen!",
            "showSubject": false,
            "recipients": [
              {
                "id": "sup",
                "name": "Mevrouw Van Dijk (Stagebegeleider)",
                "roleHint": "Moet direct weten dat je ziek bent",
                "initialRole": "none",
                "expectedRole": "to"
              },
              {
                "id": "klant",
                "name": "Klant uit adresboek",
                "roleHint": "Heeft hier niets mee te maken",
                "initialRole": "cc",
                "expectedRole": "none",
                "errorHint": "Voeg nooit een klant toe aan een persoonlijke ziekmelding!"
              }
            ],
            "messageSlots": [
              {
                "id": "greet",
                "label": "Begroeting",
                "initialOptionId": "bad",
                "correctOptionId": "good",
                "options": [
                  {
                    "id": "bad",
                    "text": "Yo, met mij."
                  },
                  {
                    "id": "good",
                    "text": "Goedemorgen mevrouw Van Dijk, u spreekt met mij (stagiair)."
                  }
                ]
              },
              {
                "id": "body",
                "label": "Kernbericht",
                "initialOptionId": "bad",
                "correctOptionId": "good",
                "options": [
                  {
                    "id": "bad",
                    "text": "Ik kom vandaag niet, zoek het maar uit."
                  },
                  {
                    "id": "good",
                    "text": "Ik heb helaas koorts en kan vandaag niet werken. Ik meld mij morgenochtend weer hoe het gaat."
                  }
                ]
              }
            ],
            "successSummary": "Netjes opgelost! Mevrouw Van Dijk weet direct waar ze aan toe is."
          }
        },
        {
          "title": "Ronde 2: Kernmissie — Stuur een nette e-mail over je stageverslag",
          "subEngine": "m05",
          "hints": [
            "Voor het opsturen van een verslag kies je \"Zakelijke e-mail\".",
            "Typ een duidelijk onderwerp waarin het woord \"stageverslag\" of \"verslag\" staat.",
            "Zet je docent in Aan en je stagebegeleider in CC, en kies een beleefde afsluiting."
          ],
          "subConfig": {
            "missionTitle": "Mail je stageverslag naar je docent",
            "instruction": "Kies zakelijke e-mail, zet ontvangers goed, vul het onderwerp in en kies nette formuleringen.",
            "incomingFrom": "Opdracht school",
            "incomingMessage": "Stuur je weekverslag naar je docent meneer Kaya. Je stagebegeleider mevrouw Van Dijk mag een kopie ter info ontvangen.",
            "correctChannel": "email",
            "requireSubjectKeywords": [
              "verslag",
              "stage"
            ],
            "subjectPlaceholder": "Bijv. Stageverslag week 2",
            "recipients": [
              {
                "id": "docent",
                "name": "Meneer Kaya (Docent)",
                "roleHint": "Hoofdontvanger van het verslag",
                "initialRole": "none",
                "expectedRole": "to"
              },
              {
                "id": "beg",
                "name": "Mevrouw Van Dijk (Stagebegeleider)",
                "roleHint": "Kopie ter informatie",
                "initialRole": "none",
                "expectedRole": "cc"
              }
            ],
            "messageSlots": [
              {
                "id": "aanhef",
                "label": "Aanhef",
                "initialOptionId": "bad",
                "correctOptionId": "good",
                "options": [
                  {
                    "id": "bad",
                    "text": "Heee docent,"
                  },
                  {
                    "id": "good",
                    "text": "Beste meneer Kaya,"
                  }
                ]
              },
              {
                "id": "slot",
                "label": "Afsluiting",
                "initialOptionId": "bad",
                "correctOptionId": "good",
                "options": [
                  {
                    "id": "bad",
                    "text": "Laterrr"
                  },
                  {
                    "id": "good",
                    "text": "In de bijlage vindt u mijn stageverslag. Met vriendelijke groet,"
                  }
                ]
              }
            ],
            "successSummary": "Prima zakelijke mail! Duidelijk onderwerp, goede ontvangers en nette toon."
          }
        },
        {
          "title": "Ronde 3: Verdieping — Veilig online profiel & DigiD-check",
          "subEngine": "m08",
          "hints": [
            "Zet \"Account op privé\" en \"Toestemming vragen vóór foto plaatsen\" AAN.",
            "Zet \"Locatie delen met iedereen\" en \"DigiD delen\" UIT.",
            "Kies bij het nep-smsje van \"MijnOverheid\" dat je zelf naar de officiële site gaat."
          ],
          "subConfig": {
            "missionTitle": "Bescherm je online profiel en digitale identiteit",
            "instruction": "Stel je telefoon en profiel veilig in en kies hoe je omgaat met een onbekend DigiD-bericht.",
            "toggles": [
              {
                "id": "priv",
                "label": "Socialmedia-profiel op Privé zetten",
                "detail": "Alleen mensen die je kent zien je foto’s.",
                "initialValue": false,
                "expectedValue": true
              },
              {
                "id": "loc",
                "label": "Live locatie delen met onbekenden",
                "detail": "Iedereen kan zien waar je bent.",
                "initialValue": true,
                "expectedValue": false
              },
              {
                "id": "foto",
                "label": "Eerst toestemming vragen voor foto van collega/klant",
                "detail": "Respectvol digitaal gedrag op stage.",
                "initialValue": false,
                "expectedValue": true
              }
            ],
            "classifications": [
              {
                "id": "digid",
                "title": "SMS: \"Je DigiD verloopt vandaag! Klik op digid-verlengen-nu.xyz\"",
                "scenario": "Je krijgt deze sms op je telefoon.",
                "expectedValue": "official",
                "options": [
                  {
                    "value": "click",
                    "label": "Direct op de link klikken en inloggen"
                  },
                  {
                    "value": "official",
                    "label": "Niet klikken; zelf digid.nl typen of vragen aan begeleider"
                  }
                ]
              }
            ],
            "successSummary": "Goed beveiligd! Je beschermt jezelf én je collega’s online."
          }
        }
      ]
    },
    "reflection": {
      "minutes": 15,
      "prompts": [
        "Wanneer bel je beter dan dat je een berichtje stuurt?",
        "Waar let je op bij het schrijven van een e-mail op stage?",
        "Welke privacy-instelling ga je op je eigen telefoon controleren?"
      ],
      "plenaryQuestions": [
        "Waarom is het belangrijk om eerst toestemming te vragen voor een foto op social media?",
        "Wat doe je als je twijfelt of een bericht van de overheid echt is?"
      ]
    }
  },
  "teacherGuide": {
    "timeline": [
      {
        "minutes": "0-15",
        "activity": "Rollenspel ziekmelden",
        "teacherRole": "Bespreken van verschillen tussen praten met vrienden en stage."
      },
      {
        "minutes": "15-30",
        "activity": "Uitleg e-mailopbouw & privacy",
        "teacherRole": "Toon Aan/CC en een voorbeeld van een echte DigiD-URL."
      },
      {
        "minutes": "30-75",
        "activity": "Praktische HTML-game (3 rondes)",
        "teacherRole": "Begeleid het invullen van de onderwerpregel en bespreek feedback."
      },
      {
        "minutes": "75-90",
        "activity": "Nabespreking & Lesbewijs",
        "teacherRole": "Korte klassikale terugblik en opslaan/wissen op gedeelde pc."
      }
    ],
    "preparation": [
      "Browser, werkt volledig offline."
    ],
    "discussionPrompts": [
      "Wat gebeurt er als je een klant per ongeluk in CC zet?"
    ],
    "differentiation": {
      "support": "Gebruik de voorleesknop en bespreek de aanhef samen.",
      "challenge": "Laat studenten zelf een korte reactie op een klacht van een klant opschrijven."
    },
    "solutionKey": [
      "Ronde 1: Telefoon, Mevrouw Van Dijk = Aan, Klant = Niet, beleefde begroeting & melding.",
      "Ronde 2: E-mail, Meneer Kaya = Aan, Mevrouw Van Dijk = CC, onderwerp met \"verslag\", nette aanhef/afsluiting.",
      "Ronde 3: Privé AAN, Locatie UIT, Toestemming AAN, niet op nep-DigiD link klikken."
    ],
    "commonMistakes": [
      "Vergeten de klant uit CC te halen in Ronde 1.",
      "Leeg onderwerp laten staan in Ronde 2."
    ],
    "rubric": {
      "beginner": "Kiest met hulp een gepaste begroeting en veilig kanaal.",
      "developing": "Stelt zelfstandig een nette e-mail en veilige profielinstellingen in.",
      "proficient": "Past kanaal, toon en privacy bewust aan op de stagecontext."
    }
  }
});
