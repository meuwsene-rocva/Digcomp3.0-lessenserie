/**
 * Engine M14: Dark-Pattern Spotter & Digitaal Welzijn (DigComp 3.0 — 4.3 Welzijn ondersteunen)
 * Interactieve live mock-app waarin studenten misleidend ontwerp ("deceptive design" / dark patterns) aanklikken en
 * omzetten naar eerlijk ontwerp, plus een digitaal welzijnspaneel (rusturen, meldingen, recht op onbereikbaarheid,
 * online pesten / omstander-actie) met live welzijnsmeter.
 */
(function (global) {
  'use strict';

  var DigComp = (global.DigComp = global.DigComp || {});

  function factory(containerEl, stageConfig, api) {
    var cfg = stageConfig || {};
    var patterns = Array.isArray(cfg.darkPatterns) ? cfg.darkPatterns : [];
    var wellbeingControls = Array.isArray(cfg.wellbeingControls) ? cfg.wellbeingControls : [];

    var state = {
      fixedPatterns: {}, // id -> true
      controlValues: {}, // id -> bool
      mistakes: 0,
      completed: false
    };

    wellbeingControls.forEach(function (w) {
      state.controlValues[w.id] = Boolean(w.initialValue);
    });

    function snapshot() {
      return JSON.parse(JSON.stringify(state));
    }

    function restore(snap) {
      Object.assign(state, snap);
      render();
    }

    function computeProgress() {
      var badPatterns = patterns.filter(function (p) { return p.isDeceptive; });
      var total = badPatterns.length + wellbeingControls.length;
      var done = 0;
      badPatterns.forEach(function (p) {
        if (state.fixedPatterns[p.id]) done += 1;
      });
      wellbeingControls.forEach(function (w) {
        if (Boolean(state.controlValues[w.id]) === Boolean(w.expectedValue)) done += 1;
      });
      return { done: done, total: Math.max(1, total) };
    }

    function render() {
      DigComp.clearNode(containerEl);
      var prog = computeProgress();
      api.setProgress(prog.done, prog.total);
      var pct = Math.round((prog.done / prog.total) * 100);

      var root = api.el('div', { className: 'dc-eng', 'data-dc-engine-widget': 'm14' });

      root.appendChild(
        api.el('div', { className: 'dc-eng__brief' }, [
          api.el('strong', null, (cfg.missionTitle || 'Digitaal Welzijn & Eerlijk Ontwerp') + ': '),
          cfg.instruction || 'Klik in de simulatie-app op elk misleidend ontwerpelement (deceptive design) om het eerlijk te maken, en stel gezonde welzijnsregels in.'
        ])
      );

      root.appendChild(
        api.el('div', { className: 'dc-eng__toolbar' }, [
          api.el('strong', null, 'Welzijns- & Eerlijk-Ontwerpscore: ' + pct + '%'),
          api.el('div', { className: 'dc-meter', style: { flex: '1 1 200px' } }, [
            api.el('div', { className: 'dc-meter__bar' }, [
              api.el('div', { className: 'dc-meter__fill', style: { width: pct + '%' } })
            ])
          ])
        ])
      );

      var panels = [];

      // Left: Live Mock App with clickable dark patterns
      if (patterns.length > 0) {
        var mockPanel = api.el('div', { className: 'dc-eng__panel' }, [
          api.el('h3', { className: 'dc-eng__panel-title' }, cfg.mockAppTitle || '1. Simulatiescherm — Klik misleidende patronen weg')
        ]);

        var mockBox = api.el('div', { className: 'dc-m14__mock-app' });
        patterns.forEach(function (pat) {
          var fixed = Boolean(state.fixedPatterns[pat.id]);
          mockBox.appendChild(
            api.el(
              'button',
              {
                type: 'button',
                className: 'dc-m14__pattern' + (fixed ? ' dc-m14__pattern--fixed' : ''),
                'aria-pressed': fixed ? 'true' : 'false',
                'data-dc-m14-pattern': pat.id,
                onClick: function () {
                  if (!pat.isDeceptive) {
                    state.mistakes += 1;
                    api.recordMistake('"' + pat.title + '" is géén misleidend ontwerp maar eerlijke, transparante informatie. Laat dit intact!');
                    return;
                  }
                  var prev = snapshot();
                  api.pushUndo(function () { restore(prev); });
                  if (state.fixedPatterns[pat.id]) delete state.fixedPatterns[pat.id];
                  else state.fixedPatterns[pat.id] = true;
                  api.setFeedback(
                    'success',
                    state.fixedPatterns[pat.id]
                      ? 'Deceptive design ontmaskerd (' + (pat.patternType || 'Misleidend ontwerp') + ') en omgezet naar eerlijk ontwerp!'
                      : 'Aanpassing teruggedraaid.'
                  );
                  render();
                }
              },
              [
                api.el('div', { className: 'dc-eng__meta' }, [
                  api.el('strong', null, fixed ? '✓ Eerlijk ontwerp: ' + pat.title : pat.title),
                  fixed ? api.el('span', { className: 'dc-eng__pill dc-eng__pill--ok' }, pat.patternType || 'Hersteld') : null
                ]),
                api.el('span', null, fixed ? pat.ethicalVersion : pat.deceptiveText)
              ]
            )
          );
        });
        mockPanel.appendChild(mockBox);
        panels.push(mockPanel);
      }

      // Right: Digital Wellbeing & Ergonomics / Right-to-disconnect controls
      if (wellbeingControls.length > 0) {
        var wbPanel = api.el('div', { className: 'dc-eng__panel' }, [
          api.el('h3', { className: 'dc-eng__panel-title' }, cfg.wellbeingTitle || '2. Digitaal Welzijn & Gezonde Grenzen')
        ]);
        var wList = api.el('div', { className: 'dc-eng__list' });
        wellbeingControls.forEach(function (w) {
          var checked = Boolean(state.controlValues[w.id]);
          var chk = api.el('input', {
            type: 'checkbox',
            id: 'm14-w-' + w.id,
            checked: checked,
            'data-dc-m14-control': w.id,
            onChange: function (ev) {
              var prev = snapshot();
              api.pushUndo(function () { restore(prev); });
              state.controlValues[w.id] = ev.target.checked;
              render();
            }
          });
          wList.appendChild(
            api.el('label', { className: 'dc-eng__toggle-row', for: 'm14-w-' + w.id }, [
              api.el('div', null, [
                api.el('strong', null, w.label),
                w.detail ? api.el('div', { className: 'dc-eng__meta' }, w.detail) : null
              ]),
              chk
            ])
          );
        });
        wbPanel.appendChild(wList);
        panels.push(wbPanel);
      }

      if (panels.length === 2) {
        root.appendChild(api.el('div', { className: 'dc-eng__split' }, panels));
      } else {
        panels.forEach(function (p) { root.appendChild(p); });
      }

      var submitBtn = api.el(
        'button',
        {
          type: 'button',
          className: 'dc-btn dc-btn--primary',
          'data-dc-action': 'submit-stage',
          onClick: function () {
            var remainingBad = patterns.filter(function (p) { return p.isDeceptive && !state.fixedPatterns[p.id]; });
            if (remainingBad.length > 0) {
              state.mistakes += 1;
              api.recordMistake('Er zitten nog ' + remainingBad.length + ' misleidende ontwerpelement(en) in het scherm (let op neptimers, vooraf aangevinkte vakjes of schuldgevoel-knoppen).');
              return;
            }
            for (var i = 0; i < wellbeingControls.length; i += 1) {
              var w = wellbeingControls[i];
              if (Boolean(state.controlValues[w.id]) !== Boolean(w.expectedValue)) {
                state.mistakes += 1;
                api.recordMistake(w.errorHint || 'Controleer welzijnsinstelling "' + w.label + '".');
                return;
              }
            }
            state.completed = true;
            var score = Math.max(60, 100 - state.mistakes * 10);
            api.completeStage({
              score: score,
              maxScore: 100,
              mistakes: state.mistakes,
              summary: cfg.successSummary || 'Sterk werk! Misleidend ontwerp is geneutraliseerd en gezonde digitale grenzen staan ingesteld.'
            });
          }
        },
        'Controleer welzijn & eerlijk ontwerp (' + prog.done + '/' + prog.total + ')'
      );
      root.appendChild(api.el('div', { className: 'dc-eng__actions' }, [submitBtn]));
      containerEl.appendChild(root);
    }

    render();

    return {
      reset: function () {
        state.fixedPatterns = {};
        state.mistakes = 0;
        state.completed = false;
        wellbeingControls.forEach(function (w) { state.controlValues[w.id] = Boolean(w.initialValue); });
        render();
      },
      getState: function () {
        return {
          fixedPatterns: Object.keys(state.fixedPatterns),
          controlValues: Object.assign({}, state.controlValues),
          completed: state.completed
        };
      }
    };
  }

  DigComp.Engines.register('m14', factory);
})(typeof window !== 'undefined' ? window : globalThis);
