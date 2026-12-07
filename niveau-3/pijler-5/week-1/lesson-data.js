/**
 * DigComp 3.0 MBO Lessenserie — n3-p5-w1 (IT-Support & Helpdesk)
 * Classic IIFE-free registration via window.DigComp.registerLesson() (offline/file:// compatible).
 */
window.DigComp.registerLesson({
  "id": "n3-p5-w1",
  "level": 3,
  "pillar": 5,
  "pillarAnchor": 5,
  "week": 1,
  "title": "IT-Support & Helpdesk",
  "subtitle": "Werkplektickets diagnosticeren met log- en netwerktools en collega op afstand helpen",
  "durationMinutes": 90,
  "competences": [
    "5.1"
  ],
  "loIds": [
    "LO5.1.09",
    "LO5.1.10",
    "LO5.1.12",
    "LO5.1.13"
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
      "hookTitle": "Eerstelijns IT-Support & Helpdesk op een drukke maandag",
      "hookScenario": "Als vakspecialist ondersteun je collega’s bij hardnekkige storingen: een netwerkprinter met een vastgelopen printspooler, een VPN/DNS-conflict bij thuiswerken en een gedeeld Excel-bestand dat door een rechtenfout blokkeert.",
      "starterQuestions": [
        "Hoe isoleer je systematisch of een storing zit in het apparaat, het netwerk of de cloudservice?",
        "Wanneer los je een ticket zelf op en wanneer escaleer je mét volledige diagnosegegevens naar tweedelijns IT?"
      ],
      "learningGoals": [
        "Ik pas gestructureerde foutisolatie (lokaal vs netwerk vs rechten/service) toe bij complexe storingen.",
        "Ik los veelvoorkomende Windows/netwerk/app-storingen veilig op zonder dataverlies.",
        "Ik leg diagnose-uitvoer en herstappen helder vast voor collega’s en tweedelijns support."
      ]
    },
    "instruction": {
      "minutes": 15,
      "demoTip": "Introduceer het OSI-licht denkmodel voor helpdesk: 1) Fysiek/stroom, 2) Netwerk/IP/DNS, 3) App/rechten/service.",
      "cheatSheet": [
        {
          "title": "Helpdesk Diagnose (MBO-3)",
          "points": [
            "Reproduceer het probleem en isoleer: werkt het voor 1 gebruiker of voor het hele team?",
            "Check logbestanden, printwachtrij, netwerk-ping/DNS en gebruikersrechten.",
            "Documenteer altijd foutcode + uitgevoerde checks bij escalatie."
          ]
        }
      ]
    },
    "game": {
      "minutes": 50,
      "engine": "m16",
      "title": "IT-Support & Helpdesk",
      "introText": "Los 3 pittige eerstelijns tickets op aan de IT-Support & Helpdesk!",
      "stages": [
        {
          "title": "Ronde 1: Basis — Netwerkprinter blokkeert voor het hele team",
          "hints": [
            "Voer de netwerkping én printwachtrij-check uit.",
            "Eén corrupt 450 MB PDF-document blokkeert de hele printspooler!"
          ],
          "mode": "diagnostics",
          "missionTitle": "Ticket #301: 12 printopdrachten blijven hangen op de afdelingsprinter",
          "instruction": "Draai de probes, stel de grondoorzaak vast en voer de veilige herstelstappen uit.",
          "ticketText": "Team meldt: \"Niemand op de verdieping kan printen; de printer staat gewoon aan en heeft genoeg papier.\"",
          "minProbesRequired": 2,
          "probes": [
            {
              "id": "p1",
              "label": "Ping printer IP (192.168.10.45)",
              "output": "Antwoord in 2 ms — netwerkverbinding is 100% in orde."
            },
            {
              "id": "p2",
              "label": "Inspecteer printwachtrij (Spooler)",
              "output": "Taak #1 (\"grote_bouwtekening.pdf\", 450 MB) staat vast op \"Fout — afdrukken\" en blokkeert 11 taken erachter."
            }
          ],
          "rootCauseOptions": [
            {
              "value": "spooler",
              "label": "Vastgelopen corrupte printopdracht blokkeert de printwachtrij"
            },
            {
              "value": "cable",
              "label": "De netwerkkabel van de hele verdieping is doorgeknipt"
            }
          ],
          "correctRootCause": "spooler",
          "fixSteps": [
            {
              "id": "f1",
              "label": "Annuleer de vastgelopen taak #1 en herstart de Print Spooler-service",
              "required": true
            },
            {
              "id": "f2",
              "label": "Verifieer dat de overige wachtende opdrachten netjes afdrukken",
              "required": true
            },
            {
              "id": "f3",
              "label": "Printer-firmware downgraden vanaf een onofficiële website",
              "required": false,
              "warning": "Groot beveiligingsrisico!"
            }
          ]
        },
        {
          "title": "Ronde 2: Kernmissie — Thuiswerk-VPN bereikt het intranet niet (DNS)",
          "hints": [
            "Check zowel internetverbinding als VPN/DNS-status.",
            "De VPN-tunnel staat uit waardoor het interne bedrijfsdomein niet wordt opgelost!"
          ],
          "mode": "diagnostics",
          "missionTitle": "Ticket #302: Thuiswerker krijgt \"Site niet bereikbaar\" op intranet",
          "instruction": "Isoleer het netwerkprobleem met probes en kies de juiste herstelstappen.",
          "ticketText": "Collega thuis: \"Nu.nl en gewone websites werken wel, maar ons interne klantportaal geeft DNS_PROBE_FINISHED_NXDOMAIN.\"",
          "minProbesRequired": 2,
          "probes": [
            {
              "id": "v1",
              "label": "Check publiek internet vs intern portaal",
              "output": "Publieke sites werken; intern domein intranet.intern niet bereikbaar."
            },
            {
              "id": "v2",
              "label": "Check zakelijke VPN-client status",
              "output": "VPN is losgekoppeld na slaapstand; interne DNS-server is daardoor niet actief."
            }
          ],
          "rootCauseOptions": [
            {
              "value": "vpn",
              "label": "Zakelijke VPN-verbinding is verbroken waardoor interne DNS ontbreekt"
            },
            {
              "value": "browser",
              "label": "De browser op de laptop is kapot"
            }
          ],
          "correctRootCause": "vpn",
          "fixSteps": [
            {
              "id": "fv1",
              "label": "Verbind de zakelijke VPN opnieuw (met MFA) en ververs het tabblad",
              "required": true
            },
            {
              "id": "fv2",
              "label": "Schakel de firewall van de thuisrouter helemaal uit",
              "required": false,
              "warning": "Onveilig en lost een verbroken VPN niet op!"
            }
          ]
        },
        {
          "title": "Ronde 3: Verdieping — Gedeeld afdelingsbestand \"Toegang geweigerd\"",
          "hints": [
            "Check groepslidmaatschap en bestandsrechten.",
            "De nieuwe collega is nog niet toegevoegd aan de juiste afdelingsgroep — escaleer netjes naar tweedelijns beheer (geef nooit je eigen wachtwoord!)."
          ],
          "mode": "diagnostics",
          "missionTitle": "Ticket #303: Nieuwe vakcollega krijgt \"Toegang geweigerd\" op projectmap",
          "instruction": "Analyseer de rechtenproben, kies de oorzaak en volg de veilige escalatieroute.",
          "ticketText": "Nieuwe collega: \"Ik kan de map Project_2026 niet openen, terwijl jij er wel in kunt.\"",
          "minProbesRequired": 2,
          "probes": [
            {
              "id": "r1",
              "label": "Check account- & groepsrechten collega",
              "output": "Account is actief, maar mist lidmaatschap van beveiligingsgroep \"GRP_Project2026_Edit\"."
            },
            {
              "id": "r2",
              "label": "Check mapstatus op eigen account",
              "output": "Map werkt normaal; probleem is specifiek voor de rechten van dit account."
            }
          ],
          "rootCauseOptions": [
            {
              "value": "acl",
              "label": "Account mist lidmaatschap van de juiste toegangs-beveiligingsgroep"
            },
            {
              "value": "deleted",
              "label": "De hele projectmap is gewist"
            }
          ],
          "correctRootCause": "acl",
          "fixSteps": [
            {
              "id": "fr1",
              "label": "Dien een goedgekeurd rechtenverzoek in bij IT-beheer met groepsnaam GRP_Project2026_Edit",
              "required": true
            },
            {
              "id": "fr2",
              "label": "Deel tijdelijk je eigen gebruikersnaam en wachtwoord met de collega",
              "required": false,
              "warning": "Streng verboden! Schendt security en AVG."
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
        "Waarom mag je bij een rechtenfout nooit tijdelijk je eigen inloggegevens uitlenen aan een collega?"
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
        "teacherRole": "Introduceer het OSI-licht denkmodel voor helpdesk: 1) Fysiek/stroom, 2) Netwerk/IP/DNS, 3) App/rechten/service."
      },
      {
        "minutes": "25-75",
        "activity": "Praktische HTML-game (IT-Support & Helpdesk)",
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
      "Hoe helpt het om een thuiswerker in begrijpelijke taal (zonder jargon) door een VPN-herstart te coachen?"
    ],
    "differentiation": {
      "support": "Bespreek kort wat een printspooler en VPN in gewone woorden zijn.",
      "challenge": "Laat studenten een 4-regelige ticket-notitie voor tweedelijns IT schrijven voor Ticket #303."
    },
    "solutionKey": [
      "Ronde 1: spooler + f1/f2 (geen firmware downgrade).",
      "Ronde 2: vpn + fv1 (geen firewall uit).",
      "Ronde 3: acl + fr1 (nooit wachtwoord delen)."
    ],
    "commonMistakes": [
      "In Ronde 3 per ongeluk tijdelijk inloggegevens delen aanvinken."
    ],
    "rubric": {
      "beginner": "Voert diagnosechecks uit met hulp.",
      "developing": "Isoleert zelfstandig spooler-, VPN- en rechtenproblemen.",
      "proficient": "Combineert technische analyse, veilige escalatie en heldere collega-ondersteuning."
    }
  }
});
