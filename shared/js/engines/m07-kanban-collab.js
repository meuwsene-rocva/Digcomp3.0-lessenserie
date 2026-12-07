/**
 * Engine M07: Kanban & Co-Creatie Versiestudio (DigComp 3.0 — 2.4)
 * Interactief Kanban-taakbord met Pointer + Click-to-Place + Toetsenbord (createTransferController),
 * taaktoewijzing/eigenaarschap en live versieconflict-oplosser voor gedeelde documenten (incl. mens-AI co-redactie).
 */
(function (global) {
  'use strict';

  var DigComp = (global.DigComp = global.DigComp || {});

  function factory(containerEl, stageConfig, api) {
    var cfg = stageConfig || {};
    var columns = cfg.columns || [
      { id: 'backlog', label: 'Te doen' },
      { id: 'doing', label: 'Bezig' },
      { id: 'review', label: 'Controle / Review' },
      { id: 'done', label: 'Klaar' }
    ];
    var initialCards = Array.isArray(cfg.cards) ? cfg.cards : [];
    var conflicts = Array.isArray(cfg.versionConflicts) ? cfg.versionConflicts : [];

    var state = {
      cards: initialCards.map(function (c) {
        return Object.assign({}, c, {
          column: c.initialColumn || 'backlog',
          owner: c.initialOwner || ''
        });
      }),
      resolvedConflicts: {}, // conflictId -> choiceId
      mistakes: 0,
      completed: false
    };

    var transferCtrl = null;

    function snapshot() {
      return JSON.parse(JSON.stringify(state));
    }

    function restore(snap) {
      Object.assign(state, snap);
      render();
    }

    function destroyTransfer() {
      if (transferCtrl && typeof transferCtrl.destroy === 'function') {
        transferCtrl.destroy();
      }
      transferCtrl = null;
    }

    function computeProgress() {
      var total = state.cards.length + conflicts.length;
      var done = 0;
      state.cards.forEach(function (c) {
        var colOk = !c.targetColumn || c.column === c.targetColumn;
        var ownOk = !c.targetOwner || c.owner === c.targetOwner;
        if (colOk && ownOk) done += 1;
      });
      conflicts.forEach(function (cf) {
        if (state.resolvedConflicts[cf.id] === cf.correctChoiceId) done += 1;
      });
      return { done: done, total: Math.max(1, total) };
    }

    function render() {
      destroyTransfer();
      DigComp.clearNode(containerEl);
      var prog = computeProgress();
      api.setProgress(prog.done, prog.total);

      transferCtrl = api.createTransferController({
        onPlace: function (cardId, colId) {
          var card = state.cards.find(function (c) { return c.id === cardId; });
          if (!card || card.column === colId) return false;
          var prev = snapshot();
          api.pushUndo(function () { restore(prev); });
          card.column = colId;
          var colObj = columns.find(function (cl) { return cl.id === colId; });
          api.setFeedback('info', 'Taak "' + card.title + '" verplaatst naar "' + (colObj ? colObj.label : colId) + '".');
          render();
          return true;
        }
      });

      var root = api.el('div', { className: 'dc-eng', 'data-dc-engine-widget': 'm07' });

      root.appendChild(
        api.el('div', { className: 'dc-eng__brief' }, [
          api.el('strong', null, (cfg.missionTitle || 'Team-Taakbord & Versiebeheer') + ': '),
          cfg.instruction || 'Verplaats taakkaarten naar de juiste kolom, wijs eigenaren toe en los openstaande versieconflicten op.'
        ])
      );

      // Kanban board
      var boardEl = api.el('div', { className: 'dc-m07__board' });
      columns.forEach(function (col) {
        var colCards = state.cards.filter(function (c) { return c.column === col.id; });
        var colEl = api.el(
          'div',
          {
            className: 'dc-dropzone dc-m07__col',
            'data-dc-m07-col': col.id
          },
          [
            api.el('div', { className: 'dc-m07__col-head' }, [
              api.el('span', null, col.label),
              api.el('span', { className: 'dc-eng__pill' }, String(colCards.length))
            ])
          ]
        );

        colCards.forEach(function (card) {
          var cardEl = api.el(
            'div',
            {
              className: 'dc-eng__item-card dc-selectable',
              'data-dc-m07-card': card.id
            },
            [
              api.el('strong', null, card.title),
              api.el('div', { className: 'dc-eng__meta' }, card.detail || '')
            ]
          );

          // Owner selector if configured
          if (Array.isArray(cfg.owners) && cfg.owners.length > 0 && card.targetOwner) {
            var ownSel = api.el(
              'select',
              {
                className: 'dc-select',
                'aria-label': 'Eigenaar voor ' + card.title,
                'data-dc-m07-owner': card.id,
                onClick: function (ev) { ev.stopPropagation(); },
                onChange: function (ev) {
                  var prev = snapshot();
                  api.pushUndo(function () { restore(prev); });
                  card.owner = ev.target.value;
                  render();
                }
              },
              [api.el('option', { value: '' }, '-- Kies eigenaar --')].concat(
                cfg.owners.map(function (o) {
                  var a = { value: o };
                  if (card.owner === o) a.selected = true;
                  return api.el('option', a, o);
                })
              )
            );
            cardEl.appendChild(ownSel);
          }

          // Quick accessible column select
          var moveSel = api.el(
            'select',
            {
              className: 'dc-select',
              'aria-label': 'Kolom voor ' + card.title,
              onClick: function (ev) { ev.stopPropagation(); },
              onChange: function (ev) {
                var prev = snapshot();
                api.pushUndo(function () { restore(prev); });
                card.column = ev.target.value;
                render();
              }
            },
            columns.map(function (cl) {
              var a = { value: cl.id };
              if (card.column === cl.id) a.selected = true;
              return api.el('option', a, 'Kolom: ' + cl.label);
            })
          );
          cardEl.appendChild(moveSel);

          transferCtrl.registerItem(cardEl, card.id, 'Taak ' + card.title);
          colEl.appendChild(cardEl);
        });

        transferCtrl.registerZone(colEl, col.id, 'Kolom ' + col.label);
        boardEl.appendChild(colEl);
      });
      root.appendChild(boardEl);

      // Shared document version conflicts
      if (conflicts.length > 0) {
        var confPanel = api.el('div', { className: 'dc-eng__panel' }, [
          api.el('h3', { className: 'dc-eng__panel-title' }, 'Gedeeld document — Versieconflicten & Co-redactie')
        ]);
        conflicts.forEach(function (cf) {
          var chosen = state.resolvedConflicts[cf.id] || '';
          var btnRow = api.el('div', { className: 'dc-eng__list' });
          (cf.choices || []).forEach(function (ch) {
            var active = chosen === ch.id;
            btnRow.appendChild(
              api.el(
                'button',
                {
                  type: 'button',
                  className: 'dc-btn dc-btn--sm ' + (active ? 'dc-btn--primary' : 'dc-btn--secondary'),
                  'aria-pressed': active ? 'true' : 'false',
                  'data-dc-m07-conflict': cf.id + ':' + ch.id,
                  onClick: function () {
                    var prev = snapshot();
                    api.pushUndo(function () { restore(prev); });
                    state.resolvedConflicts[cf.id] = ch.id;
                    api.setFeedback('info', 'Versiekeuze vastgelegd voor "' + cf.section + '".');
                    render();
                  }
                },
                (active ? '✓ ' : '') + ch.label
              )
            );
          });
          confPanel.appendChild(
            api.el('div', { className: 'dc-eng__item-card' }, [
              api.el('strong', null, cf.section),
              api.el('div', { className: 'dc-eng__meta' }, cf.context),
              btnRow
            ])
          );
        });
        root.appendChild(confPanel);
      }

      var submitBtn = api.el(
        'button',
        {
          type: 'button',
          className: 'dc-btn dc-btn--primary',
          'data-dc-action': 'submit-stage',
          onClick: function () {
            for (var i = 0; i < state.cards.length; i += 1) {
              var c = state.cards[i];
              if (c.targetColumn && c.column !== c.targetColumn) {
                state.mistakes += 1;
                api.recordMistake(c.errorHint || 'Taak "' + c.title + '" staat nog in de verkeerde kolom.');
                return;
              }
              if (c.targetOwner && c.owner !== c.targetOwner) {
                state.mistakes += 1;
                api.recordMistake('Kies de juiste verantwoordelijke voor taak "' + c.title + '".');
                return;
              }
            }
            for (var j = 0; j < conflicts.length; j += 1) {
              var cf = conflicts[j];
              if (state.resolvedConflicts[cf.id] !== cf.correctChoiceId) {
                state.mistakes += 1;
                api.recordMistake(cf.errorHint || 'Het versieconflict in "' + cf.section + '" is nog niet veilig/volledig opgelost.');
                return;
              }
            }
            state.completed = true;
            var score = Math.max(60, 100 - state.mistakes * 10);
            api.completeStage({
              score: score,
              maxScore: 100,
              mistakes: state.mistakes,
              summary: cfg.successSummary || 'Top samenwerking! Het taakbord is actueel en alle versieconflicten zijn zuiver samengevoegd.'
            });
          }
        },
        'Controleer bord & versies (' + prog.done + '/' + prog.total + ')'
      );
      root.appendChild(api.el('div', { className: 'dc-eng__actions' }, [submitBtn]));
      containerEl.appendChild(root);
    }

    render();

    return {
      destroy: destroyTransfer,
      reset: function () {
        state.cards = initialCards.map(function (c) {
          return Object.assign({}, c, { column: c.initialColumn || 'backlog', owner: c.initialOwner || '' });
        });
        state.resolvedConflicts = {};
        state.mistakes = 0;
        state.completed = false;
        render();
      },
      getState: function () {
        return {
          cards: state.cards.map(function (c) { return { id: c.id, column: c.column, owner: c.owner }; }),
          resolvedConflicts: Object.assign({}, state.resolvedConflicts),
          completed: state.completed
        };
      }
    };
  }

  DigComp.Engines.register('m07', factory);
})(typeof window !== 'undefined' ? window : globalThis);
