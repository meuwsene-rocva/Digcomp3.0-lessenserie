/**
 * DigComp 3.0 MBO Lessenserie — n4-p2-w1 (Communicatieregisseur & Escalatie-Desk)
 * Classic IIFE-free registration via window.DigComp.registerLesson() (offline/file:// compatible).
 */
window.DigComp.registerLesson({
  "id": "n4-p2-w1",
  "level": 4,
  "pillar": 2,
  "pillarAnchor": 2,
  "week": 1,
  "title": "Communicatieregisseur & Escalatie-Desk",
  "subtitle": "Hybride klantevent modereren, prompt-templates ontwerpen en online gedragscode opstellen",
  "durationMinutes": 90,
  "competences": [
    "2.1",
    "2.5"
  ],
  "loIds": [
    "LO2.1.24",
    "LO2.1.27",
    "LO2.1.29",
    "LO2.5.15",
    "LO2.5.16",
    "LO2.5.17",
    "LO2.5.20"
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
      "hookTitle": "Communicatieregisseur & Escalatie-Desk bij een landelijke dienstverlener",
      "hookScenario": "Als teamleider/communicatieregisseur stuur je gevoelige stakeholdercommunicatie aan: een dreigende persvraag, een verhit conflict met een strategische partner én het opstellen van een organisatierichtlijn voor respectvol en transparant digitaal gedrag (DigComp 2.5).",
      "starterQuestions": [
        "Hoe verschilt communicatie richting pers/externe stakeholders van interne crisisupdates?",
        "Welke kaders moet een teamleider stellen wanneer medewerkers AI inzetten voor klant- en stakeholdercommunicatie?"
      ],
      "learningGoals": [
        "Ik regisseer meerkanaals stakeholdercommunicatie met heldere rolverdeling (Aan/CC/BCC) en de-escalatie.",
        "Ik handhaaf professionele gedragsnormen (2.5) bij complexe conflicten en persvragen.",
        "Ik formuleer beleidsmatige AI-communicatieprompts zonder reputatie- of AVG-risico."
      ]
    },
    "instruction": {
      "minutes": 15,
      "demoTip": "Leg het \"Eén-stem-beleid\" (single point of contact) bij escalaties en persvragen uit.",
      "cheatSheet": [
        {
          "title": "Stakeholder- & Escalatieregie (MBO-4)",
          "points": [
            "Urgent conflict met kernpartner? Direct direct contact (telefoon/video) + schriftelijke samenvatting.",
            "Extern publiek nooit vermengen met interne juridische afstemming (CC/BCC-discipline).",
            "Blijf feitelijk, erken impact zonder voorbarige juridische schuldbekentenis, bied concreet vervolg."
          ]
        }
      ]
    },
    "game": {
      "minutes": 50,
      "engine": "m05",
      "title": "Communicatieregisseur & Escalatie-Desk",
      "introText": "Neem de regie op de Communicatieregisseur & Escalatie-Desk in 3 rondes!",
      "stages": [
        {
          "title": "Ronde 1: Basis — Strategisch partnerconflict de-escaleren",
          "hints": [
            "Kies Videogesprek voor directe, constructieve afstemming op directieniveau.",
            "Zet de accountdirecteur van de partner in Aan, eigen juridisch adviseur in CC, en sluit de externe perslijst uit!"
          ],
          "missionTitle": "De-escaleer een dreigende contractopzegging van een kernpartner",
          "instruction": "Kies het geschikte kanaal, de juiste stakeholder-ontvangers, een zakelijk onderwerp en de-escalerende formuleringen.",
          "incomingFrom": "Accountdirecteur Partner",
          "incomingMessage": "Na twee leveringsfouten overwegen wij het jaarcontract per direct op te zeggen én dit met onze branchevereniging te delen.",
          "correctChannel": "video",
          "requireSubjectKeywords": [
            "overleg",
            "oplossing",
            "samenwerking",
            "contract"
          ],
          "subjectPlaceholder": "Bijv. Spoedoverleg herstelplan samenwerking 2026",
          "recipients": [
            {
              "id": "part",
              "name": "Accountdirecteur Partner",
              "initialRole": "none",
              "expectedRole": "to"
            },
            {
              "id": "jur",
              "name": "Eigen Kwaliteits- & Juridisch Adviseur",
              "initialRole": "none",
              "expectedRole": "cc"
            },
            {
              "id": "pers",
              "name": "Externe perslijst",
              "initialRole": "cc",
              "expectedRole": "none"
            }
          ],
          "messageSlots": [
            {
              "id": "op",
              "label": "Erkenning & regie",
              "initialOptionId": "bad",
              "correctOptionId": "ok",
              "options": [
                {
                  "id": "bad",
                  "text": "Dat is onzin, jullie eigen systeem zat fout en dreigen met de branche helpt niet."
                },
                {
                  "id": "ok",
                  "text": "Dank voor uw duidelijke signaal. Wij nemen de leveringsfouten zeer serieus en bespreken vandaag graag ons concrete herstelplan."
                }
              ]
            },
            {
              "id": "ac",
              "label": "Vervolgvoorstel",
              "initialOptionId": "bad",
              "correctOptionId": "ok",
              "options": [
                {
                  "id": "bad",
                  "text": "Mail volgende maand maar weer als het is gezakt."
                },
                {
                  "id": "ok",
                  "text": "Zullen we vandaag om 15:00 uur 20 minuten beeldbellen met onze kwaliteitsadviseur om harde verbeterafspraken vast te leggen?"
                }
              ]
            }
          ]
        },
        {
          "title": "Ronde 2: Kernmissie — Pers- en klantstatement bij korte dienststoring",
          "hints": [
            "Kies Zakelijke e-mail, zet 150 zakelijke klanten in BCC en de directie in CC.",
            "Vul een feitelijk onderwerp in met \"storing\" of \"update\" en kies transparante, rustige formuleringen."
          ],
          "missionTitle": "Verstuur een transparante stakeholderupdate over een 2-uur systeemstoring",
          "instruction": "Configureer een AVG-veilige verzending (BCC!) en stel een helder, feitelijk bericht op.",
          "incomingFrom": "Directie / Crisisteam",
          "incomingMessage": "Het bestelportaal lag tussen 09:00 en 11:00 uit door een netwerkupdate. Geen datalek. Informeer alle 150 zakelijke klanten.",
          "correctChannel": "email",
          "requireSubjectKeywords": [
            "storing",
            "update",
            "portaal",
            "herstel"
          ],
          "recipients": [
            {
              "id": "kl",
              "name": "150 zakelijke klanten (verzendgroep)",
              "initialRole": "cc",
              "expectedRole": "bcc"
            },
            {
              "id": "dir",
              "name": "Directie & Woordvoering",
              "initialRole": "none",
              "expectedRole": "cc"
            }
          ],
          "messageSlots": [
            {
              "id": "st",
              "label": "Feitelijke transparantie",
              "initialOptionId": "bad",
              "correctOptionId": "ok",
              "options": [
                {
                  "id": "bad",
                  "text": "Er was een klein technisch dingetje, verder geen vragen stellen a.u.b."
                },
                {
                  "id": "ok",
                  "text": "Tussen 09:00 en 11:00 uur was ons bestelportaal tijdelijk niet bereikbaar. De storing is volledig opgelost en er zijn geen klantgegevens geraakt."
                }
              ]
            }
          ]
        },
        {
          "title": "Ronde 3: Verdieping — Beleidsrichtlijn voor AI in klantcommunicatie prompten",
          "hints": [
            "Kies Teamchat (interne AI-beleidsassistent) en selecteer de kaders rondom transparantie, verplichte menselijke controle en AVG-verbod."
          ],
          "missionTitle": "Genereer een concept-beleidsrichtlijn voor AI-gebruik op de afdeling",
          "instruction": "Stuur de interne AI-assistent met de juiste governance-kaders aan.",
          "incomingFrom": "Interne Beleidsassistent",
          "incomingMessage": "Stel 5 kernregels op voor medewerkers die AI inzetten bij klantcommunicatie.",
          "correctChannel": "chat",
          "showSubject": false,
          "recipients": [
            {
              "id": "bot",
              "name": "Interne AI-Beleidsassistent",
              "initialRole": "none",
              "expectedRole": "to"
            }
          ],
          "messageSlots": [
            {
              "id": "g1",
              "label": "Governance & AVG-grens",
              "initialOptionId": "bad",
              "correctOptionId": "ok",
              "options": [
                {
                  "id": "bad",
                  "text": "Medewerkers mogen vrij alle klantklachten in publieke chatbots plakken."
                },
                {
                  "id": "ok",
                  "text": "Verbied persoons- en contractgegevens in externe AI-tools en verplicht menselijke eindcontrole op elk extern bericht."
                }
              ]
            },
            {
              "id": "g2",
              "label": "Transparantie (DigComp 2.5 & EU AI Act)",
              "initialOptionId": "bad",
              "correctOptionId": "ok",
              "options": [
                {
                  "id": "bad",
                  "text": "Verzwijg altijd dat klanten met een geautomatiseerde chatbot praten."
                },
                {
                  "id": "ok",
                  "text": "Maak transparant wanneer een chatbot/AI wordt gebruikt en bied altijd een directe route naar een medewerker."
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
        "Waarom is het expliciet benoemen dat er \"geen klantgegevens zijn geraakt\" cruciaal in een storingsupdate (mits 100% geverifieerd)?"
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
        "teacherRole": "Leg het \"Eén-stem-beleid\" (single point of contact) bij escalaties en persvragen uit."
      },
      {
        "minutes": "25-75",
        "activity": "Praktische HTML-game (Communicatieregisseur & Escalatie-Desk)",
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
      "Hoe bewaak je als middenkader-leidinggevende de communicatietoon in een gespannen project?"
    ],
    "differentiation": {
      "support": "Bespreek het verschil tussen intern afstemmen (CC) en extern verzenden (BCC).",
      "challenge": "Laat studenten een Q&A van 3 kritische persvragen met feitelijke antwoorden opstellen."
    },
    "solutionKey": [
      "Ronde 1: Video, Partner=Aan, Juridisch=CC, Pers=Niet, herstelplan-toon.",
      "Ronde 2: Email, Klanten=BCC, Directie=CC, onderwerp met storing/update, transparante tekst.",
      "Ronde 3: Chat, Bot=Aan, governance+transparantie."
    ],
    "commonMistakes": [
      "Externe perslijst in CC laten staan bij een vertrouwelijk partnerconflict."
    ],
    "rubric": {
      "beginner": "Past basisregels toe met hulp.",
      "developing": "Regisseert complexe stakeholder- en crisiscommunicatie zelfstandig.",
      "proficient": "Hanteert strategische escalatieregie, AVG-discipline en AI-communicatiebeleid."
    }
  }
});
