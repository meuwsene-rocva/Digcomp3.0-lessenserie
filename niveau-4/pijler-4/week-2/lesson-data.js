/**
 * DigComp 3.0 MBO Lessenserie — n4-p4-w2 (Data-Protection & AVG-Adviseur)
 * Classic IIFE-free registration via window.DigComp.registerLesson() (offline/file:// compatible).
 */
window.DigComp.registerLesson({
  "id": "n4-p4-w2",
  "level": 4,
  "pillar": 4,
  "pillarAnchor": 4,
  "week": 2,
  "title": "Data-Protection & AVG-Adviseur",
  "subtitle": "Mini-DPIA uitvoeren op een bedrijfsapp en AI-tool en dataminimalisatie afdwingen",
  "durationMinutes": 90,
  "competences": [
    "4.2"
  ],
  "loIds": [
    "LO4.2.22",
    "LO4.2.23",
    "LO4.2.25",
    "LO4.2.26"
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
      "hookTitle": "Data-Protection & Mini-DPIA Adviseur (AVG & AI-gegevensbescherming)",
      "hookScenario": "Voordat jouw organisatie een nieuw systeem met AI-analyse van klant- en werknemersdata invoert, begeleid je een Mini-DPIA (Data Protection Impact Assessment): noodzaak & proportionaliteit toetsen, risicobeperkende maatregelen selecteren en doorgifte buiten de EER beoordelen.",
      "starterQuestions": [
        "Wanneer is een DPIA (gegevensbeschermingseffectbeoordeling) wettelijk verplicht onder de AVG?",
        "Welk extra risico ontstaat wanneer een Amerikaanse of niet-EER SaaS/AI-leverancier persoonsgegevens verwerkt?"
      ],
      "learningGoals": [
        "Ik beoordeel wanneer een DPIA wettelijk verplicht is (grootschalige profilering, bijzondere gegevens, nieuwe technologie/AI).",
        "Ik selecteer concrete technische en organisatorische mitigerende maatregelen (Privacy-by-Design).",
        "Ik adviseer onderbouwd over verwerkersovereenkomsten, datadoorgifte (EER) en bewaartermijnen."
      ]
    },
    "instruction": {
      "minutes": 15,
      "demoTip": "Koppel een Mini-DPIA aan 4 kernvragen: 1) Wat verwerken we en op welke grondslag? 2) Is het proportioneel/minimaal? 3) Welke risico’s lopen betrokkenen? 4) Welke maatregelen verlagen dat risico aantoonbaar?",
      "cheatSheet": [
        {
          "title": "Mini-DPIA Checklist (MBO-4)",
          "points": [
            "Verplicht bij o.a. grootschalige profilering, nieuwe AI-technologie, bijzondere gegevens of systematische monitoring.",
            "Privacy-by-Design: pseudonimisering, versleuteling, korte retentie, zero-data-retention bij AI.",
            "Doorgifte buiten EER vereist adequaatheidsbesluit of geldige SCC’s + aanvullende waarborgen."
          ]
        }
      ]
    },
    "game": {
      "minutes": 50,
      "engine": "m08",
      "title": "Data-Protection & AVG-Adviseur",
      "introText": "Voer een volledige Mini-DPIA uit als Data-Protection & AVG-Adviseur in 3 rondes!",
      "stages": [
        {
          "title": "Ronde 1: Basis — DPIA-plicht vaststellen bij 2 nieuwe projecten",
          "hints": [
            "Project 1 (grootschalige AI-profilering van klant-betaalgedrag) → DPIA wettelijk verplicht!",
            "Project 2 (eenvoudige interne reserveringslijst voor 3 vergaderruimtes) → Geen DPIA nodig (laag risico)."
          ],
          "missionTitle": "Voer de DPIA-drempeltoets uit op twee projectvoorstellen",
          "instruction": "Bepaal per project of een formele DPIA onder AVG art. 35 verplicht is.",
          "classifications": [
            {
              "id": "dp1",
              "title": "Project A: AI-risicoprofilering op betaal- en belgedrag van 50.000 klanten",
              "scenario": "Nieuwe AI-technologie + grootschalige geautomatiseerde profilering met financiële impact.",
              "expectedValue": "dpia_required",
              "options": [
                {
                  "value": "no_dpia",
                  "label": "Geen DPIA nodig — we hebben toch een privacyverklaring?"
                },
                {
                  "value": "dpia_required",
                  "label": "DPIA wettelijk verplicht (AVG art. 35: grootschalige profilering + nieuwe technologie + hoog risico)"
                }
              ]
            },
            {
              "id": "dp2",
              "title": "Project B: Simpele digitale kameragenda voor 3 vergaderruimtes (alleen ruimte & tijd)",
              "scenario": "Geen bijzondere gegevens, geen profilering, kleinschalig en laag risico.",
              "expectedValue": "low_risk",
              "options": [
                {
                  "value": "dpia_required",
                  "label": "Volledige DPIA met voorafgaande raadpleging AP verplicht"
                },
                {
                  "value": "low_risk",
                  "label": "Geen formele DPIA vereist; reguliere AVG-basisregels en bewaartermijn volstaan"
                }
              ]
            }
          ]
        },
        {
          "title": "Ronde 2: Kernmissie — Mitigerende maatregelen in een AI-Mini-DPIA",
          "hints": [
            "Activeer Zero-Data-Retention / geen AI-hertraining, EU/EER-dataresidentie, Pseudonimisering en Verwerkersovereenkomst + korte retentie; zet \"Alle klantchatlogs voor onbepaalde tijd opslaan\" UIT."
          ],
          "missionTitle": "Selecteer de technische & organisatorische waarborgen voor de AI-klantassistent",
          "instruction": "Schakel de 4 vereiste Privacy-by-Design maatregelen in en zet de AVG-schending uit.",
          "toggles": [
            {
              "id": "zdr",
              "label": "Contractueel vastleggen dat invoer NIET wordt gebruikt voor AI-modeltraining (Zero Data Retention)",
              "initialValue": false,
              "expectedValue": true
            },
            {
              "id": "eer",
              "label": "Gegevensverwerking en opslag binnen de EU/EER vastleggen (incl. verwerkersovereenkomst)",
              "initialValue": false,
              "expectedValue": true
            },
            {
              "id": "pseu",
              "label": "Automatische pseudonimisering van klantnamen, BSN en IBAN vóór AI-verwerking",
              "initialValue": false,
              "expectedValue": true
            },
            {
              "id": "ret",
              "label": "Automatische verwijdering van tijdelijke sessielogs na 30 dagen",
              "initialValue": false,
              "expectedValue": true
            },
            {
              "id": "inf",
              "label": "Alle ruwe klantgesprekken voor onbepaalde tijd bewaren \"voor het geval het ooit handig is\"",
              "initialValue": true,
              "expectedValue": false
            }
          ]
        },
        {
          "title": "Ronde 3: Verdieping — Hoog restrisico & rol van de FG / AP",
          "hints": [
            "Activeer advies vragen aan de Functionaris Gegevensbescherming (FG) en registreren in het verwerkingsregister.",
            "Kies bij een hoog restrisico dat je het project NIET start zonder extra maatregelen of voorafgaande raadpleging van de AP (AVG art. 36)."
          ],
          "missionTitle": "Beslis over een hoog restrisico aan het eind van de Mini-DPIA",
          "instruction": "Borg de formele governance-stappen en kies de juiste juridische vervolgroute.",
          "toggles": [
            {
              "id": "fg",
              "label": "Advies inwinnen bij de Functionaris Gegevensbescherming (FG) en vastleggen",
              "initialValue": false,
              "expectedValue": true
            },
            {
              "id": "reg",
              "label": "Verwerking opnemen in het verplichte AVG-verwerkingsregister (art. 30)",
              "initialValue": false,
              "expectedValue": true
            }
          ],
          "classifications": [
            {
              "id": "rest",
              "title": "Na alle maatregelen blijft er toch een HOOG restrisico bestaan voor kwetsbare burgers",
              "scenario": "De projectleider wil volgende week toch alvast live gaan.",
              "expectedValue": "consult_ap",
              "options": [
                {
                  "value": "golive",
                  "label": "Gewoon live gaan en later zien of er klachten komen"
                },
                {
                  "value": "consult_ap",
                  "label": "Niet live gaan: ontwerp aanpassen om risico te verlagen of voorafgaande raadpleging AP (AVG art. 36)"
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
        "Waarom moet een DPIA altijd vóórafgaand aan de start van een project worden uitgevoerd en niet pas een maand na livegang?"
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
        "teacherRole": "Koppel een Mini-DPIA aan 4 kernvragen: 1) Wat verwerken we en op welke grondslag? 2) Is het proportioneel/minimaal? 3) Welke risico’s lopen betrokkenen? 4) Welke maatregelen verlagen dat risico aantoonbaar?"
      },
      {
        "minutes": "25-75",
        "activity": "Praktische HTML-game (Data-Protection & AVG-Adviseur)",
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
      "Welke rol speelt de Functionaris Gegevensbescherming (FG) bij het onafhankelijk toetsen van een Mini-DPIA?"
    ],
    "differentiation": {
      "support": "Bespreek het verschil tussen een risico vooraf en het \"restrisico\" ná maatregelen.",
      "challenge": "Laat studenten een beknopte 1-pagina Mini-DPIA structuur uitschrijven voor een AI-tool uit hun eigen sector."
    },
    "solutionKey": [
      "Ronde 1: dp1=dpia_required, dp2=low_risk.",
      "Ronde 2: zdr+eer+pseu+ret AAN, inf UIT.",
      "Ronde 3: fg+reg AAN, rest=consult_ap."
    ],
    "commonMistakes": [
      "Denken dat een privacyverklaring op de website een DPIA overbodig maakt."
    ],
    "rubric": {
      "beginner": "Herkent opvallende privacyrisico’s met hulp.",
      "developing": "Voert zelfstandig de DPIA-drempeltoets uit en selecteert Privacy-by-Design maatregelen.",
      "proficient": "Adviseert juridisch en technisch scherp over Mini-DPIA, AI-dataretentie en AVG art. 35/36."
    }
  }
});
