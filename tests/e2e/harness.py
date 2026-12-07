"""Shared opaque-box E2E test harness for the DigComp 3.0 MBO Lessenserie.

Provides:
- Authoritative DigComp 3.0 (Fifth Edition 2025 + Errata 27 Jan 2026) spec
  constants and the complete 80-lesson / 101-page curriculum matrix.
- Dual-mode ephemeral HTTP StaticSiteServer (strict /Digcomp3.0 subpath and root
  mount modes) plus file:// URI resolution.
- PageDiagnostics + strict local-origin allowlist + Playwright request aborting.
- E2ETestCase base class with isolated browser contexts, storage/speech hooks,
  and opaque-box assertion and interaction helpers.
- Pure-stdlib static HTML and JavaScript analyzers for offline compliance.
"""

from __future__ import annotations

import base64
import binascii
import colorsys
import contextlib
import hashlib
import html
import json
import math
import mimetypes
import os
import re
import threading
import unittest
import weakref
from collections.abc import Iterator
from dataclasses import dataclass, field
from html.parser import HTMLParser
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from typing import TYPE_CHECKING, Any, ClassVar, Self
from urllib.parse import quote, unquote, urlsplit

from playwright.sync_api import Error as PlaywrightError
from playwright.sync_api import sync_playwright

if TYPE_CHECKING:
    from playwright.sync_api import (
        Browser,
        BrowserContext,
        ConsoleMessage,
        Dialog,
        ElementHandle,
        JSHandle,
        Locator,
        Page,
        Playwright,
        Request,
        Response,
        Route,
    )

__all__ = [
    "ALL_COMPETENCE_CODES",
    "ALL_ENGINES",
    "ALL_HUB_PATHS",
    "ALL_LESSON_SPECS",
    "ALL_PAGE_PATHS",
    "DEFAULT_MOUNT_PREFIX",
    "ENGINE_REPRESENTATIVE_LESSONS",
    "ERRATA_SPEC",
    "EU_MEDIA_URL_RE",
    "EU_META_TEXT_RE",
    "FORBIDDEN_DIGCOMP_22_TITLES",
    "GAME_MAX_MINUTES",
    "GAME_MIN_MINUTES",
    "LESSON_BY_ID",
    "LESSON_DURATION_MINUTES",
    "PILLARS_NL",
    "PLACEHOLDER_PATTERNS",
    "REPO_ROOT",
    "STORAGE_KEY",
    "VERIFICATION_CODE_RE",
    "XSS_PAYLOADS",
    "E2ETestCase",
    "PageDiagnostics",
    "StaticSiteServer",
    "get_site_root",
    "inspect_html_file",
    "is_allowed_local_url",
    "scan_js_for_disallowed_file_protocol_patterns",
]

# ---------------------------------------------------------------------------
# 1. Path, Timing, Framework & Errata Spec Constants
# ---------------------------------------------------------------------------

REPO_ROOT: Path = Path(__file__).resolve().parents[2]
DEFAULT_MOUNT_PREFIX: str = "/Digcomp3.0"
STORAGE_KEY: str = "digcomp3_mbo_v1_state"
VERIFICATION_CODE_RE: re.Pattern[str] = re.compile(
    r"^DC3-N[1-4]P[0-5]W[1-5]-[A-F0-9]{4}$"
)

LESSON_DURATION_MINUTES: int = 90
GAME_MIN_MINUTES: int = 45
GAME_MAX_MINUTES: int = 50


def get_site_root() -> Path:
    """Resolve target static site root dynamically on every call.

    Uses DIGCOMP_SITE_ROOT when set to a non-blank path (enabling isolated
    mktemp -d synthetic verification), otherwise defaults to REPO_ROOT.
    """
    override = os.environ.get("DIGCOMP_SITE_ROOT", "").strip()
    return Path(override).resolve() if override else REPO_ROOT.resolve()


ALL_ENGINES: tuple[str, ...] = (
    "m01",
    "m02",
    "m03",
    "m04",
    "m05",
    "m06",
    "m07",
    "m08",
    "m09",
    "m10",
    "m11",
    "m12",
    "m13",
    "m14",
    "m15",
    "m16",
    "capstone",
)

ALL_COMPETENCE_CODES: tuple[str, ...] = (
    "1.1",
    "1.2",
    "1.3",
    "2.1",
    "2.2",
    "2.3",
    "2.4",
    "2.5",
    "2.6",
    "3.1",
    "3.2",
    "3.3",
    "3.4",
    "4.1",
    "4.2",
    "4.3",
    "4.4",
    "5.1",
    "5.2",
    "5.3",
    "5.4",
)

PILLARS_NL: dict[int, str] = {
    1: "Informatie zoeken, beoordelen en beheren",
    2: "Communicatie en samenwerking",
    3: "Contentcreatie",
    4: "Veiligheid, welzijn en verantwoord gebruik",
    5: "Probleemidentificatie en -oplossing",
}

FORBIDDEN_DIGCOMP_22_TITLES: tuple[str, ...] = (
    "Netiquette",
    "Informatie- en datageletterdheid",
)

ERRATA_SPEC: dict[str, Any] = {
    "pillars": 5,
    "competences": 21,
    "competenceStatements": 362,
    "aiExplicitCS": 49,
    "learningOutcomes": 522,
    "aiExplicitLO": 69,
    "aiImplicitLO": 329,
    "c25_count": 20,
    "wording_checks": {
        "LO2.5.14": ("respectful", "respective"),
        "LO2.6.27": ("digital identity management and protection", None),
        "LO4.3.18": ("deceptive design", None),
        "LO4.3.22": ("deceptive design", None),
        "LO5.2.12": ("assistive technologies", None),
        "LO5.4.13": ("problem-solving capabilities", None),
    },
}

XSS_PAYLOADS: tuple[str, ...] = (
    "<script>window.__xss=1</script>",
    '<img src=x onerror="window.__xss=1">',
    '"><svg onload="window.__xss=1">',
)

PLACEHOLDER_PATTERNS: tuple[re.Pattern[str], ...] = (
    re.compile(r"\bTODO\b", re.IGNORECASE),
    re.compile(r"\bTBD\b", re.IGNORECASE),
    re.compile(r"\bFIXME\b", re.IGNORECASE),
    re.compile(r"\blorem\s+ipsum\b", re.IGNORECASE),
    re.compile(r"\bcoming\s+soon\b", re.IGNORECASE),
    re.compile(r"\bbinnenkort\s+beschikbaar\b", re.IGNORECASE),
    re.compile(r"\bnog\s+in\s+te\s+vullen\b", re.IGNORECASE),
    re.compile(r"\bplaceholder\b", re.IGNORECASE),
)

# ---------------------------------------------------------------------------
# 2. Complete 80-Lesson & 101-Page Curriculum Matrix
# ---------------------------------------------------------------------------

_N1_COMPETENCES: dict[int, tuple[str, ...]] = {
    1: ("1.1", "1.2", "1.3"),
    2: ("2.1", "2.2", "2.5", "2.6"),
    3: ("3.1", "3.2", "3.3", "3.4"),
    4: ("4.1", "4.2", "4.3", "4.4"),
    5: ("5.1", "5.2", "5.4"),
}

_N234_PILLAR_WEEK_BLUEPRINT: dict[int, dict[int, tuple[str, tuple[str, ...]]]] = {
    1: {
        1: ("m01", ("1.1",)),
        2: ("m02", ("1.2",)),
        3: ("m03", ("1.3",)),
        4: ("m04", ("1.3",)),
        5: ("capstone", ("1.1", "1.2", "1.3")),
    },
    2: {
        1: ("m05", ("2.1", "2.5")),
        2: ("m06", ("2.2",)),
        3: ("m07", ("2.4",)),
        4: ("m08", ("2.3", "2.6")),
        5: ("capstone", ("2.1", "2.2", "2.3", "2.4", "2.5", "2.6")),
    },
    3: {
        1: ("m09", ("3.1",)),
        2: ("m10", ("3.2",)),
        3: ("m11", ("3.3",)),
        4: ("m12", ("3.4",)),
        5: ("capstone", ("3.1", "3.2", "3.3", "3.4")),
    },
    4: {
        1: ("m13", ("4.1",)),
        2: ("m08", ("4.2",)),  # Overridden to m06 for level 2 below
        3: ("m14", ("4.3",)),
        4: ("m15", ("4.4",)),
        5: ("capstone", ("4.1", "4.2", "4.3", "4.4")),
    },
    5: {
        1: ("m16", ("5.1",)),
        2: ("m16", ("5.2",)),
        3: ("m12", ("5.3",)),  # Overridden to m10 for level 3 below
        4: ("m16", ("5.4",)),
        5: ("capstone", ("5.1", "5.2", "5.3", "5.4")),
    },
}

_LEVEL_ENGINE_OVERRIDES: dict[tuple[int, int, int], str] = {
    (2, 4, 2): "m06",
    (3, 5, 3): "m10",
}


def _build_all_lesson_specs() -> list[dict[str, Any]]:
    specs: list[dict[str, Any]] = [
        {
            "id": f"n1-w{week}",
            "level": 1,
            "pillar": 0,
            "pillar_anchor": week,
            "week": week,
            "path": f"niveau-1/week-{week}/index.html",
            "data_path": f"niveau-1/week-{week}/lesson-data.js",
            "expected_engine": "capstone",
            "expected_competences": _N1_COMPETENCES[week],
        }
        for week in range(1, 6)
    ]

    for level in (2, 3, 4):
        for pillar in range(1, 6):
            for week in range(1, 6):
                base_engine, competences = _N234_PILLAR_WEEK_BLUEPRINT[pillar][week]
                engine = _LEVEL_ENGINE_OVERRIDES.get((level, pillar, week), base_engine)
                specs.append(
                    {
                        "id": f"n{level}-p{pillar}-w{week}",
                        "level": level,
                        "pillar": pillar,
                        "pillar_anchor": pillar,
                        "week": week,
                        "path": f"niveau-{level}/pijler-{pillar}/week-{week}/index.html",
                        "data_path": f"niveau-{level}/pijler-{pillar}/week-{week}/lesson-data.js",
                        "expected_engine": engine,
                        "expected_competences": competences,
                    }
                )
    return specs


ALL_LESSON_SPECS: list[dict[str, Any]] = _build_all_lesson_specs()

LESSON_BY_ID: dict[str, dict[str, Any]] = {
    spec["id"]: spec for spec in ALL_LESSON_SPECS
}

ALL_HUB_PATHS: list[str] = [
    "index.html",
    "docenten/index.html",
    "niveau-1/index.html",
    "niveau-2/index.html",
    "niveau-3/index.html",
    "niveau-4/index.html",
    *[
        f"niveau-{level}/pijler-{pillar}/index.html"
        for level in (2, 3, 4)
        for pillar in range(1, 6)
    ],
]

ALL_PAGE_PATHS: list[str] = [
    *ALL_HUB_PATHS,
    *(spec["path"] for spec in ALL_LESSON_SPECS),
]

ENGINE_REPRESENTATIVE_LESSONS: dict[str, list[str]] = {
    "m01": ["n2-p1-w1", "n3-p1-w1", "n4-p1-w1"],
    "m02": ["n2-p1-w2", "n3-p1-w2", "n4-p1-w2"],
    "m03": ["n2-p1-w3", "n3-p1-w3", "n4-p1-w3"],
    "m04": ["n2-p1-w4", "n3-p1-w4", "n4-p1-w4"],
    "m05": ["n2-p2-w1", "n3-p2-w1", "n4-p2-w1"],
    "m06": ["n2-p2-w2", "n2-p4-w2", "n3-p2-w2", "n4-p2-w2"],
    "m07": ["n2-p2-w3", "n3-p2-w3", "n4-p2-w3"],
    "m08": ["n2-p2-w4", "n3-p4-w2", "n4-p2-w4", "n4-p4-w2"],
    "m09": ["n2-p3-w1", "n3-p3-w1", "n4-p3-w1"],
    "m10": ["n2-p3-w2", "n3-p5-w3", "n4-p3-w2"],
    "m11": ["n2-p3-w3", "n3-p3-w3", "n4-p3-w3"],
    "m12": ["n2-p3-w4", "n2-p5-w3", "n3-p3-w4", "n4-p3-w4"],
    "m13": ["n2-p4-w1", "n3-p4-w1", "n4-p4-w1"],
    "m14": ["n2-p4-w3", "n3-p4-w3", "n4-p4-w3"],
    "m15": ["n2-p4-w4", "n3-p4-w4", "n4-p4-w4"],
    "m16": ["n2-p5-w1", "n3-p5-w2", "n4-p5-w4"],
    "capstone": ["n1-w1", "n1-w5", "n2-p1-w5", "n3-p5-w5", "n4-p4-w5"],
}

# ---------------------------------------------------------------------------
# 3. Shared EU Flag / Emblem Detection Utilities (Static + Live Browser)
# ---------------------------------------------------------------------------

EU_FLAG_EMOJI: str = "\U0001f1ea\U0001f1fa"

EU_MEDIA_URL_RE: re.Pattern[str] = re.compile(
    r"(?:^|[/_\-.?=&])(?:"
    r"eu[-_]?flag|eu[-_]?logo|eu[-_]?emblem|eu[-_]?vlag|eu[-_]?embleem|"
    r"eu[-_]?crest|eu[-_]?stars|"
    r"european[-_ ]?(?:union|commission)[-_ ]?(?:flag|logo|emblem|crest|vlag|embleem)|"
    r"europese[-_ ]?(?:unie|commissie)[-_ ]?(?:flag|logo|emblem|crest|vlag|embleem)|"
    r"flag[-_ ]?of[-_ ]?europe|europe[-_ ]?flag|vlag[-_ ]?van[-_ ]?europa|"
    r"ec[-_]?logo|ec[-_]?emblem|jrc[-_]?logo|"
    r"co[-_ ]?funded[-_ ]?by[-_ ]?the[-_ ]?eu"
    r")(?:$|[/_\-.?&#])",
    re.IGNORECASE,
)

EU_META_TEXT_RE: re.Pattern[str] = re.compile(
    r"(?:\b(?:"
    r"eu[-_\s]?(?:flag|logo|emblem|vlag|embleem|crest|stars)|"
    r"european\s+(?:union|commission)\s+(?:flag|logo|emblem|crest)|"
    r"europese\s+(?:unie|commissie)\s+(?:vlag|logo|embleem)|"
    r"flag\s+of\s+europe|"
    r"vlag\s+van\s+(?:de\s+)?eu(?:ropa|ropese\s+unie)?|"
    r"logo\s+(?:van\s+(?:de\s+)?)?(?:eu|europese\s+(?:unie|commissie)|european\s+(?:union|commission))|"
    r"embleem\s+(?:van\s+(?:de\s+)?)?(?:eu|europese\s+(?:unie|commissie))|"
    r"co-?funded\s+by\s+the\s+eu"
    r")\b|\U0001F1EA\U0001F1FA)",
    re.IGNORECASE,
)

_NAMED_COLORS: dict[str, tuple[int, int, int]] = {
    "aliceblue": (240, 248, 255),
    "antiquewhite": (250, 235, 215),
    "aqua": (0, 255, 255),
    "aquamarine": (127, 255, 212),
    "azure": (240, 255, 255),
    "beige": (245, 245, 220),
    "bisque": (255, 228, 196),
    "black": (0, 0, 0),
    "blanchedalmond": (255, 235, 205),
    "blue": (0, 0, 255),
    "blueviolet": (138, 43, 226),
    "brown": (165, 42, 42),
    "burlywood": (222, 184, 135),
    "cadetblue": (95, 158, 160),
    "chartreuse": (127, 255, 0),
    "chocolate": (210, 105, 30),
    "coral": (255, 127, 80),
    "cornflowerblue": (100, 149, 237),
    "cornsilk": (255, 248, 220),
    "crimson": (220, 20, 60),
    "cyan": (0, 255, 255),
    "darkblue": (0, 0, 139),
    "darkcyan": (0, 139, 139),
    "darkgoldenrod": (184, 134, 11),
    "darkgray": (169, 169, 169),
    "darkgreen": (0, 100, 0),
    "darkgrey": (169, 169, 169),
    "darkkhaki": (189, 183, 107),
    "darkmagenta": (139, 0, 139),
    "darkolivegreen": (85, 107, 47),
    "darkorange": (255, 140, 0),
    "darkorchid": (153, 50, 204),
    "darkred": (139, 0, 0),
    "darksalmon": (233, 150, 122),
    "darkseagreen": (143, 188, 143),
    "darkslateblue": (72, 61, 139),
    "darkslategray": (47, 79, 79),
    "darkslategrey": (47, 79, 79),
    "darkturquoise": (0, 206, 209),
    "darkviolet": (148, 0, 211),
    "deeppink": (255, 20, 147),
    "deepskyblue": (0, 191, 255),
    "dimgray": (105, 105, 105),
    "dimgrey": (105, 105, 105),
    "dodgerblue": (30, 144, 255),
    "firebrick": (178, 34, 34),
    "floralwhite": (255, 250, 240),
    "forestgreen": (34, 139, 34),
    "fuchsia": (255, 0, 255),
    "gainsboro": (220, 220, 220),
    "ghostwhite": (248, 248, 255),
    "gold": (255, 215, 0),
    "goldenrod": (218, 165, 32),
    "gray": (128, 128, 128),
    "green": (0, 128, 0),
    "greenyellow": (173, 255, 47),
    "grey": (128, 128, 128),
    "honeydew": (240, 255, 240),
    "hotpink": (255, 105, 180),
    "indianred": (205, 92, 92),
    "indigo": (75, 0, 130),
    "ivory": (255, 255, 240),
    "khaki": (240, 230, 140),
    "lavender": (230, 230, 250),
    "lavenderblush": (255, 240, 245),
    "lawngreen": (124, 252, 0),
    "lemonchiffon": (255, 250, 205),
    "lightblue": (173, 216, 230),
    "lightcoral": (240, 128, 128),
    "lightcyan": (224, 255, 255),
    "lightgoldenrodyellow": (250, 250, 210),
    "lightgray": (211, 211, 211),
    "lightgreen": (144, 238, 144),
    "lightgrey": (211, 211, 211),
    "lightpink": (255, 182, 193),
    "lightsalmon": (255, 160, 122),
    "lightseagreen": (32, 178, 170),
    "lightskyblue": (135, 206, 250),
    "lightslategray": (119, 136, 153),
    "lightslategrey": (119, 136, 153),
    "lightsteelblue": (176, 196, 222),
    "lightyellow": (255, 255, 224),
    "lime": (0, 255, 0),
    "limegreen": (50, 205, 50),
    "linen": (250, 240, 230),
    "magenta": (255, 0, 255),
    "maroon": (128, 0, 0),
    "mediumaquamarine": (102, 205, 170),
    "mediumblue": (0, 0, 205),
    "mediumorchid": (186, 85, 211),
    "mediumpurple": (147, 112, 219),
    "mediumseagreen": (60, 179, 113),
    "mediumslateblue": (123, 104, 238),
    "mediumspringgreen": (0, 250, 154),
    "mediumturquoise": (72, 209, 204),
    "mediumvioletred": (199, 21, 133),
    "midnightblue": (25, 25, 112),
    "mintcream": (245, 255, 250),
    "mistyrose": (255, 228, 225),
    "moccasin": (255, 228, 181),
    "navajowhite": (255, 222, 173),
    "navy": (0, 0, 128),
    "oldlace": (253, 245, 230),
    "olive": (128, 128, 0),
    "olivedrab": (107, 142, 35),
    "orange": (255, 165, 0),
    "orangered": (255, 69, 0),
    "orchid": (218, 112, 214),
    "palegoldenrod": (238, 232, 170),
    "palegreen": (152, 251, 152),
    "paleturquoise": (175, 238, 238),
    "palevioletred": (219, 112, 147),
    "papayawhip": (255, 239, 213),
    "peachpuff": (255, 218, 185),
    "peru": (205, 133, 63),
    "pink": (255, 192, 203),
    "plum": (221, 160, 221),
    "powderblue": (176, 224, 230),
    "purple": (128, 0, 128),
    "rebeccapurple": (102, 51, 153),
    "red": (255, 0, 0),
    "rosybrown": (188, 143, 143),
    "royalblue": (65, 105, 225),
    "saddlebrown": (139, 69, 19),
    "salmon": (250, 128, 114),
    "sandybrown": (244, 164, 96),
    "seagreen": (46, 139, 87),
    "seashell": (255, 245, 238),
    "sienna": (160, 82, 45),
    "silver": (192, 192, 192),
    "skyblue": (135, 206, 235),
    "slateblue": (106, 90, 205),
    "slategray": (112, 128, 144),
    "slategrey": (112, 128, 144),
    "snow": (255, 250, 250),
    "springgreen": (0, 255, 127),
    "steelblue": (70, 130, 180),
    "tan": (210, 180, 140),
    "teal": (0, 128, 128),
    "thistle": (216, 191, 216),
    "tomato": (255, 99, 71),
    "turquoise": (64, 224, 208),
    "violet": (238, 130, 238),
    "wheat": (245, 222, 179),
    "white": (255, 255, 255),
    "whitesmoke": (245, 245, 245),
    "yellow": (255, 255, 0),
    "yellowgreen": (154, 205, 50),
}

_RGB_COLOR_RE: re.Pattern[str] = re.compile(
    r"rgba?\(\s*(\d+(?:\.\d+)?%?)\s*[,\s]\s*(\d+(?:\.\d+)?%?)\s*[,\s]\s*(\d+(?:\.\d+)?%?)"
    r"(?:\s*[,/]\s*((?:\d+(?:\.\d+)?|\.\d+)%?))?\s*\)",
    re.IGNORECASE,
)

_HSL_COLOR_RE: re.Pattern[str] = re.compile(
    r"hsla?\(\s*(-?\d+(?:\.\d+)?)(deg|rad|grad|turn)?\s*[,\s]\s*"
    r"(\d+(?:\.\d+)?)%\s*[,\s]\s*(\d+(?:\.\d+)?)%"
    r"(?:\s*[,/]\s*((?:\d+(?:\.\d+)?|\.\d+)%?))?\s*\)",
    re.IGNORECASE,
)

_CSS_URL_RE: re.Pattern[str] = re.compile(
    r"""url\([ \t\n\f\r]*+(?:(['"])(.*?)\1|([^"')]+?))[ \t\n\f\r]*\)""",
    re.IGNORECASE | re.DOTALL,
)

_CSS_IMPORT_RE: re.Pattern[str] = re.compile(
    r"""@import\s+(?:url\(\s*)?['"]([^'"]+)['"]""",
    re.IGNORECASE,
)

_STAR_GLYPHS: str = "★⭐✦✶*"
_HTML_ASCII_WHITESPACE_STR: str = "\t\n\f\r "
_HTML_ASCII_WHITESPACE: frozenset[str] = frozenset(_HTML_ASCII_WHITESPACE_STR)
# WHATWG URL §4.3 Step 2 strips leading/trailing C0 controls + U+0020 SPACE (U+0000–U+0020),
# never U+00A0 NBSP or other non-ASCII Unicode whitespace. Raw U+0000 is first mapped to
# U+FFFD per HTML5 §13.2.5 / CSS Syntax §3.3 preprocessing.
_URL_C0_NON_NUL_AND_SPACE: str = "".join(chr(c) for c in range(0x01, 0x21))
_URL_ASCII_TAB_OR_NEWLINE_RE: re.Pattern[str] = re.compile(r"[\t\n\r]+")
_ASCII_WS_RE: re.Pattern[str] = re.compile(r"[\t\n\f\r ]+")
_B64_CHARS_RE: re.Pattern[str] = re.compile(r"^[A-Za-z0-9+/]*$")

_IMPORTANT_SUFFIX_RE: re.Pattern[str] = re.compile(r"\s*!\s*important\s*$", re.IGNORECASE)
_CSS_IDENT_CHARS: frozenset[str] = frozenset(
    "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_-"
)
_CSS_ALLOWED_SEL_RE: re.Pattern[str] = re.compile(r"^[a-z0-9_#.*>\-\s]+$", re.IGNORECASE)
_CSS_COMPOUND_PART_RE: re.Pattern[str] = re.compile(
    r"(?:#([a-z0-9_-]+)|\.([a-z0-9_-]+))", re.IGNORECASE
)
_CSS_LEADING_TAG_RE: re.Pattern[str] = re.compile(r"^([a-z][a-z0-9_-]*|\*)", re.IGNORECASE)

# HTML5 §13.2.6.4.7 & §13.2.4.2 implicit end-tag auto-popping tables
_HTML_P_CLOSING_START_TAGS: frozenset[str] = frozenset(
    {
        "address",
        "article",
        "aside",
        "blockquote",
        "center",
        "dd",
        "details",
        "dialog",
        "dir",
        "div",
        "dl",
        "dt",
        "fieldset",
        "figcaption",
        "figure",
        "footer",
        "form",
        "h1",
        "h2",
        "h3",
        "h4",
        "h5",
        "h6",
        "header",
        "hgroup",
        "hr",
        "li",
        "listing",
        "main",
        "menu",
        "nav",
        "ol",
        "p",
        "plaintext",
        "pre",
        "search",
        "section",
        "summary",
        "table",
        "ul",
        "xmp",
    }
)
_HTML_BUTTON_SCOPE_BOUNDARIES: frozenset[str] = frozenset(
    {"applet", "button", "caption", "html", "marquee", "object", "table", "td", "template", "th"}
)
_HTML_LIST_ITEM_BOUNDARIES: frozenset[str] = frozenset(
    {
        "applet",
        "article",
        "aside",
        "blockquote",
        "body",
        "button",
        "caption",
        "col",
        "colgroup",
        "dd",
        "details",
        "dialog",
        "dir",
        "dl",
        "dt",
        "fieldset",
        "figcaption",
        "figure",
        "footer",
        "form",
        "h1",
        "h2",
        "h3",
        "h4",
        "h5",
        "h6",
        "head",
        "header",
        "hgroup",
        "html",
        "iframe",
        "li",
        "listing",
        "main",
        "marquee",
        "menu",
        "nav",
        "noembed",
        "noframes",
        "noscript",
        "object",
        "ol",
        "plaintext",
        "pre",
        "script",
        "search",
        "section",
        "select",
        "style",
        "summary",
        "table",
        "tbody",
        "td",
        "template",
        "textarea",
        "tfoot",
        "th",
        "thead",
        "title",
        "tr",
        "ul",
        "xmp",
    }
)
_HTML_HEADING_TAGS: frozenset[str] = frozenset({"h1", "h2", "h3", "h4", "h5", "h6"})
_HTML_TABLE_SCOPE_BOUNDARIES: frozenset[str] = frozenset({"table", "template", "html"})
_HTML_TABLE_SECTION_TAGS: frozenset[str] = frozenset({"tbody", "thead", "tfoot"})
_HTML_TABLE_ROW_BOUNDARIES: frozenset[str] = frozenset(
    {"table", "tbody", "thead", "tfoot", "template", "html"}
)
_HTML_TABLE_CELL_BOUNDARIES: frozenset[str] = frozenset(
    {"table", "tbody", "thead", "tfoot", "tr", "caption", "template", "html"}
)

