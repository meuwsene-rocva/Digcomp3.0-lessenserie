/**
 * DigComp 3.0 MBO Lessenserie — n4-p5-w2 (Toegankelijkheids- & Assistentie-Architect)
 * Classic IIFE-free registration via window.DigComp.registerLesson() (offline/file:// compatible).
 */
window.DigComp.registerLesson({
  "id": "n4-p5-w2",
  "level": 4,
  "pillar": 5,
  "pillarAnchor": 5,
  "week": 2,
  "title": "Toegankelijkheids- & Assistentie-Architect",
  "subtitle": "Klantsysteem auditen op toegankelijkheid en eerlijkheid en maatwerkoplossingen ontwerpen",
  "durationMinutes": 90,
  "competences": [
    "5.2"
  ],
  "loIds": [
    "LO5.2.12",
    "LO5.2.13",
    "LO5.2.14",
    "LO5.2.16",
    "LO5.2.17"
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
      "hookTitle": "Toegankelijkheids- & Assistentie-Architect (EAA & Organisatiebeleid)",
      "hookScenario": "Als specialist ontwerp je niet voor één persoon, maar voor een hele organisatie: toegankelijkheids- en assistentie-architectuur (DigComp 5.2, LO5.2.12), inkoopeisen voor software (EN 301 549 / WCAG 2.1 AA) en inclusieve hybride werkplekken.",
      "starterQuestions": [
        "Wat is EN 301 549 en waarom nemen organisaties deze norm op in hun IT-aanbestedingen?",
        "Hoe voorkom je dat een goedbedoelde toegankelijkheidsoverlay-widget (\"accessibility overlay\") juist méér problemen veroorzaakt?"
      ],
      "learningGoals": [
        "Ik vertaal complexe inclusie- en toegankelijkheidsbehoeften naar organisatiebrede IT-architectuur en inkoopeisen (EN 301 549 / EAA).",
        "Ik herken schijnoplossingen (zoals misleidende overlay-widgets) versus échte semantische toegankelijkheid & assistieve technologie.",
        "Ik borg privacy en gebruiksvrijheid bij ondersteunende technologieën."
      ]
    },
    "instruction": {
      "minutes": 15,
      "demoTip": "Leg uit waarom experts afraden om zogenaamde \"1-regel overlay-widgets\" te kopen in plaats van toegankelijke broncode en ingebouwde OS-assistentie.",
      "cheatSheet": [
        {
          "title": "Toegankelijkheids-Architectuur (MBO-4)",
          "points": [
            "Eis bij inkoop aantoonbare EN 301 549 / WCAG 2.1 AA conformiteit (VPAT / toegankelijkheidsverklaring).",
            "Test altijd met echte assistieve technologie (schermlezer, toetsenbord, 200% zoom, spraak) én ervaringsdeskundigen.",
            "Vermijd privacy-schendende plugins en schijn-overlays."
          ]
        }
      ]
    },
    "game": {
      "minutes": 50,
      "engine": "m16",
      "title": "Toegankelijkheids- & Assistentie-Architect",
      "introText": "Ontwerp 3 organisatiebrede inclusieve architecturen als Toegankelijkheids- & Assistentie-Architect!",
      "stages": [
        {
          "title": "Ronde 1: Basis — IT-aanbestedingseisen voor nieuw klant- & HR-portaal",
          "hints": [
            "Activeer EN 301 549 / WCAG 2.1 AA eis, Testen met ervaringsdeskundigen en Volledige toetsenbord/schermlezer-compatibiliteit; zet de \"goedkope 1-klik overlay-widget\" UIT!"
          ],
          "mode": "assistive",
          "missionTitle": "Stel bindende toegankelijkheidseisen op voor een nieuwe software-aanbesteding",
          "instruction": "Kies de 3 echte architectuureisen en wijs de schijnoplossing af.",
          "personaText": "De organisatie koopt een nieuw HR- en klantportaal in voor 600 medewerkers en 20.000 burgers/klanten. Het moet voldoen aan de European Accessibility Act (EAA).",
          "tools": [
            {
              "id": "en",
              "label": "Contractuele eis: aantoonbare naleving EN 301 549 / WCAG 2.1 AA (onafhankelijk auditrapport)",
              "expectedEnabled": true
            },
            {
              "id": "usr",
              "label": "Acceptatietest met echte schermlezer-, toetsenbord- en zoomgebruikers vóór oplevering",
              "expectedEnabled": true
            },
            {
              "id": "doc",
              "label": "Toegankelijke PDF/HTML-documenten met kopstructuur, alt-teksten en logische leesvolgorde",
              "expectedEnabled": true
            },
            {
              "id": "ovl",
              "label": "Goedkope \"AI-overlay widget\" over kapotte code plakken i.p.v. echte WCAG-reparaties",
              "initialEnabled": true,
              "expectedEnabled": false
            }
          ]
        },
        {
          "title": "Ronde 2: Kernmissie — Hybride & neurodiverse kantooromgeving inrichten",
          "hints": [
            "Activeer live ondertiteling + transcriptie, rustige melding-/prikkelarme weergave en keuzevrijheid in invoer/uitvoer; zet verplichte bewegende achtergronden + autoplay UIT."
          ],
          "mode": "assistive",
          "missionTitle": "Ontwerp een inclusieve digitale werkomgeving voor neurodiverse en hybride teams",
          "instruction": "Selecteer de doeltreffende aanpassingen op organisatieniveau.",
          "personaText": "Binnen het team werken collega’s met ADHD, autisme, gehoorverlies en leesbeperkingen samen in hybride vergaderingen.",
          "tools": [
            {
              "id": "sub",
              "label": "Standaard live ondertiteling en doorzoekbare samenvatting (binnen eigen AVG-omgeving)",
              "expectedEnabled": true
            },
            {
              "id": "red",
              "label": "Ondersteuning voor prefers-reduced-motion en prikkelarme focusmodus zonder knipperende banners",
              "expectedEnabled": true
            },
            {
              "id": "alt",
              "label": "Keuzevrijheid in aanleveren/consumeren (tekst, audio-samenvatting, heldere visuele agenda vooraf)",
              "expectedEnabled": true
            },
            {
              "id": "anim",
              "label": "Verplichte snelle animaties, knipperende chatpop-ups en ongefilterde geluidseffecten",
              "initialEnabled": true,
              "expectedEnabled": false
            }
          ]
        },
        {
          "title": "Ronde 3: Verdieping — Assistieve AI-hulpmiddelen veilig & rechtvaardig inzetten",
          "hints": [
            "Activeer AVG-goedgekeurde spraak-/vertaal-/vereenvoudigingshulpmiddelen, vrijwillige opt-in zonder stigma en regelmatige kwaliteitstoets; zet verplichte medische diagnose-upload bij IT UIT!"
          ],
          "mode": "assistive",
          "missionTitle": "Ontwerp het organisatiebeleid voor assistieve AI-tools (LO5.2.12)",
          "instruction": "Selecteer de juiste governance-principes voor inclusieve technologie op de werkvloer.",
          "personaText": "Medewerkers vragen om AI-ondersteuning (voorlezen, dicteren, tekstvereenvoudiging). Hoe maak je dit voor iedereen veilig, vrij van stigma en AVG-proof?",
          "tools": [
            {
              "id": "uni",
              "label": "Bied basis-hulpmiddelen (voorlezen, dicteren, ondertiteling, hoog contrast) standaard voor álle medewerkers zonder medische bewijsplicht",
              "expectedEnabled": true
            },
            {
              "id": "avg",
              "label": "Toets assistieve AI-tools op AVG (geen trainingsdata-opslag, EU-verwerking)",
              "expectedEnabled": true
            },
            {
              "id": "fb",
              "label": "Stel een laagdrempelig toegankelijkheidsmeldpunt in met jaarlijkse evaluatie",
              "expectedEnabled": true
            },
            {
              "id": "med",
              "label": "Verplicht medewerkers een medisch dossier te uploaden voordat ze grotere tekst of voorleeshulp mogen gebruiken",
              "initialEnabled": true,
              "expectedEnabled": false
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
        "Waarom werkt \"hulpmiddelen standaard beschikbaar voor iedereen zonder medische drempel\" beter dan losse uitzonderingsaanvragen?"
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
        "teacherRole": "Leg uit waarom experts afraden om zogenaamde \"1-regel overlay-widgets\" te kopen in plaats van toegankelijke broncode en ingebouwde OS-assistentie."
      },
      {
        "minutes": "25-75",
        "activity": "Praktische HTML-game (Toegankelijkheids- & Assistentie-Architect)",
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
      "Hoe overtuig je een inkoopafdeling om niet in een goedkope \"toegankelijkheidsoverlay\" te trappen?"
    ],
    "differentiation": {
      "support": "Bespreek het begrip \"prefers-reduced-motion\" en waarom knipperende UI belastend is.",
      "challenge": "Laat studenten 4 concrete aanbestedingseisen voor toegankelijkheid formuleren."
    },
    "solutionKey": [
      "Ronde 1: en+usr+doc AAN, ovl UIT.",
      "Ronde 2: sub+red+alt AAN, anim UIT.",
      "Ronde 3: uni+avg+fb AAN, med UIT."
    ],
    "commonMistakes": [
      "De \"AI-overlay widget\" aanvinken in Ronde 1."
    ],
    "rubric": {
      "beginner": "Kiest losse hulpmiddelen met steun.",
      "developing": "Stelt EN 301 549-inkoopeisen en prikkelarme werkplekprincipes zelfstandig op.",
      "proficient": "Ontwerpt schaalbare, AVG-veilige en stigma-vrije toegankelijkheidsarchitectuur."
    }
  }
});
