import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const ROOT = path.resolve(import.meta.dirname, '../..');
const ENGINE_FILES = [
  'm01-search-lab.js',
  'm02-factcheck-inspector.js',
  'm03-file-explorer.js',
  'm04-spreadsheet-grid.js',
  'm05-communicator.js',
  'm06-permissions-matrix.js',
  'm07-kanban-collab.js',
  'm08-privacy-portal.js',
  'm09-wcag-studio.js',
  'm10-ai-prompt-lab.js',
  'm11-license-builder.js',
  'm12-algorithm-sandbox.js',
  'm13-security-soc.js',
  'm14-wellbeing-darkpatterns.js',
  'm15-green-it-optimizer.js',
  'm16-helpdesk-assistive.js',
  'capstone-runner.js'
];

function createMinimalDomContext() {
  class FakeNode {
    constructor(tag) {
      this.tagName = tag ? tag.toUpperCase() : '#TEXT';
      this.nodeType = tag ? 1 : 3;
      this.childNodes = [];
      this.attributes = {};
      this.style = {};
      this.dataset = {};
      this.className = '';
      this.textContent = '';
      this.value = '';
      this.checked = false;
      this.disabled = false;
      this.listeners = {};
      this.classList = {
        _set: new Set(),
        add: (...cls) => cls.forEach((c) => this.classList._set.add(c)),
        remove: (...cls) => cls.forEach((c) => this.classList._set.delete(c)),
        toggle: (c, f) => (f === undefined ? (this.classList._set.has(c) ? this.classList._set.delete(c) : this.classList._set.add(c)) : f ? this.classList._set.add(c) : this.classList._set.delete(c)),
        contains: (c) => this.classList._set.has(c)
      };
    }
    appendChild(child) {
      if (child) {
        child.parentNode = this;
        this.childNodes.push(child);
      }
      return child;
    }
    removeChild(child) {
      const idx = this.childNodes.indexOf(child);
      if (idx !== -1) this.childNodes.splice(idx, 1);
      return child;
    }
    get firstChild() {
      return this.childNodes[0] || null;
    }
    setAttribute(k, v) {
      this.attributes[k] = String(v);
      if (k === 'class') this.className = String(v);
    }
    getAttribute(k) {
      return Object.prototype.hasOwnProperty.call(this.attributes, k) ? this.attributes[k] : null;
    }
    removeAttribute(k) {
      delete this.attributes[k];
    }
    addEventListener(ev, fn) {
      (this.listeners[ev] = this.listeners[ev] || []).push(fn);
    }
    removeEventListener(ev, fn) {
      if (!this.listeners[ev]) return;
      this.listeners[ev] = this.listeners[ev].filter((f) => f !== fn);
    }
    querySelectorAll(pred) {
      const out = [];
      const walk = (n) => {
        for (const c of n.childNodes) {
          if (pred(c)) out.push(c);
          walk(c);
        }
      };
      walk(this);
      return out;
    }
  }

  const doc = {
    body: new FakeNode('body'),
    documentElement: new FakeNode('html'),
    createElement: (tag) => new FakeNode(tag),
    createElementNS: (_ns, tag) => new FakeNode(tag),
    createTextNode: (txt) => {
      const n = new FakeNode(null);
      n.textContent = String(txt);
      return n;
    },
    addEventListener: () => {},
    removeEventListener: () => {}
  };

  const ctx = {
    window: null,
    document: doc,
    console,
    setTimeout,
    clearTimeout,
    URL,
    Blob,
    RegExp,
    Math,
    JSON,
    Object,
    Array,
    Number,
    String,
    Boolean,
    Error,
    isNaN,
    isFinite,
    parseInt,
    parseFloat
  };
  ctx.window = ctx;
  ctx.globalThis = ctx;
  vm.createContext(ctx);

  for (const baseFile of [
    'shared/js/digcomp-data.js',
    'shared/js/core.js',
    'shared/js/game-shell.js'
  ]) {
    vm.runInContext(fs.readFileSync(path.join(ROOT, baseFile), 'utf8'), ctx, { filename: baseFile });
  }
  for (const engFile of ENGINE_FILES) {
    const rel = path.join('shared/js/engines', engFile);
    vm.runInContext(fs.readFileSync(path.join(ROOT, rel), 'utf8'), ctx, { filename: rel });
  }
  return { ctx, FakeNode };
}