_HTML_VOID_TAGS: frozenset[str] = frozenset(
    {
        "area",
        "base",
        "br",
        "col",
        "embed",
        "hr",
        "img",
        "input",
        "link",
        "meta",
        "param",
        "source",
        "track",
        "wbr",
    }
)


def _strip_html_ascii_ws(value: str) -> str:
    """Strip only WHATWG HTML ASCII whitespace (tab, LF, FF, CR, space)."""
    return value.strip(_HTML_ASCII_WHITESPACE_STR)


def _normalize_whatwg_url_input(value: str) -> str:
    """Normalize a raw HTML/CSS URL value to match Chromium's WHATWG URL parser.

    1. Maps raw U+0000 to U+FFFD (HTML5 §13.2.5 / CSS Syntax §3.3).
    2. Strips leading/trailing C0 controls and U+0020 SPACE (U+0001–U+0020),
       preserving U+00A0 NBSP and all non-ASCII Unicode whitespace.
    3. Removes internal ASCII tab/newline (\\t, \\n, \\r) per WHATWG URL §4.3 Step 3,
       preserving raw payload newlines after the first comma of data: URIs.
    """
    cleaned = value.replace("\x00", "\ufffd").strip(_URL_C0_NON_NUL_AND_SPACE)
    head, sep, tail = cleaned.partition(",")
    if _URL_ASCII_TAB_OR_NEWLINE_RE.sub("", head).lower().startswith("data:"):
        return _URL_ASCII_TAB_OR_NEWLINE_RE.sub("", head) + sep + tail
    return _URL_ASCII_TAB_OR_NEWLINE_RE.sub("", cleaned)


def _strip_css_comments(css: str) -> str:
    """Strip CSS /* ... */ comments in strict O(n) time, respecting strings and url(...)."""
    if "/*" not in css:
        return css
    out: list[str] = []
    n = len(css)
    i = 0
    while i < n:
        ch = css[i]
        if ch in {'"', "'"}:
            quote = ch
            start = i
            i += 1
            while i < n:
                if css[i] == "\\" and i + 1 < n:
                    i += 2
                    continue
                if css[i] == quote:
                    i += 1
                    break
                i += 1
            out.append(css[start:i])
            continue
        if (
            ch in {"u", "U"}
            and i + 3 < n
            and css[i : i + 4].lower() == "url("
            and (i == 0 or not (css[i - 1].isalnum() or css[i - 1] in {"_", "-"}))
        ):
            start = i
            i += 4
            while i < n and css[i] in _HTML_ASCII_WHITESPACE:
                i += 1
            if i < n and css[i] in {'"', "'"}:
                out.append(css[start:i])
                continue
            while i < n:
                if css[i] == "\\" and i + 1 < n:
                    i += 2
                    continue
                if css[i] == ")":
                    i += 1
                    break
                i += 1
            out.append(css[start:i])
            continue
        if ch == "/" and i + 1 < n and css[i + 1] == "*":
            end = css.find("*/", i + 2)
            prev_ch = css[i - 1] if i > 0 else ""
            next_ch = css[end + 2] if (end != -1 and end + 2 < n) else ""
            if (prev_ch in _CSS_IDENT_CHARS or prev_ch in {")", "%"}) and (
                next_ch in _CSS_IDENT_CHARS or next_ch == "("
            ):
                out.append(" ")
            if end == -1:
                break
            i = end + 2
            continue
        start = i
        i += 1
        while i < n and css[i] not in {'"', "'", "/", "u", "U"}:
            i += 1
        out.append(css[start:i])
    return "".join(out)


def _iter_css_declarations(style_text: str) -> Iterator[tuple[str, str, bool]]:
    """Yield (prop_lower, value_stripped, is_important) from CSS declarations in O(n)."""
    cleaned = _strip_css_comments(style_text)
    n = len(cleaned)
    i = 0
    decl_start = 0
    paren_depth = 0
    quote_ch: str | None = None
    while i <= n:
        at_end = i == n
        ch = "" if at_end else cleaned[i]
        if not at_end:
            if quote_ch is not None:
                if ch == "\\" and i + 1 < n:
                    i += 2
                    continue
                if ch == quote_ch:
                    quote_ch = None
                i += 1
                continue
            if ch in {'"', "'"}:
                quote_ch = ch
                i += 1
                continue
            if ch == "(":
                paren_depth += 1
                i += 1
                continue
            if ch == ")" and paren_depth > 0:
                paren_depth -= 1
                i += 1
                continue
            if ch != ";" or paren_depth > 0:
                i += 1
                continue
        segment = cleaned[decl_start:i].strip()
        decl_start = i + 1
        i += 1
        if ":" not in segment:
            continue
        raw_prop, raw_val = segment.split(":", 1)
        prop = raw_prop.strip().lower()
        val = raw_val.strip()
        if not prop or not val:
            continue
        if _IMPORTANT_SUFFIX_RE.search(val):
            val = _IMPORTANT_SUFFIX_RE.sub("", val).strip()
            if val:
                yield (prop, val, True)
        else:
            yield (prop, val, False)


def _parse_css_alpha(alpha_raw: str | None) -> float | None:
    if alpha_raw is None:
        return 1.0
    try:
        return float(alpha_raw[:-1]) / 100.0 if alpha_raw.endswith("%") else float(alpha_raw)
    except ValueError:
        return None


def _parse_rgb_channel(ch_raw: str) -> int:
    if ch_raw.endswith("%"):
        return max(0, min(255, round(float(ch_raw[:-1]) * 2.55)))
    return max(0, min(255, round(float(ch_raw))))


def _parse_css_color(raw: str | None) -> tuple[int, int, int] | None:
    """Parse hex, rgb()/rgba(), hsl()/hsla(), or named CSS color into an (r, g, b) tuple."""
    if not raw:
        return None
    val = _IMPORTANT_SUFFIX_RE.sub("", raw.strip()).strip().lower()
    if val in {"", "none", "transparent", "inherit", "initial", "unset", "revert", "currentcolor"}:
        return None
    if val in _NAMED_COLORS:
        return _NAMED_COLORS[val]
    if val.startswith("#"):
        hex_part = val[1:]
        if len(hex_part) in {3, 4}:
            if len(hex_part) == 4 and hex_part[3] == "0":
                return None
            try:
                return (
                    int(hex_part[0] * 2, 16),
                    int(hex_part[1] * 2, 16),
                    int(hex_part[2] * 2, 16),
                )
            except ValueError:
                return None
        if len(hex_part) in {6, 8}:
            if len(hex_part) == 8 and hex_part[6:8] == "00":
                return None
            try:
                return (
                    int(hex_part[0:2], 16),
                    int(hex_part[2:4], 16),
                    int(hex_part[4:6], 16),
                )
            except ValueError:
                return None
        return None
    rgb_match = _RGB_COLOR_RE.search(val)
    if rgb_match:
        alpha_val = _parse_css_alpha(rgb_match.group(4))
        if alpha_val is None or alpha_val <= 0:
            return None
        return (
            _parse_rgb_channel(rgb_match.group(1)),
            _parse_rgb_channel(rgb_match.group(2)),
            _parse_rgb_channel(rgb_match.group(3)),
        )
    hsl_match = _HSL_COLOR_RE.search(val)
    if hsl_match:
        alpha_val = _parse_css_alpha(hsl_match.group(5))
        if alpha_val is None or alpha_val <= 0:
            return None
        hue_num = float(hsl_match.group(1))
        unit = (hsl_match.group(2) or "deg").lower()
        if unit == "rad":
            hue_deg = hue_num * 180.0 / math.pi
        elif unit == "grad":
            hue_deg = hue_num * 0.9
        elif unit == "turn":
            hue_deg = hue_num * 360.0
        else:
            hue_deg = hue_num
        hue_frac = (hue_deg % 360.0) / 360.0
        sat = max(0.0, min(1.0, float(hsl_match.group(3)) / 100.0))
        lig = max(0.0, min(1.0, float(hsl_match.group(4)) / 100.0))
        r_f, g_f, b_f = colorsys.hls_to_rgb(hue_frac, lig, sat)
        return (round(r_f * 255), round(g_f * 255), round(b_f * 255))
    return None


def _is_eu_blue(rgb: tuple[int, int, int] | None) -> bool:
    if rgb is None:
        return False
    r, g, b = rgb
    return r <= 55 and g <= 105 and b >= 115 and (b - r) >= 60 and (b - g) >= 30


def _is_eu_yellow(rgb: tuple[int, int, int] | None) -> bool:
    if rgb is None:
        return False
    r, g, b = rgb
    return r >= 200 and g >= 165 and b <= 85


def _extract_style_prop_with_priority(
    style_attr: str | None, prop_name: str
) -> tuple[str, bool] | None:
    if not style_attr:
        return None
    target = prop_name.lower()
    normal_val: str | None = None
    imp_val: str | None = None
    for prop, val, is_imp in _iter_css_declarations(style_attr):
        if prop != target:
            continue
        if is_imp:
            imp_val = val
        else:
            normal_val = val
    if imp_val is not None:
        return (imp_val, True)
    if normal_val is not None:
        return (normal_val, False)
    return None


def _extract_bg_prop_with_priority(style_attr: str | None) -> tuple[str, bool] | None:
    """Extract background/background-color in a single declaration-order pass honoring !important."""
    if not style_attr:
        return None
    normal_val: str | None = None
    imp_val: str | None = None
    for prop, val, is_imp in _iter_css_declarations(style_attr):
        if prop not in {"background", "background-color"}:
            continue
        if is_imp:
            imp_val = val
        else:
            normal_val = val
    if imp_val is not None:
        return (imp_val, True)
    if normal_val is not None:
        return (normal_val, False)
    return None


def _extract_style_prop(style_attr: str | None, prop_name: str) -> str | None:
    result = _extract_style_prop_with_priority(style_attr, prop_name)
    return result[0] if result is not None else None


def _parse_css_bg_color(
    raw: str | None,
    effective_color: tuple[int, int, int] | None,
) -> tuple[int, int, int] | None:
    if not raw:
        return None
    cleaned = _IMPORTANT_SUFFIX_RE.sub("", _CSS_URL_RE.sub(" ", raw).strip()).strip().lower()
    if not cleaned:
        return None
    if cleaned == "currentcolor" or "currentcolor" in cleaned.split():
        return effective_color
    direct = _parse_css_color(cleaned)
    if direct is not None:
        return direct
    for tok in re.findall(r"(?:rgba?|hsla?)\([^)]+\)|#[0-9a-f]{3,8}\b|\b[a-z]+\b", cleaned):
        if tok == "currentcolor":
            return effective_color
        parsed = _parse_css_color(tok)
        if parsed is not None:
            return parsed
    return None


def _decode_svg_data_uri(uri: str) -> str | None:
    """Decode a data:image/svg+xml URI (base64 or percent-encoded) to SVG text."""
    stripped = _normalize_whatwg_url_input(uri)
    if not stripped.lower().startswith("data:") or "," not in stripped:
        return None
    header, payload = stripped.split(",", 1)
    header_parts = [_strip_html_ascii_ws(part).lower() for part in header[5:].split(";")]
    if not header_parts or header_parts[0] != "image/svg+xml":
        return None
    if "base64" in header_parts[1:]:
        # WHATWG Infra §4.5 forgiving-base64 decode (strips ASCII whitespace only).
        b64_text = _ASCII_WS_RE.sub("", unquote(payload.split("#", 1)[0]))
        if len(b64_text) % 4 == 0:
            if b64_text.endswith("=="):
                b64_text = b64_text[:-2]
            elif b64_text.endswith("="):
                b64_text = b64_text[:-1]
        remainder = len(b64_text) % 4
        if remainder == 1 or not _B64_CHARS_RE.match(b64_text):
            return None
        if remainder:
            b64_text += "=" * (4 - remainder)
        try:
            raw_bytes = base64.b64decode(b64_text, validate=True)
        except (ValueError, binascii.Error):
            return None
        return raw_bytes.decode("utf-8", errors="replace")
    return unquote(payload)


def _extract_css_urls(css_text: str) -> list[str]:
    """Extract all URL values from CSS url(...) and @import declarations."""
    urls: list[str] = []
    for match in _CSS_URL_RE.finditer(css_text):
        candidate = _normalize_whatwg_url_input(
            match.group(2) if match.group(2) is not None else match.group(3) or ""
        )
        if candidate:
            urls.append(candidate)
    for match in _CSS_IMPORT_RE.finditer(css_text):
        candidate = _normalize_whatwg_url_input(match.group(1))
        if candidate and candidate not in urls:
            urls.append(candidate)
    return urls


def _parse_srcset_urls(srcset: str) -> list[str]:
    """Parse HTML srcset attribute per WHATWG HTML Standard §4.8.4.2.1."""
    urls: list[str] = []
    n = len(srcset)
    i = 0
    while i < n:
        # Step 4: collect leading ASCII whitespace and U+002C COMMA.
        while i < n and (srcset[i] in _HTML_ASCII_WHITESPACE or srcset[i] == ","):
            i += 1
        # Step 5: EOF terminates candidate splitting.
        if i >= n:
            break

        # Step 6: collect URL token up to next ASCII whitespace (internal commas preserved).
        start = i
        while i < n and srcset[i] not in _HTML_ASCII_WHITESPACE:
            i += 1
        url = srcset[start:i]

        # Step 8: trailing comma(s) strip cleanly and skip descriptor tokenization.
        if url.endswith(","):
            url = url.rstrip(",")
            if url:
                urls.append(url)
            continue

        if url:
            urls.append(url)

        # Step 9: descriptor tokenizer (WHATWG 3-state machine: in_descriptor /
        # in_parens / after_descriptor; note in_parens does NOT nest parentheses).
        while i < n and srcset[i] in _HTML_ASCII_WHITESPACE:
            i += 1
        state = "in_descriptor"
        while i < n:
            ch = srcset[i]
            if state == "in_descriptor":
                if ch in _HTML_ASCII_WHITESPACE:
                    state = "after_descriptor"
                elif ch == ",":
                    i += 1
                    break
                elif ch == "(":
                    state = "in_parens"
            elif state == "in_parens":
                if ch == ")":
                    state = "in_descriptor"
            else:  # after_descriptor
                if ch not in _HTML_ASCII_WHITESPACE:
                    state = "in_descriptor"
                    continue
            i += 1

    return urls


_SelectorPart = tuple[str | None, str | None, tuple[str, ...], frozenset[str]]
_CssRule = tuple[
    tuple[_SelectorPart, ...],
    tuple[int, int, int],
    int,
    dict[str, tuple[str, bool]],
]


def _parse_css_selector(
    raw_sel: str,
) -> tuple[tuple[_SelectorPart, ...], tuple[int, int, int]] | None:
    sel = raw_sel.strip()
    if not sel or not _CSS_ALLOWED_SEL_RE.match(sel):
        return None
    tokens = sel.replace(">", " > ").split()
    if not tokens:
        return None
    parts: list[_SelectorPart] = []
    pending_comb: str | None = None
    id_spec = 0
    cls_spec = 0
    tag_spec = 0
    for tok in tokens:
        if tok == ">":
            if not parts or pending_comb == ">":
                return None
            pending_comb = ">"
            continue
        pos = 0
        r_tag: str | None = None
        m_tag = _CSS_LEADING_TAG_RE.match(tok)
        if m_tag:
            raw_t = m_tag.group(1)
            if raw_t != "*":
                r_tag = raw_t.lower()
                tag_spec += 1
            pos = m_tag.end()
        ids: list[str] = []
        classes: list[str] = []
        while pos < len(tok):
            m_part = _CSS_COMPOUND_PART_RE.match(tok, pos)
            if not m_part:
                return None
            if m_part.group(1) is not None:
                ids.append(m_part.group(1))
                id_spec += 1
            else:
                classes.append(m_part.group(2))
                cls_spec += 1
            pos = m_part.end()
        if not m_tag and not ids and not classes:
            return None
        comb = pending_comb if parts else None
        if parts and comb is None:
            comb = " "
        parts.append((comb, r_tag, tuple(ids), frozenset(classes)))
        pending_comb = None
    if pending_comb is not None or not parts or len(parts) > 12:
        return None
    return (tuple(parts), (id_spec, cls_spec, tag_spec))


def _match_compound(part: _SelectorPart, meta: tuple[str, str, frozenset[str]]) -> bool:
    _, r_tag, r_ids, r_classes = part
    tag, el_id, classes = meta
    if r_tag is not None and tag != r_tag:
        return False
    if r_ids and any(el_id != req_id for req_id in r_ids):
        return False
    return r_classes.issubset(classes)


def _match_selector(
    parts: tuple[_SelectorPart, ...],
    target: tuple[str, str, frozenset[str]],
    ancestors: tuple[tuple[str, str, frozenset[str]], ...],
) -> bool:
    last_idx = len(parts) - 1
    if not _match_compound(parts[last_idx], target):
        return False
    if last_idx == 0:
        return True
    failed: set[tuple[int, int]] = set()

    def _rec(p_idx: int, cur_meta: tuple[str, str, frozenset[str]], anc_len: int) -> bool:
        if not _match_compound(parts[p_idx], cur_meta):
            return False
        if p_idx == 0:
            return True
        comb = parts[p_idx][0]
        if comb == ">":
            if anc_len <= 0:
                return False
            key = (p_idx - 1, anc_len - 1)
            if key in failed:
                return False
            if _rec(p_idx - 1, ancestors[anc_len - 1], anc_len - 1):
                return True
            failed.add(key)
            return False
        for k in range(anc_len - 1, -1, -1):
            key = (p_idx - 1, k)
            if key in failed:
                continue
            if _rec(p_idx - 1, ancestors[k], k):
                return True
            failed.add(key)
        return False

    return _rec(last_idx, target, len(ancestors))


def _iter_css_rule_blocks(css_text: str) -> Iterator[tuple[str, str]]:
    """Yield (selector_list, declaration_body) from CSS in O(n), skipping @keyframes/@media print."""
    cleaned = _strip_css_comments(html.unescape(css_text))
    n = len(cleaned)

    def _scan(start: int, end: int, depth_guard: int) -> Iterator[tuple[str, str]]:
        if depth_guard > 16:
            return
        pos = start
        prelude_start = start
        quote_ch: str | None = None
        while pos < end:
            ch = cleaned[pos]
            if quote_ch is not None:
                if ch == "\\" and pos + 1 < end:
                    pos += 2
                    continue
                if ch == quote_ch:
                    quote_ch = None
                pos += 1
                continue
            if ch in {'"', "'"}:
                quote_ch = ch
                pos += 1
                continue
            if ch == ";":
                prelude_start = pos + 1
                pos += 1
                continue
            if ch == "{":
                prelude = cleaned[prelude_start:pos].strip()
                body_start = pos + 1
                bdepth = 1
                pos += 1
                iq: str | None = None
                while pos < end and bdepth > 0:
                    c2 = cleaned[pos]
                    if iq is not None:
                        if c2 == "\\" and pos + 1 < end:
                            pos += 2
                            continue
                        if c2 == iq:
                            iq = None
                        pos += 1
                        continue
                    if c2 in {'"', "'"}:
                        iq = c2
                    elif c2 == "{":
                        bdepth += 1
                    elif c2 == "}":
                        bdepth -= 1
                        if bdepth == 0:
                            break
                    pos += 1
                body_end = pos
                if pos < end and cleaned[pos] == "}":
                    pos += 1
                prelude_start = pos
                if not prelude:
                    continue
                if prelude.startswith("@"):
                    p_low = prelude.lower()
                    if p_low.startswith(("@media", "@supports", "@layer", "@container", "@scope")):
                        if p_low.startswith("@media"):
                            media_cond = p_low[6:].strip()
                            if media_cond in {"print", "only print"}:
                                continue
                        yield from _scan(body_start, body_end, depth_guard + 1)
                    continue
                yield (prelude, cleaned[body_start:body_end])
                continue
            pos += 1

    yield from _scan(0, n, 0)


def _parse_css_rules(css_text: str, start_order: int = 0) -> list[_CssRule]:
    rules: list[_CssRule] = []
    for sels, decls in _iter_css_rule_blocks(css_text):
        props: dict[str, tuple[str, bool]] = {}
        for prop_name in ("fill", "color", "display", "visibility"):
            pair = _extract_style_prop_with_priority(decls, prop_name)
            if pair is not None:
                props[prop_name] = (pair[0].strip().lower(), pair[1])
        r_bg = _extract_bg_prop_with_priority(decls)
        if r_bg is not None:
            props["background"] = (r_bg[0].strip().lower(), r_bg[1])
        if not props:
            continue
        for raw_sel in sels.split(","):
            parsed_sel = _parse_css_selector(raw_sel)
            if parsed_sel is not None:
                parts, spec = parsed_sel
                rules.append((parts, spec, start_order + len(rules), props))
    return rules


def _resolve_css_prop(
    meta: tuple[str, str, frozenset[str]],
    ancestors: tuple[tuple[str, str, frozenset[str]], ...],
    inline_pair: tuple[str, bool] | None,
    attr_val: str | None,
    css_rules: list[_CssRule],
    prop_name: str,
) -> str | None:
    if inline_pair is not None and inline_pair[1]:
        return inline_pair[0]
    best_imp: tuple[tuple[int, int, int], int, str] | None = None
    best_norm: tuple[tuple[int, int, int], int, str] | None = None
    for parts, spec, order, props in css_rules:
        pair = props.get(prop_name)
        if pair is None:
            continue
        if not _match_selector(parts, meta, ancestors):
            continue
        val, is_imp = pair
        cand = (spec, order, val)
        if is_imp:
            if best_imp is None or (spec, order) >= (best_imp[0], best_imp[1]):
                best_imp = cand
        elif best_norm is None or (spec, order) >= (best_norm[0], best_norm[1]):
            best_norm = cand
    if best_imp is not None:
        return best_imp[2]
    if inline_pair is not None:
        return inline_pair[0]
    if best_norm is not None:
        return best_norm[2]
    return attr_val


@dataclass(frozen=True)
class _HtmlAncestor:
    tag: str
    el_id: str
    classes: frozenset[str]
    inline_color: tuple[str, bool] | None
    inline_bg: tuple[str, bool] | None
    inline_visibility: tuple[str, bool] | None = None


def _pop_html_stack_if_open(
    stack: list[_HtmlAncestor],
    targets: frozenset[str],
    boundaries: frozenset[str],
) -> bool:
    for idx in range(len(stack) - 1, -1, -1):
        cur_tag = stack[idx].tag
        if cur_tag in targets:
            del stack[idx:]
            return True
        if cur_tag in boundaries:
            return False
    return False


def _auto_close_html_stack(stack: list[_HtmlAncestor], tag_l: str) -> None:
    """Auto-pop implicitly closed HTML5 elements per WHATWG HTML §13.2.6.4.7–15."""
    if not stack:
        return
    if tag_l == "li":
        _pop_html_stack_if_open(stack, frozenset({"li"}), _HTML_LIST_ITEM_BOUNDARIES)
    elif tag_l in {"dd", "dt"}:
        _pop_html_stack_if_open(stack, frozenset({"dd", "dt"}), _HTML_LIST_ITEM_BOUNDARIES)
    elif tag_l in {"td", "th"}:
        _pop_html_stack_if_open(stack, frozenset({"td", "th"}), _HTML_TABLE_CELL_BOUNDARIES)
    elif tag_l == "tr":
        _pop_html_stack_if_open(stack, frozenset({"td", "th"}), _HTML_TABLE_CELL_BOUNDARIES)
        _pop_html_stack_if_open(stack, frozenset({"tr"}), _HTML_TABLE_ROW_BOUNDARIES)
    elif tag_l in _HTML_TABLE_SECTION_TAGS or tag_l in {"caption", "colgroup"}:
        _pop_html_stack_if_open(stack, frozenset({"td", "th"}), _HTML_TABLE_CELL_BOUNDARIES)
        _pop_html_stack_if_open(stack, frozenset({"tr"}), _HTML_TABLE_ROW_BOUNDARIES)
        _pop_html_stack_if_open(
            stack,
            _HTML_TABLE_SECTION_TAGS | frozenset({"colgroup", "caption"}),
            _HTML_TABLE_SCOPE_BOUNDARIES,
        )
    elif tag_l == "option":
        _pop_html_stack_if_open(
            stack,
            frozenset({"option"}),
            frozenset({"select", "optgroup", "datalist", "template", "html"}),
        )
    elif tag_l == "optgroup":
        _pop_html_stack_if_open(
            stack,
            frozenset({"option"}),
            frozenset({"select", "optgroup", "datalist", "template", "html"}),
        )
        _pop_html_stack_if_open(
            stack, frozenset({"optgroup"}), frozenset({"select", "template", "html"})
        )
    elif tag_l == "body":
        _pop_html_stack_if_open(stack, frozenset({"head"}), frozenset({"html"}))

    if tag_l in _HTML_P_CLOSING_START_TAGS:
        _pop_html_stack_if_open(stack, frozenset({"p"}), _HTML_BUTTON_SCOPE_BOUNDARIES)
    if tag_l in _HTML_HEADING_TAGS and stack and stack[-1].tag in _HTML_HEADING_TAGS:
        stack.pop()


def _resolve_html_ancestors_style(
    ancestors: tuple[_HtmlAncestor, ...],
    css_rules: list[_CssRule],
) -> tuple[tuple[int, int, int] | None, bool, bool]:
    """Resolve inherited CSS color, nearest-opaque visible EU-blue bg, and visibility."""
    eff_color: tuple[int, int, int] | None = (0, 0, 0)
    eff_visible = True
    resolved_bgs: list[tuple[int, int, int] | None] = []
    ancestor_metas = tuple((a.tag, a.el_id, a.classes) for a in ancestors)

    for idx, anc in enumerate(ancestors):
        meta = ancestor_metas[idx]
        dom_parents = ancestor_metas[:idx]

        raw_vis = _resolve_css_prop(
            meta, dom_parents, anc.inline_visibility, None, css_rules, "visibility"
        )
        if raw_vis in {"hidden", "collapse"}:
            eff_visible = False
        elif raw_vis in {"visible", "initial"}:
            eff_visible = True

        raw_color = _resolve_css_prop(
            meta, dom_parents, anc.inline_color, None, css_rules, "color"
        )
        if raw_color == "initial":
            eff_color = (0, 0, 0)
        elif raw_color is not None and raw_color not in {
            "",
            "inherit",
            "unset",
            "revert",
            "currentcolor",
        }:
            eff_color = _parse_css_color(raw_color)

        raw_bg = _resolve_css_prop(
            meta, dom_parents, anc.inline_bg, None, css_rules, "background"
        )
        own_bg = (
            _parse_css_bg_color(raw_bg, eff_color)
            if (eff_visible and raw_bg is not None)
            else None
        )
        resolved_bgs.append(own_bg)

    parent_eu_blue_bg = False
    for bg_rgb in reversed(resolved_bgs):
        if bg_rgb is not None:
            parent_eu_blue_bg = _is_eu_blue(bg_rgb)
            break
    return eff_color, parent_eu_blue_bg, eff_visible


