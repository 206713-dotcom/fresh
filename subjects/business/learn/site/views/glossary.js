/* EcBiz Business: native full Glossary tool for the study site.
   Port of subjects/business/js/views/glossary.js (the old ?open=glossary workspace view),
   kept deliberately distinct from the site's short #terms list. It renders straight into
   the host element: no embedded document, no dependencies, no build step.
   Data: LearnData.load('glossary') (275 terms). Mastery uses LearnData.store
   (ecbiz_glossaryMastered) with the legacy mastered_terms alias; LearnData.raw covers
   older unprefixed values. View state is mirrored into location.hash. */
(function () {
  'use strict';
  window.LearnTools = window.LearnTools || {};

  var STYLE_ID = 'learn-glossary-style';
  var MASTER_KEY = 'glossaryMastered';       /* store -> ecbiz_glossaryMastered */
  var LEGACY_KEY = 'mastered_terms';         /* legacy alias -> ecbiz_mastered_terms */
  var HIDE_KEY = 'glossaryHideMastered';     /* store -> ecbiz_glossaryHideMastered */
  var BASE_HASH = '#tool/open=glossary';
  var STATE_KEYS = ['q', 'unit', 'hide', 'flash', 'card', 'flip'];
  var QUIZLET_URL = 'https://quizlet.com/user/Jayden_TAN53/folders/business-studies-0264';

  /* Full unit values match glossary.json exactly; labels match the original filter UI. */
  var UNITS = [
    ['Unit 1: Understanding business activity', 'Unit 1: Business Activity'],
    ['Unit 2: People in business', 'Unit 2: People in Business'],
    ['Unit 3: Marketing', 'Unit 3: Marketing'],
    ['Unit 4: Operations management', 'Unit 4: Operations Management'],
    ['Unit 5: Financial information and decisions', 'Unit 5: Financial Decisions'],
    ['Unit 6: External influences on business activity', 'Unit 6: External Influences']
  ];

  /* ---------- small ES5 helpers ---------- */
  function esc(v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function lower(v) { return String(v == null ? '' : v).toLowerCase(); }
  function isArray(v) { return Object.prototype.toString.call(v) === '[object Array]'; }
  function has(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }
  function actionNode(root, event) {
    var node = event.target;
    while (node && node !== root && node.getAttribute) { if (node.getAttribute('data-act')) return node; node = node.parentNode; }
    return null;
  }
  function truthy(v) { return v === true || v === 1 || v === '1' || v === 'true'; }

  /* ---------- module-only CSS: site classes do the heavy lifting ---------- */
  function injectStyle() {
    if (document.getElementById(STYLE_ID)) return;
    var s = document.createElement('style');
    s.id = STYLE_ID;
    s.textContent = [
      '.lgf{display:grid;gap:18px}',
      '.lgf .page-head h1{font-size:clamp(30px,3.8vw,46px)}',
      '.lgf .page-head p a{font-weight:500}',
      '.lgf-quizlet{padding:16px 18px;display:flex;flex-wrap:wrap;gap:14px 20px;align-items:center;justify-content:space-between;border-left:4px solid var(--accent)}',
      '.lgf-quizlet .kicker{color:var(--accent)}',
      '.lgf-quizlet p{font:400 15px/1.5 var(--body);color:var(--ink-2);max-width:60em;margin-top:4px}',
      '.lgf-quizlet a{flex:none}',
      '.lgf-bar{padding:14px 16px;display:flex;flex-wrap:wrap;gap:12px 16px;align-items:center}',
      '.lgf-bar input[type=search]{flex:1 1 300px;min-width:220px;height:40px;border:1px solid var(--line);border-radius:10px;padding:0 14px;background:#fff;color:var(--ink);font:400 15px var(--display)}',
      '.lgf-bar input[type=search]::placeholder{color:var(--ink-3)}',
      '.lgf-bar select{height:40px;max-width:100%;border:1px solid var(--line);border-radius:999px;padding:0 14px;background:#fff;color:var(--ink-2);font:500 14px var(--display)}',
      '.lgf-bar label{display:inline-flex;align-items:center;gap:7px;font:500 13px var(--display);color:var(--ink-2);cursor:pointer;white-space:nowrap}',
      '.lgf-bar label input{width:17px;height:17px;accent-color:var(--hue)}',
      '.lgf-count{margin-left:auto;font:500 12.5px var(--mono);color:var(--ink-3);white-space:nowrap}',
      '.lgf-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}',
      '.lgf-card{padding:16px 18px;display:grid;gap:12px;align-content:space-between;border-top:3px solid var(--hue)}',
      '.lgf-card:hover{background:#fff}',
      '.lgf-card-top{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between}',
      '.lgf-ref{font:500 11px var(--mono);letter-spacing:.04em;text-transform:uppercase;color:var(--ink-3)}',
      '.lgf-card h3{font:400 21px/1.25 var(--display);color:var(--hue);margin:10px 0 7px}',
      '.lgf-def{font:400 15.5px/1.55 var(--body);color:var(--ink-2);margin:0}',
      '.lgf-formula,.lgf-note{padding:9px 12px;border-radius:10px;margin-top:10px;font:400 13px/1.5 var(--mono);color:var(--ink);background:#f6f9e8;border:1px solid var(--line-2)}',
      '.lgf-note{font-family:var(--body);background:#fbfde9}',
      '.lgf-tip{font-weight:600;color:var(--hue)}',
      '.lgf-card-foot{border-top:1px solid var(--line);padding-top:10px;display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between;font:500 12px var(--display);color:var(--ink-3)}',
      '.lgf-card-foot a{font-weight:500}',
      '.lgf-master{height:30px;padding:0 11px;font-size:12.5px}',
      '.lgf button.lgf-master.is-on{background:var(--good-tint);border-color:var(--good);color:var(--good)}',
      '.lgf-empty{padding:32px;text-align:center;color:var(--ink-3);font:400 16px/1.5 var(--body)}',
      '.lgf-flash{max-width:720px;margin:0 auto;display:grid;gap:18px}',
      '.lgf-flash-top{display:flex;flex-wrap:wrap;gap:8px;justify-content:space-between;font:500 12.5px var(--mono);color:var(--ink-3)}',
      '.lgf-flip{min-height:320px;padding:24px;border:2px solid var(--hue);border-radius:20px;background:linear-gradient(160deg,#fff,#f6f9e8);display:grid;gap:20px;align-content:space-between;cursor:pointer;transition:border-color .18s}',
      '.lgf-flip:hover{border-color:var(--accent)}',
      '.lgf-flip-top{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between;font:400 12px var(--display);color:var(--ink-3)}',
      '.lgf-flip-top b{font-family:var(--mono);text-transform:uppercase;color:var(--hue)}',
      '.lgf-flip-side{padding:3px 9px;border-radius:99px;background:#fff;border:1px solid var(--line);font-size:11px}',
      '.lgf-flip h2{font:300 clamp(28px,4vw,42px)/1.1 var(--display);color:var(--hue);margin:0 0 8px}',
      '.lgf-flip h3{font:400 22px/1.25 var(--display);color:var(--hue);margin:0 0 10px}',
      '.lgf-flip p{font:400 17px/1.6 var(--body);color:var(--ink);margin:0}',
      '.lgf-flip .lgf-formula,.lgf-flip .lgf-note{margin-top:12px}',
      '.lgf-flip-foot{border-top:1px solid var(--line);padding-top:14px;display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;font-size:12px;color:var(--ink-3)}',
      '.lgf-nav{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between}',
      '.lgf-nav button:disabled{opacity:.4;cursor:default}',
      '.lgf button.is-on{background:var(--fresh, #203e32);border-color:transparent;color:#e4eeb2}',
      '@media (max-width:760px){.lgf-grid{grid-template-columns:minmax(0,1fr)}.lgf-count{margin-left:0}}'
    ].join('\n');
    document.head.appendChild(s);
  }

  /* ---------- hash state: #tool/open=glossary&q=...&unit=...&hide=1&flash=1&card=2&flip=1 ---------- */
  function parseState(text) {
    var out = {}, parts = String(text || '').replace(/^#/, '').split(/[?&]/), i;
    for (i = 0; i < parts.length; i++) {
      var kv = parts[i], at = kv.indexOf('=');
      if (at < 0) continue;
      var k, v;
      try { k = decodeURIComponent(kv.slice(0, at)); v = decodeURIComponent(kv.slice(at + 1)); } catch (e) { continue; }
      if (STATE_KEYS.indexOf(k) >= 0) out[k] = v;
    }
    return out;
  }
  function baseHash() {
    var parts = String(location.hash || '').replace(/^#/, '').split(/[?&]/), keep = [], i;
    for (i = 0; i < parts.length; i++) {
      if (!parts[i]) continue;
      var k = parts[i].split('=')[0];
      try { k = decodeURIComponent(k); } catch (e) { }
      if (STATE_KEYS.indexOf(k) >= 0) continue;
      keep.push(parts[i]);
    }
    return '#' + (keep.join('&') || 'tool/open=glossary');
  }
  function readState(params) {
    var s = parseState(location.hash), k;
    if (typeof params === 'string') {
      var p = parseState(params);
      for (k in p) { if (has(p, k) && !has(s, k)) s[k] = p[k]; }
    } else if (params && typeof params === 'object') {
      var get = typeof params.get === 'function'
        ? function (key) { try { return params.get(key); } catch (e) { return ''; } }
        : function (key) { return params[key]; };
      for (k = 0; k < STATE_KEYS.length; k++) {
        var key = STATE_KEYS[k];
        if (!has(s, key)) {
          var val = get(key);
          if (val != null && val !== '') s[key] = String(val);
        }
      }
    }
    return s;
  }
  function writeState(patch) {
    var vals = parseState(location.hash), k, key, parts = [];
    for (k in patch) {
      if (!has(patch, k)) continue;
      if (patch[k] === '' || patch[k] == null || patch[k] === false || patch[k] === 0) delete vals[k];
      else vals[k] = String(patch[k]);
    }
    for (key = 0; key < STATE_KEYS.length; key++) {
      k = STATE_KEYS[key];
      if (has(vals, k) && vals[k] !== '') parts.push(encodeURIComponent(k) + '=' + encodeURIComponent(vals[k]));
    }
    var hash = baseHash() + (parts.length ? '&' + parts.join('&') : '');
    if (location.hash === hash) return;
    /* replaceState keeps the URL shareable without making the router redraw on every keystroke. */
    try { if (window.history.replaceState) window.history.replaceState(null, '', hash); else location.hash = hash; }
    catch (e) { try { location.hash = hash; } catch (e2) { } }
  }

  /* ---------- mastery: same keys and shapes as the old workspace ---------- */
  function readMastered() {
    var out = {}, data = null, LD = window.LearnData, k, i;
    if (!LD) return out;
    try { data = LD.store.get(MASTER_KEY, null); } catch (e) { data = null; }
    if (data == null) { try { data = LD.raw.get('ecbiz_' + MASTER_KEY, null); } catch (e) { data = null; } }
    if (data == null) { try { data = LD.store.get(LEGACY_KEY, null); } catch (e) { data = null; } }
    if (data == null) { try { data = LD.raw.get('ecbiz_' + LEGACY_KEY, null); } catch (e) { data = null; } }
    if (data == null) { try { data = LD.raw.get(LEGACY_KEY, null); } catch (e) { data = null; } }
    if (isArray(data)) {
      for (i = 0; i < data.length; i++) { var id = String(data[i]); if (id) out[id] = true; }
    } else if (data && typeof data === 'object') {
      for (k in data) { if (has(data, k) && data[k]) out[String(k)] = true; }
    }
    return out;
  }
  function writeMastered(map) {
    var arr = [], k;
    for (k in map) { if (has(map, k) && map[k]) arr.push(k); }
    try { window.LearnData.store.set(MASTER_KEY, arr); } catch (e) { }
  }
  function readHide() {
    var LD = window.LearnData, v = null;
    if (!LD) return false;
    try { v = LD.store.get(HIDE_KEY, null); } catch (e) { v = null; }
    if (v == null) { try { v = LD.raw.get('ecbiz_' + HIDE_KEY, null); } catch (e) { v = null; } }
    if (v == null) { try { v = LD.raw.get(HIDE_KEY, null); } catch (e) { v = null; } }
    return truthy(v);
  }

  /* ---------- the tool ---------- */
  window.LearnTools['glossary'] = {
    title: 'Full glossary',
    render: function (host, params) {
      if (!host) return;
      injectStyle();

      var LD = window.LearnData, lastHost = host;
      var initial = readState(params);
      var unit0 = initial.unit || 'all';
      if (/^[1-6]$/.test(unit0)) unit0 = UNITS[Number(unit0) - 1][0];
      var st = {
        terms: [],
        q: initial.q || '',
        unit: unit0,
        hide: truthy(initial.hide),
        flash: truthy(initial.flash),
        card: Math.max(0, parseInt(initial.card, 10) || 0),
        flipped: truthy(initial.flip),
        mastered: readMastered()
      };
      if (!has(initial, 'hide')) st.hide = readHide();

      host.innerHTML = '<div class="page"><p class="def-wait">Loading the glossary…</p></div>';
      if (!LD || typeof LD.load !== 'function') {
        host.innerHTML = '<div class="page panel lgf-empty">Glossary data is not available in this site.</div>';
        return;
      }

      function $(sel) { return root.querySelector(sel); }

      function shellHtml() {
        var options = '<option value="all">All Syllabus Units (' + st.terms.length + ')</option>', i;
        for (i = 0; i < UNITS.length; i++) {
          options += '<option value="' + esc(UNITS[i][0]) + '">' + esc(UNITS[i][1]) + '</option>';
        }
        return '<nav class="crumbs" aria-label="Breadcrumb"><a href="#business">Business</a>' +
            '<span><a href="#tools">Tools</a></span><span>Full glossary</span></nav>' +
          '<header class="page-head">' +
            '<p class="kicker">Cambridge IGCSE Business Studies · 0264</p>' +
            '<h1>Cambridge 0264 Syllabus Glossary</h1>' +
            '<p>Official textbook key terminology, 2-mark definitions and calculation formulae. For the short ' +
              'alphabetical list, open <a href="#terms">Key terms</a>.</p>' +
            '<div class="hm-row">' +
              '<button type="button" class="btn small" data-act="quickquiz">⚡ Quick Quiz Drill</button>' +
              '<button type="button" class="chip" data-act="flashtoggle">Launch Flashcard Mode 🎴</button>' +
            '</div>' +
          '</header>' +
          '<div class="panel lgf-quizlet">' +
            '<div><p class="kicker">Official Quizlet folder available</p>' +
              '<p>Study Jayden_TAN53\'s curated Cambridge Business Studies 0264 flashcard sets and spaced ' +
              'repetition decks on Quizlet.</p></div>' +
            '<a class="btn small" href="' + QUIZLET_URL + '" target="_blank" rel="noopener noreferrer">Open Quizlet 0264 Folder ↗</a>' +
          '</div>' +
          '<div class="panel lgf-bar">' +
            '<input type="search" data-role="search" autocomplete="off" aria-label="Search glossary terms" ' +
              'placeholder="Search key terms, definitions, formulas (e.g. Added Value, ROCE, JIT)..." />' +
            '<select data-role="unit" aria-label="Filter by syllabus unit">' + options + '</select>' +
            '<label><input type="checkbox" data-role="hide" /> Hide mastered</label>' +
            '<span class="lgf-count" data-role="counts"></span>' +
          '</div>' +
          '<div class="lgf-body" data-role="body"></div>';
      }

      function filtered() {
        var q = lower(st.q), out = [], i, t, hay;
        for (i = 0; i < st.terms.length; i++) {
          t = st.terms[i];
          if (st.unit !== 'all' && t.unit !== st.unit) continue;
          if (st.hide && st.mastered[String(t.id)]) continue;
          if (q) {
            hay = lower(t.term) + ' ' + lower(t.definition) + ' ' + lower(t.syllabusRef) + ' ' +
              lower(t.unit) + ' ' + lower(t.exampleContext) + ' ' + lower(t.examAdvice) + ' ' + lower(t.formula);
            if (hay.indexOf(q) < 0) continue;
          }
          out.push(t);
        }
        return out;
      }
      function masteredCount(list) {
        var n = 0, i;
        for (i = 0; i < list.length; i++) if (st.mastered[String(list[i].id)]) n++;
        return n;
      }
      function masterButton(t, wide) {
        var done = !!st.mastered[String(t.id)];
        return '<button type="button" class="chip lgf-master' + (done ? ' is-on' : '') +
          '" data-act="master" data-id="' + esc(t.id) + '">' +
          (done ? '✓ Mastered' : (wide ? '+ Mark as Mastered' : 'Learn')) + '</button>';
      }

      function cardHtml(t) {
        var html = '<article class="panel lgf-card"><div>' +
            '<div class="lgf-card-top"><span class="lgf-ref">' + esc(t.syllabusRef) + '</span>' + masterButton(t, false) + '</div>' +
            '<h3>' + esc(t.term) + '</h3>' +
            '<p class="lgf-def">' + esc(t.definition) + '</p>';
        if (t.formula) html += '<div class="lgf-formula"><b>Formula:</b> ' + esc(t.formula) + '</div>';
        html += '<div class="lgf-note"><span class="lgf-tip">Exam Guidance: </span>' + esc(t.examAdvice) + '</div>';
        if (t.exampleContext) html += '<div class="lgf-note"><b>Context Example: </b>' + esc(t.exampleContext) + '</div>';
        html += '</div><div class="lgf-card-foot"><span>' + esc(t.unit) + '</span>' +
          '<a href="' + QUIZLET_URL + '" target="_blank" rel="noopener noreferrer">Quizlet Card ↗</a></div></article>';
        return html;
      }
      function renderIndex(list) {
        if (!list.length) {
          bodyEl.innerHTML = '<div class="panel lgf-empty">No terms match the selected criteria.</div>';
          return;
        }
        var html = '<div class="lgf-grid">', i;
        for (i = 0; i < list.length; i++) html += cardHtml(list[i]);
        bodyEl.innerHTML = html + '</div>';
      }
      function renderFlash(list) {
        if (st.card >= list.length) st.card = 0;
        if (st.card < 0) st.card = 0;
        var t = list[st.card];
        if (!t) {
          bodyEl.innerHTML = '<div class="panel lgf-empty">No terms match the selected criteria.</div>';
          return;
        }
        var html = '<div class="lgf-flash">' +
            '<div class="lgf-flash-top"><span>Card ' + (st.card + 1) + ' of ' + list.length + '</span>' +
              '<span>Mastered: ' + masteredCount(list) + '</span></div>' +
            '<div class="panel lgf-flip" data-act="flipcard" role="button" tabindex="0" aria-label="Flip card"><div>' +
              '<div class="lgf-flip-top"><b>' + esc(t.syllabusRef) + '</b>' +
                '<span class="lgf-flip-side">' + (st.flipped ? 'Definition Side' : 'Term Side · Click to Flip') + '</span></div>';
        if (st.flipped) {
          html += '<div><h3>' + esc(t.term) + '</h3><p>' + esc(t.definition) + '</p>' +
            (t.formula ? '<div class="lgf-formula"><b>Formula:</b> ' + esc(t.formula) + '</div>' : '') +
            '<div class="lgf-note"><span class="lgf-tip">Cambridge Exam Tip: </span>' + esc(t.examAdvice) + '</div>' +
            (t.exampleContext ? '<div class="lgf-note"><b>Context Example: </b>' + esc(t.exampleContext) + '</div>' : '') +
            '</div>';
        } else {
          html += '<div><h2>' + esc(t.term) + '</h2><p class="lgf-ref">' + esc(t.unit) + '</p></div>';
        }
        html += '</div><div class="lgf-flip-foot"><span>Click card to reveal definition</span>' +
            masterButton(t, true) + '</div></div>' +
          '<div class="lgf-nav">' +
            '<button type="button" class="chip" data-act="flashprev"' + (st.card <= 0 ? ' disabled' : '') + '>← Previous Card</button>' +
            '<button type="button" class="chip" data-act="flip">Flip</button>' +
            '<button type="button" class="chip" data-act="flashnext"' + (st.card >= list.length - 1 ? ' disabled' : '') + '>Next Card →</button>' +
          '</div></div>';
        bodyEl.innerHTML = html;
      }

      var root, searchEl, unitEl, hideEl, countEl, bodyEl, flashBtn;

      function update() {
        var list = filtered();
        countEl.textContent = 'Showing ' + list.length + ' terms';
        flashBtn.textContent = st.flash ? 'Switch to Full Index View' : 'Launch Flashcard Mode 🎴';
        flashBtn.className = 'chip' + (st.flash ? ' is-on' : '');
        if (st.flash) renderFlash(list); else renderIndex(list);
      }
      function syncHash() {
        writeState({
          q: st.q,
          unit: st.unit === 'all' ? '' : st.unit,
          hide: st.hide ? '1' : '',
          flash: st.flash ? '1' : '',
          card: st.card > 0 ? String(st.card) : '',
          flip: st.flipped ? '1' : ''
        });
      }
      function toggleMastered(id) {
        if (!id) return;
        if (st.mastered[id]) delete st.mastered[id]; else st.mastered[id] = true;
        writeMastered(st.mastered);
        update();
      }

      root = document.createElement('div');
      root.className = 'page lgf';
      root.innerHTML = shellHtml();
      host.innerHTML = '';
      host.appendChild(root);
      searchEl = $('[data-role="search"]');
      unitEl = $('[data-role="unit"]');
      hideEl = $('[data-role="hide"]');
      countEl = $('[data-role="counts"]');
      bodyEl = $('[data-role="body"]');
      flashBtn = $('[data-act="flashtoggle"]');

      searchEl.value = st.q;
      unitEl.value = st.unit;
      hideEl.checked = st.hide;

      searchEl.addEventListener('input', function () {
        st.q = searchEl.value; st.card = 0; syncHash(); update();
      });
      unitEl.addEventListener('change', function () {
        st.unit = unitEl.value; st.card = 0; syncHash(); update();
      });
      hideEl.addEventListener('change', function () {
        st.hide = !!hideEl.checked;
        try { LD.store.set(HIDE_KEY, st.hide); } catch (e) { }
        st.card = 0; syncHash(); update();
      });
      root.addEventListener('click', function (event) {
        var btn = actionNode(root, event);
        if (!btn) return;
        var act = btn.getAttribute('data-act');
        if (act === 'quickquiz') {
          location.hash = '#quiz';                 /* the site's native Quick quiz view */
        } else if (act === 'flashtoggle') {
          st.flash = !st.flash; st.card = 0; st.flipped = false; syncHash(); update();
        } else if (act === 'master') {
          toggleMastered(btn.getAttribute('data-id'));
        } else if (act === 'flipcard' || act === 'flip') {
          st.flipped = !st.flipped; syncHash(); update();
        } else if (act === 'flashprev') {
          st.card = Math.max(0, st.card - 1); st.flipped = false; syncHash(); update();
        } else if (act === 'flashnext') {
          st.card += 1; st.flipped = false; syncHash(); update();
        } else if (act === 'retry') {
          window.LearnTools['glossary'].render(host, params);
        }
      });
      root.addEventListener('keydown', function (event) {
        if (event.key !== 'Enter' && event.keyCode !== 13) return;
        var node = event.target;
        if (node && node.getAttribute && node.getAttribute('data-act') === 'flipcard') {
          st.flipped = !st.flipped; syncHash(); update();
        }
      });

      return LD.load('glossary').then(function (terms) {
        if (lastHost !== host) return;
        st.terms = Array.isArray(terms) ? terms : [];
        unitEl.innerHTML = (function () {
          var options = '<option value="all">All Syllabus Units (' + st.terms.length + ')</option>', i;
          for (i = 0; i < UNITS.length; i++) options += '<option value="' + esc(UNITS[i][0]) + '">' + esc(UNITS[i][1]) + '</option>';
          return options;
        })();
        unitEl.value = st.unit;
        update();
      }, function (err) {
        if (lastHost !== host) return;
        bodyEl.innerHTML = '<div class="panel lgf-empty"><p>The glossary could not load.</p>' +
          '<button type="button" class="chip" data-act="retry">Try again</button></div>';
        if (err && console && console.warn) console.warn('glossary load failed', err);
      });
    }
  };
})();
