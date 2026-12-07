# Project: DigComp 3.0 MBO Lessenserie (Niveaus 1–4)

> **Authoritative Requirements**: `/home/antigravity/meuwsene-rocva/Digcomp3.0/.agents/teamwork/ORIGINAL_REQUEST.md`  
> **Framework Authority**: European Commission Joint Research Centre (JRC), *DigComp 3.0: European Digital Competence Framework – Fifth Edition* (Cosgrove & Cachia, 2025, `JRC144121`, `doi:10.2760/0001149`, CC BY 4.0) + Official JRC Errata (stand 27 Jan 2026) + Google Drive `DigComp 3.0 (JRC)/` (`1HyYl34irT8Q9M1IN_1FjSfU-lYPrrNEs`).

---

## Architecture

### Core Architectural Principles
1. **100% Static, Offline-First, Dual-Mode Delivery (`file://` AND GitHub Pages `/Digcomp3.0/`)**:
   - Pure HTML5, CSS3, and vanilla ES2020+ JavaScript loaded strictly via **classic `<script defer src="...">`** (IIFE registering under `window.DigComp`) — **NEVER** `<script type="module">` and **NEVER** runtime `fetch()` of local JSON files (both fail under `file://` opaque-origin CORS when teachers distribute LMS ZIP packages).
   - **Zero external runtime dependencies**: no CDNs, no Google Fonts, no external JS/CSS/images, no live LLM API keys. System font stack + inline SVG icons/illustrations only.
   - **Strictly relative paths** (`./`, `../`, `../../`, `../../../`) across all HTML/CSS/JS so both `https://meuwsene-rocva.github.io/Digcomp3.0/...` and `file:///.../Digcomp3.0/index.html` work identically.
