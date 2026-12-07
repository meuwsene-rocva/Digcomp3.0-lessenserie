/**
 * Engine M06: Deelrechten-Matrix & AVG-Redactor (DigComp 3.0 — 2.2 & 4.2)
 * Interactieve toegangsmatrix (Geen/Bekijken/Reageren/Bewerken/Beheerder), publieke link-instelling,
 * én een live AVG-documentredactor waarin studenten gevoelige persoonsgegevens (BSN, IBAN, medisch)
 * aanklikken om te anonimiseren voordat ze delen.
 */
(function (global) {
  'use strict';

  var DigComp = (global.DigComp = global.DigComp || {});

  function factory(containerEl, stageConfig, api) {
    var cfg = stageConfig || {};
    var users = Array.isArray(cfg.users) ? cfg.users : [];
    var docSegments = Array.isArray(cfg.documentSegments) ? cfg.documentSegments : [];
    var hasLinkPolicy = Boolean(cfg.expectedLinkPolicy);

    var state = {
      perms: {}, // userId -> 'none'|'view'|'comment'|'edit'|'admin'
      linkPolicy: cfg.initialLinkPolicy || 'public_edit',
      redacted: {}, // segId -> true
      mistakes: 0,
      completed: false
    };

    users.forEach(function (u) {
      state.perms[u.id] = u.initialPerm || 'edit';
    });

    function snapshot() {
      return JSON.parse(JSON.stringify(state));
    }

    function restore(snap) {
      Object.assign(state, snap);
      render();
    }

    function computeRiskAndProgress() {
      var total = users.length + (hasLinkPolicy ? 1 : 0);
      var correct = 0;
      users.forEach(function (u) {
        if (state.perms[u.id] === u.expectedPerm) correct += 1;
      });
      if (hasLinkPolicy && state.linkPolicy === cfg.expectedLinkPolicy) correct += 1;

      var sensitiveSegs = docSegments.filter(function (s) { return s.mustRedact; });
      var nonSensitiveSegs = docSegments.filter(function (s) { return s.segId && !s.mustRedact; });
      total += sensitiveSegs.length;
      sensitiveSegs.forEach(function (s) {
        if (state.redacted[s.segId]) correct += 1;
      });
      var overRedacted = nonSensitiveSegs.filter(function (s) { return state.redacted[s.segId]; }).length;
      var safePct = Math.max(0, Math.round(((correct - overRedacted * 0.5) / Math.max(1, total)) * 100));
      return { done: correct, total: Math.max(1, total), safePct: Math.min(100, safePct), overRedacted: overRedacted };
    }

    function render() {
      DigComp.clearNode(containerEl);
      var metrics = computeRiskAndProgress();
      api.setProgress(metrics.done, metrics.total);

      var root = api.el('div', { className: 'dc-eng', 'data-dc-engine-widget': 'm06' });

      root.appendChild(
        api.el('div', { className: 'dc-eng__brief' }, [
          api.el('strong', null, (cfg.missionTitle || 'Deelrechten & AVG-Controle') + ': '),
          cfg.instruction || 'Stel per rol de minimale benodigde rechten in (least privilege), beperk de deellink en klik gevoelige persoonsgegevens zwart.'
        ])
      );

      // Live privacy safety meter
      root.appendChild(
        api.el('div', { className: 'dc-eng__toolbar' }, [
          api.el('strong', null, 'AVG-Veiligheidsscore: ' + metrics.safePct + '%'),
          api.el('div', { className: 'dc-meter', style: { flex: '1 1 200px' } }, [
            api.el('div', { className: 'dc-meter__bar' }, [
              api.el('div', { className: 'dc-meter__fill', style: { width: metrics.safePct + '%' } })
            ])
          ])
        ])
      );

      // Left: Permissions matrix
      var permPanel = api.el('div', { className: 'dc-eng__panel' }, [
        api.el('h3', { className: 'dc-eng__panel-title' }, '1. Toegangsrechten & Deellink')
      ]);

      if (hasLinkPolicy) {
        var linkSel = api.el(
          'select',
          {
            className: 'dc-select',
            'aria-label': 'Instelling voor deellink',
            'data-dc-m06-link': 'true',
            onChange: function (ev) {
              var prev = snapshot();
              api.pushUndo(function () { restore(prev); });
              state.linkPolicy = ev.target.value;
              api.setFeedback('info', 'Deellink-instelling gewijzigd.');
              render();
            }
          },
          [
            { v: 'public_edit', l: 'Iedereen met link mag bewerken (hoog risico!)' },
            { v: 'public_view', l: 'Iedereen met link mag bekijken' },
            { v: 'org_view', l: 'Alleen eigen organisatie mag bekijken' },
            { v: 'restricted', l: 'Uit / Alleen expliciet uitgenodigde personen' }
          ].map(function (opt) {
            var a = { value: opt.v };
            if (state.linkPolicy === opt.v) a.selected = true;
            return api.el('option', a, opt.l);
          })
        );
        permPanel.appendChild(
          api.el('div', { className: 'dc-eng__toggle-row' }, [
            api.el('strong', null, 'Algemene deellink'),
            linkSel
          ])
        );
      }

      var userList = api.el('div', { className: 'dc-eng__list' });
      users.forEach(function (u) {
        var sel = api.el(
          'select',
          {
            className: 'dc-select',
            'aria-label': 'Rechten voor ' + u.name,
            'data-dc-m06-user': u.id,
            onChange: function (ev) {
              var prev = snapshot();
              api.pushUndo(function () { restore(prev); });
              state.perms[u.id] = ev.target.value;
              render();
            }
          },
          [
            { v: 'none', l: 'Geen toegang' },
            { v: 'view', l: 'Alleen bekijken' },
            { v: 'comment', l: 'Reageren / opmerkingen' },
            { v: 'edit', l: 'Bewerken' },
            { v: 'admin', l: 'Beheerder' }
          ].map(function (opt) {
            var a = { value: opt.v };
            if (state.perms[u.id] === opt.v) a.selected = true;
            return api.el('option', a, opt.l);
          })
        );
        userList.appendChild(
          api.el('div', { className: 'dc-eng__toggle-row' }, [
            api.el('div', null, [
              api.el('strong', null, u.name),
              api.el('div', { className: 'dc-eng__meta' }, u.role || '')
            ]),
            sel
          ])
        );
      });
      permPanel.appendChild(userList);

      // Right: Interactive AVG PII Document Redactor
      var docPanel = api.el('div', { className: 'dc-eng__panel' }, [
        api.el('h3', { className: 'dc-eng__panel-title' }, cfg.documentTitle || '2. AVG-Redactor (klik persoonsgegevens zwart)')
      ]);

      if (docSegments.length > 0) {
        docPanel.appendChild(
          api.el('p', { className: 'dc-eng__meta', style: { margin: '0' } }, 'Klik op gemarkeerde velden om gevoelige persoonsgegevens (BSN, medisch, IBAN, privénummer) te anonimiseren. Laat noodzakelijke werkgegevens zichtbaar.')
        );
        var docBox = api.el('div', { className: 'dc-m06__doc' });
        docSegments.forEach(function (seg) {
          if (seg.segId) {
            var isRedacted = Boolean(state.redacted[seg.segId]);
            docBox.appendChild(
              api.el(
                'button',
                {
                  type: 'button',
                  className: 'dc-m06__pii-btn' + (isRedacted ? ' dc-m06__pii-btn--redacted' : ''),
                  'aria-pressed': isRedacted ? 'true' : 'false',
                  'data-dc-m06-redact': seg.segId,
                  onClick: function () {
                    var prev = snapshot();
                    api.pushUndo(function () { restore(prev); });
                    if (state.redacted[seg.segId]) {
                      delete state.redacted[seg.segId];
                    } else {
                      state.redacted[seg.segId] = true;
                    }
                    render();
                  }
                },
                isRedacted ? '[GEANONIMISEERD]' : seg.text
              )
            );
          } else {
            docBox.appendChild(document.createTextNode(seg.text));
          }
        });
        docPanel.appendChild(docBox);
      } else {
        docPanel.appendChild(
          api.el('p', null, 'Controleer links alle gebruikersrechten en de deellink-instelling volgens het principe van minimale toegang (least privilege).')
        );
      }

      var submitBtn = api.el(
        'button',
        {
          type: 'button',
          className: 'dc-btn dc-btn--primary',
          'data-dc-action': 'submit-stage',
          onClick: function () {
            if (hasLinkPolicy && state.linkPolicy !== cfg.expectedLinkPolicy) {
              state.mistakes += 1;
              api.recordMistake(cfg.linkErrorHint || 'De deellink staat nog te ruim of te streng ingesteld. Controleer wie het document echt mag openen.');
              return;
            }
            for (var i = 0; i < users.length; i += 1) {
              var u = users[i];
              if (state.perms[u.id] !== u.expectedPerm) {
                state.mistakes += 1;
                api.recordMistake(u.errorHint || 'Rechten voor "' + u.name + '" kloppen nog niet. Pas het principe van minimale rechten toe.');
                return;
              }
            }
            for (var s = 0; s < docSegments.length; s += 1) {
              var seg = docSegments[s];
              if (seg.mustRedact && !state.redacted[seg.segId]) {
                state.mistakes += 1;
                api.recordMistake('Gevoelig persoonsgegeven ("' + seg.text + '") is nog zichtbaar! Klik erop om dit volgens de AVG te anonimiseren.');
                return;
              }
              if (seg.segId && !seg.mustRedact && state.redacted[seg.segId]) {
                state.mistakes += 1;
                api.recordMistake('"' + seg.text + '" is een noodzakelijk zakelijk/operationeel gegeven en mag zichtbaar blijven. Klik er opnieuw op om het terug te zetten.');
                return;
              }
            }
            state.completed = true;
            var score = Math.max(60, 100 - state.mistakes * 10);
            api.completeStage({
              score: score,
              maxScore: 100,
              mistakes: state.mistakes,
              summary: cfg.successSummary || 'Veilig gedeeld! Alle rechten staan op minimaal noodzakelijk en alle persoonsgegevens zijn AVG-proof afgeschermd.'
            });
          }
        },
        'Controleer rechten & veilig delen'
      );

      docPanel.appendChild(api.el('div', { className: 'dc-eng__actions' }, [submitBtn]));
      root.appendChild(api.el('div', { className: 'dc-eng__split' }, [permPanel, docPanel]));
      containerEl.appendChild(root);
    }

    render();

    return {
      reset: function () {
        state.linkPolicy = cfg.initialLinkPolicy || 'public_edit';
        state.redacted = {};
        state.mistakes = 0;
        state.completed = false;
        users.forEach(function (u) { state.perms[u.id] = u.initialPerm || 'edit'; });
        render();
      },
      getState: function () {
        return {
          perms: Object.assign({}, state.perms),
          linkPolicy: state.linkPolicy,
          redacted: Object.keys(state.redacted),
          completed: state.completed
        };
      }
    };
  }

  DigComp.Engines.register('m06', factory);
})(typeof window !== 'undefined' ? window : globalThis);
