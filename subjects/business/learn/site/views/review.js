/* EcBiz Business: native Mistake Review tool for the study site.
   Port of the Review section of subjects/business/js/views/misc.js. It renders straight into the host
   element — no embedded workspace page. Content comes from LearnData.load (mcq-section1..6),
   progress from LearnData.store / raw using the same ecbiz_mcq_review and ecbiz_mcq_wrong keys/formats
   as the old workspace. Navigation is encoded in location.hash so the site router can drive the tool. */
(function () {
  'use strict';
  window.LearnTools = window.LearnTools || {};

  /* ---------- constants: the old workspace's storage contract ---------- */
  var REVIEW_KEY = 'mcq_review';       /* LearnData.store -> ecbiz_mcq_review */
  var WRONG_KEY = 'mcq_wrong';         /* LearnData.store -> ecbiz_mcq_wrong */
  var RAW_REVIEW = 'ecbiz_mcq_review'; /* raw fallback for the same keys */
  var RAW_WRONG = 'ecbiz_mcq_wrong';
  var MASTERY_DAYS = 2;
  var STYLE_ID = 'learn-review-style';
  var STATE_KEYS = ['view', 'sec', 'q', 'id', 'all', 'bank', 'status'];

  /* ---------- small helpers (ES5, no framework, no eval) ---------- */
  function esc(v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function isArray(v) { return Object.prototype.toString.call(v) === '[object Array]'; }
  function has(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }
  function num(v) { var n = Number(v); return isFinite(n) ? n : 0; }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function plural(n, w) { return n + ' ' + w + (n === 1 ? '' : 's'); }
  function dayKey() { var d = new Date(); return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()); }
  function dateLabel(ts) { var d = new Date(num(ts)); if (isNaN(d.getTime())) return ''; return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()); }
  function actionNode(root, event) {
    var node = event.target;
    while (node && node !== root && node.getAttribute) { if (node.getAttribute('data-act')) return node; node = node.parentNode; }
    return null;
  }

  /* ---------- module-only CSS: site classes do the heavy lifting ---------- */
  function injectStyle() {
    if (document.getElementById(STYLE_ID)) return;
    var s = document.createElement('style');
    s.id = STYLE_ID;
    s.textContent = [
      '.rv{display:grid;gap:18px}',
      '.rv .rv-wait{font:500 12px var(--mono,monospace);color:var(--ink-3);margin-top:8px}',
      '.rv .rv-notice:empty{display:none}',
      '.rv .rv-msg{padding:10px 14px;border-radius:12px;background:var(--tint);color:var(--ink-2);font-size:14px}',
      '.rv .rv-tabs .seg{gap:4px}',
      '.rv .rv-tabs .seg button{display:inline-flex;align-items:center;gap:7px}',
      '.rv .rv-num{font:600 11px var(--display);opacity:.75;font-variant-numeric:tabular-nums}',
      '.rv .rv-filters{margin:0}',
      '.rv .rv-filters select{height:38px;border:1px solid var(--line);border-radius:999px;padding:0 12px;background:#fff;font:400 15px var(--display);color:var(--ink-2)}',
      '.rv .rv-count{margin-left:auto;font-size:14px;color:var(--ink-3)}',
      '.rv .rv-bulk{display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;align-items:center;margin-bottom:4px}',
      '.rv .rv-cards{display:grid;gap:12px}',
      '.rv .rv-card{padding:16px 18px;display:grid;gap:12px}',
      '.rv .rv-card-top{display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;align-items:center}',
      '.rv .rv-meta{font-size:12.5px;color:var(--ink-3);font-variant-numeric:tabular-nums}',
      '.rv .rv-q{font:400 17px/1.5 var(--body);color:var(--ink)}',
      '.rv .rv-opts{grid-template-columns:1fr;gap:6px}',
      '.rv .rv-opt,.rv .opts button.rv-optbtn{display:flex;align-items:flex-start;gap:10px;padding:9px 12px;border:1px solid var(--line);border-radius:10px;background:#fff;font:400 15px/1.4 var(--display);color:var(--ink);text-align:left}',
      '.rv .rv-opt.is-right,.rv .opts button.rv-optbtn.is-right{border-color:var(--good);background:var(--good-tint)}',
      '.rv .opts button.rv-optbtn.is-wrong{border-color:var(--bad);background:var(--bad-tint)}',
      '.rv .opts button.rv-optbtn:hover:not(:disabled){border-color:var(--accent);background:var(--tint)}',
      '.rv .opts button.rv-optbtn:disabled{cursor:default;opacity:.92}',
      '.rv .rv-optbtn span:last-child{overflow-wrap:anywhere}',
      '.rv .rv-scheme{margin:0}',
      '.rv .rv-actions{border-top:1px solid var(--line);padding-top:12px}',
      '.rv .rv-practice{display:grid;gap:14px}',
      '.rv .rv-prac-top{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap}',
      '.rv .rv-pos{font:600 13px var(--display);color:var(--ink-2);font-variant-numeric:tabular-nums}',
      '.rv .rv-fb-actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}',
      '.rv .rv-empty{padding:26px;text-align:center;display:grid;gap:8px;justify-items:center}',
      '.rv .rv-empty h3{font-size:22px}',
      '.rv .rv-empty p{font:400 15px/1.5 var(--body);color:var(--ink-2)}',
      '.rv .rv-legend{font-size:12.5px;color:var(--ink-3)}',
      '@media (max-width:640px){.rv .rv-bulk{align-items:flex-start}}'
    ].join('\n');
    document.head.appendChild(s);
  }

  /* ---------- storage: same maps and shapes as the old workspace ----------
     store.get('mcq_review') reads localStorage.ecbiz_mcq_review; raw is used for
     the same key as a migration fallback if a legacy value was written directly. */
  function readMap(key, rawKey, normalise) {
    var out = {}, data = null, id;
    try { data = window.LearnData.store.get(key, null); } catch (e) { data = null; }
    if (data === null && window.LearnData.raw) { try { data = window.LearnData.raw.get(rawKey, null); } catch (e) { data = null; } }
    if (isArray(data)) {
      for (id = 0; id < data.length; id++) { var sid = String(data[id]); if (sid) out[sid] = normalise({ id: sid }, sid); }
      window.LearnData.store.set(key, out);
    } else if (data && typeof data === 'object') {
      for (id in data) { if (has(data, id)) out[id] = normalise(data[id], id); }
    }
    return out;
  }
  function writeMap(key, map) { try { window.LearnData.store.set(key, map); } catch (e) { } }

  function normalReview(v, id) {
    var e = (v && typeof v === 'object') ? v : {};
    var out = {
      id: String(e.id || id || ''),
      question: String(e.question || ''),
      options: isArray(e.options) ? e.options.slice() : [],
      correctIndex: num(e.correctIndex),
      chapter: String(e.chapter || ''),
      unit: String(e.unit || ''),
      explanation: String(e.explanation || ''),
      reason: String(e.reason || ''),
      missCount: num(e.missCount) || 1,
      missedAt: num(e.missedAt) || Date.now()
    };
    if (out.correctIndex < 0) out.correctIndex = 0;
    return out;
  }
  function normalWrong(v, id) {
    var e = (v && typeof v === 'object') ? v : {};
    return {
      id: String(e.id || id || ''),
      correctDates: isArray(e.correctDates) ? e.correctDates.slice() : [],
      missedAt: num(e.missedAt) || Date.now()
    };
  }

  /* ---------- MCQ banks mcq-section1..6, loaded through LearnData.load ---------- */
  var bankPromise = null, bankMap = null, bankError = '';
  function normalBank(q, section) {
    var rawOpts = (q && q.options && typeof q.options === 'object') ? q.options : {};
    var keys = Object.keys(rawOpts), opts = [], i;
    for (i = 0; i < keys.length; i++) opts.push(String(rawOpts[keys[i]]));
    var answer = has(rawOpts, q.correctOption) ? keys.indexOf(q.correctOption) : -1;
    var exp = (q && q.explanation && typeof q.explanation === 'object') ? q.explanation : {};
    return {
      id: String(q.id || ''), section: section,
      code: String(q.chapter || '').split(' ')[0],
      chapter: String(q.chapter || '').replace(/^[\d.]+\s*/, ''),
      q: String(q.question || ''), keys: keys, options: opts, answer: answer,
      why: String(exp.correct_reason || ''),
      wrong: (exp.distractor_reasons && typeof exp.distractor_reasons === 'object') ? exp.distractor_reasons : {}
    };
  }
  function ensureBank() {
    if (bankPromise) return bankPromise;
    bankError = '';
    bankMap = Object.create(null);
    if (!window.LearnData || typeof window.LearnData.load !== 'function') {
      bankError = 'Question data is not available in this site.';
      bankPromise = Promise.resolve();
      return bankPromise;
    }
    bankPromise = Promise.all([1, 2, 3, 4, 5, 6].map(function (n) { return window.LearnData.load('mcq-section' + n); }))
      .then(function (parts) {
        parts.forEach(function (arr, i) {
          (isArray(arr) ? arr : []).forEach(function (q) {
            var x = normalBank(q, i + 1);
            if (x.id) bankMap[x.id] = x;
          });
        });
      })
      .catch(function (e) {
        bankError = 'The question bank did not load. Check your connection and reload.';
        bankPromise = null; /* allow a later retry without reloading the page */
      });
    return bankPromise;
  }
  function bankEntry(q) {
    return {
      id: q.id, question: q.q, options: q.options.slice(),
      correctIndex: q.answer >= 0 ? q.answer : 0,
      chapter: q.chapter, unit: String(q.section), explanation: q.why, missCount: 1, missedAt: Date.now()
    };
  }
  function hydrate(e) {
    var q = bankMap && bankMap[e.id];
    if (!e.options.length && q) {
      e.options = q.options.slice();
      if (!e.correctIndex) e.correctIndex = q.answer >= 0 ? q.answer : 0;
      e.question = e.question || q.q;
      e.chapter = e.chapter || q.chapter;
      e.unit = e.unit || String(q.section);
      e.explanation = e.explanation || q.why;
    }
    return e;
  }
  function wrongEntry(id, entry) {
    var q = bankMap && bankMap[id];
    return {
      id: id, entry: entry,
      question: q ? q.q : '(Question ' + id + ')',
      chapter: q ? q.chapter : '', unit: q ? String(q.section) : '',
      correctDates: entry.correctDates, missedAt: entry.missedAt
    };
  }
  function sectionOf(item) {
    var v = item.unit != null ? item.unit : (item.entry && bankMap && bankMap[item.id] ? bankMap[item.id].section : '');
    var m = String(v).match(/\d+/);
    return m ? m[0] : '';
  }

  /* ---------- hash navigation: #<base>&view=...&sec=...&q=...&id=... ---------- */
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
    return '#' + (keep.join('&') || 'tool/open=review');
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

  /* ---------- the tool ---------- */
  window.LearnTools['review'] = {
    title: 'Review',
    render: function (host, params) {
      if (!host) return;
      injectStyle();

      var initial = readState(params);
      var st = {
        view: initial.view === 'practice' || initial.view === 'wrong' ? initial.view : 'list',
        sec: initial.sec || '', q: initial.q || '', status: initial.status || '',
        ids: [], idx: 0, active: null, selected: null, feedback: null,
        source: initial.bank === 'wrong' ? 'wrong' : 'review',
        notice: '', entries: [], wrong: {}, bankReady: false, filterTimer: 0
      };
      var hashBase = baseHash();

      function writeHash(patch, replace) {
        var next = {}, k, parts = [];
        for (k in initial) { if (has(initial, k)) next[k] = initial[k]; }
        for (k in patch) {
          if (patch[k] === null || patch[k] === undefined || patch[k] === '') delete next[k];
          else next[k] = String(patch[k]);
        }
        for (k in next) { if (has(next, k)) parts.push(encodeURIComponent(k) + '=' + encodeURIComponent(next[k])); }
        var hash = hashBase + (parts.length ? '&' + parts.join('&') : '');
        if (location.hash === hash) return;
        try {
          if (replace && window.history.replaceState) window.history.replaceState(null, '', hash);
          else location.hash = hash;
        } catch (e) { try { location.hash = hash; } catch (e2) { } }
      }
      function syncHashFromState() {
        initial.view = st.view;
        initial.sec = st.sec; initial.q = st.q; initial.status = st.status;
        initial.id = st.ids.length && st.view === 'practice' && st.idx < st.ids.length ? st.ids[st.idx] : '';
        initial.all = st.view === 'practice' && st.ids.length > 1 ? '1' : '';
        initial.bank = st.source === 'wrong' ? 'wrong' : '';
      }
      function navigate(patch, replace) {
        syncHashFromState();
        for (var k in patch) { if (has(patch, k)) initial[k] = patch[k]; }
        writeHash(patch, replace);
      }

      /* shell: header, tabs, filters and the three view bodies */
      host.innerHTML = '';
      var root = document.createElement('div');
      root.className = 'page rv';
      root.innerHTML =
        '<nav class="crumbs" aria-label="Breadcrumb"><a href="#business">Business</a><span>Review</span></nav>' +
        '<header class="page-head"><p class="kicker">Cambridge IGCSE Business Studies · Mistake review</p>' +
          '<h1>Mistake <span>Review</span></h1>' +
          '<p>Questions you get wrong in Boss Battle land here. Review the mark scheme answer, practise them again, ' +
          'and decide which ones deserve a place in the MCQ Wrong Only bank.</p>' +
          '<div class="hm-row"><a class="btn small" href="#tool/open=boss-battle">⚔ <span>Back to Boss Battle</span></a>' +
          '<a class="btn small ghost" href="#tool/open=quiz">🎯 <span>Open MCQ Drills</span></a></div>' +
          '<p class="rv-wait" data-wait></p></header>' +
        '<div class="call key"><span class="lbl">How it works</span>Practise a mistake here until you are happy with it, ' +
          'then choose <em>Move to Wrong Only</em> to drill it in the MCQ bank. A question only leaves Wrong Only after ' +
          'you answer it correctly on ' + MASTERY_DAYS + ' different days — getting it wrong resets the count.</div>' +
        '<div class="rv-notice" data-notice aria-live="polite"></div>' +
        '<div class="rv-tabs" data-tabs></div>' +
        '<div class="filterbar rv-filters" data-filters>' +
          '<input type="search" data-filter-q placeholder="Filter questions or topics" aria-label="Filter review questions" autocomplete="off">' +
          '<select data-filter-sec aria-label="Filter by section"><option value="">All sections</option></select>' +
          '<select data-filter-status aria-label="Filter Wrong Only progress">' +
            '<option value="">All progress</option><option value="new">Not started</option><option value="progress">In progress</option></select>' +
          '<span class="rv-count" data-count></span></div>' +
        '<div data-body></div>';
      host.appendChild(root);

      var tabs = root.querySelector('[data-tabs]'), body = root.querySelector('[data-body]'),
          notice = root.querySelector('[data-notice]'), waitEl = root.querySelector('[data-wait]'),
          countEl = root.querySelector('[data-count]'),
          qInput = root.querySelector('[data-filter-q]'),
          secSelect = root.querySelector('[data-filter-sec]'),
          statusSelect = root.querySelector('[data-filter-status]');
      qInput.value = st.q; secSelect.value = st.sec; statusSelect.value = st.status;

      /* ---------- review and wrong-only storage ---------- */
      function findEntry(id) {
        for (var i = 0; i < st.entries.length; i++) if (st.entries[i].id === id) return st.entries[i];
        return null;
      }
      function refresh() {
        var map = readMap(REVIEW_KEY, RAW_REVIEW, normalReview), out = [], id;
        for (id in map) { if (has(map, id)) out.push(hydrate(map[id])); }
        out.sort(function (a, b) { return num(b.missedAt) - num(a.missedAt); });
        st.entries = out;
        st.wrong = readMap(WRONG_KEY, RAW_WRONG, normalWrong);
      }
      function bumpMiss(id) {
        var map = readMap(REVIEW_KEY, RAW_REVIEW, normalReview), e = map[id];
        if (!e) return;
        e.missCount = num(e.missCount) + 1; e.missedAt = Date.now();
        writeMap(REVIEW_KEY, map); refresh();
        if (st.active && st.source === 'review') st.active = findEntry(id) || st.active;
      }
      function removeReview(id) {
        var map = readMap(REVIEW_KEY, RAW_REVIEW, normalReview);
        if (!has(map, id)) return false;
        delete map[id]; writeMap(REVIEW_KEY, map); refresh(); return true;
      }
      function recordWrongCorrect(id) {
        var map = readMap(WRONG_KEY, RAW_WRONG, normalWrong), entry = map[id];
        if (!entry) return { mastered: false, days: 0 };
        var dates = entry.correctDates.slice(), today = dayKey();
        if (dates.indexOf(today) === -1) dates.push(today);
        if (dates.length >= MASTERY_DAYS) { delete map[id]; writeMap(WRONG_KEY, map); return { mastered: true, days: dates.length }; }
        entry.correctDates = dates; writeMap(WRONG_KEY, map);
        return { mastered: false, days: dates.length };
      }
      function resetWrong(id) {
        var map = readMap(WRONG_KEY, RAW_WRONG, normalWrong);
        if (!has(map, id)) return;
        map[id] = { id: id, correctDates: [], missedAt: Date.now() };
        writeMap(WRONG_KEY, map); refresh();
      }
      function removeWrong(id) {
        var map = readMap(WRONG_KEY, RAW_WRONG, normalWrong);
        if (!has(map, id)) return false;
        delete map[id]; writeMap(WRONG_KEY, map); refresh(); return true;
      }
      function moveToWrong(id) {
        var review = readMap(REVIEW_KEY, RAW_REVIEW, normalReview);
        if (!has(review, id)) return false;
        var wrong = readMap(WRONG_KEY, RAW_WRONG, normalWrong);
        wrong[id] = { id: id, correctDates: [], missedAt: Date.now() };
        writeMap(WRONG_KEY, wrong);
        delete review[id]; writeMap(REVIEW_KEY, review);
        refresh();
        st.notice = 'Moved to MCQ Wrong Only. Answer it correctly on ' + MASTERY_DAYS + ' different days to clear it.';
        return true;
      }

      /* ---------- filters ---------- */
      function matches(item) {
        var hay = [item.question, item.chapter, item.unit, item.explanation, item.id].join(' ').toLowerCase();
        if (st.q && hay.indexOf(st.q.toLowerCase()) === -1) return false;
        if (st.sec && sectionOf(item) !== st.sec) return false;
        if (st.status) {
          var days = item.correctDates ? item.correctDates.length : 0;
          if (st.status === 'new' && days > 0) return false;
          if (st.status === 'progress' && days === 0) return false;
        }
        return true;
      }
      function visibleReview() { return st.entries.filter(matches); }
      function visibleWrong() {
        var out = [], id;
        for (id in st.wrong) { if (has(st.wrong, id)) { var w = wrongEntry(id, st.wrong[id]); if (matches(w)) out.push(w); } }
        out.sort(function (a, b) { return num(b.missedAt) - num(a.missedAt); });
        return out;
      }
      function populateSections() {
        var seen = {}, nums = [], i;
        for (i = 1; i <= 6; i++) seen[String(i)] = false;
        if (bankMap) for (i in bankMap) { if (has(bankMap, i)) seen[String(bankMap[i].section)] = true; }
        for (i = 1; i <= 6; i++) if (seen[String(i)]) nums.push(i);
        secSelect.innerHTML = '<option value="">All sections</option>' + nums.map(function (n) {
          return '<option value="' + n + '">Section ' + n + '</option>';
        }).join('');
        secSelect.value = st.sec;
      }

      /* ---------- drawing ---------- */
      function drawNotice() {
        notice.innerHTML = st.notice ? '<div role="status" class="rv-msg">' + esc(st.notice) + '</div>' : '';
      }
      function drawTabs() {
        tabs.innerHTML = '<div class="seg" role="group" aria-label="Review view">' +
          '<button type="button" data-act="tab" data-view="list" class="' + (st.view === 'list' ? 'is-on' : '') + '">' +
            '📋 <span>Review list</span><span class="rv-num">' + st.entries.length + '</span></button>' +
          '<button type="button" data-act="tab" data-view="practice" class="' + (st.view === 'practice' ? 'is-on' : '') + '"' +
            (st.entries.length ? '' : ' disabled') + '>🔄 <span>Practise all</span></button>' +
          '<button type="button" data-act="tab" data-view="wrong" class="' + (st.view === 'wrong' ? 'is-on' : '') + '">' +
            '🎯 <span>Wrong Only</span><span class="rv-num">' + Object.keys(st.wrong).length + '</span></button>' +
          '</div>';
      }
      function staticOptions(entry) {
        return '<div class="opts rv-opts">' + (entry.options || []).map(function (o, i) {
          var right = i === num(entry.correctIndex), letter = right ? '✓' : String.fromCharCode(65 + i);
          return '<div class="rv-opt' + (right ? ' is-right' : '') + '"><i class="optk">' + letter + '</i><span>' + esc(o) + '</span></div>';
        }).join('') + '</div>';
      }
      function entryCard(entry) {
        var meta = (entry.unit ? 'Unit ' + esc(entry.unit) + ' · ' : '') + esc(entry.chapter || 'Unknown chapter') +
          ' · missed ' + num(entry.missCount) + '×';
        return '<article class="panel rv-card">' +
          '<div class="rv-card-top"><span class="tag">' + (entry.unit ? 'Unit ' + esc(entry.unit) : esc(entry.chapter || 'Review')) +
          '</span><span class="rv-meta">' + meta + ' · ' + esc(dateLabel(entry.missedAt)) + '</span></div>' +
          '<p class="rv-q">' + esc(entry.question) + '</p>' + staticOptions(entry) +
          '<div class="fb rv-scheme"><b>Mark scheme:</b> ' + esc(entry.explanation) +
            (entry.reason ? ' ' + esc(entry.reason) : '') + '</div>' +
          '<div class="hm-row rv-actions">' +
            '<button type="button" class="btn small" data-act="practice-one" data-id="' + esc(entry.id) + '">🔄 <span>Practise this</span></button>' +
            '<button type="button" class="btn small ghost" data-act="move-one" data-id="' + esc(entry.id) + '">🎯 <span>Move to Wrong Only</span></button>' +
            '<button type="button" class="chip" data-act="remove" data-id="' + esc(entry.id) + '">Remove</button>' +
          '</div></article>';
      }
      function drawList() {
        if (!st.entries.length) {
          body.innerHTML = '<div class="panel rv-empty"><p class="kicker">Nothing to review</p>' +
            '<h3>Your review list is empty</h3>' +
            '<p>Any question you answer incorrectly in Boss Battle will appear here for review and practice.</p>' +
            '<a class="btn small" href="#tool/open=boss-battle">⚔ <span>Play Boss Battle</span></a></div>';
          countEl.textContent = '';
          return;
        }
        var list = visibleReview();
        var html = '<div class="rv-bulk"><p class="hm-note">' + plural(list.length, 'mistake') + ' shown · ' +
          plural(st.entries.length, 'question') + ' banked from Boss Battle.</p><div class="hm-row">' +
          '<button type="button" class="btn small" data-act="move-all">🎯 <span>Move all to Wrong Only</span></button>' +
          '<button type="button" class="btn small ghost" data-act="clear-all">🗑️ <span>Clear review list</span></button>' +
          '</div></div><div class="rv-cards">';
        if (!list.length) html += '<div class="panel rv-empty"><h3>No mistakes match your filters.</h3>' +
          '<button type="button" class="chip" data-act="clear-filters">Clear filters</button></div>';
        else list.forEach(function (e) { html += entryCard(e); });
        body.innerHTML = html + '</div>';
        countEl.textContent = plural(list.length, 'question');
      }
      function wrongCard(w) {
        var days = w.correctDates.length;
        return '<article class="panel rv-card">' +
          '<div class="rv-card-top"><span class="tag">Section ' + esc(sectionOf(w) || '?') + ' · ' + esc(w.chapter || 'Wrong Only') +
          '</span><span class="rv-meta">' + days + '/' + MASTERY_DAYS + ' correct days · ' + esc(dateLabel(w.missedAt)) + '</span></div>' +
          '<p class="rv-q">' + esc(w.question) + '</p>' +
          '<div class="meter" aria-hidden="true"><i style="--v:' + Math.round(days / MASTERY_DAYS * 100) + '%"></i></div>' +
          '<p class="rv-legend">A correct answer on ' + MASTERY_DAYS + ' different days clears it from Wrong Only; a wrong answer resets the count.</p>' +
          '<div class="hm-row rv-actions">' +
            '<button type="button" class="btn small" data-act="practice-one-wrong" data-id="' + esc(w.id) + '">🔄 <span>Practise this</span></button>' +
            '<button type="button" class="chip" data-act="wrong-remove" data-id="' + esc(w.id) + '">Remove from Wrong Only</button>' +
          '</div></article>';
      }
      function drawWrong() {
        if (bankError && !st.entries.length) {
          body.innerHTML = '<div class="panel rv-empty"><h3>Questions unavailable</h3><p>' + esc(bankError) + '</p></div>';
          countEl.textContent = '';
          return;
        }
        var list = visibleWrong();
        var html = '<div class="rv-bulk"><p class="hm-note">' + plural(list.length, 'question') + ' in MCQ Wrong Only.</p>' +
          '<div class="hm-row"><button type="button" class="btn small" data-act="practice-wrong-all"' + (list.length ? '' : ' disabled') +
          '>🔄 <span>Practise all wrong</span></button>' +
          '<button type="button" class="btn small ghost" data-act="clear-wrong">🗑️ <span>Clear Wrong Only</span></button></div></div><div class="rv-cards">';
        if (!list.length) html += '<div class="panel rv-empty"><h3>Nothing in Wrong Only yet.</h3>' +
          '<p>Move a mistake here from the review list, or get a question wrong in MCQ Drills.</p>' +
          '<button type="button" class="chip" data-act="tab" data-view="list">← Back to review list</button></div>';
        else list.forEach(function (w) { html += wrongCard(w); });
        body.innerHTML = html + '</div>';
        countEl.textContent = plural(list.length, 'question');
      }
      function optionButtons(entry) {
        return '<div class="opts">' + (entry.options || []).map(function (o, i) {
          var right = i === num(entry.correctIndex), cls = 'rv-optbtn';
          if (st.feedback && right) cls += ' is-right';
          else if (st.feedback && st.selected === i) cls += ' is-wrong';
          var letter = right && st.feedback ? '✓' : (st.feedback && st.selected === i ? '✕' : String.fromCharCode(65 + i));
          return '<button type="button" class="' + cls + '" data-act="answer" data-index="' + i + '"' + (st.feedback ? ' disabled' : '') +
            '><i class="optk">' + letter + '</i><span>' + esc(o) + '</span></button>';
        }).join('') + '</div>';
      }
      function drawPractice() {
        var entry = st.active;
        if (!entry) {
          body.innerHTML = '<div class="panel rv-empty"><p>This question has already been cleared from your ' +
            (st.source === 'wrong' ? 'Wrong Only bank' : 'review list') + '.</p>' +
            '<button type="button" class="btn small" data-act="next">Continue →</button></div>';
          countEl.textContent = '';
          return;
        }
        var backView = st.source === 'wrong' ? 'wrong' : 'list';
        var html = '<div class="rv-practice"><div class="rv-prac-top"><span class="rv-pos">Question ' + (st.idx + 1) +
          ' of ' + st.ids.length + '</span><button type="button" class="chip" data-act="tab" data-view="' + backView +
          '">← Back to ' + (st.source === 'wrong' ? 'Wrong Only' : 'review list') + '</button></div>' +
          '<article class="panel rv-card"><p class="kicker">' + (entry.unit ? 'Unit ' + esc(entry.unit) + ' · ' : '') +
          esc(entry.chapter || (st.source === 'wrong' ? 'Wrong Only' : 'Review')) + '</p>' +
          '<p class="rv-q">' + esc(entry.question) + '</p></article>' + optionButtons(entry);
        if (st.feedback) {
          html += '<div role="status" class="fb ' + (st.feedback.correct ? 'ok' : 'no') + '">' +
            '<b>' + (st.feedback.correct ? '✅ ' : '❌ ') + esc(st.feedback.message) + '</b>' +
            '<p>' + esc(entry.explanation || '') + '</p>' +
            '<div class="rv-fb-actions"><button type="button" class="btn small" data-act="next">' +
            (st.idx < st.ids.length - 1 ? 'Next Question' : 'Finish Practice') + ' →</button>' +
            (st.source === 'review' ? '<button type="button" class="btn small ghost" data-act="move-practice">🎯 <span>Move to Wrong Only</span></button>' : '') +
            '</div></div>';
        }
        body.innerHTML = html + '</div>';
        countEl.textContent = (st.idx + 1) + ' / ' + st.ids.length;
      }
      function draw() {
        if (waitEl) waitEl.textContent = plural(st.entries.length, 'question') + ' waiting for review';
        statusSelect.hidden = st.view !== 'wrong';
        drawNotice(); drawTabs();
        if (st.view === 'practice') drawPractice();
        else if (st.view === 'wrong') drawWrong();
        else drawList();
      }

      /* ---------- practice flow ---------- */
      function lookup(id) {
        if (st.source === 'wrong') {
          var w = st.wrong[id];
          if (!w) return null;
          var b = wrongEntry(id, w), q = bankMap && bankMap[id];
          if (!q) return null;
          return {
            id: id, question: q.q, options: q.options.slice(),
            correctIndex: q.answer >= 0 ? q.answer : 0,
            chapter: q.chapter, unit: String(q.section), explanation: q.why
          };
        }
        var e = findEntry(id);
        if (e) return hydrate(e);
        var bankQ = bankMap && bankMap[id];
        return bankQ ? bankEntry(bankQ) : null;
      }
      function startPractice(ids, source, all) {
        ids = (ids || []).filter(Boolean);
        if (!ids.length) return;
        st.source = source; st.ids = ids.slice(); st.idx = 0;
        st.selected = null; st.feedback = null; st.notice = ''; st.view = 'practice';
        st.active = lookup(st.ids[0]) || bankEntry({ id: st.ids[0], q: '(Question ' + st.ids[0] + ')', options: [], answer: -1, chapter: '', section: '', why: '' });
        navigate({ view: 'practice', bank: source === 'wrong' ? 'wrong' : '', all: all ? '1' : '', id: all ? '' : st.ids[0] });
        draw();
      }
      function next() {
        if (st.idx < st.ids.length - 1) {
          st.idx++; st.selected = null; st.feedback = null;
          st.active = lookup(st.ids[st.idx]);
          navigate({ id: st.ids[st.idx] });
          draw();
        } else {
          st.view = st.source === 'wrong' ? 'wrong' : 'list';
          st.ids = []; st.idx = 0; st.active = null; st.selected = null; st.feedback = null;
          refresh();
          navigate({ view: st.view, id: '', all: '', bank: '' });
          draw();
        }
      }
      function answer(index) {
        if (st.feedback || !st.active) return;
        st.selected = index;
        var id = st.active.id, right = index === num(st.active.correctIndex);
        if (right) {
          if (st.source === 'wrong') {
            var res = recordWrongCorrect(id); refresh();
            st.feedback = {
              correct: true,
              message: res.mastered ? 'Mastered — this question has left the Wrong Only bank.' :
                'Correct — ' + res.days + '/' + MASTERY_DAYS + ' correct days. Answer it again on a different day to clear it.'
            };
          } else {
            removeReview(id);
            st.feedback = { correct: true, message: 'Correct — this question has been cleared from your review list.' };
          }
        } else {
          if (st.source === 'wrong') resetWrong(id); else bumpMiss(id);
          st.feedback = { correct: false, message: 'Not quite. It stays in your list so you can try again another time.' };
        }
        draw();
      }
      /* A hash such as #tool/open=review&view=practice&id=Q1 must survive a
         router re-render, so rebuild the practice queue from the hash. */
      function restorePractice() {
        if (st.view !== 'practice') return;
        var ids = [];
        if (initial.all === '1') ids = st.source === 'wrong' ? Object.keys(st.wrong) : st.entries.map(function (e) { return e.id; });
        else if (initial.id) ids = [initial.id];
        if (!ids.length) { st.view = st.source === 'wrong' ? 'wrong' : 'list'; return; }
        st.ids = ids;
        var at = ids.indexOf(initial.id);
        st.idx = at >= 0 ? at : 0;
        st.active = lookup(st.ids[st.idx]) || bankEntry({ id: st.ids[st.idx], q: '(Question ' + st.ids[st.idx] + ')', options: [], answer: -1, chapter: '', section: '', why: '' });
      }
      function goView(view) {
        if (view === 'practice') {
          if (st.entries.length) startPractice(st.entries.map(function (e) { return e.id; }), 'review', true);
          return;
        }
        st.view = (view === 'wrong') ? 'wrong' : 'list';
        st.feedback = null; st.selected = null; st.notice = ''; st.ids = []; st.idx = 0; st.active = null; st.source = 'review';
        navigate({ view: st.view, id: '', all: '', bank: '' });
        draw();
      }

      /* ---------- events ---------- */
      root.addEventListener('click', function (event) {
        var btn = actionNode(root, event);
        if (!btn || btn.disabled) return;
        var act = btn.getAttribute('data-act'), id = btn.getAttribute('data-id');
        if (act === 'tab') goView(btn.getAttribute('data-view'));
        else if (act === 'practice-all') startPractice(st.entries.map(function (e) { return e.id; }), 'review', true);
        else if (act === 'practice-one') startPractice([id], 'review', false);
        else if (act === 'practice-one-wrong') startPractice([id], 'wrong', false);
        else if (act === 'practice-wrong-all') startPractice(Object.keys(st.wrong), 'wrong', true);
        else if (act === 'answer') answer(parseInt(btn.getAttribute('data-index'), 10) || 0);
        else if (act === 'next') next();
        else if (act === 'move-one') { moveToWrong(id); draw(); }
        else if (act === 'move-practice') { if (st.active && st.source === 'review') moveToWrong(st.active.id); next(); }
        else if (act === 'move-all') {
          var all = st.entries.slice();
          all.forEach(function (e) { moveToWrong(e.id); });
          st.notice = 'Moved ' + plural(all.length, 'question') + ' to MCQ Wrong Only.';
          if (st.view === 'practice') { st.view = 'list'; st.ids = []; st.idx = 0; st.active = null; st.feedback = null; }
          navigate({ view: st.view, id: '', all: '', bank: '' });
          draw();
        }
        else if (act === 'remove') { removeReview(id); draw(); }
        else if (act === 'wrong-remove') { removeWrong(id); draw(); }
        else if (act === 'clear-all') {
          if (!window.confirm('Remove every question from your review list?')) return;
          writeMap(REVIEW_KEY, {}); refresh(); st.notice = ''; draw();
        }
        else if (act === 'clear-wrong') {
          if (!window.confirm('Remove every question from MCQ Wrong Only?')) return;
          writeMap(WRONG_KEY, {}); refresh(); st.notice = ''; draw();
        }
        else if (act === 'clear-filters') {
          st.q = ''; st.sec = ''; st.status = '';
          qInput.value = ''; secSelect.value = ''; statusSelect.value = '';
          navigate({ q: '', sec: '', status: '' }, true);
          draw();
        }
      });
      root.addEventListener('keydown', function (event) {
        if (event.key !== 'Enter' && event.keyCode !== 13) return;
        var t = event.target;
        if (t && t.getAttribute && t.getAttribute('data-act') === 'answer') answer(parseInt(t.getAttribute('data-index'), 10) || 0);
      });
      qInput.addEventListener('input', function () {
        clearTimeout(st.filterTimer);
        st.filterTimer = setTimeout(function () {
          st.q = qInput.value.trim();
          navigate({ q: st.q }, true);
          draw();
        }, 180);
      });
      secSelect.addEventListener('change', function () { st.sec = secSelect.value; navigate({ sec: st.sec }, true); draw(); });
      statusSelect.addEventListener('change', function () { st.status = statusSelect.value; navigate({ status: st.status }, true); draw(); });

      /* ---------- boot: inline review entries first, then hydrate from banks ---------- */
      refresh();
      restorePractice();
      draw();
      ensureBank().then(function () {
        st.bankReady = true;
        refresh(); populateSections(); restorePractice(); draw();
      });
    }
  };
})();
