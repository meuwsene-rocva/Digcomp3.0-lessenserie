# Test Infrastructure — DigComp 3.0 MBO Lessenserie (Niveaus 1–4)

> **Authoritative Requirements**: `.agents/teamwork/ORIGINAL_REQUEST.md`  
> **Architecture & Public Contracts**: `PROJECT.md`  
> **Owner**: E2E Testing Track (`tests/e2e/**`, `TEST_INFRA.md`, `TEST_READY.md`)

---

## 1. Test Philosophy

1. **Strictly Opaque-Box & Requirement-Driven**:
   - Every E2E test is derived exclusively from `ORIGINAL_REQUEST.md`, the authoritative JRC DigComp 3.0 Fifth Edition (2025) + Errata (27 Jan 2026) specification, Dutch MBO NLQF 1–4 pedagogy, and the public URL/HTML/`window.DigComp` contracts in `PROJECT.md`.
   - Tests MUST NOT rely on private internal implementation functions, CSS class internals, or hardcoded mock outputs. All interactions execute through real headless browser actions (Playwright Chromium), public `data-dc-*` semantic hooks, ARIA roles/labels, visible Dutch UI text, `localStorage` (`digcomp3_mbo_v1_state`), and public `window.DigComp` inspection hooks.
2. **Dual-Mode Classroom Delivery (`http://127.0.0.1:<port>/Digcomp3.0/` AND `file://`)**:
   - Every static site asset MUST work identically when served from a GitHub Pages project subpath (`/Digcomp3.0/`) AND when opened directly from disk via `file://` (LMS ZIP download / USB / school share).
   - Serving under `/Digcomp3.0/` catches accidental root-absolute paths (`/shared/...`), while `file://` catches opaque-origin CORS breakage (`<script type="module">` or runtime `fetch()`).
3. **Zero-CDN & Air-Gapped Firewall Enforcement**:
   - Playwright intercepts every browser request; ANY external network request outside `127.0.0.1`, `localhost`, `file://`, `data:`, `blob:`, or `about:` is an immediate test failure.
4. **Strict Anti-Quiz Authenticity**:
   - *"alle opdrachten praktische html games zijn waarin studenten echt acties moeten uitvoeren"* is verified empirically. Games MUST exhibit stateful direct-manipulation controls across all 16 mechanic families (`M01–M16`) and Week-5 capstones, respond dynamically to real user inputs (mutating live DOM/simulation state), give contextual Dutch diagnostic feedback on mistakes, provide working Undo/Reset, progress through 3 stages (*Basis → Kernmissie → Verdieping*), and award stars & *Lesbewijs* codes. Pure passive A/B/C/D radio/choice trivia skins are rejected.
5. **Honest Assertion Semantics (Zero Silent Skips)**:
   - By default (`DIGCOMP_SITE_ROOT` unset), the harness targets the real repository root (`/home/antigravity/meuwsene-rocva/Digcomp3.0`).
   - Missing HTML pages, missing scripts, missing lessons, or unimplemented features MUST **FAIL with clear, actionable assertion diagnostics** — NEVER `skipTest()` or silently return.
   - To enable empirical self-verification and mutation testing while Implementation Track builds in parallel, the harness supports optional `DIGCOMP_SITE_ROOT` (environment variable) so Reviewers, Challengers, and Forensic Auditors can run the exact unmodified E2E test suite against isolated `mktemp -d` compliant and intentionally mutated synthetic sites without modifying the working tree.

---

## 2. Feature Inventory & Multi-Tier Coverage Map

Derived directly from `ORIGINAL_REQUEST.md` and `PROJECT.md § Feature Inventory` (100% coverage of `F01–F18`):

