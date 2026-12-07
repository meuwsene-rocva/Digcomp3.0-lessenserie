/**
 * DigComp 3.0 MBO Lessenserie — n3-p5-w2 (Inclusieve Tool-Match Studio)
 * Classic IIFE-free registration via window.DigComp.registerLesson() (offline/file:// compatible).
 */
window.DigComp.registerLesson({
  "id": "n3-p5-w2",
  "level": 3,
  "pillar": 5,
  "pillarAnchor": 5,
  "week": 2,
  "title": "Inclusieve Tool-Match Studio",
  "subtitle": "Toegankelijkheidsbehoeften van vier persona’s matchen met ondersteunende technologie",
  "durationMinutes": 90,
  "competences": [
    "5.2"
  ],
  "loIds": [
    "LO5.2.12",
    "LO5.2.13",
    "LO5.2.14"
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
      "hookTitle": "Inclusieve Tool-Match Studio: werkplek- en klanttoegankelijkheid",
      "hookScenario": "Als vakspecialist adviseer je over digitale tools die zowel collega’s met diverse behoeften als klanten met een taal- of zichtbeperking zelfstandig laten meedoen — altijd mét oog voor AVG en gebruiksgemak (DigComp 5.2, LO5.2.12).",
      "starterQuestions": [
        "Waarom moet je een nieuwe tool niet alleen op prijs kiezen, maar ook testen op toetsenbordbediening en schermlezers?",
        "Hoe ondersteun je anderstalige of laaggeletterde klanten digitaal zonder hun privacy te schaden?"
      ],
      "learningGoals": [
        "Ik match assistieve technologie en toegankelijke digitale tools met complexe praktijksituaties (LO5.2.12).",
        "Ik toets voorgestelde hulpmiddelen op WCAG-toegankelijkheid, gebruiksgemak en AVG-compliance.",
        "Ik voorkom uitsluiting door standaard inclusieve instellingen in te richten voor het hele team."
      ]
    },
    "instruction": {
      "minutes": 15,
      "demoTip": "Koppel dit aan het principe van \"Universal Design\": wat noodzakelijk is voor sommigen, is vaak handig voor iedereen.",
      "cheatSheet": [
        {
          "title": "Inclusieve Tool-Selectie (MBO-3)",
          "points": [
            "Check altijd: werkt het met alleen toetsenbord (Tab/Enter) en schermlezer?",
            "Kies goedgekeurde bedrijfs- of OS-functies boven onveilige gratis browserextensies.",
            "Bied bij klantcontact meerdere toegankelijke opties (tekst, audio, visueel)."
          ]
        }
      ]
    },
    "game": {
      "minutes": 50,
      "engine": "m16",
      "title": "Inclusieve Tool-Match Studio",
      "introText": "Adviseer en configureer inclusieve toolsets voor 3 praktijkprofielen in de Inclusieve Tool-Match Studio!",
      "stages": [
        {
          "title": "Ronde 1: Basis — Motorische beperking: volledig toetsenbord & spraak",
          "hints": [
            "Activeer Volledige toetsenbordnavigatie, Spraakbesturing/dicteren en Aanpasbare sneltoetsen.",
            "Zet \"Alleen kleine sleep-interacties zonder alternatief\" UIT."
          ],
          "mode": "assistive",
          "missionTitle": "Inrichten van een muisvrije werkplek voor administratief medewerker Roel",
          "instruction": "Kies de hulpmiddelen waarmee Roel zonder muis snel en nauwkeurig werkt.",
          "personaText": "Roel heeft door een spierziekte moeite met fijne muisbewegingen en slepen, maar werkt razendsnel met toetsenbord en spraak.",
          "tools": [
            {
              "id": "kb",
              "label": "Volledige toetsenbordbediening (Tab, Enter, pijltoetsen, zichtbare focusring)",
              "expectedEnabled": true
            },
            {
              "id": "sp",
              "label": "Spraakbesturing & dicteren via OS-toegankelijkheid",
              "expectedEnabled": true
            },
            {
              "id": "sk",
              "label": "Plaktoetsen (Sticky Keys) zodat combinaties zoals Ctrl+C met één vinger kunnen",
              "expectedEnabled": true
            },
            {
              "id": "drag",
              "label": "Webapp verplichten die uitsluitend werkt met nauwkeurig muis-slepen",
              "initialEnabled": true,
              "expectedEnabled": false
            }
          ]
        },
        {
          "title": "Ronde 2: Kernmissie — Kleurenblindheid & slechtziendheid in dashboards",
          "hints": [
            "Activeer Patronen/symbolen naast kleuren in grafieken, Hoog contrast/vergrootbaarheid tot 200% en Schermlezer-tabelkoppen.",
            "Zet \"Alleen rood/groen bolletjes zonder tekst\" UIT."
          ],
          "mode": "assistive",
          "missionTitle": "Maak het afdelingsdashboard leesbaar voor kleurenblinde & slechtziende collega’s",
          "instruction": "Selecteer de juiste ontwerp- en assistieve maatregelen.",
          "personaText": "Twee collega’s op de planning hebben rood-groen kleurenblindheid en één collega gebruikt 200% browserzoom.",
          "tools": [
            {
              "id": "pat",
              "label": "Combineer kleur altijd met tekstlabels of iconen (✓ / ⚠ / ✗)",
              "expectedEnabled": true
            },
            {
              "id": "reflow",
              "label": "Responsive opmaak die bij 200% zoom netjes meeschaalt zonder zijwaarts scrollen",
              "expectedEnabled": true
            },
            {
              "id": "th",
              "label": "Semantische tabelkoppen en ARIA-labels voor schermlezers",
              "expectedEnabled": true
            },
            {
              "id": "rg",
              "label": "Status uitsluitend tonen met een klein rood of groen puntje zonder tekst",
              "initialEnabled": true,
              "expectedEnabled": false
            }
          ]
        },
        {
          "title": "Ronde 3: Verdieping — Laaggeletterde / NT2-klanten aan een digitaal loket",
          "hints": [
            "Activeer B1/A2-taalhulp, Voorleesfunctie + iconen en Duidelijk telefoon-/balie-alternatief.",
            "Zet een ongetoetste externe vertaal-extensie die klantformulieren doorsluist UIT!"
          ],
          "mode": "assistive",
          "missionTitle": "Richt een inclusief én AVG-veilig digitaal klantloket in",
          "instruction": "Kies de toegankelijke hulpmiddelen en blokkeer de privacy-onveilige extensie.",
          "personaText": "Veel bezoekers van het wijkservicepunt hebben moeite met ingewikkelde ambtelijke formulieren.",
          "tools": [
            {
              "id": "plain",
              "label": "Korte B1/A2-instructies met duidelijke visuele stappen en iconen",
              "expectedEnabled": true
            },
            {
              "id": "read",
              "label": "Ingebouwde voorleesknop (zonder data naar derden te sturen)",
              "expectedEnabled": true
            },
            {
              "id": "human",
              "label": "Altijd zichtbare knop om hulp aan de balie of telefonisch te vragen",
              "expectedEnabled": true
            },
            {
              "id": "ext",
              "label": "Gratis onbekende browser-vertaalextensie installeren die ingevulde BSN-formulieren logt",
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
        "Waarom is \"altijd een menselijk alternatief (balie/telefoon) behouden\" cruciaal bij digitale inclusie?"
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
        "teacherRole": "Koppel dit aan het principe van \"Universal Design\": wat noodzakelijk is voor sommigen, is vaak handig voor iedereen."
      },
      {
        "minutes": "25-75",
        "activity": "Praktische HTML-game (Inclusieve Tool-Match Studio)",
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
      "Hoe kun je bij een nieuwe softwarekeuze op je stage direct toetsen of de tool inclusief is?"
    ],
    "differentiation": {
      "support": "Bespreek wat Plaktoetsen (Sticky Keys) en 200%-reflow concreet doen.",
      "challenge": "Laat studenten op deze webpagina zelf even testen hoe navigatie met uitsluitend de Tab-toets werkt."
    },
    "solutionKey": [
      "Ronde 1: kb+sp+sk AAN, drag UIT.",
      "Ronde 2: pat+reflow+th AAN, rg UIT.",
      "Ronde 3: plain+read+human AAN, ext UIT."
    ],
    "commonMistakes": [
      "De gratis vertaal-extensie aanvinken ondanks het BSN-privacyrisico."
    ],
    "rubric": {
      "beginner": "Kiest voor de hand liggende instellingen met steun.",
      "developing": "Matcht assistieve technologie en inclusief ontwerp op 3 profielen.",
      "proficient": "Combineert Universal Design, WCAG en AVG-veiligheid tot professioneel tooladvies."
    }
  }
});
