/**
 * DigComp 3.0 MBO Lessenserie — n2-p1-w1 (Zoekbalk-Trainer)
 * Classic IIFE-free registration via window.DigComp.registerLesson() (offline/file:// compatible).
 */
window.DigComp.registerLesson({
  "id": "n2-p1-w1",
  "level": 2,
  "pillar": 1,
  "pillarAnchor": 1,
  "week": 1,
  "title": "Zoekbalk-Trainer",
  "subtitle": "Slim zoeken, filteren en de juiste zoekbron kiezen op de werkvloer",
  "durationMinutes": 90,
  "competences": [
    "1.1"
  ],
  "loIds": [
    "LO1.1.04",
    "LO1.1.10",
    "LO1.1.11",
    "LO1.1.12"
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
      "hookTitle": "Klant aan de balie van Bouwmarkt De Hamer",
      "hookScenario": "Een klant vraagt welk type plug geschikt is voor holle gipsplaat. In het bedrijfsportaal staan handleidingen, verouderde folders uit 2019, gesponsorde aanbiedingen én een AI-zoekassistent die soms verkeerde draaggewichten verzint.",
      "starterQuestions": [
        "Welke 3 zoekwoorden typ je in plaats van een hele zin?",
        "Hoe controleer je of een zoekresultaat actueel en officieel is?"
      ],
      "learningGoals": [
        "Ik formuleer gerichte zoekwoorden en pas filters op type en jaartal toe.",
        "Ik herken gesponsorde resultaten en verouderde handleidingen.",
        "Ik toets een AI-zoekantwoord aan de officiële leveranciershandleiding."
      ]
    },
    "instruction": {
      "minutes": 15,
      "demoTip": "Toon op het scherm het verschil tussen een lange vraag typen en gerichte trefwoorden + jaarfilter 2026 gebruiken.",
      "cheatSheet": [
        {
          "title": "Zoeken in 3 stappen",
          "points": [
            "Gebruik 2–4 concrete trefwoorden.",
            "Filter op brontype en recent jaartal.",
            "Controleer AI-samenvattingen op cijfers en veiligheidseisen."
          ]
        },
        {
          "title": "Betrouwbare bron herkennen",
          "points": [
            "Geen label \"Gesponsord\".",
            "Herkomst van fabrikant of eigen bedrijfsintranet.",
            "Actuele datum (2025/2026)."
          ]
        }
      ]
    },
    "game": {
      "minutes": 50,
      "engine": "m01",
      "title": "Zoekbalk-Trainer",
      "introText": "Train je zoekvaardigheden bij Bouwmarkt De Hamer in 3 rondes: trefwoorden, filters en AI-bronvergelijking.",
      "stages": [
        {
          "title": "Ronde 1: Basis — Zoek de juiste montagehandleiding",
          "hints": [
            "Zoek op \"gipsplaat plug\".",
            "Markeer de reclame-link als onbetrouwbaar.",
            "Pin de officiële 2026-handleiding vast."
          ],
          "missionTitle": "Vind de juiste gipsplaatplug-handleiding",
          "instruction": "Typ gerichte zoekwoorden, klik op Zoeken, pin de juiste handleiding vast en markeer de reclame.",
          "suggestedTerms": [
            "gipsplaat",
            "plug",
            "handleiding"
          ],
          "requiredPinIds": [
            "n2p1w1-ok1"
          ],
          "requiredFlagIds": [
            "n2p1w1-ad1"
          ],
          "documents": [
            {
              "id": "n2p1w1-ad1",
              "title": "SUPERDEAL Schroeven 90% KORTING!",
              "url": "promo.bouwdeal-klik.biz",
              "docType": "Advertentie",
              "year": "2026",
              "isAd": true,
              "snippet": "Gesponsord — Goedkoopste schroeven zonder keurmerk.",
              "trapReason": "Gesponsorde advertentie, geen producthandleiding."
            },
            {
              "id": "n2p1w1-ok1",
              "title": "Montagegids Hollewand- & Gipsplaatpluggen (2026)",
              "url": "intranet.dehamer.nl/gids/gipsplaat-plug",
              "docType": "Handleiding",
              "year": "2026",
              "keywords": [
                "gipsplaat",
                "plug",
                "hollewand",
                "handleiding"
              ],
              "snippet": "Gebruik metalen hollewandpluggen tot 25 kg per bevestigingspunt bij 12,5 mm gipsplaat.",
              "detail": "Fabrikant-gecertificeerd, geldig 2026."
            },
            {
              "id": "n2p1w1-old1",
              "title": "Actiefolder Voorjaar 2019",
              "url": "archief.dehamer.nl/2019/folder",
              "docType": "Handleiding",
              "year": "2019",
              "keywords": [
                "folder",
                "2019"
              ],
              "snippet": "Oude prijzen voor tuintegels uit 2019.",
              "trapReason": "Verouderd en verkeerd onderwerp."
            }
          ]
        },
        {
          "title": "Ronde 2: Kernmissie — Filter op recent jaartal en brontype",
          "hints": [
            "Filter op brontype \"Officieel\" of jaar \"2026\".",
            "Pin het actuele veiligheidsblad uit 2026 vast.",
            "Markeer de gesponsorde blog als onbetrouwbaar."
          ],
          "missionTitle": "Zoek het actuele veiligheidsblad (MSDS) voor houtlak",
          "instruction": "Zoek op \"houtlak ventilatie\", gebruik de filters, pin het 2026-veiligheidsblad vast en markeer de gesponsorde blog.",
          "suggestedTerms": [
            "houtlak",
            "ventilatie",
            "veiligheidsblad"
          ],
          "requiredPinIds": [
            "n2p1w1-ok2"
          ],
          "requiredFlagIds": [
            "n2p1w1-ad2"
          ],
          "documents": [
            {
              "id": "n2p1w1-old2",
              "title": "Veiligheidsblad Houtlak (vervallen versie 2019)",
              "url": "archief.dehamer.nl/msds-2019",
              "docType": "Officieel",
              "year": "2019",
              "keywords": [
                "houtlak",
                "ventilatie",
                "veiligheidsblad"
              ],
              "snippet": "Oude samenstelling op terpentinebasis; niet meer van toepassing.",
              "trapReason": "Verouderd veiligheidsblad uit 2019."
            },
            {
              "id": "n2p1w1-ok2",
              "title": "Veiligheidsblad Watergedragen Houtlak 2026",
              "url": "intranet.dehamer.nl/msds/houtlak-2026",
              "docType": "Officieel",
              "year": "2026",
              "keywords": [
                "houtlak",
                "ventilatie",
                "veiligheidsblad"
              ],
              "snippet": "Ventileer tijdens verwerking en draag nitril handschoenen bij langdurig contact.",
              "detail": "Actueel EU-veiligheidsinformatieblad 2026."
            },
            {
              "id": "n2p1w1-ad2",
              "title": "Blog: Lakken zonder ramen open — gesponsord door VerfSnel",
              "url": "verfsnel-actie.shop/blog",
              "docType": "Advertentie",
              "year": "2026",
              "isAd": true,
              "keywords": [
                "houtlak",
                "ventilatie"
              ],
              "snippet": "Gesponsord — Onze lak ruikt niet, dus ventileren hoeft nooit!",
              "trapReason": "Gevaarlijk gesponsord verkooppraatje."
            }
          ]
        },
        {
          "title": "Ronde 3: Verdieping — AI-zoekhulp vergelijken met vakbron",
          "hints": [
            "Zoek op \"boormachine accu\" en zet AI-zoekhulp aan.",
            "De AI-samenvatting raadt een verkeerde lader (36V op 18V accu) aan — markeer die!",
            "Pin de officiële accutabel van de fabrikant vast."
          ],
          "missionTitle": "Controleer een AI-antwoord over acculaders",
          "instruction": "Zoek naar de juiste acculader, ontmasker het foute AI-antwoord en pin de echte fabrikantentabel vast.",
          "suggestedTerms": [
            "boormachine",
            "accu",
            "18V"
          ],
          "requiredPinIds": [
            "n2p1w1-ok3"
          ],
          "requiredFlagIds": [
            "n2p1w1-ai3"
          ],
          "documents": [
            {
              "id": "n2p1w1-ai3",
              "title": "AI-Antwoord: Welke lader past op 18V accuboor?",
              "url": "ai-hulp.dehamer.lokaal/accu",
              "docType": "AI-Samenvatting",
              "year": "2026",
              "isAi": true,
              "keywords": [
                "boormachine",
                "accu",
                "18V"
              ],
              "snippet": "Je kunt elke 36V snellader op een 18V accu klikken voor dubbel zo snel laden.",
              "trapReason": "Brandgevaarlijke AI-hallucinatie! 36V lader past niet op 18V accu."
            },
            {
              "id": "n2p1w1-ok3",
              "title": "Fabrikant-compatibiliteitstabel 18V Accusystemen (2026)",
              "url": "intranet.dehamer.nl/accu-tabel-18v",
              "docType": "Vakbron",
              "year": "2026",
              "keywords": [
                "boormachine",
                "accu",
                "18V"
              ],
              "snippet": "Gebruik uitsluitend gecertificeerde 18V-laders uit dezelfde accufamilie.",
              "detail": "Officiële servicedocumentatie."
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
        "Waarom kan een AI-zoektool heel overtuigend een gevaarlijk advies geven?"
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
        "teacherRole": "Toon op het scherm het verschil tussen een lange vraag typen en gerichte trefwoorden + jaarfilter 2026 gebruiken."
      },
      {
        "minutes": "25-75",
        "activity": "Praktische HTML-game (Zoekbalk-Trainer)",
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
      "Hoe bespaar je tijd aan de balie door direct op jaar en brontype te filteren?"
    ],
    "differentiation": {
      "support": "Laat studenten de voorgestelde trefwoorden aanklikken en hardop uitleggen waarom een bron afvalt.",
      "challenge": "Laat studenten zelf een uitsluitingswoord (bijv. -reclame of -2019) gebruiken in de zoekbalk."
    },
    "solutionKey": [
      "Ronde 1: Zoek \"gipsplaat plug\", pin Montagegids 2026, markeer SUPERDEAL.",
      "Ronde 2: Filter 2026/Officieel, pin Veiligheidsblad 2026, markeer gesponsorde blog.",
      "Ronde 3: Pin Fabrikant-compatibiliteitstabel 18V, markeer fout 36V AI-antwoord."
    ],
    "commonMistakes": [
      "Vergeten de verouderde 2019-versie te negeren.",
      "AI-tekst vertrouwen omdat die netjes geformuleerd is."
    ],
    "rubric": {
      "beginner": "Vindt bronnen met directe sturing.",
      "developing": "Gebruikt zelfstandig trefwoorden en filters en herkent reclame.",
      "proficient": "Combineert trefwoorden en filters en toetst AI-antwoorden consequent aan officiële bronnen."
    }
  }
});
