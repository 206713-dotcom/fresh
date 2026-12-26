/* EcBiz Business — diagram labelling practice (#diagrams, #diagrams/<id>).
 *
 * Mounts four existing live-model renderers (Models.mount: organisation, cashFlow, breakEven, plc) with their
 * labels withheld — canvas labels via the opt-in __labelHook on the .fig root, cash-flow row labels by covering
 * the table's own row headers — and lets the student place them from a shuffled tray on phone or desktop.
 * Nothing in models.js or model-organisation.js draws differently unless __labelHook is set on that .fig root.
 *
 * Completion is remembered on this device in localStorage under KEY ('biz.diagramLabelling') as an array of
 * type ids, and read via window.BizDiagramLabelling.completed() so the record and plan pages can show it later.
 */
(function () {
  'use strict';
  if (window.BizDiagramLabelling) return;

  var KEY = 'biz.diagramLabelling';
  var VERSION = 'dl-1';

  /* Feedback lines use only wording from the site's syllabus markScheme notes and lesson concepts:
     - organisation: 2.2.1-pt-2 markScheme ("Tall structure = many hierarchical levels with narrow spans of
       control; Long chain of command from top to bottom") and lesson 2.2 ("shows who reports to whom");
     - cash-flow: lesson 5.2 "Net cash flow = inflows - outflows. Closing balance = opening balance + net cash
       flow." and the model's own closing-balance note;
     - break-even: 4.4.3-pt-2 / 4.4.3-pt-3 markScheme ("Break-even chart plots total revenue and total cost
       against output; The intersection shows break-even output; the gap shows profit or loss");
     - product-life-cycle: 3.3.1-pt-4 text and markScheme ("introduction stage; growth stage; maturity stage;
       saturation/decline stage") and lesson 3.3's stage order. */
  var TYPES = [
    {
      id: 'organisation', model: 'organisation', kind: 'canvas',
      title: 'Organisation chart', short: 'Organisation chart',
      lessonHref: '#l2-2',
      slots: [
        { key: 'org-top', label: 'Top manager' },
        { key: 'org-structure', label: 'Tall structure' },
        { key: 'org-span-type', label: 'Narrow span of control' },
        { key: 'org-span', label: 'span = 3' },
        { key: 'org-chain', label: 'Chain of command' }
      ],
      feedback: 'A tall structure has many hierarchical levels with narrow spans of control, and its chain of command from top to bottom is long and shows who reports to whom.'
    },
    {
      id: 'cash-flow', model: 'cashFlow', kind: 'cash',
      title: 'Cash-flow forecast', short: 'Cash-flow forecast',
      lessonHref: '#l5-2',
      slots: [
        { key: 'cf-in', label: 'Cash in' },
        { key: 'cf-out', label: 'Cash out' },
        { key: 'cf-net', label: 'Net cash flow' },
        { key: 'cf-open', label: 'Opening balance' },
        { key: 'cf-close', label: 'Closing balance' }
      ],
      feedback: 'Net cash flow = cash inflows − cash outflows, closing balance = opening balance + net cash flow, and each month’s closing balance is the next month’s opening balance.'
    },
    {
      id: 'break-even', model: 'breakEven', kind: 'canvas',
      title: 'Break-even chart', short: 'Break-even chart',
      lessonHref: '#l4-3',
      slots: [
        { key: 'be-rev', label: 'Revenue' },
        { key: 'be-tc', label: 'Total costs' },
        { key: 'be-fc', label: 'Fixed costs' },
        { key: 'be-point', label: 'Break-even' },
        { key: 'be-mos', label: 'Margin of safety' },
        { key: 'be-profit', label: 'Profit' }
      ],
      feedback: 'The break-even chart plots total revenue and total cost against output: the intersection shows break-even output, and the gap between them shows profit or loss.'
    },
    {
      id: 'product-life-cycle', model: 'plc', kind: 'canvas',
      title: 'Product life cycle', short: 'Product life cycle',
      lessonHref: '#l3-3',
      slots: [
        { key: 'plc-stage-0', label: 'Introduction' },
        { key: 'plc-stage-1', label: 'Growth' },
        { key: 'plc-stage-2', label: 'Maturity' },
        { key: 'plc-stage-3', label: 'Decline' }
      ],
      feedback: 'The main stages of the product life cycle run in order from introduction through growth and maturity to decline (the saturation/decline stage).'
    }
  ];
  var BY_ID = {};
  TYPES.forEach(function (t) { BY_ID[t.id] = t; });

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function shuffle(arr, rand) {
    var a = arr.slice(), r = rand || Math.random;
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(r() * (i + 1));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    /* Never deal the exact home order: every label starts away from its answer. */
    if (a.length > 1 && a.every(function (v, i) { return v === arr[i]; })) a.push(a.shift());
    return a;
  }

  /* Pure marking: returns a map slotKey -> true/false, never moves anything in placements. */
  function markAll(placements, slots) {
    var out = {};
    slots.forEach(function (s) { out[s.key] = placements[s.key] === s.key; });
    return out;
  }

  function ls(storage) {
    if (storage) return storage;
    try { return window.localStorage; } catch (e) { return null; }
  }
  function completed(storage) {
    var store = ls(storage);
    if (!store) return [];
    try {
      var raw = store.getItem(KEY);
      var arr = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(arr)) return [];
      var seen = {};
      return arr.filter(function (id) { if (!BY_ID[id] || seen[id]) return false; seen[id] = true; return true; });
    } catch (e) { return []; }
  }
  function markCompleted(id, storage) {
    if (!BY_ID[id]) return completed(storage);
    var list = completed(storage);
    if (list.indexOf(id) === -1) list.push(id);
    var store = ls(storage);
    if (store) { try { store.setItem(KEY, JSON.stringify(list)); } catch (e) { } }
    return list;
  }

  /* In-memory session state per diagram id, kept while the tab stays open so switching diagrams and coming
     back does not wipe half-placed labels. Persisted long-term only on completion. */
  var memory = {};
  function freshSession(cfg) {
    var placements = {}, labelText = {};
    cfg.slots.forEach(function (s) { placements[s.key] = null; labelText[s.key] = s.label; });
    var order = shuffle(cfg.slots.map(function (s) { return s.key; }));
    return {
      placements: placements, labelText: labelText, order: order,
      selected: null, checked: false, canReveal: false, feedbackShown: false, revealed: false,
      rightCount: 0
    };
  }
  function getSession(cfg) {
    if (!memory[cfg.id]) memory[cfg.id] = freshSession(cfg);
    return memory[cfg.id];
  }

  function mount(host, arg) {
    if (!host) return null;
    var Models = window.Models;
    var initialId = BY_ID[arg] ? arg : (BY_ID[location.hash.slice(1).split('/')[1]] || null);
    if (!initialId) {
      var firstIncomplete = TYPES.filter(function (t) { return completed().indexOf(t.id) === -1; })[0];
      initialId = (firstIncomplete || TYPES[0]).id;
    }

    var currentId = null, raf = 0, dead = false, activeCleanups = [];
    host.innerHTML =
      '<div class="page dl-page">' +
        '<nav class="crumbs" aria-label="Breadcrumb"><a href="#business">Business</a><span><a href="#models">Live models</a></span><span>Diagram labelling</span></nav>' +
        '<header class="page-head dl-head"><p class="kicker">Cambridge IGCSE 0264 · Read and label diagrams</p><h1>Diagram labelling</h1><p>Four diagrams from the syllabus, drawn by the same live models as the lessons with their labels missing. Tap a label, then tap a slot.</p></header>' +
        '<div class="dl-overview panel"><div><b><span data-dl-done-count>0</span> of ' + TYPES.length + '</b> diagram types completed on this device</div><div class="meter" aria-hidden="true"><i data-dl-done-meter style="--v:0%"></i></div></div>' +
        '<div class="dl-picker" role="group" aria-label="Choose a diagram to label">' +
          TYPES.map(function (t) {
            return '<button type="button" class="chip dl-pick" data-dl-pick="' + t.id + '" aria-pressed="false">' +
              '<span>' + esc(t.short) + '</span><span class="dl-pick-tick" data-dl-pick-tick="' + t.id + '" hidden aria-label="Completed">✓</span></button>';
          }).join('') +
        '</div>' +
        '<div class="dl-panel" data-dl-panel></div>' +
      '</div>';

    var doneCountEl = host.querySelector('[data-dl-done-count]');
    var doneMeterEl = host.querySelector('[data-dl-done-meter]');
    var pickerBtns = Array.prototype.slice.call(host.querySelectorAll('[data-dl-pick]'));
    var panel = host.querySelector('[data-dl-panel]');

    function refreshCompletionUI() {
      var done = completed(), n = done.length;
      if (doneCountEl) doneCountEl.textContent = String(n);
      if (doneMeterEl) doneMeterEl.style.setProperty('--v', Math.round(n / TYPES.length * 100) + '%');
      TYPES.forEach(function (t) {
        var tick = host.querySelector('[data-dl-pick-tick="' + t.id + '"]');
        if (tick) tick.hidden = done.indexOf(t.id) === -1;
      });
      pickerBtns.forEach(function (b) {
        var on = b.getAttribute('data-dl-pick') === currentId;
        b.classList.toggle('is-on', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      var badge = host.querySelector('[data-dl-badge]');
      if (badge) {
        var isDone = done.indexOf(currentId) !== -1;
        badge.hidden = !isDone;
      }
    }

    function teardownDiagram() {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      activeCleanups.forEach(function (f) { try { f(); } catch (e) { } });
      activeCleanups = [];
      if (Models && typeof Models.clear === 'function') Models.clear();
    }

    function show(id) {
      if (!BY_ID[id]) id = TYPES[0].id;
      teardownDiagram();
      currentId = id;
      var cfg = BY_ID[id], s = getSession(cfg);
      if (location.hash !== '#diagrams/' + id) {
        try { history.replaceState(null, '', '#diagrams/' + id); } catch (e) { }
      }

      panel.innerHTML =
        '<section class="dl-card panel" data-dl-card="' + id + '">' +
          '<div class="dl-card-head"><div><h2>' + esc(cfg.title) + '</h2><span class="dl-badge" data-dl-badge hidden>Completed on this device</span></div>' +
          '<a class="chip dl-notes-link" href="' + cfg.lessonHref + '">Lesson notes</a></div>' +
          '<p class="dl-hint" data-dl-hint>Tap a label in the tray, then tap its empty slot on the diagram. Tap a filled slot to return its label to the tray.</p>' +
          '<div class="dl-stage dl-stage--' + cfg.kind + '" data-dl-stage>' +
            '<div class="dl-model-host" data-dl-model></div>' +
            '<div class="dl-overlay" data-dl-overlay></div>' +
          '</div>' +
          '<div class="dl-tray-box" data-dl-tray-box>' +
            '<div class="dl-tray-head"><b>Labels to place</b><span class="dl-muted" data-dl-tray-count></span></div>' +
            '<div class="dl-tray" data-dl-tray role="group" aria-label="Shuffled labels"></div>' +
          '</div>' +
          '<div class="dl-actions">' +
            '<button type="button" class="btn small dl-check" data-dl-check>Check</button>' +
            '<button type="button" class="btn small ghost dl-reveal" data-dl-reveal disabled>Reveal</button>' +
            '<button type="button" class="chip dl-reset" data-dl-reset>Reset</button>' +
          '</div>' +
          '<p class="dl-status" data-dl-status aria-live="polite"></p>' +
          '<p class="dl-feedback" data-dl-feedback hidden><b>What the labels mean together:</b> ' + esc(cfg.feedback) + '</p>' +
        '</section>';

      var stage = panel.querySelector('[data-dl-stage]');
      var modelBox = panel.querySelector('[data-dl-model]');
      var overlay = panel.querySelector('[data-dl-overlay]');
      var trayBox = panel.querySelector('[data-dl-tray-box]');
      var tray = panel.querySelector('[data-dl-tray]');
      var trayCount = panel.querySelector('[data-dl-tray-count]');
      var checkBtn = panel.querySelector('[data-dl-check]');
      var revealBtn = panel.querySelector('[data-dl-reveal]');
      var resetBtn = panel.querySelector('[data-dl-reset]');
      var statusEl = panel.querySelector('[data-dl-status]');
      var feedbackEl = panel.querySelector('[data-dl-feedback]');

      /* Persistent slot buttons (siblings of the model, never wiped when Models.mount re-renders .fig on resize). */
      var slotEls = {};
      cfg.slots.forEach(function (slot, i) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'dl-slot';
        b.setAttribute('data-dl-slot', slot.key);
        b.setAttribute('data-slot-num', String(i + 1));
        b.innerHTML = '<span class="dl-slot-text"></span>';
        b.addEventListener('click', function () { onSlot(slot.key); });
        overlay.appendChild(b);
        slotEls[slot.key] = b;
      });

      /* Persistent tray buttons in shuffled order; placed ones are hidden rather than re-ordered. */
      var trayEls = {};
      s.order.forEach(function (key) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'chip dl-label-chip';
        b.setAttribute('data-dl-chip', key);
        b.textContent = s.labelText[key] || key;
        b.addEventListener('click', function () { onChip(key); });
        tray.appendChild(b);
        trayEls[key] = b;
      });

      function labelOf(key) { return s.labelText[key] || (cfg.slots.filter(function (x) { return x.key === key; })[0] || {}).label || key; }

      function paint() {
        var placedValues = cfg.slots.map(function (sl) { return s.placements[sl.key]; }).filter(Boolean);
        var marks = s.checked ? markAll(s.placements, cfg.slots) : null;
        var unplacedCount = cfg.slots.length - placedValues.length;

        cfg.slots.forEach(function (slot) {
          var el = slotEls[slot.key], placed = s.placements[slot.key], txtEl = el.querySelector('.dl-slot-text');
          el.classList.toggle('has-label', !!placed);
          el.classList.toggle('is-selected-source', false);
          el.classList.remove('is-right', 'is-wrong');
          if (marks) {
            el.classList.add(marks[slot.key] ? 'is-right' : 'is-wrong');
            el.setAttribute('data-result', marks[slot.key] ? 'right' : 'wrong');
          } else el.removeAttribute('data-result');
          if (txtEl.textContent !== (placed ? labelOf(placed) : el.getAttribute('data-slot-num'))) {
            txtEl.textContent = placed ? labelOf(placed) : el.getAttribute('data-slot-num');
          }
          var stateTxt = placed ? labelOf(placed) : 'empty';
          if (marks) stateTxt += marks[slot.key] ? ', right' : ', wrong';
          el.setAttribute('aria-label', 'Slot ' + el.getAttribute('data-slot-num') + ': ' + stateTxt + (s.revealed ? '' : '. Activate to place or remove label'));
        });

        s.order.forEach(function (key) {
          var el = trayEls[key], isPlaced = placedValues.indexOf(key) !== -1;
          el.hidden = isPlaced || s.revealed;
          var sel = s.selected === key && !isPlaced;
          el.classList.toggle('is-selected', sel);
          el.setAttribute('aria-pressed', sel ? 'true' : 'false');
          var want = labelOf(key);
          if (el.textContent !== want) el.textContent = want;
        });

        trayCount.textContent = unplacedCount ? unplacedCount + ' left' : 'all placed';
        trayBox.hidden = s.revealed;
        checkBtn.hidden = s.revealed;
        revealBtn.hidden = s.revealed;
        revealBtn.disabled = !s.canReveal || s.revealed;
        resetBtn.textContent = s.revealed ? 'Practise again' : 'Reset';
        feedbackEl.hidden = !s.feedbackShown;

        if (s.revealed) {
          statusEl.textContent = 'Finished ' + cfg.title.toLowerCase() + ', shown as it normally appears.';
        } else if (s.checked) {
          statusEl.textContent = s.rightCount + ' of ' + cfg.slots.length + ' labels right.' +
            (s.rightCount === cfg.slots.length ? ' All correct — saved to your record on this device.' : ' Nothing has been moved: fix the wrong or empty slots and Check again.');
        } else if (s.selected) {
          statusEl.textContent = 'Selected “' + labelOf(s.selected) + '” — now tap a slot on the diagram.';
        } else {
          statusEl.textContent = unplacedCount ? 'Each slot is still empty until you place a label.' : 'All labels placed — press Check when you are ready.';
        }
      }

      function afterEdit() {
        s.checked = false; /* clear stale right/wrong marks on edited placements; nothing moves on Check */
        paint();
      }

      function onChip(key) {
        if (s.revealed) return;
        if (s.selected === key) s.selected = null;
        else {
          /* If this label is currently sitting in a slot, pick it back up from that slot. */
          Object.keys(s.placements).forEach(function (k) { if (s.placements[k] === key) s.placements[k] = null; });
          s.selected = key;
          s.checked = false;
        }
        paint();
      }

      function onSlot(slotKey) {
        if (s.revealed) return;
        if (s.selected) {
          var incoming = s.selected;
          s.placements[slotKey] = incoming; /* any label previously here returns to the tray automatically */
          s.selected = null;
          afterEdit();
        } else if (s.placements[slotKey]) {
          s.placements[slotKey] = null; /* return label to tray so they can fix their own mistakes */
          afterEdit();
        } else {
          statusEl.textContent = 'That slot is empty — tap a label in the tray first, then tap this slot.';
        }
      }

      function syncPositions() {
        if (s.revealed) return;
        var base = stage.getBoundingClientRect();
        if (cfg.kind === 'canvas') {
          var canvas = modelBox.querySelector('canvas');
          if (!canvas) return;
          var cr = canvas.getBoundingClientRect();
          if (!cr.width || !cr.height) return;
          var dpr = Math.min(window.devicePixelRatio || 1, 2);
          var lw = (canvas.width / dpr) || cr.width, lh = (canvas.height / dpr) || cr.height;
          var sx = cr.width / lw, sy = cr.height / lh;
          var items = [];
          var minL = cr.left - base.left + 2, maxR = cr.right - base.left - 2;
          var minT = cr.top - base.top + 2, maxB = cr.bottom - base.top - 2;
          var clampItem = function (it) {
            it.left = Math.max(minL, Math.min(Math.max(minL, maxR - it.w), it.left));
            it.top = Math.max(minT, Math.min(Math.max(minT, maxB - it.h), it.top));
          };
          cfg.slots.forEach(function (slot) {
            var pos = s.positions && s.positions[slot.key], el = slotEls[slot.key];
            if (!pos) { el.style.visibility = 'hidden'; return; }
            el.style.visibility = 'visible';
            var lx = cr.left - base.left + pos.x * sx, ty = cr.top - base.top + pos.y * sy;
            var align = pos.align || 'center';
            var wEl = el.offsetWidth || 40, hEl = el.offsetHeight || 22;
            var left = align === 'right' ? lx - wEl : align === 'left' ? lx : lx - wEl / 2;
            var it = { el: el, left: left, top: ty - hEl / 2, w: wEl, h: hEl };
            clampItem(it);
            items.push(it);
          });
          /* Drop-slot chips carry padding, so on a narrow phone they can touch even where the canvas text labels
             do not. Resolve overlaps along the axis of least penetration, keeping each chip on the canvas near
             its renderer anchor. The model's own canvas positions are never changed. */
          for (var pass = 0; pass < 12; pass++) {
            var moved = false;
            for (var i = 0; i < items.length; i++) for (var j = i + 1; j < items.length; j++) {
              var a = items[i], b = items[j];
              var ox = Math.min(a.left + a.w, b.left + b.w) - Math.max(a.left, b.left);
              var oy = Math.min(a.top + a.h, b.top + b.h) - Math.max(a.top, b.top);
              if (ox > -1 && oy > -1) {
                moved = true;
                if (ox <= oy) {
                  var dx = (Math.max(0, ox) + 2) / 2;
                  if (a.left + a.w / 2 <= b.left + b.w / 2) { a.left -= dx; b.left += dx; } else { a.left += dx; b.left -= dx; }
                } else {
                  var dy = (Math.max(0, oy) + 2) / 2;
                  if (a.top + a.h / 2 <= b.top + b.h / 2) { a.top -= dy; b.top += dy; } else { a.top += dy; b.top -= dy; }
                }
                clampItem(a); clampItem(b);
              }
            }
            if (!moved) break;
          }
          items.forEach(function (it) {
            var lStr = (Math.round(it.left * 10) / 10) + 'px', tStr = (Math.round(it.top * 10) / 10) + 'px';
            if (it.el.style.left !== lStr) it.el.style.left = lStr;
            if (it.el.style.top !== tStr) it.el.style.top = tStr;
            if (it.el.style.transform !== 'none') it.el.style.transform = 'none';
          });
        } else {
          /* Cash-flow: cover the existing row headers with slots sitting in their exact boxes. */
          var ths = modelBox.querySelectorAll('.cf-table tbody th[scope="row"]');
          var scroller = modelBox.querySelector('.cf-scroll');
          var sr = scroller ? scroller.getBoundingClientRect() : base;
          cfg.slots.forEach(function (slot, i) {
            var th = ths[i], el = slotEls[slot.key];
            if (!th) { el.style.visibility = 'hidden'; return; }
            var r = th.getBoundingClientRect();
            if (r.width < 8 || r.right < sr.left + 12 || r.left > sr.right - 12) { el.style.visibility = 'hidden'; return; }
            el.style.visibility = 'visible';
            var left = Math.max(r.left, sr.left) - base.left + 3;
            var width = Math.min(r.right, sr.right) - Math.max(r.left, sr.left) - 6;
            var lStr = (Math.round(left * 10) / 10) + 'px', wStr = (Math.round(width * 10) / 10) + 'px';
            var tStr = (Math.round((r.top - base.top + r.height / 2) * 10) / 10) + 'px';
            var tfStr = 'translate(0, -50%)';
            if (el.style.left !== lStr) el.style.left = lStr;
            if (el.style.top !== tStr) el.style.top = tStr;
            if (el.style.width !== wStr) el.style.width = wStr;
            if (el.style.transform !== tfStr) el.style.transform = tfStr;
          });
        }
      }

      function tickSync() {
        if (dead || s.revealed) return;
        syncPositions();
        raf = requestAnimationFrame(tickSync);
      }

      function mountPracticeModel() {
        Models.clear();
        var fresh = document.createElement('div');
        fresh.className = 'dl-model-host';
        fresh.setAttribute('data-dl-model', '');
        modelBox.replaceWith(fresh);
        modelBox = fresh;
        s.positions = {};
        if (cfg.kind === 'canvas') {
          modelBox.__labelHook = function (key, text, x, y, meta) {
            if (!s.positions) s.positions = {};
            s.positions[key] = { x: x, y: y, align: (meta && meta.align) || 'center' };
            if (text) s.labelText[key] = text;
          };
        }
        stage.classList.add('is-labelling');
        overlay.hidden = false;
        Models.mount(cfg.model, modelBox);
        raf = requestAnimationFrame(tickSync);
      }

      function mountRevealedModel() {
        s.revealed = true;
        s.selected = null;
        s.checked = true;
        s.feedbackShown = true;
        if (raf) cancelAnimationFrame(raf);
        raf = 0;
        stage.classList.remove('is-labelling');
        overlay.innerHTML = '';
        overlay.hidden = true;
        Models.clear();
        var fresh = document.createElement('div');
        fresh.className = 'dl-model-host';
        fresh.setAttribute('data-dl-model', '');
        modelBox.replaceWith(fresh);
        modelBox = fresh;
        Models.mount(cfg.model, modelBox);
      }

      function reveal() {
        if (!s.canReveal || s.revealed) return;
        markCompleted(id);
        var results = markAll(s.placements, cfg.slots);
        s.rightCount = Object.keys(results).filter(function (k) { return results[k]; }).length;
        mountRevealedModel();
        refreshCompletionUI();
        paint();
      }

      checkBtn.addEventListener('click', function () {
        if (s.revealed) return;
        var results = markAll(s.placements, cfg.slots);
        s.rightCount = cfg.slots.filter(function (sl) { return results[sl.key]; }).length;
        s.checked = true;
        s.canReveal = true;
        s.feedbackShown = true;
        if (s.rightCount === cfg.slots.length) markCompleted(id);
        refreshCompletionUI();
        paint();
      });
      revealBtn.addEventListener('click', reveal);
      resetBtn.addEventListener('click', function () {
        memory[id] = freshSession(cfg);
        teardownDiagram();
        show(id);
      });

      activeCleanups.push(function () { if (modelBox) modelBox.__labelHook = null; });
      if (s.revealed) {
        /* Returning to an already-revealed session: show the finished model straight away. */
        mountRevealedModel();
      } else {
        mountPracticeModel();
      }
      refreshCompletionUI();
      paint();
    }

    pickerBtns.forEach(function (b) {
      b.addEventListener('click', function () { show(b.getAttribute('data-dl-pick')); });
    });

    show(initialId);

    return function cleanup() {
      dead = true;
      teardownDiagram();
      try { if (host.querySelector('.dl-page')) host.querySelector('.dl-page').remove(); } catch (e) { }
    };
  }

  window.BizDiagramLabelling = {
    VERSION: VERSION,
    KEY: KEY,
    list: function () { return TYPES.map(function (t) { return { id: t.id, model: t.model, title: t.title }; }); },
    completed: completed,
    isComplete: function (id) { return completed().indexOf(id) !== -1; },
    mount: mount,
    /* Pure helpers exported for tests. */
    _shuffle: shuffle,
    _markAll: markAll,
    _types: TYPES
  };
})();
