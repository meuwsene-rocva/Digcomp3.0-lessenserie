/**
 * DigComp 3.0 MBO Lessenserie — n3-p2-w1 (Klant- & Teamcommunicatie Simulator)
 * Classic IIFE-free registration via window.DigComp.registerLesson() (offline/file:// compatible).
 */
window.DigComp.registerLesson({
  "id": "n3-p2-w1",
  "level": 3,
  "pillar": 2,
  "pillarAnchor": 2,
  "week": 1,
  "title": "Klant- & Teamcommunicatie Simulator",
  "subtitle": "Multikanaal-dilemma’s afhandelen, gestructureerde AI-prompts verfijnen en inclusief blijven",
  "durationMinutes": 90,
  "competences": [
    "2.1",
    "2.5"
  ],
  "loIds": [
    "LO2.1.21",
    "LO2.1.23",
    "LO2.1.24",
    "LO2.5.14"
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
      "hookTitle": "Escalatie en gevoelige klantcommunicatie bij ZorgService Midden",
      "hookScenario": "Als medewerker backoffice/planning krijg je te maken met een uitgelopen levering van een medisch hulpmiddel, een heftige discussie in een teamchat en een AI-antwoordsjabloon dat te kil klinkt. Jij kiest de juiste kanaalstrategie en past professioneel digitaal gedrag (2.5) toe.",
      "starterQuestions": [
        "Wanneer schakel je over van chatten of mailen naar een direct telefoongesprek?",
        "Hoe reageer je constructief wanneer twee collega’s elkaar openbaar verwijten maken in de teamchat?"
      ],
      "learningGoals": [
        "Ik stem kanaalkeuze, ontvangers (Aan/CC/BCC) en toon af op urgentie en gevoeligheid.",
        "Ik de-escaleer conflicten in digitale team- en klantcommunicatie (DigComp 2.5 Digitaal gedrag).",
        "Ik geef een AI-schrijfbot gerichte instructies voor een empathisch, feitelijk klantbericht."
      ]
    },
    "instruction": {
      "minutes": 15,
      "demoTip": "Bespreek het escalatiemoment: zodra er 2 keer misverstand ontstaat in chat/mail → bellen of videobellen!",
      "cheatSheet": [
        {
          "title": "De-escaleren op MBO-3 niveau",
          "points": [
            "Erken de emotie zonder schuld af te schuiven.",
            "Haal gevoelige persoonsconflicten uit openbare groepskanalen.",
            "Bevestig mondelinge afspraken kort en helder per mail."
          ]
        }
      ]
    },
    "game": {
      "minutes": 50,
      "engine": "m05",
      "title": "Klant- & Teamcommunicatie Simulator",
      "introText": "Navigeer 3 complexe praktijksituaties in de Klant- & Teamcommunicatie Simulator!",
      "stages": [
        {
          "title": "Ronde 1: Basis — Gevoelige leveringsvertraging direct oplossen",
          "hints": [
            "Een medisch hulpmiddel is urgent en emotioneel → kies Telefoon!",
            "Zet alleen de cliënt in Aan (geen andere cliënten in CC) en kies een rustige, empathische toon."
          ],
          "missionTitle": "Informeer een ongeruste cliënt over een vertraagde rolstoellevering",
          "instruction": "Kies het meest passende kanaal, wijs de ontvanger juist toe en stel een empathische reactie samen.",
          "incomingFrom": "Planning-alert 11:30",
          "incomingMessage": "De rolstoel voor mevrouw Jansen komt door pech pas om 16:00 i.p.v. 13:00. Ze had een belangrijke familieafspraak.",
          "correctChannel": "phone",
          "showSubject": false,
          "recipients": [
            {
              "id": "cli",
              "name": "Mevrouw Jansen (Cliënt)",
              "initialRole": "none",
              "expectedRole": "to"
            },
            {
              "id": "grp",
              "name": "Algemene groepschat alle chauffeurs",
              "initialRole": "cc",
              "expectedRole": "none"
            }
          ],
          "messageSlots": [
            {
              "id": "m1",
              "label": "Opening & erkenning",
              "initialOptionId": "bad",
              "correctOptionId": "ok",
              "options": [
                {
                  "id": "bad",
                  "text": "Ja sorry, bus is stuk, dus u moet maar wachten tot 16:00."
                },
                {
                  "id": "ok",
                  "text": "Goedemiddag mevrouw Jansen, het spijt ons enorm maar door voertuigpech is uw levering vertraagd naar 16:00 uur."
                }
              ]
            },
            {
              "id": "m2",
              "label": "Meedenken & alternatief",
              "initialOptionId": "bad",
              "correctOptionId": "ok",
              "options": [
                {
                  "id": "bad",
                  "text": "Daar kunnen wij ook niets aan veranderen."
                },
                {
                  "id": "ok",
                  "text": "Kunt u om 16:00 uur thuis zijn, of zal ik direct een tijdelijke leenrolstoel via een collega-koerier regelen?"
                }
              ]
            }
          ]
        },
        {
          "title": "Ronde 2: Kernmissie — Conflict in teamchat de-escaleren (2.5)",
          "hints": [
            "Kies Videogesprek (of persoonlijk 1-op-1 i.p.v. openbaar uitvechten in de groepschat).",
            "Betrek de twee betrokken collega’s in Aan en sluit de externe leverancier uit."
          ],
          "missionTitle": "Los een oplopend misverstand tussen planning en magazijn op",
          "instruction": "Haal het conflict uit de openbare chat door een kort overleg in te plannen met neutrale, oplossingsgerichte taal.",
          "incomingFrom": "Teamchat #Planning",
          "incomingMessage": "Twee collega’s sturen elkaar boze berichten met hoofdletters en uitroeptekens in een kanaal met 30 meelezers.",
          "correctChannel": "video",
          "requireSubjectKeywords": [
            "afstemming",
            "overleg",
            "planning"
          ],
          "subjectPlaceholder": "Bijv. Korte afstemming planning & magazijn (10 min)",
          "recipients": [
            {
              "id": "c1",
              "name": "Collega Planning & Collega Magazijn",
              "initialRole": "none",
              "expectedRole": "to"
            },
            {
              "id": "ext",
              "name": "Externe leverancier",
              "initialRole": "cc",
              "expectedRole": "none"
            }
          ],
          "messageSlots": [
            {
              "id": "t1",
              "label": "Neutrale uitnodiging",
              "initialOptionId": "bad",
              "correctOptionId": "ok",
              "options": [
                {
                  "id": "bad",
                  "text": "Jullie gedragen je kinderachtig in de chat, nu ophouden!"
                },
                {
                  "id": "ok",
                  "text": "Ik zie dat er via chat misverstanden ontstaan. Laten we 10 minuten beeldbellen om de overdracht samen helder af te spreken."
                }
              ]
            }
          ]
        },
        {
          "title": "Ronde 3: Verdieping — Herhaalbare AI-klantreactie prompten zonder bias",
          "hints": [
            "Kies Teamchat (interne AI-assistent) en zorg voor neutrale, inclusieve B1-taal zonder persoonlijke medische details."
          ],
          "missionTitle": "Ontwerp een AVG-veilige prompt voor een neutraal excuusbericht",
          "instruction": "Stuur de interne AI-assistent met de juiste promptkeuzes aan.",
          "incomingFrom": "Interne AI-Schrijfhulp",
          "incomingMessage": "Je wilt een herbruikbaar excuussjabloon voor vertraagde leveringen genereren.",
          "correctChannel": "chat",
          "showSubject": false,
          "recipients": [
            {
              "id": "ai",
              "name": "Interne AI-Schrijfhulp",
              "initialRole": "none",
              "expectedRole": "to"
            }
          ],
          "messageSlots": [
            {
              "id": "p1",
              "label": "Instructie & privacy",
              "initialOptionId": "bad",
              "correctOptionId": "ok",
              "options": [
                {
                  "id": "bad",
                  "text": "Gebruik de diagnose en het adres van mevrouw Jansen in het sjabloon."
                },
                {
                  "id": "ok",
                  "text": "Gebruik uitsluitend plaatsaanduidingen zoals [NAAM] en [TIJD], zonder medische of klantgegevens."
                }
              ]
            },
            {
              "id": "p2",
              "label": "Toon & inclusiviteit",
              "initialOptionId": "bad",
              "correctOptionId": "ok",
              "options": [
                {
                  "id": "bad",
                  "text": "Schrijf een droge juridische tekst vol jargon zodat we niet aansprakelijk zijn."
                },
                {
                  "id": "ok",
                  "text": "Gebruik heldere, empathische B1-taal met één duidelijke contactoptie."
                }
              ]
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
        "Waarom werkt een kort bel- of videogesprek beter bij spanningen dan een lange reeks chatberichten?"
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
        "teacherRole": "Bespreek het escalatiemoment: zodra er 2 keer misverstand ontstaat in chat/mail → bellen of videobellen!"
      },
      {
        "minutes": "25-75",
        "activity": "Praktische HTML-game (Klant- & Teamcommunicatie Simulator)",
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
      "Hoe bewaak je professioneel digitaal gedrag in WhatsApp- of Teams-groepen op je stage?"
    ],
    "differentiation": {
      "support": "Bespreek kort waarom externe leveranciers niet bij interne conflicten horen.",
      "challenge": "Laat studenten een 3-stappen \"chat-etiquette\" voor hun eigen team opstellen."
    },
    "solutionKey": [
      "Ronde 1: Telefoon, Cliënt=Aan, Groepschat=Niet, empathie+alternatief.",
      "Ronde 2: Video, beide collega’s=Aan, Extern=Niet, onderwerp met afstemming/overleg, neutrale toon.",
      "Ronde 3: Chat, AI=Aan, plaatsaanduidingen + empathische B1-taal."
    ],
    "commonMistakes": [
      "In Ronde 2 kiezen voor Teamchat terwijl het conflict daar juist escaleerde."
    ],
    "rubric": {
      "beginner": "Past toon aan met sturing.",
      "developing": "Kiest passende kanalen en de-escaleert zelfstandig.",
      "proficient": "Hanteert strategische kanaalkeuze, respectvol digitaal gedrag en AVG-veilige AI-sjablonen."
    }
  }
});