@dataclass
class _SvgNode:
    tag: str
    el_id: str
    classes: frozenset[str]
    dom_ancestors: tuple[tuple[str, str, frozenset[str]], ...]
    inline_fill: tuple[str, bool] | None
    attr_fill: str | None
    inline_color: tuple[str, bool] | None
    attr_color: str | None
    inline_bg: tuple[str, bool] | None
    inline_display: tuple[str, bool] | None
    attr_display: str | None
    inline_visibility: tuple[str, bool] | None
    attr_visibility: str | None
    d: str
    href: str
    star_glyph_count: int = 0
    children: list[_SvgNode] = field(default_factory=list)


class _SvgEuFlagParser(HTMLParser):
    """Pure-stdlib SVG parser checking metadata and 12-yellow-stars-on-blue geometry."""

    def __init__(
        self,
        *,
        inherited_color: tuple[int, int, int] | None = (0, 0, 0),
        parent_eu_blue_bg: bool = False,
        inherited_visible: bool = True,
        page_css: str = "",
        parsed_page_rules: list[_CssRule] | None = None,
        html_ancestors: tuple[tuple[str, str, frozenset[str]], ...] = (),
        skip_embedded_styles: bool = False,
    ) -> None:
        super().__init__(convert_charrefs=True)
        self.metadata_hit: str | None = None
        self._parent_eu_blue_bg: bool = parent_eu_blue_bg
        self.has_eu_blue_bg: bool = False
        self._inherited_color: tuple[int, int, int] | None = inherited_color
        self._inherited_visible: bool = inherited_visible
        self._html_ancestors: tuple[tuple[str, str, frozenset[str]], ...] = html_ancestors
        self._skip_embedded_styles: bool = skip_embedded_styles
        self._roots: list[_SvgNode] = []
        self._stack: list[_SvgNode] = []
        self._nodes_by_id: dict[str, _SvgNode] = {}
        self._capture_meta_tag: str | None = None
        self._in_style: bool = False
        self._style_chunks: list[str] = []
        if parsed_page_rules is not None:
            self._css_rules: list[_CssRule] = list(parsed_page_rules)
        elif page_css:
            self._css_rules = _parse_css_rules(page_css)
        else:
            self._css_rules = []

    def _check_svg_metadata(self, tag: str, attrs: dict[str, str]) -> None:
        if self.metadata_hit is not None or tag != "svg":
            return
        fields = [
            attrs.get("aria-label", ""),
            attrs.get("id", ""),
            attrs.get("class", ""),
            attrs.get("title", ""),
            *(v for k, v in attrs.items() if k.startswith("data-") and v),
        ]
        joined = " ".join(part for part in fields if part)
        match = EU_META_TEXT_RE.search(joined)
        if match:
            self.metadata_hit = f"SVG metadata matched EU emblem pattern: {match.group(0)!r}"

    def _parse_style_block(self, css_text: str) -> None:
        self._css_rules.extend(_parse_css_rules(css_text, start_order=len(self._css_rules)))

    def _resolve_node_prop(
        self,
        node: _SvgNode,
        inline_pair: tuple[str, bool] | None,
        attr_val: str | None,
        prop_name: str,
    ) -> str | None:
        return _resolve_css_prop(
            (node.tag, node.el_id, node.classes),
            node.dom_ancestors,
            inline_pair,
            attr_val,
            self._css_rules,
            prop_name,
        )

    def handle_starttag(self, tag: str, attrs_list: list[tuple[str, str | None]]) -> None:
        tag_l = tag.lower()
        attrs = {k.lower(): (v or "") for k, v in attrs_list}
        self._check_svg_metadata(tag_l, attrs)
        if tag_l == "style":
            self._in_style = True
            self._style_chunks = []
            return
        if tag_l in {"title", "desc"}:
            self._capture_meta_tag = tag_l

        style = attrs.get("style", "")
        in_fill = _extract_style_prop_with_priority(style, "fill")
        in_color = _extract_style_prop_with_priority(style, "color")
        in_bg = _extract_bg_prop_with_priority(style)
        in_display = _extract_style_prop_with_priority(style, "display")
        in_visibility = _extract_style_prop_with_priority(style, "visibility")
        dom_ancestors = self._html_ancestors + tuple(
            (n.tag, n.el_id, n.classes) for n in self._stack
        )
        node = _SvgNode(
            tag=tag_l,
            el_id=attrs.get("id", "").strip(),
            classes=frozenset(c for c in attrs.get("class", "").split() if c),
            dom_ancestors=dom_ancestors,
            inline_fill=(in_fill[0].strip().lower(), in_fill[1]) if in_fill is not None else None,
            attr_fill=attrs["fill"].strip().lower() if "fill" in attrs else None,
            inline_color=(
                (in_color[0].strip().lower(), in_color[1]) if in_color is not None else None
            ),
            attr_color=attrs["color"].strip().lower() if "color" in attrs else None,
            inline_bg=(in_bg[0].strip().lower(), in_bg[1]) if in_bg is not None else None,
            inline_display=(
                (in_display[0].strip().lower(), in_display[1])
                if in_display is not None
                else None
            ),
            attr_display=attrs["display"].strip().lower() if "display" in attrs else None,
            inline_visibility=(
                (in_visibility[0].strip().lower(), in_visibility[1])
                if in_visibility is not None
                else None
            ),
            attr_visibility=(
                attrs["visibility"].strip().lower() if "visibility" in attrs else None
            ),
            d=attrs.get("d", ""),
            href=(attrs.get("href") or attrs.get("xlink:href") or "").strip(),
        )
        if node.el_id and node.el_id not in self._nodes_by_id:
            self._nodes_by_id[node.el_id] = node
        if self._stack:
            self._stack[-1].children.append(node)
        else:
            self._roots.append(node)
        self._stack.append(node)

    def handle_startendtag(self, tag: str, attrs_list: list[tuple[str, str | None]]) -> None:
        self.handle_starttag(tag, attrs_list)
        self.handle_endtag(tag)

    def handle_data(self, data: str) -> None:
        if self._in_style:
            if not self._skip_embedded_styles:
                self._style_chunks.append(data)
            return
        if self._capture_meta_tag is not None and self.metadata_hit is None:
            match = EU_META_TEXT_RE.search(data)
            if match:
                self.metadata_hit = (
                    f"SVG <{self._capture_meta_tag}> matched EU emblem pattern: {match.group(0)!r}"
                )
        if self._stack and self._stack[-1].tag in {"text", "tspan"}:
            self._stack[-1].star_glyph_count += sum(1 for ch in data if ch in _STAR_GLYPHS)

    def handle_endtag(self, tag: str) -> None:
        tag_l = tag.lower()
        if tag_l == "style" and self._in_style:
            self._in_style = False
            if not self._skip_embedded_styles and self._style_chunks:
                self._parse_style_block("".join(self._style_chunks))
            self._style_chunks = []
            return
        if tag_l == self._capture_meta_tag:
            self._capture_meta_tag = None
        for idx in range(len(self._stack) - 1, -1, -1):
            if self._stack[idx].tag == tag_l:
                del self._stack[idx:]
                break

    def _eval_node(
        self,
        node: _SvgNode,
        inherited_fill: tuple[str, tuple[int, int, int] | None],
        inherited_color: tuple[int, int, int] | None,
        *,
        inherited_visible: bool = True,
        from_use: bool = False,
        depth: int = 0,
        active_nodes: frozenset[int] = frozenset(),
        sibling_use_cache: dict[
            tuple[
                int,
                tuple[str, tuple[int, int, int] | None],
                tuple[int, int, int] | None,
                bool,
            ],
            int,
        ]
        | None = None,
    ) -> int:
        node_uid = id(node)
        if depth > 8 or node_uid in active_nodes:
            return 0
        if node.tag in {"defs", "clippath", "mask"}:
            return 0
        if not from_use and node.tag == "symbol":
            return 0

        # CSS display:none unconditionally prunes the node and its entire subtree
        # (including inside <use> shadow trees). Because display is NOT inherited,
        # <use href="#st"/> targeting a child inside <g style="display:none"> enters
        # #st directly with raw_display != "none" and renders normally.
        raw_display = self._resolve_node_prop(
            node, node.inline_display, node.attr_display, "display"
        )
        if raw_display == "none":
            return 0

        # CSS visibility is inherited and overridable by descendants declaring
        # visibility:visible; NEVER prune subtrees on visibility:hidden/collapse.
        raw_vis = self._resolve_node_prop(
            node, node.inline_visibility, node.attr_visibility, "visibility"
        )
        if raw_vis in {"hidden", "collapse"}:
            effective_visible = False
        elif raw_vis in {"visible", "initial"}:
            effective_visible = True
        else:
            effective_visible = inherited_visible

        raw_color = self._resolve_node_prop(node, node.inline_color, node.attr_color, "color")
        if raw_color == "initial":
            effective_color: tuple[int, int, int] | None = (0, 0, 0)
        elif raw_color is not None and raw_color not in {
            "",
            "inherit",
            "unset",
            "revert",
            "currentcolor",
        }:
            effective_color = _parse_css_color(raw_color)
        else:
            effective_color = inherited_color

        raw_fill = self._resolve_node_prop(node, node.inline_fill, node.attr_fill, "fill")
        if raw_fill == "currentcolor":
            effective_fill: tuple[str, tuple[int, int, int] | None] = ("currentColor", None)
        elif raw_fill == "initial":
            effective_fill = ("rgb", (0, 0, 0))
        elif raw_fill is not None and raw_fill not in {"", "inherit", "unset", "revert"}:
            effective_fill = ("rgb", _parse_css_color(raw_fill))
        else:
            effective_fill = inherited_fill

        painted_rgb = effective_color if effective_fill[0] == "currentColor" else effective_fill[1]

        if node.tag == "svg":
            raw_bg = self._resolve_node_prop(node, node.inline_bg, None, "background")
            svg_bg_rgb = (
                _parse_css_bg_color(raw_bg, effective_color)
                if (effective_visible and raw_bg is not None)
                else None
            )
            if svg_bg_rgb is not None:
                if _is_eu_blue(svg_bg_rgb):
                    self.has_eu_blue_bg = True
            elif depth == 0 and self._parent_eu_blue_bg:
                self.has_eu_blue_bg = True
        if effective_visible and node.tag in {"rect", "path", "polygon"} and _is_eu_blue(painted_rgb):
            self.has_eu_blue_bg = True

        # Strictly exclude <rect> from star counting so yellow bar charts never false-positive.
        if node.tag == "rect":
            return 0
        if node.tag in {"polygon", "circle"}:
            return 1 if (effective_visible and _is_eu_yellow(painted_rgb)) else 0
        if node.tag == "path":
            if not effective_visible or not _is_eu_yellow(painted_rgb):
                return 0
            return max(1, len(re.findall(r"[Mm]", node.d)))

        next_active = active_nodes | {node_uid}

        if node.tag in {"text", "tspan"}:
            total = (
                node.star_glyph_count
                if (effective_visible and _is_eu_yellow(painted_rgb))
                else 0
            )
            child_use_cache: dict[
                tuple[
                    int,
                    tuple[str, tuple[int, int, int] | None],
                    tuple[int, int, int] | None,
                    bool,
                ],
                int,
            ] = {}
            for child in node.children:
                if child.tag in {"defs", "symbol", "clippath", "mask"}:
                    continue
                total += self._eval_node(
                    child,
                    effective_fill,
                    effective_color,
                    inherited_visible=effective_visible,
                    from_use=from_use,
                    depth=depth + 1,
                    active_nodes=next_active,
                    sibling_use_cache=child_use_cache,
                )
            return total
        if node.tag == "use":
            if not node.href.startswith("#"):
                return 0
            target = self._nodes_by_id.get(node.href[1:])
            if target is None or target.tag in {"defs", "clippath", "mask"}:
                return 0
            if sibling_use_cache is not None and not node.el_id:
                cache_key = (id(target), effective_fill, effective_color, effective_visible)
                if cache_key in sibling_use_cache:
                    return sibling_use_cache[cache_key]
                res = self._eval_node(
                    target,
                    effective_fill,
                    effective_color,
                    inherited_visible=effective_visible,
                    from_use=True,
                    depth=depth + 1,
                    active_nodes=next_active,
                    sibling_use_cache=None,
                )
                sibling_use_cache[cache_key] = res
                return res
            return self._eval_node(
                target,
                effective_fill,
                effective_color,
                inherited_visible=effective_visible,
                from_use=True,
                depth=depth + 1,
                active_nodes=next_active,
                sibling_use_cache=None,
            )

        total = 0
        child_use_cache = {}
        for child in node.children:
            if child.tag in {"defs", "symbol", "clippath", "mask"}:
                continue
            total += self._eval_node(
                child,
                effective_fill,
                effective_color,
                inherited_visible=effective_visible,
                from_use=from_use,
                depth=depth + 1,
                active_nodes=next_active,
                sibling_use_cache=child_use_cache,
            )
        return total

    def total_yellow_stars(self) -> int:
        has_svg_root = any(r.tag == "svg" for r in self._roots)
        self.has_eu_blue_bg = False if has_svg_root else self._parent_eu_blue_bg
        total = 0
        root_use_cache: dict[
            tuple[
                int,
                tuple[str, tuple[int, int, int] | None],
                tuple[int, int, int] | None,
                bool,
            ],
            int,
        ] = {}
        for root in self._roots:
            total += self._eval_node(
                root,
                ("rgb", (0, 0, 0)),
                self._inherited_color,
                inherited_visible=self._inherited_visible,
                sibling_use_cache=root_use_cache,
            )
        return total


def _detect_eu_svg_in_markup(
    svg_xml: str,
    *,
    inherited_color: tuple[int, int, int] | None = (0, 0, 0),
    parent_eu_blue_bg: bool = False,
    inherited_visible: bool = True,
    page_css: str = "",
    parsed_page_rules: list[_CssRule] | None = None,
    html_ancestors: tuple[tuple[str, str, frozenset[str]], ...] = (),
    skip_embedded_styles: bool = False,
) -> str | None:
    """Detect EU flag/emblem metadata or 12-yellow-stars-on-EU-blue structure in SVG markup."""
    if EU_FLAG_EMOJI in svg_xml:
        return "SVG contains EU flag emoji"
    parser = _SvgEuFlagParser(
        inherited_color=inherited_color,
        parent_eu_blue_bg=parent_eu_blue_bg,
        inherited_visible=inherited_visible,
        page_css=page_css,
        parsed_page_rules=parsed_page_rules,
        html_ancestors=html_ancestors,
        skip_embedded_styles=skip_embedded_styles,
    )
    parser.feed(svg_xml)
    parser.close()
    if parser.metadata_hit:
        return parser.metadata_hit
    stars = parser.total_yellow_stars()
    if parser.has_eu_blue_bg and stars >= 12:
        return f"SVG matches EU flag structure (EU-blue background + {stars} yellow star shapes)"
    return None


# ---------------------------------------------------------------------------
# 4. Dual-Mode Ephemeral Static HTTP Server
# ---------------------------------------------------------------------------

_MIME_TYPES: dict[str, str] = {
    ".html": "text/html; charset=utf-8",
    ".htm": "text/html; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".js": "text/javascript; charset=utf-8",
    ".mjs": "text/javascript; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".svg": "image/svg+xml; charset=utf-8",
    ".txt": "text/plain; charset=utf-8",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".gif": "image/gif",
    ".webp": "image/webp",
    ".ico": "image/x-icon",
    ".woff2": "font/woff2",
    ".woff": "font/woff",
}


class _EphemeralThreadingHTTPServer(ThreadingHTTPServer):
    daemon_threads = True
    allow_reuse_address = True


def _make_static_handler(root_resolved: Path, mount_prefix: str) -> type[BaseHTTPRequestHandler]:
    """Create a strict, quiet static-file handler bound to root_resolved and mount_prefix."""

    class _StrictStaticHandler(BaseHTTPRequestHandler):
        def log_message(self, format: str, *args: object) -> None:
            return

        def _send_simple(self, status: int, body: bytes, *, send_body: bool) -> None:
            self.send_response(status)
            self.send_header("Content-Type", "text/plain; charset=utf-8")
            self.send_header("Content-Length", str(len(body)))
            self.send_header("Cache-Control", "no-store")
            self.end_headers()
            if send_body and body:
                with contextlib.suppress(BrokenPipeError, ConnectionResetError):
                    self.wfile.write(body)

        def _send_redirect(self, location: str) -> None:
            self.send_response(301)
            self.send_header("Location", location)
            self.send_header("Content-Length", "0")
            self.send_header("Cache-Control", "no-store")
            self.end_headers()

        def _resolve_target(self, send_body: bool) -> Path | None:
            request_parts = (self.requestline or "").split()
            wire_target = request_parts[1] if len(request_parts) >= 2 else self.path
            target_no_frag = wire_target.split("#", 1)[0]
            raw_path, _, query = target_no_frag.partition("?")
            decoded_path = unquote(raw_path)

            raw_segments = [seg for seg in decoded_path.split("/") if seg]
            if (
                "\x00" in decoded_path
                or "\\" in decoded_path
                or "//" in decoded_path
                or ".." in raw_segments
            ):
                self._send_simple(403, b"403 Forbidden\n", send_body=send_body)
                return None

            if mount_prefix:
                if decoded_path == mount_prefix:
                    location = f"{mount_prefix}/" + (f"?{query}" if query else "")
                    self._send_redirect(location)
                    return None
                if not decoded_path.startswith(mount_prefix + "/"):
                    self._send_simple(404, b"404 Not Found\n", send_body=send_body)
                    return None
                rel_str = decoded_path[len(mount_prefix) + 1 :]
            else:
                rel_str = decoded_path.lstrip("/")

            if rel_str.startswith("/"):
                self._send_simple(403, b"403 Forbidden\n", send_body=send_body)
                return None

            try:
                candidate = (root_resolved / rel_str).resolve() if rel_str else root_resolved
            except (OSError, ValueError):
                self._send_simple(404, b"404 Not Found\n", send_body=send_body)
                return None
            if not candidate.is_relative_to(root_resolved):
                self._send_simple(403, b"403 Forbidden\n", send_body=send_body)
                return None

            try:
                is_dir = candidate.is_dir()
            except OSError:
                self._send_simple(404, b"404 Not Found\n", send_body=send_body)
                return None

            if is_dir:
                if not raw_path.endswith("/"):
                    location = f"{raw_path}/" + (f"?{query}" if query else "")
                    self._send_redirect(location)
                    return None
                try:
                    candidate = (candidate / "index.html").resolve()
                except OSError:
                    self._send_simple(404, b"404 Not Found\n", send_body=send_body)
                    return None
                if not candidate.is_relative_to(root_resolved):
                    self._send_simple(403, b"403 Forbidden\n", send_body=send_body)
                    return None

            try:
                is_file = candidate.is_file()
            except OSError:
                is_file = False
            if not is_file:
                self._send_simple(404, b"404 Not Found\n", send_body=send_body)
                return None

            return candidate

        def _serve(self, *, send_body: bool) -> None:
            target = self._resolve_target(send_body)
            if target is None:
                return
            try:
                payload = target.read_bytes()
            except OSError:
                self._send_simple(404, b"404 Not Found\n", send_body=send_body)
                return

            content_type = (
                _MIME_TYPES.get(target.suffix.lower())
                or mimetypes.guess_type(str(target))[0]
                or "application/octet-stream"
            )
            self.send_response(200)
            self.send_header("Content-Type", content_type)
            self.send_header("Content-Length", str(len(payload)))
            self.send_header("Cache-Control", "no-store")
            self.end_headers()
            if send_body and payload:
                with contextlib.suppress(BrokenPipeError, ConnectionResetError):
                    self.wfile.write(payload)

        def do_GET(self) -> None:
            self._serve(send_body=True)

        def do_HEAD(self) -> None:
            self._serve(send_body=False)

    return _StrictStaticHandler


class StaticSiteServer:
    """Ephemeral 127.0.0.1 HTTP server with strict mount_prefix enforcement."""

    def __init__(self, root_dir: Path | str, mount_prefix: str = DEFAULT_MOUNT_PREFIX) -> None:
        cleaned = mount_prefix.strip().rstrip("/")
        if cleaned and not cleaned.startswith("/"):
            cleaned = "/" + cleaned
        self.root_dir: Path = Path(root_dir).resolve()
        self.mount_prefix: str = cleaned
        self.port: int = 0
        self._httpd: _EphemeralThreadingHTTPServer | None = None
        self._thread: threading.Thread | None = None

    @property
    def origin(self) -> str:
        if self.port == 0:
            msg = "StaticSiteServer is not started"
            raise RuntimeError(msg)
        return f"http://127.0.0.1:{self.port}"

    @property
    def base_url(self) -> str:
        return f"{self.origin}{self.mount_prefix}"

    def start(self) -> Self:
        """Bind to an OS-assigned ephemeral port on 127.0.0.1 and start serving."""
        if self._httpd is not None:
            return self
        handler_cls = _make_static_handler(self.root_dir, self.mount_prefix)
        httpd = _EphemeralThreadingHTTPServer(("127.0.0.1", 0), handler_cls)
        port = int(httpd.server_address[1])
        thread = threading.Thread(
            target=httpd.serve_forever,
            kwargs={"poll_interval": 0.1},
            name=f"StaticSiteServer-{port}",
            daemon=True,
        )
        try:
            thread.start()
        except BaseException:
            with contextlib.suppress(OSError):
                httpd.server_close()
            self._httpd = None
            self._thread = None
            self.port = 0
            raise
        self._httpd = httpd
        self._thread = thread
        self.port = port
        return self

    def stop(self) -> None:
        """Stop the server thread and close the listening socket idempotently."""
        httpd = self._httpd
        thread = self._thread
        self._httpd = None
        self._thread = None
        self.port = 0
        if httpd is not None:
            if thread is not None and thread.is_alive():
                with contextlib.suppress(OSError):
                    httpd.shutdown()
            with contextlib.suppress(OSError):
                httpd.server_close()
        if thread is not None and thread.is_alive():
            thread.join(timeout=5.0)

    def __enter__(self) -> Self:
        return self.start()

    def __exit__(self, exc_type: object, exc: object, tb: object) -> None:
        self.stop()

    def url_for(self, rel_path: str, subpath: bool | None = None) -> str:
        """Build an HTTP URL for rel_path, preserving optional ?query and #fragment.

        Passing ``subpath=False`` on a ``/Digcomp3.0``-mounted server builds an
        unprefixed root URL (which intentionally returns ``404 Not Found`` for
        subpath-isolation testing). Callers wanting to serve files at ``/``
        should use ``E2ETestCase.url_for(..., mode="http_root")`` or
        ``root_server``.
        """
        if self.port == 0:
            msg = "StaticSiteServer is not started"
            raise RuntimeError(msg)
        parsed = urlsplit(rel_path)
        clean_path = unquote(parsed.path).lstrip("/")
        while clean_path.startswith("./"):
            clean_path = clean_path.removeprefix("./")
        encoded_path = quote(clean_path, safe="/")

        if subpath is None:
            prefix = self.mount_prefix
        elif subpath:
            prefix = self.mount_prefix or DEFAULT_MOUNT_PREFIX
        else:
            prefix = ""

        url = f"http://127.0.0.1:{self.port}{prefix}/{encoded_path}"
        if parsed.query:
            url += f"?{parsed.query}"
        if parsed.fragment:
            url += f"#{parsed.fragment}"
        return url

    @staticmethod
    def file_url_for(root_dir: Path | str, rel_path: str) -> str:
        """Resolve rel_path under root_dir to a file:// URI with index.html auto-resolution."""
        parsed = urlsplit(rel_path)
        root_resolved = Path(root_dir).resolve()
        clean = unquote(parsed.path).lstrip("/")
        while clean.startswith("./"):
            clean = clean.removeprefix("./")
        target = (root_resolved / clean).resolve() if clean else root_resolved
        if not target.is_relative_to(root_resolved):
            msg = f"Path escapes root_dir: {rel_path!r}"
            raise ValueError(msg)
        if target.is_dir():
            target = (target / "index.html").resolve()
            if not target.is_relative_to(root_resolved):
                msg = f"Directory index escapes root_dir: {rel_path!r}"
                raise ValueError(msg)
        uri = target.as_uri()
        if parsed.query:
            uri += f"?{parsed.query}"
        if parsed.fragment:
            uri += f"#{parsed.fragment}"
        return uri


# ---------------------------------------------------------------------------
# 5. Strict Local-Origin Allowlist & PageDiagnostics
# ---------------------------------------------------------------------------


def is_allowed_local_url(url: str) -> bool:
    """Return True strictly for local offline-safe origins/schemes."""
    parsed = urlsplit(url)
    scheme = parsed.scheme.lower()
    if scheme in {"data", "about"}:
        return True
    if scheme == "file":
        return parsed.netloc.lower() in {"", "localhost"}
    if scheme == "blob":
        inner = urlsplit(parsed.path)
        if inner.scheme == "" and inner.path.startswith("null/"):
            return True
        return inner.scheme.lower() == "http" and (inner.hostname or "").lower() in {
            "127.0.0.1",
            "localhost",
        }
    return scheme == "http" and (parsed.hostname or "").lower() in {"127.0.0.1", "localhost"}


@dataclass
class PageDiagnostics:
    """Collects browser console errors, page errors, failed requests, and external URLs."""

    console_errors: list[str] = field(default_factory=list)
    console_warnings: list[str] = field(default_factory=list)
    page_errors: list[str] = field(default_factory=list)
    failed_requests: list[str] = field(default_factory=list)
    external_requests: list[str] = field(default_factory=list)

    def record_external(self, url: str) -> None:
        if url not in self.external_requests:
            self.external_requests.append(url)

    def _on_console(self, msg: ConsoleMessage) -> None:
        loc = msg.location
        loc_url = loc.get("url", "") if isinstance(loc, dict) else ""
        loc_line = loc.get("lineNumber", "") if isinstance(loc, dict) else ""
        suffix = f" ({loc_url}:{loc_line})" if loc_url else ""
        if msg.type == "error":
            self.console_errors.append(f"[console.error] {msg.text}{suffix}")
        elif msg.type == "warning":
            self.console_warnings.append(f"[console.warning] {msg.text}{suffix}")

    def _on_pageerror(self, error: object) -> None:
        self.page_errors.append(str(error))

    def _on_request(self, request: Request) -> None:
        if not is_allowed_local_url(request.url):
            self.record_external(request.url)

    def _on_requestfailed(self, request: Request) -> None:
        failure = request.failure or "requestfailed"
        self.failed_requests.append(f"{request.method} {request.url} -> {failure}")

    def _on_response(self, response: Response) -> None:
        if response.status >= 400:
            self.failed_requests.append(f"HTTP {response.status} {response.url}")

    def attach(self, page: Page) -> Self:
        page.on("console", self._on_console)
        page.on("pageerror", self._on_pageerror)
        page.on("request", self._on_request)
        page.on("requestfailed", self._on_requestfailed)
        page.on("response", self._on_response)
        return self

    def assert_clean(
        self,
        test_case: unittest.TestCase,
        context: str = "",
        allow_console_warnings: bool = True,
    ) -> None:
        """Fail test_case with a structured report if any runtime diagnostic was captured."""
        sections: list[str] = []
        if self.external_requests:
            sections.append(
                "external_requests:\n  - " + "\n  - ".join(self.external_requests)
            )
        if self.page_errors:
            sections.append("page_errors:\n  - " + "\n  - ".join(self.page_errors))
        if self.console_errors:
            sections.append("console_errors:\n  - " + "\n  - ".join(self.console_errors))
        if self.failed_requests:
            sections.append("failed_requests:\n  - " + "\n  - ".join(self.failed_requests))
        if not allow_console_warnings and self.console_warnings:
            sections.append("console_warnings:\n  - " + "\n  - ".join(self.console_warnings))
        if sections:
            prefix = f"[{context}] " if context else ""
            test_case.fail(f"{prefix}Browser diagnostics not clean:\n" + "\n".join(sections))


