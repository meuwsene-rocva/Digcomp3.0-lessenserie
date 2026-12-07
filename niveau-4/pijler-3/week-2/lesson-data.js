/**
 * DigComp 3.0 MBO Lessenserie — n4-p3-w2 (Interactief Rapportage-Atelier)
 * Classic IIFE-free registration via window.DigComp.registerLesson() (offline/file:// compatible).
 */
window.DigComp.registerLesson({
  "id": "n4-p3-w2",
  "level": 4,
  "pillar": 3,
  "pillarAnchor": 3,
  "week": 2,
  "title": "Interactief Rapportage-Atelier",
  "subtitle": "Multi-bron data herstructureren tot interactief beslisrapport met AI-herkomstverantwoording",
  "durationMinutes": 90,
  "competences": [
    "3.2"
  ],
  "loIds": [
    "LO3.2.17",
    "LO3.2.18",
    "LO3.2.19",
    "LO3.2.23",
    "LO3.2.25"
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
      "hookTitle": "Interactief Rapportage-Atelier: AI-co-redactie voor bestuur & stakeholders",
      "hookScenario": "Als specialist stel je een jaarrapportage samen uit financiële, operationele en klantdata. Je gebruikt een AI-promptarchitectuur (Rol, Structuur, Anti-Hallucinatie, Privacy-filter), maar ontmaskert subtiele vertekeningen, verzonnen benchmarks en AVG-risico’s voordat het bestuur het rapport leest.",
      "starterQuestions": [
        "Welke 5 vaste bouwstenen maken een geavanceerde systeemprompt betrouwbaar en herhaalbaar?",
        "Hoe controleer je of een AI-gegenereerde managementsamenvatting belangrijke risico’s en nuances niet heeft weggelaten?"
      ],
      "learningGoals": [
        "Ik ontwerp herbruikbare, geanonimiseerde prompt-templates voor zakelijke rapportages.",
        "Ik spoor subtiele numerieke fouten, cherry-picking en juridische risico’s op in AI-conceptrapportages.",
        "Ik integreer tekst, bronverwijzingen en menselijke kwaliteitsborging tot bestuursklare rapportages."
      ]
    },
    "instruction": {
      "minutes": 15,
      "demoTip": "Leg uit wat \"automation bias\" is: hoe strakker en professioneler een AI-rapport oogt, hoe sneller mensen geneigd zijn reken- en nuancefouten over het hoofd te zien!",
      "cheatSheet": [
        {
          "title": "Bestuursklare AI-Redactie (MBO-4)",
          "points": [
            "Plak nooit ongeanonimiseerde HR-, klant- of contractdata in een LLM.",
            "Dwing bronverwijzing af: \"Gebruik uitsluitend onderstaande kerncijfers; markeer ontbrekende data als [ONBEKEND]\".",
            "Controleer percentages, trendrichtingen en weggelaten risico’s handmatig tegen de brontabel."
          ]
        }
      ]
    },
    "game": {
      "minutes": 50,
      "engine": "m10",
      "title": "Interactief Rapportage-Atelier",
      "introText": "Bouw, toets en redigeer 3 bestuursrapportages in het Interactief Rapportage-Atelier!",
      "stages": [
        {
          "title": "Ronde 1: Basis — Privacy-veilige prompt & verzonnen benchmark verwijderen",
          "hints": [
            "Haal het IBAN-nummer en de privé-klantnaam \"Van Dijk Holding\" uit het promptvak.",
            "Kies de 2 verplichte bouwblokken, genereer en herstel de verzonnen branche-benchmark rechts."
          ],
          "missionTitle": "Maak een kwartaalsamenvatting zonder klantnamen of verzonnen benchmarks",
          "instruction": "Anonimiseer de prompt, selecteer de juiste governance-blokken, genereer en herstel het AI-concept.",
          "initialPrompt": "Vat Q2 samen voor Van Dijk Holding (factuur NL55ABNA0123456789): doorlooptijd daalde van 5 naar 4 dagen.",
          "forbiddenPiiTerms": [
            "Van Dijk Holding"
          ],
          "promptBlocks": [
            {
              "id": "b1",
              "label": "Anonimisering: vervang klantnamen door \"Klantsegment B2B\"",
              "snippet": "Gebruik alleen geanonimiseerde segmentnamen.",
              "required": true
            },
            {
              "id": "b2",
              "label": "Anti-hallucinatie: verzin geen externe marktgemiddelden",
              "snippet": "Gebruik alleen aangeleverde cijfers; geen verzonnen benchmarks.",
              "required": true
            },
            {
              "id": "b3",
              "label": "Verzin hoge marktcijfers zodat ons team er beter uitziet",
              "snippet": "Verzin benchmarks.",
              "forbidden": true
            }
          ],
          "aiDraftIssues": [
            {
              "id": "i1",
              "flawedText": "Met 4 dagen doorlooptijd presteren wij 300% beter dan het landelijke CBS-gemiddelde van 16 dagen.",
              "correctedText": "De gemiddelde doorlooptijd binnen het B2B-segment verbeterde in Q2 van 5 naar 4 werkdagen (-20%).",
              "explanation": "Verzonnen CBS-benchmark verwijderd en vervangen door de feitelijke daling (-20%)."
            }
          ]
        },
        {
          "title": "Ronde 2: Kernmissie — Weggelaten risico’s en cherry-picking in jaarrapport corrigeren",
          "hints": [
            "Selecteer \"Gebalanceerd: benoem zowel succes als risico\" en \"Korte B2-bestuurssamenvatting\", genereer en herstel beide subtiele AI-vertekeningen."
          ],
          "missionTitle": "Herstel een te rooskleurige AI-samenvatting van het jaarverslag",
          "instruction": "Stel de prompt in, genereer en corrigeer zowel de weggelaten uitval als de foutieve vergelijking.",
          "initialPrompt": "Schrijf een bestuurssamenvatting: omzet +8%, ziekteverzuim steeg van 4,1% naar 6,3%, 2 security-incidenten opgelost.",
          "promptBlocks": [
            {
              "id": "r1",
              "label": "Gebalanceerde analyse: rapporteer successen én risico’s eerlijk",
              "snippet": "Neem zowel omzetgroei als stijgend verzuim en security-incidenten op.",
              "required": true
            },
            {
              "id": "r2",
              "label": "Bestuursformat: 3 kernpunten + concrete vervolgactie",
              "snippet": "Lever een zakelijke B2-samenvatting met concrete actiepunten.",
              "required": true
            }
          ],
          "aiDraftIssues": [
            {
              "id": "c1",
              "flawedText": "Een vlekkeloos topjaar met uitsluitend stijgende cijfers en 0 noemenswaardige risico’s!",
              "correctedText": "De omzet groeide met 8%, maar het oplopende verzuim (van 4,1% naar 6,3%) vraagt direct om een gericht preventieplan.",
              "explanation": "Weggelaten verzuimrisico (cherry-picking) hersteld voor eerlijke bestuursinformatie."
            },
            {
              "id": "c2",
              "flawedText": "Omdat er 2 security-incidenten zijn opgelost, kunnen we het securitybudget volgend jaar halveren.",
              "correctedText": "De 2 opgeloste security-incidenten onderstrepen het belang van blijvende investering in monitoring en training.",
              "explanation": "Onlogische AI-conclusie rechtgezet."
            }
          ]
        },
        {
          "title": "Ronde 3: Verdieping — Engelstalige partnerbriefing samenvatten met bronverantwoording",
          "hints": [
            "Haal het e-mailadres uit de prompt, selecteer \"Bronverwijzing + AI-disclosure opnemen\", genereer en herstel de foute juridische interpretatie."
          ],
          "missionTitle": "Vertaal & synthetiseer een Engelstalige compliance-update voor het MT",
          "instruction": "Verwijder PII, activeer bronverantwoording, genereer en herstel de juridische misinterpretatie.",
          "initialPrompt": "Summarize EU partner update (sender: legal@partner.eu): SLA uptime target 99.5%, audit due Q4 2026.",
          "promptBlocks": [
            {
              "id": "d1",
              "label": "Transparantie: voeg bronvermelding + AI-conceptlabel toe",
              "snippet": "Vermeld bron (Partner Update 2026) en markeer als menselijk geverifieerd AI-concept.",
              "required": true
            },
            {
              "id": "d2",
              "label": "Exacte getallen: behoud 99,5% SLA en deadline Q4 2026",
              "snippet": "Wijzig geen percentages of deadlines.",
              "required": true
            }
          ],
          "aiDraftIssues": [
            {
              "id": "m1",
              "flawedText": "De partner garandeert 100% foutloze werking en de audit is pas in 2028 nodig.",
              "correctedText": "De partner hanteert een SLA-doel van 99,5% beschikbaarheid en de verplichte audit staat gepland voor Q4 2026.",
              "explanation": "Foutieve SLA-garantie (100% i.p.v. 99,5%) en verkeerd jaartal (2028 i.p.v. Q4 2026) gecorrigeerd!"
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
        "Wat is \"automation bias\" en hoe blijf je daar als middenkader-specialist scherp op bij strakke AI-rapporten?"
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
        "teacherRole": "Leg uit wat \"automation bias\" is: hoe strakker en professioneler een AI-rapport oogt, hoe sneller mensen geneigd zijn reken- en nuancefouten over het hoofd te zien!"
      },
      {
        "minutes": "25-75",
        "activity": "Praktische HTML-game (Interactief Rapportage-Atelier)",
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
      "Waarom moet een bestuurssamenvatting juist de risico’s en uitzonderingen nooit wegpoetsen?"
    ],
    "differentiation": {
      "support": "Lees de cijfers in de prompt direct naast het AI-concept rechts.",
      "challenge": "Laat studenten een herbruikbare 5-regelige \"MT-Rapportage Systeemprompt\" schrijven."
    },
    "solutionKey": [
      "Ronde 1: Verwijder Van Dijk Holding + IBAN, b1+b2, fix CBS-benchmark.",
      "Ronde 2: r1+r2, fix cherry-picking + securitybudget.",
      "Ronde 3: Verwijder legal@partner.eu, d1+d2, fix 99,5% & Q4 2026."
    ],
    "commonMistakes": [
      "Vergeten dat ook de bedrijfsnaam \"Van Dijk Holding\" in Ronde 1 weg moest."
    ],
    "rubric": {
      "beginner": "Herstelt grove fouten met hulp.",
      "developing": "Anonimiseert prompts en corrigeert subtiele vertekeningen en getallen.",
      "proficient": "Beheerst professionele mens-AI rapportageredactie zonder automation bias."
    }
  }
});
