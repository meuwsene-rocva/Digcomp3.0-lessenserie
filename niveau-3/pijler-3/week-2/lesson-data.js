/**
 * DigComp 3.0 MBO Lessenserie — n3-p3-w2 (Data-Storytelling & Co-Redactie)
 * Classic IIFE-free registration via window.DigComp.registerLesson() (offline/file:// compatible).
 */
window.DigComp.registerLesson({
  "id": "n3-p3-w2",
  "level": 3,
  "pillar": 3,
  "pillarAnchor": 3,
  "week": 2,
  "title": "Data-Storytelling & Co-Redactie",
  "subtitle": "Ruwe cijfers omzetten in eerlijke visuals en bronnen uit meerdere formats samenbrengen",
  "durationMinutes": 90,
  "competences": [
    "3.2"
  ],
  "loIds": [
    "LO3.2.13",
    "LO3.2.14",
    "LO3.2.17",
    "LO3.2.18",
    "LO3.2.19"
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
      "hookTitle": "Data-storytelling & co-redactie met AI bij Vakblad TechniekNu",
      "hookScenario": "Als junior redacteur combineer je onderzoeksdata met AI-ondersteuning tot een helder vakartikel. De AI maakt echter subtiele fouten: het mengt correlatie en oorzaak, verzint een citaat en plakt per ongeluk vertrouwelijke interviewgegevens door.",
      "starterQuestions": [
        "Wat is het verschil tussen \"twee cijfers stijgen tegelijk\" (correlatie) en \"het een veroorzaakt het ander\"?",
        "Waarom mag je een door AI verzonnen citaat nooit onder naam van een echte persoon publiceren?"
      ],
      "learningGoals": [
        "Ik ontwerp gestructureerde, AVG-veilige prompts voor data-storytelling en co-redactie.",
        "Ik herken en corrigeer subtiele AI-hallucinaties (verzonnen citaten, foutieve causaliteit, bias).",
        "Ik integreer tekst en cijfers eerlijk en controleerbaar tot een publicatiewaardig stuk."
      ]
    },
    "instruction": {
      "minutes": 15,
      "demoTip": "Bespreek dat AI graag \"mooie citaten\" verzint als je vraagt om een levendig artikel — menselijke bronverificatie is daarom onmisbaar.",
      "cheatSheet": [
        {
          "title": "Data-Storytelling & AI Co-Redactie",
          "points": [
            "Geef AI alleen geanonimiseerde data en verbied het verzinnen van citaten of bronnen.",
            "Check elk getal, percentage en oorzaak-gevolg-verband tegen de brontabel.",
            "Verwijder eenzijdige framing of stereotyperende taal (bias-check)."
          ]
        }
      ]
    },
    "game": {
      "minutes": 50,
      "engine": "m10",
      "title": "Data-Storytelling & Co-Redactie",
      "introText": "Werk als eindredacteur in de Data-Storytelling & Co-Redactie Studio in 3 rondes!",
      "stages": [
        {
          "title": "Ronde 1: Basis — Geanonimiseerde dataprompt & citaat-hallucinatie herstellen",
          "hints": [
            "Haal het e-mailadres en de naam van de geïnterviewde uit het promptvak.",
            "Selecteer beide verplichte bouwblokken, genereer en herstel het verzonnen citaat rechts."
          ],
          "missionTitle": "Schrijf een datagedreven korte update zonder verzonnen citaten",
          "instruction": "Anonimiseer de prompt, selecteer de juiste redactie-instructies, genereer en herstel het verzonnen citaat.",
          "initialPrompt": "Vat de enquête onder 80 monteurs samen (contact: p.deboer@technieknu.nl): 68% wil kortere digitale werkbonnen.",
          "forbiddenPiiTerms": [
            "p.deboer@technieknu.nl"
          ],
          "promptBlocks": [
            {
              "id": "b1",
              "label": "Data-trouw: gebruik exact 68% en n=80",
              "snippet": "Vermeld exact 68% op basis van 80 respondenten.",
              "required": true
            },
            {
              "id": "b2",
              "label": "Anti-hallucinatie: verzin géén citaten of namen",
              "snippet": "Verzin geen quotes of extra bronnen.",
              "required": true
            },
            {
              "id": "b3",
              "label": "Maak het spannender met verzonnen dramatische quotes",
              "snippet": "Verzin quotes.",
              "forbidden": true,
              "reason": "Verzonnen citaten ondermijnen alle geloofwaardigheid!"
            }
          ],
          "aiDraftIssues": [
            {
              "id": "i1",
              "flawedText": "Hoofdmonteur Klaas Smit roept: \"Papieren bonnen zijn een ramp voor de hele bouwsector!\"",
              "correctedText": "Uit de interne peiling onder 80 monteurs geeft 68% aan voorkeur te hebben voor kortere digitale werkbonnen.",
              "explanation": "Verzonnen citaat verwijderd en vervangen door het echte onderzoeksfeit."
            }
          ]
        },
        {
          "title": "Ronde 2: Kernmissie — Causaliteitsfout & genderbias uit AI-artikel halen",
          "hints": [
            "Selecteer de 2 goede richtlijnen (Inclusieve taal + Geen onbewezen oorzaak), genereer en corrigeer beide AI-fouten."
          ],
          "missionTitle": "Redigeer een AI-concept op drogredenen en stereotypering",
          "instruction": "Stel de prompt in, genereer het concept en herstel zowel de causaliteitsfout als de stereotypering.",
          "initialPrompt": "Schrijf een korte inleiding over de groei van mbo-techniekstudenten in duurzame energie (+14% in 2026).",
          "promptBlocks": [
            {
              "id": "r1",
              "label": "Inclusief taalgebruik (alle genders welkom in techniek)",
              "snippet": "Spreek zowel vrouwen als mannen neutraal en inclusief aan.",
              "required": true
            },
            {
              "id": "r2",
              "label": "Feitelijk verband: beweer geen onbewezen oorzaak",
              "snippet": "Noem de +14% groei zonder niet-onderzochte oorzaken te verzinnen.",
              "required": true
            }
          ],
          "aiDraftIssues": [
            {
              "id": "c1",
              "flawedText": "Elke handige jongeman die graag sleutelt kan nu direct aan de slag als zonnepaneelmonteur.",
              "correctedText": "Alle mbo-studenten met interesse in duurzame techniek vinden volop kansen als monteur of technicus.",
              "explanation": "Stereotyperende genderbias omgezet naar inclusieve vaktaal."
            },
            {
              "id": "c2",
              "flawedText": "De groei van 14% komt uitsluitend doordat het afgelopen zomer warmer weer was.",
              "correctedText": "De instroom groeide in 2026 met 14%; over de exacte oorzaken doet deze telling geen uitspraak.",
              "explanation": "Onbewezen oorzaak-gevolgclaim gecorrigeerd."
            }
          ]
        },
        {
          "title": "Ronde 3: Verdieping — Multi-bron samenvatting voor directie zonder gevoelige klantdata",
          "hints": [
            "Verwijder het 06-nummer en de klantnaam \"Brouwerij De Molen\" uit het tekstvak.",
            "Kies de 2 verplichte blokken, genereer en herstel de verkeerd berekende procentuele besparing."
          ],
          "missionTitle": "Maak een executive summary zonder klantdata of rekenfout",
          "instruction": "Schoon de prompt op, genereer en herstel de AI-rekenfout in het eindconcept.",
          "initialPrompt": "Maak een samenvatting van pilot bij klant Brouwerij De Molen (contact 06-88776655): energieverbruik daalde van 1000 naar 800 kWh.",
          "forbiddenPiiTerms": [
            "Brouwerij De Molen"
          ],
          "promptBlocks": [
            {
              "id": "d1",
              "label": "Anonimiseer klant naar \"Pilotklant A\"",
              "snippet": "Gebruik \"Pilotklant A\" zonder bedrijfs- of contactgegevens.",
              "required": true
            },
            {
              "id": "d2",
              "label": "Reken nauwkeurig (daling 1000 → 800 = 20%)",
              "snippet": "Controleer de procentuele daling exact.",
              "required": true
            }
          ],
          "aiDraftIssues": [
            {
              "id": "m1",
              "flawedText": "De pilot leverde een spectaculaire energiebesparing van 80% op!",
              "correctedText": "Het verbruik bij Pilotklant A daalde van 1000 naar 800 kWh — een reële besparing van 20%.",
              "explanation": "AI verwarde het resterende verbruik (80%) met de besparing (20%)!"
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
        "Waarom verwarren taalmodellen soms \"80% over\" met \"80% besparing\"?"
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
        "teacherRole": "Bespreek dat AI graag \"mooie citaten\" verzint als je vraagt om een levendig artikel — menselijke bronverificatie is daarom onmisbaar."
      },
      {
        "minutes": "25-75",
        "activity": "Praktische HTML-game (Data-Storytelling & Co-Redactie)",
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
      "Hoe merk je stereotypering (bias) op in een door AI geschreven vacature- of voorlichtingstekst?"
    ],
    "differentiation": {
      "support": "Bespreek samen waarom 1000 → 800 exact 20% besparing is.",
      "challenge": "Laat studenten een eigen 4-punten \"AI-eindredactie-checklist\" schrijven."
    },
    "solutionKey": [
      "Ronde 1: Verwijder mail, b1+b2, fix verzonnen citaat.",
      "Ronde 2: r1+r2, fix genderbias + onbewezen oorzaak.",
      "Ronde 3: Verwijder klantnaam+06, d1+d2, fix 80% → 20% rekenfout."
    ],
    "commonMistakes": [
      "Vergeten de klantnaam \"Brouwerij De Molen\" uit de prompt te halen in Ronde 3."
    ],
    "rubric": {
      "beginner": "Herstelt opvallende fouten met hulp.",
      "developing": "Prompt AVG-veilig en corrigeert hallucinaties en bias zelfstandig.",
      "proficient": "Levert journalistiek en cijfermatig betrouwbare mens-AI co-redactie."
    }
  }
});
