/**
 * DigComp 3.0 MBO Lessenserie — n2-p4-w2 (Privacy-Instellingen & AVG-Balie)
 * Classic IIFE-free registration via window.DigComp.registerLesson() (offline/file:// compatible).
 */
window.DigComp.registerLesson({
  "id": "n2-p4-w2",
  "level": 2,
  "pillar": 4,
  "pillarAnchor": 4,
  "week": 2,
  "title": "Privacy-Instellingen & AVG-Balie",
  "subtitle": "Cookies afwijzen, app-permissies beperken en klantgegevens veilig afschermen",
  "durationMinutes": 90,
  "competences": [
    "4.2"
  ],
  "loIds": [
    "LO4.2.03",
    "LO4.2.08",
    "LO4.2.17",
    "LO4.2.18",
    "LO4.2.20"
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
      "hookTitle": "Klantgegevens en app-rechten bij Schoonmaakbedrijf HelderWerk",
      "hookScenario": "Schoonmaakmedewerkers gebruiken een werk-app op de tablet voor sleutelcodes en klantadressen. Sommige instellingen staan te open en een medewerker wil een klantenlijst met telefoonnummers in een gratis AI-routeplanner plakken.",
      "starterQuestions": [
        "Welke gegevens uit een klantenlijst zijn persoonsgegevens volgens de AVG?",
        "Waarom mag je een sleutelcode en klantadres nooit zomaar in een openbare app of AI-tool plakken?"
      ],
      "learningGoals": [
        "Ik stel app-machtigingen en deelrechten zo spaarzaam mogelijk in.",
        "Ik herken en anonimiseer persoonsgegevens en toegangscodes voordat ik een lijst deel.",
        "Ik ken het risico van gevoelige bedrijfs- en klantdata in AI-trainingsdata."
      ]
    },
    "instruction": {
      "minutes": 15,
      "demoTip": "Leg het begrip \"dataminimalisatie\" uit: deel alleen wat nodig is voor de taak, niets extra.",
      "cheatSheet": [
        {
          "title": "Privacy & AVG op de werkvloer",
          "points": [
            "Sleutelcodes, adressen, 06-nummers en ziektemeldingen blijven strikt intern.",
            "Zet onnodige app-toegang (camera/contacten/AI-training) uit.",
            "Gebruik alleen goedgekeurde bedrijfsapps voor klantdata."
          ]
        }
      ]
    },
    "game": {
      "minutes": 50,
      "engine": "m06",
      "title": "Privacy-Instellingen & AVG-Balie",
      "introText": "Beveilig de klant- en medewerkersgegevens aan de Privacy-Instellingen & AVG-Balie van HelderWerk.",
      "stages": [
        {
          "title": "Ronde 1: Basis — Sleutel- en klantenlijst afschermen",
          "hints": [
            "Zet de deellink op Alleen uitgenodigd.",
            "De objectleider mag bewerken, de invalkracht alleen bekijken, en de oud-stagiair krijgt Geen toegang."
          ],
          "missionTitle": "Beperk de toegang tot de sleutellijst",
          "instruction": "Stel de deellink en toegangsrechten minimaal in.",
          "initialLinkPolicy": "public_edit",
          "expectedLinkPolicy": "restricted",
          "users": [
            {
              "id": "ol",
              "name": "Objectleider",
              "role": "Beheert de planning",
              "initialPerm": "edit",
              "expectedPerm": "edit"
            },
            {
              "id": "inv",
              "name": "Invalkracht",
              "role": "Moet alleen tijden kunnen zien",
              "initialPerm": "edit",
              "expectedPerm": "view"
            },
            {
              "id": "oud",
              "name": "Oud-stagiair",
              "role": "Stage afgelopen",
              "initialPerm": "view",
              "expectedPerm": "none"
            }
          ]
        },
        {
          "title": "Ronde 2: Kernmissie — Routeplan anonimiseren voor een AI-tool / externe planner",
          "hints": [
            "Zwartlak de alarmcode, het privé-06-nummer van de beheerder en de ziekmelding-reden.",
            "Laat de postcode/wijk en schoonmaaktijd zichtbaar voor de routeplanning!"
          ],
          "missionTitle": "Maak de werkbon AVG-veilig vóór route-optimalisatie",
          "instruction": "Zet de externe planner op Alleen bekijken en zwartlak alle 3 vertrouwelijke gegevens.",
          "initialLinkPolicy": "org_view",
          "expectedLinkPolicy": "restricted",
          "users": [
            {
              "id": "ext",
              "name": "Externe route-assistent",
              "role": "Optimaliseert reistijden op postcode",
              "initialPerm": "edit",
              "expectedPerm": "view"
            }
          ],
          "documentTitle": "Werkbon Dinsdagochtend",
          "documentSegments": [
            {
              "text": "Object: "
            },
            {
              "segId": "loc",
              "text": "Wijk Centrum-Oost (08:00–10:00, 2 uur)",
              "mustRedact": false
            },
            {
              "text": ". Alarmcode pand: "
            },
            {
              "segId": "code",
              "text": "Pincode #4829*",
              "mustRedact": true
            },
            {
              "text": ". Privénummer sleutelhouder: "
            },
            {
              "segId": "tel",
              "text": "06-77889900",
              "mustRedact": true
            },
            {
              "text": ". Vervanging wegens: "
            },
            {
              "segId": "ziek",
              "text": "rugoperatie van medewerker Karim",
              "mustRedact": true
            },
            {
              "text": "."
            }
          ]
        },
        {
          "title": "Ronde 3: Verdieping — Ziekteverzuimlijst op de werkvloer",
          "hints": [
            "Alleen HR mag bewerken; teamleden krijgen Geen toegang tot een medische lijst!",
            "Zwartlak de medische reden en het BSN, maar laat het rooster-tijdvak zichtbaar."
          ],
          "missionTitle": "Bescherm bijzondere persoonsgegevens van collega’s",
          "instruction": "Stel de toegangsmatrix streng in en anonimiseer medische gegevens en BSN.",
          "initialLinkPolicy": "public_view",
          "expectedLinkPolicy": "restricted",
          "users": [
            {
              "id": "hr",
              "name": "HR-medewerker",
              "role": "Verwerkt verzuimregistratie",
              "initialPerm": "admin",
              "expectedPerm": "edit"
            },
            {
              "id": "team",
              "name": "Overige schoonmaakteam",
              "role": "Mogen geen medische gegevens zien",
              "initialPerm": "view",
              "expectedPerm": "none"
            }
          ],
          "documentTitle": "Roosteraanpassing Week 16",
          "documentSegments": [
            {
              "text": "Open dienst: "
            },
            {
              "segId": "dienst",
              "text": "Woensdag 13:00–17:00, pand Rivierkade",
              "mustRedact": false
            },
            {
              "text": ". Reden uitval: "
            },
            {
              "segId": "med",
              "text": "burn-out en medicatiegebruik",
              "mustRedact": true
            },
            {
              "text": " (personeels-BSN: "
            },
            {
              "segId": "bsn",
              "text": "312456789",
              "mustRedact": true
            },
            {
              "text": ")."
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
        "Waarom mag een collega wel weten dat een dienst openstaat, maar niet wat de medische oorzaak is?"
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
        "teacherRole": "Leg het begrip \"dataminimalisatie\" uit: deel alleen wat nodig is voor de taak, niets extra."
      },
      {
        "minutes": "25-75",
        "activity": "Praktische HTML-game (Privacy-Instellingen & AVG-Balie)",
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
      "Wat zijn risico’s als je klantdata gebruikt in een gratis AI-app zonder zakelijke licentie?"
    ],
    "differentiation": {
      "support": "Bespreek samen de 3 categorieën: beveiligingscode, privécontact en medisch.",
      "challenge": "Laat studenten bedenken hoe ze de routeplanner wél veilig met alleen postcodes kunnen voeden."
    },
    "solutionKey": [
      "Ronde 1: restricted, ol=edit, inv=view, oud=none.",
      "Ronde 2: restricted, ext=view, zwartlak alarmcode/06/rugoperatie.",
      "Ronde 3: restricted, hr=edit, team=none, zwartlak burn-out & BSN."
    ],
    "commonMistakes": [
      "De open diensttijd ook zwartlakken."
    ],
    "rubric": {
      "beginner": "Anonimiseert BSN en telefoonnummers met hulp.",
      "developing": "Stelt minimale rechten in en beschermt klant- en collega-privacy.",
      "proficient": "Past AVG-dataminimalisatie en AI-privacyregels zelfstandig en nauwkeurig toe."
    }
  }
});