test('All 17 game engines (m01..m16 + capstone) register cleanly with zero syntax errors', () => {
  const { ctx } = createMinimalDomContext();
  const ids = ['m01', 'm02', 'm03', 'm04', 'm05', 'm06', 'm07', 'm08', 'm09', 'm10', 'm11', 'm12', 'm13', 'm14', 'm15', 'm16', 'capstone'];
  for (const id of ids) {
    assert.equal(typeof ctx.DigComp.Engines.get(id), 'function', `Engine ${id} should be registered`);
  }
});

test('M04 Spreadsheet formula evaluator supports NL/EN functions, arithmetic, #KRINGVERWIJZING!, #DEEL/0!, and #FOUT!', () => {
  const { ctx } = createMinimalDomContext();
  const evaluateSheet = ctx.DigComp.Engines._evaluateSheet;
  const res = evaluateSheet({
    B2: '10',
    B3: '20',
    B4: '30',
    B5: '=SOM(B2:B4)',
    B6: '=GEMIDDELDE(B2:B4)',
    B7: '=MIN(B2:B4)',
    B8: '=MAX(B2:B4)',
    B9: '=AANTAL(B2:B4)',
    B10: '=ALS(B5>=50; "Voldoende"; "Te laag")',
    C2: '=SUM(B2:B4)*2',
    D2: '=D3+1',
    D3: '=D2+1',
    E2: '=10/0',
    F2: '=ONBEKEND(B2)'
  });
  assert.equal(res.B5, 60);
  assert.equal(res.B6, 20);
  assert.equal(res.B7, 10);
  assert.equal(res.B8, 30);
  assert.equal(res.B9, 3);
  assert.equal(res.B10, 'Voldoende');
  assert.equal(res.C2, 120);
  assert.equal(res.D2, '#KRINGVERWIJZING!');
  assert.equal(res.E2, '#DEEL/0!');
  assert.equal(res.F2, '#FOUT!');
});

test('M09 WCAG contrast calculator matches WCAG 2.1 AA thresholds accurately', () => {
  const { ctx } = createMinimalDomContext();
  const ratio = ctx.DigComp.Engines._contrastRatio;
  assert.ok(ratio('#000000', '#ffffff') >= 20.9);
  assert.ok(ratio('#cbd5e1', '#fef08a') < 2.0);
  assert.ok(ratio('#0f172a', '#ffffff') >= 15.0);
});

test('M10 AVG/PII scanner detects BSN, email, 06-phone, IBAN, and custom names', () => {
  const { ctx } = createMinimalDomContext();
  const detectPii = ctx.DigComp.Engines._detectPii;
  assert.equal(detectPii('Maak een samenvatting voor een mbo-team over veiligheid.', []).length, 0);
  const hits = detectPii('Klant Jan de Vries, BSN 123456789, tel 06-12345678, jan@voorbeeld.nl, NL91ABNA0417164300', ['Jan de Vries']);
  assert.ok(hits.length >= 5, `Expected >=5 PII hits, got ${hits.length}`);
});

test('M13 Passphrase strength scorer distinguishes weak passwords from strong passphrases', () => {
  const { ctx } = createMinimalDomContext();
  const score = ctx.DigComp.Engines._scorePassphrase;
  assert.ok(score('Welkom123') <= 30);
  assert.ok(score('BlauweFiets!2026#Stage') >= 85);
});

