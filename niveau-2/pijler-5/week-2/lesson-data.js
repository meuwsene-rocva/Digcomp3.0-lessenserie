/**
 * DigComp 3.0 MBO Lessenserie — n2-p5-w2 (Werkplek-op-Maat Configurator)
 * Classic IIFE-free registration via window.DigComp.registerLesson() (offline/file:// compatible).
 */
window.DigComp.registerLesson({
  "id": "n2-p5-w2",
  "level": 2,
  "pillar": 5,
  "pillarAnchor": 5,
  "week": 2,
  "title": "Werkplek-op-Maat Configurator",
  "subtitle": "Contrast, lettergrootte, spraak-naar-tekst en slimme hulpmiddelen instellen",
  "durationMinutes": 90,
  "competences": [
    "5.2"
  ],
  "loIds": [
    "LO5.2.04",
    "LO5.2.06",
    "LO5.2.09",
    "LO5.2.10"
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
      "hookTitle": "Werkplek op maat bij Zorgbalie & Klantenservice",
      "hookScenario": "Iedere collega werkt anders: één collega is slechtziend, een ander heeft moeite met typen door een polsblessure, en een ander volgt vergaderingen met gehoorverlies. Met ingebouwde assistieve technologie richt je voor iedereen een fijne werkplek in.",
      "starterQuestions": [
        "Welke toegankelijkheidsfuncties zitten standaard al in Windows, Chromebook of je telefoon?",
        "Waarom hebben ook collega’s zonder beperking vaak baat bij ondertiteling of sneltoetsen?"
      ],
      "learningGoals": [
        "Ik kies en configureer passende assistieve technologie (schermlezer, spraak-naar-tekst, live ondertiteling, hoog contrast) bij concrete gebruikersbehoeften.",
        "Ik beoordeel of een digitaal hulpmiddel echt past bij taak, privacy en werkvloer.",
        "Ik ondersteun inclusief samenwerken op een MBO-werkplek."
      ]
    },
    "instruction": {
      "minutes": 15,
      "demoTip": "Verbind deze les aan DigComp 3.0 erratum LO5.2.12 (\"assistive technologies\") en toon de ingebouwde toegankelijkheidsbalk boven in deze site!",
      "cheatSheet": [
        {
          "title": "Assistieve technologie op de werkplek",
          "points": [
            "Slechtziend: schermvergroter, hoog contrast, schermlezer.",
            "Gehoorverlies: live ondertiteling, visuele meldingen.",
            "Motorisch/pols: spraak-naar-tekst (dicteren), toetsenbord-sneltoetsen.",
            "Dyslexie/NT2: voorleesfunctie, ruime regelafstand, eenvoudige leesweergave."
          ]
        }
      ]
    },
    "game": {
      "minutes": 50,
      "engine": "m16",
      "title": "Werkplek-op-Maat Configurator",
      "introText": "Configureer de ideale Werkplek-op-Maat voor 3 verschillende collega’s!",
      "stages": [
        {
          "title": "Ronde 1: Basis — Collega met slechtziendheid helpen",
          "hints": [
            "Activeer Hoog contrast, Schermvergroting (150%) en Schermlezer.",
            "Zet Lichtgrijze micro-tekst UIT."
          ],
          "mode": "assistive",
          "missionTitle": "Richt de balie-pc in voor collega Fatima (slechtziend)",
          "instruction": "Kies de 3 juiste hulpmiddelen die Fatima direct helpen en schakel hinderlijke opmaak uit.",
          "personaText": "Fatima werkt aan de zorgbalie en heeft verminderd zicht. Kleine knoppen en laag contrast vermoeien haar ogen snel.",
          "tools": [
            {
              "id": "hc",
              "label": "Hoog contrast-thema inschakelen",
              "detail": "Scherp onderscheid tussen tekst en achtergrond.",
              "expectedEnabled": true
            },
            {
              "id": "zoom",
              "label": "Schermvergroting / tekstschaal op 150%",
              "detail": "Grotere, scherpere weergave zonder horizontaal scrollen.",
              "expectedEnabled": true
            },
            {
              "id": "sr",
              "label": "Schermlezer / voorleesondersteuning voor lange documenten",
              "detail": "Ondersteunt bij grote lappen tekst.",
              "expectedEnabled": true
            },
            {
              "id": "tiny",
              "label": "Compacte lichtgrijze tabelweergave (10px)",
              "detail": "Zeer moeilijk leesbaar.",
              "initialEnabled": true,
              "expectedEnabled": false
            }
          ]
        },
        {
          "title": "Ronde 2: Kernmissie — Collega met gehoorverlies in online overleg",
          "hints": [
            "Activeer Live ondertiteling, Visuele meldingen (flits/banner) en Schriftelijke samenvatting in chat.",
            "Zet \"Alleen snelle spraakmemo’s zonder tekst\" UIT."
          ],
          "mode": "assistive",
          "missionTitle": "Maak het weekoverleg toegankelijk voor collega Dennis (slechthorend)",
          "instruction": "Configureer de juiste ondersteuning voor online vergaderingen en teamchat.",
          "personaText": "Dennis is slechthorend. In videogesprekken mist hij snelle opmerkingen als meerdere mensen door elkaar praten.",
          "tools": [
            {
              "id": "cap",
              "label": "Automatische live ondertiteling inschakelen",
              "detail": "Gesproken tekst verschijnt direct in beeld.",
              "expectedEnabled": true
            },
            {
              "id": "vis",
              "label": "Visuele meldingen (banner op scherm i.p.v. alleen piepje)",
              "detail": "Dennis mist geen belangrijke chatmelding.",
              "expectedEnabled": true
            },
            {
              "id": "notes",
              "label": "Korte schriftelijke actielijst delen na het overleg",
              "detail": "Duidelijk voor het hele team.",
              "expectedEnabled": true
            },
            {
              "id": "voice",
              "label": "Alleen snelle spraakberichtjes sturen zonder tekst",
              "detail": "Niet toegankelijk voor slechthorende collega’s.",
              "initialEnabled": true,
              "expectedEnabled": false
            }
          ]
        },
        {
          "title": "Ronde 3: Verdieping — Polsblessure & efficiënt werken met spraak/AI",
          "hints": [
            "Activeer Spraak-naar-tekst (dicteren), Toetsenbord-sneltoetsen en Ergonomische muis/pauzesoftware.",
            "Zet een onbeveiligde externe AI-dictafoon zonder AVG-keurmerk UIT!"
          ],
          "mode": "assistive",
          "missionTitle": "Ondersteun collega Mila tijdens herstel van een polsblessure",
          "instruction": "Kies veilige, ingebouwde hulpmiddelen die typbelasting verlagen én AVG-proof blijven.",
          "personaText": "Mila herstelt van een polsblessure en moet korte klantnotities vastleggen zonder veel te klikken en typen.",
          "tools": [
            {
              "id": "dict",
              "label": "Ingebouwde spraak-naar-tekst (dicteerfunctie van OS/kantoorpakket)",
              "detail": "Veilig binnen de bedrijfsomgeving.",
              "expectedEnabled": true
            },
            {
              "id": "keys",
              "label": "Handige sneltoetsen & tekstfragmenten instellen",
              "detail": "Minder herhaalde muisbewegingen.",
              "expectedEnabled": true
            },
            {
              "id": "ergo",
              "label": "Pauze-herinnering & verticale ergonomische muis",
              "detail": "Ontlast pols en onderarm.",
              "expectedEnabled": true
            },
            {
              "id": "shady",
              "label": "Gratis onbekende AI-opname-app die alle klantgesprekken opslaat op externe servers",
              "detail": "Groot AVG-datalekrisico!",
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
        "Waarom profiteren vaak álle collega’s van live ondertiteling of een korte actielijst?"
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
        "teacherRole": "Verbind deze les aan DigComp 3.0 erratum LO5.2.12 (\"assistive technologies\") en toon de ingebouwde toegankelijkheidsbalk boven in deze site!"
      },
      {
        "minutes": "25-75",
        "activity": "Praktische HTML-game (Werkplek-op-Maat Configurator)",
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
      "Welke toegankelijkheidsinstelling op je eigen laptop of telefoon ga je eens uitproberen?"
    ],
    "differentiation": {
      "support": "Koppel elk profiel direct aan één kernwoord: zien, horen, bewegen.",
      "challenge": "Laat studenten op hun eigen apparaat opzoeken waar Toegankelijkheid in de instellingen staat."
    },
    "solutionKey": [
      "Ronde 1: hc+zoom+sr AAN, tiny UIT.",
      "Ronde 2: cap+vis+notes AAN, voice UIT.",
      "Ronde 3: dict+keys+ergo AAN, shady UIT."
    ],
    "commonMistakes": [
      "De onbeveiligde externe AI-opname-app aanvinken in Ronde 3."
    ],
    "rubric": {
      "beginner": "Kiest voor de hand liggende hulpmiddelen met hulp.",
      "developing": "Matcht assistieve technologie nauwkeurig met drie verschillende profielen.",
      "proficient": "Weegt zowel toegankelijkheid als AVG-veiligheid af bij het kiezen van hulpmiddelen."
    }
  }
});
