/* EcBiz Business — a short, skippable first-time tour.
 *
 * Four steps, each pointing at something that is really on the page: the search
 * box (or Explore on the home screen), the Lessons / Videos / Practice links,
 * the Practice marking, and Tools (progress, mocks, checklist).
 *
 * Shown once per browser, remembered in localStorage under `biz.tour.v1`
 * ("seen" once it has been finished or skipped). It never shows itself again
 * after that; `window.BizTour.start()` and any `[data-tour-start]` element
 * replay it on demand (the "Take the tour" card in Tools does this).
 *
 * It is deliberately non-modal: `role="dialog"` with `aria-modal="false"`, a
 * dimmed spotlight that lets the page scroll and click, a Skip button on every
 * step, and Esc at any time. Nothing is left on the page after it closes.
 *
 * It waits for the entrance film (`html.eb-intro`) and the site's boot
 * (`fresh-science-ready`) before starting, and only starts by itself on the
 * home routes (`#start`, empty hash, `#business`). A deep link such as
 * `#practice` is never interrupted.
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
  var HOME = { '': 1, start: 1, business: 1, enter: 1 };

  /* The four steps. `sel` lists the real targets in preference order: the
     header control first, then the home-screen equivalent that is visible
     when the header is hidden (the home route hides the bar, and on phones it
     also hides the three hero links, so some steps pick their own target). */
  var STEPS = [
    {
      sel: ['#q', '.start-top .biz-explore'],
      title: 'Search and explore',
      body: 'Search lessons and terms, or open Explore to jump anywhere on the site.'
    },
    {
      pick: function () {
        var tabs = $('#tabs');
        if (visible(tabs)) return tabs;
        var links = document.querySelectorAll('.start-top .tool.on-sky'), vis = [];
        for (var i = 0; i < links.length; i++) if (visible(links[i])) vis.push(links[i]);
        if (vis.length) return vis;
        return $('#stagePick');
      },
      title: 'Lessons, videos, practice',
      body: 'Jump to a section, or switch between Lessons, Videos and Practice; each one keeps your place.'
    },
    {
      sel: ['.start-cta .btn[href="#practice"]', 'a[data-tool="practice"]', 'a[href="#practice"]'],
      title: 'Marked by the local AI',
      body: 'Practice answers are marked on this device with the Cambridge rules and feedback to full marks.'
    },
    {
      sel: ['a[data-tool="tools"]', '#homeMore .toolrow a[href="#tool/progress"]', '#homeMore .toolrow'],
      title: 'Tools, all in one place',
      body: 'Tools keeps your progress, mock exams and the syllabus checklist, all saved on this device.'
    }
  ];

  var state = {
    open: false, i: 0, live: [], root: null, ring: null, card: null, shades: null,
    targets: null, lastFocus: null, raf: 0, autoDone: false, booted: !!window.BIZ
  };

  function $(s, r) { return (r || document).querySelector(s); }
  function esc(v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); }
  function reduce() {
    try { return !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches); }
    catch (e) { return false; }
  }
  function seen() {
    try { return localStorage.getItem(KEY) === SEEN; } catch (e) { return false; }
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
  function homeRoute() {
    var h = '';
    try { h = decodeURIComponent(location.hash.slice(1)); } catch (e) { h = location.hash.slice(1); }
    return !!HOME[h];
  }
  function interactive() {
    var bar = document.getElementById('bar');
    var start = document.getElementById('start');
    return (bar && !bar.hidden) || (start && !start.hidden);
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

  /* ------------------------------------------------------------------ *
   * Automatic first visit
   * ------------------------------------------------------------------ */
  function maybeAuto() {
    if (state.open) return;
    if (seen()) { state.autoDone = true; return; }
    /* The site dispatches "fresh-science-ready" once, and app.js sets window.BIZ
       at the end of the same boot. tour.js is deferred after app.js, so on a slow
       first paint the event can land before the listener below is attached; treat
       an already-booted site as booted so the first visit is not silently lost. */
    if (!state.booted && window.BIZ) state.booted = true;
    if (!state.booted || !interactive()) return;
    if (document.documentElement.classList.contains('eb-intro')) return;
    if (!homeRoute()) return; /* stay armed for a later visit to the home screen */
    /* start() needs a painted screen with live targets; an attempt made while the
       boot loader still covers the view does nothing. Only call it done once it
       actually opened, so the caller can try again. */
    start();
    if (state.open) state.autoDone = true;
  }

  window.addEventListener('fresh-science-ready', function () {
    state.booted = true;
    setTimeout(mountToolsEntry, 0);
    maybeAuto();
  });
  window.addEventListener('ecbiz-intro-done', maybeAuto);
  window.addEventListener('hashchange', function () {
    if (state.open) finish();
    /* app.js's own hashchange listener draws the page; a 0 ms timeout runs
       after every listener, so the new view exists by then. */
    setTimeout(mountToolsEntry, 0);
    maybeAuto();
  });

  document.addEventListener('click', onEntryClick);

  /* The script is deferred; the boot may already have happened by the time it
     runs, and the home screen may already be painted. */
  function ready() {
    mountToolsEntry();
    maybeAuto();
    /* A single boot event is not enough: it can fire before this file's listener
       is attached, and nothing else would ever ask again. Re-check for a few
       seconds (cheap: no DOM work once autoDone or the tour has been seen). */
    var tries = 0;
    var timer = setInterval(function () {
      if (state.autoDone || state.open || ++tries > 40) { clearInterval(timer); return; }
      maybeAuto();
    }, 400);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready);
  else ready();

  window.BizTour = {
    start: start,
    stop: function () { finish(); },
    isOpen: function () { return state.open; }
  };
})();