| ID | Feature | Tier 1 (Happy Path) | Tier 2 (Boundaries & Safety) | Tier 3 (Combinations) | Tier 4 (MBO Workloads) |
|---|---|---|---|---|---|
| F01 | Repo Hygiene & Static Entry | Entry HTML & static structure | No broken relative links across 101 pages | Dual delivery parity | Teacher & offline classroom launch |
| F02 | Dual-Mode (`file://` + `/Digcomp3.0/`) | Subpath `/Digcomp3.0/` + `file://` boot | Zero `<script type="module">`, zero `fetch()` CORS errors, zero external CDN | Full N1–N4 `file://` vs HTTP parity | W12 offline `file://` Chromebook session |
| F03 | DigComp 3.0 Data & Errata (522 LOs) | 5 pillars, 21 competences, 362 CS (49 AI-E), 522 LOs, 7 data errata verified | No duplicate `LO2.5.09`, no `LO2.5.21`, no outdated DigComp 2.2 titles (`Netiquette`) | Lesson LO IDs ⊆ 522 registry + portal competence filter | W10 teacher framework verification |
| F04 | CC BY 4.0 & Zero EU Logo | Colophon credit (`Cosgrove`, `Cachia`, `JRC144121`, `10.2760/0001149`, errata) | Strictly 0 EU flag/emblem/logo across all 101 pages | Consistent across portal, hubs, lessons, print view | W10, W14 governance check |
| F05 | Portal, Level/Pillar Hubs & Filters | 4 MBO cards, 4 level hubs, 15 pillar hubs, search/level/pillar/code/AI/status filters | Empty-search friendly Dutch message + reset button, XSS in search | Multi-lesson completion updates portal/level/pillar progress bars | W03, W10, W14 navigation journeys |
| F06 | Teacher Hub & Per-Lesson `Docentmodus` | `docenten/index.html` + `Docentmodus` unlock (`docent`) showing 90m plan, diff, key, rubric | Hidden by default; wrong code shows gentle hint without locking/crashing | `Docentmodus` + lesson navigation + `@media print` view | W10 full teacher 90-min prep |
| F07 | 90-Min 4-Phase *Blokuur* Shell | 4 phases (`intro`+`instruction`+`game`+`reflection` = 90m, `45 <= game <= 50`), Spiekkaart, reflection, Vorige/Volgende | All 80 lessons sum strictly to 90m; zero placeholder/TBD text; empty reflection guard | Reflection + game completion → *Lesbewijs* | W01–W09 student 90-min lessons |
| F08 | AVG-Proof Persistence, Backup & *Lesbewijs* | `localStorage` (`digcomp3_mbo_v1_state`), badges, JSON export/import, `DC3-N<1-4>P<0-5>W<1-5>-<4HEX>` | Malformed JSON rejected safely; blocked `localStorage` → in-memory fallback + warning; shared-PC reset wipes all | Complete → export JSON → reset → import JSON exact restore | W11 shared PC handoff A→B + restore |
| F09 | WCAG 2.1 AA, Input, Viewports & XSS | Contrast/a11y toolbar, Fullscreen, muted audio, N1 read-aloud, `lang="nl"` | `1024×600`/`768×1024`/`1280×720` zero overflow; keyboard & click-to-place; muted default; missing `speechSynthesis`; XSS payloads neutralised | A11y toolbar + active games + Fullscreen | W12 Chromebook + W13 accessibility student |
| F10 | Shared 3-Stage Game HUD & Registry | Stages 1–3 indicator, score, stars, feedback banner, Hint, Undo, Reset, Fullscreen | Empty submissions, repeated reset/undo stability, non-dead-end recovery | HUD state synced with `Store` & reflection/certificate | W01–W09 multi-stage gameplay |
| F11 | 16 Action Game Engines (`M01–M16`) + Capstone | Live state-mutating browser actions across all 16 mechanics + Week-5 capstones + Anti-Quiz check | Illegal filenames (`/\:*?"<>|`), circular (`#KRINGVERWIJZING!`) & invalid (`#FOUT!`) spreadsheet formulas, empty/oversized inputs | Week-5 capstones chaining multiple distinct engines seamlessly | W01–W09 domain-authentic missions |
| F12 | MBO Niveau 1 (5-Week Basiscursus) | All 5 lessons (`n1-w1..n1-w5`) exist, 90m, Basic LOs, N1 read-aloud control | N1 link/asset integrity, clear Dutch A2/1F content, zero placeholders | N1 hub progress & completion across all 5 weeks | W01 (W1) & W02 (W5 Capstone) |
| F13 | MBO Niveau 2 (5×5 = 25 Lessons) | All 25 lessons (`n2-p1-w1..n2-p5-w5`) exist, 90m, all 21 competences covered | N2 link/asset integrity, zero placeholders | N2 vs N3 vs N4 differentiation (non-cloned) | W03, W04, W05 N2 journeys |
| F14 | MBO Niveau 3 (5×5 = 25 Lessons) | All 25 lessons (`n3-p1-w1..n3-p5-w5`) exist, 90m, all 21 competences covered | N3 link/asset integrity, zero placeholders | N3 vs N2 & N4 distinct titles, scenarios, LO bands, complexity | W06, W07 N3 journeys |
| F15 | MBO Niveau 4 (5×5 = 25 Lessons) | All 25 lessons (`n4-p1-w1..n4-p5-w5`) exist, 90m, all 21 competences + EU AI Act/DPIA/SOC/Green-IT | N4 link/asset integrity, zero placeholders | N4 vs N2 & N3 distinct titles, scenarios, LO bands, complexity | W08, W09 N4 journeys |
| F16 | Transversal AI & Emerging-Tech Coverage | AI-Explicit/AI-Implicit tags across all 5 pillars, prompt lab, deepfake/bias, EU AI Act, AI copyright/labels, AI privacy, AI CO₂ | Prompt PII warning, zero external LLM API calls | Portal AI filter + cross-pillar AI scenarios | W06, W08, W09, W10 |
| F17–F18 | E2E Suite & Final Verification | Clean `unittest` discovery by tier & full suite | Synthetic positive + negative mutation checks during track verification | Sequential Tier 1→2→3→4 runner compatibility | Published via `TEST_READY.md` |

