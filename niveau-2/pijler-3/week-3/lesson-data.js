/**
 * DigComp 3.0 MBO Lessenserie — n2-p3-w3 (Licentie-Check Balie)
 * Classic IIFE-free registration via window.DigComp.registerLesson() (offline/file:// compatible).
 */
window.DigComp.registerLesson({
  "id": "n2-p3-w3",
  "level": 2,
  "pillar": 3,
  "pillarAnchor": 3,
  "week": 3,
  "title": "Licentie-Check Balie",
  "subtitle": "Copyright en Creative Commons controleren, bronvermelding bouwen en AI labelen",
  "durationMinutes": 90,
  "competences": [
    "3.3"
  ],
  "loIds": [
    "LO3.3.05",
    "LO3.3.16",
    "LO3.3.17"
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
      "hookTitle": "Foto’s, muziek en AI-beelden bij Kledingwinkel UrbanWear",
      "hookScenario": "Voor een nieuwe Instagram-actie en winkelfolder heeft een collega foto’s van Google Afbeeldingen geplukt en een achtergrondmuziekje van een bekende artiest gedownload. Dat kan de winkel een hoge schadeclaim opleveren!",
      "starterQuestions": [
        "Mag je een foto van Google Afbeeldingen zomaar op de website van je stagebedrijf zetten?",
        "Wat betekenen de letters BY, NC, SA en ND bij een Creative Commons-licentie?"
      ],
      "learningGoals": [
        "Ik herken het verschil tussen auteursrechtelijk beschermd materiaal, Creative Commons en AI-content.",
        "Ik stel live een passende Creative Commons-licentie samen (CC BY, NC, SA, ND).",
        "Ik schrijf een correcte bronvermelding inclusief AI-label waar nodig."
      ]
    },
    "instruction": {
      "minutes": 15,
      "demoTip": "Teken de 4 bouwstenen van Creative Commons kort uit: BY (Naamsvermelding), NC (Niet-Commercieel), SA (GelijkDelen), ND (GeenAfgeleideWerken).",
      "cheatSheet": [
        {
          "title": "Creative Commons in het kort",
          "points": [
            "BY = altijd maker en licentie vermelden.",
            "NC = niet voor commerciële reclame/verkoop.",
            "SA = aangepast werk weer onder dezelfde licentie delen.",
            "ND = je mag het beeld niet bewerken of bijsnijden."
          ]
        }
      ]
    },
    "game": {
      "minutes": 50,
      "engine": "m11",
      "title": "Licentie-Check Balie",
      "introText": "Werk achter de Licentie-Check Balie van Kledingwinkel UrbanWear in 3 praktische rondes.",
      "stages": [
        {
          "title": "Ronde 1: Basis — Mag deze foto in de winkelfolder?",
          "hints": [
            "Een foto van een nieuwsfotograaf zonder licentie mag je NIET zomaar gebruiken.",
            "Een CC BY 4.0 foto mag wél gebruikt worden mét bronvermelding.",
            "Een AI-sfeerbeeld mag gebruikt worden mét transparant AI-label."
          ],
          "missionTitle": "Beoordeel 3 beelden voor de voorjaarsfolder",
          "instruction": "Kies per bestand de juridisch juiste actie voor de commerciële folder van UrbanWear.",
          "assets": [
            {
              "id": "a1",
              "title": "Straatfoto bekende modefotograaf (via Google)",
              "licenseTag": "© Alle rechten voorbehouden",
              "usageContext": "Geen toestemming gevraagd, gevonden op nieuwswebsite.",
              "expectedDecision": "ask_or_replace"
            },
            {
              "id": "a2",
              "title": "Katoenstof close-up (Maker: Studio Tex)",
              "licenseTag": "CC BY 4.0",
              "usageContext": "Vrij te gebruiken, ook commercieel, met naamsvermelding.",
              "expectedDecision": "use_credit"
            },
            {
              "id": "a3",
              "title": "Etalage-achtergrond gegenereerd met AI",
              "licenseTag": "AI-gegenereerd (eigen prompt)",
              "usageContext": "Wordt geplaatst in de digitale folder.",
              "expectedDecision": "use_ai_label"
            }
          ]
        },
        {
          "title": "Ronde 2: Kernmissie — Commerciële NC-valkuil & eigen CC-licentie kiezen",
          "hints": [
            "Let op: een CC BY-NC foto mag NIET in een commerciële winkeladvertentie!",
            "Configureer rechts een CC BY-SA 4.0 licentie (vink SA aan, NC en ND uit) en vul een korte bronvermelding in."
          ],
          "missionTitle": "Herken de NC-beperking en stel een CC BY-SA 4.0 licentie samen",
          "instruction": "Beoordeel het NC-bestand links en bouw rechts een CC BY-SA 4.0 licentie met bronvermelding.",
          "assets": [
            {
              "id": "a4",
              "title": "Popnummer uit Top 40 voor winkel-Reel",
              "licenseTag": "© Platenlabel / Buma",
              "usageContext": "Commerciële reclamevideo op zakelijk Instagram-account.",
              "expectedDecision": "ask_or_replace"
            },
            {
              "id": "a5",
              "title": "Sneaker-illustratie (CC BY-NC 4.0)",
              "licenseTag": "CC BY-NC 4.0 (Niet-Commercieel)",
              "usageContext": "Bedoeld voor een betaalde kortingsadvertentie.",
              "expectedDecision": "ask_or_replace",
              "errorHint": "NC betekent Niet-Commercieel! Voor winkelreclame mag deze niet zonder toestemming."
            }
          ],
          "licenseBuilder": {
            "scenario": "UrbanWear deelt een gratis maatgids-infographic: iedereen mag deze delen en aanpassen, ook commercieel, mits ze de maker noemen én aanpassingen onder dezelfde licentie delen (CC BY-SA 4.0).",
            "expectNc": false,
            "expectSa": true,
            "expectNd": false,
            "expectAiTag": false,
            "requireAuthorText": true,
            "defaultTitle": "Maatgids UrbanWear"
          }
        },
        {
          "title": "Ronde 3: Verdieping — Onderwijs-handout met NC, ND en AI-label",
          "hints": [
            "Stel CC BY-NC-ND 4.0 in (vink NC én ND aan, SA uit).",
            "Vink ook het transparante AI-label aan en vul de bronvermelding in."
          ],
          "missionTitle": "Stel een strikte licentie met AI-label samen voor een stagemap",
          "instruction": "Configureer CC BY-NC-ND 4.0 + AI-transparantielabel + bronvermelding.",
          "licenseBuilder": {
            "scenario": "Een gastdocent deelt een geïllustreerde leskaart die alleen niet-commercieel (NC) en onbewerkt (ND) gedeeld mag worden, met een door AI gemaakte tekening erin.",
            "expectNc": true,
            "expectSa": false,
            "expectNd": true,
            "expectAiTag": true,
            "requireAuthorText": true,
            "defaultTitle": "Leskaart Duurzame Textiel"
          }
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
        "Waarom sluiten SA (GelijkDelen) en ND (GeenAfgeleideWerken) elkaar uit?"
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
        "teacherRole": "Teken de 4 bouwstenen van Creative Commons kort uit: BY (Naamsvermelding), NC (Niet-Commercieel), SA (GelijkDelen), ND (GeenAfgeleideWerken)."
      },
      {
        "minutes": "25-75",
        "activity": "Praktische HTML-game (Licentie-Check Balie)",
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
      "Waar vind je gratis, veilige stockfoto’s en muziek met heldere licenties voor je stage?"
    ],
    "differentiation": {
      "support": "Zet de 4 afkortingen BY / NC / SA / ND zichtbaar op het bord.",
      "challenge": "Laat studenten opzoeken wat het verschil is tussen CC0 (publiek domein) en CC BY 4.0."
    },
    "solutionKey": [
      "Ronde 1: a1=ask_or_replace, a2=use_credit, a3=use_ai_label.",
      "Ronde 2: a4+a5=ask_or_replace; CC BY-SA 4.0 (SA aan) + bronvermelding.",
      "Ronde 3: CC BY-NC-ND 4.0 (NC+ND aan) + AI-label AAN + bronvermelding."
    ],
    "commonMistakes": [
      "Denken dat CC BY-NC wel mag in een zakelijke winkelreclame.",
      "Vergeten de bronvermelding in te vullen."
    ],
    "rubric": {
      "beginner": "Onderscheidt met hulp beschermd materiaal van vrije licenties.",
      "developing": "Past CC BY/NC/SA/ND en AI-labels correct toe op praktijkcases.",
      "proficient": "Bouwt foutloze licenties en bronvermeldingen en licht juridische grenzen helder toe."
    }
  }
});
