/**
 * DigComp 3.0 MBO Lessenserie — n3-p2-w2 (Kennisdelen & Bron-Check Portal)
 * Classic IIFE-free registration via window.DigComp.registerLesson() (offline/file:// compatible).
 */
window.DigComp.registerLesson({
  "id": "n3-p2-w2",
  "level": 3,
  "pillar": 2,
  "pillarAnchor": 2,
  "week": 2,
  "title": "Kennisdelen & Bron-Check Portal",
  "subtitle": "Veilig delen over interne en externe groepen met verloopdatums en misinformatie-flagging",
  "durationMinutes": 90,
  "competences": [
    "2.2"
  ],
  "loIds": [
    "LO2.2.12",
    "LO2.2.13",
    "LO2.2.15",
    "LO2.2.16"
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
      "hookTitle": "Kennisdelen zonder misinformatie bij Kennisdesk RegioZorg",
      "hookScenario": "Als vakspecialist deel je handleidingen en wijkupdates met zowel interne teams als ketenpartners (huisartsen, gemeente). Je regelt fijne rolrechten per samenwerkingspartner en voorkomt dat onjuiste of vertrouwelijke info uitlekt.",
      "starterQuestions": [
        "Wat is het verschil tussen \"Alleen eigen organisatie mag bekijken\" en \"Alleen expliciet uitgenodigde personen\"?",
        "Welke bron- en privacychecks doe je voordat je een document deelt met een externe ketenpartner?"
      ],
      "learningGoals": [
        "Ik configureer gedifferentieerde deelrechten voor interne teams en externe ketenpartners.",
        "Ik anonimiseer cliënt- en partnergegevens grondig vóór kennisdeling.",
        "Ik voorkom verspreiding van ongeverifieerde claims in externe kennisportalen."
      ]
    },
    "instruction": {
      "minutes": 15,
      "demoTip": "Leg uit dat \"org_view\" (alleen eigen organisatie) prima kan voor een algemeen intranetprotocol, maar NIET voor een cliëntcasus!",
      "cheatSheet": [
        {
          "title": "Keten-kennisdeling (MBO-3)",
          "points": [
            "Algemeen protocol → eigen organisatie mag bekijken.",
            "Specifieke casus → alleen uitgenodigde betrokkenen + geanonimiseerd.",
            "Externe reviewers → alleen Reageren, geen volledige bewerk- of beheerrechten."
          ]
        }
      ]
    },
    "game": {
      "minutes": 50,
      "engine": "m06",
      "title": "Kennisdelen & Bron-Check Portal",
      "introText": "Beheer het Kennisdelen & Bron-Check Portal van RegioZorg in 3 rondes.",
      "stages": [
        {
          "title": "Ronde 1: Basis — Intranet-protocol vs externe ketenpartner",
          "hints": [
            "Het algemene protocol mag binnen de eigen organisatie bekeken worden (org_view).",
            "Kwaliteitsmedewerker=Bewerken, Externe huisarts=Reageren, Oude leverancier=Geen toegang."
          ],
          "missionTitle": "Deel het nieuwe doorverwijsprotocol gecontroleerd",
          "instruction": "Stel de deellink in op \"Alleen eigen organisatie mag bekijken\" en stel de 3 gebruikersrechten correct in.",
          "initialLinkPolicy": "public_edit",
          "expectedLinkPolicy": "org_view",
          "users": [
            {
              "id": "kw",
              "name": "Kwaliteitsmedewerker",
              "role": "Houdt protocol actueel",
              "initialPerm": "edit",
              "expectedPerm": "edit"
            },
            {
              "id": "ha",
              "name": "Huisartsenpraktijk (Ketenpartner)",
              "role": "Geeft alleen opmerkingen op concept",
              "initialPerm": "admin",
              "expectedPerm": "comment"
            },
            {
              "id": "oud",
              "name": "Voormalige softwareleverancier",
              "role": "Contract beëindigd",
              "initialPerm": "view",
              "expectedPerm": "none"
            }
          ]
        },
        {
          "title": "Ronde 2: Kernmissie — Casusbeschrijving geanonimiseerd delen in vakgroep",
          "hints": [
            "Zet de link op Alleen uitgenodigd (restricted) en de vakgroep op Reageren.",
            "Zwartlak de naam van de cliënt, het woonadres en het geboortejaar/BSN; laat de zorgaanpak en evaluatietip zichtbaar!"
          ],
          "missionTitle": "Maak een leercasus AVG-proof voor intervisie met ketenpartners",
          "instruction": "Stel strikte deelrechten in en anonimiseer alle herleidbare persoonsgegevens in de casus.",
          "initialLinkPolicy": "public_view",
          "expectedLinkPolicy": "restricted",
          "users": [
            {
              "id": "vak",
              "name": "Intervisiegroep Wijkverpleging",
              "role": "Bespreekt leerpunten",
              "initialPerm": "edit",
              "expectedPerm": "comment"
            }
          ],
          "documentTitle": "Intervisiecasus Medicatie-overdracht",
          "documentSegments": [
            {
              "text": "Leerpunt: "
            },
            {
              "segId": "leer",
              "text": "Dubbele controle bij wijziging bloedverdunners voorkwam doseerfout",
              "mustRedact": false
            },
            {
              "text": ". Betreft cliënt: "
            },
            {
              "segId": "cli",
              "text": "Dhr. P. van der Berg, geboren 12-03-1948 (BSN 112233445)",
              "mustRedact": true
            },
            {
              "text": ", wonend aan "
            },
            {
              "segId": "adr",
              "text": "Lindenlaan 42, Amersfoort",
              "mustRedact": true
            },
            {
              "text": "."
            }
          ]
        },
        {
          "title": "Ronde 3: Verdieping — Onderzoeksnotitie met interne financiële marge afschermen",
          "hints": [
            "Externe gemeente-adviseur krijgt Alleen bekijken; financieel controller krijgt Bewerken; deellink=restricted.",
            "Zwartlak het persoonlijke e-mailadres en het uurtarief van de zzp-medewerker."
          ],
          "missionTitle": "Deel projectresultaten met de gemeente zonder vertrouwelijke tarieven",
          "instruction": "Regel de rechtenmatrix en scherm vertrouwelijke persoons- en tariefdata af.",
          "initialLinkPolicy": "public_edit",
          "expectedLinkPolicy": "restricted",
          "users": [
            {
              "id": "gem",
              "name": "Beleidsadviseur Gemeente",
              "role": "Leest eindresultaten",
              "initialPerm": "edit",
              "expectedPerm": "view"
            },
            {
              "id": "ctrl",
              "name": "Financieel Controller (Intern)",
              "role": "Werkt begroting bij",
              "initialPerm": "view",
              "expectedPerm": "edit"
            }
          ],
          "documentTitle": "Evaluatie Pilot Wijkondersteuning",
          "documentSegments": [
            {
              "text": "Resultaat: "
            },
            {
              "segId": "res",
              "text": "92% tevredenheid bij 64 deelnemers in Q1 2026",
              "mustRedact": false
            },
            {
              "text": ". Privécontact zzp-coach: "
            },
            {
              "segId": "mail",
              "text": "karin.prive@gmail.com (tarief €95/u, IBAN NL88TRIO0123456789)",
              "mustRedact": true
            },
            {
              "text": "."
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
        "Wanneer is een casus echt volledig geanonimiseerd (denk aan combinatie van wijk + leeftijd + zeldzame aandoening)?"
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
        "teacherRole": "Leg uit dat \"org_view\" (alleen eigen organisatie) prima kan voor een algemeen intranetprotocol, maar NIET voor een cliëntcasus!"
      },
      {
        "minutes": "25-75",
        "activity": "Praktische HTML-game (Kennisdelen & Bron-Check Portal)",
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
      "Hoe voorkom je dat een document per ongeluk op \"Iedereen met link\" blijft staan na een project?"
    ],
    "differentiation": {
      "support": "Bespreek het verschil tussen \"org_view\" en \"restricted\".",
      "challenge": "Laat studenten het verschil tussen anonimiseren en pseudonimiseren opzoeken."
    },
    "solutionKey": [
      "Ronde 1: org_view, kw=edit, ha=comment, oud=none.",
      "Ronde 2: restricted, vak=comment, zwartlak cliënt+BSN+adres.",
      "Ronde 3: restricted, gem=view, ctrl=edit, zwartlak privémail/tarief/IBAN."
    ],
    "commonMistakes": [
      "In Ronde 1 \"restricted\" kiezen terwijl expliciet om intern organisatie-overzicht (org_view) werd gevraagd."
    ],
    "rubric": {
      "beginner": "Beperkt openbare links met aanwijzingen.",
      "developing": "Differentieert zelfstandig tussen intern/extern en anonimiseert casussen.",
      "proficient": "Beheert keten-kennisdeling AVG-proof met oog voor indirecte herleidbaarheid."
    }
  }
});
