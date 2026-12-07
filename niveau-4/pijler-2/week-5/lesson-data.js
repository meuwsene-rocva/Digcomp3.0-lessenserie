/**
 * DigComp 3.0 MBO Lessenserie — n4-p2-w5 (Crisis- & Veranderproject Middenkader)
 * Classic IIFE-free registration via window.DigComp.registerLesson() (offline/file:// compatible).
 */
window.DigComp.registerLesson({
  "id": "n4-p2-w5",
  "level": 4,
  "pillar": 2,
  "pillarAnchor": 2,
  "week": 5,
  "title": "Crisis- & Veranderproject Middenkader",
  "subtitle": "Klantportal met AI-assistent uitrollen: team leiden, AI Act toetsen en reputatie bewaken",
  "durationMinutes": 90,
  "competences": [
    "2.1",
    "2.2",
    "2.3",
    "2.4",
    "2.5",
    "2.6"
  ],
  "loIds": [
    "LO2.1.29",
    "LO2.2.20",
    "LO2.3.34",
    "LO2.4.22",
    "LO2.5.20",
    "LO2.6.29"
  ],
  "ksaTags": [
    "Kennis",
    "Vaardigheid",
    "Houding"
  ],
  "aiFocus": "AI-Expliciet",
  "mboLinks": [
    "Keuzedeel K0023",
    "Middenkader / Specialist MBO-4"
  ],
  "phases": {
    "intro": {
      "minutes": 10,
      "hookTitle": "Capstone Pijler 2 (N4): Crisis- & Veranderproject Middenkader",
      "hookScenario": "Als middenkader-projectleider combineer je alle Pijler-2 competenties bij een landelijke systeemovergang met onverwachte weerstand en een mogelijk privacy- & AI-compliancedilemma: stakeholderregie (M05), need-to-know crisisdeling (M06) en EU AI Act-toetsing (M08).",
      "starterQuestions": [
        "Waarom mislukken digitale veranderprojecten vaker op communicatie en vertrouwen dan op techniek?",
        "Hoe combineer je snelheid tijdens een crisis met naleving van AVG en EU AI Act?"
      ],
      "learningGoals": [
        "Ik combineer stakeholdercommunicatie, need-to-know informatiebeveiliging en EU AI Act-governance in één veranderproject.",
        "Ik voorkom zowel reputatieschade als juridische overtredingen onder tijdsdruk.",
        "Ik rond Pijler 2 op MBO Niveau 4 integraal af."
      ]
    },
    "instruction": {
      "minutes": 15,
      "demoTip": "Capstone N4-P2 koppelt M05 (Stakeholderregie) → M06 (Need-to-know deling) → M08 (EU AI Act-toets).",
      "cheatSheet": [
        {
          "title": "Veranderproject Checklist (N4-P2)",
          "points": [
            "1. Helder, empathisch en AVG-veilig communiceren.",
            "2. Incidentdata strikt need-to-know en blameless delen.",
            "3. Verboden AI-toepassingen blokkeren vóór inkoop/uitrol."
          ]
        }
      ]
    },
    "game": {
      "minutes": 50,
      "engine": "capstone",
      "title": "Crisis- & Veranderproject Middenkader",
      "introText": "Leid het Crisis- & Veranderproject Middenkader in 3 geïntegreerde rondes!",
      "stages": [
        {
          "title": "Ronde 1: Basis — Ondernemingsraad & teams transparant informeren (M05)",
          "subEngine": "m05",
          "hints": [
            "Kies Zakelijke e-mail, zet de OR in Aan, Directie in CC en externe concurrent/pers op Niet; vul een onderwerp met \"veranderplan\" of \"overgang\"."
          ],
          "subConfig": {
            "missionTitle": "Informeer de Ondernemingsraad proactief over het nieuwe digitale werkportaal",
            "instruction": "Stel kanaal, ontvangers, onderwerp en respectvolle, participatieve toon in.",
            "incomingFrom": "Ondernemingsraad (OR)",
            "incomingMessage": "Medewerkers maken zich zorgen over werkdruk en monitoring bij het nieuwe portaal.",
            "correctChannel": "email",
            "requireSubjectKeywords": [
              "veranderplan",
              "portaal",
              "overleg",
              "or"
            ],
            "recipients": [
              {
                "id": "or",
                "name": "Ondernemingsraad (OR)",
                "initialRole": "none",
                "expectedRole": "to"
              },
              {
                "id": "dir",
                "name": "Directie",
                "initialRole": "none",
                "expectedRole": "cc"
              },
              {
                "id": "pers",
                "name": "Externe pers",
                "initialRole": "cc",
                "expectedRole": "none"
              }
            ],
            "messageSlots": [
              {
                "id": "m1",
                "label": "Transparantie & medezeggenschap",
                "initialOptionId": "bad",
                "correctOptionId": "ok",
                "options": [
                  {
                    "id": "bad",
                    "text": "Het besluit staat vast, medewerkers moeten gewoon meewerken."
                  },
                  {
                    "id": "ok",
                    "text": "Dank voor het delen van de zorgen. Wij nodigen de OR uit om samen de privacy- en werkdrukwaarborgen vast te leggen vóór livegang."
                  }
                ]
              }
            ]
          }
        },
        {
          "title": "Ronde 2: Kernmissie — Medewerkersenquête AVG-veilig delen (M06)",
          "subEngine": "m06",
          "hints": [
            "Link=restricted, OR-voorzitter=Bekijken, zwartlak de naam en afdeling van de individuele respondent (laat het totale draagvlakpercentage zichtbaar!)."
          ],
          "subConfig": {
            "missionTitle": "Deel onderzoeksresultaten met de OR met behoud van anonimiteit",
            "instruction": "Beperk rechten en anonimiseer de herleidbare medewerkersgegevens.",
            "initialLinkPolicy": "public_view",
            "expectedLinkPolicy": "restricted",
            "users": [
              {
                "id": "orv",
                "name": "OR-Voorzitter",
                "role": "Leest geanonimiseerde uitkomsten",
                "initialPerm": "edit",
                "expectedPerm": "view"
              }
            ],
            "documentTitle": "Resultaten Draagvlakmeting Portal",
            "documentSegments": [
              {
                "text": "Uitkomst: "
              },
              {
                "segId": "ok",
                "text": "74% vraagt om 2 uur extra oefentijd vóór livegang",
                "mustRedact": false
              },
              {
                "text": ". Open reactie van: "
              },
              {
                "segId": "id",
                "text": "M. de Jong (enige baliemedewerker vestiging Assen, personeelsnr 8821)",
                "mustRedact": true
              },
              {
                "text": "."
              }
            ]
          }
        },
        {
          "title": "Ronde 3: Verdieping — AI-productiviteitsmodule toetsen op EU AI Act (M08)",
          "subEngine": "m08",
          "hints": [
            "Zet AI-geletterdheid en transparantie AAN, en classificeer de voorgestelde emotie-/stress-tracker als Verboden AI-praktijk (Art. 5)!"
          ],
          "subConfig": {
            "missionTitle": "Blokkeer verboden werknemersmonitoring in het nieuwe portaal",
            "instruction": "Activeer de vereiste EU AI Act-waarborgen en beoordeel de extra module van de softwareleverancier.",
            "toggles": [
              {
                "id": "tr",
                "label": "Verplichte AI-geletterdheidstraining (Art. 4) opnemen in uitrolplan",
                "initialValue": false,
                "expectedValue": true
              },
              {
                "id": "trans",
                "label": "Volledige transparantie over welke functies wel/geen AI gebruiken",
                "initialValue": false,
                "expectedValue": true
              }
            ],
            "classifications": [
              {
                "id": "emo",
                "title": "Leverancier biedt gratis add-on: \"Automatische stress- & emotiescore via webcam tijdens werk\"",
                "scenario": "Moet deze add-on aan of uit blijven?",
                "expectedValue": "prohibited",
                "options": [
                  {
                    "value": "enable",
                    "label": "Aanzetten — handig voor teamleiders"
                  },
                  {
                    "value": "prohibited",
                    "label": "Direct weigeren: verboden emotieherkenning op de werkplek (EU AI Act Art. 5)!"
                  }
                ]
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
        "Waarom is het schrappen van de webcam-emotiescore niet alleen juridisch verplicht, maar ook essentieel voor vertrouwen in het veranderproject?"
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
        "teacherRole": "Capstone N4-P2 koppelt M05 (Stakeholderregie) → M06 (Need-to-know deling) → M08 (EU AI Act-toets)."
      },
      {
        "minutes": "25-75",
        "activity": "Praktische HTML-game (Crisis- & Veranderproject Middenkader)",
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
      "Hoe kun je indirecte herleidbaarheid (\"enige baliemedewerker in Assen\") herkennen in een enquête?"
    ],
    "differentiation": {
      "support": "Bespreek indirecte herleidbaarheid kort in Ronde 2.",
      "challenge": "Laat studenten een korte 3-puntspitch schrijven om de directie te overtuigen extra oefentijd te reserveren."
    },
    "solutionKey": [
      "Ronde 1: Email, OR=Aan, Directie=CC, Pers=Niet, participatieve toon.",
      "Ronde 2: restricted, OR=view, zwartlak M. de Jong/Assen/8821.",
      "Ronde 3: tr+trans AAN, emo=prohibited."
    ],
    "commonMistakes": [
      "Vergeten dat ook functie + kleine vestiging indirect herleidbaar is."
    ],
    "rubric": {
      "beginner": "Voert de 3 delen uit met aanwijzingen.",
      "developing": "Regisseert communicatie, anonimiteit en EU AI Act-compliance zelfstandig.",
      "proficient": "Leidt digitale veranderprojecten strategisch, transparant en juridisch waterdicht."
    }
  }
});
