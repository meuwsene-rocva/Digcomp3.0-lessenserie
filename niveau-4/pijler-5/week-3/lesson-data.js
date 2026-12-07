/**
 * DigComp 3.0 MBO Lessenserie — n4-p5-w3 (Digitaal Verbeterproject (Human-Centric Design))
 * Classic IIFE-free registration via window.DigComp.registerLesson() (offline/file:// compatible).
 */
window.DigComp.registerLesson({
  "id": "n4-p5-w3",
  "level": 4,
  "pillar": 5,
  "pillarAnchor": 5,
  "week": 3,
  "title": "Digitaal Verbeterproject (Human-Centric Design)",
  "subtitle": "Ketenprobleem ontleden, ethische AI-afweging maken en procesverbetering simuleren",
  "durationMinutes": 90,
  "competences": [
    "5.3"
  ],
  "loIds": [
    "LO5.3.11",
    "LO5.3.12",
    "LO5.3.14",
    "LO5.3.15",
    "LO5.3.16"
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
      "hookTitle": "Digitaal Verbeterproject (Human-Centric Design & Procesvernieuwing)",
      "hookScenario": "Als projectleider/specialist leid je een mensgericht digitaal verbeterproject (5.3): van gebruikersobservatie en knelpuntanalyse tot een kleinschalig prototype, iteratieve test met echte werkvloergebruikers en verantwoorde opschaling mét borging van menselijke regie.",
      "starterQuestions": [
        "Waarom mislukken top-down IT-projecten die op de tekentafel zijn bedacht zonder de werkvloer te spreken?",
        "Hoe meet je na een pilot objectief of een digitale vernieuwing het werk echt beter en menselijker heeft gemaakt?"
      ],
      "learningGoals": [
        "Ik pas Human-Centric Design (observeren → definiëren → prototypen → testen → borgen) toe op digitale procesverbetering.",
        "Ik weeg menselijke impact, toegankelijkheid, duurzaamheid en AVG mee bij procesinnovatie.",
        "Ik test en valideer vernieuwingsketens iteratief op realistische gebruikersscenario’s."
      ]
    },
    "instruction": {
      "minutes": 15,
      "demoTip": "Koppel het Design Thinking / Human-Centric proces direct aan de uitvoerbare blokken in M12: zonder gebruikersvalidatie mag een prototype nooit direct organisatiebreed uitgerold worden.",
      "cheatSheet": [
        {
          "title": "Human-Centric Procesverbetering (MBO-4)",
          "points": [
            "1. Empathize & Analyse: meet het echte knelpunt op de werkvloer.",
            "2. Prototype & Randvoorwaarden: bouw klein, toegankelijk, AVG- & Green-IT-proof.",
            "3. Pilot & Menselijke Validatie: test met echte gebruikers (incl. uitzonderingen).",
            "4. Borging & Bijsturing: train team, monitor KPI’s en blijf verbeteren."
          ]
        }
      ]
    },
    "game": {
      "minutes": 50,
      "engine": "m12",
      "title": "Digitaal Verbeterproject (Human-Centric Design)",
      "introText": "Ontwerp en simuleer 3 mensgerichte verandertrajecten in Digitaal Verbeterproject (Human-Centric Design)!",
      "stages": [
        {
          "title": "Ronde 1: Basis — Human-Centric Design procesketen bouwen",
          "hints": [
            "Volgorde: Werkvloer observeren → Klein prototype met AVG/WCAG-check → Menselijke pilot met 5 echte gebruikers → Evalueren & gecontroleerd opschalen (zonder big-bang zonder test!)."
          ],
          "missionTitle": "Ontwerp de juiste aanpak voor het vernieuwen van de digitale werkbon-app",
          "instruction": "Plaats de 4 mensgerichte innovatiestappen in volgorde en laat de risicovolle big-bang zonder test weg.",
          "blocks": [
            {
              "id": "h1",
              "label": "1. Observeer 6 monteurs op de werkvloer en breng echte knelpunten in kaart",
              "kind": "action"
            },
            {
              "id": "h2",
              "label": "2. ALS concept voldoet aan WCAG, AVG & privacy-eisen → bouw klikbaar prototype",
              "kind": "condition"
            },
            {
              "id": "h3",
              "label": "3. MENSELIJKE CONTROLE: test 2 weken met pilotgroep en verwerk directe feedback",
              "kind": "human"
            },
            {
              "id": "h4",
              "label": "4. Schaal gefaseerd op met korte training en meet tijdsbesparing & werkplezier",
              "kind": "action"
            },
            {
              "id": "h5",
              "label": "Koop direct het duurste pakket en voer maandag zonder test voor iedereen in",
              "kind": "action"
            }
          ],
          "expectedSequence": [
            "h1",
            "h2",
            "h3",
            "h4"
          ],
          "forbiddenBlockIds": [
            "h5"
          ],
          "testCases": [
            {
              "label": "Handschoen-bediening op bouwplaats",
              "input": "Pilotfeedback monteurs",
              "expectedOutput": "Te kleine knoppen ontdekt in pilot en vergroot vóór volledige uitrol!",
              "requireBlocksInOrder": [
                "h1",
                "h2",
                "h3",
                "h4"
              ]
            }
          ]
        },
        {
          "title": "Ronde 2: Kernmissie — Dienstverlening herontwerpen met optionele AI + menselijke route",
          "hints": [
            "Volgorde: Analyseer uitval & klachten → Bied snelle digitale route + duidelijke knop naar menselijke medewerker → Menselijke controle bij complexe/kwetsbare gevallen → Meet klanttevredenheid & inclusie."
          ],
          "missionTitle": "Herontwerp een vastgelopen digitaal aanvraagloket mensgericht",
          "instruction": "Bouw het inclusieve herontwerp in de juiste volgorde en draai de simulatie.",
          "blocks": [
            {
              "id": "d1",
              "label": "1. Analyseer waar aanvragers vastlopen (inclusief ouderen & NT2-gebruikers)",
              "kind": "action"
            },
            {
              "id": "d2",
              "label": "2. ALS aanvraag complex of spoedeisend is → bied directe knop \"Spreek medewerker\"",
              "kind": "condition"
            },
            {
              "id": "d3",
              "label": "3. MENSELIJKE CONTROLE: balie-/klantadviseur handelt maatwerk empathisch af",
              "kind": "human"
            },
            {
              "id": "d4",
              "label": "4. Evalueer maandelijks zowel doorlooptijd als toegankelijkheid & klantscore",
              "kind": "action"
            }
          ],
          "expectedSequence": [
            "d1",
            "d2",
            "d3",
            "d4"
          ],
          "testCases": [
            {
              "label": "Kwetsbare burger met complexe aanvraag",
              "input": "Uitzonderingssituatie",
              "expectedOutput": "Loopt niet vast in chatbot-loop maar wordt direct geholpen door een medewerker!",
              "requireBlocksInOrder": [
                "d1",
                "d2",
                "d3",
                "d4"
              ]
            }
          ]
        },
        {
          "title": "Ronde 3: Verdieping — Continu verbeteren (PDCA) na livegang met ethische rem",
          "hints": [
            "Volgorde: Verzamel geanonimiseerde gebruiks- en foutdata → ALS onbedoelde bias of hoge werkdruk optreedt → Stop opschaling & onderzoek met gebruikers → Menselijke besluitvorming MT+OR → Voer verbetering door."
          ],
          "missionTitle": "Bouw een PDCA-verbetercyclus met ethische noodrem",
          "instruction": "Stel de 4 borgingsstappen in juiste volgorde op en test de ethische rem.",
          "blocks": [
            {
              "id": "c1",
              "label": "1. Meet na livegang zowel efficiëntie, foutkans, CO₂ als medewerkerstevredenheid",
              "kind": "action"
            },
            {
              "id": "c2",
              "label": "2. ALS uitval, bias of werkdruk stijgt → pauzeer uitrol en analyseer oorzaak",
              "kind": "condition"
            },
            {
              "id": "c3",
              "label": "3. MENSELIJKE CONTROLE: bespreek bijsturing samen met team, OR en gebruikers",
              "kind": "human"
            },
            {
              "id": "c4",
              "label": "4. Voer gerichte verbetering door en documenteer leerpunten voor volgende cyclus",
              "kind": "action"
            }
          ],
          "expectedSequence": [
            "c1",
            "c2",
            "c3",
            "c4"
          ],
          "testCases": [
            {
              "label": "Onverwachte stijging werkdruk (+25%)",
              "input": "Team-signaal week 3",
              "expectedOutput": "Uitrol gepauzeerd, samen met team aangepast vóór verdere opschaling!",
              "requireBlocksInOrder": [
                "c1",
                "c2",
                "c3",
                "c4"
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
        "Welke waardevolle fout werd in Ronde 1 op tijd ontdekt puur door 2 weken met echte monteurs te testen?"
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
        "teacherRole": "Koppel het Design Thinking / Human-Centric proces direct aan de uitvoerbare blokken in M12: zonder gebruikersvalidatie mag een prototype nooit direct organisatiebreed uitgerold worden."
      },
      {
        "minutes": "25-75",
        "activity": "Praktische HTML-game (Digitaal Verbeterproject (Human-Centric Design))",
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
      "Waarom moet een KPI-dashboard voor digitale innovatie naast \"snelheid/kosten\" ook altijd \"werkplezier & inclusie\" meten?"
    ],
    "differentiation": {
      "support": "Koppel de 4 blokken kort aan Plan – Do – Check – Act (PDCA).",
      "challenge": "Laat studenten een verbetervoorstel uit hun eigen BPV-bedrijf schetsen in 4 Human-Centric stappen."
    },
    "solutionKey": [
      "Ronde 1: h1→h2→h3→h4 (geen h5).",
      "Ronde 2: d1→d2→d3→d4.",
      "Ronde 3: c1→c2→c3→c4."
    ],
    "commonMistakes": [
      "De big-bang invoering zonder test aanvinken in Ronde 1."
    ],
    "rubric": {
      "beginner": "Zet basisstappen op volgorde met hulp.",
      "developing": "Past Human-Centric Design en PDCA zelfstandig toe op digitale verbeterprojecten.",
      "proficient": "Ontwerpt mensgerichte, inclusieve en toetsbare verandertrajecten op middenkaderniveau."
    }
  }
});
