/* EcBiz Business — footer chrome for the learn site.
 *
 * The header ends at the static Tools link in learn/index.html. The Syllabus
 * and Resources dropdowns, the GIS points badge, the Review badge and the
 * mobile drawer were removed from the header rather than moved into Tools.
 * GIS Points are shown only by the floating pill mounted by gis-points.js at
 * the bottom-right of the page. This module keeps the footer and the small
 * wallet/review helpers used by other modules (home-banners.js).
 *
 * This file is dependency-free: it never fetches anything and reads the shared
 * GIS wallet via the documented `window.FreshPoints` API loaded by
 * learn/index.html. Review attempts come from `window.BizHistory` when present,
 * with a localStorage fallback.
 *
 * Public API (window.BizChrome):
 *   renderFooter(target) – build the footer. Idempotent.
 *   refresh()            – re-read the wallet / review count.
 *   configure(opts)      – accepted for API compatibility (no header routes).
 *   destroy()            – remove the nodes this module created.
 *   countReview()        – the documented review count (see below).
 *   balance()            – shared GIS Points balance.
 *   routes()             – empty route map (kept for API compatibility).
 *
 * Mount hook: <footer id="biz-chrome-footer"></footer> before </body>.
 * If absent, renderFooter() creates one at the end of <body>.
 *
 * REVIEW COUNT — definition used by countReview() (and home-banners.js):
 *   The number of entries in `biz.history` (the attempts array written by the
 *   history module, exposed as window.BizHistory) for which EITHER
 *     (a) a numeric `score` is strictly less than a numeric `maxMarks`, OR
 *     (b) the attempt is flagged for review (`flaggedForReview`, `flagged`,
 *         `flag`, `forReview`, `needsReview`, `review === true`,
 *         `status === 'review'` or `review.flagged === true`).
 *   An entry is counted once. Entries without both numbers and without a flag
 *   are not counted. If window.BizHistory is absent, the same array is read
 *   directly from localStorage key `biz.history` (array or keyed object).
 */
