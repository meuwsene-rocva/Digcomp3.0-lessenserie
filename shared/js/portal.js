/**
 * DigComp 3.0 MBO Lessenserie — Portal, Level Hubs, Pillar Hubs & Teacher Hub Renderer
 * Classic IIFE attaching to window.DigComp.Portal (zero ES modules, zero fetch(), 100% offline/file:// compatible).
 */
(function (global) {
  'use strict';

  var DigComp = (global.DigComp = global.DigComp || {});

  var LEVEL_META = {
    1: {
      level: 1,
      title: 'MBO Niveau 1 — Entreeopleiding',
      shortTitle: 'Niveau 1 (Entree)',
      badge: '5 weken basiscursus · 5 × 90 min',
      digcompBand: 'Basic 1 → Basic 2 (A1–A2)',
      language: 'Taalniveau 1F / A2 (NT2-vriendelijk + voorleesfunctie)',
      weeksSummary: '5 weken basiscursus (1 pijler per week + Week 5 Eerste Werkdag Rescue)',
      description:
        'Praktische basiscursus digitale vaardigheden voor de start op stage en werk. Korte stappen, visuele spiekkaarten, optionele voorleesfunctie en elke week een doe-game.'
    },
    2: {
      level: 2,
      title: 'MBO Niveau 2 — Basisberoepsopleiding',
      shortTitle: 'Niveau 2 (Basisberoeps)',
      badge: '5 pijlers × 5 weken · 25 × 90 min',
      digcompBand: 'Basic 2 → Intermediate 3 (A2–B1)',
      language: 'Taalniveau 2F / B1 (heldere stappenplannen & checklists)',
      weeksSummary: '5 weken per pijler × 5 DigComp 3.0-pijlers = 25 lessen van 90 min',
      description:
        'Zelfstandig leren werken met digitale standaardprocedures op de werkvloer: slim zoeken, veilig samenwerken, toegankelijke content maken, privacy bewaken en storingen oplossen.'
    },
    3: {
      level: 3,
      title: 'MBO Niveau 3 — Vakopleiding',
      shortTitle: 'Niveau 3 (Vakopleiding)',
      badge: '5 pijlers × 5 weken · 25 × 90 min',
      digcompBand: 'Intermediate 4 → Advanced 5 (B1–B2)',
      language: 'Taalniveau 2F+ / B1–B2 (zelfstandig vakspecialist & collega-coach)',
      weeksSummary: '5 weken per pijler × 5 DigComp 3.0-pijlers = 25 lessen van 90 min',
      description:
        'Volledig zelfstandig digitale keuzes maken bij uitzonderingen en dilemma’s: factchecking & deepfakes, versiebeheer, AVG-inspectie, automatisering en collega’s begeleiden.'
    },
    4: {
      level: 4,
      title: 'MBO Niveau 4 — Middenkader / Specialist',
      shortTitle: 'Niveau 4 (Middenkader)',
      badge: '5 pijlers × 5 weken · 25 × 90 min',
      digcompBand: 'Advanced 5 → Advanced 6 + Highly advanced 7 (B2–C1)',
      language: 'Taalniveau 3F / B2 (+ realistische Engelstalige praktijkbronnen)',
      weeksSummary: '5 weken per pijler × 5 DigComp 3.0-pijlers = 25 lessen van 90 min',
      description:
        'Strategisch ontwerpen, auditen en aansturen op middenkaderniveau: OSINT, AI-audits, EU AI Act, mini-DPIA, SOC incident response, human-oversight automatisering en Green-IT beleid.'
    }
  };

  var ENGINE_DESCRIPTIONS = [
    { id: 'm01', name: 'Zoek- & Research Lab', desc: 'Live zoekmachine met zoektermen, Booleaanse operatoren, filters en AI-bronvergelijking.' },
    { id: 'm02', name: 'Factcheck & Deepfake Inspector', desc: 'Claims, AI-samenvattingen, metadata, domeinen en framing onderzoeken met verificatietools.' },
    { id: 'm03', name: 'Bestands- & Cloud-Explorer', desc: 'Mappen aanmaken, bestandsnamen corrigeren, verplaatsen/sorteren en archiefregels toepassen.' },
    { id: 'm04', name: 'Spreadsheet & KPI-Grid', desc: 'Echte formules invoeren (=SOM, =GEMIDDELDE, =ALS), fouten herstellen en KPI’s analyseren.' },
    { id: 'm05', name: 'Werkplek-Communicator & Chatbot Coach', desc: 'Kanaal, ontvangers (Aan/CC/BCC), toon/digitaal gedrag en AI-chatbotprompts opstellen.' },
    { id: 'm06', name: 'Deelrechten-Matrix & AVG-Redactor', desc: 'Toegangsrechten per rol instellen, deellinks beperken en persoonsgegevens (BSN/IBAN) zwartlakken.' },
    { id: 'm07', name: 'Kanban & Co-Creatie Versiestudio', desc: 'Taken verplaatsen op een werkboord, versieconflicten oplossen en mens-AI co-redactie beheren.' },
    { id: 'm08', name: 'Digitale Overheid, AVG & EU AI Act Desk', desc: 'Privacy- en profielinstellingen configureren, mini-DPIA risico’s wegen en EU AI Act classificeren.' },
    { id: 'm09', name: 'Toegankelijke Content & WCAG Studio', desc: 'Live poster/pagina bouwen met koppenstructuur, WCAG-contrastmeter, alt-teksten en AI-label.' },
    { id: 'm10', name: 'AI Prompt- & Redactie-Lab', desc: 'Gestructureerde prompts bouwen met live PII-lekscanner, output testen en menselijk redigeren.' },
    { id: 'm11', name: 'Auteursrecht, Licentie- & AI-Label Balie', desc: 'Gebruiksrechten toetsen, Creative Commons/open-source licenties kiezen en bronvermelding opbouwen.' },
    { id: 'm12', name: 'Algoritme-, Stroomschema- & Automatisering Sandbox', desc: 'Beslisblokken, lussen en menselijke controle bouwen en stap-voor-stap testen op praktijkcases.' },
    { id: 'm13', name: 'Phishing-, Security- & SOC-Console', desc: 'E-mails, URL’s en logregels analyseren, IoC-signalen markeren, MFA/firewall instellen en indammen.' },
    { id: 'm14', name: 'Dark-Pattern Spotter & Digitaal Welzijn', desc: 'Misleidend ontwerp in live schermen ontmaskeren, notificaties begrenzen en gezond schermbeleid maken.' },
    { id: 'm15', name: 'Green-IT & CO₂-Simulator', desc: 'Apparaatlevensduur, cloudopslag en AI-gebruik optimaliseren met live kWh-, CO₂- en e-waste-meters.' },
    { id: 'm16', name: 'Helpdesk, Assistive Tech & DigComp-Kompas', desc: 'Storingen stap-voor-stap diagnosticeren, toegankelijkheidshulpmiddelen instellen en leerroutes plannen.' },
    { id: 'capstone', name: 'Week-5 Multi-Engine Capstone Runner', desc: 'Koppelt meerdere engines aaneen tot één integrale beroepsopdracht over de hele pijler of basiscursus.' }
  ];

  function el(tag, attrs, children) {
    return DigComp.el(tag, attrs, children);
  }

  function clearNode(node) {
    return DigComp.clearNode(node);
  }

  function resolvePath(rootPath, relPath) {
    return DigComp.resolvePath(rootPath, relPath);
  }

  function formatFontScaleLabel(scale) {
    if (scale === 'lg') return 'Tekst: Groot';
    if (scale === 'xl') return 'Tekst: Extra groot';
    return 'Tekst: Normaal';
  }

  function statusLabel(status) {
    if (status === 'completed') return 'Voltooid';
    if (status === 'in_progress') return 'Bezig';
    return 'Nog niet gestart';
  }

  function aiBadgeClass(aiFocus) {
    if (aiFocus === 'AI-Expliciet') return 'dc-badge dc-badge--ai-explicit';
    if (aiFocus === 'AI-Impliciet') return 'dc-badge dc-badge--ai-implicit';
    return 'dc-badge';
  }

  function renderStarsText(stars) {
    var s = Math.max(0, Math.min(3, Number(stars) || 0));
    var out = '';
    for (var i = 0; i < 3; i += 1) {
      out += i < s ? '★' : '☆';
    }
    return out;
  }

  function renderProgressBar(labelText, completed, total) {
    var pct = total > 0 ? Math.round((completed / total) * 100) : 0;
    return el('div', { className: 'dc-progress' }, [
      el('div', { className: 'dc-progress__label' }, [
        el('span', null, labelText),
        el('strong', null, completed + '/' + total + ' (' + pct + '%)')
      ]),
      el(
        'div',
        {
          className: 'dc-progress__track',
          role: 'progressbar',
          'aria-label': labelText,
          'aria-valuemin': '0',
          'aria-valuemax': String(total),
          'aria-valuenow': String(completed)
        },
        [
          el('div', {
            className: 'dc-progress__bar',
            style: { width: pct + '%' }
          })
        ]
      )
    ]);
  }

  function ensureLandmarks() {
    var body = document.body;
    clearNode(body);

    var skipLink = el(
      'a',
      { className: 'dc-skip-link', href: '#main-content' },
      'Ga direct naar de hoofdinhoud'
    );
    var headerEl = el('header', { className: 'dc-header', role: 'banner' });
    var mainEl = el('main', { id: 'main-content', className: 'dc-main', tabindex: '-1' });
    var footerEl = el('footer', { className: 'dc-footer', role: 'contentinfo' });

    body.appendChild(skipLink);
    body.appendChild(headerEl);
    body.appendChild(mainEl);
    body.appendChild(footerEl);

    return { headerEl: headerEl, mainEl: mainEl, footerEl: footerEl };
  }

  function renderHeader(headerEl, rootPath, activeKey) {
    var navItems = [
      { key: 'portal', label: 'Startportaal', href: 'index.html' },
      { key: 'n1', label: 'Niveau 1', href: 'niveau-1/index.html' },
      { key: 'n2', label: 'Niveau 2', href: 'niveau-2/index.html' },
      { key: 'n3', label: 'Niveau 3', href: 'niveau-3/index.html' },
      { key: 'n4', label: 'Niveau 4', href: 'niveau-4/index.html' },
      { key: 'teacher', label: 'Docenten', href: 'docenten/index.html' }
    ];

    var links = navItems.map(function (item) {
      var attrs = { href: resolvePath(rootPath, item.href) };
      if (item.key === activeKey) {
        attrs['aria-current'] = 'page';
      }
      return el('a', attrs, item.label);
    });

    headerEl.appendChild(
      el('div', { className: 'dc-header__inner dc-container' }, [
        el('a', { className: 'dc-brand', href: resolvePath(rootPath, 'index.html') }, 'DigComp 3.0 MBO'),
        el('nav', { className: 'dc-nav', 'aria-label': 'Hoofdnavigatie' }, links)
      ])
    );
  }

  function renderA11yToolbar(containerEl) {
    var store = DigComp.Store;
    var a11y = DigComp.A11y;
    var prefs = store ? store.getPrefs() : { fontScale: 'normal', highContrast: false, dyslexia: false };

    var fontBtn = el(
      'button',
      {
        type: 'button',
        className: 'dc-btn dc-btn--ghost dc-btn--sm',
        'data-dc-a11y': 'font-size',
        onClick: function () {
          if (a11y) {
            var updated = a11y.cycleFontScale();
            fontBtn.textContent = formatFontScaleLabel(updated.fontScale);
            a11y.announce(formatFontScaleLabel(updated.fontScale));
          }
        }
      },
      formatFontScaleLabel(prefs.fontScale)
    );

    var contrastBtn = el(
      'button',
      {
        type: 'button',
        className: 'dc-btn dc-btn--ghost dc-btn--sm',
        'data-dc-a11y': 'high-contrast',
        'aria-pressed': prefs.highContrast ? 'true' : 'false',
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

    var dyslexiaBtn = el(
      'button',
      {
        type: 'button',
        className: 'dc-btn dc-btn--ghost dc-btn--sm',
        'data-dc-a11y': 'dyslexia',
        'aria-pressed': prefs.dyslexia ? 'true' : 'false',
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
      'Leesvriendelijk'
    );

    containerEl.appendChild(
      el(
        'div',
        { className: 'dc-a11y-bar', role: 'region', 'aria-label': 'Lees- en weergaveopties' },
        [
          el('span', { className: 'dc-badge' }, 'Weergave'),
          fontBtn,
          contrastBtn,
          dyslexiaBtn
        ]
      )
    );
  }

  function renderMemoryWarningIfNeeded(containerEl) {
    if (DigComp.Store && DigComp.Store.isFallbackMemory()) {
      containerEl.appendChild(
        el(
          'div',
          {
            className: 'dc-alert dc-alert--warning',
            role: 'status',
            'data-dc-storage-warning': 'memory'
          },
          'Let op: lokale browseropslag is op dit apparaat geblokkeerd (bijv. privémodus). Je voortgang wordt tijdelijk in het werkgeheugen bewaard. Maak een JSON-back-up of druk je Lesbewijs af voordat je het venster sluit.'
        )
      );
    }
  }

  function renderBreadcrumb(containerEl, items) {
    var lis = items.map(function (item, idx) {
      if (idx === items.length - 1 || !item.href) {
        return el('li', { 'aria-current': 'page' }, item.label);
      }
      return el('li', null, [el('a', { href: item.href }, item.label)]);
    });
    containerEl.appendChild(
      el('nav', { className: 'dc-breadcrumb', 'data-dc-breadcrumb': '', 'aria-label': 'Kruimelpad' }, [
        el('ol', null, lis)
      ])
    );
  }

  function renderFooter(footerEl, rootPath) {
    var inner = el('div', { className: 'dc-container' });
    footerEl.appendChild(inner);
    if (typeof DigComp.renderColophon === 'function') {
      DigComp.renderColophon(inner, rootPath);
    }
  }

  function renderLessonCard(lesson, href, progressRec) {
    var rec = progressRec || { status: 'not_started', stars: 0, verificationCode: '' };
    var pillarMeta = DigComp.getPillar ? DigComp.getPillar(lesson.pillarAnchor || lesson.pillar || 1) : null;
    var pillarShort = lesson.level === 1
      ? 'Basiscursus · Pijler ' + lesson.pillarAnchor
      : 'Pijler ' + lesson.pillar + ': ' + (pillarMeta ? pillarMeta.titleNl : '');

    var badges = [
      el('span', { className: 'dc-badge dc-badge--level dc-level-' + lesson.level }, 'Niveau ' + lesson.level),
      el('span', { className: 'dc-badge dc-badge--pillar dc-pillar-' + (lesson.pillarAnchor || lesson.pillar || 1) }, pillarShort),
      el('span', { className: aiBadgeClass(lesson.aiFocus) }, lesson.aiFocus),
      el('span', { className: 'dc-badge dc-badge--status', 'data-dc-status': rec.status }, statusLabel(rec.status))
    ];

    var loRow = el(
      'div',
      { className: 'dc-lesson-meta' },
      [
        el('span', { className: 'dc-badge' }, 'Week ' + lesson.week + ' · ' + lesson.durationMinutes + ' min'),
        el('span', { className: 'dc-badge' }, 'Comp. ' + lesson.competences.join(', ')),
        el('span', { className: 'dc-badge', 'aria-label': rec.stars + ' van 3 sterren' }, renderStarsText(rec.stars))
      ]
    );

    var cardChildren = [
      el('div', { className: 'dc-lesson-meta' }, badges),
      el('h3', null, 'Week ' + lesson.week + ': ' + lesson.title),
      el('p', null, lesson.summary || lesson.subtitle),
      loRow
    ];

    if (rec.verificationCode) {
      cardChildren.push(
        el('p', null, [
          el('span', { className: 'dc-verification-code', 'data-dc-verification-code': rec.verificationCode }, rec.verificationCode)
        ])
      );
    }

    cardChildren.push(
      el(
        'div',
        { style: { marginTop: '0.75rem' } },
        [
          el(
            'a',
            {
              className: 'dc-btn dc-btn--primary dc-btn--sm',
              href: href
            },
            rec.status === 'completed' ? 'Les heropenen' : rec.status === 'in_progress' ? 'Verder met les' : 'Start les (90 min)'
          )
        ]
      )
    );

    return el(
      'article',
      {
        className: 'dc-card dc-card--lesson dc-card--interactive',
        'data-dc-lesson-card': lesson.id,
        'data-dc-level': String(lesson.level),
        'data-dc-pillar': String(lesson.pillarAnchor || lesson.pillar || 1)
      },
      cardChildren
    );
  }

  // =========================================================================
  // 1. PORTAL HOME (index.html)
  // =========================================================================
  function renderPortal(rootPath) {
    var landmarks = ensureLandmarks();
    renderHeader(landmarks.headerEl, rootPath, 'portal');
    var container = el('div', { className: 'dc-container' });
    landmarks.mainEl.appendChild(container);

    renderA11yToolbar(container);
    renderMemoryWarningIfNeeded(container);

    var store = DigComp.Store;
    var stats = store.getOverallStats();
    var catalog = DigComp.CATALOG || [];
    var framework = DigComp.DIGCOMP_3_0;

    // Feedback area for JSON export/import/reset
    var statusAlertHost = el('div', { 'aria-live': 'polite' });

    function showStatusAlert(kind, msg) {
      clearNode(statusAlertHost);
      statusAlertHost.appendChild(
        el('div', { className: 'dc-alert dc-alert--' + kind, role: kind === 'error' ? 'alert' : 'status' }, msg)
      );
    }

    // Hidden file input for JSON import
    var importFileInput = el('input', {
      type: 'file',
      accept: '.json,application/json',
      className: 'dc-sr-only',
      'data-dc-import-input': 'true',
      'aria-label': 'Selecteer JSON-back-upbestand'
    });

    importFileInput.addEventListener('change', function () {
      var file = importFileInput.files && importFileInput.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function () {
        var res = store.importJSON(String(reader.result || ''));
        if (res.ok) {
          showStatusAlert('success', 'Back-up hersteld (' + res.importedLessons + ' lessen geladen).');
          renderPortal(rootPath);
        } else {
          showStatusAlert('error', 'Importeren mislukt: ' + res.error);
        }
      };
      reader.onerror = function () {
        showStatusAlert('error', 'Het geselecteerde bestand kon niet worden gelezen.');
      };
      reader.readAsText(file);
      importFileInput.value = '';
    });

    function openImportDialog(triggerEl) {
      var handle = null;
      var textarea = el('textarea', {
        className: 'dc-input',
        rows: '6',
        placeholder: 'Plak hier de JSON-inhoud van je back-upbestand, of kies hieronder een .json-bestand...',
        'aria-label': 'JSON back-up tekst'
      });
      var errBox = el('div', { 'aria-live': 'assertive' });

      var filePickBtn = el(
        'button',
        {
          type: 'button',
          className: 'dc-btn dc-btn--secondary',
          onClick: function () {
            importFileInput.click();
          }
        },
        'Kies .json-bestand'
      );

      var applyBtn = el(
        'button',
        {
          type: 'button',
          className: 'dc-btn dc-btn--primary',
          'data-dc-action': 'confirm-import-json',
          onClick: function () {
            var res = store.importJSON(textarea.value);
            if (res.ok) {
              if (handle) handle.close();
              renderPortal(rootPath);
              if (DigComp.A11y) {
                DigComp.A11y.announce('Voortgangsback-up succesvol hersteld.');
              }
            } else {
              clearNode(errBox);
              errBox.appendChild(
                el('div', { className: 'dc-alert dc-alert--error', role: 'alert' }, 'Ongeldige back-up: ' + res.error)
              );
            }
          }
        },
        'Herstel vanuit JSON-tekst'
      );

      var cancelBtn = el(
        'button',
        {
          type: 'button',
          className: 'dc-btn dc-btn--ghost',
          onClick: function () {
            if (handle) handle.close();
          }
        },
        'Sluiten'
      );

      handle = DigComp.openDialog({
        title: 'Voortgang importeren (JSON-back-up)',
        triggerEl: triggerEl,
        initialFocusEl: textarea,
        bodyEl: el('div', null, [
          el('p', null, 'Herstel een eerder gedownloade JSON-back-up. Ongeldige bestanden worden veilig geweigerd zonder je huidige gegevens te beschadigen.'),
          errBox,
          textarea,
          el('div', { className: 'dc-modal__actions' }, [filePickBtn, applyBtn, cancelBtn])
        ])
      });
    }

    var exportBtn = el(
      'button',
      {
        type: 'button',
        className: 'dc-btn dc-btn--secondary dc-btn--sm',
        'data-dc-action': 'export-progress',
        onClick: function () {
          var jsonStr = store.exportJSON();
          try {
            var blob = new Blob([jsonStr], { type: 'application/json;charset=utf-8' });
            var url = URL.createObjectURL(blob);
            var a = el('a', {
              href: url,
              download: 'digcomp3-mbo-voortgang.json',
              style: { display: 'none' }
            });
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            setTimeout(function () {
              URL.revokeObjectURL(url);
            }, 1000);
            showStatusAlert('success', 'JSON-back-up gedownload (digcomp3-mbo-voortgang.json).');
          } catch {
            showStatusAlert('info', 'Back-up gegenereerd (' + jsonStr.length + ' tekens).');
          }
        }
      },
      'Exporteer back-up (.json)'
    );

    var importBtn = el(
      'button',
      {
        type: 'button',
        className: 'dc-btn dc-btn--secondary dc-btn--sm',
        'data-dc-action': 'import-progress',
        onClick: function () {
          openImportDialog(importBtn);
        }
      },
      'Importeer back-up'
    );

    var resetBtn = el(
      'button',
      {
        type: 'button',
        className: 'dc-btn dc-btn--danger dc-btn--sm',
        'data-dc-action': 'reset-progress',
        onClick: function () {
          DigComp.openResetProgressDialog(resetBtn, function () {
            renderPortal(rootPath);
          });
        }
      },
      'Wis voortgang (gedeelde pc)'
    );

    // Hero
    container.appendChild(
      el('section', { className: 'dc-hero' }, [
        el('div', { className: 'dc-lesson-meta' }, [
          el('span', { className: 'dc-badge dc-badge--level' }, 'DigComp 3.0 (2025 + Errata 27 jan 2026)'),
          el('span', { className: 'dc-badge dc-badge--ai-explicit' }, 'Transversale AI-geletterdheid'),
          el('span', { className: 'dc-badge' }, '100% offline · AVG-proof · 80 lessen × 90 min')
        ]),
        el('h1', null, 'DigComp 3.0 MBO Lessenserie — Praktische HTML-Games'),
        el(
          'p',
          null,
          'Volledige praktijkgerichte lessenserie voor alle 4 de MBO-niveaus. Elke les van 90 minuten draait om een echte, interactieve HTML-simulatie waarin studenten handelend leren op realistische werkvloerscenario’s — van basiscursus op niveau 1 tot middenkader-audits op niveau 4.'
        ),
        renderProgressBar(
          'Totale voortgang (' + stats.totalStars + '/' + stats.maxStars + ' sterren)',
          stats.completedLessons,
          stats.totalLessons
        ),
        el('div', { className: 'dc-lesson-meta', style: { marginTop: '1rem' } }, [
          exportBtn,
          importBtn,
          resetBtn,
          importFileInput,
          el('a', { className: 'dc-btn dc-btn--ghost dc-btn--sm', href: resolvePath(rootPath, 'docenten/index.html') }, 'Docentenhandleiding & Matrix')
        ]),
        statusAlertHost
      ])
    );

    // 4 MBO Level Cards
    var levelCards = [1, 2, 3, 4].map(function (lvl) {
      var meta = LEVEL_META[lvl];
      var lStats = stats.byLevel[lvl] || { total: 0, completed: 0, stars: 0, maxStars: 0 };
      return el(
        'article',
        {
          className: 'dc-card dc-card--level dc-card--interactive dc-level-' + lvl,
          'data-dc-level-card': String(lvl)
        },
        [
          el('div', { className: 'dc-lesson-meta' }, [
            el('span', { className: 'dc-badge dc-badge--level dc-level-' + lvl }, meta.badge)
          ]),
          el('h2', null, meta.title),
          el('p', null, meta.description),
          el('p', null, [el('strong', null, 'DigComp 3.0: '), meta.digcompBand]),
          el('p', null, [el('strong', null, 'Taal & steun: '), meta.language]),
          renderProgressBar(
            'Voortgang Niveau ' + lvl + ' (' + lStats.stars + '/' + lStats.maxStars + ' ★)',
            lStats.completed,
            lStats.total
          ),
          el('div', { style: { marginTop: '0.85rem' } }, [
            el(
              'a',
              {
                className: 'dc-btn dc-btn--primary',
                href: resolvePath(rootPath, 'niveau-' + lvl + '/index.html')
              },
              'Open Niveau ' + lvl + ' →'
            )
          ])
        ]
      );
    });

    container.appendChild(
      el('section', { className: 'dc-section', 'aria-labelledby': 'levels-heading' }, [
        el('h2', { id: 'levels-heading' }, 'Kies je MBO-niveau'),
        el('div', { className: 'dc-grid dc-grid--2' }, levelCards)
      ])
    );

    // Student Profile (local-only) & Badges summary
    var profile = store.getStudentProfile();
    var nameInput = el('input', {
      type: 'text',
      className: 'dc-input',
      id: 'dc-portal-student-name',
      value: profile.name || '',
      placeholder: 'Voornaam of initialen (alleen lokaal voor Lesbewijs)',
      maxlength: '80'
    });
    var groupInput = el('input', {
      type: 'text',
      className: 'dc-input',
      id: 'dc-portal-student-group',
      value: profile.group || '',
      placeholder: 'Bijv. MBO2-B1',
      maxlength: '40'
    });
    var profileMsg = el('span', { 'aria-live': 'polite', className: 'dc-badge' }, '');
    var profileForm = el(
      'form',
      {
        className: 'dc-filter-bar',
        onSubmit: function (ev) {
          ev.preventDefault();
          store.setStudentProfile({ name: nameInput.value, group: groupInput.value });
          profileMsg.textContent = 'Lokaal opgeslagen voor je Lesbewijs.';
        }
      },
      [
        el('div', { className: 'dc-filter-group' }, [
          el('label', { for: 'dc-portal-student-name' }, 'Naam voor Lesbewijs (optioneel, alleen lokaal)'),
          nameInput
        ]),
        el('div', { className: 'dc-filter-group' }, [
          el('label', { for: 'dc-portal-student-group' }, 'Klas / Groep (optioneel)'),
          groupInput
        ]),
        el('button', { type: 'submit', className: 'dc-btn dc-btn--secondary dc-btn--sm' }, 'Bewaar lokaal'),
        profileMsg
      ]
    );

    var badges = store.getBadges();
    var earnedCount = badges.filter(function (b) { return b.earned; }).length;
    var badgeChips = badges.slice(0, 10).map(function (b) {
      return el(
        'span',
        {
          className: 'dc-badge' + (b.earned ? ' dc-badge--status' : ''),
          title: b.description
        },
        (b.earned ? '✓ ' : '○ ') + b.title + ' (' + b.completedCount + '/' + b.totalCount + ')'
      );
    });

    container.appendChild(
      el('section', { className: 'dc-section dc-card', 'aria-labelledby': 'profile-heading' }, [
        el('h2', { id: 'profile-heading' }, 'Studentprofiel & Badges (' + earnedCount + '/' + badges.length + ' behaald)'),
        el('p', null, 'Alles blijft 100% op deze computer. Er worden geen gegevens naar externe servers gestuurd.'),
        profileForm,
        el('div', { className: 'dc-lesson-meta', style: { marginTop: '0.75rem' } }, badgeChips)
      ])
    );

    // Search & Filter over all 80 lessons
    var searchInput = el('input', {
      type: 'search',
      className: 'dc-input',
      id: 'dc-filter-search',
      'data-dc-filter': 'search',
      placeholder: 'Zoek op onderwerp, game, code (bijv. phishing, 3.4, LO4.1)...'
    });

    var levelSelect = el(
      'select',
      { className: 'dc-select', id: 'dc-filter-level', 'data-dc-filter': 'level' },
      [
        el('option', { value: 'all' }, 'Alle niveaus'),
        el('option', { value: '1' }, 'Niveau 1 (Entree)'),
        el('option', { value: '2' }, 'Niveau 2 (Basisberoeps)'),
        el('option', { value: '3' }, 'Niveau 3 (Vakopleiding)'),
        el('option', { value: '4' }, 'Niveau 4 (Middenkader)')
      ]
    );

    var pillarOptions = [el('option', { value: 'all' }, 'Alle 5 pijlers')];
    (framework.pillars || []).forEach(function (p) {
      pillarOptions.push(el('option', { value: String(p.id) }, 'Pijler ' + p.id + ': ' + p.titleNl));
    });
    var pillarSelect = el(
      'select',
      { className: 'dc-select', id: 'dc-filter-pillar', 'data-dc-filter': 'pillar' },
      pillarOptions
    );

    var compOptions = [el('option', { value: 'all' }, 'Alle 21 competenties')];
    Object.keys(framework.competences || {}).sort().forEach(function (cid) {
      var c = framework.competences[cid];
      compOptions.push(el('option', { value: cid }, cid + ' ' + c.titleNl));
    });
    var compSelect = el(
      'select',
      { className: 'dc-select', id: 'dc-filter-competence', 'data-dc-filter': 'competence' },
      compOptions
    );

    var aiSelect = el(
      'select',
      { className: 'dc-select', id: 'dc-filter-ai', 'data-dc-filter': 'ai' },
      [
        el('option', { value: 'all' }, 'Alle AI-tags'),
        el('option', { value: 'AI-Expliciet' }, 'AI-Expliciet'),
        el('option', { value: 'AI-Impliciet' }, 'AI-Impliciet'),
        el('option', { value: 'Basis' }, 'Basis')
      ]
    );

    var statusSelect = el(
      'select',
      { className: 'dc-select', id: 'dc-filter-status', 'data-dc-filter': 'status' },
      [
        el('option', { value: 'all' }, 'Alle statussen'),
        el('option', { value: 'not_started' }, 'Nog niet gestart'),
        el('option', { value: 'in_progress' }, 'Bezig'),
        el('option', { value: 'completed' }, 'Voltooid')
      ]
    );

    var resetFiltersBtn = el(
      'button',
      {
        type: 'button',
        className: 'dc-btn dc-btn--ghost dc-btn--sm',
        'data-dc-action': 'reset-filters',
        onClick: function () {
          searchInput.value = '';
          levelSelect.value = 'all';
          pillarSelect.value = 'all';
          compSelect.value = 'all';
          aiSelect.value = 'all';
          statusSelect.value = 'all';
          renderFilteredLessons();
        }
      },
      'Filters wissen'
    );

    var resultsCountEl = el('p', { 'aria-live': 'polite', 'data-dc-results-count': 'true' });
    var resultsGrid = el('div', { className: 'dc-grid dc-grid--3', 'data-dc-lesson-list': 'true' });

    function renderFilteredLessons() {
      var q = searchInput.value.trim().toLowerCase();
      var lvlVal = levelSelect.value;
      var pilVal = pillarSelect.value;
      var compVal = compSelect.value;
      var aiVal = aiSelect.value;
      var statVal = statusSelect.value;

      var matched = catalog.filter(function (lesson) {
        if (lvlVal !== 'all' && String(lesson.level) !== lvlVal) return false;
        var effectivePillar = lesson.pillarAnchor || lesson.pillar;
        if (pilVal !== 'all' && String(effectivePillar) !== pilVal) return false;
        if (compVal !== 'all' && lesson.competences.indexOf(compVal) === -1) return false;
        if (aiVal !== 'all' && lesson.aiFocus !== aiVal) return false;
        var rec = store.getLessonProgress(lesson.id);
        if (statVal !== 'all' && rec.status !== statVal) return false;
        if (q) {
          var haystack = [
            lesson.id,
            lesson.title,
            lesson.subtitle,
            lesson.summary,
            lesson.engine,
            lesson.aiFocus,
            lesson.competences.join(' '),
            lesson.loIds.join(' ')
          ]
            .join(' ')
            .toLowerCase();
          if (haystack.indexOf(q) === -1) return false;
        }
        return true;
      });

      resultsCountEl.textContent =
        matched.length + ' van ' + catalog.length + ' lessen gevonden.';

      clearNode(resultsGrid);
      if (matched.length === 0) {
        resultsGrid.appendChild(
          el('div', { className: 'dc-empty-state', 'data-dc-empty-results': 'true' }, [
            el('h3', null, 'Geen lessen gevonden voor deze filtercombinatie'),
            el('p', null, 'Pas je zoekterm of filters aan, of klik op "Filters wissen" om alle 80 lessen weer te zien.'),
            el(
              'button',
              {
                type: 'button',
                className: 'dc-btn dc-btn--primary dc-btn--sm',
                onClick: function () {
                  resetFiltersBtn.click();
                }
              },
              'Toon alle 80 lessen'
            )
          ])
        );
        return;
      }

      matched.forEach(function (lesson) {
        var rec = store.getLessonProgress(lesson.id);
        resultsGrid.appendChild(
          renderLessonCard(lesson, resolvePath(rootPath, lesson.path), rec)
        );
      });
    }

    searchInput.addEventListener('input', renderFilteredLessons);
    levelSelect.addEventListener('change', renderFilteredLessons);
    pillarSelect.addEventListener('change', renderFilteredLessons);
    compSelect.addEventListener('change', renderFilteredLessons);
    aiSelect.addEventListener('change', renderFilteredLessons);
    statusSelect.addEventListener('change', renderFilteredLessons);

    container.appendChild(
      el('section', { className: 'dc-section', 'aria-labelledby': 'catalog-heading' }, [
        el('h2', { id: 'catalog-heading' }, 'Alle 80 lessen verkennen & filteren'),
        el('div', { className: 'dc-filter-bar' }, [
          el('div', { className: 'dc-filter-group' }, [
            el('label', { for: 'dc-filter-search' }, 'Zoeken'),
            searchInput
          ]),
          el('div', { className: 'dc-filter-group' }, [
            el('label', { for: 'dc-filter-level' }, 'MBO-niveau'),
            levelSelect
          ]),
          el('div', { className: 'dc-filter-group' }, [
            el('label', { for: 'dc-filter-pillar' }, 'DigComp 3.0 Pijler'),
            pillarSelect
          ]),
          el('div', { className: 'dc-filter-group' }, [
            el('label', { for: 'dc-filter-competence' }, 'Competentie'),
            compSelect
          ]),
          el('div', { className: 'dc-filter-group' }, [
            el('label', { for: 'dc-filter-ai' }, 'AI-focus'),
            aiSelect
          ]),
          el('div', { className: 'dc-filter-group' }, [
            el('label', { for: 'dc-filter-status' }, 'Status'),
            statusSelect
          ]),
          resetFiltersBtn
        ]),
        resultsCountEl,
        resultsGrid
      ])
    );

    renderFilteredLessons();
    renderFooter(landmarks.footerEl, rootPath);
  }

  // =========================================================================
  // 2. LEVEL HUB (niveau-1..4/index.html)
  // =========================================================================
  function renderLevelHub(rootPath, level) {
    var lvl = Number(level) || 1;
    var meta = LEVEL_META[lvl] || LEVEL_META[1];
    var landmarks = ensureLandmarks();
    renderHeader(landmarks.headerEl, rootPath, 'n' + lvl);
    var container = el('div', { className: 'dc-container' });
    landmarks.mainEl.appendChild(container);

    renderBreadcrumb(container, [
      { label: 'Home', href: resolvePath(rootPath, 'index.html') },
      { label: 'Niveau ' + lvl }
    ]);
    renderA11yToolbar(container);
    renderMemoryWarningIfNeeded(container);

    var store = DigComp.Store;
    var stats = store.getOverallStats();
    var lStats = stats.byLevel[lvl] || { total: 0, completed: 0, stars: 0, maxStars: 0 };
    var catalog = (DigComp.CATALOG || []).filter(function (l) {
      return l.level === lvl;
    });

    container.appendChild(
      el('section', { className: 'dc-hero dc-level-' + lvl }, [
        el('div', { className: 'dc-lesson-meta' }, [
          el('span', { className: 'dc-badge dc-badge--level dc-level-' + lvl }, meta.badge),
          el('span', { className: 'dc-badge' }, meta.digcompBand)
        ]),
        el('h1', null, meta.title),
        el('p', null, meta.description),
        el('p', null, [el('strong', null, 'Opbouw: '), meta.weeksSummary, ' · ', meta.language]),
        renderProgressBar(
          'Voortgang Niveau ' + lvl + ' (' + lStats.stars + '/' + lStats.maxStars + ' sterren)',
          lStats.completed,
          lStats.total
        )
      ])
    );

    if (lvl === 1) {
      // Niveau 1: 5-week basiscursus directly
      var weekCards = catalog.map(function (lesson) {
        var rec = store.getLessonProgress(lesson.id);
        return renderLessonCard(lesson, 'week-' + lesson.week + '/index.html', rec);
      });
      container.appendChild(
        el('section', { className: 'dc-section', 'aria-labelledby': 'n1-weeks-heading' }, [
          el('h2', { id: 'n1-weeks-heading' }, '5 Weken Basiscursus (elke week 90 min)'),
          el('div', { className: 'dc-grid dc-grid--2' }, weekCards)
        ])
      );
    } else {
      // Niveau 2..4: 5 Pillar Hub Cards + complete 25-lesson table
      var pillars = (DigComp.DIGCOMP_3_0 && DigComp.DIGCOMP_3_0.pillars) || [];
      var pillarCards = pillars.map(function (p) {
        var pKey = lvl + '-' + p.id;
        var pStats = stats.byPillar[pKey] || { total: 5, completed: 0, stars: 0, maxStars: 15 };
        return el(
          'article',
          {
            className: 'dc-card dc-card--pillar dc-card--interactive dc-pillar-' + p.id,
            'data-dc-pillar-card': String(p.id)
          },
          [
            el('div', { className: 'dc-lesson-meta' }, [
              el('span', { className: 'dc-badge dc-badge--pillar dc-pillar-' + p.id }, 'Pijler ' + p.id),
              el('span', { className: 'dc-badge' }, '5 weken · 5 × 90 min')
            ]),
            el('h3', null, p.titleNl),
            el('p', null, p.summaryNl || p.descriptorEn),
            el('p', null, [el('strong', null, 'Competenties: '), p.competences.join(', ')]),
            renderProgressBar(
              'Voortgang Pijler ' + p.id + ' (' + pStats.stars + '/' + pStats.maxStars + ' ★)',
              pStats.completed,
              pStats.total
            ),
            el('div', { style: { marginTop: '0.75rem' } }, [
              el(
                'a',
                {
                  className: 'dc-btn dc-btn--primary dc-btn--sm',
                  href: 'pijler-' + p.id + '/index.html'
                },
                'Open Pijler ' + p.id + ' →'
              )
            ])
          ]
        );
      });

      container.appendChild(
        el('section', { className: 'dc-section', 'aria-labelledby': 'pillars-heading' }, [
          el('h2', { id: 'pillars-heading' }, 'De 5 DigComp 3.0-pijlers op Niveau ' + lvl),
          el('div', { className: 'dc-grid dc-grid--3' }, pillarCards)
        ])
      );

      // Compact 25-lesson schedule table
      var rows = catalog.map(function (lesson) {
        var rec = store.getLessonProgress(lesson.id);
        return el('tr', null, [
          el('td', null, 'Pijler ' + lesson.pillar),
          el('td', null, 'Week ' + lesson.week),
          el('td', null, [
            el('a', { href: 'pijler-' + lesson.pillar + '/week-' + lesson.week + '/index.html' }, lesson.title)
          ]),
          el('td', null, lesson.competences.join(', ')),
          el('td', null, lesson.aiFocus),
          el('td', null, statusLabel(rec.status) + ' (' + renderStarsText(rec.stars) + ')')
        ]);
      });

      container.appendChild(
        el('section', { className: 'dc-section', 'aria-labelledby': 'schedule-heading' }, [
          el('h2', { id: 'schedule-heading' }, 'Volledig lesoverzicht Niveau ' + lvl + ' (25 lessen × 90 min)'),
          el('div', { className: 'dc-table-wrap' }, [
            el('table', { className: 'dc-table' }, [
              el('thead', null, [
                el('tr', null, [
                  el('th', { scope: 'col' }, 'Pijler'),
                  el('th', { scope: 'col' }, 'Week'),
                  el('th', { scope: 'col' }, 'Praktische HTML-Game / Les'),
                  el('th', { scope: 'col' }, 'Competenties'),
                  el('th', { scope: 'col' }, 'AI-focus'),
                  el('th', { scope: 'col' }, 'Voortgang')
                ])
              ]),
              el('tbody', null, rows)
            ])
          ])
        ])
      );
    }

    renderFooter(landmarks.footerEl, rootPath);
  }

  // =========================================================================
  // 3. PILLAR HUB (niveau-2..4/pijler-1..5/index.html)
  // =========================================================================
  function renderPillarHub(rootPath, level, pillar) {
    var lvl = Number(level) || 2;
    var pil = Number(pillar) || 1;
    var pillarMeta = DigComp.getPillar ? DigComp.getPillar(pil) : null;
    var pillarTitle = pillarMeta ? pillarMeta.titleNl : 'Pijler ' + pil;

    var landmarks = ensureLandmarks();
    renderHeader(landmarks.headerEl, rootPath, 'n' + lvl);
    var container = el('div', { className: 'dc-container' });
    landmarks.mainEl.appendChild(container);

    renderBreadcrumb(container, [
      { label: 'Home', href: resolvePath(rootPath, 'index.html') },
      { label: 'Niveau ' + lvl, href: '../index.html' },
      { label: 'Pijler ' + pil + ': ' + pillarTitle }
    ]);
    renderA11yToolbar(container);
    renderMemoryWarningIfNeeded(container);

    var store = DigComp.Store;
    var stats = store.getOverallStats();
    var pStats = stats.byPillar[lvl + '-' + pil] || { total: 5, completed: 0, stars: 0, maxStars: 15 };
    var lessons = (DigComp.CATALOG || []).filter(function (l) {
      return l.level === lvl && l.pillar === pil;
    });

    var compBadges = (pillarMeta ? pillarMeta.competences : []).map(function (cid) {
      var c = DigComp.getCompetence ? DigComp.getCompetence(cid) : null;
      return el('span', { className: 'dc-badge' }, cid + (c ? ' ' + c.titleNl : ''));
    });

    container.appendChild(
      el('section', { className: 'dc-hero dc-pillar-' + pil }, [
        el('div', { className: 'dc-lesson-meta' }, [
          el('span', { className: 'dc-badge dc-badge--level dc-level-' + lvl }, 'MBO Niveau ' + lvl),
          el('span', { className: 'dc-badge dc-badge--pillar dc-pillar-' + pil }, 'Pijler ' + pil + ' · 5 weken × 90 min')
        ]),
        el('h1', null, 'Pijler ' + pil + ': ' + pillarTitle),
        el('p', null, pillarMeta ? pillarMeta.summaryNl || pillarMeta.descriptorEn : ''),
        el('div', { className: 'dc-lesson-meta' }, compBadges),
        renderProgressBar(
          'Pijlervoortgang (' + pStats.stars + '/' + pStats.maxStars + ' sterren)',
          pStats.completed,
          pStats.total
        )
      ])
    );

    var weekCards = lessons.map(function (lesson) {
      var rec = store.getLessonProgress(lesson.id);
      return renderLessonCard(lesson, 'week-' + lesson.week + '/index.html', rec);
    });

    container.appendChild(
      el('section', { className: 'dc-section', 'aria-labelledby': 'pillar-weeks-heading' }, [
        el('h2', { id: 'pillar-weeks-heading' }, '5 Weken lessen & praktische HTML-games (Week 1–4 + Week 5 Capstone)'),
        el('div', { className: 'dc-grid dc-grid--2' }, weekCards)
      ])
    );

    // Pillar prev/next nav
    var navChildren = [
      el('a', { className: 'dc-btn dc-btn--secondary', href: '../index.html' }, '← Terug naar Niveau ' + lvl)
    ];
    if (pil > 1) {
      navChildren.push(
        el('a', { className: 'dc-btn dc-btn--ghost', href: '../pijler-' + (pil - 1) + '/index.html' }, '← Vorige pijler (Pijler ' + (pil - 1) + ')')
      );
    }
    if (pil < 5) {
      navChildren.push(
        el('a', { className: 'dc-btn dc-btn--primary', href: '../pijler-' + (pil + 1) + '/index.html' }, 'Volgende pijler (Pijler ' + (pil + 1) + ') →')
      );
    }
    container.appendChild(
      el('nav', { className: 'dc-week-nav', 'aria-label': 'Pijlernavigatie' }, navChildren)
    );

    renderFooter(landmarks.footerEl, rootPath);
  }

  // =========================================================================
  // 4. TEACHER HUB (docenten/index.html)
  // =========================================================================
  function renderTeacherHub(rootPath) {
    var landmarks = ensureLandmarks();
    renderHeader(landmarks.headerEl, rootPath, 'teacher');
    var container = el('div', { className: 'dc-container' });
    landmarks.mainEl.appendChild(container);

    renderBreadcrumb(container, [
      { label: 'Home', href: resolvePath(rootPath, 'index.html') },
      { label: 'Docentenhandleiding & Raamwerk' }
    ]);
    renderA11yToolbar(container);

    var fw = DigComp.DIGCOMP_3_0;
    var stats = fw.stats;

    container.appendChild(
      el('section', { className: 'dc-hero' }, [
        el('div', { className: 'dc-lesson-meta' }, [
          el('span', { className: 'dc-badge dc-badge--level' }, 'Docentenportaal MBO 1–4'),
          el('span', { className: 'dc-badge dc-badge--ai-explicit' }, 'DigComp 3.0 (2025) + Errata 27 jan 2026'),
          el('span', { className: 'dc-badge' }, 'K0022 · K0023 · Burgerschap')
        ]),
        el('h1', null, 'Docentenhandleiding — DigComp 3.0 MBO Lessenserie'),
        el(
          'p',
          null,
          'Alle 80 lessen van 90 minuten (120 lesuren totaal) draaien volledig lokaal en offline zonder accounts of externe servers. Gebruik op elke lespagina de knop "Docentmodus" met code "docent" om het tijdschema, differentiatie, oplossingsmodel en de formatieve rubric te openen.'
        )
      ])
    );

    // 90-minute model
    container.appendChild(
      el('section', { className: 'dc-section dc-card', 'aria-labelledby': 'model90-heading' }, [
        el('h2', { id: 'model90-heading' }, '1. Het 90-minuten MBO-blokuurmodel'),
        el('div', { className: 'dc-grid dc-grid--4' }, [
          el('div', { className: 'dc-card' }, [
            el('span', { className: 'dc-badge' }, 'Fase 1 · 10–15 min'),
            el('h3', null, 'Beroepshaakje & Activering'),
            el('p', null, 'Herkenbare werkvloersituatie, 2 startvragen en concrete leerdoelen gekoppeld aan officiële DigComp 3.0-leeruitkomsten.')
          ]),
          el('div', { className: 'dc-card' }, [
            el('span', { className: 'dc-badge' }, 'Fase 2 · 15 min'),
            el('h3', null, 'Kerninstructie + Spiekkaart'),
            el('p', null, 'Korte klassikale uitleg of voordoen op het digibord met een uitklapbare Spiekkaart die studenten tijdens het spelen kunnen raadplegen.')
          ]),
          el('div', { className: 'dc-card' }, [
            el('span', { className: 'dc-badge dc-badge--ai-explicit' }, 'Fase 3 · 45–50 min'),
            el('h3', null, 'Praktische HTML-Game (3 Rondes)'),
            el('p', null, 'Geen meerkeuzequiz, maar echte acties: Ronde 1 (Warming-up), Ronde 2 (Kernmissie — vereist voor voltooiing) en Ronde 3 (Verdieping/Bonus).')
          ]),
          el('div', { className: 'dc-card' }, [
            el('span', { className: 'dc-badge' }, 'Fase 4 · 10–15 min'),
            el('h3', null, 'Nabespreking & Lesbewijs'),
            el('p', null, '3-punts beroepsreflectie, klassikale nabespreking en printbaar Lesbewijs met deterministische verificatiecode (DC3-N#P#W#-XXXX).')
          ])
        ])
      ])
    );

    // NLQF 1-4 <-> DigComp 3.0 Matrix
    container.appendChild(
      el('section', { className: 'dc-section', 'aria-labelledby': 'matrix-heading' }, [
        el('h2', { id: 'matrix-heading' }, '2. NLQF 1–4 ↔ DigComp 3.0 & MBO-Keuzedelen Matrix'),
        el('div', { className: 'dc-table-wrap' }, [
          el('table', { className: 'dc-table' }, [
            el('thead', null, [
              el('tr', null, [
                el('th', { scope: 'col' }, 'MBO-niveau (NLQF)'),
                el('th', { scope: 'col' }, 'Omvang'),
                el('th', { scope: 'col' }, 'DigComp 3.0-niveau'),
                el('th', { scope: 'col' }, 'Taal & Ondersteuning'),
                el('th', { scope: 'col' }, 'MBO-koppeling')
              ])
            ]),
            el('tbody', null, [
              el('tr', null, [
                el('td', null, 'Niveau 1 (Entree / NLQF 1)'),
                el('td', null, '5 weken basiscursus (5 × 90 min)'),
                el('td', null, 'Basic 1 → Basic 2 (A1–A2)'),
                el('td', null, '1F / A2, visuele hulp, optionele nl-NL voorleesfunctie, 3 hints'),
                el('td', null, 'Loopbaan & Burgerschap, oriëntatie K0022')
              ]),
              el('tr', null, [
                el('td', null, 'Niveau 2 (Basisberoeps / NLQF 2)'),
                el('td', null, '5 pijlers × 5 weken (25 × 90 min)'),
                el('td', null, 'Basic 2 → Intermediate 3 (A2–B1)'),
                el('td', null, '2F / B1, checklists en standaardprocedures, 2 hints'),
                el('td', null, 'Keuzedeel K0022 (Digitale vaardigheden basis) + Burgerschap')
              ]),
              el('tr', null, [
                el('td', null, 'Niveau 3 (Vakopleiding / NLQF 3)'),
                el('td', null, '5 pijlers × 5 weken (25 × 90 min)'),
                el('td', null, 'Intermediate 4 → Advanced 5 (B1–B2)'),
                el('td', null, '2F+ / B1–B2, uitzonderingen, dilemma’s en collega-instructie'),
                el('td', null, 'K0022/K0023 overgang + vakspecifieke beroepstaken')
              ]),
              el('tr', null, [
                el('td', null, 'Niveau 4 (Middenkader / NLQF 4)'),
                el('td', null, '5 pijlers × 5 weken (25 × 90 min)'),
                el('td', null, 'Advanced 5 → 6 + Highly advanced 7 (B2–C1)'),
                el('td', null, '3F / B2 (+ authentieke Engelstalige bronnen), audit & beleid'),
                el('td', null, 'Keuzedeel K0023 (Digitale vaardigheden gevorderd) + EU AI Act/AVG')
              ])
            ])
          ])
        ])
      ])
    );

    // DigComp 3.0 Official Pillars, 21 Competences & Errata
    var pillarRows = (fw.pillars || []).map(function (p) {
      var compLabels = p.competences.map(function (cid) {
        var c = fw.competences[cid];
        return cid + ' ' + (c ? c.titleNl : '');
      });
      return el('tr', null, [
        el('td', null, 'Pijler ' + p.id),
        el('td', null, p.titleNl),
        el('td', null, p.titleEn),
        el('td', null, compLabels.join(' · '))
      ]);
    });

    container.appendChild(
      el('section', { className: 'dc-section', 'aria-labelledby': 'digcomp-heading' }, [
        el('h2', { id: 'digcomp-heading' }, '3. DigComp 3.0 (Vijfde Editie 2025) & Officiële JRC Errata'),
        el(
          'p',
          null,
          'Dit curriculum volgt exact de officiële DigComp 3.0-taxonomie: ' +
            stats.pillars +
            ' pijlers, ' +
            stats.competences +
            ' competenties, ' +
            stats.competenceStatements +
            ' competentieverklaringen (waarvan ' +
            stats.aiExplicitCS +
            ' AI-expliciet) en ' +
            stats.learningOutcomes +
            ' post-errata leeruitkomsten (waarvan ' +
            stats.aiExplicitLO +
            ' AI-expliciet en ' +
            stats.aiImplicitLO +
            ' AI-impliciet). AI-competentie is transversaal verweven door alle 5 pijlers en géén aparte 6e pijler.'
        ),
        el('div', { className: 'dc-table-wrap' }, [
          el('table', { className: 'dc-table' }, [
            el('thead', null, [
              el('tr', null, [
                el('th', { scope: 'col' }, 'Nr.'),
                el('th', { scope: 'col' }, 'Officiële Nederlandse naam (DigComp 3.0)'),
                el('th', { scope: 'col' }, 'Engelse bronnaam (JRC)'),
                el('th', { scope: 'col' }, 'Competenties')
              ])
            ]),
            el('tbody', null, pillarRows)
          ])
        ]),
        el('div', { className: 'dc-alert dc-alert--info', style: { marginTop: '1rem' } }, [
          el('strong', null, 'Verwerkte officiële JRC-errata (stand 27 januari 2026): '),
          'Dubbele LO2.5.09 verwijderd (totaal 522 leeruitkomsten; LO2.5.10–21 verschoven naar LO2.5.09–20), 49 AI-expliciete competentieverklaringen gecorrigeerd, en exacte tekstcorrecties toegepast op LO2.5.14 ("respectful"), LO2.6.27 ("digital identity management and protection"), LO4.3.18 & LO4.3.22 ("deceptive design"), LO5.2.12 ("assistive technologies") en LO5.4.13 ("problem-solving capabilities").'
        ])
      ])
    );

    // 16 Interactive Game Engines
    var engineRows = ENGINE_DESCRIPTIONS.map(function (eng) {
      return el('tr', null, [
        el('td', null, eng.id.toUpperCase()),
        el('td', null, eng.name),
        el('td', null, eng.desc)
      ]);
    });

    container.appendChild(
      el('section', { className: 'dc-section', 'aria-labelledby': 'engines-heading' }, [
        el('h2', { id: 'engines-heading' }, '4. Overzicht van de 16 praktische HTML-game-engines + Capstones'),
        el('div', { className: 'dc-table-wrap' }, [
          el('table', { className: 'dc-table' }, [
            el('thead', null, [
              el('tr', null, [
                el('th', { scope: 'col' }, 'Code'),
                el('th', { scope: 'col' }, 'Game-engine'),
                el('th', { scope: 'col' }, 'Praktische studentacties (anti-quiz)')
              ])
            ]),
            el('tbody', null, engineRows)
          ])
        ])
      ])
    );

    // AVG & Classroom Operations
    container.appendChild(
      el('section', { className: 'dc-section dc-card', 'aria-labelledby': 'avg-heading' }, [
        el('h2', { id: 'avg-heading' }, '5. Gebruik in het klaslokaal, AVG & Gedeelde pc’s'),
        el('ul', null, [
          el('li', null, 'Offline & ZIP-proof: open index.html direct vanaf een netwerkschijf, USB-stick of LMS-ZIP (file://) of via GitHub Pages (/Digcomp3.0/).'),
          el('li', null, 'Geen accounts, geen trackers, geen externe CDN’s: alle voortgang staat uitsluitend lokaal in localStorage (digcomp3_mbo_v1_state).'),
          el('li', null, 'Gedeelde pc’s: laat studenten aan het eind van de les hun Lesbewijs printen/opslaan als PDF of een JSON-back-up downloaden en daarna klikken op "Wis voortgang (gedeelde pc)".'),
          el('li', null, 'Docentmodus: klik in elke les rechtsboven op "Docentmodus" en voer code "docent" in voor de volledige lesvoorbereiding, sleutel en rubric.')
        ])
      ])
    );

    renderFooter(landmarks.footerEl, rootPath);
  }

  function init() {
    if (typeof document === 'undefined' || !document.body) return;
    if (DigComp.A11y && typeof DigComp.A11y.init === 'function') {
      DigComp.A11y.init();
    }
    var pageType = document.body.getAttribute('data-dc-page') || 'portal';
    var rootPath = document.body.getAttribute('data-dc-root') || './';
    if (pageType === 'portal') {
      renderPortal(rootPath);
    } else if (pageType === 'level-hub') {
      renderLevelHub(rootPath, document.body.getAttribute('data-dc-level'));
    } else if (pageType === 'pillar-hub') {
      renderPillarHub(
        rootPath,
        document.body.getAttribute('data-dc-level'),
        document.body.getAttribute('data-dc-pillar')
      );
    } else if (pageType === 'teacher-hub') {
      renderTeacherHub(rootPath);
    }
  }

  DigComp.Portal = {
    init: init,
    LEVEL_META: LEVEL_META,
    ENGINE_DESCRIPTIONS: ENGINE_DESCRIPTIONS
  };

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', init);
    } else {
      init();
    }
  }
})(typeof window !== 'undefined' ? window : globalThis);