# ---------------------------------------------------------------------------
# 6. Browser Init Scripts & Game Interaction Constants
# ---------------------------------------------------------------------------

_BLOCK_STORAGE_INIT_SCRIPT: str = """
(() => {
  const throwSecurityError = () => {
    throw new DOMException("The operation is insecure.", "SecurityError");
  };
  for (const prop of ["localStorage", "sessionStorage"]) {
    try {
      Object.defineProperty(window, prop, {
        configurable: true,
        get: throwSecurityError,
      });
    } catch (_) {
      // Non-configurable property cannot be overridden.
    }
  }
})();
"""

_DISABLE_SPEECH_INIT_SCRIPT: str = """
(() => {
  try { delete window.speechSynthesis; } catch (_) {}
  try { delete Window.prototype.speechSynthesis; } catch (_) {}
  if ("speechSynthesis" in window) {
    try {
      Object.defineProperty(window, "speechSynthesis", {
        configurable: true,
        get() { return undefined; },
      });
    } catch (_) {}
  }
})();
"""

_ENGINE_SAMPLE_INPUTS: dict[str, str] = {
    "m01": "veiligheid OR stage",
    "m02": "bronvermelding ontbreekt",
    "m03": "2026-03-01_Stageverslag_v1.pdf",
    "m04": "=SOM(B2:B4)",
    "m05": "Beste collega, hierbij het roosteroverzicht voor deze week.",
    "m06": "Alleen lezen",
    "m07": "Controleer conceptversie voor vrijdag",
    "m08": "S. de Vries",
    "m09": "Medewerker draagt veiligheidshelm op de werkvloer",
    "m10": (
        "Rol: stagebegeleider. Context: MBO-overleg. "
        "Taak: korte checklist in 4 punten zonder persoonsgegevens."
    ),
    "m11": "CC BY 4.0 - Cosgrove & Cachia (2025)",
    "m12": "ALS voorraad < 5",
    "m13": "GroeneFiets!RijdtDoorAmsterdam2026",
    "m14": "Focusblok 14:00-16:00",
    "m15": "60",
    "m16": "Ik wil mijn vaardigheden in foutzoeken verbeteren",
    "capstone": "veiligheid stage controle",
}

_EXCLUDED_ACTION_VALUES: tuple[str, ...] = (
    "reset-stage",
    "fullscreen",
    "toggle-audio",
    "undo",
    "hint",
    "toggle-teacher-mode",
    "reset-progress",
    "print-certificate",
    "export-progress",
    "import-progress",
)

_EXCLUDED_BUTTON_TEXT_RE: re.Pattern[str] = re.compile(
    r"^(reset|herstel|herstel ronde|opnieuw|opnieuw beginnen|volledig scherm|"
    r"fullscreen|geluid|audio|dempen|hint|ongedaan maken|undo|docentmodus|"
    r"wis voortgang)$",
    re.IGNORECASE,
)

_PRIMARY_ACTION_BUTTON_RE: re.Pattern[str] = re.compile(
    r"(zoek|filter|genereer|voer\s+uit|uitvoer|run|test|controleer|check|"
    r"bevestig|opslaan|verstuur|pas\s+toe|evalueer|audit|scan|bereken|"
    r"verplaats|meld|quarantaine|blokkeer|repareer|verbeter|voeg\s+toe|"
    r"toepassen|indienen|verzend|analyseer|start)",
    re.IGNORECASE,
)

_TEACHER_EXCLUDED_ANCESTORS: str = (
    "[data-dc-game-root], "
    "[data-dc-reflection-form], "
    "[data-dc-certificate], "
    "[data-dc-filter], "
    "[data-dc-spiekkaart], "
    "[data-dc-a11y], "
    "[data-dc-hud], "
    "[data-dc-verification-code], "
    "[data-dc-teacher-guide]"
)

_JS_TEACHER_VISIBILITY_HELPERS: str = """
  const EXCLUDED = "__EXCLUDED__";
  const isVisibleEl = (el) => {
    if (!el || !el.isConnected) return false;
    if (el.getClientRects().length === 0) return false;
    const r = el.getBoundingClientRect();
    if (r.width <= 0 || r.height <= 0) return false;
    const cs = window.getComputedStyle(el);
    if (!cs || cs.display === "none" || cs.visibility !== "visible") return false;
    for (let cur = el; cur && cur.nodeType === 1; cur = cur.parentElement) {
      const curCs = window.getComputedStyle(cur);
      if (!curCs || curCs.display === "none" || parseFloat(curCs.opacity) === 0) {
        return false;
      }
    }
    return true;
  };
  const EDITABLE_TYPES = new Set(["", "text", "password", "search"]);
  const isEditableTextInput = (el) => {
    if (!el || el.tagName !== "INPUT") return false;
    const t = (el.getAttribute("type") || "text").trim().toLowerCase();
    if (!EDITABLE_TYPES.has(t)) return false;
    if (el.disabled || el.readOnly) return false;
    return true;
  };
""".replace("__EXCLUDED__", _TEACHER_EXCLUDED_ANCESTORS)

_JS_CAPTURE_PRE_CLICK_INPUTS: str = (
    "() => {\n"
    + _JS_TEACHER_VISIBILITY_HELPERS
    + """
  const inputs = new Set();
  for (const el of document.querySelectorAll("input")) {
    if (isEditableTextInput(el) && isVisibleEl(el)) {
      inputs.add(el);
    }
  }
  return { inputs, active: document.activeElement };
}"""
)

_JS_CHECK_REMEMBERED_INPUT: str = (
    "(el) => {\n"
    + _JS_TEACHER_VISIBILITY_HELPERS
    + """
  if (!isEditableTextInput(el) || !isVisibleEl(el)) return false;
  if (el.closest(EXCLUDED)) return false;
  return true;
}"""
)

_JS_FIND_TEACHER_INPUT: str = (
    "(arg) => {\n"
    + _JS_TEACHER_VISIBILITY_HELPERS
    + """
  const toggle = arg.toggle || null;
  const allowGeneric = Boolean(arg.allowGeneric);
  const preSnap = arg.preSnap || null;
  const preInputs = preSnap ? preSnap.inputs : null;
  const preActive = preSnap ? preSnap.active : null;

  const teacherWordRe = /(docent|teacher)/i;
  const teacherGateWordRe = /(code|wachtwoord|sleutel|modus|mode|password|ontgrendel|unlock|toegang|open)/i;
  const genericCodeRe = /(code|wachtwoord|password)/i;

  const ariaControlTargets = new Set();
  if (toggle && toggle.isConnected) {
    const raw = (toggle.getAttribute("aria-controls") || "").trim();
    for (const cid of raw.split(/\\s+/).filter(Boolean)) {
      const target = document.getElementById(cid);
      if (
        target &&
        target !== toggle &&
        !target.contains(toggle) &&
        !target.matches("[data-dc-teacher-guide]") &&
        !target.querySelector("[data-dc-teacher-guide]") &&
        !target.closest(EXCLUDED) &&
        isVisibleEl(target)
      ) {
        ariaControlTargets.add(target);
      }
    }
  }

  const labelTextFor = (el) => {
    const parts = [];
    if (el.labels) {
      for (const lbl of Array.from(el.labels)) {
        parts.push((lbl.textContent || "").trim());
      }
    }
    const labelledBy = (el.getAttribute("aria-labelledby") || "").trim();
    if (labelledBy) {
      for (const lid of labelledBy.split(/\\s+/).filter(Boolean)) {
        const ref = document.getElementById(lid);
        if (ref) parts.push((ref.textContent || "").trim());
      }
    }
    return parts.join(" ");
  };

  const isTier1 = (el) => {
    if (el.hasAttribute("data-dc-teacher-code")) return true;
    const attrs = [
      el.getAttribute("name") || "",
      el.getAttribute("id") || "",
      el.getAttribute("placeholder") || "",
      el.getAttribute("aria-label") || "",
    ].join(" ");
    if (teacherWordRe.test(attrs)) return true;
    const lblText = labelTextFor(el);
    if (lblText && teacherWordRe.test(lblText) && teacherGateWordRe.test(lblText)) {
      return true;
    }
    if (el.closest("[data-dc-teacher-modal], [data-dc-teacher-gate], [data-dc-teacher-form]")) {
      return true;
    }
    const form = el.closest("form");
    if (form && !form.closest(EXCLUDED)) {
      const formMeta = [
        form.getAttribute("id") || "",
        form.getAttribute("name") || "",
        form.getAttribute("aria-label") || "",
        form.getAttribute("data-dc-action") || "",
      ].join(" ");
      if (teacherWordRe.test(formMeta)) return true;
    }
    for (const target of ariaControlTargets) {
      if (target.contains(el)) return true;
    }
    return false;
  };

  const isGenericCodeOrPw = (el) => {
    const t = (el.getAttribute("type") || "text").trim().toLowerCase();
    if (t === "password") return true;
    const meta = [
      el.getAttribute("placeholder") || "",
      el.getAttribute("name") || "",
      el.getAttribute("aria-label") || "",
    ].join(" ");
    return genericCodeRe.test(meta);
  };

  const proximityKey = (el, ref) => {
    if (!el || !ref || !el.isConnected || !ref.isConnected) {
      return [1000, 1000, 1000];
    }
    const ancestorsEl = new Map();
    let distEl = 0;
    let prevEl = null;
    for (let cur = el; cur; prevEl = cur, cur = cur.parentElement) {
      ancestorsEl.set(cur, { dist: distEl++, branch: prevEl });
    }
    let distRef = 0;
    let prevRef = null;
    for (let cur = ref; cur; prevRef = cur, cur = cur.parentElement) {
      if (ancestorsEl.has(cur)) {
        const hit = ancestorsEl.get(cur);
        let sibMetric = 0;
        if (hit.branch && prevRef && hit.branch !== prevRef) {
          const kids = Array.from(cur.children);
          const idxEl = kids.indexOf(hit.branch);
          const idxRef = kids.indexOf(prevRef);
          if (idxEl >= 0 && idxRef >= 0) {
            sibMetric = Math.abs(idxEl - idxRef) + (idxEl < idxRef ? 0.5 : 0);
          }
        }
        return [distRef, hit.dist, sibMetric];
      }
      distRef++;
    }
    return [1000, 1000, 1000];
  };

  const isBetterKey = (a, b) => {
    for (let i = 0; i < a.length; i++) {
      if (a[i] !== b[i]) return a[i] < b[i];
    }
    return false;
  };

  let bestEl = null;
  let bestKey = [Infinity, Infinity, Infinity, Infinity];

  for (const el of document.querySelectorAll("input")) {
    if (!isEditableTextInput(el) || !isVisibleEl(el)) continue;
    if (el.closest(EXCLUDED)) continue;

    const isNew = preInputs ? !preInputs.has(el) : false;
    const isNewlyFocused = preSnap ? (document.activeElement === el && preActive !== el) : false;
    const tier1 = isTier1(el);
    const generic = isGenericCodeOrPw(el);

    let rank = Infinity;
    if (tier1) {
      rank = isNew ? 1 : 2;
    } else if (allowGeneric) {
      if (preSnap) {
        if (isNew && generic) rank = 3;
        else if (isNew) rank = 4;
        else if (isNewlyFocused && generic) rank = 5;
      } else if (generic) {
        rank = 3;
      }
    }

    if (rank === Infinity) continue;
    const key = [rank, ...proximityKey(el, toggle)];
    if (isBetterKey(key, bestKey)) {
      bestEl = el;
      bestKey = key;
    }
  }
  return bestEl;
}"""
)

_JS_FIND_SAFE_ACTION_CONTAINER: str = (
    "(el) => {\n"
    + _JS_TEACHER_VISIBILITY_HELPERS
    + """
  if (!el || !el.isConnected) return null;
  const form = el.closest("form");
  if (form && !form.closest(EXCLUDED)) return form;
  let parent = el.parentElement;
  if (parent && parent.tagName === "LABEL") parent = parent.parentElement;
  const unsafeTags = new Set(["BODY", "HTML", "MAIN", "HEADER", "FOOTER", "NAV"]);
  if (
    parent &&
    !unsafeTags.has(parent.tagName) &&
    !parent.closest(EXCLUDED) &&
    !parent.querySelector("[data-dc-game-root], [data-dc-reflection-form], [data-dc-certificate], [data-dc-teacher-guide]")
  ) {
    return parent;
  }
  return null;
}"""
)

_JS_FIND_ARIA_CONTROLS_GATE: str = (
    "(toggle) => {\n"
    + _JS_TEACHER_VISIBILITY_HELPERS
    + """
  if (!toggle || !toggle.isConnected) return null;
  const raw = (toggle.getAttribute("aria-controls") || "").trim();
  for (const cid of raw.split(/\\s+/).filter(Boolean)) {
    const target = document.getElementById(cid);
    if (
      target &&
      target !== toggle &&
      !target.contains(toggle) &&
      !target.matches("[data-dc-teacher-guide]") &&
      !target.querySelector("[data-dc-teacher-guide]") &&
      !target.closest(EXCLUDED) &&
      isVisibleEl(target)
    ) {
      return target;
    }
  }
  return null;
}"""
)

_JS_FIND_POSITIVE_TEACHER_BUTTON: str = (
    "(container) => {\n"
    + _JS_TEACHER_VISIBILITY_HELPERS
    + """
  if (!container || !container.isConnected) return null;
  const cancelRe = /^(×|✕|✖|x|sluit|sluiten|annuleer|annuleren|cancel|close|nee|no|terug)$/i;
  const submitRe = /(ontgrendel|open|bevestig|activeer|\\bok[eé]?\\b|inloggen|doorgaan|ga\\s+(?:verder|door)|verstuur|\\bja\\b|confirm|unlock|submit|toon|toegang)/i;

  const labelOf = (btn) => {
    const txt = (
      btn.tagName === "INPUT"
        ? (btn.value || "")
        : (btn.innerText || btn.textContent || "")
    ).trim();
    const aria = (btn.getAttribute("aria-label") || "").trim();
    return { txt, aria };
  };
  const isCancel = ({ txt, aria }) => (
    (txt && cancelRe.test(txt)) || (aria && cancelRe.test(aria))
  );
  const isEligible = (btn) => {
    if (!isVisibleEl(btn) || btn.disabled) return false;
    if ((btn.getAttribute("data-dc-action") || "").trim() === "toggle-teacher-mode") return false;
    return true;
  };

  const explicitSubmits = container.querySelectorAll('button[type="submit"], input[type="submit"]');
  for (const btn of explicitSubmits) {
    if (!isEligible(btn)) continue;
    if (!isCancel(labelOf(btn))) return btn;
  }

  const buttons = container.querySelectorAll('button, input[type="button"], input[type="submit"]');
  for (const btn of buttons) {
    if (!isEligible(btn)) continue;
    const lbl = labelOf(btn);
    if (isCancel(lbl)) continue;
    if (submitRe.test(lbl.txt) || submitRe.test(lbl.aria)) return btn;
  }
  return null;
}"""
)

_JS_IS_HUD_OR_EXCLUDED: str = """(el) => {
  if (!el) return true;
  if (el.closest("[data-dc-hud]")) return true;
  const blocked = new Set([
    "reset-stage", "fullscreen", "toggle-audio", "undo", "hint",
    "toggle-teacher-mode", "reset-progress", "print-certificate",
    "export-progress", "import-progress",
  ]);
  const actionHost = el.closest("[data-dc-action]");
  if (actionHost && blocked.has((actionHost.getAttribute("data-dc-action") || "").trim())) {
    return true;
  }
  const tag = el.tagName ? el.tagName.toLowerCase() : "";
  if (tag === "button" || el.getAttribute("role") === "button") {
    const txt = (el.innerText || el.textContent || "").trim().toLowerCase().replace(/\\s+/g, " ");
    const blockedText = /^(reset|herstel|herstel ronde|opnieuw|opnieuw beginnen|volledig scherm|fullscreen|geluid|audio|dempen|hint|ongedaan maken|undo|docentmodus|wis voortgang)$/i;
    if (blockedText.test(txt)) return true;
  }
  return false;
}"""

_JS_OVERFLOW_METRICS: str = """(tol) => {
  const docEl = document.documentElement;
  const body = document.body;
  const innerWidth = window.innerWidth;
  const clientWidth = docEl ? docEl.clientWidth : innerWidth;
  const docScrollWidth = docEl ? docEl.scrollWidth : 0;
  const bodyScrollWidth = body ? body.scrollWidth : 0;
  const limit = clientWidth > 0 ? Math.min(innerWidth, clientWidth) : innerWidth;
  const maxScroll = Math.max(docScrollWidth, bodyScrollWidth);
  const offenders = [];

  if (maxScroll > limit + tol && body) {
    const isClippedByAncestor = (el) => {
      let p = el.parentElement;
      while (p && p !== body && p !== docEl) {
        const ox = getComputedStyle(p).overflowX;
        if (ox === "hidden" || ox === "clip" || ox === "auto" || ox === "scroll") {
          return true;
        }
        p = p.parentElement;
      }
      return false;
    };
    for (const el of body.querySelectorAll("*")) {
      const cs = getComputedStyle(el);
      if (cs.display === "none" || cs.visibility === "hidden") continue;
      if (cs.clip === "rect(0px, 0px, 0px, 0px)" || cs.clipPath === "inset(50%)") continue;
      const r = el.getBoundingClientRect();
      if ((r.width === 0 && r.height === 0) || (r.width <= 1 && r.height <= 1)) continue;
      if (r.right <= limit + tol && r.left >= -tol) continue;
      if (isClippedByAncestor(el)) continue;
      const idPart = el.id ? `#${el.id}` : "";
      const dcAttr = Array.from(el.attributes).find((a) => a.name.startsWith("data-dc-"));
      const dcPart = dcAttr ? `[${dcAttr.name}="${dcAttr.value}"]` : "";
      const cls = typeof el.className === "string" && el.className.trim()
        ? "." + el.className.trim().split(/\\s+/).slice(0, 2).join(".")
        : "";
      offenders.push({
        desc: `${el.tagName.toLowerCase()}${idPart}${cls}${dcPart}`,
        left: Math.round(r.left),
        right: Math.round(r.right),
        width: Math.round(r.width),
      });
    }
    offenders.sort((a, b) => b.right - a.right);
  }
  return {
    innerWidth,
    clientWidth,
    docScrollWidth,
    bodyScrollWidth,
    limit,
    maxScroll,
    offenders: offenders.slice(0, 8),
  };
}"""

