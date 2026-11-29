/* EcBiz Business — F9 header + footer chrome for the learn site.
 *
 * Port of the old workspace's sticky-header furniture and footer (js/app.js
 * `shell()`, lines 135–276) into the new hash-routed study site. This file is
 * dependency-free: it never fetches anything, never calls the old `EC` API and
 * never creates a CSS/font/icon dependency. It reads the shared GIS wallet via
 * the documented `window.FreshPoints` API already loaded by learn/index.html
 * (lines 4–5) and reads attempts via `window.BizHistory` when that module is
 * present, with a localStorage fallback.
 *
 * Public API (window.BizChrome):
 *   mount(target)        – build the header controls + mobile drawer. Idempotent.
 *   renderFooter(target) – build the footer. Idempotent.
 *   refresh()            – re-read the GIS and review badges (call after a mark).
 *   configure({routes})  – override any hash route (see ROUTES below).
 *   destroy()            – remove listeners and the nodes this module created.
 *   countReview()        – the documented review count (see below).
 *
 * Mount hooks (add to learn/index.html, or let mount() find the fallbacks):
 *   <div id="biz-chrome-header"></div> inside <header class="bar" id="bar">;
 *   <footer id="biz-chrome-footer"></footer> before </body>.
 *   Fallbacks: mount() uses #bar if the header hook is absent, and creates a
 *   <footer id="biz-chrome-footer"> at the end of <body> if the footer hook is
 *   absent. Nothing in index.html or app.js has to change for the script to work.
 *
 * REVIEW COUNT — definition used by [data-biz-review-count]:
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
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var esc = function (v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); };
  var fmt = (function () { try { return new Intl.NumberFormat('en-GB'); } catch (e) { return { format: function (n) { return String(n); } }; } })();
  var storeGet = function (k, d) { try { var v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } };
  var POINTS_EVENT = 'fresh:gis-points-change';

  /* Canonical new-route map. These are the hash routes that exist in
     learn/site/app.js today (vBoard = #business, vTerms = #terms, vFilms =
     #films, cards = #flashcards, BizTools 'sheets' = #tool/sheets). If the
     merge agent adds the shorter conceptual routes (#sections, #glossary,
     #videos, #sheets), call configure({routes:{sections:'#sections', ...}}). */
  var ROUTES = {
    sections: '#business',
    glossary: '#terms',
    flashcards: '#flashcards',
    videos: '#films',
    sheets: '#tool/sheets',
    checklist: '#tool/checklist',
    compare: '#tool/compare/',
    papers: '#tool/papers',
    progress: '#tool/progress',
    review: '#tool/review',
    marker: '#tool/marker',
    themes: '#tool/themes',
    achievements: '#tool/achievements',
    boss: '#tool/boss',
    focus: '#tool/focus',
    drill: '#tool/drill',
    mocks: '#tool/mocks',
    practice: '#practice',
    paper2: '#practice/p2',
    quiz: '#quiz',
    terms: '#terms',
    export: '#info/export',
    sources: '#info/sources',
    help: '#info/help'
  };
  var route = function (key, arg) { return (ROUTES[key] || '#business') + (arg == null ? '' : String(arg)); };

  var SECTIONS = [
    ['1', 'Business activity, ownership, objectives'],
    ['2', 'Motivation, structure, people, communication'],
    ['3', 'Marketing mix, research, strategy'],
    ['4', 'Production, costs, quality, location'],
    ['5', 'Finance, cash flow, accounts, ratios'],
    ['6', 'Economy, ethics, global trade']
  ];
  var THEMES = [
    ['daylight', 'Daylight'], ['midnight', 'Midnight'], ['sepia', 'Vintage Scholar'],
    ['blueprint', 'Blueprint'], ['sakura', 'Sakura']
  ];

  var ICON = {
    chevron: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    cpu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="7" y="7" width="10" height="10" rx="2"/><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"/></svg>',
    palette: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a9 9 0 1 0 0 18h1.5a2.5 2.5 0 0 0 0-5H12a2 2 0 0 1 0-4h1a8 8 0 0 0 0-16z"/></svg>'
  };

  var state = { header: null, footer: null, created: [], css: false, open: null, wired: false, mounted: false };

  /* ------------------------------------------------------------------ *
   * Data: GIS balance and review count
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
  function refresh() {
    var bal = fmt.format(gisBalance()), n = countReview();
    $$('[data-biz-gis-points]').forEach(function (g) { g.textContent = bal; g.setAttribute('aria-label', bal + ' GIS Points'); });
    $$('[data-biz-review-count]').forEach(function (b) { b.textContent = n > 99 ? '99+' : String(n); b.hidden = !n; });
    var a = $('#aiNavLabel');
    if (a) {
      var s = null;
      try { if (window.EC && window.EC.ai && typeof window.EC.ai.state === 'function') s = window.EC.ai.state(); } catch (e) { }
      a.textContent = s ? (s.loading ? 'AI ' + (s.percent || 0) + '%' : s.ready ? 'AI ready' : 'Local AI') : 'Local AI';
    }
    var t = $('#themeMenuBtn [data-biz-label]');
    if (t) {
      var id = storeGet('ecbiz_theme', 'daylight');
      var name = id;
      for (var k = 0; k < THEMES.length; k++) if (THEMES[k][0] === id) name = THEMES[k][1];
      t.textContent = name;
    }
    return { points: gisBalance(), review: n };
  }

  /* ------------------------------------------------------------------ *
   * Markup
   * ------------------------------------------------------------------ */
  function item(label, hint, href, extraCls) {
    var tag = href ? 'a href="' + esc(href) + '"' : 'button type="button"';
    return '<' + tag + ' class="biz-menu-item' + (extraCls ? ' ' + extraCls : '') + '" role="menuitem">' +
      '<span>' + esc(label) + '</span>' + (hint ? '<small>' + esc(hint) + '</small>' : '') + '</' + (href ? 'a' : 'button') + '>';
  }
  function syllabusMenu() {
    return item('0264 Syllabus Checklist', 'Rate and track every syllabus point', route('checklist')) +
      item('Sections & Chapters (1–6)', 'Syllabus overview for every section', route('sections')) +
      '<button type="button" class="biz-menu-item biz-sub-toggle" role="menuitem" aria-haspopup="true" aria-expanded="false"><span>Advantages &amp; Disadvantages</span><small>Choose a section</small></button>' +
      '<div class="biz-sub" id="bizCompareSections" hidden>' + SECTIONS.map(function (s) {
        return item('Section ' + s[0], s[1], route('compare', s[0]));
      }).join('') + '</div>';
  }
  function resourceMenu() {
    return item('0264 Glossary', 'Cambridge syllabus definitions', route('glossary')) +
      item('Past Papers & Archive', 'Cambridge specimen papers and mark schemes', route('papers')) +
      item('My progress', 'Your evaluated answers', route('progress')) +
      item('Flashcards', 'Spaced review of every term', route('flashcards')) +
      item('One-page sheets', 'Every topic on one page', route('sheets')) +
      item('Export progress', 'Download your local records as a CSV', route('export')) +
      item('Sources & coverage', 'What is official, what is practice', route('sources')) +
      item('Help', 'A short guide to using EcBiz', route('help')) +
      '<a class="biz-menu-item biz-feedback" role="menuitem" data-biz-feedback="" href="https://forms.gle/6X2CAR1LkSQGRBx68" target="_blank" rel="noopener noreferrer" title="Feedback / bug report (opens in a new tab)" aria-label="Feedback / bug report — opens in a new tab"><span>💡 Feedback / bug report</span><small>Report a bug or send a suggestion ↗</small></a>';
  }
  function aiMenu() {
    return '<p class="biz-menu-note">Local WebGPU grader · Qwen 3 0.6B · ~650 MB. Model loading and marking live inside the AI marker.</p>' +
      item('Open AI marker', 'Mark any answer with the local or instant examiner', route('marker')) +
      item('Mock exams', 'Timed Paper 1 and Paper 2 mocks', route('mocks'));
  }
  function themeMenu() {
    /* The theme shop module (views/themes.js) reads the `theme=` hash hint and
       applies it only when already unlocked; the `open=` form is the one the
       current router parses. Both are kept here without duplicating theme code. */
    var hint = route('themes').indexOf('tool/') > -1 ? '#tool/open=themes&theme=' : route('themes') + '&theme=';
    return item('Open theme shop', 'Daylight, Midnight, Vintage Scholar, Blueprint, Sakura', route('themes')) +
      THEMES.map(function (t) { return item(t[1], 'Apply this theme', hint + t[0]); }).join('');
  }
  function dropdown(id, label, iconKey, menuId, html, cls) {
    return '<div class="biz-dropdown ' + (cls || '') + '">' +
      '<button type="button" id="' + id + '" class="tool biz-menu-btn" data-biz-dropdown="' + menuId + '"' +
      ' aria-haspopup="true" aria-expanded="false" aria-controls="' + menuId + '">' +
      (iconKey ? ICON[iconKey] : '') + '<span data-biz-label>' + esc(label) + '</span>' + ICON.chevron + '</button>' +
      '<div id="' + menuId + '" class="panel biz-menu" role="menu" aria-label="' + esc(label) + '" hidden>' + html + '</div></div>';
  }
  function drawerGroup(title, body) { return '<div class="biz-drawer-group">' + esc(title) + '</div>' + body; }
  function drawerItem(label, href, badge, extraCls) {
    return '<a class="biz-drawer-item' + (extraCls ? ' ' + extraCls : '') + '" href="' + esc(href) + '"><span>' + esc(label) + '</span>' + (badge || '') + '</a>';
  }
  function drawerHtml() {
    var review = '<small class="biz-pill" data-biz-review-count data-ec-review-count hidden></small>';
    var sections = SECTIONS.map(function (s) { return drawerItem('Section ' + s[0] + ' · ' + s[1], '#s' + s[0], '', 'biz-drawer-sub'); }).join('');
    return drawerGroup('Study',
      drawerItem('Interactive lessons', route('sections'), '<small class="biz-pill">24</small>') +
      drawerItem('Topical questions (Paper 1)', route('practice')) +
      drawerItem('Paper 2 practice', route('paper2'), '<small class="biz-pill">Sets 1–100</small>') +
      drawerItem('Daily challenge & quick quiz', route('quiz')) +
      drawerItem('MCQ drills', route('drill'), '<small class="biz-pill">12,000</small>') +
      drawerItem('Mock exam', route('mocks'), '<small class="biz-pill">P1 / P2</small>') +
      drawerItem('Review mistakes', route('review'), review) +
      drawerItem('Boss battle', route('boss'))) +
      drawerGroup('Syllabus',
        drawerItem('0264 Syllabus checklist', route('checklist')) +
        drawerItem('Sections & Chapters (1–6)', route('sections')) +
        sections +
        '<details class="biz-drawer-details"><summary>Advantages & Disadvantages</summary><div>' +
        SECTIONS.map(function (s) { return drawerItem('Section ' + s[0], route('compare', s[0]), '', 'biz-drawer-sub'); }).join('') +
        '</div></details>' +
        drawerItem('One-page sheets', route('sheets')) +
        drawerItem('Glossary', route('glossary')) +
        drawerItem('Flashcards', route('flashcards'))) +
      drawerGroup('Your work',
        drawerItem('My progress', route('progress')) +
        drawerItem('Past papers & archive', route('papers')) +
        drawerItem('AI marker', route('marker')) +
        drawerItem('Theme shop', route('themes')) +
        drawerItem('Achievements', route('achievements')) +
        drawerItem('Study space', route('focus')) +
        '<p class="biz-drawer-foot">Progress stays in this browser. Clearing site data removes it.</p>');
  }
  function headerHtml() {
    var desktop = '<div class="biz-desktop">' +
      '<a class="tool biz-mock" href="' + esc(route('mocks')) + '">Mock exam</a>' +
      dropdown('syllabusMenuBtn', 'Syllabus', '', 'syllabusMenu', syllabusMenu(), 'biz-syllabus') +
      dropdown('resourcesMenuBtn', 'Resources', '', 'resourcesMenu', resourceMenu(), 'biz-resources') +
      dropdown('aiMenuBtn', 'Local AI', 'cpu', 'aiMenu', aiMenu(), 'biz-ai') +
      dropdown('themeMenuBtn', 'Theme', 'palette', 'themeMenu', themeMenu(), 'biz-theme') +
      '</div>';
    return '<div class="biz-chrome">' + desktop +
      '<span class="grow"></span>' +
      '<div class="biz-badges">' +
      '<span class="chip biz-coin" title="Shared GIS Points balance"><span aria-hidden="true">✦</span><b data-biz-gis-points data-ec-coins>0</b><span class="sr"> GIS Points</span></span>' +
      '<a class="chip biz-review" href="' + esc(route('review')) + '" title="Review mistakes">Review <small data-biz-review-count data-ec-review-count hidden></small></a>' +
      '</div>' +
      '<button type="button" id="mobileNavBtn" class="icon-btn biz-drawer-toggle" data-biz-drawer="bizMobileNav"' +
      ' aria-haspopup="true" aria-expanded="false" aria-controls="bizMobileNav" aria-label="Open study navigation">' + ICON.menu + '</button>' +
      '<nav id="bizMobileNav" class="biz-drawer" aria-label="Study navigation" hidden>' + drawerHtml() + '</nav>' +
      '</div>';
  }
  function footerHtml() {
    return '<p>EcBiz · IGCSE Business · <strong>Built by Jayden Tan · 11G</strong> · ' +
      '<a href="' + esc(route('progress')) + '">Progress on this device</a> · ' +
      '<a href="../../../privacy.html">Privacy notice</a></p>';
  }

  /* One small scoped stylesheet, built from the site's own variables. No new
     file, font or icon library; mobile-first (desktop menus appear at 900px). */
  function injectCss() {
    if (state.css || $('#biz-chrome-css')) { state.css = true; return; }
    var css = [
      '.biz-chrome{position:relative;display:flex;align-items:center;gap:6px;flex:1;min-width:0}',
      '.biz-desktop{display:none}',
      '.biz-chrome .grow{flex:1;min-width:4px}',
      '.biz-badges{display:flex;align-items:center;gap:5px;flex:none}',
      '.biz-chrome .chip{height:32px;padding:0 10px;font-size:13px}',
      '.biz-coin{font-variant-numeric:tabular-nums;white-space:nowrap;cursor:default}',
      '.biz-coin b{font-weight:500;margin-left:4px}',
      '.biz-review small{display:inline-block;min-width:18px;margin-left:4px;padding:0 5px;border-radius:999px;background:var(--bad-tint,#fdeceb);color:var(--bad,#cf4338);font:500 11px/18px var(--mono);text-align:center}',
      '.biz-review small[hidden]{display:none}',
      '.biz-menu-btn{gap:5px;height:32px;padding:0 10px;font-size:13px}',
      '.biz-menu-btn svg{width:15px;height:15px}',
      '.biz-menu-btn svg:last-child{transition:transform .18s}',
      '.biz-menu-btn[aria-expanded="true"] svg:last-child{transform:rotate(180deg)}',
      '.biz-dropdown{position:relative}',
      '.biz-menu{position:absolute;top:calc(100% + 6px);left:0;z-index:60;display:grid;gap:2px;width:min(320px,92vw);max-height:70vh;overflow:auto;padding:6px}',
      '.biz-menu[hidden]{display:none}',
      '.biz-menu-item{display:grid;gap:1px;width:100%;padding:8px 10px;border:0;border-radius:10px;background:none;color:var(--ink);font:400 14px/1.3 var(--display);text-align:left;text-decoration:none;cursor:pointer}',
      '.biz-menu-item:hover,.biz-menu-item:focus-visible{background:var(--tint);color:var(--ink)}',
      '.biz-menu-item small{font-size:12px;color:var(--ink-3)}',
      '.biz-menu-note{margin:4px 8px 8px;font-size:12px;line-height:1.4;color:var(--ink-3)}',
      '.biz-pill{display:inline-block;min-width:18px;padding:0 5px;border-radius:999px;background:var(--tint);color:var(--ink-2);font:500 11px/18px var(--mono);text-align:center}',
      '.biz-pill[hidden]{display:none}',
      '.biz-sub{display:grid;gap:1px;margin:2px 0 4px 8px;padding-left:6px;border-left:1px solid var(--line)}',
      '.biz-sub[hidden]{display:none}',
      '.biz-drawer-toggle{flex:none;width:36px;height:36px}',
      '.biz-drawer{position:absolute;top:calc(100% + 8px);left:0;right:0;z-index:55;max-height:calc(100dvh - var(--bar) - 16px);overflow-y:auto;overscroll-behavior:contain;padding:8px 14px 18px;background:var(--paper);border:1px solid var(--line);border-radius:var(--r);box-shadow:var(--shadow)}',
      '.biz-drawer[hidden]{display:none}',
      '.biz-drawer-group{margin:12px 2px 4px;font:500 11px/1.2 var(--display);letter-spacing:.14em;text-transform:uppercase;color:var(--ink-3)}',
      '.biz-drawer-item{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:7px 9px;border-radius:10px;color:var(--ink-2);font-size:14px;text-decoration:none}',
      '.biz-drawer-item:hover,.biz-drawer-item:focus-visible{background:var(--tint);color:var(--ink)}',
      '.biz-drawer-sub{font-size:13px;color:var(--ink-3);padding-left:18px}',
      '.biz-drawer-details{margin:2px 0}',
      '.biz-drawer-details summary{padding:7px 9px;border-radius:10px;font-size:14px;color:var(--ink-2);cursor:pointer}',
      '.biz-drawer-details summary:hover{background:var(--tint)}',
      '.biz-drawer-foot{margin:10px 9px 0;font-size:12px;color:var(--ink-3)}',
      '.biz-chrome-footer{padding:16px 20px;border-top:1px solid var(--line);background:var(--glass);text-align:center;font-size:13px;color:var(--ink-2)}',
      '.biz-chrome-footer p{margin:0}',
      '.biz-chrome-footer a{color:var(--accent);text-decoration:underline}',
      '.biz-chrome-footer strong{color:var(--ink);font-weight:500}',
      '@media(min-width:900px){.biz-desktop{display:flex;align-items:center;gap:4px}.biz-drawer-toggle{display:none}.biz-drawer{display:none!important}}',
      /* Below the desktop breakpoint #bar is flex-wrap:wrap. Without this the
         chrome shares the last line with a .tool, is squeezed to ~58px and its
         non-shrinking badges overflow the viewport (scrollWidth 462 at 390).
         Giving it a full flex line keeps the badges and drawer toggle inside
         the bar at 360/390/430; desktop (>=900px) is untouched. */
      '@media(max-width:899px){.biz-chrome{flex:1 1 100%}}',
      '@media(max-width:520px){.biz-chrome .biz-coin span.sr{display:none}.biz-chrome .biz-review{font-size:12px}}',
      '@media(prefers-reduced-motion:reduce){.biz-menu-btn svg:last-child{transition:none}}'
    ].join('\n');
    var style = document.createElement('style');
    style.id = 'biz-chrome-css';
    style.textContent = css;
    (document.head || document.documentElement).appendChild(style);
    state.css = true;
  }

  /* ------------------------------------------------------------------ *
   * Dropdown / drawer behaviour: aria-haspopup, aria-expanded, Esc,
   * outside click, focus return.
   * ------------------------------------------------------------------ */
  function close(returnFocus) {
    var o = state.open;
    state.open = null;
    if (!o) return;
    o.panel.hidden = true;
    o.trigger.setAttribute('aria-expanded', 'false');
    if (o.trigger.id === 'mobileNavBtn') {
      o.trigger.innerHTML = ICON.menu;
      o.trigger.setAttribute('aria-label', 'Open study navigation');
    }
    if (returnFocus && o.trigger.isConnected) { try { o.trigger.focus({ preventScroll: true }); } catch (e) { o.trigger.focus(); } }
  }
  function open(trigger, panel) {
    if (state.open && state.open.panel === panel) { close(true); return; }
    close(false);
    state.open = { trigger: trigger, panel: panel };
    panel.hidden = false;
    trigger.setAttribute('aria-expanded', 'true');
    if (trigger.id === 'mobileNavBtn') {
      trigger.innerHTML = ICON.close;
      trigger.setAttribute('aria-label', 'Close study navigation');
    }
    var first = panel.querySelector('a,button,summary');
    if (first) { try { first.focus({ preventScroll: true }); } catch (e) { } }
  }
  function onDocClick(e) {
    var t = e.target;
    if (!t || !t.closest) return;
    var toggle = t.closest('[data-biz-dropdown],[data-biz-drawer]');
    if (toggle) {
      e.preventDefault();
      var panel = document.getElementById(toggle.getAttribute('data-biz-dropdown') || toggle.getAttribute('data-biz-drawer'));
      if (panel) open(toggle, panel);
      return;
    }
    var coin = t.closest('.biz-coin');
    if (coin) {
      /* Reuse the dialog gis-points.js already mounts; no second wallet UI. */
      var fpTrigger = $('[data-gis-points-trigger]');
      if (fpTrigger) { e.preventDefault(); fpTrigger.click(); }
      return;
    }
    var sub = t.closest('.biz-sub-toggle');
    if (sub) {
      e.preventDefault();
      var box = document.getElementById('bizCompareSections');
      if (box) {
        var show = box.hidden;
        box.hidden = !show;
        sub.setAttribute('aria-expanded', show ? 'true' : 'false');
      }
      return;
    }
    var link = t.closest('.biz-menu a, .biz-drawer a');
    if (link) { close(false); return; }
    if (state.open && state.open.panel && !state.open.panel.contains(t) && t !== state.open.trigger) close(false);
  }
  function onKey(e) {
    if (e.key !== 'Escape' || !state.open) return;
    e.preventDefault();
    e.stopPropagation();
    close(true);
  }
  function onStorage(e) {
    if (!e || e.key === 'biz.history' || e.key === 'fresh:gis-points:v1' || e.key === null || e.key === 'ecbiz_theme') refresh();
  }
  function wire() {
    if (state.wired) return;
    state.wired = true;
    document.addEventListener('click', onDocClick);
    document.addEventListener('keydown', onKey, true);
    window.addEventListener('storage', onStorage);
    window.addEventListener('hashchange', refresh);
    document.addEventListener('biz:history-change', refresh);
    document.addEventListener('fresh-science-ready', refresh);
    try { window.addEventListener((window.FreshPoints && window.FreshPoints.changeEvent) || POINTS_EVENT, refresh); }
    catch (e) { window.addEventListener(POINTS_EVENT, refresh); }
    if (window.EC && window.EC.ai && typeof window.EC.ai.onChange === 'function') {
      try { window.EC.ai.onChange(refresh); } catch (e) { }
    }
  }
  function unwire() {
    if (!state.wired) return;
    state.wired = false;
    document.removeEventListener('click', onDocClick);
    document.removeEventListener('keydown', onKey, true);
    window.removeEventListener('storage', onStorage);
    window.removeEventListener('hashchange', refresh);
    document.removeEventListener('biz:history-change', refresh);
    document.removeEventListener('fresh-science-ready', refresh);
    try { window.removeEventListener((window.FreshPoints && window.FreshPoints.changeEvent) || POINTS_EVENT, refresh); } catch (e) { }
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
         by destroy(); the factory may also return an existing #bar. */
      if (el && el.getAttribute && el.getAttribute('data-biz-created') !== null) state.created.push(el);
    }
    return el;
  }
  function ready(fn) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn, { once: true });
    else fn();
  }

  var api = {
    configure: function (opts) {
      if (opts && opts.routes && typeof opts.routes === 'object') {
        Object.keys(opts.routes).forEach(function (k) { ROUTES[k] = String(opts.routes[k]); });
      }
      refresh();
      return api;
    },
    mount: function (target) {
      ready(function () {
        if (state.header) return;
        injectCss();
        var host = resolve(target, '#biz-chrome-header', function () {
          var bar = $('#bar');
          if (bar) return bar;
          var h = document.createElement('header');
          h.className = 'bar biz-chrome-bar'; h.id = 'biz-chrome-header'; h.setAttribute('data-biz-created', '');
          var v = $('#view');
          if (v && v.parentNode) v.parentNode.insertBefore(h, v); else document.body.insertBefore(h, document.body.firstChild);
          return h;
        });
        if (!host) return;
        state.header = host;
        host.insertAdjacentHTML('beforeend', headerHtml());
        state.mounted = true;
        wire();
        refresh();
      });
      return api;
    },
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
        wire();
        refresh();
      });
      return api;
    },
    refresh: refresh,
    countReview: countReview,
    balance: gisBalance,
    routes: function () { return Object.assign({}, ROUTES); },
    destroy: function () {
      close(false);
      unwire();
      var h = $('.biz-chrome'), d = $('#bizMobileNav');
      if (h && h.parentNode) h.parentNode.removeChild(h);
      if (d && d.parentNode) d.parentNode.removeChild(d);
      state.created.forEach(function (el) { if (el.parentNode) el.parentNode.removeChild(el); });
      state.created = []; state.header = null; state.footer = null; state.mounted = false; state.wired = false;
      return api;
    }
  };

  window.BizChrome = api;
})();
