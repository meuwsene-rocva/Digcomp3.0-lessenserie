/**
 * DigComp 3.0 MBO Lessenserie — n3-p5-w3 (Innovatie-Sprint Simulator)
 * Classic IIFE-free registration via window.DigComp.registerLesson() (offline/file:// compatible).
 */
window.DigComp.registerLesson({
  "id": "n3-p5-w3",
  "level": 3,
  "pillar": 5,
  "pillarAnchor": 5,
  "week": 3,
  "title": "Innovatie-Sprint Simulator",
  "subtitle": "Praktijkprobleem mensgericht oplossen door tools en AI ethisch te combineren",
  "durationMinutes": 90,
  "competences": [
    "5.3"
  ],
  "loIds": [
    "LO5.3.07",
    "LO5.3.08",
    "LO5.3.11",
    "LO5.3.12",
    "LO5.3.13"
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
      "hookTitle": "Innovatie-Sprint Simulator: slimme AI-afweging op de werkvloer",
      "hookScenario": "Jouw afdeling houdt een Innovatie-Sprint om wachttijden te verkorten en werk leuker te maken. Jij ontwerpt een veilige AI-ondersteunde innovatie-pitch, weegt kansen tegen risico’s af en corrigeert overdreven AI-aannames voordat je het voorstelt aan de teamleider.",
      "starterQuestions": [
        "Wanneer is AI echt de slimste oplossing voor een probleem, en wanneer werkt een simpele checklist of formulier beter?",
        "Hoe voorkom je dat een innovatie-idee sneuvelt op privacy (AVG) of gebrek aan draagvlak bij collega’s?"
      ],
      "learningGoals": [
        "Ik zet digitale technologie en AI creatief in om een concreet werkvloerprobleem op te lossen (5.3).",
        "Ik weeg baten, privacyrisico’s en menselijke controle nuchter tegen elkaar af.",
        "Ik verifieer en scherp een AI-ondersteund innovatievoorstel aan tot een haalbare pilot."
      ]
    },
    "instruction": {
      "minutes": 15,
      "demoTip": "Introduceer de 3-vragen innovatiecheck: 1) Welk echt probleem lost het op? 2) Is het AVG- en mensveilig? 3) Hoe testen we klein (pilot)?",
      "cheatSheet": [
        {
          "title": "Verantwoorde Innovatie-Sprint (MBO-3)",
          "points": [
            "Start altijd vanuit het echte knelpunt van collega’s/klanten, niet vanuit \"we moeten iets met AI\".",
            "Begin met een kleine, meetbare pilot van 2 weken met menselijke evaluatie.",
            "Haal ongefundeerde besparingsbeloftes en privacyrisico’s direct uit elk AI-voorstel."
          ]
        }
      ]
    },
    "game": {
      "minutes": 50,
      "engine": "m10",
      "title": "Innovatie-Sprint Simulator",
      "introText": "Ontwerp en toets 3 innovatiepilots in de Innovatie-Sprint Simulator!",
      "stages": [
        {
          "title": "Ronde 1: Basis — Innovatie-pitch voor snellere klachtafhandeling opstellen",
          "hints": [
            "Haal het klant-BSN/e-mail uit de prompt.",
            "Selecteer de 2 goede bouwblokken (Kleine pilot + Menselijk toezicht), genereer en herstel de onrealistische AI-claim."
          ],
          "missionTitle": "Stel een realistisch pilotvoorstel op voor de klantenservice",
          "instruction": "Anonimiseer de prompt, kies de juiste innovatie-eisen, genereer en herstel de AI-overdrijving.",
          "initialPrompt": "Bedenk een innovatiepilot voor snellere afhandeling van klachten (voorbeeldklant: s.kok@mail.nl).",
          "promptBlocks": [
            {
              "id": "p1",
              "label": "Scope: kleine 2-weken pilot met meetbaar doel (reactietijd)",
              "snippet": "Ontwerp een kleinschalige pilot van 2 weken met duidelijke meting.",
              "required": true
            },
            {
              "id": "p2",
              "label": "Veiligheid: mens blijft eindverantwoordelijk & AVG-proof",
              "snippet": "Borg menselijke eindcontrole en geen persoonsgegevens in publieke tools.",
              "required": true
            },
            {
              "id": "p3",
              "label": "Vervang het hele klantenserviceteam direct door een bot",
              "snippet": "Ontsla alle medewerkers.",
              "forbidden": true,
              "reason": "Onrealistisch en ondermijnt mensgerichte dienstverlening."
            }
          ],
          "aiDraftIssues": [
            {
              "id": "a1",
              "flawedText": "Met deze bot verlagen we de kosten binnen 1 dag met 99% zonder enige training of controle.",
              "correctedText": "Met een 2-weken pilot testen we eerst op veelgestelde vragen; medewerkers controleren antwoorden en meten of de wachttijd met 20% daalt.",
              "explanation": "Onrealistische hype omgezet naar een nuchter, toetsbaar pilotplan."
            }
          ]
        },
        {
          "title": "Ronde 2: Kernmissie — Slimme inwerk-assistent ontwerpen zonder datalek",
          "hints": [
            "Kies de 2 verplichte bouwblokken (Alleen openbare/interne handleidingen + Evaluatie met stagiairs), genereer en corrigeer beide AI-valkuilen."
          ],
          "missionTitle": "Ontwerp een interactieve inwerkgids voor nieuwe vakcollega’s",
          "instruction": "Configureer de prompt, genereer en herstel zowel het veiligheids- als het privacygebrek.",
          "initialPrompt": "Ontwerp een digitale inwerk-assistent die nieuwe collega’s wegwijs maakt op de afdeling.",
          "promptBlocks": [
            {
              "id": "b1",
              "label": "Bronnen: uitsluitend goedgekeurde handleidingen (geen wachtwoorden)",
              "snippet": "Gebruik alleen geverifieerde werkinstructies.",
              "required": true
            },
            {
              "id": "b2",
              "label": "Inclusie: test de pilot met 3 nieuwe collega’s voor feedback",
              "snippet": "Plan gebruikersfeedback in na week 1.",
              "required": true
            }
          ],
          "aiDraftIssues": [
            {
              "id": "i1",
              "flawedText": "Zet alle wifi-wachtwoorden en alarmsleutels in de chatbot zodat iedereen ze snel kan opvragen.",
              "correctedText": "De assistent verwijst voor toegangscodes altijd naar de beveiligde wachtwoordkluis / teamleider — nooit in een chatbot.",
              "explanation": "Beveiligingsgeheimen horen nooit in een kennisbank-chatbot!"
            },
            {
              "id": "i2",
              "flawedText": "De bot vervangt de praktijkbegeleider volledig gedurende de eerste maand.",
              "correctedText": "De assistent beantwoordt snelle zoekvragen en geeft de praktijkbegeleider juist meer tijd voor persoonlijk coachen.",
              "explanation": "Technologie ondersteunt mensen in plaats van begeleiding te schrappen."
            }
          ]
        },
        {
          "title": "Ronde 3: Verdieping — Eerlijke afweging: wel of geen AI inzetten?",
          "hints": [
            "Haal het 06-nummer uit het invoervak.",
            "Selecteer het bouwblok \"Kies eenvoudigste passende techniek\", genereer en herstel het onnodig dure AI-advies."
          ],
          "missionTitle": "Kies de slimste, meest proportionele oplossing voor voorraadmeldingen",
          "instruction": "Schoon de prompt op, bouw de juiste afweging in, genereer en herstel het over-engineered AI-voorstel.",
          "initialPrompt": "We willen een seintje krijgen als papier onder 5 pakken zakt (app beheerder op 06-55667788).",
          "promptBlocks": [
            {
              "id": "c1",
              "label": "Proportionaliteit: kies simpele regelgebaseerde melding i.p.v. zware AI als dat volstaat",
              "snippet": "Kies de eenvoudigste, energiezuinige en betrouwbare oplossing.",
              "required": true
            },
            {
              "id": "c2",
              "label": "Koop een duur neuraal netwerk + camera’s voor €15.000",
              "snippet": "Gebruik dure AI-camera’s.",
              "forbidden": true,
              "reason": "Overkill! Een simpele drempelwaarde in de voorraadlijst volstaat."
            }
          ],
          "aiDraftIssues": [
            {
              "id": "m1",
              "flawedText": "Advies: installeer 4K AI-camera’s boven de printerkast om pakken papier te tellen (€15.000).",
              "correctedText": "Advies: gebruik een simpele automatische drempelmelding (< 5 pakken) in de bestaande voorraadtabel (€0 extra, duurzaam en betrouwbaar).",
              "explanation": "Slim innoveren betekent ook weten wanneer je géén zware AI nodig hebt!"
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
        "Waarom is \"weten wanneer je géén AI moet gebruiken\" een teken van hoge digitale vakvolwassenheid?"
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
        "teacherRole": "Introduceer de 3-vragen innovatiecheck: 1) Welk echt probleem lost het op? 2) Is het AVG- en mensveilig? 3) Hoe testen we klein (pilot)?"
      },
      {
        "minutes": "25-75",
        "activity": "Praktische HTML-game (Innovatie-Sprint Simulator)",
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
      "Welke kleinschalige 2-weken pilot zou jij op jouw stagebedrijf willen voorstellen?"
    ],
    "differentiation": {
      "support": "Bespreek samen waarom een simpele drempelregel (< 5 pakken) slimmer is dan AI-camera’s.",
      "challenge": "Laat studenten voor hun eigen stage een korte 1-minuut innovatiepitch uitwerken."
    },
    "solutionKey": [
      "Ronde 1: Verwijder mail, p1+p2, fix 99%-hype.",
      "Ronde 2: b1+b2, fix wachtwoorden in bot + begeleider vervangen.",
      "Ronde 3: Verwijder 06, c1 (geen c2), fix €15.000 AI-camera’s."
    ],
    "commonMistakes": [
      "Denken dat de duurste AI-oplossing altijd de beste innovatie is."
    ],
    "rubric": {
      "beginner": "Verbetert een concept met aanwijzingen.",
      "developing": "Weegt haalbaarheid, AVG en proportionaliteit zelfstandig af.",
      "proficient": "Ontwerpt mensgerichte, veilige en realistische innovatiepilots op MBO-3 niveau."
    }
  }
});
