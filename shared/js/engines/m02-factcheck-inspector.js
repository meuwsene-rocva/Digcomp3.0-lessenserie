/**
 * Engine M02: Factcheck & Deepfake Inspector (DigComp 3.0 — 1.2)
 * Interactieve verificatiewerkbank: studenten draaien onderzoekstools (domeincheck, metadata, broncheck, AI/framing-scan),
 * markeren concrete bewijsaanwijzingen direct in het bericht en kiezen het onderbouwde oordeel + pre-/debunk-actie.
 */
(function (global) {
  'use strict';

  var DigComp = (global.DigComp = global.DigComp || {});

  function factory(containerEl, stageConfig, api) {
    var cfg = stageConfig || {};
    var cases = Array.isArray(cfg.cases) ? cfg.cases : [];

    var state = {
      activeIndex: 0,
      toolsRun: {}, // caseId -> { toolId: true }
      taggedClues: {}, // caseId -> { clueId: true }
      verdicts: {}, // caseId -> verdictKey
      actions: {}, // caseId -> actionKey
      solvedCases: {}, // caseId -> true
      mistakes: 0,
      completed: false
    };

    function snapshot() {
      return JSON.parse(JSON.stringify(state));
    }

    function restore(snap) {
      Object.assign(state, snap);
      render();
    }

    function render() {
      DigComp.clearNode(containerEl);
      var solvedCount = Object.keys(state.solvedCases).length;
      api.setProgress(solvedCount, Math.max(1, cases.length));

      var root = api.el('div', { className: 'dc-eng', 'data-dc-engine-widget': 'm02' });

      root.appendChild(
        api.el('div', { className: 'dc-eng__brief' }, [
          api.el('strong', null, (cfg.missionTitle || 'Factcheck-Dossier') + ': '),
          cfg.instruction || 'Onderzoek elk bericht met de verificatietools, klik op verdachte of bevestigende aanwijzingen in de tekst en leg je oordeel vast.'
        ])
      );

      // Case tabs
      if (cases.length > 1) {
        var tabBar = api.el('div', { className: 'dc-eng__toolbar', role: 'tablist', 'aria-label': 'Te controleren bronnen' });
        cases.forEach(function (c, idx) {
          var isDone = Boolean(state.solvedCases[c.id]);
          var isActive = idx === state.activeIndex;
          tabBar.appendChild(
            api.el(
              'button',
              {
                type: 'button',
                role: 'tab',
                'aria-selected': isActive ? 'true' : 'false',
                className: 'dc-btn dc-btn--sm ' + (isActive ? 'dc-btn--primary' : isDone ? 'dc-btn--secondary' : 'dc-btn--ghost'),
                onClick: function () {
                  state.activeIndex = idx;
                  render();
                }
              },
              (isDone ? '✓ ' : '') + (idx + 1) + '. ' + c.shortTitle
            )
          );
        });
        root.appendChild(tabBar);
      }

      var cur = cases[state.activeIndex];
      if (!cur) {
        containerEl.appendChild(root);
        return;
      }

      var curTools = state.toolsRun[cur.id] || {};
      var curTagged = state.taggedClues[cur.id] || {};
      var curVerdict = state.verdicts[cur.id] || '';
      var curAction = state.actions[cur.id] || '';

      // Left panel: Interactive Artifact with clickable clue segments
      var artifactPanel = api.el('div', { className: 'dc-eng__panel' }, [
        api.el('h3', { className: 'dc-eng__panel-title' }, [
          cur.title,
          api.el('span', { className: 'dc-eng__pill' }, cur.channel || 'Artikel / Post')
        ]),
        api.el('div', { className: 'dc-eng__meta' }, [
          api.el('span', null, 'Afzender: ' + (cur.author || 'Onbekend')),
          api.el('span', null, '· Datum: ' + (cur.date || 'Onbekend')),
          api.el('span', null, '· URL: ' + (cur.domain || 'n.v.t.'))
        ])
      ]);

      // Optional inline SVG visual cue (e.g. deepfake/chart artifact)
      if (cur.visualNote) {
        var svg = api.svgEl('svg', { viewBox: '0 0 360 90', width: '100%', height: '90', role: 'img', 'aria-label': cur.visualNote }, [
          api.svgEl('rect', { x: '2', y: '2', width: '356', height: '86', rx: '8', fill: '#f1f5f9', stroke: '#94a3b8' }),
          api.svgEl('text', { x: '16', y: '34', fill: '#0f172a', 'font-size': '13', 'font-weight': 'bold' }, cur.visualTitle || 'Visueel bijlage-inspectie'),
          api.svgEl('text', { x: '16', y: '60', fill: '#334155', 'font-size': '11' }, cur.visualNote)
        ]);
        artifactPanel.appendChild(svg);
      }

      // Clickable clue paragraphs
      var bodyBox = api.el('div', { className: 'dc-eng__list' });
      bodyBox.appendChild(
        api.el('p', { className: 'dc-eng__meta', style: { margin: '0' } }, 'Klik op opvallende aanwijzingen (bewijs / rode vlaggen) in het bericht hieronder:')
      );
      (cur.segments || []).forEach(function (seg) {
        if (seg.clueId) {
          var tagged = Boolean(curTagged[seg.clueId]);
          bodyBox.appendChild(
            api.el(
              'button',
              {
                type: 'button',
                className: 'dc-m02__clue' + (tagged ? ' dc-m02__clue--tagged' : ''),
                'aria-pressed': tagged ? 'true' : 'false',
                'data-dc-m02-clue': seg.clueId,
                onClick: function () {
                  var prev = snapshot();
                  api.pushUndo(function () { restore(prev); });
                  if (!state.taggedClues[cur.id]) state.taggedClues[cur.id] = {};
                  if (state.taggedClues[cur.id][seg.clueId]) {
                    delete state.taggedClues[cur.id][seg.clueId];
                  } else {
                    state.taggedClues[cur.id][seg.clueId] = true;
                  }
                  render();
                }
              },
              (tagged ? '🔎 [GEMARKEERD] ' : '') + seg.text
            )
          );
        } else {
          bodyBox.appendChild(api.el('p', { style: { margin: '0' } }, seg.text));
        }
      });
      artifactPanel.appendChild(bodyBox);

      // Right panel: Diagnostic Tools + Verdict & Action
      var toolsPanel = api.el('div', { className: 'dc-eng__panel' }, [
        api.el('h3', { className: 'dc-eng__panel-title' }, 'Onderzoekstools uitvoeren')
      ]);

      var toolButtonsRow = api.el('div', { className: 'dc-eng__meta' });
      var toolOutputList = api.el('div', { className: 'dc-eng__list' });
      (cur.tools || []).forEach(function (tool) {
        var ran = Boolean(curTools[tool.id]);
        toolButtonsRow.appendChild(
          api.el(
            'button',
            {
              type: 'button',
              className: 'dc-btn dc-btn--sm ' + (ran ? 'dc-btn--primary' : 'dc-btn--secondary'),
              'data-dc-m02-tool': tool.id,
              onClick: function () {
                var prev = snapshot();
                api.pushUndo(function () { restore(prev); });
                if (!state.toolsRun[cur.id]) state.toolsRun[cur.id] = {};
                state.toolsRun[cur.id][tool.id] = true;
                api.setFeedback('info', 'Tool "' + tool.label + '" uitgevoerd. Bekijk het resultaat in het onderzoekslog.');
                render();
              }
            },
            (ran ? '✓ ' : '▶ ') + tool.label
          )
        );
        if (ran) {
          toolOutputList.appendChild(
            api.el('div', { className: 'dc-m02__tool-output' }, '[' + tool.label + '] ' + tool.result)
          );
        }
      });
      toolsPanel.appendChild(toolButtonsRow);
      if (toolOutputList.childNodes.length === 0) {
        toolOutputList.appendChild(api.el('p', { className: 'dc-eng__meta' }, 'Voer minstens één verificatietool uit om verborgen metadata en brondata zichtbaar te maken.'));
      }
      toolsPanel.appendChild(toolOutputList);

      // Verdict select + Response action select
      var verdictSel = api.el(
        'select',
        {
          className: 'dc-select',
          'aria-label': 'Betrouwbaarheidsoordeel',
          'data-dc-m02-verdict': cur.id,
          onChange: function (ev) {
            var prev = snapshot();
            api.pushUndo(function () { restore(prev); });
            state.verdicts[cur.id] = ev.target.value;
            render();
          }
        },
        [api.el('option', { value: '' }, '-- Kies je onderbouwde oordeel --')].concat(
          (cur.verdictOptions || [
            { value: 'reliable', label: 'Betrouwbaar & geverifieerd' },
            { value: 'misleading', label: 'Misleidend / onvolledig / verouderd' },
            { value: 'fake_ai', label: 'Nep / AI-gemanipuleerd / desinformatie' }
          ]).map(function (opt) {
            var attrs = { value: opt.value };
            if (curVerdict === opt.value) attrs.selected = true;
            return api.el('option', attrs, opt.label);
          })
        )
      );

      var actionSel = api.el(
        'select',
        {
          className: 'dc-select',
          'aria-label': 'Vervolgactie op de werkvloer',
          'data-dc-m02-action': cur.id,
          onChange: function (ev) {
            var prev = snapshot();
            api.pushUndo(function () { restore(prev); });
            state.actions[cur.id] = ev.target.value;
            render();
          }
        },
        [api.el('option', { value: '' }, '-- Kies je vervolgactie --')].concat(
          (cur.actionOptions || [
            { value: 'use', label: 'Gebruiken met bronvermelding' },
            { value: 'verify_first', label: 'Eerst checken bij officiële bron voordat ik deel' },
            { value: 'debunk_block', label: 'Niet delen + collega/klant kort waarschuwen (debunk)' }
          ]).map(function (opt) {
            var attrs = { value: opt.value };
            if (curAction === opt.value) attrs.selected = true;
            return api.el('option', attrs, opt.label);
          })
        )
      );

      toolsPanel.appendChild(api.el('label', null, [api.el('strong', null, '1. Oordeel: '), verdictSel]));
      toolsPanel.appendChild(api.el('label', null, [api.el('strong', null, '2. Actie: '), actionSel]));

      var checkCaseBtn = api.el(
        'button',
        {
          type: 'button',
          className: 'dc-btn dc-btn--primary',
          'data-dc-action': 'submit-stage',
          onClick: function () {
            var minTools = cur.minToolsRequired || 1;
            var ranCount = Object.keys(curTools).length;
            if (ranCount < minTools) {
              state.mistakes += 1;
              api.recordMistake('Voer eerst minstens ' + minTools + ' verificatietool(s) uit om bewijs te verzamelen.');
              return;
            }
            var requiredClues = Array.isArray(cur.requiredClues) ? cur.requiredClues : [];
            var missingClues = requiredClues.filter(function (cid) { return !curTagged[cid]; });
            if (missingClues.length > 0) {
              state.mistakes += 1;
              api.recordMistake('Markeer nog ' + missingClues.length + ' belangrijke aanwijzing(en) in het bericht links door erop te klikken.');
              return;
            }
            if (curVerdict !== cur.correctVerdict) {
              state.mistakes += 1;
              api.recordMistake(cur.verdictFeedback || 'Je oordeel klopt nog niet met de resultaten uit de onderzoekstools. Controleer domein, datum en bron.');
              return;
            }
            if (cur.correctAction && curAction !== cur.correctAction) {
              state.mistakes += 1;
              api.recordMistake(cur.actionFeedback || 'Je vervolgactie past nog niet bij het risico van dit bericht.');
              return;
            }

            state.solvedCases[cur.id] = true;
            var allSolved = cases.every(function (c) { return Boolean(state.solvedCases[c.id]); });
            if (allSolved) {
              state.completed = true;
              var score = Math.max(60, 100 - state.mistakes * 10);
              api.completeStage({
                score: score,
                maxScore: 100,
                mistakes: state.mistakes,
                summary: cfg.successSummary || 'Alle bronnen zijn onderbouwd gefactcheckt met bewijs uit de inspectietools!'
              });
            } else {
              api.setFeedback('success', 'Dossier "' + cur.shortTitle + '" correct beoordeeld! Ga door naar het volgende dossier.');
              for (var n = 0; n < cases.length; n += 1) {
                if (!state.solvedCases[cases[n].id]) {
                  state.activeIndex = n;
                  break;
                }
              }
              render();
            }
          }
        },
        state.solvedCases[cur.id] ? '✓ Dossier geverifieerd' : 'Bevestig factcheck-oordeel'
      );

      toolsPanel.appendChild(api.el('div', { className: 'dc-eng__actions' }, [checkCaseBtn]));

      root.appendChild(api.el('div', { className: 'dc-eng__split' }, [artifactPanel, toolsPanel]));
      containerEl.appendChild(root);
    }

    render();

    return {
      reset: function () {
        state.activeIndex = 0;
        state.toolsRun = {};
        state.taggedClues = {};
        state.verdicts = {};
        state.actions = {};
        state.solvedCases = {};
        state.mistakes = 0;
        state.completed = false;
        render();
      },
      getState: function () {
        return {
          activeIndex: state.activeIndex,
          solvedCount: Object.keys(state.solvedCases).length,
          totalCases: cases.length,
          completed: state.completed
        };
      }
    };
  }

  DigComp.Engines.register('m02', factory);
})(typeof window !== 'undefined' ? window : globalThis);
