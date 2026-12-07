/**
 * DigComp 3.0 MBO Lessenserie — n3-p2-w4 (Rechten, Platformeconomie & Reputatie-Lab)
 * Classic IIFE-free registration via window.DigComp.registerLesson() (offline/file:// compatible).
 */
window.DigComp.registerLesson({
  "id": "n3-p2-w4",
  "level": 3,
  "pillar": 2,
  "pillarAnchor": 2,
  "week": 4,
  "title": "Rechten, Platformeconomie & Reputatie-Lab",
  "subtitle": "Platformalgoritmes beoordelen, professionele profielen cureren en digitale rechten uitleggen",
  "durationMinutes": 90,
  "competences": [
    "2.3",
    "2.6"
  ],
  "loIds": [
    "LO2.3.22",
    "LO2.3.27",
    "LO2.3.30",
    "LO2.6.23",
    "LO2.6.25",
    "LO2.6.26"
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
      "hookTitle": "Platformeconomie, algoritmisch werk & online reputatie (2.3 & 2.6)",
      "hookScenario": "Steeds meer vakspecialisten werken via digitale klusplatforms, beoordelingsapps of bouwen een professioneel LinkedIn-profiel op. Je onderzoekt welke rechten je hebt bij algoritmische beoordeling, hoe je zakelijke en privé-identiteit scheidt en hoe je omgaat met oneerlijke online recensies.",
      "starterQuestions": [
        "Wat is het risico als een bezorg- of klusplatform je werkrooster of beoordeling volledig door een algoritme laat bepalen?",
        "Hoe reageer je professioneel op een onterechte 1-sterrenreview over jouw bedrijf?"
      ],
      "learningGoals": [
        "Ik ken mijn digitale rechten bij online platforms, geautomatiseerde besluitvorming en AVG-inzage.",
        "Ik scheid zakelijke en persoonlijke digitale identiteiten bewust en bescherm mijn professionele reputatie.",
        "Ik participeer actief en veilig in digitale burger- en beroepsnetwerken."
      ]
    },
    "instruction": {
      "minutes": 15,
      "demoTip": "Koppel dit aan DigComp 3.0 (2.3 Burgerschap + 2.6 Digitale identiteit, incl. erratum LO2.6.27 \"digital identity management and protection\").",
      "cheatSheet": [
        {
          "title": "Rechten & Digitale Identiteit",
          "points": [
            "Bij belangrijke algoritmische beslissingen heb je recht op uitleg en menselijke herbeoordeling (AVG art. 22 / EU-regels).",
            "Houd zakelijke accounts en privé-accounts strikt gescheiden (eigen e-mail, MFA).",
            "Reageer op kritische reviews feitelijk, kort en nooit met klant-privégegevens."
          ]
        }
      ]
    },
    "game": {
      "minutes": 50,
      "engine": "m08",
      "title": "Rechten, Platformeconomie & Reputatie-Lab",
      "introText": "Configureer identiteitsbeheer en toets platformrechten in het Rechten, Platformeconomie & Reputatie-Lab!",
      "stages": [
        {
          "title": "Ronde 1: Basis — Zakelijke vs privé digitale identiteit beschermen",
          "hints": [
            "Scheid zakelijke en privé-accounts, schakel aanmeldmeldingen + MFA in, en zet wachtwoord-hergebruik UIT."
          ],
          "missionTitle": "Richt professioneel identiteitsbeheer (LO2.6.27) in",
          "instruction": "Activeer sterke identiteitsbescherming en schakel risicovolle gewoontes uit.",
          "toggles": [
            {
              "id": "sep",
              "label": "Zakelijk e-mailadres & profiel strikt scheiden van privé-accounts",
              "initialValue": false,
              "expectedValue": true
            },
            {
              "id": "alert",
              "label": "Meldingen ontvangen bij inloggen op een nieuw apparaat",
              "initialValue": false,
              "expectedValue": true
            },
            {
              "id": "reuse",
              "label": "Hetzelfde wachtwoord gebruiken voor werkportaal en privé-webshops",
              "initialValue": true,
              "expectedValue": false
            },
            {
              "id": "overshare",
              "label": "Foto van personeelspas met barcode op LinkedIn plaatsen",
              "initialValue": true,
              "expectedValue": false
            }
          ]
        },
        {
          "title": "Ronde 2: Kernmissie — Algoritmische platformbeslissing & AVG-rechten",
          "hints": [
            "Bij automatische schorsing door een klusplatform heb je recht op menselijke beoordeling en inzage.",
            "Op een onterechte Google-review reageer je rustig zonder privégegevens van de klant te noemen."
          ],
          "missionTitle": "Pas digitale burger- en werknemersrechten toe op 2 casussen",
          "instruction": "Beoordeel beide praktijksituaties rondom platformeconomie en reputatiemanagement.",
          "classifications": [
            {
              "id": "plat",
              "title": "Een klusplatform schorst je account automatisch na een foutieve GPS-meting",
              "scenario": "De chatbot zegt dat het algoritme definitief heeft besloten.",
              "expectedValue": "human_review",
              "options": [
                {
                  "value": "accept",
                  "label": "Niets doen; een algoritme mag altijd zonder uitleg schorsen"
                },
                {
                  "value": "human_review",
                  "label": "Vraag schriftelijk om uitleg, inzage in je gegevens en menselijke herbeoordeling"
                }
              ]
            },
            {
              "id": "rev",
              "title": "Een ontevreden klant plaatst een onterechte 1-sterrenreview op Google",
              "scenario": "Jij beantwoordt namens je werkgever de openbare review.",
              "expectedValue": "pro_reply",
              "options": [
                {
                  "value": "dox",
                  "label": "Zet de volledige naam, het adres en de betaalachterstand van de klant in de reactie"
                },
                {
                  "value": "pro_reply",
                  "label": "Reageer beleefd en feitelijk zonder persoonsgegevens en nodig uit voor persoonlijk contact"
                }
              ]
            }
          ]
        },
        {
          "title": "Ronde 3: Verdieping — Digitale participatie & identiteitsdiefstal beperken",
          "hints": [
            "Zet controle op datalekken en bewuste cookiekeuze AAN; zet automatische gezichtsherkenning voor advertenties UIT.",
            "Kies bij identiteitsmisbruik (nepaccount onder bedrijfsnaam) voor direct melden + bewijs opslaan + klanten waarschuwen."
          ],
          "missionTitle": "Reageer op een nepaccount dat jouw bedrijfsnaam misbruikt",
          "instruction": "Stel de preventieve instellingen in en kies het juiste responsplan.",
          "toggles": [
            {
              "id": "mon",
              "label": "Periodiek controleren of zakelijk e-mailadres in bekende datalekken voorkomt",
              "initialValue": false,
              "expectedValue": true
            },
            {
              "id": "bio",
              "label": "Toestaan dat extern platform profielfoto’s gebruikt voor commerciële AI-training",
              "initialValue": true,
              "expectedValue": false
            }
          ],
          "classifications": [
            {
              "id": "impersonate",
              "title": "Een oplichter maakt een nep-Instagram-account aan met het logo van jouw bedrijf",
              "scenario": "Het nepaccount stuurt volgers neppe winacties met betaallinks.",
              "expectedValue": "report_warn",
              "options": [
                {
                  "value": "ignore",
                  "label": "Negeren — klanten merken vanzelf wel dat het nep is"
                },
                {
                  "value": "report_warn",
                  "label": "Schermafbeeldingen als bewijs bewaren, rapporteren bij platform én klanten kort waarschuwen via officiële kanalen"
                }
              ]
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
        "Waarom mag je in een reactie op een 1-sterrenreview nooit persoonlijke gegevens van de klant noemen, zelfs als de klant liegt?"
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
        "teacherRole": "Koppel dit aan DigComp 3.0 (2.3 Burgerschap + 2.6 Digitale identiteit, incl. erratum LO2.6.27 \"digital identity management and protection\")."
      },
      {
        "minutes": "25-75",
        "activity": "Praktische HTML-game (Rechten, Platformeconomie & Reputatie-Lab)",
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
      "Hoe bouw je op MBO-3 niveau een sterk, geloofwaardig online beroepsprofiel op?"
    ],
    "differentiation": {
      "support": "Bespreek het voorbeeld van de personeelspas-foto op LinkedIn (hoe aanvallers barcodes/pasontwerp kopiëren).",
      "challenge": "Laat studenten een voorbeelduitspraak van 3 zinnen schrijven als professioneel antwoord op een 1-sterrenreview."
    },
    "solutionKey": [
      "Ronde 1: sep+alert AAN, reuse+overshare UIT.",
      "Ronde 2: human_review + pro_reply.",
      "Ronde 3: mon AAN, bio UIT, report_warn."
    ],
    "commonMistakes": [
      "Denken dat je op een review de volledige klantcasus mag uitleggen."
    ],
    "rubric": {
      "beginner": "Scheidt zakelijk en privé met aanwijzingen.",
      "developing": "Past identiteitsbescherming en platformrechten zelfstandig toe.",
      "proficient": "Beheert reputatie, digitale rechten en incidenten rondom identiteitsmisbruik professioneel."
    }
  }
});
