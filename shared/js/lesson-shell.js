/**
 * DigComp 3.0 MBO Lessenserie — 90-Minute Blokuur Lesson Shell
 * Validates lesson metadata (strict 90-min timing, 45-50m game, 3 stages, verified LOs),
 * renders semantic landmarks, breadcrumbs, accessibility toolbar (+ N1 read-aloud),
 * clickable LO popovers, 4 timed phases, collapsible Spiekkaart, GameShell mount,
 * XSS-safe reflection form, printable Lesbewijs certificate, session-only Docentmodus,
 * relative week navigation, and CC BY 4.0 colophon.
 */
(function (global) {
  'use strict';

  var DigComp = (global.DigComp = global.DigComp || {});

  var LESSON_ID_RE = /^(?:n1-w([1-5])|n([2-4])-p([1-5])-w([1-5]))$/;
  var TEACHER_CODE = 'docent';
  var DEFAULT_REFLECTION_PROMPTS = [
    'Wat lukte je vandaag goed in de praktijkopdracht?',
    'Van welke fout of uitdaging heb je het meest geleerd?',
    'Hoe pas je deze digitale vaardigheid toe op je stage of werk?'
  ];

  var domReady = typeof document !== 'undefined' && document.readyState === 'complete';
  var activeLessonId = null;
  var activeCleanup = null;

  function isPlainObject(val) {
    return Boolean(val && typeof val === 'object' && !Array.isArray(val));
  }

  function filterStringList(arr) {
    if (!Array.isArray(arr)) {
      return [];
    }
    var out = [];
    for (var i = 0; i < arr.length; i += 1) {
      if (typeof arr[i] === 'string' && arr[i].trim().length > 0) {
        out.push(arr[i]);
      }
    }
    return out;
  }

  function safeTextValue(val) {
    if (typeof val === 'string') {
      return val;
    }
    if (typeof val === 'number' && Number.isFinite(val)) {
      return String(val);
    }
    return '';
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

  function resolvePath(rootPath, relPath) {
    if (typeof DigComp.resolvePath === 'function') {
      return DigComp.resolvePath(rootPath, relPath);
    }
    var cleanRel = String(relPath || '').replace(/^\/+/, '');
    var cleanRoot = String(rootPath || '').replace(/^\/+/, '');
    if (!cleanRoot || cleanRoot === '.' || cleanRoot === './') {
      return cleanRel;
    }
    if (cleanRoot.charAt(cleanRoot.length - 1) !== '/') {
      cleanRoot += '/';
    }
    return cleanRoot + cleanRel;
  }

  // =========================================================================
  // Strict 90-Minute & DigComp 3.0 Lesson Data Validator
  // =========================================================================

  function validateLessonData(lessonData) {
    var errors = [];
    if (!isPlainObject(lessonData)) {
      return { valid: false, ok: false, errors: ['Lesgegevens ontbreken of zijn ongeldig.'] };
    }

    var idMatch = typeof lessonData.id === 'string' ? LESSON_ID_RE.exec(lessonData.id) : null;
    if (!idMatch) {
      errors.push('Ongeldige les-ID (verwacht n1-w1..5 of n2..4-p1..5-w1..5).');
    }

    var level = Number(lessonData.level);
    if (!Number.isInteger(level) || level < 1 || level > 4) {
      errors.push('Ongeldig MBO-niveau (verwacht 1 t/m 4).');
    }

    var week = Number(lessonData.week);
    if (!Number.isInteger(week) || week < 1 || week > 5) {
      errors.push('Ongeldig weeknummer (verwacht 1 t/m 5).');
    }

    var pillar = Number(lessonData.pillar);
    if (level === 1) {
      if (pillar !== 0) {
        errors.push('Voor Niveau 1 moet pillar gelijk zijn aan 0 (met pillarAnchor 1..5).');
      }
    } else if (!Number.isInteger(pillar) || pillar < 1 || pillar > 5) {
      errors.push('Voor Niveau 2 t/m 4 moet pillar tussen 1 en 5 liggen.');
    }

    if (idMatch) {
      var expectedLevel = idMatch[1] ? 1 : Number(idMatch[2]);
      var expectedPillar = idMatch[1] ? 0 : Number(idMatch[3]);
      var expectedWeek = idMatch[1] ? Number(idMatch[1]) : Number(idMatch[4]);
      if (level !== expectedLevel || pillar !== expectedPillar || week !== expectedWeek) {
        errors.push(
          'Les-ID "' +
            lessonData.id +
            '" komt niet overeen met level/pillar/week (' +
            level +
            '/' +
            pillar +
            '/' +
            week +
            ').'
        );
      }
    }

    if (typeof lessonData.title !== 'string' || !lessonData.title.trim()) {
      errors.push('Lestitel ontbreekt.');
    }

    if (lessonData.durationMinutes !== undefined && Number(lessonData.durationMinutes) !== 90) {
      errors.push('durationMinutes moet exact 90 zijn.');
    }

    var phases = lessonData.phases;
    if (!isPlainObject(phases)) {
      errors.push('Lesfases (phases) ontbreken.');
    } else {
      var phaseNames = ['intro', 'instruction', 'game', 'reflection'];
      var totalMinutes = 0;
      for (var p = 0; p < phaseNames.length; p += 1) {
        var name = phaseNames[p];
        var ph = phases[name];
        if (!isPlainObject(ph)) {
          errors.push('Lesfase "' + name + '" ontbreekt.');
        } else {
          var mins = Number(ph.minutes);
          if (!Number.isFinite(mins) || mins <= 0) {
            errors.push('Ongeldige tijdsduur voor lesfase "' + name + '".');
          } else {
            totalMinutes += mins;
          }
        }
      }

      if (totalMinutes !== 90) {
        errors.push(
          'De som van de vier lesfases moet exact 90 minuten zijn (nu: ' + totalMinutes + ' minuten).'
        );
      }

      if (isPlainObject(phases.game)) {
        var gameMins = Number(phases.game.minutes);
        if (gameMins < 45 || gameMins > 50) {
          errors.push(
            'De praktijkgame moet tussen 45 en 50 minuten duren (nu: ' + gameMins + ' minuten).'
          );
        }
        if (typeof phases.game.engine !== 'string' || !phases.game.engine.trim()) {
          errors.push('Game-engine ontbreekt in phases.game.engine.');
        }
        if (!Array.isArray(phases.game.stages) || phases.game.stages.length !== 3) {
          errors.push('De praktijkgame moet exact 3 rondes (stages) bevatten.');
        }
      }
    }

    if (!Array.isArray(lessonData.loIds) || lessonData.loIds.length === 0) {
      errors.push('Minstens één DigComp 3.0 leeruitkomst (loIds) is verplicht.');
    } else if (
      DigComp.DIGCOMP_3_0 &&
      isPlainObject(DigComp.DIGCOMP_3_0.learningOutcomes)
    ) {
      var loMap = DigComp.DIGCOMP_3_0.learningOutcomes;
      for (var i = 0; i < lessonData.loIds.length; i += 1) {
        var loId = lessonData.loIds[i];
        if (typeof loId !== 'string' || !Object.prototype.hasOwnProperty.call(loMap, loId)) {
          errors.push('Onbekende of vervallen DigComp 3.0 leeruitkomst: ' + String(loId) + '.');
        }
      }
    }

    if (!isPlainObject(lessonData.teacherGuide)) {
      errors.push('Docenthandleiding (teacherGuide) ontbreekt.');
    } else {
      var tg = lessonData.teacherGuide;
      var hasRubricContent =
        isPlainObject(tg.rubric) &&
        ((typeof tg.rubric.beginner === 'string' && tg.rubric.beginner.trim().length > 0) ||
          (typeof tg.rubric.developing === 'string' && tg.rubric.developing.trim().length > 0) ||
          (typeof tg.rubric.proficient === 'string' && tg.rubric.proficient.trim().length > 0));
      if (tg.rubric !== undefined && !hasRubricContent) {
        errors.push(
          'De rubric in de docenthandleiding moet minstens één ingevulde beschrijving (beginner, developing of proficient) bevatten.'
        );
      }
      var timelineAllObjects = !Array.isArray(tg.timeline) || tg.timeline.every(isPlainObject);
      if (Array.isArray(tg.timeline) && !timelineAllObjects) {
        errors.push('Alle rijen in teacherGuide.timeline moeten geldige objecten zijn.');
      }
      var hasTimelineContent =
        Array.isArray(tg.timeline) &&
        timelineAllObjects &&
        tg.timeline.some(function (row) {
          return (
            isPlainObject(row) &&
            ((typeof row.activity === 'string' && row.activity.trim().length > 0) ||
              (typeof row.minutes === 'string' && row.minutes.trim().length > 0) ||
              (typeof row.teacherRole === 'string' && row.teacherRole.trim().length > 0))
          );
        });
      var hasSolutionContent =
        Array.isArray(tg.solutionKey) &&
        tg.solutionKey.some(function (item) {
          return typeof item === 'string' && item.trim().length > 0;
        });
      var hasGuideContent = hasTimelineContent || hasSolutionContent || hasRubricContent;
      if (!hasGuideContent) {
        errors.push('Docenthandleiding bevat geen lesplan, antwoordsleutel of rubric.');
      }
    }

    var ok = errors.length === 0;
    return { valid: ok, ok: ok, errors: errors };
  }

  // =========================================================================
  // Host Container & Semantic Landmark Setup
  // =========================================================================

  function findDirectChildByTag(parent, tagUpper) {
    for (var i = 0; i < parent.childNodes.length; i += 1) {
      var child = parent.childNodes[i];
      if (child && child.nodeType === 1 && child.tagName === tagUpper) {
        return child;
      }
    }
    return null;
  }

  function prepareLandmarks(rootPath, lessonId) {
    var body = document.body;
    if (document.documentElement) {
      document.documentElement.setAttribute('lang', 'nl');
    }
    body.setAttribute('data-dc-page', 'lesson');
    if (lessonId) {
      body.setAttribute('data-dc-lesson-id', lessonId);
    }
    body.setAttribute('data-dc-root', rootPath);

    var existingMain = body.querySelector('main');
    var existingRoot = body.querySelector('[data-dc-lesson-root]');
    var existingHeader = findDirectChildByTag(body, 'HEADER');
    var existingFooter = findDirectChildByTag(body, 'FOOTER');
    var existingSkip = body.querySelector('.dc-skip-link');

    var mainEl;
    if (existingMain) {
      mainEl = existingMain;
      if (mainEl.classList) {
        mainEl.classList.add('dc-main');
      }
      clearNode(mainEl);
    } else if (existingRoot && existingRoot.tagName === 'MAIN') {
      mainEl = existingRoot;
      if (mainEl.classList) {
        mainEl.classList.add('dc-main');
      }
      clearNode(mainEl);
    } else {
      mainEl = safeEl('main', { className: 'dc-main' });
      if (existingRoot && existingRoot.parentNode) {
        clearNode(existingRoot);
        existingRoot.appendChild(mainEl);
      } else {
        body.appendChild(mainEl);
      }
    }
    mainEl.id = 'dc-main-content';

    var skipLink = existingSkip;
    if (!skipLink) {
      skipLink = safeEl(
        'a',
        { className: 'dc-skip-link', href: '#dc-main-content' },
        'Ga direct naar de lesinhoud'
      );
      body.insertBefore(skipLink, body.firstChild);
    } else {
      skipLink.setAttribute('href', '#dc-main-content');
    }

    var headerEl = existingHeader;
    if (!headerEl) {
      headerEl = safeEl('header', { className: 'dc-header' });
      body.insertBefore(headerEl, skipLink.nextSibling);
    } else {
      if (headerEl.classList) {
        headerEl.classList.add('dc-header');
      }
      clearNode(headerEl);
    }

    var footerEl = existingFooter;
    if (!footerEl) {
      footerEl = safeEl('footer', { className: 'dc-footer' });
      body.appendChild(footerEl);
    } else {
      if (footerEl.classList) {
        footerEl.classList.add('dc-footer');
      }
      clearNode(footerEl);
    }

    return { headerEl: headerEl, mainEl: mainEl, footerEl: footerEl };
  }

  function formatStatusLabel(status) {
    if (status === 'completed') {
      return 'Voltooid';
    }
    if (status === 'in_progress') {
      return 'Bezig';
    }
    return 'Nog niet gestart';
  }

  function formatStarsText(stars) {
    var count = Math.max(0, Math.min(3, Math.trunc(Number(stars) || 0)));
    var s = '';
    for (var i = 0; i < 3; i += 1) {
      s += i < count ? '★' : '☆';
    }
    return s + ' (' + count + '/3 sterren)';
  }

  function formatFontScaleLabel(scale) {
    if (scale === 'large') {
      return 'Tekengrootte: Groot';
    }
    if (scale === 'xlarge') {
      return 'Tekengrootte: Extra groot';
    }
    return 'Tekengrootte: Normaal';
  }

  // =========================================================================
  // LessonShell.init(lessonData)
  // =========================================================================

  function init(lessonData) {
    if (typeof document === 'undefined' || !document.body) {
      return null;
    }

    if (typeof activeCleanup === 'function') {
      activeCleanup();
      activeCleanup = null;
    }

    var validation = validateLessonData(lessonData);
    var inferredLevel = isPlainObject(lessonData) ? Number(lessonData.level) : 2;
    var existingRootAttr =
      document.body.getAttribute('data-dc-root') ||
      (document.body.dataset && document.body.dataset.dcRoot) ||
      '';
    var rootPath = existingRootAttr || (inferredLevel === 1 ? '../../' : '../../../');

    if (!validation.valid) {
      var errLandmarks = prepareLandmarks(
        rootPath,
        isPlainObject(lessonData) && typeof lessonData.id === 'string' ? lessonData.id : ''
      );
      var errorList = safeEl(
        'ul',
        null,
        validation.errors.map(function (msg) {
          return safeEl('li', null, msg);
        })
      );
      errLandmarks.mainEl.appendChild(
        safeEl('div', { className: 'dc-container' }, [
          safeEl('div', { className: 'dc-alert dc-alert--error', role: 'alert' }, [
            safeEl('strong', null, 'Lesgegevens konden niet worden geladen:'),
            errorList
          ])
        ])
      );
      if (typeof DigComp.renderColophon === 'function') {
        var errFooterInner = safeEl('div', { className: 'dc-container' });
        errLandmarks.footerEl.appendChild(errFooterInner);
        DigComp.renderColophon(errFooterInner, rootPath);
      }
      activeLessonId = null;
      return null;
    }

    var store = DigComp.Store || null;
    var a11y = DigComp.A11y || null;
    if (a11y && typeof a11y.init === 'function') {
      a11y.init();
    }

    var level = Number(lessonData.level);
    var pillar = Number(lessonData.pillar);
    var pillarAnchor = Number(lessonData.pillarAnchor) || (pillar >= 1 ? pillar : 1);
    var week = Number(lessonData.week);
    var pillarMeta =
      typeof DigComp.getPillar === 'function' ? DigComp.getPillar(pillarAnchor) : null;
    var pillarTitle = pillarMeta ? pillarMeta.titleNl : 'Pijler ' + pillarAnchor;

    var landmarks = prepareLandmarks(rootPath, lessonData.id);
    document.title = lessonData.title + ' — DigComp 3.0 MBO Niveau ' + level;

    var cleanups = [];
    var gameHandle = null;
    var teacherUnlocked = false;
    var activeTeacherDialog = null;
    var activePopover = null;
    var activePopoverTrigger = null;

    function addCleanup(fn) {
      cleanups.push(fn);
    }

    if (a11y && typeof a11y.stopSpeaking === 'function') {
      addCleanup(function () {
        a11y.stopSpeaking();
      });
    }

    // --- 1. Top Header & Navigation ---
    var teacherToggleBtn = safeEl(
      'button',
      {
        type: 'button',
        className: 'dc-btn dc-btn--secondary dc-btn--sm',
        'data-dc-action': 'toggle-teacher-mode',
        'aria-expanded': 'false'
      },
      'Docentmodus'
    );

    var navLinks = [
      safeEl('a', { href: resolvePath(rootPath, 'index.html') }, 'Startportaal'),
      safeEl(
        'a',
        { href: resolvePath(rootPath, 'niveau-' + level + '/index.html') },
        'Niveau ' + level
      )
    ];
    if (level >= 2) {
      navLinks.push(
        safeEl(
          'a',
          {
            href: resolvePath(
              rootPath,
              'niveau-' + level + '/pijler-' + pillar + '/index.html'
            )
          },
          'Pijler ' + pillar
        )
      );
    }
    navLinks.push(
      safeEl('a', { href: resolvePath(rootPath, 'docenten/index.html') }, 'Docenten')
    );

    var headerNav = safeEl(
      'nav',
      { className: 'dc-nav', 'aria-label': 'Hoofdnavigatie' },
      navLinks.concat([teacherToggleBtn])
    );

    landmarks.headerEl.appendChild(
      safeEl('div', { className: 'dc-header__inner dc-container' }, [
        safeEl(
          'a',
          {
            className: 'dc-brand',
            href: resolvePath(rootPath, 'index.html')
          },
          'DigComp 3.0 MBO'
        ),
        headerNav
      ])
    );

    // --- Main Container ---
    var containerEl = safeEl('div', { className: 'dc-container' });
    landmarks.mainEl.appendChild(containerEl);

    // --- 2. Breadcrumb Navigation ---
    var crumbItems = [
      safeEl('li', null, [
        safeEl('a', { href: resolvePath(rootPath, 'index.html') }, 'Home')
      ]),
      safeEl('li', null, [
        safeEl(
          'a',
          { href: resolvePath(rootPath, 'niveau-' + level + '/index.html') },
          'Niveau ' + level
        )
      ])
    ];
    if (level >= 2) {
      crumbItems.push(
        safeEl('li', null, [
          safeEl(
            'a',
            {
              href: resolvePath(
                rootPath,
                'niveau-' + level + '/pijler-' + pillar + '/index.html'
              )
            },
            'Pijler ' + pillar + ': ' + pillarTitle
          )
        ])
      );
    }
    crumbItems.push(
      safeEl('li', { 'aria-current': 'page' }, 'Week ' + week + ': ' + lessonData.title)
    );

    var breadcrumbNav = safeEl(
      'nav',
      {
        className: 'dc-breadcrumb',
        'data-dc-breadcrumb': '',
        'aria-label': 'Kruimelpad'
      },
      [safeEl('ol', null, crumbItems)]
    );
    containerEl.appendChild(breadcrumbNav);

    // --- 3. Accessibility Toolbar (+ N1-only Read-Aloud) ---
    var initialPrefs = store ? store.getPrefs() : { fontScale: 'normal', highContrast: false, dyslexia: false };

    var fontSizeBtn = safeEl(
      'button',
      {
        type: 'button',
        className: 'dc-btn dc-btn--ghost dc-btn--sm',
        'data-dc-a11y': 'font-size',
        onClick: function () {
          if (a11y) {
            var updated = a11y.cycleFontScale();
            fontSizeBtn.textContent = formatFontScaleLabel(updated.fontScale);
            a11y.announce(formatFontScaleLabel(updated.fontScale));
          }
        }
      },
      formatFontScaleLabel(initialPrefs.fontScale)
    );

    var contrastBtn = safeEl(
      'button',
      {
        type: 'button',
        className: 'dc-btn dc-btn--ghost dc-btn--sm',
        'data-dc-a11y': 'high-contrast',
        'aria-pressed': initialPrefs.highContrast ? 'true' : 'false',
        onClick: function () {
          if (a11y) {
            var updated = a11y.toggleHighContrast();
            contrastBtn.setAttribute('aria-pressed', updated.highContrast ? 'true' : 'false');
            a11y.announce(
              updated.highContrast ? 'Hoog contrast ingeschakeld.' : 'Hoog contrast uitgeschakeld.'
            );
          }
        }
      },
      'Hoog contrast'
    );

    var dyslexiaBtn = safeEl(
      'button',
      {
        type: 'button',
        className: 'dc-btn dc-btn--ghost dc-btn--sm',
        'data-dc-a11y': 'dyslexia',
        'aria-pressed': initialPrefs.dyslexia ? 'true' : 'false',
        onClick: function () {
          if (a11y) {
            var updated = a11y.toggleDyslexia();
            dyslexiaBtn.setAttribute('aria-pressed', updated.dyslexia ? 'true' : 'false');
            a11y.announce(
              updated.dyslexia
                ? 'Leesvriendelijke opmaak ingeschakeld.'
                : 'Leesvriendelijke opmaak uitgeschakeld.'
            );
          }
        }
      },
      'Dyslexie-opmaak'
    );

    var a11yControls = [fontSizeBtn, contrastBtn, dyslexiaBtn];

    if (level === 1) {
      var speechAvailable = a11y && typeof a11y.isSpeechSupported === 'function' && a11y.isSpeechSupported();
      var readAloudBtn = safeEl(
        'button',
        {
          type: 'button',
          className: 'dc-btn dc-btn--ghost dc-btn--sm',
          'data-dc-a11y': 'read-aloud',
          'aria-pressed': 'false',
          disabled: !speechAvailable,
          'aria-disabled': speechAvailable ? 'false' : 'true',
          onClick: function () {
            if (!a11y || !a11y.isSpeechSupported()) {
              return;
            }
            if (a11y.isSpeaking()) {
              a11y.stopSpeaking();
              readAloudBtn.setAttribute('aria-pressed', 'false');
              readAloudBtn.textContent = 'Lees voor (NL)';
              return;
            }
            var spokenParts = [
              lessonData.title,
              lessonData.subtitle || '',
              lessonData.phases.intro.hookTitle || '',
              lessonData.phases.intro.hookScenario || ''
            ].filter(Boolean);
            var res = a11y.speak(spokenParts.join('. '), function (active) {
              readAloudBtn.setAttribute('aria-pressed', active ? 'true' : 'false');
              readAloudBtn.textContent = active ? 'Stop voorlezen' : 'Lees voor (NL)';
            });
            if (!res || !res.ok) {
              readAloudBtn.setAttribute('aria-pressed', 'false');
            }
          }
        },
        speechAvailable ? 'Lees voor (NL)' : 'Voorlezen (niet ondersteund)'
      );
      a11yControls.push(readAloudBtn);
    }

    var a11yBar = safeEl(
      'div',
      {
        className: 'dc-a11y-bar',
        role: 'region',
        'aria-label': 'Leesbaarheid en toegankelijkheid'
      },
      a11yControls
    );
    containerEl.appendChild(a11yBar);

    // --- Memory-Fallback Storage Warning Banner ---
    var storageWarningEl = safeEl(
      'div',
      {
        className: 'dc-alert dc-alert--warning',
        'data-dc-storage-warning': '',
        role: 'status',
        hidden: !(store && store.isFallbackMemory())
      },
      'Lokale opslag (localStorage) is geblokkeerd of niet beschikbaar in deze browser. Je voortgang blijft tijdens deze sessie actief in het geheugen; print of exporteer je Lesbewijs voordat je het tabblad sluit.'
    );
    containerEl.appendChild(storageWarningEl);

    function refreshStorageWarning() {
      var fallback = Boolean(store && store.isFallbackMemory());
      storageWarningEl.hidden = !fallback;
      if (fallback) {
        storageWarningEl.removeAttribute('hidden');
      } else {
        storageWarningEl.setAttribute('hidden', '');
      }
    }

    // --- 4. Lesson Header & Clickable DigComp 3.0 LO Badges + Popover ---
    function closeActivePopover(returnFocus) {
      if (activePopover && activePopover.parentNode) {
        activePopover.parentNode.removeChild(activePopover);
      }
      if (activePopoverTrigger) {
        activePopoverTrigger.setAttribute('aria-expanded', 'false');
        if (returnFocus && typeof activePopoverTrigger.focus === 'function') {
          activePopoverTrigger.focus();
        }
      }
      activePopover = null;
      activePopoverTrigger = null;
    }

    function openLoPopover(loId, triggerBtn) {
      if (activePopoverTrigger === triggerBtn && activePopover) {
        closeActivePopover(true);
        return;
      }
      closeActivePopover(false);

      var lo =
        typeof DigComp.getLearningOutcome === 'function'
          ? DigComp.getLearningOutcome(loId)
          : null;
      var comp =
        lo && typeof DigComp.getCompetence === 'function'
          ? DigComp.getCompetence(lo.competenceId)
          : null;

      var closeBtn = safeEl(
        'button',
        {
          type: 'button',
          className: 'dc-btn dc-btn--ghost dc-btn--sm',
          'data-dc-action': 'close-popover',
          'aria-label': 'Sluit leeruitkomst ' + loId,
          onClick: function () {
            closeActivePopover(true);
          }
        },
        'Sluiten'
      );

      var popoverChildren = [
        safeEl('div', { className: 'dc-popover__header' }, [
          safeEl('strong', null, lo ? lo.id : loId),
          closeBtn
        ])
      ];

      if (lo) {
        if (comp) {
          popoverChildren.push(
            safeEl(
              'p',
              { className: 'dc-popover__comp' },
              comp.id + ' ' + comp.titleNl + ' (' + comp.titleEn + ')'
            )
          );
        }
        popoverChildren.push(
          safeEl('p', { className: 'dc-popover__meta' }, [
            safeEl('span', { className: 'dc-badge' }, 'Niveau: ' + lo.level),
            ' ',
            safeEl('span', { className: 'dc-badge' }, 'KSA: ' + lo.ksa),
            ' ',
            safeEl('span', { className: 'dc-badge' }, lo.aiLabel)
          ])
        );
        popoverChildren.push(safeEl('p', { className: 'dc-popover__text' }, lo.text));
      } else {
        popoverChildren.push(
          safeEl('p', null, 'Geen details gevonden voor leeruitkomst ' + loId + '.')
        );
      }

      var popoverEl = safeEl(
        'div',
        {
          className: 'dc-popover',
          role: 'dialog',
          'aria-modal': 'false',
          'aria-label': 'DigComp 3.0 leeruitkomst ' + loId,
          'data-dc-lo-popover': loId
        },
        popoverChildren
      );

      triggerBtn.setAttribute('aria-expanded', 'true');
      activePopover = popoverEl;
      activePopoverTrigger = triggerBtn;

      var host = triggerBtn.parentNode || containerEl;
      host.appendChild(popoverEl);
      if (typeof closeBtn.focus === 'function') {
        closeBtn.focus();
      }
    }

    function onGlobalKeyDown(evt) {
      if (evt.key === 'Escape' && activePopover) {
        if (typeof evt.preventDefault === 'function') {
          evt.preventDefault();
        }
        if (typeof evt.stopPropagation === 'function') {
          evt.stopPropagation();
        }
        closeActivePopover(true);
      }
    }

    function onGlobalClick(evt) {
      if (!activePopover) {
        return;
      }
      var target = evt.target;
      var cur = target;
      while (cur) {
        if (cur === activePopover || cur === activePopoverTrigger) {
          return;
        }
        cur = cur.parentNode;
      }
      closeActivePopover(false);
    }

    document.addEventListener('keydown', onGlobalKeyDown);
    document.addEventListener('click', onGlobalClick);
    addCleanup(function () {
      document.removeEventListener('keydown', onGlobalKeyDown);
      document.removeEventListener('click', onGlobalClick);
      closeActivePopover(false);
    });

    var aiBadgeClass =
      lessonData.aiFocus === 'AI-Expliciet'
        ? 'dc-badge dc-badge--ai-explicit'
        : lessonData.aiFocus === 'AI-Impliciet'
        ? 'dc-badge dc-badge--ai-implicit'
        : 'dc-badge';

    var metaBadges = [
      safeEl('span', { className: 'dc-badge dc-badge--level' }, 'MBO Niveau ' + level),
      safeEl(
        'span',
        { className: 'dc-badge dc-badge--pillar' },
        'Pijler ' + pillarAnchor + ': ' + pillarTitle
      ),
      safeEl('span', { className: 'dc-badge' }, 'Week ' + week + ' · 90 minuten')
    ];
    if (lessonData.aiFocus) {
      metaBadges.push(safeEl('span', { className: aiBadgeClass }, lessonData.aiFocus));
    }
    var validMboLinks = filterStringList(lessonData.mboLinks);
    if (validMboLinks.length > 0) {
      metaBadges.push(
        safeEl('span', { className: 'dc-badge' }, 'MBO: ' + validMboLinks.join(', '))
      );
    }

    var loChipsWrap = safeEl(
      'div',
      { className: 'dc-lo-list', role: 'group', 'aria-label': 'DigComp 3.0 leeruitkomsten' },
      lessonData.loIds.map(function (loId) {
        return safeEl(
          'button',
          {
            type: 'button',
            className: 'dc-lo-chip',
            'data-dc-lo-id': loId,
            'aria-expanded': 'false',
            'aria-haspopup': 'dialog',
            onClick: function (evt) {
              if (typeof evt.stopPropagation === 'function') {
                evt.stopPropagation();
              }
              openLoPopover(loId, evt.currentTarget || this);
            }
          },
          loId
        );
      })
    );

    var lessonHeaderEl = safeEl('section', { className: 'dc-lesson-header' }, [
      safeEl('div', { className: 'dc-lesson-meta' }, metaBadges),
      safeEl('h1', null, lessonData.title),
      lessonData.subtitle ? safeEl('p', { className: 'dc-lesson-subtitle' }, lessonData.subtitle) : null,
      loChipsWrap
    ]);
    containerEl.appendChild(lessonHeaderEl);

    // --- 5. Phase 1: Introductie & Beroepshaakje ---
    var introCfg = lessonData.phases.intro;
    var introBody = [
      safeEl('div', { className: 'dc-card' }, [
        introCfg.hookTitle ? safeEl('h3', null, introCfg.hookTitle) : null,
        introCfg.hookScenario ? safeEl('p', null, introCfg.hookScenario) : null
      ])
    ];
    var starterQuestions = filterStringList(introCfg.starterQuestions);
    if (starterQuestions.length > 0) {
      introBody.push(
        safeEl('div', { className: 'dc-card' }, [
          safeEl('h3', null, 'Startvragen voor de klas'),
          safeEl(
            'ul',
            null,
            starterQuestions.map(function (q) {
              return safeEl('li', null, q);
            })
          )
        ])
      );
    }
    var learningGoals = filterStringList(introCfg.learningGoals);
    if (learningGoals.length > 0) {
      introBody.push(
        safeEl('div', { className: 'dc-card' }, [
          safeEl('h3', null, 'Wat je aan het eind van deze les kunt'),
          safeEl(
            'ul',
            null,
            learningGoals.map(function (g) {
              return safeEl('li', null, g);
            })
          )
        ])
      );
    }

    var phaseIntroEl = safeEl(
      'section',
      {
        className: 'dc-phase dc-section',
        'data-dc-phase': 'intro',
        'data-dc-minutes': String(introCfg.minutes)
      },
      [
        safeEl('div', { className: 'dc-phase__header' }, [
          safeEl('h2', null, '1. Beroepshaakje & Introductie'),
          safeEl('span', { className: 'dc-phase__time' }, introCfg.minutes + ' min')
        ]),
        safeEl('div', { className: 'dc-grid dc-grid--2' }, introBody)
      ]
    );
    containerEl.appendChild(phaseIntroEl);

    // --- 6. Phase 2: Kerninstructie & Collapsible Spiekkaart ---
    var instrCfg = lessonData.phases.instruction;
    var cheatSections = [];
    if (Array.isArray(instrCfg.cheatSheet)) {
      for (var c = 0; c < instrCfg.cheatSheet.length; c += 1) {
        var cs = instrCfg.cheatSheet[c];
        if (!isPlainObject(cs)) {
          continue;
        }
        var csTitle = safeTextValue(cs.title);
        var csPoints = filterStringList(cs.points);
        cheatSections.push(
          safeEl('div', { className: 'dc-card' }, [
            csTitle ? safeEl('h3', null, csTitle) : null,
            csPoints.length > 0
              ? safeEl(
                  'ul',
                  null,
                  csPoints.map(function (pt) {
                    return safeEl('li', null, pt);
                  })
                )
              : null
          ])
        );
      }
    }

    var spiekkaartEl = safeEl(
      'details',
      {
        className: 'dc-spiekkaart',
        'data-dc-spiekkaart': '',
        open: true
      },
      [
        safeEl('summary', null, 'Spiekkaart: kernregels & praktijkstappen'),
        safeEl('div', { className: 'dc-grid dc-grid--2' }, cheatSections)
      ]
    );

    var jumpToGameBtn = safeEl(
      'button',
      {
        type: 'button',
        className: 'dc-btn dc-btn--primary',
        onClick: function () {
          var target = containerEl.querySelector('[data-dc-phase="game"]');
          if (target && typeof target.scrollIntoView === 'function') {
            target.scrollIntoView({ behavior: 'smooth' });
          }
        }
      },
      'Start de praktijkgame'
    );

    var phaseInstrEl = safeEl(
      'section',
      {
        className: 'dc-phase dc-section',
        'data-dc-phase': 'instruction',
        'data-dc-minutes': String(instrCfg.minutes)
      },
      [
        safeEl('div', { className: 'dc-phase__header' }, [
          safeEl('h2', null, '2. Kerninstructie & Spiekkaart'),
          safeEl('span', { className: 'dc-phase__time' }, instrCfg.minutes + ' min')
        ]),
        instrCfg.demoTip
          ? safeEl('div', { className: 'dc-alert dc-alert--info' }, [
              safeEl('strong', null, 'Instructietip: '),
              instrCfg.demoTip
            ])
          : null,
        spiekkaartEl,
        safeEl('div', { className: 'dc-phase__actions' }, [jumpToGameBtn])
      ]
    );
    containerEl.appendChild(phaseInstrEl);

    // --- 7. Phase 3: Praktijkgame (GameShell.mount) ---
    var gameCfg = lessonData.phases.game;
    var gameHostEl = safeEl('div', {
      className: 'dc-game-shell',
      'data-dc-game-root': '',
      'data-dc-engine': String(gameCfg.engine || '').toLowerCase()
    });

    var phaseGameEl = safeEl(
      'section',
      {
        className: 'dc-phase dc-section',
        'data-dc-phase': 'game',
        'data-dc-minutes': String(gameCfg.minutes)
      },
      [
        safeEl('div', { className: 'dc-phase__header' }, [
          safeEl('h2', null, '3. Praktijkopdracht: ' + (gameCfg.title || lessonData.title)),
          safeEl('span', { className: 'dc-phase__time' }, gameCfg.minutes + ' min')
        ]),
        gameCfg.introText ? safeEl('p', null, gameCfg.introText) : null,
        gameHostEl
      ]
    );
    containerEl.appendChild(phaseGameEl);

    // --- 8. Phase 4: Nabespreking, Reflectie & Printable Lesbewijs ---
    var reflCfg = lessonData.phases.reflection;
    var prompts = [0, 1, 2].map(function (idx) {
      var candidate = Array.isArray(reflCfg.prompts) ? reflCfg.prompts[idx] : null;
      return typeof candidate === 'string' && candidate.trim().length > 0
        ? candidate.trim()
        : DEFAULT_REFLECTION_PROMPTS[idx];
    });

    var existingProfile = store ? store.getStudentProfile() : { name: '', group: '' };
    var existingProgress = store ? store.getLessonProgress(lessonData.id) : null;
    var existingRefl = existingProgress && existingProgress.reflection ? existingProgress.reflection : null;

    var nameInput = safeEl('input', {
      id: 'dc-student-name',
      type: 'text',
      name: 'studentName',
      className: 'dc-input',
      maxlength: '80',
      'data-dc-field': 'student-name',
      value: existingProfile.name || ''
    });

    var groupInput = safeEl('input', {
      id: 'dc-student-group',
      type: 'text',
      name: 'studentGroup',
      className: 'dc-input',
      maxlength: '40',
      'data-dc-field': 'student-group',
      value: existingProfile.group || ''
    });

    var q1Input = safeEl('textarea', {
      id: 'dc-refl-good',
      name: 'good',
      rows: '3',
      className: 'dc-input',
      maxlength: '1500',
      'data-dc-field': 'reflection-good',
      value: existingRefl ? existingRefl.good : ''
    });
    q1Input.value = existingRefl ? existingRefl.good : '';

    var q2Input = safeEl('textarea', {
      id: 'dc-refl-learned',
      name: 'learned',
      rows: '3',
      className: 'dc-input',
      maxlength: '1500',
      'data-dc-field': 'reflection-learned',
      value: existingRefl ? existingRefl.learned : ''
    });
    q2Input.value = existingRefl ? existingRefl.learned : '';

    var q3Input = safeEl('textarea', {
      id: 'dc-refl-apply',
      name: 'apply',
      rows: '3',
      className: 'dc-input',
      maxlength: '1500',
      'data-dc-field': 'reflection-apply',
      value: existingRefl ? existingRefl.apply : ''
    });
    q3Input.value = existingRefl ? existingRefl.apply : '';

    var reflStatusEl = safeEl('div', {
      className: 'dc-alert dc-alert--info',
      'data-dc-reflection-status': '',
      role: 'status',
      hidden: true
    });

    var reflPreviewEl = safeEl('div', {
      className: 'dc-card',
      'data-dc-reflection-preview': '',
      hidden: !existingRefl
    });

    var reflectionFormEl = safeEl(
      'form',
      {
        className: 'dc-reflection-form dc-card',
        'data-dc-reflection-form': '',
        novalidate: true
      },
      [
        safeEl('h3', null, 'Jouw reflectie (lokaal opgeslagen)'),
        safeEl('div', { className: 'dc-grid dc-grid--2' }, [
          safeEl('div', { className: 'dc-filter-group' }, [
            safeEl('label', { htmlFor: 'dc-student-name' }, 'Naam student (alleen lokaal voor je Lesbewijs)'),
            nameInput
          ]),
          safeEl('div', { className: 'dc-filter-group' }, [
            safeEl('label', { htmlFor: 'dc-student-group' }, 'Klas of groep (optioneel)'),
            groupInput
          ])
        ]),
        safeEl('div', { className: 'dc-filter-group' }, [
          safeEl('label', { htmlFor: 'dc-refl-good' }, '1. ' + prompts[0]),
          q1Input
        ]),
        safeEl('div', { className: 'dc-filter-group' }, [
          safeEl('label', { htmlFor: 'dc-refl-learned' }, '2. ' + prompts[1]),
          q2Input
        ]),
        safeEl('div', { className: 'dc-filter-group' }, [
          safeEl('label', { htmlFor: 'dc-refl-apply' }, '3. ' + prompts[2]),
          q3Input
        ]),
        reflStatusEl,
        safeEl(
          'button',
          { type: 'submit', className: 'dc-btn dc-btn--primary' },
          'Reflectie opslaan op Lesbewijs'
        )
      ]
    );

    // Certificate section
    var certStudentEl = safeEl('dd', { 'data-dc-cert-student': '' }, '');
    var certStatusEl = safeEl('dd', { 'data-dc-cert-status': '' }, '');
    var certStarsEl = safeEl('dd', { 'data-dc-cert-stars': '' }, '');
    var certStagesEl = safeEl('dd', { 'data-dc-cert-stages': '' }, '');
    var certDateEl = safeEl('dd', { 'data-dc-cert-date': '' }, '');
    var certCodeEl = safeEl('code', {
      className: 'dc-verification-code',
      'data-dc-verification-code': ''
    });
    var certReflListEl = safeEl('div', { 'data-dc-cert-reflection': '' });

    var printBtn = safeEl(
      'button',
      {
        type: 'button',
        className: 'dc-btn dc-btn--primary',
        'data-dc-action': 'print-certificate',
        onClick: function () {
          if (typeof global.print === 'function') {
            global.print();
          }
        }
      },
      'Print / Bewaar Lesbewijs (PDF)'
    );

    var certificateEl = safeEl(
      'section',
      {
        className: 'dc-certificate dc-card',
        'data-dc-certificate': ''
      },
      [
        safeEl('h3', null, 'Lesbewijs — DigComp 3.0 MBO'),
        safeEl(
          'p',
          null,
          'MBO Niveau ' +
            level +
            ' · ' +
            (level === 1 ? 'Basiscursus Week ' + week : 'Pijler ' + pillar + ' Week ' + week) +
            ' · ' +
            lessonData.title
        ),
        safeEl('dl', { className: 'dc-certificate__meta' }, [
          safeEl('dt', null, 'Student / Klas'),
          certStudentEl,
          safeEl('dt', null, 'Lesstatus'),
          certStatusEl,
          safeEl('dt', null, 'Behaalde sterren'),
          certStarsEl,
          safeEl('dt', null, 'Voltooide rondes'),
          certStagesEl,
          safeEl('dt', null, 'DigComp 3.0 leeruitkomsten'),
          safeEl('dd', null, lessonData.loIds.join(', ')),
          safeEl('dt', null, 'Voltooiingsdatum'),
          certDateEl,
          safeEl('dt', null, 'Verificatiecode'),
          safeEl('dd', null, [certCodeEl])
        ]),
        certReflListEl,
        safeEl('div', { className: 'dc-certificate__actions' }, [printBtn])
      ]
    );

    function renderReflectionAndCertificate() {
      var profile = store ? store.getStudentProfile() : { name: '', group: '' };
      var progress = store ? store.getLessonProgress(lessonData.id) : null;

      var studentLabel = profile.name || 'Niet ingevuld';
      if (profile.group) {
        studentLabel += ' (' + profile.group + ')';
      }
      certStudentEl.textContent = studentLabel;
      certStatusEl.textContent = formatStatusLabel(progress ? progress.status : 'not_started');
      certStarsEl.textContent = formatStarsText(progress ? progress.stars : 0);
      certStagesEl.textContent =
        progress && progress.completedStages && progress.completedStages.length > 0
          ? progress.completedStages.join(', ') + ' van 3'
          : 'Nog geen ronde voltooid';
      certDateEl.textContent =
        progress && progress.completedAt ? progress.completedAt.slice(0, 10) : 'Nog niet voltooid';

      if (progress && progress.verificationCode) {
        certCodeEl.textContent = progress.verificationCode;
      } else {
        certCodeEl.textContent = 'Nog niet behaald (rond minimaal Ronde 2 af)';
      }

      clearNode(certReflListEl);
      clearNode(reflPreviewEl);
      if (progress && progress.reflection) {
        var r = progress.reflection;
        var items = [
          { label: prompts[0], val: r.good },
          { label: prompts[1], val: r.learned },
          { label: prompts[2], val: r.apply }
        ];
        var previewHeading = safeEl('h4', null, 'Opgeslagen reflectie');
        var previewDl = safeEl('dl');
        var certHeading = safeEl('h4', null, 'Reflectie student');
        var certDl = safeEl('dl');

        for (var i = 0; i < items.length; i += 1) {
          var answerText = items[i].val || '—';
          previewDl.appendChild(safeEl('dt', null, items[i].label));
          previewDl.appendChild(safeEl('dd', null, answerText));
          certDl.appendChild(safeEl('dt', null, items[i].label));
          certDl.appendChild(safeEl('dd', null, answerText));
        }

        reflPreviewEl.appendChild(previewHeading);
        reflPreviewEl.appendChild(previewDl);
        reflPreviewEl.hidden = false;
        reflPreviewEl.removeAttribute('hidden');

        certReflListEl.appendChild(certHeading);
        certReflListEl.appendChild(certDl);
      } else {
        reflPreviewEl.hidden = true;
        reflPreviewEl.setAttribute('hidden', '');
      }

      refreshStorageWarning();
    }

    reflectionFormEl.addEventListener('submit', function (evt) {
      if (typeof evt.preventDefault === 'function') {
        evt.preventDefault();
      }
      var goodVal = String(q1Input.value || '').trim();
      var learnedVal = String(q2Input.value || '').trim();
      var applyVal = String(q3Input.value || '').trim();

      if (!goodVal && !learnedVal && !applyVal) {
        reflStatusEl.className = 'dc-alert dc-alert--warning';
        reflStatusEl.textContent =
          'Vul minstens één reflectievraag in voordat je je reflectie opslaat.';
        reflStatusEl.hidden = false;
        reflStatusEl.removeAttribute('hidden');
        if (a11y) {
          a11y.announce('Vul minstens één reflectievraag in.', 'assertive');
        }
        return;
      }

      if (store) {
        store.setStudentProfile({
          name: String(nameInput.value || ''),
          group: String(groupInput.value || '')
        });
        store.saveReflection(lessonData.id, {
          good: goodVal,
          learned: learnedVal,
          apply: applyVal
        });
      }

      reflStatusEl.className = 'dc-alert dc-alert--success';
      reflStatusEl.textContent = 'Reflectie opgeslagen en toegevoegd aan je Lesbewijs.';
      reflStatusEl.hidden = false;
      reflStatusEl.removeAttribute('hidden');
      renderReflectionAndCertificate();
      if (a11y) {
        a11y.announce('Reflectie opgeslagen op het Lesbewijs.');
      }
    });

    var phaseReflChildren = [
      safeEl('div', { className: 'dc-phase__header' }, [
        safeEl('h2', null, '4. Nabespreking, Reflectie & Lesbewijs'),
        safeEl('span', { className: 'dc-phase__time' }, reflCfg.minutes + ' min')
      ])
    ];

    var plenaryQuestions = filterStringList(reflCfg.plenaryQuestions);
    if (plenaryQuestions.length > 0) {
      phaseReflChildren.push(
        safeEl('div', { className: 'dc-card' }, [
          safeEl('h3', null, 'Klassikale nabespreking'),
          safeEl(
            'ul',
            null,
            plenaryQuestions.map(function (pq) {
              return safeEl('li', null, pq);
            })
          )
        ])
      );
    }

    phaseReflChildren.push(reflectionFormEl);
    phaseReflChildren.push(reflPreviewEl);
    phaseReflChildren.push(certificateEl);

    var phaseReflEl = safeEl(
      'section',
      {
        className: 'dc-phase dc-section',
        'data-dc-phase': 'reflection',
        'data-dc-minutes': String(reflCfg.minutes)
      },
      phaseReflChildren
    );
    containerEl.appendChild(phaseReflEl);

    // Mount GameShell AFTER certificate updater exists so completion updates live!
    if (DigComp.GameShell && typeof DigComp.GameShell.mount === 'function') {
      gameHandle = DigComp.GameShell.mount(gameHostEl, gameCfg, {
        lessonId: lessonData.id,
        level: level,
        store: store,
        onStageComplete: function () {
          renderReflectionAndCertificate();
        },
        onComplete: function () {
          renderReflectionAndCertificate();
        }
      });
      addCleanup(function () {
        if (gameHandle && typeof gameHandle.destroy === 'function') {
          gameHandle.destroy();
        }
        gameHandle = null;
      });
    }

    renderReflectionAndCertificate();

    // --- 9. Session-Only Docentmodus & 7-Section Teacher Guide ---
    var tg = lessonData.teacherGuide;
    var teacherBodyChildren = [
      safeEl('h2', null, 'Docenthandleiding (90-minuten blokuur)')
    ];

    // 1. Timeline table
    if (Array.isArray(tg.timeline) && tg.timeline.length > 0) {
      var rows = [];
      for (var t = 0; t < tg.timeline.length; t += 1) {
        var row = tg.timeline[t];
        if (!isPlainObject(row)) {
          continue;
        }
        rows.push(
          safeEl('tr', null, [
            safeEl('td', null, safeTextValue(row.minutes)),
            safeEl('td', null, safeTextValue(row.activity)),
            safeEl('td', null, safeTextValue(row.teacherRole))
          ])
        );
      }
      if (rows.length > 0) {
        teacherBodyChildren.push(
          safeEl('div', { className: 'dc-card' }, [
            safeEl('h3', null, '1. Minuut-voor-minuut lesplan'),
            safeEl('div', { className: 'dc-table-wrap' }, [
              safeEl('table', { className: 'dc-table' }, [
                safeEl('thead', null, [
                  safeEl('tr', null, [
                    safeEl('th', { scope: 'col' }, 'Tijd'),
                    safeEl('th', { scope: 'col' }, 'Activiteit'),
                    safeEl('th', { scope: 'col' }, 'Docentrol')
                  ])
                ]),
                safeEl('tbody', null, rows)
              ])
            ])
          ])
        );
      }
    }

    // 2. Preparation
    var prepItems = filterStringList(tg.preparation);
    if (prepItems.length > 0) {
      teacherBodyChildren.push(
        safeEl('div', { className: 'dc-card' }, [
          safeEl('h3', null, '2. Voorbereiding'),
          safeEl(
            'ul',
            null,
            prepItems.map(function (item) {
              return safeEl('li', null, item);
            })
          )
        ])
      );
    }

    // 3. Discussion prompts
    var discussionItems = filterStringList(tg.discussionPrompts);
    if (discussionItems.length > 0) {
      teacherBodyChildren.push(
        safeEl('div', { className: 'dc-card' }, [
          safeEl('h3', null, '3. Gespreksvragen'),
          safeEl(
            'ul',
            null,
            discussionItems.map(function (item) {
              return safeEl('li', null, item);
            })
          )
        ])
      );
    }

    // 4. Differentiation
    if (isPlainObject(tg.differentiation)) {
      teacherBodyChildren.push(
        safeEl('div', { className: 'dc-card' }, [
          safeEl('h3', null, '4. Differentiatie'),
          safeEl('p', null, [
            safeEl('strong', null, 'Ondersteuning: '),
            safeTextValue(tg.differentiation.support)
          ]),
          safeEl('p', null, [
            safeEl('strong', null, 'Verdieping: '),
            safeTextValue(tg.differentiation.challenge)
          ])
        ])
      );
    }

    // 5. Solution Key
    var solutionItems = filterStringList(tg.solutionKey);
    if (solutionItems.length > 0) {
      teacherBodyChildren.push(
        safeEl('div', { className: 'dc-card' }, [
          safeEl('h3', null, '5. Antwoordsleutel praktijkgame'),
          safeEl(
            'ul',
            null,
            solutionItems.map(function (item) {
              return safeEl('li', null, item);
            })
          )
        ])
      );
    }

    // 6. Common Mistakes
    var mistakeItems = filterStringList(tg.commonMistakes);
    if (mistakeItems.length > 0) {
      teacherBodyChildren.push(
        safeEl('div', { className: 'dc-card' }, [
          safeEl('h3', null, '6. Veelgemaakte fouten'),
          safeEl(
            'ul',
            null,
            mistakeItems.map(function (item) {
              return safeEl('li', null, item);
            })
          )
        ])
      );
    }

    // 7. Formative Rubric
    if (isPlainObject(tg.rubric)) {
      teacherBodyChildren.push(
        safeEl('div', { className: 'dc-card' }, [
          safeEl('h3', null, '7. Formatieve rubric'),
          safeEl('dl', null, [
            safeEl('dt', null, 'Beginnend'),
            safeEl('dd', null, safeTextValue(tg.rubric.beginner)),
            safeEl('dt', null, 'In ontwikkeling'),
            safeEl('dd', null, safeTextValue(tg.rubric.developing)),
            safeEl('dt', null, 'Beheerst'),
            safeEl('dd', null, safeTextValue(tg.rubric.proficient))
          ])
        ])
      );
    }

    var teacherGuideEl = safeEl(
      'section',
      {
        className: 'dc-teacher-guide dc-section',
        'data-dc-teacher-guide': '',
        hidden: true
      },
      teacherBodyChildren
    );
    containerEl.appendChild(teacherGuideEl);

    function setTeacherMode(unlocked) {
      teacherUnlocked = Boolean(unlocked);
      teacherGuideEl.hidden = !teacherUnlocked;
      if (teacherUnlocked) {
        teacherGuideEl.removeAttribute('hidden');
      } else {
        teacherGuideEl.setAttribute('hidden', '');
      }
      teacherToggleBtn.setAttribute('aria-expanded', teacherUnlocked ? 'true' : 'false');
      teacherToggleBtn.textContent = teacherUnlocked ? 'Sluit Docentmodus' : 'Docentmodus';
    }

    function openTeacherDialog() {
      if (typeof DigComp.openDialog !== 'function') {
        return;
      }
      if (activeTeacherDialog && typeof activeTeacherDialog.close === 'function') {
        activeTeacherDialog.close();
        activeTeacherDialog = null;
      }
      var dialogHandle = null;
      var codeInput = safeEl('input', {
        id: 'dc-teacher-code-input',
        type: 'text',
        className: 'dc-input',
        autocomplete: 'off',
        'data-dc-teacher-code': ''
      });
      var errorBox = safeEl('p', {
        className: 'dc-alert dc-alert--warning',
        'data-dc-teacher-error': '',
        role: 'alert',
        hidden: true
      });
      var formEl = safeEl(
        'form',
        {
          onSubmit: function (evt) {
            if (typeof evt.preventDefault === 'function') {
              evt.preventDefault();
            }
            var entered = String(codeInput.value || '').trim().toLowerCase();
            if (entered === TEACHER_CODE) {
              setTeacherMode(true);
              if (dialogHandle) {
                dialogHandle.close();
              }
              if (a11y) {
                a11y.announce('Docentmodus ontgrendeld. De docenthandleiding is nu zichtbaar.');
              }
            } else {
              errorBox.textContent =
                'Deze toegangscode klopt niet. Tip voor docenten: gebruik het woord uit het docentenportaal (niet hoofdlettergevoelig).';
              errorBox.hidden = false;
              errorBox.removeAttribute('hidden');
              if (typeof codeInput.focus === 'function') {
                codeInput.focus();
              }
            }
          }
        },
        [
          safeEl(
            'p',
            null,
            'Vul de docentcode in om het lesplan, de differentiatietips, de antwoordsleutel en de formatieve rubric te tonen. Deze modus blijft alleen actief tijdens dit bezoek.'
          ),
          safeEl('div', { className: 'dc-filter-group' }, [
            safeEl('label', { htmlFor: 'dc-teacher-code-input' }, 'Docentcode'),
            codeInput
          ]),
          errorBox,
          safeEl('div', { className: 'dc-modal__actions' }, [
            safeEl(
              'button',
              {
                type: 'button',
                className: 'dc-btn dc-btn--secondary',
                onClick: function () {
                  if (dialogHandle) {
                    dialogHandle.close();
                  }
                }
              },
              'Annuleren'
            ),
            safeEl(
              'button',
              {
                type: 'submit',
                className: 'dc-btn dc-btn--primary',
                'data-dc-action': 'submit-teacher-code'
              },
              'Ontgrendelen'
            )
          ])
        ]
      );

      dialogHandle = DigComp.openDialog({
        title: 'Docentmodus ontgrendelen',
        bodyEl: formEl,
        triggerEl: teacherToggleBtn,
        initialFocusEl: codeInput,
        onClose: function () {
          activeTeacherDialog = null;
        }
      });
      activeTeacherDialog = dialogHandle;
    }

    addCleanup(function () {
      if (activeTeacherDialog && typeof activeTeacherDialog.close === 'function') {
        activeTeacherDialog.close();
      }
      activeTeacherDialog = null;
    });

    teacherToggleBtn.addEventListener('click', function () {
      if (teacherUnlocked) {
        setTeacherMode(false);
        if (a11y) {
          a11y.announce('Docentmodus gesloten.');
        }
      } else {
        openTeacherDialog();
      }
    });

    // --- 10. Vorige / Volgende Week Navigation (Strictly Relative) ---
    var weekNavChildren = [];
    if (week > 1) {
      weekNavChildren.push(
        safeEl(
          'a',
          {
            className: 'dc-btn dc-btn--secondary',
            'data-dc-nav': 'prev-week',
            href: '../week-' + (week - 1) + '/index.html'
          },
          '← Vorige week (Week ' + (week - 1) + ')'
        )
      );
    }

    weekNavChildren.push(
      safeEl(
        'a',
        {
          className: 'dc-btn dc-btn--ghost',
          'data-dc-nav': 'overview',
          href: '../index.html'
        },
        level === 1 ? 'Overzicht Niveau 1' : 'Overzicht Pijler ' + pillar
      )
    );

    if (week < 5) {
      weekNavChildren.push(
        safeEl(
          'a',
          {
            className: 'dc-btn dc-btn--primary',
            'data-dc-nav': 'next-week',
            href: '../week-' + (week + 1) + '/index.html'
          },
          'Volgende week (Week ' + (week + 1) + ') →'
        )
      );
    }

    containerEl.appendChild(
      safeEl(
        'nav',
        { className: 'dc-week-nav', 'aria-label': 'Weeknavigatie' },
        weekNavChildren
      )
    );

    // --- 11. CC BY 4.0 Footer Colophon ---
    if (typeof DigComp.renderColophon === 'function') {
      var footerInner = safeEl('div', { className: 'dc-container' });
      landmarks.footerEl.appendChild(footerInner);
      DigComp.renderColophon(footerInner, rootPath);
    }

    activeLessonId = lessonData.id;
    activeCleanup = function () {
      for (var i = 0; i < cleanups.length; i += 1) {
        try {
          cleanups[i]();
        } catch {
          // Ignore cleanup failure
        }
      }
      cleanups.length = 0;
    };

    return {
      lessonId: lessonData.id,
      getGameHandle: function () {
        return gameHandle;
      },
      destroy: function () {
        if (typeof activeCleanup === 'function') {
          activeCleanup();
          activeCleanup = null;
        }
        activeLessonId = null;
      }
    };
  }

  // =========================================================================
  // Safe <script defer> registerLesson Handshake
  // =========================================================================

  function flushPendingLesson() {
    var pending = DigComp._pendingLessonData || global.DIGCOMP_LESSON_DATA;
    if (pending && activeLessonId !== pending.id) {
      init(pending);
    }
  }

  if (typeof document !== 'undefined' && !domReady) {
    document.addEventListener('DOMContentLoaded', function () {
      domReady = true;
      flushPendingLesson();
    });
  }

  DigComp.registerLesson = function (lessonData) {
    global.DIGCOMP_LESSON_DATA = lessonData;
    DigComp._pendingLessonData = lessonData;
    if (domReady) {
      return init(lessonData);
    }
    return null;
  };

  DigComp.LessonShell = {
    validateLessonData: validateLessonData,
    validateLesson: validateLessonData,
    init: init
  };

  if (domReady && DigComp._pendingLessonData && !activeLessonId) {
    flushPendingLesson();
  }
})(typeof window !== 'undefined' ? window : globalThis);
