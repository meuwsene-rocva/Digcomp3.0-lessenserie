/**
 * Engine M16: Helpdesk, Assistive Tech & DigComp-Kompas (DigComp 3.0 — 5.1, 5.2, 5.4)
 * Multifunctionele Pijler-5 praktijksimulator met 3 realistische modi:
 *  - mode "diagnostics" (5.1): voer live systeemprobes uit (kabel/netwerk/driver/rechten), vind de grondoorzaak en kies herstelstappen.
 *  - mode "assistive" (5.2): configureer toegankelijkheid & assistieve technologie (schermlezer, spraak-naar-tekst, ondertiteling, contrast, sneltoetsen) voor echte collega-persona's.
 *  - mode "compass" (5.4): analyseer digitale vaardigheidstekorten en stel een concreet leer- en ontwikkelplan samen.
 */
(function (global) {
  'use strict';

  var DigComp = (global.DigComp = global.DigComp || {});

  function factory(containerEl, stageConfig, api) {
    var cfg = stageConfig || {};
    var mode = cfg.mode || 'diagnostics';
    var probes = Array.isArray(cfg.probes) ? cfg.probes : [];
    var tools = Array.isArray(cfg.tools) ? cfg.tools : [];
    var rootCauseOptions = Array.isArray(cfg.rootCauseOptions) ? cfg.rootCauseOptions : [];
    var fixSteps = Array.isArray(cfg.fixSteps) ? cfg.fixSteps : [];

    var state = {
      probesRun: {},
      selectedTools: {},
      selectedRootCause: '',
      selectedFixes: {},
      mistakes: 0,
      completed: false
    };

    tools.forEach(function (t) {
      if (t.initialEnabled) state.selectedTools[t.id] = true;
    });

    function snapshot() {
      return JSON.parse(JSON.stringify(state));
    }

    function restore(snap) {
      Object.assign(state, snap);
      render();
    }

    function computeProgress() {
      if (mode === 'diagnostics') {
        var reqProbes = Math.min(probes.length, cfg.minProbesRequired || 2);
        var ran = Math.min(reqProbes, Object.keys(state.probesRun).length);
        var rcOk = !cfg.correctRootCause || state.selectedRootCause === cfg.correctRootCause ? 1 : 0;
        var reqFixes = fixSteps.filter(function (f) { return f.required; });
        var fixOk = reqFixes.filter(function (f) { return state.selectedFixes[f.id]; }).length;
        return { done: ran + rcOk + fixOk, total: Math.max(1, reqProbes + 1 + reqFixes.length) };
      }
      // assistive or compass
      var total = tools.length;
      var done = 0;
      tools.forEach(function (t) {
        if (Boolean(state.selectedTools[t.id]) === Boolean(t.expectedEnabled)) done += 1;
      });
      return { done: done, total: Math.max(1, total) };
    }

    function render() {
      DigComp.clearNode(containerEl);
      var prog = computeProgress();
      api.setProgress(prog.done, prog.total);

      var root = api.el('div', { className: 'dc-eng', 'data-dc-engine-widget': 'm16', 'data-dc-m16-mode': mode });

      root.appendChild(
        api.el('div', { className: 'dc-eng__brief' }, [
          api.el('strong', null, (cfg.missionTitle || 'Helpdesk & Werkplek-Lab') + ': '),
          cfg.instruction || 'Voer systematische controles uit en kies de best passende technische oplossing of ondersteuning.'
        ])
      );

      if (mode === 'diagnostics') {
        // Left: Ticket & Live Diagnostic Probes
        var diagPanel = api.el('div', { className: 'dc-eng__panel' }, [
          api.el('h3', { className: 'dc-eng__panel-title' }, '1. Storingsticket & Live Diagnose'),
          cfg.ticketText ? api.el('div', { className: 'dc-alert dc-alert--info' }, cfg.ticketText) : null
        ]);

        var probeBtns = api.el('div', { className: 'dc-eng__meta' });
        var consoleLog = api.el('div', { className: 'dc-eng__list' });
        probes.forEach(function (pr) {
          var ran = Boolean(state.probesRun[pr.id]);
          probeBtns.appendChild(
            api.el(
              'button',
              {
                type: 'button',
                className: 'dc-btn dc-btn--sm ' + (ran ? 'dc-btn--primary' : 'dc-btn--secondary'),
                'data-dc-m16-probe': pr.id,
                onClick: function () {
                  var prev = snapshot();
                  api.pushUndo(function () { restore(prev); });
                  state.probesRun[pr.id] = true;
                  api.setFeedback('info', 'Diagnose "' + pr.label + '" uitgevoerd.');
                  render();
                }
              },
              (ran ? '✓ ' : '▶ ') + pr.label
            )
          );
          if (ran) {
            consoleLog.appendChild(api.el('div', { className: 'dc-m02__tool-output' }, '$ ' + pr.label + '\n→ ' + pr.output));
          }
        });
        diagPanel.appendChild(probeBtns);
        if (consoleLog.childNodes.length === 0) {
          consoleLog.appendChild(api.el('p', { className: 'dc-eng__meta' }, 'Klik op de diagnoseknoppen hierboven om live systeemuitvoer op te halen.'));
        }
        diagPanel.appendChild(consoleLog);

        // Right: Root Cause + Repair Actions
        var fixPanel = api.el('div', { className: 'dc-eng__panel' }, [
          api.el('h3', { className: 'dc-eng__panel-title' }, '2. Oorzaak & Herstelacties')
        ]);

        if (rootCauseOptions.length > 0) {
          var rcSel = api.el(
            'select',
            {
              className: 'dc-select',
              'aria-label': 'Grondoorzaak van de storing',
              'data-dc-m16-rootcause': 'true',
              onChange: function (ev) {
                var prev = snapshot();
                api.pushUndo(function () { restore(prev); });
                state.selectedRootCause = ev.target.value;
                render();
              }
            },
            [api.el('option', { value: '' }, '-- Kies de waarschijnlijke oorzaak --')].concat(
              rootCauseOptions.map(function (opt) {
                var a = { value: opt.value };
                if (state.selectedRootCause === opt.value) a.selected = true;
                return api.el('option', a, opt.label);
              })
            )
          );
          fixPanel.appendChild(api.el('label', null, [api.el('strong', null, 'Diagnose (grondoorzaak): '), rcSel]));
        }

        if (fixSteps.length > 0) {
          fixPanel.appendChild(api.el('strong', null, 'Selecteer uit te voeren herstelstappen:'));
          var fList = api.el('div', { className: 'dc-eng__list' });
          fixSteps.forEach(function (fs) {
            var on = Boolean(state.selectedFixes[fs.id]);
            var chk = api.el('input', {
              type: 'checkbox',
              id: 'm16-fix-' + fs.id,
              checked: on,
              'data-dc-m16-fix': fs.id,
              onChange: function (ev) {
                var prev = snapshot();
                api.pushUndo(function () { restore(prev); });
                if (ev.target.checked) state.selectedFixes[fs.id] = true;
                else delete state.selectedFixes[fs.id];
                render();
              }
            });
            fList.appendChild(
              api.el('label', { className: 'dc-eng__toggle-row', for: 'm16-fix-' + fs.id }, [
                api.el('span', null, fs.label),
                chk
              ])
            );
          });
          fixPanel.appendChild(fList);
        }

        root.appendChild(api.el('div', { className: 'dc-eng__split' }, [diagPanel, fixPanel]));
      } else {
        // Assistive Tech Configurator (5.2) OR DigComp Learning Compass (5.4)
        var leftCol = api.el('div', { className: 'dc-eng__panel' }, [
          api.el('h3', { className: 'dc-eng__panel-title' }, mode === 'assistive' ? '1. Collega- / Gebruikersprofiel' : '1. Vaardigheidsprofiel & Knelpunten'),
          api.el('div', { className: 'dc-alert dc-alert--info' }, cfg.personaText || cfg.ticketText || '')
        ]);

        if (Array.isArray(cfg.skillBars) && cfg.skillBars.length > 0) {
          cfg.skillBars.forEach(function (sb) {
            leftCol.appendChild(
              api.el('div', null, [
                api.el('div', { className: 'dc-eng__meta' }, [api.el('strong', null, sb.label), api.el('span', null, sb.score + '%')]),
                api.el('div', { className: 'dc-meter' }, [
                  api.el('div', { className: 'dc-meter__bar' }, [
                    api.el('div', { className: 'dc-meter__fill', style: { width: sb.score + '%' } })
                  ])
                ])
              ])
            );
          });
        }

        var rightCol = api.el('div', { className: 'dc-eng__panel' }, [
          api.el('h3', { className: 'dc-eng__panel-title' }, mode === 'assistive' ? '2. Hulpmiddelen & Instellingen activeren' : '2. Leer- & Ontwikkelacties kiezen')
        ]);
        var tList = api.el('div', { className: 'dc-eng__list' });
        tools.forEach(function (t) {
          var on = Boolean(state.selectedTools[t.id]);
          var chk = api.el('input', {
            type: 'checkbox',
            id: 'm16-tool-' + t.id,
            checked: on,
            'data-dc-m16-tool': t.id,
            onChange: function (ev) {
              var prev = snapshot();
              api.pushUndo(function () { restore(prev); });
              if (ev.target.checked) state.selectedTools[t.id] = true;
              else delete state.selectedTools[t.id];
              render();
            }
          });
          tList.appendChild(
            api.el('label', { className: 'dc-eng__toggle-row', for: 'm16-tool-' + t.id }, [
              api.el('div', null, [
                api.el('strong', null, t.label),
                t.detail ? api.el('div', { className: 'dc-eng__meta' }, t.detail) : null
              ]),
              chk
            ])
          );
        });
        rightCol.appendChild(tList);
        root.appendChild(api.el('div', { className: 'dc-eng__split' }, [leftCol, rightCol]));
      }

      var submitBtn = api.el(
        'button',
        {
          type: 'button',
          className: 'dc-btn dc-btn--primary',
          'data-dc-action': 'submit-stage',
          onClick: function () {
            if (mode === 'diagnostics') {
              var minP = Math.min(probes.length, cfg.minProbesRequired || 2);
              if (Object.keys(state.probesRun).length < minP) {
                state.mistakes += 1;
                api.recordMistake('Voer eerst minstens ' + minP + ' diagnosecontroles uit voordat je een conclusie trekt.');
                return;
              }
              if (cfg.correctRootCause && state.selectedRootCause !== cfg.correctRootCause) {
                state.mistakes += 1;
                api.recordMistake(cfg.rootCauseError || 'De gekozen grondoorzaak klopt niet met de uitvoer van je diagnoseprobes.');
                return;
              }
              for (var i = 0; i < fixSteps.length; i += 1) {
                var fs = fixSteps[i];
                var picked = Boolean(state.selectedFixes[fs.id]);
                if (fs.required && !picked) {
                  state.mistakes += 1;
                  api.recordMistake('Je mist nog een essentiële herstelstap: "' + fs.label + '".');
                  return;
                }
                if (!fs.required && picked) {
                  state.mistakes += 1;
                  api.recordMistake('Herstelstap "' + fs.label + '" is onnodig of risicovol: ' + (fs.warning || 'vink deze uit.'));
                  return;
                }
              }
            } else {
              for (var j = 0; j < tools.length; j += 1) {
                var t = tools[j];
                if (Boolean(state.selectedTools[t.id]) !== Boolean(t.expectedEnabled)) {
                  state.mistakes += 1;
                  api.recordMistake(t.errorHint || 'Controleer keuze "' + t.label + '" — past deze echt bij het profiel?');
                  return;
                }
              }
            }
            state.completed = true;
            var score = Math.max(60, 100 - state.mistakes * 10);
            api.completeStage({
              score: score,
              maxScore: 100,
              mistakes: state.mistakes,
              summary: cfg.successSummary || 'Probleem vakkundig opgelost en werkplek optimaal ingericht!'
            });
          }
        },
        mode === 'diagnostics' ? 'Sluit ticket & pas herstel toe' : 'Sla configuratie / actieplan op'
      );

      root.appendChild(api.el('div', { className: 'dc-eng__actions' }, [submitBtn]));
      containerEl.appendChild(root);
    }

    render();

    return {
      reset: function () {
        state.probesRun = {};
        state.selectedTools = {};
        tools.forEach(function (t) { if (t.initialEnabled) state.selectedTools[t.id] = true; });
        state.selectedRootCause = '';
        state.selectedFixes = {};
        state.mistakes = 0;
        state.completed = false;
        render();
      },
      getState: function () {
        return {
          mode: mode,
          probesRun: Object.keys(state.probesRun),
          selectedRootCause: state.selectedRootCause,
          selectedTools: Object.keys(state.selectedTools),
          completed: state.completed
        };
      }
    };
  }

  DigComp.Engines.register('m16', factory);
})(typeof window !== 'undefined' ? window : globalThis);
