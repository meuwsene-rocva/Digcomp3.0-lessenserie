/**
 * DigComp 3.0 MBO Lessenserie — n4-p4-w1 (SOC-Junior & Incident Response Desk)
 * Classic IIFE-free registration via window.DigComp.registerLesson() (offline/file:// compatible).
 */
window.DigComp.registerLesson({
  "id": "n4-p4-w1",
  "level": 4,
  "pillar": 4,
  "pillarAnchor": 4,
  "week": 1,
  "title": "SOC-Junior & Incident Response Desk",
  "subtitle": "Ransomware en AI-phishing indammen, configuratie harden en meldplicht toetsen",
  "durationMinutes": 90,
  "competences": [
    "4.1"
  ],
  "loIds": [
    "LO4.1.13",
    "LO4.1.14",
    "LO4.1.15",
    "LO4.1.17",
    "LO4.1.18",
    "LO4.1.19"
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
      "hookTitle": "SOC-Junior & Incident Response Desk (SIEM, Phishing & Containment)",
      "hookScenario": "Als SOC-junior / beveiligingsspecialist monitor je binnenkomende SIEM-alerts: een MFA-fatigue aanval, een verdachte PowerShell-download uit een e-mailbijlage én een valse positief van een geautoriseerde pentest. Snel en nauwkeurig triageren voorkomt een volledige ransomware-uitbraak.",
      "starterQuestions": [
        "Wat is een \"MFA-fatigue\" (push-bombing) aanval en welke technische instelling stopt dit direct?",
        "Waarom is het gevaarlijk om bij een ransomware-verdenking een besmette machine alleen maar uit te zetten zonder netwerkisolatie of logbehoud?"
      ],
      "learningGoals": [
        "Ik analyseer technische e-mailheaders (SPF/DKIM/DMARC) en SIEM-logregels om echte incidenten van false positives te scheiden.",
        "Ik voer juiste incident-response en containment-stappen uit (sessies intrekken, account blokkeren, isoleren, escaleren).",
        "Ik verhard organisatie-accounts met FIDO2/number-matching MFA, least privilege en offline back-ups."
      ]
    },
    "instruction": {
      "minutes": 15,
      "demoTip": "Leg het Incident Response-model uit: Detectie → Triage → Containment (indammen) → Eradication & Recovery → Lessons Learned.",
      "cheatSheet": [
        {
          "title": "SOC Incident Response (MBO-4)",
          "points": [
            "Number-matching / FIDO2 MFA stopt MFA-fatigue push-bombing.",
            "Verdachte login + mailbox-doorstuurregel = direct account blokkeren & tokens intrekken.",
            "Verifieer geautoriseerde scans/onderhoud (ticketnummer + SPF/DKIM) om false positives te herkennen."
          ]
        }
      ]
    },
    "game": {
      "minutes": 50,
      "engine": "m13",
      "title": "SOC-Junior & Incident Response Desk",
      "introText": "Triage alerts en dam cyberincidenten in op de SOC-Junior & Incident Response Desk!",
      "stages": [
        {
          "title": "Ronde 1: Basis — MFA-Fatigue aanval & mailbox-exfiltratie indammen",
          "hints": [
            "Inspecteer de SIEM-log, markeer beide IoC’s (14 geweigerde push-meldingen gevolgd door 1 geaccepteerde + verborgen mailregel) en kies \"Account blokkeren, sessies intrekken & MFA/wachtwoord resetten\"."
          ],
          "missionTitle": "SIEM Alert #401: Verdachte MFA-fatigue aanval om 02:40 CET",
          "instruction": "Inspecteer de technische log, markeer beide IoC’s en voer directe containment uit.",
          "alerts": [
            {
              "id": "soc1",
              "shortTitle": "MFA-Fatigue Incident",
              "channel": "SIEM / Identity Log",
              "sender": "Azure AD / Entra Sentinel",
              "subject": "14× MFA Push Denied → 1× Approved + New Inbox Rule",
              "technicalHeader": "User: finance-lead@org.nl | SrcIP: 91.203.x.x (TOR exit) | 02:38–02:41: 14 pushes denied, 1 approved -> InboxRule \"Forward all *factuur* to ext@drop.ru\"",
              "clues": [
                {
                  "id": "s1",
                  "text": "14 geweigerde MFA-pushmeldingen binnen 3 minuten gevolgd door 1 geaccepteerde vanaf TOR-IP"
                },
                {
                  "id": "s2",
                  "text": "Direct daarna nieuwe verborgen doorstuurregel voor alle facturen naar extern adres"
                }
              ],
              "requiredIocs": [
                "s1",
                "s2"
              ],
              "expectedAction": "contain_reset"
            }
          ]
        },
        {
          "title": "Ronde 2: Kernmissie — Zero-Trust & FIDO2 Hardening + sterke beheer-wachtwoordzin",
          "hints": [
            "Test een sterke oefen-wachtwoordzin (≥ 75% sterkte) en schakel Number-matching/FIDO2 MFA, Immutable offline back-up en Least-Privilege Admin AAN; gedeelde domein-admin UIT."
          ],
          "missionTitle": "Verhard de identity- en back-uparchitectuur tegen ransomware",
          "instruction": "Test een sterke beheer-wachtwoordzin en configureer de 4 Zero-Trust security controls.",
          "requirePassphrase": true,
          "hardeningControls": [
            {
              "id": "fido",
              "label": "Phishing-bestendige MFA (FIDO2 / Number Matching) afdwingen tegen MFA-fatigue",
              "initialValue": false,
              "expectedValue": true
            },
            {
              "id": "imm",
              "label": "Onveranderbare (immutable) offline 3-2-1 back-ups inrichten tegen ransomware",
              "initialValue": false,
              "expectedValue": true
            },
            {
              "id": "lp",
              "label": "Apart beheeraccount (Just-in-Time / Least Privilege) i.p.v. dagelijks als admin werken",
              "initialValue": false,
              "expectedValue": true
            },
            {
              "id": "shared",
              "label": "Eén gedeeld \"Administrator\"-wachtwoord voor alle 6 IT-medewerkers gebruiken",
              "initialValue": true,
              "expectedValue": false
            }
          ]
        },
        {
          "title": "Ronde 3: Verdieping — SOC Triage: Echte malware-bijlage vs Geautoriseerde pentest (False Positive)",
          "hints": [
            "Dossier 1 (macro-factuur met dubbele extensie `.pdf.exe` / PowerShell) → quarantaine/melden.",
            "Dossier 2 (geautoriseerde kwartaal-pentest met geldig change-ticket CHG-2026-44 en bekende scanner-IP) → legitiem doorlaten."
          ],
          "missionTitle": "Scheid een echte aanval van een geautoriseerde pentest (False Positive)",
          "instruction": "Inspecteer beide SOC-meldingen, markeer de bewijsaanwijzing en kies de juiste triage-actie.",
          "alerts": [
            {
              "id": "soc3a",
              "shortTitle": "Bijlage .pdf.iso",
              "channel": "EDR / Mail Gateway",
              "sender": "billing@leverancier-check.top",
              "subject": "Overdue_Invoice_2026.pdf.iso",
              "technicalHeader": "SPF: FAIL | Attachment triggers hidden PowerShell -EncodedCommand outbound to 198.51.100.77",
              "clues": [
                {
                  "id": "edr1",
                  "text": "Dubbele extensie (.pdf.iso) start verborgen PowerShell -EncodedCommand naar onbekend IP."
                }
              ],
              "requiredIocs": [
                "edr1"
              ],
              "expectedAction": "quarantine_report"
            },
            {
              "id": "soc3b",
              "shortTitle": "Geplande Pentest",
              "channel": "SIEM Network Alert",
              "sender": "SecAudit Partner (Change CHG-2026-44)",
              "subject": "Port scan vanaf whitelisted pentest-IP 203.0.113.10",
              "technicalHeader": "Approved Change Window: 10:00-12:00 CET | Signed Authorization by CISO | Known IP 203.0.113.10",
              "clues": [
                {
                  "id": "edr2",
                  "text": "Geautoriseerde change CHG-2026-44 binnen goedgekeurd tijdvak vanaf geverifieerd partner-IP."
                }
              ],
              "requiredIocs": [
                "edr2"
              ],
              "expectedAction": "allow_safe"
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
        "Waarom is het onderscheiden van een \"false positive\" net zo belangrijk voor een SOC-analist als het vangen van echte aanvallen?"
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
        "teacherRole": "Leg het Incident Response-model uit: Detectie → Triage → Containment (indammen) → Eradication & Recovery → Lessons Learned."
      },
      {
        "minutes": "25-75",
        "activity": "Praktische HTML-game (SOC-Junior & Incident Response Desk)",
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
      "Hoe verkleint een \"immutable\" (onveranderbare) back-up de kans dat een organisatie ooit losgeld moet betalen?"
    ],
    "differentiation": {
      "support": "Vertaal kort de Engelse SIEM-termen (SrcIP, TOR exit, EncodedCommand, Change Window).",
      "challenge": "Laat studenten de volledige 5-stappen NIST Incident Response-tijdlijn voor Alert #401 uitschrijven."
    },
    "solutionKey": [
      "Ronde 1: s1+s2 + contain_reset.",
      "Ronde 2: wachtwoordzin ≥75%, fido/imm/lp AAN, shared UIT.",
      "Ronde 3: .pdf.iso=quarantine_report; Pentest CHG-2026-44=allow_safe."
    ],
    "commonMistakes": [
      "De geautoriseerde pentest blokkeren zonder de Change-header te inspecteren."
    ],
    "rubric": {
      "beginner": "Herkent phishing met aanwijzingen.",
      "developing": "Analyseert SIEM/EDR-logs, damt MFA-fatigue in en past Zero-Trust hardening toe.",
      "proficient": "Fungeert op SOC-junior niveau met scherpe triage tussen echte incidenten en false positives."
    }
  }
});
