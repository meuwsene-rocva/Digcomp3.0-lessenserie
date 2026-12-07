/**
 * DigComp 3.0 MBO Lessenserie — n3-p1-w2 (Factcheck Redactie & Deepfake-Lab)
 * Classic IIFE-free registration via window.DigComp.registerLesson() (offline/file:// compatible).
 */
window.DigComp.registerLesson({
  "id": "n3-p1-w2",
  "level": 3,
  "pillar": 1,
  "pillarAnchor": 1,
  "week": 2,
  "title": "Factcheck Redactie & Deepfake-Lab",
  "subtitle": "Lateraal lezen, deepfake-signalen spotten en cognitieve en AI-bias ontmaskeren",
  "durationMinutes": 90,
  "competences": [
    "1.2"
  ],
  "loIds": [
    "LO1.2.15",
    "LO1.2.21",
    "LO1.2.25",
    "LO1.2.26"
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
      "hookTitle": "Deepfake-stem en misleidende framing op de Regionale Redactie",
      "hookScenario": "Als communicatie- & backofficemedewerker bij een mbo-instelling krijg je een \"uitgelekte\" spraakclip van een wethouder, een gemanipuleerde grafiek en een gepolariseerd nieuwsbericht doorgestuurd. Aan jou de taak om met verificatietools bewijs te verzamelen en een feitelijke debunk op te stellen.",
      "starterQuestions": [
        "Aan welke signalen herken je een AI-gegenereerde stem (voice cloning) of misleidende grafiek?",
        "Wat is het verschil tussen \"prebunking\" (vooraf weerbaar maken) en \"debunking\" (achteraf ontkrachten)?"
      ],
      "learningGoals": [
        "Ik spoor deepfake-, metadata- en framingsignalen op met gestructureerde verificatietools.",
        "Ik doorzie misleidende datavisualisatie (afgesneden Y-as, selectieve bronkeuze).",
        "Ik kies een effectieve, kalme debunk-reactie zonder desinformatie extra bereik te geven."
      ]
    },
    "instruction": {
      "minutes": 15,
      "demoTip": "Leg de \"truth sandwich\"-methode uit voor debunking: begin met het feit, benoem kort de misleiding, eindig met het feit.",
      "cheatSheet": [
        {
          "title": "Deepfake & Framing Check",
          "points": [
            "Check primaire bron/persbericht én metadata (aanmaakdatum, bewerkingssoftware).",
            "Let bij grafieken altijd op de Y-as (begint die bij 0?) en steekproefgrootte.",
            "Gebruik de Truth Sandwich bij debunken: Feit → Korte duiding nepbericht → Feit."
          ]
        }
      ]
    },
    "game": {
      "minutes": 50,
      "engine": "m02",
      "title": "Factcheck Redactie & Deepfake-Lab",
      "introText": "Inspecteer 3 complexe mediadossiers in de Factcheck Redactie & Deepfake-Lab!",
      "stages": [
        {
          "title": "Ronde 1: Basis — Voice-clone / deepfake-clip van wethouder controleren",
          "hints": [
            "Draai beide onderzoekstools (Audio-metadata + Gemeente-perscheck).",
            "Markeer beide verdachte elementen in het dossier en kies fake_ai + debunk_block."
          ],
          "missionTitle": "Verifieer een zogenaamd uitgelekt audiofragment",
          "instruction": "Voer beide inspectietools uit, markeer de bewijsaanwijzingen en kies oordeel + actie.",
          "cases": [
            {
              "id": "df1",
              "shortTitle": "Voice-clone clip",
              "title": "UITGELEKT: \"Wethouder wil alle mbo-stagevergoedingen afschaffen!\"",
              "channel": "WhatsApp-audio & TikTok",
              "author": "@RegioKlokkenluider",
              "date": "04-04-2026",
              "domain": "anoniem account (2 dagen oud)",
              "visualTitle": "Audio-golfvorm inspectie",
              "visualNote": "Onnatuurlijk vlakke ademhaling, robotische klemtoon bij \"stagevergoedingen\" en abrupte knip bij 0:14.",
              "minToolsRequired": 2,
              "segments": [
                {
                  "clueId": "d1",
                  "text": "Clip van 19 seconden zonder context; stem klinkt monotoon en versnelt onnatuurlijk bij moeilijke woorden."
                },
                {
                  "clueId": "d2",
                  "text": "Geplaatst door een anoniem account dat in 1 dag 14 opruiende clips deelde."
                }
              ],
              "tools": [
                {
                  "id": "t1",
                  "label": "Audio-metadata & spectrumscan",
                  "result": "Bestand geëxporteerd vanuit AI-TTS tool (Eleven-synth metadata-tag zichtbaar; geen omgevingsgeluid)."
                },
                {
                  "id": "t2",
                  "label": "Raadsvergadering & perscheck",
                  "result": "In het echte raadsarchief pleitte de wethouder juist vóór hogere stagevergoedingen."
                }
              ],
              "requiredClues": [
                "d1",
                "d2"
              ],
              "correctVerdict": "fake_ai",
              "correctAction": "debunk_block"
            }
          ]
        },
        {
          "title": "Ronde 2: Kernmissie — Afgesneden Y-as & selectieve AI-samenvatting",
          "hints": [
            "Controleer beide dossiers met de databron-tools.",
            "Dossier 1 toont een gemanipuleerde grafiek (misleading + verify_first); Dossier 2 is een betrouwbaar CBS-onderzoek (reliable + use)."
          ],
          "missionTitle": "Beoordeel een misleidende grafiek en een primair CBS-rapport",
          "instruction": "Draai de tools in beide dossiers, markeer de kernaanwijzingen en bepaal oordeel + actie.",
          "cases": [
            {
              "id": "gr1",
              "shortTitle": "Stijgende uitval?",
              "title": "Grafiek: \"MBO-uitval EXPLODEERT met 300%!\"",
              "channel": "Opinieblog",
              "author": "OnderwijsAlarm",
              "date": "10-04-2026",
              "domain": "onderwijsalarm-blog.nl",
              "visualTitle": "Grafiek-Y-as controle",
              "visualNote": "Y-as loopt van 4,8% tot 5,2% waardoor een stijging van 0,3% oogt als een vertriedubbeling!",
              "minToolsRequired": 1,
              "segments": [
                {
                  "clueId": "g1",
                  "text": "De staaf van 2026 lijkt drie keer zo hoog, maar de Y-as begint pas bij 4,8% in plaats van 0%."
                }
              ],
              "tools": [
                {
                  "id": "tg1",
                  "label": "Originele cijfercheck",
                  "result": "Werkelijk cijfer steeg van 4,9% naar 5,1% (+0,2 procentpunt) — grafiek is visueel sterk vertekend."
                }
              ],
              "requiredClues": [
                "g1"
              ],
              "correctVerdict": "misleading",
              "correctAction": "verify_first"
            },
            {
              "id": "cbs1",
              "shortTitle": "CBS Arbeidsmarkt",
              "title": "CBS StatLine: Baankans mbo-3/4 gediplomeerden 2026",
              "channel": "Statistiekdatabank",
              "author": "Centraal Bureau voor de Statistiek",
              "date": "01-04-2026",
              "domain": "cbs.nl",
              "minToolsRequired": 1,
              "segments": [
                {
                  "clueId": "g2",
                  "text": "Openbare meetmethode, volledige tabel vanaf 0% en directe verwijzing naar microdata-onderzoek."
                }
              ],
              "tools": [
                {
                  "id": "tg2",
                  "label": "Bronautoriteitscheck",
                  "result": "Officiële overheidsstatistiek op cbs.nl met herleidbare steekproef."
                }
              ],
              "requiredClues": [
                "g2"
              ],
              "correctVerdict": "reliable",
              "correctAction": "use"
            }
          ]
        },
        {
          "title": "Ronde 3: Verdieping — Oude rampfoto hergebruikt met AI-bijschrift",
          "hints": [
            "Voer omgekeerd beeldzoeken én datumcheck uit.",
            "De foto komt uit 2018 in een ander land! Markeer beide aanwijzingen en kies fake_ai + debunk_block."
          ],
          "missionTitle": "Ontmasker hergebruikte beeldvorming (cheapfake + AI-framing)",
          "instruction": "Gebruik omgekeerd beeldzoeken en metadata-check om het bericht te ontkrachten.",
          "cases": [
            {
              "id": "cf1",
              "shortTitle": "Hergebruikte foto",
              "title": "NU LIVE: Grote brand bij regionaal distributiecentrum!",
              "channel": "X / Social feed",
              "author": "NieuwsFlits24",
              "date": "15-04-2026",
              "domain": "nieuwsflits24.info",
              "minToolsRequired": 2,
              "segments": [
                {
                  "clueId": "f1",
                  "text": "Foto toont buitenlandse brandweerwagens en zomerse bomen terwijl het nu april is."
                },
                {
                  "clueId": "f2",
                  "text": "Bijschrift roept op direct voorraden te hamsteren."
                }
              ],
              "tools": [
                {
                  "id": "tf1",
                  "label": "Omgekeerd beeldzoeken",
                  "result": "Exacte foto gepubliceerd op 19 augustus 2018 bij een loodsbrand in Polen."
                },
                {
                  "id": "tf2",
                  "label": "Veiligheidsregio meldingencheck",
                  "result": "0 brandmeldingen in de regio; geen gevaar voor bevoorrading."
                }
              ],
              "requiredClues": [
                "f1",
                "f2"
              ],
              "correctVerdict": "fake_ai",
              "correctAction": "debunk_block"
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
        "Waarom zijn \"cheapfakes\" (oude echte foto met nieuw nepbijschrift) minstens zo gevaarlijk als high-tech deepfakes?"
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
        "teacherRole": "Leg de \"truth sandwich\"-methode uit voor debunking: begin met het feit, benoem kort de misleiding, eindig met het feit."
      },
      {
        "minutes": "25-75",
        "activity": "Praktische HTML-game (Factcheck Redactie & Deepfake-Lab)",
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
      "Hoe controleer je als vakspecialist een opvallende grafiek voordat je die in een presentatie zet?"
    ],
    "differentiation": {
      "support": "Bespreek samen hoe een afgesneden Y-as je brein fopt.",
      "challenge": "Laat studenten een korte \"Truth Sandwich\"-reactie van 3 zinnen schrijven voor de voice-clone case."
    },
    "solutionKey": [
      "Ronde 1: 2 tools, d1+d2, fake_ai + debunk_block.",
      "Ronde 2: Grafiek=misleading/verify_first; CBS=reliable/use.",
      "Ronde 3: 2 tools, f1+f2, fake_ai + debunk_block."
    ],
    "commonMistakes": [
      "Alleen op de titel afgaan zonder de Y-as in het visuele blok te inspecteren."
    ],
    "rubric": {
      "beginner": "Herken opvallende nepberichten met steun.",
      "developing": "Gebruikt metadata, beeldzoeken en grafiekcontrole zelfstandig.",
      "proficient": "Analyseert deepfakes, framing en datavertekening scherp en debunkt verantwoord."
    }
  }
});
