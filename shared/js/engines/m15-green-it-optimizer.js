/**
 * Engine M15: Green-IT & CO2-Simulator (DigComp 3.0 — 4.4 Milieueffecten van digitale technologieën)
 * Interactieve duurzaamheidssimulator voor hardware-levensduur, cloud-/data-opschoning en AI-energiegebruik
 * met live berekende kWh, kg CO2e, e-waste (g), kosten en inline SVG-vergelijkingsgrafiek.
 */
(function (global) {
  'use strict';

  var DigComp = (global.DigComp = global.DigComp || {});

  function factory(containerEl, stageConfig, api) {
    var cfg = stageConfig || {};
    var baseline = cfg.baseline || { co2Kg: 420, kwh: 950, ewasteG: 2400, budgetEur: 2000 };
    var targetCo2Kg = Number(cfg.targetCo2Kg) || 240;
    var maxBudgetEur = Number(cfg.maxBudgetEur) || baseline.budgetEur || 2000;
    var levers = Array.isArray(cfg.levers) ? cfg.levers : [];

    var state = {
      enabledLevers: {}, // leverId -> true
      mistakes: 0,
      completed: false
    };

    levers.forEach(function (lv) {
      if (lv.initialEnabled) state.enabledLevers[lv.id] = true;
    });

    function snapshot() {
      return { enabledLevers: Object.assign({}, state.enabledLevers) };
    }

    function restore(snap) {
      state.enabledLevers = Object.assign({}, snap.enabledLevers);
      render();
    }

    function computeMetrics() {
      var co2 = baseline.co2Kg;
      var kwh = baseline.kwh;
      var ewaste = baseline.ewasteG;
      var cost = 0;
      var greenwashingPicked = [];

      levers.forEach(function (lv) {
        if (state.enabledLevers[lv.id]) {
          co2 -= Number(lv.co2SavedKg) || 0;
          kwh -= Number(lv.kwhSaved) || 0;
          ewaste -= Number(lv.ewasteSavedG) || 0;
          cost += Number(lv.costEur) || 0;
          if (lv.isGreenwashing) greenwashingPicked.push(lv);
        }
      });

      return {
        co2: Math.max(10, Math.round(co2)),
        kwh: Math.max(20, Math.round(kwh)),
        ewaste: Math.max(0, Math.round(ewaste)),
        cost: Math.round(cost),
        greenwashingPicked: greenwashingPicked,
        co2Met: co2 <= targetCo2Kg,
        budgetMet: cost <= maxBudgetEur
      };
    }

    function render() {
      DigComp.clearNode(containerEl);
      var m = computeMetrics();
      var savedPct = Math.max(0, Math.min(100, Math.round(((baseline.co2Kg - m.co2) / Math.max(1, baseline.co2Kg - targetCo2Kg)) * 100)));
      api.setProgress(Math.round(savedPct / 20), 5);

      var root = api.el('div', { className: 'dc-eng', 'data-dc-engine-widget': 'm15' });

      root.appendChild(
        api.el('div', { className: 'dc-eng__brief' }, [
          api.el('strong', null, (cfg.missionTitle || 'Green-IT & CO₂-Simulator') + ': '),
          cfg.instruction || 'Activeer duurzame ICT-, cloud- en AI-maatregelen totdat de CO₂-uitstoot onder de doelgrens komt, binnen budget en zonder greenwashing.'
        ])
      );

      // KPI Strip
      root.appendChild(
        api.el('div', { className: 'dc-m15__kpis' }, [
          api.el('div', { className: 'dc-m15__kpi' }, [
            api.el('div', { className: 'dc-eng__meta' }, 'CO₂-uitstoot (doel ≤ ' + targetCo2Kg + ' kg)'),
            api.el('div', { className: 'dc-m15__kpi-val', 'data-dc-m15-co2': String(m.co2) }, m.co2 + ' kg CO₂e')
          ]),
          api.el('div', { className: 'dc-m15__kpi' }, [
            api.el('div', { className: 'dc-eng__meta' }, 'Energieverbruik'),
            api.el('div', { className: 'dc-m15__kpi-val' }, m.kwh + ' kWh/jr')
          ]),
          api.el('div', { className: 'dc-m15__kpi' }, [
            api.el('div', { className: 'dc-eng__meta' }, 'E-waste afval'),
            api.el('div', { className: 'dc-m15__kpi-val' }, m.ewaste + ' g')
          ]),
          api.el('div', { className: 'dc-m15__kpi' }, [
            api.el('div', { className: 'dc-eng__meta' }, 'Kosten (max €' + maxBudgetEur + ')'),
            api.el('div', { className: 'dc-m15__kpi-val' }, '€' + m.cost)
          ])
        ])
      );

      // Live SVG bar chart: Start vs Huidig vs Doel
      var maxVal = Math.max(baseline.co2Kg, targetCo2Kg, m.co2, 1);
      var barW = function (val) { return Math.max(8, Math.round((val / maxVal) * 230)); };
      var svgChart = api.svgEl('svg', { viewBox: '0 0 380 86', width: '100%', height: '86', role: 'img', 'aria-label': 'CO2 vergelijkingsgrafiek start, huidig en doel' }, [
        api.svgEl('text', { x: '4', y: '20', fill: '#0f172a', 'font-size': '11' }, 'Startsituatie'),
        api.svgEl('rect', { x: '95', y: '8', width: String(barW(baseline.co2Kg)), height: '16', rx: '3', fill: '#94a3b8' }),
        api.svgEl('text', { x: String(102 + barW(baseline.co2Kg)), y: '20', fill: '#0f172a', 'font-size': '11' }, baseline.co2Kg + ' kg'),

        api.svgEl('text', { x: '4', y: '48', fill: '#0f172a', 'font-size': '11', 'font-weight': 'bold' }, 'Jouw plan'),
        api.svgEl('rect', { x: '95', y: '36', width: String(barW(m.co2)), height: '16', rx: '3', fill: m.co2Met ? '#16a34a' : '#2563eb' }),
        api.svgEl('text', { x: String(102 + barW(m.co2)), y: '48', fill: '#0f172a', 'font-size': '11', 'font-weight': 'bold' }, m.co2 + ' kg'),

        api.svgEl('text', { x: '4', y: '76', fill: '#0f172a', 'font-size': '11' }, 'Klimaatdoel'),
        api.svgEl('rect', { x: '95', y: '64', width: String(barW(targetCo2Kg)), height: '16', rx: '3', fill: '#0d9488' }),
        api.svgEl('text', { x: String(102 + barW(targetCo2Kg)), y: '76', fill: '#0f172a', 'font-size': '11' }, '≤ ' + targetCo2Kg + ' kg')
      ]);

      root.appendChild(api.el('div', { className: 'dc-eng__panel' }, [svgChart]));

      // Interactive Levers
      var leverList = api.el('div', { className: 'dc-eng__list' });
      levers.forEach(function (lv) {
        var on = Boolean(state.enabledLevers[lv.id]);
        var chk = api.el('input', {
          type: 'checkbox',
          id: 'm15-lv-' + lv.id,
          checked: on,
          'data-dc-m15-lever': lv.id,
          onChange: function (ev) {
            var prev = snapshot();
            api.pushUndo(function () { restore(prev); });
            if (ev.target.checked) state.enabledLevers[lv.id] = true;
            else delete state.enabledLevers[lv.id];
            api.setFeedback('info', lv.label + (ev.target.checked ? ' geactiveerd.' : ' uitgeschakeld.'));
            render();
          }
        });
        leverList.appendChild(
          api.el('label', { className: 'dc-eng__toggle-row', for: 'm15-lv-' + lv.id }, [
            api.el('div', null, [
              api.el('strong', null, lv.label),
              api.el('div', { className: 'dc-eng__meta' }, [
                api.el('span', { className: 'dc-eng__pill' }, lv.category || 'ICT'),
                api.el('span', null, lv.description || ''),
                api.el('span', { className: 'dc-eng__pill' }, 'Kosten: €' + (lv.costEur || 0))
              ])
            ]),
            chk
          ])
        );
      });
      root.appendChild(api.el('div', { className: 'dc-eng__panel' }, [
        api.el('h3', { className: 'dc-eng__panel-title' }, 'Kies duurzame ICT-, cloud- en AI-maatregelen'),
        leverList
      ]));

      var submitBtn = api.el(
        'button',
        {
          type: 'button',
          className: 'dc-btn dc-btn--primary',
          'data-dc-action': 'submit-stage',
          onClick: function () {
            var latest = computeMetrics();
            if (latest.greenwashingPicked.length > 0) {
              state.mistakes += 1;
              var gw = latest.greenwashingPicked[0];
              api.recordMistake('Pas op voor greenwashing of contraproductieve maatregel ("' + gw.label + '"): ' + (gw.warningReason || 'deze verhoogt e-waste of levert nauwelijks echte reductie op.'));
              return;
            }
            if (!latest.budgetMet) {
              state.mistakes += 1;
              api.recordMistake('Je zit boven het maximale budget (€' + latest.cost + ' > €' + maxBudgetEur + '). Schakel duurdere maatregelen uit en kies slimme quick wins.');
              return;
            }
            if (!latest.co2Met) {
              state.mistakes += 1;
              api.recordMistake('De CO₂-uitstoot (' + latest.co2 + ' kg) is nog boven het doel van ' + targetCo2Kg + ' kg. Activeer extra effectieve maatregelen.');
              return;
            }
            state.completed = true;
            var score = Math.max(60, 100 - state.mistakes * 10);
            api.completeStage({
              score: score,
              maxScore: 100,
              mistakes: state.mistakes,
              summary: cfg.successSummary || 'Klimaatdoel behaald (' + latest.co2 + ' kg CO₂e binnen €' + maxBudgetEur + ' budget) zonder greenwashing!'
            });
          }
        },
        'Dien Green-IT plan in (' + m.co2 + ' / ≤ ' + targetCo2Kg + ' kg CO₂e)'
      );
      root.appendChild(api.el('div', { className: 'dc-eng__actions' }, [submitBtn]));
      containerEl.appendChild(root);
    }

    render();

    return {
      reset: function () {
        state.enabledLevers = {};
        levers.forEach(function (lv) { if (lv.initialEnabled) state.enabledLevers[lv.id] = true; });
        state.mistakes = 0;
        state.completed = false;
        render();
      },
      getState: function () {
        var m = computeMetrics();
        return {
          enabledLevers: Object.keys(state.enabledLevers),
          co2: m.co2,
          cost: m.cost,
          completed: state.completed
        };
      }
    };
  }

  DigComp.Engines.register('m15', factory);
})(typeof window !== 'undefined' ? window : globalThis);