---

## 3. Test Architecture & `tests/e2e/harness.py` Public Contract

### Runtime Stack
- **Python**: pyenv Python 3.12 (`/opt/pyenv/shims/python3`)
- **Browser Automation**: `playwright 1.65.2` with pre-installed browsers at `PLAYWRIGHT_BROWSERS_PATH=/opt/ms-playwright` (**Chromium** primary; Firefox/WebKit optional spot-check)
- **Test Runner**: Built-in **`python3 -m unittest`** (CRITICAL: do **NOT** invoke global pipx `pytest`, which runs in an isolated venv without `playwright`!)
- **Static Verification**: Python stdlib `html.parser`, `pathlib`, `json`, `re`, `urllib.parse`, `http.server`

### Directory Layout (Exclusive E2E Track Ownership)
```text
tests/e2e/
├── __init__.py
├── harness.py                   # Shared server, Playwright lifecycle, diagnostics, spec constants, helpers
├── test_tier1_features.py       # Tier 1: Isolated feature coverage (≥55 tests)
├── test_tier2_boundaries.py     # Tier 2: Boundaries, security/XSS, a11y, viewports, links, offline (≥55 tests)
├── test_tier3_combinations.py   # Tier 3: Pairwise cross-feature combinations & anti-clone checks (≥25 tests)
└── test_tier4_workloads.py      # Tier 4: 14 real-world MBO classroom E2E journeys
```

### Mandatory `tests/e2e/harness.py` Exports (Interface Contract for `E2E-2`, `E2E-3`, `E2E-4`)

1. **Path & Spec Constants**:
   - `REPO_ROOT: Path` — repository root (`/home/antigravity/meuwsene-rocva/Digcomp3.0`)
   - `get_site_root() -> Path` — resolves `Path(os.environ.get("DIGCOMP_SITE_ROOT", REPO_ROOT)).resolve()`
   - `STORAGE_KEY = "digcomp3_mbo_v1_state"`
   - `VERIFICATION_CODE_RE = re.compile(r"^DC3-N[1-4]P[0-5]W[1-5]-[A-F0-9]{4}$")`
   - `ALL_ENGINES: tuple[str, ...]` = `("m01", "m02", "m03", "m04", "m05", "m06", "m07", "m08", "m09", "m10", "m11", "m12", "m13", "m14", "m15", "m16", "capstone")`
   - `ALL_COMPETENCE_CODES: tuple[str, ...]` = all 21 DigComp 3.0 codes (`"1.1"`..`"5.4"`)
   - `PILLARS_NL: dict[int, str]` = official 5 Dutch pillar names from `PROJECT.md`
   - `FORBIDDEN_DIGCOMP_22_TITLES: tuple[str, ...]` = `("Netiquette", "Informatie- en datageletterdheid")` (checked specifically against competence/pillar title fields, never blocking explanatory notes like *"voorheen Netiquette"*)
   - `ERRATA_SPEC: dict` = `{ "pillars": 5, "competences": 21, "competenceStatements": 362, "aiExplicitCS": 49, "learningOutcomes": 522, "aiExplicitLO": 69, "aiImplicitLO": 329, "c25_count": 20, "wording_checks": { "LO2.5.14": ("respectful", "respective"), "LO2.6.27": ("digital identity management and protection", None), "LO4.3.18": ("deceptive design", None), "LO4.3.22": ("deceptive design", None), "LO5.2.12": ("assistive technologies", None), "LO5.4.13": ("problem-solving capabilities", None) } }`
   - `ALL_LESSON_SPECS: list[dict]` — all **80 canonical lessons** with `{ "id", "level", "pillar", "week", "path", "data_path", "expected_engine", "expected_competences" }` matching `PROJECT.md § Interface Contracts #1 & #4`
   - `LESSON_BY_ID: dict[str, dict]` — lookup by canonical lesson ID
   - `ALL_HUB_PATHS: list[str]` — `index.html`, `docenten/index.html`, `niveau-1..4/index.html` (4), `niveau-2..4/pijler-1..5/index.html` (15) → 21 hub/portal pages
   - `ALL_PAGE_PATHS: list[str]` — `ALL_HUB_PATHS` + all 80 lesson `index.html` paths → **101 HTML pages**
   - `ENGINE_REPRESENTATIVE_LESSONS: dict[str, list[str]]` — maps each engine `m01..m16` and `capstone` to representative lesson IDs from `ALL_LESSON_SPECS`
   - `XSS_PAYLOADS: tuple[str, ...]` — `<script>window.__xss=1</script>`, `<img src=x onerror="window.__xss=1">`, `"><svg onload="window.__xss=1">`
   - `PLACEHOLDER_PATTERNS: tuple[re.Pattern, ...]` — rejects `TODO`, `TBD`, `FIXME`, `Lorem ipsum`, `coming soon`, `binnenkort beschikbaar`, `nog in te vullen`, `placeholder`

