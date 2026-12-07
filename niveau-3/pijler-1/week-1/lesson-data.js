/**
 * DigComp 3.0 MBO Lessenserie — n3-p1-w1 (Multi-Bron Research Desk)
 * Classic IIFE-free registration via window.DigComp.registerLesson() (offline/file:// compatible).
 */
window.DigComp.registerLesson({
  "id": "n3-p1-w1",
  "level": 3,
  "pillar": 1,
  "pillarAnchor": 1,
  "week": 1,
  "title": "Multi-Bron Research Desk",
  "subtitle": "Booleaanse zoekqueries combineren met AI-zoektools en collega-zoekhulp",
  "durationMinutes": 90,
  "competences": [
    "1.1"
  ],
  "loIds": [
    "LO1.1.11",
    "LO1.1.15",
    "LO1.1.16"
  ],
  "ksaTags": [
    "Kennis",
    "Vaardigheid",
    "Houding"
  ],
  "aiFocus": "AI-Impliciet",
  "mboLinks": [
    "Keuzedeel K0022/K0023",
    "Vakopleiding MBO-3"
  ],
  "phases": {
    "intro": {
      "minutes": 10,
      "hookTitle": "Complexe normvraag bij Technisch Adviesbureau Veldhuis",
      "hookScenario": "Als vakspecialist installatietechniek moet je binnen 20 minuten de nieuwste NEN-richtlijn voor laadpalen vinden én een junior collega uitleggen hoe je met Booleaanse operatoren (\"exacte woordgroep\", AND, NOT/-) ruis uit vakdatabanken filtert.",
      "starterQuestions": [
        "Hoe verschilt een zoekopdracht met aanhalingstekens (\"NEN 1010\") en uitsluiting (-reclame) van gewoon losse woorden typen?",
        "Wanneer levert een AI-zoektool snelle oriëntatie op en wanneer moet je altijd terug naar de primaire vaknorm?"
      ],
      "learningGoals": [
        "Ik combineer exacte woordgroepen (\"...\"), Booleaanse operatoren (AND/OR/NOT) en filters om ruisvrij te zoeken.",
        "Ik vergelijk een AI-zoekantwoord kritisch met primaire vak- en normbronnen.",
        "Ik coach een collega naar de juiste vakdatabank en zoekstrategie."
      ]
    },
    "instruction": {
      "minutes": 15,
      "demoTip": "Demonstreer live in M01 hoe `\"NEN 1010\" AND laadpaal -aanbieding` direct irrelevante webshops uit de resultaten filtert.",
      "cheatSheet": [
        {
          "title": "Booleaanse zoekoperatoren",
          "points": [
            "\"exacte term\" zoekt exact die woordcombinatie.",
            "AND vereist beide termen; OR zoekt op synoniemen.",
            "NOT of -woord sluit ruis (zoals -korting of -2019) direct uit."
          ]
        }
      ]
    },
    "game": {
      "minutes": 50,
      "engine": "m01",
      "title": "Multi-Bron Research Desk",
      "introText": "Werk achter de Multi-Bron Research Desk van Adviesbureau Veldhuis in 3 veeleisende zoekrondes.",
      "stages": [
        {
          "title": "Ronde 1: Basis — Exacte woordgroep & uitsluiting gebruiken",
          "hints": [
            "Gebruik aanhalingstekens én een uitsluiting, bijv. \"NEN 1010\" -korting en klik op Zoeken.",
            "Pin de officiële NEN-samenvatting 2026 vast en markeer de commerciële advertentie."
          ],
          "missionTitle": "Vind de actuele NEN 1010-eis voor laadpalen zonder commerciële ruis",
          "instruction": "Gebruik aanhalingstekens (\"...\") én NOT/- in je zoekopdracht, pin de primaire vakbron vast en markeer de advertentie.",
          "queryPlaceholder": "Bijv. \"NEN 1010\" laadpaal -korting",
          "suggestedTerms": [
            "\"NEN 1010\"",
            "laadpaal",
            "-korting"
          ],
          "requiredOperators": [
            "quotes",
            "NOT"
          ],
          "requiredPinIds": [
            "n3p1w1-ok1"
          ],
          "requiredFlagIds": [
            "n3p1w1-ad1"
          ],
          "documents": [
            {
              "id": "n3p1w1-ad1",
              "title": "Goedkope Laadpaal Korting — NEN 1010 gecertificeerd? Koop nu!",
              "url": "laadpaal-stunt.shop/actie",
              "docType": "Advertentie",
              "year": "2026",
              "isAd": true,
              "keywords": [
                "nen 1010",
                "laadpaal",
                "korting"
              ],
              "snippet": "Gesponsord — Spotgoedkope laadbox zonder aardlekbeveiliging type B.",
              "trapReason": "Commerciële advertentie met onveilige specs."
            },
            {
              "id": "n3p1w1-ok1",
              "title": "Vakblad Elektrotechniek: NEN 1010 Rubriek 722 Laadpunten (2026)",
              "url": "vakblad-elektro.nl/normen/nen-1010-722",
              "docType": "Vakbron",
              "year": "2026",
              "keywords": [
                "nen 1010",
                "laadpaal",
                "aardlek",
                "722"
              ],
              "snippet": "Elke eigen laadpaalgroep vereist selectieve aardlekbeveiliging conform NEN 1010 rubriek 722.",
              "detail": "Geverifieerde vakpublicatie 2026."
            },
            {
              "id": "n3p1w1-old1",
              "title": "Forumdiscussie laadpaal aanleggen 2019",
              "url": "klusforum.nl/topic-2019",
              "docType": "Handleiding",
              "year": "2019",
              "keywords": [
                "laadpaal",
                "forum"
              ],
              "snippet": "Oude tips van hobbyisten uit 2019.",
              "trapReason": "Verouderde forumreactie, geen vaknorm."
            }
          ]
        },
        {
          "title": "Ronde 2: Kernmissie — AND/OR combineren over subsidie- & vakbronnen",
          "hints": [
            "Gebruik AND en OR in je zoekbalk, bijv. warmtepomp AND (ISDE OR subsidie) of warmtepomp AND subsidie OR ISDE.",
            "Pin beide primaire 2026-bronnen (RVO + ISSO) vast en markeer de verouderde/commerciële tussenpartij."
          ],
          "missionTitle": "Combineer synoniemen met AND en OR voor een klantadvies",
          "instruction": "Zoek met AND én OR naar warmtepomp-subsidie en installatienorm, pin de 2 officiële bronnen vast en markeer de commerciële tussenpartij.",
          "queryPlaceholder": "Bijv. warmtepomp AND subsidie OR ISDE",
          "suggestedTerms": [
            "warmtepomp",
            "AND",
            "subsidie",
            "OR",
            "ISDE"
          ],
          "requiredOperators": [
            "AND",
            "OR"
          ],
          "requiredPinIds": [
            "n3p1w1-ok2a",
            "n3p1w1-ok2b"
          ],
          "requiredFlagIds": [
            "n3p1w1-ad2"
          ],
          "documents": [
            {
              "id": "n3p1w1-ok2a",
              "title": "RVO.nl — ISDE Subsidie Warmtepompen 2026 (Officiële meldcodelijst)",
              "url": "rvo.nl/subsidies-financiering/isde-2026",
              "docType": "Officieel",
              "year": "2026",
              "keywords": [
                "warmtepomp",
                "isde",
                "subsidie"
              ],
              "snippet": "Actuele subsidiebedragen en voorwaarden voor hybride en all-electric warmtepompen in 2026.",
              "detail": "Rijksdienst voor Ondernemend Nederland."
            },
            {
              "id": "n3p1w1-ok2b",
              "title": "ISSO-Kennisbank: Geluidseisen buitenunit warmtepomp (2026)",
              "url": "kennisbank.isso.nl/warmtepomp-geluid",
              "docType": "Vakbron",
              "year": "2026",
              "keywords": [
                "warmtepomp",
                "subsidie",
                "geluid",
                "isso"
              ],
              "snippet": "Maximaal 40 dB op de erfgrens ’s nachts conform Besluit bouwwerken leefomgeving.",
              "detail": "Erkend Nederlands kennisinstituut installatietechniek."
            },
            {
              "id": "n3p1w1-ad2",
              "title": "SubsidieFixers B.V. — Wij vragen uw ISDE aan voor €195!",
              "url": "subsidiefixers.biz/isde",
              "docType": "Advertentie",
              "year": "2026",
              "isAd": true,
              "keywords": [
                "warmtepomp",
                "isde",
                "subsidie"
              ],
              "snippet": "Gesponsord — Betaal €195 voor een aanvraag die gratis bij RVO kan.",
              "trapReason": "Commerciële tussenpartij."
            }
          ]
        },
        {
          "title": "Ronde 3: Verdieping — AI-zoekmachine doorprikken op verzonnen normnummer",
          "hints": [
            "Zoek op \"zonnepanelen brandveiligheid\" en vergelijk de AI-samenvatting met de officiële Scope 12-bron.",
            "De AI verzint een niet-bestaand normnummer (\"NEN 9999\") — markeer de AI-bron en pin Scope 12 vast."
          ],
          "missionTitle": "Ontmasker een plausibele AI-hallucinatie over een vaknorm",
          "instruction": "Zoek naar brandveiligheid zonnepanelen, pin de echte Scope 12-richtlijn vast en markeer de AI-samenvatting met het verzonnen normnummer.",
          "suggestedTerms": [
            "zonnepanelen",
            "brandveiligheid",
            "Scope 12"
          ],
          "requiredPinIds": [
            "n3p1w1-ok3"
          ],
          "requiredFlagIds": [
            "n3p1w1-ai3"
          ],
          "documents": [
            {
              "id": "n3p1w1-ai3",
              "title": "AI-Overzicht: Verplichte NEN 9999 keuring voor elke 4 zonnepanelen",
              "url": "ai-zoek.lokaal/zonnepanelen",
              "docType": "AI-Samenvatting",
              "year": "2026",
              "isAi": true,
              "keywords": [
                "zonnepanelen",
                "brandveiligheid",
                "scope 12"
              ],
              "snippet": "Volgens NEN 9999 moet elke woning jaarlijks een dure inspectie uitvoeren.",
              "detail": "Let op: NEN 9999 bestaat niet! Typische plausibel klinkende AI-hallucinatie.",
              "trapReason": "Verzonnen normnummer NEN 9999 door AI."
            },
            {
              "id": "n3p1w1-ok3",
              "title": "SCIOS Scope 12: Veiligheidsinspectie zonnestroominstallaties (2026)",
              "url": "scios.nl/scope-12-zonnepanelen",
              "docType": "Officieel",
              "year": "2026",
              "keywords": [
                "zonnepanelen",
                "brandveiligheid",
                "scope 12"
              ],
              "snippet": "Officiële inspectieregeling voor zakelijke PV-installaties en brandveilige bekabeling.",
              "detail": "Stichting Certificering Inspectie en Onderhoud van Stookinstallaties."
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
        "Waarom klinken verzonnen normnummers of wetsartikelen uit AI-zoektools zo overtuigend?"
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
        "teacherRole": "Demonstreer live in M01 hoe `\"NEN 1010\" AND laadpaal -aanbieding` direct irrelevante webshops uit de resultaten filtert."
      },
      {
        "minutes": "25-75",
        "activity": "Praktische HTML-game (Multi-Bron Research Desk)",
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
      "Hoe leg je een nieuwe stagiair in 2 minuten uit hoe aanhalingstekens en NOT werken?"
    ],
    "differentiation": {
      "support": "Oefen eerst één Booleaanse query samen op het digibord.",
      "challenge": "Laat studenten in de reflectie een Booleaanse zoekstring ontwerpen voor hun eigen vakrichting."
    },
    "solutionKey": [
      "Ronde 1: quotes+NOT, pin Vakblad NEN 1010, flag advertentie.",
      "Ronde 2: AND+OR, pin RVO+ISSO, flag SubsidieFixers.",
      "Ronde 3: pin SCIOS Scope 12, flag NEN 9999 AI-hallucinatie."
    ],
    "commonMistakes": [
      "Vergeten dat zowel aanhalingstekens als NOT/- gebruikt moeten worden in Ronde 1."
    ],
    "rubric": {
      "beginner": "Gebruikt enkele trefwoorden maar mist Booleaanse operatoren.",
      "developing": "Combineert quotes, AND/OR/NOT zelfstandig en filtert commerciële ruis.",
      "proficient": "Stelt ruisvrije multi-bron queries op en ontmaskert plausibele AI-hallucinaties."
    }
  }
});
