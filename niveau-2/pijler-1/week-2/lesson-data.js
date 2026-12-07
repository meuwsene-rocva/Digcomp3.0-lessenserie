/**
 * DigComp 3.0 MBO Lessenserie — n2-p1-w2 (Broncheck Balie)
 * Classic IIFE-free registration via window.DigComp.registerLesson() (offline/file:// compatible).
 */
window.DigComp.registerLesson({
  "id": "n2-p1-w2",
  "level": 2,
  "pillar": 1,
  "pillarAnchor": 1,
  "week": 2,
  "title": "Broncheck Balie",
  "subtitle": "Afzenders, clickbait en AI-fouten controleren via betrouwbare bronnen",
  "durationMinutes": 90,
  "competences": [
    "1.2"
  ],
  "loIds": [
    "LO1.2.16",
    "LO1.2.17",
    "LO1.2.19",
    "LO1.2.20"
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
      "hookTitle": "Neprecensies en virale berichten bij Fietsenwinkel De Spak",
      "hookScenario": "Een klant laat op zijn telefoon een viraal socialmediabericht zien dat \"alle e-bike-accu’s vanaf volgende week verboden zijn in de schuur\". Ook duiken verdachte 5-sterrenrecensies op van een onbekend merk.",
      "starterQuestions": [
        "Waaraan herken je direct of een nieuwsbericht echt of overdreven is?",
        "Hoe check je snel of een actie of waarschuwing van een echte organisatie komt?"
      ],
      "learningGoals": [
        "Ik controleer afzender, domeinnaam en datum met verificatietools.",
        "Ik herken overdreven taalgebruik, ontbrekende bronnen en AI-neprecensies.",
        "Ik kies een passende reactie richting klant of collega zonder misinformatie te verspreiden."
      ]
    },
    "instruction": {
      "minutes": 15,
      "demoTip": "Laat zien hoe je een vreemde domeinnaam (\"nieuws-alert-fiets.click\") onderscheidt van een echte overheids- of branchebron.",
      "cheatSheet": [
        {
          "title": "Broncheck in 4 vragen",
          "points": [
            "Wie is de afzender (domeinnaam)?",
            "Wanneer is het geplaatst?",
            "Staat er een controleerbare bron bij?",
            "Klopt het met een tweede onafhankelijke bron?"
          ]
        }
      ]
    },
    "game": {
      "minutes": 50,
      "engine": "m02",
      "title": "Broncheck Balie",
      "introText": "Werk achter de Broncheck Balie van Fietsenwinkel De Spak en controleer 3 praktijkberichten op betrouwbaarheid.",
      "stages": [
        {
          "title": "Ronde 1: Basis — Virale e-bike-waarschuwing checken",
          "hints": [
            "Klik op de onderzoekstools Domein-check en Officiële broncheck.",
            "Markeer beide rode vlaggen in de tekst links.",
            "Kies \"Nep / AI-gemanipuleerd / desinformatie\" en waarschuw rustig zonder te delen."
          ],
          "missionTitle": "Check het virale socialmediabericht over e-bike-accu’s",
          "instruction": "Voer minstens 2 onderzoekstools uit, klik op de 2 verdachte aanwijzingen en kies het juiste oordeel + vervolgactie.",
          "cases": [
            {
              "id": "c1",
              "shortTitle": "E-bike verbod",
              "title": "SCHOKKEND: E-bike opladen in schuur vanaf maandag VERBODEN!",
              "channel": "Social post",
              "author": "FietsAlertNL",
              "date": "Vandaag",
              "domain": "nieuws-alert-fiets.click",
              "minToolsRequired": 2,
              "segments": [
                {
                  "clueId": "cl1",
                  "text": "DEEL DIT DIRECT MET IEDEREEN! De overheid deelt vanaf maandag €500 boete uit als je een e-bike thuis oplaadt!"
                },
                {
                  "clueId": "cl2",
                  "text": "Bron: \"een kennis bij de gemeente\" — klik op onze gesponsorde brandkluis-link."
                }
              ],
              "tools": [
                {
                  "id": "t1",
                  "label": "Domein-check",
                  "result": "nieuws-alert-fiets.click is 4 dagen geleden geregistreerd door een commerciële webshop."
                },
                {
                  "id": "t2",
                  "label": "Branche- & Rijksoverheidscheck",
                  "result": "Geen laadverbod en geen boete. Wel advies: laad veilig overdag op met originele lader."
                }
              ],
              "requiredClues": [
                "cl1",
                "cl2"
              ],
              "correctVerdict": "fake_ai",
              "correctAction": "debunk_block"
            }
          ]
        },
        {
          "title": "Ronde 2: Kernmissie — AI-neprecensies & verouderd bericht",
          "hints": [
            "Draai in beide dossiers de inspectietools.",
            "Dossier 1 heeft verdachte 5-sterren AI-recensies op hetzelfde tijdstip.",
            "Dossier 2 is een echt bericht van de ANWB/BOVAG met controleerbare datum en bron."
          ],
          "missionTitle": "Beoordeel leveranciersrecensies en een branchebericht",
          "instruction": "Onderzoek beide dossiers met de tools, markeer de aanwijzingen en kies oordeel + actie.",
          "cases": [
            {
              "id": "c2a",
              "shortTitle": "AI-recensies",
              "title": "48× vijf sterren in 3 minuten voor budget-slot",
              "channel": "Webshop",
              "author": "Diverse accounts",
              "date": "14-03-2026",
              "domain": "super-sloten-direct.shop",
              "minToolsRequired": 1,
              "segments": [
                {
                  "clueId": "r1",
                  "text": "\"Als een enthousiaste fietser waardeer ik dit uitzonderlijke product met optimale synergie.\" (12× bijna identieke tekst)"
                },
                {
                  "text": "Prijs: €12,95 zonder ART-keurmerk."
                }
              ],
              "tools": [
                {
                  "id": "ta",
                  "label": "Tijdstip- & AI-tekstscan",
                  "result": "48 reviews geplaatst binnen 180 seconden met typische generieke AI-sjabloonzinnen."
                }
              ],
              "requiredClues": [
                "r1"
              ],
              "correctVerdict": "fake_ai",
              "correctAction": "debunk_block"
            },
            {
              "id": "c2b",
              "shortTitle": "ART-keurmerk",
              "title": "Stichting ART: Zo controleer je een goedgekeurd fietsslot",
              "channel": "Branchewebsite",
              "author": "Stichting ART",
              "date": "02-02-2026",
              "domain": "stichtingart.nl",
              "minToolsRequired": 1,
              "segments": [
                {
                  "clueId": "r2",
                  "text": "Zoek het 4-cijferige toelatingsnummer op stichtingart.nl om te controleren of het slot ART-2 gekeurd is."
                }
              ],
              "tools": [
                {
                  "id": "tb",
                  "label": "Domein- & Broncheck",
                  "result": "Officiële stichting (stichtingart.nl), erkend door Nederlandse fietsverzekeraars."
                }
              ],
              "requiredClues": [
                "r2"
              ],
              "correctVerdict": "reliable",
              "correctAction": "use"
            }
          ]
        },
        {
          "title": "Ronde 3: Verdieping — AI-productbeschrijving met subtiele fout",
          "hints": [
            "Voer de specificatie-check uit.",
            "De AI-tekst noemt een actieradius van 280 km, maar de echte datasheet zegt 75–110 km.",
            "Kies \"Misleidend / onvolledig\" en \"Eerst checken bij officiële bron\"."
          ],
          "missionTitle": "Controleer een AI-samenvatting voor de winkelwebsite",
          "instruction": "Een stagiair liet een AI een fietstekst schrijven. Controleer de bewering met de datasheet en grijp in.",
          "cases": [
            {
              "id": "c3",
              "shortTitle": "AI-fietstekst",
              "title": "Concepttekst stadsfiets E-Comfort 400",
              "channel": "AI-concept",
              "author": "AI-schrijfhulp",
              "date": "2026",
              "domain": "intern concept",
              "minToolsRequired": 1,
              "segments": [
                {
                  "text": "De E-Comfort 400 heeft een stille middenmotor en hydraulische schijfremmen."
                },
                {
                  "clueId": "ai1",
                  "text": "Met de 400Wh-accu fiets je gegarandeerd 280 kilometer op één lading!"
                }
              ],
              "tools": [
                {
                  "id": "tc",
                  "label": "Fabrikant-datasheet check",
                  "result": "Officiële datasheet E-Comfort 400 (400Wh): actieradius 65–110 km afhankelijk van stand en wind."
                }
              ],
              "requiredClues": [
                "ai1"
              ],
              "correctVerdict": "misleading",
              "correctAction": "verify_first"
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
        "Wat gebeurt er als een winkel per ongeluk een foute AI-actieradius op de website zet?"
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
        "teacherRole": "Laat zien hoe je een vreemde domeinnaam (\"nieuws-alert-fiets.click\") onderscheidt van een echte overheids- of branchebron."
      },
      {
        "minutes": "25-75",
        "activity": "Praktische HTML-game (Broncheck Balie)",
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
      "Hoe leg je een klant vriendelijk uit dat een viraal socialmediabericht niet klopt?"
    ],
    "differentiation": {
      "support": "Loop Dossier 1 gezamenlijk door en benoem samen de twee signalen.",
      "challenge": "Laat studenten een korte 2-zins uitleg schrijven voor de klant over de e-bike-accu."
    },
    "solutionKey": [
      "Ronde 1: 2 tools, cl1+cl2 markeren, fake_ai + debunk_block.",
      "Ronde 2: AI-recensies = fake_ai/debunk_block; Stichting ART = reliable/use.",
      "Ronde 3: Datasheet-check, 280 km markeren, misleading + verify_first."
    ],
    "commonMistakes": [
      "Oordeel kiezen zonder eerst een verificatietool te draaien.",
      "Vergeten de tekstaanwijzing aan te klikken."
    ],
    "rubric": {
      "beginner": "Herkent overduidelijke nepteksten met begeleiding.",
      "developing": "Gebruikt verificatietools zelfstandig en onderbouwt oordelen.",
      "proficient": "Onderscheidt nepnieuws, AI-fouten en betrouwbare vakbronnen feilloos."
    }
  }
});
