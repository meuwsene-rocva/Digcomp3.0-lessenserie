/**
 * Engine M03: Bestands- & Cloud-Explorer (DigComp 3.0 — 1.3)
 * Interactieve bestandsbeheerder: nieuwe mappen aanmaken, bestanden hernoemen met validatie van ongeldige
 * tekens (/\:*?"<>|), en bestanden verplaatsen via Pointer + Click-to-Place + Toetsenbord (createTransferController).
 */
(function (global) {
  'use strict';

  var DigComp = (global.DigComp = global.DigComp || {});
  var ILLEGAL_CHARS_RE = /[\/\\:*?"<>|]/;

  function factory(containerEl, stageConfig, api) {
    var cfg = stageConfig || {};
    var initialFolders = Array.isArray(cfg.folders) ? cfg.folders : [];
    var initialFiles = Array.isArray(cfg.files) ? cfg.files : [];
    var requiredNewFolders = Array.isArray(cfg.requiredNewFolders) ? cfg.requiredNewFolders : [];

    var state = {
      folders: initialFolders.map(function (f) { return Object.assign({}, f); }),
      files: initialFiles.map(function (f) { return Object.assign({}, f, { folderId: f.initialFolder || 'inbox' }); }),
      renameDrafts: {},
      mistakes: 0,
      completed: false
    };

    var transferCtrl = null;

    function snapshot() {
      return {
        folders: state.folders.map(function (f) { return Object.assign({}, f); }),
        files: state.files.map(function (f) { return Object.assign({}, f); })
      };
    }

    function restore(snap) {
      state.folders = snap.folders.map(function (f) { return Object.assign({}, f); });
      state.files = snap.files.map(function (f) { return Object.assign({}, f); });
      render();
    }

    function computeProgress() {
      var total = state.files.length + requiredNewFolders.length;
      var done = 0;
      state.files.forEach(function (f) {
        var folderOk = !f.targetFolder || f.folderId === f.targetFolder;
        var nameOk = !f.renamePattern || new RegExp(f.renamePattern, 'i').test(f.name);
        if (folderOk && nameOk && !ILLEGAL_CHARS_RE.test(f.name)) done += 1;
      });
      requiredNewFolders.forEach(function (reqName) {
        var found = state.folders.some(function (fl) {
          return fl.name.toLowerCase() === reqName.toLowerCase();
        });
        if (found) done += 1;
      });
      return { done: done, total: Math.max(1, total) };
    }

    function destroyTransfer() {
      if (transferCtrl && typeof transferCtrl.destroy === 'function') {
        transferCtrl.destroy();
      }
      transferCtrl = null;
    }

    function render() {
      destroyTransfer();
      DigComp.clearNode(containerEl);

      var prog = computeProgress();
      api.setProgress(prog.done, prog.total);

      transferCtrl = api.createTransferController({
        onPlace: function (fileId, folderId) {
          var fileObj = state.files.find(function (f) { return f.id === fileId; });
          if (!fileObj) return false;
          if (fileObj.folderId === folderId) return false;
          var prev = snapshot();
          api.pushUndo(function () { restore(prev); });
          fileObj.folderId = folderId;
          var folderObj = state.folders.find(function (fl) { return fl.id === folderId; });
          api.setFeedback('info', 'Bestand "' + fileObj.name + '" verplaatst naar map "' + (folderObj ? folderObj.name : folderId) + '".');
          render();
          return true;
        }
      });

      var root = api.el('div', { className: 'dc-eng', 'data-dc-engine-widget': 'm03' });

      root.appendChild(
        api.el('div', { className: 'dc-eng__brief' }, [
          api.el('strong', null, (cfg.missionTitle || 'Bestandsbeheer') + ': '),
          cfg.instruction || 'Sleep bestanden (of klik op een bestand en daarna op een map) naar de juiste map en verbeter ongeldige bestandsnamen.'
        ])
      );

      // Folder creation bar
      var newFolderInput = api.el('input', {
        type: 'text',
        className: 'dc-input',
        placeholder: cfg.newFolderPlaceholder || 'Nieuwe mapnaam (bijv. 2026_Facturen)...',
        'aria-label': 'Naam voor nieuwe map',
        'data-dc-m03-input': 'new-folder'
      });

      var folderForm = api.el(
        'form',
        {
          className: 'dc-eng__toolbar',
          onSubmit: function (ev) {
            ev.preventDefault();
            var rawName = newFolderInput.value.trim();
            if (!rawName) {
              api.setFeedback('warning', 'Vul eerst een geldige mapnaam in.');
              return;
            }
            if (ILLEGAL_CHARS_RE.test(rawName)) {
              state.mistakes += 1;
              api.recordMistake('Ongeldige mapnaam "' + rawName + '": tekens / \\ : * ? " < > | zijn niet toegestaan in bestands- of mapnamen.');
              return;
            }
            var exists = state.folders.some(function (fl) {
              return fl.name.toLowerCase() === rawName.toLowerCase();
            });
            if (exists) {
              api.setFeedback('warning', 'Map "' + rawName + '" bestaat al.');
              return;
            }
            var prev = snapshot();
            api.pushUndo(function () { restore(prev); });
            var id = rawName.toLowerCase().replace(/[^a-z0-9]+/g, '-');
            state.folders.push({ id: id, name: rawName, hint: 'Zelf aangemaakte map' });
            api.setFeedback('success', 'Map "' + rawName + '" aangemaakt!');
            render();
          }
        },
        [
          newFolderInput,
          api.el('button', { type: 'submit', className: 'dc-btn dc-btn--secondary dc-btn--sm', 'data-dc-m03-action': 'create-folder' }, '+ Nieuwe map')
        ]
      );
      root.appendChild(folderForm);

      // Left: Folder Dropzones
      var foldersPanel = api.el('div', { className: 'dc-eng__panel' }, [
        api.el('h3', { className: 'dc-eng__panel-title' }, 'Mappenstructuur (doelzones)')
      ]);
      var folderList = api.el('div', { className: 'dc-m03__folder-list' });

      state.folders.forEach(function (folder) {
        var inFolder = state.files.filter(function (f) { return f.folderId === folder.id; });
        var chips = inFolder.map(function (f) {
          return api.el('span', { className: 'dc-m03__file-chip' }, [
            '📄 ' + f.name,
            api.el(
              'button',
              {
                type: 'button',
                className: 'dc-btn dc-btn--ghost dc-btn--sm',
                'aria-label': 'Zet ' + f.name + ' terug in inbox',
                onClick: function (ev) {
                  ev.stopPropagation();
                  var prev = snapshot();
                  api.pushUndo(function () { restore(prev); });
                  f.folderId = 'inbox';
                  render();
                }
              },
              '×'
            )
          ]);
        });

        var zoneEl = api.el(
          'div',
          {
            className: 'dc-dropzone dc-m03__folder',
            'data-dc-m03-folder': folder.id
          },
          [
            api.el('div', { style: { fontWeight: '700' } }, '📁 ' + folder.name + ' (' + inFolder.length + ')'),
            folder.hint ? api.el('div', { className: 'dc-eng__meta' }, folder.hint) : null,
            api.el('div', null, chips)
          ]
        );
        transferCtrl.registerZone(zoneEl, folder.id, 'Map ' + folder.name);
        folderList.appendChild(zoneEl);
      });
      foldersPanel.appendChild(folderList);

      // Right: Files to sort & rename
      var filesPanel = api.el('div', { className: 'dc-eng__panel' }, [
        api.el('h3', { className: 'dc-eng__panel-title' }, 'Bestanden in Postvak / Werkmap')
      ]);

      var inboxFiles = state.files.filter(function (f) { return f.folderId === 'inbox'; });
      var allFileList = api.el('div', { className: 'dc-eng__list' });

      if (inboxFiles.length === 0) {
        allFileList.appendChild(
          api.el('div', { className: 'dc-alert dc-alert--success' }, 'Alle bestanden zijn in mappen geplaatst! Controleer eventueel nog de bestandsnamen hieronder en klik op Controleer indeling.')
        );
      }

      state.files.forEach(function (fileObj) {
        var hasIllegal = ILLEGAL_CHARS_RE.test(fileObj.name);
        var needsRename = Boolean(fileObj.needsRename);
        var cardEl = api.el(
          'div',
          {
            className: 'dc-eng__item-card' + (fileObj.folderId === 'inbox' ? ' dc-selectable' : ' dc-eng__item-card--ok'),
            'data-dc-m03-file': fileObj.id
          },
          [
            api.el('div', { className: 'dc-eng__meta' }, [
              api.el('strong', null, '📄 ' + fileObj.name),
              api.el('span', { className: 'dc-eng__pill' }, fileObj.folderId === 'inbox' ? 'In Postvak' : 'In map: ' + fileObj.folderId),
              hasIllegal ? api.el('span', { className: 'dc-eng__pill dc-eng__pill--danger' }, 'Ongeldig teken!') : null
            ]),
            fileObj.description ? api.el('p', { style: { margin: '0', fontSize: '0.86rem' } }, fileObj.description) : null
          ]
        );

        if (needsRename || hasIllegal || cfg.allowRenameAll) {
          var draftVal = state.renameDrafts[fileObj.id] !== undefined ? state.renameDrafts[fileObj.id] : fileObj.name;
          var renameInput = api.el('input', {
            type: 'text',
            className: 'dc-input',
            value: draftVal,
            'aria-label': 'Nieuwe bestandsnaam voor ' + fileObj.name,
            'data-dc-m03-rename-input': fileObj.id,
            onClick: function (ev) { ev.stopPropagation(); },
            onInput: function (ev) { state.renameDrafts[fileObj.id] = ev.target.value; }
          });
          var renameBtn = api.el(
            'button',
            {
              type: 'button',
              className: 'dc-btn dc-btn--secondary dc-btn--sm',
              'data-dc-m03-rename-btn': fileObj.id,
              onClick: function (ev) {
                ev.stopPropagation();
                var candidate = renameInput.value.trim();
                if (!candidate) {
                  state.mistakes += 1;
                  api.recordMistake('Een bestandsnaam mag niet leeg zijn.');
                  return;
                }
                if (ILLEGAL_CHARS_RE.test(candidate)) {
                  state.mistakes += 1;
                  api.recordMistake('Ongeldige bestandsnaam "' + candidate + '": verwijder verboden tekens (/ \\ : * ? " < > |).');
                  return;
                }
                var prev = snapshot();
                api.pushUndo(function () { restore(prev); });
                fileObj.name = candidate;
                delete state.renameDrafts[fileObj.id];
                api.setFeedback('success', 'Bestand hernoemd naar "' + candidate + '".');
                render();
              }
            },
            'Hernoem'
          );
          cardEl.appendChild(
            api.el('div', { className: 'dc-m01__search-row', style: { marginTop: '0.25rem' } }, [renameInput, renameBtn])
          );
        }

        // Quick accessible move dropdown as companion to drag/click-to-place
        var moveSelect = api.el(
          'select',
          {
            className: 'dc-select',
            'aria-label': 'Verplaats ' + fileObj.name + ' naar map',
            onClick: function (ev) { ev.stopPropagation(); },
            onChange: function (ev) {
              var dest = ev.target.value;
              if (!dest) return;
              var prev = snapshot();
              api.pushUndo(function () { restore(prev); });
              fileObj.folderId = dest;
              render();
            }
          },
          [api.el('option', { value: 'inbox' }, 'Postvak (niet gesorteerd)')].concat(
            state.folders.map(function (fl) {
              var attrs = { value: fl.id };
              if (fileObj.folderId === fl.id) attrs.selected = true;
              return api.el('option', attrs, '📁 ' + fl.name);
            })
          )
        );
        cardEl.appendChild(moveSelect);

        if (fileObj.folderId === 'inbox') {
          transferCtrl.registerItem(cardEl, fileObj.id, 'Bestand ' + fileObj.name);
        }
        allFileList.appendChild(cardEl);
      });

      filesPanel.appendChild(allFileList);

      root.appendChild(api.el('div', { className: 'dc-eng__split' }, [foldersPanel, filesPanel]));

      // Verify button
      var checkBtn = api.el(
        'button',
        {
          type: 'button',
          className: 'dc-btn dc-btn--primary',
          'data-dc-action': 'submit-stage',
          onClick: function () {
            for (var r = 0; r < requiredNewFolders.length; r += 1) {
              var reqF = requiredNewFolders[r];
              var hasF = state.folders.some(function (fl) {
                return fl.name.toLowerCase() === reqF.toLowerCase();
              });
              if (!hasF) {
                state.mistakes += 1;
                api.recordMistake('Maak eerst de gevraagde nieuwe map "' + reqF + '" aan via het invoerveld bovenaan.');
                return;
              }
            }
            for (var i = 0; i < state.files.length; i += 1) {
              var f = state.files[i];
              if (ILLEGAL_CHARS_RE.test(f.name)) {
                state.mistakes += 1;
                api.recordMistake('Bestand "' + f.name + '" bevat nog een verboden teken (/ \\ : * ? " < > |). Hernoem het bestand eerst.');
                return;
              }
              if (f.renamePattern && !new RegExp(f.renamePattern, 'i').test(f.name)) {
                state.mistakes += 1;
                api.recordMistake(f.renameHint || 'Bestandsnaam "' + f.name + '" voldoet nog niet aan de naamgevingsafspraak.');
                return;
              }
              if (f.targetFolder) {
                var targetLower = f.targetFolder.toLowerCase();
                var curFolderObj = state.folders.find(function (fl) { return fl.id === f.folderId; });
                var matchesTarget =
                  f.folderId.toLowerCase() === targetLower ||
                  (curFolderObj && curFolderObj.name.toLowerCase() === targetLower);
                if (!matchesTarget) {
                  state.mistakes += 1;
                  api.recordMistake('Bestand "' + f.name + '" staat nog niet in de juiste map (' + (f.targetFolderHint || 'controleer de mappenstructuur') + ').');
                  return;
                }
              }
            }
            state.completed = true;
            var score = Math.max(60, 100 - state.mistakes * 10);
            api.completeStage({
              score: score,
              maxScore: 100,
              mistakes: state.mistakes,
              summary: cfg.successSummary || 'Alle mappen en bestanden zijn logisch geordend en foutloos benoemd!'
            });
          }
        },
        'Controleer mappenstructuur & bestandsnamen'
      );

      root.appendChild(api.el('div', { className: 'dc-eng__actions' }, [checkBtn]));
      containerEl.appendChild(root);
    }

    render();

    return {
      destroy: destroyTransfer,
      reset: function () {
        state.folders = initialFolders.map(function (f) { return Object.assign({}, f); });
        state.files = initialFiles.map(function (f) { return Object.assign({}, f, { folderId: f.initialFolder || 'inbox' }); });
        state.renameDrafts = {};
        state.mistakes = 0;
        state.completed = false;
        render();
      },
      getState: function () {
        return {
          folders: state.folders.map(function (f) { return f.name; }),
          files: state.files.map(function (f) { return { id: f.id, name: f.name, folderId: f.folderId }; }),
          completed: state.completed
        };
      }
    };
  }

  DigComp.Engines.register('m03', factory);
})(typeof window !== 'undefined' ? window : globalThis);
