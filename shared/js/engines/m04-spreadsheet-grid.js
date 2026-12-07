/**
 * Engine M04: Spreadsheet & KPI-Grid (DigComp 3.0 — 1.3)
 * Echte interactieve spreadsheet-engine met formulebalk, Nederlandse én Engelse functies
 * (=SOM/SUM, =GEMIDDELDE/AVERAGE, =MIN, =MAX, =AANTAL/COUNT, =ALS/IF), bereik-evaluatie (B2:B6),
 * detectie van #KRINGVERWIJZING!, #DEEL/0! en #FOUT!, sortering en live inline SVG-grafiek.
 */
(function (global) {
  'use strict';

  var DigComp = (global.DigComp = global.DigComp || {});

  function colToIndex(col) {
    return col.toUpperCase().charCodeAt(0) - 65;
  }

  function indexToCol(idx) {
    return String.fromCharCode(65 + idx);
  }

  function parseCellRef(ref) {
    var m = /^([A-Z])(\d+)$/i.exec(String(ref).trim());
    if (!m) return null;
    return { col: colToIndex(m[1]), row: parseInt(m[2], 10) };
  }

  function expandRange(startRef, endRef) {
    var s = parseCellRef(startRef);
    var e = parseCellRef(endRef);
    if (!s || !e) return [];
    var refs = [];
    var rMin = Math.min(s.row, e.row);
    var rMax = Math.max(s.row, e.row);
    var cMin = Math.min(s.col, e.col);
    var cMax = Math.max(s.col, e.col);
    for (var r = rMin; r <= rMax; r += 1) {
      for (var c = cMin; c <= cMax; c += 1) {
        refs.push(indexToCol(c) + r);
      }
    }
    return refs;
  }

  function evaluateSheet(rawCells) {
    var cache = {};
    var visiting = {};

    function evalCell(ref) {
      var key = String(ref).toUpperCase();
      if (Object.prototype.hasOwnProperty.call(cache, key)) return cache[key];
      if (visiting[key]) return '#KRINGVERWIJZING!';
      var raw = rawCells[key];
      if (raw === undefined || raw === null || raw === '') {
        cache[key] = '';
        return '';
      }
      if (typeof raw === 'number') {
        cache[key] = raw;
        return raw;
      }
      var str = String(raw).trim();
      if (str.charAt(0) !== '=') {
        var asNum = Number(str.replace(',', '.'));
        cache[key] = str !== '' && !isNaN(asNum) && /^-?\d+([.,]\d+)?$/.test(str) ? asNum : str;
        return cache[key];
      }

      visiting[key] = true;
      var result;
      try {
        result = evalFormula(str.slice(1).trim());
      } catch (err) {
        result = err && err.message && err.message.charAt(0) === '#' ? err.message : '#FOUT!';
      }
      delete visiting[key];
      cache[key] = result;
      return result;
    }

    function splitArgs(argStr) {
      var args = [];
      var depth = 0;
      var inQuote = false;
      var cur = '';
      for (var i = 0; i < argStr.length; i += 1) {
        var ch = argStr.charAt(i);
        if (ch === '"') inQuote = !inQuote;
        if (!inQuote) {
          if (ch === '(') depth += 1;
          else if (ch === ')') depth -= 1;
          else if ((ch === ';' || ch === ',') && depth === 0) {
            args.push(cur.trim());
            cur = '';
            continue;
          }
        }
        cur += ch;
      }
      if (cur.trim() !== '') args.push(cur.trim());
      return args;
    }

    function collectNumbers(args) {
      var nums = [];
      for (var i = 0; i < args.length; i += 1) {
        var a = args[i];
        var rangeMatch = /^([A-Z]\d+):([A-Z]\d+)$/i.exec(a);
        if (rangeMatch) {
          var refs = expandRange(rangeMatch[1], rangeMatch[2]);
          for (var r = 0; r < refs.length; r += 1) {
            var val = evalCell(refs[r]);
            if (typeof val === 'string' && val.charAt(0) === '#') throw new Error(val);
            if (typeof val === 'number' && isFinite(val)) nums.push(val);
          }
        } else {
          var v = evalExpr(a);
          if (typeof v === 'string' && v.charAt(0) === '#') throw new Error(v);
          if (typeof v === 'number' && isFinite(v)) nums.push(v);
        }
      }
      return nums;
    }

    function evalCondition(condStr) {
      var m = /^(.+?)(>=|<=|<>|!=|=|>|<)(.+)$/.exec(condStr);
      if (!m) throw new Error('#FOUT!');
      var left = evalExpr(m[1].trim());
      var op = m[2];
      var right = evalExpr(m[3].trim());
      if (typeof left === 'string' && left.charAt(0) === '#') throw new Error(left);
      if (typeof right === 'string' && right.charAt(0) === '#') throw new Error(right);
      if (op === '>=') return Number(left) >= Number(right);
      if (op === '<=') return Number(left) <= Number(right);
      if (op === '>') return Number(left) > Number(right);
      if (op === '<') return Number(left) < Number(right);
      if (op === '=') return String(left).toLowerCase() === String(right).toLowerCase();
      if (op === '<>' || op === '!=') return String(left).toLowerCase() !== String(right).toLowerCase();
      return false;
    }

    function evalExpr(expr) {
      var s = String(expr).trim();
      if (!s) throw new Error('#FOUT!');
      // Quoted string literal
      if (s.charAt(0) === '"' && s.charAt(s.length - 1) === '"') {
        return s.slice(1, -1);
      }
      // Function call
      var fnMatch = /^([A-Z_]+)\(([\s\S]*)\)$/i.exec(s);
      if (fnMatch) {
        var fn = fnMatch[1].toUpperCase();
        var args = splitArgs(fnMatch[2]);
        if (fn === 'SOM' || fn === 'SUM') {
          var sNums = collectNumbers(args);
          return sNums.reduce(function (a, b) { return a + b; }, 0);
        }
        if (fn === 'GEMIDDELDE' || fn === 'AVERAGE') {
          var gNums = collectNumbers(args);
          if (gNums.length === 0) throw new Error('#DEEL/0!');
          return gNums.reduce(function (a, b) { return a + b; }, 0) / gNums.length;
        }
        if (fn === 'MIN') {
          var minNums = collectNumbers(args);
          return minNums.length ? Math.min.apply(null, minNums) : 0;
        }
        if (fn === 'MAX') {
          var maxNums = collectNumbers(args);
          return maxNums.length ? Math.max.apply(null, maxNums) : 0;
        }
        if (fn === 'AANTAL' || fn === 'COUNT') {
          return collectNumbers(args).length;
        }
        if (fn === 'ALS' || fn === 'IF') {
          if (args.length < 2) throw new Error('#FOUT!');
          var truth = evalCondition(args[0]);
          return truth ? evalExpr(args[1]) : args[2] !== undefined ? evalExpr(args[2]) : '';
        }
        throw new Error('#FOUT!');
      }

      // Single cell ref
      if (/^[A-Z]\d+$/i.test(s)) {
        var cv = evalCell(s);
        if (typeof cv === 'string' && cv.charAt(0) === '#') throw new Error(cv);
        return cv === '' ? 0 : cv;
      }

      // Pure numeric literal (supports Dutch decimal comma)
      if (/^-?\d+([.,]\d+)?$/.test(s)) {
        return Number(s.replace(',', '.'));
      }

      // Arithmetic expression with optional embedded function calls (e.g. =SOM(B2:B5)*1,21)
      var expanded = resolveEmbeddedFunctions(s);
      return parseAddSub(expanded);
    }

    function resolveEmbeddedFunctions(expr) {
      var str = String(expr);
      var guard = 0;
      var innerFnRe = /([A-Z_]+)\(([^()]*)\)/i;
      while (innerFnRe.test(str) && guard < 20) {
        guard += 1;
        str = str.replace(innerFnRe, function (_full, fnName, innerArgs) {
          var val = evalExpr(fnName + '(' + innerArgs + ')');
          if (typeof val === 'string' && val.charAt(0) === '#') throw new Error(val);
          if (typeof val === 'number') return String(val);
          throw new Error('#FOUT!');
        });
      }
      return str;
    }

    function parseAddSub(s) {
      var tokens = tokenizeArith(s);
      var pos = 0;

      function peek() { return tokens[pos]; }
      function next() { return tokens[pos++]; }

      function parseExpr() {
        var left = parseTerm();
        while (peek() === '+' || peek() === '-') {
          var op = next();
          var right = parseTerm();
          left = op === '+' ? left + right : left - right;
        }
        return left;
      }

      function parseTerm() {
        var left = parseFactor();
        while (peek() === '*' || peek() === '/') {
          var op = next();
          var right = parseFactor();
          if (op === '/') {
            if (right === 0) throw new Error('#DEEL/0!');
            left = left / right;
          } else {
            left = left * right;
          }
        }
        return left;
      }

      function parseFactor() {
        var tok = next();
        if (tok === undefined) throw new Error('#FOUT!');
        if (tok === '-') return -parseFactor();
        if (tok === '+') return parseFactor();
        if (tok === '(') {
          var inner = parseExpr();
          if (next() !== ')') throw new Error('#FOUT!');
          return inner;
        }
        if (/^[A-Z]\d+$/i.test(tok)) {
          var v = evalCell(tok);
          if (typeof v === 'string' && v.charAt(0) === '#') throw new Error(v);
          var n = Number(v);
          if (isNaN(n)) throw new Error('#FOUT!');
          return n;
        }
        if (/^\d+([.,]\d+)?$/.test(tok)) {
          return Number(tok.replace(',', '.'));
        }
        throw new Error('#FOUT!');
      }

      var val = parseExpr();
      if (pos !== tokens.length) throw new Error('#FOUT!');
      return val;
    }

    function tokenizeArith(str) {
      var out = [];
      var i = 0;
      while (i < str.length) {
        var ch = str.charAt(i);
        if (/\s/.test(ch)) {
          i += 1;
          continue;
        }
        if ('+-*/()'.indexOf(ch) !== -1) {
          out.push(ch);
          i += 1;
          continue;
        }
        var rest = str.slice(i);
        var cellM = /^[A-Z]\d+/i.exec(rest);
        if (cellM) {
          out.push(cellM[0].toUpperCase());
          i += cellM[0].length;
          continue;
        }
        var numM = /^\d+([.,]\d+)?/.exec(rest);
        if (numM) {
          out.push(numM[0]);
          i += numM[0].length;
          continue;
        }
        throw new Error('#FOUT!');
      }
      return out;
    }

    function evalFormula(fStr) {
      var val = evalExpr(fStr);
      if (typeof val === 'number' && !isFinite(val)) return '#FOUT!';
      return val;
    }

    var evaluated = {};
    Object.keys(rawCells).forEach(function (k) {
      evaluated[k.toUpperCase()] = evalCell(k);
    });
    return evaluated;
  }

  function formatDisplay(val) {
    if (typeof val === 'number') {
      return Number.isInteger(val) ? String(val) : String(Math.round(val * 100) / 100);
    }
    return String(val === undefined || val === null ? '' : val);
  }

  function factory(containerEl, stageConfig, api) {
    var cfg = stageConfig || {};
    var cols = cfg.cols || ['A', 'B', 'C', 'D'];
    var rows = cfg.rows || 6;
    var editableCells = Array.isArray(cfg.editableCells) ? cfg.editableCells.map(function (c) { return c.toUpperCase(); }) : [];
    var targets = Array.isArray(cfg.targets) ? cfg.targets : [];

    var state = {
      cells: Object.assign({}, cfg.cells || {}),
      selectedCell: editableCells[0] || 'B5',
      mistakes: 0,
      completed: false
    };

    function snapshot() {
      return { cells: Object.assign({}, state.cells), selectedCell: state.selectedCell };
    }

    function restore(snap) {
      state.cells = Object.assign({}, snap.cells);
      state.selectedCell = snap.selectedCell;
      render();
    }

    function checkTargets(evaluated) {
      var passed = 0;
      var details = [];
      targets.forEach(function (t) {
        var ref = t.cell.toUpperCase();
        var raw = String(state.cells[ref] || '').trim();
        var val = evaluated[ref];
        var ok = true;
        if (t.mustBeFormula && raw.charAt(0) !== '=') ok = false;
        if (t.expectedNumber !== undefined) {
          if (typeof val !== 'number' || Math.abs(val - t.expectedNumber) > (t.tolerance || 0.05)) ok = false;
        }
        if (t.expectedText !== undefined) {
          if (String(val).trim().toLowerCase() !== String(t.expectedText).trim().toLowerCase()) ok = false;
        }
        if (ok) passed += 1;
        details.push({ target: t, ok: ok, actual: val, raw: raw });
      });
      return { passed: passed, total: targets.length, details: details };
    }

    function render() {
      DigComp.clearNode(containerEl);
      var evaluated = evaluateSheet(state.cells);
      var check = checkTargets(evaluated);
      api.setProgress(check.passed, Math.max(1, check.total));

      var root = api.el('div', { className: 'dc-eng', 'data-dc-engine-widget': 'm04' });

      root.appendChild(
        api.el('div', { className: 'dc-eng__brief' }, [
          api.el('strong', null, (cfg.missionTitle || 'Spreadsheet-opdracht') + ': '),
          cfg.instruction || 'Klik op een blauwe invoercel en typ een echte formule (bijv. =SOM(B2:B5) of =GEMIDDELDE(C2:C5)).'
        ])
      );

      // Formula bar
      var curRaw = state.cells[state.selectedCell] !== undefined ? String(state.cells[state.selectedCell]) : '';
      var isEditable = editableCells.length === 0 || editableCells.indexOf(state.selectedCell) !== -1;

      var formulaInput = api.el('input', {
        type: 'text',
        className: 'dc-input',
        value: curRaw,
        disabled: !isEditable,
        placeholder: isEditable ? 'Typ waarde of formule, bijv. =SOM(B2:B5)' : 'Alleen-lezen cel (kies een blauwe invoercel)',
        'aria-label': 'Formulebalk voor cel ' + state.selectedCell,
        'data-dc-m04-formula': 'true',
        style: { flex: '1 1 260px', fontFamily: 'ui-monospace, monospace' }
      });

      var applyCell = function () {
        if (!isEditable) return;
        var prev = snapshot();
        api.pushUndo(function () { restore(prev); });
        state.cells[state.selectedCell] = formulaInput.value.trim();
        var nextEval = evaluateSheet(state.cells);
        var val = nextEval[state.selectedCell];
        if (typeof val === 'string' && val.charAt(0) === '#') {
          state.mistakes += 1;
          api.recordMistake('Cel ' + state.selectedCell + ' geeft ' + val + '. Controleer je celverwijzingen en haakjes.');
        } else {
          api.setFeedback('info', 'Cel ' + state.selectedCell + ' bijgewerkt → resultaat: ' + formatDisplay(val));
        }
        render();
      };

      var formulaForm = api.el(
        'form',
        {
          className: 'dc-eng__toolbar dc-m04__formula-bar',
          onSubmit: function (ev) {
            ev.preventDefault();
            applyCell();
          }
        },
        [
          api.el('span', { className: 'dc-m04__cell-ref', 'data-dc-m04-active-cell': state.selectedCell }, state.selectedCell),
          api.el('span', { style: { fontWeight: '700' } }, 'fx'),
          formulaInput,
          api.el('button', { type: 'submit', className: 'dc-btn dc-btn--secondary dc-btn--sm', disabled: !isEditable, 'data-dc-m04-apply': 'true' }, 'Toepassen')
        ]
      );
      root.appendChild(formulaForm);

      // Quick function helper buttons
      var fnRow = api.el('div', { className: 'dc-eng__meta' }, [api.el('span', null, 'Functies: ')]);
      ['=SOM()', '=GEMIDDELDE()', '=MIN()', '=MAX()', '=ALS(;;)'].forEach(function (snippet) {
        fnRow.appendChild(
          api.el(
            'button',
            {
              type: 'button',
              className: 'dc-btn dc-btn--ghost dc-btn--sm',
              disabled: !isEditable,
              onClick: function () {
                formulaInput.value = snippet;
                formulaInput.focus();
              }
            },
            snippet
          )
        );
      });
      root.appendChild(fnRow);

      // Spreadsheet table
      var headCells = [api.el('th', { scope: 'col' }, '#')].concat(
        cols.map(function (c) { return api.el('th', { scope: 'col' }, c); })
      );
      var bodyRows = [];
      for (var r = 1; r <= rows; r += 1) {
        var tds = [api.el('th', { scope: 'row' }, String(r))];
        for (var ci = 0; ci < cols.length; ci += 1) {
          var ref = cols[ci] + r;
          var disp = formatDisplay(evaluated[ref]);
          var editCell = editableCells.indexOf(ref) !== -1;
          var isErr = disp.charAt(0) === '#';
          var btnCls = 'dc-m04__cell-btn';
          if (editCell) btnCls += ' dc-m04__cell-btn--editable';
          if (state.selectedCell === ref) btnCls += ' dc-m04__cell-btn--selected';
          if (isErr) btnCls += ' dc-m04__cell-btn--error';

          (function (cellRef) {
            tds.push(
              api.el('td', null, [
                api.el(
                  'button',
                  {
                    type: 'button',
                    className: btnCls,
                    'data-dc-m04-cell': cellRef,
                    'aria-label': 'Cel ' + cellRef + ': ' + (disp || 'leeg'),
                    onClick: function () {
                      state.selectedCell = cellRef;
                      render();
                    }
                  },
                  disp || (editCell ? '…' : '')
                )
              ])
            );
          })(ref);
        }
        bodyRows.push(api.el('tr', null, tds));
      }

      var tableWrap = api.el('div', { className: 'dc-m04__grid-wrap' }, [
        api.el('table', { className: 'dc-m04__table' }, [
          api.el('thead', null, [api.el('tr', null, headCells)]),
          api.el('tbody', null, bodyRows)
        ])
      ]);
      root.appendChild(tableWrap);

      // Optional live SVG bar chart
      if (Array.isArray(cfg.chartCells) && cfg.chartCells.length > 0) {
        var vals = cfg.chartCells.map(function (cc) {
          var v = Number(evaluated[cc.ref.toUpperCase()]);
          return { label: cc.label, value: isFinite(v) && v > 0 ? v : 0 };
        });
        var maxV = Math.max.apply(null, vals.map(function (v) { return v.value; }).concat([1]));
        var svgKids = [];
        vals.forEach(function (item, idx) {
          var barW = Math.round((item.value / maxV) * 200);
          var y = 10 + idx * 24;
          svgKids.push(api.svgEl('text', { x: '4', y: String(y + 13), fill: '#0f172a', 'font-size': '11' }, item.label));
          svgKids.push(api.svgEl('rect', { x: '115', y: String(y), width: String(Math.max(4, barW)), height: '16', rx: '3', fill: '#2563eb' }));
          svgKids.push(api.svgEl('text', { x: String(122 + Math.max(4, barW)), y: String(y + 13), fill: '#1e293b', 'font-size': '11', 'font-weight': 'bold' }, String(Math.round(item.value * 100) / 100)));
        });
        root.appendChild(
          api.el('div', { className: 'dc-eng__panel' }, [
            api.el('h4', { className: 'dc-eng__panel-title' }, 'Live grafiek (werkt automatisch bij)'),
            api.svgEl('svg', { viewBox: '0 0 380 ' + (vals.length * 24 + 16), width: '100%', height: String(vals.length * 24 + 16), role: 'img', 'aria-label': 'Live staafdiagram van spreadsheetwaarden' }, svgKids)
          ])
        );
      }

      // Checklist of goals + submit
      var goalList = api.el('div', { className: 'dc-eng__meta' });
      check.details.forEach(function (d) {
        goalList.appendChild(
          api.el(
            'span',
            { className: 'dc-eng__pill ' + (d.ok ? 'dc-eng__pill--ok' : '') },
            (d.ok ? '✓ ' : '○ ') + d.target.cell + ': ' + d.target.label
          )
        );
      });
      root.appendChild(goalList);

      var checkBtn = api.el(
        'button',
        {
          type: 'button',
          className: 'dc-btn dc-btn--primary',
          'data-dc-action': 'submit-stage',
          onClick: function () {
            var latestEval = evaluateSheet(state.cells);
            var latestCheck = checkTargets(latestEval);
            if (latestCheck.passed < latestCheck.total) {
              state.mistakes += 1;
              var firstFail = latestCheck.details.find(function (d) { return !d.ok; });
              var msg = firstFail
                ? 'Cel ' + firstFail.target.cell + ' (' + firstFail.target.label + ') klopt nog niet' + (firstFail.target.mustBeFormula && String(firstFail.raw).charAt(0) !== '=' ? ' — gebruik een echte formule met = in plaats van een los getal!' : ' (nu: ' + formatDisplay(firstFail.actual) + ').')
                : 'Nog niet alle doelcellen kloppen.';
              api.recordMistake(msg);
              return;
            }
            state.completed = true;
            var score = Math.max(60, 100 - state.mistakes * 10);
            api.completeStage({
              score: score,
              maxScore: 100,
              mistakes: state.mistakes,
              summary: cfg.successSummary || 'Uitstekend! Alle spreadsheetformules rekenen foutloos en dynamisch door.'
            });
          }
        },
        'Controleer spreadsheet (' + check.passed + '/' + check.total + ')'
      );

      root.appendChild(api.el('div', { className: 'dc-eng__actions' }, [checkBtn]));
      containerEl.appendChild(root);
    }

    render();

    return {
      reset: function () {
        state.cells = Object.assign({}, cfg.cells || {});
        state.selectedCell = editableCells[0] || 'B5';
        state.mistakes = 0;
        state.completed = false;
        render();
      },
      getState: function () {
        return {
          cells: Object.assign({}, state.cells),
          evaluated: evaluateSheet(state.cells),
          completed: state.completed
        };
      }
    };
  }

  DigComp.Engines.register('m04', factory);
  DigComp.Engines._evaluateSheet = evaluateSheet;
})(typeof window !== 'undefined' ? window : globalThis);
