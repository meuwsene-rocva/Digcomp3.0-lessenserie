/**
 * DigComp 3.0 MBO Lessenserie — n2-p3-w4 (Stroomschema & Werkvloer-Bot)
 * Classic IIFE-free registration via window.DigComp.registerLesson() (offline/file:// compatible).
 */
window.DigComp.registerLesson({
  "id": "n2-p3-w4",
  "level": 2,
  "pillar": 3,
  "pillarAnchor": 3,
  "week": 4,
  "title": "Stroomschema & Werkvloer-Bot",
  "subtitle": "Een werktaak opknippen in stappen en automatiseren met ALS/DAN en lussen",
  "durationMinutes": 90,
  "competences": [
    "3.4"
  ],
  "loIds": [
    "LO3.4.18",
    "LO3.4.19",
    "LO3.4.20",
    "LO3.4.22",
    "LO3.4.24"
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
      "hookTitle": "Slimme werkstroom in Logistiek Sorteercentrum SnelPak",
      "hookScenario": "Elke ochtend komen honderden pakketten binnen, waaronder breekbare en gekoelde zendingen. Je ontwerpt een logisch stroomschema en een eenvoudige werkvloer-bot die pakketten sorteert én bij twijfel een menselijke collega waarschuwt.",
      "starterQuestions": [
        "Wat is een algoritme in het dagelijks leven (bijv. een recept of sorteerregel)?",
        "Waarom moet een automatische sorteerbot bij een onleesbaar etiket altijd een mens inschakelen?"
      ],
      "learningGoals": [
        "Ik breek een werkvloertaak op in duidelijke stappen, beslispunten (ALS-DAN) en herhalingen.",
        "Ik bouw een uitvoerbare workflow in de juiste volgorde en test die op praktijkcases.",
        "Ik bouw een menselijke controlepoort in voor uitzonderingen en foutafhandeling."
      ]
    },
    "instruction": {
      "minutes": 15,
      "demoTip": "Leg uit dat computational thinking niet direct \"moeilijk programmeren\" is, maar logisch stappen en ALS-DAN regels testen.",
      "cheatSheet": [
        {
          "title": "Algoritme bouwen in 4 bouwstenen",
          "points": [
            "1. Invoer (wat komt er binnen?).",
            "2. Beslispunt (ALS voorwaarde DAN actie).",
            "3. Menselijke controle bij twijfel of hoge waarde.",
            "4. Uitvoer / logboek."
          ]
        }
      ]
    },
    "game": {
      "minutes": 50,
      "engine": "m12",
      "title": "Stroomschema & Werkvloer-Bot",
      "introText": "Bouw en test 3 uitvoerbare werkstromen in de Stroomschema & Werkvloer-Bot Sandbox van SnelPak.",
      "stages": [
        {
          "title": "Ronde 1: Basis — Pakket-inname stroomschema",
          "hints": [
            "Begin met \"1. Scan barcode van pakket\".",
            "Dan de ALS-stap voor schade, daarna sorteren op band, en eindig met status opslaan.",
            "Laat \"Zonder scannen in vrachtwagen gooien\" weg!"
          ],
          "missionTitle": "Bouw het basisstroomschema voor pakketinname",
          "instruction": "Voeg de 4 juiste blokken in de goede volgorde toe en voer de simulatie uit.",
          "blocks": [
            {
              "id": "scan",
              "label": "1. Scan barcode bij ontvangst",
              "kind": "action"
            },
            {
              "id": "dmg",
              "label": "2. ALS doos beschadigd → zet apart voor schadefoto",
              "kind": "condition"
            },
            {
              "id": "belt",
              "label": "3. Plaats onbeschadigd pakket op juiste sorteerband",
              "kind": "action"
            },
            {
              "id": "log",
              "label": "4. Registreer status \"Ontvangen\" in systeem",
              "kind": "action"
            },
            {
              "id": "skip",
              "label": "Zonder scannen direct in de bus laden",
              "kind": "action"
            }
          ],
          "expectedSequence": [
            "scan",
            "dmg",
            "belt",
            "log"
          ],
          "forbiddenBlockIds": [
            "skip"
          ],
          "testCases": [
            {
              "label": "Beschadigde doos",
              "input": "Pakket #402 (deuk)",
              "expectedOutput": "Apart gezet voor schadefoto vóór verzending.",
              "requireBlocksInOrder": [
                "scan",
                "dmg"
              ]
            },
            {
              "label": "Normaal pakket",
              "input": "Pakket #403 (intact)",
              "expectedOutput": "Gescand, gesorteerd en netjes geregistreerd.",
              "requireBlocksInOrder": [
                "scan",
                "belt",
                "log"
              ]
            }
          ]
        },
        {
          "title": "Ronde 2: Kernmissie — Retour-bot met menselijke controle",
          "hints": [
            "Volgorde: Ordernummer lezen → ALS bedrag > €100 → Menselijke controle → Terugbetaling uitvoeren.",
            "Voeg géén \"Automatisch alles zonder check terugbetalen\" toe."
          ],
          "missionTitle": "Ontwerp een veilige retour-workflow met menselijke tussenkomst",
          "instruction": "Bouw de retourstroom inclusief de menselijke controlepoort voor dure retouren en test alle cases.",
          "blocks": [
            {
              "id": "read",
              "label": "1. Lees retouraanvraag en ordernummer",
              "kind": "action"
            },
            {
              "id": "check",
              "label": "2. ALS aankoopbedrag > €100 → markeer voor controle",
              "kind": "condition"
            },
            {
              "id": "human",
              "label": "3. MENSELIJKE CONTROLE: medewerker checkt ontvangen product",
              "kind": "human"
            },
            {
              "id": "pay",
              "label": "4. Keur terugbetaling goed en stuur bevestiging",
              "kind": "action"
            },
            {
              "id": "auto",
              "label": "Betaal direct automatisch terug zonder controle",
              "kind": "action"
            }
          ],
          "expectedSequence": [
            "read",
            "check",
            "human",
            "pay"
          ],
          "forbiddenBlockIds": [
            "auto"
          ],
          "testCases": [
            {
              "label": "Dure retour (€250)",
              "input": "Order €250",
              "expectedOutput": "Medewerker controleert eerst de inhoud voordat geld wordt teruggestort.",
              "requireBlocksInOrder": [
                "read",
                "check",
                "human",
                "pay"
              ]
            }
          ]
        },
        {
          "title": "Ronde 3: Verdieping — Koelketen-bewaking met herhaallus",
          "hints": [
            "Begin met temperatuursensor lezen → HERHAAL elke 15 min → ALS > 7°C → waarschuw medewerker → log meting."
          ],
          "missionTitle": "Bouw een automatische koelcel-bewaker met alarm",
          "instruction": "Stel de juiste herhaal- en alarmvolgorde samen en draai de simulatie.",
          "blocks": [
            {
              "id": "loop",
              "label": "1. HERHAAL elke 15 minuten: lees koelcelsensor uit",
              "kind": "action"
            },
            {
              "id": "temp",
              "label": "2. ALS temperatuur > 7°C → activeer storingsalarm",
              "kind": "condition"
            },
            {
              "id": "human",
              "label": "3. MENSELIJKE CONTROLE: controleer deurrubber & koelunit",
              "kind": "human"
            },
            {
              "id": "save",
              "label": "4. Sla HACCP-temperatuurlog op voor inspectie",
              "kind": "action"
            }
          ],
          "expectedSequence": [
            "loop",
            "temp",
            "human",
            "save"
          ],
          "testCases": [
            {
              "label": "Koelceldeur op kier (9°C)",
              "input": "Temp = 9°C",
              "expectedOutput": "Alarm gaat direct af; collega sluit deur en logt herstel.",
              "requireBlocksInOrder": [
                "loop",
                "temp",
                "human",
                "save"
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
        "Wat gaat er mis als een retour-bot zonder menselijke controle €250 terugboekt voor een lege doos?"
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
        "teacherRole": "Leg uit dat computational thinking niet direct \"moeilijk programmeren\" is, maar logisch stappen en ALS-DAN regels testen."
      },
      {
        "minutes": "25-75",
        "activity": "Praktische HTML-game (Stroomschema & Werkvloer-Bot)",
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
      "Welke terugkerende klus op jouw stage zou je in een 4-staps algoritme kunnen vangen?"
    ],
    "differentiation": {
      "support": "Laat studenten eerst de 4 blokken op papier nummeren en ze daarna toevoegen.",
      "challenge": "Laat studenten bedenken welke extra uitzondering (bijv. kapotte sensor) de koelcel-bot nog zou moeten afvangen."
    },
    "solutionKey": [
      "Ronde 1: scan → dmg → belt → log.",
      "Ronde 2: read → check → human → pay.",
      "Ronde 3: loop → temp → human → save."
    ],
    "commonMistakes": [
      "De menselijke controle na de uitbetaling zetten in plaats van ervoor."
    ],
    "rubric": {
      "beginner": "Bouwt met hulp een lineaire volgorde.",
      "developing": "Combineert condities en menselijke controle correct en test via simulatie.",
      "proficient": "Ontwerpt robuuste werkvloer-algoritmes inclusief foutafhandeling en toezicht."
    }
  }
});