(function () {
  'use strict';

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var esc = function (v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); };
  var storeGet = function (k, d) { try { var v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } };

  var state = { footer: null, created: [], css: false };

  /* ------------------------------------------------------------------ *
   * Data: shared wallet and review count
   * ------------------------------------------------------------------ */
  function gisBalance() {
    try { if (window.FreshPoints && typeof window.FreshPoints.balance === 'function') return Number(window.FreshPoints.balance()) || 0; } catch (e) { }
    return 0;
  }
  function num(v) { var n = Number(v); return isFinite(n) ? n : null; }
  function flagged(a) {
    return a.flaggedForReview === true || a.flagged === true || a.flag === true ||
      a.forReview === true || a.needsReview === true || a.review === true ||
      a.status === 'review' || !!(a.review && typeof a.review === 'object' && a.review.flagged === true);
  }
  function lowScore(a) {
    var s = num(a.score != null ? a.score : a.totalScore);
    var m = num(a.maxMarks != null ? a.maxMarks : a.max);
    return s !== null && m !== null && m > 0 && s < m;
  }
  function attempts() {
    var v = null, H = window.BizHistory, fn, i;
    if (H) {
      for (i = 0; i < 4; i++) {
        fn = ['attempts', 'all', 'list', 'records'][i];
        try { if (typeof H[fn] === 'function') { v = H[fn](); if (v) break; } } catch (e) { v = null; }
      }
      if (!v) {
        /* Only use plain properties here: a function-valued attempts() that
           returned nothing must not be mistaken for an attempts array. */
        if (H.attempts && typeof H.attempts !== 'function') v = H.attempts;
        else if (H.history && typeof H.history !== 'function') v = H.history;
        else if (H.records && typeof H.records !== 'function') v = H.records;
      }
    }
    if (!v) v = storeGet('biz.history', []);
    if (Array.isArray(v)) return v.filter(Boolean);
    if (v && typeof v === 'object') {
      return Object.keys(v).map(function (k) {
        var a = v[k] && typeof v[k] === 'object' ? Object.assign({}, v[k]) : null;
        if (a && a.id == null) a.id = k;
        return a;
      }).filter(Boolean);
    }
    return [];
  }
  function countReview() {
    var n = 0, list = attempts();
    for (var i = 0; i < list.length; i++) if (flagged(list[i]) || lowScore(list[i])) n++;
    return n;
  }
  function refresh() { return { points: gisBalance(), review: countReview() }; }

  /* ------------------------------------------------------------------ *
   * Footer markup and scoped CSS
   * ------------------------------------------------------------------ */
  function footerHtml() {
    /* No header routes to link back to: the footer only exposes on-device
       progress, the privacy notice and a visible "Report a problem" link to
       the existing feedback form (the same URL feedback-link.js injects). */
    var fb = (window.BizFeedbackLink && window.BizFeedbackLink.URL) || '';
    return '<p><span>EcBiz · IGCSE Business</span>' +
      '<a href="#info/about">About</a>' +
      '<a href="#tool/progress">My progress</a>' +
      '<a href="../../../privacy.html">Privacy notice</a>' +
      (fb ? '<a href="' + esc(fb) + '" target="_blank" rel="noopener noreferrer" title="Opens an external Google Form in a new tab" data-biz-report>Report a problem</a><small>(opens an external form)</small>' : '') +
      '</p>';
  }
  function injectCss() {
    if (state.css || $('#biz-chrome-css')) { state.css = true; return; }
    var css = [
      '.biz-chrome-footer{padding:10px 16px;border-top:1px solid var(--line);background:var(--glass);text-align:center;font-size:13px;color:var(--ink-2)}',
      '.biz-chrome-footer p{margin:0;display:flex;flex-wrap:wrap;gap:0 14px;align-items:center;justify-content:center}',
      '.biz-chrome-footer a{display:inline-flex;align-items:center;min-height:44px;padding:0 2px;color:var(--accent);text-decoration:underline}',
      '.biz-chrome-footer small{font-size:11px;color:var(--muted,var(--ink-3));margin-left:4px}',
      '.biz-chrome-footer strong{color:var(--ink);font-weight:500}'
    ].join('\n');
    var style = document.createElement('style');
    style.id = 'biz-chrome-css';
    style.textContent = css;
    (document.head || document.documentElement).appendChild(style);
    state.css = true;
  }

  function resolve(target, fallbackSelector, create) {
    var el = null;
    if (target) {
      if (typeof target === 'string') { try { el = $(target); } catch (e) { el = document.getElementById(target); } }
      else if (target.nodeType === 1) el = target;
    }
    if (!el && fallbackSelector) el = $(fallbackSelector);
    if (!el && create) {
      el = create();
      /* Only nodes we actually created (marked by the factory) may be removed
         by destroy(); the factory may also return an existing footer. */
      if (el && el.getAttribute && el.getAttribute('data-biz-created') !== null) state.created.push(el);
    }
    return el;
  }
  function ready(fn) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn, { once: true });
    else fn();
  }

  var api = {
    configure: function () { return api; },
    renderFooter: function (target) {
      ready(function () {
        if (state.footer) return;
        injectCss();
        var host = resolve(target, '#biz-chrome-footer', function () {
          var f = document.createElement('footer');
          f.className = 'biz-chrome-footer'; f.id = 'biz-chrome-footer'; f.setAttribute('data-biz-created', '');
          document.body.appendChild(f);
          return f;
        });
        if (!host) return;
        state.footer = host;
        host.classList.add('biz-chrome-footer');
        host.insertAdjacentHTML('beforeend', footerHtml());
        refresh();
      });
      return api;
    },
    refresh: refresh,
    countReview: countReview,
    balance: gisBalance,
    routes: function () { return {}; },
    destroy: function () {
      state.created.forEach(function (el) { if (el.parentNode) el.parentNode.removeChild(el); });
      state.created = []; state.footer = null; state.css = false;
      return api;
    }
  };

  window.BizChrome = api;

  /* Business naming and reachability in shared widgets we do not own:
     1. Fresh Game pack: label the subject "Business" (not "Business Studies").
     2. GIS Points panel: the Business row used to say "Business Studies" and
        point at the old workspace URL (business.html?open=checklist). Point it
        straight at the learn site and call it "Business". */
  (function () {
    if (typeof window === 'undefined' || typeof document === 'undefined' || !document.addEventListener) return;
    var src = (document.currentScript && document.currentScript.src) || '';
    var learnUrl = null;
    try { if (src && typeof URL === 'function') learnUrl = new URL('../index.html#start', src).href; } catch (e) { }

    function nameGamePack() {
      try {
        var FC = window.FreshClass;
        if (!FC || typeof FC.register !== 'function' || FC.__bizNameWrapped) return;
        var orig = FC.register;
        FC.register = function (pack) {
          if (pack && pack.id === 'business-studies') { try { pack.name = 'Business'; } catch (e) { } }
          return orig.apply(this, arguments);
        };
        FC.__bizNameWrapped = true;
      } catch (e) { }
    }

    function fixGisLinks() {
      try {
        var list = document.querySelectorAll('dialog.gisp-dialog a[href], .gisp-dialog a[href]');
        for (var i = 0; i < list.length; i++) {
          var a = list[i], h = a.getAttribute('href') || '';
          if (/business\.html(\?|#|$)/.test(h) || (a.textContent || '').trim() === 'Business Studies' && /business/i.test(h)) {
            if (a.textContent !== 'Business') a.textContent = 'Business';
            if (learnUrl && a.getAttribute('href') !== learnUrl) a.setAttribute('href', learnUrl);
          }
        }
      } catch (e) { }
    }

    nameGamePack();
    function start() {
      nameGamePack();
      fixGisLinks();
      try {
        if (typeof MutationObserver === 'function' && document.body) {
          new MutationObserver(fixGisLinks).observe(document.body, { childList: true, subtree: true });
        }
      } catch (e) { }
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
    else start();
  })();
})();
