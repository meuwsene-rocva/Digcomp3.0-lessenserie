/**
 * DigComp 3.0 MBO Lessenserie — n2-p2-w4 (Digitale Overheid & Profiel-Check)
 * Classic IIFE-free registration via window.DigComp.registerLesson() (offline/file:// compatible).
 */
window.DigComp.registerLesson({
  "id": "n2-p2-w4",
  "level": 2,
  "pillar": 2,
  "pillarAnchor": 2,
  "week": 4,
  "title": "Digitale Overheid & Profiel-Check",
  "subtitle": "Veilig een burgerportaal doorlopen en je online profiel en tracking beheren",
  "durationMinutes": 90,
  "competences": [
    "2.3",
    "2.6"
  ],
  "loIds": [
    "LO2.3.21",
    "LO2.6.16",
    "LO2.6.17",
    "LO2.6.18"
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
      "hookTitle": "Digitale overheid en online sporen bij je eerste bijbaan",
      "hookScenario": "Als 18-jarige mbo-student regel je zorgtoeslag en studiefinanciering digitaal via DigiD/DUO. Tegelijk solliciteer je op een leuke stageplek terwijl er nog oude openbare posts en onnodige tracking-cookies op je apparaat staan.",
      "starterQuestions": [
        "Wat mag een stagebedrijf wel en niet over jou terugvinden als ze je naam googelen?",
        "Hoe herken je een echte website van de Nederlandse overheid (.nl + DigiD)?"
      ],
      "learningGoals": [
        "Ik herken veilige digitale overheidsdiensten (MijnOverheid, DUO, Belastingdienst) en vermijd nepportalen.",
        "Ik beheer mijn digitale voetafdruk, cookiekeuzes en accountbeveiliging bewust.",
        "Ik ken mijn basisrechten als digitale burger (inzage, correctie en bezwaar)."
      ]
    },
    "instruction": {
      "minutes": 15,
      "demoTip": "Wijs studenten op het verschil tussen een echte overheidssite en commerciële \"hulpbureaus\" die geld vragen voor gratis toeslag-aanvragen.",
      "cheatSheet": [
        {
          "title": "Digitale overheid & profiel",
          "points": [
            "Regel toeslagen en DUO altijd rechtstreeks via .nl overheidssites (gratis!).",
            "Weiger onnodige advertentie- en trackingcookies.",
            "Check elk halfjaar je eigen openbare profielen en wachtwoordbeveiliging."
          ]
        }
      ]
    },
    "game": {
      "minutes": 50,
      "engine": "m08",
      "title": "Digitale Overheid & Profiel-Check",
      "introText": "Configureer je Digitale Overheid & Profiel-Check veilig in 3 rondes.",
      "stages": [
        {
          "title": "Ronde 1: Basis — Cookie-, profiel- & DigiD-instellingen",
          "hints": [
            "Zet DigiD SMS/app-controle en Privé-profiel AAN.",
            "Zet Advertentietracking en Wachtwoord delen met vrienden UIT."
          ],
          "missionTitle": "Stel je persoonlijke digitale identiteit veilig in",
          "instruction": "Zet veilige bescherming aan en schakel onveilige tracking- en deelopties uit.",
          "toggles": [
            {
              "id": "digid",
              "label": "DigiD-app met extra sms-/pincode-controle aanzetten",
              "initialValue": false,
              "expectedValue": true
            },
            {
              "id": "track",
              "label": "Trackingcookies van derden toestaan voor reclameprofiel",
              "initialValue": true,
              "expectedValue": false
            },
            {
              "id": "priv",
              "label": "Privéfoto’s op social media afschermen voor werkgevers",
              "initialValue": false,
              "expectedValue": true
            },
            {
              "id": "share",
              "label": "DigiD-inloggegevens delen met een vriend om iets in te vullen",
              "initialValue": true,
              "expectedValue": false
            }
          ]
        },
        {
          "title": "Ronde 2: Kernmissie — Echt overheidsportaal vs commercieel tussenbureau",
          "hints": [
            "Zorgtoeslag aanvragen bij Belastingdienst/Toeslagen is gratis — trap niet in een bureau dat €39 rekent.",
            "Bij een onjuiste registratie heb je recht op correctie via de officiële organisatie."
          ],
          "missionTitle": "Kies de juiste digitale burgerschapsroute",
          "instruction": "Beoordeel de 2 praktijksituaties rondom overheidsdiensten en jouw digitale rechten.",
          "classifications": [
            {
              "id": "toeslag",
              "title": "Zorgtoeslag aanvragen: advertentie \"ToeslagSnel.nl (€39 kosten)\" vs \"toeslagen.nl (gratis)\"",
              "scenario": "Je wilt je zorgtoeslag regelen.",
              "expectedValue": "official",
              "options": [
                {
                  "value": "bureau",
                  "label": "€39 betalen bij ToeslagSnel.nl omdat die bovenaan Google staat"
                },
                {
                  "value": "official",
                  "label": "Gratis en veilig zelf regelen via toeslagen.nl met DigiD"
                }
              ]
            },
            {
              "id": "fout",
              "title": "Een webshop bewaart een verkeerd oud adres en stuurt je nog steeds spam",
              "scenario": "Je gebruikt je digitale burgerrechten onder de AVG.",
              "expectedValue": "avg_right",
              "options": [
                {
                  "value": "nothing",
                  "label": "Je kunt niets doen, bedrijven mogen alles bewaren"
                },
                {
                  "value": "avg_right",
                  "label": "Gebruik je AVG-recht op uitschrijven, aanpassing of verwijdering van gegevens"
                }
              ]
            }
          ]
        },
        {
          "title": "Ronde 3: Verdieping — Online reputatie opschonen voor je sollicitatie",
          "hints": [
            "Zet zakelijk profiel professioneel aan en schakel tag-goedkeuring in.",
            "Kies bij een gênante foto van een vriend dat je netjes vraagt om verwijdering."
          ],
          "missionTitle": "Beheer je digitale voetafdruk vóór een stagegesprek",
          "instruction": "Pas de profielinstellingen aan en kies de juiste aanpak voor een ongewenste openbare foto.",
          "toggles": [
            {
              "id": "tag",
              "label": "Goedkeuring inschakelen voordat anderen jou mogen taggen in foto’s",
              "initialValue": false,
              "expectedValue": true
            },
            {
              "id": "public_cv",
              "label": "Volledig huisadres en geboortedatum openbaar op internet zetten",
              "initialValue": true,
              "expectedValue": false
            }
          ],
          "classifications": [
            {
              "id": "tagfoto",
              "title": "Een oude bekende plaatste zonder toestemming een gênante feestfoto met jouw naam erbij",
              "scenario": "Volgende week heb je een sollicitatiegesprek.",
              "expectedValue": "ask_remove",
              "options": [
                {
                  "value": "fight",
                  "label": "Boos terugschelden in de reacties onder de foto"
                },
                {
                  "value": "ask_remove",
                  "label": "Rustig privé vragen de foto/tag te verwijderen en zo nodig melden bij het platform"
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
        "Waarom betalen veel jongeren onnodig geld aan commerciële toeslag-websites?"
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
        "teacherRole": "Wijs studenten op het verschil tussen een echte overheidssite en commerciële \"hulpbureaus\" die geld vragen voor gratis toeslag-aanvragen."
      },
      {
        "minutes": "25-75",
        "activity": "Praktische HTML-game (Digitale Overheid & Profiel-Check)",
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
      "Hoe vind je snel en betrouwbaar de echte website van je gemeente of DUO?"
    ],
    "differentiation": {
      "support": "Bespreek voorbeelden van echte domeinen: rijksoverheid.nl, duo.nl, toeslagen.nl, mijnoverheid.nl.",
      "challenge": "Laat studenten opzoeken welke 4 AVG-rechten burgers hebben (inzage, rectificatie, verwijdering, bezwaar)."
    },
    "solutionKey": [
      "Ronde 1: DigiD+Privé AAN; Tracking+Delen UIT.",
      "Ronde 2: toeslagen.nl (gratis) + AVG-recht op aanpassing/verwijdering.",
      "Ronde 3: Tag-goedkeuring AAN, adres openbaar UIT, rustig privé vragen om verwijdering."
    ],
    "commonMistakes": [
      "Advertentie bovenaan zoekresultaten verwarren met de echte overheid."
    ],
    "rubric": {
      "beginner": "Herken basisrisico’s voor profiel en DigiD met hulp.",
      "developing": "Stelt privacy- en profielinstellingen veilig in en kiest officiële loketten.",
      "proficient": "Beheert digitale identiteit, voetafdruk en AVG-rechten zelfstandig en bewust."
    }
  }
});
