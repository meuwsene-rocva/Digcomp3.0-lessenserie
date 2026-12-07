/**
 * DigComp 3.0 MBO Lessenserie — n4-p1-w2 (Desinformatie & AI-Audit Bureau)
 * Classic IIFE-free registration via window.DigComp.registerLesson() (offline/file:// compatible).
 */
window.DigComp.registerLesson({
  "id": "n4-p1-w2",
  "level": 4,
  "pillar": 1,
  "pillarAnchor": 1,
  "week": 2,
  "title": "Desinformatie & AI-Audit Bureau",
  "subtitle": "Tegenstrijdige bronnen, framing en subtiele AI-hallucinaties auditen voor directieadvies",
  "durationMinutes": 90,
  "competences": [
    "1.2"
  ],
  "loIds": [
    "LO1.2.22",
    "LO1.2.24",
    "LO1.2.26",
    "LO1.2.29"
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
      "hookTitle": "Desinformatie- & AI-Audit Bureau: gecoördineerde campagnes en bias",
      "hookScenario": "Als specialist bij het Desinformatie & AI-Audit Bureau onderzoek je een gecoördineerde botcampagne tegen een maatschappelijke instelling, een algoritmische bias in een AI-selectietool én een geraffineerde synthetische document-vervalsing.",
      "starterQuestions": [
        "Waaraan herken je een gecoördineerde inauthentieke campagne (CIB) versus echte maatschappelijke kritiek?",
        "Hoe toets je of een AI-beslismodel onbedoeld discrimineert (algorithmic bias)?"
      ],
      "learningGoals": [
        "Ik herken gecoördineerde desinformatie, synthetische media en subtiele statistische framing met OSINT-tools.",
        "Ik audit een AI-model op trainingsdatabias en oneerlijke uitkomsten.",
        "Ik formuleer een bestuurlijk verantwoorde pre-/debunking- en audit-reactie."
      ]
    },
    "instruction": {
      "minutes": 15,
      "demoTip": "Introduceer het verschil tussen individuele misinformatie en georganiseerde desinformatie (CIB: gecoördineerde netwerken, timing, identieke sjablonen).",
      "cheatSheet": [
        {
          "title": "AI- & Desinformatie-Audit (MBO-4)",
          "points": [
            "Inspecteer netwerkpatronen (accountleeftijd, synchronisatie, domeinregistratie).",
            "Toets AI-systemen op representativiteit van trainingsdata en ongelijke foutpercentages per groep.",
            "Combineer transparante prebunking met feitelijke bronpublicatie."
          ]
        }
      ]
    },
    "game": {
      "minutes": 50,
      "engine": "m02",
      "title": "Desinformatie & AI-Audit Bureau",
      "introText": "Voer 3 specialistische audits uit bij het Desinformatie & AI-Audit Bureau!",
      "stages": [
        {
          "title": "Ronde 1: Basis — Gecoördineerde botcampagne ontmaskeren (CIB)",
          "hints": [
            "Draai beide netwerk- en WHOIS-tools, markeer beide patronen en kies fake_ai + debunk_block."
          ],
          "missionTitle": "Audit een plotselinge storm van negatieve berichten over een zorginstelling",
          "instruction": "Voer 2 forensische tools uit, tag de 2 bewijsaanwijzingen en stel oordeel + actie vast.",
          "cases": [
            {
              "id": "cib1",
              "shortTitle": "Botnetwerk-storm",
              "title": "310 identieke klachten over wijkziekenhuis binnen 12 minuten",
              "channel": "Social media & klachtenportaal",
              "author": "Cluster @BurgerStem01..310",
              "date": "02-05-2026",
              "domain": "zorg-schandaal-nu.org",
              "visualTitle": "Netwerk-tijdlijn",
              "visualNote": "310 accounts aangemaakt in dezelfde 48 uur posten exact dezelfde 3 alinea’s met 4 sec interval.",
              "minToolsRequired": 2,
              "segments": [
                {
                  "clueId": "b1",
                  "text": "310 accounts met willekeurige cijferreeksen posten synchroon identieke teksten met links naar zorg-schandaal-nu.org."
                },
                {
                  "clueId": "b2",
                  "text": "Geen enkele melding bevat een echte afdelingsnaam of controleerbare datum."
                }
              ],
              "tools": [
                {
                  "id": "t1",
                  "label": "Account- & timing-analyse",
                  "result": "94% van de accounts is < 72 uur oud; identieke API-timestamps (gecoördineerd botnetwerk)."
                },
                {
                  "id": "t2",
                  "label": "WHOIS & klachtenloket-check",
                  "result": "Domein geregistreerd via anonieme proxy; intern klachtenloket zag 0 vergelijkbare meldingen."
                }
              ],
              "requiredClues": [
                "b1",
                "b2"
              ],
              "correctVerdict": "fake_ai",
              "correctAction": "debunk_block"
            }
          ]
        },
        {
          "title": "Ronde 2: Kernmissie — AI-wervingsalgoritme auditen op structurele bias",
          "hints": [
            "Draai de subgroep-audittool en inspecteer beide dossiers.",
            "Dossier 1 (AI CV-screener met historische gender-/postcodebias) → misleading + verify_first; Dossier 2 (onafhankelijke TNO-audit) → reliable + use."
          ],
          "missionTitle": "Toets een AI-CV-screener en een onafhankelijk onderzoeksrapport",
          "instruction": "Voer per dossier de inspectietools uit, tag de bewijsstukken en bepaal het oordeel.",
          "cases": [
            {
              "id": "bias1",
              "shortTitle": "AI CV-Screener",
              "title": "Leveranciersrapport: \"Onze AI-CV-screener is 100% objectief en neutraal\"",
              "channel": "Vendor Audit",
              "author": "HireFast AI",
              "date": "2026",
              "domain": "hirefast-ai.io",
              "minToolsRequired": 1,
              "segments": [
                {
                  "clueId": "bi1",
                  "text": "Model is getraind op 10 jaar historische aannames (88% man, 3 postcodes) zonder subgroeptoets."
                }
              ],
              "tools": [
                {
                  "id": "tb1",
                  "label": "Disparate-impact subgroepscan",
                  "result": "Kandidaten met gelijke kwalificaties uit bepaalde postcodes en vrouwelijke kandidaten scoren 29% lager (structurele trainingsbias!)."
                }
              ],
              "requiredClues": [
                "bi1"
              ],
              "correctVerdict": "misleading",
              "correctAction": "verify_first"
            },
            {
              "id": "tno1",
              "shortTitle": "CBS/TNO Benchmark",
              "title": "Onafhankelijke auditmethodiek algoritmische transparantie (2026)",
              "channel": "Onderzoeksrapport",
              "author": "TNO & Algoritmetoezichthouder",
              "date": "2026",
              "domain": "tno.nl",
              "minToolsRequired": 1,
              "segments": [
                {
                  "clueId": "bi2",
                  "text": "Openbare toetscriteria, reproduceerbare dataset en onafhankelijke peer-review gepubliceerd."
                }
              ],
              "tools": [
                {
                  "id": "tb2",
                  "label": "Methodologie- & broncheck",
                  "result": "Geverifieerde publieke toezichtsmethodiek zonder commercieel belangenconflict."
                }
              ],
              "requiredClues": [
                "bi2"
              ],
              "correctVerdict": "reliable",
              "correctAction": "use"
            }
          ]
        },
        {
          "title": "Ronde 3: Verdieping — Synthetische PDF-vervalsing (AI-document) doorprikken",
          "hints": [
            "Voer PDF-metadata en KvK/Handtekening-verificatie uit, markeer beide signalen en kies fake_ai + debunk_block."
          ],
          "missionTitle": "Forensische verificatie van een zogenaamd \"officieel onderzoeksrapport\"",
          "instruction": "Draai beide forensische checks, markeer de vervalsingskenmerken en sluit het dossier af.",
          "cases": [
            {
              "id": "pdf1",
              "shortTitle": "Vervalst rapport",
              "title": "PDF: \"Inspectierapport — Directe sluiting concurrent XYZ\"",
              "channel": "E-mailbijlage",
              "author": "Anonieme tipgever",
              "date": "18-05-2026",
              "domain": "extern bestand",
              "minToolsRequired": 2,
              "segments": [
                {
                  "clueId": "p1",
                  "text": "Rapport citeert 3 wetenschappelijke artikelen met onbestaande DOI-nummers."
                },
                {
                  "clueId": "p2",
                  "text": "Logo op pagina 1 is licht vervormd met onleesbare kleine letters (AI-beeldartefact)."
                }
              ],
              "tools": [
                {
                  "id": "tp1",
                  "label": "DOI- & literatuurcheck",
                  "result": "Alle 3 geciteerde DOI-nummers bestaan niet (typische LLM-hallucinatie in vervalst rapport)."
                },
                {
                  "id": "tp2",
                  "label": "PDF-metadata & inspectieregister",
                  "result": "Geen geregistreerd kenmerk bij de Inspectie; PDF gegenereerd met gratis online AI-editor."
                }
              ],
              "requiredClues": [
                "p1",
                "p2"
              ],
              "correctVerdict": "fake_ai",
              "correctAction": "debunk_block"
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
        "Waarom noemt de EU AI Act een AI-CV-screener een \"hoog-risico AI-systeem\"?"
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
        "teacherRole": "Introduceer het verschil tussen individuele misinformatie en georganiseerde desinformatie (CIB: gecoördineerde netwerken, timing, identieke sjablonen)."
      },
      {
        "minutes": "25-75",
        "activity": "Praktische HTML-game (Desinformatie & AI-Audit Bureau)",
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
      "Hoe voorkom je als middenkader-specialist dat je eigen organisatie ongemerkt discriminerende AI inkoopt?"
    ],
    "differentiation": {
      "support": "Bespreek het begrip \"disparate impact\" in gewone woorden (gelijke kansen bij gelijke kwalificaties).",
      "challenge": "Laat studenten 4 concrete inkoopeisen formuleren voor een externe AI-leverancier."
    },
    "solutionKey": [
      "Ronde 1: 2 tools, b1+b2, fake_ai + debunk_block.",
      "Ronde 2: HireFast=misleading/verify_first; TNO=reliable/use.",
      "Ronde 3: 2 tools, p1+p2, fake_ai + debunk_block."
    ],
    "commonMistakes": [
      "Alleen de leveranciersclaim geloven zonder de disparate-impact tool te draaien."
    ],
    "rubric": {
      "beginner": "Herken duidelijke manipulatie met steun.",
      "developing": "Auditeert botcampagnes, AI-bias en vervalste documenten zelfstandig.",
      "proficient": "Combineert OSINT, algoritmische biastoetsing en bestuurlijke risicoduidsing op MBO-4 niveau."
    }
  }
});
