/**
 * Engine M12: Algoritme-, Stroomschema- & Automatisering Sandbox (DigComp 3.0 — 3.4 & 5.3)
 * Visuele blokken-/stroomschema-builder met volgorde-aanpassing (omhoog/omlaag + toevoegen/verwijderen),
 * menselijke controlepoorten (human-in-the-loop) en echte simulatie-uitvoering over praktijk-testcases!
 */
(function (global) {
  'use strict';

  var DigComp = (global.DigComp = global.DigComp || {});

  function factory(containerEl, stageConfig, api) {
    var cfg = stageConfig || {};
    var palette = Array.isArray(cfg.blocks) ? cfg.blocks : [];
    var expectedSequence = Array.isArray(cfg.expectedSequence) ? cfg.expectedSequence : [];
    var testCases = Array.isArray(cfg.testCases) ? cfg.testCases : [];

    var state = {
      pipeline: Array.isArray(cfg.initialPipeline) ? cfg.initialPipeline.slice() : [],
      lastRunResults: null,
      mistakes: 0,
      completed: false
    };

    function snapshot() {
      return { pipeline: state.pipeline.slice(), lastRunResults: state.lastRunResults };
    }

    function restore(snap) {
      state.pipeline = snap.pipeline.slice();
      state.lastRunResults = snap.lastRunResults;
      render();
    }

    function getBlock(id) {
      return palette.find(function (b) { return b.id === id; });
    }

    function runSimulation() {
      var seq = state.pipeline;
      var exactOrder =
        seq.length === expectedSequence.length &&
        expectedSequence.every(function (id, idx) { return seq[idx] === id; });

      var results = testCases.map(function (tc) {
        // Check if required blocks for this test case exist in proper relative order
        var reqs = Array.isArray(tc.requireBlocksInOrder) ? tc.requireBlocksInOrder : expectedSequence;
        var lastIdx = -1;
        var ok = true;
        var failReason = '';
        for (var i = 0; i < reqs.length; i += 1) {
          var pos = seq.indexOf(reqs[i]);
          if (pos === -1) {
            ok = false;
            var bObj = getBlock(reqs[i]);
            failReason = 'Stap ontbreekt: "' + (bObj ? bObj.label : reqs[i]) + '".';
            break;
          }
          if (pos < lastIdx) {
            ok = false;
            var bObj2 = getBlock(reqs[i]);
            failReason = 'Verkeerde volgorde bij: "' + (bObj2 ? bObj2.label : reqs[i]) + '".';
            break;
          }
          lastIdx = pos;
        }
        // Check forbidden blocks
        if (ok && Array.isArray(cfg.forbiddenBlockIds)) {
          for (var f = 0; f < cfg.forbiddenBlockIds.length; f += 1) {
            if (seq.indexOf(cfg.forbiddenBlockIds[f]) !== -1) {
              ok = false;
              var fb = getBlock(cfg.forbiddenBlockIds[f]);
              failReason = 'Onveilige/overbodige stap opgenomen: "' + (fb ? fb.label : cfg.forbiddenBlockIds[f]) + '".';
              break;
            }
          }
        }
        return {
          label: tc.label,
          input: tc.input,
          passed: ok,
          output: ok ? tc.expectedOutput : failReason || tc.failOutput || 'Workflow faalt op deze testcase.'
        };
      });

      var allCasesPass = results.length > 0 ? results.every(function (r) { return r.passed; }) : exactOrder;
      return { exactOrder: exactOrder, allCasesPass: allCasesPass, results: results };
    }

    function render() {
      DigComp.clearNode(containerEl);
      var matchCount = 0;
      expectedSequence.forEach(function (id, idx) {
        if (state.pipeline[idx] === id) matchCount += 1;
      });
      api.setProgress(matchCount, Math.max(1, expectedSequence.length));

      var root = api.el('div', { className: 'dc-eng', 'data-dc-engine-widget': 'm12' });

      root.appendChild(
        api.el('div', { className: 'dc-eng__brief' }, [
          api.el('strong', null, (cfg.missionTitle || 'Algoritme & Workflow Sandbox') + ': '),
          cfg.instruction || 'Voeg de juiste procesblokken toe aan de workflow, zet ze in de juiste logische volgorde (inclusief beslispunten en menselijke controle) en draai de simulatie.'
        ])
      );

      // Left: Available Block Palette
      var palPanel = api.el('div', { className: 'dc-eng__panel' }, [
        api.el('h3', { className: 'dc-eng__panel-title' }, '1. Beschikbare bouwblokken')
      ]);
      var palList = api.el('div', { className: 'dc-eng__list' });
      palette.forEach(function (b) {
        var inPipe = state.pipeline.indexOf(b.id) !== -1;
        var kindCls = b.kind === 'condition' ? 'dc-m12__block--condition' : b.kind === 'human' ? 'dc-m12__block--human' : 'dc-m12__block--action';
        palList.appendChild(
          api.el('div', { className: 'dc-m12__block ' + kindCls }, [
            api.el('div', null, [
              api.el('strong', null, b.label),
              b.detail ? api.el('div', { className: 'dc-eng__meta' }, b.detail) : null
            ]),
            api.el(
              'button',
              {
                type: 'button',
                className: 'dc-btn dc-btn--sm ' + (inPipe ? 'dc-btn--ghost' : 'dc-btn--secondary'),
                disabled: inPipe,
                'data-dc-m12-add': b.id,
                onClick: function () {
                  var prev = snapshot();
                  api.pushUndo(function () { restore(prev); });
                  state.pipeline.push(b.id);
                  state.lastRunResults = null;
                  api.setFeedback('info', 'Blok "' + b.label + '" toegevoegd aan workflow.');
                  render();
                }
              },
              inPipe ? 'In workflow' : '+ Voeg toe'
            )
          ])
        );
      });
      palPanel.appendChild(palList);

      // Right: Active Executable Pipeline + Test Case Runner
      var pipePanel = api.el('div', { className: 'dc-eng__panel' }, [
        api.el('h3', { className: 'dc-eng__panel-title' }, '2. Jouw uitvoerbare workflow (' + state.pipeline.length + ' stappen)')
      ]);
      var pipeList = api.el('div', { className: 'dc-eng__list', 'data-dc-m12-pipeline': 'true' });

      if (state.pipeline.length === 0) {
        pipeList.appendChild(api.el('div', { className: 'dc-empty-state' }, 'Klik links op "+ Voeg toe" om je stroomschema op te bouwen.'));
      } else {
        state.pipeline.forEach(function (bid, idx) {
          var b = getBlock(bid);
          if (!b) return;
          var kindCls = b.kind === 'condition' ? 'dc-m12__block--condition' : b.kind === 'human' ? 'dc-m12__block--human' : 'dc-m12__block--action';
          if (state.lastRunResults && state.lastRunResults.allCasesPass) kindCls += ' dc-m12__block--running';

          pipeList.appendChild(
            api.el('div', { className: 'dc-m12__block ' + kindCls, 'data-dc-m12-step': bid }, [
              api.el('span', null, [api.el('strong', null, (idx + 1) + '. '), b.label]),
              api.el('div', { className: 'dc-eng__meta' }, [
                api.el(
                  'button',
                  {
                    type: 'button',
                    className: 'dc-btn dc-btn--ghost dc-btn--sm',
                    disabled: idx === 0,
                    'aria-label': 'Verplaats ' + b.label + ' omhoog',
                    onClick: function () {
                      var prev = snapshot();
                      api.pushUndo(function () { restore(prev); });
                      var tmp = state.pipeline[idx - 1];
                      state.pipeline[idx - 1] = state.pipeline[idx];
                      state.pipeline[idx] = tmp;
                      state.lastRunResults = null;
                      render();
                    }
                  },
                  '↑'
                ),
                api.el(
                  'button',
                  {
                    type: 'button',
                    className: 'dc-btn dc-btn--ghost dc-btn--sm',
                    disabled: idx === state.pipeline.length - 1,
                    'aria-label': 'Verplaats ' + b.label + ' omlaag',
                    onClick: function () {
                      var prev = snapshot();
                      api.pushUndo(function () { restore(prev); });
                      var tmp = state.pipeline[idx + 1];
                      state.pipeline[idx + 1] = state.pipeline[idx];
                      state.pipeline[idx] = tmp;
                      state.lastRunResults = null;
                      render();
                    }
                  },
                  '↓'
                ),
                api.el(
                  'button',
                  {
                    type: 'button',
                    className: 'dc-btn dc-btn--ghost dc-btn--sm',
                    'aria-label': 'Verwijder ' + b.label,
                    onClick: function () {
                      var prev = snapshot();
                      api.pushUndo(function () { restore(prev); });
                      state.pipeline.splice(idx, 1);
                      state.lastRunResults = null;
                      render();
                    }
                  },
                  '×'
                )
              ])
            ])
          );
        });
      }
      pipePanel.appendChild(pipeList);

      // Test cases output
      if (state.lastRunResults) {
        var resBox = api.el('div', { className: 'dc-eng__list', 'data-dc-m12-results': 'true' });
        state.lastRunResults.results.forEach(function (r) {
          resBox.appendChild(
            api.el('div', { className: 'dc-alert ' + (r.passed ? 'dc-alert--success' : 'dc-alert--error') }, [
              api.el('strong', null, (r.passed ? '✓ ' : '✗ ') + r.label + ' (' + r.input + '): '),
              r.output
            ])
          );
        });
        pipePanel.appendChild(resBox);
      }

      var runBtn = api.el(
        'button',
        {
          type: 'button',
          className: 'dc-btn dc-btn--primary',
          'data-dc-action': 'submit-stage',
          onClick: function () {
            if (state.pipeline.length === 0) {
              state.mistakes += 1;
              api.recordMistake('Voeg eerst blokken toe aan je workflow voordat je de simulatie draait.');
              return;
            }
            var sim = runSimulation();
            state.lastRunResults = sim;
            if (!sim.allCasesPass || !sim.exactOrder) {
              state.mistakes += 1;
              var firstFail = sim.results.find(function (r) { return !r.passed; });
              api.recordMistake(
                firstFail
                  ? firstFail.label + ' mislukt: ' + firstFail.output
                  : 'De volgorde van de stappen klopt nog niet helemaal. Controleer start, beslispunt, menselijke controle en eindactie.'
              );
              render();
              return;
            }
            state.completed = true;
            var score = Math.max(60, 100 - state.mistakes * 10);
            api.completeStage({
              score: score,
              maxScore: 100,
              mistakes: state.mistakes,
              summary: cfg.successSummary || 'Alle praktijk-testcases geslaagd! Je algoritme en automatisering werken logisch en veilig.'
            });
          }
        },
        '▶ Simulatie uitvoeren & testen'
      );
      pipePanel.appendChild(api.el('div', { className: 'dc-eng__actions' }, [runBtn]));

      root.appendChild(api.el('div', { className: 'dc-eng__split' }, [palPanel, pipePanel]));
      containerEl.appendChild(root);
    }

    render();

    return {
      reset: function () {
        state.pipeline = Array.isArray(cfg.initialPipeline) ? cfg.initialPipeline.slice() : [];
        state.lastRunResults = null;
        state.mistakes = 0;
        state.completed = false;
        render();
      },
      getState: function () {
        return {
          pipeline: state.pipeline.slice(),
          completed: state.completed
        };
      }
    };
  }

  DigComp.Engines.register('m12', factory);
})(typeof window !== 'undefined' ? window : globalThis);
