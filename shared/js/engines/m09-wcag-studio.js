/**
 * Engine M09: Toegankelijke Content & WCAG Studio (DigComp 3.0 — 3.1)
 * Live interactieve poster-/webpagina-studio met echte WCAG 2.1 relatieve luminantie-contrastberekening (>= 4.5:1),
 * koppenstructuur (H1/H2), leesbare tekstgrootte, alt-tekst editor voor SVG-illustraties en verplicht AI-label.
 */
(function (global) {
  'use strict';

  var DigComp = (global.DigComp = global.DigComp || {});

  function hexToRgb(hex) {
    var clean = String(hex || '#000000').replace('#', '');
    if (clean.length === 3) {
      clean = clean[0] + clean[0] + clean[1] + clean[1] + clean[2] + clean[2];
    }
    var n = parseInt(clean, 16);
    if (isNaN(n)) return [0, 0, 0];
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }

  function relLuminance(hex) {
    var rgb = hexToRgb(hex).map(function (c) {
      var s = c / 255;
      return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
  }

  function contrastRatio(fgHex, bgHex) {
    var l1 = relLuminance(fgHex);
    var l2 = relLuminance(bgHex);
    var lighter = Math.max(l1, l2);
    var darker = Math.min(l1, l2);
    return (lighter + 0.05) / (darker + 0.05);
  }

  function factory(containerEl, stageConfig, api) {
    var cfg = stageConfig || {};
    var bgSwatches = cfg.bgSwatches || [
      { hex: '#fef08a', label: 'Lichtgeel' },
      { hex: '#ffffff', label: 'Wit' },
      { hex: '#0f172a', label: 'Donkerblauw' },
      { hex: '#e0f2fe', label: 'Lichtblauw' }
    ];
    var fgSwatches = cfg.fgSwatches || [
      { hex: '#cbd5e1', label: 'Lichtgrijs' },
      { hex: '#94a3b8', label: 'Middengrijs' },
      { hex: '#0f172a', label: 'Donkerblauw' },
      { hex: '#ffffff', label: 'Wit' }
    ];
    var minContrast = Number(cfg.minContrast) || 4.5;
    var requireAltKeywords = Array.isArray(cfg.requireAltKeywords) ? cfg.requireAltKeywords : [];
    var requireAiLabel = Boolean(cfg.requireAiLabel);
    var requireHeadingOrder = cfg.requireHeadingOrder !== false;

    var state = {
      bg: cfg.initialBg || '#fef08a',
      fg: cfg.initialFg || '#cbd5e1',
      fontSize: cfg.initialFontSize || 12,
      headingTag: cfg.initialHeadingTag || 'h4',
      altText: cfg.initialAltText || '',
      aiLabelEnabled: Boolean(cfg.initialAiLabel),
      headline: cfg.initialHeadline || cfg.previewHeadline || 'Stage-informatie',
      mistakes: 0,
      completed: false
    };

    function snapshot() {
      return Object.assign({}, state);
    }

    function restore(snap) {
      Object.assign(state, snap);
      render();
    }

    function evaluateChecks() {
      var ratio = contrastRatio(state.fg, state.bg);
      var contrastOk = ratio >= minContrast;
      var fontOk = Number(state.fontSize) >= (cfg.minFontSize || 16);
      var headingOk = !requireHeadingOrder || state.headingTag === 'h1';
      var altClean = state.altText.trim();
      var altOk = altClean.length >= 10 && !/^img|^foto\.jpg$|^afbeelding$/i.test(altClean);
      if (altOk && requireAltKeywords.length > 0) {
        var lower = altClean.toLowerCase();
        altOk = requireAltKeywords.some(function (kw) { return lower.indexOf(kw.toLowerCase()) !== -1; });
      }
      var aiOk = !requireAiLabel || state.aiLabelEnabled;

      var checks = [
        { id: 'contrast', ok: contrastOk, label: 'WCAG-contrast ≥ ' + minContrast + ':1 (nu: ' + ratio.toFixed(2) + ':1)' },
        { id: 'font', ok: fontOk, label: 'Leesbare tekstgrootte ≥ ' + (cfg.minFontSize || 16) + 'px (nu: ' + state.fontSize + 'px)' }
      ];
      if (requireHeadingOrder) {
        checks.push({ id: 'heading', ok: headingOk, label: 'Hoofdkop gebruikt semantische H1 (nu: ' + state.headingTag.toUpperCase() + ')' });
      }
      checks.push({ id: 'alt', ok: altOk, label: 'Beschrijvende alt-tekst ingevuld' });
      if (requireAiLabel) {
        checks.push({ id: 'ai', ok: aiOk, label: 'Verplicht AI-transparantielabel toegevoegd' });
      }
      var passed = checks.filter(function (c) { return c.ok; }).length;
      return { ratio: ratio, checks: checks, passed: passed, total: checks.length };
    }

    function render() {
      DigComp.clearNode(containerEl);
      var evalRes = evaluateChecks();
      api.setProgress(evalRes.passed, evalRes.total);

      var root = api.el('div', { className: 'dc-eng', 'data-dc-engine-widget': 'm09' });

      root.appendChild(
        api.el('div', { className: 'dc-eng__brief' }, [
          api.el('strong', null, (cfg.missionTitle || 'WCAG & Content Studio') + ': '),
          cfg.instruction || 'Pas kleuren, tekstgrootte, kopstructuur, alt-tekst en AI-vermelding live aan totdat het ontwerp volledig toegankelijk is.'
        ])
      );

      // Left: Editor controls
      var ctrlPanel = api.el('div', { className: 'dc-eng__panel' }, [
        api.el('h3', { className: 'dc-eng__panel-title' }, 'Ontwerp-instellingen')
      ]);

      // Background swatches
      var bgRow = api.el('div', { className: 'dc-m09__swatch-row' });
      bgSwatches.forEach(function (sw) {
        bgRow.appendChild(
          api.el(
            'button',
            {
              type: 'button',
              className: 'dc-m09__swatch' + (state.bg === sw.hex ? ' dc-m09__swatch--active' : ''),
              'aria-pressed': state.bg === sw.hex ? 'true' : 'false',
              'data-dc-m09-bg': sw.hex,
              onClick: function () {
                var prev = snapshot();
                api.pushUndo(function () { restore(prev); });
                state.bg = sw.hex;
                render();
              }
            },
            [api.el('span', { className: 'dc-m09__swatch-dot', style: { backgroundColor: sw.hex } }), sw.label]
          )
        );
      });
      ctrlPanel.appendChild(api.el('div', null, [api.el('strong', null, 'Achtergrondkleur:'), bgRow]));

      // Foreground swatches
      var fgRow = api.el('div', { className: 'dc-m09__swatch-row' });
      fgSwatches.forEach(function (sw) {
        fgRow.appendChild(
          api.el(
            'button',
            {
              type: 'button',
              className: 'dc-m09__swatch' + (state.fg === sw.hex ? ' dc-m09__swatch--active' : ''),
              'aria-pressed': state.fg === sw.hex ? 'true' : 'false',
              'data-dc-m09-fg': sw.hex,
              onClick: function () {
                var prev = snapshot();
                api.pushUndo(function () { restore(prev); });
                state.fg = sw.hex;
                render();
              }
            },
            [api.el('span', { className: 'dc-m09__swatch-dot', style: { backgroundColor: sw.hex } }), sw.label]
          )
        );
      });
      ctrlPanel.appendChild(api.el('div', null, [api.el('strong', null, 'Tekstkleur:'), fgRow]));

      // Font size slider
      var fontSlider = api.el('input', {
        type: 'range',
        min: '11',
        max: '22',
        step: '1',
        value: String(state.fontSize),
        'aria-label': 'Tekstgrootte in pixels',
        'data-dc-m09-fontsize': 'true',
        onInput: function (ev) {
          state.fontSize = Number(ev.target.value);
          render();
        }
      });
      ctrlPanel.appendChild(
        api.el('div', { className: 'dc-eng__toggle-row' }, [
          api.el('strong', null, 'Tekstgrootte: ' + state.fontSize + 'px'),
          fontSlider
        ])
      );

      // Heading hierarchy selector
      if (requireHeadingOrder) {
        var hSel = api.el(
          'select',
          {
            className: 'dc-select',
            'aria-label': 'Kopniveau hoofdtitel',
            'data-dc-m09-heading': 'true',
            onChange: function (ev) {
              var prev = snapshot();
              api.pushUndo(function () { restore(prev); });
              state.headingTag = ev.target.value;
              render();
            }
          },
          [
            { v: 'h4', l: 'H4 (slaat H1–H3 over — onlogisch)' },
            { v: 'p', l: 'Alleen dikgedrukte paragraaf (geen kop)' },
            { v: 'h1', l: 'H1 (juiste hoofdkop voor schermlezers)' }
          ].map(function (opt) {
            var a = { value: opt.v };
            if (state.headingTag === opt.v) a.selected = true;
            return api.el('option', a, opt.l);
          })
        );
        ctrlPanel.appendChild(api.el('label', null, [api.el('strong', null, 'Kopstructuur hoofdtitel: '), hSel]));
      }

      // Alt text input
      var altInput = api.el('input', {
        type: 'text',
        className: 'dc-input',
        value: state.altText,
        placeholder: cfg.altPlaceholder || 'Beschrijf wat op de illustratie te zien is...',
        'aria-label': 'Alternatieve tekst (alt-tekst) voor de afbeelding',
        'data-dc-m09-alt': 'true',
        onInput: function (ev) {
          state.altText = ev.target.value;
        }
      });
      ctrlPanel.appendChild(api.el('label', null, [api.el('strong', null, 'Alt-tekst voor illustratie: '), altInput]));

      // Mandatory AI disclosure toggle
      if (requireAiLabel) {
        var aiChk = api.el('input', {
          type: 'checkbox',
          id: 'm09-ai-label',
          checked: state.aiLabelEnabled,
          'data-dc-m09-ai-label': 'true',
          onChange: function (ev) {
            var prev = snapshot();
            api.pushUndo(function () { restore(prev); });
            state.aiLabelEnabled = ev.target.checked;
            render();
          }
        });
        ctrlPanel.appendChild(
          api.el('label', { className: 'dc-eng__toggle-row', for: 'm09-ai-label' }, [
            api.el('strong', null, 'Voeg verplicht AI-label toe ("Illustratie mede gegenereerd met AI en gecontroleerd door redactie")'),
            aiChk
          ])
        );
      }

      // Right: Live Preview + WCAG Audit
      var previewPanel = api.el('div', { className: 'dc-eng__panel' }, [
        api.el('h3', { className: 'dc-eng__panel-title' }, [
          'Live Voorbeeld',
          api.el(
            'span',
            { className: 'dc-eng__pill ' + (evalRes.ratio >= minContrast ? 'dc-eng__pill--ok' : 'dc-eng__pill--danger'), 'data-dc-m09-contrast': evalRes.ratio.toFixed(2) },
            'Contrast: ' + evalRes.ratio.toFixed(2) + ':1'
          )
        ])
      ]);

      var previewCard = api.el(
        'div',
        {
          className: 'dc-m09__preview',
          style: {
            backgroundColor: state.bg,
            color: state.fg,
            fontSize: state.fontSize + 'px'
          }
        },
        [
          api.el('div', { style: { fontWeight: '800', fontSize: '1.3em' } }, '[' + state.headingTag.toUpperCase() + '] ' + state.headline),
          api.el('p', { style: { margin: '0' } }, cfg.previewBody || 'Kom naar de open dag en ontdek onze duurzame stageplekken in de regio.'),
          api.svgEl('svg', { viewBox: '0 0 320 76', width: '100%', height: '76', role: 'img', 'aria-label': state.altText || 'Afbeelding zonder alt-tekst' }, [
            api.svgEl('rect', { x: '2', y: '2', width: '316', height: '72', rx: '8', fill: '#e2e8f0', stroke: '#64748b' }),
            api.svgEl('circle', { cx: '42', cy: '38', r: '18', fill: '#2563eb' }),
            api.svgEl('rect', { x: '76', y: '20', width: '220', height: '14', rx: '4', fill: '#334155' }),
            api.svgEl('rect', { x: '76', y: '44', width: '160', height: '12', rx: '4', fill: '#64748b' })
          ]),
          api.el('div', { style: { fontSize: '0.8em', opacity: '0.9' } }, 'Alt-tekst: ' + (state.altText.trim() || '(nog leeg — schermlezer leest alleen bestandsnaam voor!)')),
          state.aiLabelEnabled
            ? api.el('div', { style: { fontSize: '0.78em', fontWeight: '700', borderTop: '1px solid currentColor', paddingTop: '0.35rem' } }, 'AI-vermelding: Illustratie/concept mede gemaakt met AI en gecontroleerd door de afdeling.')
            : null
        ]
      );
      previewPanel.appendChild(previewCard);

      // Live WCAG checklist
      var chkList = api.el('div', { className: 'dc-eng__list' });
      evalRes.checks.forEach(function (c) {
        chkList.appendChild(
          api.el('div', { className: 'dc-eng__pill ' + (c.ok ? 'dc-eng__pill--ok' : 'dc-eng__pill--warn') }, (c.ok ? '✓ ' : '✗ ') + c.label)
        );
      });
      previewPanel.appendChild(chkList);

      var submitBtn = api.el(
        'button',
        {
          type: 'button',
          className: 'dc-btn dc-btn--primary',
          'data-dc-action': 'submit-stage',
          onClick: function () {
            var latest = evaluateChecks();
            var failed = latest.checks.find(function (c) { return !c.ok; });
            if (failed) {
              state.mistakes += 1;
              api.recordMistake('Nog niet volledig toegankelijk: ' + failed.label + '.');
              return;
            }
            state.completed = true;
            var score = Math.max(60, 100 - state.mistakes * 10);
            api.completeStage({
              score: score,
              maxScore: 100,
              mistakes: state.mistakes,
              summary: cfg.successSummary || 'Publicatie geslaagd voor de WCAG 2.1 AA-check en transparantie-eisen!'
            });
          }
        },
        'Publiceer & voer WCAG-controle uit (' + evalRes.passed + '/' + evalRes.total + ')'
      );
      previewPanel.appendChild(api.el('div', { className: 'dc-eng__actions' }, [submitBtn]));

      root.appendChild(api.el('div', { className: 'dc-eng__split' }, [ctrlPanel, previewPanel]));
      containerEl.appendChild(root);
    }

    render();

    return {
      reset: function () {
        state.bg = cfg.initialBg || '#fef08a';
        state.fg = cfg.initialFg || '#cbd5e1';
        state.fontSize = cfg.initialFontSize || 12;
        state.headingTag = cfg.initialHeadingTag || 'h4';
        state.altText = cfg.initialAltText || '';
        state.aiLabelEnabled = Boolean(cfg.initialAiLabel);
        state.mistakes = 0;
        state.completed = false;
        render();
      },
      getState: function () {
        return {
          bg: state.bg,
          fg: state.fg,
          contrast: contrastRatio(state.fg, state.bg),
          fontSize: state.fontSize,
          headingTag: state.headingTag,
          altText: state.altText,
          aiLabelEnabled: state.aiLabelEnabled,
          completed: state.completed
        };
      }
    };
  }

  DigComp.Engines.register('m09', factory);
  DigComp.Engines._contrastRatio = contrastRatio;
})(typeof window !== 'undefined' ? window : globalThis);