_JS_COLOPHON_AND_EU_AUDIT: str = """() => {
  const isVisible = (el) => {
    if (!el) return false;
    let cur = el;
    while (cur && cur.nodeType === 1) {
      const cs = getComputedStyle(cur);
      if (cs.display === "none" || cs.visibility === "hidden" || Number.parseFloat(cs.opacity) === 0) {
        return false;
      }
      if (cur === document.documentElement) break;
      cur = cur.parentElement;
    }
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  };

  const colophonEls = Array.from(document.querySelectorAll('[data-dc-colophon="cc-by-4.0"]'));
  const visibleColophons = colophonEls.filter(isVisible);
  const footers = Array.from(document.querySelectorAll("footer"));

  const colophonText = visibleColophons
    .map((el) => (el.innerText || el.textContent || "").trim())
    .filter(Boolean)
    .join(" ");
  const footerText = footers
    .filter(isVisible)
    .map((el) => (el.innerText || el.textContent || "").trim())
    .filter(Boolean)
    .join(" ");

  const parseRgb = (raw) => {
    if (!raw) return null;
    const v = String(raw).trim().toLowerCase();
    if (!v || v === "none" || v === "transparent") return null;
    const m = v.match(/rgba?\\(\\s*(\\d+(?:\\.\\d+)?)\\s*[,\\s]\\s*(\\d+(?:\\.\\d+)?)\\s*[,\\s]\\s*(\\d+(?:\\.\\d+)?)(?:\\s*[,/]\\s*((?:\\d+(?:\\.\\d+)?|\\.\\d+)%?))?/);
    if (m) {
      if (m[4] !== undefined) {
        const a = m[4].endsWith("%") ? Number(m[4].slice(0, -1)) / 100 : Number(m[4]);
        if (Number.isFinite(a) && a <= 0) return null;
      }
      return [Math.round(Number(m[1])), Math.round(Number(m[2])), Math.round(Number(m[3]))];
    }
    return null;
  };
  let colorProbeCtx = null;
  const resolveCssColor = (raw) => {
    if (!raw) return { ok: false, rgb: null };
    const v = String(raw).trim().toLowerCase();
    if (!v) return { ok: false, rgb: null };
    if (v === "none" || v === "transparent") return { ok: true, rgb: null };
    if (v === "initial") return { ok: true, rgb: [0, 0, 0] };
    if (/^rgba?\\(/i.test(v)) return { ok: true, rgb: parseRgb(v) };
    try {
      if (!colorProbeCtx) {
        const c = document.createElement("canvas");
        c.width = 1;
        c.height = 1;
        colorProbeCtx = c.getContext("2d");
      }
      if (colorProbeCtx) {
        colorProbeCtx.fillStyle = "#010203";
        colorProbeCtx.fillStyle = v;
        if (colorProbeCtx.fillStyle === "#010203") {
          colorProbeCtx.fillStyle = "#040506";
          colorProbeCtx.fillStyle = v;
          if (colorProbeCtx.fillStyle === "#040506") return { ok: false, rgb: null };
        }
        const norm = colorProbeCtx.fillStyle;
        if (norm.startsWith("#") && norm.length === 7) {
          return {
            ok: true,
            rgb: [
              Number.parseInt(norm.slice(1, 3), 16),
              Number.parseInt(norm.slice(3, 5), 16),
              Number.parseInt(norm.slice(5, 7), 16),
            ],
          };
        }
        return { ok: true, rgb: parseRgb(norm) };
      }
    } catch (_) {
      // Fall through to ok: false
    }
    return { ok: false, rgb: null };
  };
  const isEuBlue = (rgb) => Boolean(rgb && rgb[0] <= 55 && rgb[1] <= 105 && rgb[2] >= 115 && (rgb[2] - rgb[0]) >= 60 && (rgb[2] - rgb[1]) >= 30);
  const isEuYellow = (rgb) => Boolean(rgb && rgb[0] >= 200 && rgb[1] >= 165 && rgb[2] <= 85);

  const mediaItems = [];
  for (const el of document.querySelectorAll('img, object, embed, input[type="image"], picture source')) {
    mediaItems.push({
      tag: el.tagName.toLowerCase(),
      src: el.getAttribute("src") || "",
      srcset: el.getAttribute("srcset") || "",
      currentSrc: typeof el.currentSrc === "string" ? el.currentSrc : "",
      data: el.getAttribute("data") || "",
      alt: el.getAttribute("alt") || "",
      title: el.getAttribute("title") || "",
      ariaLabel: el.getAttribute("aria-label") || "",
      id: el.id || "",
      className: typeof el.className === "string" ? el.className : "",
    });
  }

  const splitSelectorList = (selectorText) => {
    const parts = [];
    let cur = "";
    let parenDepth = 0;
    let bracketDepth = 0;
    let quote = "";
    for (let i = 0; i < selectorText.length; i += 1) {
      const ch = selectorText[i];
      if (ch === "\\\\" && i + 1 < selectorText.length) {
        cur += ch + selectorText[i + 1];
        i += 1;
        continue;
      }
      if (quote) {
        cur += ch;
        if (ch === quote) quote = "";
        continue;
      }
      if (ch === '"' || ch === "'") {
        quote = ch;
        cur += ch;
        continue;
      }
      if (ch === "(") {
        parenDepth += 1;
        cur += ch;
      } else if (ch === ")") {
        parenDepth = Math.max(0, parenDepth - 1);
        cur += ch;
      } else if (ch === "[") {
        bracketDepth += 1;
        cur += ch;
      } else if (ch === "]") {
        bracketDepth = Math.max(0, bracketDepth - 1);
        cur += ch;
      } else if (ch === "," && parenDepth === 0 && bracketDepth === 0) {
        const trimmed = cur.trim();
        if (trimmed) parts.push(trimmed);
        cur = "";
      } else {
        cur += ch;
      }
    }
    const trimmed = cur.trim();
    if (trimmed) parts.push(trimmed);
    return parts;
  };

  const compareSpec = (s1, s2) => {
    if (s1[0] !== s2[0]) return s1[0] - s2[0];
    if (s1[1] !== s2[1]) return s1[1] - s2[1];
    return s1[2] - s2[2];
  };
  const maxSpec = (s1, s2) => (compareSpec(s1, s2) >= 0 ? s1 : s2);
  const comparePriority = (specA, orderA, specB, orderB) => {
    const sc = compareSpec(specA, specB);
    return sc !== 0 ? sc : orderA - orderB;
  };
  const legacyPseudoElements = new Set(["before", "after", "first-line", "first-letter"]);
  const maxArgPseudoClasses = new Set(["is", "not", "has", "matches", "-webkit-any", "-moz-any"]);

  const computeSelectorSpecificity = (selector) => {
    let a = 0;
    let b = 0;
    let c = 0;
    const s = selector.trim();
    const n = s.length;
    let i = 0;

    const readIdent = () => {
      const start = i;
      while (i < n) {
        const ch = s[i];
        if (ch === "\\\\" && i + 1 < n) {
          i += 1;
          if (/[0-9a-fA-F]/.test(s[i])) {
            let hexCount = 0;
            while (i < n && hexCount < 6 && /[0-9a-fA-F]/.test(s[i])) {
              i += 1;
              hexCount += 1;
            }
            if (i < n && /[\\t\\n\\f\\r ]/.test(s[i])) i += 1;
          } else {
            i += 1;
          }
          continue;
        }
        if (/[a-zA-Z0-9_-]/.test(ch) || ch.charCodeAt(0) >= 0x80) {
          i += 1;
        } else {
          break;
        }
      }
      return s.slice(start, i);
    };

    const readBalanced = (openCh, closeCh) => {
      let depth = 0;
      let quote = "";
      const contentStart = i + 1;
      while (i < n) {
        const ch = s[i];
        if (ch === "\\\\" && i + 1 < n) {
          i += 2;
          continue;
        }
        if (quote) {
          if (ch === quote) quote = "";
          i += 1;
          continue;
        }
        if (ch === '"' || ch === "'") {
          quote = ch;
          i += 1;
          continue;
        }
        if (ch === openCh) {
          depth += 1;
        } else if (ch === closeCh) {
          depth -= 1;
          if (depth === 0) {
            const inner = s.slice(contentStart, i);
            i += 1;
            return inner;
          }
        }
        i += 1;
      }
      return s.slice(contentStart);
    };

    while (i < n) {
      const ch = s[i];
      if (/[\\s>+~|]/.test(ch)) {
        i += 1;
        continue;
      }
      if (ch === "*") {
        i += 1;
        if (i < n && s[i] === "|") i += 1;
        continue;
      }
      if (ch === "#") {
        i += 1;
        if (readIdent().length > 0) a += 1;
        continue;
      }
      if (ch === ".") {
        i += 1;
        if (readIdent().length > 0) b += 1;
        continue;
      }
      if (ch === "[") {
        readBalanced("[", "]");
        b += 1;
        continue;
      }
      if (ch === ":") {
        i += 1;
        let isPseudoElement = false;
        if (i < n && s[i] === ":") {
          isPseudoElement = true;
          i += 1;
        }
        const name = readIdent().toLowerCase();
        let arg = null;
        if (i < n && s[i] === "(") {
          arg = readBalanced("(", ")");
        }
        if (isPseudoElement || legacyPseudoElements.has(name)) {
          c += 1;
          if (name === "slotted" && arg !== null) {
            let best = [0, 0, 0];
            for (const sub of splitSelectorList(arg)) {
              best = maxSpec(best, computeSelectorSpecificity(sub));
            }
            a += best[0];
            b += best[1];
            c += best[2];
          }
        } else if (name === "where") {
          // :where(...) always contributes specificity (0, 0, 0)
        } else if (maxArgPseudoClasses.has(name) && arg !== null) {
          let best = [0, 0, 0];
          for (const sub of splitSelectorList(arg)) {
            best = maxSpec(best, computeSelectorSpecificity(sub));
          }
          a += best[0];
          b += best[1];
          c += best[2];
        } else if ((name === "nth-child" || name === "nth-last-child") && arg !== null) {
          b += 1;
          const ofMatch = arg.match(/\\bof\\s+([\\s\\S]+)$/i);
          if (ofMatch) {
            let best = [0, 0, 0];
            for (const sub of splitSelectorList(ofMatch[1])) {
              best = maxSpec(best, computeSelectorSpecificity(sub));
            }
            a += best[0];
            b += best[1];
            c += best[2];
          }
        } else if (name) {
          b += 1;
        }
        continue;
      }
      const ident = readIdent();
      if (ident.length > 0) {
        if (i < n && s[i] === "|" && s[i + 1] !== "=") {
          i += 1;
          continue;
        }
        c += 1;
        continue;
      }
      i += 1;
    }
    return [a, b, c];
  };

  const cssPropRules = [];
  let cssRuleOrder = 0;
  let hasUnreadableSheet = false;
  const collectCssRules = (ruleList) => {
    if (!ruleList) return;
    for (const rule of Array.from(ruleList)) {
      if (rule.type === 1 && rule.selectorText && rule.style) {
        const fillVal = (rule.style.getPropertyValue("fill") || "").trim().toLowerCase();
        const colorVal = (rule.style.getPropertyValue("color") || "").trim().toLowerCase();
        const visVal = (rule.style.getPropertyValue("visibility") || "").trim().toLowerCase();
        const dispVal = (rule.style.getPropertyValue("display") || "").trim().toLowerCase();
        if (fillVal || colorVal || visVal || dispVal) {
          const order = cssRuleOrder;
          cssRuleOrder += 1;
          const fillImp = rule.style.getPropertyPriority("fill") === "important";
          const colorImp = rule.style.getPropertyPriority("color") === "important";
          const visImp = rule.style.getPropertyPriority("visibility") === "important";
          const dispImp = rule.style.getPropertyPriority("display") === "important";
          for (const sel of splitSelectorList(rule.selectorText)) {
            cssPropRules.push({
              selector: sel,
              spec: computeSelectorSpecificity(sel),
              order,
              fill: fillVal,
              fillImp,
              color: colorVal,
              colorImp,
              visibility: visVal,
              visibilityImp: visImp,
              display: dispVal,
              displayImp: dispImp,
            });
          }
        }
      } else if (rule.cssRules) {
        if (rule.media && rule.media.mediaText && !window.matchMedia(rule.media.mediaText).matches) {
          continue;
        }
        if (
          rule.type === 12 &&
          rule.conditionText &&
          typeof CSS !== "undefined" &&
          typeof CSS.supports === "function" &&
          !CSS.supports(rule.conditionText)
        ) {
          continue;
        }
        collectCssRules(rule.cssRules);
      }
    }
  };
  for (const sheet of Array.from(document.styleSheets || [])) {
    try {
      collectCssRules(sheet.cssRules);
    } catch (_) {
      hasUnreadableSheet = true;
    }
  }

  const getDeclaredProp = (el, prop) => {
    const impKey = prop + "Imp";
    if (el.style) {
      const inlineVal = (el.style.getPropertyValue(prop) || "").trim().toLowerCase();
      if (inlineVal && el.style.getPropertyPriority(prop) === "important") {
        return { value: inlineVal, source: "inline" };
      }
    }
    let bestImp = null;
    let bestNorm = null;
    for (const r of cssPropRules) {
      const val = r[prop];
      if (!val) continue;
      try {
        if (el.matches(r.selector)) {
          if (r[impKey]) {
            if (!bestImp || comparePriority(r.spec, r.order, bestImp.spec, bestImp.order) >= 0) {
              bestImp = { value: val, spec: r.spec, order: r.order };
            }
          } else if (
            !bestNorm ||
            comparePriority(r.spec, r.order, bestNorm.spec, bestNorm.order) >= 0
          ) {
            bestNorm = { value: val, spec: r.spec, order: r.order };
          }
        }
      } catch (_) {
        // Ignore unmatchable selectors
      }
    }
    if (bestImp) return { value: bestImp.value, source: "sheet" };
    if (el.style) {
      const inlineVal = (el.style.getPropertyValue(prop) || "").trim().toLowerCase();
      if (inlineVal) return { value: inlineVal, source: "inline" };
    }
    if (bestNorm) return { value: bestNorm.value, source: "sheet" };
    const attrVal = (el.getAttribute(prop) || "").trim().toLowerCase();
    return { value: attrVal, source: attrVal ? "attr" : "" };
  };

  const fillStateKey = (fs) =>
    fs.kind === "currentColor" ? "cc" : `rgb:${fs.rgb ? fs.rgb.join(",") : "null"}`;
  const rgbKey = (rgb) => (rgb ? rgb.join(",") : "null");

  const inspectSubtree = (
    el,
    inheritedFill,
    inheritedColorRgb,
    svgRoot,
    state,
    depth,
    fromUse = false,
    inheritedVisible = true,
    visited = new Set(),
    siblingUseCache = null,
  ) => {
    if (!el || depth > 8 || visited.has(el)) return 0;
    const tag = el.tagName.toLowerCase();
    if (tag === "defs" || tag === "clippath" || tag === "mask") return 0;
    if (!fromUse && tag === "symbol") return 0;

    const cs = getComputedStyle(el);
    const declDisp = getDeclaredProp(el, "display");
    const rawDisp = declDisp.value;
    const isDisplayNone =
      rawDisp === "none" ||
      (!fromUse && cs.display === "none") ||
      (fromUse &&
        cs.display === "none" &&
        rawDisp !== "inherit" &&
        rawDisp !== "unset" &&
        rawDisp !== "revert");
    if (isDisplayNone) return 0;

    const declVis = getDeclaredProp(el, "visibility");
    const rawVis = declVis.value;
    let effectiveVisible;
    if (!fromUse) {
      effectiveVisible = cs.visibility !== "hidden" && cs.visibility !== "collapse";
    } else if (rawVis === "hidden" || rawVis === "collapse") {
      effectiveVisible = false;
    } else if (rawVis === "visible" || rawVis === "initial") {
      effectiveVisible = true;
    } else if (
      !rawVis &&
      el.parentElement &&
      cs.visibility !== getComputedStyle(el.parentElement).visibility
    ) {
      effectiveVisible = cs.visibility !== "hidden" && cs.visibility !== "collapse";
    } else {
      effectiveVisible = inheritedVisible;
    }

    const declColor = getDeclaredProp(el, "color");
    const rawColor = declColor.value;
    let effectiveColorRgb;
    if (!fromUse) {
      effectiveColorRgb = parseRgb(cs.color);
    } else if (
      rawColor &&
      rawColor !== "inherit" &&
      rawColor !== "unset" &&
      rawColor !== "revert" &&
      rawColor !== "currentcolor"
    ) {
      if (!hasUnreadableSheet && declColor.source === "sheet") {
        const resolved = resolveCssColor(rawColor);
        effectiveColorRgb = resolved.ok ? resolved.rgb : parseRgb(cs.color);
      } else {
        effectiveColorRgb = parseRgb(cs.color);
      }
    } else if (
      !rawColor &&
      el.parentElement &&
      cs.color !== getComputedStyle(el.parentElement).color
    ) {
      effectiveColorRgb = parseRgb(cs.color);
    } else {
      effectiveColorRgb = inheritedColorRgb;
    }

    const declFill = getDeclaredProp(el, "fill");
    const rawFill = declFill.value;
    let effectiveFill;
    if (rawFill === "currentcolor") {
      if (declFill.source === "sheet" && (!fromUse || hasUnreadableSheet) && cs.fill !== cs.color) {
        effectiveFill = { kind: "rgb", rgb: parseRgb(cs.fill) };
      } else {
        effectiveFill = { kind: "currentColor", rgb: null };
      }
    } else if (
      rawFill &&
      rawFill !== "inherit" &&
      rawFill !== "unset" &&
      rawFill !== "revert"
    ) {
      if (fromUse && !hasUnreadableSheet && declFill.source === "sheet") {
        const resolved = resolveCssColor(rawFill);
        effectiveFill = { kind: "rgb", rgb: resolved.ok ? resolved.rgb : parseRgb(cs.fill) };
      } else {
        effectiveFill = { kind: "rgb", rgb: parseRgb(cs.fill) };
      }
    } else if (!fromUse) {
      if (inheritedFill.kind === "currentColor" && cs.fill === cs.color) {
        effectiveFill = { kind: "currentColor", rgb: null };
      } else {
        effectiveFill = { kind: "rgb", rgb: parseRgb(cs.fill) };
      }
    } else if (
      !rawFill &&
      el.parentElement &&
      cs.fill !== getComputedStyle(el.parentElement).fill
    ) {
      effectiveFill = { kind: "rgb", rgb: parseRgb(cs.fill) };
    } else {
      effectiveFill = inheritedFill;
    }

    const paintedFillRgb =
      effectiveFill.kind === "currentColor" ? effectiveColorRgb : effectiveFill.rgb;
    const yellow = effectiveVisible && isEuYellow(paintedFillRgb);

    if (effectiveVisible) {
      if (tag === "svg" && isEuBlue(parseRgb(cs.backgroundColor))) {
        state.hasEuBlueBg = true;
      }
      if (tag === "rect" || tag === "path" || tag === "polygon") {
        if (isEuBlue(paintedFillRgb)) state.hasEuBlueBg = true;
      }
    }
    if (tag === "rect") return 0;
    if (tag === "polygon" || tag === "circle") return yellow ? 1 : 0;
    if (tag === "path") {
      if (!yellow) return 0;
      const d = el.getAttribute("d") || "";
      const moves = d.match(/[Mm]/g);
      return Math.max(1, moves ? moves.length : 1);
    }

    visited.add(el);
    try {
      if (tag === "text" || tag === "tspan") {
        let ownStars = 0;
        if (yellow) {
          for (const n of Array.from(el.childNodes)) {
            if (n.nodeType === 3) {
              const m = (n.textContent || "").match(/[★⭐✦✶*]/g);
              if (m) ownStars += m.length;
            }
          }
        }
        let childStars = 0;
        const childUseCache = new Map();
        for (const child of Array.from(el.children)) {
          const cTag = child.tagName.toLowerCase();
          if (cTag === "defs" || cTag === "symbol" || cTag === "clippath" || cTag === "mask") {
            continue;
          }
          childStars += inspectSubtree(
            child,
            effectiveFill,
            effectiveColorRgb,
            svgRoot,
            state,
            depth + 1,
            fromUse,
            effectiveVisible,
            visited,
            childUseCache,
          );
        }
        return ownStars + childStars;
      }
      if (tag === "use") {
        const href = (el.getAttribute("href") || el.getAttribute("xlink:href") || "").trim();
        if (!href.startsWith("#")) return 0;
        const refId = href.slice(1);
        const target = svgRoot.querySelector(`#${CSS.escape(refId)}`) || document.getElementById(refId);
        if (!target) return 0;
        const tTag = target.tagName.toLowerCase();
        if (tTag === "defs" || tTag === "clippath" || tTag === "mask") return 0;
        if (siblingUseCache && !el.id) {
          let targetCache = siblingUseCache.get(target);
          if (!targetCache) {
            targetCache = new Map();
            siblingUseCache.set(target, targetCache);
          }
          const cacheKey = `${fillStateKey(effectiveFill)}|${rgbKey(effectiveColorRgb)}|${effectiveVisible ? 1 : 0}`;
          if (targetCache.has(cacheKey)) {
            return targetCache.get(cacheKey);
          }
          const res = inspectSubtree(
            target,
            effectiveFill,
            effectiveColorRgb,
            svgRoot,
            state,
            depth + 1,
            true,
            effectiveVisible,
            visited,
            null,
          );
          targetCache.set(cacheKey, res);
          return res;
        }
        return inspectSubtree(
          target,
          effectiveFill,
          effectiveColorRgb,
          svgRoot,
          state,
          depth + 1,
          true,
          effectiveVisible,
          visited,
          null,
        );
      }
      let total = 0;
      const childUseCache = new Map();
      for (const child of Array.from(el.children)) {
        const cTag = child.tagName.toLowerCase();
        if (cTag === "defs" || cTag === "symbol" || cTag === "clippath" || cTag === "mask") {
          continue;
        }
        total += inspectSubtree(
          child,
          effectiveFill,
          effectiveColorRgb,
          svgRoot,
          state,
          depth + 1,
          fromUse,
          effectiveVisible,
          visited,
          childUseCache,
        );
      }
      return total;
    } finally {
      visited.delete(el);
    }
  };

  const svgItems = [];
  for (const svg of document.querySelectorAll("svg")) {
    const dataAttrs = Array.from(svg.attributes)
      .filter((a) => a.name.startsWith("data-"))
      .map((a) => a.value)
      .join(" ");
    const titles = Array.from(svg.querySelectorAll("title")).map((t) => t.textContent || "").join(" ");
    const descs = Array.from(svg.querySelectorAll("desc")).map((d) => d.textContent || "").join(" ");

    const svgCs = getComputedStyle(svg);
    const svgColorRgb = parseRgb(svgCs.color);
    const svgDeclFill = getDeclaredProp(svg, "fill");
    const svgFillState =
      svgDeclFill.value === "currentcolor" && !(svgDeclFill.source === "sheet" && svgCs.fill !== svgCs.color)
        ? { kind: "currentColor", rgb: null }
        : { kind: "rgb", rgb: parseRgb(svgCs.fill) };
    const svgVisible = svgCs.visibility !== "hidden" && svgCs.visibility !== "collapse";

    const state = { hasEuBlueBg: false };
    if (svgCs.display !== "none") {
      const svgOwnBg = svgVisible ? parseRgb(svgCs.backgroundColor) : null;
      if (svgOwnBg !== null) {
        if (isEuBlue(svgOwnBg)) state.hasEuBlueBg = true;
      } else {
        for (let anc = svg.parentElement; anc; anc = anc.parentElement) {
          const ancCs = getComputedStyle(anc);
          if (ancCs.visibility === "hidden" || ancCs.visibility === "collapse") continue;
          const ancBg = parseRgb(ancCs.backgroundColor);
          if (ancBg !== null) {
            if (isEuBlue(ancBg)) state.hasEuBlueBg = true;
            break;
          }
        }
      }
    }

    let yellowStarCount = 0;
    if (svgCs.display !== "none") {
      const visited = new Set([svg]);
      const rootUseCache = new Map();
      for (const child of Array.from(svg.children)) {
        const cTag = child.tagName.toLowerCase();
        if (cTag === "defs" || cTag === "symbol" || cTag === "clippath" || cTag === "mask") continue;
        yellowStarCount += inspectSubtree(
          child,
          svgFillState,
          svgColorRgb,
          svg,
          state,
          0,
          false,
          svgVisible,
          visited,
          rootUseCache,
        );
      }
    }

    svgItems.push({
      id: svg.id || "",
      className: svg.getAttribute("class") || "",
      ariaLabel: svg.getAttribute("aria-label") || "",
      titleAttr: svg.getAttribute("title") || "",
      dataAttrs,
      titles,
      descs,
      hasEuBlueBg: state.hasEuBlueBg,
      yellowStarCount,
      outerSnippet: svg.outerHTML.slice(0, 140),
    });
  }

  const cssBgValues = [];
  for (const el of document.querySelectorAll("*")) {
    const inlineBg = el.style ? el.style.backgroundImage : "";
    if (inlineBg && inlineBg !== "none") cssBgValues.push(inlineBg);
    for (const pseudo of [null, "::before", "::after"]) {
      const cs = getComputedStyle(el, pseudo);
      const bg = cs.backgroundImage;
      if (bg && bg !== "none") cssBgValues.push(bg);
      const contentVal = cs.content;
      if (contentVal && contentVal.includes("url(")) {
        cssBgValues.push(contentVal);
      }
    }
  }

  const canvasItems = Array.from(document.querySelectorAll("canvas")).map((c) => ({
    id: c.id || "",
    className: typeof c.className === "string" ? c.className : "",
    ariaLabel: c.getAttribute("aria-label") || "",
    title: c.getAttribute("title") || "",
  }));

  const headerFooterText = Array.from(document.querySelectorAll("header, footer"))
    .map((el) => el.textContent || "")
    .join(" ");

  return {
    colophonCount: colophonEls.length,
    visibleColophonCount: visibleColophons.length,
    footerCount: footers.length,
    colophonText,
    footerText,
    mediaItems,
    svgItems,
    cssBgValues,
    canvasItems,
    headerFooterHasEuEmoji: headerFooterText.includes("\\u{1F1EA}\\u{1F1FA}"),
  };
}"""

_JS_ANTI_QUIZ_INSPECT: str = """() => {
  const root = document.querySelector("[data-dc-game-root]");
  if (!root) return { exists: false };

  const rootStyle = getComputedStyle(root);
  const rootRect = root.getBoundingClientRect();
  const rootVisible = (
    rootStyle.display !== "none" &&
    rootStyle.visibility !== "hidden" &&
    rootRect.width >= 100 &&
    rootRect.height >= 60
  );
  const rootTextLen = (root.innerText || "").trim().length;

  const hudActionSet = new Set([
    "hint", "undo", "reset-stage", "fullscreen", "toggle-audio", "toggle-teacher-mode",
  ]);
  const isHud = (el) => {
    if (el.closest("[data-dc-hud], [data-dc-stage-indicator], [data-dc-score], [data-dc-stars], [data-dc-feedback]")) {
      return true;
    }
    const act = el.closest("[data-dc-action]");
    if (act && hudActionSet.has((act.getAttribute("data-dc-action") || "").trim())) {
      return true;
    }
    return false;
  };
  const isVisible = (el) => {
    if (el.hasAttribute("hidden") || el.getAttribute("aria-hidden") === "true") return false;
    if (el.closest('[hidden], [aria-hidden="true"]')) return false;
    const cs = getComputedStyle(el);
    if (cs.display === "none" || cs.visibility === "hidden") return false;
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  };

  const getNormText = (el) => (el.innerText || el.textContent || "").trim().replace(/\\s+/g, " ");

  const richTypes = new Set([
    "", "text", "search", "email", "url", "number", "password", "date", "time", "color", "range",
  ]);
  const richSet = new Set();
  const radioSet = new Set();
  const navSubmitButtons = [];
  const quizChoiceButtons = [];
  const otherDomainButtons = [];

  const navRe = /^(?:controleer(?:\\s+(?:(?:mijn|je|uw|het|de)\\s+)?(?:antwoord(?:en)?|keuzes?|vraag|stelling))?|(?:bekijk|toon)\\s+(?:(?:mijn|je|uw|het|de)\\s+)?(?:(?:juiste\\s+)?antwoord(?:en)?)|(?:(?:mijn|je|uw|het|de)\\s+)?antwoord(?:en)?\\s+(?:controleren|indienen|versturen|bevestigen|bekijken|tonen)|check(?:\\s+(?:(?:my|the|mijn|je|uw|het|de)\\s+)?(?:answers?|choices?|antwoord(?:en)?|keuzes?))?|(?:volgende|vorige)(?:\\s+(?:vraag|stelling|stap|ronde|dia|slide))?|bevestig(?:\\s+(?:(?:mijn|je|uw|het|de)\\s+)?(?:antwoord(?:en)?|keuzes?))?|verstuur(?:\\s+(?:(?:mijn|je|uw|het|de)\\s+)?(?:antwoord(?:en)?|keuzes?))?|dien\\s+(?:(?:mijn|je|uw|het|de)\\s+)?(?:antwoord(?:en)?|keuzes?)\\s+in|ga\\s+verder|doorgaan|overslaan|skip|indienen|start|opnieuw|klaar|voltooi|submit(?:\\s+(?:(?:my|the)\\s+)?(?:answers?|choices?))?|next(?:\\s+(?:question|statement|slide|step))?|previous(?:\\s+(?:question|statement|slide|step))?|prev|finish|ok)$/i;
  const choicePrefixRe = /^[a-f][\\)\\.\\:]\\s+/i;
  const binaryRe = /^(waar|onwaar|juist|onjuist|ja|nee|true|false|goed|fout)$/i;
  const edgeDecorRe = /^[←→«»‹›➜➔➤▶◀▸◂✓✔<>!?.,:;\\-–—\\s]+|[←→«»‹›➜➔➤▶◀▸◂✓✔<>!?.,:;\\-–—\\s]+$/g;

  for (const el of root.querySelectorAll("*")) {
    if (isHud(el) || !isVisible(el)) continue;
    const tag = el.tagName.toLowerCase();
    const role = (el.getAttribute("role") || "").toLowerCase();

    if (tag === "input") {
      const itype = (el.getAttribute("type") || "text").toLowerCase();
      if (itype === "radio") {
        radioSet.add(el);
      } else if (itype === "checkbox" || richTypes.has(itype)) {
        richSet.add(el);
      }
      continue;
    }
    if (role === "radio") {
      radioSet.add(el);
      continue;
    }
    if (
      tag === "textarea" ||
      tag === "select" ||
      tag === "canvas" ||
      el.getAttribute("contenteditable") === "true" ||
      el.getAttribute("draggable") === "true" ||
      (tag === "summary" && el.parentElement && el.parentElement.tagName.toLowerCase() === "details") ||
      ["combobox", "listbox", "slider", "spinbutton", "switch", "checkbox", "tab", "grid", "tree", "treegrid"].includes(role)
    ) {
      richSet.add(el);
      continue;
    }
    if (tag === "svg" && el.querySelector('[tabindex], [role="button"], [data-action], a')) {
      richSet.add(el);
      continue;
    }
    if (tag === "button" || role === "button") {
      if (el.hasAttribute("aria-pressed") || el.hasAttribute("aria-expanded")) {
        richSet.add(el);
        continue;
      }
      const txt = getNormText(el);
      const normTxt = txt.replace(edgeDecorRe, "");
      if (navRe.test(normTxt)) {
        navSubmitButtons.push(txt);
      } else if (choicePrefixRe.test(txt) || binaryRe.test(normTxt)) {
        quizChoiceButtons.push(txt);
      } else {
        otherDomainButtons.push({ el, text: txt });
      }
    }
  }

  // Collapse single-button short-badge wrapper elements (e.g. <li><span>1</span><button>,
  // <div class="opt"><span>1</span><button>, nested wrappers, bare <p><button>) so flat
  // quiz lists are NOT misclassified as multi-region, while strictly preserving prose
  // paragraphs/items with inline hotspots (e.g. m02) and headed/semantic panels (e.g. m07).
  const nonCollapsibleTags = new Set([
    "ARTICLE", "SECTION", "MAIN", "ASIDE", "FIELDSET", "DETAILS", "DIALOG", "BLOCKQUOTE", "FIGURE",
  ]);
  const visibleButtonCount = (container) =>
    Array.from(container.querySelectorAll('button, [role="button"]')).filter(
      (b) => !isHud(b) && isVisible(b)
    ).length;

  const regionHosts = new Set();
  for (const item of otherDomainButtons) {
    let host = item.el.parentElement;
    while (host && host !== root) {
      if (visibleButtonCount(host) !== 1) break;
      const hostTag = host.tagName;
      if (nonCollapsibleTags.has(hostTag)) break;
      const hostRole = (host.getAttribute("role") || "").trim().toLowerCase();
      if (hostRole === "region" || hostRole === "tabpanel") break;
      if (host.querySelector("h1, h2, h3, h4, h5, h6, legend")) break;
      const hostText = getNormText(host);
      const extraTextLen = Math.max(0, hostText.length - item.text.length);
      if (hostTag === "P") {
        if (extraTextLen > 0) break;
      } else if (extraTextLen > 8) {
        break;
      }
      host = host.parentElement;
    }
    if (host) regionHosts.add(host);
  }

  let hasDomainSurface = false;
  for (const tbl of root.querySelectorAll("table")) {
    if (!isHud(tbl) && isVisible(tbl) && tbl.querySelectorAll("tr").length >= 2) {
      hasDomainSurface = true;
      break;
    }
  }
  if (!hasDomainSurface) {
    for (const svg of root.querySelectorAll("svg")) {
      if (!isHud(svg) && isVisible(svg)) {
        const sr = svg.getBoundingClientRect();
        if (
          sr.width >= 100 &&
          sr.height >= 80 &&
          svg.querySelectorAll("rect, circle, ellipse, line, polyline, polygon, path").length >= 4
        ) {
          hasDomainSurface = true;
          break;
        }
      }
    }
  }

  const hasMultiRegionWorkspace = regionHosts.size >= 2 || hasDomainSurface;

  return {
    exists: true,
    rootVisible,
    rootWidth: Math.round(rootRect.width),
    rootHeight: Math.round(rootRect.height),
    rootTextLen,
    richCount: richSet.size,
    radioCount: radioSet.size,
    navSubmitCount: navSubmitButtons.length,
    quizChoiceCount: quizChoiceButtons.length,
    otherDomainCount: otherDomainButtons.length,
    distinctRegions: regionHosts.size,
    hasDomainSurface,
    hasMultiRegionWorkspace,
    sampleChoiceTexts: quizChoiceButtons.slice(0, 6),
    sampleDomainTexts: otherDomainButtons.slice(0, 6).map((b) => b.text),
  };
}"""