2. **Exact DigComp 3.0 Fidelity (Fifth Edition 2025 + Official Errata 27 Jan 2026)**:
   - **5 Official Competence Areas ("Pijlers")**, **21 Competences (`1.1–5.4`)**, **4 Primary Proficiency Levels** (`Basic`, `Intermediate`, `Advanced`, `Highly advanced`) mapped to 8 sublevels (`1–8`) & 6 CEFR-style bands (`A1–C2`), **362 Competence Statements** (49 `AI-Explicit` per Erratum #2), **522 Post-Errata Learning Outcomes** (deleting duplicate `LO2.5.09` and applying all 7 data errata #5–#11), and **transversal AI competence** across all 21 competences (NOT a 6th AI pillar).
   - **Official Dutch Pillar Names** (never DigComp 2.2 names like *"Netiquette"* or *"Informatie- en datageletterdheid"*):
     1. Pijler 1 (`pijler-1`): *Informatie zoeken, beoordelen en beheren* (`1.1–1.3`)
     2. Pijler 2 (`pijler-2`): *Communicatie en samenwerking* (`2.1–2.6`; `2.5` = *Digitaal gedrag*)
     3. Pijler 3 (`pijler-3`): *Contentcreatie* (`3.1–3.4`; `3.4` = *Computational thinking en programmeren*)
     4. Pijler 4 (`pijler-4`): *Veiligheid, welzijn en verantwoord gebruik* (`4.1–4.4`; `4.3` = *Welzijn ondersteunen*, `4.4` = *Milieueffecten van digitale technologieën*)
     5. Pijler 5 (`pijler-5`): *Probleemidentificatie en -oplossing* (`5.1–5.4`; `5.4` = *Digitale competentiebehoeften herkennen en aanpakken*)
   - **CC BY 4.0 & No-EU-Logo Rule**: Every page footer credits Cosgrove & Cachia (2025, `JRC144121`, `doi:10.2760/0001149`), states this is a Dutch MBO adaptation incorporating official JRC errata (27 Jan 2026), and **NEVER displays any EU flag/emblem/logo**.
3. **Complete 80-Lesson Curriculum (120 Lesuren) Across All 4 MBO Levels**:
   - **MBO Niveau 1 (Entreeopleiding)**: **5-week basiscursus** = **5 lessons × 90 min** (`Basic_1 → Basic_2`, A2/1F Dutch, NT2-friendly scaffolding, DigComp 3.0 Sec 2.4.2 Basic pre-requisites, optional `nl-NL` read-aloud, 1 pillar anchor/week + Week 5 integrated *Eerste Werkdag Rescue* capstone).
   - **MBO Niveau 2 (Basisberoepsopleiding)**: **5 weeks × 5 pillars = 25 lessons × 90 min** (`Basic_2 → Intermediate_3`, 2F/B1 Dutch, standard procedures & checklist scaffolding, Weeks 1–4 covering all 21 competences + Week 5 integrated pillar capstones).
   - **MBO Niveau 3 (Vakopleiding)**: **5 weeks × 5 pillars = 25 lessons × 90 min** (`Intermediate_4 → Advanced_5`, 2F+/B1–B2 Dutch, autonomous practitioner, combining methods, dilemmas/exceptions, coaching peers/clients, Weeks 1–4 + Week 5 capstones).
   - **MBO Niveau 4 (Middenkader / Specialist)**: **5 weeks × 5 pillars = 25 lessons × 90 min** (`Advanced_5 → Advanced_6` + targeted `Highly advanced_7` capstones, 3F/B2 Dutch + realistic English workplace artifacts with Dutch context, auditing, policy/workflow design, EU AI Act prohibited vs high-risk, mini-DPIA, SOC incident response, human-oversight automation, Green-IT business cases, L&D mentoring).
   - **Zero Clones**: Parallel weeks across N2, N3, and N4 MUST feature distinct workplace scenarios, datasets, complexity, cognitive demands, and mechanics — never reskinned duplicates.
4. **Shared-Shell + 16 Action-First Interactive Game Engines (`M01–M16`) + Multi-Engine Capstone Runner**:
   - **Strict Anti-Quiz Rule**: Static multiple-choice quizzes, bare true/false swipes, click-through slides, non-reactive fake inputs, or theme-less arcade reskins are **strictly forbidden**. Every lesson's 45–50 min core assignment is a stateful, direct-manipulation HTML simulation organized into **3 progressive stages** (*Ronde 1: Warming-up / Basis* → *Ronde 2: Kernmissie* [completion threshold] → *Ronde 3: Verdieping / Bonus*) with live domain feedback, Undo/Reset, Fullscreen mode, muted-by-default audio, and full Pointer + Click-to-Place + Keyboard accessibility.
5. **AVG-Proof Persistence & Classroom Readiness**:
   - `try/catch`-wrapped `localStorage` (`digcomp3_mbo_v1_state`) with automatic in-memory fallback; zero external tracking/cookies/PII transmission; prominent **"Wis voortgang (gedeelde pc)"** reset; JSON Export/Import; printable `@media print` *Lesbewijs* & pillar/level certificates with deterministic verification code (`DC3-N<1-4>P<0-5>W<1-5>-<4HEX>`).
   - Collapsible *Docenthandleiding* hidden behind `Docentmodus` toggle (lightweight confirmation/code `docent`) containing minute-by-minute 90-min plan, discussion questions, Ondersteuning/Verdieping differentiation, game solution key, common errors, and formative rubric.
   - XSS-safe rendering everywhere: ALL user-entered text rendered via `textContent` (never raw `innerHTML`).

---

## Feature Inventory

Every feature discovered during Step 0 Survey (`explorer_survey_1`, `spec_miner_survey_2`, `spec_miner_survey_3`) is assigned to a milestone (zero unassigned features):

| # | Feature | Description | Milestone | Source |
|---|---------|-------------|-----------|--------|
| F01 | Repository Hygiene & Deployment Config | `.gitignore` (excluding `.agents/`, test artifacts, `__pycache__/`, `node_modules/`), Dutch/English `README.md`, optional `.github/workflows/pages.yml` for GitHub Pages static deployment. | M1 | survey (explorer_1) |
| F02 | Offline-First Dual-Mode Architecture (`file://` + GitHub Pages) | Pure static HTML5/CSS3/vanilla JS loaded via classic `<script defer>` (IIFE under `window.DigComp`), zero external CDNs, zero `fetch()` / ES modules, strictly relative paths working on both `file://` and `/Digcomp3.0/`. | M1 (enforced M1–M6) | survey (explorer_1, spec_3) |
| F03 | Verified DigComp 3.0 Data Registry & Errata Compliance | `shared/js/digcomp-data.js` built from official JRC JSON-LD with all 12 errata (27 Jan 2026) applied: 5 renamed pillars, 21 competences, 4/8 proficiency levels, 522 post-errata LOs (deleting duplicate `LO2.5.09`, keeping `LO2.5.08`, renumbering `LO2.5.10–21` → `LO2.5.09–20`, applying wording fixes to `LO2.5.14[orig 15]`, `LO2.6.27`, `LO4.3.18/22`, `LO5.2.12`, `LO5.4.13`), 49 AI-explicit CS note, glossary subset, and Dutch titles. | M1 | survey (spec_2, spec_3) |
| F04 | CC BY 4.0 Attribution & No-EU-Logo Compliance | Standard footer/colophon crediting Cosgrove & Cachia (2025, `JRC144121`, `doi:10.2760/0001149`), disclosing Dutch MBO adaptation + 27 Jan 2026 errata, with strictly zero EU flag/emblem/logo. | M1 | survey (spec_2, spec_3) |
| F05 | Multi-Level Portal, Hubs & Curriculum Filter/Search | `index.html` (4 MBO level cards, global progress, instant filter/search by Level, Pillar, DigComp 3.0 code `1.1–5.4`, AI-Explicit tag, Status), level hubs (`niveau-1..4/index.html`), and pillar hubs (`niveau-2..4/pijler-1..5/index.html`). | M1 | survey (explorer_1, spec_3) |
| F06 | Teacher Hub (`docenten/index.html`) & Per-Lesson `Docentmodus` | Central teacher portal (90-min model, NLQF 1–4 ↔ DigComp 3.0 matrix, K0022/K0023 & Loopbaan/Burgerschap links, errata/CC BY 4.0 docs) + per-lesson collapsible *Docenthandleiding* behind `Docentmodus` toggle (`docent` code/confirm) with minute-by-minute plan, discussion prompts, differentiation, solution key, common errors, and formative rubric. | M1 (hub/shell), M3–M5 (80 guides) | survey (spec_3) |
| F07 | 90-Minute MBO *Blokuur* Lesson Shell | `shared/js/lesson-shell.js` rendering standardized 4-phase lessons summing strictly to 90 min (10–15m Intro/Beroepshaakje, 15m Kerninstructie + collapsible *Spiekkaart*, 45–50m 3-stage HTML Game, 10–15m Nabespreking + 3-point reflection), breadcrumbs, LO detail popovers, and Vorige/Volgende week navigation. | M1 | survey (spec_3) |
| F08 | AVG-Proof Progress, Badges, JSON Backup & Printable *Lesbewijs* | `shared/js/core.js`: `try/catch`-wrapped `localStorage` (`digcomp3_mbo_v1_state`) with in-memory fallback, **"Wis voortgang (gedeelde pc)"** reset, validated JSON export/import, pillar badges, level certificates, and `@media print` *Lesbewijs* with deterministic checksum (`DC3-N<1-4>P<0-5>W<1-5>-<4HEX>`). | M1 | survey (explorer_1, spec_3) |
| F09 | WCAG 2.1 AA, Universal Input & Classroom Accessibility | Responsive `1024×600` Chromebook + tablet layout, WCAG 2.1 AA contrast (≥ 4.5:1), Fullscreen game mode, muted-by-default audio toggle, Pointer + Click-to-Place + Keyboard parity for all drag/drop, readability toolbar (font size, high contrast, dyslexia spacing), optional `nl-NL` `speechSynthesis` for N1 (graceful fallback), XSS-safe `textContent` rendering. | M1 (CSS/toolbar), M2 (engines) | survey (explorer_1, spec_3) |
| F10 | Shared 3-Stage Game HUD & Engine Registry | `shared/js/game-shell.js`: `window.DigComp.GameShell` + `Engines.register()`, 3 progressive stages (Warming-up → Kernmissie → Verdieping), 0–3 stars, level-calibrated hints, diagnostic feedback banner, Undo/Reset, completion emission. | M1 | survey (explorer_1, spec_3) |
| F11 | 16 Action-Based HTML Game Engines (`M01–M16`) + Capstone Runner | All 16 stateful direct-manipulation HTML simulation engines (`m01-search-lab` through `m16-helpdesk-assistive`) + `capstone-runner.js` chaining multi-engine Week-5 capstones; strict anti-quiz enforcement and unit test coverage (`tests/unit/test_engines.mjs`). | M2 | survey (spec_2, spec_3) |
| F12 | MBO Niveau 1 — 5-Week Basiscursus (5 Lessons × 90 min) | `niveau-1/week-1/` .. `week-5/`: 5 complete 90-min lessons (`Basic_1 → Basic_2`, A2/1F Dutch, Sec 2.4.2 Basic pre-requisites, 1 pillar anchor/week + Week 5 *Eerste Werkdag Rescue* multi-action capstone). | M3 | survey (spec_2, spec_3) |
| F13 | MBO Niveau 2 — 5 Weeks × 5 Pillars (25 Lessons × 90 min) | `niveau-2/pijler-1/week-1/` .. `pijler-5/week-5/`: 25 complete 90-min lessons (`Basic_2 → Intermediate_3`, 2F/B1 Dutch, standard-procedure scaffolding, all 21 competences + 5 Week-5 pillar capstones). | M3 | survey (spec_2, spec_3) |
| F14 | MBO Niveau 3 — 5 Weeks × 5 Pillars (25 Lessons × 90 min) | `niveau-3/pijler-1/week-1/` .. `pijler-5/week-5/`: 25 complete 90-min lessons (`Intermediate_4 → Advanced_5`, 2F+/B1–B2 Dutch, autonomous practitioner, exceptions/dilemmas, peer instruction, all 21 competences + 5 capstones, zero clones of N2/N4). | M4 | survey (spec_2, spec_3) |
| F15 | MBO Niveau 4 — 5 Weeks × 5 Pillars (25 Lessons × 90 min) | `niveau-4/pijler-1/week-1/` .. `pijler-5/week-5/`: 25 complete 90-min lessons (`Advanced_5 → Advanced_6` + targeted `Highly advanced_7` capstones, 3F/B2 Dutch + authentic English artifacts, EU AI Act, mini-DPIA, SOC incident response, human-oversight automation, Green-IT business cases, L&D mentoring, all 21 competences + 5 capstones, zero clones of N2/N3). | M5 | survey (spec_2, spec_3) |
| F16 | Transversal DigComp 3.0 AI & Emerging-Tech Priority Coverage | Embeds AI literacy across all 5 pillars & 21 competences (prompt refinement, plausible-but-wrong AI checks, deepfake spotting, pre-/de-bunking, AI copyright & mandatory AI labelling, AI training-data privacy, EU AI Act prohibited vs high-risk, deceptive design/dark patterns, right to disconnect, digital/AI carbon footprint & circular economy, computational thinking & human-oversight automation, assistive technologies). | M1, M2, M3, M4, M5 | survey (spec_2, spec_3) |
| F17 | Opaque-Box E2E Test Infrastructure & Tiers 1–4 Suite | `TEST_INFRA.md`, Python 3.12 + Playwright (`chromium-1255`) + `unittest` test suite under `tests/e2e/` verifying both HTTP (`/Digcomp3.0/` subpath) and `file://` execution across Tiers 1–4, publishing `TEST_READY.md`. | E2E Track | survey (explorer_1, spec_3) |
| F18 | Final E2E 100% Pass & Tier 5 Adversarial Coverage Hardening | Phase 1: pass 100% of E2E Tiers 1–4 sequentially (fixing any integration/content/engine defects). Phase 2: white-box Challenger-initiated Tier-5 adversarial hardening until zero gaps remain + whole-project Forensic Audit. | M6 | survey (explorer_1, spec_3) |

**Cross-check verified:** All 18 features (`F01–F18`) have explicit Milestone assignments (0 unassigned).

---

## Milestones

| # | Name | Scope | Exclusive File Ownership | Dependencies | Status | Sub-Orch Conv ID |
|---|------|-------|--------------------------|--------------|--------|------------------|
| **M1** | `platform-core` | Repo setup (`.gitignore`, `README.md`, `pages.yml`), CSS design system (`tokens/base/games.css`), verified post-errata DigComp 3.0 data & 80-lesson `CATALOG` (`digcomp-data.js`), AVG-proof state/certificates (`core.js`), 90-min `lesson-shell.js`, 3-stage `game-shell.js`, `portal.js`, `index.html`, `docenten/index.html`, level & pillar hub `index.html` pages, unit tests (`tests/unit/test_core.mjs`). | `.gitignore`, `README.md`, `.github/**`, `index.html`, `docenten/**`, `shared/css/{tokens,base,games}.css`, `shared/js/{digcomp-data,core,lesson-shell,game-shell,portal}.js`, `niveau-{1..4}/index.html`, `niveau-{2..4}/pijler-{1..5}/index.html`, `tests/unit/test_core.mjs` | none | IN_PROGRESS | 4f6695942c3adbb6b43f1317db802c08 |
| **M2** | `game-engines` | All 16 genuine direct-manipulation HTML game engines (`M01–M16`) under `shared/js/engines/`, multi-engine `capstone-runner.js`, `shared/css/engines.css`, and unit/logic tests (`tests/unit/test_engines.mjs`). | `shared/css/engines.css`, `shared/js/engines/*.js`, `tests/unit/test_engines.mjs` | M1 | PLANNED | — |
| **M3** | `curriculum-n1-n2` | Complete MBO Niveau 1 (5 lessons: `niveau-1/week-1..5/`) + complete MBO Niveau 2 (25 lessons: `niveau-2/pijler-1..5/week-1..5/`). Total: 30 complete 90-min lessons + bespoke practical HTML games + Docenthandleidingen. | `niveau-1/week-{1..5}/**`, `niveau-2/pijler-{1..5}/week-{1..5}/**` | M1, M2 | PLANNED | — |
| **M4** | `curriculum-n3` | Complete MBO Niveau 3 (25 lessons: `niveau-3/pijler-1..5/week-1..5/`). 25 complete 90-min lessons + bespoke practical HTML games + Docenthandleidingen, genuinely differentiated from N2 & N4. | `niveau-3/pijler-{1..5}/week-{1..5}/**` | M1, M2 | PLANNED | — |
| **M5** | `curriculum-n4` | Complete MBO Niveau 4 (25 lessons: `niveau-4/pijler-1..5/week-1..5/`). 25 complete 90-min lessons + bespoke practical HTML games + Docenthandleidingen, genuinely differentiated from N2 & N3. | `niveau-4/pijler-{1..5}/week-{1..5}/**` | M1, M2 | PLANNED | — |
| **E2E** | `e2e-testing-track` | Parallel opaque-box E2E Testing Track: `TEST_INFRA.md`, Playwright + `unittest` E2E test harness & Tiers 1–4 test cases under `tests/e2e/`, publishing `TEST_READY.md` upon completion. | `TEST_INFRA.md`, `TEST_READY.md`, `tests/e2e/**` | none (parallel with M1–M5) | IN_PROGRESS | e33c84cb588e102a352e6967f29f81ee |
| **M6** | `final-milestone` | Phase 1: poll `TEST_READY.md`, run & pass 100% of E2E Tiers 1→2→3→4 sequentially (fixing any defects across platform/engines/lessons). Phase 2: Tier-5 white-box adversarial coverage hardening (Challenger-first loop) + whole-project Forensic Audit. | All project files (after M1–M5 & E2E complete) + `tests/e2e/tier5/**` | M1, M2, M3, M4, M5, E2E (`TEST_READY.md`) | PLANNED | — |

---

## Interface Contracts

### 1. URL & Directory Routing Contract (Strictly Relative Paths)
- Portal home: `index.html` (`data-dc-page="portal"`)
- Teacher portal: `docenten/index.html` (`data-dc-page="teacher-hub"`)
- MBO Niveau 1 hub: `niveau-1/index.html` (`data-dc-page="level-hub"`, `data-dc-level="1"`)
- MBO Niveau 1 lessons (5): `niveau-1/week-<1..5>/index.html` (`data-dc-lesson-id="n1-w<1..5>"`) + `./lesson-data.js`
- MBO Niveaus 2–4 level hubs: `niveau-<2..4>/index.html` (`data-dc-page="level-hub"`, `data-dc-level="<2..4>"`)
- MBO Niveaus 2–4 pillar hubs (15): `niveau-<2..4>/pijler-<1..5>/index.html` (`data-dc-page="pillar-hub"`, `data-dc-level="<2..4>"`, `data-dc-pillar="<1..5>"`)
- MBO Niveaus 2–4 lessons (75): `niveau-<2..4>/pijler-<1..5>/week-<1..5>/index.html` (`data-dc-lesson-id="n<2..4>-p<1..5>-w<1..5>"`) + `./lesson-data.js`
- **Canonical Lesson IDs (80 total)**:
  - Niveau 1: `n1-w1` .. `n1-w5` (5 IDs)
  - Niveau 2: `n2-p1-w1` .. `n2-p5-w5` (25 IDs)
  - Niveau 3: `n3-p1-w1` .. `n3-p5-w5` (25 IDs)
  - Niveau 4: `n4-p1-w1` .. `n4-p5-w5` (25 IDs)

### 2. Stable HTML & Accessibility Hooks Contract (for Portal, Lessons, Games & E2E Tests)
Every rendered page MUST expose consistent semantic landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`), `lang="nl"`, CC BY 4.0 colophon (`data-dc-colophon="cc-by-4.0"`, zero EU logo), and stable `data-dc-*` attributes:
- **Portal (`index.html`)**:
  - Level cards: `[data-dc-level-card="1|2|3|4"]` linking via relative `href` to `niveau-<1..4>/index.html`
  - Search/filter controls: `[data-dc-filter="search"]`, `[data-dc-filter="level"]`, `[data-dc-filter="pillar"]`, `[data-dc-filter="competence"]`, `[data-dc-filter="ai"]`, `[data-dc-filter="status"]`, `[data-dc-action="reset-filters"]`
  - Progress controls: `[data-dc-action="export-progress"]`, `[data-dc-action="import-progress"]`, `[data-dc-action="reset-progress"]` (*Wis voortgang*)
- **Lesson Page (`niveau-.../week-X/index.html`)**:
  - `body[data-dc-page="lesson"][data-dc-lesson-id="<id>"][data-dc-root="<relpath>"]`
  - Breadcrumb nav: `[data-dc-breadcrumb]`
  - 4 timed phases summing strictly to 90 min: `[data-dc-phase="intro"][data-dc-minutes]`, `[data-dc-phase="instruction"][data-dc-minutes]`, `[data-dc-phase="game"][data-dc-minutes]`, `[data-dc-phase="reflection"][data-dc-minutes]`
  - DigComp 3.0 LO badges: `[data-dc-lo-id="LOx.y.nn"]`
  - Collapsible *Spiekkaart*: `[data-dc-spiekkaart]`
  - Game host container: `[data-dc-game-root][data-dc-engine="<engineId>"]`
  - Game HUD controls: `[data-dc-stage-indicator]` (1–3), `[data-dc-score]`, `[data-dc-stars]`, `[data-dc-feedback]`, `[data-dc-action="hint"]`, `[data-dc-action="undo"]`, `[data-dc-action="reset-stage"]`, `[data-dc-action="fullscreen"]`, `[data-dc-action="toggle-audio"]` (default `aria-pressed="false"` = muted)
  - Accessibility toolbar: `[data-dc-a11y="font-size"]`, `[data-dc-a11y="high-contrast"]`, `[data-dc-a11y="dyslexia"]`, and on Niveau 1 `[data-dc-a11y="read-aloud"]`
  - Reflection & Completion proof: `[data-dc-reflection-form]`, `[data-dc-certificate]`, `[data-dc-verification-code]` (matches `/^DC3-N[1-4]P[0-5]W[1-5]-[A-F0-9]{4}$/`), `[data-dc-action="print-certificate"]`
  - Teacher mode: `[data-dc-action="toggle-teacher-mode"]`, teacher guide container `[data-dc-teacher-guide]` (hidden by default; unlocked via gentle confirm or code `docent`)

### 3. `window.DigComp` Public JS API Contract (`shared/js/`)
All scripts use classic IIFE attaching to `window.DigComp = window.DigComp || {}`:
- **`window.DigComp.DIGCOMP_3_0`** (`digcomp-data.js`):
  - `version`: `"3.0 (Fifth Edition 2025 + Errata 2026-01-27)"`
  - `pillars`: array of 5 objects `{ id: 1..5, slug: "pijler-1..5", titleNl, titleEn, descriptorEn, competences: [...] }`
  - `competences`: map `"1.1"`..`"5.4"` → `{ id, pillarId, titleNl, titleEn, descriptorEn }`
  - `learningOutcomes`: map of **exactly 522** canonical post-errata LO IDs → `{ id, competenceId, level, ksa, aiLabel, text }` (duplicate raw `LO2.5.09` deleted; `LO2.5.08` preserved; raw `LO2.5.10–21` canonically shifted to `LO2.5.09–20`; errata wording applied to `LO2.5.14`, `LO2.6.27`, `LO4.3.18`, `LO4.3.22`, `LO5.2.12`, `LO5.4.13`)
  - `stats`: `{ pillars: 5, competences: 21, competenceStatements: 362, aiExplicitCS: 49, learningOutcomes: 522, aiExplicitLO: 69, aiImplicitLO: 329 }`
- **`window.DigComp.CATALOG`** (`digcomp-data.js`):
  - Ordered array of all **80 lesson descriptors**: `{ id, level, pillar, week, path, title, subtitle, competences, loIds, aiFocus, engine, durationMinutes: 90, summary }`
- **`window.DigComp.Store`** (`core.js`):
  - Storage key: `"digcomp3_mbo_v1_state"`, wrapped in `try/catch` with automatic in-memory fallback (`isFallbackMemory()`).
  - Methods: `load()`, `save()`, `getLessonProgress(id)`, `updateLessonProgress(id, patch)`, `completeStage(id, stageIndex, score, maxScore)`, `completeLesson(id, { stars, score, completedStages })`, `saveReflection(id, reflectionObj)`, `setStudentProfile({ name, group })`, `getStudentProfile()`, `exportJSON()`, `importJSON(jsonStr)` (validates schema, throws/returns `{ ok: false, error }` without corrupting existing state on invalid JSON), `resetAll()`, `computeVerificationCode(lessonId, stars, completedAt)` → `"DC3-N<L>P<P>W<W>-<4HEX>"`, `getBadges()`, `getOverallStats()`.
- **`window.DigComp.Engines`** (`game-shell.js`):
  - `register(engineId, factoryFn)` where `engineId` ∈ `{ "m01", "m02", "m03", "m04", "m05", "m06", "m07", "m08", "m09", "m10", "m11", "m12", "m13", "m14", "m15", "m16", "capstone" }`.
  - `factoryFn(containerEl, stageConfig, api)` returns `{ destroy?(), reset(), undo?(), getState() }`.
  - `api` provided by `GameShell` to every engine:
    - `api.setFeedback(type, message, detail?)` (`type`: `'info' | 'success' | 'warning' | 'error'`)
    - `api.setProgress(completedUnits, totalUnits)`
    - `api.completeStage({ score, maxScore, summary, mistakes })`
    - `api.recordMistake(reason)`
    - `api.pushUndo(snapshotFn)`
    - `api.el(tag, attrs, children)` (XSS-safe DOM element factory using `textContent`)
    - `api.announce(text)` (ARIA `aria-live="polite"` helper)
    - `api.level` (`1 | 2 | 3 | 4` for level-calibrated hints & scaffolding)
- **`window.DigComp.LessonShell`** (`lesson-shell.js`):
  - `init(lessonData)` (invoked by each week's `lesson-data.js` via `window.DigComp.registerLesson(lessonData)` or on `DOMContentLoaded`).
- **`window.DIGCOMP_LESSON_DATA` Schema** (per-lesson `lesson-data.js`):
  ```js
  window.DigComp.registerLesson({
    id: "n2-p1-w1",            // Matches CATALOG id
    level: 2,                  // 1 | 2 | 3 | 4
    pillar: 1,                 // 0 (N1 basiscursus anchor in pillarAnchor) or 1..5
    pillarAnchor: 1,           // 1..5 (always set, including for N1)
    week: 1,                   // 1..5
    title: "Zoekbalk-Trainer",
    subtitle: "Slim zoeken en filteren op de werkvloer",
    durationMinutes: 90,
    competences: ["1.1"],
    loIds: ["LO1.1.10", "LO1.1.11", "LO1.1.12"], // ALL must exist in DIGCOMP_3_0.learningOutcomes (522)
    ksaTags: ["Kennis", "Vaardigheid", "Houding"],
    aiFocus: "AI-Impliciet",   // "AI-Expliciet" | "AI-Impliciet" | "Basis"
    mboLinks: ["K0022", "Loopbaan & Burgerschap"],
    phases: {
      intro: { minutes: 10, hookTitle: "...", hookScenario: "...", starterQuestions: ["...", "..."], learningGoals: ["Ik kan ..."] },
      instruction: { minutes: 15, demoTip: "...", cheatSheet: [{ title: "...", points: ["..."] }] },
      game: { minutes: 50, engine: "m01", title: "...", introText: "...", stages: [ /* exactly 3 stages: Basis, Kernmissie, Verdieping */ ] },
      reflection: { minutes: 15, prompts: ["Wat lukte goed?", "Welke fout leerde je van?", "Hoe pas je dit toe op stage/werk?"], plenaryQuestions: ["...", "..."] }
    },
    teacherGuide: {
      timeline: [{ minutes: "0-10", activity: "...", teacherRole: "..." }],
      preparation: ["Alleen browser nodig; werkt offline zonder accounts."],
      discussionPrompts: ["..."],
      differentiation: { support: "...", challenge: "..." },
      solutionKey: ["Ronde 1: ...", "Ronde 2: ...", "Ronde 3: ..."],
      commonMistakes: ["..."],
      rubric: { beginner: "...", developing: "...", proficient: "..." }
    }
  });
  ```
  *(Phase minutes MUST strictly satisfy `intro + instruction + game + reflection === 90` and `45 <= game <= 50`.)*

### 4. Engine ↔ Curriculum Mapping (80 Lessons Complete Matrix)
- **MBO Niveau 1 (5 lessons — Basiscursus, `Basic_1 → Basic_2`)**:
  - `n1-w1` (P1): `m03` + `m01` via `capstone` (*Startdesk: Zoek & Sorteer*)
  - `n1-w2` (P2): `m05` + `m08` via `capstone` (*Stage-Telefoon & Mailcoach*)
  - `n1-w3` (P3): `m09` + `m12` via `capstone` (*Werkvloer-Poster Studio & AI-Check*)
  - `n1-w4` (P4): `m13` + `m14` via `capstone` (*Veilige Smartphone Simulator*)
  - `n1-w5` (P5 + Capstone P1–P4): `capstone` (`m16`, `m01`, `m05`, `m13`) (*Eerste Werkdag Rescue*)
- **MBO Niveau 2, 3, 4 (25 lessons each = 75 lessons; Week 5 of every pillar uses `capstone`)**:
  - **Pijler 1**: W1 `m01` (Zoeken/AI-zoektools), W2 `m02` (Factcheck/Deepfakes/AI-audit), W3 `m03` (Bestanden/Cloud/Governance), W4 `m04` (Spreadsheets/Data/KPI), W5 `capstone` (`m01`+`m02`+`m04`+`m03`)
  - **Pijler 2**: W1 `m05` (Communicator/Prompts/Digitaal gedrag `2.1+2.5`), W2 `m06` (Deelrechten/AVG/Misinformatie `2.2`), W3 `m07` (Kanban/Versiebeheer/Mens-AI `2.4`), W4 `m08` (Burgerportaal/Identiteit/EU AI Act `2.3+2.6`), W5 `capstone` (`m05`+`m06`+`m07`+`m08`)
  - **Pijler 3**: W1 `m09` (Content/WCAG/AI `3.1`), W2 `m10`+`m04` (`m10` AI Prompt & Content Integratie / Data-storytelling `3.2`), W3 `m11` (Copyright/Licenties/AI-labels `3.3`), W4 `m12` (Computational thinking/Algoritmes/Automatisering `3.4`), W5 `capstone` (`m09`+`m11`+`m12`+`m10`)
  - **Pijler 4**: W1 `m13` (Phishing/Security/SOC `4.1`), W2 `m06` / `m08` (N2 `m06` Privacy-instellingen & AVG-redactie; N3 `m08` AVG-Werkvloer Inspector; N4 `m08` mini-DPIA & AVG-Adviseur `4.2`), W3 `m14` (Welzijn/Dark patterns/Cyberpesten `4.3`), W4 `m15` (Green-IT/CO₂/Circulair `4.4`), W5 `capstone` (`m13`+`m06`+`m14`+`m15`)
  - **Pijler 5**: W1 `m16` (Technische storingen/Helpdesk/Root-cause `5.1`), W2 `m16` (Werkplek-op-maat/Assistentie/Toegankelijkheid `5.2`), W3 `m12` / `m10` (N2 `m12` Slimme Werkplek-Verbeteraar; N3 `m10` Innovatie-Sprint & AI-afweging; N4 `m12` Human-Centric Procesverbetering `5.3`), W4 `m16` (DigComp-Kompas/Leercoach/L&D-Coördinator `5.4`), W5 `capstone` (`m16`+`m12`+`m10`)
  *(All 16 engines `m01`–`m16` plus `capstone` are actively exercised across the 80 lessons!)*

---

## Code Layout

```text
Digcomp3.0/
├── .gitignore
├── .github/workflows/pages.yml
├── PROJECT.md                          # Living project scope & contracts (Orchestrator-owned)
├── TEST_INFRA.md                       # E2E test infrastructure index (E2E Track-owned)
├── TEST_READY.md                       # E2E completion signal (E2E Track-owned)
├── README.md
├── index.html                          # Hoofdportaal (alle 4 MBO-niveaus, filter, voortgang)
├── docenten/
│   └── index.html                      # Docentenhandleiding, 90-min model, DigComp 3.0 matrix
├── shared/
│   ├── css/
│   │   ├── tokens.css                  # Design tokens, WCAG AA palette, system fonts
│   │   ├── base.css                    # Layout, 90-min lesson UI, accessibility, @media print
│   │   ├── games.css                   # Shared game HUD, 3-stage bar, feedback, fullscreen
│   │   └── engines.css                 # Styling for all 16 interactive game engines (M2)
│   └── js/
│       ├── digcomp-data.js             # Verified DigComp 3.0 (522 post-errata LOs) + 80-lesson CATALOG
│       ├── core.js                     # Safe localStorage, JSON backup, badges, verification codes
│       ├── game-shell.js               # 3-stage HUD, engine registry, a11y/input/XSS-safe helpers
│       ├── lesson-shell.js             # 90-min 4-phase renderer, Docentmodus, reflection, certificate
│       ├── portal.js                   # Portal, level/pillar hub rendering & search/filter
│       └── engines/                    # 16 action-based engines + capstone runner (M2)
│           ├── m01-search-lab.js
│           ├── m02-factcheck-inspector.js
│           ├── m03-file-explorer.js
│           ├── m04-spreadsheet-grid.js
│           ├── m05-communicator.js
│           ├── m06-permissions-matrix.js
│           ├── m07-kanban-collab.js
│           ├── m08-privacy-portal.js
│           ├── m09-wcag-studio.js
│           ├── m10-ai-prompt-lab.js
│           ├── m11-license-builder.js
│           ├── m12-algorithm-sandbox.js
│           ├── m13-security-soc.js
│           ├── m14-wellbeing-darkpatterns.js
│           ├── m15-green-it-optimizer.js
│           ├── m16-helpdesk-assistive.js
│           └── capstone-runner.js
├── niveau-1/
│   ├── index.html                      # Niveau 1 overzicht (M1)
│   └── week-{1..5}/                    # 5 lessen (M3): elk index.html + lesson-data.js
├── niveau-2/
│   ├── index.html                      # Niveau 2 overzicht (M1)
│   └── pijler-{1..5}/
│       ├── index.html                  # Pijleroverzicht (M1)
│       └── week-{1..5}/                # 25 lessen (M3): elk index.html + lesson-data.js
├── niveau-3/
│   ├── index.html                      # Niveau 3 overzicht (M1)
│   └── pijler-{1..5}/
│       ├── index.html                  # Pijleroverzicht (M1)
│       └── week-{1..5}/                # 25 lessen (M4): elk index.html + lesson-data.js
├── niveau-4/
│   ├── index.html                      # Niveau 4 overzicht (M1)
│   └── pijler-{1..5}/
│       ├── index.html                  # Pijleroverzicht (M1)
│       └── week-{1..5}/                # 25 lessen (M5): elk index.html + lesson-data.js
└── tests/
    ├── unit/                           # Node built-in `node --test` unit tests (M1, M2)
    │   ├── test_core.mjs
    │   └── test_engines.mjs
    └── e2e/                            # Python 3.12 + Playwright + unittest E2E suite (E2E Track)
        ├── harness.py
        ├── test_tier1_features.py
        ├── test_tier2_boundaries.py
        ├── test_tier3_combinations.py
        ├── test_tier4_workloads.py
        └── tier5/                      # White-box adversarial hardening tests (M6 Phase 2)
```

---

## Verification Commands
- **Unit tests (Node built-in)**: `node --test tests/unit/*.mjs`
- **JS syntax / lint**: `eslint shared/js/ niveau-1/ niveau-2/ niveau-3/ niveau-4/` (with flat config if added in M1, or `node --check`)
- **E2E tests (Python 3.12 + pre-installed Playwright 1.65.2 + `/opt/ms-playwright`)**: `python3 -m unittest discover -s tests/e2e -p "test_*.py" -v` *(Note: do NOT invoke global pipx `pytest`, which cannot import pyenv `playwright`.)*
