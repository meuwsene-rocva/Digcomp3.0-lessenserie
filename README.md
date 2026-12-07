# DigComp 3.0 MBO Lessenserie (Niveaus 1–4)

Een complete, praktijkgerichte digitale-vaardigheden-lessenserie voor **alle 4 de niveaus van het middelbaar beroepsonderwijs (MBO)**, volledig gebaseerd op het Europese referentiekader **DigComp 3.0 (vijfde editie, 2025)** inclusief de officiële **JRC-errata (stand 27 januari 2026)**.

Alle **80 lessen × 90 minuten (120 lesuren)** draaien om **actiegerichte, praktische HTML-games** waarin studenten zelf handelingen uitvoeren in realistische beroepssimulaties — nadrukkelijk **géén** passieve meerkeuzequizzen of klik-door-slides. De volledige lessenserie is 100% statisch en werkt zowel online via GitHub Pages als volledig offline via `file://` (bijvoorbeeld als ZIP-pakket in een LMS).

---

## Overzicht van het curriculum (80 lessen · 120 lesuren)

| MBO-niveau | Opleidingstype | Opbouw | Aantal lessen | Lesduur | Totale lestijd | DigComp 3.0-proficiëntie | Taalniveau & ondersteuning |
| :--- | :--- | :--- | ---: | ---: | ---: | :--- | :--- |
| **Niveau 1** | Entreeopleiding | 5 weken basiscursus (1 pijleranker per week + Week 5 geïntegreerde capstone) | **5 lessen** | 90 min | 7,5 uur | `Basic_1 → Basic_2` | A2/1F, NT2-vriendelijke opbouw, optionele `nl-NL` voorleesfunctie |
| **Niveau 2** | Basisberoepsopleiding | 5 weken × 5 pijlers (weken 1–4 alle 21 competenties + week 5 pijler-capstone) | **25 lessen** | 90 min | 37,5 uur | `Basic_2 → Intermediate_3` | 2F/B1, standaardprocedures en stap-voor-stap checklists |
| **Niveau 3** | Vakopleiding | 5 weken × 5 pijlers (weken 1–4 + week 5 pijler-capstone) | **25 lessen** | 90 min | 37,5 uur | `Intermediate_4 → Advanced_5` | 2F+/B1–B2, zelfstandig handelen, uitzonderingen, dilemma's en collegiale uitleg |
| **Niveau 4** | Middenkader / Specialist | 5 weken × 5 pijlers (weken 1–4 + week 5 pijler-capstone) | **25 lessen** | 90 min | 37,5 uur | `Advanced_5 → Advanced_6` (+ gerichte `Highly advanced_7` capstones) | 3F/B2 (+ realistische Engelstalige beroepsdocumenten), audits, beleid, EU AI Act, mini-DPIA, SOC & Green-IT |
| **Totaal** | **Alle 4 MBO-niveaus** | **Volledige doorlopende leerlijn** | **80 lessen** | **90 min** | **120 lesuren** | **`Basic_1` t/m `Highly advanced_7`** | **Unieke scenario's per niveau (nul klonen tussen N2, N3 en N4)** |

---

## De 5 officiële DigComp 3.0-pijlers & transversale AI-competentie

Het DigComp 3.0-raamwerk omvat **5 pijlers**, **21 competenties (`1.1–5.4`)**, **362 competentieverklaringen** (waarvan **49 `AI-Explicit`**) en **522 post-errata leeruitkomsten**. Kunstmatige intelligentie (AI) is bewust **geen** losse zesde pijler, maar zit **transversaal** verweven door alle 5 pijlers en 21 competenties (zoals AI-zoekstrategieën, deepfake-herkenning, promptverfijning, verplichte AI-labeling, privacy rond AI-trainingsdata, EU AI Act, menselijke regie bij automatisering en de CO₂-voetafdruk van AI).

1. **Pijler 1 (`pijler-1`) — Informatie zoeken, beoordelen en beheren** (`1.1–1.3`)
   - Zoekstrategieën & AI-zoekhulpmiddelen (`1.1`), bronnen en AI-output kritisch beoordelen (`1.2`), bestanden, cloudopslag, metadata en data beheren (`1.3`).
