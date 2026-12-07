/**
 * DigComp 3.0 MBO Lessenserie — Core Platform Unit Test Suite (Suites 1–6)
 * Zero-dependency Node built-in test runner (`node --test tests/unit/test_core.mjs`).
 *
 * Exports reusable sandbox helpers (`REPO_ROOT`, `normText`, `createSandbox`, `loadM1bScripts`)
 * so M1c can append Portal/Hub HTML verification suites cleanly.
 */
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
export const REPO_ROOT = path.resolve(__dirname, '../..');

const M1B_JS_FILES = [
  'shared/js/digcomp-data.js',
  'shared/js/core.js',
  'shared/js/game-shell.js',
  'shared/js/lesson-shell.js'
];

const SCRIPT_CACHE = new Map();
for (const rel of M1B_JS_FILES) {
  const abs = path.join(REPO_ROOT, rel);
  const src = fs.readFileSync(abs, 'utf8');
  SCRIPT_CACHE.set(rel, {
    abs,
    src,
    script: new vm.Script(src, { filename: abs })
  });
}

export function normText(str) {
  return String(str || '')
    .replace(/\u00a0/g, ' ')
    .trim()
    .replace(/[’']/g, "'")
    .replace(/\.$/, '');
}

// ============================================================================
// Lightweight Realistic DOM & Browser Sandbox for Classic <script defer> IIFEs
// ============================================================================

function camelToKebab(str) {
  return str.replace(/[A-Z]/g, (m) => '-' + m.toLowerCase());
}

function kebabToCamel(str) {
  return str.replace(/-([a-z])/g, (_, ch) => ch.toUpperCase());
}

class MockEvent {
  constructor(type, init = {}) {
    this.type = type;
    this.bubbles = init.bubbles !== undefined ? Boolean(init.bubbles) : true;
    this.cancelable = init.cancelable !== undefined ? Boolean(init.cancelable) : true;
    this.key = init.key || '';
    this.shiftKey = Boolean(init.shiftKey);
    this.ctrlKey = Boolean(init.ctrlKey);
    this.altKey = Boolean(init.altKey);
    this.metaKey = Boolean(init.metaKey);
    this.clientX = init.clientX || 0;
    this.clientY = init.clientY || 0;
    this.button = init.button || 0;
    this.defaultPrevented = false;
    this._stopped = false;
    this._immediateStopped = false;
    this.target = null;
    this.currentTarget = null;
  }
  preventDefault() {
    if (this.cancelable) {
      this.defaultPrevented = true;
    }
  }
  stopPropagation() {
    this._stopped = true;
  }
  stopImmediatePropagation() {
    this._stopped = true;
    this._immediateStopped = true;
  }
}

class MockNode {
  constructor(nodeType, ownerDocument) {
    this.nodeType = nodeType;
    this.ownerDocument = ownerDocument;
    this.parentNode = null;
    this.childNodes = [];
    this._listeners = new Map();
  }
  get firstChild() {
    return this.childNodes[0] || null;
  }
  get lastChild() {
    return this.childNodes[this.childNodes.length - 1] || null;
  }
  get nextSibling() {
    if (!this.parentNode) return null;
    const idx = this.parentNode.childNodes.indexOf(this);
    return idx >= 0 && idx + 1 < this.parentNode.childNodes.length
      ? this.parentNode.childNodes[idx + 1]
      : null;
  }
  appendChild(child) {
    if (child.nodeType === 11) {
      for (const fragChild of child.childNodes.slice()) {
        this.appendChild(fragChild);
      }
      return child;
    }
    if (child.parentNode) {
      child.parentNode.removeChild(child);
    }
    child.parentNode = this;
    this.childNodes.push(child);
    return child;
  }
  insertBefore(newNode, refNode) {
    if (!refNode) {
      return this.appendChild(newNode);
    }
    if (newNode.parentNode) {
      newNode.parentNode.removeChild(newNode);
    }
    const idx = this.childNodes.indexOf(refNode);
    if (idx === -1) {
      return this.appendChild(newNode);
    }
    newNode.parentNode = this;
    this.childNodes.splice(idx, 0, newNode);
    return newNode;
  }
  removeChild(child) {
    const idx = this.childNodes.indexOf(child);
    if (idx !== -1) {
      this.childNodes.splice(idx, 1);
      child.parentNode = null;
      if (
        this.ownerDocument &&
        this.ownerDocument.activeElement &&
        child.contains(this.ownerDocument.activeElement)
      ) {
        this.ownerDocument.activeElement = this.ownerDocument.body || null;
      }
    }
    return child;
  }
  remove() {
    if (this.parentNode) {
      this.parentNode.removeChild(this);
    }
  }
  replaceChildren(...nodes) {
    for (const ch of this.childNodes.slice()) {
      ch.parentNode = null;
    }
    this.childNodes = [];
    for (const n of nodes) {
      if (typeof n === 'string') {
        this.appendChild(new MockTextNode(n, this.ownerDocument));
      } else if (n) {
        this.appendChild(n);
      }
    }
  }
  get isConnected() {
    let cur = this;
    while (cur) {
      if (cur.nodeType === 9) return true;
      cur = cur.parentNode;
    }
    return false;
  }
  contains(other) {
    let cur = other;
    while (cur) {
      if (cur === this) return true;
      cur = cur.parentNode;
    }
    return false;
  }
  addEventListener(type, fn, opts) {
    if (typeof fn !== 'function') return;
    const capture = typeof opts === 'boolean' ? opts : Boolean(opts && opts.capture);
    if (!this._listeners.has(type)) {
      this._listeners.set(type, []);
    }
    this._listeners.get(type).push({ fn, once: Boolean(opts && opts.once), capture });
  }
  removeEventListener(type, fn, opts) {
    const list = this._listeners.get(type);
    if (!list) return;
    const capture = typeof opts === 'boolean' ? opts : Boolean(opts && opts.capture);
    this._listeners.set(
      type,
      list.filter((entry) => !(entry.fn === fn && entry.capture === capture))
    );
  }
  dispatchEvent(evt) {
    if (!evt.target) {
      evt.target = this;
    }
    const path = [];
    let cur = this;
    while (cur) {
      path.push(cur);
      if (cur.nodeType === 0) {
        break;
      }
      if (cur.parentNode) {
        cur = cur.parentNode;
      } else if (cur.nodeType === 9 && cur._windowTarget) {
        cur = cur._windowTarget;
      } else {
        cur = null;
      }
    }

    // 1. Capture phase (top-down, excluding target)
    for (let i = path.length - 1; i >= 1; i -= 1) {
      const node = path[i];
      evt.currentTarget = node;
      const list = node._listeners.get(evt.type);
      if (list && list.length > 0) {
        for (const entry of list.slice()) {
          if (!entry.capture) continue;
          if (entry.once) {
            node.removeEventListener(evt.type, entry.fn, entry.capture);
          }
          entry.fn.call(node, evt);
          if (evt._immediateStopped) break;
        }
      }
      if (evt._stopped) {
        return !evt.defaultPrevented;
      }
    }

    // 2. Target phase (all listeners in registration order)
    evt.currentTarget = this;
    const targetList = this._listeners.get(evt.type);
    if (targetList && targetList.length > 0) {
      for (const entry of targetList.slice()) {
        if (entry.once) {
          this.removeEventListener(evt.type, entry.fn, entry.capture);
        }
        entry.fn.call(this, evt);
        if (evt._immediateStopped) break;
      }
    }
    if (!evt.bubbles || evt._stopped) {
      return !evt.defaultPrevented;
    }

    // 3. Bubble phase (bottom-up, excluding target)
    for (let i = 1; i < path.length; i += 1) {
      const node = path[i];
      evt.currentTarget = node;
      const list = node._listeners.get(evt.type);
      if (list && list.length > 0) {
        for (const entry of list.slice()) {
          if (entry.capture) continue;
          if (entry.once) {
            node.removeEventListener(evt.type, entry.fn, entry.capture);
          }
          entry.fn.call(node, evt);
          if (evt._immediateStopped) break;
        }
      }
      if (evt._stopped) {
        break;
      }
    }
    return !evt.defaultPrevented;
  }
}

class MockTextNode extends MockNode {
  constructor(text, doc) {
    super(3, doc);
    this.nodeValue = String(text);
  }
  get textContent() {
    return this.nodeValue;
  }
  set textContent(v) {
    this.nodeValue = String(v);
  }
}

class MockDocumentFragment extends MockNode {
  constructor(doc) {
    super(11, doc);
  }
}

function matchesSimple(el, compound) {
  if (!el || el.nodeType !== 1) return false;
  let rest = compound.trim();
  if (!rest) return false;

  // Tag name at start
  const tagMatch = /^([a-zA-Z0-9_-]+)/.exec(rest);
  if (tagMatch) {
    if (el.tagName !== tagMatch[1].toUpperCase()) return false;
    rest = rest.slice(tagMatch[0].length);
  } else if (rest.startsWith('*')) {
    rest = rest.slice(1);
  }

  while (rest.length > 0) {
    if (rest.startsWith('#')) {
      const m = /^#([a-zA-Z0-9_-]+)/.exec(rest);
      if (!m || el.id !== m[1]) return false;
      rest = rest.slice(m[0].length);
    } else if (rest.startsWith('.')) {
      const m = /^\.([a-zA-Z0-9_-]+)/.exec(rest);
      if (!m || !el.classList.contains(m[1])) return false;
      rest = rest.slice(m[0].length);
    } else if (rest.startsWith('[')) {
      const m = /^\[([a-zA-Z0-9_:-]+)(?:(\^?=)(?:"([^"]*)"|'([^']*)'|([^\]]*)))?\]/.exec(rest);
      if (!m) return false;
      const attrName = m[1].toLowerCase();
      const op = m[2];
      const expected = m[3] ?? m[4] ?? m[5];
      if (!el.hasAttribute(attrName)) return false;
      if (op) {
        const actual = el.getAttribute(attrName);
        if (op === '=' && actual !== expected) return false;
        if (op === '^=' && !String(actual).startsWith(expected)) return false;
      }
      rest = rest.slice(m[0].length);
    } else if (rest.startsWith(':not(')) {
      const end = rest.indexOf(')');
      if (end === -1) return false;
      const inner = rest.slice(5, end);
      if (matchesSimple(el, inner)) return false;
      rest = rest.slice(end + 1);
    } else {
      return false;
    }
  }
  return true;
}

function tokenizeCombinatorSelector(selector) {
  const tokens = [];
  let buf = '';
  let inBracket = 0;
  for (let i = 0; i < selector.length; i += 1) {
    const ch = selector[i];
    if (ch === '[') inBracket += 1;
    else if (ch === ']') inBracket = Math.max(0, inBracket - 1);

    if (inBracket === 0 && ch === '>') {
      if (buf.trim()) tokens.push(buf.trim());
      tokens.push('>');
      buf = '';
    } else if (inBracket === 0 && /\s/.test(ch)) {
      if (buf.trim()) {
        tokens.push(buf.trim());
        tokens.push(' ');
      }
      buf = '';
    } else {
      buf += ch;
    }
  }
  if (buf.trim()) tokens.push(buf.trim());
  // Collapse redundant spaces around '>'
  const cleaned = [];
  for (let i = 0; i < tokens.length; i += 1) {
    const t = tokens[i];
    if (t === ' ' && (cleaned[cleaned.length - 1] === '>' || tokens[i + 1] === '>' || cleaned.length === 0 || i === tokens.length - 1)) {
      continue;
    }
    cleaned.push(t);
  }
  return cleaned;
}

function matchesSingleSelector(el, selector) {
  const tokens = tokenizeCombinatorSelector(selector);
  if (tokens.length === 0) return false;

  function matchFrom(node, idx) {
    if (!matchesSimple(node, tokens[idx])) return false;
    if (idx === 0) return true;
    const comb = tokens[idx - 1];
    const nextIdx = idx - 2;
    if (comb === '>') {
      return Boolean(node.parentNode && node.parentNode.nodeType === 1 && matchFrom(node.parentNode, nextIdx));
    }
    let anc = node.parentNode;
    while (anc && anc.nodeType === 1) {
      if (matchFrom(anc, nextIdx)) return true;
      anc = anc.parentNode;
    }
    return false;
  }

  return matchFrom(el, tokens.length - 1);
}

function matchesSelector(el, selectorList) {
  const parts = String(selectorList).split(',');
  for (const part of parts) {
    if (matchesSingleSelector(el, part.trim())) return true;
  }
  return false;
}

class MockElement extends MockNode {
  constructor(tagName, doc, ns = null) {
    super(1, doc);
    this.tagName = ns ? tagName : tagName.toUpperCase();
    this.namespaceURI = ns;
    this.attributes = new Map();
    this.style = {
      setProperty(k, v) {
        this[k] = String(v);
      },
      getPropertyValue(k) {
        return this[k] || '';
      }
    };
    this._value = '';
    this._checked = false;
    this._disabled = false;
    this._hidden = false;
    this._inert = false;
    this._open = false;
    this.tabIndex = -1;

    const self = this;
    this.classList = {
      _list() {
        const raw = self.attributes.get('class') || '';
        return raw ? raw.trim().split(/\s+/).filter(Boolean) : [];
      },
      _save(arr) {
        self.attributes.set('class', arr.join(' '));
      },
      contains(c) {
        return this._list().includes(c);
      },
      add(...cls) {
        const cur = this._list();
        for (const c of cls) {
          if (c && !cur.includes(c)) cur.push(c);
        }
        this._save(cur);
      },
      remove(...cls) {
        this._save(this._list().filter((c) => !cls.includes(c)));
      },
      toggle(c, force) {
        const has = this.contains(c);
        const next = force !== undefined ? Boolean(force) : !has;
        if (next) this.add(c);
        else this.remove(c);
        return next;
      }
    };

    this.dataset = new Proxy(
      {},
      {
        get(_, prop) {
          if (typeof prop !== 'string') return undefined;
          return self.attributes.get('data-' + camelToKebab(prop));
        },
        set(_, prop, val) {
          if (typeof prop === 'string') {
            self.attributes.set('data-' + camelToKebab(prop), String(val));
          }
          return true;
        },
        ownKeys() {
          const out = [];
          for (const k of self.attributes.keys()) {
            if (k.startsWith('data-')) out.push(kebabToCamel(k.slice(5)));
          }
          return out;
        },
        getOwnPropertyDescriptor(_, prop) {
          if (typeof prop === 'string' && self.attributes.has('data-' + camelToKebab(prop))) {
            return { enumerable: true, configurable: true, value: self.attributes.get('data-' + camelToKebab(prop)) };
          }
          return undefined;
        }
      }
    );
  }

  get className() {
    return this.attributes.get('class') || '';
  }
  set className(v) {
    this.attributes.set('class', String(v));
  }
  get id() {
    return this.attributes.get('id') || '';
  }
  set id(v) {
    this.attributes.set('id', String(v));
  }
  get href() {
    return this.attributes.get('href') || '';
  }
  set href(v) {
    this.attributes.set('href', String(v));
  }
  get src() {
    return this.attributes.get('src') || '';
  }
  set src(v) {
    this.attributes.set('src', String(v));
  }
  get type() {
    return this.attributes.get('type') || '';
  }
  set type(v) {
    this.attributes.set('type', String(v));
  }
  get name() {
    return this.attributes.get('name') || '';
  }
  set name(v) {
    this.attributes.set('name', String(v));
  }
  get role() {
    return this.attributes.get('role') || '';
  }
  set role(v) {
    this.attributes.set('role', String(v));
  }
  get value() {
    return this._value;
  }
  set value(v) {
    this._value = String(v);
  }
  get disabled() {
    return this._disabled;
  }
  set disabled(v) {
    this._disabled = Boolean(v);
    if (this._disabled) this.attributes.set('disabled', '');
    else this.attributes.delete('disabled');
  }
  get hidden() {
    return this._hidden;
  }
  set hidden(v) {
    this._hidden = Boolean(v);
    if (this._hidden) this.attributes.set('hidden', '');
    else this.attributes.delete('hidden');
  }
  get inert() {
    return this._inert;
  }
  set inert(v) {
    this._inert = Boolean(v);
    if (this._inert) this.attributes.set('inert', '');
    else this.attributes.delete('inert');
  }
  get open() {
    return this._open;
  }
  set open(v) {
    this._open = Boolean(v);
    if (this._open) this.attributes.set('open', '');
    else this.attributes.delete('open');
  }
  get checked() {
    return this._checked;
  }
  set checked(v) {
    this._checked = Boolean(v);
  }

  setAttribute(name, val) {
    const key = String(name).toLowerCase();
    this.attributes.set(key, String(val));
    if (key === 'disabled') this._disabled = true;
    if (key === 'hidden') this._hidden = true;
    if (key === 'inert') this._inert = true;
    if (key === 'open') this._open = true;
    if (key === 'value') this._value = String(val);
    if (key === 'tabindex') this.tabIndex = Number(val);
  }
  getAttribute(name) {
    const key = String(name).toLowerCase();
    return this.attributes.has(key) ? this.attributes.get(key) : null;
  }
  hasAttribute(name) {
    return this.attributes.has(String(name).toLowerCase());
  }
  removeAttribute(name) {
    const key = String(name).toLowerCase();
    this.attributes.delete(key);
    if (key === 'disabled') this._disabled = false;
    if (key === 'hidden') this._hidden = false;
    if (key === 'inert') this._inert = false;
    if (key === 'open') this._open = false;
  }

  get textContent() {
    let out = '';
    for (const ch of this.childNodes) {
      out += ch.textContent;
    }
    return out;
  }
  set textContent(v) {
    for (const ch of this.childNodes) {
      ch.parentNode = null;
    }
    this.childNodes = [];
    const str = String(v);
    if (str.length > 0) {
      this.appendChild(new MockTextNode(str, this.ownerDocument));
    }
  }

  get innerHTML() {
    return this.textContent;
  }
  set innerHTML(v) {
    const str = String(v);
    if (str.length > 0 && this.ownerDocument && this.ownerDocument._unsafeInnerHTMLWrites) {
      this.ownerDocument._unsafeInnerHTMLWrites.push({ tag: this.tagName, value: str });
    }
    this.textContent = str;
  }

  matches(sel) {
    return matchesSelector(this, sel);
  }
  closest(sel) {
    let cur = this;
    while (cur && cur.nodeType === 1) {
      if (cur.matches(sel)) return cur;
      cur = cur.parentNode;
    }
    return null;
  }
  querySelectorAll(sel) {
    const out = [];
    const walk = (node) => {
      for (const ch of node.childNodes) {
        if (ch.nodeType === 1) {
          if (ch.matches(sel)) out.push(ch);
          walk(ch);
        }
      }
    };
    walk(this);
    return out;
  }
  querySelector(sel) {
    return this.querySelectorAll(sel)[0] || null;
  }
  focus() {
    if (!this.isConnected) {
      return;
    }
    if (this.ownerDocument) {
      this.ownerDocument.activeElement = this;
    }
    this.dispatchEvent(new MockEvent('focus', { bubbles: false, cancelable: false }));
    this.dispatchEvent(new MockEvent('focusin', { bubbles: true, cancelable: false }));
  }
  blur() {
    if (this.ownerDocument && this.ownerDocument.activeElement === this) {
      this.ownerDocument.activeElement = this.ownerDocument.body;
    }
  }
  scrollIntoView() {}
  requestFullscreen() {
    if (this.ownerDocument) {
      this.ownerDocument.fullscreenElement = this;
      this.ownerDocument.dispatchEvent(new MockEvent('fullscreenchange', { bubbles: false }));
    }
    return Promise.resolve();
  }
  click() {
    if (this.disabled) return;
    const evt = new MockEvent('click', { bubbles: true, cancelable: true });
    this.dispatchEvent(evt);
    if (!evt.defaultPrevented && this.tagName === 'BUTTON' && (this.type === 'submit' || !this.type)) {
      const form = this.closest('form');
      if (form) {
        form.dispatchEvent(new MockEvent('submit', { bubbles: true, cancelable: true }));
      }
    }
    if (!evt.defaultPrevented && this.tagName === 'SUMMARY' && this.parentNode && this.parentNode.tagName === 'DETAILS') {
      this.parentNode.open = !this.parentNode.open;
    }
  }
}

class MockDocument extends MockNode {
  constructor(bodyAttrs = {}, readyState = 'complete') {
    super(9, null);
    this.ownerDocument = this;
    this._unsafeInnerHTMLWrites = [];
    this._windowTarget = null;
    this.readyState = readyState;
    this.title = '';
    this.fullscreenElement = null;

    this.documentElement = new MockElement('html', this);
    this.documentElement.setAttribute('lang', 'nl');
    this.head = new MockElement('head', this);
    this.body = new MockElement('body', this);
    this.documentElement.appendChild(this.head);
    this.documentElement.appendChild(this.body);
    this.appendChild(this.documentElement);
    this.activeElement = this.body;

    for (const [k, v] of Object.entries(bodyAttrs)) {
      this.body.setAttribute(k, String(v));
    }
  }
  createElement(tag) {
    return new MockElement(tag, this);
  }
  createElementNS(ns, tag) {
    return new MockElement(tag, this, ns);
  }
  createTextNode(text) {
    return new MockTextNode(text, this);
  }
  createDocumentFragment() {
    return new MockDocumentFragment(this);
  }
  getElementById(id) {
    return this.querySelector('#' + id);
  }
  querySelector(sel) {
    return this.documentElement.querySelector(sel);
  }
  querySelectorAll(sel) {
    return this.documentElement.querySelectorAll(sel);
  }
  exitFullscreen() {
    this.fullscreenElement = null;
    this.dispatchEvent(new MockEvent('fullscreenchange', { bubbles: false }));
    return Promise.resolve();
  }
}

function createMemoryStorage(initial = {}) {
  const map = new Map(Object.entries(initial));
  return {
    _map: map,
    get length() {
      return map.size;
    },
    key(idx) {
      return Array.from(map.keys())[idx] ?? null;
    },
    getItem(k) {
      return map.has(String(k)) ? map.get(String(k)) : null;
    },
    setItem(k, v) {
      map.set(String(k), String(v));
    },
    removeItem(k) {
      map.delete(String(k));
    },
    clear() {
      map.clear();
    }
  };
}

export function createSandbox(options = {}) {
  const doc = new MockDocument(options.bodyAttrs || {}, options.readyState || 'complete');
  const windowListeners = new MockNode(0, doc);
  doc._windowTarget = windowListeners;

  const dialogCalls = [];
  const spoken = [];
  let cancelCount = 0;
  let printCalls = 0;

  const sandbox = {
    document: doc,
    location: {
      href: options.href || 'http://127.0.0.1:8000/Digcomp3.0/niveau-2/pijler-1/week-1/index.html',
      protocol: options.protocol || 'http:',
      pathname: options.pathname || '/Digcomp3.0/niveau-2/pijler-1/week-1/index.html',
      search: '',
      hash: ''
    },
    navigator: {
      language: 'nl-NL',
      languages: ['nl-NL', 'nl'],
      userAgent: 'DigCompUnitTest/1.0'
    },
    console,
    setTimeout,
    clearTimeout,
    setInterval,
    clearInterval,
    requestAnimationFrame: (fn) => setTimeout(fn, 0),
    cancelAnimationFrame: (id) => clearTimeout(id),
    URL,
    URLSearchParams,
    Blob,
    DOMException,
    TextEncoder: options.noTextEncoder ? undefined : TextEncoder,
    Event: MockEvent,
    KeyboardEvent: MockEvent,
    MouseEvent: MockEvent,
    PointerEvent: MockEvent,
    addEventListener: (t, fn, opts) => windowListeners.addEventListener(t, fn, opts),
    removeEventListener: (t, fn) => windowListeners.removeEventListener(t, fn),
    dispatchEvent: (evt) => windowListeners.dispatchEvent(evt),
    alert: (msg) => {
      dialogCalls.push({ type: 'alert', msg });
    },
    confirm: (msg) => {
      dialogCalls.push({ type: 'confirm', msg });
      return true;
    },
    prompt: (msg) => {
      dialogCalls.push({ type: 'prompt', msg });
      return '';
    },
    print: () => {
      printCalls += 1;
    },
    __dialogCalls: dialogCalls,
    __unsafeInnerHTMLWrites: doc._unsafeInnerHTMLWrites,
    __spoken: spoken,
    __getCancelCount: () => cancelCount,
    __getPrintCalls: () => printCalls
  };

  const storageMode = options.storageMode || 'memory';
  if (storageMode === 'throw-getter') {
    Object.defineProperty(sandbox, 'localStorage', {
      configurable: true,
      get() {
        throw new DOMException('Blocked by policy', 'SecurityError');
      }
    });
  } else if (storageMode === 'throw-methods') {
    sandbox.localStorage = {
      getItem() {
        throw new DOMException('QuotaExceeded', 'QuotaExceededError');
      },
      setItem() {
        throw new DOMException('QuotaExceeded', 'QuotaExceededError');
      },
      removeItem() {
        throw new DOMException('QuotaExceeded', 'QuotaExceededError');
      },
      clear() {
        throw new DOMException('QuotaExceeded', 'QuotaExceededError');
      }
    };
  } else if (storageMode === 'corrupted') {
    sandbox.localStorage = createMemoryStorage({
      digcomp3_mbo_v1_state: options.corruptedRaw ?? '{broken json!'
    });
  } else if (options.sharedStorage) {
    sandbox.localStorage = options.sharedStorage;
  } else {
    sandbox.localStorage = createMemoryStorage(options.initialStorage || {});
  }

  if (options.speech === 'mock') {
    class MockUtterance {
      constructor(text) {
        this.text = text;
        this.lang = '';
        this.rate = 1;
        this.voice = null;
        this.onend = null;
        this.onerror = null;
      }
    }
    sandbox.SpeechSynthesisUtterance = MockUtterance;
    sandbox.speechSynthesis = {
      getVoices: () => [{ lang: 'nl-NL', name: 'Dutch Mock' }],
      speak: (utt) => {
        spoken.push(utt);
      },
      cancel: () => {
        cancelCount += 1;
      }
    };
  } else {
    sandbox.speechSynthesis = undefined;
    sandbox.SpeechSynthesisUtterance = undefined;
  }

  sandbox.window = sandbox;
  sandbox.self = sandbox;
  sandbox.globalThis = sandbox;
  return vm.createContext(sandbox);
}

export function loadM1bScripts(ctx, files = M1B_JS_FILES) {
  for (const rel of files) {
    SCRIPT_CACHE.get(rel).script.runInContext(ctx);
  }
  return ctx.DigComp;
}

function createSampleLesson(overrides = {}) {
  const base = {
    id: 'n2-p1-w1',
    level: 2,
    pillar: 1,
    pillarAnchor: 1,
    week: 1,
    title: 'Zoekbalk-Trainer',
    subtitle: 'Slim zoeken en filteren op de werkvloer',
    durationMinutes: 90,
    competences: ['1.1', '2.5'],
    loIds: ['LO1.1.04', 'LO2.5.08', 'LO2.5.14'],
    ksaTags: ['Kennis', 'Vaardigheid', 'Houding'],
    aiFocus: 'AI-Expliciet',
    mboLinks: ['K0022', 'Loopbaan & Burgerschap'],
    phases: {
      intro: {
        minutes: 10,
        hookTitle: 'Drukke maandag aan de balie',
        hookScenario: 'Een klant wacht op een handleiding en de juiste leverancier.',
        starterQuestions: ['Hoe vind je snel een betrouwbare bron?', 'Wanneer gebruik je filters?'],
        learningGoals: ['Ik kan gericht zoeken met filters.', 'Ik kan bronnen vergelijken.']
      },
      instruction: {
        minutes: 15,
        demoTip: 'Laat klassikaal zien hoe aanhalingstekens zoekresultaten verfijnen.',
        cheatSheet: [
          { title: 'Slim zoeken', points: ['Gebruik specifieke trefwoorden', 'Filter op datum en brontype'] },
          { title: 'AI-check', points: ['Controleer altijd het originele document'] }
        ]
      },
      game: {
        minutes: 50,
        engine: 'mock-action',
        title: 'Zoekbalk-Missie',
        introText: 'Los drie praktijksituaties op met gerichte acties.',
        stages: [
          { title: 'Ronde 1: Basis', instruction: 'Voer de eerste zoekopdracht uit.', hints: ['Gebruik twee kernwoorden.'] },
          { title: 'Ronde 2: Kernmissie', instruction: 'Combineer filters en controleer de bron.', hints: ['Check datum en afzender.'] },
          { title: 'Ronde 3: Verdieping', instruction: 'Vergelijk AI-antwoord met brondocument.', hints: ['Let op ontbrekende details.'] }
        ]
      },
      reflection: {
        minutes: 15,
        prompts: [
          'Wat lukte goed in de zoekmissie?',
          'Welke fout maakte je en wat leerde je daarvan?',
          'Hoe gebruik je dit morgen op stage?'
        ],
        plenaryQuestions: ['Welke filter bespaarde de meeste tijd?']
      }
    },
    teacherGuide: {
      timeline: [
        { minutes: '0-10', activity: 'Beroepshaakje', teacherRole: 'Startvragen leiden' },
        { minutes: '10-25', activity: 'Kerninstructie', teacherRole: 'Spiekkaart toelichten' },
        { minutes: '25-75', activity: 'Praktijkgame', teacherRole: 'Coachen op strategie' },
        { minutes: '75-90', activity: 'Nabespreking', teacherRole: 'Reflecties bespreken' }
      ],
      preparation: ['Browser volstaat; werkt volledig offline.'],
      discussionPrompts: ['Wanneer is een eerste zoekresultaat niet de beste bron?'],
      differentiation: {
        support: 'Werk in tweetallen bij Ronde 1 en gebruik de Spiekkaart.',
        challenge: 'Laat studenten eigen zoekregels voor hun stagebedrijf formuleren.'
      },
      solutionKey: ['Ronde 1: filter op leverancier', 'Ronde 2: controleer datum', 'Ronde 3: vergelijk brontekst'],
      commonMistakes: ['Te brede zoektermen invullen zonder filter.'],
      rubric: {
        beginner: 'Zoekt met losse woorden en vraagt hulp bij filters.',
        developing: 'Past filters toe en herkent hoofdbronnen zelfstandig.',
        proficient: 'Combineert strategieën en verifieert AI-antwoorden kritisch.'
      }
    }
  };
  return Object.assign({}, base, overrides);
}

// ============================================================================
// Suite 1: DigComp 3.0 Data & Official JRC Errata (27 Jan 2026)
// ============================================================================

describe('Suite 1: DigComp 3.0 Data & Official JRC Errata (27 Jan 2026)', () => {
  const ctx = createSandbox();
  const DigComp = loadM1bScripts(ctx, ['shared/js/digcomp-data.js']);
  const D = DigComp.DIGCOMP_3_0;

  it('exposes official version, citation, and errata metadata', () => {
    assert.ok(D.version.includes('3.0'));
    assert.ok(D.version.includes('2026-01-27'));
    assert.equal(D.citation.reportNumber, 'JRC144121');
    assert.equal(D.citation.doi, '10.2760/0001149');
    assert.equal(D.citation.license, 'CC BY 4.0');
    assert.equal(D.citation.year, 2025);
    assert.ok(D.citation.authors.includes('Cosgrove'));
    assert.ok(D.citation.authors.includes('Cachia'));
    assert.ok(Array.isArray(D.errata) && D.errata.length >= 7);
  });

  it('defines all 5 official pillars with exact DigComp 3.0 Dutch titles and zero DigComp 2.2 names', () => {
    assert.equal(D.pillars.length, 5);
    assert.deepEqual(
      Array.from(D.pillars.map((p) => p.id)),
      [1, 2, 3, 4, 5]
    );
    assert.deepEqual(
      Array.from(D.pillars.map((p) => p.slug)),
      ['pijler-1', 'pijler-2', 'pijler-3', 'pijler-4', 'pijler-5']
    );
    assert.deepEqual(
      Array.from(D.pillars.map((p) => p.titleNl)),
      [
        'Informatie zoeken, beoordelen en beheren',
        'Communicatie en samenwerking',
        'Contentcreatie',
        'Veiligheid, welzijn en verantwoord gebruik',
        'Probleemidentificatie en -oplossing'
      ]
    );
    for (const p of D.pillars) {
      assert.ok(p.titleEn.length > 0);
      assert.ok(p.descriptorEn.length > 0);
      assert.notEqual(p.titleNl, 'Informatie- en datageletterdheid');
      assert.notEqual(p.titleNl, 'Digitale contentcreatie');
      assert.notEqual(p.titleNl, 'Veiligheid');
      assert.notEqual(p.titleNl, 'Probleemoplossing');
    }
  });

  it('defines all 21 competences with exact renamed DigComp 3.0 Dutch titles', () => {
    const keys = Object.keys(D.competences);
    assert.equal(keys.length, 21);
    assert.equal(D.competences['2.5'].titleNl, 'Digitaal gedrag');
    assert.equal(D.competences['3.4'].titleNl, 'Computational thinking en programmeren');
    assert.equal(D.competences['4.3'].titleNl, 'Welzijn ondersteunen');
    assert.equal(D.competences['4.4'].titleNl, 'Milieueffecten van digitale technologieën');
    assert.equal(
      D.competences['5.4'].titleNl,
      'Digitale competentiebehoeften herkennen en aanpakken'
    );

    for (const [id, comp] of Object.entries(D.competences)) {
      assert.equal(comp.id, id);
      const pillar = D.pillars.find((p) => p.id === comp.pillarId);
      assert.ok(pillar, `Missing pillar for ${id}`);
      assert.ok(pillar.competences.includes(id), `Pillar ${pillar.id} missing ${id}`);
      assert.ok(comp.titleNl.length > 0 && comp.titleEn.length > 0 && comp.descriptorEn.length > 0);
    }
  });

  it('defines 4 primary proficiency levels, 8 JSON-LD sublevels, and clean normalized glossary', () => {
    assert.equal(D.proficiencyLevels.length, 4);
    assert.equal(D.proficiencySublevels.length, 8);
    assert.deepEqual(
      Array.from(D.proficiencySublevels.map((s) => s.id)),
      [
        'Basic_1',
        'Basic_2',
        'Intermediate_3',
        'Intermediate_4',
        'Advanced_5',
        'Advanced_6',
        'Highly advanced_7',
        'Highly advanced_8'
      ]
    );
    assert.ok(Array.isArray(D.glossary) && D.glossary.length >= 30);
    for (const entry of D.glossary) {
      assert.ok(!entry.term.includes('\u00a0'));
      assert.ok(!entry.explanation.includes('\u00a0'));
      assert.equal(entry.explanation, entry.explanation.trim());
    }
  });

  it('contains exactly 522 post-errata LOs with zero duplicates, exact per-competence counts, and C2.5 renumbering', () => {
    const los = Object.values(D.learningOutcomes);
    assert.equal(los.length, 522);

    const uniqueNormalizedTexts = new Set(los.map((lo) => normText(lo.text)));
    assert.equal(uniqueNormalizedTexts.size, 522);

    const expectedCompCounts = {
      '1.1': 21, '1.2': 31, '1.3': 35,
      '2.1': 31, '2.2': 20, '2.3': 34, '2.4': 22, '2.5': 20, '2.6': 29,
      '3.1': 25, '3.2': 26, '3.3': 27, '3.4': 39,
      '4.1': 19, '4.2': 26, '4.3': 33, '4.4': 19,
      '5.1': 15, '5.2': 17, '5.3': 16, '5.4': 17
    };
    const actualCompCounts = {};
    for (const lo of los) {
      actualCompCounts[lo.competenceId] = (actualCompCounts[lo.competenceId] || 0) + 1;
    }
    assert.deepEqual(actualCompCounts, expectedCompCounts);

    assert.equal(D.learningOutcomes['LO2.5.21'], undefined);
    assert.equal(
      normText(D.learningOutcomes['LO2.5.07'].text),
      'Identify key rights and responsibilities of children and adults in relation to digital behaviour'
    );
    assert.equal(
      normText(D.learningOutcomes['LO2.5.08'].text),
      'Describe the relationship between digital behaviour and digital reputation'
    );
    assert.equal(
      normText(D.learningOutcomes['LO2.5.09'].text),
      'Use respectful and inclusive tone and visual expression such as emoji in formal and non-formal digital environments'
    );
    assert.equal(
      normText(D.learningOutcomes['LO2.5.20'].text),
      'Lead or contribute to digital behaviour policies or initiatives'
    );
  });

  it('applies all 6 exact official wording errata (27 Jan 2026)', () => {
    const lo2514 = normText(D.learningOutcomes['LO2.5.14'].text);
    assert.ok(lo2514.includes('respectful'));
    assert.ok(!lo2514.includes('respective'));
    assert.equal(
      lo2514,
      'Respond with effective and respectful communication and behaviour to difficult or complex situations in digital environments'
    );
    assert.equal(
      normText(D.learningOutcomes['LO2.6.27'].text),
      'Stay informed about developments in digital technologies in relation to digital identity management and protection'
    );
    assert.equal(
      normText(D.learningOutcomes['LO4.3.18'].text),
      'Describe strategies to help protect against and respond effectively to harmful behaviour, content and deceptive design in digital environments'
    );
    assert.equal(
      normText(D.learningOutcomes['LO4.3.22'].text),
      'Implement strategies to help protect oneself against and respond effectively to harmful behaviour, content and deceptive design in digital environments'
    );
    assert.equal(
      normText(D.learningOutcomes['LO5.2.12'].text),
      "Adjust features of digital environments, and use digital assistance tools and assistive technologies, to suit one's own and others' needs and preferences"
    );
    assert.equal(
      normText(D.learningOutcomes['LO5.4.13'].text),
      'Support others to develop confidence, autonomy and problem-solving capabilities in digital environments'
    );
  });

  it('matches exact KSA, proficiency level, AI label counts and stats summary', () => {
    const los = Object.values(D.learningOutcomes);
    const ksa = {};
    const level = {};
    const ai = {};
    for (const lo of los) {
      ksa[lo.ksa] = (ksa[lo.ksa] || 0) + 1;
      level[lo.level] = (level[lo.level] || 0) + 1;
      ai[lo.aiLabel] = (ai[lo.aiLabel] || 0) + 1;
    }
    assert.deepEqual(ksa, { Knowledge: 216, Skill: 199, Attitude: 107 });
    assert.deepEqual(level, { Basic: 151, Intermediate: 169, Advanced: 119, 'Highly advanced': 83 });
    assert.deepEqual(ai, {
      'AI-Explicit': 69,
      'AI-Implicit': 329,
      'AI not Implicit or Explicit': 124
    });
    assert.equal(D.stats.pillars, 5);
    assert.equal(D.stats.competences, 21);
    assert.equal(D.stats.competenceStatements, 362);
    assert.equal(D.stats.aiExplicitCS, 49);
    assert.equal(D.stats.learningOutcomes, 522);
    assert.equal(D.stats.aiExplicitLO, 69);
    assert.equal(D.stats.aiImplicitLO, 329);
  });
});

// ============================================================================
// Suite 2: 80-Lesson CATALOG & Lookup Helpers
// ============================================================================

describe('Suite 2: 80-Lesson CATALOG & Lookup Helpers', () => {
  const ctx = createSandbox();
  const DigComp = loadM1bScripts(ctx, ['shared/js/digcomp-data.js']);
  const { CATALOG, DIGCOMP_3_0 } = DigComp;

  it('contains exactly 80 canonical lessons (N1:5, N2:25, N3:25, N4:25)', () => {
    assert.equal(CATALOG.length, 80);
    const byLevel = { 1: 0, 2: 0, 3: 0, 4: 0 };
    const expectedIds = new Set();
    for (let w = 1; w <= 5; w += 1) expectedIds.add(`n1-w${w}`);
    for (let l = 2; l <= 4; l += 1) {
      for (let p = 1; p <= 5; p += 1) {
        for (let w = 1; w <= 5; w += 1) {
          expectedIds.add(`n${l}-p${p}-w${w}`);
        }
      }
    }
    const actualIds = new Set();
    for (const lesson of CATALOG) {
      byLevel[lesson.level] += 1;
      actualIds.add(lesson.id);
    }
    assert.deepEqual(byLevel, { 1: 5, 2: 25, 3: 25, 4: 25 });
    assert.deepEqual(actualIds, expectedIds);
  });

  it('enforces zero clones across all 80 titles, subtitles, summaries, and parallel N2/N3/N4 weeks', () => {
    const titles = new Set(CATALOG.map((l) => l.title.trim().toLowerCase()));
    const subtitles = new Set(CATALOG.map((l) => l.subtitle.trim().toLowerCase()));
    const summaries = new Set(CATALOG.map((l) => l.summary.trim().toLowerCase()));
    assert.equal(titles.size, 80);
    assert.equal(subtitles.size, 80);
    assert.equal(summaries.size, 80);

    for (let p = 1; p <= 5; p += 1) {
      for (let w = 1; w <= 5; w += 1) {
        const l2 = DigComp.getCatalogLesson(`n2-p${p}-w${w}`);
        const l3 = DigComp.getCatalogLesson(`n3-p${p}-w${w}`);
        const l4 = DigComp.getCatalogLesson(`n4-p${p}-w${w}`);
        assert.notEqual(l2.title, l3.title);
        assert.notEqual(l2.title, l4.title);
        assert.notEqual(l3.title, l4.title);
        assert.notEqual(l2.subtitle, l3.subtitle);
        assert.notEqual(l3.subtitle, l4.subtitle);
      }
    }
  });

  it('validates 90-min duration, post-errata LO references, proficiency bands, and full 21-competence coverage', () => {
    const allowedBands = {
      1: new Set(['Basic']),
      2: new Set(['Basic', 'Intermediate']),
      3: new Set(['Intermediate', 'Advanced']),
      4: new Set(['Advanced', 'Highly advanced'])
    };
    const coveredByLevel = { 1: new Set(), 2: new Set(), 3: new Set(), 4: new Set() };

    for (const lesson of CATALOG) {
      assert.equal(lesson.durationMinutes, 90);
      assert.ok(Array.isArray(lesson.loIds) && lesson.loIds.length > 0);
      assert.ok(Array.isArray(lesson.competences) && lesson.competences.length > 0);
      for (const compId of lesson.competences) {
        assert.ok(DIGCOMP_3_0.competences[compId], `Invalid competence ${compId} in ${lesson.id}`);
        coveredByLevel[lesson.level].add(compId);
      }
      const loComps = new Set();
      for (const loId of lesson.loIds) {
        assert.notEqual(loId, 'LO2.5.21');
        const lo = DIGCOMP_3_0.learningOutcomes[loId];
        assert.ok(lo, `Invalid LO ${loId} in ${lesson.id}`);
        assert.ok(lesson.competences.includes(lo.competenceId));
        assert.ok(allowedBands[lesson.level].has(lo.level));
        loComps.add(lo.competenceId);
      }
      // Bi-directional coverage: every listed competence in a lesson must have at least one LO
      for (const compId of lesson.competences) {
        assert.ok(
          loComps.has(compId),
          `Lesson ${lesson.id} lists competence ${compId} without a matching LO in loIds`
        );
      }
    }
    assert.equal(DigComp.getCatalogLesson('n3-p5-w1').title, 'IT-Support & Helpdesk');
    assert.equal(coveredByLevel[2].size, 21);
    assert.equal(coveredByLevel[3].size, 21);
    assert.equal(coveredByLevel[4].size, 21);
  });

  it('matches PROJECT.md Engine <-> Curriculum matrix and exercises all 17 engines', () => {
    const usedEngines = new Set();
    for (const l of CATALOG) usedEngines.add(l.engine);
    assert.equal(usedEngines.size, 17);
    for (let i = 1; i <= 16; i += 1) {
      assert.ok(usedEngines.has('m' + String(i).padStart(2, '0')));
    }
    assert.ok(usedEngines.has('capstone'));

    for (let w = 1; w <= 5; w += 1) {
      assert.equal(DigComp.getCatalogLesson(`n1-w${w}`).engine, 'capstone');
    }
    const matrix = {
      2: {
        1: ['m01', 'm02', 'm03', 'm04', 'capstone'],
        2: ['m05', 'm06', 'm07', 'm08', 'capstone'],
        3: ['m09', 'm10', 'm11', 'm12', 'capstone'],
        4: ['m13', 'm06', 'm14', 'm15', 'capstone'],
        5: ['m16', 'm16', 'm12', 'm16', 'capstone']
      },
      3: {
        1: ['m01', 'm02', 'm03', 'm04', 'capstone'],
        2: ['m05', 'm06', 'm07', 'm08', 'capstone'],
        3: ['m09', 'm10', 'm11', 'm12', 'capstone'],
        4: ['m13', 'm08', 'm14', 'm15', 'capstone'],
        5: ['m16', 'm16', 'm10', 'm16', 'capstone']
      },
      4: {
        1: ['m01', 'm02', 'm03', 'm04', 'capstone'],
        2: ['m05', 'm06', 'm07', 'm08', 'capstone'],
        3: ['m09', 'm10', 'm11', 'm12', 'capstone'],
        4: ['m13', 'm08', 'm14', 'm15', 'capstone'],
        5: ['m16', 'm16', 'm12', 'm16', 'capstone']
      }
    };
    for (const [lvl, pillars] of Object.entries(matrix)) {
      for (const [pil, expected] of Object.entries(pillars)) {
        const actual = [1, 2, 3, 4, 5].map((w) => DigComp.getCatalogLesson(`n${lvl}-p${pil}-w${w}`).engine);
        assert.deepEqual(actual, expected, `Engine mismatch for N${lvl} P${pil}`);
      }
    }
  });

  it('uses strictly relative paths and provides working lookup helpers', () => {
    for (const lesson of CATALOG) {
      assert.ok(!lesson.path.startsWith('/'));
      assert.ok(!lesson.path.includes('..'));
      assert.ok(!/^https?:/i.test(lesson.path));
      if (lesson.level === 1) {
        assert.match(lesson.path, /^niveau-1\/week-[1-5]\/index\.html$/);
      } else {
        assert.match(lesson.path, /^niveau-[2-4]\/pijler-[1-5]\/week-[1-5]\/index\.html$/);
      }
    }
    assert.equal(DigComp.getCatalogLesson('n2-p1-w1').title, 'Zoekbalk-Trainer');
    assert.equal(DigComp.getCatalogLesson('n9-p9-w9'), null);
    assert.equal(DigComp.getLearningOutcome('LO2.5.08').competenceId, '2.5');
    assert.equal(DigComp.getLearningOutcome('LO2.5.21'), null);
    assert.equal(DigComp.getPillar(2).slug, 'pijler-2');
    assert.equal(DigComp.getPillar('pijler-4').id, 4);
    assert.equal(DigComp.getCompetence('2.5').titleNl, 'Digitaal gedrag');
    assert.equal(DigComp.getCompetence('9.9'), null);
  });
});

// ============================================================================
// Suite 3: Core Module (shared/js/core.js)
// ============================================================================

describe('Suite 3: Core Module (shared/js/core.js)', () => {
  it('hardens el(), svgEl(), and sanitizeUrl() against XSS, dangerous tags, inline handlers, and unsafe URLs', () => {
    const ctx = createSandbox();
    const DigComp = loadM1bScripts(ctx, ['shared/js/digcomp-data.js', 'shared/js/core.js']);

    const xssNode = DigComp.el('div', {
      onclick: 'alert(1)',
      onerror: 'evil()',
      innerHTML: '<img src=x onerror=alert(1)>',
      'aria-pressed': false
    }, ['<script>alert(1)</script>', '<img src=x onerror=alert(1)>']);

    assert.equal(xssNode.getAttribute('onclick'), null);
    assert.equal(xssNode.getAttribute('onerror'), null);
    assert.equal(xssNode.getAttribute('aria-pressed'), 'false');
    assert.equal(xssNode.querySelectorAll('script').length, 0);
    assert.equal(xssNode.querySelectorAll('img').length, 0);
    assert.equal(xssNode.textContent, '<script>alert(1)</script><img src=x onerror=alert(1)>');
    assert.equal(ctx.__unsafeInnerHTMLWrites.length, 0);

    let clicked = 0;
    const btn = DigComp.el('button', { type: 'button', onClick: () => { clicked += 1; } }, 'Klik');
    btn.click();
    assert.equal(clicked, 1);

    let onObjClicked = 0;
    const btn2 = DigComp.el('button', { type: 'button', on: { click: () => { onObjClicked += 1; } } }, 'Klik2');
    btn2.click();
    assert.equal(onObjClicked, 1);

    assert.throws(() => DigComp.el('script', null, 'alert(1)'), { name: 'TypeError' });
    assert.throws(() => DigComp.el('iframe', { src: './x.html' }), { name: 'TypeError' });

    const badLink1 = DigComp.el('a', { href: 'javascript:alert(1)' }, 'X');
    const badLink2 = DigComp.el('a', { href: '  JaVa\tScRiPt:void(0)' }, 'X');
    const badLink3 = DigComp.el('a', { href: 'data:text/html,<script>alert(1)</script>' }, 'X');
    const badLink4 = DigComp.el('a', { href: 'vbscript:msgbox(1)' }, 'X');
    const badImg = DigComp.el('img', { src: 'javascript:alert(1)' });
    const goodLink = DigComp.el('a', { href: '../../index.html' }, 'Home');

    assert.equal(badLink1.getAttribute('href'), '#');
    assert.equal(badLink2.getAttribute('href'), '#');
    assert.equal(badLink3.getAttribute('href'), '#');
    assert.equal(badLink4.getAttribute('href'), '#');
    assert.equal(badImg.getAttribute('src'), null);
    assert.equal(goodLink.getAttribute('href'), '../../index.html');

    const icon = DigComp.svgEl('svg', { viewBox: '0 0 16 16', 'aria-hidden': 'true' });
    assert.equal(icon.getAttribute('aria-hidden'), 'true');
    assert.throws(() => DigComp.svgEl('script'), { name: 'TypeError' });
    assert.throws(() => DigComp.svgEl('foreignObject'), { name: 'TypeError' });
    assert.throws(() => DigComp.svgEl('style', null, 'body{display:none}'), { name: 'TypeError' });
    assert.throws(() => DigComp.svgEl('STYLE'), { name: 'TypeError' });
    for (const smilTag of ['animate', 'ANIMATE', 'set', 'SET', 'animateMotion', 'animateTransform', 'animateColor', 'discard', 'handler', 'listener']) {
      assert.throws(
        () => DigComp.svgEl(smilTag, { attributeName: 'href', to: 'javascript:alert(1)' }),
        { name: 'TypeError' },
        `svgEl('${smilTag}') must throw TypeError`
      );
    }
  });

  it('normalizes strictly relative paths and blocks dangerous-scheme and backslash bypasses in resolvePath()', () => {
    const ctx = createSandbox();
    const DigComp = loadM1bScripts(ctx, ['shared/js/core.js']);
    assert.equal(DigComp.resolvePath('./', 'niveau-1/index.html'), 'niveau-1/index.html');
    assert.equal(DigComp.resolvePath('../', 'shared/css/base.css'), '../shared/css/base.css');
    assert.equal(DigComp.resolvePath('../../../', 'niveau-2/index.html'), '../../../niveau-2/index.html');
    assert.equal(DigComp.resolvePath('../../', '/shared/js/core.js'), '../../shared/js/core.js');
    assert.equal(DigComp.resolvePath('', ''), './');
    assert.equal(DigComp.resolvePath('', '#section'), '#section');
    assert.equal(DigComp.resolvePath('', '?q=1'), '?q=1');
    assert.equal(DigComp.resolvePath('./', 'javascript:alert(1)'), '#');
    assert.equal(DigComp.resolvePath('', '/javascript:alert(1)'), '#');
    assert.equal(DigComp.resolvePath('./', './javascript:alert(1)'), '#');
    assert.equal(DigComp.resolvePath('./', '///javascript:alert(1)'), '#');
    assert.equal(DigComp.resolvePath('', '/data:text/html,<script>alert(1)</script>'), '#');
    assert.equal(DigComp.resolvePath('', '/vbscript:msgbox(1)'), '#');
    assert.equal(DigComp.resolvePath('', '/file:///etc/passwd'), '#');
    assert.equal(DigComp.resolvePath('javascript:alert(1)', 'index.html'), '#');
    assert.equal(DigComp.resolvePath('/javascript:alert(1)', 'index.html'), '#');
    assert.equal(DigComp.resolvePath('./javascript:alert(1)', '#section'), '#');

    // Backslash protocol-relative, subpath-escape, and dangerous-scheme vectors
    assert.equal(DigComp.resolvePath('', '\\\\evil.example/phish'), 'evil.example/phish');
    assert.equal(DigComp.resolvePath('', '\\/evil.example/phish'), 'evil.example/phish');
    assert.equal(DigComp.resolvePath('', '/\\evil.example/phish'), 'evil.example/phish');
    assert.equal(DigComp.resolvePath('\\\\evil.example', 'index.html'), 'evil.example/index.html');
    assert.equal(DigComp.resolvePath('', '\\javascript:alert(1)'), '#');
    assert.equal(DigComp.resolvePath('', '/\\javascript:alert(1)'), '#');
    assert.equal(DigComp.resolvePath('/\\javascript:alert(1)', '#section'), '#');
    assert.equal(DigComp.resolvePath('', '.\\javascript:alert(1)'), '#');
    assert.equal(DigComp.resolvePath('', '\\/./\\data:text/html,<script>1</script>'), '#');
    assert.equal(DigComp.resolvePath('', '\\vbscript:msgbox(1)'), '#');
    assert.equal(DigComp.resolvePath('', '\\file:///etc/passwd'), '#');
    for (const [r, t] of [
      ['', '\\\\evil.example/phish'],
      ['', '\\/evil.example/phish'],
      ['', '/\\evil.example/phish'],
      ['\\\\evil.example', 'index.html']
    ]) {
      const resolved = DigComp.resolvePath(r, t);
      assert.ok(!resolved.startsWith('/') && !resolved.startsWith('\\') && !resolved.includes('\\'));
    }
  });

  it('persists progress cleanly under digcomp3_mbo_v1_state and round-trips across sandboxes', () => {
    const sharedStorage = createMemoryStorage();
    const ctx1 = createSandbox({ sharedStorage });
    const dc1 = loadM1bScripts(ctx1, ['shared/js/digcomp-data.js', 'shared/js/core.js']);

    assert.equal(dc1.Store.STORAGE_KEY, 'digcomp3_mbo_v1_state');
    assert.equal(dc1.Store.isFallbackMemory(), false);

    dc1.Store.setStudentProfile({ name: 'Samira', group: 'MBO-2B' });
    dc1.Store.completeStage('n2-p1-w1', 1, 20, 20);
    dc1.Store.completeStage('n2-p1-w1', 2, 30, 30);
    dc1.Store.saveReflection('n2-p1-w1', { good: 'Filters werkten', learned: 'Datumcheck', apply: 'Op stage' });

    const raw = sharedStorage.getItem('digcomp3_mbo_v1_state');
    assert.ok(raw && raw.includes('Samira'));

    const ctx2 = createSandbox({ sharedStorage });
    const dc2 = loadM1bScripts(ctx2, ['shared/js/digcomp-data.js', 'shared/js/core.js']);
    const p2 = dc2.Store.getLessonProgress('n2-p1-w1');
    assert.equal(p2.status, 'completed');
    assert.equal(p2.stars, 2);
    assert.deepEqual(Array.from(p2.completedStages), [1, 2]);
    assert.equal(dc2.Store.getStudentProfile().name, 'Samira');
    assert.match(p2.verificationCode, /^DC3-N2P1W1-[A-F0-9]{4}$/);
  });

  it('falls back seamlessly to memory when localStorage throws (getter or methods) and recovers corrupted JSON', () => {
    for (const mode of ['throw-getter', 'throw-methods']) {
      const ctx = createSandbox({ storageMode: mode });
      const dc = loadM1bScripts(ctx, ['shared/js/digcomp-data.js', 'shared/js/core.js']);
      assert.equal(dc.Store.isFallbackMemory(), true);
      const p = dc.Store.completeStage('n1-w1', 2, 50, 50);
      assert.equal(p.status, 'completed');
      assert.equal(p.stars, 2);
      assert.equal(dc.Store.getLessonProgress('n1-w1').stars, 2);
    }

    for (const bad of ['{broken', 'null', '[]', '{"lessons":"bad"}', '{"schemaVersion":99}']) {
      const ctx = createSandbox({ storageMode: 'corrupted', corruptedRaw: bad });
      const dc = loadM1bScripts(ctx, ['shared/js/digcomp-data.js', 'shared/js/core.js']);
      assert.equal(dc.Store.getLessonProgress('n1-w1').status, 'not_started');
      assert.equal(dc.Store.getOverallStats().completedLessons, 0);
    }
  });

  it('supports exportJSON/importJSON round-trip, subscribe/unsubscribe, and blocks prototype pollution without state corruption', () => {
    const ctx = createSandbox();
    const dc = loadM1bScripts(ctx, ['shared/js/digcomp-data.js', 'shared/js/core.js']);

    let events = 0;
    const unsub = dc.Store.subscribe(() => { events += 1; });

    dc.Store.setStudentProfile({ name: 'Noah', group: 'MBO-3A' });
    const done = dc.Store.completeLesson('n3-p2-w1', { stars: 3, score: 90, completedStages: [1, 2, 3] });
    const origCode = done.verificationCode;
    assert.ok(events >= 2);

    const exported = dc.Store.exportJSON();
    dc.Store.resetAll();
    assert.equal(dc.Store.getOverallStats().completedLessons, 0);
    assert.equal(dc.Store.getStudentProfile().name, '');

    const okImport = dc.Store.importJSON(exported);
    assert.equal(okImport.ok, true);
    assert.equal(okImport.importedLessons, 1);
    assert.equal(dc.Store.getLessonProgress('n3-p2-w1').verificationCode, origCode);
    assert.equal(dc.Store.getStudentProfile().name, 'Noah');

    // Negative & prototype-pollution payloads MUST fail without modifying live state
    const badPayloads = [
      '{broken',
      '[]',
      'null',
      '{}',
      '{"schemaVersion":2,"lessons":{}}',
      '{"schemaVersion":1,"lessons":"nope"}',
      '{"schemaVersion":1,"lessons":{"n9-p9-w9":{"status":"completed"}}}',
      '{"schemaVersion":1,"lessons":{"n1-w1":{"stars":99}}}',
      '{"schemaVersion":1,"__proto__":{"polluted":true},"constructor":{"prototype":{"polluted":true}},"lessons":{"__proto__":{"stars":3}}}',
      '{"schemaVersion":1,"lessons":{},"student":{"name":"' + 'x'.repeat(530000) + '"}}'
    ];
    for (const payload of badPayloads) {
      const res = dc.Store.importJSON(payload);
      assert.equal(res.ok, false, `Expected failure for payload: ${payload.slice(0, 60)}`);
      assert.ok(typeof res.error === 'string' && res.error.length > 0);
    }

    assert.equal(({}).polluted, undefined);
    assert.equal(dc.Store.getLessonProgress('n3-p2-w1').verificationCode, origCode);
    assert.equal(dc.Store.getStudentProfile().name, 'Noah');

    const prevEvents = events;
    unsub();
    dc.Store.setStudentProfile({ name: 'AfterUnsub' });
    assert.equal(events, prevEvents);
  });

  it('computes deterministic verification codes, badges, and overall statistics', () => {
    const ctx = createSandbox();
    const dc = loadM1bScripts(ctx, ['shared/js/digcomp-data.js', 'shared/js/core.js']);

    const re = /^DC3-N[1-4]P[0-5]W[1-5]-[A-F0-9]{4}$/;
    const c1 = dc.Store.computeVerificationCode('n1-w3', 3, '2026-12-01T08:15:00Z');
    const c2 = dc.Store.computeVerificationCode('n1-w3', 3, '2026-12-01T21:45:00Z');
    const c3 = dc.Store.computeVerificationCode('n1-w3', 2, '2026-12-01T08:15:00Z');
    const c4 = dc.Store.computeVerificationCode('n1-w3', 3, '2026-12-02T08:15:00Z');
    const c5 = dc.Store.computeVerificationCode('n4-p5-w5', 3, '2026-12-01T12:00:00Z');

    assert.match(c1, re);
    assert.ok(c1.startsWith('DC3-N1P0W3-'));
    assert.equal(c1, c2);
    assert.notEqual(c1, c3);
    assert.notEqual(c1, c4);
    assert.match(c5, re);
    assert.ok(c5.startsWith('DC3-N4P5W5-'));

    assert.equal(dc.Store.getOverallStats().totalLessons, 80);
    assert.equal(dc.Store.getBadges().filter((b) => b.earned).length, 0);

    for (let w = 1; w <= 5; w += 1) {
      dc.Store.completeLesson(`n1-w${w}`, { stars: 3, completedStages: [1, 2, 3] });
    }
    const badgesAfterN1 = dc.Store.getBadges();
    assert.equal(badgesAfterN1.find((b) => b.id === 'n1-basis').earned, true);
    assert.equal(badgesAfterN1.find((b) => b.id === 'level-1').earned, true);
    assert.equal(dc.Store.getOverallStats().byLevel[1].completed, 5);

    for (let w = 1; w <= 5; w += 1) {
      dc.Store.completeLesson(`n2-p1-w${w}`, { stars: 2, completedStages: [1, 2] });
    }
    assert.equal(dc.Store.getBadges().find((b) => b.id === 'n2-p1').earned, true);
  });

  it('manages A11y root attributes, speechSynthesis fallback, CC BY 4.0 colophon, and inline reset dialog', () => {
    const ctxMock = createSandbox({ speech: 'mock' });
    const dcMock = loadM1bScripts(ctxMock, ['shared/js/digcomp-data.js', 'shared/js/core.js']);
    dcMock.A11y.init();
    assert.equal(ctxMock.document.documentElement.getAttribute('data-dc-font-scale'), 'normal');
    dcMock.A11y.cycleFontScale();
    assert.equal(ctxMock.document.documentElement.getAttribute('data-dc-font-scale'), 'large');
    dcMock.A11y.toggleHighContrast();
    assert.equal(ctxMock.document.documentElement.getAttribute('data-dc-high-contrast'), 'true');
    dcMock.A11y.toggleDyslexia();
    assert.equal(ctxMock.document.documentElement.getAttribute('data-dc-dyslexia'), 'true');

    const spoke = dcMock.A11y.speak('Welkom bij DigComp 3.0');
    assert.equal(spoke.ok, true);
    assert.equal(ctxMock.__spoken.length, 1);
    assert.equal(ctxMock.__spoken[0].lang, 'nl-NL');

    const ctxMissing = createSandbox({ speech: 'missing' });
    const dcMissing = loadM1bScripts(ctxMissing, ['shared/js/digcomp-data.js', 'shared/js/core.js']);
    const fallbackRes = dcMissing.A11y.speak('Hallo');
    assert.equal(fallbackRes.ok, false);
    assert.equal(fallbackRes.reason, 'unsupported');
    dcMissing.A11y.stopSpeaking();

    const footer = ctxMock.document.createElement('footer');
    ctxMock.document.body.appendChild(footer);
    dcMock.renderColophon(footer, '../../');
    const colophon = footer.querySelector('[data-dc-colophon="cc-by-4.0"]');
    assert.ok(colophon);
    const txt = colophon.textContent;
    assert.ok(txt.includes('Cosgrove'));
    assert.ok(txt.includes('Cachia'));
    assert.ok(txt.includes('2025'));
    assert.ok(txt.includes('JRC144121'));
    assert.ok(txt.includes('doi:10.2760/0001149'));
    assert.ok(txt.includes('CC BY 4.0'));
    assert.ok(txt.includes('27 januari 2026'));
    assert.equal(colophon.querySelectorAll('img').length, 0);
    assert.equal(colophon.querySelectorAll('svg').length, 0);

    // Inline reset dialog without window.confirm()
    dcMock.Store.completeLesson('n1-w1', { stars: 3 });
    let confirmed = false;
    dcMock.openResetProgressDialog(null, () => { confirmed = true; });
    assert.equal(ctxMock.__dialogCalls.length, 0);
    const confirmBtn = ctxMock.document.querySelector('[data-dc-action="confirm-reset-progress"]');
    assert.ok(confirmBtn);
    confirmBtn.click();
    assert.equal(confirmed, true);
    assert.equal(dcMock.Store.getOverallStats().completedLessons, 0);
  });

  it('enforces Iteration 2 Store hardening: nested __proto__, depth-26, UTF-8 byte cap, subfield validation, strict completeStage, mid-dispatch self-unsub, partial QuotaExceeded latch, and dialog Escape stopPropagation', () => {
    const ctx = createSandbox();
    const dc = loadM1bScripts(ctx, ['shared/js/digcomp-data.js', 'shared/js/core.js']);

    // Baseline valid state
    dc.Store.setStudentProfile({ name: 'Lina', group: 'MBO-4A' });
    dc.Store.completeStage('n1-w1', 1, 20, 20);
    dc.Store.completeStage('n1-w1', 2, 30, 30);
    dc.Store.saveReflection('n1-w1', { good: 'Helder', learned: 'Checks', apply: 'Stage' });
    const exportedValid = dc.Store.exportJSON();
    assert.equal(dc.Store.importJSON(exportedValid).ok, true);

    // 1. Nested __proto__-only payloads & depth-26 JSON rejected
    let deepObj = '{"x":1}';
    for (let i = 0; i < 26; i += 1) {
      deepObj = `{"a":${deepObj}}`;
    }
    const hostileImports = [
      '{"schemaVersion":1,"student":{"__proto__":{"pwn":1},"name":"A"},"lessons":{}}',
      '{"schemaVersion":1,"prefs":{"__proto__":{"pwn":1}},"lessons":{}}',
      '{"schemaVersion":1,"lessons":{"n1-w1":{"status":"completed","__proto__":{"pwn":1}}}}',
      `{"schemaVersion":1,"lessons":{"n1-w1":{"reflection":${deepObj}}}}`,
      // 2. UTF-8 multi-byte > 512 KB (200,000 * 3 bytes = 600,000 B while .length < 524,288)
      '{"schemaVersion":1,"student":{"name":"' + '€'.repeat(200000) + '"},"lessons":{}}',
      // 3. Invalid stageScores
      '{"schemaVersion":1,"lessons":{"n1-w1":{"stageScores":"bad"}}}',
      '{"schemaVersion":1,"lessons":{"n1-w1":{"stageScores":{"4":{"score":10,"maxScore":10}}}}}',
      '{"schemaVersion":1,"lessons":{"n1-w1":{"stageScores":{"1":{"score":-5,"maxScore":10}}}}}',
      '{"schemaVersion":1,"lessons":{"n1-w1":{"stageScores":{"1":{"score":100001,"maxScore":100001}}}}}',
      // 4. Non-string reflection fields, unknown reflection keys, & non-boolean reflectionSaved
      '{"schemaVersion":1,"lessons":{"n1-w1":{"reflection":{"good":123}}}}',
      '{"schemaVersion":1,"lessons":{"n1-w1":{"reflection":{"good":"ok","unknownKey":"bad"}}}}',
      '{"schemaVersion":1,"lessons":{"n1-w1":{"reflectionSaved":"yes"}}}',
      // 5. Mismatched verificationCode prefix
      '{"schemaVersion":1,"lessons":{"n1-w1":{"status":"completed","stars":2,"verificationCode":"DC3-N4P5W5-ABCD"}}}'
    ];
    for (const payload of hostileImports) {
      const res = dc.Store.importJSON(payload);
      assert.equal(res.ok, false, `Expected importJSON rejection for: ${payload.slice(0, 80)}`);
    }
    assert.equal(({}).pwn, undefined);
    assert.equal(dc.Store.getStudentProfile().name, 'Lina');
    assert.equal(dc.Store.getLessonProgress('n1-w1').stars, 2);

    // 2b. UTF-8 byte cap also enforced when TextEncoder is unavailable (pure-JS fallback)
    const ctxNoTE = createSandbox({ noTextEncoder: true });
    const dcNoTE = loadM1bScripts(ctxNoTE, ['shared/js/digcomp-data.js', 'shared/js/core.js']);
    const multiByteBomb = '{"schemaVersion":1,"student":{"name":"' + '€'.repeat(200000) + '"},"lessons":{}}';
    assert.equal(dcNoTE.Store.importJSON(multiByteBomb).ok, false);

    // 2c. localStorage hydration rejects nested __proto__-only payload cleanly
    const ctxProtoLS = createSandbox({
      initialStorage: {
        digcomp3_mbo_v1_state: '{"schemaVersion":1,"lessons":{"n1-w1":{"status":"completed","stars":3,"__proto__":{"pwn":1}}}}'
      }
    });
    const dcProtoLS = loadM1bScripts(ctxProtoLS, ['shared/js/digcomp-data.js', 'shared/js/core.js']);
    assert.equal(dcProtoLS.Store.getLessonProgress('n1-w1').stars, 0);
    assert.equal(dcProtoLS.Store.getLessonProgress('n1-w1').status, 'not_started');

    // 6. Strict completeStage validation (invalid stageIndex MUST NOT mutate or save)
    let subCalls = 0;
    const unsubCheck = dc.Store.subscribe(() => { subCalls += 1; });
    for (const badStage of [0, 4, -1, 1.5, NaN, 'hack', '1', null, undefined]) {
      const res = dc.Store.completeStage('n2-p1-w1', badStage, 80, 80);
      assert.equal(res.status, 'not_started');
      assert.equal(res.stars, 0);
      assert.deepEqual(Array.from(res.completedStages), []);
      assert.equal(res.bestScore, 0);
    }
    assert.equal(subCalls, 0);
    unsubCheck();

    // 7. subscribe() mid-dispatch self-unsubscribe MUST NOT skip next listener
    let sub1Runs = 0;
    let sub2Runs = 0;
    let unsub1 = null;
    unsub1 = dc.Store.subscribe(() => {
      sub1Runs += 1;
      unsub1();
    });
    const unsub2 = dc.Store.subscribe(() => {
      sub2Runs += 1;
    });
    dc.Store.setStudentProfile({ name: 'Lina2' });
    assert.equal(sub1Runs, 1);
    assert.equal(sub2Runs, 1);
    dc.Store.setStudentProfile({ name: 'Lina3' });
    assert.equal(sub1Runs, 1);
    assert.equal(sub2Runs, 2);
    unsub2();

    // 8. Mid-session partial QuotaExceededError (probe succeeds, STORAGE_KEY fails) + Store.load()
    let failMainWrite = false;
    const backing = new Map();
    const partialStorage = {
      getItem: (k) => (backing.has(String(k)) ? backing.get(String(k)) : null),
      setItem: (k, v) => {
        if (failMainWrite && String(k) === 'digcomp3_mbo_v1_state') {
          throw new DOMException('QuotaExceeded', 'QuotaExceededError');
        }
        backing.set(String(k), String(v));
      },
      removeItem: (k) => backing.delete(String(k)),
      clear: () => backing.clear()
    };
    const ctxQuota = createSandbox({ sharedStorage: partialStorage });
    const dcQ = loadM1bScripts(ctxQuota, ['shared/js/digcomp-data.js', 'shared/js/core.js']);
    dcQ.Store.completeStage('n2-p1-w1', 1, 20, 20);
    assert.equal(dcQ.Store.isFallbackMemory(), false);
    failMainWrite = true;
    dcQ.Store.completeStage('n2-p1-w1', 2, 30, 30);
    assert.equal(dcQ.Store.isFallbackMemory(), true);
    assert.equal(dcQ.Store.getLessonProgress('n2-p1-w1').stars, 2);
    // load() MUST preserve in-memory Stage 2 and keep fallback latched
    dcQ.Store.load();
    assert.equal(dcQ.Store.isFallbackMemory(), true);
    assert.equal(dcQ.Store.getLessonProgress('n2-p1-w1').stars, 2);
    assert.deepEqual(Array.from(dcQ.Store.getLessonProgress('n2-p1-w1').completedStages), [1, 2]);
    // Once space frees up and a save succeeds, latch clears cleanly
    failMainWrite = false;
    dcQ.Store.completeStage('n2-p1-w1', 3, 40, 40);
    assert.equal(dcQ.Store.isFallbackMemory(), false);
    assert.equal(dcQ.Store.getLessonProgress('n2-p1-w1').stars, 3);

    // 9. openDialog() Escape capture-phase stops propagation and closes ONLY topmost stacked dialog
    let docBubbleEscSeen = 0;
    const bubbleListener = (evt) => {
      if (evt.key === 'Escape') docBubbleEscSeen += 1;
    };
    ctx.document.addEventListener('keydown', bubbleListener);
    const innerBtn1 = dc.el('button', { type: 'button' }, 'Binnen 1');
    const innerBtn2 = dc.el('button', { type: 'button' }, 'Binnen 2');
    const dlg1 = dc.openDialog({ title: 'Dialoog 1', bodyEl: innerBtn1, initialFocusEl: innerBtn1 });
    const dlg2 = dc.openDialog({ title: 'Dialoog 2', bodyEl: innerBtn2, initialFocusEl: innerBtn2 });
    assert.equal(ctx.document.querySelectorAll('.dc-modal-backdrop').length, 2);
    innerBtn2.dispatchEvent(new ctx.KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    assert.equal(ctx.document.querySelectorAll('.dc-modal-backdrop').length, 1, 'Escape must close ONLY topmost modal dialog');
    assert.equal(docBubbleEscSeen, 0);
    innerBtn1.dispatchEvent(new ctx.KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    assert.equal(ctx.document.querySelectorAll('.dc-modal-backdrop').length, 0);
    assert.equal(docBubbleEscSeen, 0);
    ctx.document.removeEventListener('keydown', bubbleListener);
    assert.ok(dlg1 && dlg2);
  });

  it('enforces Iteration 3 Store hardening: full-quota resetAll() PII wipe, removeItem-failure latch, and monotonic completeStage() maxScore', () => {
    // 1. 100%-full localStorage quota: setItem throws QuotaExceededError (including probe), removeItem succeeds
    let fullQuota = false;
    const backing = new Map();
    const fullQuotaStorage = {
      getItem: (k) => (backing.has(String(k)) ? backing.get(String(k)) : null),
      setItem: (k, v) => {
        if (fullQuota) {
          throw new DOMException('QuotaExceeded', 'QuotaExceededError');
        }
        backing.set(String(k), String(v));
      },
      removeItem: (k) => backing.delete(String(k)),
      clear: () => backing.clear()
    };
    const ctxFull = createSandbox({ sharedStorage: fullQuotaStorage });
    const dcFull = loadM1bScripts(ctxFull, ['shared/js/digcomp-data.js', 'shared/js/core.js']);
    dcFull.Store.setStudentProfile({ name: 'Jan Jansen', group: 'MBO-2B' });
    dcFull.Store.completeStage('n2-p1-w1', 2, 60, 60);
    assert.equal(backing.has('digcomp3_mbo_v1_state'), true);

    fullQuota = true;
    dcFull.Store.resetAll();
    assert.equal(backing.has('digcomp3_mbo_v1_state'), false, 'resetAll() must delete STORAGE_KEY even when setItem probe throws QuotaExceededError');
    assert.equal(dcFull.Store.isFallbackMemory(), true);

    // Even after quota frees up and load() runs, student PII MUST NOT resurrect
    fullQuota = false;
    dcFull.Store.load();
    assert.equal(dcFull.Store.getStudentProfile().name, '');
    assert.equal(dcFull.Store.getStudentProfile().group, '');
    assert.equal(dcFull.Store.getLessonProgress('n2-p1-w1').stars, 0);
    assert.equal(dcFull.Store.getOverallStats().completedLessons, 0);

    // 2. When removeItem() itself throws, resetAll() keeps storageWriteFailed latched so load() cannot resurrect old PII
    let failRemove = false;
    const backing2 = new Map();
    const removeFailStorage = {
      getItem: (k) => (backing2.has(String(k)) ? backing2.get(String(k)) : null),
      setItem: (k, v) => backing2.set(String(k), String(v)),
      removeItem: (k) => {
        if (failRemove && String(k) === 'digcomp3_mbo_v1_state') {
          throw new DOMException('Denied', 'SecurityError');
        }
        backing2.delete(String(k));
      },
      clear: () => backing2.clear()
    };
    const ctxRem = createSandbox({ sharedStorage: removeFailStorage });
    const dcRem = loadM1bScripts(ctxRem, ['shared/js/digcomp-data.js', 'shared/js/core.js']);
    dcRem.Store.setStudentProfile({ name: 'Bram', group: 'MBO-3C' });
    dcRem.Store.completeStage('n3-p1-w1', 2, 50, 50);
    failRemove = true;
    dcRem.Store.resetAll();
    assert.equal(dcRem.Store.isFallbackMemory(), true);
    assert.equal(dcRem.Store.getStudentProfile().name, '');
    // Subsequent load() MUST stay latched and NEVER resurrect Bram
    failRemove = false;
    dcRem.Store.load();
    assert.equal(dcRem.Store.isFallbackMemory(), true);
    assert.equal(dcRem.Store.getStudentProfile().name, '');
    assert.equal(dcRem.Store.getLessonProgress('n3-p1-w1').stars, 0);

    // 3. Store.completeStage() preserves monotonic stageScores[key].maxScore on higher-score replay with smaller maxScore
    const ctxMono = createSandbox();
    const dcMono = loadM1bScripts(ctxMono, ['shared/js/digcomp-data.js', 'shared/js/core.js']);
    dcMono.Store.completeStage('n2-p1-w2', 1, 80, 100);
    dcMono.Store.completeStage('n2-p1-w2', 2, 70, 100);
    const replayed = dcMono.Store.completeStage('n2-p1-w2', 2, 85, 85);
    assert.equal(replayed.stageScores['2'].score, 85);
    assert.equal(replayed.stageScores['2'].maxScore, 100);
    assert.equal(replayed.bestScore, 165);
    assert.equal(replayed.maxScore, 200);
  });

  it('enforces Iteration 5 WCAG 2.1 AA modal focus trap (Tab/Shift+Tab wrap, modifiers, focusin recapture, focusable filtering, single/zero-focusable, nested dialogs, and Wis voortgang)', () => {
    const ctx = createSandbox();
    const dc = loadM1bScripts(ctx, ['shared/js/digcomp-data.js', 'shared/js/core.js']);

    const countDocListeners = (type) => (ctx.document._listeners.get(type) || []).length;
    const baseKeydown = countDocListeners('keydown');
    const baseFocusin = countDocListeners('focusin');

    const bgTrigger = dc.el('button', { type: 'button', id: 'bg-trigger' }, 'Open dialoog');
    const bgOther = dc.el('button', { type: 'button', id: 'bg-other' }, 'Achtergrondknop');
    ctx.document.body.appendChild(bgTrigger);
    ctx.document.body.appendChild(bgOther);
    bgTrigger.focus();

    // 1. Filtering of disabled, fieldset[disabled] (with first-legend exception), hidden, [hidden]-ancestor,
    //    aria-hidden="true", inert, tabindex="-1", input[type="hidden"], display:none, visibility:hidden/collapse,
    //    contenteditable, closed <details>, and checked radio group
    const inputText = dc.el('input', { type: 'text', id: 'f-input' });
    const disabledBtn = dc.el('button', { type: 'button', disabled: true, id: 'f-disabled' }, 'Uit');
    const hiddenInput = dc.el('input', { type: 'hidden', tabIndex: 0, id: 'f-hidden-input' });
    const negTabBtn = dc.el('button', { type: 'button', tabIndex: -1, id: 'f-neg-tab' }, 'NegTab');
    const hiddenEl = dc.el('button', { type: 'button', hidden: true, id: 'f-hidden' }, 'Verborgen');
    const hiddenParentBtn = dc.el('button', { type: 'button', id: 'f-hidden-child' }, 'In verborgen');
    const hiddenWrap = dc.el('div', { hidden: true }, [hiddenParentBtn]);
    const ariaHiddenBtn = dc.el('button', { type: 'button', id: 'f-aria-hidden-child' }, 'In aria-hidden');
    const ariaHiddenWrap = dc.el('div', { 'aria-hidden': 'true' }, [ariaHiddenBtn]);
    const inertBtn = dc.el('button', { type: 'button', id: 'f-inert-child' }, 'In inert');
    const inertWrap = dc.el('div', null, [inertBtn]);
    inertWrap.inert = true;
    const dispNoneBtn = dc.el('button', { type: 'button', id: 'f-disp-none' }, 'Display None');
    dispNoneBtn.style.display = 'none';
    const dispNoneParentBtn = dc.el('button', { type: 'button', id: 'f-disp-none-child' }, 'Parent Display None');
    const dispNoneWrap = dc.el('div', null, [dispNoneParentBtn]);
    dispNoneWrap.style.display = 'none';
    const visHiddenBtn = dc.el('button', { type: 'button', id: 'f-vis-hidden' }, 'Vis Hidden');
    visHiddenBtn.style.visibility = 'hidden';
    const visCollapseBtn = dc.el('button', { type: 'button', id: 'f-vis-collapse' }, 'Vis Collapse');
    visCollapseBtn.style.visibility = 'collapse';
    const computedHiddenBtn = dc.el('button', { type: 'button', id: 'f-cs-hidden' }, 'CS Hidden');
    const computedVisBtn = dc.el('button', { type: 'button', id: 'f-cs-vis-hidden' }, 'CS Vis');

    // Fieldset disabled: first <legend> descendant stays focusable, second <legend> & body controls excluded
    const legendOkBtn = dc.el('button', { type: 'button', id: 'f-legend-ok' }, 'Legend 1 OK');
    const legend2BlockedBtn = dc.el('button', { type: 'button', id: 'f-legend2-blocked' }, 'Legend 2 Uit');
    const fieldsetBlockedInput = dc.el('input', { type: 'text', id: 'f-fs-blocked' });
    const disabledFieldset = dc.el('fieldset', { disabled: true }, [
      dc.el('legend', null, [dc.el('span', null, [legendOkBtn])]),
      dc.el('legend', null, [legend2BlockedBtn]),
      fieldsetBlockedInput
    ]);

    // Closed <details>: first <summary> is focusable, inner button is excluded while closed
    const closedSummary = dc.el('summary', { id: 'f-summary' }, 'Details');
    const closedDetailsBtn = dc.el('button', { type: 'button', id: 'f-closed-details-btn' }, 'In closed details');
    const closedDetails = dc.el('details', null, [closedSummary, closedDetailsBtn]);

    // Contenteditable and anchor without href
    const ceTrue = dc.el('div', { contenteditable: 'true', id: 'f-ce-true' }, 'Bewerkbaar');
    const ceFalse = dc.el('div', { contenteditable: 'false', id: 'f-ce-false' }, 'Niet bewerkbaar');
    const noHrefAnchor = dc.el('a', { id: 'f-no-href' }, 'Geen link');
    const validLink = dc.el('a', { href: '#ok', id: 'f-link' }, 'Geldige link');

    // Named radio group with checked second radio: unchecked first radio excluded from tab order
    const radioUnchecked = dc.el('input', { type: 'radio', name: 'keuze', id: 'f-radio-1' });
    const radioChecked = dc.el('input', { type: 'radio', name: 'keuze', checked: true, id: 'f-radio-2' });

    const noteAfterLast = dc.el('p', { tabIndex: -1, id: 'f-after-note' }, 'Voetnoot na laatste knop');
    const lastActionBtn = dc.el('button', { type: 'button', id: 'f-last-btn' }, 'Bevestigen');

    // Mock getComputedStyle to verify computed display:none and visibility:hidden filtering
    ctx.getComputedStyle = (el) => {
      if (el === computedHiddenBtn) return { display: 'none', visibility: 'visible' };
      if (el === computedVisBtn) return { display: 'inline-block', visibility: 'hidden' };
      return { display: el.style.display || 'block', visibility: el.style.visibility || 'visible' };
    };

    const bodyWrap = dc.el('div', null, [
      inputText,
      disabledBtn,
      hiddenInput,
      negTabBtn,
      hiddenEl,
      hiddenWrap,
      ariaHiddenWrap,
      inertWrap,
      dispNoneBtn,
      dispNoneWrap,
      visHiddenBtn,
      visCollapseBtn,
      computedHiddenBtn,
      computedVisBtn,
      disabledFieldset,
      closedDetails,
      ceTrue,
      ceFalse,
      noHrefAnchor,
      validLink,
      radioUnchecked,
      radioChecked,
      lastActionBtn,
      noteAfterLast
    ]);

    const dlg = dc.openDialog({
      title: 'Filter & Trap Test',
      bodyEl: bodyWrap,
      triggerEl: bgTrigger,
      initialFocusEl: inputText
    });
    assert.ok(dlg);
    const closeBtn = dlg.dialog.querySelector('[data-dc-action="close-dialog"]');
    assert.equal(ctx.document.activeElement, inputText);

    // Middle focusable Tab / Shift+Tab MUST pass through naturally (defaultPrevented === false)
    const midTab = new ctx.KeyboardEvent('keydown', { key: 'Tab', bubbles: true, cancelable: true });
    inputText.dispatchEvent(midTab);
    assert.equal(midTab.defaultPrevented, false, 'Forward Tab on middle focusable must not preventDefault');
    const midShiftTab = new ctx.KeyboardEvent('keydown', { key: 'Tab', shiftKey: true, bubbles: true, cancelable: true });
    inputText.dispatchEvent(midShiftTab);
    assert.equal(midShiftTab.defaultPrevented, false, 'Backward Shift+Tab on middle focusable must not preventDefault');

    // Also verify legendOkBtn, closedSummary, ceTrue, validLink, radioChecked are recognized as middle focusables
    // while disabled/hidden/excluded nodes do NOT count as last/first
    for (const midEl of [legendOkBtn, closedSummary, ceTrue, validLink, radioChecked]) {
      midEl.focus();
      const tEvt = new ctx.KeyboardEvent('keydown', { key: 'Tab', bubbles: true, cancelable: true });
      midEl.dispatchEvent(tEvt);
      assert.equal(tEvt.defaultPrevented, false, `Expected ${midEl.id} to be a valid middle focusable`);
    }

    // Forward Tab on last focusable (lastActionBtn) MUST wrap to first (closeBtn), skipping noteAfterLast & all excluded controls
    lastActionBtn.focus();
    const wrapFwd = new ctx.KeyboardEvent('keydown', { key: 'Tab', bubbles: true, cancelable: true });
    lastActionBtn.dispatchEvent(wrapFwd);
    assert.equal(wrapFwd.defaultPrevented, true, 'Forward Tab on last focusable must preventDefault');
    assert.equal(ctx.document.activeElement, closeBtn, 'Forward Tab on last must wrap to first focusable (Sluiten)');

    // Backward Shift+Tab on first focusable (closeBtn) MUST wrap to last (lastActionBtn), NOT to any hidden/disabled/excluded node
    closeBtn.focus();
    const wrapBack = new ctx.KeyboardEvent('keydown', { key: 'Tab', shiftKey: true, bubbles: true, cancelable: true });
    closeBtn.dispatchEvent(wrapBack);
    assert.equal(wrapBack.defaultPrevented, true, 'Backward Shift+Tab on first focusable must preventDefault');
    assert.equal(ctx.document.activeElement, lastActionBtn, 'Backward Shift+Tab on first must wrap to last valid focusable');

    // Shift+Tab from dialogEl itself wraps to last; Tab from dialogEl itself moves to first
    dlg.dialog.focus();
    const dlgBack = new ctx.KeyboardEvent('keydown', { key: 'Tab', shiftKey: true, bubbles: true, cancelable: true });
    dlg.dialog.dispatchEvent(dlgBack);
    assert.equal(dlgBack.defaultPrevented, true);
    assert.equal(ctx.document.activeElement, lastActionBtn);

    dlg.dialog.focus();
    const dlgFwd = new ctx.KeyboardEvent('keydown', { key: 'Tab', bubbles: true, cancelable: true });
    dlg.dialog.dispatchEvent(dlgFwd);
    assert.equal(dlgFwd.defaultPrevented, true);
    assert.equal(ctx.document.activeElement, closeBtn);

    // Non-focusable element AFTER last (noteAfterLast): Tab wraps to first, Shift+Tab passes through naturally
    noteAfterLast.focus();
    const afterFwd = new ctx.KeyboardEvent('keydown', { key: 'Tab', bubbles: true, cancelable: true });
    noteAfterLast.dispatchEvent(afterFwd);
    assert.equal(afterFwd.defaultPrevented, true, 'Tab from non-focusable element after last must wrap to first');
    assert.equal(ctx.document.activeElement, closeBtn);

    noteAfterLast.focus();
    const afterBack = new ctx.KeyboardEvent('keydown', { key: 'Tab', shiftKey: true, bubbles: true, cancelable: true });
    noteAfterLast.dispatchEvent(afterBack);
    assert.equal(afterBack.defaultPrevented, false, 'Shift+Tab from non-focusable element after last passes through to last');

    // Non-focusable element BEFORE first (modal <h2> title): Shift+Tab wraps to last, Tab passes through naturally
    const modalTitle = dlg.dialog.querySelector('h2');
    modalTitle.focus();
    const beforeBack = new ctx.KeyboardEvent('keydown', { key: 'Tab', shiftKey: true, bubbles: true, cancelable: true });
    modalTitle.dispatchEvent(beforeBack);
    assert.equal(beforeBack.defaultPrevented, true, 'Shift+Tab from non-focusable element before first must wrap to last');
    assert.equal(ctx.document.activeElement, lastActionBtn);

    modalTitle.focus();
    const beforeFwd = new ctx.KeyboardEvent('keydown', { key: 'Tab', bubbles: true, cancelable: true });
    modalTitle.dispatchEvent(beforeFwd);
    assert.equal(beforeFwd.defaultPrevented, false, 'Tab from non-focusable element before first passes through to first');

    // Modified Tab combinations (Ctrl+Tab, Alt+Tab, Meta+Tab) MUST NOT be hijacked
    for (const mods of [{ ctrlKey: true }, { altKey: true }, { metaKey: true }]) {
      lastActionBtn.focus();
      const modEvt = new ctx.KeyboardEvent('keydown', Object.assign({ key: 'Tab', bubbles: true, cancelable: true }, mods));
      lastActionBtn.dispatchEvent(modEvt);
      assert.equal(modEvt.defaultPrevented, false, `Modified Tab (${Object.keys(mods)[0]}) must not be hijacked`);
      assert.equal(ctx.document.activeElement, lastActionBtn);
    }

    // Escaped focus recapture:
    // (a) Capture-phase focusin on background element immediately recaptures focus into modal (first focusable)
    bgOther.focus();
    assert.equal(ctx.document.activeElement, closeBtn, 'focusin on background element must immediately recapture focus to first modal focusable');

    // (b) If activeElement somehow ends up outside without focusin (e.g. direct assignment), Tab -> first and Shift+Tab -> last
    ctx.document.activeElement = bgOther;
    const escTab = new ctx.KeyboardEvent('keydown', { key: 'Tab', bubbles: true, cancelable: true });
    bgOther.dispatchEvent(escTab);
    assert.equal(escTab.defaultPrevented, true);
    assert.equal(ctx.document.activeElement, closeBtn);

    ctx.document.activeElement = bgOther;
    const escShiftTab = new ctx.KeyboardEvent('keydown', { key: 'Tab', shiftKey: true, bubbles: true, cancelable: true });
    bgOther.dispatchEvent(escShiftTab);
    assert.equal(escShiftTab.defaultPrevented, true);
    assert.equal(ctx.document.activeElement, lastActionBtn);

    // Dismiss via Escape restores focus to triggerEl and removes both keydown and focusin listeners
    dlg.dialog.dispatchEvent(new ctx.KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }));
    assert.equal(ctx.document.querySelectorAll('.dc-modal-backdrop').length, 0);
    assert.equal(ctx.document.activeElement, bgTrigger);
    assert.equal(countDocListeners('keydown'), baseKeydown);
    assert.equal(countDocListeners('focusin'), baseFocusin);
    ctx.getComputedStyle = undefined;

    // 2. Single-focusable dialog (only Sluiten button): both Tab and Shift+Tab keep focus on closeBtn
    const singleDlg = dc.openDialog({
      title: 'Enkele knop',
      bodyEl: dc.el('p', null, 'Alleen tekst'),
      triggerEl: bgTrigger
    });
    const singleClose = singleDlg.dialog.querySelector('[data-dc-action="close-dialog"]');
    singleClose.focus();
    const sFwd = new ctx.KeyboardEvent('keydown', { key: 'Tab', bubbles: true, cancelable: true });
    singleClose.dispatchEvent(sFwd);
    assert.equal(sFwd.defaultPrevented, true);
    assert.equal(ctx.document.activeElement, singleClose);

    const sBack = new ctx.KeyboardEvent('keydown', { key: 'Tab', shiftKey: true, bubbles: true, cancelable: true });
    singleClose.dispatchEvent(sBack);
    assert.equal(sBack.defaultPrevented, true);
    assert.equal(ctx.document.activeElement, singleClose);
    singleDlg.close();
    assert.equal(ctx.document.activeElement, bgTrigger);

    // 3. Zero-focusable dialog (close button disabled): Tab, Shift+Tab, and background focusin all keep focus on dialogEl
    const zeroDlg = dc.openDialog({
      title: 'Geen knoppen',
      bodyEl: dc.el('p', null, 'Geen focusbare elementen'),
      triggerEl: bgTrigger
    });
    const zeroClose = zeroDlg.dialog.querySelector('[data-dc-action="close-dialog"]');
    zeroClose.disabled = true;
    assert.equal(ctx.document.activeElement, zeroDlg.dialog);

    const zFwd = new ctx.KeyboardEvent('keydown', { key: 'Tab', bubbles: true, cancelable: true });
    zeroDlg.dialog.dispatchEvent(zFwd);
    assert.equal(zFwd.defaultPrevented, true);
    assert.equal(ctx.document.activeElement, zeroDlg.dialog);

    const zBack = new ctx.KeyboardEvent('keydown', { key: 'Tab', shiftKey: true, bubbles: true, cancelable: true });
    zeroDlg.dialog.dispatchEvent(zBack);
    assert.equal(zBack.defaultPrevented, true);
    assert.equal(ctx.document.activeElement, zeroDlg.dialog);

    bgOther.focus();
    assert.equal(ctx.document.activeElement, zeroDlg.dialog, 'Zero-focusable modal focusin guard must recapture to dialogEl');

    // Escape still closes zero-focusable modal (WCAG 2.1.2 No Keyboard Trap)
    zeroDlg.dialog.dispatchEvent(new ctx.KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }));
    assert.equal(ctx.document.querySelectorAll('.dc-modal-backdrop').length, 0);
    assert.equal(ctx.document.activeElement, bgTrigger);

    // 4. Nested dialogs (Modal 1 -> Modal 2): topmost-only trap, LIFO unwind, focus restoration & zero listener leaks
    const m1OpenM2Btn = dc.el('button', { type: 'button', id: 'm1-open-m2' }, 'Open Modal 2');
    const m1LastBtn = dc.el('button', { type: 'button', id: 'm1-last' }, 'Modal 1 Laatste');
    const m1 = dc.openDialog({
      title: 'Modal 1',
      bodyEl: dc.el('div', null, [m1OpenM2Btn, m1LastBtn]),
      triggerEl: bgTrigger,
      initialFocusEl: m1OpenM2Btn
    });
    const m1Close = m1.dialog.querySelector('[data-dc-action="close-dialog"]');
    assert.equal(ctx.document.activeElement, m1OpenM2Btn);

    const m2OnlyBtn = dc.el('button', { type: 'button', id: 'm2-btn' }, 'Modal 2 Actie');
    const m2 = dc.openDialog({
      title: 'Modal 2',
      bodyEl: m2OnlyBtn,
      triggerEl: m1OpenM2Btn,
      initialFocusEl: m2OnlyBtn
    });
    const m2Close = m2.dialog.querySelector('[data-dc-action="close-dialog"]');
    assert.equal(ctx.document.activeElement, m2OnlyBtn, 'Opening Modal 2 must transfer focus smoothly into Modal 2');

    // Tab wraps strictly inside Modal 2
    const m2WrapFwd = new ctx.KeyboardEvent('keydown', { key: 'Tab', bubbles: true, cancelable: true });
    m2OnlyBtn.dispatchEvent(m2WrapFwd);
    assert.equal(m2WrapFwd.defaultPrevented, true);
    assert.equal(ctx.document.activeElement, m2Close);

    const m2WrapBack = new ctx.KeyboardEvent('keydown', { key: 'Tab', shiftKey: true, bubbles: true, cancelable: true });
    m2Close.dispatchEvent(m2WrapBack);
    assert.equal(m2WrapBack.defaultPrevented, true);
    assert.equal(ctx.document.activeElement, m2OnlyBtn);

    // Focusing either background page OR Modal 1 element while Modal 2 is topmost recaptures to Modal 2
    bgOther.focus();
    assert.equal(ctx.document.activeElement, m2Close);
    m1LastBtn.focus();
    assert.equal(ctx.document.activeElement, m2Close);

    // Escape closes ONLY Modal 2, restores focus to m1OpenM2Btn inside Modal 1, and reactivates Modal 1's trap
    m2.dialog.dispatchEvent(new ctx.KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }));
    assert.equal(ctx.document.querySelectorAll('.dc-modal-backdrop').length, 1);
    assert.equal(ctx.document.activeElement, m1OpenM2Btn);

    m1LastBtn.focus();
    const m1WrapFwd = new ctx.KeyboardEvent('keydown', { key: 'Tab', bubbles: true, cancelable: true });
    m1LastBtn.dispatchEvent(m1WrapFwd);
    assert.equal(m1WrapFwd.defaultPrevented, true);
    assert.equal(ctx.document.activeElement, m1Close);

    bgOther.focus();
    assert.equal(ctx.document.activeElement, m1Close, 'Modal 1 focusin guard must be active again after Modal 2 closes');

    // Backdrop click on Modal 1 closes cleanly and restores focus to bgTrigger
    m1.backdrop.click();
    assert.equal(ctx.document.querySelectorAll('.dc-modal-backdrop').length, 0);
    assert.equal(ctx.document.activeElement, bgTrigger);
    assert.equal(countDocListeners('keydown'), baseKeydown);
    assert.equal(countDocListeners('focusin'), baseFocusin);

    // 5. Real openResetProgressDialog() ("Wis voortgang (gedeelde pc)") Tab/Shift+Tab containment + dismissal + confirm
    dc.Store.completeLesson('n1-w1', { stars: 3 });
    let resetConfirmed = 0;
    const resetHandle = dc.openResetProgressDialog(bgTrigger, () => { resetConfirmed += 1; });
    assert.ok(resetHandle);
    const rClose = resetHandle.dialog.querySelector('[data-dc-action="close-dialog"]');
    const rCancel = resetHandle.dialog.querySelector('[data-dc-action="cancel-reset-progress"]');
    const rConfirm = resetHandle.dialog.querySelector('[data-dc-action="confirm-reset-progress"]');
    assert.equal(ctx.document.activeElement, rCancel);

    // Middle (Annuleren) passes through
    const rMid = new ctx.KeyboardEvent('keydown', { key: 'Tab', bubbles: true, cancelable: true });
    rCancel.dispatchEvent(rMid);
    assert.equal(rMid.defaultPrevented, false);

    // Last (Ja, wis alle voortgang) wraps forward to Sluiten
    rConfirm.focus();
    const rFwd = new ctx.KeyboardEvent('keydown', { key: 'Tab', bubbles: true, cancelable: true });
    rConfirm.dispatchEvent(rFwd);
    assert.equal(rFwd.defaultPrevented, true);
    assert.equal(ctx.document.activeElement, rClose);

    // First (Sluiten) wraps backward to Ja, wis alle voortgang
    const rBack = new ctx.KeyboardEvent('keydown', { key: 'Tab', shiftKey: true, bubbles: true, cancelable: true });
    rClose.dispatchEvent(rBack);
    assert.equal(rBack.defaultPrevented, true);
    assert.equal(ctx.document.activeElement, rConfirm);

    // Background focusin recaptured
    bgOther.focus();
    assert.equal(ctx.document.activeElement, rClose);

    // Backdrop click cancels without wiping and restores trigger focus
    resetHandle.backdrop.click();
    assert.equal(ctx.document.querySelectorAll('.dc-modal-backdrop').length, 0);
    assert.equal(ctx.document.activeElement, bgTrigger);
    assert.equal(resetConfirmed, 0);
    assert.equal(dc.Store.getOverallStats().completedLessons, 1);

    // Re-open and confirm wipe works cleanly
    const resetHandle2 = dc.openResetProgressDialog(bgTrigger, () => { resetConfirmed += 1; });
    resetHandle2.dialog.querySelector('[data-dc-action="confirm-reset-progress"]').click();
    assert.equal(resetConfirmed, 1);
    assert.equal(dc.Store.getOverallStats().completedLessons, 0);
    assert.equal(ctx.document.activeElement, bgTrigger);
    assert.equal(countDocListeners('keydown'), baseKeydown);
    assert.equal(countDocListeners('focusin'), baseFocusin);

    // 6. Nested no-trigger return to parent modal, out-of-order parent close, external detach cleanup & positive tabindex order
    const pBtn = dc.el('button', { type: 'button', id: 'p-btn' }, 'Parent');
    const pDlg = dc.openDialog({ title: 'Parent', bodyEl: pBtn, triggerEl: bgTrigger, initialFocusEl: pBtn });
    const pClose = pDlg.dialog.querySelector('[data-dc-action="close-dialog"]');
    const cBtn = dc.el('button', { type: 'button', id: 'c-btn' }, 'Child');
    const cDlg = dc.openDialog({ title: 'Child No Trigger', bodyEl: cBtn, initialFocusEl: cBtn });
    cDlg.close();
    assert.equal(ctx.document.activeElement, pClose, 'Closing nested dialog without triggerEl must immediately restore focus inside parent dialog');

    // Out-of-order close of lower dialog leaves upper dialog focused & active
    const topBtn = dc.el('button', { type: 'button', id: 'top-btn' }, 'Top');
    const topDlg = dc.openDialog({ title: 'Top', bodyEl: topBtn, triggerEl: pBtn, initialFocusEl: topBtn });
    pDlg.close();
    assert.equal(ctx.document.activeElement, topBtn, 'Closing lower modal must not steal focus from topmost modal');
    topDlg.close();
    assert.equal(countDocListeners('keydown'), baseKeydown);
    assert.equal(countDocListeners('focusin'), baseFocusin);

    // External backdrop detachment auto-cleans listeners without trapping page focus
    const ghostDlg = dc.openDialog({ title: 'Ghost', bodyEl: dc.el('p', null, 'Detached'), triggerEl: bgTrigger });
    ghostDlg.backdrop.remove();
    bgOther.focus();
    assert.equal(ctx.document.activeElement, bgOther);
    assert.equal(countDocListeners('keydown'), baseKeydown);
    assert.equal(countDocListeners('focusin'), baseFocusin);

    // Positive tabindex ordering: tabindex=1 -> tabindex=2 -> native/tabindex=0 (closeBtn, btn0)
    const ti2 = dc.el('button', { type: 'button', tabIndex: 2, id: 'ti-2' }, 'TI2');
    const ti1 = dc.el('button', { type: 'button', tabIndex: 1, id: 'ti-1' }, 'TI1');
    const ti0 = dc.el('button', { type: 'button', id: 'ti-0' }, 'TI0');
    const tiDlg = dc.openDialog({
      title: 'Positive TabIndex',
      bodyEl: dc.el('div', null, [ti2, ti1, ti0]),
      triggerEl: bgTrigger,
      initialFocusEl: ti1
    });
    const tiClose = tiDlg.dialog.querySelector('[data-dc-action="close-dialog"]');
    const tiBack = new ctx.KeyboardEvent('keydown', { key: 'Tab', shiftKey: true, bubbles: true, cancelable: true });
    ti1.dispatchEvent(tiBack);
    assert.equal(tiBack.defaultPrevented, true, 'Shift+Tab on lowest positive tabindex (1) must wrap to last (ti0)');
    assert.equal(ctx.document.activeElement, ti0);

    const tiFwd = new ctx.KeyboardEvent('keydown', { key: 'Tab', bubbles: true, cancelable: true });
    ti0.dispatchEvent(tiFwd);
    assert.equal(tiFwd.defaultPrevented, true, 'Tab on last element (ti0) must wrap to first positive tabindex (ti1)');
    assert.equal(ctx.document.activeElement, ti1);

    // Programmatic intermediate stepping across positive->zero boundary (R1/D1)
    const tiStep1 = new ctx.KeyboardEvent('keydown', { key: 'Tab', bubbles: true, cancelable: true });
    ti1.dispatchEvent(tiStep1);
    assert.equal(tiStep1.defaultPrevented, true);
    assert.equal(ctx.document.activeElement, ti2);

    const tiStep2 = new ctx.KeyboardEvent('keydown', { key: 'Tab', bubbles: true, cancelable: true });
    ti2.dispatchEvent(tiStep2);
    assert.equal(tiStep2.defaultPrevented, true);
    assert.equal(ctx.document.activeElement, tiClose, 'Tab from highest positive tabindex must reach Sluiten');

    const tiStep3 = new ctx.KeyboardEvent('keydown', { key: 'Tab', bubbles: true, cancelable: true });
    tiClose.dispatchEvent(tiStep3);
    assert.equal(tiStep3.defaultPrevented, true);
    assert.equal(ctx.document.activeElement, ti0);

    const tiBackClose = new ctx.KeyboardEvent('keydown', { key: 'Tab', shiftKey: true, bubbles: true, cancelable: true });
    tiClose.focus();
    tiClose.dispatchEvent(tiBackClose);
    assert.equal(tiBackClose.defaultPrevented, true);
    assert.equal(ctx.document.activeElement, ti2, 'Shift+Tab from Sluiten must step back to highest positive tabindex');

    tiDlg.close();
    assert.equal(ctx.document.activeElement, bgTrigger);
    assert.equal(countDocListeners('keydown'), baseKeydown);
    assert.equal(countDocListeners('focusin'), baseFocusin);
  });

  it('enforces Iteration 6 modal focus-trap edge cases (R1/D1 positive tabindex & 32-bit bounds, R2/D2 unchecked radio groups, R3/D3 detached stack pruning, R4 nested contenteditable, R5 disableable tags & visibility fallback)', () => {
    const ctx = createSandbox();
    const dc = loadM1bScripts(ctx, ['shared/js/digcomp-data.js', 'shared/js/core.js']);

    const countDocListeners = (type) => (ctx.document._listeners.get(type) || []).length;
    const baseKeydown = countDocListeners('keydown');
    const baseFocusin = countDocListeners('focusin');

    // Background page controls (including positive tabindex=2) with focus-hit counters
    let bgHits = 0;
    const bgSkip = dc.el('a', { href: '#main', id: 'bg-skip' }, 'Skip');
    const bgTrigger = dc.el('button', { type: 'button', id: 'bg-trig' }, 'Open');
    const bgPos2 = dc.el('button', { type: 'button', tabIndex: 2, id: 'bg-pos2' }, 'BG Pos2');
    const bgFooter = dc.el('a', { href: '#footer', id: 'bg-footer-link' }, 'Footer');
    for (const elBg of [bgSkip, bgPos2, bgFooter]) {
      elBg.addEventListener('focus', () => {
        bgHits += 1;
      });
    }
    ctx.document.body.appendChild(bgSkip);
    ctx.document.body.appendChild(bgTrigger);
    ctx.document.body.appendChild(bgPos2);
    ctx.document.body.appendChild(bgFooter);
    bgTrigger.focus();

    // 0. MockElement.focus() ignores disconnected nodes (realistic browser parity)
    const detachedBtn = dc.el('button', { type: 'button', id: 'detached-btn' }, 'Detached');
    detachedBtn.focus();
    assert.equal(ctx.document.activeElement, bgTrigger, 'focus() on disconnected MockElement must be a no-op');

    // 1. R1/D1 — 32-bit signed int tabindex bounds + positive tabindex full traversal + radio group + non-focusable active
    const divMaxInt = dc.el('div', { id: 'ti-max' }, 'Max32');
    divMaxInt.setAttribute('tabindex', '2147483647');
    const divOverflowPos = dc.el('div', { id: 'ti-ovf-pos' }, 'OvfPos');
    divOverflowPos.setAttribute('tabindex', '2147483648');
    const divHuge = dc.el('div', { id: 'ti-huge' }, 'Huge');
    divHuge.setAttribute('tabindex', '999999999999');
    const divMinInt = dc.el('div', { id: 'ti-min' }, 'Min32');
    divMinInt.setAttribute('tabindex', '-2147483648');
    const divOverflowNeg = dc.el('div', { id: 'ti-ovf-neg' }, 'OvfNeg');
    divOverflowNeg.setAttribute('tabindex', '-2147483649');
    const btnOverflowPos = dc.el('button', { type: 'button', id: 'btn-ovf-pos' }, 'BtnOvfPos');
    btnOverflowPos.setAttribute('tabindex', '2147483648');
    const btnMinNeg = dc.el('button', { type: 'button', id: 'btn-min-neg' }, 'BtnMinNeg');
    btnMinNeg.setAttribute('tabindex', '-2147483648');
    const btnOverflowNeg = dc.el('button', { type: 'button', id: 'btn-ovf-neg' }, 'BtnOvfNeg');
    btnOverflowNeg.setAttribute('tabindex', '-2147483649');
    const mp1 = dc.el('button', { type: 'button', tabIndex: 1, id: 'mp-1' }, 'MP1');
    const mp3 = dc.el('button', { type: 'button', tabIndex: 3, id: 'mp-3' }, 'MP3');
    const midPara = dc.el('p', { tabIndex: -1, id: 'pos-mid-p' }, 'Tussentekst');
    const pr1 = dc.el('input', { type: 'radio', name: 'posrad', id: 'pr-1' });
    const pr2 = dc.el('input', { type: 'radio', name: 'posrad', id: 'pr-2' });
    const pr3 = dc.el('input', { type: 'radio', name: 'posrad', id: 'pr-3' });

    const r1Dlg = dc.openDialog({
      title: 'R1 Positive & 32-bit',
      bodyEl: dc.el('div', null, [
        divMaxInt,
        divOverflowPos,
        divHuge,
        divMinInt,
        divOverflowNeg,
        btnOverflowPos,
        btnMinNeg,
        btnOverflowNeg,
        mp3,
        midPara,
        mp1,
        pr1,
        pr2,
        pr3
      ]),
      triggerEl: bgTrigger,
      initialFocusEl: mp1
    });
    const r1Close = r1Dlg.dialog.querySelector('[data-dc-action="close-dialog"]');
    // Expected forward order: mp1(1) -> mp3(3) -> divMaxInt(2147483647) -> r1Close(0) -> btnOverflowPos(0) -> btnOverflowNeg(0) -> pr1(0, skips pr2/pr3) -> mp1
    const expectedFwd = [mp3, divMaxInt, r1Close, btnOverflowPos, btnOverflowNeg, pr1, mp1];
    for (const exp of expectedFwd) {
      const ev = new ctx.KeyboardEvent('keydown', { key: 'Tab', bubbles: true, cancelable: true });
      ctx.document.activeElement.dispatchEvent(ev);
      assert.equal(ev.defaultPrevented, true, `Positive-tabindex modal must preventDefault before reaching ${exp.id}`);
      assert.equal(ctx.document.activeElement, exp, `Expected forward Tab target ${exp.id}`);
    }
    // Expected backward order from mp1: pr3(last of unchecked group) -> btnOverflowNeg -> btnOverflowPos -> r1Close -> divMaxInt -> mp3 -> mp1
    const expectedBack = [pr3, btnOverflowNeg, btnOverflowPos, r1Close, divMaxInt, mp3, mp1];
    for (const exp of expectedBack) {
      const ev = new ctx.KeyboardEvent('keydown', { key: 'Tab', shiftKey: true, bubbles: true, cancelable: true });
      ctx.document.activeElement.dispatchEvent(ev);
      assert.equal(ev.defaultPrevented, true, `Positive-tabindex modal must preventDefault on Shift+Tab before ${exp.id}`);
      assert.equal(ctx.document.activeElement, exp, `Expected backward Shift+Tab target ${exp.id}`);
    }
    // Non-focusable active (<p tabindex="-1"> and dialogEl) inside positive-tabindex modal never delegates to native Tab
    midPara.focus();
    const pFwd = new ctx.KeyboardEvent('keydown', { key: 'Tab', bubbles: true, cancelable: true });
    midPara.dispatchEvent(pFwd);
    assert.equal(pFwd.defaultPrevented, true);
    assert.equal(ctx.document.activeElement, mp1);

    midPara.focus();
    const pBack = new ctx.KeyboardEvent('keydown', { key: 'Tab', shiftKey: true, bubbles: true, cancelable: true });
    midPara.dispatchEvent(pBack);
    assert.equal(pBack.defaultPrevented, true);
    assert.equal(ctx.document.activeElement, pr3);

    assert.equal(bgHits, 0, 'Zero background focus events may fire during positive-tabindex traversal');
    r1Dlg.close();

    // Single positive tabindex + Sluiten (probe_B)
    const onlyPos1 = dc.el('input', { type: 'text', tabIndex: 1, id: 'only-pos1' });
    const singlePosDlg = dc.openDialog({
      title: 'Single Pos1',
      bodyEl: onlyPos1,
      triggerEl: bgTrigger,
      initialFocusEl: onlyPos1
    });
    const singlePosClose = singlePosDlg.dialog.querySelector('[data-dc-action="close-dialog"]');
    const sp1 = new ctx.KeyboardEvent('keydown', { key: 'Tab', bubbles: true, cancelable: true });
    onlyPos1.dispatchEvent(sp1);
    assert.equal(sp1.defaultPrevented, true);
    assert.equal(ctx.document.activeElement, singlePosClose);
    const sp2 = new ctx.KeyboardEvent('keydown', { key: 'Tab', bubbles: true, cancelable: true });
    singlePosClose.dispatchEvent(sp2);
    assert.equal(sp2.defaultPrevented, true);
    assert.equal(ctx.document.activeElement, onlyPos1);
    singlePosDlg.close();

    // Single positive-tabindex unchecked radio group only (bounded loop check, close disabled)
    const posOnlyR1 = dc.el('input', { type: 'radio', name: 'posonly', tabIndex: 1, id: 'por-1' });
    const posOnlyR2 = dc.el('input', { type: 'radio', name: 'posonly', tabIndex: 1, id: 'por-2' });
    const posOnlyDlg = dc.openDialog({
      title: 'Pos Radio Only',
      bodyEl: dc.el('div', null, [posOnlyR1, posOnlyR2]),
      triggerEl: bgTrigger,
      initialFocusEl: posOnlyR1
    });
    posOnlyDlg.dialog.querySelector('[data-dc-action="close-dialog"]').disabled = true;
    const porFwd = new ctx.KeyboardEvent('keydown', { key: 'Tab', bubbles: true, cancelable: true });
    posOnlyR1.dispatchEvent(porFwd);
    assert.equal(porFwd.defaultPrevented, true);
    assert.equal(ctx.document.activeElement, posOnlyR1);
    const porBack = new ctx.KeyboardEvent('keydown', { key: 'Tab', shiftKey: true, bubbles: true, cancelable: true });
    posOnlyR1.dispatchEvent(porBack);
    assert.equal(porBack.defaultPrevented, true);
    assert.equal(ctx.document.activeElement, posOnlyR2);
    posOnlyDlg.close();

    // 2. R2/D2 — Unchecked & disabled-checked named radio groups at modal end, start, solo, and interleaved
    const ur1 = dc.el('input', { type: 'radio', name: 'ungrp', id: 'ur-1' });
    const ur2 = dc.el('input', { type: 'radio', name: 'ungrp', id: 'ur-2' });
    const ur3 = dc.el('input', { type: 'radio', name: 'ungrp', id: 'ur-3' });
    const urDlg = dc.openDialog({
      title: 'Unchecked Radio End',
      bodyEl: dc.el('div', null, [ur1, ur2, ur3]),
      triggerEl: bgTrigger,
      initialFocusEl: ur1
    });
    const urClose = urDlg.dialog.querySelector('[data-dc-action="close-dialog"]');
    const urTabFromR1 = new ctx.KeyboardEvent('keydown', { key: 'Tab', bubbles: true, cancelable: true });
    ur1.dispatchEvent(urTabFromR1);
    assert.equal(urTabFromR1.defaultPrevented, true, 'Tab on first unchecked radio at modal end must wrap to Sluiten');
    assert.equal(ctx.document.activeElement, urClose);
    const urBackFromClose = new ctx.KeyboardEvent('keydown', { key: 'Tab', shiftKey: true, bubbles: true, cancelable: true });
    urClose.dispatchEvent(urBackFromClose);
    assert.equal(urBackFromClose.defaultPrevented, true);
    assert.equal(ctx.document.activeElement, ur3);
    const urBackFromR3 = new ctx.KeyboardEvent('keydown', { key: 'Tab', shiftKey: true, bubbles: true, cancelable: true });
    ur3.dispatchEvent(urBackFromR3);
    assert.equal(urBackFromR3.defaultPrevented, false, 'Shift+Tab on trailing unchecked radio group passes through to Sluiten');
    urDlg.close();

    // Disabled-checked radio in group at modal end
    const dr1 = dc.el('input', { type: 'radio', name: 'dchk', id: 'dr-1' });
    const dr2 = dc.el('input', { type: 'radio', name: 'dchk', checked: true, disabled: true, id: 'dr-2' });
    const dr3 = dc.el('input', { type: 'radio', name: 'dchk', id: 'dr-3' });
    const drDlg = dc.openDialog({
      title: 'Disabled Checked Radio End',
      bodyEl: dc.el('div', null, [dr1, dr2, dr3]),
      triggerEl: bgTrigger,
      initialFocusEl: dr1
    });
    const drClose = drDlg.dialog.querySelector('[data-dc-action="close-dialog"]');
    const drTab = new ctx.KeyboardEvent('keydown', { key: 'Tab', bubbles: true, cancelable: true });
    dr1.dispatchEvent(drTab);
    assert.equal(drTab.defaultPrevented, true, 'Tab on dr1 when checked sibling is disabled must wrap to Sluiten');
    assert.equal(ctx.document.activeElement, drClose);
    drDlg.close();

    // Unchecked radio group at modal start (closeBtn disabled)
    const fur1 = dc.el('input', { type: 'radio', name: 'fgrp', id: 'fur-1' });
    const fur2 = dc.el('input', { type: 'radio', name: 'fgrp', id: 'fur-2' });
    const fur3 = dc.el('input', { type: 'radio', name: 'fgrp', id: 'fur-3' });
    const furOk = dc.el('button', { type: 'button', id: 'fur-ok' }, 'OK');
    const furDlg = dc.openDialog({
      title: 'Unchecked Radio Start',
      bodyEl: dc.el('div', null, [fur1, fur2, fur3, furOk]),
      triggerEl: bgTrigger,
      initialFocusEl: fur3
    });
    furDlg.dialog.querySelector('[data-dc-action="close-dialog"]').disabled = true;
    const furBack = new ctx.KeyboardEvent('keydown', { key: 'Tab', shiftKey: true, bubbles: true, cancelable: true });
    fur3.dispatchEvent(furBack);
    assert.equal(furBack.defaultPrevented, true, 'Shift+Tab on last radio of leading unchecked group must wrap to furOk');
    assert.equal(ctx.document.activeElement, furOk);
    furDlg.close();

    // Single unchecked radio group ONLY modal (closeBtn disabled)
    const sr1 = dc.el('input', { type: 'radio', name: 'sologrp', id: 'sr-1' });
    const sr2 = dc.el('input', { type: 'radio', name: 'sologrp', id: 'sr-2' });
    const sr3 = dc.el('input', { type: 'radio', name: 'sologrp', id: 'sr-3' });
    const srDlg = dc.openDialog({
      title: 'Solo Radio Group',
      bodyEl: dc.el('div', null, [sr1, sr2, sr3]),
      triggerEl: bgTrigger,
      initialFocusEl: sr1
    });
    srDlg.dialog.querySelector('[data-dc-action="close-dialog"]').disabled = true;
    const srFwd = new ctx.KeyboardEvent('keydown', { key: 'Tab', bubbles: true, cancelable: true });
    sr1.dispatchEvent(srFwd);
    assert.equal(srFwd.defaultPrevented, true);
    assert.equal(ctx.document.activeElement, sr1);
    sr3.focus();
    const srBack = new ctx.KeyboardEvent('keydown', { key: 'Tab', shiftKey: true, bubbles: true, cancelable: true });
    sr3.dispatchEvent(srBack);
    assert.equal(srBack.defaultPrevented, true);
    assert.equal(ctx.document.activeElement, sr3);
    srDlg.close();

    // Interleaved unchecked radio group: [closeBtn, ir1, midBtn, ir2]
    const ir1 = dc.el('input', { type: 'radio', name: 'inter', id: 'ir-1' });
    const midBtn = dc.el('button', { type: 'button', id: 'ir-mid' }, 'Midden');
    const ir2 = dc.el('input', { type: 'radio', name: 'inter', id: 'ir-2' });
    const irDlg = dc.openDialog({
      title: 'Interleaved Radio',
      bodyEl: dc.el('div', null, [ir1, midBtn, ir2]),
      triggerEl: bgTrigger,
      initialFocusEl: ir1
    });
    const irClose = irDlg.dialog.querySelector('[data-dc-action="close-dialog"]');
    const ir1Fwd = new ctx.KeyboardEvent('keydown', { key: 'Tab', bubbles: true, cancelable: true });
    ir1.dispatchEvent(ir1Fwd);
    assert.equal(ir1Fwd.defaultPrevented, false, 'Tab on ir1 must NOT skip midBtn');
    midBtn.focus();
    const midFwd = new ctx.KeyboardEvent('keydown', { key: 'Tab', bubbles: true, cancelable: true });
    midBtn.dispatchEvent(midFwd);
    assert.equal(midFwd.defaultPrevented, true, 'Tab on midBtn before skipped trailing duplicate radio ir2 must wrap to Sluiten');
    assert.equal(ctx.document.activeElement, irClose);
    irDlg.close();

    // 3. R3/D3 — Detached-dialog stack pruning (detached top Escape & Tab, detached middle, detached bottom)
    let behindEscapeCount = 0;
    const behindEscListener = (e) => {
      if (e.key === 'Escape') behindEscapeCount += 1;
    };
    ctx.document.addEventListener('keydown', behindEscListener);

    // 3a. Detached top m2 over open m1 -> VERY FIRST Escape closes m1 cleanly with behindEscapeCount === 0
    const d1Btn = dc.el('button', { type: 'button', id: 'd1-btn' }, 'M1 Actie');
    const dm1 = dc.openDialog({ title: 'DM1', bodyEl: d1Btn, triggerEl: bgTrigger, initialFocusEl: d1Btn });
    const dm2 = dc.openDialog({ title: 'DM2', bodyEl: dc.el('p', null, 'Top'), triggerEl: d1Btn });
    dm2.backdrop.remove();
    assert.equal(ctx.document.activeElement, ctx.document.body, 'Removing focused modal resets activeElement to body');
    const firstEsc = new ctx.KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true });
    ctx.document.body.dispatchEvent(firstEsc);
    assert.equal(firstEsc.defaultPrevented, true);
    assert.equal(behindEscapeCount, 0, 'Escape must NOT leak behind still-open m1 when detached m2 is pruned');
    assert.equal(ctx.document.querySelectorAll('.dc-modal-backdrop').length, 0);
    assert.equal(ctx.document.activeElement, bgTrigger);
    assert.equal(countDocListeners('keydown'), baseKeydown + 1);
    assert.equal(countDocListeners('focusin'), baseFocusin);

    // 3b. Detached top m2 over single-focusable m1 -> VERY FIRST Tab keeps focus inside m1
    const sm1 = dc.openDialog({ title: 'Single M1', bodyEl: dc.el('p', null, 'Alleen sluiten'), triggerEl: bgTrigger });
    const sm1Close = sm1.dialog.querySelector('[data-dc-action="close-dialog"]');
    const sm2 = dc.openDialog({ title: 'Single M2', bodyEl: dc.el('p', null, 'Detached top'), triggerEl: sm1Close });
    sm2.backdrop.remove();
    const smTab = new ctx.KeyboardEvent('keydown', { key: 'Tab', bubbles: true, cancelable: true });
    ctx.document.body.dispatchEvent(smTab);
    assert.equal(smTab.defaultPrevented, true, 'First Tab on single-focusable m1 after m2 detach must preventDefault');
    assert.equal(ctx.document.activeElement, sm1Close, 'Focus must land and stay on sm1Close');
    sm1.close();

    // 3c. Detached top m2 over multi-focusable m1 -> VERY FIRST Shift+Tab wraps inside m1
    const mm1Btn = dc.el('button', { type: 'button', id: 'mm1-btn' }, 'MM1');
    const mm1 = dc.openDialog({ title: 'Multi M1', bodyEl: mm1Btn, triggerEl: bgTrigger, initialFocusEl: mm1Btn });
    const mm1Close = mm1.dialog.querySelector('[data-dc-action="close-dialog"]');
    const mm2 = dc.openDialog({ title: 'Multi M2', bodyEl: dc.el('p', null, 'Top'), triggerEl: mm1Btn });
    mm2.backdrop.remove();
    mm1Close.focus();
    const mmShiftTab = new ctx.KeyboardEvent('keydown', { key: 'Tab', shiftKey: true, bubbles: true, cancelable: true });
    mm1Close.dispatchEvent(mmShiftTab);
    assert.equal(mmShiftTab.defaultPrevented, true);
    assert.equal(ctx.document.activeElement, mm1Btn);
    mm1.close();

    // 3d. Detached middle m2 in m1 -> m2(detached) -> m3: m3.close() prunes m2 and focuses inside m1 (0 leaked listeners)
    const tm1Btn = dc.el('button', { type: 'button', id: 'tm1-btn' }, 'TM1');
    const tm1 = dc.openDialog({ title: 'TM1', bodyEl: tm1Btn, triggerEl: bgTrigger, initialFocusEl: tm1Btn });
    const tm1Close = tm1.dialog.querySelector('[data-dc-action="close-dialog"]');
    const tm2Btn = dc.el('button', { type: 'button', id: 'tm2-btn' }, 'TM2');
    const tm2 = dc.openDialog({ title: 'TM2', bodyEl: tm2Btn, triggerEl: tm1Btn, initialFocusEl: tm2Btn });
    const tm3Btn = dc.el('button', { type: 'button', id: 'tm3-btn' }, 'TM3');
    const tm3 = dc.openDialog({ title: 'TM3', bodyEl: tm3Btn, triggerEl: tm2Btn, initialFocusEl: tm3Btn });
    tm2.backdrop.remove();
    tm3.close();
    assert.equal(ctx.document.activeElement, tm1Close, 'Closing m3 over detached m2 must focus inside connected m1');
    assert.equal(countDocListeners('keydown'), baseKeydown + 1 + 1, 'Only behindEscListener + m1 keydown may remain');
    assert.equal(countDocListeners('focusin'), baseFocusin + 1, 'Only m1 focusin may remain');
    tm1.close();

    // 3e. Detached bottom m1(detached) -> m2: closing m2 prunes m1 and restores m2 triggerEl
    const bm1 = dc.openDialog({ title: 'BM1', bodyEl: dc.el('p', null, 'Bottom'), triggerEl: bgFooter });
    const bm2 = dc.openDialog({ title: 'BM2', bodyEl: dc.el('p', null, 'Top'), triggerEl: bgTrigger });
    bm1.backdrop.remove();
    bm2.close();
    assert.equal(ctx.document.activeElement, bgTrigger, 'Closing m2 over detached m1 must restore m2 connected triggerEl');
    assert.equal(countDocListeners('keydown'), baseKeydown + 1);
    assert.equal(countDocListeners('focusin'), baseFocusin);
    ctx.document.removeEventListener('keydown', behindEscListener);

    // 4. R4 — Nested contenteditable="true" excluded; re-enabled inside contenteditable="false" & explicit tabindex="0" included
    const ceNested = dc.el('span', { contenteditable: 'true', id: 'ce-nested' }, 'Nested');
    const ceOuter = dc.el('div', { contenteditable: 'true', id: 'ce-outer' }, ['Outer ', ceNested]);
    const ceDlg1 = dc.openDialog({
      title: 'Nested CE',
      bodyEl: ceOuter,
      triggerEl: bgTrigger,
      initialFocusEl: ceOuter
    });
    const ceClose1 = ceDlg1.dialog.querySelector('[data-dc-action="close-dialog"]');
    const ceTab1 = new ctx.KeyboardEvent('keydown', { key: 'Tab', bubbles: true, cancelable: true });
    ceOuter.dispatchEvent(ceTab1);
    assert.equal(ceTab1.defaultPrevented, true, 'Nested contenteditable="true" must not be last Tab stop; Tab on outer wraps to Sluiten');
    assert.equal(ctx.document.activeElement, ceClose1);
    ceDlg1.close();

    const ceReEnabled = dc.el('span', { contenteditable: 'true', id: 're-ce' }, 'Re-editable');
    const ceExplicitTab0 = dc.el('span', { contenteditable: 'true', tabIndex: 0, id: 'ce-ti0' }, 'Explicit Tab0');
    const ceWrap2 = dc.el('div', { contenteditable: 'true', id: 'ce-o2' }, [
      dc.el('div', { contenteditable: 'false' }, [ceReEnabled]),
      ceExplicitTab0
    ]);
    const ceDlg2 = dc.openDialog({
      title: 'Re-enabled & TabIndex0 CE',
      bodyEl: ceWrap2,
      triggerEl: bgTrigger,
      initialFocusEl: ceWrap2
    });
    const ceClose2 = ceDlg2.dialog.querySelector('[data-dc-action="close-dialog"]');
    // ceWrap2 is NOT last because ceReEnabled and ceExplicitTab0 follow it
    const ce2Mid1 = new ctx.KeyboardEvent('keydown', { key: 'Tab', bubbles: true, cancelable: true });
    ceWrap2.dispatchEvent(ce2Mid1);
    assert.equal(ce2Mid1.defaultPrevented, false);
    ceReEnabled.focus();
    const ce2Mid2 = new ctx.KeyboardEvent('keydown', { key: 'Tab', bubbles: true, cancelable: true });
    ceReEnabled.dispatchEvent(ce2Mid2);
    assert.equal(ce2Mid2.defaultPrevented, false, 'Re-enabled contenteditable inside contenteditable="false" must be a middle focusable');
    ceExplicitTab0.focus();
    const ce2End = new ctx.KeyboardEvent('keydown', { key: 'Tab', bubbles: true, cancelable: true });
    ceExplicitTab0.dispatchEvent(ce2End);
    assert.equal(ce2End.defaultPrevented, true, 'Nested contenteditable with tabindex="0" must be recognized as last focusable');
    assert.equal(ctx.document.activeElement, ceClose2);
    ceDlg2.close();

    // 5. R5 + Minor notes — <div tabindex="0" disabled> focusable, visibility: inherit inline fallback, close() without .contains
    const divDisabledAttr = dc.el('div', { tabIndex: 0, id: 'div-dis-ok' }, 'Non-form disabled');
    divDisabledAttr.setAttribute('disabled', '');
    const fsDisabledTab0 = dc.el('fieldset', { tabIndex: 0, disabled: true, id: 'fs-dis-no' }, 'Disabled fieldset');

    const visHiddenParent = dc.el('div', { id: 'vh-parent' });
    visHiddenParent.style.visibility = 'hidden';
    const visInheritBtn = dc.el('button', { type: 'button', id: 'vis-inherit-no' }, 'Inherit');
    visInheritBtn.style.visibility = 'inherit';
    const visUnsetBtn = dc.el('button', { type: 'button', id: 'vis-unset-no' }, 'Unset');
    visUnsetBtn.style.visibility = 'unset';
    const visRevertBtn = dc.el('button', { type: 'button', id: 'vis-revert-no' }, 'Revert');
    visRevertBtn.style.visibility = 'revert';
    const visVisibleBtn = dc.el('button', { type: 'button', id: 'vis-visible-ok' }, 'Visible');
    visVisibleBtn.style.visibility = 'visible';
    visHiddenParent.appendChild(visVisibleBtn);
    visHiddenParent.appendChild(visInheritBtn);
    visHiddenParent.appendChild(visUnsetBtn);
    visHiddenParent.appendChild(visRevertBtn);

    ctx.getComputedStyle = undefined; // Verify pure inline-style fallback without getComputedStyle
    const r5Dlg = dc.openDialog({
      title: 'R5 & Visibility Fallback',
      bodyEl: dc.el('div', null, [visHiddenParent, divDisabledAttr, fsDisabledTab0]),
      triggerEl: bgTrigger,
      initialFocusEl: visVisibleBtn
    });
    const r5Close = r5Dlg.dialog.querySelector('[data-dc-action="close-dialog"]');
    // Expected focusables: [r5Close, visVisibleBtn, divDisabledAttr] (visInherit/Unset/Revert and fsDisabledTab0 excluded)
    const r5Mid = new ctx.KeyboardEvent('keydown', { key: 'Tab', bubbles: true, cancelable: true });
    visVisibleBtn.dispatchEvent(r5Mid);
    assert.equal(r5Mid.defaultPrevented, false, 'visVisibleBtn inside visibility:hidden parent must remain a middle focusable');
    divDisabledAttr.focus();
    const r5End = new ctx.KeyboardEvent('keydown', { key: 'Tab', bubbles: true, cancelable: true });
    divDisabledAttr.dispatchEvent(r5End);
    assert.equal(r5End.defaultPrevented, true, '<div tabindex="0" disabled> must remain last focusable while <fieldset disabled> is excluded');
    assert.equal(ctx.document.activeElement, r5Close);

    // close() on minimal mock where nextTop.dialog.contains is missing
    const origContains = r5Dlg.dialog.contains;
    r5Dlg.dialog.contains = undefined;
    const childMin = dc.openDialog({ title: 'Child No Contains', bodyEl: dc.el('p', null, 'Min'), triggerEl: divDisabledAttr });
    childMin.close();
    assert.equal(ctx.document.activeElement, divDisabledAttr, 'close() must walk parentNode when nextTop.dialog.contains is absent');
    r5Dlg.dialog.contains = origContains;
    r5Dlg.close();

    assert.equal(bgHits, 0);
    assert.equal(countDocListeners('keydown'), baseKeydown);
    assert.equal(countDocListeners('focusin'), baseFocusin);
  });
});

