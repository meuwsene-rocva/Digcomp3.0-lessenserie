/**
 * DigComp 3.0 MBO Lessenserie — n2-p2-w1 (Werkplek-Inbox & Chatbot Coach)
 * Classic IIFE-free registration via window.DigComp.registerLesson() (offline/file:// compatible).
 */
window.DigComp.registerLesson({
  "id": "n2-p2-w1",
  "level": 2,
  "pillar": 2,
  "pillarAnchor": 2,
  "week": 1,
  "title": "Werkplek-Inbox & Chatbot Coach",
  "subtitle": "Kanaal kiezen, respectvol communiceren en chatbot-prompts verbeteren",
  "durationMinutes": 90,
  "competences": [
    "2.1",
    "2.5"
  ],
  "loIds": [
    "LO2.1.19",
    "LO2.1.20",
    "LO2.5.08",
    "LO2.5.09"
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
      "hookTitle": "Drukke ochtend bij de klantenservice van Woonwinkel ThuisStijl",
      "hookScenario": "Er komen tegelijk een klacht van een klant, een spoedvraag van het magazijn en een onduidelijke conceptprompt voor de interne chatbot binnen. Jij kiest het juiste kanaal, houdt je digitale gedrag respectvol en verbetert de chatbot-prompt.",
      "starterQuestions": [
        "Wanneer gebruik je BCC in plaats van CC bij een e-mail aan meerdere klanten?",
        "Waarom geeft een vage vraag aan een chatbot vaak een onbruikbaar antwoord?"
      ],
      "learningGoals": [
        "Ik kies per werkvloersituatie het passende kanaal en zet ontvangers AVG-veilig in Aan/CC/BCC.",
        "Ik pas respectvol digitaal gedrag (DigComp 2.5) toe bij klachten en collega-berichten.",
        "Ik verbeter een onduidelijke chatbot-prompt door doel, rol en randvoorwaarden toe te voegen."
      ]
    },
    "instruction": {
      "minutes": 15,
      "demoTip": "Leg op het bord het verschil uit tussen CC (iedereen ziet alle e-mailadressen) en BCC (e-mailadressen blijven privé).",
      "cheatSheet": [
        {
          "title": "Aan / CC / BCC & Digitaal gedrag",
          "points": [
            "Aan = moet actie ondernemen.",
            "CC = interne collega ter info.",
            "BCC = externe klanten zodat niemand elkaars e-mailadres ziet (AVG!).",
            "Blijf rustig, feitelijk en oplossingsgericht — ook als een klant boos is."
          ]
        }
      ]
    },
    "game": {
      "minutes": 50,
      "engine": "m05",
      "title": "Werkplek-Inbox & Chatbot Coach",
      "introText": "Beheer de Werkplek-Inbox & Chatbot Coach van Woonwinkel ThuisStijl in 3 rondes.",
      "stages": [
        {
          "title": "Ronde 1: Basis — Klantuitnodiging met BCC (AVG-veilig)",
          "hints": [
            "Kies Zakelijke e-mail.",
            "Zet 25 klanten in BCC (nooit in CC!) en je manager in CC.",
            "Vul een duidelijk onderwerp in met \"uitnodiging\" of \"koopavond\"."
          ],
          "missionTitle": "Stuur een uitnodiging aan 25 vaste klanten zonder e-mailadressen te lekken",
          "instruction": "Kies zakelijke e-mail, zet ontvangers op de juiste plek, vul een helder onderwerp in en kies nette tekst.",
          "incomingFrom": "Teamleider Sanne",
          "incomingMessage": "Stuur onze 25 vaste klanten een uitnodiging voor de koopavond. Niemand mag elkaars privé-e-mailadres zien.",
          "correctChannel": "email",
          "requireSubjectKeywords": [
            "uitnodiging",
            "koopavond"
          ],
          "subjectPlaceholder": "Bijv. Uitnodiging vaste-klanten koopavond ThuisStijl",
          "recipients": [
            {
              "id": "klanten",
              "name": "25 vaste klanten (lijst)",
              "roleHint": "Mogen elkaars e-mailadres NIET zien",
              "initialRole": "cc",
              "expectedRole": "bcc",
              "errorHint": "Zet externe klantlijsten altijd in BCC volgens de AVG!"
            },
            {
              "id": "sanne",
              "name": "Sanne (Teamleider)",
              "roleHint": "Wil kopie ter info",
              "initialRole": "none",
              "expectedRole": "cc"
            }
          ],
          "messageSlots": [
            {
              "id": "sal",
              "label": "Aanhef",
              "initialOptionId": "bad",
              "correctOptionId": "ok",
              "options": [
                {
                  "id": "bad",
                  "text": "Hallo iedereen die ooit iets kocht,"
                },
                {
                  "id": "ok",
                  "text": "Beste klant van ThuisStijl,"
                }
              ]
            },
            {
              "id": "msg",
              "label": "Uitnodiging",
              "initialOptionId": "bad",
              "correctOptionId": "ok",
              "options": [
                {
                  "id": "bad",
                  "text": "Kom donderdag langs of pech gehad."
                },
                {
                  "id": "ok",
                  "text": "U bent van harte welkom op onze koopavond donderdag van 18:00 tot 21:00 uur."
                }
              ]
            }
          ]
        },
        {
          "title": "Ronde 2: Kernmissie — Respectvol reageren op een boze klant (2.5)",
          "hints": [
            "Kies Zakelijke e-mail (schriftelijke bevestiging van de oplossing).",
            "Zet de klant in Aan en vervang verwijtende zinnen door empathisch en feitelijk taalgebruik."
          ],
          "missionTitle": "De-escaleer een klacht over een beschadigde lamp",
          "instruction": "Stel een respectvol, oplossingsgericht antwoord op voor meneer Bakker.",
          "incomingFrom": "Klacht van meneer Bakker",
          "incomingMessage": "BELACHELIJK! De lamp zat met een deuk in de doos. Jullie kunnen ook niks goed doen!",
          "correctChannel": "email",
          "requireSubjectKeywords": [
            "lamp",
            "oplossing",
            "excuses",
            "klacht"
          ],
          "subjectPlaceholder": "Bijv. Oplossing beschadigde lamp — ThuisStijl",
          "recipients": [
            {
              "id": "bakker",
              "name": "Meneer Bakker (Klant)",
              "roleHint": "Directe ontvanger",
              "initialRole": "none",
              "expectedRole": "to"
            },
            {
              "id": "pub",
              "name": "Openbare socialmedia-pagina",
              "roleHint": "Privéklacht hoort niet openbaar",
              "initialRole": "cc",
              "expectedRole": "none"
            }
          ],
          "messageSlots": [
            {
              "id": "tone",
              "label": "Reactie op frustratie",
              "initialOptionId": "bad",
              "correctOptionId": "ok",
              "options": [
                {
                  "id": "bad",
                  "text": "U hoeft niet zo te schreeuwen, wij kunnen er ook niks aan doen."
                },
                {
                  "id": "ok",
                  "text": "Wat vervelend dat de lamp beschadigd is aangekomen. Onze excuses voor het ongemak."
                }
              ]
            },
            {
              "id": "sol",
              "label": "Concrete oplossing",
              "initialOptionId": "bad",
              "correctOptionId": "ok",
              "options": [
                {
                  "id": "bad",
                  "text": "Zoek het maar uit met de bezorgdienst."
                },
                {
                  "id": "ok",
                  "text": "Wij sturen kosteloos een nieuwe lamp op of boeken het bedrag binnen 3 werkdagen terug."
                }
              ]
            }
          ]
        },
        {
          "title": "Ronde 3: Verdieping — Vage chatbot-prompt verbeteren",
          "hints": [
            "Kies Teamchat (interne chatbot-assistent).",
            "Vervang de vage opdracht door een duidelijke rol, korte lengte en beleefde B1-toon zonder klantgegevens."
          ],
          "missionTitle": "Verbeter de prompt voor de interne winkelchatbot",
          "instruction": "Zet de juiste interne assistent aan en kies de prompt-onderdelen die een helder, AVG-veilig antwoord opleveren.",
          "incomingFrom": "Interne AI-assistent",
          "incomingMessage": "Je wilt een standaardtekst laten opstellen voor ruilen binnen 30 dagen (zonder klantnamen).",
          "correctChannel": "chat",
          "showSubject": false,
          "recipients": [
            {
              "id": "bot",
              "name": "Interne Kennisbank-Chatbot",
              "roleHint": "Directe ontvanger",
              "initialRole": "none",
              "expectedRole": "to"
            }
          ],
          "messageSlots": [
            {
              "id": "p1",
              "label": "Rol & doel",
              "initialOptionId": "bad",
              "correctOptionId": "ok",
              "options": [
                {
                  "id": "bad",
                  "text": "Schrijf iets over ruilen."
                },
                {
                  "id": "ok",
                  "text": "Schrijf als klantenservicemedewerker een korte uitleg over ruilen binnen 30 dagen met kassabon."
                }
              ]
            },
            {
              "id": "p2",
              "label": "Taalniveau & privacy",
              "initialOptionId": "bad",
              "correctOptionId": "ok",
              "options": [
                {
                  "id": "bad",
                  "text": "Zet het adres en telefoonnummer van meneer Bakker er ook in."
                },
                {
                  "id": "ok",
                  "text": "Gebruik vriendelijke B1-taal, maximaal 4 zinnen, zonder persoonsgegevens."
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
        "Wat zijn de gevolgen als een bedrijf per ongeluk 25 klantadressen in CC verstuurt?"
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
        "teacherRole": "Leg op het bord het verschil uit tussen CC (iedereen ziet alle e-mailadressen) en BCC (e-mailadressen blijven privé)."
      },
      {
        "minutes": "25-75",
        "activity": "Praktische HTML-game (Werkplek-Inbox & Chatbot Coach)",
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
      "Hoe merk je het verschil tussen stevig opkomen voor beleid en onbeleefd reageren?"
    ],
    "differentiation": {
      "support": "Bespreek samen waarom BCC een AVG-bescherming is.",
      "challenge": "Laat studenten een eigen voorbeeld van een korte B1-chatbotprompt bedenken voor hun eigen stage."
    },
    "solutionKey": [
      "Ronde 1: Email, Klanten=BCC, Sanne=CC, onderwerp met uitnodiging/koopavond, nette aanhef/tekst.",
      "Ronde 2: Email, Bakker=Aan, Socialmedia=Niet, excuses + concrete oplossing.",
      "Ronde 3: Chat, Bot=Aan, heldere rol + B1/AVG-veilige randvoorwaarde."
    ],
    "commonMistakes": [
      "Klantenlijst in CC laten staan.",
      "Openbare socialmedia-pagina niet weghalen uit CC."
    ],
    "rubric": {
      "beginner": "Kiest met steun beleefde zinnen.",
      "developing": "Gebruikt Aan/CC/BCC correct en schrijft respectvolle antwoorden.",
      "proficient": "Combineert kanaalkeuze, AVG-veilig delen, de-escalatie en heldere prompts."
    }
  }
});
