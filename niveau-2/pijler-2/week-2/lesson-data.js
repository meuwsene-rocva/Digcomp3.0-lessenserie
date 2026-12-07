/**
 * DigComp 3.0 MBO Lessenserie — n2-p2-w2 (Deel-Rechten Balie)
 * Classic IIFE-free registration via window.DigComp.registerLesson() (offline/file:// compatible).
 */
window.DigComp.registerLesson({
  "id": "n2-p2-w2",
  "level": 2,
  "pillar": 2,
  "pillarAnchor": 2,
  "week": 2,
  "title": "Deel-Rechten Balie",
  "subtitle": "Bestandsrechten instellen, gevoelige info weglakken en nepberichten melden",
  "durationMinutes": 90,
  "competences": [
    "2.2"
  ],
  "loIds": [
    "LO2.2.11",
    "LO2.2.12",
    "LO2.2.13"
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
      "hookTitle": "Gedeelde cloudmap bij Kinderopvang De Zonnestraal",
      "hookScenario": "Een stagiair deelde de groepslijst per ongeluk met \"Iedereen met de link mag bewerken\". Ook staan in een overdrachtsdocument het BSN en telefoonnummer van een ouder nog zichtbaar voordat het naar een externe fotograaf gaat.",
      "starterQuestions": [
        "Waarom geef je niet iedereen automatisch \"Bewerken\"-rechten in een gedeeld bestand?",
        "Welke gegevens van kinderen of ouders mogen nooit zomaar naar buiten?"
      ],
      "learningGoals": [
        "Ik stel per persoon en rol de minimale noodzakelijke rechten in (least privilege).",
        "Ik zet openbare deellinks terug naar alleen uitgenodigde personen.",
        "Ik herken en anonimiseer persoonsgegevens (BSN, privételefoon, medisch) vóór het delen."
      ]
    },
    "instruction": {
      "minutes": 15,
      "demoTip": "Laat zien hoe je in de AVG-redactor met één klik gevoelige gegevens zwartlakt en operationele gegevens laat staan.",
      "cheatSheet": [
        {
          "title": "Veilig delen in 3 regels",
          "points": [
            "Geef nooit meer rechten dan nodig (Bekijken < Reageren < Bewerken < Beheerder).",
            "Zet publieke bewerklinks altijd uit.",
            "Zwartlak BSN, medische info, IBAN en privénummers voordat je extern deelt."
          ]
        }
      ]
    },
    "game": {
      "minutes": 50,
      "engine": "m06",
      "title": "Deel-Rechten Balie",
      "introText": "Werk achter de Deel-Rechten Balie van Kinderopvang De Zonnestraal in 3 praktische rondes.",
      "stages": [
        {
          "title": "Ronde 1: Basis — Openbare deellink dichten & rechten instellen",
          "hints": [
            "Zet de algemene deellink op \"Uit / Alleen expliciet uitgenodigde personen\".",
            "De vaste pedagogisch medewerker mag bewerken, de stagiair alleen bekijken, en de oud-collega krijgt Geen toegang."
          ],
          "missionTitle": "Beveilig de gedeelde groepsmap",
          "instruction": "Stel de deellink en toegangsrechten voor de 3 personen veilig in.",
          "initialLinkPolicy": "public_edit",
          "expectedLinkPolicy": "restricted",
          "users": [
            {
              "id": "u1",
              "name": "Nadia (Vaste medewerker)",
              "role": "Houdt de dagplanning bij",
              "initialPerm": "edit",
              "expectedPerm": "edit"
            },
            {
              "id": "u2",
              "name": "Stagiair week 1",
              "role": "Hoeft het rooster alleen te lezen",
              "initialPerm": "admin",
              "expectedPerm": "view"
            },
            {
              "id": "u3",
              "name": "Oud-collega (uit dienst)",
              "role": "Werkt niet meer bij De Zonnestraal",
              "initialPerm": "edit",
              "expectedPerm": "none"
            }
          ]
        },
        {
          "title": "Ronde 2: Kernmissie — Persoonsgegevens zwartlakken vóór extern delen",
          "hints": [
            "Klik op het BSN, de allergie/medische noot en het privé-06-nummer om ze te anonimiseren.",
            "Laat de naam van de groep (\"Groep Vlinders\") en de datum zichtbaar — die heeft de fotograaf wél nodig!"
          ],
          "missionTitle": "Maak de fotodag-planning AVG-proof voor de externe fotograaf",
          "instruction": "Beperk de rechten van de fotograaf tot Alleen bekijken en zwartlak de 3 gevoelige persoonsgegevens in het document.",
          "initialLinkPolicy": "public_view",
          "expectedLinkPolicy": "restricted",
          "users": [
            {
              "id": "fot",
              "name": "Studio Klik (Externe fotograaf)",
              "role": "Mag alleen planning inzien",
              "initialPerm": "edit",
              "expectedPerm": "view"
            }
          ],
          "documentTitle": "Planning Fotodag — Concept voor Studio Klik",
          "documentSegments": [
            {
              "text": "Locatie: "
            },
            {
              "segId": "grp",
              "text": "Groep Vlinders — 14 mei 2026",
              "mustRedact": false
            },
            {
              "text": ". Oudercontact voor nood: "
            },
            {
              "segId": "tel",
              "text": "06-44332211 (privé moeder)",
              "mustRedact": true
            },
            {
              "text": ". Administratienummer kind: "
            },
            {
              "segId": "bsn",
              "text": "BSN 198765432",
              "mustRedact": true
            },
            {
              "text": ". Let op gezondheid: "
            },
            {
              "segId": "med",
              "text": "ernstige pinda-allergie + EpiPen",
              "mustRedact": true
            },
            {
              "text": "."
            }
          ]
        },
        {
          "title": "Ronde 3: Verdieping — Samenwerken met een externe diëtist",
          "hints": [
            "De diëtist mag alleen reageren (opmerkingen plaatsen) op het weekmenu; de leidinggevende mag beheren.",
            "Zwartlak het IBAN-rekeningnummer en het huisadres, maar laat het allergievrije lunchmenu zichtbaar."
          ],
          "missionTitle": "Stel rechten en redactie in voor het nieuwe voedingsplan",
          "instruction": "Configureer de juiste rechten en anonimiseer alle niet-noodzakelijke persoonsgegevens.",
          "initialLinkPolicy": "public_edit",
          "expectedLinkPolicy": "restricted",
          "users": [
            {
              "id": "diet",
              "name": "Diëtist (Extern adviseur)",
              "role": "Geeft feedback via opmerkingen",
              "initialPerm": "admin",
              "expectedPerm": "comment"
            },
            {
              "id": "mgr",
              "name": "Locatiemanager",
              "role": "Eindverantwoordelijk beheerder",
              "initialPerm": "view",
              "expectedPerm": "admin"
            }
          ],
          "documentTitle": "Concept Voedingsplan & Factuurreferentie",
          "documentSegments": [
            {
              "text": "Menuvoorstel: "
            },
            {
              "segId": "menu",
              "text": "Volkorenbrood, fruit en water op maandag t/m vrijdag",
              "mustRedact": false
            },
            {
              "text": ". Factuurgegevens ouder: "
            },
            {
              "segId": "iban",
              "text": "NL44INGB0001234567",
              "mustRedact": true
            },
            {
              "text": ", woonadres: "
            },
            {
              "segId": "adr",
              "text": "Kerkstraat 18b, Utrecht",
              "mustRedact": true
            },
            {
              "text": "."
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
        "Waarom is een medisch gegeven zoals een allergie een \"bijzonder persoonsgegeven\" onder de AVG?"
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
        "teacherRole": "Laat zien hoe je in de AVG-redactor met één klik gevoelige gegevens zwartlakt en operationele gegevens laat staan."
      },
      {
        "minutes": "25-75",
        "activity": "Praktische HTML-game (Deel-Rechten Balie)",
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
      "Hoe controleer je in OneDrive of Google Drive wie er toegang heeft tot een bestand?"
    ],
    "differentiation": {
      "support": "Benoem samen de 4 klassieke AVG-gevoelige velden: BSN, IBAN, medisch, privételefoon.",
      "challenge": "Laat studenten bedenken waarom \"Reageren\" veiliger is dan \"Bewerken\" bij een externe adviseur."
    },
    "solutionKey": [
      "Ronde 1: Link=restricted, Nadia=edit, Stagiair=view, Oud-collega=none.",
      "Ronde 2: Link=restricted, Fotograaf=view, zwartlak 06/BSN/allergie (laat Groep Vlinders staan).",
      "Ronde 3: Link=restricted, Diëtist=comment, Manager=admin, zwartlak IBAN & adres."
    ],
    "commonMistakes": [
      "Ook de groepsnaam of het menu zwartlakken terwijl die nodig zijn.",
      "Oud-collega op Bekijken laten staan."
    ],
    "rubric": {
      "beginner": "Past openbare deellinks aan met hulp.",
      "developing": "Stelt minimale rechten in en anonimiseert BSN en telefoonnummers.",
      "proficient": "Past least privilege en AVG-dataminimalisatie nauwkeurig toe zonder operationele info te verwijderen."
    }
  }
});
