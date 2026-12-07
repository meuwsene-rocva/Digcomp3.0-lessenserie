/**
 * Engine M05: Werkplek-Communicator & Chatbot Coach (DigComp 3.0 — 2.1 & 2.5 Digitaal gedrag)
 * Interactieve communicatiesimulator: kies kanaal (balie/telefoon/chat/e-mail/videocall), wijs ontvangers toe
 * aan Aan/CC/BCC (AVG-proof!), vervang onprofessionele of escalerende formuleringen in het conceptbericht,
 * en verbeter optioneel een AI-chatbotprompt met live kwaliteitsmeter.
 */
(function (global) {
  'use strict';

  var DigComp = (global.DigComp = global.DigComp || {});

  function factory(containerEl, stageConfig, api) {
    var cfg = stageConfig || {};
    var channels = cfg.channels || [
      { id: 'inperson', label: 'Persoonlijk / Balie' },
      { id: 'phone', label: 'Telefoon' },
      { id: 'chat', label: 'Teamchat' },
      { id: 'email', label: 'Zakelijke e-mail' },
      { id: 'video', label: 'Videogesprek' }
    ];
    var recipients = Array.isArray(cfg.recipients) ? cfg.recipients : [];
    var slots = Array.isArray(cfg.messageSlots) ? cfg.messageSlots : [];

    var state = {
      channel: cfg.initialChannel || '',
      recipientRoles: {}, // recipientId -> 'none' | 'to' | 'cc' | 'bcc'
      subject: cfg.initialSubject || '',
      slotChoices: {}, // slotId -> optionId
      customNote: cfg.initialCustomNote || '',
      mistakes: 0,
      completed: false
    };

    recipients.forEach(function (r) {
      state.recipientRoles[r.id] = r.initialRole || 'none';
    });
    slots.forEach(function (s) {
      state.slotChoices[s.id] = s.initialOptionId || (s.options && s.options[0] ? s.options[0].id : '');
    });

    function snapshot() {
      return JSON.parse(JSON.stringify(state));
    }

    function restore(snap) {
      Object.assign(state, snap);
      render();
    }

    function computeScoreParts() {
      var total = 0;
      var done = 0;
      if (cfg.correctChannel) {
        total += 1;
        if (state.channel === cfg.correctChannel) done += 1;
      }
      recipients.forEach(function (r) {
        total += 1;
        if (state.recipientRoles[r.id] === r.expectedRole) done += 1;
      });
      slots.forEach(function (s) {
        total += 1;
        if (state.slotChoices[s.id] === s.correctOptionId) done += 1;
      });
      if (cfg.requireSubjectKeywords && cfg.requireSubjectKeywords.length > 0) {
        total += 1;
        var subjLower = state.subject.toLowerCase();
        var hit = cfg.requireSubjectKeywords.some(function (kw) {
          return subjLower.indexOf(kw.toLowerCase()) !== -1;
        });
        if (hit && state.subject.trim().length >= 5) done += 1;
      }
      return { done: done, total: Math.max(1, total) };
    }

    function render() {
      DigComp.clearNode(containerEl);
      var prog = computeScoreParts();
      api.setProgress(prog.done, prog.total);
      var pct = Math.round((prog.done / prog.total) * 100);

      var root = api.el('div', { className: 'dc-eng', 'data-dc-engine-widget': 'm05' });

      root.appendChild(
        api.el('div', { className: 'dc-eng__brief' }, [
          api.el('strong', null, (cfg.missionTitle || 'Communicatie-opdracht') + ': '),
          cfg.instruction || 'Kies het juiste kanaal, zet ontvangers op de goede plek (Aan/CC/BCC) en verbeter de toon en duidelijkheid van je bericht.'
        ])
      );

      // Left: Incoming situation & Channel + Recipients
      var leftPanel = api.el('div', { className: 'dc-eng__panel' }, [
        api.el('h3', { className: 'dc-eng__panel-title' }, '1. Situatie, kanaal & ontvangers'),
        cfg.incomingMessage
          ? api.el('div', { className: 'dc-alert dc-alert--info' }, [
              api.el('strong', null, (cfg.incomingFrom || 'Binnengekomen situatie') + ': '),
              cfg.incomingMessage
            ])
          : null
      ]);

      // Channel selector buttons
      if (cfg.correctChannel) {
        var chRow = api.el('div', { className: 'dc-eng__meta', role: 'group', 'aria-label': 'Kies communicatiekanaal' });
        channels.forEach(function (ch) {
          var active = state.channel === ch.id;
          chRow.appendChild(
            api.el(
              'button',
              {
                type: 'button',
                className: 'dc-btn dc-btn--sm ' + (active ? 'dc-btn--primary' : 'dc-btn--secondary'),
                'aria-pressed': active ? 'true' : 'false',
                'data-dc-m05-channel': ch.id,
                onClick: function () {
                  var prev = snapshot();
                  api.pushUndo(function () { restore(prev); });
                  state.channel = ch.id;
                  api.setFeedback('info', 'Kanaal gekozen: ' + ch.label + '.');
                  render();
                }
              },
              ch.label
            )
          );
        });
        leftPanel.appendChild(api.el('div', null, [api.el('strong', null, 'Kies kanaal:'), chRow]));
      }

      // Recipients Aan/CC/BCC
      if (recipients.length > 0) {
        var recList = api.el('div', { className: 'dc-eng__list' });
        recList.appendChild(api.el('strong', null, 'Ontvangers toewijzen (Aan / CC / BCC / Niet):'));
        recipients.forEach(function (r) {
          var sel = api.el(
            'select',
            {
              className: 'dc-select',
              'aria-label': 'Veld voor ' + r.name,
              'data-dc-m05-recipient': r.id,
              onChange: function (ev) {
                var prev = snapshot();
                api.pushUndo(function () { restore(prev); });
                state.recipientRoles[r.id] = ev.target.value;
                render();
              }
            },
            [
              { v: 'none', l: 'Niet toevoegen' },
              { v: 'to', l: 'Aan (directe ontvanger)' },
              { v: 'cc', l: 'CC (ter info, zichtbaar)' },
              { v: 'bcc', l: 'BCC (verborgen / AVG-veilig)' }
            ].map(function (opt) {
              var a = { value: opt.v };
              if (state.recipientRoles[r.id] === opt.v) a.selected = true;
              return api.el('option', a, opt.l);
            })
          );

          recList.appendChild(
            api.el('div', { className: 'dc-eng__toggle-row' }, [
              api.el('div', null, [
                api.el('strong', null, r.name),
                r.roleHint ? api.el('div', { className: 'dc-eng__meta' }, r.roleHint) : null
              ]),
              sel
            ])
          );
        });
        leftPanel.appendChild(recList);
      }

      // Right: Live Composer + Tone / Prompt Builder
      var rightPanel = api.el('div', { className: 'dc-eng__panel' }, [
        api.el('h3', { className: 'dc-eng__panel-title' }, [
          cfg.composerTitle || '2. Bericht / Prompt opstellen',
          api.el('span', { className: 'dc-eng__pill ' + (pct === 100 ? 'dc-eng__pill--ok' : 'dc-eng__pill--warn') }, 'Kwaliteit: ' + pct + '%')
        ])
      ]);

      // Meter bar
      rightPanel.appendChild(
        api.el('div', { className: 'dc-meter' }, [
          api.el('div', { className: 'dc-meter__bar' }, [
            api.el('div', { className: 'dc-meter__fill', style: { width: pct + '%' } })
          ])
        ])
      );

      if (cfg.showSubject !== false) {
        var subjInput = api.el('input', {
          type: 'text',
          className: 'dc-input',
          value: state.subject,
          placeholder: cfg.subjectPlaceholder || 'Typ een heldere onderwerpregel...',
          'aria-label': 'Onderwerpregel van het bericht',
          'data-dc-m05-subject': 'true',
          onInput: function (ev) {
            state.subject = ev.target.value;
          }
        });
        rightPanel.appendChild(api.el('label', null, [api.el('strong', null, 'Onderwerp: '), subjInput]));
      }

      // Editable/selectable phrase slots (Digitaal gedrag & prompt crafting)
      slots.forEach(function (slot) {
        var curOptId = state.slotChoices[slot.id];
        var sel = api.el(
          'select',
          {
            className: 'dc-select',
            'aria-label': slot.label,
            'data-dc-m05-slot': slot.id,
            onChange: function (ev) {
              var prev = snapshot();
              api.pushUndo(function () { restore(prev); });
              state.slotChoices[slot.id] = ev.target.value;
              var chosen = (slot.options || []).find(function (o) { return o.id === ev.target.value; });
              if (chosen && chosen.previewFeedback) {
                api.setFeedback(ev.target.value === slot.correctOptionId ? 'success' : 'warning', chosen.previewFeedback);
              }
              render();
            }
          },
          (slot.options || []).map(function (opt) {
            var a = { value: opt.id };
            if (opt.id === curOptId) a.selected = true;
            return api.el('option', a, opt.text);
          })
        );
        rightPanel.appendChild(
          api.el('div', { className: 'dc-eng__item-card' }, [
            api.el('label', null, [api.el('strong', null, slot.label), sel])
          ])
        );
      });

      // Live assembled preview
      var previewParts = slots.map(function (slot) {
        var opt = (slot.options || []).find(function (o) { return o.id === state.slotChoices[slot.id]; });
        return opt ? opt.text : '';
      });
      rightPanel.appendChild(
        api.el('div', { className: 'dc-alert dc-alert--info', 'data-dc-m05-preview': 'true' }, [
          api.el('strong', null, 'Live voorbeeld: '),
          previewParts.join(' ')
        ])
      );

      var sendBtn = api.el(
        'button',
        {
          type: 'button',
          className: 'dc-btn dc-btn--primary',
          'data-dc-action': 'submit-stage',
          onClick: function () {
            if (cfg.correctChannel && state.channel !== cfg.correctChannel) {
              state.mistakes += 1;
              api.recordMistake(cfg.channelFeedback || 'Het gekozen kanaal past niet optimaal bij de urgentie of gevoeligheid van deze situatie.');
              return;
            }
            for (var r = 0; r < recipients.length; r += 1) {
              var rec = recipients[r];
              if (state.recipientRoles[rec.id] !== rec.expectedRole) {
                state.mistakes += 1;
                api.recordMistake(rec.errorHint || 'Controleer het veld (Aan/CC/BCC/Niet) voor "' + rec.name + '" (denk aan AVG en relevantie).');
                return;
              }
            }
            if (cfg.requireSubjectKeywords && cfg.requireSubjectKeywords.length > 0) {
              var subjL = state.subject.trim().toLowerCase();
              var matchedKw = cfg.requireSubjectKeywords.some(function (kw) {
                return subjL.indexOf(kw.toLowerCase()) !== -1;
              });
              if (!matchedKw || subjL.length < 5) {
                state.mistakes += 1;
                api.recordMistake('Schrijf een duidelijke onderwerpregel waarin de kern (bijv. ' + cfg.requireSubjectKeywords.slice(0, 2).join(' of ') + ') voorkomt.');
                return;
              }
            }
            for (var s = 0; s < slots.length; s += 1) {
              var sl = slots[s];
              if (state.slotChoices[sl.id] !== sl.correctOptionId) {
                state.mistakes += 1;
                api.recordMistake(sl.errorHint || 'Verbeter onderdeel "' + sl.label + '" voor respectvol, helder digitaal gedrag.');
                return;
              }
            }

            state.completed = true;
            var score = Math.max(60, 100 - state.mistakes * 10);
            api.completeStage({
              score: score,
              maxScore: 100,
              mistakes: state.mistakes,
              summary: cfg.successSummary || 'Bericht veilig, respectvol en via het juiste kanaal verstuurd!'
            });
          }
        },
        cfg.submitLabel || 'Verstuur bericht & controleer'
      );

      rightPanel.appendChild(api.el('div', { className: 'dc-eng__actions' }, [sendBtn]));

      root.appendChild(api.el('div', { className: 'dc-eng__split' }, [leftPanel, rightPanel]));
      containerEl.appendChild(root);
    }

    render();

    return {
      reset: function () {
        state.channel = cfg.initialChannel || '';
        state.subject = cfg.initialSubject || '';
        state.mistakes = 0;
        state.completed = false;
        recipients.forEach(function (r) { state.recipientRoles[r.id] = r.initialRole || 'none'; });
        slots.forEach(function (s) { state.slotChoices[s.id] = s.initialOptionId || (s.options && s.options[0] ? s.options[0].id : ''); });
        render();
      },
      getState: function () {
        return {
          channel: state.channel,
          recipientRoles: Object.assign({}, state.recipientRoles),
          slotChoices: Object.assign({}, state.slotChoices),
          completed: state.completed
        };
      }
    };
  }

  DigComp.Engines.register('m05', factory);
})(typeof window !== 'undefined' ? window : globalThis);
