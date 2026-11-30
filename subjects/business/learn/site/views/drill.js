/* EcBiz Business — native learn-site "MCQ drill" tool module.
 * Port of the drill mode in subjects/business/js/views/quiz.js. Plain ES5-style
 * browser JavaScript: no build step, no dependencies, no embedded documents.
 * Question banks come from LearnData.load('mcq-section1'..'mcq-section6').
 * Progress uses the old workspace keys ecbiz_mcq_wrong, ecbiz_mcq_completed and
 * a draft at ecbiz_mcq_drill_state; GIS Points go through window.FreshPoints.
 * Filter state is kept in location.hash so the site router can restore it. */
(function () {
  'use strict';
  window.LearnTools = window.LearnTools || {};

  var STYLE_ID = 'learn-drill-style';
  var WRONG_KEY = 'mcq_wrong';                  /* LearnData.store -> ecbiz_mcq_wrong */
  var LEGACY_WRONG_KEY = 'ecbiz_mcq_wrong';     /* raw fallback for legacy writes */
  var COMPLETED_KEY = 'mcq_completed';          /* -> ecbiz_mcq_completed */
  var DRAFT_KEY = 'mcq_drill_state';            /* -> ecbiz_mcq_drill_state */
  var MASTERY_DAYS_REQUIRED = 2;
  var LETTERS = ['A', 'B', 'C', 'D'];
  var SIZES = [3, 5, 10, 20];
  var STATE_KEYS = ['section', 'chapter', 'size', 'wrong'];
  var SECTION_LABELS = {
    '1': 'Business Activity',
    '2': 'People in Business',
    '3': 'Marketing',
    '4': 'Operations',
    '5': 'Finance',
    '6': 'External Influences'
  };
  var CONFETTI_COLORS = ['#1e5c45', '#dbeaad', '#f4b57e', '#a45c2b'];
  var bankPromise = null;

  /* ------------------------------------------------------------------ */
  /* MCQ mastery (shared with the workspace)                              */
  /* ------------------------------------------------------------------ */
  var MASTERY = window.BizMcqMastery;
  function qid(q) {
    if (!q) return '';
    return String(q.id || ((q.chapter || '') + '|' + (q.q || '')));
  }
  function masteryRecord(q, correct) {
    if (!MASTERY || typeof MASTERY.record !== 'function' || !q) return;
    try { MASTERY.record(qid(q), !!correct); } catch (err) {}
  }
  function masteryFilter(list) {
    if (!MASTERY || typeof MASTERY.filter !== 'function') return list;
    try { return MASTERY.filter(list, qid).items; } catch (err) { return list; }
  }
  function masteryNote() {
    if (!MASTERY || typeof MASTERY.noteHtml !== 'function') return '';
    try { return MASTERY.noteHtml(MASTERY.hiddenCount(), 'hm-note'); } catch (err) { return ''; }
  }

  /* ------------------------------------------------------------------ */
  /* Small helpers                                                        */
  /* ------------------------------------------------------------------ */

  function esc(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function isArray(v) { return Object.prototype.toString.call(v) === '[object Array]'; }
  function has(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }
  function num(v) { var n = Number(v); return isFinite(n) ? n : 0; }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function dayKey() { var d = new Date(); return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()); }
  function todayUTC() { return new Date().toISOString().slice(0, 10); }
  function shuffle(arr) {
    var a = arr.slice(), i, j, t;
    for (i = a.length - 1; i > 0; i--) { j = Math.floor(Math.random() * (i + 1)); t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function actionNode(root, event) {
    var node = event.target;
    while (node && node !== root && node.getAttribute) {
      if (node.getAttribute('data-act')) return node;
      node = node.parentNode;
    }
    return null;
  }
  function param(params, key) {
    if (!params) return '';
    if (typeof params.get === 'function') { try { return params.get(key) || ''; } catch (e) { } }
    if (typeof params === 'object') return params[key] == null ? '' : String(params[key]);
    return '';
  }

  function storeGet(key, fallback) {
    try {
      if (window.LearnData && window.LearnData.store) return window.LearnData.store.get(key, fallback);
    } catch (e) { }
    return fallback;
  }
  function storeSet(key, value) {
    try { if (window.LearnData && window.LearnData.store) window.LearnData.store.set(key, value); } catch (e) { }
  }
  function storeDel(key) {
    try { if (window.LearnData && window.LearnData.store) window.LearnData.store.remove(key); } catch (e) { }
  }
  function rawGet(key, fallback) {
    try { if (window.LearnData && window.LearnData.raw) return window.LearnData.raw.get(key, fallback); } catch (e) { }
    return fallback;
  }
  function award(amount, label, claim) {
    try {
      if (window.FreshPoints && typeof window.FreshPoints.earn === 'function') {
        window.FreshPoints.earn('Business', amount, label, claim);
      }
    } catch (e) { }
  }

  /* ------------------------------------------------------------------ */
  /* Module-only styling: the site's page, panel, opts, fb and seg classes */
  /* do the heavy lifting; these rules only lay out the drill controls.    */
  /* ------------------------------------------------------------------ */

  function injectStyle() {
    if (document.getElementById(STYLE_ID)) return;
    var s = document.createElement('style');
    s.id = STYLE_ID;
    s.textContent = [
      '.drill{display:grid;gap:18px}',
      '.drill .drill-filters{margin:0;align-items:center}',
      '.drill .drill-filters .seg button.is-on{background:var(--ink);color:#fff}',
      '.drill .drill-select{display:inline-flex;align-items:center;gap:8px;font:500 13.5px var(--display);color:var(--ink-2)}',
      '.drill .drill-select select{height:34px;max-width:220px;border:1px solid var(--line);border-radius:999px;padding:0 12px;background:#fff;font:400 14px var(--display);color:var(--ink-2)}',
      '.drill .drill-wrong.is-on{background:var(--ink);border-color:var(--ink);color:#fff}',
      '.drill .drill-num{font:600 11px var(--mono,monospace);margin-left:5px;font-variant-numeric:tabular-nums;opacity:.8}',
      '.drill .drill-count{font:500 12.5px var(--display);color:var(--ink-3);margin-left:auto;font-variant-numeric:tabular-nums}',
      '.drill .drill-notice:empty{display:none}',
      '.drill .drill-msg{padding:10px 14px;border-radius:12px;background:var(--tint);color:var(--ink-2);font:400 14.5px/1.5 var(--body)}',
      '.drill .drill-flow{display:grid;gap:14px}',
      '.drill .drill-stat{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;font:500 13px var(--display);color:var(--ink-2);font-variant-numeric:tabular-nums}',
      '.drill .drill-stat b{color:var(--ink)}',
      '.drill .drill-streak{color:var(--good);font-weight:500}',
      '.drill .drill-card{display:grid;gap:10px;padding:18px 20px}',
      '.drill .drill-q{font:400 19px/1.55 var(--body);color:var(--ink)}',
      '.drill .opts.drill-opts{grid-template-columns:1fr;gap:8px}',
      '.drill .opts button.drill-opt{display:flex;align-items:flex-start;gap:10px;width:100%;padding:11px 14px}',
      '.drill .opts .drill-opt .optk{margin-right:0}',
      '.drill .opts button.drill-opt.is-muted{opacity:.58}',
      '.drill .drill-opt-body{min-width:0;overflow-wrap:anywhere}',
      '.drill .drill-why{display:block;margin-top:8px;font:400 13.5px/1.5 var(--body);color:var(--ink-2)}',
      '.drill .drill-why.good{color:var(--good)}',
      '.drill .drill-why.bad{color:#a4551d}',
      '.drill .drill-actions{border-top:1px solid var(--line);padding-top:12px;justify-content:space-between}',
      '.drill .drill-results{display:grid;gap:10px;padding:26px;text-align:center;justify-items:center}',
      '.drill .drill-results h2{font:300 clamp(34px,4vw,50px)/1.1 var(--display);font-variant-numeric:tabular-nums}',
      '.drill .drill-review{display:grid;gap:12px}',
      '.drill .drill-review article{display:grid;gap:9px;padding:16px 18px}',
      '.drill .drill-review .drill-rev-top{display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;align-items:center;font:500 12.5px var(--display);color:var(--ink-3)}',
      '.drill .drill-review p.drv-q{font:400 16px/1.5 var(--body);color:var(--ink);margin:0}',
      '.drill .drill-empty{display:grid;gap:10px;justify-items:center;text-align:center;padding:32px 20px}',
      '.drill .drill-empty h3{font-size:22px}',
      '.drill .drill-empty p{font:400 15px/1.5 var(--body);color:var(--ink-2)}',
      '@keyframes drillFall{0%{opacity:1;transform:translate3d(0,0,0) rotate(0deg)}100%{opacity:0;transform:translate3d(var(--dx,0px),var(--dy,100vh),0) rotate(var(--rot,540deg))}}',
      '.drill-confetti{position:fixed;inset:0;z-index:9999;pointer-events:none;overflow:hidden}',
      '.drill-confetti i{position:absolute;top:-14px;width:8px;height:12px;border-radius:2px;animation:drillFall 1.6s ease-out forwards}',
      '@media(max-width:760px){.drill .drill-count{margin-left:0}.drill .drill-card{padding:15px}}'
    ].join('\n');
    document.head.appendChild(s);
  }

  function celebrate() {
    try {
      var host = document.createElement('div');
      host.className = 'drill-confetti';
      host.setAttribute('aria-hidden', 'true');
      var w = window.innerWidth || 900, i;
      for (i = 0; i < 44; i++) {
        var p = document.createElement('i');
        p.style.left = (Math.random() * w) + 'px';
        p.style.background = CONFETTI_COLORS[i % CONFETTI_COLORS.length];
        p.style.setProperty('--dx', Math.round((Math.random() - 0.5) * 180) + 'px');
        p.style.setProperty('--dy', Math.round((window.innerHeight || 700) * (0.7 + Math.random() * 0.5)) + 'px');
        p.style.setProperty('--rot', Math.round((Math.random() - 0.5) * 1080) + 'deg');
        p.style.animationDelay = Math.round(Math.random() * 150) + 'ms';
        host.appendChild(p);
      }
      (document.body || document.documentElement).appendChild(host);
      window.setTimeout(function () { if (host.parentNode) host.parentNode.removeChild(host); }, 1900);
    } catch (e) { }
  }

  /* ------------------------------------------------------------------ */
  /* Question bank                                                        */
  /* ------------------------------------------------------------------ */

  function normalBank(q, section) {
    var rawOpts = (q && q.options && typeof q.options === 'object') ? q.options : {};
    var keys = Object.keys(rawOpts), options = {}, i;
    for (i = 0; i < keys.length; i++) options[keys[i]] = String(rawOpts[keys[i]]);
    var exp = (q && q.explanation && typeof q.explanation === 'object') ? q.explanation : {};
    return {
      id: String(q && q.id || ''),
      section: String(section),
      chapter: String(q && q.chapter || ''),
      questionNumber: String(q && (q.questionNumber || q.id) || ''),
      questionType: String(q && q.questionType || 'MCQ'),
      q: String(q && q.question || ''),
      keys: keys,
      options: options,
      correctOption: String(q && q.correctOption || ''),
      correctAnswer: String(q && q.correctAnswer || options[q && q.correctOption] || ''),
      why: String(exp.correct_reason || ''),
      distractors: (exp.distractor_reasons && typeof exp.distractor_reasons === 'object') ? exp.distractor_reasons : {}
    };
  }

  function loadBank() {
    if (bankPromise) return bankPromise;
    if (!window.LearnData || typeof window.LearnData.load !== 'function') {
      return Promise.reject(new Error('Question data is not available in this site.'));
    }
    bankPromise = Promise.all([1, 2, 3, 4, 5, 6].map(function (n) {
      return window.LearnData.load('mcq-section' + n);
    })).then(function (parts) {
      var out = [];
      parts.forEach(function (arr, i) {
        (isArray(arr) ? arr : []).forEach(function (q) {
          var item = normalBank(q, i + 1);
          if (item.id && item.q) out.push(item);
        });
      });
      return masteryFilter(out);
    })['catch'](function (e) { bankPromise = null; throw e; });
    return bankPromise;
  }

  /* ------------------------------------------------------------------ */
  /* Wrong Only bank — ecbiz_mcq_wrong, same shape as the old workspace   */
  /* ------------------------------------------------------------------ */

  function normalWrong(v, id) {
    var e = (v && typeof v === 'object') ? v : {};
    return {
      id: String(e.id || id || ''),
      correctDates: isArray(e.correctDates) ? e.correctDates.slice() : [],
      missedAt: num(e.missedAt) || Date.now()
    };
  }
  function readWrong() {
    var data = storeGet(WRONG_KEY, null), map = {}, id;
    if (data === null) data = rawGet(LEGACY_WRONG_KEY, null);
    if (isArray(data)) {
      for (id = 0; id < data.length; id++) {
        var sid = String(data[id]);
        if (sid) map[sid] = { id: sid, correctDates: [], missedAt: Date.now() };
      }
      storeSet(WRONG_KEY, map);
      return map;
    }
    if (data && typeof data === 'object') {
      for (id in data) { if (has(data, id)) map[id] = normalWrong(data[id], id); }
    }
    return map;
  }
  function writeWrong(map) { storeSet(WRONG_KEY, map); }
  function wrongIds() {
    var map = readWrong(), ids = [], id;
    for (id in map) { if (has(map, id)) ids.push(id); }
    return ids;
  }
  function recordIncorrect(id) {
    if (!id) return;
    var map = readWrong();
    map[id] = { id: id, correctDates: [], missedAt: Date.now() };
    writeWrong(map);
  }
  function recordCorrect(id) {
    var result = { mastered: false, days: 0 }, map, entry, dates, today;
    if (!id) return result;
    map = readWrong(); entry = map[id];
    if (!entry) return result;
    dates = entry.correctDates.slice(); today = dayKey();
    if (dates.indexOf(today) === -1) dates.push(today);
    if (dates.length >= MASTERY_DAYS_REQUIRED) {
      delete map[id]; writeWrong(map);
      return { mastered: true, days: dates.length };
    }
    entry.correctDates = dates;
    map[id] = entry;
    writeWrong(map);
    return { mastered: false, days: dates.length };
  }
  function bumpCompleted() {
    storeSet(COMPLETED_KEY, num(storeGet(COMPLETED_KEY, 0)) + 1);
  }

  /* ------------------------------------------------------------------ */
  /* Draft persistence                                                    */
  /* ------------------------------------------------------------------ */

  function saveDraft(st) {
    if (st.completed || !st.questions.length) return;
    storeSet(DRAFT_KEY, {
      ids: st.questions.map(function (q) { return q.id; }),
      index: st.index, answered: st.answered, selected: st.selected,
      score: st.score, streak: st.streak, maxStreak: st.maxStreak, notice: st.notice,
      history: st.history.map(function (a) {
        return { id: a.item.id, selected: a.selected, isCorrect: a.isCorrect };
      }),
      section: st.section, chapter: st.chapter, size: st.size, wrongOnly: st.wrongOnly
    });
  }
  function clearDraft() { storeDel(DRAFT_KEY); }
  function restoreDraft(st, byId) {
    var d = storeGet(DRAFT_KEY, null), qs = [], i, item, at;
    if (!d || typeof d !== 'object' || !isArray(d.ids) || !d.ids.length) return false;
    if (String(d.section || 'all') !== st.section || String(d.chapter || 'all') !== st.chapter) return false;
    if (num(d.size) !== st.size || !!d.wrongOnly !== st.wrongOnly) return false;
    for (i = 0; i < d.ids.length; i++) {
      item = byId[String(d.ids[i])];
      if (item) qs.push(item);
    }
    if (!qs.length) return false;
    st.questions = qs;
    st.index = Math.max(0, Math.min(num(d.index), qs.length - 1));
    st.answered = !!d.answered;
    st.selected = LETTERS.indexOf(d.selected) >= 0 ? d.selected : null;
    st.score = num(d.score); st.streak = num(d.streak); st.maxStreak = num(d.maxStreak);
    st.notice = String(d.notice || '');
    st.history = [];
    if (isArray(d.history)) {
      for (i = 0; i < d.history.length; i++) {
        var a = d.history[i];
        item = byId[String(a && a.id)];
        if (item) st.history.push({ item: item, selected: String(a.selected || ''), isCorrect: !!a.isCorrect });
      }
    }
    if (!st.answered) st.notice = '';
    st.completed = false;
    return true;
  }

  /* ------------------------------------------------------------------ */
  /* Hash state — filters survive a site re-render                        */
  /* ------------------------------------------------------------------ */

  function parseState(text) {
    var out = {}, parts = String(text || '').replace(/^#/, '').split(/[?&]/), i;
    for (i = 0; i < parts.length; i++) {
      var kv = parts[i], at = kv.indexOf('='), k, v;
      if (at < 0) continue;
      try { k = decodeURIComponent(kv.slice(0, at)); v = decodeURIComponent(kv.slice(at + 1)); } catch (e) { continue; }
      if (STATE_KEYS.indexOf(k) >= 0) out[k] = v;
    }
    return out;
  }
  function baseHash() {
    var parts = String(location.hash || '').replace(/^#/, '').split(/[?&]/), keep = [], i, k;
    for (i = 0; i < parts.length; i++) {
      if (!parts[i]) continue;
      k = parts[i].split('=')[0];
      try { k = decodeURIComponent(k); } catch (e) { }
      if (STATE_KEYS.indexOf(k) >= 0) continue;
      keep.push(parts[i]);
    }
    return '#' + (keep.join('&') || 'tool/open=drill');
  }
  function readState(params) {
    var s = parseState(location.hash), k;
    if (typeof params === 'string') {
      var p = parseState(params);
      for (k in p) { if (has(p, k) && !has(s, k)) s[k] = p[k]; }
    } else if (params && typeof params === 'object') {
      for (k = 0; k < STATE_KEYS.length; k++) {
        var key = STATE_KEYS[k], val = param(params, key);
        if (!has(s, key) && val !== '') s[key] = val;
      }
    }
    return s;
  }

  /* ------------------------------------------------------------------ */
  /* Public module                                                        */
  /* ------------------------------------------------------------------ */

  window.LearnTools['drill'] = {
    title: 'MCQ drill',
    render: function (host, params) {
      if (!host) return;
      injectStyle();
      host.innerHTML = '';

      var root = document.createElement('div');
      root.className = 'page drill';
      root.innerHTML =
        '<nav class="crumbs" aria-label="Breadcrumb"><a href="#business">Business</a><span>MCQ drill</span></nav>' +
        '<header class="page-head"><p class="kicker">Cambridge IGCSE Business Studies · Active recall</p>' +
          '<h1>MCQ <span>drill</span></h1>' +
          '<p>Drill the verified Cambridge multiple-choice bank by unit and sub-topic. Every answer is marked ' +
          'instantly with the mark scheme reason. Missed questions go into Wrong Only until you answer them ' +
          'correctly on two different days.</p>' +
          '<p class="hm-note" data-wait>Loading the question bank…</p></header>' +
        '<div class="call key"><span class="lbl">How it works</span>Pick a unit, a sub-topic and a set size, then ' +
          'answer the questions one at a time. Each correct answer earns +3 GIS Points; 70% or more in a set ' +
          'earns a further +10. Progress is saved in this browser.</div>' +
        '<div class="filterbar drill-filters" data-filters></div>' +
        '<div class="drill-notice" data-notice aria-live="polite"></div>' +
        '<div data-body><p class="hm-note">Loading the question bank…</p></div>';
      host.appendChild(root);

      var initial = readState(params);
      var hashBase = baseHash();
      var filters = root.querySelector('[data-filters]');
      var body = root.querySelector('[data-body]');
      var noticeEl = root.querySelector('[data-notice]');
      var waitEl = root.querySelector('[data-wait]');

      var st = {
        items: [], byId: {}, sections: [],
        section: /^[1-6]$/.test(initial.section || '') ? initial.section : 'all',
        chapter: initial.chapter || 'all',
        size: SIZES.indexOf(num(initial.size)) >= 0 ? num(initial.size) : 3,
        wrongOnly: initial.wrong === '1' || initial.wrong === 'true',
        questions: [], index: 0, answered: false, selected: null,
        score: 0, streak: 0, maxStreak: 0, history: [],
        completed: false, notice: '', bankReady: false
      };

      function writeHash() {
        var parts = [], k, v;
        parts.push('section=' + encodeURIComponent(st.section));
        parts.push('size=' + encodeURIComponent(String(st.size)));
        if (st.chapter !== 'all') parts.push('chapter=' + encodeURIComponent(st.chapter));
        if (st.wrongOnly) parts.push('wrong=1');
        var h = hashBase + '&' + parts.join('&');
        if (location.hash === h) return;
        try {
          if (window.history && window.history.replaceState) window.history.replaceState(null, '', h);
          else location.hash = h;
        } catch (e) { try { location.hash = h; } catch (e2) { } }
      }

      /* ---------------- filters, bank and set building ---------------- */

      function chaptersFor(section) {
        var out = [], seen = {}, i, q;
        for (i = 0; i < st.items.length; i++) {
          q = st.items[i];
          if (q && (section === 'all' || q.section === section) && q.chapter && !seen[q.chapter]) {
            seen[q.chapter] = true; out.push(q.chapter);
          }
        }
        return out.sort();
      }
      function filteredPool() {
        var ids = st.wrongOnly ? wrongIds() : null, idMap = {}, i, q, out = [];
        if (ids) for (i = 0; i < ids.length; i++) idMap[ids[i]] = true;
        for (i = 0; i < st.items.length; i++) {
          q = st.items[i];
          if (!q) continue;
          if (st.section !== 'all' && q.section !== st.section) continue;
          if (st.chapter !== 'all' && q.chapter !== st.chapter) continue;
          if (st.wrongOnly && !idMap[q.id]) continue;
          out.push(q);
        }
        return masteryFilter(out);
      }
      function startNewSet(size, section, chapter, onlyWrong) {
        if (size) st.size = size;
        if (section !== undefined && section !== null) st.section = section;
        if (chapter !== undefined && chapter !== null) st.chapter = chapter;
        if (onlyWrong !== undefined && onlyWrong !== null) st.wrongOnly = !!onlyWrong;
        clearDraft();
        var chapters = chaptersFor(st.section);
        if (st.chapter !== 'all' && chapters.indexOf(st.chapter) === -1) st.chapter = 'all';
        st.questions = shuffle(filteredPool()).slice(0, Math.min(st.size, filteredPool().length));
        st.index = 0; st.answered = false; st.selected = null;
        st.score = 0; st.streak = 0; st.maxStreak = 0;
        st.history = []; st.completed = false; st.notice = '';
        writeHash();
        draw();
      }
      function answerQuestion(letter) {
        var q, correct, progress;
        if (st.answered || st.completed || !st.questions[st.index]) return;
        if (LETTERS.indexOf(letter) === -1) return;
        st.answered = true; st.selected = letter;
        q = st.questions[st.index];
        correct = letter === q.correctOption;
        bumpCompleted();
        masteryRecord(q, correct);
        if (correct) {
          st.score++; st.streak++;
          if (st.streak > st.maxStreak) st.maxStreak = st.streak;
          progress = recordCorrect(q.id);
          if (progress.mastered) {
            st.notice = 'Mastered! You answered this correctly on ' + MASTERY_DAYS_REQUIRED +
              ' different days, so it has left the Wrong Only bank.';
          } else if (progress.days > 0) {
            st.notice = 'Mastery progress ' + progress.days + '/' + MASTERY_DAYS_REQUIRED +
              ' days. Answer it correctly again on a different day to clear it from Wrong Only.';
          }
          award(3, 'Correct MCQ answer', 'mcq:' + q.id);
        } else {
          st.streak = 0;
          recordIncorrect(q.id);
          st.notice = 'Added to Wrong Only. Get it right on ' + MASTERY_DAYS_REQUIRED + ' different days to remove it.';
        }
        st.history.push({
          item: q,
          selected: (q.options && q.options[letter]) ? q.options[letter] : '',
          isCorrect: correct
        });
        saveDraft(st);
        draw();
      }
      function nextQuestion() {
        if (st.index < st.questions.length - 1) {
          st.index++; st.answered = false; st.selected = null; st.notice = '';
          saveDraft(st); draw(); return;
        }
        st.completed = true;
        clearDraft();
        var pct = st.questions.length ? Math.round(st.score / st.questions.length * 100) : 0;
        if (pct >= 70) {
          award(10, 'MCQ drill passed', 'drill:' + todayUTC());
          celebrate();
        }
        draw();
      }

      /* ---------------- drawing ---------------- */

      function drawFilters() {
        var chapters = chaptersFor(st.section), out = [], i;
        out.push('<div class="seg" role="group" aria-label="Filter drills by syllabus section">');
        out.push('<button type="button" data-act="section" data-section="all" aria-pressed="' + (st.section === 'all') +
          '" class="' + (st.section === 'all' ? 'is-on' : '') + '">All units</button>');
        for (i = 0; i < st.sections.length; i++) {
          var sec = st.sections[i];
          out.push('<button type="button" data-act="section" data-section="' + esc(sec) + '" aria-pressed="' +
            (st.section === sec) + '" title="Section ' + esc(sec) + ': ' + esc(SECTION_LABELS[sec] || '') +
            '" class="' + (st.section === sec ? 'is-on' : '') + '">S' + esc(sec) + '</button>');
        }
        out.push('</div>');
        out.push('<label class="drill-select">Sub-topic <select data-chapter aria-label="Filter by sub-topic">' +
          '<option value="all"' + (st.chapter === 'all' ? ' selected' : '') + '>All sub-topics</option>');
        for (i = 0; i < chapters.length; i++) {
          out.push('<option value="' + esc(chapters[i]) + '"' + (st.chapter === chapters[i] ? ' selected' : '') +
            '>' + esc(chapters[i]) + '</option>');
        }
        out.push('</select></label>');
        out.push('<div class="seg" role="group" aria-label="Number of questions">');
        for (i = 0; i < SIZES.length; i++) {
          out.push('<button type="button" data-act="size" data-size="' + SIZES[i] + '" aria-pressed="' +
            (st.size === SIZES[i]) + '" class="' + (st.size === SIZES[i] ? 'is-on' : '') + '">' + SIZES[i] + 'Q</button>');
        }
        out.push('</div>');
        out.push('<button type="button" class="chip drill-wrong' + (st.wrongOnly ? ' is-on' : '') +
          '" data-act="wrongonly" aria-pressed="' + st.wrongOnly + '" title="Drill only questions you previously got wrong. ' +
          'A question leaves Wrong Only after two correct answers on different days.">Wrong Only' +
          '<span class="drill-num">' + wrongIds().length + '</span></button>');
        out.push('<button type="button" class="chip" data-act="refresh" title="Draw a new random set">New set</button>');
        out.push('<button type="button" class="chip" data-act="shuffle" title="Shuffle the current set">Shuffle</button>');
        out.push('<span class="drill-count">' + filteredPool().length + ' matching</span>');
        filters.innerHTML = out.join('');
      }
      function drawNotice() {
        noticeEl.innerHTML = st.notice ? '<div role="status" class="drill-msg">' + esc(st.notice) + '</div>' : '';
      }
      function reasonFor(q, letter) {
        if (letter === q.correctOption) return q.why;
        return String(q.distractors[letter] || '');
      }
      function questionHtml() {
        var q = st.questions[st.index], out = [], i, pct, correct, reason, cls;
        pct = st.questions.length ? Math.round((st.index + 1) / st.questions.length * 100) : 0;
        out.push('<div class="drill-flow">');
        out.push('<div><div class="drill-stat"><span>Question <b>' + (st.index + 1) + '</b> of ' + st.questions.length +
          ' · Score <b>' + st.score + ' / ' + st.index + '</b></span>' +
          (st.streak >= 2 ? '<span class="drill-streak">' + st.streak + ' question streak</span>' : '') +
          '</div><div class="meter" role="progressbar" aria-label="Drill progress" aria-valuemin="1" aria-valuemax="' +
          st.questions.length + '" aria-valuenow="' + (st.index + 1) + '"><i style="--v:' + pct + '%"></i></div></div>');
        out.push('<article class="panel drill-card"><p class="kicker">Question #' + esc(q.questionNumber || q.id) +
          ' · ' + esc(q.chapter) + ' · ' + esc(q.questionType) + '</p>' +
          '<p class="drill-q">' + esc(q.q) + '</p>' +
          '<p class="hm-note">Select the exact textbook definition or mark scheme answer below.</p></article>');
        out.push('<div class="opts drill-opts">');
        for (i = 0; i < LETTERS.length; i++) {
          var letter = LETTERS[i];
          var optionText = (q.options && q.options[letter]) ? q.options[letter] : '';
          var isCorrect = letter === q.correctOption;
          var isSelected = st.selected === letter;
          cls = st.answered ? (isCorrect ? 'is-right' : (isSelected ? 'is-wrong' : 'is-muted')) : '';
          reason = st.answered ? reasonFor(q, letter) : '';
          out.push('<button type="button" class="drill-opt ' + cls + '" data-act="answer" data-letter="' + letter +
            '"' + (st.answered ? ' disabled' : '') + '><i class="optk">' +
            (st.answered && isCorrect ? '✓' : (st.answered && isSelected ? '✕' : letter)) + '</i>' +
            '<span class="drill-opt-body"><span>' + esc(optionText) + '</span>');
          if (reason) {
            out.push('<span class="drill-why ' + (isCorrect ? 'good' : 'bad') + '"><b>' +
              (isCorrect ? 'Why correct: ' : 'Why wrong: ') + '</b>' + esc(reason) + '</span>');
          }
          out.push('</span></button>');
        }
        out.push('</div>');
        if (st.answered) {
          correct = st.selected === q.correctOption;
          out.push('<div role="status" class="fb ' + (correct ? 'ok' : 'no') + '"><b>' +
            (correct ? 'Correct option selected.' : 'Incorrect option selected — added to Wrong Only review bank.') +
            '</b></div>');
        }
        out.push('<div class="hm-row drill-actions"><span class="hm-note">' +
          (st.answered ? 'Review the reasons above before moving on.' : 'Choose one of the four options above.') +
          '</span>' +
          (st.answered ? '<button type="button" class="btn small" data-act="next">' +
            (st.index < st.questions.length - 1 ? 'Next question →' : 'Finish drill & view results →') +
            '</button>' : '') + '</div>');
        out.push('</div>');
        return out.join('');
      }
      function resultsHtml() {
        var total = st.questions.length, pct = total ? Math.round(st.score / total * 100) : 0, out = [], i, a;
        out.push('<div class="drill-flow">');
        out.push('<section class="panel drill-results"><p class="kicker">Active recall assessment complete</p>' +
          '<h2>' + st.score + ' / ' + total + ' (' + pct + '%)</h2>' +
          '<p class="hm-note">' + (st.score === total
            ? '100% precision. You nailed every Cambridge definition and avoided every distractor trap.'
            : pct >= 70
              ? 'Strong performance. You identified the majority of verified syllabus definitions.'
              : 'Active recall improves rapidly with repetition. Use Wrong Only mode to drill missed items — ' +
                'get each one right on ' + MASTERY_DAYS_REQUIRED + ' different days to clear it.') + '</p>' +
          '<div class="hm-row"><button type="button" class="btn small" data-act="another">Take another ' + st.size +
            ' questions</button><button type="button" class="btn small ghost" data-act="master-drill">10-question master drill</button>' +
            '<a class="chip" href="#tool/open=review">Review mistakes</a>' +
            '<a class="chip" href="#flashcards">Browse flashcards</a></div></section>');
        out.push('<h3>Session answers review</h3><div class="drill-review">');
        for (i = 0; i < st.history.length; i++) {
          a = st.history[i];
          out.push('<article class="' + (a.isCorrect ? 'fb ok' : 'fb no') + '">' +
            '<div class="drill-rev-top"><span>Q' + (i + 1) + ' · ' + esc(a.item.chapter) + ' · #' +
            esc(a.item.questionNumber || a.item.id) + '</span><b>' +
            (a.isCorrect ? '✓ Correct (+3 points)' : '✕ Incorrect (0)') + '</b></div>' +
            '<p class="drv-q">' + esc(a.item.q) + '</p>' +
            '<div><b>Mark scheme: </b>' + esc(a.item.correctAnswer) + '</div>' +
            (a.isCorrect ? '' : '<div><b>Your selection: </b>' + esc(a.selected) + '</div>') + '</article>');
        }
        out.push('</div></div>');
        return out.join('');
      }
      function emptyHtml() {
        var out = ['<div class="panel drill-empty"><p class="kicker">No questions matching filter</p>' +
          '<h3>' + (st.wrongOnly ? 'You have no flagged mistakes in this selection' : 'No MCQs found for this filter') +
          '</h3><p>' + (st.wrongOnly
            ? 'Every question answered wrong goes into Wrong Only until you get it right on ' +
              MASTERY_DAYS_REQUIRED + ' different days.'
            : 'Try broadening your section or sub-topic filter to start a drill.') + '</p><div class="hm-row">'];
        if (st.wrongOnly) out.push('<button type="button" class="btn small" data-act="show-all">Show all matching questions</button>');
        if (st.chapter !== 'all') out.push('<button type="button" class="btn small ghost" data-act="reset-chapter">Reset sub-topic filter</button>');
        out.push('</div></div>');
        return out.join('');
      }
      function draw() {
        if (!st.bankReady) return;
        drawFilters(); drawNotice();
        if (!st.questions.length) body.innerHTML = emptyHtml();
        else if (st.completed) body.innerHTML = resultsHtml();
        else body.innerHTML = questionHtml();
        body.insertAdjacentHTML('beforeend', masteryNote());
      }

      /* ---------------- events ---------------- */

      root.addEventListener('click', function (event) {
        var btn = actionNode(root, event), act, target;
        if (!btn || btn.disabled) return;
        act = btn.getAttribute('data-act');
        if (act === 'section') startNewSet(st.size, btn.getAttribute('data-section'), 'all', st.wrongOnly);
        else if (act === 'size') startNewSet(num(btn.getAttribute('data-size')) || 3, st.section, st.chapter, st.wrongOnly);
        else if (act === 'wrongonly') startNewSet(st.size, st.section, st.chapter, !st.wrongOnly);
        else if (act === 'refresh' || act === 'another') startNewSet(st.size, st.section, st.chapter, st.wrongOnly);
        else if (act === 'master-drill') startNewSet(10, st.section, st.chapter, st.wrongOnly);
        else if (act === 'shuffle') {
          st.questions = shuffle(st.questions);
          st.index = 0; st.answered = false; st.selected = null;
          st.score = 0; st.streak = 0; st.maxStreak = 0;
          st.history = []; st.completed = false; st.notice = '';
          saveDraft(st); draw();
        }
        else if (act === 'show-all') startNewSet(st.size, st.section, st.chapter, false);
        else if (act === 'reset-chapter') startNewSet(st.size, st.section, 'all', st.wrongOnly);
        else if (act === 'answer') answerQuestion(btn.getAttribute('data-letter'));
        else if (act === 'next') nextQuestion();
        else if (act === 'retry') boot();
      });
      root.addEventListener('change', function (event) {
        target = event.target;
        if (!target || !target.getAttribute || target.getAttribute('data-chapter') === null) return;
        st.chapter = target.value;
        startNewSet(st.size, st.section, st.chapter, st.wrongOnly);
      });

      /* ---------------- boot ---------------- */

      function boot() {
        body.innerHTML = '<p class="hm-note">Loading the question bank…</p>';
        if (waitEl) waitEl.textContent = '';
        loadBank().then(function (items) {
          if (root.parentNode !== host) return;
          var seen = {}, i, secs = [];
          st.items = items || [];
          for (i = 0; i < st.items.length; i++) {
            st.byId[st.items[i].id] = st.items[i];
            if (st.items[i].section) seen[st.items[i].section] = true;
          }
          for (i in seen) { if (has(seen, i)) secs.push(i); }
          st.sections = secs.sort(function (a, b) { return num(a) - num(b); });
          if (st.section !== 'all' && st.sections.indexOf(st.section) === -1) st.section = 'all';
          if (st.chapter !== 'all' && chaptersFor(st.section).indexOf(st.chapter) === -1) st.chapter = 'all';
          st.bankReady = true;
          if (waitEl) {
            waitEl.textContent = st.items.length.toLocaleString('en-GB') + ' MCQ questions · ' +
              st.sections.length + ' sections · ' + wrongIds().length + ' in Wrong Only';
          }
          if (!restoreDraft(st, st.byId)) {
            startNewSet(st.size, st.section, st.chapter, st.wrongOnly);
          } else {
            writeHash(); draw();
          }
        })['catch'](function (err) {
          if (root.parentNode !== host) return;
          body.innerHTML = '<div class="panel drill-empty"><h3>The question bank did not load</h3><p>' +
            esc(err && err.message ? err.message : err) + '</p>' +
            '<button type="button" class="btn small" data-act="retry">Try again</button></div>';
        });
      }
      boot();
    }
  };
})();
