/**
 * Engine M01: Zoek- & Research Lab (DigComp 3.0 — 1.1)
 * Echte zoekmachine-simulatie met zoektermen, exacte aanhalingstekens, Booleaanse operatoren (AND/OR/NOT/-),
 * filters (bron/type/datum/AI-modus), broninspectie, betrouwbare bronnen vastpinnen en nepadvertenties/AI-hallucinaties markeren.
 */
(function (global) {
  'use strict';

  var DigComp = (global.DigComp = global.DigComp || {});

  function tokenizeQuery(raw) {
    var tokens = { must: [], exclude: [], phrases: [], any: [] };
    if (!raw) return tokens;
    var str = String(raw).trim();
    var phraseRe = /"([^"]+)"/g;
    var match;
    while ((match = phraseRe.exec(str)) !== null) {
      var ph = match[1].trim().toLowerCase();
      if (ph) tokens.phrases.push(ph);
    }
    var rest = str.replace(phraseRe, ' ').trim();
    var parts = rest ? rest.split(/\s+/) : [];
    var negateNext = false;
    var orMode = false;
    for (var i = 0; i < parts.length; i += 1) {
      var p = parts[i];
      var upper = p.toUpperCase();
      if (upper === 'AND') {
        orMode = false;
        continue;
      }
      if (upper === 'OR') {
        orMode = true;
        continue;
      }
      if (upper === 'NOT') {
        negateNext = true;
        continue;
      }
      if (p.charAt(0) === '-' && p.length > 1) {
        tokens.exclude.push(p.slice(1).toLowerCase());
        continue;
      }
      var clean = p.toLowerCase();
      if (negateNext) {
        tokens.exclude.push(clean);
        negateNext = false;
      } else if (orMode) {
        tokens.any.push(clean);
        orMode = false;
      } else {
        tokens.must.push(clean);
      }
    }
    return tokens;
  }

  function docMatchesQuery(doc, qTokens) {
    var hay = [
      doc.title || '',
      doc.snippet || '',
      doc.url || '',
      doc.source || '',
      (doc.keywords || []).join(' ')
    ]
      .join(' ')
      .toLowerCase();

    for (var p = 0; p < qTokens.phrases.length; p += 1) {
      if (hay.indexOf(qTokens.phrases[p]) === -1) return false;
    }
    for (var e = 0; e < qTokens.exclude.length; e += 1) {
      if (hay.indexOf(qTokens.exclude[e]) !== -1) return false;
    }
    var matchCount = 0;
    for (var m = 0; m < qTokens.must.length; m += 1) {
      if (hay.indexOf(qTokens.must[m]) !== -1) {
        matchCount += 1;
      }
    }
    if (qTokens.must.length > 0 && matchCount === 0 && qTokens.any.length === 0) {
      return false;
    }
    if (qTokens.must.length > 1 && matchCount < Math.ceil(qTokens.must.length * 0.6)) {
      if (qTokens.any.length === 0) return false;
    }
    if (qTokens.any.length > 0) {
      var anyHit = matchCount > 0;
      for (var a = 0; a < qTokens.any.length; a += 1) {
        if (hay.indexOf(qTokens.any[a]) !== -1) anyHit = true;
      }
      if (!anyHit) return false;
    }
    return true;
  }

  function factory(containerEl, stageConfig, api) {
    var cfg = stageConfig || {};
    var docs = Array.isArray(cfg.documents) ? cfg.documents : [];
    var filters = cfg.filters || {
      types: ['Alle typen', 'Handleiding', 'Officieel', 'Vakbron', 'AI-Samenvatting', 'Advertentie'],
      years: ['Alle jaren', '2026', '2025', '2024', '2019']
    };
    var requiredIds = Array.isArray(cfg.requiredPinIds) ? cfg.requiredPinIds : [];
    var flagIds = Array.isArray(cfg.requiredFlagIds) ? cfg.requiredFlagIds : [];
    var requireQueryUse = cfg.requireQueryUse !== false;
    var requiredOperators = Array.isArray(cfg.requiredOperators) ? cfg.requiredOperators : [];

    var state = {
      query: cfg.initialQuery || '',
      typeFilter: 'Alle typen',
      yearFilter: 'Alle jaren',
      aiMode: false,
      searchedCount: 0,
      usedOperators: [],
      pinned: {},
      flagged: {},
      inspected: {},
      mistakes: 0,
      completed: false
    };

    function snapshot() {
      return {
        query: state.query,
        typeFilter: state.typeFilter,
        yearFilter: state.yearFilter,
        aiMode: state.aiMode,
        pinned: Object.assign({}, state.pinned),
        flagged: Object.assign({}, state.flagged),
        inspected: Object.assign({}, state.inspected)
      };
    }

    function restore(snap) {
      state.query = snap.query;
      state.typeFilter = snap.typeFilter;
      state.yearFilter = snap.yearFilter;
      state.aiMode = snap.aiMode;
      state.pinned = Object.assign({}, snap.pinned);
      state.flagged = Object.assign({}, snap.flagged);
      state.inspected = Object.assign({}, snap.inspected);
      render();
    }

    function computeDoneUnits() {
      var total = requiredIds.length + flagIds.length;
      var done = 0;
      for (var i = 0; i < requiredIds.length; i += 1) {
        if (state.pinned[requiredIds[i]]) done += 1;
      }
      for (var j = 0; j < flagIds.length; j += 1) {
        if (state.flagged[flagIds[j]]) done += 1;
      }
      return { done: done, total: Math.max(1, total) };
    }

    function getFilteredDocs() {
      var qTokens = tokenizeQuery(state.query);
      var hasQuery = state.query.trim().length > 0;
      return docs.filter(function (doc) {
        if (state.typeFilter !== 'Alle typen' && doc.docType !== state.typeFilter) return false;
        if (state.yearFilter !== 'Alle jaren' && String(doc.year) !== state.yearFilter) return false;
        if (!state.aiMode && doc.onlyInAiMode) return false;
        if (hasQuery && !docMatchesQuery(doc, qTokens)) return false;
        return true;
      });
    }

    function detectOperators(q) {
      var found = [];
      if (/"[^"]+"/.test(q)) found.push('quotes');
      if (/\bAND\b/.test(q)) found.push('AND');
      if (/\bOR\b/.test(q)) found.push('OR');
      if (/\bNOT\b|\s-\w+/.test(q)) found.push('NOT');
      return found;
    }

    function render() {
      DigComp.clearNode(containerEl);
      var progress = computeDoneUnits();
      api.setProgress(progress.done, progress.total);

      var root = api.el('div', { className: 'dc-eng', 'data-dc-engine-widget': 'm01' });

      // Mission briefing
      root.appendChild(
        api.el('div', { className: 'dc-eng__brief' }, [
          api.el('strong', null, (cfg.missionTitle || 'Zoekopdracht') + ': '),
          cfg.instruction || 'Gebruik gerichte zoektermen en filters, pin de juiste bronnen vast en markeer misleidende resultaten.'
        ])
      );

      // Search form
      var searchInput = api.el('input', {
        type: 'search',
        className: 'dc-input',
        value: state.query,
        placeholder: cfg.queryPlaceholder || 'Typ zoekwoorden, bijv. "handleiding" AND veiligheidshelm -reclame',
        'aria-label': 'Zoekterm invoeren',
        'data-dc-m01-input': 'query'
      });

      var typeSel = api.el(
        'select',
        {
          className: 'dc-select',
          'aria-label': 'Filter op brontype',
          'data-dc-m01-filter': 'type',
          onChange: function (ev) {
            var prev = snapshot();
            api.pushUndo(function () { restore(prev); });
            state.typeFilter = ev.target.value;
            render();
          }
        },
        (filters.types || []).map(function (t) {
          var attrs = { value: t };
          if (t === state.typeFilter) attrs.selected = true;
          return api.el('option', attrs, t);
        })
      );

      var yearSel = api.el(
        'select',
        {
          className: 'dc-select',
          'aria-label': 'Filter op publicatiejaar',
          'data-dc-m01-filter': 'year',
          onChange: function (ev) {
            var prev = snapshot();
            api.pushUndo(function () { restore(prev); });
            state.yearFilter = ev.target.value;
            render();
          }
        },
        (filters.years || []).map(function (y) {
          var attrs = { value: y };
          if (y === state.yearFilter) attrs.selected = true;
          return api.el('option', attrs, y);
        })
      );

      var aiToggleBtn = api.el(
        'button',
        {
          type: 'button',
          className: 'dc-btn dc-btn--sm ' + (state.aiMode ? 'dc-btn--primary' : 'dc-btn--secondary'),
          'aria-pressed': state.aiMode ? 'true' : 'false',
          'data-dc-m01-action': 'toggle-ai',
          onClick: function () {
            var prev = snapshot();
            api.pushUndo(function () { restore(prev); });
            state.aiMode = !state.aiMode;
            api.setFeedback(
              'info',
              state.aiMode
                ? 'AI-zoekhulp ingeschakeld: let goed op mogelijke AI-hallucinaties of ontbrekende bronnen!'
                : 'AI-zoekhulp uitgeschakeld: je zoekt nu rechtstreeks in de brondatabase.'
            );
            render();
          }
        },
        state.aiMode ? 'AI-zoekhulp: AAN' : 'AI-zoekhulp: UIT'
      );

      var searchForm = api.el(
        'form',
        {
          className: 'dc-eng__toolbar',
          onSubmit: function (ev) {
            ev.preventDefault();
            var prev = snapshot();
            api.pushUndo(function () { restore(prev); });
            state.query = searchInput.value;
            state.searchedCount += 1;
            var ops = detectOperators(state.query);
            ops.forEach(function (op) {
              if (state.usedOperators.indexOf(op) === -1) state.usedOperators.push(op);
            });
            var hits = getFilteredDocs();
            api.setFeedback(
              hits.length > 0 ? 'info' : 'warning',
              hits.length > 0
                ? hits.length + ' zoekresultaten gevonden voor "' + (state.query || 'alle bronnen') + '".'
                : 'Geen resultaten voor "' + state.query + '". Probeer bredere zoektermen of pas een filter aan.'
            );
            render();
          }
        },
        [
          api.el('div', { className: 'dc-m01__search-row', style: { flex: '1 1 100%' } }, [
            searchInput,
            api.el('button', { type: 'submit', className: 'dc-btn dc-btn--primary dc-btn--sm', 'data-dc-m01-action': 'search' }, 'Zoeken'),
            api.el(
              'button',
              {
                type: 'button',
                className: 'dc-btn dc-btn--ghost dc-btn--sm',
                onClick: function () {
                  var prev = snapshot();
                  api.pushUndo(function () { restore(prev); });
                  state.query = '';
                  state.typeFilter = 'Alle typen';
                  state.yearFilter = 'Alle jaren';
                  render();
                }
              },
              'Alles tonen'
            )
          ]),
          typeSel,
          yearSel,
          aiToggleBtn
        ]
      );
      root.appendChild(searchForm);

      // Quick operator chips (helper buttons that insert real query syntax)
      if (Array.isArray(cfg.suggestedTerms) && cfg.suggestedTerms.length > 0) {
        var chipRow = api.el('div', { className: 'dc-eng__meta' }, [
          api.el('span', null, 'Snelle zoektermen / operatoren: ')
        ]);
        cfg.suggestedTerms.forEach(function (term) {
          chipRow.appendChild(
            api.el(
              'button',
              {
                type: 'button',
                className: 'dc-btn dc-btn--ghost dc-btn--sm',
                onClick: function () {
                  var prev = snapshot();
                  api.pushUndo(function () { restore(prev); });
                  state.query = state.query ? state.query + ' ' + term : term;
                  state.searchedCount += 1;
                  detectOperators(state.query).forEach(function (op) {
                    if (state.usedOperators.indexOf(op) === -1) state.usedOperators.push(op);
                  });
                  render();
                }
              },
              '+ ' + term
            )
          );
        });
        root.appendChild(chipRow);
      }

      // Results list
      var filtered = getFilteredDocs();
      var resultsBox = api.el('div', { className: 'dc-eng__list', 'data-dc-m01-results': 'true' });

      if (filtered.length === 0) {
        resultsBox.appendChild(
          api.el('div', { className: 'dc-empty-state' }, 'Geen documenten komen overeen met je huidige zoekopdracht en filters.')
        );
      } else {
        filtered.forEach(function (doc) {
          var isPinned = Boolean(state.pinned[doc.id]);
          var isFlagged = Boolean(state.flagged[doc.id]);
          var isInspected = Boolean(state.inspected[doc.id]);

          var cardCls = 'dc-eng__item-card';
          if (isPinned) cardCls += ' dc-eng__item-card--pinned';
          if (isFlagged) cardCls += ' dc-eng__item-card--flagged';

          var pills = [
            api.el('span', { className: 'dc-eng__pill' }, doc.docType || 'Bron'),
            api.el('span', { className: 'dc-eng__pill' }, String(doc.year || '2026'))
          ];
          if (doc.isAd) {
            pills.push(api.el('span', { className: 'dc-eng__pill dc-eng__pill--warn' }, 'Gesponsord'));
          }
          if (doc.isAi) {
            pills.push(api.el('span', { className: 'dc-eng__pill dc-eng__pill--ai' }, 'AI-Antwoord'));
          }

          var cardKids = [
            api.el('div', { className: 'dc-eng__meta' }, pills),
            api.el('strong', null, doc.title),
            api.el('div', { className: 'dc-m01__url' }, doc.url || doc.source || ''),
            api.el('p', { style: { margin: '0' } }, doc.snippet || '')
          ];

          if (isInspected && doc.detail) {
            cardKids.push(
              api.el('div', { className: 'dc-alert dc-alert--info', style: { margin: '0.25rem 0 0' } }, doc.detail)
            );
          }

          var btnRow = api.el('div', { className: 'dc-eng__meta', style: { marginTop: '0.35rem' } }, [
            api.el(
              'button',
              {
                type: 'button',
                className: 'dc-btn dc-btn--sm ' + (isPinned ? 'dc-btn--primary' : 'dc-btn--secondary'),
                'aria-pressed': isPinned ? 'true' : 'false',
                'data-dc-m01-pin': doc.id,
                onClick: function () {
                  var prev = snapshot();
                  api.pushUndo(function () { restore(prev); });
                  if (state.pinned[doc.id]) {
                    delete state.pinned[doc.id];
                  } else {
                    delete state.flagged[doc.id];
                    state.pinned[doc.id] = true;
                  }
                  render();
                }
              },
              isPinned ? '✓ Vastgepind als bron' : 'Pin als betrouwbare bron'
            ),
            api.el(
              'button',
              {
                type: 'button',
                className: 'dc-btn dc-btn--sm ' + (isFlagged ? 'dc-btn--danger' : 'dc-btn--ghost'),
                'aria-pressed': isFlagged ? 'true' : 'false',
                'data-dc-m01-flag': doc.id,
                onClick: function () {
                  var prev = snapshot();
                  api.pushUndo(function () { restore(prev); });
                  if (state.flagged[doc.id]) {
                    delete state.flagged[doc.id];
                  } else {
                    delete state.pinned[doc.id];
                    state.flagged[doc.id] = true;
                  }
                  render();
                }
              },
              isFlagged ? '⚠ Gemarkeerd als onbetrouwbaar/reclame' : 'Markeer als reclame / onbetrouwbaar'
            )
          ]);

          if (doc.detail) {
            btnRow.appendChild(
              api.el(
                'button',
                {
                  type: 'button',
                  className: 'dc-btn dc-btn--ghost dc-btn--sm',
                  onClick: function () {
                    state.inspected[doc.id] = !state.inspected[doc.id];
                    render();
                  }
                },
                isInspected ? 'Verberg brondetails' : 'Inspecteer bron'
              )
            );
          }

          cardKids.push(btnRow);
          resultsBox.appendChild(api.el('article', { className: cardCls, 'data-dc-doc-id': doc.id }, cardKids));
        });
      }

      root.appendChild(resultsBox);

      // Submit shortlist
      var pinnedCount = Object.keys(state.pinned).length;
      var flaggedCount = Object.keys(state.flagged).length;
      var submitBtn = api.el(
        'button',
        {
          type: 'button',
          className: 'dc-btn dc-btn--primary',
          'data-dc-action': 'submit-stage',
          onClick: function () {
            if (requireQueryUse && state.searchedCount === 0 && !state.query.trim()) {
              state.mistakes += 1;
              api.recordMistake('Voer eerst een echte zoekopdracht uit in de zoekbalk voordat je bronnen inlevert.');
              return;
            }
            for (var opIdx = 0; opIdx < requiredOperators.length; opIdx += 1) {
              var reqOp = requiredOperators[opIdx];
              if (state.usedOperators.indexOf(reqOp) === -1) {
                state.mistakes += 1;
                api.recordMistake('Gebruik ook de zoekoperator "' + reqOp + '" in je zoekopdracht (bijv. via de zoekbalk) en druk op Zoeken.');
                return;
              }
            }
            var wrongPins = [];
            Object.keys(state.pinned).forEach(function (id) {
              if (requiredIds.indexOf(id) === -1) wrongPins.push(id);
            });
            var missingPins = requiredIds.filter(function (id) { return !state.pinned[id]; });
            var missingFlags = flagIds.filter(function (id) { return !state.flagged[id]; });

            if (wrongPins.length > 0 || missingPins.length > 0 || missingFlags.length > 0) {
              state.mistakes += 1;
              var tips = [];
              if (wrongPins.length > 0) {
                var badDoc = docs.find(function (d) { return d.id === wrongPins[0]; });
                tips.push(
                  'Je pinde een ongeschikte bron vast ("' +
                    (badDoc ? badDoc.title : wrongPins[0]) +
                    '"): ' +
                    (badDoc && badDoc.trapReason ? badDoc.trapReason : 'controleer datum, afzender of of het reclame/AI-hallucinatie is.')
                );
              }
              if (missingPins.length > 0) {
                tips.push('Je mist nog ' + missingPins.length + ' betrouwbare bron(nen).');
              }
              if (missingFlags.length > 0) {
                tips.push('Markeer ook nog ' + missingFlags.length + ' misleidende/gesponsorde bron(nen).');
              }
              api.recordMistake(tips.join(' '));
              return;
            }

            state.completed = true;
            var maxScore = 100;
            var score = Math.max(60, maxScore - state.mistakes * 10);
            api.completeStage({
              score: score,
              maxScore: maxScore,
              mistakes: state.mistakes,
              summary: cfg.successSummary || 'Sterk zoekwerk! Je hebt de juiste betrouwbare bronnen geselecteerd en misleidende resultaten uitgefilterd.'
            });
          }
        },
        'Controleer bronselectie (' + pinnedCount + ' gepind, ' + flaggedCount + ' gemarkeerd)'
      );

      root.appendChild(api.el('div', { className: 'dc-eng__actions' }, [submitBtn]));
      containerEl.appendChild(root);
    }

    render();

    return {
      reset: function () {
        state.query = cfg.initialQuery || '';
        state.typeFilter = 'Alle typen';
        state.yearFilter = 'Alle jaren';
        state.aiMode = false;
        state.searchedCount = 0;
        state.usedOperators = [];
        state.pinned = {};
        state.flagged = {};
        state.inspected = {};
        state.mistakes = 0;
        state.completed = false;
        render();
      },
      getState: function () {
        return {
          query: state.query,
          searchedCount: state.searchedCount,
          pinned: Object.keys(state.pinned),
          flagged: Object.keys(state.flagged),
          completed: state.completed
        };
      }
    };
  }

  DigComp.Engines.register('m01', factory);
})(typeof window !== 'undefined' ? window : globalThis);