_JS_GAME_SNAPSHOT: str = """(storageKey) => {
  const root = document.querySelector("[data-dc-game-root]");
  let rootText = "";
  let rootHtml = "";
  const meterValues = [];
  const svgSignature = [];
  const readonlyOutputs = [];

  if (root) {
    const clone = root.cloneNode(true);
    for (const node of clone.querySelectorAll("script, style")) {
      node.remove();
    }
    for (const ce of clone.querySelectorAll('[contenteditable="true"]')) {
      ce.textContent = "[editable]";
    }
    rootText = (clone.textContent || "").replace(/\\s+/g, " ").trim();
    rootHtml = clone.innerHTML;

    for (const m of root.querySelectorAll('meter, progress, [role="progressbar"], [role="meter"]')) {
      meterValues.push({
        tag: m.tagName.toLowerCase(),
        value: typeof m.value !== "undefined" ? String(m.value) : "",
        ariaValuenow: m.getAttribute("aria-valuenow") || "",
      });
    }
    for (const svg of root.querySelectorAll("svg")) {
      svgSignature.push(`${svg.innerHTML.length}:${svg.querySelectorAll("*").length}`);
    }
    for (const ro of root.querySelectorAll("input[readonly], output")) {
      readonlyOutputs.push(ro.tagName.toLowerCase() === "input" ? ro.value : (ro.textContent || "").trim());
    }
  }

  const readText = (sel) => {
    const el = document.querySelector(sel);
    return el ? (el.innerText || el.textContent || "").replace(/\\s+/g, " ").trim() : "";
  };

  const liveRegionText = Array.from(document.querySelectorAll("[aria-live]"))
    .map((el) => (el.innerText || el.textContent || "").replace(/\\s+/g, " ").trim())
    .filter(Boolean)
    .join(" | ");

  let storageRaw = null;
  try {
    storageRaw = window.localStorage.getItem(storageKey);
  } catch (_) {
    storageRaw = "__blocked__";
  }

  return {
    rootText,
    rootHtml,
    feedbackText: readText("[data-dc-feedback]"),
    scoreText: readText("[data-dc-score]"),
    starsText: readText("[data-dc-stars]"),
    stageText: readText("[data-dc-stage-indicator]"),
    meterValues,
    svgSignature,
    readonlyOutputs,
    liveRegionText,
    storageRaw,
  };
}"""


def _pick_numeric_value(cur_raw: str, min_raw: str, max_raw: str, step_raw: str) -> str:
    """Compute a valid numeric input value strictly within [min, max] and != cur."""
    try:
        min_v = float(min_raw) if min_raw else 0.0
    except ValueError:
        min_v = 0.0
    try:
        max_v = float(max_raw) if max_raw else 100.0
    except ValueError:
        max_v = 100.0
    if max_v <= min_v:
        max_v = min_v + 10.0
    try:
        step_v = float(step_raw) if step_raw and step_raw.lower() != "any" else 1.0
    except ValueError:
        step_v = 1.0
    if step_v <= 0:
        step_v = 1.0
    try:
        cur_v = float(cur_raw) if cur_raw != "" else min_v
    except ValueError:
        cur_v = min_v

    midpoint = (min_v + max_v) / 2.0
    raw_target = min_v + 0.75 * (max_v - min_v) if cur_v <= midpoint else min_v + 0.25 * (max_v - min_v)
    steps = round((raw_target - min_v) / step_v)
    target = min(max_v, max(min_v, min_v + steps * step_v))
    if abs(target - cur_v) < 1e-9:
        up = min_v + (steps + 1) * step_v
        down = min_v + (steps - 1) * step_v
        if up <= max_v:
            target = up
        elif down >= min_v:
            target = down
    if float(target).is_integer():
        return str(round(target))
    return f"{target:.2f}".rstrip("0").rstrip(".")


# ---------------------------------------------------------------------------
# 7. E2ETestCase Base Class
# ---------------------------------------------------------------------------


class E2ETestCase(unittest.TestCase):
    """Base unittest class managing dual ephemeral servers, Playwright Chromium, and helpers."""

    subpath_server: ClassVar[StaticSiteServer | None] = None
    root_server: ClassVar[StaticSiteServer | None] = None
    server: ClassVar[StaticSiteServer | None] = None
    _playwright: ClassVar[Playwright | None] = None
    _browser: ClassVar[Browser | None] = None
    _class_site_root: ClassVar[Path | None] = None

    @classmethod
    def _cleanup_class_resources(cls) -> None:
        browser = cls._browser
        cls._browser = None
        if browser is not None:
            with contextlib.suppress(PlaywrightError, OSError):
                browser.close()

        pw = cls._playwright
        cls._playwright = None
        if pw is not None:
            with contextlib.suppress(PlaywrightError, OSError):
                pw.stop()

        root_srv = cls.root_server
        cls.root_server = None
        if root_srv is not None:
            with contextlib.suppress(OSError):
                root_srv.stop()

        sub_srv = cls.subpath_server
        cls.subpath_server = None
        cls.server = None
        if sub_srv is not None:
            with contextlib.suppress(OSError):
                sub_srv.stop()

        cls._class_site_root = None

    @classmethod
    def setUpClass(cls) -> None:
        super().setUpClass()
        if (
            not os.environ.get("PLAYWRIGHT_BROWSERS_PATH", "").strip()
            and Path("/opt/ms-playwright").is_dir()
        ):
            os.environ["PLAYWRIGHT_BROWSERS_PATH"] = "/opt/ms-playwright"

        site_root = get_site_root()
        cls._class_site_root = site_root
        try:
            cls.subpath_server = StaticSiteServer(
                site_root, mount_prefix=DEFAULT_MOUNT_PREFIX
            ).start()
            cls.root_server = StaticSiteServer(site_root, mount_prefix="").start()
            cls.server = cls.subpath_server
            cls._playwright = sync_playwright().start()
            cls._browser = cls._playwright.chromium.launch(headless=True)
        except BaseException:
            cls._cleanup_class_resources()
            raise

    @classmethod
    def tearDownClass(cls) -> None:
        cls._cleanup_class_resources()
        super().tearDownClass()

    def setUp(self) -> None:
        super().setUp()
        self._contexts: list[BrowserContext] = []
        self._temp_servers: dict[tuple[Path, str], StaticSiteServer] = {}
        self._teacher_gate_inputs: weakref.WeakKeyDictionary[Page, ElementHandle] = (
            weakref.WeakKeyDictionary()
        )

    def tearDown(self) -> None:
        for handle in list(self._teacher_gate_inputs.values()):
            with contextlib.suppress(PlaywrightError):
                handle.dispose()
        self._teacher_gate_inputs.clear()

        for context in reversed(self._contexts):
            with contextlib.suppress(PlaywrightError, OSError):
                context.unroute_all(behavior="ignoreErrors")
            with contextlib.suppress(PlaywrightError, OSError):
                context.close()
        self._contexts.clear()

        for srv in self._temp_servers.values():
            with contextlib.suppress(OSError):
                srv.stop()
        self._temp_servers.clear()
        super().tearDown()

    @property
    def site_root(self) -> Path:
        return get_site_root()

    def _get_http_server(self, mode: str) -> StaticSiteServer:
        current_root = self.site_root
        if current_root == self._class_site_root:
            if mode == "http_subpath" and self.subpath_server is not None:
                return self.subpath_server
            if mode == "http_root" and self.root_server is not None:
                return self.root_server
        key = (current_root, mode)
        if key not in self._temp_servers:
            prefix = DEFAULT_MOUNT_PREFIX if mode == "http_subpath" else ""
            self._temp_servers[key] = StaticSiteServer(current_root, mount_prefix=prefix).start()
        return self._temp_servers[key]

    def url_for(self, rel_path: str, *, mode: str = "http_subpath") -> str:
        if mode == "http_subpath":
            return self._get_http_server("http_subpath").url_for(rel_path, subpath=True)
        if mode == "http_root":
            return self._get_http_server("http_root").url_for(rel_path, subpath=False)
        if mode == "file":
            return StaticSiteServer.file_url_for(self.site_root, rel_path)
        msg = f"Unsupported mode: {mode!r} (expected 'http_subpath', 'http_root', or 'file')"
        raise ValueError(msg)

    def assert_file_exists(self, rel_path: str) -> Path:
        """Fail loudly if rel_path does not exist under site_root (NEVER skipTest)."""
        parsed = urlsplit(rel_path)
        clean = unquote(parsed.path).lstrip("/")
        while clean.startswith("./"):
            clean = clean.removeprefix("./")
        root = self.site_root
        target = (root / clean).resolve() if clean else root
        if not target.is_relative_to(root):
            self.fail(f"Relative path escapes site_root: {rel_path!r}")
        if clean == "" or clean.endswith("/") or target.is_dir():
            target = (target / "index.html").resolve()
            if not target.is_relative_to(root):
                self.fail(f"Directory index escapes site_root: {rel_path!r}")
        if not target.is_file():
            self.fail(f"Required site file does not exist: {rel_path!r} (expected at {target})")
        return target

    def open_page(
        self,
        rel_path: str,
        *,
        mode: str = "http_subpath",
        viewport: tuple[int, int] = (1280, 720),
        block_storage: bool = False,
        disable_speech: bool = False,
        init_script: str | None = None,
        wait_until: str = "load",
    ) -> tuple[Page, PageDiagnostics]:
        """Open rel_path in a fresh isolated BrowserContext with offline firewalling."""
        if mode not in {"http_subpath", "http_root", "file"}:
            msg = f"Unsupported mode: {mode!r}"
            raise ValueError(msg)
        self.assert_file_exists(rel_path)
        if self._browser is None:
            msg = "Playwright browser is not initialized"
            raise RuntimeError(msg)

        context = self._browser.new_context(
            viewport={"width": viewport[0], "height": viewport[1]},
            locale="nl-NL",
        )
        self._contexts.append(context)

        if block_storage:
            context.add_init_script(_BLOCK_STORAGE_INIT_SCRIPT)
        if disable_speech:
            context.add_init_script(_DISABLE_SPEECH_INIT_SCRIPT)
        if init_script:
            context.add_init_script(init_script)

        page = context.new_page()
        page.set_default_timeout(15_000)

        diag = PageDiagnostics().attach(page)

        def _route_handler(route: Route) -> None:
            req_url = route.request.url
            if is_allowed_local_url(req_url):
                with contextlib.suppress(PlaywrightError):
                    route.continue_()
            else:
                diag.record_external(req_url)
                with contextlib.suppress(PlaywrightError):
                    route.abort("blockedbyclient")

        context.route("**/*", _route_handler)
        page.goto(self.url_for(rel_path, mode=mode), wait_until=wait_until, timeout=15_000)
        return page, diag

    # ------------------------------------------------------------------
    # Opaque-Box Assertion Helpers
    # ------------------------------------------------------------------

    def assert_no_horizontal_overflow(
        self,
        page: Page,
        label: str = "",
        tolerance_px: int = 2,
    ) -> None:
        """Fail if page horizontally overflows viewport, reporting top unclipped offenders."""
        metrics = page.evaluate(_JS_OVERFLOW_METRICS, tolerance_px)
        if metrics["maxScroll"] > metrics["limit"] + tolerance_px:
            ctx = f" [{label}]" if label else ""
            offender_str = (
                "; ".join(
                    f"{o['desc']} (left={o['left']}px, right={o['right']}px, width={o['width']}px)"
                    for o in metrics["offenders"]
                )
                or "none isolated (check body/html padding or root layout)"
            )
            self.fail(
                f"Horizontal overflow detected{ctx}: "
                f"docScrollWidth={metrics['docScrollWidth']}px, "
                f"bodyScrollWidth={metrics['bodyScrollWidth']}px > "
                f"viewport={metrics['limit']}px (innerWidth={metrics['innerWidth']}px, "
                f"tolerance={tolerance_px}px). Offenders: {offender_str}"
            )

    def assert_cc_by_4_and_no_eu_logo(self, page: Page, label: str = "") -> None:
        """Verify mandatory CC BY 4.0 + errata colophon and strictly zero EU flag/emblem/logo."""
        ctx = f" [{label}]" if label else ""
        audit = page.evaluate(_JS_COLOPHON_AND_EU_AUDIT)

        if audit["visibleColophonCount"] < 1:
            self.fail(
                f"Missing or hidden CC BY 4.0 colophon{ctx}: expected visible "
                f'[data-dc-colophon="cc-by-4.0"] (found {audit["colophonCount"]} total, '
                f"{audit['visibleColophonCount']} visible)."
            )
        if audit["footerCount"] < 1:
            self.fail(f"Missing semantic <footer> landmark{ctx}.")

        combined_text = re.sub(
            r"\s+", " ", f"{audit['colophonText']} {audit['footerText']}"
        ).strip()
        if not audit["colophonText"].strip():
            self.fail(f'Visible [data-dc-colophon="cc-by-4.0"] has empty text{ctx}.')

        required_checks: list[tuple[str, bool]] = [
            ("Cosgrove", bool(re.search(r"\bcosgrove\b", combined_text, re.IGNORECASE))),
            ("Cachia", bool(re.search(r"\bcachia\b", combined_text, re.IGNORECASE))),
            ("JRC144121", bool(re.search(r"\bjrc\s*144121\b", combined_text, re.IGNORECASE))),
            ("10.2760/0001149", "10.2760/0001149" in combined_text),
            ("CC BY 4.0", bool(re.search(r"\bcc[\s-]*by[\s-]*4\.0\b", combined_text, re.IGNORECASE))),
            ("DigComp 3.0", bool(re.search(r"\bdigcomp\s*3\.0\b", combined_text, re.IGNORECASE))),
            ("errata", bool(re.search(r"errat(?:a|um)", combined_text, re.IGNORECASE))),
        ]
        missing = [name for name, ok in required_checks if not ok]
        if missing:
            snippet = combined_text[:260]
            self.fail(
                f"CC BY 4.0 colophon/footer missing required attribution token(s){ctx}: "
                f"{', '.join(missing)}. Inspected text: {snippet!r}"
            )

        eu_hits = self._collect_live_eu_logo_hits(audit)
        if eu_hits:
            self.fail(
                f"Forbidden EU flag/emblem/logo detected{ctx}:\n  - " + "\n  - ".join(eu_hits)
            )

    def _collect_live_eu_logo_hits(self, audit: dict[str, Any]) -> list[str]:
        hits: list[str] = []

        for item in audit["mediaItems"]:
            tag = item["tag"]
            urls: list[str] = []
            seen_urls: set[str] = set()
            for raw_u in (item["src"], item["data"]):
                norm_u = _normalize_whatwg_url_input(raw_u)
                if norm_u and norm_u not in seen_urls:
                    seen_urls.add(norm_u)
                    urls.append(norm_u)
            if item["srcset"]:
                for raw_u in _parse_srcset_urls(item["srcset"]):
                    norm_u = _normalize_whatwg_url_input(raw_u)
                    if norm_u and norm_u not in seen_urls:
                        seen_urls.add(norm_u)
                        urls.append(norm_u)
            current_src = item.get("currentSrc", "")
            if (
                current_src
                and current_src.lower().startswith("data:")
                and current_src not in seen_urls
            ):
                seen_urls.add(current_src)
                urls.append(current_src)
            for u in urls:
                if EU_MEDIA_URL_RE.search(u):
                    hits.append(f"<{tag}> URL matched EU emblem pattern: {u!r}")
                decoded_svg = _decode_svg_data_uri(u)
                if decoded_svg:
                    reason = _detect_eu_svg_in_markup(decoded_svg)
                    if reason:
                        hits.append(f"<{tag}> decoded data:image/svg+xml -> {reason}")
            meta = " ".join(
                p for p in (item["alt"], item["title"], item["ariaLabel"], item["id"], item["className"]) if p
            )
            if meta and EU_META_TEXT_RE.search(meta):
                hits.append(f"<{tag}> metadata matched EU emblem pattern: {meta!r}")

        for svg in audit["svgItems"]:
            meta = " ".join(
                p
                for p in (
                    svg["id"],
                    svg["className"],
                    svg["ariaLabel"],
                    svg["titleAttr"],
                    svg["dataAttrs"],
                    svg["titles"],
                    svg["descs"],
                )
                if p
            )
            if meta and EU_META_TEXT_RE.search(meta):
                hits.append(f"<svg> metadata matched EU emblem pattern: {meta!r}")
            if svg["hasEuBlueBg"] and svg["yellowStarCount"] >= 12:
                hits.append(
                    f"<svg> matches EU flag structure "
                    f"(EU-blue bg + {svg['yellowStarCount']} yellow stars): {svg['outerSnippet']!r}"
                )

        seen_bg: set[str] = set()
        for bg_val in audit["cssBgValues"]:
            if bg_val in seen_bg:
                continue
            seen_bg.add(bg_val)
            for url in _extract_css_urls(bg_val):
                if EU_MEDIA_URL_RE.search(url):
                    hits.append(f"CSS background-image matched EU emblem pattern: {url!r}")
                decoded_svg = _decode_svg_data_uri(url)
                if decoded_svg:
                    reason = _detect_eu_svg_in_markup(decoded_svg)
                    if reason:
                        hits.append(f"CSS background-image data:image/svg+xml -> {reason}")

        for canvas in audit["canvasItems"]:
            meta = " ".join(
                p for p in (canvas["ariaLabel"], canvas["title"], canvas["id"], canvas["className"]) if p
            )
            if meta and EU_META_TEXT_RE.search(meta):
                hits.append(f"<canvas> metadata matched EU emblem pattern: {meta!r}")

        if audit["headerFooterHasEuEmoji"]:
            hits.append("Header/footer contains EU flag emoji (🇪🇺)")

        return hits

    def assert_no_xss_executed(self, page: Page, label: str = "") -> None:
        """Fail if window.__xss executed OR unsafe <script>/on*/javascript: nodes were injected."""
        page.wait_for_timeout(50)
        report = page.evaluate(
            """() => {
              const xssDefined = (typeof window.__xss !== "undefined");
              const injectedScripts = [];
              for (const s of document.querySelectorAll("script")) {
                if ((s.textContent || "").includes("__xss")) {
                  injectedScripts.push((s.textContent || "").slice(0, 120));
                }
              }
              const injectedHandlers = [];
              for (const el of document.querySelectorAll("*")) {
                for (const attr of Array.from(el.attributes)) {
                  const name = attr.name.toLowerCase();
                  const val = attr.value || "";
                  if (name.startsWith("on") && val.includes("__xss")) {
                    injectedHandlers.push(`<${el.tagName.toLowerCase()} ${attr.name}="${val.slice(0, 80)}">`);
                  }
                  if (
                    (name === "href" || name === "src" || name === "action") &&
                    val.trim().toLowerCase().startsWith("javascript:") &&
                    val.includes("__xss")
                  ) {
                    injectedHandlers.push(`<${el.tagName.toLowerCase()} ${attr.name}="${val.slice(0, 80)}">`);
                  }
                }
              }
              return {
                xssDefined,
                xssValue: xssDefined ? String(window.__xss) : null,
                injectedScripts,
                injectedHandlers,
              };
            }"""
        )
        violations: list[str] = []
        if report["xssDefined"]:
            violations.append(f"window.__xss was defined (value={report['xssValue']!r})")
        if report["injectedScripts"]:
            violations.append(f"injected <script> node(s): {report['injectedScripts']}")
        if report["injectedHandlers"]:
            violations.append(f"injected inline event/js-URI attribute(s): {report['injectedHandlers']}")
        if violations:
            ctx = f" [{label}]" if label else ""
            self.fail(f"XSS vulnerability detected{ctx}: " + "; ".join(violations))

    def assert_no_placeholder_text(self, text: str, label: str = "") -> None:
        """Fail if rendered visible text contains any forbidden placeholder token."""
        self.assertIsInstance(text, str, f"Expected text string for placeholder check [{label}]")
        collapsed = re.sub(r"\s+", " ", text)
        for pattern in PLACEHOLDER_PATTERNS:
            match = pattern.search(collapsed)
            if match:
                start = max(0, match.start() - 45)
                end = min(len(collapsed), match.end() + 45)
                snippet = collapsed[start:end].strip()
                ctx = f" in {label}" if label else ""
                self.fail(
                    f"Placeholder text detected{ctx}: matched {match.group(0)!r} "
                    f"(pattern {pattern.pattern!r}) in context: '...{snippet}...'"
                )

    def assert_not_passive_quiz(self, page: Page, label: str = "") -> None:
        """Verify [data-dc-game-root] renders a genuine action-first workspace, not a passive quiz."""
        ctx = f" [{label}]" if label else ""
        info = page.evaluate(_JS_ANTI_QUIZ_INSPECT)
        if not info["exists"]:
            self.fail(f"Missing [data-dc-game-root] container{ctx}.")
        if not info["rootVisible"] or info["rootTextLen"] < 20:
            self.fail(
                f"Game root [data-dc-game-root] is hidden or too sparse{ctx}: "
                f"visible={info['rootVisible']}, size={info['rootWidth']}x{info['rootHeight']}, "
                f"textLen={info['rootTextLen']}."
            )

        rich = info["richCount"]
        radios = info["radioCount"]
        nav = info["navSubmitCount"]
        choices = info["quizChoiceCount"]
        domain_btns = info["otherDomainCount"]
        total_controls = rich + radios + nav + choices + domain_btns

        if total_controls == 0:
            self.fail(f"Empty / non-interactive [data-dc-game-root]{ctx}: 0 visible domain controls.")

        if rich == 0 and radios > 0 and (domain_btns == 0 or not info["hasMultiRegionWorkspace"]):
            self.fail(
                f"Passive radio-button quiz detected{ctx}: "
                f"radioCount={radios}, richControls=0, otherDomainButtons={domain_btns}, "
                f"hasMultiRegionWorkspace={info['hasMultiRegionWorkspace']}."
            )

        if rich == 0 and radios == 0 and choices == 0 and domain_btns == 0:
            self.fail(
                f"Click-through presentation / stub button detected{ctx}: "
                f"only nav/submit controls ({nav}) present with 0 domain widgets."
            )

        if rich == 0 and choices >= 2 and (domain_btns == 0 or not info["hasMultiRegionWorkspace"]):
            self.fail(
                f"Passive choice-button quiz (A-F / Waar-Onwaar) detected{ctx}: "
                f"quizChoiceCount={choices} ({info['sampleChoiceTexts']}), richControls=0, "
                f"otherDomainButtons={domain_btns}, "
                f"hasMultiRegionWorkspace={info['hasMultiRegionWorkspace']}."
            )

        if (
            rich == 0
            and radios == 0
            and 1 <= domain_btns <= 5
            and not info["hasMultiRegionWorkspace"]
        ):
            self.fail(
                f"Flat static choice-button list detected{ctx}: "
                f"otherDomainButtons={domain_btns} ({info['sampleDomainTexts']}), "
                f"distinctRegions={info['distinctRegions']}, hasDomainSurface={info['hasDomainSurface']}, "
                f"richControls=0."
            )

    # ------------------------------------------------------------------
    # Teacher Mode, Storage & Adaptive Gameplay Interaction Helpers
    # ------------------------------------------------------------------

    def _set_remembered_teacher_input(
        self, page: Page, handle: ElementHandle | None
    ) -> None:
        prev = self._teacher_gate_inputs.get(page)
        if prev is not None and prev is not handle:
            with contextlib.suppress(PlaywrightError):
                prev.dispose()
        if handle is None:
            self._teacher_gate_inputs.pop(page, None)
        else:
            self._teacher_gate_inputs[page] = handle

    def _get_remembered_teacher_input(self, page: Page) -> ElementHandle | None:
        handle = self._teacher_gate_inputs.get(page)
        if handle is None:
            return None
        with contextlib.suppress(PlaywrightError):
            ok = bool(handle.evaluate(_JS_CHECK_REMEMBERED_INPUT))
            if ok and handle.is_visible() and handle.is_enabled():
                return handle
        self._set_remembered_teacher_input(page, None)
        return None

    def unlock_teacher_mode(
        self,
        page: Page,
        code: str = "docent",
        *,
        expect_unlocked: bool = True,
    ) -> dict[str, Any]:
        """Unlock Docentmodus via native dialog OR inline modal/form without leaking listeners."""
        toggle = page.locator('[data-dc-action="toggle-teacher-mode"]').first
        if toggle.count() == 0:
            self.fail('Missing [data-dc-action="toggle-teacher-mode"] button.')

        dialogs_seen: list[dict[str, str]] = []

        def _on_dialog(dialog: Dialog) -> None:
            dialogs_seen.append({"type": dialog.type, "message": dialog.message})
            with contextlib.suppress(PlaywrightError):
                if dialog.type == "prompt":
                    dialog.accept(code)
                else:
                    dialog.accept()

        page.on("dialog", _on_dialog)
        pre_click_snapshot: JSHandle | None = None
        try:
            guide = page.locator("[data-dc-teacher-guide]").first
            guide_visible = guide.count() > 0 and guide.is_visible()
            if not guide_visible and self._has_open_inline_teacher_gate(page, toggle):
                self._complete_inline_teacher_gate(page, code, toggle=toggle)
                page.wait_for_timeout(150)
            else:
                with contextlib.suppress(PlaywrightError):
                    pre_click_snapshot = page.evaluate_handle(_JS_CAPTURE_PRE_CLICK_INPUTS)
                toggle.click(timeout=5_000)
                page.wait_for_timeout(150)

                if not dialogs_seen and not (guide.count() > 0 and guide.is_visible()):
                    self._complete_inline_teacher_gate(
                        page,
                        code,
                        toggle=toggle,
                        pre_click_snapshot=pre_click_snapshot,
                    )
                    page.wait_for_timeout(150)
        finally:
            if pre_click_snapshot is not None:
                with contextlib.suppress(PlaywrightError):
                    pre_click_snapshot.dispose()
            with contextlib.suppress(PlaywrightError):
                page.remove_listener("dialog", _on_dialog)

        guide = page.locator("[data-dc-teacher-guide]").first
        unlocked = guide.count() > 0 and guide.is_visible()
        if unlocked:
            self._set_remembered_teacher_input(page, None)
        guide_text_len = len(guide.inner_text(timeout=2_000).strip()) if unlocked else 0

        if expect_unlocked:
            if not unlocked:
                self.fail(
                    f"Teacher guide [data-dc-teacher-guide] did not become visible "
                    f"after unlocking with code={code!r} (dialogs={dialogs_seen})."
                )
            if guide_text_len == 0:
                self.fail(
                    "Teacher guide [data-dc-teacher-guide] became visible but has empty text."
                )

        return {
            "unlocked": unlocked,
            "dialogs": dialogs_seen,
            "guide_text_len": guide_text_len,
        }

    def _find_visible_teacher_modal(self, page: Page) -> Locator | None:
        modal_tiers = (
            "[data-dc-teacher-modal]:visible",
            'dialog[open], [role="dialog"]:visible, [role="alertdialog"]:visible',
        )
        excluded_js = f"el => Boolean(el.closest({json.dumps(_TEACHER_EXCLUDED_ANCESTORS)}))"
        for selector in modal_tiers:
            modals = page.locator(selector)
            for idx in range(modals.count()):
                if idx >= modals.count():
                    break
                cand = modals.nth(idx)
                if cand.count() == 0:
                    continue
                with contextlib.suppress(PlaywrightError):
                    if cand.is_visible() and not bool(
                        cand.evaluate(excluded_js, timeout=2_000)
                    ):
                        return cand
        return None

    def _find_standalone_teacher_input(
        self,
        page: Page,
        *,
        toggle: Locator | None = None,
        allow_generic: bool = True,
        pre_click_snapshot: JSHandle | None = None,
    ) -> ElementHandle | None:
        toggle_handle: ElementHandle | None = None
        if toggle is not None:
            with contextlib.suppress(PlaywrightError):
                toggle_handle = toggle.element_handle(timeout=2_000)
        result_handle: JSHandle | None = None
        try:
            result_handle = page.evaluate_handle(
                _JS_FIND_TEACHER_INPUT,
                {
                    "toggle": toggle_handle,
                    "allowGeneric": allow_generic,
                    "preSnap": pre_click_snapshot,
                },
            )
            el = result_handle.as_element()
            if el is None:
                return None
            if el.is_visible() and el.is_enabled():
                result_handle = None  # ownership transferred to caller
                return el
            return None
        except PlaywrightError:
            return None
        finally:
            if result_handle is not None:
                with contextlib.suppress(PlaywrightError):
                    result_handle.dispose()
            if toggle_handle is not None:
                with contextlib.suppress(PlaywrightError):
                    toggle_handle.dispose()

    def _has_open_inline_teacher_gate(
        self, page: Page, toggle: Locator | None = None
    ) -> bool:
        if self._find_visible_teacher_modal(page) is not None:
            return True
        if self._get_remembered_teacher_input(page) is not None:
            return True
        if toggle is None:
            toggle = page.locator('[data-dc-action="toggle-teacher-mode"]').first

        tier1 = self._find_standalone_teacher_input(
            page, toggle=toggle, allow_generic=False
        )
        if tier1 is not None:
            with contextlib.suppress(PlaywrightError):
                tier1.dispose()
            return True

        expanded = False
        with contextlib.suppress(PlaywrightError):
            if toggle.count() > 0:
                expanded = (
                    (toggle.get_attribute("aria-expanded", timeout=2_000) or "")
                    .strip()
                    .lower()
                    == "true"
                )
        if expanded:
            generic = self._find_standalone_teacher_input(
                page, toggle=toggle, allow_generic=True
            )
            if generic is not None:
                with contextlib.suppress(PlaywrightError):
                    generic.dispose()
                return True
        return False

    def _click_positive_teacher_button_in_handle(
        self, container: ElementHandle
    ) -> bool:
        btn_handle: JSHandle | None = None
        try:
            btn_handle = container.evaluate_handle(_JS_FIND_POSITIVE_TEACHER_BUTTON)
            btn = btn_handle.as_element()
            if btn is None:
                return False
            btn.click(timeout=2_000)
            return True
        except PlaywrightError:
            return False
        finally:
            if btn_handle is not None:
                with contextlib.suppress(PlaywrightError):
                    btn_handle.dispose()

    def _click_positive_teacher_button(self, container: Locator) -> bool:
        container_handle: ElementHandle | None = None
        try:
            container_handle = container.element_handle(timeout=2_000)
            if container_handle is None:
                return False
            return self._click_positive_teacher_button_in_handle(container_handle)
        except PlaywrightError:
            return False
        finally:
            if container_handle is not None:
                with contextlib.suppress(PlaywrightError):
                    container_handle.dispose()

    def _complete_inline_teacher_gate(
        self,
        page: Page,
        code: str,
        *,
        toggle: Locator | None = None,
        pre_click_snapshot: JSHandle | None = None,
    ) -> None:
        modal = self._find_visible_teacher_modal(page)
        if modal is not None:
            preferred_inp = modal.locator(
                'input[data-dc-teacher-code]:not([disabled]):not([readonly]):visible, '
                'input[type="password"]:not([disabled]):not([readonly]):visible, '
                'input[placeholder*="code" i]:not([disabled]):not([readonly]):visible, '
                'input[name*="docent" i]:not([disabled]):not([readonly]):visible'
            ).first
            if preferred_inp.count() > 0 and preferred_inp.is_visible():
                inp = preferred_inp
            else:
                inp = modal.locator(
                    'input:not([type="hidden"]):not([type="checkbox"]):not([type="radio"])'
                    ':not([type="submit"]):not([type="button"]):not([type="reset"])'
                    ':not([type="file"]):not([type="image"]):not([disabled]):not([readonly]):visible'
                ).first
            has_input = inp.count() > 0 and inp.is_visible()
            if has_input:
                with contextlib.suppress(PlaywrightError):
                    inp.fill(code, timeout=2_000)
            if not self._click_positive_teacher_button(modal) and has_input:
                with contextlib.suppress(PlaywrightError):
                    inp.press("Enter", timeout=2_000)
            return

        standalone_inp: ElementHandle | None = None
        if pre_click_snapshot is None:
            standalone_inp = self._get_remembered_teacher_input(page)
        if standalone_inp is None:
            standalone_inp = self._find_standalone_teacher_input(
                page,
                toggle=toggle,
                allow_generic=True,
                pre_click_snapshot=pre_click_snapshot,
            )
        if standalone_inp is not None:
            self._set_remembered_teacher_input(page, standalone_inp)
            with contextlib.suppress(PlaywrightError):
                standalone_inp.fill(code, timeout=2_000)
            clicked = False
            action_container_js: JSHandle | None = None
            try:
                with contextlib.suppress(PlaywrightError):
                    action_container_js = standalone_inp.evaluate_handle(
                        _JS_FIND_SAFE_ACTION_CONTAINER
                    )
                    action_container = action_container_js.as_element()
                    if action_container is not None:
                        clicked = self._click_positive_teacher_button_in_handle(
                            action_container
                        )
            finally:
                if action_container_js is not None:
                    with contextlib.suppress(PlaywrightError):
                        action_container_js.dispose()
            if not clicked:
                with contextlib.suppress(PlaywrightError):
                    standalone_inp.press("Enter", timeout=2_000)
            return

        if pre_click_snapshot is not None and toggle is not None:
            tog_handle: ElementHandle | None = None
            ctrl_js: JSHandle | None = None
            try:
                with contextlib.suppress(PlaywrightError):
                    tog_handle = toggle.element_handle(timeout=2_000)
                    if tog_handle is not None:
                        ctrl_js = page.evaluate_handle(
                            _JS_FIND_ARIA_CONTROLS_GATE, tog_handle
                        )
                        ctrl_el = ctrl_js.as_element()
                        if ctrl_el is not None:
                            self._click_positive_teacher_button_in_handle(ctrl_el)
            finally:
                if ctrl_js is not None:
                    with contextlib.suppress(PlaywrightError):
                        ctrl_js.dispose()
                if tog_handle is not None:
                    with contextlib.suppress(PlaywrightError):
                        tog_handle.dispose()

    def get_storage_state(self, page: Page) -> dict[str, Any] | None:
        """Read and parse digcomp3_mbo_v1_state from localStorage; fail on corruption."""
        res = page.evaluate(
            """(key) => {
              try {
                return { status: "ok", raw: window.localStorage.getItem(key) };
              } catch (err) {
                return { status: "blocked", error: `${err.name}: ${err.message}` };
              }
            }""",
            STORAGE_KEY,
        )
        if res["status"] == "blocked":
            return None
        raw = res["raw"]
        if raw is None:
            return None
        try:
            parsed = json.loads(raw)
        except json.JSONDecodeError as exc:
            self.fail(
                f"Corrupted JSON in localStorage[{STORAGE_KEY!r}]: {exc} (raw={raw[:160]!r})"
            )
        if not isinstance(parsed, dict):
            self.fail(
                f"Expected JSON object in localStorage[{STORAGE_KEY!r}], got {type(parsed).__name__}"
            )
        return parsed

    def set_storage_state(
        self,
        page: Page,
        state_dict: dict[str, Any] | None,
        *,
        reload: bool = False,
    ) -> None:
        """Write or clear digcomp3_mbo_v1_state in localStorage and verify readback."""
        if state_dict is None:
            res = page.evaluate(
                """(key) => {
                  try {
                    window.localStorage.removeItem(key);
                    return { ok: true, readback: window.localStorage.getItem(key) };
                  } catch (err) {
                    return { ok: false, error: `${err.name}: ${err.message}` };
                  }
                }""",
                STORAGE_KEY,
            )
            if not res["ok"] or res["readback"] is not None:
                self.fail(f"Failed to clear localStorage[{STORAGE_KEY!r}]: {res}")
        else:
            self.assertIsInstance(state_dict, dict, "state_dict must be a dict or None")
            payload = json.dumps(state_dict, ensure_ascii=False)
            res = page.evaluate(
                """([key, val]) => {
                  try {
                    window.localStorage.setItem(key, val);
                    return { ok: true, readback: window.localStorage.getItem(key) };
                  } catch (err) {
                    return { ok: false, error: `${err.name}: ${err.message}` };
                  }
                }""",
                [STORAGE_KEY, payload],
            )
            if not res["ok"] or res["readback"] != payload:
                self.fail(f"Failed to persist localStorage[{STORAGE_KEY!r}]: {res}")
        if reload:
            page.reload(wait_until="load")

    def _capture_game_snapshot(self, page: Page) -> dict[str, Any]:
        raw = page.evaluate(_JS_GAME_SNAPSHOT, STORAGE_KEY)
        html_hash = hashlib.sha256(raw["rootHtml"].encode("utf-8")).hexdigest()[:16]
        return {
            "rootText": raw["rootText"],
            "rootHtmlHash": html_hash,
            "feedbackText": raw["feedbackText"],
            "scoreText": raw["scoreText"],
            "starsText": raw["starsText"],
            "stageText": raw["stageText"],
            "meterValues": raw["meterValues"],
            "svgSignature": raw["svgSignature"],
            "readonlyOutputs": raw["readonlyOutputs"],
            "liveRegionText": raw["liveRegionText"],
            "storageRaw": raw["storageRaw"],
        }

    def _resolve_effective_engine(self, page: Page, engine_id: str) -> str:
        if engine_id != "capstone":
            return engine_id
        sub = page.evaluate(
            """() => {
              const root = document.querySelector("[data-dc-game-root]");
              if (!root) return "";
              const direct = root.getAttribute("data-dc-sub-engine");
              if (direct) return direct;
              const child = root.querySelector("[data-dc-sub-engine]");
              return child ? (child.getAttribute("data-dc-sub-engine") || "") : "";
            }"""
        )
        return sub if sub in _ENGINE_SAMPLE_INPUTS else "capstone"

    def _is_safe_domain_control(self, locator: Locator) -> bool:
        try:
            if locator.count() == 0:
                return False
            if not locator.is_visible():
                return False
            if not locator.is_enabled(timeout=2_000):
                return False
            return not bool(locator.evaluate(_JS_IS_HUD_OR_EXCLUDED, timeout=2_000))
        except PlaywrightError:
            return False

    def _act_on_inputs(self, root: Locator, sample_text: str, actions: list[str]) -> None:
        inputs = root.locator(
            'input:not([type="hidden"]):not([type="checkbox"]):not([type="radio"])'
            ':not([type="range"]):not([type="submit"]):not([type="button"])'
            ':not([type="reset"]):not([type="file"]):not([type="image"]), '
            'textarea, [contenteditable="true"]'
        )
        acted = 0
        for idx in range(inputs.count()):
            if acted >= 2 or idx >= inputs.count():
                break
            loc = inputs.nth(idx)
            if loc.count() == 0 or not self._is_safe_domain_control(loc):
                continue
            with contextlib.suppress(PlaywrightError):
                meta = loc.evaluate(
                    """(el) => ({
                      tag: el.tagName.toLowerCase(),
                      type: (el.getAttribute("type") || "text").toLowerCase(),
                      readonly: el.hasAttribute("readonly"),
                      ce: el.getAttribute("contenteditable") === "true",
                      val: typeof el.value === "string" ? el.value : (el.textContent || ""),
                      min: el.getAttribute("min") || "",
                      max: el.getAttribute("max") || "",
                      step: el.getAttribute("step") || "",
                    })""",
                    timeout=2_000,
                )
                if meta["readonly"]:
                    continue
                if meta["ce"]:
                    loc.click(timeout=2_000)
                    loc.fill(sample_text, timeout=2_000)
                    loc.blur(timeout=2_000)
                    actions.append(f"contenteditable:{sample_text[:24]}")
                    acted += 1
                    continue
                itype = meta["type"] if meta["tag"] == "input" else "textarea"
                if itype == "number":
                    val = _pick_numeric_value(meta["val"], meta["min"], meta["max"], meta["step"])
                elif itype == "color":
                    val = "#1d4ed8" if meta["val"].lower() == "#111827" else "#111827"
                elif itype == "date":
                    val = "2026-07-01" if meta["val"] == "2026-06-15" else "2026-06-15"
                elif itype == "time":
                    val = "15:00" if meta["val"] == "14:30" else "14:30"
                elif itype == "email":
                    val = "stage@voorbeeld-mbo.nl"
                elif itype == "url":
                    val = "https://voorbeeld-mbo.nl"
                else:
                    val = f"{sample_text} 2" if meta["val"].strip() == sample_text else sample_text
                loc.fill(val, timeout=2_000)
                loc.dispatch_event("change", timeout=2_000)
                actions.append(f"fill:{itype}={val[:24]}")
                acted += 1

    def _act_on_ranges(self, root: Locator, actions: list[str]) -> None:
        ranges = root.locator('input[type="range"]')
        acted = 0
        for idx in range(ranges.count()):
            if acted >= 2 or idx >= ranges.count():
                break
            loc = ranges.nth(idx)
            if loc.count() == 0 or not self._is_safe_domain_control(loc):
                continue
            with contextlib.suppress(PlaywrightError):
                meta = loc.evaluate(
                    """(el) => ({
                      val: el.value || "0",
                      min: el.min || "0",
                      max: el.max || "100",
                      step: el.step || "1",
                    })""",
                    timeout=2_000,
                )
                target = _pick_numeric_value(meta["val"], meta["min"], meta["max"], meta["step"])
                loc.fill(target, timeout=2_000)
                actions.append(f"range:{target}")
                acted += 1

        if acted == 0:
            aria_sliders = root.locator('[role="slider"]')
            for idx in range(aria_sliders.count()):
                if acted >= 1 or idx >= aria_sliders.count():
                    break
                loc = aria_sliders.nth(idx)
                if loc.count() == 0 or not self._is_safe_domain_control(loc):
                    continue
                with contextlib.suppress(PlaywrightError):
                    loc.focus(timeout=2_000)
                    loc.press("ArrowRight", timeout=2_000)
                    actions.append("aria-slider:ArrowRight")
                    acted += 1

    def _act_on_selects(self, root: Locator, actions: list[str]) -> None:
        selects = root.locator("select")
        acted = 0
        for idx in range(selects.count()):
            if acted >= 2 or idx >= selects.count():
                break
            loc = selects.nth(idx)
            if loc.count() == 0 or not self._is_safe_domain_control(loc):
                continue
            with contextlib.suppress(PlaywrightError):
                target_idx = loc.evaluate(
                    """(sel) => {
                      const cur = sel.selectedIndex;
                      let fallback = -1;
                      for (let i = 0; i < sel.options.length; i++) {
                        const opt = sel.options[i];
                        if (i === cur || opt.disabled) continue;
                        if (opt.value !== "") return i;
                        if (fallback === -1) fallback = i;
                      }
                      return fallback;
                    }""",
                    timeout=2_000,
                )
                if isinstance(target_idx, int) and target_idx >= 0:
                    loc.select_option(index=target_idx, timeout=2_000)
                    actions.append(f"select:index={target_idx}")
                    acted += 1

    def _act_on_toggles(self, root: Locator, actions: list[str]) -> None:
        toggles = root.locator('input[type="checkbox"], [role="switch"], [role="checkbox"]')
        acted = 0
        for idx in range(toggles.count()):
            if acted >= 2 or idx >= toggles.count():
                break
            loc = toggles.nth(idx)
            if loc.count() == 0:
                continue
            with contextlib.suppress(PlaywrightError):
                if bool(loc.evaluate(_JS_IS_HUD_OR_EXCLUDED, timeout=2_000)):
                    continue
                if not loc.is_enabled(timeout=2_000):
                    continue
                if loc.is_visible():
                    loc.click(timeout=2_000)
                    actions.append(f"toggle:{idx}")
                    acted += 1
                    continue
                # Fallback for visually hidden native checkboxes styled via <label for="...">
                cb_id = loc.get_attribute("id", timeout=2_000) or ""
                if cb_id:
                    lbl = root.locator(f'label[for="{cb_id}"]').first
                    if lbl.count() > 0 and lbl.is_visible():
                        lbl.click(timeout=2_000)
                        actions.append(f"toggle-label:{cb_id}")
                        acted += 1

    def _act_on_buttons(self, root: Locator, actions: list[str]) -> None:
        clicked_texts: list[str] = []

        # Click #1: unselected tab, stateful toggle button, <details><summary>, or non-primary domain button
        priority_selectors = (
            '[role="tab"][aria-selected="false"]',
            "button[aria-pressed]",
            "button[aria-expanded]",
            "details > summary",
        )
        clicked_first = False
        for sel in priority_selectors:
            if clicked_first:
                break
            candidates = root.locator(sel)
            for idx in range(candidates.count()):
                if idx >= candidates.count():
                    break
                loc = candidates.nth(idx)
                if loc.count() == 0 or not self._is_safe_domain_control(loc):
                    continue
                with contextlib.suppress(PlaywrightError):
                    txt = (loc.inner_text(timeout=2_000) or "").strip()
                    if _EXCLUDED_BUTTON_TEXT_RE.match(txt):
                        continue
                    loc.click(timeout=2_000)
                    actions.append(f"click:{txt[:28] or sel}")
                    clicked_texts.append(txt.lower())
                    clicked_first = True
                    break

        if not clicked_first:
            buttons = root.locator('button, [role="button"]')
            for idx in range(buttons.count()):
                if idx >= buttons.count():
                    break
                loc = buttons.nth(idx)
                if loc.count() == 0 or not self._is_safe_domain_control(loc):
                    continue
                with contextlib.suppress(PlaywrightError):
                    txt = (loc.inner_text(timeout=2_000) or "").strip()
                    if _EXCLUDED_BUTTON_TEXT_RE.match(txt) or _PRIMARY_ACTION_BUTTON_RE.search(txt):
                        continue
                    loc.click(timeout=2_000)
                    actions.append(f"click-domain:{txt[:28]}")
                    clicked_texts.append(txt.lower())
                    clicked_first = True
                    break

        # Click #2: primary evaluation/execution/apply/search/generate button
        buttons = root.locator('button, [role="button"]')
        for idx in range(buttons.count()):
            if idx >= buttons.count():
                break
            loc = buttons.nth(idx)
            if loc.count() == 0 or not self._is_safe_domain_control(loc):
                continue
            with contextlib.suppress(PlaywrightError):
                txt = (loc.inner_text(timeout=2_000) or "").strip()
                if _EXCLUDED_BUTTON_TEXT_RE.match(txt):
                    continue
                if txt.lower() in clicked_texts:
                    continue
                if _PRIMARY_ACTION_BUTTON_RE.search(txt):
                    loc.click(timeout=2_000)
                    actions.append(f"click-primary:{txt[:28]}")
                    break

    def interact_with_game_action(
        self,
        page: Page,
        engine_id: str,
        *,
        require_mutation: bool = True,
    ) -> dict[str, Any]:
        """Perform genuine opaque-box browser actions inside [data-dc-game-root] and verify mutation."""
        root = page.locator("[data-dc-game-root]").first
        if root.count() == 0 or not root.is_visible():
            self.fail(f"Cannot interact with engine {engine_id!r}: [data-dc-game-root] missing/hidden.")

        effective_engine = self._resolve_effective_engine(page, engine_id)
        sample_text = _ENGINE_SAMPLE_INPUTS.get(effective_engine, "veiligheid stage controle")

        before = self._capture_game_snapshot(page)
        actions_performed: list[str] = []

        self._act_on_inputs(root, sample_text, actions_performed)
        self._act_on_ranges(root, actions_performed)
        self._act_on_selects(root, actions_performed)
        self._act_on_toggles(root, actions_performed)
        self._act_on_buttons(root, actions_performed)

        if not actions_performed:
            fallback = root.locator('[draggable="true"], [role="option"], [role="treeitem"]')
            for idx in range(fallback.count()):
                if idx >= fallback.count():
                    break
                loc = fallback.nth(idx)
                if loc.count() == 0:
                    continue
                if self._is_safe_domain_control(loc):
                    with contextlib.suppress(PlaywrightError):
                        loc.click(timeout=2_000)
                        actions_performed.append(f"click-widget:{idx}")
                        break

        page.wait_for_timeout(120)
        after = self._capture_game_snapshot(page)

        signal_map: list[tuple[str, str]] = [
            ("root_text", "rootText"),
            ("root_dom", "rootHtmlHash"),
            ("feedback", "feedbackText"),
            ("score", "scoreText"),
            ("stars", "starsText"),
            ("stage", "stageText"),
            ("meters", "meterValues"),
            ("svg", "svgSignature"),
            ("readonly_outputs", "readonlyOutputs"),
            ("aria_live", "liveRegionText"),
            ("storage", "storageRaw"),
        ]
        changed_signals = [
            sig_name for sig_name, key in signal_map if before[key] != after[key]
        ]

        if require_mutation:
            if not actions_performed:
                self.fail(
                    f"No interactable non-HUD domain controls found for engine {engine_id!r} "
                    f"inside [data-dc-game-root]."
                )
            if not changed_signals:
                self.fail(
                    f"Game UI did not mutate state after real user actions for engine {engine_id!r} "
                    f"(actions={actions_performed}; before_feedback={before['feedbackText']!r}, "
                    f"after_feedback={after['feedbackText']!r}, before_hash={before['rootHtmlHash']}, "
                    f"after_hash={after['rootHtmlHash']})."
                )

        return {
            "engine_id": engine_id,
            "actions_performed": actions_performed,
            "changed_signals": changed_signals,
            "mutated": len(changed_signals) > 0,
            "before": before,
            "after": after,
        }


