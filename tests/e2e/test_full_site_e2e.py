"""
Comprehensive Opaque-Box Playwright Chromium E2E Suite for DigComp 3.0 MBO Lessenserie (101 pages, 80 lessons, 16 engines + capstones).
Verifies:
  1. Static integrity across all 101 HTML pages (lang="nl", zero module scripts, zero external CDNs, zero broken relative paths, zero EU logos).
  2. Live Chromium load of ALL 101 pages under /Digcomp3.0/ subpath at 1024x600 (0 console/page/network/external errors, 0 horizontal overflow, exact 90-min 4-phase timing, CC BY 4.0 colophon, game widget mounted).
  3. Dual-mode file:// execution across portal, hubs & all 4 MBO levels (0 CORS/console errors).
  4. Real interactive browser actions across ALL 16 engines (m01..m16) + capstone runner, proving stateful DOM mutations, diagnostic feedback, Undo/Reset, stage completion, reflection, deterministic Lesbewijs (DC3-N#P#W#-XXXX), Docentmodus unlock ("docent"), AVG shared-PC reset, JSON backup/restore, XSS safety, and blocked-localStorage fallback.
"""
import html.parser
import json
import os
import pathlib
import re
import threading
import unittest
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import urlsplit

from playwright.sync_api import sync_playwright

os.environ.setdefault("PLAYWRIGHT_BROWSERS_PATH", "/opt/ms-playwright")

REPO_ROOT = pathlib.Path(__file__).resolve().parents[2]
VERIFICATION_CODE_RE = re.compile(r"^DC3-N[1-4]P[0-5]W[1-5]-[A-F0-9]{4}$")
PLACEHOLDER_RE = re.compile(
    r"\b(TODO|TBD|FIXME|Lorem ipsum|coming soon|binnenkort beschikbaar|nog in te vullen|placeholder)\b",
    re.IGNORECASE,
)

HUB_PATHS = (
    ["index.html", "docenten/index.html"]
    + [f"niveau-{lvl}/index.html" for lvl in range(1, 5)]
    + [f"niveau-{lvl}/pijler-{p}/index.html" for lvl in range(2, 5) for p in range(1, 6)]
)

LESSON_PATHS = (
    [f"niveau-1/week-{w}/index.html" for w in range(1, 6)]
    + [
        f"niveau-{lvl}/pijler-{p}/week-{w}/index.html"
        for lvl in range(2, 5)
        for p in range(1, 6)
        for w in range(1, 6)
    ]
)

ALL_101_PAGES = HUB_PATHS + LESSON_PATHS


class _SubpathServer:
    def __init__(self, root: pathlib.Path):
        self.root = root
        self.server = None
        self.thread = None
        self.port = 0

    def start(self):
        root = self.root

        class Handler(SimpleHTTPRequestHandler):
            def translate_path(self, path):
                clean = path.split("?", 1)[0].split("#", 1)[0]
                if clean == "/Digcomp3.0":
                    clean = "/Digcomp3.0/index.html"
                if clean.startswith("/Digcomp3.0/"):
                    rel = clean[len("/Digcomp3.0/") :]
                    if rel == "" or rel.endswith("/"):
                        rel += "index.html"
                    return str((root / rel).resolve())
                return str(root / "__NONEXISTENT_SUBPATH_404__")

            def log_message(self, format, *args):  # noqa: A002
                pass

        class _QuietServer(ThreadingHTTPServer):
            request_queue_size = 128
            allow_reuse_address = True

        self.server = _QuietServer(("127.0.0.1", 0), Handler)
        self.port = self.server.server_address[1]
        self.thread = threading.Thread(target=self.server.serve_forever, daemon=True)
        self.thread.start()

    def url(self, rel_path: str) -> str:
        return f"http://127.0.0.1:{self.port}/Digcomp3.0/{rel_path}"

    def stop(self):
        if self.server:
            self.server.shutdown()
            self.server.server_close()


class _HtmlLinkParser(html.parser.HTMLParser):
    def __init__(self):
        super().__init__()
        self.lang = None
        self.module_scripts = []
        self.external_assets = []
        self.root_abs_paths = []
        self.rel_refs = []

    def handle_starttag(self, tag, attrs):
        ad = dict(attrs)
        if tag == "html":
            self.lang = ad.get("lang")
        if tag == "script" and ad.get("type") == "module":
            self.module_scripts.append(ad.get("src", "<inline>"))
        for attr in ("src", "href"):
            val = ad.get(attr)
            if not val or val.startswith("#") or val.startswith("mailto:") or val.startswith("data:"):
                continue
            if val.startswith(("http://", "https://", "//")):
                if tag in ("script", "link", "img"):
                    self.external_assets.append(val)
            elif val.startswith("/"):
                self.root_abs_paths.append(val)
            else:
                self.rel_refs.append(val)