2. **Pijler 2 (`pijler-2`) — Communicatie en samenwerking** (`2.1–2.6`)
   - Professionele interactie (`2.1`), veilig delen en deelrechten (`2.2`), digitaal burgerschap & overheidsportalen (`2.3`), samenwerken met versiebeheer en mens-AI-workflows (`2.4`), *Digitaal gedrag* (`2.5`), digitale identiteit en reputatie (`2.6`).
3. **Pijler 3 (`pijler-3`) — Contentcreatie** (`3.1–3.4`)
   - Toegankelijke content ontwikkelen (`3.1`), content & AI-uitvoer integreren en herwerken (`3.2`), auteursrecht, licenties en AI-bronvermelding (`3.3`), *Computational thinking en programmeren* (`3.4`).
4. **Pijler 4 (`pijler-4`) — Veiligheid, welzijn en verantwoord gebruik** (`4.1–4.4`)
   - Apparaten en systemen beveiligen tegen phishing en cyberdreigingen (`4.1`), persoonsgegevens en privacy beschermen / AVG (`4.2`), *Welzijn ondersteunen* tegen misleidend ontwerp en digitale overbelasting (`4.3`), *Milieueffecten van digitale technologieën* en circulaire Green-IT (`4.4`).
5. **Pijler 5 (`pijler-5`) — Probleemidentificatie en -oplossing** (`5.1–5.4`)
   - Technische storingen analyseren en verhelpen (`5.1`), behoeften herkennen en ondersteunende technologieën inrichten (`5.2`), digitale technologieën creatief en mensgericht inzetten (`5.3`), *Digitale competentiebehoeften herkennen en aanpakken* (`5.4`).

---

## Lesmodel (90-minuten *blokuur*) & actiegerichte HTML-games

Elke les volgt een vast **90-minuten blokuur** in 4 getimede fasen:

1. **Intro & Beroepshaakje (10–15 min)** — Herkenbare praktijksituatie uit stage of werkveld, startvragen en concrete leerdoelen gekoppeld aan officiële DigComp 3.0-leeruitkomsten (`LO`-chips met detail-popover).
2. **Kerninstructie & *Spiekkaart* (15 min)** — Korte uitleg met uitklapbare *Spiekkaart* die tijdens het spelen altijd opengeklapt kan worden.
3. **Praktijkopdracht: 3-ronden HTML-Game (45–50 min)** — Directe-manipulatie-simulatie met opbouw in 3 fasen:
   - **Ronde 1 — Warming-up / Basis**: begeleide kernhandeling met directe feedback.
   - **Ronde 2 — Kernmissie**: realistische beroepsopdracht (voltooiingsdrempel voor het *Lesbewijs*).
   - **Ronde 3 — Verdieping / Bonus**: complexe uitzondering, tijd- of kwaliteitsdilemma voor extra sterren (0–3 sterren).
4. **Nabespreking, Reflectie & *Lesbewijs* (10–15 min)** — Plenaire discussievragen, 3-puntsreflectie en een direct printbaar *Lesbewijs* (`@media print`) met deterministische verificatiecode.

### 16 actiegerichte game-engines (`M01–M16`) + `capstone`

Geen passieve meerkeuzevragen: studenten bedienen realistische mini-applicaties zoals een zoekmachine- en filterlab (`M01`), factcheck- en deepfake-inspector (`M02`), bestands- en cloudbeheerder (`M03`), spreadsheet- en KPI-grid (`M04`), beroepscommunicator (`M05`), deelrechten- en AVG-matrix (`M06`), kanban- en versiebeheerbord (`M07`), burger- en privacyportaal (`M08`), WCAG-contentstudio (`M09`), AI-prompt- en integratielab (`M10`), licentie- en AI-labelbouwer (`M11`), algoritme- en automatiseringssandbox (`M12`), security- en SOC-console (`M13`), welzijns- en dark-pattern-auditor (`M14`), Green-IT- en CO₂-optimizer (`M15`), helpdesk- en ondersteuningssimulator (`M16`), en de multi-engine **`capstone`**-runner voor alle Week 5-eindopdrachten.