# ---------------------------------------------------------------------------
# 8. Pure-Stdlib Static HTML & JavaScript Analyzers
# ---------------------------------------------------------------------------

_PASSIVE_LINK_RELS: frozenset[str] = frozenset(
    {"license", "canonical", "author", "help", "external"}
)

_SKIP_RELATIVE_SCHEMES: frozenset[str] = frozenset(
    {"http", "https", "mailto", "tel", "data", "blob", "javascript", "about", "sms", "ftp"}
)


def _is_external_url(val: str) -> bool:
    low = _normalize_whatwg_url_input(val).lower()
    return low.startswith(("http://", "https://", "//"))


class _StaticHtmlInspector(HTMLParser):
    """Stdlib HTMLParser auditing static HTML files for offline/subpath/CC-BY compliance."""

    def __init__(self, file_path: Path, site_root: Path) -> None:
        super().__init__(convert_charrefs=True)
        self.file_path = file_path
        self.site_root = site_root
        self.lang: str | None = None
        self._seen_html: bool = False
        self.has_doctype: bool = False
        self.module_scripts: list[str] = []
        self.external_assets: list[dict[str, str]] = []
        self.external_links: list[str] = []
        self.root_absolute_paths: list[dict[str, str]] = []
        self.broken_relative_refs: list[dict[str, str]] = []
        self.directory_links: list[dict[str, str]] = []
        self.eu_emblem_hits: list[dict[str, str]] = []
        self.inline_css_external_urls: list[str] = []
        self.scripts: list[dict[str, Any]] = []
        self.issues: list[str] = []

        self._in_style: bool = False
        self._in_script: bool = False
        self._style_chunks: list[str] = []
        self._svg_depth: int = 0
        self._svg_chunks: list[str] = []
        self._html_style_stack: list[_HtmlAncestor] = []
        self._page_styles: list[str] = []
        self._svg_ancestors: tuple[_HtmlAncestor, ...] = ()
        self._pending_svgs: list[tuple[str, tuple[_HtmlAncestor, ...]]] = []

    def handle_decl(self, decl: str) -> None:
        if decl.strip().lower().startswith("doctype html"):
            self.has_doctype = True

    def _record_external_asset(self, tag: str, attr: str, url: str) -> None:
        self.external_assets.append({"tag": tag, "attr": attr, "url": url})
        self.issues.append(f"External runtime asset <{tag} {attr}={url!r}>")

    def _record_root_absolute(self, tag: str, attr: str, value: str) -> None:
        self.root_absolute_paths.append({"tag": tag, "attr": attr, "value": value})
        self.issues.append(f"Root-absolute path <{tag} {attr}={value!r}> breaks /Digcomp3.0/ and file://")

    def _check_relative_ref(self, tag: str, attr: str, value: str) -> None:
        val = _normalize_whatwg_url_input(value)
        if not val or val.startswith(("/", "//")):
            return
        parsed = urlsplit(val)
        if parsed.scheme.lower() in _SKIP_RELATIVE_SCHEMES:
            return
        rel_part = unquote(parsed.path)
        if not rel_part:
            return
        try:
            resolved = (self.file_path.parent / rel_part).resolve()
            in_root = resolved.is_relative_to(self.site_root)
            is_dir = resolved.is_dir() if in_root else False
            is_file = resolved.is_file() if in_root and not is_dir else False
            dir_index_ok = (
                is_dir
                and (resolved / "index.html").is_file()
                and (resolved / "index.html").resolve().is_relative_to(self.site_root)
            )
        except (OSError, ValueError) as exc:
            self.broken_relative_refs.append(
                {
                    "tag": tag,
                    "attr": attr,
                    "value": val,
                    "resolved": rel_part,
                    "reason": "invalid_path",
                }
            )
            self.issues.append(
                f"Invalid relative reference ({exc.__class__.__name__}): <{tag} {attr}={val[:80]!r}>"
            )
            return

        if not in_root:
            entry = {
                "tag": tag,
                "attr": attr,
                "value": val,
                "resolved": str(resolved),
                "reason": "escapes_site_root",
            }
            self.broken_relative_refs.append(entry)
            self.issues.append(f"Relative path escapes site_root: <{tag} {attr}={val!r}>")
            return
        if is_dir:
            if tag == "a" and dir_index_ok:
                self.directory_links.append({"tag": tag, "attr": attr, "value": val})
            else:
                reason = "directory_without_index" if tag == "a" else "asset_is_directory"
                self.broken_relative_refs.append(
                    {
                        "tag": tag,
                        "attr": attr,
                        "value": val,
                        "resolved": str(resolved),
                        "reason": reason,
                    }
                )
                self.issues.append(f"Broken relative reference ({reason}): <{tag} {attr}={val!r}>")
            return
        if not is_file:
            self.broken_relative_refs.append(
                {
                    "tag": tag,
                    "attr": attr,
                    "value": val,
                    "resolved": str(resolved),
                    "reason": "missing_file",
                }
            )
            self.issues.append(f"Missing relative target: <{tag} {attr}={val!r}> -> {resolved}")

    def _inspect_css_block(self, css_text: str, source_tag: str) -> None:
        for url in _extract_css_urls(css_text):
            stripped = _normalize_whatwg_url_input(url)
            if not stripped:
                continue
            if _is_external_url(stripped):
                self.inline_css_external_urls.append(stripped)
                self._record_external_asset(source_tag, "css-url", stripped)
            elif stripped.startswith("/"):
                self._record_root_absolute(source_tag, "css-url", stripped)
            elif not stripped.startswith("#"):
                self._check_relative_ref(source_tag, "css-url", stripped)
            if EU_MEDIA_URL_RE.search(stripped):
                self.eu_emblem_hits.append(
                    {"tag": source_tag, "reason": "css_eu_media_url", "detail": stripped}
                )
                self.issues.append(f"Forbidden EU emblem URL in {source_tag} CSS: {stripped!r}")
            decoded_svg = _decode_svg_data_uri(stripped)
            if decoded_svg:
                reason = _detect_eu_svg_in_markup(decoded_svg)
                if reason:
                    self.eu_emblem_hits.append(
                        {"tag": source_tag, "reason": reason, "detail": stripped[:120]}
                    )
                    self.issues.append(f"Forbidden EU emblem data-URI SVG in {source_tag}: {reason}")

    def _inspect_url_attr(
        self,
        tag: str,
        attr: str,
        value: str,
        *,
        allow_external_link: bool = False,
    ) -> None:
        val = _normalize_whatwg_url_input(value)
        if not val:
            return
        if val.startswith("//"):
            self._record_external_asset(tag, attr, val)
            return
        if val.startswith("/"):
            self._record_root_absolute(tag, attr, val)
            return
        if val.lower().startswith(("http://", "https://")):
            if allow_external_link:
                self.external_links.append(val)
            else:
                self._record_external_asset(tag, attr, val)
            return
        self._check_relative_ref(tag, attr, val)

    def _inspect_media_eu(self, tag: str, attrs: dict[str, str]) -> None:
        url_candidates: list[str] = []
        seen_urls: set[str] = set()
        for raw_u in (attrs.get("src", ""), attrs.get("data", "")):
            norm_u = _normalize_whatwg_url_input(raw_u)
            if norm_u and norm_u not in seen_urls:
                seen_urls.add(norm_u)
                url_candidates.append(norm_u)
        if attrs.get("srcset"):
            for raw_u in _parse_srcset_urls(attrs["srcset"]):
                norm_u = _normalize_whatwg_url_input(raw_u)
                if norm_u and norm_u not in seen_urls:
                    seen_urls.add(norm_u)
                    url_candidates.append(norm_u)
        for u in url_candidates:
            if EU_MEDIA_URL_RE.search(u):
                self.eu_emblem_hits.append({"tag": tag, "reason": "eu_media_url", "detail": u})
                self.issues.append(f"Forbidden EU emblem media URL in <{tag}>: {u!r}")
            decoded = _decode_svg_data_uri(u)
            if decoded:
                reason = _detect_eu_svg_in_markup(decoded)
                if reason:
                    self.eu_emblem_hits.append({"tag": tag, "reason": reason, "detail": u[:120]})
                    self.issues.append(f"Forbidden EU emblem data-URI SVG in <{tag}>: {reason}")
        meta = " ".join(
            attrs.get(k, "") for k in ("alt", "title", "aria-label", "id", "class") if attrs.get(k)
        )
        if meta and EU_META_TEXT_RE.search(meta):
            self.eu_emblem_hits.append({"tag": tag, "reason": "eu_meta_text", "detail": meta})
            self.issues.append(f"Forbidden EU emblem metadata in <{tag}>: {meta!r}")

    def _serialize_start_tag(self, tag: str, attrs_list: list[tuple[str, str | None]], self_closing: bool) -> str:
        parts = [f"<{tag}"]
        for k, v in attrs_list:
            if v is None:
                parts.append(f" {k}")
            else:
                parts.append(f' {k}="{html.escape(v, quote=True)}"')
        parts.append("/>" if self_closing else ">")
        return "".join(parts)

    def _inspect_tag(self, tag_l: str, attrs: dict[str, str], raw_attrs: dict[str, str | None]) -> None:
        if tag_l == "html" and not self._seen_html:
            self._seen_html = True
            lang_val = raw_attrs.get("lang")
            self.lang = _strip_html_ascii_ws(lang_val) if lang_val is not None else None

        style_val = attrs.get("style", "")
        if style_val:
            self._inspect_css_block(style_val, f"{tag_l}[style]")

        if tag_l == "script":
            src = raw_attrs.get("src")
            stype = raw_attrs.get("type")
            self.scripts.append(
                {
                    "src": src,
                    "type": stype,
                    "defer": "defer" in raw_attrs,
                }
            )
            if _strip_html_ascii_ws(stype or "").lower() == "module":
                label = src or "<inline type='module'>"
                self.module_scripts.append(label)
                self.issues.append(f"Disallowed <script type='module'> ({label})")
            if src:
                self._inspect_url_attr("script", "src", src)
            return

        if tag_l == "link":
            rel_tokens = {tok for tok in attrs.get("rel", "").lower().split() if tok}
            href = attrs.get("href", "")
            if "modulepreload" in rel_tokens:
                label = href or "<modulepreload>"
                self.module_scripts.append(label)
                self.issues.append(f"Disallowed <link rel='modulepreload'> ({label})")
            if href:
                is_passive = bool(rel_tokens) and rel_tokens.issubset(_PASSIVE_LINK_RELS)
                self._inspect_url_attr("link", "href", href, allow_external_link=is_passive)
            if attrs.get("imagesrcset"):
                for candidate_url in _parse_srcset_urls(attrs["imagesrcset"]):
                    self._inspect_url_attr("link", "imagesrcset", candidate_url)
                    norm_u = _normalize_whatwg_url_input(candidate_url)
                    if norm_u and EU_MEDIA_URL_RE.search(norm_u):
                        self.eu_emblem_hits.append(
                            {"tag": "link", "reason": "eu_media_url", "detail": norm_u}
                        )
                        self.issues.append(
                            f"Forbidden EU emblem media URL in <link>: {norm_u!r}"
                        )
                    decoded = _decode_svg_data_uri(norm_u) if norm_u else None
                    if decoded:
                        reason = _detect_eu_svg_in_markup(decoded)
                        if reason:
                            self.eu_emblem_hits.append(
                                {
                                    "tag": "link",
                                    "reason": reason,
                                    "detail": norm_u[:120],
                                }
                            )
                            self.issues.append(
                                f"Forbidden EU emblem data-URI SVG in <link>: {reason}"
                            )
            return

        if tag_l in {"a", "area"}:
            if attrs.get("href"):
                self._inspect_url_attr(tag_l, "href", attrs["href"], allow_external_link=True)
            return

        if tag_l in {"img", "source", "audio", "video", "iframe", "embed"}:
            if attrs.get("src"):
                self._inspect_url_attr(tag_l, "src", attrs["src"])
            if attrs.get("poster"):
                self._inspect_url_attr(tag_l, "poster", attrs["poster"])
            if attrs.get("srcset"):
                for candidate_url in _parse_srcset_urls(attrs["srcset"]):
                    self._inspect_url_attr(tag_l, "srcset", candidate_url)
            if tag_l in {"img", "source", "embed"}:
                self._inspect_media_eu(tag_l, attrs)
            return

        if tag_l == "object":
            if attrs.get("data"):
                self._inspect_url_attr("object", "data", attrs["data"])
            self._inspect_media_eu("object", attrs)
            return

        if tag_l == "input" and attrs.get("type", "").lower() == "image":
            if attrs.get("src"):
                self._inspect_url_attr("input", "src", attrs["src"])
            self._inspect_media_eu("input", attrs)
            return

        if tag_l == "form" and attrs.get("action"):
            self._inspect_url_attr("form", "action", attrs["action"])

    def handle_starttag(self, tag: str, attrs_list: list[tuple[str, str | None]]) -> None:
        tag_l = tag.lower()
        raw_attrs = {k.lower(): v for k, v in attrs_list}
        attrs = {k: (v or "") for k, v in raw_attrs.items()}

        if self._svg_depth == 0:
            _auto_close_html_stack(self._html_style_stack, tag_l)
            if tag_l != "svg" and tag_l not in _HTML_VOID_TAGS:
                style_val = attrs.get("style", "")
                in_color = _extract_style_prop_with_priority(style_val, "color")
                in_bg = _extract_bg_prop_with_priority(style_val)
                in_vis = _extract_style_prop_with_priority(style_val, "visibility")
                self._html_style_stack.append(
                    _HtmlAncestor(
                        tag=tag_l,
                        el_id=attrs.get("id", "").strip(),
                        classes=frozenset(c for c in attrs.get("class", "").split() if c),
                        inline_color=(
                            (in_color[0].strip().lower(), in_color[1])
                            if in_color is not None
                            else None
                        ),
                        inline_bg=(
                            (in_bg[0].strip().lower(), in_bg[1])
                            if in_bg is not None
                            else None
                        ),
                        inline_visibility=(
                            (in_vis[0].strip().lower(), in_vis[1])
                            if in_vis is not None
                            else None
                        ),
                    )
                )

        if tag_l == "svg":
            if self._svg_depth == 0:
                self._svg_chunks = []
                self._svg_ancestors = tuple(self._html_style_stack)
            self._svg_depth += 1
        if self._svg_depth > 0:
            self._svg_chunks.append(self._serialize_start_tag(tag_l, attrs_list, self_closing=False))

        if tag_l == "style":
            self._in_style = True
            self._style_chunks = []
        elif tag_l == "script":
            self._in_script = True

        self._inspect_tag(tag_l, attrs, raw_attrs)

    def handle_startendtag(self, tag: str, attrs_list: list[tuple[str, str | None]]) -> None:
        tag_l = tag.lower()
        raw_attrs = {k.lower(): v for k, v in attrs_list}
        attrs = {k: (v or "") for k, v in raw_attrs.items()}

        if self._svg_depth == 0:
            _auto_close_html_stack(self._html_style_stack, tag_l)

        if tag_l == "svg":
            svg_markup = self._serialize_start_tag(tag_l, attrs_list, self_closing=True)
            if self._svg_depth > 0:
                self._svg_chunks.append(svg_markup)
            else:
                self._svg_ancestors = tuple(self._html_style_stack)
                self._finalize_svg(svg_markup)
        elif self._svg_depth > 0:
            self._svg_chunks.append(self._serialize_start_tag(tag_l, attrs_list, self_closing=True))

        self._inspect_tag(tag_l, attrs, raw_attrs)

    def handle_data(self, data: str) -> None:
        if self._svg_depth > 0:
            self._svg_chunks.append(html.escape(data, quote=False))
        if self._in_style:
            self._style_chunks.append(data)
            return
        if not self._in_script and EU_FLAG_EMOJI in data:
            self.eu_emblem_hits.append(
                {"tag": "text", "reason": "eu_flag_emoji", "detail": data.strip()[:80]}
            )
            self.issues.append("Forbidden EU flag emoji (🇪🇺) in HTML text")

    def _finalize_svg(self, svg_markup: str) -> None:
        self._pending_svgs.append((svg_markup, self._svg_ancestors))

    def handle_endtag(self, tag: str) -> None:
        tag_l = tag.lower()
        if tag_l == "style" and self._in_style:
            self._in_style = False
            css_text = "".join(self._style_chunks)
            self._inspect_css_block(css_text, "style")
            self._page_styles.append(css_text)
            self._style_chunks = []
        elif tag_l == "script":
            self._in_script = False

        if self._svg_depth > 0:
            self._svg_chunks.append(f"</{tag_l}>")
            if tag_l == "svg":
                self._svg_depth -= 1
                if self._svg_depth == 0:
                    self._finalize_svg("".join(self._svg_chunks))
                    self._svg_chunks = []
        elif tag_l != "svg" and tag_l not in _HTML_VOID_TAGS:
            stop_tags = _HTML_BUTTON_SCOPE_BOUNDARIES if tag_l == "p" else ()
            for idx in range(len(self._html_style_stack) - 1, -1, -1):
                cur_tag = self._html_style_stack[idx].tag
                if cur_tag == tag_l:
                    del self._html_style_stack[idx:]
                    break
                if stop_tags and cur_tag in stop_tags:
                    break

    def close(self) -> None:
        super().close()
        if self._in_style and self._style_chunks:
            self._in_style = False
            css_text = "".join(self._style_chunks)
            self._inspect_css_block(css_text, "style")
            self._page_styles.append(css_text)
            self._style_chunks = []
        if self._svg_depth > 0 and self._svg_chunks:
            self._finalize_svg("".join(self._svg_chunks))
            self._svg_chunks = []
            self._svg_depth = 0
        pending = self._pending_svgs
        self._pending_svgs = []
        if not pending:
            return
        page_css = "\n".join(self._page_styles)
        parsed_page_rules = _parse_css_rules(page_css) if page_css else []
        for svg_markup, ancestors in pending:
            inherited_color, parent_eu_blue_bg, inherited_visible = _resolve_html_ancestors_style(
                ancestors, parsed_page_rules
            )
            html_ancestor_metas = tuple((a.tag, a.el_id, a.classes) for a in ancestors)
            reason = _detect_eu_svg_in_markup(
                svg_markup,
                inherited_color=inherited_color,
                parent_eu_blue_bg=parent_eu_blue_bg,
                inherited_visible=inherited_visible,
                page_css=page_css,
                parsed_page_rules=parsed_page_rules,
                html_ancestors=html_ancestor_metas,
                skip_embedded_styles=True,
            )
            if reason:
                self.eu_emblem_hits.append(
                    {"tag": "svg", "reason": reason, "detail": svg_markup[:140]}
                )
                self.issues.append(f"Forbidden EU emblem inline <svg>: {reason}")