// ============================================================================
// Suite 4: GameShell & Engine Registry (shared/js/game-shell.js)
// ============================================================================

describe('Suite 4: GameShell & Engine Registry (shared/js/game-shell.js)', () => {
  it('registers, retrieves, lists engines and rejects invalid arguments', () => {
    const ctx = createSandbox();
    const dc = loadM1bScripts(ctx, ['shared/js/digcomp-data.js', 'shared/js/core.js', 'shared/js/game-shell.js']);
    const fn = () => ({ reset() {}, getState() { return {}; } });
    dc.Engines.register('M01', fn);
    assert.equal(dc.Engines.has('m01'), true);
    assert.equal(dc.Engines.get('m01'), fn);
    assert.deepEqual(Array.from(dc.Engines.list()), ['m01']);
    assert.throws(() => dc.Engines.register('', fn), { name: 'TypeError' });
    assert.throws(() => dc.Engines.register('m02', 'not-a-fn'), { name: 'TypeError' });
  });

  it('mounts 3-stage HUD with muted audio, hints, undo, reset, fullscreen, and 0->3 star progression', () => {
    const ctx = createSandbox();
    const dc = loadM1bScripts(ctx, ['shared/js/digcomp-data.js', 'shared/js/core.js', 'shared/js/game-shell.js']);

    let resetCount = 0;
    let undone = 0;
    let lastApi = null;

    dc.Engines.register('test-sim', (stageHost, stageCfg, api) => {
      lastApi = api;
      const btn = api.el('button', {
        type: 'button',
        'data-test-act': 'true',
        onClick: () => {
          api.pushUndo(() => { undone += 1; });
          api.setProgress(1, 2);
          api.setFeedback('info', '<script>x</script>', 'Veilig');
        }
      }, 'Actie');
      stageHost.appendChild(btn);
      return {
        reset() {
          resetCount += 1;
        },
        getState() {
          return { stage: stageCfg.title };
        }
      };
    });

    const host = ctx.document.createElement('div');
    ctx.document.body.appendChild(host);

    const stageEvents = [];
    const completeEvents = [];
    const handle = dc.GameShell.mount(
      host,
      {
        engine: 'test-sim',
        title: 'Test Simulatie',
        stages: [
          { title: 'Basis', hints: ['Hint voor basis'] },
          { title: 'Kernmissie', hints: ['Hint voor kernmissie'] },
          { title: 'Verdieping', hints: ['Hint voor verdieping'] }
        ]
      },
      {
        lessonId: 'n2-p1-w1',
        level: 2,
        onStageComplete: (e) => stageEvents.push(e),
        onComplete: (e) => completeEvents.push(e)
      }
    );

    const audioBtn = host.querySelector('[data-dc-action="toggle-audio"]');
    assert.equal(audioBtn.getAttribute('aria-pressed'), 'false');
    audioBtn.click();
    assert.equal(audioBtn.getAttribute('aria-pressed'), 'true');
    audioBtn.click();
    assert.equal(audioBtn.getAttribute('aria-pressed'), 'false');

    // Action + XSS feedback + Undo
    host.querySelector('[data-test-act="true"]').click();
    const fb = host.querySelector('[data-dc-feedback]');
    assert.equal(fb.getAttribute('data-type'), 'info');
    assert.ok(fb.textContent.includes('<script>x</script>'));
    assert.equal(fb.querySelectorAll('script').length, 0);
    assert.equal(ctx.__unsafeInnerHTMLWrites.length, 0);

    const undoBtn = host.querySelector('[data-dc-action="undo"]');
    assert.equal(undoBtn.disabled, false);
    undoBtn.click();
    assert.equal(undone, 1);

    // Hint & Reset & Fullscreen
    host.querySelector('[data-dc-action="hint"]').click();
    const hintBox = host.querySelector('.dc-hint-box');
    assert.equal(hintBox.hidden, false);
    assert.ok(hintBox.textContent.includes('Hint voor basis'));

    host.querySelector('[data-dc-action="reset-stage"]').click();
    assert.equal(resetCount, 1);

    const fsBtn = host.querySelector('[data-dc-action="fullscreen"]');
    fsBtn.click();
    assert.equal(host.classList.contains('dc-game-shell--fullscreen'), true);
    ctx.document.dispatchEvent(new ctx.KeyboardEvent('keydown', { key: 'Escape' }));
    assert.equal(host.classList.contains('dc-game-shell--fullscreen'), false);

    // 3-Stage progression: 0 -> 1 -> 2 -> 3 stars
    assert.equal(handle.getState().stars, 0);
    lastApi.completeStage({ score: 25, maxScore: 25, summary: 'Ronde 1 klaar' });
    assert.equal(handle.getState().stars, 1);
    assert.equal(completeEvents.length, 0);

    handle.goToStage(2);
    lastApi.completeStage({ score: 35, maxScore: 35, summary: 'Ronde 2 klaar' });
    assert.equal(handle.getState().stars, 2);
    assert.equal(completeEvents.length, 1);

    handle.goToStage(3);
    lastApi.completeStage({ score: 40, maxScore: 40, summary: 'Ronde 3 klaar' });
    assert.equal(handle.getState().stars, 3);
    assert.equal(stageEvents.length, 3);
    assert.equal(completeEvents.length, 2);
    assert.deepEqual(Array.from(handle.getState().completedStages), [1, 2, 3]);
    assert.equal(host.querySelector('[data-dc-stars]').getAttribute('data-dc-star-count'), '3');

    handle.destroy();
  });

  it('supports Click-to-Place and Keyboard parity in createTransferController()', () => {
    const ctx = createSandbox();
    const dc = loadM1bScripts(ctx, ['shared/js/core.js', 'shared/js/game-shell.js']);

    const placements = [];
    const ctrl = dc.GameShell.createTransferController({
      onPlace: (itemId, zoneId) => placements.push({ itemId, zoneId })
    });

    const item1 = dc.el('div', null, 'Bestand A');
    const item2 = dc.el('div', null, 'Bestand B');
    const zone1 = dc.el('div', null, 'Map Facturen');
    ctx.document.body.appendChild(item1);
    ctx.document.body.appendChild(item2);
    ctx.document.body.appendChild(zone1);

    ctrl.registerItem(item1, 'file-a', 'Bestand A');
    ctrl.registerItem(item2, 'file-b', 'Bestand B');
    ctrl.registerZone(zone1, 'zone-inv', 'Map Facturen');

    // Click-to-place
    item1.click();
    assert.equal(item1.classList.contains('dc-selected'), true);
    assert.equal(zone1.classList.contains('dc-dropzone--active'), true);
    zone1.click();
    assert.deepEqual(placements, [{ itemId: 'file-a', zoneId: 'zone-inv' }]);
    assert.equal(item1.classList.contains('dc-selected'), false);
    assert.equal(zone1.classList.contains('dc-dropzone--active'), false);

    // Keyboard select -> Escape cancel -> Enter select -> Enter place
    item2.dispatchEvent(new ctx.KeyboardEvent('keydown', { key: 'Enter' }));
    assert.equal(item2.classList.contains('dc-selected'), true);
    item2.dispatchEvent(new ctx.KeyboardEvent('keydown', { key: 'Escape' }));
    assert.equal(item2.classList.contains('dc-selected'), false);

    item2.dispatchEvent(new ctx.KeyboardEvent('keydown', { key: ' ' }));
    zone1.dispatchEvent(new ctx.KeyboardEvent('keydown', { key: 'Enter' }));
    assert.equal(placements.length, 2);
    assert.deepEqual(placements[1], { itemId: 'file-b', zoneId: 'zone-inv' });

    ctrl.destroy();
  });

  it('renders a graceful Dutch fallback when an engine is unregistered', () => {
    const ctx = createSandbox();
    const dc = loadM1bScripts(ctx, ['shared/js/core.js', 'shared/js/game-shell.js']);
    const host = ctx.document.createElement('div');
    ctx.document.body.appendChild(host);
    assert.doesNotThrow(() => {
      dc.GameShell.mount(host, { engine: 'm99-unknown', title: 'Onbekend', stages: [{}, {}, {}] });
    });
    assert.ok(host.querySelector('.dc-game-stage').textContent.includes('m99-unknown'));
  });

  it('fixes drag-then-click suppressNextClick leak and isolates Escape in Fullscreen for transfer items and modals', async () => {
    const ctx = createSandbox();
    const dc = loadM1bScripts(ctx, ['shared/js/digcomp-data.js', 'shared/js/core.js', 'shared/js/game-shell.js']);

    let transferCtrl = null;
    const placements = [];
    let item1El = null;
    let zone1El = null;

    let rejectNextPlace = false;
    dc.Engines.register('transfer-test', (stageHost, _cfg, api) => {
      transferCtrl = api.createTransferController({
        onPlace: (itemId, zoneId) => {
          placements.push(`${itemId}->${zoneId}`);
          return !rejectNextPlace;
        }
      });
      item1El = api.el('button', { type: 'button' }, 'Kaart 1');
      zone1El = api.el('div', { 'aria-label': 'Doel 1' }, 'Doel 1');
      stageHost.appendChild(item1El);
      stageHost.appendChild(zone1El);
      transferCtrl.registerItem(item1El, 'card-1', 'Kaart 1');
      transferCtrl.registerZone(zone1El, 'zone-1', 'Doel 1');
      return { reset() {}, getState() { return {}; } };
    });

    const host = ctx.document.createElement('div');
    ctx.document.body.appendChild(host);
    const handle = dc.GameShell.mount(
      host,
      { engine: 'transfer-test', title: 'Drag Test', stages: [{}, {}, {}] },
      { lessonId: 'n2-p1-w1', level: 2 }
    );

    // 1. Pointer drag >8px onto dropzone: 1st real click works immediately
    ctx.document.elementFromPoint = () => zone1El;
    item1El.dispatchEvent(new ctx.PointerEvent('pointerdown', { clientX: 10, clientY: 10, button: 0 }));
    ctx.document.dispatchEvent(new ctx.PointerEvent('pointermove', { clientX: 40, clientY: 10 }));
    zone1El.dispatchEvent(new ctx.PointerEvent('pointerup', { clientX: 40, clientY: 10, bubbles: true }));
    assert.deepEqual(placements, ['card-1->zone-1']);
    assert.equal(item1El.classList.contains('dc-selected'), false);

    item1El.click();
    assert.equal(item1El.classList.contains('dc-selected'), true, '1st real click after drag->zone must select immediately');
    item1El.click(); // deselect
    assert.equal(item1El.classList.contains('dc-selected'), false);

    // 1b. Pointer drag >8px onto rejected dropzone (onPlace returns false): stays selected, 1st click deselects
    rejectNextPlace = true;
    ctx.document.elementFromPoint = () => zone1El;
    item1El.dispatchEvent(new ctx.PointerEvent('pointerdown', { clientX: 10, clientY: 10, button: 0 }));
    ctx.document.dispatchEvent(new ctx.PointerEvent('pointermove', { clientX: 40, clientY: 10 }));
    zone1El.dispatchEvent(new ctx.PointerEvent('pointerup', { clientX: 40, clientY: 10, bubbles: true }));
    assert.equal(item1El.classList.contains('dc-selected'), true);
    item1El.click();
    assert.equal(item1El.classList.contains('dc-selected'), false, '1st real click after rejected drag must deselect immediately');
    rejectNextPlace = false;

    // 2. Pointer drag >8px onto empty space: item remains selected, 1st real click immediately deselects
    ctx.document.elementFromPoint = () => ctx.document.body;
    item1El.dispatchEvent(new ctx.PointerEvent('pointerdown', { clientX: 10, clientY: 10, button: 0 }));
    ctx.document.dispatchEvent(new ctx.PointerEvent('pointermove', { clientX: 50, clientY: 10 }));
    ctx.document.body.dispatchEvent(new ctx.PointerEvent('pointerup', { clientX: 50, clientY: 10, bubbles: true }));
    assert.equal(item1El.classList.contains('dc-selected'), true);
    item1El.click();
    assert.equal(item1El.classList.contains('dc-selected'), false, '1st real click after drag->empty must deselect immediately');

    // 2b. Intra-element drag suppresses immediate trailing synthetic click, then clears via macrotask
    item1El.dispatchEvent(new ctx.PointerEvent('pointerdown', { clientX: 10, clientY: 10, button: 0 }));
    ctx.document.dispatchEvent(new ctx.PointerEvent('pointermove', { clientX: 25, clientY: 10 }));
    item1El.dispatchEvent(new ctx.PointerEvent('pointerup', { clientX: 25, clientY: 10, bubbles: true }));
    assert.equal(item1El.classList.contains('dc-selected'), true);
    item1El.click(); // immediate synthetic trailing click suppressed so drag-select stays active
    assert.equal(item1El.classList.contains('dc-selected'), true);
    await new Promise((resolve) => setTimeout(resolve, 0));
    item1El.click(); // real user click deselects cleanly
    assert.equal(item1El.classList.contains('dc-selected'), false);

    // 3. Escape on selected transfer item inside Fullscreen clears selection ONLY (stays in Fullscreen)
    const fsBtn = host.querySelector('[data-dc-action="fullscreen"]');
    fsBtn.click();
    assert.equal(host.classList.contains('dc-game-shell--fullscreen'), true);
    item1El.click();
    assert.equal(item1El.classList.contains('dc-selected'), true);
    item1El.dispatchEvent(new ctx.KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    assert.equal(item1El.classList.contains('dc-selected'), false);
    assert.equal(host.classList.contains('dc-game-shell--fullscreen'), true, 'Escape clearing selection must NOT exit Fullscreen');

    // 4. Escape on open modal dialog inside Fullscreen closes modal ONLY (stays in Fullscreen)
    const modalBtn = dc.el('button', { type: 'button' }, 'Ok');
    dc.openDialog({ title: 'Modal in FS', bodyEl: modalBtn, initialFocusEl: modalBtn });
    assert.ok(ctx.document.querySelector('.dc-modal-backdrop'));
    modalBtn.dispatchEvent(new ctx.KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    assert.equal(ctx.document.querySelector('.dc-modal-backdrop'), null);
    assert.equal(host.classList.contains('dc-game-shell--fullscreen'), true, 'Escape closing modal must NOT exit Fullscreen');

    // 5. Pressing Escape now (no selection, no modal) exits Fullscreen cleanly
    item1El.dispatchEvent(new ctx.KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    assert.equal(host.classList.contains('dc-game-shell--fullscreen'), false);

    handle.destroy();
  });

  it('guards stale stage API closures, completeStage idempotence, finite scores, throwing engines, Stage 3 go-reflection fullscreen exit, destroy fullscreen exit, remount auto-destroy, and resetStage transfer cleanup', () => {
    const ctx = createSandbox();
    const dc = loadM1bScripts(ctx, ['shared/js/digcomp-data.js', 'shared/js/core.js', 'shared/js/game-shell.js']);

    // 1. Stale stage API + duplicate completeStage idempotence + Infinity score normalization + Stage 3 go-reflection FS exit
    const stageApis = {};
    let stageCompleteCalls = 0;
    let lessonCompleteCalls = 0;
    dc.Engines.register('epoch-engine', (_host, stageCfg, api) => {
      stageApis[stageCfg.id] = api;
      return { reset() {}, getState() { return {}; } };
    });

    const host = ctx.document.createElement('div');
    const reflPhase = ctx.document.createElement('section');
    reflPhase.setAttribute('data-dc-phase', 'reflection');
    ctx.document.body.appendChild(host);
    ctx.document.body.appendChild(reflPhase);

    const handle = dc.GameShell.mount(
      host,
      {
        engine: 'epoch-engine',
        title: 'Epoch Test',
        stages: [{ id: 's1' }, { id: 's2' }, { id: 's3' }]
      },
      {
        lessonId: 'n2-p1-w2',
        level: 2,
        onStageComplete: () => { stageCompleteCalls += 1; },
        onComplete: () => { lessonCompleteCalls += 1; }
      }
    );

    // Double completeStage on Stage 1 fires ONCE
    stageApis.s1.completeStage({ score: 25, maxScore: 25 });
    stageApis.s1.completeStage({ score: 25, maxScore: 25 });
    assert.equal(stageCompleteCalls, 1);
    assert.equal(lessonCompleteCalls, 0);

    // Move to Stage 2; late stale Stage 1 api calls MUST be ignored
    handle.goToStage(2);
    stageApis.s1.completeStage({ score: 99, maxScore: 99 });
    stageApis.s1.setFeedback('error', 'STALE');
    stageApis.s1.setProgress(5, 5);
    stageApis.s1.announce('STALE_ANNOUNCE');
    assert.equal(handle.getState().stars, 1);
    assert.deepEqual(Array.from(handle.getState().completedStages), [1]);
    assert.equal(stageCompleteCalls, 1);
    assert.equal(lessonCompleteCalls, 0);
    assert.ok(!host.querySelector('[data-dc-feedback]').textContent.includes('STALE'));
    const livePolite = ctx.document.querySelector('[data-dc-live-region="polite"]');
    assert.ok(!livePolite || !livePolite.textContent.includes('STALE_ANNOUNCE'));

    // Infinity score normalizes to 0 consistently in HUD and Store; double completeStage fires onComplete ONCE
    stageApis.s2.completeStage({ score: Infinity, maxScore: Infinity });
    stageApis.s2.completeStage({ score: 50, maxScore: 50 });
    assert.equal(lessonCompleteCalls, 1);
    assert.equal(handle.getState().score, 25); // 25 from Stage 1 + 0 from Stage 2
    assert.equal(Number.isFinite(handle.getState().score), true);
    assert.equal(Number.isFinite(handle.getState().maxScore), true);
    assert.equal(dc.Store.getLessonProgress('n2-p1-w2').bestScore, 25);

    // Resetting Stage 2 allows completing it again once
    handle.resetStage();
    stageApis.s2.completeStage({ score: 30, maxScore: 30 });
    assert.equal(lessonCompleteCalls, 2);
    assert.equal(handle.getState().score, 55);

    // Stage 3 in Fullscreen -> clicking go-reflection exits Fullscreen first
    handle.goToStage(3);
    host.querySelector('[data-dc-action="fullscreen"]').click();
    assert.equal(host.classList.contains('dc-game-shell--fullscreen'), true);
    assert.equal(ctx.document.fullscreenElement, host);
    stageApis.s3.completeStage({ score: 45, maxScore: 45 });
    host.querySelector('[data-dc-action="go-reflection"]').click();
    assert.equal(host.classList.contains('dc-game-shell--fullscreen'), false);
    assert.equal(ctx.document.fullscreenElement, null);

    // destroy() exits native fullscreen even while containerEl stays in DOM
    host.querySelector('[data-dc-action="fullscreen"]').click();
    assert.equal(ctx.document.fullscreenElement, host);
    handle.destroy();
    assert.equal(ctx.document.fullscreenElement, null);
    assert.equal(host.classList.contains('dc-game-shell--fullscreen'), false);

    // 2. Throwing factoryFn(), reset(), and undo() NEVER throw uncaught exceptions
    dc.Engines.register('throw-factory', () => {
      throw new Error('factory boom');
    });
    assert.doesNotThrow(() => {
      dc.GameShell.mount(host, { engine: 'throw-factory', title: 'Crash', stages: [{}, {}, {}] });
    });
    assert.equal(host.querySelector('[data-dc-feedback]').getAttribute('data-type'), 'error');

    dc.Engines.register('throw-ops', () => ({
      reset() { throw new Error('reset boom'); },
      undo() { throw new Error('undo boom'); },
      getState() { return {}; }
    }));
    const opsHandle = dc.GameShell.mount(host, { engine: 'throw-ops', title: 'Ops', stages: [{}, {}, {}] });
    assert.doesNotThrow(() => {
      host.querySelector('[data-dc-action="undo"]').click();
      host.querySelector('[data-dc-action="reset-stage"]').click();
    });
    assert.equal(host.querySelector('[data-dc-feedback]').getAttribute('data-type'), 'warning');
    opsHandle.destroy();

    // 3. Remount on same container auto-destroys prior engine
    let destroy1Calls = 0;
    dc.Engines.register('remount-1', () => ({
      reset() {},
      destroy() { destroy1Calls += 1; },
      getState() { return {}; }
    }));
    dc.Engines.register('remount-2', () => ({
      reset() {},
      getState() { return {}; }
    }));
    dc.GameShell.mount(host, { engine: 'remount-1', title: 'First', stages: [{}, {}, {}] });
    assert.equal(destroy1Calls, 0);
    const secondHandle = dc.GameShell.mount(host, { engine: 'remount-2', title: 'Second', stages: [{}, {}, {}] });
    assert.equal(destroy1Calls, 1);
    secondHandle.destroy();

    // 3b. Remount auto-destroy also works with WeakMap unavailable (fallback array registry)
    const ctxNoWM = createSandbox();
    ctxNoWM.WeakMap = undefined;
    const dcNoWM = loadM1bScripts(ctxNoWM, ['shared/js/digcomp-data.js', 'shared/js/core.js', 'shared/js/game-shell.js']);
    let fbDestroyCalls = 0;
    dcNoWM.Engines.register('fb-1', () => ({ reset() {}, destroy() { fbDestroyCalls += 1; }, getState() { return {}; } }));
    dcNoWM.Engines.register('fb-2', () => ({ reset() {}, getState() { return {}; } }));
    const fbHost = ctxNoWM.document.createElement('div');
    ctxNoWM.document.body.appendChild(fbHost);
    dcNoWM.GameShell.mount(fbHost, { engine: 'fb-1', title: 'FB1', stages: [{}, {}, {}] });
    const fbH2 = dcNoWM.GameShell.mount(fbHost, { engine: 'fb-2', title: 'FB2', stages: [{}, {}, {}] });
    assert.equal(fbDestroyCalls, 1);
    fbH2.destroy();

    // 4. resetStage() clears in-place selection AND prunes disconnected transfer controllers
    let inPlaceItem = null;
    let inPlaceZone = null;
    dc.Engines.register('inplace-reset', (stageHost, _cfg, api) => {
      const ctrl = api.createTransferController({ onPlace: () => true });
      inPlaceItem = api.el('button', { type: 'button' }, 'Item');
      inPlaceZone = api.el('div', null, 'Zone');
      stageHost.appendChild(inPlaceItem);
      stageHost.appendChild(inPlaceZone);
      ctrl.registerItem(inPlaceItem, 'i1', 'Item');
      ctrl.registerZone(inPlaceZone, 'z1', 'Zone');
      return { reset() {}, getState() { return {}; } };
    });
    const ipHandle = dc.GameShell.mount(host, { engine: 'inplace-reset', title: 'InPlace', stages: [{}, {}, {}] });
    inPlaceItem.click();
    assert.equal(inPlaceItem.classList.contains('dc-selected'), true);
    assert.equal(inPlaceZone.classList.contains('dc-dropzone--active'), true);
    ipHandle.resetStage();
    assert.equal(inPlaceItem.classList.contains('dc-selected'), false);
    assert.equal(inPlaceZone.classList.contains('dc-dropzone--active'), false);
    ipHandle.destroy();

    dc.Engines.register('rebuild-reset', (stageHost, _cfg, api) => {
      function build() {
        dc.clearNode(stageHost);
        const ctrl = api.createTransferController({ onPlace: () => true });
        const it = api.el('button', { type: 'button' }, 'RebuildItem');
        const zn = api.el('div', null, 'RebuildZone');
        stageHost.appendChild(it);
        stageHost.appendChild(zn);
        ctrl.registerItem(it, 'ri', 'RebuildItem');
        ctrl.registerZone(zn, 'rz', 'RebuildZone');
      }
      build();
      return { reset: build, getState() { return {}; } };
    });
    const rbHandle = dc.GameShell.mount(host, { engine: 'rebuild-reset', title: 'Rebuild', stages: [{}, {}, {}] });
    const countDocPointerListeners = () => (ctx.document._listeners.get('pointermove') || []).length;
    assert.equal(countDocPointerListeners(), 1);
    for (let r = 0; r < 5; r += 1) {
      rbHandle.resetStage();
    }
    assert.equal(countDocPointerListeners(), 1, 'Disconnected transfer controllers must be pruned on resetStage()');
    rbHandle.destroy();
    assert.equal(countDocPointerListeners(), 0);
  });

  it('enforces Iteration 3 GameShell hardening: async exitFullscreen deferred go-reflection scroll, compact HUD, touchAction, nested items, throwing transfer callbacks, partial-rebuild pruning, and monotonic maxScore sync', async () => {
    const ctx = createSandbox();
    const dc = loadM1bScripts(ctx, ['shared/js/digcomp-data.js', 'shared/js/core.js', 'shared/js/game-shell.js']);

    // 1. Async native exitFullscreen() defers go-reflection scrollIntoView until exit settles; CSS fallback scrolls synchronously
    const stageApis = {};
    dc.Engines.register('fs-scroll-engine', (_host, stageCfg, api) => {
      stageApis[stageCfg.id] = api;
      return { reset() {}, getState() { return {}; } };
    });

    const host = ctx.document.createElement('div');
    const reflPhase = ctx.document.createElement('section');
    reflPhase.setAttribute('data-dc-phase', 'reflection');
    let scrollCalls = 0;
    reflPhase.scrollIntoView = () => { scrollCalls += 1; };
    ctx.document.body.appendChild(host);
    ctx.document.body.appendChild(reflPhase);

    let resolveExitFs = null;
    ctx.document.exitFullscreen = () => new Promise((resolve) => {
      resolveExitFs = () => {
        ctx.document.fullscreenElement = null;
        resolve();
      };
    });

    const fsHandle = dc.GameShell.mount(
      host,
      {
        engine: 'fs-scroll-engine',
        title: 'Integrale Security-, Privacy-, Welzijns- & Green-IT Audit',
        stages: [{ id: 's1' }, { id: 's2' }, { id: 's3' }]
      },
      { lessonId: 'n4-p4-w5', level: 4 }
    );

    // 2. Compact HUD invariants: no inline maxWidth override on .dc-stage-bar; concise scoreEl + accessible aria-label
    const stageBar = host.querySelector('.dc-stage-bar');
    assert.equal(stageBar.style.maxWidth, undefined, '.dc-stage-bar must not override @media (max-width: 768px) with inline maxWidth');
    assert.ok(stageBar.textContent.includes('Ronde 1: Basis'));
    assert.ok(stageBar.textContent.includes('Ronde 2: Kernmissie'));
    assert.ok(stageBar.textContent.includes('Ronde 3: Verdieping'));

    // 3. Monotonic maxScore sync between GameShell.getState() and Store on higher-score replay with smaller maxScore
    stageApis.s1.completeStage({ score: 80, maxScore: 100 });
    fsHandle.goToStage(2);
    stageApis.s2.setProgress(3, 5);
    const scoreBadge = host.querySelector('[data-dc-score]');
    assert.equal(scoreBadge.textContent, 'Score: 80/100 · 3/5');
    assert.ok(scoreBadge.getAttribute('aria-label').includes('3 van 5 stappen'));
    stageApis.s2.completeStage({ score: 70, maxScore: 100 });
    fsHandle.resetStage();
    stageApis.s2.completeStage({ score: 85, maxScore: 85 });
    assert.equal(fsHandle.getState().score, 165);
    assert.equal(fsHandle.getState().maxScore, 200);
    assert.equal(dc.Store.getLessonProgress('n4-p4-w5').bestScore, 165);
    assert.equal(dc.Store.getLessonProgress('n4-p4-w5').maxScore, 200);

    // Native fullscreen deferred scroll on Stage 3 go-reflection
    fsHandle.goToStage(3);
    host.querySelector('[data-dc-action="fullscreen"]').click();
    assert.equal(ctx.document.fullscreenElement, host);
    stageApis.s3.completeStage({ score: 50, maxScore: 50 });
    scrollCalls = 0;
    host.querySelector('[data-dc-action="go-reflection"]').click();
    assert.equal(scrollCalls, 0, 'scrollIntoView must wait until async exitFullscreen() settles');
    assert.equal(typeof resolveExitFs, 'function');
    resolveExitFs();
    await new Promise((r) => setTimeout(r, 30));
    assert.equal(scrollCalls, 1, 'scrollIntoView must run after exitFullscreen() settles + rAF');
    assert.equal(ctx.document.fullscreenElement, null);

    // CSS-fallback fullscreen scrolls synchronously
    host.requestFullscreen = undefined;
    fsHandle.resetStage();
    host.querySelector('[data-dc-action="fullscreen"]').click();
    assert.equal(ctx.document.fullscreenElement, null);
    assert.equal(host.classList.contains('dc-game-shell--fullscreen'), true);
    stageApis.s3.completeStage({ score: 50, maxScore: 50 });
    scrollCalls = 0;
    host.querySelector('[data-dc-action="go-reflection"]').click();
    assert.equal(scrollCalls, 1, 'CSS-fallback fullscreen must scroll synchronously');
    fsHandle.destroy();

    // 4. TransferController touchAction='none' + restore on destroy & minimal-mock safety
    const taCtrl = dc.GameShell.createTransferController({ onPlace: () => true });
    const taItem1 = dc.el('button', { type: 'button' }, 'T1');
    taItem1.style.touchAction = 'pan-y';
    const taItem2 = dc.el('button', { type: 'button' }, 'T2');
    ctx.document.body.appendChild(taItem1);
    ctx.document.body.appendChild(taItem2);
    taCtrl.registerItem(taItem1, 't1', 'T1');
    taCtrl.registerItem(taItem2, 't2', 'T2');
    assert.equal(taItem1.style.touchAction, 'none');
    assert.equal(taItem2.style.touchAction, 'none');
    taCtrl.destroy();
    assert.equal(taItem1.style.touchAction, 'pan-y');
    assert.equal(taItem2.style.touchAction, '');

    // 5. TransferController item nested inside .dc-dropzone: click/Enter/Space/Arrow* stop propagation
    const nestedPlacements = [];
    const nestedCtrl = dc.GameShell.createTransferController({
      onPlace: (i, z) => { nestedPlacements.push(`${i}->${z}`); return true; }
    });
    const outItem = dc.el('button', { id: 'out-it', type: 'button' }, 'Out');
    const zoneA = dc.el('div', { id: 'zone-a' }, 'Zone A');
    const zoneB = dc.el('div', { id: 'zone-b' }, 'Zone B');
    const nestedItem = dc.el('button', { id: 'nested-it', type: 'button' }, 'Nested');
    zoneB.appendChild(nestedItem);
    ctx.document.body.appendChild(outItem);
    ctx.document.body.appendChild(zoneA);
    ctx.document.body.appendChild(zoneB);
    nestedCtrl.registerItem(outItem, 'out', 'Out');
    nestedCtrl.registerItem(nestedItem, 'nested', 'Nested');
    nestedCtrl.registerZone(zoneA, 'za', 'Zone A');
    nestedCtrl.registerZone(zoneB, 'zb', 'Zone B');

    nestedItem.click();
    assert.equal(nestedItem.classList.contains('dc-selected'), true);
    assert.deepEqual(nestedPlacements, []);
    nestedItem.click(); // deselect
    assert.equal(nestedItem.classList.contains('dc-selected'), false);

    nestedItem.focus();
    nestedItem.dispatchEvent(new ctx.KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    assert.equal(nestedItem.classList.contains('dc-selected'), true);
    assert.deepEqual(nestedPlacements, []);
    nestedItem.dispatchEvent(new ctx.KeyboardEvent('keydown', { key: ' ', bubbles: true }));
    assert.equal(nestedItem.classList.contains('dc-selected'), false);
    assert.deepEqual(nestedPlacements, []);

    nestedItem.focus();
    nestedItem.dispatchEvent(new ctx.KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }));
    assert.equal(ctx.document.activeElement, outItem, 'ArrowDown on nested item must focus sibling item, not sibling dropzone');
    nestedCtrl.destroy();

    // 6. Throwing transfer callbacks (onSelect, onClear, onPlace) contained with zero leaked listeners & full destroy
    const countDocPtr = () =>
      (ctx.document._listeners.get('pointermove') || []).length +
      (ctx.document._listeners.get('pointerup') || []).length +
      (ctx.document._listeners.get('pointercancel') || []).length;

    let boomEngineDestroyed = false;
    dc.Engines.register('throw-transfer-cb', (stageHost, _cfg, api) => {
      const c = api.createTransferController({
        onSelect: () => { throw new Error('select boom'); },
        onClear: () => { throw new Error('clear boom'); },
        onPlace: () => { throw new Error('place boom'); }
      });
      const it = api.el('button', { type: 'button', 'data-boom-it': '1' }, 'B');
      const zn = api.el('div', { 'data-boom-zn': '1' }, 'Z');
      stageHost.appendChild(it);
      stageHost.appendChild(zn);
      c.registerItem(it, 'b', 'B');
      c.registerZone(zn, 'z', 'Z');
      return {
        reset() {},
        destroy() { boomEngineDestroyed = true; },
        getState() { return {}; }
      };
    });
    const basePtr = countDocPtr();
    const boomHandle = dc.GameShell.mount(host, { engine: 'throw-transfer-cb', title: 'Boom', stages: [{}, {}, {}] });
    assert.doesNotThrow(() => {
      host.querySelector('[data-boom-it="1"]').click();
      host.querySelector('[data-boom-zn="1"]').click();
      boomHandle.resetStage();
      boomHandle.goToStage(2);
      boomHandle.destroy();
    });
    assert.equal(boomEngineDestroyed, true);
    assert.equal(host.childNodes.length, 0);
    assert.equal(countDocPtr(), basePtr);

    // 7. Partial DOM-rebuild pruning (persistent dropzone, rebuilt items) keeps listener count bounded across resets
    dc.Engines.register('partial-rebuild-engine', (stageHost, _cfg, api) => {
      const itemsWrap = api.el('div');
      const persistZone = api.el('div', null, 'Persist Zone');
      stageHost.appendChild(itemsWrap);
      stageHost.appendChild(persistZone);
      function rebuildItems() {
        dc.clearNode(itemsWrap);
        const c = api.createTransferController({ onPlace: () => true });
        const it = api.el('button', { type: 'button' }, 'Item');
        itemsWrap.appendChild(it);
        c.registerItem(it, 'p1', 'Item');
        c.registerZone(persistZone, 'pz', 'Persist Zone');
      }
      rebuildItems();
      return { reset: rebuildItems, getState() { return {}; } };
    });
    const partHandle = dc.GameShell.mount(host, { engine: 'partial-rebuild-engine', title: 'Partial', stages: [{}, {}, {}] });
    assert.equal(countDocPtr() - basePtr, 3);
    for (let r = 0; r < 5; r += 1) {
      partHandle.resetStage();
    }
    assert.equal(countDocPtr() - basePtr, 3, 'Partial-rebuild controllers with all items detached must be pruned on resetStage()');
    partHandle.destroy();
    assert.equal(countDocPtr(), basePtr);
  });

  it('enforces Iteration 4 GameShell hardening: ref-counted touchAction across partial-zone resets & overlapping controllers, idle clearSelection shared-zone preservation, and post-destroy async go-reflection scroll guard', async () => {
    const ctx = createSandbox();
    const dc = loadM1bScripts(ctx, ['shared/js/digcomp-data.js', 'shared/js/core.js', 'shared/js/game-shell.js']);

    const countDocPtr = () =>
      (ctx.document._listeners.get('pointermove') || []).length +
      (ctx.document._listeners.get('pointerup') || []).length +
      (ctx.document._listeners.get('pointercancel') || []).length;

    // 1. Partial-zone-rebuild engine keeping persistent items across 3 consecutive resetStage() calls:
    //    touchAction stays 'none' on EVERY reset (1, 2, 3) and restores prior '' and 'pan-y' ONLY on final destroy()
    let keptDefault = null;
    let keptCustom = null;
    dc.Engines.register('partial-zones-rebuild', (stageHost, _cfg, api) => {
      keptDefault = api.el('button', { type: 'button', id: 'pz-default' }, 'Kaart A');
      keptCustom = api.el('button', { type: 'button', id: 'pz-custom' }, 'Kaart B');
      keptCustom.style.touchAction = 'pan-y';
      const zonesWrap = api.el('div', { id: 'pz-zones' });
      stageHost.appendChild(keptDefault);
      stageHost.appendChild(keptCustom);
      stageHost.appendChild(zonesWrap);

      function rebuildZones() {
        dc.clearNode(zonesWrap);
        const z = api.el('div', { 'aria-label': 'Doelzone' }, 'Doelzone');
        zonesWrap.appendChild(z);
        const c = api.createTransferController({ onPlace: () => true });
        c.registerItem(keptDefault, 'k1', 'Kaart A');
        c.registerItem(keptCustom, 'k2', 'Kaart B');
        c.registerZone(z, 'z1', 'Doelzone');
      }

      rebuildZones();
      return { reset: rebuildZones, getState() { return {}; } };
    });

    const host = ctx.document.createElement('div');
    ctx.document.body.appendChild(host);
    const basePtr = countDocPtr();
    const pzHandle = dc.GameShell.mount(host, {
      engine: 'partial-zones-rebuild',
      title: 'Partial Zones Touch Test',
      stages: [{}, {}, {}]
    });

    assert.equal(keptDefault.style.touchAction, 'none');
    assert.equal(keptCustom.style.touchAction, 'none');
    assert.equal(countDocPtr() - basePtr, 6);

    for (let r = 1; r <= 3; r += 1) {
      pzHandle.resetStage();
      assert.equal(
        keptDefault.style.touchAction,
        'none',
        `keptDefault.style.touchAction must remain 'none' after partial-zone reset #${r}`
      );
      assert.equal(
        keptCustom.style.touchAction,
        'none',
        `keptCustom.style.touchAction must remain 'none' after partial-zone reset #${r}`
      );
      assert.equal(countDocPtr() - basePtr, 6, `Pruned controller listeners must remain bounded after reset #${r}`);
    }

    pzHandle.destroy();
    assert.equal(keptDefault.style.touchAction, '', 'Default touchAction must restore to empty string after final destroy()');
    assert.equal(keptCustom.style.touchAction, 'pan-y', 'Custom touchAction must restore to pan-y after final destroy()');
    assert.equal(countDocPtr(), basePtr);

    // 2. Overlapping controllers + double-destroy() idempotence + idle clearSelection() shared-dropzone preservation
    const sharedItem = dc.el('button', { type: 'button' }, 'Gedeelde Kaart');
    sharedItem.style.touchAction = 'pan-y';
    const liveOnlyItem = dc.el('button', { type: 'button' }, 'Nieuwe Kaart');
    const sharedZone = dc.el('div', null, 'Gedeelde Zone');
    ctx.document.body.appendChild(sharedItem);
    ctx.document.body.appendChild(liveOnlyItem);
    ctx.document.body.appendChild(sharedZone);

    let clear1Count = 0;
    let clear2Count = 0;
    const ctrl1 = dc.GameShell.createTransferController({
      onPlace: () => true,
      onClear: () => { clear1Count += 1; }
    });
    const ctrl2 = dc.GameShell.createTransferController({
      onPlace: () => true,
      onClear: () => { clear2Count += 1; }
    });

    ctrl1.registerItem(sharedItem, 's1', 'Gedeelde Kaart');
    ctrl1.registerZone(sharedZone, 'sz', 'Gedeelde Zone');
    assert.equal(sharedItem.style.touchAction, 'none');

    ctrl2.registerItem(sharedItem, 's1', 'Gedeelde Kaart');
    ctrl2.registerItem(liveOnlyItem, 's2', 'Nieuwe Kaart');
    ctrl2.registerZone(sharedZone, 'sz', 'Gedeelde Zone');
    assert.equal(sharedItem.style.touchAction, 'none');

    // ctrl2 activates sharedZone via liveOnlyItem while ctrl1 remains idle
    liveOnlyItem.click();
    assert.equal(liveOnlyItem.classList.contains('dc-selected'), true);
    assert.equal(sharedZone.classList.contains('dc-dropzone--active'), true);
    assert.equal(ctrl1.getSelected(), null);

    // Calling idle ctrl1.clearSelection() and ctrl1.destroy() TWICE must NOT strip sharedZone active class or clobber touchAction
    ctrl1.clearSelection();
    assert.equal(sharedZone.classList.contains('dc-dropzone--active'), true);
    assert.equal(clear1Count, 0, 'Idle clearSelection() must not emit spurious onClear');

    ctrl1.destroy();
    ctrl1.destroy(); // double-destroy idempotence must NOT double-decrement refcount
    assert.equal(sharedItem.style.touchAction, 'none', 'Double destroy on ctrl1 must keep touchAction=none while ctrl2 is live');
    assert.equal(sharedZone.classList.contains('dc-dropzone--active'), true, 'Destroying idle ctrl1 must not strip shared dropzone active class');

    // Now destroying live ctrl2 clears selection, strips .dc-dropzone--active, and restores original 'pan-y'
    ctrl2.destroy();
    ctrl2.destroy();
    assert.equal(liveOnlyItem.classList.contains('dc-selected'), false);
    assert.equal(liveOnlyItem.getAttribute('aria-pressed'), 'false');
    assert.equal(sharedZone.classList.contains('dc-dropzone--active'), false);
    assert.equal(clear2Count, 1);
    assert.equal(sharedItem.style.touchAction, 'pan-y');

    // 2b. Real resetStage() pruning path: partial-items engine detaches oldItem, creates ctrl2 on shared persistZone,
    //     and activates persistZone during reset(); pruning idle ctrl1 MUST NOT strip .dc-dropzone--active from persistZone
    let persistZonePrune = null;
    dc.Engines.register('partial-items-autoselect', (stageHost, _cfg, api) => {
      const itemsWrap = api.el('div');
      persistZonePrune = api.el('div', null, 'Persist Zone');
      stageHost.appendChild(itemsWrap);
      stageHost.appendChild(persistZonePrune);
      function build(autoSelect) {
        dc.clearNode(itemsWrap);
        const it = api.el('button', { type: 'button' }, 'New Item');
        itemsWrap.appendChild(it);
        const c = api.createTransferController({ onPlace: () => true });
        c.registerItem(it, 'ni', 'New Item');
        c.registerZone(persistZonePrune, 'pzp', 'Persist Zone');
        if (autoSelect) {
          it.click();
        }
      }
      build(false);
      return { reset: () => build(true), getState() { return {}; } };
    });
    const pruneZoneHandle = dc.GameShell.mount(host, {
      engine: 'partial-items-autoselect',
      title: 'Prune Shared Zone',
      stages: [{}, {}, {}]
    });
    pruneZoneHandle.resetStage();
    assert.equal(
      persistZonePrune.classList.contains('dc-dropzone--active'),
      true,
      'Pruning idle disconnected ctrl1 during resetStage() must not strip .dc-dropzone--active from shared dropzone activated by ctrl2'
    );
    pruneZoneHandle.destroy();
    assert.equal(persistZonePrune.classList.contains('dc-dropzone--active'), false);

    // 2c. Verify no-WeakMap fallback array path for touchAction reference counting
    const ctxNoWM = createSandbox();
    ctxNoWM.WeakMap = undefined;
    const dcNoWM = loadM1bScripts(ctxNoWM, ['shared/js/core.js', 'shared/js/game-shell.js']);
    const fbItem = dcNoWM.el('button', { type: 'button' }, 'FB');
    fbItem.style.touchAction = 'pan-x';
    ctxNoWM.document.body.appendChild(fbItem);
    const fbC1 = dcNoWM.GameShell.createTransferController({ onPlace: () => true });
    const fbC2 = dcNoWM.GameShell.createTransferController({ onPlace: () => true });
    fbC1.registerItem(fbItem, 'f1', 'FB');
    fbC2.registerItem(fbItem, 'f1', 'FB');
    assert.equal(fbItem.style.touchAction, 'none');
    fbC1.destroy();
    fbC1.destroy();
    assert.equal(fbItem.style.touchAction, 'none', 'Array fallback refcount must preserve none while second controller is live');
    fbC2.destroy();
    assert.equal(fbItem.style.touchAction, 'pan-x', 'Array fallback refcount must restore prior touchAction on last destroy');

    // 3. GameShell.destroy() while native document.exitFullscreen() Promise is pending (or during rAF queue)
    //    prevents deferred go-reflection scrollIntoView() from firing
    const ctxFs = createSandbox();
    const dcFs = loadM1bScripts(ctxFs, ['shared/js/digcomp-data.js', 'shared/js/core.js', 'shared/js/game-shell.js']);
    const apisFs = {};
    dcFs.Engines.register('fs-destroy-race', (_h, cfg, api) => {
      apisFs[cfg.id] = api;
      return { reset() {}, getState() { return {}; } };
    });

    const fsHost = ctxFs.document.createElement('div');
    const refl = ctxFs.document.createElement('section');
    refl.setAttribute('data-dc-phase', 'reflection');
    let scrollAfterDestroyCalls = 0;
    refl.scrollIntoView = () => { scrollAfterDestroyCalls += 1; };
    ctxFs.document.body.appendChild(fsHost);
    ctxFs.document.body.appendChild(refl);

    let pendingExitResolve = null;
    ctxFs.document.exitFullscreen = () => new Promise((resolve) => {
      pendingExitResolve = () => {
        ctxFs.document.fullscreenElement = null;
        resolve();
      };
    });

    const raceHandle = dcFs.GameShell.mount(
      fsHost,
      { engine: 'fs-destroy-race', title: 'Destroy Race', stages: [{ id: 's1' }, { id: 's2' }, { id: 's3' }] },
      { lessonId: 'n3-p1-w1', level: 3 }
    );
    raceHandle.goToStage(3);
    fsHost.querySelector('[data-dc-action="fullscreen"]').click();
    assert.equal(ctxFs.document.fullscreenElement, fsHost);
    apisFs.s3.completeStage({ score: 40, maxScore: 40 });
    fsHost.querySelector('[data-dc-action="go-reflection"]').click();
    assert.equal(typeof pendingExitResolve, 'function');

    // Destroy shell BEFORE exitFullscreen() settles (capturing resolver from go-reflection click)
    const resolveGoReflExit = pendingExitResolve;
    raceHandle.destroy();
    resolveGoReflExit();
    if (pendingExitResolve && pendingExitResolve !== resolveGoReflExit) {
      pendingExitResolve();
    }
    await new Promise((r) => setTimeout(r, 40));
    assert.equal(scrollAfterDestroyCalls, 0, 'Deferred go-reflection scrollIntoView() must NOT fire after GameShell.destroy()');

    // 3b. Destroy shell AFTER exitFullscreen() settles while rAF callback is still queued
    const rafQueue = [];
    ctxFs.requestAnimationFrame = (fn) => { rafQueue.push(fn); return rafQueue.length; };
    const raceHandle2 = dcFs.GameShell.mount(
      fsHost,
      { engine: 'fs-destroy-race', title: 'Destroy Race rAF', stages: [{ id: 's1' }, { id: 's2' }, { id: 's3' }] },
      { lessonId: 'n3-p1-w2', level: 3 }
    );
    raceHandle2.goToStage(3);
    fsHost.querySelector('[data-dc-action="fullscreen"]').click();
    apisFs.s3.completeStage({ score: 40, maxScore: 40 });
    pendingExitResolve = null;
    fsHost.querySelector('[data-dc-action="go-reflection"]').click();
    pendingExitResolve();
    await Promise.resolve();
    await Promise.resolve();
    assert.equal(rafQueue.length, 1, 'First rAF should be queued after exitFullscreen resolves');
    raceHandle2.destroy();
    while (rafQueue.length > 0) {
      const fn = rafQueue.shift();
      fn();
    }
    assert.equal(scrollAfterDestroyCalls, 0, 'Queued rAF go-reflection scrollIntoView() must NOT fire after GameShell.destroy()');
  });
});

// ============================================================================
// Suite 5: LessonShell (shared/js/lesson-shell.js)
// ============================================================================

describe('Suite 5: LessonShell (shared/js/lesson-shell.js)', () => {
  it('enforces strict 90-minute timing, 45-50m game bounds, 3 stages, and valid post-errata LOs', () => {
    const ctx = createSandbox();
    const dc = loadM1bScripts(ctx);

    assert.equal(dc.LessonShell.validateLessonData(createSampleLesson()).valid, true);
    assert.equal(dc.LessonShell.validateLesson(createSampleLesson()).ok, true);

    const bad85 = createSampleLesson();
    bad85.phases.reflection.minutes = 10;
    assert.equal(dc.LessonShell.validateLesson(bad85).ok, false);

    const bad95 = createSampleLesson();
    bad95.phases.intro.minutes = 15;
    assert.equal(dc.LessonShell.validateLesson(bad95).ok, false);

    const badGame35 = createSampleLesson();
    badGame35.phases.game.minutes = 35;
    badGame35.phases.intro.minutes = 25;
    assert.equal(dc.LessonShell.validateLesson(badGame35).ok, false);

    const badGame60 = createSampleLesson();
    badGame60.phases.game.minutes = 60;
    badGame60.phases.instruction.minutes = 5;
    assert.equal(dc.LessonShell.validateLesson(badGame60).ok, false);

    const badLo = createSampleLesson({ loIds: ['LO2.5.21'] });
    assert.equal(dc.LessonShell.validateLesson(badLo).ok, false);

    // Empty rubric rejected both standalone AND alongside timeline; empty timeline/solutionKey rejected
    const emptyRubricGuide = createSampleLesson({ teacherGuide: { rubric: {} } });
    assert.equal(dc.LessonShell.validateLessonData(emptyRubricGuide).valid, false);
    const blankRubricGuide = createSampleLesson({ teacherGuide: { rubric: { beginner: '   ' } } });
    assert.equal(dc.LessonShell.validateLessonData(blankRubricGuide).valid, false);
    const timelineWithEmptyRubric = createSampleLesson({
      teacherGuide: {
        timeline: [{ minutes: '0-90', activity: 'Les', teacherRole: 'Coach' }],
        rubric: {}
      }
    });
    assert.equal(dc.LessonShell.validateLessonData(timelineWithEmptyRubric).valid, false);
    const emptyTimelineObj = createSampleLesson({ teacherGuide: { timeline: [{}] } });
    assert.equal(dc.LessonShell.validateLessonData(emptyTimelineObj).valid, false);
    const blankSolutionKey = createSampleLesson({ teacherGuide: { solutionKey: ['   '] } });
    assert.equal(dc.LessonShell.validateLessonData(blankSolutionKey).valid, false);

    // Mismatched id vs level/pillar/week rejected
    const mismatchCoords = createSampleLesson({ id: 'n2-p1-w1', level: 4, pillar: 5, week: 5 });
    assert.equal(dc.LessonShell.validateLessonData(mismatchCoords).valid, false);
    const mismatchN1Week = createSampleLesson({ id: 'n1-w1', level: 1, pillar: 0, pillarAnchor: 1, week: 2 });
    assert.equal(dc.LessonShell.validateLessonData(mismatchN1Week).valid, false);

    // Null or non-object rows in teacherGuide.timeline rejected even alongside valid rows & valid rubric
    const timelineWithNullRow = createSampleLesson({
      teacherGuide: {
        timeline: [{ minutes: '0-10', activity: 'Start', teacherRole: 'Coach' }, null],
        rubric: { beginner: 'B', developing: 'D', proficient: 'P' }
      }
    });
    assert.equal(dc.LessonShell.validateLessonData(timelineWithNullRow).valid, false);
    assert.doesNotThrow(() => {
      const nullRes = dc.LessonShell.init(timelineWithNullRow);
      assert.equal(nullRes, null);
    });
    assert.ok(ctx.document.querySelector('.dc-alert--error'));

    const timelineWithStringRow = createSampleLesson({
      teacherGuide: {
        timeline: [{ minutes: '0-10', activity: 'Start' }, 'invalid-row']
      }
    });
    assert.equal(dc.LessonShell.validateLessonData(timelineWithStringRow).valid, false);

    // Optional list arrays containing null/non-string entries render safely without crashing or rendering "null"
    const noisyArraysLesson = createSampleLesson({
      mboLinks: ['K0022', null, 42],
      phases: Object.assign({}, createSampleLesson().phases, {
        intro: {
          minutes: 10,
          hookTitle: 'Haakje',
          hookScenario: 'Scenario',
          starterQuestions: ['Vraag 1?', null, ''],
          learningGoals: [null, 'Ik kan veilig zoeken.']
        },
        instruction: {
          minutes: 15,
          demoTip: 'Tip',
          cheatSheet: [null, { title: 'Regel', points: ['Punt 1', null, {}] }]
        },
        reflection: {
          minutes: 15,
          prompts: ['Vraag A?', null, 'Vraag C?'],
          plenaryQuestions: [null, 'Klassikaal?']
        }
      }),
      teacherGuide: {
        timeline: [{ minutes: '0-90', activity: 'Les', teacherRole: 'Coach' }],
        preparation: [null, 'Browser open'],
        discussionPrompts: ['Vraag?', null],
        solutionKey: ['Stap 1', null],
        commonMistakes: [null, 'Fout 1'],
        rubric: { beginner: 'B', developing: 'D', proficient: 'P' }
      }
    });
    assert.equal(dc.LessonShell.validateLessonData(noisyArraysLesson).valid, true);
    let noisyHandle = null;
    assert.doesNotThrow(() => {
      noisyHandle = dc.LessonShell.init(noisyArraysLesson);
    });
    assert.ok(noisyHandle);
    assert.ok(!ctx.document.querySelector('[data-dc-phase="reflection"]').textContent.includes('2. null'));
    noisyHandle.destroy();

    // Invalid init() renders visible .dc-alert--error AND wraps footer colophon in .dc-container
    const res = dc.LessonShell.init(bad85);
    assert.equal(res, null);
    assert.ok(ctx.document.querySelector('.dc-alert--error'));
    assert.ok(ctx.document.querySelector('footer > .dc-container > [data-dc-colophon="cc-by-4.0"]'));
  });

  it('defers registerLesson until DOMContentLoaded when readyState is interactive (safe defer order)', () => {
    const ctx = createSandbox({ readyState: 'interactive' });
    const dc = loadM1bScripts(ctx);
    let mounted = false;

    dc.registerLesson(createSampleLesson());
    assert.equal(ctx.document.querySelector('[data-dc-phase="game"]'), null);

    // Engine script registers AFTER lesson-data.js before DOMContentLoaded
    dc.Engines.register('mock-action', (host, cfg, api) => {
      mounted = true;
      host.appendChild(api.el('p', null, 'Engine klaar'));
      return { reset() {}, getState() { return {}; } };
    });

    ctx.document.readyState = 'complete';
    ctx.document.dispatchEvent(new ctx.Event('DOMContentLoaded', { bubbles: false }));
    assert.equal(mounted, true);
    assert.ok(ctx.document.querySelector('[data-dc-phase="game"]'));
  });

  it('renders 4 timed phases, landmarks, Spiekkaart, LO popover (Escape close), Docentmodus inline dialog, XSS-safe reflection, certificate, and week nav', () => {
    const ctx = createSandbox({ speech: 'missing' });
    const dc = loadM1bScripts(ctx);

    let stageApi = null;
    dc.Engines.register('mock-action', (host, cfg, api) => {
      stageApi = api;
      host.appendChild(api.el('button', { type: 'button', 'data-sim-finish': '1' }, 'Voltooi ronde'));
      return { reset() {}, getState() { return {}; } };
    });

    const lesson = createSampleLesson({ id: 'n2-p1-w3', week: 3 });
    const handle = dc.LessonShell.init(lesson);
    assert.ok(handle);

    // Landmarks & 90-min phases
    assert.equal(ctx.document.documentElement.getAttribute('lang'), 'nl');
    assert.ok(ctx.document.querySelector('header'));
    assert.ok(ctx.document.querySelector('nav'));
    assert.ok(ctx.document.querySelector('main'));
    assert.ok(ctx.document.querySelector('footer'));
    assert.ok(ctx.document.querySelector('[data-dc-breadcrumb]'));
    assert.ok(ctx.document.querySelector('[data-dc-spiekkaart]'));

    const phases = ctx.document.querySelectorAll('[data-dc-phase][data-dc-minutes]');
    assert.equal(phases.length, 4);
    const totalMins = phases.reduce((acc, el) => acc + Number(el.getAttribute('data-dc-minutes')), 0);
    assert.equal(totalMins, 90);

    // N2 omits read-aloud
    assert.equal(ctx.document.querySelector('[data-dc-a11y="read-aloud"]'), null);
    ctx.document.querySelector('[data-dc-a11y="high-contrast"]').click();
    assert.equal(ctx.document.documentElement.getAttribute('data-dc-high-contrast'), 'true');

    // LO Popover opens with post-errata LO2.5.14 wording and closes on Escape
    const loChip = ctx.document.querySelector('[data-dc-lo-id="LO2.5.14"]');
    assert.ok(loChip);
    loChip.click();
    const pop = ctx.document.querySelector('.dc-popover');
    assert.ok(pop);
    assert.ok(pop.textContent.includes('respectful'));
    assert.ok(!pop.textContent.includes('respective'));
    ctx.document.dispatchEvent(new ctx.KeyboardEvent('keydown', { key: 'Escape' }));
    assert.equal(ctx.document.querySelector('.dc-popover'), null);

    // Session-only Docentmodus inline dialog (ZERO window.prompt / confirm; no duplicate stacked dialogs)
    const guide = ctx.document.querySelector('[data-dc-teacher-guide]');
    assert.equal(guide.hidden, true);
    const toggleBtn = ctx.document.querySelector('[data-dc-action="toggle-teacher-mode"]');
    toggleBtn.click();
    toggleBtn.click();
    assert.equal(ctx.document.querySelectorAll('.dc-modal-backdrop').length, 1);
    assert.equal(ctx.__dialogCalls.length, 0);

    const codeInput = ctx.document.querySelector('[data-dc-teacher-code]');
    const submitCodeBtn = ctx.document.querySelector('[data-dc-action="submit-teacher-code"]');
    const teacherDialog = ctx.document.querySelector('[role="dialog"][aria-modal="true"]');
    const teacherCloseBtn = teacherDialog.querySelector('[data-dc-action="close-dialog"]');
    const bgHighContrastBtn = ctx.document.querySelector('[data-dc-a11y="high-contrast"]');
    assert.ok(codeInput && submitCodeBtn && teacherCloseBtn && bgHighContrastBtn);
    assert.equal(ctx.document.activeElement, codeInput);

    // Iteration 5: Docentmodus modal traps Tab / Shift+Tab and recaptures escaped background focusin
    submitCodeBtn.focus();
    const docentWrapFwd = new ctx.KeyboardEvent('keydown', { key: 'Tab', bubbles: true, cancelable: true });
    submitCodeBtn.dispatchEvent(docentWrapFwd);
    assert.equal(docentWrapFwd.defaultPrevented, true, 'Docentmodus Tab on Ontgrendelen must wrap to Sluiten');
    assert.equal(ctx.document.activeElement, teacherCloseBtn);

    const docentWrapBack = new ctx.KeyboardEvent('keydown', { key: 'Tab', shiftKey: true, bubbles: true, cancelable: true });
    teacherCloseBtn.dispatchEvent(docentWrapBack);
    assert.equal(docentWrapBack.defaultPrevented, true, 'Docentmodus Shift+Tab on Sluiten must wrap to Ontgrendelen');
    assert.equal(ctx.document.activeElement, submitCodeBtn);

    bgHighContrastBtn.focus();
    assert.equal(ctx.document.activeElement, teacherCloseBtn, 'Background focusin behind open Docentmodus must recapture into modal');

    // Escape closes Docentmodus cleanly and restores focus to toggle-teacher-mode button
    teacherDialog.dispatchEvent(new ctx.KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }));
    assert.equal(ctx.document.querySelectorAll('.dc-modal-backdrop').length, 0);
    assert.equal(ctx.document.activeElement, toggleBtn);

    // Re-open Docentmodus and verify wrong code error + unlock still works
    toggleBtn.click();
    const codeInput2 = ctx.document.querySelector('[data-dc-teacher-code]');
    const submitCodeBtn2 = ctx.document.querySelector('[data-dc-action="submit-teacher-code"]');
    codeInput2.value = 'fout';
    submitCodeBtn2.click();
    assert.equal(guide.hidden, true);
    assert.equal(ctx.document.querySelector('[data-dc-teacher-error]').hidden, false);

    codeInput2.value = 'DOCENT';
    submitCodeBtn2.click();
    assert.equal(guide.hidden, false);
    assert.ok(guide.textContent.includes('Antwoordsleutel'));
    assert.ok(guide.textContent.includes('Formatieve rubric'));

    // Toggle back off
    toggleBtn.click();
    assert.equal(guide.hidden, true);

    // XSS-safe reflection form
    const form = ctx.document.querySelector('[data-dc-reflection-form]');
    ctx.document.querySelector('[data-dc-field="student-name"]').value = 'Ali<script>window.__xss=3</script>';
    ctx.document.querySelector('[data-dc-field="reflection-good"]').value = '<img src=x onerror=window.__xss=1>';
    ctx.document.querySelector('[data-dc-field="reflection-learned"]').value = '<script>window.__xss=2</script>';
    form.dispatchEvent(new ctx.Event('submit', { bubbles: true, cancelable: true }));

    assert.equal(ctx.__xss, undefined);
    assert.equal(ctx.document.querySelectorAll('img').length, 0);
    assert.equal(ctx.document.querySelectorAll('script').length, 0);
    assert.equal(ctx.__unsafeInnerHTMLWrites.length, 0);
    assert.ok(ctx.document.querySelector('[data-dc-certificate]').textContent.includes('<img src=x onerror=window.__xss=1>'));

    // 3-Stage completion -> Lesbewijs verification code + Print
    stageApi.completeStage({ score: 30, maxScore: 30 });
    handle.getGameHandle().goToStage(2);
    stageApi.completeStage({ score: 35, maxScore: 35 });
    handle.getGameHandle().goToStage(3);
    stageApi.completeStage({ score: 35, maxScore: 35 });

    const codeText = ctx.document.querySelector('[data-dc-verification-code]').textContent;
    assert.match(codeText, /^DC3-N2P1W3-[A-F0-9]{4}$/);
    const stored = dc.Store.getLessonProgress('n2-p1-w3');
    assert.equal(codeText, stored.verificationCode);

    ctx.document.querySelector('[data-dc-action="print-certificate"]').click();
    assert.equal(ctx.__getPrintCalls(), 1);

    // Week 3 relative nav has both W2 & W4, zero root-absolute hrefs
    assert.equal(ctx.document.querySelector('[data-dc-nav="prev-week"]').getAttribute('href'), '../week-2/index.html');
    assert.equal(ctx.document.querySelector('[data-dc-nav="next-week"]').getAttribute('href'), '../week-4/index.html');
    for (const a of ctx.document.querySelectorAll('a[href]')) {
      assert.ok(!a.getAttribute('href').startsWith('/'), `Root-absolute href: ${a.getAttribute('href')}`);
    }

    // Colophon present inside footer > .dc-container with CC BY 4.0 and zero EU logos
    assert.ok(ctx.document.querySelector('footer > .dc-container > [data-dc-colophon="cc-by-4.0"]'));
  });

  it('renders Niveau 1 read-aloud gracefully when speechSynthesis is missing, handles week boundaries, and warns on blocked storage', () => {
    const ctx = createSandbox({ speech: 'missing', storageMode: 'throw-getter' });
    const dc = loadM1bScripts(ctx);
    const n1Lesson = createSampleLesson({
      id: 'n1-w1',
      level: 1,
      pillar: 0,
      pillarAnchor: 1,
      week: 1,
      loIds: ['LO1.1.04', 'LO1.1.05']
    });
    dc.LessonShell.init(n1Lesson);

    const readBtn = ctx.document.querySelector('[data-dc-a11y="read-aloud"]');
    assert.ok(readBtn);
    assert.equal(readBtn.disabled, true);
    assert.equal(readBtn.getAttribute('aria-disabled'), 'true');
    assert.equal(ctx.document.querySelector('[data-dc-storage-warning]').hidden, false);
    assert.equal(ctx.document.querySelector('[data-dc-nav="prev-week"]'), null);
    assert.equal(ctx.document.querySelector('[data-dc-nav="next-week"]').getAttribute('href'), '../week-2/index.html');

    // Week 5 boundary (no week-6)
    const n1w5 = createSampleLesson({
      id: 'n1-w5',
      level: 1,
      pillar: 0,
      pillarAnchor: 5,
      week: 5,
      loIds: ['LO5.1.06']
    });
    dc.LessonShell.init(n1w5);
    assert.equal(ctx.document.querySelector('[data-dc-nav="next-week"]'), null);
    assert.equal(ctx.document.querySelector('[data-dc-nav="prev-week"]').getAttribute('href'), '../week-4/index.html');
    assert.equal(ctx.document.querySelectorAll('header').length, 1);
    assert.equal(ctx.document.querySelectorAll('main').length, 1);
    assert.equal(ctx.document.querySelectorAll('footer').length, 1);

    // Basis aiFocus badge receives neutral dc-badge (not dc-badge--ai-implicit), reused skip-link synced, destroy stops speaking
    const ctxPolish = createSandbox({ speech: 'mock' });
    const preSkip = ctxPolish.document.createElement('a');
    preSkip.className = 'dc-skip-link';
    preSkip.setAttribute('href', '#old-anchor');
    ctxPolish.document.body.appendChild(preSkip);
    const dcPolish = loadM1bScripts(ctxPolish);
    const basisLesson = createSampleLesson({
      id: 'n1-w2',
      level: 1,
      pillar: 0,
      pillarAnchor: 2,
      week: 2,
      aiFocus: 'Basis',
      loIds: ['LO2.1.10']
    });
    const polishHandle = dcPolish.LessonShell.init(basisLesson);
    assert.equal(preSkip.getAttribute('href'), '#dc-main-content');
    assert.equal(ctxPolish.document.querySelector('.dc-badge--ai-implicit'), null);
    assert.equal(ctxPolish.document.querySelector('.dc-badge--ai-explicit'), null);
    ctxPolish.document.querySelector('[data-dc-a11y="read-aloud"]').click();
    assert.equal(dcPolish.A11y.isSpeaking(), true);
    polishHandle.destroy();
    assert.equal(dcPolish.A11y.isSpeaking(), false);
  });
});

