/**
 * Engine M10: AI Prompt- & Redactie-Lab (DigComp 3.0 — 3.2 & 5.3)
 * Interactief prompt-engineering & mens-in-de-lus redactielab (100% lokaal/deterministisch, nul externe LLM-calls!):
 * studenten bouwen een prompt met bouwblokken + vrij invoerveld, de live AVG/PII-scanner waarschuwt bij BSN/e-mail/telefoon,
 * ze genereren een realistisch AI-concept en verbeteren opzettelijke AI-fouten/hallucinaties in de eindredactie.
 */
(function (global) {
  'use strict';

  var DigComp = (global.DigComp = global.DigComp || {});

  var PII_PATTERNS = [
    { name: 'BSN (9 cijfers)', re: /\b\d{9}\b/ },
    { name: 'E-mailadres', re: /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i },
    { name: 'Telefoonnummer', re: /\b06[-\s]?\d{8}\b/ },
    { name: 'IBAN', re: /\bNL\d{2}[A-Z]{4}\d{10}\b/i }
  ];

  function detectPii(text, extraForbidden) {
    var hits = [];
    var str = String(text || '');
    PII_PATTERNS.forEach(function (p) {
      if (p.re.test(str)) hits.push(p.name);
    });
    (extraForbidden || []).forEach(function (term) {
      if (term && str.toLowerCase().indexOf(term.toLowerCase()) !== -1) {
        hits.push('Gevoelige naam/gegeven (' + term + ')');
      }
    });
    return hits;
  }

  function factory(containerEl, stageConfig, api) {
    var cfg = stageConfig || {};
    var blocks = Array.isArray(cfg.promptBlocks) ? cfg.promptBlocks : [];
    var aiIssues = Array.isArray(cfg.aiDraftIssues) ? cfg.aiDraftIssues : [];
    var extraForbidden = Array.isArray(cfg.forbiddenPiiTerms) ? cfg.forbiddenPiiTerms : [];

    var state = {
      selectedBlocks: {}, // blockId -> true
      promptText: cfg.initialPrompt || '',
      generated: false,
      fixedIssues: {}, // issueId -> true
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

    function buildEffectivePrompt() {
      var parts = [];
      blocks.forEach(function (b) {
        if (state.selectedBlocks[b.id]) parts.push(b.snippet);
      });
      if (state.promptText.trim()) parts.push(state.promptText.trim());
      return parts.join('\n');
    }

    function computeProgress() {
      var reqBlocks = blocks.filter(function (b) { return b.required; });
      var total = reqBlocks.length + 1 + aiIssues.length;
      var done = 0;
      reqBlocks.forEach(function (b) { if (state.selectedBlocks[b.id]) done += 1; });
      if (state.generated) done += 1;
      aiIssues.forEach(function (iss) { if (state.fixedIssues[iss.id]) done += 1; });
      return { done: done, total: Math.max(1, total) };
    }

    function render() {
      DigComp.clearNode(containerEl);
      var prog = computeProgress();
      api.setProgress(prog.done, prog.total);

      var fullPrompt = buildEffectivePrompt();
      var piiHits = detectPii(fullPrompt, extraForbidden);

      var root = api.el('div', { className: 'dc-eng', 'data-dc-engine-widget': 'm10' });

      root.appendChild(
        api.el('div', { className: 'dc-eng__brief' }, [
          api.el('strong', null, (cfg.missionTitle || 'AI Prompt- & Redactie-Lab') + ': '),
          cfg.instruction || 'Stel een veilige, duidelijke prompt samen (zonder persoonsgegevens!), genereer het lokale AI-concept en corrigeer alle AI-fouten.'
        ])
      );

      // Left: Prompt Builder + Live PII Scanner
      var piiPill = api.el(
        'span',
        {
          className: 'dc-eng__pill ' + (piiHits.length ? 'dc-eng__pill--danger' : 'dc-eng__pill--ok'),
          'data-dc-m10-pii-status': piiHits.length ? 'leak' : 'clean'
        },
        piiHits.length ? '⚠ AVG-lek gevonden!' : '✓ AVG-veilig'
      );

      var leftPanel = api.el('div', { className: 'dc-eng__panel' }, [
        api.el('h3', { className: 'dc-eng__panel-title' }, [
          '1. Prompt samenstellen',
          piiPill
        ])
      ]);

      if (blocks.length > 0) {
        var bList = api.el('div', { className: 'dc-eng__list' });
        blocks.forEach(function (b) {
          var active = Boolean(state.selectedBlocks[b.id]);
          bList.appendChild(
            api.el(
              'button',
              {
                type: 'button',
                className: 'dc-btn dc-btn--sm ' + (active ? 'dc-btn--primary' : 'dc-btn--secondary'),
                'aria-pressed': active ? 'true' : 'false',
                'data-dc-m10-block': b.id,
                onClick: function () {
                  var prev = snapshot();
                  api.pushUndo(function () { restore(prev); });
                  if (state.selectedBlocks[b.id]) delete state.selectedBlocks[b.id];
                  else state.selectedBlocks[b.id] = true;
                  render();
                }
              },
              (active ? '✓ ' : '+ ') + b.label
            )
          );
        });
        leftPanel.appendChild(bList);
      }

      var piiAlertHost = api.el('div');
      function updatePiiBanner() {
        var liveHits = detectPii(buildEffectivePrompt(), extraForbidden);
        piiPill.className = 'dc-eng__pill ' + (liveHits.length ? 'dc-eng__pill--danger' : 'dc-eng__pill--ok');
        piiPill.setAttribute('data-dc-m10-pii-status', liveHits.length ? 'leak' : 'clean');
        piiPill.textContent = liveHits.length ? '⚠ AVG-lek gevonden!' : '✓ AVG-veilig';
        DigComp.clearNode(piiAlertHost);
        if (liveHits.length > 0) {
          piiAlertHost.appendChild(
            api.el('div', { className: 'dc-alert dc-alert--error', role: 'alert' }, 'AVG-waarschuwing: verwijder eerst ' + liveHits.join(', ') + ' uit je prompt voordat je een AI-tool gebruikt!')
          );
        }
      }

      var promptArea = api.el('textarea', {
        className: 'dc-input',
        rows: '4',
        value: state.promptText,
        placeholder: cfg.promptPlaceholder || 'Schrijf of verbeter hier je prompt (gebruik géén echte namen, BSN of e-mailadressen)...',
        'aria-label': 'Eigen prompttekst bewerken',
        'data-dc-m10-prompt': 'true',
        onInput: function (ev) {
          state.promptText = ev.target.value;
          updatePiiBanner();
        }
      });
      leftPanel.appendChild(api.el('label', null, [api.el('strong', null, 'Prompt-editor (verwijder eventuele persoonsgegevens):'), promptArea]));
      updatePiiBanner();
      leftPanel.appendChild(piiAlertHost);

      var genBtn = api.el(
        'button',
        {
          type: 'button',
          className: 'dc-btn dc-btn--primary dc-btn--sm',
          'data-dc-m10-generate': 'true',
          onClick: function () {
            var curPrompt = buildEffectivePrompt();
            var hits = detectPii(curPrompt, extraForbidden);
            if (hits.length > 0) {
              state.mistakes += 1;
              api.recordMistake('Geblokkeerd wegens AVG: verwijder eerst ' + hits.join(', ') + ' uit de prompt.');
              return;
            }
            var missingBlocks = blocks.filter(function (b) { return b.required && !state.selectedBlocks[b.id]; });
            var badBlocks = blocks.filter(function (b) { return b.forbidden && state.selectedBlocks[b.id]; });
            if (badBlocks.length > 0) {
              state.mistakes += 1;
              api.recordMistake('Bouwblok "' + badBlocks[0].label + '" is ongeschikt of onveilig: ' + (badBlocks[0].reason || 'verwijder dit blok.'));
              return;
            }
            if (missingBlocks.length > 0) {
              state.mistakes += 1;
              api.recordMistake('Je prompt mist nog belangrijke context ("' + missingBlocks[0].label + '"). Voeg dit bouwblok toe.');
              return;
            }
            var prev = snapshot();
            api.pushUndo(function () { restore(prev); });
            state.generated = true;
            api.setFeedback('info', 'Lokaal AI-concept gegenereerd! Controleer het concept rechts op fouten, bias of verzinsels.');
            render();
          }
        },
        state.generated ? '↻ AI-concept opnieuw genereren' : '▶ Genereer lokaal AI-concept'
      );
      leftPanel.appendChild(genBtn);

      // Right: Simulated Local AI Draft + Human-in-the-loop Verification & Editing
      var rightPanel = api.el('div', { className: 'dc-eng__panel' }, [
        api.el('h3', { className: 'dc-eng__panel-title' }, '2. AI-concept & Menselijke Controle')
      ]);

      if (!state.generated) {
        rightPanel.appendChild(
          api.el('div', { className: 'dc-empty-state' }, 'Stel links eerst een veilige en volledige prompt samen en klik op "Genereer lokaal AI-concept".')
        );
      } else {
        rightPanel.appendChild(
          api.el('div', { className: 'dc-alert dc-alert--info' }, cfg.simulatedIntro || 'Het lokale AI-concept staat klaar. Klik op elke fout of onnauwkeurigheid hieronder om deze menselijk te herstellen.')
        );
        var issueList = api.el('div', { className: 'dc-eng__list' });
        aiIssues.forEach(function (iss) {
          var fixed = Boolean(state.fixedIssues[iss.id]);
          issueList.appendChild(
            api.el('div', { className: 'dc-eng__item-card ' + (fixed ? 'dc-eng__item-card--ok' : 'dc-eng__item-card--flagged') }, [
              api.el('div', { className: 'dc-eng__meta' }, [
                api.el('span', { className: 'dc-eng__pill ' + (fixed ? 'dc-eng__pill--ok' : 'dc-eng__pill--warn') }, fixed ? '✓ Gecorrigeerd door mens' : '⚠ AI-concept: controleer!')
              ]),
              api.el('p', { style: { margin: '0' } }, fixed ? iss.correctedText : iss.flawedText),
              api.el(
                'button',
                {
                  type: 'button',
                  className: 'dc-btn dc-btn--sm ' + (fixed ? 'dc-btn--ghost' : 'dc-btn--secondary'),
                  'data-dc-m10-fix': iss.id,
                  onClick: function () {
                    var prev = snapshot();
                    api.pushUndo(function () { restore(prev); });
                    if (state.fixedIssues[iss.id]) delete state.fixedIssues[iss.id];
                    else state.fixedIssues[iss.id] = true;
                    api.setFeedback('success', fixed ? 'Correctie teruggedraaid.' : 'Verbeterd: ' + (iss.explanation || 'AI-fout hersteld.'));
                    render();
                  }
                },
                fixed ? 'Herstel terugdraaien' : '✏ Corrigeer deze AI-fout'
              )
            ])
          );
        });
        rightPanel.appendChild(issueList);
      }

      var submitBtn = api.el(
        'button',
        {
          type: 'button',
          className: 'dc-btn dc-btn--primary',
          'data-dc-action': 'submit-stage',
          onClick: function () {
            var hits = detectPii(buildEffectivePrompt(), extraForbidden);
            if (hits.length > 0) {
              state.mistakes += 1;
              api.recordMistake('Verwijder eerst alle persoonsgegevens (' + hits.join(', ') + ') uit de prompt.');
              return;
            }
            if (!state.generated) {
              state.mistakes += 1;
              api.recordMistake('Genereer eerst het lokale AI-concept en voer de menselijke controle uit.');
              return;
            }
            var unfixed = aiIssues.filter(function (i) { return !state.fixedIssues[i.id]; });
            if (unfixed.length > 0) {
              state.mistakes += 1;
              api.recordMistake('Er staan nog ' + unfixed.length + ' AI-fout(en) open in het concept. Corrigeer deze eerst zelf.');
              return;
            }
            state.completed = true;
            var score = Math.max(60, 100 - state.mistakes * 10);
            api.completeStage({
              score: score,
              maxScore: 100,
              mistakes: state.mistakes,
              summary: cfg.successSummary || 'Sterke mens-AI samenwerking: AVG-veilige prompt én kritische menselijke eindredactie!'
            });
          }
        },
        'Keuring afronden & publiceren'
      );
      rightPanel.appendChild(api.el('div', { className: 'dc-eng__actions' }, [submitBtn]));

      root.appendChild(api.el('div', { className: 'dc-eng__split' }, [leftPanel, rightPanel]));
      containerEl.appendChild(root);
    }

    render();

    return {
      reset: function () {
        state.selectedBlocks = {};
        state.promptText = cfg.initialPrompt || '';
        state.generated = false;
        state.fixedIssues = {};
        state.mistakes = 0;
        state.completed = false;
        render();
      },
      getState: function () {
        return {
          generated: state.generated,
          piiHits: detectPii(buildEffectivePrompt(), extraForbidden),
          fixedIssues: Object.keys(state.fixedIssues),
          completed: state.completed
        };
      }
    };
  }

  DigComp.Engines.register('m10', factory);
  DigComp.Engines._detectPii = detectPii;
})(typeof window !== 'undefined' ? window : globalThis);