2. **Dual-Mode Ephemeral Server (`StaticSiteServer`)**:
   - Binds strictly to `("127.0.0.1", 0)` (OS-assigned ephemeral port; never hardcoded ports!).
   - Serves static files from `root_dir` under BOTH:
     - `/Digcomp3.0/<rel_path>` (simulates GitHub Pages project subpath; returns genuine `404` if a page mistakenly references root-absolute `/shared/...` instead of relative `../shared/...`!)
     - `/<rel_path>` (direct root access when requested via `mode="http_root"`)
   - Clean `start()` / `stop()` context manager with daemon thread and socket cleanup.
   - `url_for(rel_path, subpath=True) -> str` and static `file_url_for(root_dir, rel_path) -> str`.

3. **Page Diagnostics (`PageDiagnostics`)**:
   - Attaches to a Playwright `Page` and records:
     - `console_errors: list[str]`
     - `page_errors: list[str]`
     - `failed_requests: list[str]` (request failures + HTTP status ≥ 400)
     - `external_requests: list[str]` (any URL whose scheme/host is NOT `http://127.0.0.1`, `http://localhost`, `file://`, `data:`, `blob:`, `about:`)
   - `assert_clean(test_case, context="", allow_console_warnings=True)`: asserts 0 `console_errors`, 0 `page_errors`, 0 `failed_requests`, 0 `external_requests` with detailed failure printout.

4. **Base Test Class (`E2ETestCase(unittest.TestCase)`)**:
   - Class-scoped `StaticSiteServer` + Playwright Chromium `Browser` (started in `setUpClass`, torn down cleanly in `tearDownClass` even on failure).
   - Method-scoped fresh `BrowserContext` (guaranteed clean `localStorage`, cookies, and state per test; automatically closed in `tearDown`).
   - Core helper methods:
     - `site_root -> Path`
     - `assert_file_exists(rel_path: str) -> Path`
     - `open_page(rel_path: str, *, mode: str = "http_subpath", viewport: tuple[int, int] = (1280, 720), block_storage: bool = False, disable_speech: bool = False, init_script: str | None = None, wait_until: str = "load") -> tuple[Page, PageDiagnostics]`
       *(First asserts `rel_path` exists on disk so missing pages fail immediately with a crystal-clear diagnostic rather than cryptic timeouts; registers `init_script`, `block_storage` override throwing `DOMException("SecurityError")` on `localStorage`, or `disable_speech` setting `speechSynthesis = undefined` before page load.)*
     - `assert_no_horizontal_overflow(page, label="", tolerance_px=2)`
     - `assert_cc_by_4_and_no_eu_logo(page, label="")`
     - `assert_no_xss_executed(page, label="")` (checks `window.__xss === undefined`)
     - `assert_no_placeholder_text(text, label="")`
     - `assert_not_passive_quiz(page, label="")` (verifies `[data-dc-game-root]` contains genuine interactive domain widgets/inputs/controls beyond passive A/B/C/D radio/choice buttons)
     - `unlock_teacher_mode(page, code="docent")` (clicks `[data-dc-action="toggle-teacher-mode"]`, handles dialog or inline code input cleanly, verifies `[data-dc-teacher-guide]` becomes visible)
     - `get_storage_state(page) -> dict | None` (reads and parses `digcomp3_mbo_v1_state`)
     - `set_storage_state(page, state_dict)`
     - `interact_with_game_action(page, engine_id: str) -> dict` (performs genuine opaque-box browser actions appropriate to the rendered UI controls for `engine_id` — typing into search/prompt/formula/text inputs, clicking/selecting/placing/toggling domain controls, submitting/evaluating — and returns before/after DOM/state snapshot proving real state mutation and feedback!)

