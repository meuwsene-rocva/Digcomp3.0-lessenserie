/**
 * DigComp 3.0 MBO Lessenserie — n4-p5-w5 (Middenkader Transformatie-Opdracht)
 * Classic IIFE-free registration via window.DigComp.registerLesson() (offline/file:// compatible).
 */
window.DigComp.registerLesson({
  "id": "n4-p5-w5",
  "level": 4,
  "pillar": 5,
  "pillarAnchor": 5,
  "week": 5,
  "title": "Middenkader Transformatie-Opdracht",
  "subtitle": "Vastgelopen afdeling herstarten met incidentherstel, inclusieve workflow en teamplan",
  "durationMinutes": 90,
  "competences": [
    "5.1",
    "5.2",
    "5.3",
    "5.4"
  ],
  "loIds": [
    "LO5.1.15",
    "LO5.2.16",
    "LO5.3.14",
    "LO5.4.16"
  ],
  "ksaTags": [
    "Kennis",
    "Vaardigheid",
    "Houding"
  ],
  "aiFocus": "AI-Impliciet",
  "mboLinks": [
    "Keuzedeel K0023",
    "Middenkader / Specialist MBO-4"
  ],
  "phases": {
    "intro": {
      "minutes": 10,
      "hookTitle": "Capstone Pijler 5 & MBO-4 Meesterproef: Middenkader Transformatie-Opdracht",
      "hookScenario": "De ultieme eindopdracht van de hele DigComp 3.0 MBO-4 lessenserie! Een vastgelopen afdeling moet digitaal worden herstart: los een kritische API/toegangs-storing structureel op (M16), ontwerp de vernieuwde mensgerichte workflow met ethische & AI-noodrem (M12) én lever een AVG-veilige, bestuursklare transformatiebriefing met menselijke AI-redactie af (M10).",
      "starterQuestions": [
        "Hoe komen techniek, mensen, wetgeving (AVG/EAA/EU AI Act) en leren samen bij een echte digitale transformatie?",
        "Welke vaardigheid uit alle 25 lessen van Niveau 4 neem jij als sterkste kwaliteit mee naar het werkveld of hbo?"
      ],
      "learningGoals": [
        "Ik leid een integrale digitale afdelingsherstart van root-cause incidentherstel tot mensgerichte procesarchitectuur en bestuurscommunicatie.",
        "Ik demonstreer beheersing van DigComp 3.0 op Advanced 6 / Highly advanced 7 niveau.",
        "Ik rond het volledige MBO Niveau 4 DigComp 3.0-curriculum aantoonbaar en vol vertrouwen af."
      ]
    },
    "instruction": {
      "minutes": 15,
      "demoTip": "Vier het afronden van de volledige 25-lessenserie! Deze meesterproef combineert M16 (Incidentherstel) → M12 (Human-Centric Transformatie) → M10 (MT-Transformatiebriefing).",
      "cheatSheet": [
        {
          "title": "Middenkader Transformatie-Check (N4 Eindproef)",
          "points": [
            "1. Eerst stabiliseren (root-cause fix + preventie zonder security te verzwakken).",
            "2. Proces mensgericht herontwerpen met toegankelijkheid en menselijk toezicht.",
            "3. Transparante, AVG-veilige bestuursbriefing zonder AI-hype of fouten."
          ]
        }
      ]
    },
    "game": {
      "minutes": 50,
      "engine": "capstone",
      "title": "Middenkader Transformatie-Opdracht",
      "introText": "Voltooi de 3 fases van de Middenkader Transformatie-Opdracht en behaal het volledige MBO Niveau 4 DigComp 3.0-bewijs!",
      "stages": [
        {
          "title": "Ronde 1: Basis — Kritische afdelingsstoring structureel verhelpen (M16)",
          "subEngine": "m16",
          "hints": [
            "Voer beide diagnoseprobes uit (Database-certificaat/tokens + Log-analyse).",
            "De koppeling faalt door een verlopen service-token na een ongedocumenteerde wachtwoordwijziging — herstel via beveiligde kluis + voeg monitoring/runbook toe (zet auth NOOIT uit!)."
          ],
          "subConfig": {
            "mode": "diagnostics",
            "missionTitle": "Fase 1: Herstel het vastgelopen afdelingsportaal structureel",
            "instruction": "Voer 2 probes uit, identificeer de grondoorzaak en kies herstel + preventie.",
            "ticketText": "P1 Escalatie: \"Sinds 07:30 uur kunnen 35 medewerkers geen enkele klantaanvraag meer verwerken; foutmelding HTTP 401/503.\"",
            "minProbesRequired": 2,
            "probes": [
              {
                "id": "t1",
                "label": "Check service-logs & HTTP-codes",
                "output": "Backend geeft HTTP 401 Unauthorized naar documentkluis: service-token vannacht verlopen."
              },
              {
                "id": "t2",
                "label": "Check monitoring & documentatie",
                "output": "Geen automatische verloop-alert ingesteld en geen eigenaar in het runbook geregistreerd."
              }
            ],
            "rootCauseOptions": [
              {
                "value": "svc_token",
                "label": "Verlopen service-token op documentkluis zonder verloop-alert of runbook-eigenaar"
              },
              {
                "value": "hardware",
                "label": "Alle 35 laptops zijn tegelijk defect"
              }
            ],
            "correctRootCause": "svc_token",
            "fixSteps": [
              {
                "id": "fx1",
                "label": "Vernieuw service-token veilig via de secrets-kluis en verifieer live verwerking",
                "required": true
              },
              {
                "id": "fx2",
                "label": "Richt 30-dagen verloop-monitoring in en leg eigenaar vast in het afdelingsrunbook",
                "required": true
              },
              {
                "id": "fx3",
                "label": "Schakel token-beveiliging permanent uit om toekomstige meldingen te vermijden",
                "required": false,
                "warning": "Onacceptabel beveiligingsrisico!"
              }
            ]
          }
        },
        {
          "title": "Ronde 2: Kernmissie — Inclusieve & veilige nieuwe afdelingsworkflow ontwerpen (M12)",
          "subEngine": "m12",
          "hints": [
            "Volgorde: Gebruikersonderzoek & EAA/AVG-toets → Klein pilotprototype → Menselijke controle & feedback team/OR → Opschalen met L&D-ambassadeurs & KPI-monitoring."
          ],
          "subConfig": {
            "missionTitle": "Fase 2: Architecteer de herstart-workflow met menselijke regie",
            "instruction": "Plaats de 4 transformatiestappen in de juiste logische volgorde en draai de simulatie.",
            "blocks": [
              {
                "id": "tr1",
                "label": "1. Analyseer werkplekknelpunten + toets op EAA/WCAG, AVG en EU AI Act",
                "kind": "action"
              },
              {
                "id": "tr2",
                "label": "2. ALS pilot-prototype faalt op toegankelijkheid of privacy → herstel vóór uitrol",
                "kind": "condition"
              },
              {
                "id": "tr3",
                "label": "3. MENSELIJKE CONTROLE: valideer samen met medewerkers, OR en cliëntenpanel",
                "kind": "human"
              },
              {
                "id": "tr4",
                "label": "4. Rol gefaseerd uit met peer-coaching (5.4), GreenOps-monitoring en PDCA",
                "kind": "action"
              }
            ],
            "expectedSequence": [
              "tr1",
              "tr2",
              "tr3",
              "tr4"
            ],
            "testCases": [
              {
                "label": "Volledige afdelingsherstart (35 medewerkers)",
                "input": "Herstart Q4 2026",
                "expectedOutput": "Stabiel, EAA/AVG-compliant, hoog draagvlak en aantoonbare leerborging!",
                "requireBlocksInOrder": [
                  "tr1",
                  "tr2",
                  "tr3",
                  "tr4"
                ]
              }
            ]
          }
        },
        {
          "title": "Ronde 3: Verdieping — Bestuursbriefing met mens-in-de-lus AI-redactie opleveren (M10)",
          "subEngine": "m10",
          "hints": [
            "Verwijder het privé-06-nummer uit het promptvak, kies beide verplichte bouwblokken, genereer en corrigeer de overdreven AI-belofte rechts."
          ],
          "subConfig": {
            "missionTitle": "Fase 3: Lever de bestuursklare transformatiebriefing op",
            "instruction": "Anonimiseer de prompt, voeg de 2 bestuurlijke eisen toe, genereer en redigeer het AI-concept.",
            "initialPrompt": "Schrijf een MT-briefing over de afdelingsherstart (bel projectleider op 06-44556677): storing opgelost, 2-weken pilot + L&D-plan.",
            "promptBlocks": [
              {
                "id": "b1",
                "label": "Realisme: benoem concrete risico’s, doorlooptijd en leerinvestering",
                "snippet": "Wees transparant over risico’s, pilotduur en benodigde oefentijd.",
                "required": true
              },
              {
                "id": "b2",
                "label": "Governance: benoem borging van AVG, EAA, Green-IT & EU AI Act Art. 4",
                "snippet": "Veranker compliance en duurzaamheid expliciet.",
                "required": true
              }
            ],
            "aiDraftIssues": [
              {
                "id": "ai1",
                "flawedText": "De transformatie kost €0, vereist geen enkele medewerkerstraining en lost 100% van alle toekomstige problemen voor altijd op.",
                "correctedText": "Met gerichte preventieve monitoring, een 2-weken gebruikerspilot en rolgerichte AI/DigComp-training (Art. 4) borgen we structurele stabiliteit en hoge adoptie.",
                "explanation": "Onrealistische AI-hype vervangen door professionele, geloofwaardige bestuurscommunicatie."
              }
            ]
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
        "Wat maakt een digitale transformatie duurzaam succesvol op de lange termijn?"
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
        "teacherRole": "Vier het afronden van de volledige 25-lessenserie! Deze meesterproef combineert M16 (Incidentherstel) → M12 (Human-Centric Transformatie) → M10 (MT-Transformatiebriefing)."
      },
      {
        "minutes": "25-75",
        "activity": "Praktische HTML-game (Middenkader Transformatie-Opdracht)",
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
      "Welke concrete verbetering uit deze hele MBO-4 lessenserie ga je meenemen naar je examen, stage of eerste baan?"
    ],
    "differentiation": {
      "support": "Bespreek kort hoe de 3 fases samen één management-dossier vormen.",
      "challenge": "Laat studenten hun eind-Lesbewijs aanvullen met een 5-regelig persoonlijk \"DigComp 3.0 Profiel\" voor op hun cv/portfolio."
    },
    "solutionKey": [
      "Ronde 1: svc_token + fx1/fx2 (nooit auth uit).",
      "Ronde 2: tr1→tr2→tr3→tr4.",
      "Ronde 3: verwijder 06, b1+b2, fix €0/100%-hype."
    ],
    "commonMistakes": [
      "Het 06-nummer in de prompt laten staan in Fase 3."
    ],
    "rubric": {
      "beginner": "Rondt de eindproef af met ondersteuning.",
      "developing": "Voert herstel, herontwerp en MT-briefing zelfstandig en conform regelgeving uit.",
      "proficient": "Demonstreert integrale MBO-4 middenkader-meesterschap over alle 5 DigComp 3.0-pijlers."
    }
  }
});
