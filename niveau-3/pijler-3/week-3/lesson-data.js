/**
 * DigComp 3.0 MBO Lessenserie — n3-p3-w3 (Rechten- & Softwarelicentie Auditor)
 * Classic IIFE-free registration via window.DigComp.registerLesson() (offline/file:// compatible).
 */
window.DigComp.registerLesson({
  "id": "n3-p3-w3",
  "level": 3,
  "pillar": 3,
  "pillarAnchor": 3,
  "week": 3,
  "title": "Rechten- & Softwarelicentie Auditor",
  "subtitle": "CC-combinaties, open-source licenties en AI-trainingsdata versus AI-output risico’s toetsen",
  "durationMinutes": 90,
  "competences": [
    "3.3"
  ],
  "loIds": [
    "LO3.3.16",
    "LO3.3.17",
    "LO3.3.21",
    "LO3.3.22",
    "LO3.3.23"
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
      "hookTitle": "Software- en mediali­centies auditen bij MediaStudio Kwadraat",
      "hookScenario": "Als vakspecialist controleer je de licenties van een nieuwe klantwebsite: open-source code (MIT vs GPL), commerciële lettertypen, CC BY-SA-iconen en AI-gegenereerde video’s. Eén verkeerde licentie kan een hele lancering stilleggen.",
      "starterQuestions": [
        "Wat is het verschil tussen een open-source MIT-licentie en een copyleft-licentie zoals GPL of CC BY-SA?",
        "Wanneer mag je gratis gedownloade lettertypen (fonts) wél of niet op een zakelijke website gebruiken?"
      ],
      "learningGoals": [
        "Ik toets media-, lettertype- en open-source softwarelicenties op zakelijk gebruik en compatibiliteit.",
        "Ik pas ShareAlike (SA), Niet-Commercieel (NC) en bronvermeldingsregels foutloos toe.",
        "Ik richt transparante AI-contentlabels en volledige licentie-colofons in."
      ]
    },
    "instruction": {
      "minutes": 15,
      "demoTip": "Leg het kernprincipe van copyleft (SA / GPL) uit: als je een SA-werk aanpast en publiceert, moet je het resultaat onder dezelfde SA-licentie delen.",
      "cheatSheet": [
        {
          "title": "Media- & Softwarelicenties (MBO-3)",
          "points": [
            "MIT / Apache 2.0: zakelijk bruikbaar mét behoud van copyrightvermelding.",
            "CC BY-NC / \"Alleen persoonlijk gebruik\": verboden voor betaalde klantprojecten.",
            "CC BY-SA / GPL: aangepast werk moet onder gelijke voorwaarden gedeeld worden.",
            "AI-media: altijd transparant labelen en nooit valselijk auteursrecht claimen op ruwe AI-output."
          ]
        }
      ]
    },
    "game": {
      "minutes": 50,
      "engine": "m11",
      "title": "Rechten- & Softwarelicentie Auditor",
      "introText": "Voer een complete licentie-audit uit als Rechten- & Softwarelicentie Auditor!",
      "stages": [
        {
          "title": "Ronde 1: Basis — Open-source componenten & fonts controleren",
          "hints": [
            "MIT-library mag zakelijk gebruikt worden mét bronvermelding/licentiebestand.",
            "Een font met \"Free for personal use only\" mag NIET op een betaalde klantwebsite!",
            "Een AI-voiceover krijgt een verplicht AI-label."
          ],
          "missionTitle": "Audit 3 bouwstenen voor een zakelijke klantwebsite",
          "instruction": "Kies per bouwsteen de juiste juridische actie.",
          "assets": [
            {
              "id": "s1",
              "title": "Grafiek-bibliotheek ChartMini.js",
              "licenseTag": "MIT License (Open Source)",
              "usageContext": "Vrij voor commercieel gebruik mits copyright- & licentietekst behouden blijft.",
              "expectedDecision": "use_credit"
            },
            {
              "id": "s2",
              "title": "Display-lettertype \"NeonBold.ttf\"",
              "licenseTag": "Free for Personal Use Only",
              "usageContext": "Gevonden op gratis fontsite, bedoeld voor betaalde webshop.",
              "expectedDecision": "ask_or_replace",
              "errorHint": "\"Personal use only\" sluit zakelijk/commercieel gebruik uit!"
            },
            {
              "id": "s3",
              "title": "Instructie-voiceover gemaakt met AI-stem",
              "licenseTag": "AI-synthetische spraak",
              "usageContext": "Wordt ingezet in een online uitlegvideo voor klanten.",
              "expectedDecision": "use_ai_label"
            }
          ]
        },
        {
          "title": "Ronde 2: Kernmissie — Copyleft (SA) en remix-compatibiliteit",
          "hints": [
            "Een CC BY-ND foto mag je NIET bijsnijden of remixen met tekst eroverheen (ND = GeenAfgeleideWerken)!",
            "Configureer rechts CC BY-SA 4.0 mét AI-label en bronvermelding voor een open mbo-lesmodule."
          ],
          "missionTitle": "Voorkom een ND-schending en kies de juiste ShareAlike-licentie",
          "instruction": "Toets het ND-bestand links en bouw rechts een CC BY-SA 4.0 licentie met AI-label en bronvermelding.",
          "assets": [
            {
              "id": "s4",
              "title": "Infographic zonne-energie (CC BY-ND 4.0)",
              "licenseTag": "CC BY-ND 4.0 (GeenAfgeleideWerken)",
              "usageContext": "Team wil de infographic aanpassen, teksten herschrijven en opnieuw kleuren.",
              "expectedDecision": "ask_or_replace",
              "errorHint": "ND verbiedt het aanpassen of remixen van het werk!"
            }
          ],
          "licenseBuilder": {
            "scenario": "Jullie bouwen voort op een open CC BY-SA 4.0-handboek en voegen een AI-diagram toe. Deel het eindwerk verplicht onder dezelfde ShareAlike-licentie mét AI-label.",
            "expectNc": false,
            "expectSa": true,
            "expectNd": false,
            "expectAiTag": true,
            "requireAuthorText": true,
            "defaultTitle": "Open Handboek Webtoegankelijkheid"
          }
        },
        {
          "title": "Ronde 3: Verdieping — Vrije bronvermelding & niet-commerciële publicatie",
          "hints": [
            "Stel CC BY-NC 4.0 in (alleen NC aan, SA en ND uit) + AI-label AAN + volledige bronvermelding."
          ],
          "missionTitle": "Publiceer een vrij bewerkbare, niet-commerciële wijkfolder",
          "instruction": "Configureer CC BY-NC 4.0 + AI-transparantielabel + bronvermelding.",
          "licenseBuilder": {
            "scenario": "Een maatschappelijke stichting wil dat vrijwilligers de wijkfolder wél mogen vertalen en aanpassen, maar dat commerciële bureaus hem niet mogen verkopen (NC). De cover is AI-ondersteund.",
            "expectNc": true,
            "expectSa": false,
            "expectNd": false,
            "expectAiTag": true,
            "requireAuthorText": true,
            "defaultTitle": "Wijkfolder Energiehulp 2026"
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
        "Waarom mag je een CC BY-ND-werk wel delen, maar niet bewerken of vertalen zonder toestemming?"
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
        "teacherRole": "Leg het kernprincipe van copyleft (SA / GPL) uit: als je een SA-werk aanpast en publiceert, moet je het resultaat onder dezelfde SA-licentie delen."
      },
      {
        "minutes": "25-75",
        "activity": "Praktische HTML-game (Rechten- & Softwarelicentie Auditor)",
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
      "Hoe houd je in een groot project overzicht over alle gebruikte foto’s, fonts en code-libraries?"
    ],
    "differentiation": {
      "support": "Zet MIT / Personal Use / ND / SA kort als overzicht op het bord.",
      "challenge": "Laat studenten het verschil opzoeken tussen CC BY 4.0 en GPLv3 voor softwarecode."
    },
    "solutionKey": [
      "Ronde 1: s1=use_credit, s2=ask_or_replace, s3=use_ai_label.",
      "Ronde 2: s4=ask_or_replace; CC BY-SA 4.0 + AI-label + bron.",
      "Ronde 3: CC BY-NC 4.0 + AI-label + bron."
    ],
    "commonMistakes": [
      "Denken dat \"Free for personal use\" ook op een bedrijfswebsite mag."
    ],
    "rubric": {
      "beginner": "Herkent basale auteursrechtregels met hulp.",
      "developing": "Toetst open-source, font- en CC-voorwaarden zelfstandig.",
      "proficient": "Voert nauwkeurige IP- en AI-labelaudits uit en voorkomt licentieconflicten."
    }
  }
});