def inspect_html_file(path: Path | str, site_root: Path | str) -> dict[str, Any]:
    """Statically inspect an HTML file for lang, module scripts, assets, paths, and EU logos."""
    file_path = Path(path).resolve()
    root_resolved = Path(site_root).resolve()
    content = file_path.read_text(encoding="utf-8")

    inspector = _StaticHtmlInspector(file_path, root_resolved)
    inspector.feed(content)
    inspector.close()

    if inspector.lang is None or inspector.lang.lower() != "nl":
        inspector.issues.append(f'Expected <html lang="nl">, found {inspector.lang!r}')

    rel_display = (
        file_path.relative_to(root_resolved).as_posix()
        if file_path.is_relative_to(root_resolved)
        else str(file_path)
    )
    return {
        "path": rel_display,
        "lang": inspector.lang,
        "has_doctype": inspector.has_doctype,
        "module_scripts": inspector.module_scripts,
        "external_assets": inspector.external_assets,
        "external_links": inspector.external_links,
        "root_absolute_paths": inspector.root_absolute_paths,
        "broken_relative_refs": inspector.broken_relative_refs,
        "directory_links": inspector.directory_links,
        "eu_emblem_hits": inspector.eu_emblem_hits,
        "inline_css_external_urls": inspector.inline_css_external_urls,
        "scripts": inspector.scripts,
        "issues": inspector.issues,
    }


# ---------------------------------------------------------------------------
# 9. Dual-Stream Pure-Stdlib JavaScript Static Analyzer
# ---------------------------------------------------------------------------

_CDN_HOSTS_RE: re.Pattern[str] = re.compile(
    r"(?:cdn\.jsdelivr\.net|unpkg\.com|fonts\.googleapis\.com|fonts\.gstatic\.com|"
    r"cdnjs\.cloudflare\.com|ajax\.googleapis\.com|code\.jquery\.com|"
    r"stackpath\.bootstrapcdn\.com|maxcdn\.bootstrapcdn\.com|esm\.sh|"
    r"cdn\.skypack\.dev|skypack\.dev|googletagmanager\.com|"
    r"google-analytics\.com|cdn\.tailwindcss\.com|ga\.jspm\.io)",
    re.IGNORECASE,
)

_JS_FETCH_RE: re.Pattern[str] = re.compile(
    r"(?:"
    r"(?<![.\w$])fetch\s*+(?:\?\.\s*+)?\("
    r"|\b(?:window|globalThis|self)\s*+(?:\?\.|\.)\s*+fetch\s*+(?:\?\.\s*+)?\("
    r"|(?<![.\w$\])])\((?>[^()]*,)?\s*+(?:(?<![.\w$])fetch|\b(?:window|globalThis|self)\s*+(?:\?\.|\.)\s*+fetch)\s*+\)\s*+(?:\?\.\s*+)?\("
    r")"
)
_JS_XHR_RE: re.Pattern[str] = re.compile(r"\bnew\s+XMLHttpRequest\s*\(")
_JS_DYN_IMPORT_RE: re.Pattern[str] = re.compile(r"(?<![.\w$])import\s*\(")
_JS_STATIC_IMPORT_CODE_RE: re.Pattern[str] = re.compile(r"^\s*import\b")
_JS_STATIC_IMPORT_FULL_RE: re.Pattern[str] = re.compile(r"""^\s*import\s+(?:[\w*{]|['"])""")
_JS_STATIC_EXPORT_RE: re.Pattern[str] = re.compile(
    r"^\s*export\s+(?:default\b|const\b|let\b|var\b|function\b|async\s+function\b|class\b|\{|\*)"
)
_JS_PROTOCOL_GUARD_RE: re.Pattern[str] = re.compile(
    r"\bprotocol\b.*(?:file:|https?)",
    re.IGNORECASE,
)

_REGEX_PREV_KEYWORDS: frozenset[str] = frozenset(
    {
        "return",
        "case",
        "throw",
        "in",
        "of",
        "typeof",
        "void",
        "delete",
        "new",
        "else",
        "do",
        "yield",
        "await",
    }
)

_REGEX_PREV_PUNCT: frozenset[str] = frozenset("([{:;,?=!&|^~+-*%<>}")
_STMT_COND_KEYWORDS: frozenset[str] = frozenset({"if", "while", "for", "with"})
# ECMA-262 §12.3 LineTerminator code points (<CR> is pre-normalized to <LF>).
_JS_LINE_TERMINATORS: frozenset[str] = frozenset({"\n", "\u2028", "\u2029"})


def _can_start_regex(prev_token: str | None) -> bool:
    if prev_token is None:
        return True
    if prev_token in {"++", "--"}:
        return False
    if prev_token == ")_STMT":
        return True
    if prev_token in _REGEX_PREV_KEYWORDS:
        return True
    return prev_token[-1] in _REGEX_PREV_PUNCT


def _consume_quoted_string(source: str, idx: int, quote_ch: str) -> tuple[int, str, str]:
    n = len(source)
    nc_parts = [quote_ch]
    co_parts = [" "]
    idx += 1
    while idx < n:
        ch = source[idx]
        if ch == "\n":
            nc_parts.append("\n")
            co_parts.append("\n")
            idx += 1
            break
        if ch == "\\" and idx + 1 < n:
            nxt = source[idx + 1]
            nc_parts.append(ch + nxt)
            co_parts.append(" \n" if nxt == "\n" else "  ")
            idx += 2
            continue
        nc_parts.append(ch)
        co_parts.append(" ")
        idx += 1
        if ch == quote_ch:
            break
    return idx, "".join(nc_parts), "".join(co_parts)


def _consume_regex_literal(source: str, idx: int) -> tuple[int, str, str]:
    n = len(source)
    nc_parts = ["/"]
    co_parts = [" "]
    idx += 1
    in_char_class = False
    while idx < n:
        ch = source[idx]
        if ch in _JS_LINE_TERMINATORS:
            pad = "\n" if ch == "\n" else " "
            nc_parts.append(pad)
            co_parts.append(pad)
            idx += 1
            break
        if ch == "\\" and idx + 1 < n:
            nxt = source[idx + 1]
            if nxt in _JS_LINE_TERMINATORS:
                pad = "\n" if nxt == "\n" else " "
                nc_parts.append(ch + pad)
                co_parts.append(" " + pad)
                idx += 2
                break
            nc_parts.append(ch + nxt)
            co_parts.append("  ")
            idx += 2
            continue
        nc_parts.append(ch)
        co_parts.append(" ")
        idx += 1
        if ch == "[":
            in_char_class = True
        elif ch == "]":
            in_char_class = False
        elif ch == "/" and not in_char_class:
            while idx < n and source[idx].isalpha():
                nc_parts.append(source[idx])
                co_parts.append(" ")
                idx += 1
            break
    return idx, "".join(nc_parts), "".join(co_parts)


def _lex_js_dual_streams(source: str) -> tuple[str, str]:
    """Single-pass line-preserving JS lexer returning (code_no_comments, code_only)."""
    source = source.replace("\r\n", "\n").replace("\r", "\n")
    n = len(source)
    i = 0
    nc_out: list[str] = []
    co_out: list[str] = []
    prev_token: str | None = None
    # Stack entries mark template-expression brace depth; top entry decrements on '}'.
    template_expr_braces: list[int] = []
    # Stack entries record whether '(' opened a statement condition header (if/while/for/with).
    paren_is_stmt_cond: list[bool] = []
    in_template_text = False

    while i < n:
        ch = source[i]
        nxt = source[i + 1] if i + 1 < n else ""

        if in_template_text:
            if ch == "\\" and i + 1 < n:
                nc_out.append(ch + nxt)
                co_out.append(" \n" if nxt == "\n" else "  ")
                i += 2
                continue
            if ch == "`":
                nc_out.append("`")
                co_out.append(" ")
                in_template_text = False
                prev_token = "LITERAL"
                i += 1
                continue
            if ch == "$" and nxt == "{":
                nc_out.append("${")
                co_out.append("${")
                template_expr_braces.append(1)
                in_template_text = False
                prev_token = "{"
                i += 2
                continue
            nc_out.append(ch)
            co_out.append("\n" if ch == "\n" else " ")
            i += 1
            continue

        # Line comment (ECMA-262 §12.3: terminates on <LF>, <LS> U+2028, <PS> U+2029;
        # <CR> is already normalized to <LF> above)
        if ch == "/" and nxt == "/":
            i += 2
            nc_out.append("  ")
            co_out.append("  ")
            while i < n and source[i] not in _JS_LINE_TERMINATORS:
                nc_out.append(" ")
                co_out.append(" ")
                i += 1
            continue

        # Block comment
        if ch == "/" and nxt == "*":
            i += 2
            nc_out.append("  ")
            co_out.append("  ")
            while i < n:
                if source[i] == "*" and i + 1 < n and source[i + 1] == "/":
                    nc_out.append("  ")
                    co_out.append("  ")
                    i += 2
                    break
                pad = "\n" if source[i] == "\n" else " "
                nc_out.append(pad)
                co_out.append(pad)
                i += 1
            continue

        # Single or double quoted string
        if ch in {"'", '"'}:
            i, nc_seg, co_seg = _consume_quoted_string(source, i, ch)
            nc_out.append(nc_seg)
            co_out.append(co_seg)
            prev_token = "LITERAL"
            continue

        # Template literal start
        if ch == "`":
            nc_out.append("`")
            co_out.append(" ")
            in_template_text = True
            i += 1
            continue

        # Regex literal vs division operator
        if ch == "/" and _can_start_regex(prev_token):
            i, nc_seg, co_seg = _consume_regex_literal(source, i)
            nc_out.append(nc_seg)
            co_out.append(co_seg)
            prev_token = "LITERAL"
            continue

        # Track nested braces inside template expressions
        if ch == "{":
            if template_expr_braces:
                template_expr_braces[-1] += 1
            nc_out.append(ch)
            co_out.append(ch)
            prev_token = "{"
            i += 1
            continue

        if ch == "}":
            nc_out.append(ch)
            co_out.append(ch)
            if template_expr_braces:
                template_expr_braces[-1] -= 1
                if template_expr_braces[-1] == 0:
                    template_expr_braces.pop()
                    in_template_text = True
            prev_token = "}"
            i += 1
            continue

        # Track statement-condition parens (if/while/for/with) so `if (x) /re/.test(y)` lexes as regex
        if ch == "(":
            paren_is_stmt_cond.append(prev_token in _STMT_COND_KEYWORDS)
            nc_out.append(ch)
            co_out.append(ch)
            prev_token = "("
            i += 1
            continue

        if ch == ")":
            is_cond = paren_is_stmt_cond.pop() if paren_is_stmt_cond else False
            nc_out.append(ch)
            co_out.append(ch)
            prev_token = ")_STMT" if is_cond else ")"
            i += 1
            continue

        # Two-character increment/decrement operators (postfix x++ / 2 is division, not regex)
        if (ch == "+" and nxt == "+") or (ch == "-" and nxt == "-"):
            tok = ch + nxt
            nc_out.append(tok)
            co_out.append(tok)
            prev_token = tok
            i += 2
            continue

        # Identifier / keyword
        if ch.isalpha() or ch in {"_", "$"}:
            start = i
            while i < n and (source[i].isalnum() or source[i] in {"_", "$"}):
                i += 1
            word = source[start:i]
            nc_out.append(word)
            co_out.append(word)
            prev_token = word
            continue

        # Whitespace (normalize ECMA-262 <LS>/<PS> to space to preserve \n-only line counts)
        if ch.isspace():
            ws = " " if ch in {"\u2028", "\u2029"} else ch
            nc_out.append(ws)
            co_out.append(ws)
            i += 1
            continue

        # Punctuation / digits
        nc_out.append(ch)
        co_out.append(ch)
        prev_token = ch
        i += 1

    return "".join(nc_out), "".join(co_out)


def scan_js_for_disallowed_file_protocol_patterns(js_path: Path | str) -> list[str]:
    """Scan a JS file for unguarded fetch/XHR, external CDN hosts, and ES module syntax."""
    path = Path(js_path)
    source = path.read_text(encoding="utf-8").replace("\r\n", "\n").replace("\r", "\n")
    code_no_comments, code_only = _lex_js_dual_streams(source)

    nc_lines = code_no_comments.split("\n")
    co_lines = code_only.split("\n")
    is_classic_js = path.suffix.lower() != ".mjs"
    violations: list[str] = []

    for idx, (nc_line, co_line) in enumerate(zip(nc_lines, co_lines, strict=True), start=1):
        cdn_match = _CDN_HOSTS_RE.search(nc_line)
        if cdn_match:
            violations.append(f"{path.name}:{idx}: external CDN/tracker host {cdn_match.group(0)!r}")

        guard_window = "\n".join(nc_lines[max(0, idx - 4) : idx])
        has_protocol_guard = bool(_JS_PROTOCOL_GUARD_RE.search(guard_window))

        if _JS_FETCH_RE.search(co_line) and not has_protocol_guard:
            violations.append(f"{path.name}:{idx}: unguarded runtime fetch() fails under file://")

        if _JS_XHR_RE.search(co_line) and not has_protocol_guard:
            violations.append(
                f"{path.name}:{idx}: unguarded XMLHttpRequest() fails under file://"
            )

        if _JS_DYN_IMPORT_RE.search(co_line):
            violations.append(
                f"{path.name}:{idx}: dynamic ES module import() disallowed under file://"
            )

        if is_classic_js:
            if _JS_STATIC_IMPORT_CODE_RE.match(co_line) and _JS_STATIC_IMPORT_FULL_RE.match(nc_line):
                violations.append(
                    f"{path.name}:{idx}: static ES module import disallowed in classic .js script"
                )
            elif _JS_STATIC_EXPORT_RE.match(co_line):
                violations.append(
                    f"{path.name}:{idx}: static ES module export disallowed in classic .js script"
                )

    return violations