---

## Gebruik: online (GitHub Pages) én 100% offline (`file://` / LMS)

De lessenserie gebruikt uitsluitend pure HTML5, CSS3 en vanilla JavaScript via klassieke `<script defer>`-bestanden, met **nul externe CDN's**, **nul webfonts**, **nul `fetch()`-aanroepen**, **nul ES-modules (`type="module"`)** en **strikt relatieve paden** (`./`, `../`, `../../`, `../../../`).

### Optie 1 — Online via GitHub Pages
- Open het hoofdportaal direct op: **<https://meuwsene-rocva.github.io/Digcomp3.0/>**
- Automatische publicatie verloopt via de meegeleverde workflow `.github/workflows/pages.yml` (stript interne ontwikkel- en testmappen en publiceert een schone `_site/`-build met `.nojekyll`).

### Optie 2 — Volledig offline (ZIP-download, LMS of USB)
1. Download deze repository als ZIP-bestand (of distribueer het ZIP-pakket via **Canvas**, **Itslearning**, **MS Teams** of **Magister**).
2. Pak het ZIP-bestand uit in een willekeurige map.
3. Open `index.html` rechtstreeks in een moderne browser (Chrome, Edge, Firefox of Safari) via `file://`. Er is geen internetverbinding, geen installatie en geen leerlingaccount nodig.

### Optie 3 — Lokale ontwikkelserver
Wil je de site lokaal over HTTP testen (bijvoorbeeld voor inspectie of E2E-verificatie):

```bash
python3 -m http.server 8000
```

Open daarna `http://localhost:8000/index.html` in de browser.

---

## Docentenportaal & `Docentmodus`

- **Centraal docentenportaal (`docenten/index.html`)**: bevat het 90-minuten lesmodel, de volledige **NLQF 1–4 ↔ DigComp 3.0-matrix**, koppelingen met de MBO-keuzedelen **K0022** (*Digitale vaardigheden basis*), **K0023** (*Digitale vaardigheden gevorderd*) en *Loopbaan & Burgerschap*, een doorzoekbare leeruitkomsten-browser en documentatie van de verwerkte JRC-errata.
- **Per-les `Docentmodus`**: iedere les bevat een uitklapbare *Docenthandleiding* die standaard verborgen is voor studenten. Via de knop **Docentmodus** en de docentcode `docent` (hoofdletterongevoelig, via een toegankelijk inline dialoogvenster) opent de docent:
  - het minuut-voor-minuut 90-minuten lesplan;
  - plenaire discussievragen;
  - differentiatietips (*Ondersteuning* en *Verdieping*);
  - de volledige oplossingssleutel per ronde (`Ronde 1–3`) en veelgemaakte fouten;
  - een formatieve rubric (beginnend / in ontwikkeling / bekwaam).

---

## AVG-proof ontwerp, privacy & toegankelijkheid

### Privacy & AVG (GDPR)
- **Alleen lokale opslag**: studievoortgang, behaalde sterren, badges en reflecties worden uitsluitend lokaal opgeslagen in `localStorage` onder de sleutel `digcomp3_mbo_v1_state` (met automatische in-memory fallback als een schoolbrowser opslag blokkeert).
- **Geen tracking of gegevensoverdracht**: nul cookies, nul analytics, nul externe netwerkverzoeken en nul verzending van persoonsgegevens (PII).
- **Gedeelde schoolcomputers**: via de prominente knop **"Wis voortgang (gedeelde pc)"** wissen studenten met één bevestiging alle lokale gegevens voordat een volgende klas plaatsneemt.
- **Portabiliteit & bewijsvoering**: studenten kunnen hun voortgang lokaal back-uppen en terugzetten via **JSON-export/-import**, en per voltooide les een printbaar *Lesbewijs* (`@media print`) genereren met een deterministische verificatiecode in het formaat `DC3-N<1-4>P<0-5>W<1-5>-<4HEX>` (bijvoorbeeld `DC3-N2P1W1-A3F9`).

