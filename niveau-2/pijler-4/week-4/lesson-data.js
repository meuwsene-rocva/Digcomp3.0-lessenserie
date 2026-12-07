/**
 * DigComp 3.0 MBO Lessenserie — n2-p4-w4 (Groene ICT-Check)
 * Classic IIFE-free registration via window.DigComp.registerLesson() (offline/file:// compatible).
 */
window.DigComp.registerLesson({
  "id": "n2-p4-w4",
  "level": 2,
  "pillar": 4,
  "pillarAnchor": 4,
  "week": 4,
  "title": "Groene ICT-Check",
  "subtitle": "Duurzame apparaatkeuze, cloud opruimen en energie- en AI-impact verlagen",
  "durationMinutes": 90,
  "competences": [
    "4.4"
  ],
  "loIds": [
    "LO4.4.02",
    "LO4.4.06",
    "LO4.4.12"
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
      "hookTitle": "Energie- en e-waste-besparing bij Tuinbedrijf GroenRijk",
      "hookScenario": "Op het kantoor en in de kantine van Tuinbedrijf GroenRijk blijven schermen ’s nachts aanstaan, worden goed werkende laptops na 2 jaar weggegooid en gebruikt een collega zware AI-beeldgeneratie voor elk simpel lijstje.",
      "starterQuestions": [
        "Waar zit de meeste CO₂-uitstoot van een smartphone of laptop: bij het gebruik of bij het maken ervan?",
        "Waarom kost een AI-beeld of lange video-opslag in de cloud extra stroom en water?"
      ],
      "learningGoals": [
        "Ik verleng de levensduur van apparaten via reparatie, refurbished inkoop en energiebeheer.",
        "Ik beperk onnodige cloudopslag, dubbele bestanden en onnodig zwaar AI-gebruik.",
        "Ik herken greenwashing en kies echte, meetbare CO₂- en e-waste-reductie binnen budget."
      ]
    },
    "instruction": {
      "minutes": 15,
      "demoTip": "Benadruk het sleutelfeit uit DigComp 3.0 (4.4): circa 70–80% van de CO₂-voetafdruk van een laptop ontstaat tijdens de productie — langer gebruiken en repareren helpt dus het meest!",
      "cheatSheet": [
        {
          "title": "Groene ICT Quick Wins",
          "points": [
            "1. Langer gebruiken & repareren (grootste CO₂- en e-waste-winst).",
            "2. Slaapstand, helderheid verlagen en ’s nachts uitzetten.",
            "3. Dubbele cloudvideo’s & oude mailbijlagen opschonen.",
            "4. Gebruik lichte zoekactie i.p.v. zware AI-generatie als dat niet nodig is."
          ]
        }
      ]
    },
    "game": {
      "minutes": 50,
      "engine": "m15",
      "title": "Groene ICT-Check",
      "introText": "Verlaag de CO₂-uitstoot en e-waste van Tuinbedrijf GroenRijk in de Groene ICT-Check!",
      "stages": [
        {
          "title": "Ronde 1: Basis — Slaapstand, schermhelderheid & slim opladen",
          "hints": [
            "Activeer de 3 gratis en slimme energie-instellingen zodat de CO₂ onder 260 kg zakt.",
            "Vink \"Elk jaar nieuwe telefoons kopen\" NIET aan (dat veroorzaakt juist veel e-waste!)."
          ],
          "missionTitle": "Verlaag het kantoor-energieverbruik naar ≤ 260 kg CO₂e",
          "instruction": "Activeer effectieve energie- en levensduurmaatregelen binnen €200 budget en vermijd greenwashing.",
          "baseline": {
            "co2Kg": 400,
            "kwh": 900,
            "ewasteG": 2000,
            "budgetEur": 200
          },
          "targetCo2Kg": 260,
          "maxBudgetEur": 200,
          "levers": [
            {
              "id": "sleep",
              "label": "Automatische slaapstand na 10 min + schermen ’s avonds uit",
              "category": "Energie",
              "description": "Bespaart direct stroom buiten werktijd.",
              "co2SavedKg": 70,
              "kwhSaved": 210,
              "ewasteSavedG": 0,
              "costEur": 0
            },
            {
              "id": "repair",
              "label": "Accu vervangen i.p.v. 2 goede werktelefoons weggooien",
              "category": "Circulair",
              "description": "Voorkomt productie-CO₂ en e-waste.",
              "co2SavedKg": 95,
              "kwhSaved": 40,
              "ewasteSavedG": 800,
              "costEur": 120
            },
            {
              "id": "new",
              "label": "Elk jaar alle werktelefoons vervangen door \"eco-doosjes\"",
              "category": "Greenwashing",
              "description": "Klinkt groen door de verpakking, maar verhoogt e-waste enorm.",
              "co2SavedKg": -40,
              "kwhSaved": 0,
              "ewasteSavedG": -600,
              "costEur": 180,
              "isGreenwashing": true,
              "warningReason": "Elk jaar nieuwe apparaten kopen is greenwashing en vergroot e-waste sterk!"
            }
          ]
        },
        {
          "title": "Ronde 2: Kernmissie — Cloudopslag & AI-gebruik verduurzamen",
          "hints": [
            "Activeer cloud-opschoning, standaard SD/HD-video i.p.v. 4K en gericht AI-gebruik.",
            "Laat \"100 AI-plaatjes genereren per nieuwsbrief\" uit!"
          ],
          "missionTitle": "Breng cloud- en AI-uitstoot onder 220 kg CO₂e binnen €150",
          "instruction": "Kies duurzame data- en AI-gewoontes en vermijd verspillende opties.",
          "baseline": {
            "co2Kg": 380,
            "kwh": 850,
            "ewasteG": 1200,
            "budgetEur": 150
          },
          "targetCo2Kg": 220,
          "maxBudgetEur": 150,
          "levers": [
            {
              "id": "cloud",
              "label": "Dubbele video’s en 5 jaar oude grote bijlagen opschonen",
              "category": "Cloud",
              "description": "Minder onnodige datacenter-opslag.",
              "co2SavedKg": 65,
              "kwhSaved": 170,
              "ewasteSavedG": 0,
              "costEur": 0
            },
            {
              "id": "ai",
              "label": "Gewone zoekfunctie gebruiken voor simpele feiten i.p.v. zware AI-generatie",
              "category": "AI-energie",
              "description": "Bespaart tot 10× stroom per zoekactie.",
              "co2SavedKg": 75,
              "kwhSaved": 190,
              "ewasteSavedG": 0,
              "costEur": 0
            },
            {
              "id": "refurb",
              "label": "Refurbished tablet met 3 jaar garantie inkopen voor kas-registratie",
              "category": "Circulair",
              "description": "Tweede leven voor degelijke hardware.",
              "co2SavedKg": 80,
              "kwhSaved": 50,
              "ewasteSavedG": 650,
              "costEur": 140
            },
            {
              "id": "aibloat",
              "label": "Voor elke korte e-mail 20 AI-afbeeldingen laten genereren",
              "category": "AI-verspilling",
              "description": "Enorm stroom- en waterverbruik in datacenters.",
              "co2SavedKg": 5,
              "kwhSaved": 0,
              "ewasteSavedG": 0,
              "costEur": 0,
              "isGreenwashing": true,
              "warningReason": "Onnodige AI-beeldgeneratie slurpt veel energie en water."
            }
          ]
        },
        {
          "title": "Ronde 3: Verdieping — E-waste inleveren & circulair werkplan",
          "hints": [
            "Kies gecertificeerde Wecycle-inlevering, modulaire reparatie en duurzame stroom/slaapstand binnen €300 budget."
          ],
          "missionTitle": "Behaal het jaarlijkse klimaatdoel (≤ 190 kg CO₂e) binnen €300",
          "instruction": "Combineer circulaire hardware, e-waste recycling en energiebesparing.",
          "baseline": {
            "co2Kg": 430,
            "kwh": 980,
            "ewasteG": 2600,
            "budgetEur": 300
          },
          "targetCo2Kg": 190,
          "maxBudgetEur": 300,
          "levers": [
            {
              "id": "wecycle",
              "label": "Kapotte apparaten gecertificeerd inleveren (Wecycle) na datavernietiging",
              "category": "E-waste",
              "description": "Zeldzame metalen worden hergebruikt en data veilig gewist.",
              "co2SavedKg": 60,
              "kwhSaved": 30,
              "ewasteSavedG": 1400,
              "costEur": 40
            },
            {
              "id": "life",
              "label": "Laptops van 3 naar 5 jaar gebruik verlengen met SSD/accu-upgrade",
              "category": "Circulair",
              "description": "Halveert vrijwel de hardware-voetafdruk.",
              "co2SavedKg": 145,
              "kwhSaved": 90,
              "ewasteSavedG": 900,
              "costEur": 220
            },
            {
              "id": "print",
              "label": "Standaard dubbelzijdig of digitaal werken + schermen op 70% helderheid",
              "category": "Energie",
              "description": "Directe reductie op kantoor.",
              "co2SavedKg": 55,
              "kwhSaved": 140,
              "ewasteSavedG": 0,
              "costEur": 0
            },
            {
              "id": "bin",
              "label": "Oude kabels en kapotte muizen bij het gewone restafval gooien",
              "category": "E-waste fout",
              "description": "Grondstoffen gaan verloren en giftige stoffen lekken weg.",
              "co2SavedKg": 0,
              "kwhSaved": 0,
              "ewasteSavedG": -500,
              "costEur": 0,
              "isGreenwashing": true,
              "warningReason": "Elektronica mag nooit bij het restafval!"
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
        "Waarom moet je een kapotte laptop eerst veilig wissen vóór je hem inlevert bij een inzamelpunt?"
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
        "teacherRole": "Benadruk het sleutelfeit uit DigComp 3.0 (4.4): circa 70–80% van de CO₂-voetafdruk van een laptop ontstaat tijdens de productie — langer gebruiken en repareren helpt dus het meest!"
      },
      {
        "minutes": "25-75",
        "activity": "Praktische HTML-game (Groene ICT-Check)",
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
      "Welke ene groene ICT-gewoonte kun je vandaag thuis of op school invoeren?"
    ],
    "differentiation": {
      "support": "Kijk samen naar de 3 staven in de live CO₂-grafiek.",
      "challenge": "Laat studenten berekenen hoeveel kg CO₂ een hele klas bespaart als 25 studenten hun telefoon 1 jaar langer gebruiken."
    },
    "solutionKey": [
      "Ronde 1: sleep + repair (zonder new).",
      "Ronde 2: cloud + ai + refurb (zonder aibloat).",
      "Ronde 3: wecycle + life + print (zonder bin)."
    ],
    "commonMistakes": [
      "Greenwashing-opties aanvinken omdat er een positief woord in staat."
    ],
    "rubric": {
      "beginner": "Kiest voor de hand liggende energiebesparing met steun.",
      "developing": "Behaalt CO₂-doelen binnen budget en vermijdt greenwashing.",
      "proficient": "Maakt onderbouwde keuzes rondom levensduurverlenging, AI-energie en e-waste."
    }
  }
});
