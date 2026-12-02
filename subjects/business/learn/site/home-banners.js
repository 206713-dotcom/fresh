/* EcBiz Business: the old overview's progress / boss / MCQ banners, GIS-points badge,
   section revision pack and utility counts, ported into the new learn home.

   This file only ADDS a block to an existing home host. It never clears the host, so the
   live "Carry on where you stopped" resume card (#hmResume) and every other home section
   stay exactly where they are. Every destination is a live hash route of learn/site/app.js.
   FreshPoints is read through balance() only: this module never earns, adjusts or claims
   points and never writes marking/answer data.

   Public API: window.BizHomeBanners = { mount(host), render(host), refresh(host),
                                          unmount(), html(), routes, balance, reviewCount }. */
(function () {
  'use strict';

  var ID = 'bizHomeBanners', CSS_ID = 'biz-home-banners-css';

  var ROUTES = {
    progress: '#tool/progress',
    boss: '#tool/boss',
    drill: '#tool/drill',
    practice: '#practice',
    paper2: '#practice/p2',
    lessons: '#business',
    quiz: '#quiz',
    checklist: '#tool/checklist',
    sheets: '#tool/sheets',
    review: '#tool/review',
    mocks: '#tool/mocks',
    focus: '#tool/focus',
    avatar: '#tool/avatar',
    achievements: '#tool/achievements',
    themes: '#tool/themes'
  };

  /* Ported verbatim from js/app.js:477-496 (sectionOptions + consolidationUrls). Section 6
     intentionally has no consolidation document, matching the old "coming soon" fallback. */
  var SECTIONS = [
    ['1', 'Understanding business activity'],
    ['2', 'People in business'],
    ['3', 'Marketing'],
    ['4', 'Operations management'],
    ['5', 'Financial information and decisions'],
    ['6', 'External influences on business activity']
  ];
  var CONSOLIDATION = {
    '1': 'https://docs.google.com/document/d/1vhY8qBmVvCjDHAq8BbR1SblXaNw8lv5hrxvEcioENOw/edit?tab=t.0',
    '2': 'https://docs.google.com/document/d/1CPrZbJA-8uhA_tP45FKHjo3pWFHPYnE2q7zL--IYPT8/edit?tab=t.0',
    '3': 'https://docs.google.com/document/d/1Qc3OYlT0VTAUUckaefMS7ynq3h41SvmqpdaZZBf_yWM/edit?tab=t.0',
    '4': 'https://docs.google.com/document/d/141lWIHYvK53CSvJDF9SfmAjYvqRA0MKgX_-ixOUT58A/edit?tab=t.0',
    '5': 'https://docs.google.com/document/d/1PdKDA-jKsDHv-ndiCXo4Ema7J-YQwkOznqjDIYWDlIs/edit?tab=t.0'
  };

  var ICON = {
    chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4v16h16"/><path d="m7 15 4-5 3 3 5-7"/></svg>',
    sword: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m14 5 5 5M4 20l7-7M9 7l8 8M6 4l4 4-5 5-4-4z"/></svg>',
    target: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/></svg>',
    file: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M9 9h6M9 13h4"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'
  };

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }
  function q(sel, root) { try { return (root || document).querySelector(sel); } catch (e) { return null; } }
  function qa(sel, root) { try { return [].slice.call((root || document).querySelectorAll(sel)); } catch (e) { return []; } }

  /* A small stylesheet injected once. Only layout rules with a .bhb prefix; colours and
     surfaces come from the site's existing CSS variables, so no CSS file is edited. */
  function ensureCss() {
    if (!document || !document.head || q('#' + CSS_ID)) return;
    var st = document.createElement('style');
    st.id = CSS_ID;
    st.textContent = [
      '.bhb{display:grid;gap:34px;margin-top:36px}',
      '.bhb-banner{display:flex;align-items:center;gap:14px;padding:18px 20px;color:var(--ink);text-decoration:none}',
      '.bhb-banner:hover{background:#fff;color:var(--ink)}',
      '.bhb-banner .bhb-ico{flex:none;width:40px;height:40px;display:grid;place-items:center;border-radius:12px;background:var(--tint,#e6f2fe);color:var(--accent)}',
      '.bhb-banner .bhb-ico svg{width:22px;height:22px}',
      '.bhb-banner .bhb-copy{display:grid;gap:3px;flex:1;min-width:0}',
      '.bhb-banner b{font-weight:500;font-size:18px}',
      '.bhb-banner small{font-size:14px;color:var(--ink-2)}',
      '.bhb-banner .bhb-arrow{display:flex;color:var(--ink-3,var(--ink-2))}',
      '.bhb-banner.is-boss{background:var(--good-tint);border-color:rgba(22,147,90,.28)}',
      '.bhb-banner.is-boss .bhb-ico{background:#fff;color:var(--good,#16935a)}',
      '.bhb-points{display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:12px 16px;border-radius:12px;background:rgba(255,255,255,.72);border:1px solid rgba(255,255,255,.95)}',
      '.bhb-points .bhb-hint{font-size:13px;color:var(--ink-2)}',
      '.bhb-pack-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;align-items:stretch}',
      '.bhb-pack-card{padding:18px;display:flex;flex-direction:column;gap:12px;height:100%}',
      '.bhb-pack-card .bhb-ico{color:var(--accent)}',
      '.bhb-pack-card .bhb-ico svg{width:22px;height:22px}',
      '.bhb-pack-card b{font-weight:500;font-size:16px}',
      '.bhb-pack-card p{margin:0;font-size:14px;color:var(--ink-2)}',
      '.bhb-field{display:grid;gap:5px;font-size:12px;color:var(--ink-2)}',
      '.bhb-field select{width:100%;height:34px;padding:0 8px;border:1px solid var(--line);border-radius:8px;background:#fff;color:var(--ink);font:inherit;font-size:13px}',
      'html.lx-on:root body .bhb-pack-card .chip, .bhb-pack-card .chip{display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%;height:auto;min-height:44px;margin-top:auto;padding:0 16px;border-radius:12px;background:var(--fresh,#203e32);color:#fff;font-weight:600;border:0;text-decoration:none;cursor:pointer}',
      'html.lx-on:root body .bhb-pack-card .chip:hover, .bhb-pack-card .chip:hover{filter:brightness(.92)}',
      'html.lx-on:root body .bhb-pack-card .chip:focus-visible, .bhb-pack-card .chip:focus-visible{outline:2px solid var(--fresh,#203e32);outline-offset:2px}',
      '.bhb-pack-card .chip svg{width:16px;height:16px;flex:none;stroke:currentColor}',
      'html.lx-on:root body .bhb-pack-card .chip[aria-disabled="true"], .bhb-pack-card .chip[aria-disabled="true"]{background:var(--line,#e6eaf0);color:var(--ink-2);cursor:not-allowed;pointer-events:none}',
      '.bhb-counts,.bhb-utilbtns{display:flex;flex-wrap:wrap;gap:8px;align-items:center}',
      '.bhb-counts .chip{display:inline-flex;align-items:baseline;gap:6px}',
      '.bhb-counts .chip,.bhb-utilbtns .chip{height:32px;min-height:32px}',
      '.bhb-counts b{font-variant-numeric:tabular-nums;color:var(--accent)}',
      '.sr{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}',
      '@media(max-width:760px){.bhb-pack-grid{grid-template-columns:1fr}}'
    ].join('\n');
    document.head.appendChild(st);
  }

  /* ---------- read-only FreshPoints balance ---------- */
  function balance() {
    try {
      if (window.FreshPoints && typeof window.FreshPoints.balance === 'function') {
        var n = Number(window.FreshPoints.balance());
        return isFinite(n) ? n : 0;
      }
    } catch (e) { }
    return 0;
  }
  function fmt(n) {
    try { return new Intl.NumberFormat('en-GB').format(n); } catch (e) { return String(n); }
  }

  /* Prefer the live review badge from chrome.js; fall back to the old workspace key. */
  function reviewCount() {
    try {
      if (window.BizChrome && typeof window.BizChrome.countReview === 'function') {
        return Number(window.BizChrome.countReview()) || 0;
      }
    } catch (e) { }
    try {
      var raw = window.localStorage.getItem('ecbiz_mcq_review'), v = raw === null ? {} : JSON.parse(raw);
      return v && typeof v === 'object' && !Array.isArray(v) ? Object.keys(v).length : 0;
    } catch (e) { return 0; }
  }

  function options(selected) {
    return SECTIONS.map(function (s) {
      return '<option value="' + s[0] + '"' + (s[0] === String(selected) ? ' selected' : '') +
        '>Section ' + s[0] + ' — ' + esc(s[1]) + '</option>';
    }).join('');
  }

  function html() {
    return '' +
      '<section class="hm-sec bhb-banners" aria-label="Business study tools">' +
        '<header><p class="kicker">Your workspace</p><h2>Keep going with Business.</h2></header>' +
        '<a class="bhb-banner panel progress-overview-link" href="' + ROUTES.progress + '" data-bhb="progress">' +
          '<span class="bhb-ico">' + ICON.chart + '</span>' +
          '<span class="bhb-copy"><b>My progress</b><small>View your marks, skills breakdown, saved answers and CSV download.</small></span>' +
          '<span class="bhb-arrow">' + ICON.arrow + '</span>' +
        '</a>' +
        '<a class="bhb-banner panel boss-overview-button is-boss" href="' + ROUTES.boss + '" data-bhb="boss">' +
          '<span class="bhb-ico">' + ICON.sword + '</span>' +
          '<span class="bhb-copy"><b>Boss Battle</b><small>Fight with Business questions and earn GIS Points.</small></span>' +
          '<span class="bhb-arrow">' + ICON.arrow + '</span>' +
        '</a>' +
        '<a class="bhb-banner panel business-mcq-link" href="' + ROUTES.drill + '" data-bhb="drill">' +
          '<span class="bhb-ico">' + ICON.target + '</span>' +
          '<span class="bhb-copy"><b>MCQ Knowledge Practice</b><small>Chapter Active Recall Drills — 12,000 syllabus MCQs across all six sections, with instant feedback and a Wrong-Only mode.</small></span>' +
          '<span class="bhb-arrow">' + ICON.arrow + '</span>' +
        '</a>' +
        '<div class="bhb-points">' +
          '<span class="chip biz-coin" title="Shared GIS Points balance"><span aria-hidden="true">✦</span><b data-biz-gis-points data-ec-coins>0</b><span class="sr"> GIS Points</span></span>' +
          '<span class="bhb-hint">Your shared Fresh balance — read only here.</span>' +
        '</div>' +
      '</section>' +

      '<section class="hm-sec bhb-pack" aria-labelledby="bhbPackTitle">' +
        '<header><p class="kicker">Revision pack</p><h2 id="bhbPackTitle">Section revision pack</h2></header>' +
        '<div class="bhb-pack-grid">' +
          '<div class="panel bhb-pack-card">' +
            '<span class="bhb-ico">' + ICON.file + '</span>' +
            '<b>Chapter Summary</b>' +
            '<p>A full visual summary of each section — every topic, key idea, diagram and exam takeaway.</p>' +
            '<a class="chip" href="' + ROUTES.sheets + '">Open chapter summaries ' + ICON.arrow + '</a>' +
          '</div>' +
          '<div class="panel bhb-pack-card">' +
            '<span class="bhb-ico">' + ICON.chart + '</span>' +
            '<b>Section Diagrams</b>' +
            '<p>Interactive diagrams for each section. Choose a section below.</p>' +
            '<label class="bhb-field"><span>Choose a section</span><select data-bhb="diagramSection" aria-label="Choose which section diagram to open">' + options('1') + '</select></label>' +
            '<button type="button" class="chip" data-bhb="diagramOpen">Open diagram ' + ICON.arrow + '</button>' +
          '</div>' +
          '<div class="panel bhb-pack-card">' +
            '<span class="bhb-ico">' + ICON.book + '</span>' +
            '<b>Consolidation Documents</b>' +
            '<p>Official consolidation sheet for the section you pick.</p>' +
            '<label class="bhb-field"><span>Choose a section</span><select data-bhb="consolidationSection" aria-label="Choose which section’s consolidation document to open">' + options('1') + '</select></label>' +
            '<a class="chip" data-bhb="consolidationLink" href="' + CONSOLIDATION['1'] + '" target="_blank" rel="noopener noreferrer">Open consolidation document ' + ICON.arrow + '</a>' +
          '</div>' +
        '</div>' +
      '</section>' +

      '<section class="hm-sec bhb-utils" aria-label="Study utilities">' +
        '<header><p class="kicker">At a glance</p><h2>Study utilities.</h2></header>' +
        '<div class="bhb-counts">' +
          '<a class="chip" href="' + ROUTES.lessons + '"><b>24</b> Lessons</a>' +
          '<a class="chip" href="' + ROUTES.practice + '"><b>6,000</b> Paper 1 cases</a>' +
          '<a class="chip" href="' + ROUTES.paper2 + '"><b>3,000</b> Paper 2 case studies</a>' +
          '<a class="chip" href="' + ROUTES.drill + '"><b>12,000</b> MCQs</a>' +
          '<a class="chip" href="' + ROUTES.review + '"><b data-bhb-review-count hidden>0</b> Review</a>' +
        '</div>' +
        '<div class="bhb-utilbtns">' +
          '<a class="chip" href="' + ROUTES.focus + '">Study Space</a>' +
          '<a class="chip" href="' + ROUTES.avatar + '">Avatar</a>' +
          '<a class="chip" href="' + ROUTES.achievements + '">Achievements</a>' +
          '<a class="chip" href="' + ROUTES.themes + '">Themes</a>' +
        '</div>' +
      '</section>';
  }

  function setConsolidation(root) {
    var sel = q('[data-bhb="consolidationSection"]', root), link = q('[data-bhb="consolidationLink"]', root);
    if (!sel || !link) return;
    var url = CONSOLIDATION[sel.value];
    if (url) {
      link.setAttribute('href', url);
      link.innerHTML = 'Open consolidation document ' + ICON.arrow;
      link.removeAttribute('aria-disabled');
    } else {
      link.removeAttribute('href');
      link.innerHTML = 'Consolidation doc coming soon';
      link.setAttribute('aria-disabled', 'true');
    }
  }

  function refresh(host) {
    var root = typeof host === 'string' ? q(host) : (host || q('#' + ID));
    if (!root) return null;
    qa('[data-biz-gis-points]', root).forEach(function (el) {
      el.textContent = fmt(balance());
      el.setAttribute('aria-label', fmt(balance()) + ' GIS Points');
    });
    var n = reviewCount(), badge = q('[data-bhb-review-count]', root);
    if (badge) {
      badge.textContent = n > 99 ? '99+' : String(n);
      badge.hidden = !n;
    }
    setConsolidation(root);
    return root;
  }

  function wire(root) {
    if (!root || root.dataset && root.dataset.bhbWired) return;
    if (root.dataset) root.dataset.bhbWired = '1';
    root.addEventListener('click', function (e) {
      if (!e.target || !e.target.closest) return;
      var btn = e.target.closest('[data-bhb="diagramOpen"]');
      if (!btn) return;
      var sel = q('[data-bhb="diagramSection"]', root);
      var code = (sel && sel.value) || '1';
      /* The live study site renders section diagrams inside the chapter-summary sheets
         tool (old openSectionDiagram() fell back to the sections view). */
      try { window.location.hash = ROUTES.sheets + '/' + code; } catch (err) { }
    });
    root.addEventListener('change', function (e) {
      if (!e.target || !e.target.getAttribute) return;
      if (e.target.getAttribute('data-bhb') === 'consolidationSection') setConsolidation(root);
    });
  }

  function mount(host) {
    var target = typeof host === 'string' ? q(host) : (host || q('#homeMore'));
    if (!target) return null;
    ensureCss();
    var box = q('#' + ID, target);
    if (!box) {
      box = document.createElement('div');
      box.id = ID;
      box.className = 'bhb';
      box.setAttribute('data-biz-home-banners', '');
      /* Append only: #hmResume ("Carry on where you stopped") and every other home
         section are left untouched. mount() is safe to call on every home render. */
      target.appendChild(box);
      box.innerHTML = html();
      wire(box);
    }
    return refresh(box);
  }
  function render(host) { return mount(host); }
  function unmount() {
    var box = q('#' + ID);
    if (box && box.parentNode) box.parentNode.removeChild(box);
    return null;
  }

  window.BizHomeBanners = {
    mount: mount,
    render: render,
    refresh: refresh,
    unmount: unmount,
    html: html,
    routes: ROUTES,
    balance: balance,
    reviewCount: reviewCount
  };
})();