### Toegankelijkheid & klaslokaalergonomie (WCAG 2.1 AA/AAA)
- **Contrast**: standaard licht kleurenpalet ruimschoots boven **WCAG 2.1 AA (≥ 4,5:1)** voor tekst en **≥ 3,0:1** voor UI-componenten; de **Hoog contrast**-modus schakelt naar **WCAG 2.1 AAA (≥ 7,0:1)** — ook in combinatie met de dyslexie-modus.
- **Leesbaarheidswerkbalk**: directe schakelaars voor **tekstgrootte** (`normaal` / `groot` / `extra groot`), **hoog contrast**, **dyslexie-vriendelijke weergave** (zachte crèmekleurige achtergrond, ruimere letter-, woord- en regelafstand, systeem-schreefloos lettertype) en op Niveau 1 een optionele **`nl-NL` voorleesfunctie** (`speechSynthesis` met sierlijke fallback).
- **Universele bediening**: volledige ondersteuning voor muis/pointer, **klik-om-te-plaatsen** (zonder verplicht slepen), volledig toetsenbordgebruik met zichtbare `:focus-visible`-ring, `prefers-reduced-motion`, standaard gedempte audio, volledig-scherm-spelmodus en vloeiende weergave vanaf `1024×600` school-Chromebooks en tablets zonder horizontale scrollbalken.

---

## Mapstructuur

```text
Digcomp3.0/
├── .github/workflows/pages.yml         # Automatische GitHub Pages-publicatie
├── index.html                          # Hoofdportaal (alle 4 MBO-niveaus, zoeken/filteren, voortgang)
├── docenten/
│   └── index.html                      # Docentenportaal (lesmodel, NLQF-matrix, K0022/K0023, LO-browser)
├── shared/
│   ├── css/
│   │   ├── tokens.css                  # Design tokens, WCAG AA/AAA-palet, leesbaarheidsmodi
│   │   ├── base.css                    # Layout, 90-min lesinterface, toegankelijkheid, @media print
│   │   ├── games.css                   # Gedeelde 3-ronden game-HUD, feedback, volledig scherm
│   │   └── engines.css                 # Styling voor de 16 interactieve game-engines
│   └── js/
│       ├── digcomp-data.js             # Geverifieerde DigComp 3.0-data (522 post-errata LOs) + 80-lessen CATALOG
│       ├── core.js                     # AVG-proof localStorage, JSON-backup, badges, verificatiecodes
│       ├── game-shell.js               # 3-ronden HUD, engine-register & toegankelijke interactiehelpers
│       ├── lesson-shell.js             # 90-min 4-fasen lesrenderer, Docentmodus, reflectie & Lesbewijs
│       ├── portal.js                   # Portaal-, niveau- en pijleroverzichten met live filter/zoekfunctie
│       └── engines/                    # 16 actiegerichte game-engines (m01–m16) + capstone-runner.js
├── niveau-1/                           # 5 weken basiscursus (5 lessen × 90 min)
├── niveau-2/                           # 5 pijlers × 5 weken (25 lessen × 90 min)
├── niveau-3/                           # 5 pijlers × 5 weken (25 lessen × 90 min)
├── niveau-4/                           # 5 pijlers × 5 weken (25 lessen × 90 min)
└── tests/
    ├── unit/                           # Node built-in unit tests (test_core.mjs, test_engines.mjs)
    └── e2e/                            # Python 3.12 + Playwright + unittest E2E-testsuite
```

---

## Verificatie & testen

Voor ontwikkelaars en onderwijsontwikkelaars die wijzigingen willen valideren:

- **Unit tests (Node.js ingebouwde testrunner):**
  ```bash
  node --test tests/unit/*.mjs
  ```
- **JavaScript-linting / syntaxiscontrole:**
  ```bash
  eslint shared/js/ niveau-1/ niveau-2/ niveau-3/ niveau-4/
  ```
  *(Alternatief zonder configuratie: `node --check <bestand>.js`.)*
