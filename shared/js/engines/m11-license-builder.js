/**
 * Engine M11: Auteursrecht, Licentie- & AI-Label Balie (DigComp 3.0 — 3.3)
 * Interactieve IP- en licentiewerkbank: sorteer/beoordeel media & code op gebruiksrecht,
 * stel live een Creative Commons licentie samen (BY/SA/NC/ND) en bouw een rechtsgeldige bronvermelding + AI-label.
 */
(function (global) {
  'use strict';

  var DigComp = (global.DigComp = global.DigComp || {});

  function buildLicenseCode(flags) {
    if (flags.cc0) return 'CC0 1.0 (Publiek Domein)';
    var parts = ['CC BY'];
    if (flags.nc) parts.push('NC');
    if (flags.sa) parts.push('SA');
    else if (flags.nd) parts.push('ND');
    return parts.join('-') + ' 4.0';
  }

  function factory(containerEl, stageConfig, api) {
    var cfg = stageConfig || {};
    var assets = Array.isArray(cfg.assets) ? cfg.assets : [];
    var licenseTarget = cfg.licenseBuilder || null; // { expectNc, expectSa, expectNd, expectAiTag, scenario }

    var state = {
      decisions: {}, // assetId -> decisionKey
      ccFlags: { nc: false, sa: false, nd: false, cc0: false },
      aiDisclosure: false,
      attributionAuthor: cfg.initialAttribution || '',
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

    function computeProgress() {
      var total = assets.length + (licenseTarget ? 1 : 0);
      var done = 0;
      assets.forEach(function (a) {
        if (state.decisions[a.id] === a.expectedDecision) done += 1;
      });
      if (licenseTarget) {
        var flagsOk =
          Boolean(state.ccFlags.nc) === Boolean(licenseTarget.expectNc) &&
          Boolean(state.ccFlags.sa) === Boolean(licenseTarget.expectSa) &&
          Boolean(state.ccFlags.nd) === Boolean(licenseTarget.expectNd) &&
          (!licenseTarget.expectAiTag || state.aiDisclosure);
        if (flagsOk) done += 1;
      }
      return { done: done, total: Math.max(1, total) };
    }

    function render() {
      DigComp.clearNode(containerEl);
      var prog = computeProgress();
      api.setProgress(prog.done, prog.total);

      var root = api.el('div', { className: 'dc-eng', 'data-dc-engine-widget': 'm11' });

      root.appendChild(
        api.el('div', { className: 'dc-eng__brief' }, [
          api.el('strong', null, (cfg.missionTitle || 'Licentie- & Auteursrechtbalie') + ': '),
          cfg.instruction || 'Beoordeel per bestand of het gebruikt mag worden, configureer de juiste Creative Commons-licentie en stel een correcte bronvermelding op.'
        ])
      );

      var panels = [];

      // Assets decision workbench
      if (assets.length > 0) {
        var assetPanel = api.el('div', { className: 'dc-eng__panel' }, [
          api.el('h3', { className: 'dc-eng__panel-title' }, '1. Bestanden & Bronnen toetsen')
        ]);
        var aList = api.el('div', { className: 'dc-eng__list' });
        assets.forEach(function (a) {
          var sel = api.el(
            'select',
            {
              className: 'dc-select',
              'aria-label': 'Licentiebesluit voor ' + a.title,
              'data-dc-m11-asset': a.id,
              onChange: function (ev) {
                var prev = snapshot();
                api.pushUndo(function () { restore(prev); });
                state.decisions[a.id] = ev.target.value;
                render();
              }
            },
            [api.el('option', { value: '' }, '-- Kies toegestane actie --')].concat(
              (a.options || [
                { value: 'use_credit', label: 'Gebruiken met bronvermelding (CC BY / licentie)' },
                { value: 'use_ai_label', label: 'Gebruiken mét verplicht AI-transparantielabel' },
                { value: 'ask_or_replace', label: 'Niet gebruiken zonder toestemming / vervang door vrije bron' }
              ]).map(function (opt) {
                var attrs = { value: opt.value };
                if (state.decisions[a.id] === opt.value) attrs.selected = true;
                return api.el('option', attrs, opt.label);
              })
            )
          );
          aList.appendChild(
            api.el('div', { className: 'dc-eng__item-card' }, [
              api.el('div', { className: 'dc-eng__meta' }, [
                api.el('strong', null, a.title),
                api.el('span', { className: 'dc-eng__pill' }, a.licenseTag || 'Onbekende licentie')
              ]),
              api.el('p', { style: { margin: '0', fontSize: '0.88rem' } }, a.usageContext || ''),
              sel
            ])
          );
        });
        assetPanel.appendChild(aList);
        panels.push(assetPanel);
      }

      // Live Creative Commons License & Attribution Configurator
      if (licenseTarget) {
        var code = buildLicenseCode(state.ccFlags);
        var licPanel = api.el('div', { className: 'dc-eng__panel' }, [
          api.el('h3', { className: 'dc-eng__panel-title' }, [
            '2. Live Licentie- & Bronvermelding Bouwer',
            api.el('span', { className: 'dc-eng__pill dc-eng__pill--ai', 'data-dc-m11-license-badge': code }, code)
          ]),
          api.el('p', { style: { margin: '0' } }, licenseTarget.scenario || '')
        ]);

        var flagDefs = [
          { key: 'nc', label: 'NC (Niet-Commercieel) — verbied commercieel gebruik' },
          { key: 'sa', label: 'SA (GelijkDelen / ShareAlike) — afgeleid werk onder zelfde licentie' },
          { key: 'nd', label: 'ND (GeenAfgeleideWerken) — niet bewerken/remixen (sluit SA uit)' }
        ];
        flagDefs.forEach(function (fd) {
          var chk = api.el('input', {
            type: 'checkbox',
            id: 'm11-cc-' + fd.key,
            checked: Boolean(state.ccFlags[fd.key]),
            'data-dc-m11-cc': fd.key,
            onChange: function (ev) {
              var prev = snapshot();
              api.pushUndo(function () { restore(prev); });
              state.ccFlags[fd.key] = ev.target.checked;
              if (fd.key === 'sa' && ev.target.checked) state.ccFlags.nd = false;
              if (fd.key === 'nd' && ev.target.checked) state.ccFlags.sa = false;
              render();
            }
          });
          licPanel.appendChild(
            api.el('label', { className: 'dc-eng__toggle-row', for: 'm11-cc-' + fd.key }, [
              api.el('span', null, fd.label),
              chk
            ])
          );
        });

        if (licenseTarget.expectAiTag) {
          var aiChk = api.el('input', {
            type: 'checkbox',
            id: 'm11-ai-disc',
            checked: state.aiDisclosure,
            'data-dc-m11-ai': 'true',
            onChange: function (ev) {
              var prev = snapshot();
              api.pushUndo(function () { restore(prev); });
              state.aiDisclosure = ev.target.checked;
              render();
            }
          });
          licPanel.appendChild(
            api.el('label', { className: 'dc-eng__toggle-row', for: 'm11-ai-disc' }, [
              api.el('strong', null, 'Voeg transparant AI-label toe voor door AI gegenereerde onderdelen'),
              aiChk
            ])
          );
        }

        if (licenseTarget.requireAuthorText) {
          var authInput = api.el('input', {
            type: 'text',
            className: 'dc-input',
            value: state.attributionAuthor,
            placeholder: 'Maker + titel + licentie (bijv. Studio Noord, "Veilig werken", CC BY 4.0)',
            'aria-label': 'Bronvermelding opstellen',
            'data-dc-m11-attribution': 'true',
            onInput: function (ev) { state.attributionAuthor = ev.target.value; }
          });
          licPanel.appendChild(api.el('label', null, [api.el('strong', null, 'Bronvermelding: '), authInput]));
        }

        licPanel.appendChild(
          api.el('div', { className: 'dc-alert dc-alert--info' }, [
            api.el('strong', null, 'Gegenereerde licentieregel: '),
            (state.attributionAuthor || licenseTarget.defaultTitle || 'Werkstuk') + ' — ' + code + (state.aiDisclosure ? ' · [AI-ondersteund & menselijk gecontroleerd]' : '')
          ])
        );

        panels.push(licPanel);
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
            for (var i = 0; i < assets.length; i += 1) {
              var a = assets[i];
              if (state.decisions[a.id] !== a.expectedDecision) {
                state.mistakes += 1;
                api.recordMistake(a.errorHint || 'Controleer het auteursrecht/gebruiksrecht van "' + a.title + '".');
                return;
              }
            }
            if (licenseTarget) {
              if (
                Boolean(state.ccFlags.nc) !== Boolean(licenseTarget.expectNc) ||
                Boolean(state.ccFlags.sa) !== Boolean(licenseTarget.expectSa) ||
                Boolean(state.ccFlags.nd) !== Boolean(licenseTarget.expectNd)
              ) {
                state.mistakes += 1;
                api.recordMistake(licenseTarget.errorHint || 'De gekozen Creative Commons-combinatie (' + buildLicenseCode(state.ccFlags) + ') past nog niet bij de opdrachtvoorwaarden.');
                return;
              }
              if (licenseTarget.expectAiTag && !state.aiDisclosure) {
                state.mistakes += 1;
                api.recordMistake('Vergeet niet het verplichte AI-transparantielabel in te schakelen.');
                return;
              }
              if (licenseTarget.requireAuthorText && state.attributionAuthor.trim().length < 6) {
                state.mistakes += 1;
                api.recordMistake('Vul een duidelijke bronvermelding (maker/titel) in.');
                return;
              }
            }
            state.completed = true;
            var score = Math.max(60, 100 - state.mistakes * 10);
            api.completeStage({
              score: score,
              maxScore: 100,
              mistakes: state.mistakes,
              summary: cfg.successSummary || 'Alle licenties, auteursrechten en AI-labels zijn juridisch netjes en transparant ingericht!'
            });
          }
        },
        'Controleer licenties & bronvermelding'
      );
      root.appendChild(api.el('div', { className: 'dc-eng__actions' }, [submitBtn]));
      containerEl.appendChild(root);
    }

    render();

    return {
      reset: function () {
        state.decisions = {};
        state.ccFlags = { nc: false, sa: false, nd: false, cc0: false };
        state.aiDisclosure = false;
        state.attributionAuthor = cfg.initialAttribution || '';
        state.mistakes = 0;
        state.completed = false;
        render();
      },
      getState: function () {
        return {
          decisions: Object.assign({}, state.decisions),
          licenseCode: buildLicenseCode(state.ccFlags),
          aiDisclosure: state.aiDisclosure,
          completed: state.completed
        };
      }
    };
  }

  DigComp.Engines.register('m11', factory);
})(typeof window !== 'undefined' ? window : globalThis);
