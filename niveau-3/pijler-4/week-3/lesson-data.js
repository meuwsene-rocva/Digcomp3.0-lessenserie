/**
 * DigComp 3.0 MBO Lessenserie — n3-p4-w3 (Gezonde & Inclusieve Werkomgeving)
 * Classic IIFE-free registration via window.DigComp.registerLesson() (offline/file:// compatible).
 */
window.DigComp.registerLesson({
  "id": "n3-p4-w3",
  "level": 3,
  "pillar": 4,
  "pillarAnchor": 4,
  "week": 3,
  "title": "Gezonde & Inclusieve Werkomgeving",
  "subtitle": "Dark patterns neutraliseren, veilig ingrijpen bij pestgedrag en filterbubbels herkennen",
  "durationMinutes": 90,
  "competences": [
    "4.3"
  ],
  "loIds": [
    "LO4.3.22",
    "LO4.3.25",
    "LO4.3.26",
    "LO4.3.28",
    "LO4.3.29"
  ],
  "ksaTags": [
    "Kennis",
    "Vaardigheid",
    "Houding"
  ],
  "aiFocus": "AI-Impliciet",
  "mboLinks": [
    "Keuzedeel K0022/K0023",
    "Vakopleiding MBO-3"
  ],
  "phases": {
    "intro": {
      "minutes": 10,
      "hookTitle": "Gezonde & inclusieve werkomgeving: recht op onbereikbaarheid & UX-ethiek",
      "hookScenario": "Als vakspecialist zie je hoe een nieuw klantenportaal manipulatieve pop-ups bevat én hoe collega’s in de avonduren overbelast raken door \"altijd aan\"-cultuur in teamchats. Jij pakt zowel misleidend ontwerp als teamwelzijn concreet aan.",
      "starterQuestions": [
        "Wat gebeurt er met werkplezier en foutkans als medewerkers ’s avonds steeds werkberichten beantwoorden?",
        "Hoe herken je subtiele manipulatie (nudging vs deceptive design) in zakelijke software of portals?"
      ],
      "learningGoals": [
        "Ik onderscheid eerlijke gebruikersbegeleiding van misleidend ontwerp (deceptive design, LO4.3.18/22).",
        "Ik stel teamafspraken in rondom recht op onbereikbaarheid, focusblokken en gezonde schermbelasting.",
        "Ik bevorder een sociaal veilige, inclusieve digitale werkomgeving zonder uitsluiting of pesten."
      ]
    },
    "instruction": {
      "minutes": 15,
      "demoTip": "Leg het verschil uit tussen een nuttige \"nudge\" (herinnering om op te slaan) en \"deceptive design\" (moedwillig tegen het belang van de gebruiker in sturen).",
      "cheatSheet": [
        {
          "title": "Gezond & Ethisch Werkklimaat (MBO-3)",
          "points": [
            "Recht op onbereikbaarheid: gebruik \"Gepland verzenden\" zodat collega’s na werktijd geen melding krijgen.",
            "Eerlijk ontwerp: \"Alles weigeren\" even makkelijk en zichtbaar als \"Alles accepteren\".",
            "Sociale veiligheid: spreek ongepast digitaal gedrag direct aan en documenteer ernstige gevallen."
          ]
        }
      ]
    },
    "game": {
      "minutes": 50,
      "engine": "m14",
      "title": "Gezonde & Inclusieve Werkomgeving",
      "introText": "Verbeter de UX-ethiek en het teamwelzijn in Gezonde & Inclusieve Werkomgeving!",
      "stages": [
        {
          "title": "Ronde 1: Basis — Cookiebanner & abonnement eerlijk maken",
          "hints": [
            "Klik op de verborgen \"Weigeren\"-link en het vooraf aangevinkte marketingvakje; laat de heldere uitleg over functionele cookies met rust!",
            "Zet rechts \"Gepland verzenden\" en \"Focusblokken\" AAN."
          ],
          "missionTitle": "Herstel een misleidende cookiebanner en stel team-focusregels in",
          "instruction": "Neutraliseer de 2 vormen van deceptive design links en activeer de gezonde teaminstellingen rechts.",
          "mockAppTitle": "Klantportaal — Privacy & Instellingen",
          "darkPatterns": [
            {
              "id": "c1",
              "title": "Cookie-keuzeknoppen",
              "isDeceptive": true,
              "patternType": "Asymmetrische keuze",
              "deceptiveText": "Felle groene knop [ALLES ACCEPTEREN] en piepkleine grijze tekst \"via 4 menu’s aanpassen\".",
              "ethicalVersion": "Twee gelijkwaardige knoppen naast elkaar: [Alleen noodzakelijk] en [Alles accepteren]."
            },
            {
              "id": "c2",
              "title": "Partner-reclame",
              "isDeceptive": true,
              "patternType": "Preselected opt-in",
              "deceptiveText": "[✓] Deel mijn profiel met 140 externe advertentiepartners (vooraf aangevinkt).",
              "ethicalVersion": "[ ] Optioneel uitgevinkt: alleen aan bij expliciete keuze."
            },
            {
              "id": "ok1",
              "title": "Functionele cookies",
              "isDeceptive": false,
              "deceptiveText": "Noodzakelijke sessiecookies houden u ingelogd tijdens het aanvragen."
            }
          ],
          "wellbeingControls": [
            {
              "id": "sched",
              "label": "Gebruik \"Gepland verzenden\" voor e-mails die je ’s avonds typt",
              "initialValue": false,
              "expectedValue": true
            },
            {
              "id": "focus",
              "label": "Dagelijkse focusblokken van 60 min zonder chatpop-ups afspreken",
              "initialValue": false,
              "expectedValue": true
            }
          ]
        },
        {
          "title": "Ronde 2: Kernmissie — Opdringerige AI-companion & gamification-druk",
          "hints": [
            "Neutraliseer de emotionele chantage (\"Je verliest je 30-dagen streak!\") en de AI-chatbot die zich voordoet als echte menselijke coach.",
            "Zet transparante werktijden en ergonomische werkplekcheck AAN."
          ],
          "missionTitle": "Beoordeel verslavende gamification en onduidelijke AI-chatbots",
          "instruction": "Maak beide misleidende interface-elementen eerlijk en activeer gezond werkplekbeleid.",
          "mockAppTitle": "Interne Leer- & Coachapp",
          "darkPatterns": [
            {
              "id": "g1",
              "title": "Streak-druk in het weekend",
              "isDeceptive": true,
              "patternType": "Emotionele druk / FOMO",
              "deceptiveText": "PAS OP! Log zondagavond direct in anders verlies je al je punten en zakt je teamscore!",
              "ethicalVersion": "Weekend-pauze ingeschakeld: je voortgang blijft veilig bewaard zonder druk."
            },
            {
              "id": "g2",
              "title": "Ongeïdentificeerde AI-bot",
              "isDeceptive": true,
              "patternType": "Verborgen AI-identiteit",
              "deceptiveText": "\"Hoi, ik ben Lisa, ik voel precies met je mee — vertel mij al je persoonlijke stress!\" (eigenlijk een bot)",
              "ethicalVersion": "Duidelijk label: \"Geautomatiseerde assistent (AI) — voor persoonlijke steun kunt u mailen met HR/vertrouwenspersoon.\""
            }
          ],
          "wellbeingControls": [
            {
              "id": "off",
              "label": "Afspraken over recht op onbereikbaarheid tijdens vrije dagen en vakantie",
              "initialValue": false,
              "expectedValue": true
            },
            {
              "id": "always",
              "label": "Verplichten dat medewerkers binnen 15 min reageren op weekend-appjes",
              "initialValue": true,
              "expectedValue": false
            }
          ]
        },
        {
          "title": "Ronde 3: Verdieping — Inclusieve chatcultuur & cyberpesten aanpakken",
          "hints": [
            "Neutraliseer het verborgen afmeld-menu in de nieuwsbrief.",
            "Activeer duidelijke omgangsregels, vertrouwenspersoon-route en toegankelijke vergaderafspraken; zet uitsluitende \"sub-roddelgroepen\" UIT."
          ],
          "missionTitle": "Borg een veilige, inclusieve digitale werkomgeving voor het hele team",
          "instruction": "Verwijder het laatste dark pattern en schakel de inclusieve teamafspraken in.",
          "mockAppTitle": "Interne Nieuwsbrief & Portaal",
          "darkPatterns": [
            {
              "id": "u1",
              "title": "Uitschrijflink",
              "isDeceptive": true,
              "patternType": "Verborgen opt-out",
              "deceptiveText": "Witte tekst op lichtgrijze achtergrond onderaan: \"afmelden alleen via telefoon\".",
              "ethicalVersion": "Goed leesbare knop: \"Direct uitschrijven met 1 klik\"."
            }
          ],
          "wellbeingControls": [
            {
              "id": "code",
              "label": "Heldere teamafspraken tegen digitaal pesten, roddelen en uitsluiten",
              "initialValue": false,
              "expectedValue": true
            },
            {
              "id": "inc",
              "label": "Vergaderingen opnemen alleen met toestemming + ondertiteling beschikbaar",
              "initialValue": false,
              "expectedValue": true
            },
            {
              "id": "roddel",
              "label": "Informele \"roddel-appgroep\" over nieuwe stagiairs gedogen",
              "initialValue": true,
              "expectedValue": false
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
        "Waarom is het belangrijk dat een AI-chatbot in een zorg- of werkapp nooit doet alsof hij een echt mens is?"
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
        "teacherRole": "Leg het verschil uit tussen een nuttige \"nudge\" (herinnering om op te slaan) en \"deceptive design\" (moedwillig tegen het belang van de gebruiker in sturen)."
      },
      {
        "minutes": "25-75",
        "activity": "Praktische HTML-game (Gezonde & Inclusieve Werkomgeving)",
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
      "Hoe kun je met een team afspreken dat \"Gepland verzenden\" normaal wordt?"
    ],
    "differentiation": {
      "support": "Bespreek het verschil tussen \"verborgen AI-identiteit\" en transparant AI-gebruik.",
      "challenge": "Laat studenten een 4-punten \"Recht op onbereikbaarheid\"-afspraak voor hun eigen stagebedrijf opstellen."
    },
    "solutionKey": [
      "Ronde 1: c1+c2 klikken (ok1 laten staan), sched+focus AAN.",
      "Ronde 2: g1+g2 klikken, off AAN, always UIT.",
      "Ronde 3: u1 klikken, code+inc AAN, roddel UIT."
    ],
    "commonMistakes": [
      "Op de eerlijke uitleg over functionele cookies klikken in Ronde 1."
    ],
    "rubric": {
      "beginner": "Herkent opvallende manipulatie met steun.",
      "developing": "Neutraliseert subtiele UX-manipulatie en stelt gezonde teamgrenzen in.",
      "proficient": "Bevordert actief een ethische, inclusieve en gezonde digitale werkomgeving."
    }
  }
});