- **End-to-End browsertests (Python 3.12 + Playwright + `unittest`, online én `file://`):**
  ```bash
  python3 -m unittest discover -s tests/e2e -p "test_*.py" -v
  ```
  *(Let op: gebruik altijd `python3 -m unittest` en niet een geïsoleerde pipx-installatie van `pytest`, zodat de juiste Playwright-omgeving wordt geladen.)*

---

## Bronvermelding, licentie & errata (CC BY 4.0)

Deze lessenserie is een **Nederlandse MBO-adaptatie (bewerking)** gebaseerd op het officiële Europese referentiekader:

> **Cosgrove, J. & Cachia, R. (2025).** *DigComp 3.0: European Digital Competence Framework – Fifth Edition.* Publications Office of the European Union, Luxembourg. Rapportnummer **`JRC144121`**, **`doi:10.2760/0001149`**. Gelicentieerd onder **Creative Commons Attribution 4.0 International (CC BY 4.0)**.

- **Verwerkte errata**: Alle officiële **JRC-errata (stand 27 januari 2026)** zijn aantoonbaar verwerkt in de leeruitkomsten en tellingen (waaronder het verwijderen van de dubbele `LO2.5.09`, het hernummeren van `LO2.5.10–21` naar `LO2.5.09–20` tot exact **522 leeruitkomsten**, de tekstcorrecties op `LO2.5.14`, `LO2.6.27`, `LO4.3.18`, `LO4.3.22`, `LO5.2.12` en `LO5.4.13`, en de 49 `AI-Explicit` competentieverklaringen).
- **Geen officiële EU-goedkeuring of beeldmerk**: Conform de licentie- en huisstijlregels voor onafhankelijke bewerkingen gebruikt deze lessenserie **geen EU-vlag, geen EU-embleem en geen EU-logo**.

---

## English Overview

**DigComp 3.0 MBO Lesson Series (Dutch Vocational Education, Levels 1–4)** is a complete, 100% static, offline-first digital competence curriculum built on the European Commission Joint Research Centre's *DigComp 3.0: European Digital Competence Framework – Fifth Edition* (**Cosgrove & Cachia, 2025**, **`JRC144121`**, **`doi:10.2760/0001149`**, **CC BY 4.0**), incorporating the official **JRC errata (as of 27 January 2026)** with zero EU flag, emblem, or logo usage.

- **Scope:** **80 lessons × 90 minutes = 120 teaching hours** across all four Dutch MBO levels:
  - **Level 1 (Entry):** 5-week foundation course (5 lessons × 90 min, `Basic_1 → Basic_2`, optional `nl-NL` read-aloud).
  - **Levels 2, 3 & 4:** 5 weeks × 5 official DigComp 3.0 pillars = 25 lessons each (`Basic_2 → Intermediate_3`, `Intermediate_4 → Advanced_5`, and `Advanced_5 → Advanced_6` with targeted `Highly advanced_7` capstones), featuring bespoke scenarios with zero cloned duplicates across levels.
- **Action-First HTML Games (No Passive Quizzes):** Every 90-minute lesson centers on a 45–50 minute, 3-stage interactive simulation (*Warming-up → Kernmissie → Verdieping*) powered by 16 direct-manipulation vanilla JS engines (`M01–M16`) plus a multi-engine `capstone` runner.
- **Dual-Mode Offline & GitHub Pages Delivery:** Zero CDNs, zero external fonts, zero `fetch()` calls, and zero ES modules — runs identically from GitHub Pages (`https://meuwsene-rocva.github.io/Digcomp3.0/`) or directly over `file://` from an LMS ZIP package.
- **Teacher Hub & Privacy-by-Design:** Includes a dedicated teacher portal (`docenten/index.html`), hidden per-lesson teacher guides (`Docentmodus`, code `docent`), local-only `localStorage` (`digcomp3_mbo_v1_state`) with shared-PC reset and JSON backup, printable `@media print` completion certificates (`DC3-N<1-4>P<0-5>W<1-5>-<4HEX>`), and WCAG 2.1 AA/AAA readability controls.
