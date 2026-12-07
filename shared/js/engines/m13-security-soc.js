/**
 * Engine M13: Phishing-, Security- & SOC-Console (DigComp 3.0 — 4.1)
 * Interactieve security- en SOC-werkbank: onderzoek verdachte e-mails, SMS'en of SIEM-logregels (incl. uitklapbare headers),
 * markeer concrete IoC-signalen, kies de juiste indammingsactie én configureer live wachtwoordzin-/MFA-/apparaatbeveiliging.
 */
(function (global) {
  'use strict';

  var DigComp = (global.DigComp = global.DigComp || {});

  function scorePassphrase(pw) {
    var s = String(pw || '');
    var score = 0;
    if (s.length >= 12) score += 35;
    else if (s.length >= 8) score += 15;
    if (s.length >= 16) score += 20;
    if (/[a-z]/.test(s) && /[A-Z]/.test(s)) score += 15;
    if (/\d/.test(s)) score += 15;
    if (/[^A-Za-z0-9]/.test(s) || /\s/.test(s.trim())) score += 15;
    if (/^(welkom|wachtwoord|password|123456|qwerty|stage)/i.test(s)) score = Math.min(score, 20);
    return Math.min(100, score);
  }

  function factory(containerEl, stageConfig, api) {
    var cfg = stageConfig || {};
    var alerts = Array.isArray(cfg.alerts) ? cfg.alerts : [];
    var hardening = Array.isArray(cfg.hardeningControls) ? cfg.hardeningControls : [];
    var requirePassphrase = Boolean(cfg.requirePassphrase);

    var state = {
      activeAlertIdx: 0,
      headerOpen: {},
      flaggedIocs: {}, // alertId -> { iocId: true }
      alertActions: {}, // alertId -> actionKey
      hardeningValues: {},
      passphrase: cfg.initialPassphrase || '',
      mistakes: 0,
      completed: false
    };

    hardening.forEach(function (h) {
      state.hardeningValues[h.id] = Boolean(h.initialValue);
    });

    function snapshot() {
      return JSON.parse(JSON.stringify(state));
    }

    function restore(snap) {
      Object.assign(state, snap);
      render();
    }

    function computeProgress() {
      var total = alerts.length + hardening.length + (requirePassphrase ? 1 : 0);
      var done = 0;
      alerts.forEach(function (a) {
        var reqIocs = Array.isArray(a.requiredIocs) ? a.requiredIocs : [];
        var fMap = state.flaggedIocs[a.id] || {};
        var iocsOk = reqIocs.every(function (id) { return Boolean(fMap[id]); });
        if (iocsOk && state.alertActions[a.id] === a.expectedAction) done += 1;
      });
      hardening.forEach(function (h) {
        if (Boolean(state.hardeningValues[h.id]) === Boolean(h.expectedValue)) done += 1;
      });
      if (requirePassphrase && scorePassphrase(state.passphrase) >= 75) done += 1;
      return { done: done, total: Math.max(1, total) };
    }

    function render() {
      DigComp.clearNode(containerEl);
      var prog = computeProgress();
      api.setProgress(prog.done, prog.total);
      var secPct = Math.round((prog.done / prog.total) * 100);

      var root = api.el('div', { className: 'dc-eng', 'data-dc-engine-widget': 'm13' });

      root.appendChild(
        api.el('div', { className: 'dc-eng__brief' }, [
          api.el('strong', null, (cfg.missionTitle || 'Security & Incident Console') + ': '),
          cfg.instruction || 'Inspecteer verdachte berichten en logs, markeer de aanvalssignalen (IoC’s), kies de juiste respons en versterk de apparaatbeveiliging.'
        ])
      );

      root.appendChild(
        api.el('div', { className: 'dc-eng__toolbar' }, [
          api.el('strong', null, 'Beveiligingsstatus: ' + secPct + '%'),
          api.el('div', { className: 'dc-meter', style: { flex: '1 1 200px' } }, [
            api.el('div', { className: 'dc-meter__bar' }, [
              api.el('div', { className: 'dc-meter__fill', style: { width: secPct + '%' } })
            ])
          ])
        ])
      );

      var panels = [];

      // Alerts / Phishing / SOC panel
      if (alerts.length > 0) {
        var alertPanel = api.el('div', { className: 'dc-eng__panel' }, [
          api.el('h3', { className: 'dc-eng__panel-title' }, '1. Meldingen & Phishing/SOC-Inspectie')
        ]);

        if (alerts.length > 1) {
          var tabs = api.el('div', { className: 'dc-eng__meta' });
          alerts.forEach(function (a, idx) {
            var active = idx === state.activeAlertIdx;
            tabs.appendChild(
              api.el(
                'button',
                {
                  type: 'button',
                  className: 'dc-btn dc-btn--sm ' + (active ? 'dc-btn--primary' : 'dc-btn--secondary'),
                  onClick: function () {
                    state.activeAlertIdx = idx;
                    render();
                  }
                },
                (idx + 1) + '. ' + a.shortTitle
              )
            );
          });
          alertPanel.appendChild(tabs);
        }

        var cur = alerts[state.activeAlertIdx];
        if (cur) {
          var fMap = state.flaggedIocs[cur.id] || {};
          alertPanel.appendChild(
            api.el('div', { className: 'dc-eng__item-card' }, [
              api.el('div', { className: 'dc-eng__meta' }, [
                api.el('span', { className: 'dc-eng__pill dc-eng__pill--warn' }, cur.channel || 'E-mail / Log'),
                api.el('span', null, 'Van: ' + (cur.sender || 'onbekend'))
              ]),
              api.el('strong', null, cur.subject || cur.shortTitle),
              cur.technicalHeader
                ? api.el(
                    'button',
                    {
                      type: 'button',
                      className: 'dc-btn dc-btn--ghost dc-btn--sm',
                      'data-dc-m13-header-toggle': cur.id,
                      onClick: function () {
                        state.headerOpen[cur.id] = !state.headerOpen[cur.id];
                        render();
                      }
                    },
                    state.headerOpen[cur.id] ? 'Verberg technische header / URL-inspectie' : '🔍 Inspecteer technische header & echte URL'
                  )
                : null,
              state.headerOpen[cur.id] && cur.technicalHeader
                ? api.el('div', { className: 'dc-m02__tool-output' }, cur.technicalHeader)
                : null
            ])
          );

          // Clickable IoC clues
          var clueBox = api.el('div', { className: 'dc-eng__list' });
          clueBox.appendChild(api.el('span', { className: 'dc-eng__meta' }, 'Klik op verdachte signalen (IoC’s) in het bericht:'));
          (cur.clues || []).forEach(function (cl) {
            var flagged = Boolean(fMap[cl.id]);
            clueBox.appendChild(
              api.el(
                'button',
                {
                  type: 'button',
                  className: 'dc-m02__clue' + (flagged ? ' dc-m02__clue--tagged' : ''),
                  'aria-pressed': flagged ? 'true' : 'false',
                  'data-dc-m13-ioc': cl.id,
                  onClick: function () {
                    var prev = snapshot();
                    api.pushUndo(function () { restore(prev); });
                    if (!state.flaggedIocs[cur.id]) state.flaggedIocs[cur.id] = {};
                    if (state.flaggedIocs[cur.id][cl.id]) delete state.flaggedIocs[cur.id][cl.id];
                    else state.flaggedIocs[cur.id][cl.id] = true;
                    render();
                  }
                },
                (flagged ? '🚩 [IoC] ' : '') + cl.text
              )
            );
          });
          alertPanel.appendChild(clueBox);

          // Action select
          var actSel = api.el(
            'select',
            {
              className: 'dc-select',
              'aria-label': 'Responsactie voor ' + cur.shortTitle,
              'data-dc-m13-action': cur.id,
              onChange: function (ev) {
                var prev = snapshot();
                api.pushUndo(function () { restore(prev); });
                state.alertActions[cur.id] = ev.target.value;
                render();
              }
            },
            [api.el('option', { value: '' }, '-- Kies beveiligingsactie --')].concat(
              (cur.actionOptions || [
                { value: 'quarantine_report', label: 'Niet klikken + in quarantaine zetten & melden bij IT/CERT' },
                { value: 'contain_reset', label: 'Account blokkeren, sessies intrekken & MFA/wachtwoord resetten' },
                { value: 'allow_safe', label: 'Legitiem bericht — veilig doorlaten' }
              ]).map(function (opt) {
                var a = { value: opt.value };
                if (state.alertActions[cur.id] === opt.value) a.selected = true;
                return api.el('option', a, opt.label);
              })
            )
          );
          alertPanel.appendChild(api.el('label', null, [api.el('strong', null, 'Responsactie: '), actSel]));
        }

        panels.push(alertPanel);
      }

      // Hardening + Passphrase panel
      if (hardening.length > 0 || requirePassphrase) {
        var hardPanel = api.el('div', { className: 'dc-eng__panel' }, [
          api.el('h3', { className: 'dc-eng__panel-title' }, '2. Apparaat- & Accountbeveiliging')
        ]);

        if (requirePassphrase) {
          var pwScore = scorePassphrase(state.passphrase);
          var pwPill = api.el(
            'span',
            { className: 'dc-eng__pill ' + (pwScore >= 75 ? 'dc-eng__pill--ok' : 'dc-eng__pill--warn') },
            'Sterkte: ' + pwScore + '%'
          );
          var pwInput = api.el('input', {
            type: 'text',
            className: 'dc-input',
            value: state.passphrase,
            placeholder: 'Typ een sterke wachtwoordzin van ≥ 12 tekens (bijv. BlauweFiets!2026#Stage)',
            'aria-label': 'Nieuwe sterke wachtwoordzin testen',
            'data-dc-m13-passphrase': 'true',
            onInput: function (ev) {
              state.passphrase = ev.target.value;
              var sc = scorePassphrase(state.passphrase);
              pwPill.className = 'dc-eng__pill ' + (sc >= 75 ? 'dc-eng__pill--ok' : 'dc-eng__pill--warn');
              pwPill.textContent = 'Sterkte: ' + sc + '%';
            }
          });
          hardPanel.appendChild(
            api.el('div', { className: 'dc-eng__item-card' }, [
              api.el('label', null, [api.el('strong', null, 'Test een sterke wachtwoordzin (min. 75% sterkte):'), pwInput]),
              api.el('div', { className: 'dc-eng__meta' }, [
                pwPill,
                api.el('button', { type: 'button', className: 'dc-btn dc-btn--ghost dc-btn--sm', onClick: function () { render(); } }, 'Meet sterkte')
              ])
            ])
          );
        }

        hardening.forEach(function (h) {
          var checked = Boolean(state.hardeningValues[h.id]);
          var chk = api.el('input', {
            type: 'checkbox',
            id: 'm13-h-' + h.id,
            checked: checked,
            'data-dc-m13-hardening': h.id,
            onChange: function (ev) {
              var prev = snapshot();
              api.pushUndo(function () { restore(prev); });
              state.hardeningValues[h.id] = ev.target.checked;
              render();
            }
          });
          hardPanel.appendChild(
            api.el('label', { className: 'dc-eng__toggle-row', for: 'm13-h-' + h.id }, [
              api.el('div', null, [
                api.el('strong', null, h.label),
                h.detail ? api.el('div', { className: 'dc-eng__meta' }, h.detail) : null
              ]),
              chk
            ])
          );
        });

        panels.push(hardPanel);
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
            for (var i = 0; i < alerts.length; i += 1) {
              var a = alerts[i];
              var fMap = state.flaggedIocs[a.id] || {};
              var reqIocs = Array.isArray(a.requiredIocs) ? a.requiredIocs : [];
              var missing = reqIocs.filter(function (id) { return !fMap[id]; });
              if (missing.length > 0) {
                state.mistakes += 1;
                state.activeAlertIdx = i;
                api.recordMistake('Markeer eerst alle verdachte signalen (IoC’s) bij "' + a.shortTitle + '".');
                render();
                return;
              }
              if (state.alertActions[a.id] !== a.expectedAction) {
                state.mistakes += 1;
                state.activeAlertIdx = i;
                api.recordMistake(a.errorHint || 'De responsactie bij "' + a.shortTitle + '" past niet bij het beveiligingsrisico.');
                render();
                return;
              }
            }
            if (requirePassphrase && scorePassphrase(state.passphrase) < 75) {
              state.mistakes += 1;
              api.recordMistake('Je wachtwoordzin is nog te zwak (minimaal 12 tekens met hoofdletters, kleine letters, cijfer en symbool/spatie).');
              return;
            }
            for (var j = 0; j < hardening.length; j += 1) {
              var h = hardening[j];
              if (Boolean(state.hardeningValues[h.id]) !== Boolean(h.expectedValue)) {
                state.mistakes += 1;
                api.recordMistake(h.errorHint || 'Controleer beveiligingsinstelling "' + h.label + '".');
                return;
              }
            }
            state.completed = true;
            var score = Math.max(60, 100 - state.mistakes * 10);
            api.completeStage({
              score: score,
              maxScore: 100,
              mistakes: state.mistakes,
              summary: cfg.successSummary || 'Dreigingen ontmaskerd, incident ingedamd en apparaatbeveiliging op peil!'
            });
          }
        },
        'Bevestig beveiligingsacties (' + prog.done + '/' + prog.total + ')'
      );
      root.appendChild(api.el('div', { className: 'dc-eng__actions' }, [submitBtn]));
      containerEl.appendChild(root);
    }

    render();

    return {
      reset: function () {
        state.activeAlertIdx = 0;
        state.headerOpen = {};
        state.flaggedIocs = {};
        state.alertActions = {};
        state.passphrase = cfg.initialPassphrase || '';
        state.mistakes = 0;
        state.completed = false;
        hardening.forEach(function (h) { state.hardeningValues[h.id] = Boolean(h.initialValue); });
        render();
      },
      getState: function () {
        return {
          alertActions: Object.assign({}, state.alertActions),
          hardeningValues: Object.assign({}, state.hardeningValues),
          passphraseScore: scorePassphrase(state.passphrase),
          completed: state.completed
        };
      }
    };
  }

  DigComp.Engines.register('m13', factory);
  DigComp.Engines._scorePassphrase = scorePassphrase;
})(typeof window !== 'undefined' ? window : globalThis);