5. **Static HTML & Contract Analyzers (pure stdlib)**:
   - `inspect_html_file(path: Path, site_root: Path) -> dict` — parses `<html lang>`, `<script>`, `<link>`, `<img>`, `<a>`, `<svg>`, checking:
     - `lang="nl"`
     - zero `<script type="module">`
     - zero external `http://` / `https://` asset URLs in `<script src>`, `<link href>`, `<img src>`
     - zero root-absolute `/...` internal links or asset paths
     - every relative `href`/`src` target exists on disk
     - zero EU emblem/flag image references or suspicious EU-flag SVGs
   - `scan_js_for_disallowed_file_protocol_patterns(js_path: Path) -> list[str]` — checks for unguarded runtime `fetch(` calls or external CDN URLs (`cdn.jsdelivr`, `unpkg.com`, `fonts.googleapis`, `cdnjs.cloudflare`) in JS files.

---

## 4. Real-World Tier 4 Application Scenarios (`test_tier4_workloads.py`)

| ID | Scenario Name | User Persona | End-to-End Multi-Step Flow |
|---|---|---|---|
| **W01** | Niveau 1 Entree — Week 1 Basisles | Entree student (A2/1F) | Portal → Niveau 1 Hub → Week 1 (`n1-w1`) → check 90-min phases & Spiekkaart & N1 read-aloud control → interact with Startdesk Zoek & Sorteer game (real actions, mistake feedback, Undo/Reset, stage completion) → fill reflection → verify *Lesbewijs* + `DC3-N1P0W1-...` code & persistence |
| **W02** | Niveau 1 Entree — Week 5 Capstone & Cursusvoltooiing | Entree student | Complete N1 Week 5 *Eerste Werkdag Rescue* multi-action capstone (`n1-w5`) → navigate back to Niveau 1 Hub & Portal → verify updated progress bar, star display & persistence across reload |
| **W03** | Niveau 2 — Pijler 1 (Informatie) Werkplekreis | MBO-2 student | Portal → Niveau 2 → Pijler 1 Hub → W1 Search Lab (`m01` live search query/filter) → W4 Spreadsheet Grid (`m04` live formula entry & recalculation) → W5 Capstone (`capstone`) → verify Pijler 1 progress/badge updates |
| **W04** | Niveau 2 — Pijler 2 (Communicatie) Samenwerken | MBO-2 student | Niveau 2 → Pijler 2 → W1 Communicator (`m05` channel/recipients/message) → W2 Deel-Rechten (`m06` permission toggles/PII) → W3 Kanban (`m07` card action) → check persistence & zero console/network errors |
| **W05** | Niveau 2 — Pijler 4 (Veiligheid, Welzijn & Green-IT) | MBO-2 student | Niveau 2 → Pijler 4 → W1 Phishing & Security (`m13`) → W3 Dark-Pattern Spotter (`m14`) → W4 Groene ICT (`m15`) → verify stateful meter changes & reflection/Lesbewijs |
| **W06** | Niveau 3 — Factcheck, WCAG Studio & Automatisering | MBO-3 student | Niveau 3 → Pijler 1 W2 Factcheck/Deepfake (`m02`) → Pijler 3 W1 WCAG Studio (`m09`) → Pijler 3 W4 Automatisering (`m12`) → verify distinct advanced complexity vs N2 & full game state mutations |
| **W07** | Niveau 3 — Pijler 5 Helpdesk, Inclusie & Capstone | MBO-3 student | Niveau 3 → Pijler 5 → W1 Helpdesk Diagnostics (`m16`) → W2 Inclusieve Tool-Match (`m16`) → W5 Capstone (`capstone`) → verify Vorige/Volgende navigation, reflection & verification code |
| **W08** | Niveau 4 — AI-Audit, EU AI Act & IP/Workflow | MBO-4 student | Niveau 4 → Pijler 2 W4 EU AI Act & Reputatie (`m08`) → Pijler 3 W3 IP-Compliance (`m11`) → Pijler 3 W4 Human-Oversight Automation (`m12`) → verify N4 register, LO codes, live actions |
| **W09** | Niveau 4 — SOC Incident, Mini-DPIA, Green-IT & W5 Capstone | MBO-4 student | Niveau 4 → Pijler 4 → W1 SOC Incident Desk (`m13`) → W2 Mini-DPIA (`m08`) → W4 Carbon Simulator (`m15`) → W5 Integrale Audit Capstone (`capstone`) → verify certificate & persistence |
| **W10** | Docent 90-Min Lesvoorbereiding & `Docentmodus` | MBO teacher | Open `docenten/index.html` → verify 90-min model, NLQF 1–4 ↔ DigComp 3.0 matrix, K0022/K0023, CC BY 4.0/errata → go to Portal → filter by `AI-Expliciet` & level → open lesson → verify guide hidden by default → unlock `Docentmodus` (`docent`) → inspect timeline, differentiation, solution key, rubric → toggle back off |
| **W11** | Gedeelde Klaslokaal-PC Overdracht (AVG Workflow) | Student A → Student B | Student A completes lesson, enters local name/group, checks *Lesbewijs* (`DC3-...`), exports `.json`, clicks **"Wis voortgang (gedeelde pc)"** → reload → Student B sees 0% progress & zero Student A PII → later Student A imports `.json` backup → exact progress, stars & verification code restored |
| **W12** | Offline `file://` Chromebook Klaslokaal (`1024×600`) | Student on school Chromebook | Open `file://.../index.html` directly at `1024×600` → navigate via relative links to Niveau 2/3/4 hubs & lesson → toggle Fullscreen → perform interactive game actions → verify 0 CORS/console/page errors, 0 external requests, 0 horizontal overflow, muted audio |
| **W13** | Toegankelijke Sessie (Toetsenbord + Hoog Contrast + Incognito) | Student with assistive needs on locked PC | Open lesson with `localStorage` throwing `SecurityError` + `speechSynthesis` absent → verify in-memory fallback + Dutch warning, enable high-contrast & dyslexia spacing, operate game via keyboard/click-to-place, save reflection & render printable *Lesbewijs* |
| **W14** | Cross-Level & Governance Inspectie (N1 → N2 → N3 → N4) | Curriculum coordinator | Walk portal & parallel Pillar 1–5 weeks across N1, N2, N3, N4 → confirm distinct scenarios/LOs/complexity (zero clones), 90-min timing, post-errata LO compliance, CC BY 4.0 attribution, and 0 EU logos everywhere |

