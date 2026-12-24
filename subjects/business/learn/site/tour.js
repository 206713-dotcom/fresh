/* EcBiz Business — a short, skippable tour, opened from Tools.
 *
 * Four steps, each pointing at something that is really on the page: the search
 * box, the Lessons / Videos links, Practice and the Menu.
 *
 * It opens only when asked: `window.BizTour.start()` or any `[data-tour-start]`
 * element (the "Take the tour" card in Tools). `biz.tour.v1` still records that
 * it has been seen.
 *
 * It is deliberately non-modal: `role="dialog"` with `aria-modal="false"`, a
 * dimmed spotlight that lets the page scroll and click, a Skip button on every
 * step, and Esc at any time. Nothing is left on the page after it closes.
 *
 * No dependencies, no fetch, classic IIFE — the same shape as chrome.js.
 *
 * Public API (window.BizTour):
 *   start()  – show the tour now (even if it has been seen before).
 *   stop()   – close it.
 *   isOpen() – true while a step is showing.
 */
(function () {
  'use strict';

  var KEY = 'biz.tour.v1';
  var SEEN = 'seen';

  /* The four steps. `sel` lists the real targets in preference order: the bar on
     computers first, then the bar along the bottom on phones. */
  var STEPS = [
    {
      sel: ['#q'],
      title: 'Search',
      body: 'Search every lesson, key idea and key term.'
    },
    {
      sel: ['.bar a[data-tool="business"]', '.bnav a[data-tool="business"]'],
      title: 'Lessons',
      body: 'Six sections in syllabus order. Each lesson ends with questions.'
    },
    {
      sel: ['.bar a[data-tool="practice"]', '.bnav a[data-tool="practice"]'],
      title: 'Marked by the local AI',
      body: 'Paper 1 and Paper 2 answers are marked on this device, with feedback on how to reach full marks.'
    },
    {
      sel: ['.bar .biz-explore-btn', '.bnav .biz-explore-btn'],
      title: 'The Menu',
      body: 'Everything else: mock exams, formulas, the checklist, your progress and more.'
    }
  ];

  var state = {
    open: false, i: 0, live: [], root: null, ring: null, card: null, shades: null,
    targets: null, lastFocus: null, raf: 0
  };

  function $(s, r) { return (r || document).querySelector(s); }
  function esc(v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); }
  function reduce() {
    try { return !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches); }
    catch (e) { return false; }
  }
  function remember() {
    try { localStorage.setItem(KEY, SEEN); } catch (e) { }
  }
  function visible(el) {
    if (!el || el.nodeType !== 1) return false;
    if (!el.getClientRects || !el.getClientRects().length) return false;
    var s = window.getComputedStyle(el);
    return s.visibility !== 'hidden' && s.display !== 'none' && Number(s.opacity) !== 0;
  }
  function pick(list) {
    for (var i = 0; i < list.length; i++) {
      var el = null;
      try { el = $(list[i]); } catch (e) { el = null; }
      if (visible(el)) return el;
    }
    return null;
  }
  /* ------------------------------------------------------------------ *
   * Build / tear down
   * ------------------------------------------------------------------ */
  function build() {
    var root = document.createElement('div');
    root.className = 'biz-tour';
    root.setAttribute('role', 'dialog');
    root.setAttribute('aria-modal', 'false');
    root.setAttribute('aria-labelledby', 'biz-tour-title');
    root.setAttribute('aria-describedby', 'biz-tour-body');
    root.innerHTML =
      '<div class="biz-tour-shade" data-shade="t" aria-hidden="true"></div>' +
      '<div class="biz-tour-shade" data-shade="b" aria-hidden="true"></div>' +
      '<div class="biz-tour-shade" data-shade="l" aria-hidden="true"></div>' +
      '<div class="biz-tour-shade" data-shade="r" aria-hidden="true"></div>' +
      '<div class="biz-tour-ring" aria-hidden="true"></div>' +
      '<div class="biz-tour-card" tabindex="-1">' +
        '<div class="biz-tour-copy" aria-live="polite">' +
          '<p class="biz-tour-kicker" data-tour-count></p>' +
          '<h2 class="biz-tour-title" id="biz-tour-title"></h2>' +
          '<p class="biz-tour-body" id="biz-tour-body"></p>' +
        '</div>' +
        '<div class="biz-tour-actions">' +
          '<button type="button" class="biz-tour-btn biz-tour-skip" data-tour-skip>Skip</button>' +
          '<span class="biz-tour-grow"></span>' +
          '<button type="button" class="biz-tour-btn biz-tour-prev" data-tour-prev>Back</button>' +
          '<button type="button" class="biz-tour-btn biz-tour-next" data-tour-next>Next</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(root);
    state.root = root;
    state.ring = $('.biz-tour-ring', root);
    state.card = $('.biz-tour-card', root);
    state.shades = {
      t: $('[data-shade="t"]', root), b: $('[data-shade="b"]', root),
      l: $('[data-shade="l"]', root), r: $('[data-shade="r"]', root)
    };
    state.card.addEventListener('click', onClick);
  }

  function teardown() {
    cancelAnimationFrame(state.raf);
    document.removeEventListener('keydown', onKey, true);
    document.removeEventListener('click', onOutside, true);
    window.removeEventListener('scroll', onMove, true);
    window.removeEventListener('resize', onMove);
    if (state.root && state.root.parentNode) state.root.parentNode.removeChild(state.root);
    state.root = state.ring = state.card = state.targets = state.shades = null;
    state.live = [];
    state.open = false;
  }

  /* ------------------------------------------------------------------ *
   * Showing steps
   * ------------------------------------------------------------------ */
  function liveSteps() {
    var out = [];
    for (var i = 0; i < STEPS.length; i++) {
      var picked = STEPS[i].pick ? STEPS[i].pick() : pick(STEPS[i].sel);
      var els = Array.isArray(picked) ? picked : (picked ? [picked] : []);
      if (!els.length) continue;
      var all = true;
      for (var j = 0; j < els.length; j++) if (!visible(els[j])) { all = false; break; }
      if (all) out.push({ title: STEPS[i].title, body: STEPS[i].body, els: els });
    }
    return out;
  }

  function start() {
    if (state.open) return;
    state.live = liveSteps();
    if (!state.live.length) return;
    state.lastFocus = document.activeElement;
    state.open = true;
    build();
    document.addEventListener('keydown', onKey, true);
    document.addEventListener('click', onOutside, true);
    window.addEventListener('scroll', onMove, true);
    window.addEventListener('resize', onMove);
    show(0);
    try { state.card.focus({ preventScroll: true }); } catch (e) { state.card.focus(); }
  }

  function finish() {
    if (!state.open) return;
    remember();
    var back = state.lastFocus;
    teardown();
    if (back && back.focus && document.contains(back)) {
      try { back.focus({ preventScroll: true }); } catch (e) { try { back.focus(); } catch (e2) { } }
    }
  }

  function show(i) {
    state.i = i;
    var step = state.live[i], n = state.live.length, card = state.card;
    if (!step) return;
    state.targets = step.els;
    $('[data-tour-count]', card).textContent = 'Quick tour \u00b7 ' + (i + 1) + ' of ' + n;
    $('#biz-tour-title', card).textContent = step.title;
    $('#biz-tour-body', card).textContent = step.body;
    $('[data-tour-prev]', card).disabled = i === 0;
    $('[data-tour-next]', card).textContent = i === n - 1 ? 'Done' : 'Next';
    scrollToTarget();
    place();
    fitCard();
    onMove();
    setTimeout(fitCard, 420);
  }

  function unionRect() {
    var els = state.targets || [], l = Infinity, t = Infinity, r = -Infinity, b = -Infinity;
    for (var i = 0; i < els.length; i++) {
      if (!els[i] || !els[i].isConnected) continue;
      var x = els[i].getBoundingClientRect();
      if (!x.width && !x.height) continue;
      l = Math.min(l, x.left); t = Math.min(t, x.top); r = Math.max(r, x.right); b = Math.max(b, x.bottom);
    }
    if (l === Infinity) return null;
    return { left: l, top: t, right: r, bottom: b, width: r - l, height: b - t };
  }

  /* Home scrolls inside #start (a fixed, overflow-y:auto pane), not the
     window, so scrollIntoView is what actually moves it. Centring the target
     leaves room for the card below it. */
  function scrollToTarget() {
    var r = unionRect();
    if (!r) return;
    var cardH = state.card ? state.card.offsetHeight : 180;
    if (r.top >= 16 && r.bottom <= window.innerHeight - cardH - 40) return;
    var el = (state.targets && state.targets[0]) || null;
    if (!el) return;
    /* Header controls are pinned to the top of the page: bring the page back
       to the top instead of trying to scroll a sticky element into view. */
    if (el.closest && el.closest('.bar')) {
      try { window.scrollTo({ top: 0, behavior: reduce() ? 'auto' : 'smooth' }); }
      catch (e) { window.scrollTo(0, 0); }
      var panes = ['view', 'start'];
      for (var i = 0; i < panes.length; i++) {
        var pane = document.getElementById(panes[i]);
        if (pane && pane.scrollTop) pane.scrollTop = 0;
      }
      return;
    }
    try {
      el.scrollIntoView({ block: 'center', behavior: reduce() ? 'auto' : 'smooth' });
    } catch (e) {
      try { el.scrollIntoView(); } catch (e2) { }
    }
  }

  /* If the target would sit behind the card, move the card to the top. */
  function fitCard() {
    if (!state.open || !state.card) return;
    var r = unionRect();
    if (!r) return;
    var cardH = state.card.offsetHeight || 180;
    var bottomZone = window.innerHeight - cardH - 24;
    var topZone = cardH + 24;
    state.card.classList.toggle('is-top', r.bottom > bottomZone && r.top > topZone);
  }

  function place() {
    var r = unionRect(), ring = state.ring, sh = state.shades;
    if (!r || !ring || !sh) return;
    var pad = 6;
    var vw = window.innerWidth, vh = window.innerHeight;
    var x1 = Math.max(0, r.left - pad), y1 = Math.max(0, r.top - pad);
    var x2 = Math.min(vw, r.right + pad), y2 = Math.min(vh, r.bottom + pad);
    box(ring, x1, y1, Math.max(0, x2 - x1), Math.max(0, y2 - y1));
    box(sh.t, 0, 0, vw, y1);
    box(sh.b, 0, y2, vw, Math.max(0, vh - y2));
    box(sh.l, 0, y1, x1, Math.max(0, y2 - y1));
    box(sh.r, x2, y1, Math.max(0, vw - x2), Math.max(0, y2 - y1));
  }

  function box(el, l, t, w, h) {
    el.style.left = l + 'px';
    el.style.top = t + 'px';
    el.style.width = w + 'px';
    el.style.height = h + 'px';
  }

  function onMove() {
    cancelAnimationFrame(state.raf);
    state.raf = requestAnimationFrame(function () { place(); fitCard(); });
  }

  /* ------------------------------------------------------------------ *
   * Events
   * ------------------------------------------------------------------ */
  function onClick(e) {
    var t = e.target;
    if (t.closest('[data-tour-skip]')) { e.preventDefault(); finish(); return; }
    if (t.closest('[data-tour-next]')) {
      e.preventDefault();
      if (state.i >= state.live.length - 1) finish(); else show(state.i + 1);
      return;
    }
    if (t.closest('[data-tour-prev]')) {
      e.preventDefault();
      if (state.i > 0) show(state.i - 1);
    }
  }

  function onKey(e) {
    if (e.key === 'Escape' || e.key === 'Esc') {
      e.preventDefault();
      e.stopPropagation();
      finish();
    }
  }

  function onOutside(e) {
    if (!state.open || !state.card) return;
    if (state.card.contains(e.target)) return;
    if (e.target.closest && e.target.closest('[data-tour-start]')) return;
    /* Let the click through: the page stays usable, and the tour closes. */
    finish();
  }

  /* ------------------------------------------------------------------ *
   * "Take the tour" entry point
   * ------------------------------------------------------------------ */
  /* The Tools page is drawn by app.js from BizTools.list; adding the tour to
     that array would change every tool-page chip row. Instead the Tools page
     gets one extra .toolcard in its last ("Also here") row, with the copy
     supplied by tools.js. Same look, same grid, starts the tour in place. */
  function mountToolsEntry() {
    if (location.hash !== '#tools') return;
    var view = document.getElementById('view');
    if (!view || view.querySelector('[data-tour-entry]')) return;
    var rows = view.querySelectorAll('.tool-group .toolrow');
    if (!rows.length) return;
    var row = rows[rows.length - 1];
    var t = (window.BizTools && window.BizTools.tour) || {};
    var a = document.createElement('a');
    a.className = 'toolcard panel';
    a.href = '#tools';
    a.setAttribute('data-tour-start', '');
    a.setAttribute('data-tour-entry', '');
    a.innerHTML = '<b>' + esc(t.title || 'Take the tour') + '</b><span>' +
      esc(t.description || 'A quick, skippable look at where everything lives.') + '</span>';
    row.appendChild(a);
  }

  function onEntryClick(e) {
    var a = e.target.closest && e.target.closest('[data-tour-start]');
    if (!a) return;
    e.preventDefault();
    start();
  }

  /* It never opens itself (Linze, December 2026: keep the first page simple). Tools has the way in. */
  window.addEventListener('fresh-science-ready', function () { setTimeout(mountToolsEntry, 0); });
  window.addEventListener('hashchange', function () {
    if (state.open) finish();
    /* app.js's own hashchange listener draws the page; a 0 ms timeout runs
       after every listener, so the new view exists by then. */
    setTimeout(mountToolsEntry, 0);
  });

  document.addEventListener('click', onEntryClick);

  mountToolsEntry();

  window.BizTour = {
    start: start,
    stop: function () { finish(); },
    isOpen: function () { return state.open; }
  };
})();
