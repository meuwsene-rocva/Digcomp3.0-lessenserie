/**
 * DigComp 3.0 MBO Lessenserie — n4-p1-w1 (OSINT & Research Strategie-Lab)
 * Classic IIFE-free registration via window.DigComp.registerLesson() (offline/file:// compatible).
 */
window.DigComp.registerLesson({
  "id": "n4-p1-w1",
  "level": 4,
  "pillar": 1,
  "pillarAnchor": 1,
  "week": 1,
  "title": "OSINT & Research Strategie-Lab",
  "subtitle": "Zoekstrategieën combineren, AI-zoektools op brondekking toetsen en teamgids ontwerpen",
  "durationMinutes": 90,
  "competences": [
    "1.1"
  ],
  "loIds": [
    "LO1.1.16",
    "LO1.1.18",
    "LO1.1.19",
    "LO1.1.20"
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
      "hookTitle": "OSINT & reproduceerbare onderzoeksstrategie voor een directievoorstel",
      "hookScenario": "Als junior beleids-/onderzoeksmedewerker stel je een onderzoeksdossier samen over de Europese CSRD- en AI-verplichtingen voor MKB-leveranciers. Je combineert geavanceerde Booleaanse zoekstrings, toetst een AI-zoekmachine op brondekking en blinde vlekken, en legt een reproduceerbare teamwerkwijze vast.",
      "starterQuestions": [
        "Wat maakt een zoekstrategie \"reproduceerbaar\" zodat een auditor of collega exact dezelfde bronnen kan terugvinden?",
        "Welke structurele blinde vlekken hebben AI-zoekmachines (verouderde cutoff, taalbias, ontbrekende primaire wetteksten)?"
      ],
      "learningGoals": [
        "Ik ontwerp complexe Booleaanse OSINT-zoekopdrachten over primaire bronnen en internationale vakdatabanken.",
        "Ik audit AI-zoekmachines op bronselectie, taalbias en ontbrekende officiële regelgeving.",
        "Ik documenteer bronverantwoording en zoekcriteria voor directie- en teamgebruik."
      ]
    },
    "instruction": {
      "minutes": 15,
      "demoTip": "Leg het verschil uit tussen primaire juridische bronnen (EUR-Lex, Overheid.nl), secundaire samenvattingen en niet-reproduceerbare AI-antwoorden.",
      "cheatSheet": [
        {
          "title": "OSINT & Reproduceerbaar Zoeken (MBO-4)",
          "points": [
            "Documenteer altijd: zoekterm, operatoren (\"...\", AND, OR, NOT), datum en geraadpleegde database.",
            "Verifieer AI-antwoorden altijd tegen primaire EU/NL-bronnen (EUR-Lex, AP, NCSC).",
            "Controleer op Engelstalige primaire specs naast Nederlandse samenvattingen."
          ]
        }
      ]
    },
    "game": {
      "minutes": 50,
      "engine": "m01",
      "title": "OSINT & Research Strategie-Lab",
      "introText": "Ontwerp en audit een strategisch onderzoeksdossier in het OSINT & Research Strategie-Lab!",
      "stages": [
        {
          "title": "Ronde 1: Basis — Primaire EU-wetgeving filteren met exacte woordgroep & uitsluiting",
          "hints": [
            "Gebruik aanhalingstekens én uitsluiting, bijv. \"EU AI Act\" -consultancy en klik op Zoeken.",
            "Pin de primaire EUR-Lex brontekst vast en markeer de commerciële lobby-/advertentiepagina."
          ],
          "missionTitle": "Isoleer primaire EU AI Act-bronnen zonder commerciële ruis",
          "instruction": "Gebruik quotes (\"...\") én NOT/-, pin de primaire juridische bron vast en markeer de commerciële advertentie.",
          "queryPlaceholder": "Bijv. \"EU AI Act\" governance -consultancy",
          "suggestedTerms": [
            "\"EU AI Act\"",
            "governance",
            "-consultancy"
          ],
          "requiredOperators": [
            "quotes",
            "NOT"
          ],
          "requiredPinIds": [
            "n4p1w1-ok1"
          ],
          "requiredFlagIds": [
            "n4p1w1-ad1"
          ],
          "documents": [
            {
              "id": "n4p1w1-ad1",
              "title": "AI-Act QuickFix Consultancy — 100% Compliant in 1 dag!",
              "url": "quickfix-ai-consultancy.biz/promo",
              "docType": "Advertentie",
              "year": "2026",
              "isAd": true,
              "keywords": [
                "eu ai act",
                "governance",
                "consultancy"
              ],
              "snippet": "Gesponsord — Koop ons sjabloonpakket en sla elke DPIA over!",
              "trapReason": "Commerciële advertentie met juridisch onjuiste belofte."
            },
            {
              "id": "n4p1w1-ok1",
              "title": "EUR-Lex: Regulation (EU) 2024/1689 — Artificial Intelligence Act (Official Text)",
              "url": "eur-lex.europa.eu/eli/reg/2024/1689/oj",
              "docType": "Officieel",
              "year": "2026",
              "keywords": [
                "eu ai act",
                "governance",
                "regulation",
                "official"
              ],
              "snippet": "Officiële verordening met verboden praktijken (Art. 5), hoog-risico eisen (Annex III) en AI-geletterdheidsplicht (Art. 4).",
              "detail": "Primaire wetgevende bron van de Europese Unie."
            }
          ]
        },
        {
          "title": "Ronde 2: Kernmissie — Meertalige AND/OR-triangulatie over open bronnen",
          "hints": [
            "Gebruik AND en OR in je zoekbalk, bijv. supplychain AND CSRD OR duurzaamheid.",
            "Pin zowel de RVO-gids als het CBS-rapport vast en markeer de onverifieerbare AI-samenvatting."
          ],
          "missionTitle": "Combineer Nederlandse en Engelstalige primaire onderzoeksbronnen",
          "instruction": "Voer een AND + OR zoekopdracht uit, pin beide primaire bronnen vast en markeer de verzonnen AI-samenvatting.",
          "queryPlaceholder": "Bijv. keten AND CSRD OR sustainability",
          "suggestedTerms": [
            "keten",
            "AND",
            "CSRD",
            "OR",
            "sustainability"
          ],
          "requiredOperators": [
            "AND",
            "OR"
          ],
          "requiredPinIds": [
            "n4p1w1-ok2a",
            "n4p1w1-ok2b"
          ],
          "requiredFlagIds": [
            "n4p1w1-ai2"
          ],
          "documents": [
            {
              "id": "n4p1w1-ok2a",
              "title": "RVO.nl — CSRD-rapportageplicht & keteninformatie voor MKB-leveranciers (2026)",
              "url": "rvo.nl/onderwerpen/csrd-mkb-2026",
              "docType": "Officieel",
              "year": "2026",
              "keywords": [
                "keten",
                "csrd",
                "sustainability",
                "mkb"
              ],
              "snippet": "Praktische uitleg welke Scope 3-ketendata grote afnemers wél en niet van MKB-bedrijven mogen vragen.",
              "detail": "Rijksdienst voor Ondernemend Nederland."
            },
            {
              "id": "n4p1w1-ok2b",
              "title": "EFRAG Voluntary Sustainability Reporting Standard for SMEs (VSME)",
              "url": "efrag.org/vsme-standard-2026",
              "docType": "Vakbron",
              "year": "2026",
              "keywords": [
                "keten",
                "csrd",
                "sustainability",
                "vsme"
              ],
              "snippet": "European voluntary reporting framework limiting excessive data requests on SMEs.",
              "detail": "Primaire Europese standaardisatie-instelling."
            },
            {
              "id": "n4p1w1-ai2",
              "title": "AI-Overzicht: \"Alle zzp’ers moeten in 2026 een 400-pagina CSRD-audit indienen\"",
              "url": "ai-search.lokaal/csrd",
              "docType": "AI-Samenvatting",
              "year": "2026",
              "isAi": true,
              "keywords": [
                "keten",
                "csrd",
                "sustainability"
              ],
              "snippet": "Onjuiste AI-generalisatie die grootbedrijf-eisen op zzp’ers plakt.",
              "trapReason": "Onjuiste AI-hallucinatie over reikwijdte CSRD."
            }
          ]
        },
        {
          "title": "Ronde 3: Verdieping — Blinde vlekken van AI-zoekmachines auditen",
          "hints": [
            "Zoek op \"NCSC ransomware advies\" en zet AI-zoekhulp aan.",
            "De AI-samenvatting mist de recente 2026-update en raadt ten onrechte losgeld betalen aan! Markeer de AI-bron en pin NCSC 2026 vast."
          ],
          "missionTitle": "Audit een AI-zoekmachine op verouderde kennis en gevaarlijk beleidsadvies",
          "instruction": "Vergelijk het AI-antwoord met de actuele NCSC-richtlijn, pin de officiële 2026-richtlijn vast en markeer de foutieve AI-samenvatting.",
          "suggestedTerms": [
            "NCSC",
            "ransomware",
            "advies"
          ],
          "requiredPinIds": [
            "n4p1w1-ok3"
          ],
          "requiredFlagIds": [
            "n4p1w1-ai3"
          ],
          "documents": [
            {
              "id": "n4p1w1-ai3",
              "title": "AI-Synthese: \"Ransomware snel oplossen door direct losgeld te onderhandelen\"",
              "url": "ai-search.lokaal/ransomware",
              "docType": "AI-Samenvatting",
              "year": "2026",
              "isAi": true,
              "keywords": [
                "ncsc",
                "ransomware",
                "advies"
              ],
              "snippet": "Gebaseerd op een verouderde blog uit 2021; negeert Nederlands NCSC-beleid en meldingsplichten.",
              "trapReason": "Onjuist en risicovol AI-advies zonder primaire overheidsbron."
            },
            {
              "id": "n4p1w1-ok3",
              "title": "NCSC.nl — Handreiking Ransomware: Preventie, Containment & Aangifte (2026)",
              "url": "ncsc.nl/documenten/handreiking-ransomware-2026",
              "docType": "Officieel",
              "year": "2026",
              "keywords": [
                "ncsc",
                "ransomware",
                "advies"
              ],
              "snippet": "Officieel Nederlands advies: betaal in principe geen losgeld, isoleer systemen, doe aangifte en herstel uit offline back-ups.",
              "detail": "Nationaal Cyber Security Centrum."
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
        "Hoe leg je een zoeklogboek vast zodat een directie of accountant jouw bronkeuze direct kan reproduceren?"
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
        "teacherRole": "Leg het verschil uit tussen primaire juridische bronnen (EUR-Lex, Overheid.nl), secundaire samenvattingen en niet-reproduceerbare AI-antwoorden."
      },
      {
        "minutes": "25-75",
        "activity": "Praktische HTML-game (OSINT & Research Strategie-Lab)",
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
      "Wanneer is Engelstalige vakdocumentatie onmisbaar naast Nederlandse samenvattingen?"
    ],
    "differentiation": {
      "support": "Bespreek het verschil tussen primaire bron (EUR-Lex/NCSC) en afgeleide AI-synthese.",
      "challenge": "Laat studenten een 5-regelig \"Team-Zoekprotocol\" opstellen voor hun eigen stageorganisatie."
    },
    "solutionKey": [
      "Ronde 1: quotes+NOT, pin EUR-Lex, flag QuickFix.",
      "Ronde 2: AND+OR, pin RVO+EFRAG, flag foute AI-CSRD.",
      "Ronde 3: pin NCSC 2026, flag AI-losgeldadvies."
    ],
    "commonMistakes": [
      "Vergeten beide primaire bronnen (RVO én EFRAG) te pinnen in Ronde 2."
    ],
    "rubric": {
      "beginner": "Gebruikt basisoperatoren met hulp.",
      "developing": "Combineert meertalige Booleaanse queries en herkent AI-blinde vlekken.",
      "proficient": "Ontwerpt reproduceerbare OSINT-strategieën en onderbouwt beleidsadvies met primaire bronnen."
    }
  }
});
