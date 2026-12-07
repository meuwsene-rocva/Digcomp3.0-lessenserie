/**
 * DigComp 3.0 MBO Lessenserie — n4-p3-w4 (Workflow- & AI-Automatisering Studio)
 * Classic IIFE-free registration via window.DigComp.registerLesson() (offline/file:// compatible).
 */
window.DigComp.registerLesson({
  "id": "n4-p3-w4",
  "level": 4,
  "pillar": 3,
  "pillarAnchor": 3,
  "week": 4,
  "title": "Workflow- & AI-Automatisering Studio",
  "subtitle": "Bedrijfsworkflow automatiseren met human-oversight poort, ML-keuze en validatietests",
  "durationMinutes": 90,
  "competences": [
    "3.4"
  ],
  "loIds": [
    "LO3.4.25",
    "LO3.4.26",
    "LO3.4.28",
    "LO3.4.33",
    "LO3.4.34",
    "LO3.4.38"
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
      "hookTitle": "Workflow- & AI-Automatisering Studio met Human-Oversight Architectuur",
      "hookScenario": "Als specialist ontwerp je robuuste, controleerbare automatiseringsketens waarin AI-classificatie, AVG-filtering, drempelwaarden, audit-logging én expliciet menselijk toezicht (EU AI Act Art. 14) architectonisch zijn verankerd.",
      "starterQuestions": [
        "Wat houdt \"Human-in-the-loop\" versus \"Human-on-the-loop\" in bij bedrijfsautomatisering?",
        "Welke 3 faalwijzen moet je vooraf testen voordat een geautomatiseerde beslisflow in productie gaat?"
      ],
      "learningGoals": [
        "Ik architecteer complexe, event-gedreven automatiseringsflows met validatie, privacy-gate en menselijk toezicht.",
        "Ik voorkom autonome AI-besluitvorming bij hoog-risico dossiers (AVG art. 22 / EU AI Act).",
        "Ik test workflows systematisch op edge cases, fallback-routes en audit-traceerbaarheid."
      ]
    },
    "instruction": {
      "minutes": 15,
      "demoTip": "Koppel elke \"MENSELIJKE CONTROLE\"-stap in M12 aan EU AI Act Art. 14 (Human Oversight): de mens moet kunnen ingrijpen, overrulen én begrijpen waarom het systeem een voorstel doet.",
      "cheatSheet": [
        {
          "title": "Human-Oversight Architectuur (MBO-4)",
          "points": [
            "1. Input-validatie & AVG-pseudonimisering vóór elke AI-stap.",
            "2. Duidelijke vertrouwensscore- of risicodrempel (ALS risico hoog OF score < 85% → mens).",
            "3. Menselijke eindbeslissing met override-bevoegdheid.",
            "4. Volledige, onveranderbare auditlog voor achteraf verantwoording."
          ]
        }
      ]
    },
    "game": {
      "minutes": 50,
      "engine": "m12",
      "title": "Workflow- & AI-Automatisering Studio",
      "introText": "Bouw en simuleer 3 bedrijfskritische workflows in de Workflow- & AI-Automatisering Studio!",
      "stages": [
        {
          "title": "Ronde 1: Basis — Klantkrediet / betalingsregeling met AVG art. 22-waarborg",
          "hints": [
            "Volgorde: Aanvraag valideren → Risico-indicator berekenen → ALS afwijzing dreigt of twijfel → Menselijke beoordeling (nooit volledig automatisch afwijzen!) → Besluit uitleggen & loggen."
          ],
          "missionTitle": "Ontwerp een AVG-conforme betalingsregeling-workflow",
          "instruction": "Bouw de 4 veilige stappen op en sluit volledig geautomatiseerde afwijzing zonder mens uit!",
          "blocks": [
            {
              "id": "v1",
              "label": "1. Valideer aanvraaggegevens en haal betaalhistorie op",
              "kind": "action"
            },
            {
              "id": "v2",
              "label": "2. ALS score onder grens OF bijzondere omstandigheid → routeer naar adviseur",
              "kind": "condition"
            },
            {
              "id": "v3",
              "label": "3. MENSELIJKE CONTROLE: financieel medewerker beoordeelt context & beslist (AVG art. 22)",
              "kind": "human"
            },
            {
              "id": "v4",
              "label": "4. Communiceer onderbouwd besluit met bezwaarroute en sla auditlog op",
              "kind": "action"
            },
            {
              "id": "v5",
              "label": "Wijs alle aanvragen onder score 70 direct automatisch af zonder uitleg",
              "kind": "action"
            }
          ],
          "expectedSequence": [
            "v1",
            "v2",
            "v3",
            "v4"
          ],
          "forbiddenBlockIds": [
            "v5"
          ],
          "testCases": [
            {
              "label": "Klant met tijdelijk inkomensverlies",
              "input": "Score = 62, toelichting toegevoegd",
              "expectedOutput": "Wordt niet blind afgewezen; adviseur beoordeelt persoonlijke situatie en legt besluit uit!",
              "requireBlocksInOrder": [
                "v1",
                "v2",
                "v3",
                "v4"
              ]
            }
          ]
        },
        {
          "title": "Ronde 2: Kernmissie — AI-documentverwerking met vertrouwensdrempel & PII-redactor",
          "hints": [
            "Volgorde: PII-scanner & pseudonimisering → AI-extractie + vertrouwensscore → ALS vertrouwensscore < 90% → Menselijke verificatie → Opslaan in ERP + auditlog."
          ],
          "missionTitle": "Bouw een foutbestendige AI-documentpipeline met confidence-threshold",
          "instruction": "Zet de 4 architectuurstappen in exact de veilige volgorde en draai alle testcases.",
          "blocks": [
            {
              "id": "d1",
              "label": "1. Strip/pseudonimiseer onnodige persoonsgegevens (privacy-by-design)",
              "kind": "action"
            },
            {
              "id": "d2",
              "label": "2. ALS AI-vertrouwensscore < 90% → plaats in handmatige verificatiewachtrij",
              "kind": "condition"
            },
            {
              "id": "d3",
              "label": "3. MENSELIJKE CONTROLE: specialist verifieert en corrigeert twijfelvelden",
              "kind": "human"
            },
            {
              "id": "d4",
              "label": "4. Schrijf gevalideerde gegevens naar ERP met tijdstempel & herkomstlog",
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
              "label": "Onduidelijke scan (confidence 71%)",
              "input": "Confidence = 71%",
              "expectedOutput": "Gepseudonimiseerd, opgevangen door drempelwaarde en handmatig geverifieerd!",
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
          "title": "Ronde 3: Verdieping — Fallback & \"Kill-Switch\" bij externe API-storing of drift",
          "hints": [
            "Volgorde: Monitor AI-foutpercentage & latentie → ALS afwijking > 5% (model drift) → Activeer fallback naar regelgebaseerde wachtrij → Menselijke incident-release door specialist → Documenteer & hertrain."
          ],
          "missionTitle": "Ontwerp veerkrachtige monitoring en noodrem (kill-switch) op AI-automatisering",
          "instruction": "Stel de 4 resilience-stappen op en test het drift-scenario.",
          "blocks": [
            {
              "id": "m1",
              "label": "1. Monitor continu uitkomstkwaliteit, bias-metrics en foutpercentage",
              "kind": "action"
            },
            {
              "id": "m2",
              "label": "2. ALS foutpercentage > 5% OF model drift → activeer automatische fallback-modus",
              "kind": "condition"
            },
            {
              "id": "m3",
              "label": "3. MENSELIJKE CONTROLE: specialist inspecteert afwijking en geeft herstart pas vrij na fix",
              "kind": "human"
            },
            {
              "id": "m4",
              "label": "4. Rapporteer incident in AI-register en update testset",
              "kind": "action"
            }
          ],
          "expectedSequence": [
            "m1",
            "m2",
            "m3",
            "m4"
          ],
          "testCases": [
            {
              "label": "Plotse stijging fouten na seizoenswissel (9%)",
              "input": "Foutpercentage = 9%",
              "expectedOutput": "Automatische fallback schakelt in; specialist onderzoekt oorzaak vóór herstart!",
              "requireBlocksInOrder": [
                "m1",
                "m2",
                "m3",
                "m4"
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
        "Waarom is een \"kill-switch / fallback-modus\" essentieel bij elke bedrijfs-AI in productie?"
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
        "teacherRole": "Koppel elke \"MENSELIJKE CONTROLE\"-stap in M12 aan EU AI Act Art. 14 (Human Oversight): de mens moet kunnen ingrijpen, overrulen én begrijpen waarom het systeem een voorstel doet."
      },
      {
        "minutes": "25-75",
        "activity": "Praktische HTML-game (Workflow- & AI-Automatisering Studio)",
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
      "Hoe leg je aan een manager uit dat 100% automatisering zonder menselijke controle vaak juridisch én financieel riskanter is dan 85% automatisering mét reviewgate?"
    ],
    "differentiation": {
      "support": "Bespreek kort wat \"model drift\" betekent (de werkelijkheid verandert, waardoor een oud AI-model steeds vaker fout zit).",
      "challenge": "Laat studenten bedenken welke 3 concrete KPI’s zij op een AI-monitoringdashboard zouden zetten."
    },
    "solutionKey": [
      "Ronde 1: v1→v2→v3→v4 (geen v5).",
      "Ronde 2: d1→d2→d3→d4.",
      "Ronde 3: m1→m2→m3→m4."
    ],
    "commonMistakes": [
      "AI-extractie uitvoeren vóór de privacy-pseudonimisering in Ronde 2."
    ],
    "rubric": {
      "beginner": "Bouwt een eenvoudige keten met steun.",
      "developing": "Integreert drempelwaarden, privacy-by-design en human-oversight correct.",
      "proficient": "Architecteert veerkrachtige, AVG- en EU AI Act-conforme automatiseringsketens met fallback."
    }
  }
});