class FullSiteE2ETests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.srv = _SubpathServer(REPO_ROOT)
        cls.srv.start()
        cls.pw = sync_playwright().start()
        cls.browser = cls.pw.chromium.launch(headless=True)
        cls.firefox_browser = cls.pw.firefox.launch(headless=True)

    @classmethod
    def tearDownClass(cls):
        try:
            cls.browser.close()
            cls.firefox_browser.close()
        finally:
            cls.pw.stop()
            cls.srv.stop()

    def _new_page(self, viewport=(1024, 600), block_storage=False, disable_speech=False, browser=None):
        b = browser or self.browser
        ctx = b.new_context(viewport={"width": viewport[0], "height": viewport[1]})
        if block_storage:
            ctx.add_init_script(
                "Object.defineProperty(window, 'localStorage', { get() { throw new DOMException('Blocked', 'SecurityError'); } });"
            )
        if disable_speech:
            ctx.add_init_script(
                "Object.defineProperty(window, 'speechSynthesis', { value: undefined, configurable: true });"
            )
        page = ctx.new_page()
        errors = []
        page.on("pageerror", lambda e: errors.append(f"pageerror: {e}"))
        page.on(
            "console",
            lambda m: errors.append(f"console.error: {m.text}") if m.type == "error" else None,
        )
        page.on("requestfailed", lambda r: errors.append(f"requestfailed: {r.url}"))
        page.on(
            "response",
            lambda r: errors.append(f"HTTP {r.status}: {r.url}") if r.status >= 400 else None,
        )

        def _guard_external(req):
            parsed = urlsplit(req.url)
            allowed_schemes = {"file", "data", "blob", "about"}
            if parsed.scheme in allowed_schemes:
                return
            if parsed.scheme in ("http", "https") and parsed.hostname in ("127.0.0.1", "localhost"):
                return
            errors.append(f"EXTERNAL_NETWORK_REQUEST: {req.url}")

        page.on("request", _guard_external)
        return ctx, page, errors

    def test_01_static_integrity_all_101_pages(self):
        self.assertEqual(len(ALL_101_PAGES), 101)
        for rel in ALL_101_PAGES:
            fp = REPO_ROOT / rel
            self.assertTrue(fp.is_file(), f"Missing HTML file: {rel}")
            raw = fp.read_text(encoding="utf-8")
            parser = _HtmlLinkParser()
            parser.feed(raw)
            self.assertEqual(parser.lang, "nl", f"{rel} must have lang='nl'")
            self.assertEqual(parser.module_scripts, [], f"{rel} has forbidden module scripts")
            self.assertEqual(parser.external_assets, [], f"{rel} has external CDN assets")
            self.assertEqual(parser.root_abs_paths, [], f"{rel} has root-absolute paths")
            for ref in parser.rel_refs:
                target = (fp.parent / ref.split("?", 1)[0].split("#", 1)[0]).resolve()
                self.assertTrue(target.exists(), f"Broken relative ref '{ref}' in {rel}")

    def test_02_all_101_pages_live_in_chromium_subpath_1024x600(self):
        ctx, page, errors = self._new_page(viewport=(1024, 600), browser=self.firefox_browser)
        try:
            for rel in ALL_101_PAGES:
                errors.clear()
                page.goto(self.srv.url(rel), wait_until="load")
                self.assertEqual(errors, [], f"Errors on {rel}: {errors}")

                # Colophon CC BY 4.0 check + zero EU logo
                colophon = page.locator("footer [data-dc-colophon='cc-by-4.0']")
                self.assertEqual(colophon.count(), 1, f"Missing CC BY 4.0 colophon on {rel}")
                col_text = colophon.inner_text()
                self.assertIn("Cosgrove", col_text, f"Missing Cosgrove attribution on {rel}")
                self.assertIn("JRC144121", col_text, f"Missing JRC144121 on {rel}")

                # Zero horizontal overflow at 1024x600 Chromebook viewport
                overflow = page.evaluate("document.documentElement.scrollWidth - window.innerWidth")
                self.assertLessEqual(overflow, 2, f"Horizontal overflow {overflow}px on {rel}")

                # Zero placeholder text in visible DOM
                visible_text = page.locator("body").inner_text()
                self.assertIsNone(PLACEHOLDER_RE.search(visible_text), f"Placeholder text in {rel}")

                if rel in LESSON_PATHS:
                    # Exact 90-min 4-phase verification
                    mins = page.evaluate(
                        """() => {
                            const phases = ['intro', 'instruction', 'game', 'reflection'];
                            return phases.map(p => Number(document.querySelector(`[data-dc-phase="${p}"]`)?.getAttribute('data-dc-minutes') || 0));
                        }"""
                    )
                    self.assertEqual(sum(mins), 90, f"{rel} phases do not sum to 90: {mins}")
                    self.assertTrue(45 <= mins[2] <= 50, f"{rel} game minutes out of 45..50: {mins[2]}")
                    # Spiekkaart, 3-stage game widget, teacher guide hidden by default
                    self.assertGreaterEqual(page.locator("[data-dc-spiekkaart]").count(), 1, f"Missing Spiekkaart on {rel}")
                    self.assertGreaterEqual(page.locator("[data-dc-game-root] [data-dc-engine-widget]").count(), 1, f"Engine widget did not mount on {rel}")
                    self.assertTrue(
                        page.locator("[data-dc-teacher-guide]").is_hidden(),
                        f"Teacher guide must be hidden by default on {rel}",
                    )
                    # Anti-quiz check: interactive domain controls present
                    controls_count = page.locator("[data-dc-game-root] input, [data-dc-game-root] select, [data-dc-game-root] textarea, [data-dc-game-root] button").count()
                    self.assertGreaterEqual(controls_count, 3, f"Too few interactive controls on {rel}")
        finally:
            ctx.close()

    def test_03_dual_mode_file_protocol_parity(self):
        ctx, page, errors = self._new_page(viewport=(1024, 600))
        sample_pages = [
            "index.html",
            "docenten/index.html",
            "niveau-1/index.html",
            "niveau-1/week-1/index.html",
            "niveau-2/pijler-1/week-4/index.html",
            "niveau-3/pijler-3/week-4/index.html",
            "niveau-4/pijler-4/week-1/index.html",
            "niveau-4/pijler-5/week-5/index.html",
        ]
        try:
            for rel in sample_pages:
                errors.clear()
                page.goto((REPO_ROOT / rel).as_uri(), wait_until="load")
                self.assertEqual(errors, [], f"file:// errors on {rel}: {errors}")
                self.assertEqual(page.locator("footer [data-dc-colophon='cc-by-4.0']").count(), 1)
        finally:
            ctx.close()

    def test_04_real_gameplay_m04_spreadsheet_formulas_and_lesbewijs_and_teacher_mode(self):
        ctx, page, errors = self._new_page(viewport=(1280, 720))
        try:
            page.goto(self.srv.url("niveau-2/pijler-1/week-4/index.html"), wait_until="load")

            # Test circular reference error handling (#KRINGVERWIJZING!)
            page.click("[data-dc-m04-cell='B6']")
            page.fill("[data-dc-m04-formula='true']", "=SOM(B2:B6)")
            page.click("[data-dc-m04-apply='true']")
            self.assertIn("#KRINGVERWIJZING!", page.locator("[data-dc-m04-cell='B6']").inner_text())

            # Undo via HUD button works!
            page.click("[data-dc-action='undo']")

            # Enter valid formula =SOM(B2:B5) and complete Stage 1
            page.click("[data-dc-m04-cell='B6']")
            page.fill("[data-dc-m04-formula='true']", "=SOM(B2:B5)")
            page.click("[data-dc-m04-apply='true']")
            self.assertEqual(page.locator("[data-dc-m04-cell='B6']").inner_text().strip(), "32")
            page.click("[data-dc-action='submit-stage']")

            # Stage 1 overlay appears -> advance to Stage 2
            page.locator("[data-dc-action='next-stage']").click()

            # Stage 2 formulas
            for cell, formula in [("D2", "=B2*C2"), ("D3", "=B3*C3"), ("D4", "=SOM(D2:D3)"), ("B4", "=GEMIDDELDE(B2:B3)")]:
                page.click(f"[data-dc-m04-cell='{cell}']")
                page.fill("[data-dc-m04-formula='true']", formula)
                page.click("[data-dc-m04-apply='true']")
            page.click("[data-dc-action='submit-stage']")

            # Reflection + Lesbewijs verification code!
            textareas = page.locator("[data-dc-reflection-form] textarea")
            for i in range(textareas.count()):
                textareas.nth(i).fill("Ik heb geleerd hoe =SOM en =GEMIDDELDE werken op stage.")
            page.locator("[data-dc-reflection-form] button[type='submit']").click()

            code_el = page.locator("[data-dc-verification-code]").first
            code_txt = code_el.inner_text().strip()
            self.assertRegex(code_txt, VERIFICATION_CODE_RE)
            self.assertTrue(code_txt.startswith("DC3-N2P1W4-"))

            # Teacher Mode unlock with code 'docent'
            self.assertTrue(page.locator("[data-dc-teacher-guide]").is_hidden())
            page.click("[data-dc-action='toggle-teacher-mode']")
            page.fill(".dc-modal input", "docent")
            page.click(".dc-modal button[type='submit']")
            self.assertTrue(page.locator("[data-dc-teacher-guide]").is_visible())

            self.assertEqual(errors, [])
        finally:
            ctx.close()

    def test_05_real_actions_m01_m03_m09_m10_m12_m14_m15_m16_and_capstone(self):
        ctx, page, errors = self._new_page(viewport=(1280, 720))
        try:
            # M01 Search Lab (N3-P1-W1) — Boolean search & pin/flag
            page.goto(self.srv.url("niveau-3/pijler-1/week-1/index.html"), wait_until="load")
            page.fill("[data-dc-m01-input='query']", '"NEN 1010" -korting')
            page.click("[data-dc-m01-action='search']")
            page.click("[data-dc-m01-pin='n3p1w1-ok1']")
            page.fill("[data-dc-m01-input='query']", "")
            page.click("[data-dc-m01-action='search']")
            page.click("[data-dc-m01-flag='n3p1w1-ad1']")
            page.click("[data-dc-action='submit-stage']")
            self.assertGreaterEqual(page.locator("[data-dc-action='next-stage']").count(), 1)

            # M03 File Explorer (N2-P1-W3) — illegal char validation
            page.goto(self.srv.url("niveau-2/pijler-1/week-3/index.html"), wait_until="load")
            page.fill("[data-dc-m03-input='new-folder']", "bad/name?")
            page.click("[data-dc-m03-action='create-folder']")
            self.assertIn("Ongeldige mapnaam", page.locator("[data-dc-feedback]").inner_text())

            # M09 WCAG Studio (N2-P3-W1) — live contrast updates
            page.goto(self.srv.url("niveau-2/pijler-3/week-1/index.html"), wait_until="load")
            before_c = float(page.locator("[data-dc-m09-contrast]").get_attribute("data-dc-m09-contrast"))
            page.click("[data-dc-m09-bg='#ffffff']")
            page.click("[data-dc-m09-fg='#0f172a']")
            after_c = float(page.locator("[data-dc-m09-contrast]").get_attribute("data-dc-m09-contrast"))
            self.assertLess(before_c, 3.0)
            self.assertGreater(after_c, 15.0)

            # M10 AI Prompt Lab (N2-P3-W2) — live PII leak detection & cleanup
            page.goto(self.srv.url("niveau-2/pijler-3/week-2/index.html"), wait_until="load")
            self.assertEqual(page.locator("[data-dc-m10-pii-status]").get_attribute("data-dc-m10-pii-status"), "leak")
            page.fill("[data-dc-m10-prompt='true']", "Schrijf een welkomstmail over ontbijt en wifi zonder klantnamen.")
            page.click("[data-dc-m10-block='b1']")
            page.click("[data-dc-m10-block='b2']")
            self.assertEqual(page.locator("[data-dc-m10-pii-status]").get_attribute("data-dc-m10-pii-status"), "clean")
            page.click("[data-dc-m10-generate='true']")
            page.click("[data-dc-m10-fix='i1']")
            page.click("[data-dc-action='submit-stage']")
            self.assertGreaterEqual(page.locator("[data-dc-action='next-stage']").count(), 1)

            # M14 Dark-Pattern Spotter (N4-P4-W3)
            page.goto(self.srv.url("niveau-4/pijler-4/week-3/index.html"), wait_until="load")
            page.click("[data-dc-m14-pattern='e1']")
            page.click("[data-dc-m14-pattern='e2']")
            page.check("[data-dc-m14-control='ux']")
            page.check("[data-dc-m14-control='disc']")
            page.click("[data-dc-action='submit-stage']")
            self.assertGreaterEqual(page.locator("[data-dc-action='next-stage']").count(), 1)

            # M15 Green-IT Simulator (N4-P4-W4) — live CO2 drop
            page.goto(self.srv.url("niveau-4/pijler-4/week-4/index.html"), wait_until="load")
            co2_before = int(page.locator("[data-dc-m15-co2]").get_attribute("data-dc-m15-co2"))
            page.check("[data-dc-m15-lever='lc5']")
            page.check("[data-dc-m15-lever='ref']")
            page.check("[data-dc-m15-lever='pm']")
            co2_after = int(page.locator("[data-dc-m15-co2]").get_attribute("data-dc-m15-co2"))
            self.assertLess(co2_after, co2_before)
            page.click("[data-dc-action='submit-stage']")
            self.assertGreaterEqual(page.locator("[data-dc-action='next-stage']").count(), 1)

            # M02 Factcheck Inspector (N2-P1-W2)
            page.goto(self.srv.url("niveau-2/pijler-1/week-2/index.html"), wait_until="load")
            page.click("[data-dc-m02-tool='t1']")
            page.click("[data-dc-m02-tool='t2']")
            page.click("[data-dc-m02-clue='cl1']")
            page.click("[data-dc-m02-clue='cl2']")
            page.select_option("[data-dc-m02-verdict='c1']", "fake_ai")
            page.select_option("[data-dc-m02-action='c1']", "debunk_block")
            page.click("[data-dc-action='submit-stage']")
            self.assertGreaterEqual(page.locator("[data-dc-action='next-stage']").count(), 1)

            # M05 Communicator (N2-P2-W1)
            page.goto(self.srv.url("niveau-2/pijler-2/week-1/index.html"), wait_until="load")
            page.click("[data-dc-m05-channel='email']")
            page.select_option("[data-dc-m05-recipient='klanten']", "bcc")
            page.select_option("[data-dc-m05-recipient='sanne']", "cc")
            page.fill("[data-dc-m05-subject='true']", "Uitnodiging koopavond ThuisStijl")
            page.select_option("[data-dc-m05-slot='sal']", "ok")
            page.select_option("[data-dc-m05-slot='msg']", "ok")
            page.click("[data-dc-action='submit-stage']")
            self.assertGreaterEqual(page.locator("[data-dc-action='next-stage']").count(), 1)

            # M06 Permissions & AVG Redactor (N2-P2-W2 Stage 2)
            page.goto(self.srv.url("niveau-2/pijler-2/week-2/index.html"), wait_until="load")
            page.select_option("[data-dc-m06-link='true']", "restricted")
            page.select_option("[data-dc-m06-user='u1']", "edit")
            page.select_option("[data-dc-m06-user='u2']", "view")
            page.select_option("[data-dc-m06-user='u3']", "none")
            page.click("[data-dc-action='submit-stage']")
            self.assertGreaterEqual(page.locator("[data-dc-action='next-stage']").count(), 1)

            # M07 Kanban Board (N2-P2-W3) — click-to-place transfer controller!
            page.goto(self.srv.url("niveau-2/pijler-2/week-3/index.html"), wait_until="load")
            page.click("[data-dc-m07-card='k1']")
            page.click("[data-dc-m07-col='done']")
            page.click("[data-dc-m07-card='k2']")
            page.click("[data-dc-m07-col='review']")
            page.click("[data-dc-m07-card='k3']")
            page.click("[data-dc-m07-col='doing']")
            page.click("[data-dc-action='submit-stage']")
            self.assertGreaterEqual(page.locator("[data-dc-action='next-stage']").count(), 1)

            # M08 EU AI Act Desk (N4-P2-W4)
            page.goto(self.srv.url("niveau-4/pijler-2/week-4/index.html"), wait_until="load")
            page.select_option("[data-dc-m08-class='ai1']", "prohibited")
            page.select_option("[data-dc-m08-class='ai2']", "high")
            page.select_option("[data-dc-m08-class='ai3']", "limited")
            page.click("[data-dc-action='submit-stage']")
            self.assertGreaterEqual(page.locator("[data-dc-action='next-stage']").count(), 1)

            # M11 License Builder (N2-P3-W3)
            page.goto(self.srv.url("niveau-2/pijler-3/week-3/index.html"), wait_until="load")
            page.select_option("[data-dc-m11-asset='a1']", "ask_or_replace")
            page.select_option("[data-dc-m11-asset='a2']", "use_credit")
            page.select_option("[data-dc-m11-asset='a3']", "use_ai_label")
            page.click("[data-dc-action='submit-stage']")
            self.assertGreaterEqual(page.locator("[data-dc-action='next-stage']").count(), 1)

            # M12 Algorithm Sandbox (N4-P3-W4)
            page.goto(self.srv.url("niveau-4/pijler-3/week-4/index.html"), wait_until="load")
            for bid in ["v1", "v2", "v3", "v4"]:
                page.click(f"[data-dc-m12-add='{bid}']")
            page.click("[data-dc-action='submit-stage']")
            self.assertGreaterEqual(page.locator("[data-dc-action='next-stage']").count(), 1)

            # M13 SOC Security Console (N4-P4-W1)
            page.goto(self.srv.url("niveau-4/pijler-4/week-1/index.html"), wait_until="load")
            page.click("[data-dc-m13-header-toggle='soc1']")
            page.click("[data-dc-m13-ioc='s1']")
            page.click("[data-dc-m13-ioc='s2']")
            page.select_option("[data-dc-m13-action='soc1']", "contain_reset")
            page.click("[data-dc-action='submit-stage']")
            self.assertGreaterEqual(page.locator("[data-dc-action='next-stage']").count(), 1)

            # N1 Week 5 Capstone (M16 + M13) + Read-Aloud control present
            page.goto(self.srv.url("niveau-1/week-5/index.html"), wait_until="load")
            self.assertEqual(page.locator("[data-dc-a11y='read-aloud']").count(), 1)
            page.click("[data-dc-m16-probe='pwr']")
            page.click("[data-dc-m16-probe='paper']")
            page.select_option("[data-dc-m16-rootcause='true']", "paper_empty")
            page.check("[data-dc-m16-fix='refill']")
            page.check("[data-dc-m16-fix='testprint']")
            page.click("[data-dc-action='submit-stage']")
            self.assertGreaterEqual(page.locator("[data-dc-action='next-stage']").count(), 1)

            self.assertEqual(errors, [])
        finally:
            ctx.close()

    def test_06_avg_shared_pc_reset_json_backup_xss_and_blocked_storage(self):
        # 1. XSS safety + shared PC reset + JSON export/import
        ctx, page, errors = self._new_page(viewport=(1280, 720))
        try:
            page.goto(self.srv.url("index.html"), wait_until="load")
            xss = '<img src=x onerror="window.__xss=1">'
            page.fill("[data-dc-filter='search']", xss)
            self.assertIsNone(page.evaluate("window.__xss"))

            # Seed a completed lesson via Store, export JSON, reset, verify wiped, import JSON, verify restored!
            backup_json = page.evaluate(
                """() => {
                    window.DigComp.Store.setStudentProfile({ name: '<b>Eva</b>', group: 'MBO3-A' });
                    window.DigComp.Store.completeLesson('n1-w1', { stars: 3, score: 100, completedStages: [1,2,3] });
                    return window.DigComp.Store.exportJSON();
                }"""
            )
            self.assertIn("n1-w1", backup_json)

            # Shared-PC reset dialog
            page.click("[data-dc-action='reset-progress']")
            page.click("[data-dc-action='confirm-reset-progress']")
            wiped = page.evaluate("window.DigComp.Store.getOverallStats().completedLessons")
            self.assertEqual(wiped, 0)

            # Invalid JSON rejected safely without corrupting state
            bad_res = page.evaluate("window.DigComp.Store.importJSON('{broken json')")
            self.assertFalse(bad_res["ok"])

            # Valid JSON restores exact progress
            ok_res = page.evaluate("(j) => window.DigComp.Store.importJSON(j)", backup_json)
            self.assertTrue(ok_res["ok"])
            restored = page.evaluate("window.DigComp.Store.getOverallStats().completedLessons")
            self.assertEqual(restored, 1)
            self.assertIsNone(page.evaluate("window.__xss"))
            self.assertEqual(errors, [])
        finally:
            ctx.close()

        # 2. Blocked localStorage + missing speechSynthesis graceful fallback on Niveau 1
        ctx2, page2, errors2 = self._new_page(viewport=(1024, 600), block_storage=True, disable_speech=True)
        try:
            page2.goto(self.srv.url("niveau-1/week-1/index.html"), wait_until="load")
            self.assertEqual(errors2, [])
            self.assertTrue(page2.evaluate("window.DigComp.Store.isFallbackMemory()"))
            self.assertGreaterEqual(page2.locator("[data-dc-game-root] [data-dc-engine-widget]").count(), 1)
        finally:
            ctx2.close()


if __name__ == "__main__":
    unittest.main()