test('Every engine mounts cleanly, exposes interactive controls, supports reset() and getState()', () => {
  const { ctx, FakeNode } = createMinimalDomContext();
  const sampleConfigs = {
    m01: { documents: [{ id: 'd1', title: 'Handleiding', snippet: 'Veilig werken', docType: 'Handleiding', year: '2026' }], requiredPinIds: ['d1'], requiredFlagIds: [] },
    m02: { cases: [{ id: 'c1', shortTitle: 'Artikel', title: 'Test', segments: [{ clueId: 'cl1', text: 'Geen bron' }], tools: [{ id: 't1', label: 'Check', result: 'OK' }], requiredClues: ['cl1'], correctVerdict: 'misleading', correctAction: 'verify_first' }] },
    m03: { folders: [{ id: 'f1', name: 'Facturen' }], files: [{ id: 'fl1', name: 'test.pdf', targetFolder: 'f1' }] },
    m04: { cols: ['A', 'B'], rows: 3, cells: { A1: 'Item', B1: 'Prijs', A2: 'Helm', B2: 10, A3: 'Totaal', B3: '' }, editableCells: ['B3'], targets: [{ cell: 'B3', label: 'Totaal', mustBeFormula: true, expectedNumber: 10 }] },
    m05: { correctChannel: 'email', recipients: [{ id: 'r1', name: 'Stagebegeleider', expectedRole: 'to' }], messageSlots: [{ id: 's1', label: 'Aanhef', correctOptionId: 'ok', options: [{ id: 'bad', text: 'Yo' }, { id: 'ok', text: 'Beste meneer Bakker,' }] }] },
    m06: { expectedLinkPolicy: 'restricted', users: [{ id: 'u1', name: 'Stagiair', initialPerm: 'admin', expectedPerm: 'view' }], documentSegments: [{ text: 'BSN: ' }, { segId: 'bsn', text: '123456789', mustRedact: true }] },
    m07: { cards: [{ id: 'k1', title: 'Checklist', initialColumn: 'backlog', targetColumn: 'done' }] },
    m08: { toggles: [{ id: 't1', label: '2FA aanzetten', initialValue: false, expectedValue: true }], classifications: [{ id: 'c1', title: 'Emotieherkenning', options: [{ value: 'prohibited', label: 'Verboden' }], expectedValue: 'prohibited' }] },
    m09: { initialBg: '#fef08a', initialFg: '#cbd5e1', requireAiLabel: true },
    m10: { promptBlocks: [{ id: 'b1', label: 'Rol', snippet: 'Je bent coach', required: true }], aiDraftIssues: [{ id: 'i1', flawedText: 'Fout', correctedText: 'Goed' }] },
    m11: { assets: [{ id: 'a1', title: 'Foto', expectedDecision: 'use_credit' }], licenseBuilder: { expectNc: false, expectSa: true, expectNd: false, expectAiTag: true } },
    m12: { blocks: [{ id: 's1', label: 'Start', kind: 'action' }], expectedSequence: ['s1'], testCases: [{ label: 'Test', input: 'A', expectedOutput: 'OK', requireBlocksInOrder: ['s1'] }] },
    m13: { alerts: [{ id: 'al1', shortTitle: 'Mail', clues: [{ id: 'i1', text: 'Spoof' }], requiredIocs: ['i1'], expectedAction: 'quarantine_report' }], hardeningControls: [{ id: 'h1', label: 'MFA', initialValue: false, expectedValue: true }], requirePassphrase: true },
    m14: { darkPatterns: [{ id: 'p1', title: 'Timer', isDeceptive: true, deceptiveText: 'Nog 2 sec!', ethicalVersion: 'Normale voorraad' }], wellbeingControls: [{ id: 'w1', label: 'Rusturen', initialValue: false, expectedValue: true }] },
    m15: { baseline: { co2Kg: 400, kwh: 900, ewasteG: 2000, budgetEur: 500 }, targetCo2Kg: 300, levers: [{ id: 'l1', label: 'Slaapstand', co2SavedKg: 120, kwhSaved: 200, ewasteSavedG: 0, costEur: 0 }] },
    m16: { mode: 'diagnostics', probes: [{ id: 'p1', label: 'Ping', output: 'Timeout' }], rootCauseOptions: [{ value: 'wifi', label: 'Wifi uit' }], correctRootCause: 'wifi', fixSteps: [{ id: 'fx1', label: 'Wifi aan', required: true }] },
    capstone: { title: 'Deel 1', subEngine: 'm01', subConfig: { documents: [{ id: 'd1', title: 'Doc', snippet: 'Info', docType: 'Handleiding', year: '2026' }], requiredPinIds: ['d1'] } }
  };

  for (const [engId, stageCfg] of Object.entries(sampleConfigs)) {
    const host = new FakeNode('div');
    const api = {
      level: 2,
      el: ctx.DigComp.el,
      svgEl: ctx.DigComp.svgEl,
      announce: () => {},
      setFeedback: () => {},
      setProgress: () => {},
      recordMistake: () => {},
      pushUndo: () => {},
      playTone: () => {},
      createTransferController: () => ({ registerItem() {}, registerZone() {}, destroy() {} }),
      completeStage: () => {}
    };
    const inst = ctx.DigComp.Engines.get(engId)(host, stageCfg, api);
    assert.ok(inst && typeof inst.reset === 'function' && typeof inst.getState === 'function', `Engine ${engId} must return { reset, getState }`);
    assert.ok(host.childNodes.length > 0, `Engine ${engId} must render UI into host`);
    inst.reset();
    assert.equal(typeof inst.getState(), 'object');
    if (typeof inst.destroy === 'function') inst.destroy();
  }
});
