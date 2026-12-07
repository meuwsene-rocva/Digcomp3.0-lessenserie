/**
 * DigComp 3.0 MBO Lessenserie — n2-p5-w3 (Slimme Werkplek-Verbeteraar)
 * Classic IIFE-free registration via window.DigComp.registerLesson() (offline/file:// compatible).
 */
window.DigComp.registerLesson({
  "id": "n2-p5-w3",
  "level": 2,
  "pillar": 5,
  "pillarAnchor": 5,
  "week": 3,
  "title": "Slimme Werkplek-Verbeteraar",
  "subtitle": "Een knelpunt op stage analyseren en drie digitale tools inclusief AI vergelijken",
  "durationMinutes": 90,
  "competences": [
    "5.3"
  ],
  "loIds": [
    "LO5.3.07",
    "LO5.3.08",
    "LO5.3.09"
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
      "hookTitle": "Slimmer werken zonder fouten bij Klantbalie & Voorraad",
      "hookScenario": "Op je stage kost het dagelijks overtypen van bestellingen en het maken van afspraakherinneringen veel tijd én sluipen er tikfouten in. Je gebruikt slimme digitale processtappen en templates om het werk sneller en betrouwbaarder te maken.",
      "starterQuestions": [
        "Welke saaie herhalende taak op stage zou je graag slimmer en sneller aanpakken?",
        "Wanneer helpt een digitaal sjabloon of simpele automatisering, en wanneer moet een mens blijven kijken?"
      ],
      "learningGoals": [
        "Ik herken terugkerende knelpunten op de werkvloer die digitaal verbeterd kunnen worden.",
        "Ik ontwerp en test een slimme, stapsgewijze verbetering met een menselijke controlecheck.",
        "Ik voorkom dat automatisering fouten versnelt in plaats van oplost."
      ]
    },
    "instruction": {
      "minutes": 15,
      "demoTip": "Laat zien dat een goed sjabloon + automatische controle vaak meer tijd bespaart dan een ingewikkelde nieuwe app.",
      "cheatSheet": [
        {
          "title": "Slimmer werken op de werkvloer",
          "points": [
            "Kijk eerst waar tijd verloren gaat of fouten ontstaan.",
            "Gebruik vaste sjablonen en duidelijke beslisregels.",
            "Test je verbetering op uitzonderingen voordat het hele team ermee werkt."
          ]
        }
      ]
    },
    "game": {
      "minutes": 50,
      "engine": "m12",
      "title": "Slimme Werkplek-Verbeteraar",
      "introText": "Ontwerp en test 3 slimme werkvloer-verbeteringen in de Slimme Werkplek-Verbeteraar!",
      "stages": [
        {
          "title": "Ronde 1: Basis — Afspraakherinnering zonder no-shows",
          "hints": [
            "Volgorde: Afspraak opslaan → 24 uur vooraf controle → Automatische herinnering sturen → ALS afmelding → lege plek direct melden aan balie."
          ],
          "missionTitle": "Verminder gemiste afspraken met een slimme herinneringsflow",
          "instruction": "Zet de 4 juiste stappen in volgorde en test op beide klantgevallen.",
          "blocks": [
            {
              "id": "a1",
              "label": "1. Leg afspraak vast in digitale agenda",
              "kind": "action"
            },
            {
              "id": "a2",
              "label": "2. Stuur 24 uur vooraf korte herinneringsmail/SMS",
              "kind": "action"
            },
            {
              "id": "a3",
              "label": "3. ALS klant annuleert → geef plek direct vrij in agenda",
              "kind": "condition"
            },
            {
              "id": "a4",
              "label": "4. MENSELIJKE CONTROLE: baliemedewerker belt wachtlijstklant",
              "kind": "human"
            },
            {
              "id": "a5",
              "label": "Stuur 10 spam-berichten per uur tot klant reageert",
              "kind": "action"
            }
          ],
          "expectedSequence": [
            "a1",
            "a2",
            "a3",
            "a4"
          ],
          "forbiddenBlockIds": [
            "a5"
          ],
          "testCases": [
            {
              "label": "Klant zegt 1 dag vooraf af",
              "input": "Annulering",
              "expectedOutput": "Tijdslot komt vrij en balie belt een klant van de wachtlijst.",
              "requireBlocksInOrder": [
                "a1",
                "a2",
                "a3",
                "a4"
              ]
            }
          ]
        },
        {
          "title": "Ronde 2: Kernmissie — Slim bestelformulier met foutcontrole",
          "hints": [
            "Volgorde: Klant vult formulier in → Controleer verplichte velden → Bevestig bestelling + ordernummer → Menselijke controle bij grote aantallen (>50)."
          ],
          "missionTitle": "Voorkom onvolledige bestellingen via een digitaal formulier",
          "instruction": "Bouw het bestelproces met automatische veldcontrole en menselijke check bij uitzonderingen.",
          "blocks": [
            {
              "id": "b1",
              "label": "1. Klant vult gestandaardiseerd bestelformulier in",
              "kind": "action"
            },
            {
              "id": "b2",
              "label": "2. ALS adres of aantal ontbreekt → toon direct melding",
              "kind": "condition"
            },
            {
              "id": "b3",
              "label": "3. MENSELIJKE CONTROLE: controleer grote bestellingen (> 50 stuks)",
              "kind": "human"
            },
            {
              "id": "b4",
              "label": "4. Stuur automatische orderbevestiging met leverdatum",
              "kind": "action"
            }
          ],
          "expectedSequence": [
            "b1",
            "b2",
            "b3",
            "b4"
          ],
          "testCases": [
            {
              "label": "Onvolledig formulier",
              "input": "Huisnummer vergeten",
              "expectedOutput": "Formulier vraagt direct om huisnummer voordat order wordt verstuurd.",
              "requireBlocksInOrder": [
                "b1",
                "b2"
              ]
            },
            {
              "label": "Grote schoolorder (80 stuks)",
              "input": "Aantal = 80",
              "expectedOutput": "Medewerker checkt voorraad vóór bevestiging.",
              "requireBlocksInOrder": [
                "b1",
                "b3",
                "b4"
              ]
            }
          ]
        },
        {
          "title": "Ronde 3: Verdieping — AI-hulp bij veelgestelde vragen (FAQ) slim inzetten",
          "hints": [
            "Volgorde: Verzamel top-10 klantvragen → Maak concept met lokale AI (zonder klantdata) → Menselijke controle door teamleider → Publiceer overzichtelijke FAQ."
          ],
          "missionTitle": "Verlaag telefoondruk met een gecontroleerde FAQ-pagina",
          "instruction": "Zet het vernieuwingsproces in de veilige, creatieve volgorde en test de uitkomst.",
          "blocks": [
            {
              "id": "c1",
              "label": "1. Verzamel de 10 meest gestelde klantvragen (zonder namen)",
              "kind": "action"
            },
            {
              "id": "c2",
              "label": "2. Maak eerste B1-conceptantwoorden met AI-schrijfhulp",
              "kind": "action"
            },
            {
              "id": "c3",
              "label": "3. MENSELIJKE CONTROLE: controleer openingstijden, prijzen & voorwaarden",
              "kind": "human"
            },
            {
              "id": "c4",
              "label": "4. Publiceer duidelijke FAQ op website en balie-QR",
              "kind": "action"
            },
            {
              "id": "c5",
              "label": "Publiceer AI-antwoorden direct zonder ze na te lezen",
              "kind": "action"
            }
          ],
          "expectedSequence": [
            "c1",
            "c2",
            "c3",
            "c4"
          ],
          "forbiddenBlockIds": [
            "c5"
          ],
          "testCases": [
            {
              "label": "Klant zoekt openingstijden",
              "input": "FAQ-bezoek",
              "expectedOutput": "Vindt direct gecontroleerde openingstijden zonder te hoeven bellen.",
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
        "Hoe bespaar je tijd op de werkvloer zonder dat klanten zich afgescheept voelen?"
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
        "teacherRole": "Laat zien dat een goed sjabloon + automatische controle vaak meer tijd bespaart dan een ingewikkelde nieuwe app."
      },
      {
        "minutes": "25-75",
        "activity": "Praktische HTML-game (Slimme Werkplek-Verbeteraar)",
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
      "Welke klus op jouw stageplek zou direct profiteren van een goed digitaal formulier of FAQ?"
    ],
    "differentiation": {
      "support": "Lees de testcases onderaan als hint voor de juiste volgorde.",
      "challenge": "Laat studenten één extra controle-stap bedenken voor Ronde 2."
    },
    "solutionKey": [
      "Ronde 1: a1→a2→a3→a4 (geen a5).",
      "Ronde 2: b1→b2→b3→b4.",
      "Ronde 3: c1→c2→c3→c4 (geen c5)."
    ],
    "commonMistakes": [
      "Bevestiging versturen vóór de menselijke controle."
    ],
    "rubric": {
      "beginner": "Bouwt een basis-werkflow met hulp.",
      "developing": "Ontwerpt logische digitale verbeteringen met foutcontroles.",
      "proficient": "Combineert creativiteit, sjablonen en menselijke kwaliteitscontrole tot betrouwbare verbeteringen."
    }
  }
});
