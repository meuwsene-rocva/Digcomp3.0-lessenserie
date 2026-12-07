/**
 * Capstone Runner (Week-5 Multi-Engine Capstone Orchestrator)
 * Koppelt in elke ronde een echte sub-engine (m01..m16) met eigen missiebriefing, zodat elke
 * Week-5 capstone én elke Niveau-1 basisles meerdere praktische vaardigheden in één vloeiende beroepsmissie combineert.
 */
(function (global) {
  'use strict';

  var DigComp = (global.DigComp = global.DigComp || {});

  function factory(containerEl, stageConfig, api) {
    var cfg = stageConfig || {};
    var subEngineId = String(cfg.subEngine || '').trim().toLowerCase();
    var subConfig = cfg.subConfig || cfg;

    DigComp.clearNode(containerEl);

    var wrapper = api.el('div', {
      className: 'dc-eng',
      'data-dc-engine-widget': 'capstone',
      'data-dc-sub-engine': subEngineId
    });

    if (cfg.capstoneBanner || cfg.title) {
      wrapper.appendChild(
        api.el('div', { className: 'dc-capstone__banner' }, [
          api.el('strong', null, '🎯 Missiedeel: ' + (cfg.title || cfg.capstoneBanner)),
          api.el('span', { className: 'dc-eng__pill dc-eng__pill--ai' }, 'Simulatie: ' + subEngineId.toUpperCase())
        ])
      );
    }

    var subHost = api.el('div', { 'data-dc-capstone-subhost': subEngineId });
    wrapper.appendChild(subHost);
    containerEl.appendChild(wrapper);

    var subFactory = DigComp.Engines && typeof DigComp.Engines.get === 'function'
      ? DigComp.Engines.get(subEngineId)
      : null;

    if (!subFactory) {
      subHost.appendChild(
        api.el('div', { className: 'dc-alert dc-alert--error', role: 'alert' }, 'Sub-engine "' + subEngineId + '" is niet geladen voor deze capstone-ronde.')
      );
      return {
        reset: function () {},
        getState: function () { return { subEngine: subEngineId, error: 'missing_sub_engine' }; }
      };
    }

    var subInstance = subFactory(subHost, subConfig, api) || null;

    return {
      destroy: function () {
        if (subInstance && typeof subInstance.destroy === 'function') {
          subInstance.destroy();
        }
      },
      reset: function () {
        if (subInstance && typeof subInstance.reset === 'function') {
          subInstance.reset();
        }
      },
      undo: function () {
        if (subInstance && typeof subInstance.undo === 'function') {
          subInstance.undo();
        }
      },
      getState: function () {
        return {
          subEngine: subEngineId,
          subState: subInstance && typeof subInstance.getState === 'function' ? subInstance.getState() : null
        };
      }
    };
  }

  DigComp.Engines.register('capstone', factory);
})(typeof window !== 'undefined' ? window : globalThis);
