/**
 * DigComp 3.0 MBO Lessenserie — n4-p5-w1 (Escalatie-Engineer & Preventie-Lab)
 * Classic IIFE-free registration via window.DigComp.registerLesson() (offline/file:// compatible).
 */
window.DigComp.registerLesson({
  "id": "n4-p5-w1",
  "level": 4,
  "pillar": 5,
  "pillarAnchor": 5,
  "week": 1,
  "title": "Escalatie-Engineer & Preventie-Lab",
  "subtitle": "Kettingstoringen met root-cause-analyse oplossen en korte troubleshooting-training bouwen",
  "durationMinutes": 90,
  "competences": [
    "5.1"
  ],
  "loIds": [
    "LO5.1.12",
    "LO5.1.13",
    "LO5.1.15"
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
      "hookTitle": "Escalatie-Engineer & Preventie-Lab (Root-Cause Analysis & Postmortem)",
      "hookScenario": "Als tweedelijns escalatie-specialist los je hardnekkige ketenstoringen op — een verlopen TLS-certificaat op een klantportaal, een vastlopende API-koppeling na een update en een DNS/SPF-configuratiefout — én borg je structurele preventie (5× Waarom / blameless postmortem) zodat het incident nooit terugkeert.",
      "starterQuestions": [
        "Wat is het verschil tussen een tijdelijke \"workaround\" (symptoombestrijding) en een structurele \"root-cause fix\"?",
        "Hoe voorkomt geautomatiseerde monitoring een verlopen SSL/TLS-certificaat in productie?"
      ],
      "learningGoals": [
        "Ik voer gestructureerde tweedelijns root-cause analysis uit via log-, netwerk- en configuratieprobes.",
        "Ik herstel kritische service- en ketenstoringen veilig zonder onnodige downtime of security-verzwakking.",
        "Ik vertaal elk incident naar een preventiemaatregel en monitoring-alert."
      ]
    },
    "instruction": {
      "minutes": 15,
      "demoTip": "Introduceer de \"5× Waarom\"-methode en het verschil tussen MTTR (hersteltijd) en structurele preventie.",
      "cheatSheet": [
        {
          "title": "Root-Cause Analysis (MBO-4)",
          "points": [
            "Bekijk eerst logs, certificaten, HTTP-statuscodes (401/403/500/502) en recente wijzigingen (Changes).",
            "Schakel nooit veiligheid (TLS/firewall/auth) uit als snelle workaround!",
            "Sluit elk P1/P2-incident af met een preventieve monitoring-alert + runbook."
          ]
        }
      ]
    },
    "game": {
      "minutes": 50,
      "engine": "m16",
      "title": "Escalatie-Engineer & Preventie-Lab",
      "introText": "Los 3 complexe ketenstoringen structureel op in het Escalatie-Engineer & Preventie-Lab!",
      "stages": [
        {
          "title": "Ronde 1: Basis — Verlopen TLS-certificaat op het klantportaal",
          "hints": [
            "Voer de TLS/certificaatcheck én server-healthcheck uit.",
            "Het TLS-certificaat is vannacht verlopen! Hernieuw het certificaat + richt automatische 30-dagen verloop-alerts/ACME-vernieuwing in (schakel NOOIT HTTPS uit!)."
          ],
          "mode": "diagnostics",
          "missionTitle": "P1 Incident #401: Alle klanten krijgen browserwaarschuwing \"Verbinding niet privé\"",
          "instruction": "Draai minstens 2 probes, bepaal de grondoorzaak en kies veilige herstel- én preventiestappen.",
          "ticketText": "Escalatie klantenservice: \"Sinds 00:05 uur blokkeren Chrome en Edge ons portaal met ERR_CERT_DATE_INVALID.\"",
          "minProbesRequired": 2,
          "probes": [
            {
              "id": "c1",
              "label": "Inspecteer TLS-certificaat (openssl/browser)",
              "output": "Certificaat verlopen op gisteren 23:59 UTC! Automatische vernieuwing stond niet aan."
            },
            {
              "id": "c2",
              "label": "Check applicatieserver & database",
              "output": "Applicatie en database draaien gezond (HTTP 200 intern); probleem zit uitsluitend op TLS-laag."
            }
          ],
          "rootCauseOptions": [
            {
              "value": "cert",
              "label": "TLS/SSL-certificaat is verlopen door ontbrekende automatische vernieuwing"
            },
            {
              "value": "ddos",
              "label": "Het portaal ligt plat door een DDoS-aanval"
            }
          ],
          "correctRootCause": "cert",
          "fixSteps": [
            {
              "id": "f1",
              "label": "Installeer direct een geldig nieuw TLS-certificaat en verifieer HTTPS",
              "required": true
            },
            {
              "id": "f2",
              "label": "Configureer automatische certificaatvernieuwing + 30-dagen monitoring-alert",
              "required": true
            },
            {
              "id": "f3",
              "label": "Schakel HTTPS uit en schakel terug naar onversleuteld HTTP",
              "required": false,
              "warning": "Kritieke security- & AVG-fout! Klantgegevens gaan dan onversleuteld over internet."
            }
          ]
        },
        {
          "title": "Ronde 2: Kernmissie — ERP-webshop API-koppeling geeft HTTP 401 na sleutelrotatie",
          "hints": [
            "Check de API-responselogs én het recente change-logboek.",
            "De jaarlijkse API-sleutel is geroteerd in het ERP maar niet bijgewerkt in de webshop-kluis!"
          ],
          "mode": "diagnostics",
          "missionTitle": "P2 Incident #402: Nieuwe webshoporders komen sinds 08:00 niet meer aan in ERP",
          "instruction": "Analyseer de logs, kies de grondoorzaak en borg veilig herstel + preventie.",
          "ticketText": "Logistiek meldt: \"Webshop verkoopt door, maar het magazijn-ERP ontvangt al 2 uur 0 pakbonnen.\"",
          "minProbesRequired": 2,
          "probes": [
            {
              "id": "a1",
              "label": "Inspecteer API-gateway error log",
              "output": "POST /api/v2/orders → HTTP 401 Unauthorized (Invalid API token) sinds 08:00:01."
            },
            {
              "id": "a2",
              "label": "Check Change Log (laatste 24 uur)",
              "output": "Change CHG-912 om 08:00: Geplande sleutelrotatie ERP uitgevoerd; webshop-secret vergeten bij te werken."
            }
          ],
          "rootCauseOptions": [
            {
              "value": "token",
              "label": "Verouderde API-sleutel in webshop na geplande ERP-sleutelrotatie (HTTP 401)"
            },
            {
              "value": "db",
              "label": "De magazijndatabase is gewist"
            }
          ],
          "correctRootCause": "token",
          "fixSteps": [
            {
              "id": "fa1",
              "label": "Werk het geautoriseerde API-secret bij in de versleutelde secrets-kluis en herverzend wachtende orders",
              "required": true
            },
            {
              "id": "fa2",
              "label": "Voeg webshop-check toe aan het sleutelrotatie-runbook + 401-alerting",
              "required": true
            },
            {
              "id": "fa3",
              "label": "Zet authenticatie op het ERP-eindpunt helemaal uit zodat het \"altijd werkt\"",
              "required": false,
              "warning": "Onverantwoord! Iedereen op internet zou dan orders kunnen injecteren."
            }
          ]
        },
        {
          "title": "Ronde 3: Verdieping — Uitgaande factuurmails belanden bij alle klanten in Spam (SPF/DMARC)",
          "hints": [
            "Inspecteer de DNS TXT-records (SPF/DKIM/DMARC) en de mail-bouncelogs.",
            "De nieuwe factuurleverancier staat niet in het SPF-record van het bedrijfsdomein!"
          ],
          "mode": "diagnostics",
          "missionTitle": "P2 Incident #403: 70% van alle uitgaande facturen wordt geweigerd of gemarkeerd als spam",
          "instruction": "Analyseer de DNS- en mailprobes, stel de oorzaak vast en kies veilige configuratie.",
          "ticketText": "Financiën: \"Sinds we gisteren een nieuw factuurpakket gebruiken, komen facturen bij klanten in de spam terecht.\"",
          "minProbesRequired": 2,
          "probes": [
            {
              "id": "d1",
              "label": "Inspecteer DNS SPF & DMARC records",
              "output": "DMARC p=quarantine actief; SPF-record bevat alleen Microsoft 365, NIET de nieuwe factuurserver."
            },
            {
              "id": "d2",
              "label": "Check mail headers bounce-rapport",
              "output": "Authentication-Results: spf=fail dkim=none dmarc=fail → quarantaine bij ontvangers."
            }
          ],
          "rootCauseOptions": [
            {
              "value": "spf",
              "label": "Nieuwe factuurserver ontbreekt in SPF-record en DKIM-ondertekening ontbreekt"
            },
            {
              "value": "virus",
              "label": "Alle factuur-PDF’s bevatten een virus"
            }
          ],
          "correctRootCause": "spf",
          "fixSteps": [
            {
              "id": "fd1",
              "label": "Voeg geautoriseerde factuurserver toe aan SPF + activeer DKIM-signing op eigen domein",
              "required": true
            },
            {
              "id": "fd2",
              "label": "Documenteer DNS-check (SPF/DKIM/DMARC) in de onboarding-checklist voor nieuwe SaaS-tools",
              "required": true
            },
            {
              "id": "fd3",
              "label": "Schakel DMARC en SPF volledig uit voor het hele bedrijf",
              "required": false,
              "warning": "Gevaarlijk! Dan kunnen phishers vrijuit mailen namens jullie bedrijfsdomein."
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
        "Waarom is het uitschakelen van HTTPS, API-authenticatie of DMARC nooit een acceptabele \"snelle oplossing\"?"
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
        "teacherRole": "Introduceer de \"5× Waarom\"-methode en het verschil tussen MTTR (hersteltijd) en structurele preventie."
      },
      {
        "minutes": "25-75",
        "activity": "Praktische HTML-game (Escalatie-Engineer & Preventie-Lab)",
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
      "Hoe helpt een gestructureerd Change Log om de oorzaak van plotselinge storingen in 2 minuten te vinden?"
    ],
    "differentiation": {
      "support": "Leg de 3 codes kort uit: TLS-certificaat, HTTP 401 (niet geautoriseerd) en SPF/DKIM/DMARC.",
      "challenge": "Laat studenten een 5× Waarom-analyse uitschrijven voor Incident #402."
    },
    "solutionKey": [
      "Ronde 1: cert + f1/f2 (nooit HTTP).",
      "Ronde 2: token + fa1/fa2 (nooit auth uit).",
      "Ronde 3: spf + fd1/fd2 (nooit DMARC uit)."
    ],
    "commonMistakes": [
      "Alleen de symptoomfix aanvinken en de structurele preventiestap vergeten."
    ],
    "rubric": {
      "beginner": "Identificeert oorzaken met steun.",
      "developing": "Lost tweedelijns TLS-, API- en DNS-storingen veilig en structureel op.",
      "proficient": "Combineert grondoorzaakanalyse, security-behoud en preventieve monitoring op MBO-4 niveau."
    }
  }
});
