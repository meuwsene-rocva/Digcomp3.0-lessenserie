/**
 * DigComp 3.0 MBO Lessenserie — n4-p2-w2 (Informatiedeling & Crisis-Communicatie)
 * Classic IIFE-free registration via window.DigComp.registerLesson() (offline/file:// compatible).
 */
window.DigComp.registerLesson({
  "id": "n4-p2-w2",
  "level": 4,
  "pillar": 2,
  "pillarAnchor": 2,
  "week": 2,
  "title": "Informatiedeling & Crisis-Communicatie",
  "subtitle": "Ketensamenwerking met rechtenmatrix en embargo inrichten en misinformatie indammen",
  "durationMinutes": 90,
  "competences": [
    "2.2"
  ],
  "loIds": [
    "LO2.2.15",
    "LO2.2.16",
    "LO2.2.18",
    "LO2.2.20"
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
      "hookTitle": "Informatiedeling & Crisis-Communicatie bij een ketenincident",
      "hookScenario": "Tijdens een kritiek incident moet je razendsnel informatie delen met externe auditors, toezichthouders en interne teams — volgens strikte \"need-to-know\" toegangsmatrices en volledige AVG-pseudonimisering/redactie.",
      "starterQuestions": [
        "Wat betekent het \"need-to-know\" principe tijdens een incident of crisis?",
        "Welke gegevens mag een externe IT-auditor wél inzien en welke persoonsgegevens lak je alsnog af?"
      ],
      "learningGoals": [
        "Ik ontwerp en handhaaf een strakke need-to-know rechtenmatrix voor interne teams en externe toezichthouders/auditors.",
        "Ik verwijder indirect herleidbare én directe persoonsgegevens uit crisisrapportages.",
        "Ik voorkom secundaire datalekken tijdens stressvolle crisiscommunicatie."
      ]
    },
    "instruction": {
      "minutes": 15,
      "demoTip": "Leg uit wat een \"secundair datalek\" is: terwijl je een incident onderzoekt, lekt het incidentrapport zelf per ongeluk uit via een te ruime deellink!",
      "cheatSheet": [
        {
          "title": "Need-to-Know Crisisdeling (MBO-4)",
          "points": [
            "Publieke links zijn uitgesloten bij incidentdossiers (altijd restricted).",
            "Externe auditor = Alleen bekijken; Incidentlead = Beheerder; Onbetrokken afdeling = Geen toegang.",
            "Pseudonimiseer namen/IP’s/klantnummers waar niet noodzakelijk voor de analyse."
          ]
        }
      ]
    },
    "game": {
      "minutes": 50,
      "engine": "m06",
      "title": "Informatiedeling & Crisis-Communicatie",
      "introText": "Beheer de crisis-deelkamer in Informatiedeling & Crisis-Communicatie in 3 rondes!",
      "stages": [
        {
          "title": "Ronde 1: Basis — Incidentkamer vergrendelen op need-to-know",
          "hints": [
            "Link op restricted.",
            "Incident Manager=Beheerder, Externe Forensisch Auditor=Bekijken, Marketingafdeling=Geen toegang."
          ],
          "missionTitle": "Configureer strikte need-to-know toegang op de crisis-dataroom",
          "instruction": "Sluit de open link en stel per rol de minimale noodzakelijke rechten in.",
          "initialLinkPolicy": "org_view",
          "expectedLinkPolicy": "restricted",
          "users": [
            {
              "id": "im",
              "name": "Incident Manager",
              "role": "Stuurt crisisteam aan",
              "initialPerm": "edit",
              "expectedPerm": "admin"
            },
            {
              "id": "aud",
              "name": "Externe Forensisch Auditor",
              "role": "Leest logs en rapporten uit",
              "initialPerm": "edit",
              "expectedPerm": "view"
            },
            {
              "id": "mkt",
              "name": "Marketingafdeling (niet betrokken)",
              "role": "Geen rol bij forensisch onderzoek",
              "initialPerm": "view",
              "expectedPerm": "none"
            }
          ]
        },
        {
          "title": "Ronde 2: Kernmissie — Crisis-evaluatie voor externe ketenpartners anonimiseren",
          "hints": [
            "Zet de link op restricted en ketenpartner op Bekijken.",
            "Zwartlak de naam/functie van de betrokken medewerker (blameless postmortem!) én het interne server-wachtwoord/IP; laat de tijdlijn en herstelmaatregel zichtbaar!"
          ],
          "missionTitle": "Bereid een \"blameless\" incident-evaluatie voor externe ketenpartners voor",
          "instruction": "Stel de minimale rechten in en lak persoons- en kwetsbare infrastructuurdata af.",
          "initialLinkPolicy": "public_view",
          "expectedLinkPolicy": "restricted",
          "users": [
            {
              "id": "kp",
              "name": "Ketenpartner CISO",
              "role": "Ontvangt lessons-learned briefing",
              "initialPerm": "comment",
              "expectedPerm": "view"
            }
          ],
          "documentTitle": "Post-Incident Briefing Ketenpartners",
          "documentSegments": [
            {
              "text": "Oorzaak & herstel: "
            },
            {
              "segId": "ok",
              "text": "Foutieve firewallregel binnen 42 minuten teruggedraaid; vier-ogen-principe toegevoegd",
              "mustRedact": false
            },
            {
              "text": ". Fout gemaakt door medewerker: "
            },
            {
              "segId": "emp",
              "text": "J. Hendriks (junior beheerder, tel 06-33221100)",
              "mustRedact": true
            },
            {
              "text": ". Interne beheertoegang: "
            },
            {
              "segId": "sec",
              "text": "root@10.0.4.12 (tijdelijk noodwachtwoord Admin2026!)",
              "mustRedact": true
            },
            {
              "text": "."
            }
          ]
        },
        {
          "title": "Ronde 3: Verdieping — Woo-/Toezichthouderdossier met bedrijfsgeheimen",
          "hints": [
            "Zet link op restricted, FG/Jurist=Bewerken, Externe Adviseur=Reageren.",
            "Zwartlak het privé-BSN van de klokkenluider en de geheime klantkortingsmarge; laat de publieke samenvatting van de maatregel staan."
          ],
          "missionTitle": "Scherm klokkenluidersidentiteit en bedrijfsgeheimen af in toezichtsdossier",
          "instruction": "Configureer de rechtenmatrix en lak gevoelige bron- en margegegevens zorgvuldig af.",
          "initialLinkPolicy": "public_edit",
          "expectedLinkPolicy": "restricted",
          "users": [
            {
              "id": "fg",
              "name": "Functionaris Gegevensbescherming (FG)",
              "role": "Stelt definitieve melding op",
              "initialPerm": "view",
              "expectedPerm": "edit"
            },
            {
              "id": "adv",
              "name": "Externe Privacy-Advocaat",
              "role": "Geeft juridische opmerkingen",
              "initialPerm": "admin",
              "expectedPerm": "comment"
            }
          ],
          "documentTitle": "Conceptmelding Toezichthouder",
          "documentSegments": [
            {
              "text": "Verbetermaatregel: "
            },
            {
              "segId": "m1",
              "text": "MFA en kwartaal-rechtenreview verplicht per 1 juni 2026",
              "mustRedact": false
            },
            {
              "text": ". Interne melder (beschermd): "
            },
            {
              "segId": "wb",
              "text": "A. Vermeulen, BSN 654321987",
              "mustRedact": true
            },
            {
              "text": ". Vertrouwelijke inkoopmarge: "
            },
            {
              "segId": "mrg",
              "text": "Geheime staffelkorting 34,5% leverancier Beta",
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
        "Waarom noemen we een incident-evaluatie zonder namen van individuele medewerkers een \"blameless postmortem\"?"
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
        "teacherRole": "Leg uit wat een \"secundair datalek\" is: terwijl je een incident onderzoekt, lekt het incidentrapport zelf per ongeluk uit via een te ruime deellink!"
      },
      {
        "minutes": "25-75",
        "activity": "Praktische HTML-game (Informatiedeling & Crisis-Communicatie)",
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
      "Hoe voorkom je dat noodwachtwoorden of interne IP-adressen per ongeluk in rapportages belanden?"
    ],
    "differentiation": {
      "support": "Bespreek waarom ook een interne beheercode (root@10.0.4.12) moet worden weggelakt.",
      "challenge": "Laat studenten een 4-staps vrijgaveprocedure (\"Release Gate\") voor externe incidentrapporten opstellen."
    },
    "solutionKey": [
      "Ronde 1: restricted, im=admin, aud=view, mkt=none.",
      "Ronde 2: restricted, kp=view, zwartlak emp+sec (laat ok staan).",
      "Ronde 3: restricted, fg=edit, adv=comment, zwartlak wb+mrg."
    ],
    "commonMistakes": [
      "Alleen persoonsgegevens weglakken en het interne noodwachtwoord laten staan in Ronde 2."
    ],
    "rubric": {
      "beginner": "Beperkt openbare links met hulp.",
      "developing": "Past need-to-know en grondige redactie zelfstandig toe.",
      "proficient": "Voorkomt secundaire datalekken en beschermt zowel mensen als infrastructuur tijdens crises."
    }
  }
});
