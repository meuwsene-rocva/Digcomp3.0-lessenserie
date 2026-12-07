/**
 * DigComp 3.0 MBO Lessenserie — n2-p5-w1 (Storing-Oplosser Basis)
 * Classic IIFE-free registration via window.DigComp.registerLesson() (offline/file:// compatible).
 */
window.DigComp.registerLesson({
  "id": "n2-p5-w1",
  "level": 2,
  "pillar": 5,
  "pillarAnchor": 5,
  "week": 1,
  "title": "Storing-Oplosser Basis",
  "subtitle": "Alledaagse Wi-Fi-, printer-, browser- en audiostoringen systematisch oplossen",
  "durationMinutes": 90,
  "competences": [
    "5.1"
  ],
  "loIds": [
    "LO5.1.06",
    "LO5.1.07",
    "LO5.1.09",
    "LO5.1.10"
  ],
  "ksaTags": [
    "Kennis",
    "Vaardigheid",
    "Houding"
  ],
  "aiFocus": "AI-Impliciet",
  "mboLinks": [
    "Keuzedeel K0022",
    "Loopbaan & Burgerschap"
  ],
  "phases": {
    "intro": {
      "minutes": 10,
      "hookTitle": "Kleine storingen oplossen bij Facilitair Servicepunt Noord",
      "hookScenario": "Een vergaderscherm geeft geen beeld, de balie-wifi valt weg en een Excel-bestand opent als \"alleen-lezen\". In plaats van direct in paniek te bellen, los je storingen systematisch op met diagnosechecks.",
      "starterQuestions": [
        "Waarom is het slim om altijd eerst kabels, bronkeuze en wifi te testen voordat je IT belt?",
        "Welke 3 gegevens wil een helpdesk weten als je toch een melding maakt?"
      ],
      "learningGoals": [
        "Ik voer gerichte diagnosechecks uit om de oorzaak van veelvoorkomende storingen te vinden.",
        "Ik herstel eenvoudige hardware-, netwerk- en app-problemen stap-voor-stap.",
        "Ik formuleer een duidelijke, veilige escalatie wanneer een storing buiten mijn rechten ligt."
      ]
    },
    "instruction": {
      "minutes": 15,
      "demoTip": "Introduceer het 4-stappen storingsmodel: Kijken → Testen → Herstellen → Controleren.",
      "cheatSheet": [
        {
          "title": "Systematisch storingen oplossen",
          "points": [
            "Check fysiek: stroom, kabels, juiste HDMI/USB-poort.",
            "Check instellingen: vliegtuigmodus, juiste wifi, browsercache.",
            "Test opnieuw na één aanpassing.",
            "Schrijf foutmelding + al geteste stappen op als je IT inschakelt."
          ]
        }
      ]
    },
    "game": {
      "minutes": 50,
      "engine": "m16",
      "title": "Storing-Oplosser Basis",
      "introText": "Los 3 realistische werkplekstoringen op in de Storing-Oplosser Basis.",
      "stages": [
        {
          "title": "Ronde 1: Basis — Vergaderscherm geeft \"Geen signaal\"",
          "hints": [
            "Voer minstens 2 diagnosechecks uit (HDMI-kabel + Bronkeuze).",
            "De bron staat op HDMI-2 terwijl de kabel in HDMI-1 zit!"
          ],
          "mode": "diagnostics",
          "missionTitle": "Ticket #201: Zwart vergaderscherm 5 minuten voor een overleg",
          "instruction": "Draai diagnosechecks, kies de grondoorzaak en vink de juiste herstelstappen aan.",
          "ticketText": "Collega meldt: \"Mijn laptop staat aan, het scherm staat aan, maar het scherm zegt: Geen signaal.\"",
          "minProbesRequired": 2,
          "probes": [
            {
              "id": "p1",
              "label": "Check HDMI-kabel",
              "output": "HDMI-kabel zit stevig in de laptop en in poort HDMI-1 van het scherm."
            },
            {
              "id": "p2",
              "label": "Check bronkeuze (Source) scherm",
              "output": "Scherm staat ingesteld op HDMI-2 (leeg)."
            },
            {
              "id": "p3",
              "label": "Check laptop-schermweergave (Win+P)",
              "output": "Staat netjes op \"Dupliceren\"."
            }
          ],
          "rootCauseOptions": [
            {
              "value": "broken",
              "label": "De laptop is kapot"
            },
            {
              "value": "source",
              "label": "Het scherm staat op de verkeerde ingangsbron (HDMI-2 i.p.v. HDMI-1)"
            },
            {
              "value": "wifi",
              "label": "De wifi in de ruimte is uitgevallen"
            }
          ],
          "correctRootCause": "source",
          "fixSteps": [
            {
              "id": "f1",
              "label": "Schakel met de afstandsbediening het scherm naar bron HDMI-1",
              "required": true
            },
            {
              "id": "f2",
              "label": "Controleer samen met collega of beeld en geluid werken",
              "required": true
            },
            {
              "id": "f3",
              "label": "Alle stroomkabels in de meterkast uitschakelen",
              "required": false,
              "warning": "Onnodig en verstoort andere ruimtes!"
            }
          ]
        },
        {
          "title": "Ronde 2: Kernmissie — Laptop heeft geen internet op de werkplek",
          "hints": [
            "Voer de wifi- en netwerkchecks uit.",
            "De vliegtuigmodus staat per ongeluk aan! Schakel die uit en kies het juiste bedrijfsnetwerk."
          ],
          "mode": "diagnostics",
          "missionTitle": "Ticket #202: Geen verbinding met het bedrijfsportaal",
          "instruction": "Test de netwerkstatus, kies de oorzaak en voer het herstel uit.",
          "ticketText": "Baliecollega: \"Ik kan geen enkele pagina openen; het vliegtuig-icoontje staat rechtsonder.\"",
          "minProbesRequired": 2,
          "probes": [
            {
              "id": "w1",
              "label": "Check wifi-status & vliegtuigmodus",
              "output": "Vliegtuigmodus staat AAN; wifi-adapter is uitgeschakeld."
            },
            {
              "id": "w2",
              "label": "Check andere pc aan de balie",
              "output": "Andere pc’s hebben gewoon stabiel internet (storing is lokaal)."
            }
          ],
          "rootCauseOptions": [
            {
              "value": "isp",
              "label": "De hele wijk heeft een internetstoring"
            },
            {
              "value": "airplane",
              "label": "Vliegtuigmodus staat per ongeluk aan op deze laptop"
            }
          ],
          "correctRootCause": "airplane",
          "fixSteps": [
            {
              "id": "fw1",
              "label": "Schakel vliegtuigmodus uit en zet wifi weer aan",
              "required": true
            },
            {
              "id": "fw2",
              "label": "Verbind met het beveiligde bedrijfsnetwerk (niet het open gastnetwerk)",
              "required": true
            },
            {
              "id": "fw3",
              "label": "De hele laptop terugzetten naar fabrieksinstellingen",
              "required": false,
              "warning": "Veel te drastisch — je wist onnodig lokale instellingen!"
            }
          ]
        },
        {
          "title": "Ronde 3: Verdieping — Webapp blijft vastlopen na update",
          "hints": [
            "Check browsercache en andere browser.",
            "Leeg de browsercache en laad de pagina opnieuw — download nooit \"gratis versnellers\" van internet!"
          ],
          "mode": "diagnostics",
          "missionTitle": "Ticket #203: Rooster-webapp toont witte pagina na nachtelijke update",
          "instruction": "Voer de browserdiagnose uit, bepaal de oorzaak en los het veilig op.",
          "ticketText": "Collega: \"Sinds vanochtend blijft het roosterscherm wit hangen, terwijl het op mijn telefoon wel werkt.\"",
          "minProbesRequired": 2,
          "probes": [
            {
              "id": "b1",
              "label": "Test in privévenster / andere browser",
              "output": "In een nieuw privévenster laadt de rooster-webapp direct zonder fouten!"
            },
            {
              "id": "b2",
              "label": "Inspecteer browsercache",
              "output": "Verouderde gecachte bestanden van vóór de update blokkeren het scherm."
            }
          ],
          "rootCauseOptions": [
            {
              "value": "cache",
              "label": "Verouderde browsercache veroorzaakt een laadconflict"
            },
            {
              "value": "virus",
              "label": "De server van de roostermaker is gehackt"
            }
          ],
          "correctRootCause": "cache",
          "fixSteps": [
            {
              "id": "fb1",
              "label": "Wis gecachte afbeeldingen/bestanden in de browser en herlaad (Ctrl+F5)",
              "required": true
            },
            {
              "id": "fb2",
              "label": "Download een onbekende \"PC Cleaner\" van een willekeurige site",
              "required": false,
              "warning": "Gevaarlijk! Installeer nooit onbekende cleaners op een werk-pc."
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
        "Waarom helpt testen op een tweede apparaat of in een privévenster zo goed om een oorzaak te vinden?"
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
        "teacherRole": "Introduceer het 4-stappen storingsmodel: Kijken → Testen → Herstellen → Controleren."
      },
      {
        "minutes": "25-75",
        "activity": "Praktische HTML-game (Storing-Oplosser Basis)",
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
      "Welke storing kom jij zelf op stage of thuis het vaakst tegen?"
    ],
    "differentiation": {
      "support": "Bespreek de uitvoer van elke diagnoseprobe hardop samen.",
      "challenge": "Laat studenten een korte 5-regelige helpdeskmelding schrijven voor een echte storing."
    },
    "solutionKey": [
      "Ronde 1: source + HDMI-1 + controle.",
      "Ronde 2: airplane + vliegtuigmodus uit + bedrijfsnetwerk.",
      "Ronde 3: cache + browsercache wissen (geen PC Cleaner)."
    ],
    "commonMistakes": [
      "Direct de oorzaak gokken zonder eerst 2 diagnosechecks te draaien."
    ],
    "rubric": {
      "beginner": "Voert diagnosechecks uit met begeleiding.",
      "developing": "Vindt zelfstandig oorzaken en kiest veilige herstelstappen.",
      "proficient": "Lost hardware-, netwerk- en browserstoringen systematisch en zonder onnodige escalatie op."
    }
  }
});
