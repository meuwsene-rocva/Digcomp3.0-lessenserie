/**
 * DigComp 3.0 MBO Lessenserie — Core Platform Utilities
 * XSS-safe DOM factory, relative path resolver, AVG-proof Store with memory fallback,
 * deterministic Lesbewijs verification codes, A11y manager, CC BY 4.0 colophon & inline modals.
 */
(function (global) {
  'use strict';

  var DigComp = (global.DigComp = global.DigComp || {});

  var STORAGE_KEY = 'digcomp3_mbo_v1_state';
  var SCHEMA_VERSION = 1;
  var MAX_IMPORT_BYTES = 524288;
  var SVG_NS = 'http://www.w3.org/2000/svg';

  var LESSON_ID_RE = /^(?:n1-w([1-5])|n([2-4])-p([1-5])-w([1-5]))$/;
  var VERIFICATION_CODE_RE = /^DC3-N[1-4]P[0-5]W[1-5]-[A-F0-9]{4}$/;
  var SAFE_HTML_TAG_RE = /^[a-z][a-z0-9-]*$/;
  var SAFE_SVG_TAG_RE = /^[a-zA-Z][a-zA-Z0-9-]*$/;

  var FORBIDDEN_HTML_TAGS = {
    script: true,
    iframe: true,
    object: true,
    embed: true,
    link: true,
    meta: true,
    base: true,
    style: true
  };

  var FORBIDDEN_SVG_TAGS = {
    script: true,
    foreignobject: true,
    style: true,
    animate: true,
    set: true,
    animatemotion: true,
    animatetransform: true,
    animatecolor: true,
    discard: true,
    handler: true,
    listener: true
  };

  var BLOCKED_ATTRS = {
    innerhtml: true,
    outerhtml: true,
    srcdoc: true
  };

  var URL_ATTRS = {
    href: true,
    src: true,
    action: true,
    formaction: true,
    'xlink:href': true
  };

  var BOOLEAN_ATTRS = {
    disabled: 'disabled',
    hidden: 'hidden',
    checked: 'checked',
    selected: 'selected',
    readonly: 'readOnly',
    required: 'required',
    open: 'open',
    multiple: 'multiple',
    novalidate: 'noValidate',
    autofocus: 'autofocus'
  };

  var FORBIDDEN_KEYS = Object.create(null);
  FORBIDDEN_KEYS['__proto__'] = true;
  FORBIDDEN_KEYS.constructor = true;
  FORBIDDEN_KEYS.prototype = true;

  var VALID_REFLECTION_KEYS = Object.create(null);
  VALID_REFLECTION_KEYS.good = true;
  VALID_REFLECTION_KEYS.learned = true;
  VALID_REFLECTION_KEYS.apply = true;
  VALID_REFLECTION_KEYS.q1 = true;
  VALID_REFLECTION_KEYS.q2 = true;
  VALID_REFLECTION_KEYS.q3 = true;
  VALID_REFLECTION_KEYS.savedAt = true;

  function isForbiddenKey(key) {
    return typeof key === 'string' && Boolean(FORBIDDEN_KEYS[key]);
  }

  var VALID_FONT_SCALES = {
    normal: true,
    large: true,
    xlarge: true
  };

  var VALID_STATUSES = {
    not_started: true,
    in_progress: true,
    completed: true
  };

  var TOP_LEVEL_IMPORT_KEYS = {
    schemaVersion: true,
    updatedAt: true,
    exportedAt: true,
    student: true,
    prefs: true,
    lessons: true
  };

  function hasOwn(obj, key) {
    return Object.prototype.hasOwnProperty.call(obj, key);
  }

  function isPlainObject(val) {
    if (!val || typeof val !== 'object' || Array.isArray(val)) {
      return false;
    }
    if (Object.prototype.toString.call(val) !== '[object Object]') {
      return false;
    }
    var proto = Object.getPrototypeOf(val);
    return proto === null || Object.getPrototypeOf(proto) === null;
  }

  function hasForbiddenKeysDeep(value, depth) {
    var d = depth || 0;
    if (d > 24) {
      return true;
    }
    if (!value || typeof value !== 'object') {
      return false;
    }
    if (Array.isArray(value)) {
      for (var i = 0; i < value.length; i += 1) {
        if (hasForbiddenKeysDeep(value[i], d + 1)) {
          return true;
        }
      }
      return false;
    }
    var names = Object.getOwnPropertyNames(value);
    for (var j = 0; j < names.length; j += 1) {
      var k = names[j];
      if (isForbiddenKey(k)) {
        return true;
      }
      if (hasForbiddenKeysDeep(value[k], d + 1)) {
        return true;
      }
    }
    return false;
  }

  function utf8ByteLength(str) {
    if (typeof global.TextEncoder === 'function') {
      try {
        return new global.TextEncoder().encode(str).length;
      } catch {
        // Fall back to pure-JS UTF-8 byte counter
      }
    }
    var bytes = 0;
    for (var i = 0; i < str.length; i += 1) {
      var code = str.charCodeAt(i);
      if (code < 0x80) {
        bytes += 1;
      } else if (code < 0x800) {
        bytes += 2;
      } else if (code >= 0xd800 && code <= 0xdbff && i + 1 < str.length) {
        var next = str.charCodeAt(i + 1);
        if (next >= 0xdc00 && next <= 0xdfff) {
          bytes += 4;
          i += 1;
        } else {
          bytes += 3;
        }
      } else {
        bytes += 3;
      }
    }
    return bytes;
  }

  function trimAndCap(val, maxLen) {
    if (typeof val !== 'string') {
      return '';
    }
    var cleaned = val.trim();
    return cleaned.length > maxLen ? cleaned.slice(0, maxLen) : cleaned;
  }

  function clampInt(val, min, max, fallback) {
    var num = Number(val);
    if (!Number.isFinite(num)) {
      return fallback;
    }
    var truncated = Math.trunc(num);
    if (truncated < min) {
      return min;
    }
    if (truncated > max) {
      return max;
    }
    return truncated;
  }

  function clampNumber(val, min, max, fallback) {
    var num = Number(val);
    if (!Number.isFinite(num)) {
      return fallback;
    }
    if (num < min) {
      return min;
    }
    if (num > max) {
      return max;
    }
    return num;
  }

  function hasDangerousScheme(raw) {
    if (typeof raw !== 'string') {
      return false;
    }
    var stripped = raw.replace(/[\u0000-\u001F\u007F\s]+/g, '');
    return /^(?:javascript|vbscript|data|file):/i.test(stripped);
  }

  function stripLeadingRelPrefix(raw) {
    var s = raw.replace(/\\/g, '/').trim();
    var prev = null;
    while (s !== prev) {
      prev = s;
      s = s.replace(/^[\u0000-\u001F\u007F\s]+/, '');
      s = s.replace(/^\/+/, '');
      if (s.indexOf('./') === 0) {
        s = s.slice(2);
      }
    }
    return s;
  }

  function sanitizeUrl(rawUrl) {
    if (typeof rawUrl !== 'string') {
      return '#';
    }
    var trimmed = rawUrl.trim();
    if (!trimmed) {
      return '#';
    }
    var stripped = trimmed.replace(/[\u0000-\u001F\u007F\s]+/g, '');
    if (!stripped) {
      return '#';
    }
    if (hasDangerousScheme(stripped)) {
      return '#';
    }
    return trimmed;
  }

  function resolvePath(rootPath, targetRelPath) {
    var rawTarget = typeof targetRelPath === 'string' ? targetRelPath.trim() : '';
    var rawRoot = typeof rootPath === 'string' ? rootPath.trim() : '';

    if (hasDangerousScheme(rawRoot) || hasDangerousScheme(rawTarget)) {
      return '#';
    }

    var normRoot = rawRoot.replace(/\\/g, '/');
    if (hasDangerousScheme(normRoot)) {
      return '#';
    }

    var cleanedRoot =
      normRoot && normRoot !== '.' && normRoot !== './' ? stripLeadingRelPrefix(normRoot) : '';
    if (hasDangerousScheme(cleanedRoot)) {
      return '#';
    }

    if (rawTarget.charAt(0) === '#' || rawTarget.charAt(0) === '?') {
      return rawTarget;
    }

    var normTarget = rawTarget.replace(/\\/g, '/');
    if (hasDangerousScheme(normTarget)) {
      return '#';
    }

    var target = stripLeadingRelPrefix(normTarget);
    if (hasDangerousScheme(target)) {
      return '#';
    }

    var prefix = '';
    if (cleanedRoot) {
      prefix = cleanedRoot;
      if (prefix.charAt(prefix.length - 1) !== '/') {
        prefix += '/';
      }
    }

    if (!prefix && !target) {
      return './';
    }
    var combined = prefix + target;
    if (hasDangerousScheme(combined)) {
      return '#';
    }
    return combined;
  }

  function appendChildren(node, children, doc) {
    if (children === null || children === undefined || typeof children === 'boolean') {
      return;
    }
    if (Array.isArray(children)) {
      for (var i = 0; i < children.length; i += 1) {
        appendChildren(node, children[i], doc);
      }
      return;
    }
    if (typeof children === 'object' && typeof children.nodeType === 'number') {
      node.appendChild(children);
      return;
    }
    node.appendChild(doc.createTextNode(String(children)));
  }

  function applyAttributes(node, attrs, isSvg) {
    if (!attrs || typeof attrs !== 'object') {
      return;
    }
    var keys = Object.keys(attrs);
    for (var i = 0; i < keys.length; i += 1) {
      var key = keys[i];
      var val = attrs[key];
      if (val === null || val === undefined) {
        continue;
      }
      var lower = key.toLowerCase();

      if (hasOwn(BLOCKED_ATTRS, lower)) {
        continue;
      }

      if (lower === 'on' && isPlainObject(val)) {
        var evtKeys = Object.keys(val);
        for (var e = 0; e < evtKeys.length; e += 1) {
          var evtName = evtKeys[e];
          var handler = val[evtName];
          if (typeof handler === 'function') {
            node.addEventListener(evtName.toLowerCase(), handler);
          }
        }
        continue;
      }

      if (lower.indexOf('on') === 0 && lower.length > 2) {
        if (typeof val === 'function') {
          node.addEventListener(lower.slice(2), val);
        }
        continue;
      }

      if (key === 'className' || lower === 'class') {
        if (isSvg) {
          node.setAttribute('class', String(val));
        } else {
          node.className = String(val);
        }
        continue;
      }

      if (key === 'dataset' && isPlainObject(val)) {
        var dataKeys = Object.keys(val);
        for (var d = 0; d < dataKeys.length; d += 1) {
          var dk = dataKeys[d];
          var dv = val[dk];
          if (!isForbiddenKey(dk) && dv !== null && dv !== undefined) {
            node.dataset[dk] = String(dv);
          }
        }
        continue;
      }

      if (key === 'style') {
        if (isPlainObject(val)) {
          var styleKeys = Object.keys(val);
          for (var s = 0; s < styleKeys.length; s += 1) {
            var sk = styleKeys[s];
            var sv = val[sk];
            if (sv === null || sv === undefined) {
              continue;
            }
            if (sk.indexOf('--') === 0 && typeof node.style.setProperty === 'function') {
              node.style.setProperty(sk, String(sv));
            } else {
              node.style[sk] = String(sv);
            }
          }
        } else {
          node.setAttribute('style', String(val));
        }
        continue;
      }

      if (key === 'textContent' || key === 'text') {
        node.textContent = String(val);
        continue;
      }

      if (hasOwn(URL_ATTRS, lower)) {
        var safeUrl = sanitizeUrl(String(val));
        if (lower === 'href') {
          node.setAttribute('href', safeUrl);
        } else if (safeUrl !== '#') {
          node.setAttribute(key, safeUrl);
        }
        continue;
      }

      if (lower.indexOf('aria-') === 0) {
        node.setAttribute(lower, String(val));
        continue;
      }

      if (!isSvg && hasOwn(BOOLEAN_ATTRS, lower)) {
        var propName = BOOLEAN_ATTRS[lower];
        var boolVal = Boolean(val);
        if (boolVal) {
          node.setAttribute(lower, '');
        }
        node[propName] = boolVal;
        continue;
      }

      if (!isSvg && key === 'value') {
        node.value = String(val);
        continue;
      }

      if (!isSvg && (key === 'htmlFor' || lower === 'for')) {
        node.setAttribute('for', String(val));
        continue;
      }

      if (!isSvg && (key === 'tabIndex' || lower === 'tabindex')) {
        node.setAttribute('tabindex', String(val));
        node.tabIndex = Number(val);
        continue;
      }

      node.setAttribute(key, String(val));
    }
  }

  function el(tag, attrs, children) {
    if (typeof document === 'undefined') {
      throw new Error('DOM niet beschikbaar in deze omgeving.');
    }
    var tagStr = typeof tag === 'string' ? tag.trim().toLowerCase() : '';
    if (!SAFE_HTML_TAG_RE.test(tagStr) || hasOwn(FORBIDDEN_HTML_TAGS, tagStr)) {
      throw new TypeError('Niet-toegestaan HTML-element: ' + String(tag));
    }
    var node = document.createElement(tagStr);
    applyAttributes(node, attrs, false);
    if (arguments.length >= 3) {
      appendChildren(node, children, document);
    }
    return node;
  }

  function svgEl(tag, attrs, children) {
    if (typeof document === 'undefined') {
      throw new Error('DOM niet beschikbaar in deze omgeving.');
    }
    var tagStr = typeof tag === 'string' ? tag.trim() : '';
    if (!SAFE_SVG_TAG_RE.test(tagStr) || hasOwn(FORBIDDEN_SVG_TAGS, tagStr.toLowerCase())) {
      throw new TypeError('Niet-toegestaan SVG-element: ' + String(tag));
    }
    var node =
      typeof document.createElementNS === 'function'
        ? document.createElementNS(SVG_NS, tagStr)
        : document.createElement(tagStr);
    applyAttributes(node, attrs, true);
    if (arguments.length >= 3) {
      appendChildren(node, children, document);
    }
    return node;
  }

  function clearNode(node) {
    if (!node) {
      return;
    }
    if (typeof node.replaceChildren === 'function') {
      node.replaceChildren();
    } else {
      node.textContent = '';
    }
  }

  // Defensive queue stub when lesson-data.js executes before lesson-shell.js
  if (typeof DigComp.registerLesson !== 'function') {
    DigComp.registerLesson = function (lessonData) {
      global.DIGCOMP_LESSON_DATA = lessonData;
      DigComp._pendingLessonData = lessonData;
    };
  }

  // =========================================================================
  // Store (AVG-proof localStorage with automatic in-memory fallback)
  // =========================================================================

  function createDefaultLessonRecord() {
    return {
      status: 'not_started',
      stars: 0,
      bestScore: 0,
      maxScore: 0,
      completedStages: [],
      stageScores: {},
      reflection: null,
      reflectionSaved: false,
      completedAt: null,
      verificationCode: null
    };
  }

  function createDefaultState() {
    return {
      schemaVersion: SCHEMA_VERSION,
      updatedAt: new Date().toISOString(),
      student: { name: '', group: '' },
      prefs: {
        fontScale: 'normal',
        highContrast: false,
        dyslexia: false,
        audioEnabled: false
      },
      lessons: {}
    };
  }

  function cloneState(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function parseLessonCoords(lessonId) {
    if (typeof lessonId !== 'string') {
      return null;
    }
    var m = LESSON_ID_RE.exec(lessonId);
    if (!m) {
      return null;
    }
    if (m[1]) {
      return { level: 1, pillar: 0, week: Number(m[1]) };
    }
    return { level: Number(m[2]), pillar: Number(m[3]), week: Number(m[4]) };
  }

  function getVerificationCodePrefix(lessonId) {
    var coords = parseLessonCoords(lessonId);
    if (!coords) {
      return null;
    }
    return 'DC3-N' + coords.level + 'P' + coords.pillar + 'W' + coords.week + '-';
  }

  function normalizeDateOnly(completedAt) {
    if (completedAt instanceof Date && !Number.isNaN(completedAt.getTime())) {
      return completedAt.toISOString().slice(0, 10);
    }
    if (typeof completedAt === 'string') {
      var trimmed = completedAt.trim();
      var isoMatch = /^(\d{4}-\d{2}-\d{2})/.exec(trimmed);
      if (isoMatch) {
        return isoMatch[1];
      }
      var parsed = new Date(trimmed);
      if (!Number.isNaN(parsed.getTime())) {
        return parsed.toISOString().slice(0, 10);
      }
    }
    return new Date().toISOString().slice(0, 10);
  }

  function computeVerificationCode(lessonId, stars, completedAt) {
    var coords = parseLessonCoords(lessonId);
    var lvl = coords ? coords.level : 1;
    var pil = coords ? coords.pillar : 0;
    var wk = coords ? coords.week : 1;
    var clampedStars = clampInt(stars, 0, 3, 0);
    var dateStr = normalizeDateOnly(completedAt);
    var payload = 'DC3|' + String(lessonId || '') + '|' + String(clampedStars) + '|' + dateStr;

    var hash = 0x811c9dc5;
    for (var i = 0; i < payload.length; i += 1) {
      hash ^= payload.charCodeAt(i);
      hash = Math.imul(hash, 0x01000193) >>> 0;
    }
    var folded = ((hash >>> 16) ^ (hash & 0xffff)) & 0xffff;
    var hex = folded.toString(16).toUpperCase();
    while (hex.length < 4) {
      hex = '0' + hex;
    }
    return 'DC3-N' + lvl + 'P' + pil + 'W' + wk + '-' + hex;
  }

  function normalizeCompletedStages(stages) {
    if (!Array.isArray(stages)) {
      return [];
    }
    var seen = Object.create(null);
    var out = [];
    for (var i = 0; i < stages.length; i += 1) {
      var n = Number(stages[i]);
      if (Number.isInteger(n) && n >= 1 && n <= 3 && !seen[n]) {
        seen[n] = true;
        out.push(n);
      }
    }
    out.sort(function (a, b) {
      return a - b;
    });
    return out;
  }

  function normalizeStageScores(raw) {
    var out = {};
    if (!isPlainObject(raw)) {
      return out;
    }
    var keys = Object.keys(raw);
    for (var i = 0; i < keys.length; i += 1) {
      var k = keys[i];
      if ((k === '1' || k === '2' || k === '3') && isPlainObject(raw[k])) {
        out[k] = {
          score: clampNumber(raw[k].score, 0, 100000, 0),
          maxScore: clampNumber(raw[k].maxScore, 0, 100000, 0)
        };
      }
    }
    return out;
  }

  function normalizeReflection(raw) {
    if (!isPlainObject(raw)) {
      return null;
    }
    var good = trimAndCap(
      typeof raw.good === 'string' ? raw.good : typeof raw.q1 === 'string' ? raw.q1 : '',
      1500
    );
    var learned = trimAndCap(
      typeof raw.learned === 'string' ? raw.learned : typeof raw.q2 === 'string' ? raw.q2 : '',
      1500
    );
    var apply = trimAndCap(
      typeof raw.apply === 'string' ? raw.apply : typeof raw.q3 === 'string' ? raw.q3 : '',
      1500
    );
    var savedAt =
      typeof raw.savedAt === 'string' && raw.savedAt.trim()
        ? raw.savedAt.trim()
        : new Date().toISOString();
    return {
      good: good,
      learned: learned,
      apply: apply,
      savedAt: savedAt
    };
  }

  function normalizeLessonRecord(id, raw) {
    var base = createDefaultLessonRecord();
    if (!isPlainObject(raw)) {
      return base;
    }
    base.status =
      typeof raw.status === 'string' && hasOwn(VALID_STATUSES, raw.status)
        ? raw.status
        : 'not_started';
    base.stars = clampInt(raw.stars, 0, 3, 0);
    base.bestScore = clampNumber(raw.bestScore, 0, 100000, 0);
    base.maxScore = clampNumber(raw.maxScore, 0, 100000, 0);
    base.completedStages = normalizeCompletedStages(raw.completedStages);
    base.stageScores = normalizeStageScores(raw.stageScores);
    base.reflection = raw.reflection ? normalizeReflection(raw.reflection) : null;
    base.reflectionSaved = Boolean(raw.reflectionSaved && base.reflection);
    base.completedAt =
      typeof raw.completedAt === 'string' && !Number.isNaN(Date.parse(raw.completedAt))
        ? raw.completedAt
        : null;
    var codePrefix = getVerificationCodePrefix(id);
    if (
      typeof raw.verificationCode === 'string' &&
      VERIFICATION_CODE_RE.test(raw.verificationCode) &&
      codePrefix &&
      raw.verificationCode.indexOf(codePrefix) === 0
    ) {
      base.verificationCode = raw.verificationCode;
    } else if (base.status === 'completed') {
      base.completedAt = base.completedAt || new Date().toISOString();
      base.verificationCode = computeVerificationCode(id, base.stars, base.completedAt);
    } else {
      base.verificationCode = null;
    }
    return base;
  }

  function isValidCatalogLessonId(id) {
    if (typeof id !== 'string' || !LESSON_ID_RE.test(id)) {
      return false;
    }
    if (typeof DigComp.getCatalogLesson === 'function' && Array.isArray(DigComp.CATALOG) && DigComp.CATALOG.length > 0) {
      return DigComp.getCatalogLesson(id) !== null;
    }
    return true;
  }

  var memoryFallback = false;
  var storageWriteFailed = false;
  var state = createDefaultState();
  var subscribers = [];

  function probeLocalStorage() {
    try {
      var ls = global.localStorage;
      if (!ls || typeof ls.getItem !== 'function' || typeof ls.setItem !== 'function') {
        memoryFallback = true;
        return null;
      }
      var probeKey = '__dc3_storage_probe__';
      ls.setItem(probeKey, '1');
      ls.removeItem(probeKey);
      return ls;
    } catch {
      memoryFallback = true;
      return null;
    }
  }

  function notifySubscribers() {
    var snapshot = cloneState(state);
    var list = subscribers.slice();
    for (var i = 0; i < list.length; i += 1) {
      try {
        list[i](snapshot);
      } catch {
        // Isolate subscriber errors
      }
    }
  }

  function hydrateFromRawObject(parsed) {
    var fresh = createDefaultState();
    if (!isPlainObject(parsed) || parsed.schemaVersion !== SCHEMA_VERSION) {
      return fresh;
    }
    if (hasForbiddenKeysDeep(parsed)) {
      return fresh;
    }
    if (typeof parsed.updatedAt === 'string' && !Number.isNaN(Date.parse(parsed.updatedAt))) {
      fresh.updatedAt = parsed.updatedAt;
    }
    if (isPlainObject(parsed.student)) {
      fresh.student = {
        name: trimAndCap(parsed.student.name, 80),
        group: trimAndCap(parsed.student.group, 40)
      };
    }
    if (isPlainObject(parsed.prefs)) {
      fresh.prefs = {
        fontScale:
          typeof parsed.prefs.fontScale === 'string' && hasOwn(VALID_FONT_SCALES, parsed.prefs.fontScale)
            ? parsed.prefs.fontScale
            : 'normal',
        highContrast: Boolean(parsed.prefs.highContrast),
        dyslexia: Boolean(parsed.prefs.dyslexia),
        audioEnabled: Boolean(parsed.prefs.audioEnabled)
      };
    }
    if (isPlainObject(parsed.lessons)) {
      var ids = Object.keys(parsed.lessons);
      for (var i = 0; i < ids.length; i += 1) {
        var id = ids[i];
        if (!isForbiddenKey(id) && isValidCatalogLessonId(id) && isPlainObject(parsed.lessons[id])) {
          fresh.lessons[id] = normalizeLessonRecord(id, parsed.lessons[id]);
        }
      }
    }
    return fresh;
  }

  function loadState() {
    if (storageWriteFailed) {
      memoryFallback = true;
      return cloneState(state);
    }
    var ls = probeLocalStorage();
    if (!ls) {
      return cloneState(state);
    }
    memoryFallback = false;
    try {
      var raw = ls.getItem(STORAGE_KEY);
      if (!raw) {
        state = createDefaultState();
        return cloneState(state);
      }
      var parsed = JSON.parse(raw);
      if (!isPlainObject(parsed) || parsed.schemaVersion !== SCHEMA_VERSION || (parsed.lessons !== undefined && !isPlainObject(parsed.lessons))) {
        state = createDefaultState();
        return cloneState(state);
      }
      state = hydrateFromRawObject(parsed);
      return cloneState(state);
    } catch {
      state = createDefaultState();
      return cloneState(state);
    }
  }

  function saveState() {
    state.updatedAt = new Date().toISOString();
    var persisted = false;
    var ls = probeLocalStorage();
    if (ls) {
      try {
        ls.setItem(STORAGE_KEY, JSON.stringify(state));
        memoryFallback = false;
        storageWriteFailed = false;
        persisted = true;
      } catch {
        memoryFallback = true;
        storageWriteFailed = true;
        persisted = false;
      }
    } else {
      memoryFallback = true;
      storageWriteFailed = true;
    }
    notifySubscribers();
    return persisted;
  }

  function getLessonProgress(id) {
    if (typeof id !== 'string' || !id) {
      return createDefaultLessonRecord();
    }
    if (hasOwn(state.lessons, id)) {
      return cloneState(state.lessons[id]);
    }
    return createDefaultLessonRecord();
  }

  function ensureLessonRecord(id) {
    if (!hasOwn(state.lessons, id)) {
      state.lessons[id] = createDefaultLessonRecord();
    }
    return state.lessons[id];
  }

  function updateLessonProgress(id, patch) {
    if (!isValidCatalogLessonId(id)) {
      return createDefaultLessonRecord();
    }
    var rec = ensureLessonRecord(id);
    if (isPlainObject(patch)) {
      if (typeof patch.status === 'string' && hasOwn(VALID_STATUSES, patch.status)) {
        rec.status = patch.status;
      }
      if (patch.stars !== undefined && patch.stars !== null) {
        rec.stars = clampInt(patch.stars, 0, 3, rec.stars);
      }
      if (patch.bestScore !== undefined && patch.bestScore !== null) {
        rec.bestScore = clampNumber(patch.bestScore, 0, 100000, rec.bestScore);
      }
      if (patch.maxScore !== undefined && patch.maxScore !== null) {
        rec.maxScore = clampNumber(patch.maxScore, 0, 100000, rec.maxScore);
      }
      if (Array.isArray(patch.completedStages)) {
        rec.completedStages = normalizeCompletedStages(patch.completedStages);
      }
      if (isPlainObject(patch.stageScores)) {
        rec.stageScores = normalizeStageScores(patch.stageScores);
      }
      if (patch.reflection !== undefined) {
        rec.reflection = patch.reflection ? normalizeReflection(patch.reflection) : null;
        rec.reflectionSaved = Boolean(rec.reflection);
      }
      if (patch.reflectionSaved !== undefined) {
        rec.reflectionSaved = Boolean(patch.reflectionSaved && rec.reflection);
      }
      if (patch.completedAt !== undefined) {
        rec.completedAt =
          typeof patch.completedAt === 'string' && !Number.isNaN(Date.parse(patch.completedAt))
            ? patch.completedAt
            : null;
      }
      var patchPrefix = getVerificationCodePrefix(id);
      if (
        typeof patch.verificationCode === 'string' &&
        VERIFICATION_CODE_RE.test(patch.verificationCode) &&
        patchPrefix &&
        patch.verificationCode.indexOf(patchPrefix) === 0
      ) {
        rec.verificationCode = patch.verificationCode;
      }
    }
    saveState();
    return cloneState(rec);
  }

  function completeStage(id, stageIndex, score, maxScore) {
    if (!isValidCatalogLessonId(id)) {
      return createDefaultLessonRecord();
    }
    if (
      typeof stageIndex !== 'number' ||
      !Number.isInteger(stageIndex) ||
      stageIndex < 1 ||
      stageIndex > 3
    ) {
      return getLessonProgress(id);
    }
    var stageNum = stageIndex;
    var rec = ensureLessonRecord(id);
    var safeScore = clampNumber(score, 0, 100000, 0);
    var safeMax = clampNumber(maxScore, 0, 100000, safeScore);
    if (safeMax < safeScore) {
      safeMax = safeScore;
    }

    var key = String(stageNum);
    var prevStage = rec.stageScores[key];
    if (!prevStage || safeScore >= prevStage.score) {
      rec.stageScores[key] = {
        score: safeScore,
        maxScore: prevStage ? Math.max(safeMax, prevStage.maxScore) : safeMax
      };
    } else if (safeMax > prevStage.maxScore) {
      prevStage.maxScore = safeMax;
    }

    var mergedStages = rec.completedStages.slice();
    mergedStages.push(stageNum);
    rec.completedStages = normalizeCompletedStages(mergedStages);

    var totalScore = 0;
    var totalMax = 0;
    var stageKeys = Object.keys(rec.stageScores);
    for (var i = 0; i < stageKeys.length; i += 1) {
      totalScore += rec.stageScores[stageKeys[i]].score;
      totalMax += rec.stageScores[stageKeys[i]].maxScore;
    }
    if (totalScore > rec.bestScore) {
      rec.bestScore = totalScore;
    }
    if (totalMax > rec.maxScore) {
      rec.maxScore = totalMax;
    }

    if (stageNum === 1) {
      rec.stars = Math.max(rec.stars, 1);
      if (rec.status === 'not_started') {
        rec.status = 'in_progress';
      }
    } else if (stageNum === 2) {
      rec.status = 'completed';
      rec.stars = Math.max(rec.stars, 2);
      if (!rec.completedAt) {
        rec.completedAt = new Date().toISOString();
      }
      rec.verificationCode = computeVerificationCode(id, rec.stars, rec.completedAt);
    } else if (stageNum === 3) {
      rec.status = 'completed';
      rec.stars = 3;
      if (!rec.completedAt) {
        rec.completedAt = new Date().toISOString();
      }
      rec.verificationCode = computeVerificationCode(id, rec.stars, rec.completedAt);
    }

    saveState();
    return cloneState(rec);
  }

  function completeLesson(id, opts) {
    if (!isValidCatalogLessonId(id)) {
      return createDefaultLessonRecord();
    }
    var options = isPlainObject(opts) ? opts : {};
    var rec = ensureLessonRecord(id);

    rec.status = 'completed';
    var targetStars =
      options.stars !== undefined && options.stars !== null
        ? clampInt(options.stars, 0, 3, 2)
        : 2;
    rec.stars = Math.max(rec.stars, targetStars);

    if (Array.isArray(options.completedStages)) {
      rec.completedStages = normalizeCompletedStages(
        rec.completedStages.concat(options.completedStages)
      );
    }
    if (options.score !== undefined && options.score !== null) {
      var s = clampNumber(options.score, 0, 100000, 0);
      if (s > rec.bestScore) {
        rec.bestScore = s;
      }
    }
    if (options.maxScore !== undefined && options.maxScore !== null) {
      var ms = clampNumber(options.maxScore, 0, 100000, 0);
      if (ms > rec.maxScore) {
        rec.maxScore = ms;
      }
    }

    if (!rec.completedAt) {
      rec.completedAt = new Date().toISOString();
    }
    rec.verificationCode = computeVerificationCode(id, rec.stars, rec.completedAt);

    saveState();
    return cloneState(rec);
  }

  function saveReflection(id, reflectionObj) {
    if (!isValidCatalogLessonId(id)) {
      return createDefaultLessonRecord();
    }
    var rec = ensureLessonRecord(id);
    rec.reflection = normalizeReflection(isPlainObject(reflectionObj) ? reflectionObj : {});
    rec.reflectionSaved = true;
    if (rec.status === 'not_started') {
      rec.status = 'in_progress';
    }
    saveState();
    return cloneState(rec);
  }

  function setStudentProfile(profile) {
    var src = isPlainObject(profile) ? profile : {};
    state.student = {
      name: trimAndCap(src.name !== undefined ? src.name : state.student.name, 80),
      group: trimAndCap(src.group !== undefined ? src.group : state.student.group, 40)
    };
    saveState();
    return cloneState(state.student);
  }

  function getStudentProfile() {
    return cloneState(state.student);
  }

  function getPrefs() {
    return cloneState(state.prefs);
  }

  function setPrefs(patch) {
    if (isPlainObject(patch)) {
      if (typeof patch.fontScale === 'string' && hasOwn(VALID_FONT_SCALES, patch.fontScale)) {
        state.prefs.fontScale = patch.fontScale;
      }
      if (typeof patch.highContrast === 'boolean') {
        state.prefs.highContrast = patch.highContrast;
      }
      if (typeof patch.dyslexia === 'boolean') {
        state.prefs.dyslexia = patch.dyslexia;
      }
      if (typeof patch.audioEnabled === 'boolean') {
        state.prefs.audioEnabled = patch.audioEnabled;
      }
    }
    saveState();
    return cloneState(state.prefs);
  }

  function exportJSON() {
    var payload = {
      schemaVersion: SCHEMA_VERSION,
      updatedAt: state.updatedAt,
      exportedAt: new Date().toISOString(),
      student: cloneState(state.student),
      prefs: cloneState(state.prefs),
      lessons: cloneState(state.lessons)
    };
    return JSON.stringify(payload, null, 2);
  }

  function validateAndStageImport(parsed) {
    if (!isPlainObject(parsed)) {
      return { ok: false, error: 'Het back-upbestand bevat geen geldig object.' };
    }
    if (hasForbiddenKeysDeep(parsed)) {
      return { ok: false, error: 'Het back-upbestand bevat niet-toegestane veldsleutels.' };
    }
    var topKeys = Object.keys(parsed);
    for (var tk = 0; tk < topKeys.length; tk += 1) {
      if (!hasOwn(TOP_LEVEL_IMPORT_KEYS, topKeys[tk])) {
        return { ok: false, error: 'Onbekend veld in back-upbestand: ' + topKeys[tk] + '.' };
      }
    }
    if (parsed.schemaVersion !== SCHEMA_VERSION) {
      return { ok: false, error: 'Niet-ondersteunde schemaversie in back-upbestand.' };
    }
    if (!isPlainObject(parsed.lessons)) {
      return { ok: false, error: 'Het veld "lessons" ontbreekt of is ongeldig.' };
    }

    var staged = createDefaultState();
    if (parsed.updatedAt !== undefined) {
      if (typeof parsed.updatedAt !== 'string' || Number.isNaN(Date.parse(parsed.updatedAt))) {
        return { ok: false, error: 'Ongeldige datum in back-upbestand.' };
      }
      staged.updatedAt = parsed.updatedAt;
    }

    if (parsed.student !== undefined) {
      if (!isPlainObject(parsed.student)) {
        return { ok: false, error: 'Het veld "student" is ongeldig.' };
      }
      if (
        (parsed.student.name !== undefined && typeof parsed.student.name !== 'string') ||
        (parsed.student.group !== undefined && typeof parsed.student.group !== 'string')
      ) {
        return { ok: false, error: 'Studentgegevens moeten tekstvelden zijn.' };
      }
      staged.student = {
        name: trimAndCap(parsed.student.name || '', 80),
        group: trimAndCap(parsed.student.group || '', 40)
      };
    }

    if (parsed.prefs !== undefined) {
      if (!isPlainObject(parsed.prefs)) {
        return { ok: false, error: 'Het veld "prefs" is ongeldig.' };
      }
      if (
        parsed.prefs.fontScale !== undefined &&
        (typeof parsed.prefs.fontScale !== 'string' || !hasOwn(VALID_FONT_SCALES, parsed.prefs.fontScale))
      ) {
        return { ok: false, error: 'Ongeldige tekengrootte-instelling in back-up.' };
      }
      if (
        (parsed.prefs.highContrast !== undefined && typeof parsed.prefs.highContrast !== 'boolean') ||
        (parsed.prefs.dyslexia !== undefined && typeof parsed.prefs.dyslexia !== 'boolean') ||
        (parsed.prefs.audioEnabled !== undefined && typeof parsed.prefs.audioEnabled !== 'boolean')
      ) {
        return { ok: false, error: 'Voorkeuren bevatten ongeldige waarden.' };
      }
      staged.prefs = {
        fontScale: parsed.prefs.fontScale || 'normal',
        highContrast: Boolean(parsed.prefs.highContrast),
        dyslexia: Boolean(parsed.prefs.dyslexia),
        audioEnabled: Boolean(parsed.prefs.audioEnabled)
      };
    }

    var lessonIds = Object.keys(parsed.lessons);
    var importedCount = 0;
    for (var i = 0; i < lessonIds.length; i += 1) {
      var id = lessonIds[i];
      if (!isValidCatalogLessonId(id)) {
        return { ok: false, error: 'Onbekende les-ID in back-up: ' + id + '.' };
      }
      var rawRec = parsed.lessons[id];
      if (!isPlainObject(rawRec)) {
        return { ok: false, error: 'Ongeldige lesgegevens voor ' + id + '.' };
      }
      if (rawRec.status !== undefined && (typeof rawRec.status !== 'string' || !hasOwn(VALID_STATUSES, rawRec.status))) {
        return { ok: false, error: 'Ongeldige lesstatus voor ' + id + '.' };
      }
      if (rawRec.stars !== undefined) {
        if (typeof rawRec.stars !== 'number' || !Number.isInteger(rawRec.stars) || rawRec.stars < 0 || rawRec.stars > 3) {
          return { ok: false, error: 'Ongeldig aantal sterren voor ' + id + '.' };
        }
      }
      if (rawRec.bestScore !== undefined) {
        if (typeof rawRec.bestScore !== 'number' || !Number.isFinite(rawRec.bestScore) || rawRec.bestScore < 0) {
          return { ok: false, error: 'Ongeldige score voor ' + id + '.' };
        }
      }
      if (rawRec.maxScore !== undefined) {
        if (typeof rawRec.maxScore !== 'number' || !Number.isFinite(rawRec.maxScore) || rawRec.maxScore < 0) {
          return { ok: false, error: 'Ongeldige maximale score voor ' + id + '.' };
        }
      }
      if (rawRec.completedStages !== undefined) {
        if (!Array.isArray(rawRec.completedStages)) {
          return { ok: false, error: 'Ongeldige voltooide rondes voor ' + id + '.' };
        }
        for (var s = 0; s < rawRec.completedStages.length; s += 1) {
          var st = rawRec.completedStages[s];
          if (typeof st !== 'number' || !Number.isInteger(st) || st < 1 || st > 3) {
            return { ok: false, error: 'Ongeldig rondenummer voor ' + id + '.' };
          }
        }
      }
      if (rawRec.stageScores !== undefined) {
        if (!isPlainObject(rawRec.stageScores)) {
          return { ok: false, error: 'Ongeldige rondescores voor ' + id + '.' };
        }
        var stageScoreKeys = Object.keys(rawRec.stageScores);
        for (var sc = 0; sc < stageScoreKeys.length; sc += 1) {
          var scKey = stageScoreKeys[sc];
          if (scKey !== '1' && scKey !== '2' && scKey !== '3') {
            return { ok: false, error: 'Ongeldige rondesleutel in rondescores voor ' + id + '.' };
          }
          var scObj = rawRec.stageScores[scKey];
          if (
            !isPlainObject(scObj) ||
            typeof scObj.score !== 'number' ||
            !Number.isFinite(scObj.score) ||
            scObj.score < 0 ||
            scObj.score > 100000 ||
            typeof scObj.maxScore !== 'number' ||
            !Number.isFinite(scObj.maxScore) ||
            scObj.maxScore < 0 ||
            scObj.maxScore > 100000
          ) {
            return { ok: false, error: 'Ongeldige scorewaarde in rondescores voor ' + id + '.' };
          }
        }
      }
      if (rawRec.completedAt !== undefined && rawRec.completedAt !== null) {
        if (typeof rawRec.completedAt !== 'string' || Number.isNaN(Date.parse(rawRec.completedAt))) {
          return { ok: false, error: 'Ongeldige voltooiingsdatum voor ' + id + '.' };
        }
      }
      if (rawRec.verificationCode !== undefined && rawRec.verificationCode !== null) {
        var expectedCodePrefix = getVerificationCodePrefix(id);
        if (
          typeof rawRec.verificationCode !== 'string' ||
          !VERIFICATION_CODE_RE.test(rawRec.verificationCode) ||
          !expectedCodePrefix ||
          rawRec.verificationCode.indexOf(expectedCodePrefix) !== 0
        ) {
          return { ok: false, error: 'Ongeldige verificatiecode voor ' + id + '.' };
        }
      }
      if (rawRec.reflection !== undefined && rawRec.reflection !== null) {
        if (!isPlainObject(rawRec.reflection)) {
          return { ok: false, error: 'Ongeldige reflectiegegevens voor ' + id + '.' };
        }
        var reflKeys = Object.keys(rawRec.reflection);
        for (var rk = 0; rk < reflKeys.length; rk += 1) {
          var rKey = reflKeys[rk];
          if (!VALID_REFLECTION_KEYS[rKey]) {
            return { ok: false, error: 'Onbekend reflectieveld voor ' + id + ': ' + rKey + '.' };
          }
          if (typeof rawRec.reflection[rKey] !== 'string') {
            return { ok: false, error: 'Reflectievelden moeten tekst zijn voor ' + id + '.' };
          }
        }
      }
      if (rawRec.reflectionSaved !== undefined && typeof rawRec.reflectionSaved !== 'boolean') {
        return { ok: false, error: 'Ongeldige reflectiestatus voor ' + id + '.' };
      }

      staged.lessons[id] = normalizeLessonRecord(id, rawRec);
      importedCount += 1;
    }

    return { ok: true, staged: staged, importedLessons: importedCount };
  }

  function importJSON(jsonStr) {
    if (typeof jsonStr !== 'string' || !jsonStr.trim()) {
      return { ok: false, error: 'Geen geldige JSON-tekst opgegeven.' };
    }
    if (utf8ByteLength(jsonStr) > MAX_IMPORT_BYTES) {
      return { ok: false, error: 'Het back-upbestand is groter dan de limiet van 512 KB.' };
    }
    var parsed;
    try {
      parsed = JSON.parse(jsonStr);
    } catch {
      return { ok: false, error: 'De JSON-structuur van het back-upbestand is ongeldig.' };
    }
    var check = validateAndStageImport(parsed);
    if (!check.ok) {
      return { ok: false, error: check.error };
    }
    state = check.staged;
    saveState();
    if (DigComp.A11y && typeof DigComp.A11y.applyPrefs === 'function') {
      DigComp.A11y.applyPrefs(state.prefs);
    }
    return { ok: true, importedLessons: check.importedLessons };
  }

  function resetAll() {
    state = createDefaultState();
    var removed = false;
    try {
      var ls = global.localStorage;
      if (ls && typeof ls.removeItem === 'function') {
        ls.removeItem(STORAGE_KEY);
        removed = true;
      }
    } catch {
      removed = false;
    }
    if (removed) {
      storageWriteFailed = false;
      memoryFallback = !probeLocalStorage();
    } else {
      memoryFallback = true;
      storageWriteFailed = true;
    }
    if (DigComp.A11y && typeof DigComp.A11y.applyPrefs === 'function') {
      DigComp.A11y.applyPrefs(state.prefs);
    }
    notifySubscribers();
    return cloneState(state);
  }

  function getCatalogSafe() {
    return Array.isArray(DigComp.CATALOG) ? DigComp.CATALOG : [];
  }

  function getBadges() {
    var catalog = getCatalogSafe();
    var badges = [];

    function countMatching(pred) {
      var total = 0;
      var done = 0;
      for (var i = 0; i < catalog.length; i += 1) {
        var lesson = catalog[i];
        if (pred(lesson)) {
          total += 1;
          var rec = state.lessons[lesson.id];
          if (rec && rec.status === 'completed') {
            done += 1;
          }
        }
      }
      return { done: done, total: total };
    }

    var n1Stats = countMatching(function (l) {
      return l.level === 1;
    });
    badges.push({
      id: 'n1-basis',
      kind: 'pillar',
      title: 'Niveau 1 Basiscursus',
      description: 'Alle 5 basislessen voor MBO Niveau 1 afgerond.',
      level: 1,
      pillar: 0,
      earned: n1Stats.total > 0 && n1Stats.done >= n1Stats.total,
      completedCount: n1Stats.done,
      totalCount: n1Stats.total || 5
    });

    var pillars =
      DigComp.DIGCOMP_3_0 && Array.isArray(DigComp.DIGCOMP_3_0.pillars)
        ? DigComp.DIGCOMP_3_0.pillars
        : [];
    for (var lvl = 2; lvl <= 4; lvl += 1) {
      for (var pil = 1; pil <= 5; pil += 1) {
        var pMeta = pillars[pil - 1];
        var pTitle = pMeta ? pMeta.titleNl : 'Pijler ' + pil;
        var pCounts = countMatching(
          (function (targetLvl, targetPil) {
            return function (l) {
              return l.level === targetLvl && l.pillar === targetPil;
            };
          })(lvl, pil)
        );
        badges.push({
          id: 'n' + lvl + '-p' + pil,
          kind: 'pillar',
          title: 'MBO Niveau ' + lvl + ' — Pijler ' + pil + ': ' + pTitle,
          description: 'Alle 5 weken van Pijler ' + pil + ' op Niveau ' + lvl + ' voltooid.',
          level: lvl,
          pillar: pil,
          earned: pCounts.total > 0 && pCounts.done >= pCounts.total,
          completedCount: pCounts.done,
          totalCount: pCounts.total || 5
        });
      }
    }

    for (var certLvl = 1; certLvl <= 4; certLvl += 1) {
      var lCounts = countMatching(
        (function (targetLvl) {
          return function (l) {
            return l.level === targetLvl;
          };
        })(certLvl)
      );
      badges.push({
        id: 'level-' + certLvl,
        kind: 'level',
        title: 'Certificaat MBO Niveau ' + certLvl,
        description:
          certLvl === 1
            ? 'Volledige 5-weekse basiscursus DigComp 3.0 afgerond.'
            : 'Alle 25 lessen over alle 5 pijlers op Niveau ' + certLvl + ' afgerond.',
        level: certLvl,
        pillar: null,
        earned: lCounts.total > 0 && lCounts.done >= lCounts.total,
        completedCount: lCounts.done,
        totalCount: lCounts.total || (certLvl === 1 ? 5 : 25)
      });
    }

    var overall = getOverallStats();
    var aiExplicitCompleted = countMatching(function (l) {
      return l.aiFocus === 'AI-Expliciet';
    }).done;

    badges.push({
      id: 'first-lesson',
      kind: 'milestone',
      title: 'Eerste Missie Voltooid',
      description: 'Minimaal 1 volledige DigComp 3.0 praktijkles afgerond.',
      level: null,
      pillar: null,
      earned: overall.completedLessons >= 1,
      completedCount: Math.min(overall.completedLessons, 1),
      totalCount: 1
    });

    badges.push({
      id: 'ai-explorer',
      kind: 'milestone',
      title: 'AI-Verkenner',
      description: 'Minimaal 5 AI-Expliciete lessen succesvol afgerond.',
      level: null,
      pillar: null,
      earned: aiExplicitCompleted >= 5,
      completedCount: Math.min(aiExplicitCompleted, 5),
      totalCount: 5
    });

    badges.push({
      id: 'star-collector',
      kind: 'milestone',
      title: 'Sterrenverzamelaar',
      description: 'Minimaal 30 sterren verdiend in de praktijkgames.',
      level: null,
      pillar: null,
      earned: overall.totalStars >= 30,
      completedCount: Math.min(overall.totalStars, 30),
      totalCount: 30
    });

    return badges;
  }

  function getOverallStats() {
    var catalog = getCatalogSafe();
    var totalLessons = catalog.length || 80;
    var completedLessons = 0;
    var inProgressLessons = 0;
    var totalStars = 0;

    var byLevel = {
      1: { total: 0, completed: 0, inProgress: 0, stars: 0, maxStars: 0 },
      2: { total: 0, completed: 0, inProgress: 0, stars: 0, maxStars: 0 },
      3: { total: 0, completed: 0, inProgress: 0, stars: 0, maxStars: 0 },
      4: { total: 0, completed: 0, inProgress: 0, stars: 0, maxStars: 0 }
    };
    var byPillar = {};

    for (var i = 0; i < catalog.length; i += 1) {
      var lesson = catalog[i];
      var rec = state.lessons[lesson.id];
      var lvlBucket = byLevel[lesson.level];
      if (lvlBucket) {
        lvlBucket.total += 1;
        lvlBucket.maxStars += 3;
      }

      var pKey = lesson.level >= 2 ? lesson.level + '-' + lesson.pillar : null;
      if (pKey) {
        if (!byPillar[pKey]) {
          byPillar[pKey] = {
            level: lesson.level,
            pillar: lesson.pillar,
            total: 0,
            completed: 0,
            inProgress: 0,
            stars: 0,
            maxStars: 0
          };
        }
        byPillar[pKey].total += 1;
        byPillar[pKey].maxStars += 3;
      }

      if (rec) {
        totalStars += rec.stars;
        if (lvlBucket) {
          lvlBucket.stars += rec.stars;
        }
        if (pKey) {
          byPillar[pKey].stars += rec.stars;
        }

        if (rec.status === 'completed') {
          completedLessons += 1;
          if (lvlBucket) {
            lvlBucket.completed += 1;
          }
          if (pKey) {
            byPillar[pKey].completed += 1;
          }
        } else if (rec.status === 'in_progress') {
          inProgressLessons += 1;
          if (lvlBucket) {
            lvlBucket.inProgress += 1;
          }
          if (pKey) {
            byPillar[pKey].inProgress += 1;
          }
        }
      }
    }

    var maxStars = totalLessons * 3;
    var completionPercent =
      totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;

    return {
      totalLessons: totalLessons,
      completedLessons: completedLessons,
      inProgressLessons: inProgressLessons,
      totalStars: totalStars,
      maxStars: maxStars,
      completionPercent: completionPercent,
      byLevel: byLevel,
      byPillar: byPillar
    };
  }

  function subscribe(fn) {
    if (typeof fn !== 'function') {
      return function () {};
    }
    subscribers.push(fn);
    return function unsubscribe() {
      var idx = subscribers.indexOf(fn);
      if (idx !== -1) {
        subscribers.splice(idx, 1);
      }
    };
  }

  var Store = {
    STORAGE_KEY: STORAGE_KEY,
    isFallbackMemory: function () {
      return Boolean(memoryFallback);
    },
    load: loadState,
    save: saveState,
    getLessonProgress: getLessonProgress,
    updateLessonProgress: updateLessonProgress,
    completeStage: completeStage,
    completeLesson: completeLesson,
    saveReflection: saveReflection,
    setStudentProfile: setStudentProfile,
    getStudentProfile: getStudentProfile,
    getPrefs: getPrefs,
    setPrefs: setPrefs,
    exportJSON: exportJSON,
    importJSON: importJSON,
    resetAll: resetAll,
    computeVerificationCode: computeVerificationCode,
    getBadges: getBadges,
    getOverallStats: getOverallStats,
    subscribe: subscribe
  };

  // Initial load (Node & browser safe)
  loadState();

  // =========================================================================
  // Accessibility Manager (A11y)
  // =========================================================================

  var FONT_SCALE_ORDER = ['normal', 'large', 'xlarge'];
  var liveRegionPolite = null;
  var liveRegionAssertive = null;
  var speakingActive = false;
  var activeSpeechCallback = null;

  function applyPrefsToRoot(prefs) {
    if (typeof document === 'undefined' || !document.documentElement) {
      return;
    }
    var p = isPlainObject(prefs) ? prefs : Store.getPrefs();
    var root = document.documentElement;
    var scale = hasOwn(VALID_FONT_SCALES, p.fontScale) ? p.fontScale : 'normal';
    root.setAttribute('data-dc-font-scale', scale);
    root.setAttribute('data-dc-high-contrast', p.highContrast ? 'true' : 'false');
    root.setAttribute('data-dc-dyslexia', p.dyslexia ? 'true' : 'false');
  }

  function ensureLiveRegion(priority) {
    if (typeof document === 'undefined' || !document.body) {
      return null;
    }
    var isAssertive = priority === 'assertive';
    var existing = isAssertive ? liveRegionAssertive : liveRegionPolite;
    if (existing && existing.parentNode) {
      return existing;
    }
    var region = el('div', {
      className: 'dc-sr-only',
      role: isAssertive ? 'alert' : 'status',
      'aria-live': isAssertive ? 'assertive' : 'polite',
      'aria-atomic': 'true',
      'data-dc-live-region': isAssertive ? 'assertive' : 'polite'
    });
    document.body.appendChild(region);
    if (isAssertive) {
      liveRegionAssertive = region;
    } else {
      liveRegionPolite = region;
    }
    return region;
  }

  function announce(text, priority) {
    if (!text) {
      return;
    }
    var region = ensureLiveRegion(priority);
    if (!region) {
      return;
    }
    region.textContent = '';
    region.textContent = String(text);
  }

  function isSpeechSupported() {
    try {
      return (
        typeof global !== 'undefined' &&
        Boolean(global.speechSynthesis) &&
        typeof global.speechSynthesis.speak === 'function' &&
        typeof global.SpeechSynthesisUtterance === 'function'
      );
    } catch {
      return false;
    }
  }

  function setSpeakingState(flag) {
    speakingActive = Boolean(flag);
    if (typeof activeSpeechCallback === 'function') {
      try {
        activeSpeechCallback(speakingActive);
      } catch {
        // Ignore callback failure
      }
    }
  }

  function stopSpeaking() {
    if (isSpeechSupported()) {
      try {
        if (typeof global.speechSynthesis.cancel === 'function') {
          global.speechSynthesis.cancel();
        }
      } catch {
        // Swallow headless speechSynthesis cancel errors
      }
    }
    setSpeakingState(false);
    activeSpeechCallback = null;
  }

  function speak(text, onStateChange) {
    if (!isSpeechSupported()) {
      announce('Voorlezen is in deze browser niet beschikbaar.', 'polite');
      return { ok: false, reason: 'unsupported' };
    }
    var content = typeof text === 'string' ? text.trim() : '';
    if (!content) {
      return { ok: false, reason: 'empty' };
    }
    try {
      stopSpeaking();
      activeSpeechCallback = typeof onStateChange === 'function' ? onStateChange : null;
      var UtteranceCtor = global.SpeechSynthesisUtterance;
      var utterance = new UtteranceCtor(content);
      utterance.lang = 'nl-NL';
      utterance.rate = 0.95;

      if (typeof global.speechSynthesis.getVoices === 'function') {
        var voices = global.speechSynthesis.getVoices() || [];
        for (var i = 0; i < voices.length; i += 1) {
          if (voices[i] && typeof voices[i].lang === 'string' && voices[i].lang.toLowerCase().indexOf('nl') === 0) {
            utterance.voice = voices[i];
            break;
          }
        }
      }

      utterance.onend = function () {
        setSpeakingState(false);
      };
      utterance.onerror = function () {
        setSpeakingState(false);
      };

      setSpeakingState(true);
      global.speechSynthesis.speak(utterance);
      return { ok: true };
    } catch {
      setSpeakingState(false);
      announce('Voorlezen is in deze browser niet beschikbaar.', 'polite');
      return { ok: false, reason: 'unsupported' };
    }
  }

  if (typeof global.addEventListener === 'function') {
    global.addEventListener('pagehide', stopSpeaking);
    global.addEventListener('beforeunload', stopSpeaking);
  }

  var A11y = {
    init: function () {
      applyPrefsToRoot(Store.getPrefs());
      return Store.getPrefs();
    },
    applyPrefs: applyPrefsToRoot,
    setFontScale: function (scale) {
      var valid = hasOwn(VALID_FONT_SCALES, scale) ? scale : 'normal';
      var prefs = Store.setPrefs({ fontScale: valid });
      applyPrefsToRoot(prefs);
      return prefs;
    },
    cycleFontScale: function () {
      var cur = Store.getPrefs().fontScale;
      var idx = FONT_SCALE_ORDER.indexOf(cur);
      var next = FONT_SCALE_ORDER[(idx + 1) % FONT_SCALE_ORDER.length];
      return A11y.setFontScale(next);
    },
    setHighContrast: function (enabled) {
      var prefs = Store.setPrefs({ highContrast: Boolean(enabled) });
      applyPrefsToRoot(prefs);
      return prefs;
    },
    toggleHighContrast: function () {
      return A11y.setHighContrast(!Store.getPrefs().highContrast);
    },
    setDyslexia: function (enabled) {
      var prefs = Store.setPrefs({ dyslexia: Boolean(enabled) });
      applyPrefsToRoot(prefs);
      return prefs;
    },
    toggleDyslexia: function () {
      return A11y.setDyslexia(!Store.getPrefs().dyslexia);
    },
    announce: announce,
    isSpeechSupported: isSpeechSupported,
    speak: speak,
    stopSpeaking: stopSpeaking,
    isSpeaking: function () {
      return speakingActive;
    }
  };

  // =========================================================================
  // CC BY 4.0 Colophon (text-only attribution, zero emblem graphics or URLs)
  // =========================================================================

  function renderColophon(containerEl, rootPath) {
    if (!containerEl || typeof document === 'undefined') {
      return null;
    }
    var root = typeof rootPath === 'string' ? rootPath : './';
    var target;
    if (
      typeof containerEl.getAttribute === 'function' &&
      containerEl.getAttribute('data-dc-colophon') === 'cc-by-4.0'
    ) {
      target = containerEl;
      clearNode(target);
    } else {
      clearNode(containerEl);
      target = el('div', {
        className: 'dc-colophon',
        'data-dc-colophon': 'cc-by-4.0'
      });
      containerEl.appendChild(target);
    }

    var creditP = el('p', null, [
      el('strong', null, 'Bronvermelding (CC BY 4.0): '),
      'Cosgrove, J. & Cachia, R. (2025), ',
      el('em', null, 'DigComp 3.0: European Digital Competence Framework – Fifth Edition'),
      ', Publications Office of the European Union, Luxembourg, JRC144121, doi:10.2760/0001149. Licentie: CC BY 4.0.'
    ]);

    var adaptP = el('p', null, [
      'Nederlandse MBO-adaptatie (Niveaus 1–4) met verwerking van de officiële JRC-errata (stand 27 januari 2026; 522 leeruitkomsten). ',
      'Werkt volledig offline en AVG-proof zonder externe trackers of accounts; voortgang blijft lokaal op dit apparaat.'
    ]);

    var navP = el('p', { className: 'dc-colophon__links' }, [
      el('a', { href: resolvePath(root, 'index.html') }, 'Startportaal'),
      ' · ',
      el('a', { href: resolvePath(root, 'docenten/index.html') }, 'Docentenportaal')
    ]);

    target.appendChild(creditP);
    target.appendChild(adaptP);
    target.appendChild(navP);
    return target;
  }

  // =========================================================================
  // Accessible Non-Blocking Inline Dialog Helpers
  // =========================================================================

  var dialogSeq = 0;
  var openDialogStack = [];

  var FORM_CONTROL_TAGS = {
    BUTTON: true,
    INPUT: true,
    SELECT: true,
    TEXTAREA: true
  };

  var DISABLEABLE_TAGS = {
    BUTTON: true,
    INPUT: true,
    SELECT: true,
    TEXTAREA: true,
    FIELDSET: true,
    OPTGROUP: true,
    OPTION: true
  };

  function getUpperTagName(node) {
    return node && typeof node.tagName === 'string' ? node.tagName.toUpperCase() : '';
  }

  function isNodeInside(container, node) {
    if (!container || !node) {
      return false;
    }
    if (node === container) {
      return true;
    }
    if (typeof container.contains === 'function') {
      return container.contains(node);
    }
    var cur = node;
    while (cur) {
      if (cur === container) {
        return true;
      }
      cur = cur.parentNode;
    }
    return false;
  }

  function isFirstChildOfTag(node, parentEl, upperTag) {
    if (!node || !parentEl || !parentEl.childNodes) {
      return false;
    }
    var children = parentEl.childNodes;
    for (var i = 0; i < children.length; i += 1) {
      var ch = children[i];
      if (ch && ch.nodeType === 1 && getUpperTagName(ch) === upperTag) {
        return ch === node;
      }
    }
    return false;
  }

  function getParsedTabIndex(node) {
    if (!node || typeof node.hasAttribute !== 'function' || !node.hasAttribute('tabindex')) {
      return null;
    }
    var raw = typeof node.getAttribute === 'function' ? node.getAttribute('tabindex') : null;
    if (raw === null || raw === undefined) {
      return null;
    }
    var trimmed = String(raw).trim();
    if (!trimmed) {
      return null;
    }
    var parsed = parseInt(trimmed, 10);
    return Number.isFinite(parsed) && parsed >= -2147483648 && parsed <= 2147483647
      ? parsed
      : null;
  }

  function hasAttrOrPropBool(node, attrName, propName) {
    if (!node) {
      return false;
    }
    if (node[propName] === true) {
      return true;
    }
    return typeof node.hasAttribute === 'function' && node.hasAttribute(attrName);
  }

  function isHiddenOrInertSubtree(node, dialogEl) {
    var cur = node;
    var prev = null;
    var computedStyleFn =
      typeof global.getComputedStyle === 'function' ? global.getComputedStyle : null;
    var fallbackVisibility = '';

    while (cur && cur.nodeType === 1) {
      if (hasAttrOrPropBool(cur, 'hidden', 'hidden')) {
        return true;
      }
      if (hasAttrOrPropBool(cur, 'inert', 'inert')) {
        return true;
      }
      if (typeof cur.getAttribute === 'function' && cur.getAttribute('aria-hidden') === 'true') {
        return true;
      }

      if (prev && getUpperTagName(cur) === 'DETAILS') {
        var detailsOpen = hasAttrOrPropBool(cur, 'open', 'open');
        if (
          !detailsOpen &&
          !(getUpperTagName(prev) === 'SUMMARY' && isFirstChildOfTag(prev, cur, 'SUMMARY'))
        ) {
          return true;
        }
      }

      var cs = null;
      if (computedStyleFn) {
        try {
          cs = computedStyleFn.call(global, cur);
        } catch {
          cs = null;
        }
      }

      var disp =
        cs && typeof cs.display === 'string' && cs.display
          ? cs.display
          : cur.style && typeof cur.style.display === 'string'
            ? cur.style.display
            : '';
      if (disp.trim().toLowerCase() === 'none') {
        return true;
      }

      var visVal =
        cs && typeof cs.visibility === 'string' && cs.visibility.trim()
          ? cs.visibility.trim().toLowerCase()
          : cur.style && typeof cur.style.visibility === 'string' && cur.style.visibility.trim()
            ? cur.style.visibility.trim().toLowerCase()
            : '';
      var isInheritedVis =
        visVal === 'inherit' ||
        visVal === 'unset' ||
        visVal === 'revert' ||
        visVal === 'revert-layer';

      if (cur === node) {
        if (visVal === 'hidden' || visVal === 'collapse') {
          return true;
        }
        if (visVal && !isInheritedVis) {
          fallbackVisibility = visVal;
        }
      } else if (!fallbackVisibility && visVal && !isInheritedVis) {
        fallbackVisibility = visVal;
      }

      if (cur === dialogEl) {
        break;
      }
      prev = cur;
      cur = cur.parentNode;
    }

    return fallbackVisibility === 'hidden' || fallbackVisibility === 'collapse';
  }

  function isDisabledInDialog(node, dialogEl, tag) {
    if (hasOwn(DISABLEABLE_TAGS, tag) && hasAttrOrPropBool(node, 'disabled', 'disabled')) {
      return true;
    }
    if (!hasOwn(FORM_CONTROL_TAGS, tag)) {
      return false;
    }
    var prev = node;
    var cur = node.parentNode;
    while (cur && cur.nodeType === 1) {
      if (
        getUpperTagName(cur) === 'FIELDSET' &&
        hasAttrOrPropBool(cur, 'disabled', 'disabled')
      ) {
        if (!(getUpperTagName(prev) === 'LEGEND' && isFirstChildOfTag(prev, cur, 'LEGEND'))) {
          return true;
        }
      }
      if (cur === dialogEl) {
        break;
      }
      prev = cur;
      cur = cur.parentNode;
    }
    return false;
  }

  function getContentEditableState(node) {
    if (!node || typeof node.hasAttribute !== 'function' || !node.hasAttribute('contenteditable')) {
      return 'inherit';
    }
    var raw = String(node.getAttribute('contenteditable') || '').trim().toLowerCase();
    if (raw === '' || raw === 'true' || raw === 'plaintext-only') {
      return 'true';
    }
    if (raw === 'false') {
      return 'false';
    }
    return 'inherit';
  }

  function isContentEditableHost(node, dialogEl) {
    if (getContentEditableState(node) !== 'true') {
      return false;
    }
    var cur = node.parentNode;
    while (cur && cur.nodeType === 1) {
      var state = getContentEditableState(cur);
      if (state === 'false') {
        return true;
      }
      if (state === 'true') {
        return false;
      }
      if (cur === dialogEl) {
        break;
      }
      cur = cur.parentNode;
    }
    return true;
  }

  function isFocusableElement(node, dialogEl) {
    if (!node || node.nodeType !== 1 || node === dialogEl) {
      return false;
    }
    var tag = getUpperTagName(node);
    if (!tag) {
      return false;
    }

    if (tag === 'INPUT') {
      var inputType =
        (typeof node.getAttribute === 'function' && node.getAttribute('type')) || node.type || '';
      if (String(inputType).trim().toLowerCase() === 'hidden') {
        return false;
      }
    }

    var parsedTabIndex = getParsedTabIndex(node);
    if (parsedTabIndex !== null && parsedTabIndex < 0) {
      return false;
    }

    var isCandidate = false;
    if (
      tag === 'BUTTON' ||
      tag === 'INPUT' ||
      tag === 'SELECT' ||
      tag === 'TEXTAREA' ||
      tag === 'IFRAME'
    ) {
      isCandidate = true;
    } else if (tag === 'A' || tag === 'AREA') {
      isCandidate = typeof node.hasAttribute === 'function' && node.hasAttribute('href');
    } else if (tag === 'AUDIO' || tag === 'VIDEO') {
      isCandidate = typeof node.hasAttribute === 'function' && node.hasAttribute('controls');
    } else if (
      tag === 'SUMMARY' &&
      node.parentNode &&
      getUpperTagName(node.parentNode) === 'DETAILS'
    ) {
      isCandidate = isFirstChildOfTag(node, node.parentNode, 'SUMMARY');
    }

    if (!isCandidate && isContentEditableHost(node, dialogEl)) {
      isCandidate = true;
    }

    if (!isCandidate && parsedTabIndex !== null && parsedTabIndex >= 0) {
      isCandidate = true;
    }

    if (!isCandidate) {
      return false;
    }

    if (isDisabledInDialog(node, dialogEl, tag)) {
      return false;
    }

    if (isHiddenOrInertSubtree(node, dialogEl)) {
      return false;
    }

    return true;
  }

  function getRadioGroupScope(radioEl, dialogEl) {
    if (radioEl && radioEl.form && radioEl.form.nodeType === 1) {
      return radioEl.form;
    }
    var cur = radioEl.parentNode;
    while (cur && cur.nodeType === 1) {
      if (getUpperTagName(cur) === 'FORM') {
        return cur;
      }
      if (cur === dialogEl) {
        break;
      }
      cur = cur.parentNode;
    }
    return dialogEl;
  }

  function getRadioName(node) {
    return (
      (typeof node.getAttribute === 'function' && node.getAttribute('name')) || node.name || ''
    );
  }

  function isNamedRadioInput(node) {
    if (!node || getUpperTagName(node) !== 'INPUT') {
      return false;
    }
    var rType =
      (typeof node.getAttribute === 'function' && node.getAttribute('type')) || node.type || '';
    if (String(rType).trim().toLowerCase() !== 'radio') {
      return false;
    }
    return Boolean(getRadioName(node));
  }

  function isSameNamedRadioGroup(a, b, dialogEl) {
    if (!a || !b || !isNamedRadioInput(a) || !isNamedRadioInput(b)) {
      return false;
    }
    return (
      getRadioName(a) === getRadioName(b) &&
      getRadioGroupScope(a, dialogEl) === getRadioGroupScope(b, dialogEl)
    );
  }

  function hasEarlierSameRadioGroup(focusables, idx, dialogEl) {
    var node = focusables[idx];
    if (!isNamedRadioInput(node)) {
      return false;
    }
    for (var k = 0; k < idx; k += 1) {
      if (isSameNamedRadioGroup(focusables[k], node, dialogEl)) {
        return true;
      }
    }
    return false;
  }

  function hasLaterSameRadioGroup(focusables, idx, dialogEl) {
    var node = focusables[idx];
    if (!isNamedRadioInput(node)) {
      return false;
    }
    for (var k = idx + 1; k < focusables.length; k += 1) {
      if (isSameNamedRadioGroup(focusables[k], node, dialogEl)) {
        return true;
      }
    }
    return false;
  }

  function isAtForwardEnd(focusables, activeIndex, dialogEl) {
    if (activeIndex < 0) {
      return false;
    }
    var active = focusables[activeIndex];
    for (var j = activeIndex + 1; j < focusables.length; j += 1) {
      var cand = focusables[j];
      if (
        !isSameNamedRadioGroup(active, cand, dialogEl) &&
        !hasEarlierSameRadioGroup(focusables, j, dialogEl)
      ) {
        return false;
      }
    }
    return true;
  }

  function isAtBackwardStart(focusables, activeIndex, dialogEl) {
    if (activeIndex < 0) {
      return false;
    }
    var active = focusables[activeIndex];
    for (var j = activeIndex - 1; j >= 0; j -= 1) {
      var cand = focusables[j];
      if (
        !isSameNamedRadioGroup(active, cand, dialogEl) &&
        !hasLaterSameRadioGroup(focusables, j, dialogEl)
      ) {
        return false;
      }
    }
    return true;
  }

  function findNextPositiveTabTarget(focusables, activeIndex, shiftKey, dialogEl) {
    var len = focusables.length;
    var active = focusables[activeIndex];
    var step = shiftKey ? -1 : 1;
    var idx = activeIndex;
    for (var steps = 0; steps < len; steps += 1) {
      idx = (idx + step + len) % len;
      var cand = focusables[idx];
      if (isSameNamedRadioGroup(active, cand, dialogEl)) {
        continue;
      }
      if (
        shiftKey
          ? hasLaterSameRadioGroup(focusables, idx, dialogEl)
          : hasEarlierSameRadioGroup(focusables, idx, dialogEl)
      ) {
        continue;
      }
      return cand;
    }
    return shiftKey ? focusables[len - 1] : focusables[0];
  }

  function isDetachedDialogHandle(handle) {
    return Boolean(
      handle &&
        handle.dialog &&
        typeof handle.dialog.isConnected === 'boolean' &&
        !handle.dialog.isConnected
    );
  }

  function pruneDetachedTopDialogs() {
    while (openDialogStack.length > 0) {
      var top = openDialogStack[openDialogStack.length - 1];
      if (isDetachedDialogHandle(top)) {
        try {
          top.close();
        } catch {
          var idx = openDialogStack.indexOf(top);
          if (idx !== -1) {
            openDialogStack.splice(idx, 1);
          }
        }
        if (openDialogStack[openDialogStack.length - 1] === top) {
          openDialogStack.pop();
        }
      } else {
        break;
      }
    }
  }

  function getModalFocusables(dialogEl) {
    if (!dialogEl || dialogEl.nodeType !== 1) {
      return [];
    }
    if (isHiddenOrInertSubtree(dialogEl, dialogEl)) {
      return [];
    }

    var rawList = [];
    function walk(parent) {
      var children = parent.childNodes;
      if (!children) {
        return;
      }
      for (var i = 0; i < children.length; i += 1) {
        var child = children[i];
        if (!child || child.nodeType !== 1) {
          continue;
        }
        if (
          hasAttrOrPropBool(child, 'hidden', 'hidden') ||
          hasAttrOrPropBool(child, 'inert', 'inert') ||
          (typeof child.getAttribute === 'function' && child.getAttribute('aria-hidden') === 'true')
        ) {
          continue;
        }
        if (isFocusableElement(child, dialogEl)) {
          rawList.push(child);
        }
        walk(child);
      }
    }
    walk(dialogEl);

    // Within named radio groups that have a checked member, only the checked radio is in Tab order
    var checkedRadioScopes = [];
    var checkedRadioNames = [];
    for (var r = 0; r < rawList.length; r += 1) {
      var rn = rawList[r];
      if (isNamedRadioInput(rn) && rn.checked) {
        checkedRadioScopes.push(getRadioGroupScope(rn, dialogEl));
        checkedRadioNames.push(getRadioName(rn));
      }
    }

    var filtered = [];
    for (var f = 0; f < rawList.length; f += 1) {
      var item = rawList[f];
      if (checkedRadioNames.length > 0 && isNamedRadioInput(item) && !item.checked) {
        var fName = getRadioName(item);
        var fScope = getRadioGroupScope(item, dialogEl);
        var skipUnchecked = false;
        for (var c = 0; c < checkedRadioNames.length; c += 1) {
          if (checkedRadioNames[c] === fName && checkedRadioScopes[c] === fScope) {
            skipUnchecked = true;
            break;
          }
        }
        if (skipUnchecked) {
          continue;
        }
      }
      filtered.push(item);
    }

    var positive = [];
    var normal = [];
    for (var idx = 0; idx < filtered.length; idx += 1) {
      var elItem = filtered[idx];
      var ti = getParsedTabIndex(elItem);
      if (ti !== null && ti > 0) {
        positive.push({ node: elItem, ti: ti, order: idx });
      } else {
        normal.push(elItem);
      }
    }
    if (positive.length === 0) {
      return normal;
    }
    positive.sort(function (a, b) {
      return a.ti !== b.ti ? a.ti - b.ti : a.order - b.order;
    });
    var ordered = [];
    for (var p = 0; p < positive.length; p += 1) {
      ordered.push(positive[p].node);
    }
    for (var n = 0; n < normal.length; n += 1) {
      ordered.push(normal[n]);
    }
    return ordered;
  }

  function isNodeBeforeInTree(a, b, root) {
    if (!a || !b || a === b) {
      return false;
    }
    if (typeof b.compareDocumentPosition === 'function') {
      return Boolean(b.compareDocumentPosition(a) & 2);
    }
    var seenA = false;
    var found = false;
    var result = false;
    function scan(parent) {
      if (found || !parent || !parent.childNodes) {
        return;
      }
      var kids = parent.childNodes;
      for (var i = 0; i < kids.length; i += 1) {
        var ch = kids[i];
        if (ch === a) {
          seenA = true;
        }
        if (ch === b) {
          result = seenA;
          found = true;
          return;
        }
        scan(ch);
        if (found) {
          return;
        }
      }
    }
    scan(root);
    return result;
  }

  function isNodeAfterInTree(a, b, root) {
    if (!a || !b || a === b) {
      return false;
    }
    if (typeof b.compareDocumentPosition === 'function') {
      return Boolean(b.compareDocumentPosition(a) & 4);
    }
    var seenB = false;
    var found = false;
    var result = false;
    function scan(parent) {
      if (found || !parent || !parent.childNodes) {
        return;
      }
      var kids = parent.childNodes;
      for (var i = 0; i < kids.length; i += 1) {
        var ch = kids[i];
        if (ch === b) {
          seenB = true;
        }
        if (ch === a) {
          result = seenB;
          found = true;
          return;
        }
        scan(ch);
        if (found) {
          return;
        }
      }
    }
    scan(root);
    return result;
  }

  function openDialog(options) {
    if (typeof document === 'undefined' || !document.body) {
      return null;
    }
    var opts = isPlainObject(options) ? options : {};
    dialogSeq += 1;
    var titleId = 'dc-dialog-title-' + dialogSeq;
    var closed = false;
    var redirectingFocus = false;
    var dialogHandle = null;

    var closeBtn = el(
      'button',
      {
        type: 'button',
        className: 'dc-btn dc-btn--ghost dc-btn--sm',
        'aria-label': opts.closeLabel || 'Sluit venster',
        'data-dc-action': 'close-dialog',
        onClick: function () {
          close();
        }
      },
      'Sluiten'
    );

    var headerEl = el('div', { className: 'dc-modal__header' }, [
      el('h2', { id: titleId, className: 'dc-modal__title' }, opts.title || 'Melding'),
      closeBtn
    ]);

    var bodyContainer = el('div', { className: 'dc-modal__body' });
    if (opts.bodyEl) {
      appendChildren(bodyContainer, opts.bodyEl, document);
    }

    var dialogEl = el(
      'div',
      {
        className: 'dc-modal',
        role: 'dialog',
        'aria-modal': 'true',
        'aria-labelledby': titleId,
        tabIndex: -1
      },
      [headerEl, bodyContainer]
    );

    var backdrop = el(
      'div',
      {
        className: 'dc-modal-backdrop',
        onClick: function (evt) {
          if (evt.target === backdrop) {
            close();
          }
        }
      },
      [dialogEl]
    );

    function isTopmostDialog() {
      if (closed) {
        return false;
      }
      if (typeof dialogEl.isConnected === 'boolean' && !dialogEl.isConnected) {
        close();
        return false;
      }
      pruneDetachedTopDialogs();
      return (
        openDialogStack.length > 0 &&
        openDialogStack[openDialogStack.length - 1] === dialogHandle
      );
    }

    function safeFocus(target) {
      if (!target || typeof target.focus !== 'function') {
        return;
      }
      try {
        target.focus();
      } catch {
        // Ignore focus errors in restricted environments
      }
    }

    function onKeyDown(evt) {
      if (!isTopmostDialog()) {
        return;
      }
      if (evt.key === 'Escape') {
        if (typeof evt.preventDefault === 'function') {
          evt.preventDefault();
        }
        if (typeof evt.stopImmediatePropagation === 'function') {
          evt.stopImmediatePropagation();
        }
        if (typeof evt.stopPropagation === 'function') {
          evt.stopPropagation();
        }
        close();
        return;
      }

      if (evt.key === 'Tab' && !evt.altKey && !evt.ctrlKey && !evt.metaKey) {
        var focusables = getModalFocusables(dialogEl);
        if (focusables.length === 0) {
          if (typeof evt.preventDefault === 'function') {
            evt.preventDefault();
          }
          safeFocus(dialogEl);
          return;
        }

        var first = focusables[0];
        var last = focusables[focusables.length - 1];
        var active = document.activeElement || null;
        var activeInside = isNodeInside(dialogEl, active);
        var activeIndex = active ? focusables.indexOf(active) : -1;
        var firstTi = getParsedTabIndex(first);
        var hasPositiveTabIndex = firstTi !== null && firstTi > 0;

        if (hasPositiveTabIndex) {
          if (typeof evt.preventDefault === 'function') {
            evt.preventDefault();
          }
          if (activeIndex !== -1) {
            safeFocus(
              findNextPositiveTabTarget(focusables, activeIndex, Boolean(evt.shiftKey), dialogEl)
            );
          } else {
            safeFocus(evt.shiftKey ? last : first);
          }
          return;
        }

        if (evt.shiftKey) {
          if (
            !activeInside ||
            active === dialogEl ||
            active === first ||
            (activeIndex !== -1 && isAtBackwardStart(focusables, activeIndex, dialogEl)) ||
            (activeIndex === -1 && isNodeBeforeInTree(active, first, dialogEl))
          ) {
            if (typeof evt.preventDefault === 'function') {
              evt.preventDefault();
            }
            safeFocus(last);
          }
        } else {
          if (
            !activeInside ||
            active === dialogEl ||
            active === last ||
            (activeIndex !== -1 && isAtForwardEnd(focusables, activeIndex, dialogEl)) ||
            (activeIndex === -1 && isNodeAfterInTree(active, last, dialogEl))
          ) {
            if (typeof evt.preventDefault === 'function') {
              evt.preventDefault();
            }
            safeFocus(first);
          }
        }
      }
    }

    function focusFirstOrDialog() {
      var focusables = getModalFocusables(dialogEl);
      var target = focusables.length > 0 ? focusables[0] : dialogEl;
      safeFocus(target);
      if (target !== dialogEl && !isNodeInside(dialogEl, document.activeElement)) {
        safeFocus(dialogEl);
      }
    }

    function onFocusIn(evt) {
      if (!isTopmostDialog() || redirectingFocus) {
        return;
      }
      var target = evt && evt.target ? evt.target : document.activeElement;
      if (isNodeInside(dialogEl, target)) {
        return;
      }
      redirectingFocus = true;
      try {
        focusFirstOrDialog();
      } finally {
        redirectingFocus = false;
      }
    }

    function close() {
      if (closed) {
        return;
      }
      closed = true;
      var wasConnected =
        typeof dialogEl.isConnected === 'boolean'
          ? dialogEl.isConnected
          : Boolean(backdrop.parentNode);
      var stackIdx = openDialogStack.indexOf(dialogHandle);
      var wasTopmost = false;
      if (stackIdx !== -1) {
        wasTopmost = true;
        for (var s = stackIdx + 1; s < openDialogStack.length; s += 1) {
          if (!isDetachedDialogHandle(openDialogStack[s])) {
            wasTopmost = false;
            break;
          }
        }
        openDialogStack.splice(stackIdx, 1);
      }
      document.removeEventListener('keydown', onKeyDown, true);
      document.removeEventListener('focusin', onFocusIn, true);
      if (backdrop.parentNode) {
        backdrop.parentNode.removeChild(backdrop);
      }
      if (wasTopmost) {
        pruneDetachedTopDialogs();
        if (openDialogStack.length > 0) {
          var nextTop = openDialogStack[openDialogStack.length - 1];
          if (nextTop && nextTop.dialog) {
            if (
              wasConnected &&
              opts.triggerEl &&
              typeof opts.triggerEl.focus === 'function' &&
              isNodeInside(nextTop.dialog, opts.triggerEl)
            ) {
              safeFocus(opts.triggerEl);
            }
            var curActive = document.activeElement || null;
            if (
              !isNodeInside(nextTop.dialog, curActive) &&
              typeof nextTop.focusInside === 'function'
            ) {
              nextTop.focusInside();
            }
          }
        } else if (wasConnected && opts.triggerEl && typeof opts.triggerEl.focus === 'function') {
          safeFocus(opts.triggerEl);
        }
      }
      if (typeof opts.onClose === 'function') {
        opts.onClose();
      }
    }

    dialogHandle = {
      backdrop: backdrop,
      dialog: dialogEl,
      close: close,
      focusInside: focusFirstOrDialog
    };
    openDialogStack.push(dialogHandle);

    document.addEventListener('keydown', onKeyDown, true);
    document.addEventListener('focusin', onFocusIn, true);
    document.body.appendChild(backdrop);

    var focusTarget =
      opts.initialFocusEl && isNodeInside(dialogEl, opts.initialFocusEl)
        ? opts.initialFocusEl
        : dialogEl;
    safeFocus(focusTarget);
    if (!isNodeInside(dialogEl, document.activeElement)) {
      focusFirstOrDialog();
    }

    return dialogHandle;
  }

  function openResetProgressDialog(triggerEl, onConfirmed) {
    var handle = null;
    var cancelBtn = el(
      'button',
      {
        type: 'button',
        className: 'dc-btn dc-btn--secondary',
        'data-dc-action': 'cancel-reset-progress',
        onClick: function () {
          if (handle) {
            handle.close();
          }
        }
      },
      'Annuleren'
    );

    var confirmBtn = el(
      'button',
      {
        type: 'button',
        className: 'dc-btn dc-btn--danger',
        'data-dc-action': 'confirm-reset-progress',
        onClick: function () {
          Store.resetAll();
          A11y.announce('Alle lokale voortgang en gegevens zijn gewist.', 'assertive');
          if (handle) {
            handle.close();
          }
          if (typeof onConfirmed === 'function') {
            onConfirmed();
          }
        }
      },
      'Ja, wis alle voortgang'
    );

    var bodyEl = el('div', null, [
      el(
        'p',
        null,
        'Weet je zeker dat je alle opgeslagen voortgang, sterren, reflecties en je naam van deze computer wilt wissen? Tip: maak eerst een JSON-back-up als je je resultaten wilt bewaren.'
      ),
      el('div', { className: 'dc-modal__actions' }, [cancelBtn, confirmBtn])
    ]);

    handle = openDialog({
      title: 'Wis voortgang (gedeelde pc)',
      bodyEl: bodyEl,
      triggerEl: triggerEl,
      initialFocusEl: cancelBtn
    });
    return handle;
  }

  DigComp.el = el;
  DigComp.svgEl = svgEl;
  DigComp.clearNode = clearNode;
  DigComp.sanitizeUrl = sanitizeUrl;
  DigComp.resolvePath = resolvePath;
  DigComp.Store = Store;
  DigComp.A11y = A11y;
  DigComp.renderColophon = renderColophon;
  DigComp.openDialog = openDialog;
  DigComp.openResetProgressDialog = openResetProgressDialog;
})(typeof window !== 'undefined' ? window : globalThis);
