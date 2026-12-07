/**
 * DigComp 3.0 MBO Lessenserie — n3-p3-w4 (Routine-Automatisering Workbench)
 * Classic IIFE-free registration via window.DigComp.registerLesson() (offline/file:// compatible).
 */
window.DigComp.registerLesson({
  "id": "n3-p3-w4",
  "level": 3,
  "pillar": 3,
  "pillarAnchor": 3,
  "week": 4,
  "title": "Routine-Automatisering Workbench",
  "subtitle": "Terugkerende meldingen ontleden, beslisboom en blokkencode testen en ML-stappen herkennen",
  "durationMinutes": 90,
  "competences": [
    "3.4"
  ],
  "loIds": [
    "LO3.4.19",
    "LO3.4.22",
    "LO3.4.24",
    "LO3.4.32",
    "LO3.4.34"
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
      "hookTitle": "Repetitieve backoffice-taken automatiseren met veiligheidsgrenzen",
      "hookScenario": "Op de administratie worden wekelijks 60 inkoopfacturen handmatig overgetypt en klachtmails gesorteerd. Je ontwerpt geautomatiseerde workflows met ALS-DAN-vertakkingen, herhaallussen én verplichte menselijke goedkeuring boven risicogrenzen.",
      "starterQuestions": [
        "Welke kantoortaken zijn ideaal voor automatisering en welke vragen altijd om menselijk oordeel?",
        "Wat kan er misgaan als een automatische factuurbot zonder controle bedragen goedkeurt?"
      ],
      "learningGoals": [
        "Ik vertaal repetitieve backoffice-processen naar logische, testbare automatiseringsflows.",
        "Ik bouw foutafhandeling, drempelwaarden en menselijke controlepoorten (human-in-the-loop) in.",
        "Ik test workflows op randgevallen (edge cases) voordat ze live gaan."
      ]
    },
    "instruction": {
      "minutes": 15,
      "demoTip": "Benadruk \"human-in-the-loop\": automatisering doet het voorwerk (lezen, sorteren, matchen), de mens tekent af bij uitzonderingen of risico.",
      "cheatSheet": [
        {
          "title": "Veilige Automatisering (MBO-3)",
          "points": [
            "Valideer altijd eerst de invoer (IBAN, ordernummer, dubbele factuur).",
            "Bouw een drempelwaarde in (bijv. bedrag > €500 → menselijke controle).",
            "Log elke stap zodat achteraf controleerbaar is wat er gebeurd is."
          ]
        }
      ]
    },
    "game": {
      "minutes": 50,
      "engine": "m12",
      "title": "Routine-Automatisering Workbench",
      "introText": "Bouw en test 3 professionele kantoorautomatiseringen op de Routine-Automatisering Workbench!",
      "stages": [
        {
          "title": "Ronde 1: Basis — Automatische factuur-intake met dubbele-check",
          "hints": [
            "Volgorde: Factuur-PDF inlezen → Controleer match met ordernummer & dubbele factuur → ALS bedrag > €500 of afwijkend IBAN → Menselijke controle → Betaalbatch + auditlog."
          ],
          "missionTitle": "Automatiseer factuurverwerking zonder risico op spookfacturen",
          "instruction": "Stel de 4 veilige stappen op en laat de gevaarlijke \"blind betalen\"-stap weg.",
          "blocks": [
            {
              "id": "in",
              "label": "1. Lees leverancier, IBAN, ordernummer en bedrag uit factuur",
              "kind": "action"
            },
            {
              "id": "val",
              "label": "2. ALS ordernummer ontbreekt OF IBAN gewijzigd → blokkeer & markeer",
              "kind": "condition"
            },
            {
              "id": "hum",
              "label": "3. MENSELIJKE CONTROLE: administrateur keurt uitzonderingen & bedragen > €500 goed",
              "kind": "human"
            },
            {
              "id": "pay",
              "label": "4. Boek goedgekeurde factuur in en schrijf auditlog",
              "kind": "action"
            },
            {
              "id": "blind",
              "label": "Betaal elke binnengekomen PDF direct automatisch uit",
              "kind": "action"
            }
          ],
          "expectedSequence": [
            "in",
            "val",
            "hum",
            "pay"
          ],
          "forbiddenBlockIds": [
            "blind"
          ],
          "testCases": [
            {
              "label": "Spookfactuur met nieuw IBAN",
              "input": "€1.450, nieuw IBAN",
              "expectedOutput": "Geblokkeerd in stap 2 en ter controle voorgelegd aan administrateur!",
              "requireBlocksInOrder": [
                "in",
                "val",
                "hum"
              ]
            },
            {
              "label": "Geldige reguliere factuur",
              "input": "€320, bekend ordernr",
              "expectedOutput": "Gevalideerd, geboekt en gelogd.",
              "requireBlocksInOrder": [
                "in",
                "val",
                "pay"
              ]
            }
          ]
        },
        {
          "title": "Ronde 2: Kernmissie — Slimme klachtentriage met AI-concept & privacyfilter",
          "hints": [
            "Volgorde: Categoriseer klacht → Strip persoonsgegevens vóór AI-samenvatting → Menselijke controle & aanpassing → Stuur antwoord + log status."
          ],
          "missionTitle": "Automatiseer klachten-triage met AVG-filter en menselijke eindcheck",
          "instruction": "Plaats de 4 stappen in de veilige volgorde en draai de simulatie.",
          "blocks": [
            {
              "id": "cat",
              "label": "1. Classificeer urgentie (veiligheid/spoed krijgt prioriteit 1)",
              "kind": "condition"
            },
            {
              "id": "pii",
              "label": "2. Verwijder BSN/06/klantnaam voordat AI een conceptantwoord maakt",
              "kind": "action"
            },
            {
              "id": "hum",
              "label": "3. MENSELIJKE CONTROLE: medewerker verifieert feiten en toon",
              "kind": "human"
            },
            {
              "id": "send",
              "label": "4. Verstuur definitief antwoord en update klantticket",
              "kind": "action"
            }
          ],
          "expectedSequence": [
            "cat",
            "pii",
            "hum",
            "send"
          ],
          "testCases": [
            {
              "label": "Urgente klacht met 06-nummer",
              "input": "Defect product + 06",
              "expectedOutput": "Krijgt prioriteit 1, 06-nummer blijft privé en medewerker keurt antwoord goed.",
              "requireBlocksInOrder": [
                "cat",
                "pii",
                "hum",
                "send"
              ]
            }
          ]
        },
        {
          "title": "Ronde 3: Verdieping — Wekelijkse voorraad-herbevoorrading met lus & noodrem",
          "hints": [
            "Volgorde: HERHAAL per artikel → ALS voorraad < minimum → Bereken bestelvoorstel → Menselijke controle bij grote piek (> 3× normaal) → Verzend bestelling."
          ],
          "missionTitle": "Bouw een geautomatiseerde bestellus met afwijkingsrem",
          "instruction": "Configureer de herhaallus, conditie, noodrem (menselijke check) en bestelactie.",
          "blocks": [
            {
              "id": "lp",
              "label": "1. HERHAAL voor elk artikel in voorraadlijst: lees actuele stand",
              "kind": "action"
            },
            {
              "id": "if",
              "label": "2. ALS stand < minimumvoorraad → bereken bestelhoeveelheid",
              "kind": "condition"
            },
            {
              "id": "hm",
              "label": "3. MENSELIJKE CONTROLE: blokkeer & check afwijkende piek (> 3× normaal)",
              "kind": "human"
            },
            {
              "id": "ord",
              "label": "4. Stuur goedgekeurde bestellijst naar leverancier",
              "kind": "action"
            }
          ],
          "expectedSequence": [
            "lp",
            "if",
            "hm",
            "ord"
          ],
          "testCases": [
            {
              "label": "Foutieve sensorwaarde (piek 5000 stuks)",
              "input": "Bestelling = 5000",
              "expectedOutput": "Afwijkingsrem grijpt in: inkoper voorkomt miljoenenfout!",
              "requireBlocksInOrder": [
                "lp",
                "if",
                "hm",
                "ord"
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
        "Hoe had een simpele afwijkingsrem (\"menselijke controle bij > 3× normaal\") echte automatiseringsblunders in bedrijven kunnen voorkomen?"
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
        "teacherRole": "Benadruk \"human-in-the-loop\": automatisering doet het voorwerk (lezen, sorteren, matchen), de mens tekent af bij uitzonderingen of risico."
      },
      {
        "minutes": "25-75",
        "activity": "Praktische HTML-game (Routine-Automatisering Workbench)",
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
      "Welke routineklus op jouw stage zou jij eerst willen automatiseren, en welke drempelwaarde bouw je in?"
    ],
    "differentiation": {
      "support": "Kijk naar de kleurcodering van de blokken (paars=conditie, geel=menselijke controle).",
      "challenge": "Laat studenten bedenken welke logvelden (tijdstip, gebruiker, reden) in het auditlog moeten staan."
    },
    "solutionKey": [
      "Ronde 1: in→val→hum→pay (geen blind).",
      "Ronde 2: cat→pii→hum→send.",
      "Ronde 3: lp→if→hm→ord."
    ],
    "commonMistakes": [
      "AI-concept versturen vóór het strippen van persoonsgegevens."
    ],
    "rubric": {
      "beginner": "Bouwt een simpele keten met aanwijzingen.",
      "developing": "Integreert condities, privacyfilters en menselijke controle correct.",
      "proficient": "Ontwerpt veilige, op randgevallen geteste bedrijfsautomatiseringen."
    }
  }
});
