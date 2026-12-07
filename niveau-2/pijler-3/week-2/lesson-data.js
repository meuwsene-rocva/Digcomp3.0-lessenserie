/**
 * DigComp 3.0 MBO Lessenserie — n2-p3-w2 (Document- & Grafiek-Remix)
 * Classic IIFE-free registration via window.DigComp.registerLesson() (offline/file:// compatible).
 */
window.DigComp.registerLesson({
  "id": "n2-p3-w2",
  "level": 2,
  "pillar": 3,
  "pillarAnchor": 3,
  "week": 2,
  "title": "Document- & Grafiek-Remix",
  "subtitle": "Tekst, tabel en grafiek combineren met eerlijke assen en transparante AI-vermelding",
  "durationMinutes": 90,
  "competences": [
    "3.2"
  ],
  "loIds": [
    "LO3.2.11",
    "LO3.2.12",
    "LO3.2.13",
    "LO3.2.14"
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
      "hookTitle": "Gastinformatie herschrijven bij Hotel De Kust",
      "hookScenario": "Je werkt bij de receptie van Hotel De Kust en wilt een lange, lastige Engelse leveranciersmail omzetten naar een duidelijke Nederlandse welkomstbrief. Je mag een lokale AI-hulp gebruiken, maar zonder gastgegevens te lekken én met scherpe eindcontrole op fouten.",
      "starterQuestions": [
        "Waarom mag je nooit het e-mailadres of BSN van een gast in een publieke AI-tool plakken?",
        "Welke fouten maakt AI vaak als je een document laat samenvatten of herschrijven?"
      ],
      "learningGoals": [
        "Ik stel een veilige, duidelijke AI-prompt samen zonder persoonsgegevens (AVG).",
        "Ik genereer een concept en controleer alle feiten, tijden en bedragen zelf.",
        "Ik pas toon en lengte van een tekst aan op de doelgroep."
      ]
    },
    "instruction": {
      "minutes": 15,
      "demoTip": "Laat de live AVG-lekscanner in M10 zien: zodra er een 06-nummer of e-mail in staat, kleurt de badge direct rood!",
      "cheatSheet": [
        {
          "title": "Veilig & slim AI-redactiewerk",
          "points": [
            "Haal altijd namen, 06-nummers, e-mails, IBAN en BSN weg vóór je een prompt invoert.",
            "Geef Rol + Doelgroep + Lengte + Toon op in je prompt.",
            "Lees elk AI-concept regel voor regel na op verzonnen tijden of prijzen."
          ]
        }
      ]
    },
    "game": {
      "minutes": 50,
      "engine": "m10",
      "title": "Document- & Grafiek-Remix",
      "introText": "Oefen AVG-veilig prompten en kritisch redigeren in het Document- & Grafiek-Remix Lab van Hotel De Kust.",
      "stages": [
        {
          "title": "Ronde 1: Basis — Verwijder gastgegevens uit je prompt",
          "hints": [
            "Haal het e-mailadres (jan@gast.nl) en 06-nummer uit het prompt-tekstvak.",
            "Selecteer de 2 goede bouwblokken (Rol receptie + B1-taal) en klik op Genereer lokaal AI-concept.",
            "Corrigeer daarna de foute ontbijttijd rechts."
          ],
          "missionTitle": "Maak een AVG-veilige prompt voor een welkomstbericht",
          "instruction": "Verwijder eerst de persoonsgegevens uit de prompt-editor, kies de juiste bouwblokken, genereer het concept en herstel de AI-fout.",
          "initialPrompt": "Schrijf een welkomstmail voor gast jan@gast.nl (06-12345678) over het ontbijt en wifi.",
          "forbiddenPiiTerms": [
            "jan@gast.nl"
          ],
          "promptBlocks": [
            {
              "id": "b1",
              "label": "Rol: vriendelijke hotelreceptionist",
              "snippet": "Je bent receptionist bij Hotel De Kust.",
              "required": true
            },
            {
              "id": "b2",
              "label": "Stijl: heldere B1-taal, max 5 zinnen",
              "snippet": "Schrijf in vriendelijk B1-Nederlands, maximaal 5 zinnen.",
              "required": true
            },
            {
              "id": "b3",
              "label": "Verzin zelf gratis kamers en kortingen",
              "snippet": "Beloof gratis upgrades.",
              "forbidden": true,
              "reason": "AI mag nooit zelf beloftes of kortingen verzinnen!"
            }
          ],
          "aiDraftIssues": [
            {
              "id": "i1",
              "flawedText": "Het ontbijt wordt elke ochtend gratis op bed gebracht tussen 05:00 en 13:00 uur.",
              "correctedText": "Het ontbijtbuffet staat elke ochtend klaar in het restaurant van 07:00 tot 10:30 uur.",
              "explanation": "Verzonnen tijden en roomservice gecorrigeerd naar echte hoteltijden."
            }
          ]
        },
        {
          "title": "Ronde 2: Kernmissie — Samenvatting voor nieuwe collega’s controleren",
          "hints": [
            "Selecteer de 2 verplichte bouwblokken (Stappenlijst + Geen gastdata).",
            "Genereer het concept en corrigeer beide AI-fouten over inchecken en sleutelpassen."
          ],
          "missionTitle": "Remix een lange handleiding naar een korte balie-checklist",
          "instruction": "Bouw de prompt, genereer het concept en verbeter beide onnauwkeurigheden in de AI-tekst.",
          "initialPrompt": "Vat de incheckprocedure samen in 4 duidelijke punten voor een nieuwe collega.",
          "promptBlocks": [
            {
              "id": "b1",
              "label": "Format: genummerde checklist (4 stappen)",
              "snippet": "Lever een genummerde checklist van 4 stappen.",
              "required": true
            },
            {
              "id": "b2",
              "label": "Controle: blijf bij de opgegeven feiten",
              "snippet": "Voeg geen eigen regels toe; gebruik alleen het hotelprotocol.",
              "required": true
            }
          ],
          "aiDraftIssues": [
            {
              "id": "i1",
              "flawedText": "Stap 2: Maak altijd een volledige kopie van het paspoort inclusief BSN en bewaar die op de balie.",
              "correctedText": "Stap 2: Controleer het legitimatiebewijs kort op naam en leg nooit een onbeveiligde BSN-kopie op de balie (AVG).",
              "explanation": "BSN-kopie maken mag niet zomaar onder de AVG!"
            },
            {
              "id": "i2",
              "flawedText": "Stap 4: Schrijf het kamernummer met watervaste stift op de sleutelpas.",
              "correctedText": "Stap 4: Geef de sleutelpas in een neutraal hoesje zonder kamernummer op de pas (veiligheid bij verlies).",
              "explanation": "Kamernummer op de pas is een inbraakrisico bij verlies."
            }
          ]
        },
        {
          "title": "Ronde 3: Verdieping — Grafiektekst & gastbeoordelingen samenvatten",
          "hints": [
            "Haal het IBAN-nummer uit het promptvak.",
            "Selecteer het bouwblok \"Feitelijke toon + cijfers behouden\", genereer en verbeter de foutief afgeronde klantscore."
          ],
          "missionTitle": "Maak een korte kwartaalupdate zonder vervormde cijfers",
          "instruction": "Anonimiseer de prompt, kies de juiste richtlijn, genereer en herstel de foute conclusie uit de AI-tekst.",
          "initialPrompt": "Vat onze gastcijfers samen (factuurref NL20RABO0123456789): gemiddelde score 8,2 op 120 reacties.",
          "promptBlocks": [
            {
              "id": "b1",
              "label": "Cijferprecisie: neem exacte cijfers over",
              "snippet": "Neem het exacte gemiddelde (8,2) en aantal reacties (120) over zonder overdrijving.",
              "required": true
            },
            {
              "id": "b2",
              "label": "Overdrijf de score naar een 9,5 voor reclame",
              "snippet": "Rond af naar een 9,5.",
              "forbidden": true,
              "reason": "Cijfers opblazen is misleidend."
            }
          ],
          "aiDraftIssues": [
            {
              "id": "i1",
              "flawedText": "100% van alle duizenden gasten gaf Hotel De Kust een perfecte 10!",
              "correctedText": "Op basis van 120 gastbeoordelingen behaalde Hotel De Kust een mooie gemiddelde score van 8,2.",
              "explanation": "Overdreven AI-claim teruggebracht naar het echte cijfer."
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
        "Waarom is het gevaarlijk als een hotelpas het kamernummer toont of een paspoort met BSN wordt gekopieerd?"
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
        "teacherRole": "Laat de live AVG-lekscanner in M10 zien: zodra er een 06-nummer of e-mail in staat, kleurt de badge direct rood!"
      },
      {
        "minutes": "25-75",
        "activity": "Praktische HTML-game (Document- & Grafiek-Remix)",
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
      "Hoe merk je dat een AI-samenvatting cijfers heeft overdreven of verzonnen?"
    ],
    "differentiation": {
      "support": "Wijs samen de rode AVG-waarschuwing aan zodra een e-mail of IBAN in het vak staat.",
      "challenge": "Laat studenten de uiteindelijke tekst zelf nog inkorten tot 3 krachtige zinnen."
    },
    "solutionKey": [
      "Ronde 1: Verwijder jan@gast.nl en 06-12345678, kies b1+b2, genereer, fix ontbijttijden.",
      "Ronde 2: Kies b1+b2, genereer, fix paspoort-BSN + sleutelpas-kamernummer.",
      "Ronde 3: Verwijder IBAN, kies b1 (niet b2), genereer, fix 8,2/120 cijfers."
    ],
    "commonMistakes": [
      "Vergeten op \"Genereer lokaal AI-concept\" te klikken na het aanpassen van de prompt.",
      "Alleen het e-mailadres verwijderen en het 06-nummer laten staan."
    ],
    "rubric": {
      "beginner": "Verwijdert persoonsgegevens na waarschuwing van de scanner.",
      "developing": "Stelt AVG-veilige prompts op en herstelt fouten in AI-concepten.",
      "proficient": "Hanteert consequente mens-in-de-lus kwaliteitscontrole op privacy en feitelijkheid."
    }
  }
});
