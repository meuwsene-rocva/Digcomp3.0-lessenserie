/**
 * DigComp 3.0 MBO Lessenserie — n4-p5-w4 (L&D-Coördinator Digitale Vaardigheden)
 * Classic IIFE-free registration via window.DigComp.registerLesson() (offline/file:// compatible).
 */
window.DigComp.registerLesson({
  "id": "n4-p5-w4",
  "level": 4,
  "pillar": 5,
  "pillarAnchor": 5,
  "week": 4,
  "title": "L&D-Coördinator Digitale Vaardigheden",
  "subtitle": "Team-competentiegaps analyseren, micro-training ontwerpen en collega’s mentoren",
  "durationMinutes": 90,
  "competences": [
    "5.4"
  ],
  "loIds": [
    "LO5.4.13",
    "LO5.4.14",
    "LO5.4.16",
    "LO5.4.17"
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
      "hookTitle": "L&D-Coördinator Digitale Vaardigheden (EU AI Act Art. 4 & DigComp 3.0)",
      "hookScenario": "Als L&D-coördinator / middenkader-teamleider stel je het jaarlijkse leer- en ontwikkelplan digitale & AI-vaardigheden op voor 60 medewerkers (verplicht onder EU AI Act Art. 4 én verankerd in DigComp 3.0 competentie 5.4), afgestemd op functiegroepen en meetbare impact.",
      "starterQuestions": [
        "Waarom volstaat één algemene e-learning van 30 minuten per jaar niet om aan EU AI Act Art. 4 (AI-geletterdheid) én echte werkvloer-vaardigheid te voldoen?",
        "Hoe stem je een leerprogramma af op de verschillende startniveaus binnen één organisatie (van Entree/MBO-2 tot specialist)?"
      ],
      "learningGoals": [
        "Ik vertaal organisatiedoelen en DigComp 3.0-vaardigheidsscans naar een gedifferentieerd L&D-plan per rol.",
        "Ik geef concreet invulling aan de EU AI Act Art. 4 AI-geletterdheidsplicht en doorlopend informeel werkplekleren.",
        "Ik evalueer leereffect op praktijkgedrag in plaats van alleen \"vinkjes zetten\"."
      ]
    },
    "instruction": {
      "minutes": 15,
      "demoTip": "Koppel DigComp 3.0 (5.4 — LO5.4.13 \"problem-solving capabilities\") aan rol-specifiek opleiden: balie, administratie, IT en management hebben verschillende leerbehoeften.",
      "cheatSheet": [
        {
          "title": "L&D-Coördinatie DigComp 3.0 (MBO-4)",
          "points": [
            "Start met een veilige, blameless nulmeting per functiegroep.",
            "Combineer praktijkgerichte simulaties/games met peer-coaching op de werkvloer (70-20-10).",
            "Borg EU AI Act Art. 4: rol-specifieke AI-geletterdheid (kansen, risico’s, AVG, menselijk toezicht)."
          ]
        }
      ]
    },
    "game": {
      "minutes": 50,
      "engine": "m16",
      "title": "L&D-Coördinator Digitale Vaardigheden",
      "introText": "Ontwerp het bedrijfsbrede opleidings- en ontwikkelbeleid als L&D-Coördinator Digitale Vaardigheden!",
      "stages": [
        {
          "title": "Ronde 1: Basis — Organisatie-vaardigheidsscan omzetten in rolgericht L&D-plan",
          "hints": [
            "Kijk naar de grootste kloven in de organisatie-scan (AI-risico/AVG 32% en Accessibility/WCAG 41%).",
            "Selecteer de 3 rolgerichte, actieve leerinterventies en zet \"Één verplichte 90-pagina PDF mailen\" UIT."
          ],
          "mode": "compass",
          "missionTitle": "Ontwerp het Q3/Q4-leerplan op basis van de organisatie-nulmeting",
          "instruction": "Analyseer de vaardigheidsbalken en activeer de 3 effectieve L&D-interventies.",
          "personaText": "Nulmeting 60 medewerkers: dagelijkse kantoortools scoren goed (82%), maar AI-geletterdheid/AVG (32%) en toegankelijkheid (41%) blijven ver achter.",
          "skillBars": [
            {
              "label": "Basis kantoortools & communicatie",
              "score": 82
            },
            {
              "label": "Toegankelijke content (WCAG)",
              "score": 41
            },
            {
              "label": "AI-geletterdheid & AVG (EU AI Act Art. 4)",
              "score": 32
            }
          ],
          "tools": [
            {
              "id": "d1",
              "label": "Rolgerichte praktijk-simulaties (korte HTML-games per functiegroep: balie, staf, management)",
              "expectedEnabled": true
            },
            {
              "id": "d2",
              "label": "Netwerk van \"Digitale Ambassadeurs\" (1 peer-coach per afdeling met 2 uur/week tijd)",
              "expectedEnabled": true
            },
            {
              "id": "d3",
              "label": "Gerichte EU AI Act Art. 4 module over AVG-grenzen, bias & menselijk toezicht",
              "expectedEnabled": true
            },
            {
              "id": "d4",
              "label": "Eén 90-pagina juridische PDF rondmailen met verzoek \"graag voor vrijdag afvinken\"",
              "initialEnabled": true,
              "expectedEnabled": false
            }
          ]
        },
        {
          "title": "Ronde 2: Kernmissie — Inclusief leren op alle MBO-niveaus binnen één bedrijf",
          "hints": [
            "Activeer verschillende taalniveaus/voorleesopties (A2–B2), oefentijd onder werktijd en psychologische veiligheid; zet \"Alleen verplichte avondstudie in eigen tijd\" UIT."
          ],
          "mode": "compass",
          "missionTitle": "Maak het leerbeleid toegankelijk voor medewerkers van Niveau 1 t/m 4",
          "instruction": "Kies de voorwaarden waardoor álle medewerkers met vertrouwen meedoen.",
          "personaText": "Binnen het bedrijf werken magazijnmedewerkers (Niveau 1/2), vakspecialisten (Niveau 3) en beleidsmedewerkers (Niveau 4) samen.",
          "skillBars": [
            {
              "label": "Deelname staf & kantoor",
              "score": 84
            },
            {
              "label": "Deelname werkvloer & logistiek",
              "score": 28
            }
          ],
          "tools": [
            {
              "id": "i1",
              "label": "Oefenen onder werktijd in korte blokken (20–30 min) met werkplek-relevante praktijkcases",
              "expectedEnabled": true
            },
            {
              "id": "i2",
              "label": "Leermateriaal op passend niveau aanbieden (heldere taal, visuele spiekkaarten, voorleesoptie)",
              "expectedEnabled": true
            },
            {
              "id": "i3",
              "label": "Veilige leercultuur waarin fouten in de oefensimulatie besproken worden zonder afrekenen",
              "expectedEnabled": true
            },
            {
              "id": "i4",
              "label": "Medewerkers verplichten om in eigen avonduren zonder begeleiding een Engelstalige toets te halen",
              "initialEnabled": true,
              "expectedEnabled": false
            }
          ]
        },
        {
          "title": "Ronde 3: Verdieping — Impact meten & DigComp 3.0 verankeren in HR-cyclus",
          "hints": [
            "Activeer praktijkmeting (daling phishing-klikken & datalekken, kwaliteit werkstukken), jaarlijkse herijking op nieuwe AI-trends en opname in onboarding; zet \"Alleen tellen wie ingelogd is\" UIT."
          ],
          "mode": "compass",
          "missionTitle": "Borg meetbare leereffecten en continue doorontwikkeling",
          "instruction": "Selecteer de juiste evaluatie- en borgingsmaatregelen.",
          "personaText": "De directie vraagt na 6 maanden: \"Heeft het opleidingsprogramma nu echt geleid tot veiliger, slimmer en prettiger werken?\"",
          "skillBars": [
            {
              "label": "Voltooiing cursussen (vinkjes)",
              "score": 91
            },
            {
              "label": "Aantoonbare gedragsverbetering werkvloer",
              "score": 46
            }
          ],
          "tools": [
            {
              "id": "e1",
              "label": "Meet echte praktijkindicatoren (sneller melden phishing, minder AVG-fouten, toegankelijkere documenten)",
              "expectedEnabled": true
            },
            {
              "id": "e2",
              "label": "Veranker DigComp 3.0-basis en AI-spelregels vast in de onboarding van elke nieuwe medewerker",
              "expectedEnabled": true
            },
            {
              "id": "e3",
              "label": "Herijk het aanbod elk halfjaar op basis van nieuwe technologie, wetgeving en teamfeedback",
              "expectedEnabled": true
            },
            {
              "id": "e4",
              "label": "Sturen uitsluitend op \"aantal uitgedeelde klik-vinkjes\" zonder naar de werkvloer te kijken",
              "initialEnabled": true,
              "expectedEnabled": false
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
        "Waarom is het aanwijzen van \"Digitale Ambassadeurs\" met echte uren op de werkvloer zo effectief?"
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
        "teacherRole": "Koppel DigComp 3.0 (5.4 — LO5.4.13 \"problem-solving capabilities\") aan rol-specifiek opleiden: balie, administratie, IT en management hebben verschillende leerbehoeften."
      },
      {
        "minutes": "25-75",
        "activity": "Praktische HTML-game (L&D-Coördinator Digitale Vaardigheden)",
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
      "Hoe kun jij zelf als MBO-4 afgestudeerde bijdragen aan de digitale weerbaarheid van jouw toekomstige team?"
    ],
    "differentiation": {
      "support": "Bespreek het 70-20-10 leermodel (70% werkplek, 20% van collega’s, 10% formele training).",
      "challenge": "Laat studenten een 1-kwartaal L&D-kalender ontwerpen voor een organisatie met 50 medewerkers."
    },
    "solutionKey": [
      "Ronde 1: d1+d2+d3 AAN, d4 UIT.",
      "Ronde 2: i1+i2+i3 AAN, i4 UIT.",
      "Ronde 3: e1+e2+e3 AAN, e4 UIT."
    ],
    "commonMistakes": [
      "De 90-pagina PDF of pure klik-vinkjes aan laten staan."
    ],
    "rubric": {
      "beginner": "Kiest losse trainingsvormen met hulp.",
      "developing": "Ontwerpt een rolgericht, inclusief L&D-plan conform EU AI Act Art. 4.",
      "proficient": "Verankert continu, meetbaar en inclusief digitaal leren strategisch in de organisatie."
    }
  }
});
