/**
 * Engine M08: Digitale Overheid, AVG, Profiel & EU AI Act Desk (DigComp 3.0 — 2.3, 2.6, 4.2)
 * Interactief controlepaneel voor privacy-/app-instellingen, digitale identiteit, AVG/mini-DPIA maatregelen
 * en EU AI Act risicoclassificatie (Verboden / Hoog risico / Beperkt risico / Minimaal risico) met live compliance-meter.
 */
(function (global) {
  'use strict';

  var DigComp = (global.DigComp = global.DigComp || {});

  function factory(containerEl, stageConfig, api) {
    var cfg = stageConfig || {};
    var toggles = Array.isArray(cfg.toggles) ? cfg.toggles : [];
    var classifications = Array.isArray(cfg.classifications) ? cfg.classifications : [];

    var state = {
      toggleValues: {},
      classValues: {},
      mistakes: 0,
      completed: false
    };

    toggles.forEach(function (t) { state.toggleValues[t.id] = Boolean(t.initialValue); });
    classifications.forEach(function (c) { state.classValues[c.id] = c.initialValue || ''; });

    function snapshot() {
      return JSON.parse(JSON.stringify(state));
    }

    function restore(snap) {
      Object.assign(state, snap);
      render();
    }

    function computeProgress() {
      var total = toggles.length + classifications.length;
      var done = 0;
      toggles.forEach(function (t) {
        if (Boolean(state.toggleValues[t.id]) === Boolean(t.expectedValue)) done += 1;
      });
      classifications.forEach(function (c) {
        if (state.classValues[c.id] === c.expectedValue) done += 1;
      });
      return { done: done, total: Math.max(1, total) };
    }

    function render() {
      DigComp.clearNode(containerEl);
      var prog = computeProgress();
      api.setProgress(prog.done, prog.total);
      var pct = Math.round((prog.done / prog.total) * 100);

      var root = api.el('div', { className: 'dc-eng', 'data-dc-engine-widget': 'm08' });

      root.appendChild(
        api.el('div', { className: 'dc-eng__brief' }, [
          api.el('strong', null, (cfg.missionTitle || 'Privacy-, Identiteits- & Compliance-Desk') + ': '),
          cfg.instruction || 'Schakel gevaarlijke instellingen uit, zet nodige bescherming aan en classificeer risico’s op basis van AVG en EU AI Act.'
        ])
      );

      // Live Compliance Meter
      root.appendChild(
        api.el('div', { className: 'dc-eng__toolbar' }, [
          api.el('strong', null, (cfg.meterLabel || 'Compliance- & Beschermingsscore') + ': ' + pct + '%'),
          api.el('div', { className: 'dc-meter', style: { flex: '1 1 200px' } }, [
            api.el('div', { className: 'dc-meter__bar' }, [
              api.el('div', { className: 'dc-meter__fill', style: { width: pct + '%' } })
            ])
          ])
        ])
      );

      var gridChildren = [];

      if (toggles.length > 0) {
        var togPanel = api.el('div', { className: 'dc-eng__panel' }, [
          api.el('h3', { className: 'dc-eng__panel-title' }, cfg.togglesTitle || 'Instellingen & Beschermingsmaatregelen')
        ]);
        var tList = api.el('div', { className: 'dc-eng__list' });
        toggles.forEach(function (t) {
          var checked = Boolean(state.toggleValues[t.id]);
          var chk = api.el('input', {
            type: 'checkbox',
            id: 'm08-tog-' + t.id,
            checked: checked,
            'data-dc-m08-toggle': t.id,
            onChange: function (ev) {
              var prev = snapshot();
              api.pushUndo(function () { restore(prev); });
              state.toggleValues[t.id] = ev.target.checked;
              api.setFeedback('info', t.label + ': ' + (ev.target.checked ? 'AAN' : 'UIT') + '.');
              render();
            }
          });
          tList.appendChild(
            api.el('label', { className: 'dc-eng__toggle-row', for: 'm08-tog-' + t.id }, [
              api.el('div', null, [
                api.el('strong', null, t.label),
                t.detail ? api.el('div', { className: 'dc-eng__meta' }, t.detail) : null
              ]),
              api.el('span', { className: 'dc-eng__meta' }, [
                api.el('span', { className: 'dc-eng__pill ' + (checked ? 'dc-eng__pill--ok' : '') }, checked ? 'AAN' : 'UIT'),
                chk
              ])
            ])
          );
        });
        togPanel.appendChild(tList);
        gridChildren.push(togPanel);
      }

      if (classifications.length > 0) {
        var clsPanel = api.el('div', { className: 'dc-eng__panel' }, [
          api.el('h3', { className: 'dc-eng__panel-title' }, cfg.classificationsTitle || 'Risico- & Regelgevingsbeoordeling')
        ]);
        var cList = api.el('div', { className: 'dc-eng__list' });
        classifications.forEach(function (c) {
          var sel = api.el(
            'select',
            {
              className: 'dc-select',
              'aria-label': c.title,
              'data-dc-m08-class': c.id,
              onChange: function (ev) {
                var prev = snapshot();
                api.pushUndo(function () { restore(prev); });
                state.classValues[c.id] = ev.target.value;
                render();
              }
            },
            [api.el('option', { value: '' }, '-- Kies classificatie / maatregel --')].concat(
              (c.options || []).map(function (opt) {
                var a = { value: opt.value };
                if (state.classValues[c.id] === opt.value) a.selected = true;
                return api.el('option', a, opt.label);
              })
            )
          );
          cList.appendChild(
            api.el('div', { className: 'dc-eng__item-card' }, [
              api.el('strong', null, c.title),
              c.scenario ? api.el('p', { style: { margin: '0', fontSize: '0.88rem' } }, c.scenario) : null,
              sel
            ])
          );
        });
        clsPanel.appendChild(cList);
        gridChildren.push(clsPanel);
      }

      if (gridChildren.length === 2) {
        root.appendChild(api.el('div', { className: 'dc-eng__split' }, gridChildren));
      } else {
        gridChildren.forEach(function (p) { root.appendChild(p); });
      }

      var submitBtn = api.el(
        'button',
        {
          type: 'button',
          className: 'dc-btn dc-btn--primary',
          'data-dc-action': 'submit-stage',
          onClick: function () {
            for (var i = 0; i < toggles.length; i += 1) {
              var t = toggles[i];
              if (Boolean(state.toggleValues[t.id]) !== Boolean(t.expectedValue)) {
                state.mistakes += 1;
                api.recordMistake(t.errorHint || 'Controleer instelling "' + t.label + '" — deze staat nog niet veilig of compliant.');
                return;
              }
            }
            for (var j = 0; j < classifications.length; j += 1) {
              var c = classifications[j];
              if (state.classValues[c.id] !== c.expectedValue) {
                state.mistakes += 1;
                api.recordMistake(c.errorHint || 'De keuze bij "' + c.title + '" klopt nog niet met AVG, digitale rechten of de EU AI Act.');
                return;
              }
            }
            state.completed = true;
            var score = Math.max(60, 100 - state.mistakes * 10);
            api.completeStage({
              score: score,
              maxScore: 100,
              mistakes: state.mistakes,
              summary: cfg.successSummary || 'Alle privacy-, identiteits- en compliance-instellingen zijn aantoonbaar op orde!'
            });
          }
        },
        'Controleer instellingen & compliance'
      );
      root.appendChild(api.el('div', { className: 'dc-eng__actions' }, [submitBtn]));
      containerEl.appendChild(root);
    }

    render();

    return {
      reset: function () {
        state.mistakes = 0;
        state.completed = false;
        toggles.forEach(function (t) { state.toggleValues[t.id] = Boolean(t.initialValue); });
        classifications.forEach(function (c) { state.classValues[c.id] = c.initialValue || ''; });
        render();
      },
      getState: function () {
        return {
          toggleValues: Object.assign({}, state.toggleValues),
          classValues: Object.assign({}, state.classValues),
          completed: state.completed
        };
      }
    };
  }

  DigComp.Engines.register('m08', factory);
})(typeof window !== 'undefined' ? window : globalThis);
