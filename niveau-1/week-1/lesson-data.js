/**
 * DigComp 3.0 MBO Lessenserie — n1-w1 (Startdesk: Zoek & Sorteer)
 * Classic IIFE-free registration via window.DigComp.registerLesson() (offline/file:// compatible).
 */
window.DigComp.registerLesson({
  "id": "n1-w1",
  "level": 1,
  "pillar": 0,
  "pillarAnchor": 1,
  "week": 1,
  "title": "Startdesk: Zoek & Sorteer",
  "subtitle": "Slim zoeken, nepadvertenties herkennen en bestanden ordenen",
  "durationMinutes": 90,
  "competences": [
    "1.1",
    "1.2",
    "1.3"
  ],
  "loIds": [
    "LO1.1.04",
    "LO1.1.05",
    "LO1.2.07",
    "LO1.3.05",
    "LO1.3.07"
  ],
  "aiFocus": "AI-Expliciet",
  "mboLinks": [
    "Entree Basis",
    "Loopbaan & Burgerschap",
    "Oriëntatie K0022"
  ],
  "ksaTags": [
    "Kennis",
    "Vaardigheid",
    "Houding"
  ],
  "phases": {
    "intro": {
      "minutes": 15,
      "hookTitle": "Je eerste ochtend achter de startdesk in het magazijn",
      "hookScenario": "Je loopt stage bij Sportmagazijn De Brink. Je begeleider vraagt of je de veiligheidsregels voor de heftruck opzoekt én de losse stagebestanden op de computer in nette mappen zet. Op het scherm staan reclame-links en losse bestanden met rommelige namen.",
      "starterQuestions": [
        "Waar klik jij meestal als eerste op als je iets zoekt op internet?",
        "Hoe vind je een foto of rooster terug als alles los op je bureaublad staat?"
      ],
      "learningGoals": [
        "Ik kan met duidelijke zoekwoorden de juiste informatie vinden en nepadvertenties herkennen.",
        "Ik kan bestanden hernoemen zonder verboden tekens en in de juiste map zetten.",
        "Ik weet dat een AI-antwoord fouten kan bevatten en controleer altijd de echte bron."
      ]
    },
    "instruction": {
      "minutes": 15,
      "demoTip": "Laat op het digibord zien hoe het woord \"Gesponsord\" boven een reclameresultaat staat en hoe je een bestand in Windows of Chromebook hernoemt zonder / of :.",
      "cheatSheet": [
        {
          "title": "Slim zoeken in 3 stappen",
          "points": [
            "Gebruik 2 of 3 belangrijke kernwoorden (bijv. handleiding magazijn veiligheid).",
            "Kijk naar het webadres (URL) en sla resultaten met \"Gesponsord\" over.",
            "Controleer een AI-samenvatting altijd met de echte handleiding van je bedrijf."
          ]
        },
        {
          "title": "Mappen en bestandsnamen",
          "points": [
            "Geef elk bestand een duidelijke naam, bijvoorbeeld: 2026-09_rooster.pdf.",
            "Gebruik nooit de tekens / \\ : * ? \" < > | in een bestandsnaam.",
            "Maak aparte mappen voor Rooster, Veiligheid en Stage."
          ]
        }
      ]
    },
    "game": {
      "minutes": 45,
      "engine": "capstone",
      "title": "Startdesk: Zoek & Sorteer",
      "introText": "Voer 3 praktische taken uit achter de startdesk: zoek eerst de goede werkinstructie, sorteer daarna de losse stagebestanden en maak in ronde 3 zelf een map aan.",
      "stages": [
        {
          "title": "Ronde 1: Basis — Zoek de echte werkinstructie",
          "subEngine": "m01",
          "hints": [
            "Typ het woord \"veiligheid\" of \"schoenen\" in de zoekbalk en klik op Zoeken.",
            "Resultaten met \"Gesponsord\" zijn reclame: markeer die als onbetrouwbaar/reclame.",
            "Pin het officiële document van Sportmagazijn De Brink vast als betrouwbare bron."
          ],
          "subConfig": {
            "missionTitle": "Zoek de veiligheidsposter voor het magazijn",
            "instruction": "Typ duidelijke zoekwoorden, klik op Zoeken, pin de 1 echte werkinstructie vast en markeer de 1 nepadvertentie.",
            "queryPlaceholder": "Typ bijv. magazijn veiligheid schoenen",
            "suggestedTerms": [
              "magazijn",
              "veiligheid",
              "schoenen"
            ],
            "requiredPinIds": [
              "n1w1-doc-ok"
            ],
            "requiredFlagIds": [
              "n1w1-doc-ad"
            ],
            "documents": [
              {
                "id": "n1w1-doc-ad",
                "title": "GRATIS Werkschoenen WINNEN! Klik nu!",
                "url": "http://gratis-schoenen-actie.klik.xyz",
                "docType": "Advertentie",
                "year": "2026",
                "isAd": true,
                "snippet": "Gesponsord — Vul snel je gegevens in voor gratis schoenen bij je eerste stage.",
                "trapReason": "Dit is een gesponsorde reclame-link en geen echte werkinstructie."
              },
              {
                "id": "n1w1-doc-ok",
                "title": "Werkinstructie Magazijn: Veiligheidsschoenen & Looppaden",
                "url": "intranet.sportmagazijn-debrink.nl/veiligheid/schoenen",
                "docType": "Handleiding",
                "year": "2026",
                "keywords": [
                  "magazijn",
                  "veiligheid",
                  "schoenen",
                  "looppaden"
                ],
                "snippet": "Officiële gids voor stagiairs: draag altijd S3-veiligheidsschoenen en blijf binnen de gele lijnen.",
                "detail": "Gecontroleerd door BHV-coördinator Sportmagazijn De Brink (versie 2026)."
              },
              {
                "id": "n1w1-doc-old",
                "title": "Oude folder verbouwing kantine 2019",
                "url": "archief.debrink.nl/2019/kantine",
                "docType": "Handleiding",
                "year": "2019",
                "keywords": [
                  "kantine",
                  "2019"
                ],
                "snippet": "Informatie over de tijdelijke koffiehoek in 2019.",
                "trapReason": "Dit gaat over de kantine uit 2019, niet over magazijnveiligheid."
              }
            ],
            "successSummary": "Goed gedaan! Je herkende de nepadvertentie en vond direct de officiële veiligheidsinstructie."
          }
        },
        {
          "title": "Ronde 2: Kernmissie — Orden de losse stagebestanden",
          "subEngine": "m03",
          "hints": [
            "Klik op een bestand rechts en klik daarna op de juiste map links (of kies de map in het keuzemenu).",
            "Het bestand \"rooster:week1.pdf\" heeft een dubbele punt (:) — dat mag niet! Hernoem het naar bijv. rooster_week1.pdf.",
            "Zet het rooster in Roosters, de veiligheidsregels in Veiligheid en het stageverslag in Stage."
          ],
          "subConfig": {
            "missionTitle": "Ruim het bureaublad van de startdesk op",
            "instruction": "Hernoem het bestand met het verboden teken (:) en zet alle 3 bestanden in de juiste map.",
            "folders": [
              {
                "id": "roosters",
                "name": "Roosters",
                "hint": "Werk- en stagetijden"
              },
              {
                "id": "veiligheid",
                "name": "Veiligheid",
                "hint": "BHV en werkinstructies"
              },
              {
                "id": "stage",
                "name": "Stage",
                "hint": "Verslagen en opdrachten voor school"
              }
            ],
            "files": [
              {
                "id": "f1",
                "name": "rooster:week1.pdf",
                "description": "Je werktijden voor maandag t/m vrijdag.",
                "needsRename": true,
                "renamePattern": "^[a-z0-9._-]+\\.pdf$",
                "renameHint": "Haal de dubbele punt (:) weg uit de naam, bijv. rooster_week1.pdf.",
                "targetFolder": "roosters",
                "targetFolderHint": "map Roosters"
              },
              {
                "id": "f2",
                "name": "bhv_magazijn.pdf",
                "description": "Nooduitgangen en regels voor veiligheidsschoenen.",
                "targetFolder": "veiligheid",
                "targetFolderHint": "map Veiligheid"
              },
              {
                "id": "f3",
                "name": "stageverslag_week1.docx",
                "description": "Korte opdracht voor je stagebegeleider.",
                "targetFolder": "stage",
                "targetFolderHint": "map Stage"
              }
            ],
            "successSummary": "Netjes opgeruimd! Alle stagebestanden staan op de goede plek zonder verboden tekens."
          }
        },
        {
          "title": "Ronde 3: Verdieping — AI-zoekhulp checken & eigen map maken",
          "subEngine": "m01",
          "hints": [
            "Zet \"AI-zoekhulp\" even AAN om te zien wat de AI-samenvatting zegt.",
            "De AI-samenvatting verzint een verkeerd noodnummer (0900-1234)! Markeer die AI-kaart als onbetrouwbaar.",
            "Pin het officiële BHV-overzicht met noodnummer 112 / intern 222 vast."
          ],
          "subConfig": {
            "missionTitle": "Controleer de AI-samenvatting op fouten",
            "instruction": "Zet de AI-zoekhulp aan, vergelijk het AI-antwoord met de echte bedrijfsbron, pin de echte bron vast en markeer de foute AI-samenvatting.",
            "queryPlaceholder": "Typ bijv. noodnummer brand",
            "suggestedTerms": [
              "noodnummer",
              "brand",
              "BHV"
            ],
            "requiredPinIds": [
              "n1w1-r3-ok"
            ],
            "requiredFlagIds": [
              "n1w1-r3-ai"
            ],
            "documents": [
              {
                "id": "n1w1-r3-ai",
                "title": "AI-Samenvatting: Wat doen bij brand in het magazijn?",
                "url": "ai-assistent.lokaal/antwoord",
                "docType": "AI-Samenvatting",
                "year": "2026",
                "isAi": true,
                "onlyInAiMode": false,
                "keywords": [
                  "noodnummer",
                  "brand",
                  "BHV"
                ],
                "snippet": "Bel bij brand eerst 0900-1234 en pak rustig je jas en laptop mee naar buiten.",
                "detail": "Let op: AI kan verkeerde noodnummers en gevaarlijk advies verzinnen!",
                "trapReason": "Fout AI-advies! Bij brand bel je 112/BHV en laat je spullen achter."
              },
              {
                "id": "n1w1-r3-ok",
                "title": "Officiële BHV-kaart Sportmagazijn De Brink (2026)",
                "url": "intranet.sportmagazijn-debrink.nl/bhv-kaart",
                "docType": "Officieel",
                "year": "2026",
                "keywords": [
                  "noodnummer",
                  "brand",
                  "BHV"
                ],
                "snippet": "Bij brand: sla alarm, bel 112 of intern BHV 222, laat spullen achter en ga naar verzamelplaats P2.",
                "detail": "Officiële goedgekeurde BHV-instructie."
              }
            ],
            "successSummary": "Slim gecontroleerd! Je trapte niet in het verzonnen AI-advies en koos de veilige bedrijfsbron."
          }
        }
      ]
    },
    "reflection": {
      "minutes": 15,
      "prompts": [
        "Hoe herken je een reclame-link of fout AI-antwoord?",
        "Welke fout maakte je bij het sorteren of hernoemen en hoe loste je het op?",
        "Hoe ga je jouw eigen school- en stagebestanden netjes bewaren?"
      ],
      "plenaryQuestions": [
        "Waarom mag je geen / of : in een bestandsnaam zetten?",
        "Wanneer vraag je het aan je begeleider in plaats van blind op een AI-antwoord te vertrouwen?"
      ]
    }
  },
  "teacherGuide": {
    "timeline": [
      {
        "minutes": "0-15",
        "activity": "Beroepshaakje & gesprek",
        "teacherRole": "Lees het magazijnscenario samen hardop voor (of gebruik de voorleesknop)."
      },
      {
        "minutes": "15-30",
        "activity": "Voordoen op digibord + Spiekkaart",
        "teacherRole": "Demonstreer 1 zoekopdracht, wijs \"Gesponsord\" aan en toon bestandsnaam-regels."
      },
      {
        "minutes": "30-75",
        "activity": "Praktische HTML-game (3 rondes)",
        "teacherRole": "Loop rond, moedig studenten aan zelf te typen en klik-naar-map te gebruiken."
      },
      {
        "minutes": "75-90",
        "activity": "Nabespreking, reflectie & Lesbewijs",
        "teacherRole": "Laat studenten hun Lesbewijs opslaan en op gedeelde pc’s \"Wis voortgang\" gebruiken."
      }
    ],
    "preparation": [
      "Alleen browser nodig; werkt 100% offline. Voorleesknop beschikbaar voor A2/NT2-studenten."
    ],
    "discussionPrompts": [
      "Wie heeft weleens per ongeluk op een advertentie geklikt?",
      "Waarom was het AI-advies over \"je jas en laptop pakken bij brand\" gevaarlijk?"
    ],
    "differentiation": {
      "support": "Laat studenten de snelle zoekterm-knoppen en de voorleesfunctie gebruiken; werk eventueel in tweetallen.",
      "challenge": "Laat snelle studenten in Ronde 2 een extra map \"2026_Archief\" aanmaken en zelf nieuwe duidelijke bestandsnamen bedenken."
    },
    "solutionKey": [
      "Ronde 1: Zoek op \"magazijn veiligheid\", pin de Werkinstructie Magazijn vast en markeer de gratis-schoenen advertentie.",
      "Ronde 2: Hernoem rooster:week1.pdf (zonder dubbele punt) en plaats de 3 bestanden in Roosters, Veiligheid en Stage.",
      "Ronde 3: Pin de Officiële BHV-kaart vast en markeer de foute AI-samenvatting."
    ],
    "commonMistakes": [
      "Vergeten op Zoeken te klikken na het typen.",
      "De dubbele punt (:) in rooster:week1.pdf laten staan."
    ],
    "rubric": {
      "beginner": "Vindt met hulp de juiste bron en zet bestanden met aanwijzingen in mappen.",
      "developing": "Herken zelfstandig advertenties, hernoemt foutieve bestandsnamen en sorteert grotendeels foutloos.",
      "proficient": "Zoekt gericht, controleert AI-antwoorden kritisch en houdt een overzichtelijke mappenstructuur aan."
    }
  }
});