---

## 5. Coverage Thresholds & Quality Gates

| Metric | Mandatory Minimum | Verification Method |
|---|---|---|
| Tier 1 (`test_tier1_features.py`) | **≥ 55** isolated happy-path tests (≥5 per feature group) | `python3 -m unittest tests.e2e.test_tier1_features -v` |
| Tier 2 (`test_tier2_boundaries.py`) | **≥ 55** boundary, XSS, a11y, viewport, link & offline tests | `python3 -m unittest tests.e2e.test_tier2_boundaries -v` |
| Tier 3 (`test_tier3_combinations.py`) | **≥ 25** pairwise cross-feature combination & anti-clone tests | `python3 -m unittest tests.e2e.test_tier3_combinations -v` |
| Tier 4 (`test_tier4_workloads.py`) | **≥ 14** end-to-end MBO classroom workloads (`W01–W14`) | `python3 -m unittest tests.e2e.test_tier4_workloads -v` |
| Total E2E Suite (Tiers 1–4) | **≥ 150** real opaque-box E2E tests | `python3 -m unittest discover -s tests/e2e -p "test_*.py" -v` |
| Python Quality | 0 syntax errors (`py_compile`), 0 lint issues (`ruff check tests/e2e`) | Verified independently by Reviewers & Auditor |
| Test Integrity (Anti-Cheat) | 0 `skipTest`, 0 hardcoded pass stubs, proven via isolated `mktemp -d` positive + negative mutation probes | Independently verified by Challengers & Forensic Auditor |