// ============================================================================
// Suite 6: Static Architecture & Security Policy Scans (All 4 M1b JS Files)
// ============================================================================

describe('Suite 6: Static Architecture & Security Policy Scans (All 4 M1b JS Files)', () => {
  for (const rel of M1B_JS_FILES) {
    it(`${rel} satisfies zero-ESM, zero-fetch, zero-CDN, zero-innerHTML, zero-dialog, and zero-legacy-text policies`, () => {
      const src = SCRIPT_CACHE.get(rel).src;
      assert.equal(/^\s*(?:import|export)\s+/m.test(src), false, `Found ES module statement in ${rel}`);
      assert.equal(/type\s*=\s*["']module["']/i.test(src), false, `Found type="module" in ${rel}`);
      assert.equal(/\bfetch\s*\(/.test(src), false, `Found fetch() in ${rel}`);
      assert.equal(/\bXMLHttpRequest\b/.test(src), false, `Found XMLHttpRequest in ${rel}`);

      // Allow ONLY the standard W3C SVG XML namespace URI; forbid all other http(s):// URLs
      const urls = src.match(/https?:\/\/[^\s'"`)]+/gi) || [];
      const nonNamespaceUrls = urls.filter((u) => u !== 'http://www.w3.org/2000/svg');
      assert.deepEqual(nonNamespaceUrls, [], `Found external URL(s) in ${rel}: ${nonNamespaceUrls.join(', ')}`);

      assert.equal(/\.innerHTML\s*=/.test(src), false, `Found .innerHTML assignment in ${rel}`);
      assert.equal(/\.outerHTML\s*=/.test(src), false, `Found .outerHTML assignment in ${rel}`);
      assert.equal(/\binsertAdjacentHTML\s*\(/.test(src), false, `Found insertAdjacentHTML in ${rel}`);
      assert.equal(/\bdocument\.write\s*\(/.test(src), false, `Found document.write in ${rel}`);

      assert.equal(/\b(?:window\.)?(?:prompt|confirm|alert)\s*\(/.test(src), false, `Found blocking dialog call in ${rel}`);
      assert.equal(/\beval\s*\(/.test(src), false, `Found eval() in ${rel}`);
      assert.equal(/\bnew\s+Function\s*\(/.test(src), false, `Found new Function() in ${rel}`);

      assert.equal(/\beu[-_ ]?(?:flag|logo|emblem)\b/i.test(src), false, `Found EU logo reference in ${rel}`);
      assert.equal(/\bnetiquette\b/i.test(src), false, `Found DigComp 2.2 term in ${rel}`);
      assert.equal(/informatie-\s*en\s*datageletterdheid/i.test(src), false, `Found DigComp 2.2 pillar title in ${rel}`);
      assert.equal(
        /\b(?:TODO|TBD|FIXME|Lorem ipsum|coming soon|binnenkort beschikbaar|nog in te vullen|placeholder)\b/i.test(src),
        false,
        `Found placeholder string in ${rel}`
      );
    });
  }
});
