/**
 * DigComp 3.0 MBO Lessenserie — Shared 3-Stage Game Shell & Engine Registry
 * Manages Engines.register(), 3-stage HUD (Basis -> Kernmissie -> Verdieping),
 * score/stars, level-calibrated hints, undo/reset, fullscreen, muted-by-default audio,
 * and universal Pointer + Click-to-Place + Keyboard transfer parity.
 */
(function (global) {
  'use strict';

  var DigComp = (global.DigComp = global.DigComp || {});

  var VALID_FEEDBACK_TYPES = {
    info: true,
    success: true,
    warning: true,
    error: true
  };

  var DEFAULT_STAGE_LABELS = [
    'Ronde 1: Basis',
    'Ronde 2: Kernmissie',
    'Ronde 3: Verdieping'
  ];

  var DEFAULT_STAGE_SHORT_NAMES = [
    'Basis',
    'Kernmissie',
    'Verdieping'
  ];

  var HINT_MISTAKE_THRESHOLD = {
    1: 1,
    2: 2,
    3: 2,
    4: 3
  };

  var MAX_UNDO_STACK = 50;
  var DRAG_THRESHOLD_PX = 8;

  function hasOwn(obj, key) {
    return Object.prototype.hasOwnProperty.call(obj, key);
  }

  function safeEl(tag, attrs, children) {
    if (typeof DigComp.el === 'function') {
      return arguments.length >= 3
        ? DigComp.el(tag, attrs, children)
        : DigComp.el(tag, attrs);
    }
    var node = document.createElement(tag);
    if (children !== undefined && children !== null) {
      node.textContent = String(children);
    }
    return node;
  }

  function clearNode(node) {
    if (typeof DigComp.clearNode === 'function') {
      DigComp.clearNode(node);
    } else if (node) {
      node.textContent = '';
    }
  }

  function safeAnnounce(text, priority) {
    if (DigComp.A11y && typeof DigComp.A11y.announce === 'function') {
      DigComp.A11y.announce(text, priority);
    }
  }

  // =========================================================================
  // Engine Registry (window.DigComp.Engines)
  // =========================================================================

  var registry = Object.create(null);

  var Engines = {
    register: function (engineId, factoryFn) {
      if (typeof engineId !== 'string' || !engineId.trim()) {
        throw new TypeError('Engine-ID moet een niet-lege tekst zijn.');
      }
      if (typeof factoryFn !== 'function') {
        throw new TypeError('Engine-factory voor "' + engineId + '" moet een functie zijn.');
      }
      var normalizedId = engineId.trim().toLowerCase();
      registry[normalizedId] = factoryFn;
      return normalizedId;
    },
    get: function (engineId) {
      if (typeof engineId !== 'string' || !engineId.trim()) {
        return null;
      }
      var normalizedId = engineId.trim().toLowerCase();
      return hasOwn(registry, normalizedId) ? registry[normalizedId] : null;
    },
    has: function (engineId) {
      return Engines.get(engineId) !== null;
    },
    list: function () {
      return Object.keys(registry).sort();
    }
  };

  // =========================================================================
  // Universal Transfer Controller (Pointer >8px + Click-to-Place + Keyboard)
  // =========================================================================

  var touchActionOwners = typeof WeakMap === 'function' ? new WeakMap() : null;
  var fallbackTouchActionEls = [];
  var fallbackTouchActionEntries = [];

  function getTouchActionEntry(el) {
    if (touchActionOwners) {
      return touchActionOwners.get(el) || null;
    }
    var idx = fallbackTouchActionEls.indexOf(el);
    return idx !== -1 ? fallbackTouchActionEntries[idx] : null;
  }

  function setTouchActionEntry(el, entry) {
    if (touchActionOwners) {
      touchActionOwners.set(el, entry);
      return;
    }
    var idx = fallbackTouchActionEls.indexOf(el);
    if (idx !== -1) {
      fallbackTouchActionEntries[idx] = entry;
    } else {
      fallbackTouchActionEls.push(el);
      fallbackTouchActionEntries.push(entry);
    }
  }

  function deleteTouchActionEntry(el) {
    if (touchActionOwners) {
      touchActionOwners.delete(el);
      return;
    }
    var idx = fallbackTouchActionEls.indexOf(el);
    if (idx !== -1) {
      fallbackTouchActionEls.splice(idx, 1);
      fallbackTouchActionEntries.splice(idx, 1);
    }
  }

  function acquireTouchAction(itemEl) {
    if (
      !itemEl ||
      (typeof itemEl !== 'object' && typeof itemEl !== 'function') ||
      !itemEl.style ||
      typeof itemEl.style !== 'object'
    ) {
      return function () {};
    }
    var entry = getTouchActionEntry(itemEl);
    if (!entry) {
      var prevTouchAction = '';
      try {
        prevTouchAction = itemEl.style.touchAction || '';
      } catch {
        prevTouchAction = '';
      }
      entry = { count: 0, prevTouchAction: prevTouchAction };
      setTouchActionEntry(itemEl, entry);
    }
    entry.count += 1;
    try {
      itemEl.style.touchAction = 'none';
    } catch {
      // Guard read-only style mock
    }
    var released = false;
    return function releaseTouchAction() {
      if (released) {
        return;
      }
      released = true;
      var current = getTouchActionEntry(itemEl);
      if (!current || current !== entry) {
        return;
      }
      current.count -= 1;
      if (current.count <= 0) {
        deleteTouchActionEntry(itemEl);
        try {
          if (itemEl.style && typeof itemEl.style === 'object') {
            itemEl.style.touchAction = current.prevTouchAction;
          }
        } catch {
          // Guard read-only style mock during cleanup
        }
      }
    };
  }

  function createTransferController(options) {
    var opts = options && typeof options === 'object' ? options : {};
    var onPlace = typeof opts.onPlace === 'function' ? opts.onPlace : function () {};
    var onSelect = typeof opts.onSelect === 'function' ? opts.onSelect : null;
    var onClear = typeof opts.onClear === 'function' ? opts.onClear : null;
    var announceFn = typeof opts.announce === 'function' ? opts.announce : safeAnnounce;

    var items = [];
    var zones = [];
    var cleanups = [];
    var selected = null;
    var destroyed = false;

    function safeTransferAnnounce(msg) {
      try {
        announceFn(msg);
      } catch {
        // Isolate faulty announce callback
      }
    }

    function setZonesActive(active) {
      for (var i = 0; i < zones.length; i += 1) {
        var zEl = zones[i].el;
        if (zEl && zEl.classList) {
          zEl.classList.toggle('dc-dropzone--active', Boolean(active));
        }
      }
    }

    function clearSelection() {
      if (!selected) {
        return;
      }
      if (selected.el) {
        if (selected.el.classList) {
          selected.el.classList.remove('dc-selected');
        }
        selected.el.setAttribute('aria-pressed', 'false');
      }
      selected = null;
      setZonesActive(false);
      if (onClear) {
        try {
          onClear();
        } catch {
          // Isolate faulty transfer onClear callback
        }
      }
    }

    function selectItem(entry) {
      if (destroyed || !entry) {
        return;
      }
      if (selected && selected.id === entry.id && selected.el === entry.el) {
        clearSelection();
        safeTransferAnnounce('Selectie geannuleerd.');
        return;
      }
      clearSelection();
      selected = entry;
      if (entry.el.classList) {
        entry.el.classList.add('dc-selected');
      }
      entry.el.setAttribute('aria-pressed', 'true');
      setZonesActive(true);
      safeTransferAnnounce(entry.label + ' geselecteerd. Kies nu een doelvak met klikken of Enter.');
      if (onSelect) {
        try {
          onSelect(entry.id, entry.el);
        } catch {
          // Isolate faulty transfer onSelect callback
        }
      }
    }

    function placeSelectedInZone(zoneEntry) {
      if (destroyed || !selected || !zoneEntry) {
        return false;
      }
      var itemEntry = selected;
      var result = false;
      try {
        result = onPlace(itemEntry.id, zoneEntry.id, itemEntry.el, zoneEntry.el);
      } catch {
        return false;
      }
      if (result !== false) {
        safeTransferAnnounce(itemEntry.label + ' geplaatst in ' + zoneEntry.label + '.');
        clearSelection();
        return true;
      }
      return false;
    }

    function focusSibling(list, currentEntry, delta) {
      if (list.length === 0) {
        return;
      }
      var idx = list.indexOf(currentEntry);
      if (idx === -1) {
        return;
      }
      var nextIdx = (idx + delta + list.length) % list.length;
      var target = list[nextIdx].el;
      if (target && typeof target.focus === 'function') {
        target.focus();
      }
    }

    function findZoneByElement(node) {
      var cur = node;
      while (cur) {
        for (var i = 0; i < zones.length; i += 1) {
          if (zones[i].el === cur) {
            return zones[i];
          }
        }
        cur = cur.parentNode;
      }
      return null;
    }

    function bindListener(target, type, fn) {
      target.addEventListener(type, fn);
      cleanups.push(function () {
        target.removeEventListener(type, fn);
      });
    }

    function registerItem(itemEl, itemId, label) {
      if (!itemEl || destroyed) {
        return;
      }
      var entry = {
        el: itemEl,
        id: String(itemId),
        label: label ? String(label) : (itemEl.textContent || String(itemId)).trim()
      };
      items.push(entry);

      if (itemEl.classList) {
        itemEl.classList.add('dc-selectable');
      }
      itemEl.setAttribute('tabindex', '0');
      itemEl.tabIndex = 0;
      if (!itemEl.getAttribute('role')) {
        itemEl.setAttribute('role', 'button');
      }
      itemEl.setAttribute('aria-pressed', 'false');
      itemEl.setAttribute('data-dc-transfer-item', entry.id);

      var releaseTouchAction = acquireTouchAction(itemEl);

      var pointerDown = false;
      var dragged = false;
      var startX = 0;
      var startY = 0;
      var suppressNextClick = false;
      var suppressTimer = null;

      function clearSuppressTimer() {
        if (suppressTimer !== null) {
          clearTimeout(suppressTimer);
          suppressTimer = null;
        }
      }

      cleanups.push(releaseTouchAction);
      cleanups.push(function () {
        clearSuppressTimer();
        suppressNextClick = false;
      });

      bindListener(itemEl, 'click', function (evt) {
        if (typeof evt.stopPropagation === 'function') {
          evt.stopPropagation();
        }
        if (suppressNextClick) {
          suppressNextClick = false;
          clearSuppressTimer();
          if (typeof evt.preventDefault === 'function') {
            evt.preventDefault();
          }
          return;
        }
        selectItem(entry);
      });

      bindListener(itemEl, 'keydown', function (evt) {
        var key = evt.key;
        if (key === 'Enter' || key === ' ' || key === 'Spacebar') {
          if (typeof evt.preventDefault === 'function') {
            evt.preventDefault();
          }
          if (typeof evt.stopPropagation === 'function') {
            evt.stopPropagation();
          }
          selectItem(entry);
        } else if (key === 'Escape') {
          if (selected) {
            if (typeof evt.preventDefault === 'function') {
              evt.preventDefault();
            }
            if (typeof evt.stopPropagation === 'function') {
              evt.stopPropagation();
            }
            clearSelection();
            safeTransferAnnounce('Selectie geannuleerd.');
          }
        } else if (key === 'ArrowRight' || key === 'ArrowDown') {
          if (typeof evt.preventDefault === 'function') {
            evt.preventDefault();
          }
          if (typeof evt.stopPropagation === 'function') {
            evt.stopPropagation();
          }
          focusSibling(items, entry, 1);
        } else if (key === 'ArrowLeft' || key === 'ArrowUp') {
          if (typeof evt.preventDefault === 'function') {
            evt.preventDefault();
          }
          if (typeof evt.stopPropagation === 'function') {
            evt.stopPropagation();
          }
          focusSibling(items, entry, -1);
        }
      });

      bindListener(itemEl, 'pointerdown', function (evt) {
        if (evt.button !== undefined && evt.button !== 0) {
          return;
        }
        pointerDown = true;
        dragged = false;
        startX = evt.clientX || 0;
        startY = evt.clientY || 0;
      });

      if (typeof document !== 'undefined') {
        bindListener(document, 'pointermove', function (evt) {
          if (!pointerDown) {
            return;
          }
          var dx = (evt.clientX || 0) - startX;
          var dy = (evt.clientY || 0) - startY;
          if (!dragged && Math.sqrt(dx * dx + dy * dy) > DRAG_THRESHOLD_PX) {
            dragged = true;
            if (!selected || selected.el !== entry.el) {
              selectItem(entry);
            }
          }
        });

        bindListener(document, 'pointerup', function (evt) {
          if (!pointerDown) {
            return;
          }
          pointerDown = false;
          if (dragged) {
            dragged = false;
            var targetInsideItem =
              !evt.target ||
              evt.target === document ||
              evt.target === itemEl ||
              (typeof itemEl.contains === 'function' && itemEl.contains(evt.target));
            if (targetInsideItem) {
              suppressNextClick = true;
              clearSuppressTimer();
              suppressTimer = setTimeout(function () {
                suppressTimer = null;
                suppressNextClick = false;
              }, 0);
            } else {
              clearSuppressTimer();
              suppressNextClick = false;
            }
            if (typeof document.elementFromPoint === 'function') {
              var hit = document.elementFromPoint(evt.clientX || 0, evt.clientY || 0);
              var zoneTarget =
                hit && typeof hit.closest === 'function'
                  ? findZoneByElement(hit.closest('.dc-dropzone') || hit)
                  : findZoneByElement(hit);
              if (zoneTarget) {
                var placed = placeSelectedInZone(zoneTarget);
                if (placed && evt.pointerType === 'touch') {
                  clearSuppressTimer();
                  suppressNextClick = false;
                }
              }
            }
          }
        });

        bindListener(document, 'pointercancel', function () {
          pointerDown = false;
          dragged = false;
        });
      }
    }

    function registerZone(zoneEl, zoneId, label) {
      if (!zoneEl || destroyed) {
        return;
      }
      var entry = {
        el: zoneEl,
        id: String(zoneId),
        label: label ? String(label) : (zoneEl.getAttribute('aria-label') || String(zoneId))
      };
      zones.push(entry);

      if (zoneEl.classList) {
        zoneEl.classList.add('dc-dropzone');
      }
      zoneEl.setAttribute('tabindex', '0');
      zoneEl.tabIndex = 0;
      if (!zoneEl.getAttribute('role')) {
        zoneEl.setAttribute('role', 'button');
      }
      zoneEl.setAttribute('data-dc-transfer-zone', entry.id);

      bindListener(zoneEl, 'click', function () {
        if (selected) {
          placeSelectedInZone(entry);
        }
      });

      bindListener(zoneEl, 'keydown', function (evt) {
        var key = evt.key;
        if (key === 'Enter' || key === ' ' || key === 'Spacebar') {
          if (selected) {
            if (typeof evt.preventDefault === 'function') {
              evt.preventDefault();
            }
            placeSelectedInZone(entry);
          }
        } else if (key === 'Escape') {
          if (selected) {
            if (typeof evt.preventDefault === 'function') {
              evt.preventDefault();
            }
            if (typeof evt.stopPropagation === 'function') {
              evt.stopPropagation();
            }
            var prevItem = selected.el;
            clearSelection();
            safeTransferAnnounce('Selectie geannuleerd.');
            if (prevItem && typeof prevItem.focus === 'function') {
              prevItem.focus();
            }
          }
        } else if (key === 'ArrowRight' || key === 'ArrowDown') {
          if (typeof evt.preventDefault === 'function') {
            evt.preventDefault();
          }
          focusSibling(zones, entry, 1);
        } else if (key === 'ArrowLeft' || key === 'ArrowUp') {
          if (typeof evt.preventDefault === 'function') {
            evt.preventDefault();
          }
          focusSibling(zones, entry, -1);
        }
      });
    }

    function isNodeDisconnected(node) {
      if (!node) {
        return true;
      }
      if (typeof node.isConnected === 'boolean') {
        return !node.isConnected;
      }
      var cur = node;
      while (cur) {
        if (cur.nodeType === 9) {
          return false;
        }
        cur = cur.parentNode;
      }
      return true;
    }

    function isDisconnected() {
      if (destroyed) {
        return true;
      }
      if (items.length === 0 && zones.length === 0) {
        return false;
      }
      if (items.length > 0) {
        var allItemsDisconnected = true;
        for (var i = 0; i < items.length; i += 1) {
          if (!isNodeDisconnected(items[i].el)) {
            allItemsDisconnected = false;
            break;
          }
        }
        if (allItemsDisconnected) {
          return true;
        }
      }
      if (zones.length > 0) {
        var allZonesDisconnected = true;
        for (var j = 0; j < zones.length; j += 1) {
          if (!isNodeDisconnected(zones[j].el)) {
            allZonesDisconnected = false;
            break;
          }
        }
        if (allZonesDisconnected) {
          return true;
        }
      }
      return false;
    }

    return {
      registerItem: registerItem,
      registerZone: registerZone,
      clearSelection: clearSelection,
      isDisconnected: isDisconnected,
      getSelected: function () {
        return selected ? { id: selected.id, el: selected.el, label: selected.label } : null;
      },
      destroy: function () {
        if (destroyed) {
          return;
        }
        destroyed = true;
        try {
          clearSelection();
        } catch {
          // Guard clearSelection error during destroy
        } finally {
          for (var i = 0; i < cleanups.length; i += 1) {
            try {
              cleanups[i]();
            } catch {
              // Guard individual listener cleanup error
            }
          }
          cleanups.length = 0;
          items.length = 0;
          zones.length = 0;
        }
      }
    };
  }

  // =========================================================================
  // Lazy Web Audio Tone Generator (Muted by Default, Headless-Safe)
  // =========================================================================

  function createTonePlayer() {
    var audioCtx = null;

    function play(kind) {
      try {
        var Ctx = global.AudioContext || global.webkitAudioContext;
        if (typeof Ctx !== 'function') {
          return false;
        }
        if (!audioCtx) {
          audioCtx = new Ctx();
        }
        if (audioCtx.state === 'suspended' && typeof audioCtx.resume === 'function') {
          audioCtx.resume().catch(function () {});
        }
        var osc = audioCtx.createOscillator();
        var gain = audioCtx.createGain();
        var now = audioCtx.currentTime || 0;

        var freq = 440;
        var duration = 0.12;
        if (kind === 'success') {
          freq = 587.33;
          duration = 0.16;
        } else if (kind === 'error' || kind === 'warning') {
          freq = 261.63;
          duration = 0.18;
        } else if (kind === 'stage') {
          freq = 659.25;
          duration = 0.24;
        }

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now);
        osc.stop(now + duration);
        return true;
      } catch {
        return false;
      }
    }

    function close() {
      if (audioCtx && typeof audioCtx.close === 'function') {
        try {
          audioCtx.close().catch(function () {});
        } catch {
          // Ignore AudioContext close failure
        }
      }
      audioCtx = null;
    }

    return { play: play, close: close };
  }

  // =========================================================================
  // GameShell.mount(containerEl, gameConfig, options)
  // =========================================================================

  function resolveStageHints(stageConfig, level, stageIndex) {
    var hints = [];
    if (stageConfig && Array.isArray(stageConfig.hints)) {
      for (var i = 0; i < stageConfig.hints.length; i += 1) {
        if (typeof stageConfig.hints[i] === 'string' && stageConfig.hints[i].trim()) {
          hints.push(stageConfig.hints[i].trim());
        }
      }
    } else if (stageConfig && typeof stageConfig.hint === 'string' && stageConfig.hint.trim()) {
      hints.push(stageConfig.hint.trim());
    }

    if (hints.length === 0) {
      if (level === 1) {
        hints.push(
          'Stap-voor-stap tip: lees rustig de opdracht boven het speelveld en kies steeds één duidelijke actie in ronde ' +
            stageIndex +
            '.'
        );
        hints.push(
          'Controleer na elke actie de groene of oranje uitlegbalk en gebruik zo nodig Ongedaan maken.'
        );
      } else if (level === 2) {
        hints.push(
          'Checklist-hint: controleer eerst alle gegevens op het scherm en werk systematisch stap voor stap door ronde ' +
            stageIndex +
            '.'
        );
        hints.push(
          'Let op rode vlaggen, brongegevens en de terugkoppeling in de statusbalk na elke handeling.'
        );
      } else if (level === 3) {
        hints.push(
          'Richtvraag: welke regel of uitzondering uit de Spiekkaart helpt je nu het best bij deze praktijksituatie?'
        );
        hints.push(
          'Vergelijk meerdere signalen tegelijk en controleer of er nog een verborgen detail of risico openstaat.'
        );
      } else {
        hints.push(
          'Strategische aanwijzing: weeg risico, naleving en gebruikersimpact tegen elkaar af voordat je definitief bevestigt.'
        );
        hints.push(
          'Controleer randgevallen, aantoonbaarheid en menselijke controle in ronde ' +
            stageIndex +
            '.'
        );
      }
    }
    return hints;
  }

  function formatStarsDisplay(count) {
    var filled = Math.max(0, Math.min(3, Math.trunc(Number(count) || 0)));
    var str = '';
    for (var i = 0; i < 3; i += 1) {
      str += i < filled ? '★' : '☆';
    }
    return str;
  }

  function sanitizeScore(val, fallback) {
    var num = Number(val);
    if (!Number.isFinite(num)) {
      return fallback;
    }
    if (num < 0) {
      return 0;
    }
    if (num > 100000) {
      return 100000;
    }
    return num;
  }

  var mountedShells = typeof WeakMap === 'function' ? new WeakMap() : null;
  var fallbackContainers = [];
  var fallbackHandles = [];

  function getMountedShell(el) {
    if (mountedShells) {
      return mountedShells.get(el) || null;
    }
    var idx = fallbackContainers.indexOf(el);
    return idx !== -1 ? fallbackHandles[idx] : null;
  }

  function setMountedShell(el, h) {
    if (mountedShells) {
      mountedShells.set(el, h);
      return;
    }
    var idx = fallbackContainers.indexOf(el);
    if (idx !== -1) {
      fallbackHandles[idx] = h;
    } else {
      fallbackContainers.push(el);
      fallbackHandles.push(h);
    }
  }

  function deleteMountedShell(el, h) {
    if (mountedShells) {
      if (mountedShells.get(el) === h) {
        mountedShells.delete(el);
      }
      return;
    }
    var idx = fallbackContainers.indexOf(el);
    if (idx !== -1 && fallbackHandles[idx] === h) {
      fallbackContainers.splice(idx, 1);
      fallbackHandles.splice(idx, 1);
    }
  }

  function mount(containerEl, gameConfig, options) {
    if (!containerEl || typeof document === 'undefined') {
      throw new Error('Geldige DOM-container vereist voor GameShell.mount().');
    }
    var prevHandle = getMountedShell(containerEl);
    if (prevHandle && typeof prevHandle.destroy === 'function') {
      prevHandle.destroy();
    }
    var cfg = gameConfig && typeof gameConfig === 'object' ? gameConfig : {};
    var opts = options && typeof options === 'object' ? options : {};
    var store = opts.store || DigComp.Store || null;
    var lessonId = typeof opts.lessonId === 'string' ? opts.lessonId : null;
    var level = Number(opts.level) >= 1 && Number(opts.level) <= 4 ? Number(opts.level) : 2;
    var engineId = typeof cfg.engine === 'string' ? cfg.engine.trim().toLowerCase() : '';
    var stages = Array.isArray(cfg.stages) && cfg.stages.length > 0 ? cfg.stages.slice(0, 3) : [{}, {}, {}];
    while (stages.length < 3) {
      stages.push({ title: DEFAULT_STAGE_LABELS[stages.length] });
    }

    var priorProgress = lessonId && store ? store.getLessonProgress(lessonId) : null;
    var completedStagesSet = {};
    var stageScores = {};
    if (priorProgress) {
      if (Array.isArray(priorProgress.completedStages)) {
        for (var ps = 0; ps < priorProgress.completedStages.length; ps += 1) {
          completedStagesSet[priorProgress.completedStages[ps]] = true;
        }
      }
      if (priorProgress.stageScores && typeof priorProgress.stageScores === 'object') {
        var skeys = Object.keys(priorProgress.stageScores);
        for (var sk = 0; sk < skeys.length; sk += 1) {
          stageScores[skeys[sk]] = {
            score: sanitizeScore(priorProgress.stageScores[skeys[sk]].score, 0),
            maxScore: sanitizeScore(priorProgress.stageScores[skeys[sk]].maxScore, 0)
          };
        }
      }
    }

    var state = {
      engineId: engineId,
      level: level,
      currentStage: 1,
      stars: priorProgress ? priorProgress.stars : 0,
      completedStages: priorProgress && Array.isArray(priorProgress.completedStages)
        ? priorProgress.completedStages.slice()
        : [],
      stageScores: stageScores,
      stageMistakes: 0,
      hintIndex: 0,
      unitProgress: { completed: 0, total: 0 },
      audioEnabled: false,
      isFullscreen: false,
      destroyed: false
    };

    var stageEpoch = 0;
    var stageCompleted = false;
    var undoStack = [];
    var activeTransferControllers = [];
    var engineInstance = null;
    var tonePlayer = createTonePlayer();
    var docCleanups = [];

    clearNode(containerEl);
    if (containerEl.classList) {
      containerEl.classList.add('dc-game-shell');
    }
    containerEl.setAttribute('data-dc-game-root', '');
    containerEl.setAttribute('data-dc-engine', engineId || 'onbekend');

    // --- HUD Construction (Compact 2-Row Layout <= 110px at 1024x600) ---
    var gameTitleText = cfg.title || 'Praktijkgame';
    var stageTitleEl = safeEl(
      'span',
      { className: 'dc-sr-only dc-game-hud__stage-name' },
      ''
    );
    var titleHeadingEl = safeEl(
      'h3',
      {
        style: {
          margin: '0',
          fontSize: 'inherit',
          lineHeight: 'inherit',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
          minWidth: '0'
        }
      },
      gameTitleText
    );
    var titleEl = safeEl(
      'div',
      {
        className: 'dc-game-hud__title',
        title: gameTitleText,
        style: {
          display: 'flex',
          alignItems: 'center',
          flex: '1 1 220px',
          minWidth: '0',
          overflow: 'hidden'
        }
      },
      [titleHeadingEl, stageTitleEl]
    );

    var stageBarEl = safeEl('div', {
      className: 'dc-stage-bar',
      'data-dc-stage-indicator': '1',
      'data-dc-current-stage': '1',
      role: 'group',
      'aria-label': 'Spelrondes'
    });

    var stageButtons = [];
    for (var stIdx = 1; stIdx <= 3; stIdx += 1) {
      var stCfg = stages[stIdx - 1] || {};
      var fullStepLabel = stCfg.title || DEFAULT_STAGE_LABELS[stIdx - 1];
      var stepContent = stCfg.shortLabel
        ? stCfg.shortLabel
        : [
            safeEl('span', { className: 'dc-sr-only' }, 'Ronde '),
            String(stIdx) + ': ' + DEFAULT_STAGE_SHORT_NAMES[stIdx - 1]
          ];
      var stepBtn = safeEl(
        'button',
        {
          type: 'button',
          className: 'dc-stage-step',
          'data-dc-stage-step': String(stIdx),
          title: fullStepLabel,
          style: { padding: '4px 6px' },
          onClick: (function (targetStage) {
            return function () {
              if (canAccessStage(targetStage)) {
                goToStage(targetStage);
              }
            };
          })(stIdx)
        },
        stepContent
      );
      stageButtons.push(stepBtn);
      stageBarEl.appendChild(stepBtn);
    }

    var scoreEl = safeEl(
      'span',
      {
        className: 'dc-score-badge',
        'data-dc-score': '0',
        style: { padding: '0.2rem 0.55rem', fontSize: 'var(--dc-text-xs)' }
      },
      'Score: 0'
    );
    var starsEl = safeEl(
      'span',
      {
        className: 'dc-stars',
        'data-dc-stars': String(state.stars),
        'data-dc-star-count': String(state.stars),
        'aria-label': state.stars + ' van 3 sterren verdiend',
        style: { padding: '0.2rem 0.45rem' }
      },
      formatStarsDisplay(state.stars)
    );

    var hudBtnStyle = { padding: '0.3rem 0.55rem' };

    var hintBtn = safeEl(
      'button',
      {
        type: 'button',
        className: 'dc-btn dc-btn--secondary dc-btn--sm',
        'data-dc-action': 'hint',
        style: hudBtnStyle,
        onClick: function () {
          showNextHint(false);
        }
      },
      'Hint'
    );

    var undoBtn = safeEl(
      'button',
      {
        type: 'button',
        className: 'dc-btn dc-btn--secondary dc-btn--sm',
        'data-dc-action': 'undo',
        disabled: true,
        style: hudBtnStyle,
        onClick: function () {
          performUndo();
        }
      },
      'Ongedaan maken'
    );

    var resetBtn = safeEl(
      'button',
      {
        type: 'button',
        className: 'dc-btn dc-btn--secondary dc-btn--sm',
        'data-dc-action': 'reset-stage',
        style: hudBtnStyle,
        onClick: function () {
          resetStage();
        }
      },
      'Ronde resetten'
    );

    var audioBtn = safeEl(
      'button',
      {
        type: 'button',
        className: 'dc-btn dc-btn--ghost dc-btn--sm',
        'data-dc-action': 'toggle-audio',
        'aria-pressed': 'false',
        style: hudBtnStyle,
        onClick: function () {
          toggleAudio();
        }
      },
      'Geluid: uit'
    );

    var fullscreenBtn = safeEl(
      'button',
      {
        type: 'button',
        className: 'dc-btn dc-btn--ghost dc-btn--sm',
        'data-dc-action': 'fullscreen',
        'aria-pressed': 'false',
        style: hudBtnStyle,
        onClick: function () {
          toggleFullscreen();
        }
      },
      'Volledig scherm'
    );

    var controlsEl = safeEl('div', { className: 'dc-game-hud__controls' }, [
      hintBtn,
      undoBtn,
      resetBtn,
      audioBtn,
      fullscreenBtn
    ]);

    var hudRowStyle = {
      display: 'flex',
      flexWrap: 'wrap',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: '6px 12px',
      flex: '1 1 100%',
      minWidth: '0'
    };

    var hudEl = safeEl('div', { className: 'dc-game-hud' }, [
      safeEl('div', { className: 'dc-game-hud__row', style: hudRowStyle }, [
        titleEl,
        stageBarEl
      ]),
      safeEl('div', { className: 'dc-game-hud__row', style: hudRowStyle }, [
        safeEl(
          'div',
          {
            className: 'dc-game-hud__status',
            style: {
              display: 'inline-flex',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '6px',
              minWidth: '0'
            }
          },
          [scoreEl, starsEl]
        ),
        controlsEl
      ])
    ]);

    var feedbackMsgEl = safeEl('strong', { className: 'dc-feedback__msg' }, '');
    var feedbackDetailEl = safeEl('span', { className: 'dc-feedback__detail' }, '');
    var feedbackEl = safeEl(
      'div',
      {
        className: 'dc-feedback',
        'data-dc-feedback': '',
        'data-type': 'info',
        role: 'status',
        'aria-live': 'polite'
      },
      [feedbackMsgEl, ' ', feedbackDetailEl]
    );

    var hintBoxEl = safeEl('div', {
      className: 'dc-hint-box',
      'data-dc-hint-box': '',
      hidden: true,
      role: 'note'
    });

    var stageHostEl = safeEl('div', {
      className: 'dc-game-stage',
      'data-dc-game-stage': ''
    });

    var overlayEl = safeEl('div', {
      className: 'dc-stage-overlay',
      'data-dc-stage-overlay': '',
      hidden: true
    });

    var stageWrapEl = safeEl(
      'div',
      {
        className: 'dc-game-stage-wrap',
        style: {
          position: 'relative',
          flex: '1 1 auto',
          display: 'flex',
          flexDirection: 'column',
          minHeight: '0'
        }
      },
      [stageHostEl, overlayEl]
    );

    containerEl.appendChild(hudEl);
    containerEl.appendChild(feedbackEl);
    containerEl.appendChild(hintBoxEl);
    containerEl.appendChild(stageWrapEl);

    function getHighestCompletedStage() {
      var maxStage = 0;
      for (var s = 1; s <= 3; s += 1) {
        if (completedStagesSet[s]) {
          maxStage = s;
        }
      }
      return maxStage;
    }

    function canAccessStage(stageNum) {
      if (stageNum === 1) {
        return true;
      }
      return Boolean(completedStagesSet[stageNum] || stageNum <= getHighestCompletedStage() + 1);
    }

    function computeAggregateScore() {
      var totalScore = 0;
      var totalMax = 0;
      var keys = Object.keys(state.stageScores);
      for (var i = 0; i < keys.length; i += 1) {
        totalScore += state.stageScores[keys[i]].score;
        totalMax += state.stageScores[keys[i]].maxScore;
      }
      return { score: totalScore, maxScore: totalMax };
    }

    function updateHud() {
      var curCfg = stages[state.currentStage - 1] || {};
      var currentStageName = curCfg.title || DEFAULT_STAGE_LABELS[state.currentStage - 1];
      stageTitleEl.textContent = ' — ' + currentStageName;
      titleEl.setAttribute('title', gameTitleText + ' — ' + currentStageName);
      stageBarEl.setAttribute('data-dc-stage-indicator', String(state.currentStage));
      stageBarEl.setAttribute('data-dc-current-stage', String(state.currentStage));

      for (var i = 0; i < stageButtons.length; i += 1) {
        var sNum = i + 1;
        var btn = stageButtons[i];
        var isActive = sNum === state.currentStage;
        var isDone = Boolean(completedStagesSet[sNum]);
        var unlocked = canAccessStage(sNum);
        if (btn.classList) {
          btn.classList.toggle('dc-stage-step--active', isActive);
          btn.classList.toggle('dc-stage-step--done', isDone);
        }
        btn.disabled = !unlocked;
        if (unlocked) {
          btn.removeAttribute('disabled');
        } else {
          btn.setAttribute('disabled', '');
        }
        btn.setAttribute('aria-current', isActive ? 'step' : 'false');
      }

      var agg = computeAggregateScore();
      var scoreText =
        agg.maxScore > 0 ? 'Score: ' + agg.score + '/' + agg.maxScore : 'Score: ' + agg.score;
      var scoreAria =
        agg.maxScore > 0
          ? 'Score ' + agg.score + ' van ' + agg.maxScore
          : 'Score ' + agg.score;
      if (state.unitProgress.total > 0) {
        scoreText += ' · ' + state.unitProgress.completed + '/' + state.unitProgress.total;
        scoreAria +=
          ', ' +
          state.unitProgress.completed +
          ' van ' +
          state.unitProgress.total +
          ' stappen';
      }
      scoreEl.textContent = scoreText;
      scoreEl.setAttribute('aria-label', scoreAria);
      scoreEl.setAttribute('data-dc-score', String(agg.score));

      starsEl.textContent = formatStarsDisplay(state.stars);
      starsEl.setAttribute('data-dc-stars', String(state.stars));
      starsEl.setAttribute('data-dc-star-count', String(state.stars));
      starsEl.setAttribute('aria-label', state.stars + ' van 3 sterren verdiend');

      var canUndo =
        undoStack.length > 0 ||
        Boolean(engineInstance && typeof engineInstance.undo === 'function');
      undoBtn.disabled = !canUndo;
      if (canUndo) {
        undoBtn.removeAttribute('disabled');
      } else {
        undoBtn.setAttribute('disabled', '');
      }
    }

    function setFeedback(type, message, detail) {
      var safeType = typeof type === 'string' && hasOwn(VALID_FEEDBACK_TYPES, type) ? type : 'info';
      feedbackEl.setAttribute('data-type', safeType);
      feedbackMsgEl.textContent = message ? String(message) : '';
      feedbackDetailEl.textContent = detail ? String(detail) : '';
    }

    function showNextHint(isAuto) {
      var curCfg = stages[state.currentStage - 1] || {};
      var hints = resolveStageHints(curCfg, level, state.currentStage);
      var idx = Math.min(state.hintIndex, hints.length - 1);
      var hintText = hints[idx];
      state.hintIndex = Math.min(state.hintIndex + 1, hints.length - 1);

      clearNode(hintBoxEl);
      hintBoxEl.appendChild(
        safeEl('strong', null, isAuto ? 'Automatische hint: ' : 'Hint: ')
      );
      hintBoxEl.appendChild(document.createTextNode(hintText));
      hintBoxEl.hidden = false;
      hintBoxEl.removeAttribute('hidden');
      safeAnnounce('Hint getoond: ' + hintText);
    }

    function hideHint() {
      hintBoxEl.hidden = true;
      hintBoxEl.setAttribute('hidden', '');
      clearNode(hintBoxEl);
    }

    function toggleAudio() {
      state.audioEnabled = !state.audioEnabled;
      audioBtn.setAttribute('aria-pressed', state.audioEnabled ? 'true' : 'false');
      audioBtn.textContent = state.audioEnabled ? 'Geluid: aan' : 'Geluid: uit';
      if (state.audioEnabled) {
        tonePlayer.play('info');
      }
      safeAnnounce(state.audioEnabled ? 'Spelgeluid ingeschakeld.' : 'Spelgeluid gedempt.');
    }

    function setFullscreenUi(active) {
      state.isFullscreen = Boolean(active);
      if (containerEl.classList) {
        containerEl.classList.toggle('dc-game-shell--fullscreen', state.isFullscreen);
      }
      fullscreenBtn.setAttribute('aria-pressed', state.isFullscreen ? 'true' : 'false');
      fullscreenBtn.textContent = state.isFullscreen ? 'Sluit volledig scherm' : 'Volledig scherm';
    }

    function exitNativeFullscreen() {
      if (
        typeof document !== 'undefined' &&
        document.fullscreenElement &&
        typeof document.exitFullscreen === 'function'
      ) {
        try {
          var ep = document.exitFullscreen();
          if (ep && typeof ep.then === 'function') {
            return ep.then(
              function () {},
              function () {}
            );
          }
        } catch {
          // Ignore exitFullscreen failure
        }
      }
      return null;
    }

    function toggleFullscreen() {
      var next = !state.isFullscreen;
      setFullscreenUi(next);
      if (next) {
        if (typeof containerEl.requestFullscreen === 'function') {
          try {
            var p = containerEl.requestFullscreen();
            if (p && typeof p.then === 'function') {
              p.then(function () {
                if (!state.isFullscreen || state.destroyed) {
                  exitNativeFullscreen();
                }
              }).catch(function () {});
            }
          } catch {
            // CSS fullscreen fallback remains active
          }
        }
        safeAnnounce('Volledig scherm geopend. Druk op Escape om te sluiten.');
      } else {
        exitNativeFullscreen();
        if (typeof fullscreenBtn.focus === 'function') {
          fullscreenBtn.focus();
        }
        safeAnnounce('Volledig scherm gesloten.');
      }
    }

    function onDocFullscreenChange() {
      if (state.destroyed) {
        exitNativeFullscreen();
        return;
      }
      if (document.fullscreenElement === containerEl && !state.isFullscreen) {
        exitNativeFullscreen();
        return;
      }
      if (!document.fullscreenElement && state.isFullscreen) {
        setFullscreenUi(false);
        if (typeof fullscreenBtn.focus === 'function') {
          fullscreenBtn.focus();
        }
      }
    }

    function onDocKeyDown(evt) {
      if (state.destroyed) {
        return;
      }
      if (
        evt.key === 'Escape' &&
        state.isFullscreen &&
        !evt.defaultPrevented &&
        !(
          typeof document !== 'undefined' &&
          typeof document.querySelector === 'function' &&
          document.querySelector('.dc-modal-backdrop, .dc-popover')
        )
      ) {
        if (typeof evt.preventDefault === 'function') {
          evt.preventDefault();
        }
        toggleFullscreen();
      }
    }

    document.addEventListener('fullscreenchange', onDocFullscreenChange);
    document.addEventListener('keydown', onDocKeyDown);
    docCleanups.push(function () {
      document.removeEventListener('fullscreenchange', onDocFullscreenChange);
      document.removeEventListener('keydown', onDocKeyDown);
    });

    function clearTransferSelections() {
      for (var i = 0; i < activeTransferControllers.length; i += 1) {
        if (
          activeTransferControllers[i] &&
          typeof activeTransferControllers[i].clearSelection === 'function'
        ) {
          try {
            activeTransferControllers[i].clearSelection();
          } catch {
            // Isolate transfer controller clearSelection errors
          }
        }
      }
    }

    function pruneDisconnectedTransferControllers() {
      var remaining = [];
      for (var i = 0; i < activeTransferControllers.length; i += 1) {
        var ctrl = activeTransferControllers[i];
        if (!ctrl) {
          continue;
        }
        var disconnected = false;
        try {
          disconnected =
            typeof ctrl.isDisconnected === 'function' && Boolean(ctrl.isDisconnected());
        } catch {
          disconnected = true;
        }
        if (disconnected) {
          if (typeof ctrl.destroy === 'function') {
            try {
              ctrl.destroy();
            } catch {
              // Isolate transfer controller destroy errors
            }
          }
        } else {
          remaining.push(ctrl);
        }
      }
      activeTransferControllers = remaining;
    }

    function cleanupStageEngine() {
      stageEpoch += 1;
      for (var i = 0; i < activeTransferControllers.length; i += 1) {
        if (
          activeTransferControllers[i] &&
          typeof activeTransferControllers[i].destroy === 'function'
        ) {
          try {
            activeTransferControllers[i].destroy();
          } catch {
            // Guard faulty transfer controller cleanup
          }
        }
      }
      activeTransferControllers.length = 0;

      if (engineInstance && typeof engineInstance.destroy === 'function') {
        try {
          engineInstance.destroy();
        } catch {
          // Guard faulty engine cleanup
        }
      }
      engineInstance = null;
      undoStack.length = 0;
    }

    function performUndo() {
      if (undoStack.length > 0) {
        var snapshotFn = undoStack.pop();
        try {
          snapshotFn();
        } catch {
          // Ignore snapshot restore errors
        }
        updateHud();
        setFeedback('info', 'Laatste actie ongedaan gemaakt.');
        safeAnnounce('Laatste actie ongedaan gemaakt.');
        return;
      }
      if (engineInstance && typeof engineInstance.undo === 'function') {
        try {
          engineInstance.undo();
          updateHud();
          setFeedback('info', 'Laatste actie ongedaan gemaakt.');
          safeAnnounce('Laatste actie ongedaan gemaakt.');
        } catch {
          updateHud();
          setFeedback(
            'warning',
            'Ongedaan maken is op dit moment niet gelukt. Gebruik zo nodig Ronde resetten.'
          );
          safeAnnounce('Ongedaan maken is niet gelukt.');
        }
      }
    }

    function showStageOverlay(stageNum, summaryText) {
      clearNode(overlayEl);
      var headingText =
        stageNum === 3
          ? 'Alle 3 rondes voltooid! (3 sterren)'
          : stageNum === 2
          ? 'Kernmissie behaald! Les voltooid (2 sterren)'
          : 'Ronde 1 voltooid! (1 ster)';

      var actions = [];
      if (stageNum < 3) {
        actions.push(
          safeEl(
            'button',
            {
              type: 'button',
              className: 'dc-btn dc-btn--primary',
              'data-dc-action': 'next-stage',
              onClick: function () {
                goToStage(stageNum + 1);
              }
            },
            'Ga naar ' + DEFAULT_STAGE_LABELS[stageNum]
          )
        );
      } else {
        actions.push(
          safeEl(
            'button',
            {
              type: 'button',
              className: 'dc-btn dc-btn--primary',
              'data-dc-action': 'go-reflection',
              onClick: function () {
                if (state.destroyed) {
                  return;
                }
                var exitPromise = null;
                if (
                  state.isFullscreen ||
                  (typeof document !== 'undefined' && document.fullscreenElement === containerEl)
                ) {
                  setFullscreenUi(false);
                  exitPromise = exitNativeFullscreen();
                }
                overlayEl.hidden = true;
                overlayEl.setAttribute('hidden', '');

                function scrollToReflection() {
                  if (state.destroyed || typeof document === 'undefined') {
                    return;
                  }
                  var refl = document.querySelector('[data-dc-phase="reflection"]');
                  if (refl && typeof refl.scrollIntoView === 'function') {
                    refl.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }
                }

                if (exitPromise && typeof exitPromise.then === 'function') {
                  var scheduleScroll = function () {
                    if (state.destroyed) {
                      return;
                    }
                    if (typeof global.requestAnimationFrame === 'function') {
                      global.requestAnimationFrame(function () {
                        if (state.destroyed) {
                          return;
                        }
                        global.requestAnimationFrame(scrollToReflection);
                      });
                    } else {
                      setTimeout(scrollToReflection, 0);
                    }
                  };
                  exitPromise.then(scheduleScroll, scheduleScroll);
                } else {
                  scrollToReflection();
                }
              }
            },
            'Naar nabespreking & Lesbewijs'
          )
        );
      }

      actions.push(
        safeEl(
          'button',
          {
            type: 'button',
            className: 'dc-btn dc-btn--secondary',
            'data-dc-action': 'replay-stage',
            onClick: function () {
              resetStage();
            }
          },
          'Ronde opnieuw spelen'
        )
      );

      overlayEl.appendChild(
        safeEl('div', { className: 'dc-card dc-stage-overlay__card' }, [
          safeEl('h4', null, headingText),
          safeEl(
            'p',
            null,
            summaryText ||
              'Goed uitgevoerd! Je voortgang is bijgewerkt.'
          ),
          safeEl('div', { className: 'dc-stage-overlay__actions' }, actions)
        ])
      );
      overlayEl.hidden = false;
      overlayEl.removeAttribute('hidden');
    }

    function createEngineApi() {
      var boundEpoch = stageEpoch;
      var boundStage = state.currentStage;

      function isStale() {
        return state.destroyed || boundEpoch !== stageEpoch;
      }

      return {
        level: level,
        el: safeEl,
        svgEl: typeof DigComp.svgEl === 'function' ? DigComp.svgEl : safeEl,
        announce: function (text, priority) {
          if (isStale()) {
            return;
          }
          safeAnnounce(text, priority);
        },
        setFeedback: function (type, message, detail) {
          if (isStale()) {
            return;
          }
          setFeedback(type, message, detail);
          if (state.audioEnabled && (type === 'success' || type === 'error')) {
            tonePlayer.play(type);
          }
        },
        setProgress: function (completedUnits, totalUnits) {
          if (isStale()) {
            return;
          }
          var compNum = Number(completedUnits);
          var totNum = Number(totalUnits);
          state.unitProgress = {
            completed: Number.isFinite(compNum) ? Math.max(0, Math.trunc(compNum)) : 0,
            total: Number.isFinite(totNum) ? Math.max(0, Math.trunc(totNum)) : 0
          };
          updateHud();
        },
        recordMistake: function (reason) {
          if (isStale()) {
            return;
          }
          state.stageMistakes += 1;
          if (reason) {
            setFeedback('warning', String(reason));
          }
          if (state.audioEnabled) {
            tonePlayer.play('error');
          }
          var threshold = HINT_MISTAKE_THRESHOLD[level] || 2;
          if (state.stageMistakes >= threshold) {
            showNextHint(true);
          }
        },
        pushUndo: function (snapshotFn) {
          if (isStale() || typeof snapshotFn !== 'function') {
            return;
          }
          undoStack.push(snapshotFn);
          if (undoStack.length > MAX_UNDO_STACK) {
            undoStack.shift();
          }
          updateHud();
        },
        playTone: function (kind) {
          if (isStale()) {
            return;
          }
          if (state.audioEnabled) {
            tonePlayer.play(kind || 'info');
          }
        },
        createTransferController: function (transferOpts) {
          var ctrl = createTransferController(transferOpts);
          if (isStale()) {
            ctrl.destroy();
            return ctrl;
          }
          activeTransferControllers.push(ctrl);
          return ctrl;
        },
        completeStage: function (payload) {
          if (isStale() || stageCompleted) {
            return;
          }
          stageCompleted = true;

          var data = payload && typeof payload === 'object' ? payload : {};
          var stageNum = boundStage;
          var score = sanitizeScore(data.score, 0);
          var maxScore = sanitizeScore(data.maxScore, score);
          if (maxScore < score) {
            maxScore = score;
          }
          var mistakes =
            data.mistakes !== undefined
              ? sanitizeScore(data.mistakes, state.stageMistakes)
              : state.stageMistakes;
          var summary = typeof data.summary === 'string' ? data.summary : '';

          var key = String(stageNum);
          var prev = state.stageScores[key];
          if (!prev || score >= prev.score) {
            state.stageScores[key] = {
              score: score,
              maxScore: prev ? Math.max(maxScore, prev.maxScore) : maxScore
            };
          } else if (maxScore > prev.maxScore) {
            prev.maxScore = maxScore;
          }
          completedStagesSet[stageNum] = true;
          state.completedStages = [1, 2, 3].filter(function (n) {
            return Boolean(completedStagesSet[n]);
          });

          if (stageNum === 1) {
            state.stars = Math.max(state.stars, 1);
          } else if (stageNum === 2) {
            state.stars = Math.max(state.stars, 2);
          } else if (stageNum === 3) {
            state.stars = 3;
          }

          var progress = null;
          if (lessonId && store && typeof store.completeStage === 'function') {
            progress = store.completeStage(lessonId, stageNum, score, maxScore);
            if (progress && typeof progress.stars === 'number') {
              state.stars = Math.max(state.stars, progress.stars);
            }
          }

          if (state.audioEnabled) {
            tonePlayer.play('stage');
          }

          updateHud();
          setFeedback(
            'success',
            summary || DEFAULT_STAGE_LABELS[stageNum - 1] + ' succesvol afgerond!'
          );
          showStageOverlay(stageNum, summary);
          safeAnnounce(
            DEFAULT_STAGE_LABELS[stageNum - 1] +
              ' afgerond. Je hebt nu ' +
              state.stars +
              ' van 3 sterren.'
          );

          var agg = computeAggregateScore();
          var stageResult = {
            stageIndex: stageNum,
            score: score,
            maxScore: maxScore,
            totalScore: agg.score,
            totalMaxScore: agg.maxScore,
            mistakes: mistakes,
            summary: summary,
            stars: state.stars,
            completedStages: state.completedStages.slice(),
            progress: progress
          };

          if (typeof opts.onStageComplete === 'function') {
            opts.onStageComplete(stageResult);
          }
          if (stageNum >= 2 && typeof opts.onComplete === 'function') {
            opts.onComplete({
              stageIndex: stageNum,
              stars: state.stars,
              score: agg.score,
              maxScore: agg.maxScore,
              completedStages: state.completedStages.slice(),
              progress: progress
            });
          }
        }
      };
    }

    function mountCurrentStage() {
      cleanupStageEngine();
      stageEpoch += 1;
      stageCompleted = false;
      clearNode(stageHostEl);
      overlayEl.hidden = true;
      overlayEl.setAttribute('hidden', '');
      hideHint();
      state.stageMistakes = 0;
      state.hintIndex = 0;
      state.unitProgress = { completed: 0, total: 0 };

      var stageConfig = stages[state.currentStage - 1] || {};
      var factory = Engines.get(engineId);

      if (!factory) {
        var fallbackBox = safeEl('div', { className: 'dc-empty-state' }, [
          safeEl(
            'div',
            { className: 'dc-alert dc-alert--info', role: 'status' },
            'De interactieve game-engine "' +
              (engineId || 'onbekend') +
              '" is nog niet geladen op deze pagina. Controleer of het bijbehorende engine-script beschikbaar is.'
          )
        ]);
        stageHostEl.appendChild(fallbackBox);
        setFeedback('info', 'Game-engine "' + (engineId || 'onbekend') + '" niet geladen.');
        updateHud();
        return;
      }

      var api = createEngineApi();
      setFeedback(
        'info',
        stageConfig.instruction ||
          cfg.introText ||
          'Voer de praktijktaken uit in ' + DEFAULT_STAGE_LABELS[state.currentStage - 1] + '.'
      );

      try {
        engineInstance = factory(stageHostEl, stageConfig, api) || null;
      } catch {
        cleanupStageEngine();
        clearNode(stageHostEl);
        stageHostEl.appendChild(
          safeEl('div', { className: 'dc-empty-state' }, [
            safeEl(
              'div',
              { className: 'dc-alert dc-alert--error', role: 'alert' },
              'De praktijkgame kon deze ronde niet starten door een fout in game-engine "' +
                (engineId || 'onbekend') +
                '". Probeer Ronde resetten of ga verder met de rest van de les.'
            )
          ])
        );
        setFeedback(
          'error',
          'Er trad een fout op bij het laden van ronde ' + state.currentStage + '.'
        );
        safeAnnounce('Er trad een fout op bij het laden van de spelronde.', 'assertive');
        updateHud();
        return;
      }
      updateHud();
    }

    function goToStage(stageIndex) {
      if (state.destroyed) {
        return;
      }
      var target = Math.max(1, Math.min(3, Math.trunc(Number(stageIndex) || 1)));
      state.currentStage = target;
      mountCurrentStage();
    }

    function resetStage() {
      if (state.destroyed) {
        return;
      }
      stageCompleted = false;
      undoStack.length = 0;
      state.stageMistakes = 0;
      state.hintIndex = 0;
      state.unitProgress = { completed: 0, total: 0 };
      overlayEl.hidden = true;
      overlayEl.setAttribute('hidden', '');
      hideHint();

      if (engineInstance && typeof engineInstance.reset === 'function') {
        clearTransferSelections();
        try {
          engineInstance.reset();
          pruneDisconnectedTransferControllers();
          setFeedback('info', 'Ronde ' + state.currentStage + ' is opnieuw gestart.');
          updateHud();
          safeAnnounce('Ronde ' + state.currentStage + ' is opnieuw gestart.');
        } catch {
          pruneDisconnectedTransferControllers();
          setFeedback(
            'warning',
            'De ronde kon niet volledig opnieuw worden gestart. Probeer opnieuw of wissel van ronde.'
          );
          updateHud();
          safeAnnounce('Opnieuw starten van de ronde is niet volledig gelukt.');
        }
      } else {
        mountCurrentStage();
      }
    }

    var handle = null;

    function destroy() {
      if (state.destroyed) {
        return;
      }
      var wasFullscreen =
        state.isFullscreen ||
        (typeof document !== 'undefined' && document.fullscreenElement === containerEl);
      state.destroyed = true;
      state.isFullscreen = false;
      stageEpoch += 1;
      try {
        cleanupStageEngine();
      } catch {
        // Guard stage engine cleanup
      }
      try {
        tonePlayer.close();
      } catch {
        // Guard audio cleanup
      }
      for (var i = 0; i < docCleanups.length; i += 1) {
        try {
          docCleanups[i]();
        } catch {
          // Guard document listener cleanup
        }
      }
      docCleanups.length = 0;
      if (containerEl.classList) {
        containerEl.classList.remove('dc-game-shell--fullscreen');
      }
      if (wasFullscreen) {
        exitNativeFullscreen();
      }
      deleteMountedShell(containerEl, handle);
      clearNode(containerEl);
    }

    handle = {
      destroy: destroy,
      getState: function () {
        var agg = computeAggregateScore();
        return {
          engineId: state.engineId,
          level: state.level,
          currentStage: state.currentStage,
          stars: state.stars,
          score: agg.score,
          maxScore: agg.maxScore,
          completedStages: state.completedStages.slice(),
          audioEnabled: state.audioEnabled,
          isFullscreen: state.isFullscreen
        };
      },
      goToStage: goToStage,
      resetStage: resetStage,
      getEngineInstance: function () {
        return engineInstance;
      }
    };

    setMountedShell(containerEl, handle);

    mountCurrentStage();

    return handle;
  }

  DigComp.Engines = Engines;
  DigComp.GameShell = {
    mount: mount,
    createTransferController: createTransferController
  };
})(typeof window !== 'undefined' ? window : globalThis);
