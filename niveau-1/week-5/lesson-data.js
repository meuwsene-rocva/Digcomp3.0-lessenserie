/**
 * DigComp 3.0 MBO Lessenserie — n1-w5 (Eerste Werkdag Rescue)
 * Classic IIFE-free registration via window.DigComp.registerLesson() (offline/file:// compatible).
 */
window.DigComp.registerLesson({
  "id": "n1-w5",
  "level": 1,
  "pillar": 0,
  "pillarAnchor": 5,
  "week": 5,
  "title": "Eerste Werkdag Rescue",
  "subtitle": "Kleine storingen oplossen en alle basisvaardigheden inzetten op stage",
  "durationMinutes": 90,
  "competences": [
    "5.1",
    "5.2",
    "5.4",
    "1.1",
    "2.1",
    "4.1"
  ],
  "loIds": [
    "LO5.1.06",
    "LO5.1.07",
    "LO5.2.04",
    "LO5.2.06",
    "LO5.4.05",
    "LO1.1.05",
    "LO2.1.10",
    "LO4.1.06"
  ],
  "aiFocus": "AI-Expliciet",
  "mboLinks": [
    "Entree Basis",
    "Loopbaan & Burgerschap",
    "Eindopdracht Basiscursus"
  ],
  "ksaTags": [
    "Kennis",
    "Vaardigheid",
    "Houding"
  ],
  "phases": {
    "intro": {
      "minutes": 15,
      "hookTitle": "Eindmissie: Je eerste zelfstandige werkdag!",
      "hookScenario": "Vandaag mag je alles wat je in week 1 t/m 4 leerde combineren bij Wijkcentrum De Schakel! De bonprinter doet het niet, je collega met dyslexie wil hulp bij de leesinstellingen, en er komt een verdachte e-mail binnen in de postbus.",
      "starterQuestions": [
        "Wat controleer je als eerste als een printer of beeldscherm niet werkt?",
        "Welke digitale vaardigheid uit de afgelopen 4 weken vond je het handigst?"
      ],
      "learningGoals": [
        "Ik los een eenvoudige technische storing stap-voor-stap op voordat ik hulp inschakel.",
        "Ik stel toegankelijke hulpinstellingen in voor mijzelf of een collega.",
        "Ik pas zoeken, netjes communiceren en veilig werken samen toe op een echte werkdag."
      ]
    },
    "instruction": {
      "minutes": 15,
      "demoTip": "Herhaal de 3-stappen storingsregel: 1) Check stroom & kabels, 2) Check wifi/instelling, 3) Herstart en vraag dan gericht hulp.",
      "cheatSheet": [
        {
          "title": "Storing oplossen in 3 stappen",
          "points": [
            "Check eerst het simpelste: stekker, papier, wifi of mute-knop.",
            "Probeer eerst één ding tegelijk te testen (diagnose).",
            "Lukt het niet? Schrijf op wat je al gecontroleerd hebt voor de helpdesk."
          ]
        },
        {
          "title": "Werkplek op maat & Veilig werken",
          "points": [
            "Grotere letters, hoog contrast en voorleesfunctie helpen iedereen prettiger werken.",
            "Vertrouw geen haastige e-mails die om wachtwoorden vragen."
          ]
        }
      ]
    },
    "game": {
      "minutes": 45,
      "engine": "capstone",
      "title": "Eerste Werkdag Rescue",
      "introText": "Rond alle 3 missies van je eerste werkdag af en verdien het Niveau 1 Basiscursus-bewijs!",
      "stages": [
        {
          "title": "Ronde 1: Basis — Los de bonprinter-storing op",
          "subEngine": "m16",
          "hints": [
            "Voer links minstens 2 diagnosechecks uit (bijv. Stekker & Lampje + Papierlade).",
            "De diagnose laat zien dat de papierlade leeg is én het klepje open staat.",
            "Kies de juiste oorzaak en vink het bijvullen van papier + sluiten van de klep aan (NIET de printer weggooien!)."
          ],
          "subConfig": {
            "mode": "diagnostics",
            "missionTitle": "Ticket #101: De balieprinter print niet",
            "instruction": "Voer eerst de diagnosechecks uit, kies de echte oorzaak en selecteer de juiste herstelstappen.",
            "ticketText": "Melding van de balie: \"Ik klik op printen maar er komt geen bonnetje uit de printer. Het oranje lampje knippert.\"",
            "minProbesRequired": 2,
            "probes": [
              {
                "id": "pwr",
                "label": "Check stekker & stroomlampje",
                "output": "Stekker zit goed. Groen stroomlampje brandt; oranje papierlampje knippert."
              },
              {
                "id": "paper",
                "label": "Open papierlade",
                "output": "Papierrol is helemaal op en klepje klikt niet dicht."
              },
              {
                "id": "wifi",
                "label": "Check netwerkkabel",
                "output": "Printer is verbonden en online."
              }
            ],
            "rootCauseOptions": [
              {
                "value": "broken",
                "label": "Printer is helemaal kapot en moet weg"
              },
              {
                "value": "paper_empty",
                "label": "Papierrol is leeg en klepje staat open"
              },
              {
                "value": "no_power",
                "label": "Er is geen stroom in het gebouw"
              }
            ],
            "correctRootCause": "paper_empty",
            "fixSteps": [
              {
                "id": "refill",
                "label": "Nieuwe papierrol plaatsen en klep goed dichtklikken",
                "required": true
              },
              {
                "id": "testprint",
                "label": "Korte testbon printen ter controle",
                "required": true
              },
              {
                "id": "buynew",
                "label": "Direct een dure nieuwe printer bestellen",
                "required": false,
                "warning": "Onnodig! De printer is niet kapot."
              }
            ],
            "successSummary": "Storing in 2 minuten opgelost zonder dure monteur!"
          }
        },
        {
          "title": "Ronde 2: Kernmissie — Werkplek op maat voor collega Sam",
          "subEngine": "m16",
          "hints": [
            "Collega Sam heeft dyslexie en wordt snel moe van kleine tekst.",
            "Zet \"Voorleesfunctie\", \"Grotere letters & regelafstand\" en \"Spraak-naar-tekst\" AAN.",
            "Zet \"Knipperende reclame-popups\" UIT."
          ],
          "subConfig": {
            "mode": "assistive",
            "missionTitle": "Help collega Sam de computer prettig in te stellen",
            "instruction": "Activeer de hulpmiddelen die Sam helpen om e-mails en roosters rustig te lezen en te typen.",
            "personaText": "Collega Sam (balie-assistent) heeft dyslexie. Kleine letters dansen op het scherm en lange teksten typen kost veel energie.",
            "tools": [
              {
                "id": "tts",
                "label": "Voorleesfunctie (tekst-naar-spraak)",
                "detail": "Leest e-mails en instructies rustig voor.",
                "expectedEnabled": true
              },
              {
                "id": "font",
                "label": "Grotere letters en ruime regelafstand",
                "detail": "Maakt tekst veel overzichtelijker.",
                "expectedEnabled": true
              },
              {
                "id": "stt",
                "label": "Spraak-naar-tekst (dicteren)",
                "detail": "Sam kan korte notities inspreken.",
                "expectedEnabled": true
              },
              {
                "id": "flash",
                "label": "Snelle knipperende meldingen op hele scherm",
                "detail": "Leidt af en geeft onrust.",
                "initialEnabled": true,
                "expectedEnabled": false
              }
            ],
            "successSummary": "Geweldig! Sam kan nu met plezier en zelfstandig werken."
          }
        },
        {
          "title": "Ronde 3: Verdieping — Einde werkdag: veilig mailchecken",
          "subEngine": "m13",
          "hints": [
            "Open de technische header van de mail \"Gratis bonus voor nieuwe stagiairs\".",
            "Markeer het vreemde afzenderadres en het verzoek om je wachtwoord in te vullen.",
            "Kies \"Niet klikken + in quarantaine zetten & melden bij IT/CERT\" en zet automatische schermvergrendeling AAN."
          ],
          "subConfig": {
            "missionTitle": "Laatste check voor je naar huis gaat",
            "instruction": "Beoordeel de verdachte e-mail aan de balie en zorg dat de balie-pc veilig wordt afgesloten.",
            "alerts": [
              {
                "id": "endmail",
                "shortTitle": "Mail: Stagiair-bonus",
                "channel": "E-mail",
                "sender": "administratie@schakel-bonus-claim.ru",
                "subject": "Vul vandaag je wachtwoord in voor €150 bonus!",
                "technicalHeader": "SPF: FAIL | Reply-To: hack@gratis-claim.ru | Link: http://inlog-nep-schakel.ru",
                "clues": [
                  {
                    "id": "m1",
                    "text": "Afzender: administratie@schakel-bonus-claim.ru (vreemd buitenlands domein)"
                  },
                  {
                    "id": "m2",
                    "text": "Vul je stage-wachtwoord in om €150 te ontvangen"
                  }
                ],
                "requiredIocs": [
                  "m1",
                  "m2"
                ],
                "expectedAction": "quarantine_report"
              }
            ],
            "hardeningControls": [
              {
                "id": "logout",
                "label": "Uitloggen / scherm vergrendelen als je wegloopt van de gedeelde pc",
                "initialValue": false,
                "expectedValue": true
              }
            ],
            "successSummary": "Gefeliciteerd! Je hebt je hele eerste werkdag én de Niveau 1 Basiscursus succesvol afgerond!"
          }
        }
      ]
    },
    "reflection": {
      "minutes": 15,
      "prompts": [
        "Welke van de 3 taken uit Eerste Werkdag Rescue ging je het makkelijkst af?",
        "Welk hulpmiddel op een computer (zoals voorlezen of groter lettertype) vind je zelf nuttig?",
        "Waar ben je het meest trots op na deze 5 weken basiscursus?"
      ],
      "plenaryQuestions": [
        "Welke digitale vaardigheid wil je hierna nog verder oefenen?",
        "Hoe zorg je dat de volgende collega veilig werkt op een gedeelde computer?"
      ]
    }
  },
  "teacherGuide": {
    "timeline": [
      {
        "minutes": "0-15",
        "activity": "Terugblik week 1–4 & introductie eindmissie",
        "teacherRole": "Benoem kort alle 5 pijlers die nu samenkomen."
      },
      {
        "minutes": "15-30",
        "activity": "3-stappen storingsplan & toegankelijkheid",
        "teacherRole": "Laat toegankelijkheidsopties op Windows/Chromebook kort zien."
      },
      {
        "minutes": "30-75",
        "activity": "Capstone HTML-game: Eerste Werkdag Rescue",
        "teacherRole": "Observeer zelfstandigheid als formatieve eindcheck van de basiscursus."
      },
      {
        "minutes": "75-90",
        "activity": "Lesbewijs printen & afronding basiscursus",
        "teacherRole": "Vier het behalen van de 5-weekse basiscursus en bespreek vervolg (Niveau 2)."
      }
    ],
    "preparation": [
      "Browser, print/PDF-mogelijkheid voor het eind-Lesbewijs."
    ],
    "discussionPrompts": [
      "Wat was het belangrijkste dat je in deze 5 weken hebt geleerd?"
    ],
    "differentiation": {
      "support": "Laat studenten per ronde even pauzeren en samen de feedback lezen.",
      "challenge": "Vraag studenten om een eigen 3-stappen kaartje te schrijven voor een storing op hun eigen stage."
    },
    "solutionKey": [
      "Ronde 1: Voer minstens 2 probes uit, kies \"Papierrol is leeg en klepje staat open\", vink nieuwe rol + testbon aan.",
      "Ronde 2: Voorleesfunctie, grotere letters en spraak-naar-tekst AAN; knipperende popups UIT.",
      "Ronde 3: Markeer vreemd domein + wachtwoordvraag, kies quarantaine/melden en zet schermvergrendeling AAN."
    ],
    "commonMistakes": [
      "Direct \"nieuwe printer bestellen\" aanvinken in Ronde 1.",
      "Uitloggen/vergrendelen vergeten aan te vinken in Ronde 3."
    ],
    "rubric": {
      "beginner": "Rondt de eindmissie af met regelmatige hints en begeleiding.",
      "developing": "Lost de storing, werkplekinstelling en phishing-mail zelfstandig op met maximaal 1–2 fouten.",
      "proficient": "Doorloopt alle 3 de beroepstaken vloeiend, veilig en reflecteert concreet op de eigen stagepraktijk."
    }
  }
});
