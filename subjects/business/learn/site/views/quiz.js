/* EcBiz Business — native learn-site "MCQ challenge" tool module.
 * Port of subjects/business/js/views/quiz.js (the old full Quiz / Drill workspace tool).
 * Plain ES5 JavaScript, no build step, no embedded frames, no dependencies. It renders
 * straight into the host element supplied by the site router. Question data comes from
 * LearnData.load('mcq-section1'..'mcq-section6'); all progress uses the same ecbiz_ keys
 * and formats as the old workspace (quickquiz_state, mcq_wrong, mcq_completed,
 * challenge_history). GIS Points go through window.FreshPoints.earn('Business', ...).
 * Navigation uses location.hash so the site router stays in charge. */
(function () {
  'use strict';
  window.LearnTools = window.LearnTools || {};

  /* ---------- constants: the old workspace's contract ---------- */
  var SECTION_LABELS = {
    '1': 'Business Activity',
    '2': 'People in Business',
    '3': 'Marketing',
    '4': 'Operations',
    '5': 'Finance',
    '6': 'External Influences'
  };
  var MASTERY_DAYS_REQUIRED = 2;
  var TIMER_SECONDS = 60;
  var LETTERS = ['A', 'B', 'C', 'D'];
  var CHALLENGE_REWARDS = { daily: 10, weekly: 20 };
  var DRAFT_KEY = 'quickquiz_state';       /* LearnData.store -> ecbiz_quickquiz_state */
  var RAW_DRAFT = 'ecbiz_quickquiz_state';
  var WRONG_KEY = 'mcq_wrong';             /* LearnData.store -> ecbiz_mcq_wrong */
  var RAW_WRONG = 'ecbiz_mcq_wrong';
  var COMPLETED_KEY = 'mcq_completed';     /* LearnData.store -> ecbiz_mcq_completed */
  var HISTORY_KEY = 'challenge_history';   /* LearnData.store -> ecbiz_challenge_history */
  var RAW_HISTORY = 'ecbiz_challenge_history';
  var STYLE_ID = 'learn-quiz-style';
  /* Hash keys are prefixed so they cannot collide with other tools' query keys. */
  var STATE_KEYS = ['qzmode', 'qzsec', 'qzchap', 'qzsize', 'qzwrong', 'qzcad',
                    'mode', 'section', 'chapter', 'size', 'wrong', 'cadence'];

  var GO = {
    review: '#tool/open=review',
    flashcards: '#flashcards',
    practice: '#practice',
    'study-space': '#tool/open=study-space',
    tools: '#tools'
  };

  /* One timer and one bank fetch at a time. renderSeq invalidates stale timers. */
  var activeTimer = null;
  var bankPromise = null;
  var bankError = '';
  var renderSeq = 0;

  /* ---------- MCQ mastery (shared with the workspace) ---------- */
  var MASTERY = window.BizMcqMastery;
  function qid(q) {
    if (!q) return '';
    return String(q.id || ((q.chapter || '') + '|' + (q.question || '')));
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

  /* ---------- small ES5 helpers ---------- */
  function e(v) {
    return String(v == null ? '' : v)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function isArray(v) { return Object.prototype.toString.call(v) === '[object Array]'; }
  function has(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }
  function num(v) { var n = Number(v); return isFinite(n) ? n : 0; }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function plural(n, w) { return n + ' ' + w + (n === 1 ? '' : 's'); }
  function dayKey() { var d = new Date(); return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()); }
  function todayUTC() { return new Date().toISOString().slice(0, 10); }
  function isoWeekKey() {
    var now = new Date();
    var d = new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
    var dayNum = d.getUTCDay() || 7;
    d.setUTCDate(d.getUTCDate() + 4 - dayNum);
    var yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
    var weekNo = Math.ceil(((d.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);
    return d.getUTCFullYear() + '-W' + pad2(weekNo);
  }
  function imul(a, b) {
    if (Math.imul) return Math.imul(a, b);
    var ah = (a >>> 16) & 0xffff, al = a & 0xffff;
    var bh = (b >>> 16) & 0xffff, bl = b & 0xffff;
    return ((al * bl) + ((((ah * bl + al * bh) & 0xffff) << 16))) | 0;
  }
  function hashString(str) {
    var h = 0x811c9dc5, i;
    for (i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = imul(h, 0x01000193); }
    return Math.abs(h);
  }
  function mulberry32(seed) {
    var a = seed;
    return function () {
      var t = (a += 0x6d2b79f5) | 0;
      t = imul(t ^ (t >>> 15), t | 1);
      t ^= t + imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function shuffleWith(arr, rng) {
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(rng() * (i + 1)), tmp = arr[i];
      arr[i] = arr[j]; arr[j] = tmp;
    }
    return arr;
  }
  function shuffle(arr) { return shuffleWith(arr.slice(), Math.random); }

  /* ---------- storage and data helpers (replace the old EC.* calls) ---------- */
  function storeGet(key, fallback) {
    return window.LearnData && window.LearnData.store ? window.LearnData.store.get(key, fallback) : fallback;
  }
  function storeSet(key, value) {
    if (window.LearnData && window.LearnData.store) window.LearnData.store.set(key, value);
  }
  function storeDel(key) {
    if (window.LearnData && window.LearnData.store) window.LearnData.store.remove(key);
  }
  function rawGet(key, fallback) {
    return window.LearnData && window.LearnData.raw ? window.LearnData.raw.get(key, fallback) : fallback;
  }
  function earnPoints(amount, label, claim) {
    try {
      if (window.FreshPoints && typeof window.FreshPoints.earn === 'function') {
        return window.FreshPoints.earn('Business', amount, label, claim);
      }
    } catch (err) { /* points are optional */ }
  }
  function go(hash) {
    if (!hash || location.hash === hash) return;
    try { location.hash = hash; } catch (err) { /* navigation is optional */ }
  }
  function stopTimer() {
    if (activeTimer !== null) { clearInterval(activeTimer); activeTimer = null; }
  }
  if (window.addEventListener) window.addEventListener('pagehide', stopTimer);

  function actionNode(root, event) {
    var node = event.target;
    while (node && node !== root && node.getAttribute) {
      if (node.getAttribute('data-act')) return node;
      node = node.parentNode;
    }
    return null;
  }

  /* ---------- inline lucide-style icons (static SVG, no runtime dependency) ---------- */
  var ICONS = {
    arrow: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    check: '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
    xcircle: '<circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/>',
    zap: '<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',
    target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
    refresh: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
    layers: '<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 12.18-8.58 3.9a2 2 0 0 1-1.66 0L3.18 12.2"/><path d="m22 17.18-8.58 3.9a2 2 0 0 1-1.66 0L3.18 17.2"/>',
    clipboard: '<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M12 11h4"/><path d="M12 16h4"/><path d="M8 11h.01"/><path d="M8 16h.01"/>',
    headphones: '<path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/>',
    award: '<circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>',
    clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    coins: '<circle cx="8" cy="8" r="6"/><path d="M18.09 10.37A6 6 0 1 1 10.34 18"/><path d="M7 6h1v4"/><path d="m16.71 13.88.7.71-2.82 2.82"/>',
    timer: '<line x1="10" x2="14" y1="2" y2="2"/><line x1="12" x2="15" y1="14" y2="11"/><circle cx="12" cy="14" r="8"/>',
    volume2: '<path d="M11 5 6 9H2v6h4l5 4z"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>',
    volumeX: '<path d="M11 5 6 9H2v6h4l5 4z"/><path d="m22 9-6 6"/><path d="m16 9 6 6"/>'
  };
  function ico(name, cls, id) {
    var d = ICONS[name];
    if (!d) return '';
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" ' +
      'stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ' +
      (id ? 'id="' + id + '" ' : '') + 'class="' + (cls || '') + '" aria-hidden="true">' + d + '</svg>';
  }

  /* ---------- module-only CSS: shared site classes do the heavy lifting ---------- */
  function injectStyle() {
    if (document.getElementById(STYLE_ID)) return;
    var s = document.createElement('style');
    s.id = STYLE_ID;
    s.textContent = [
      '.qz{display:grid;gap:18px}',
      '.qz .qz-shell{padding:0;overflow:hidden}',
      '.qz .qz-modebar{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;padding:14px 18px;border-bottom:1px solid var(--line);background:rgba(255,255,255,.6)}',
      '.qz .qz-modebar .qz-hint{font:400 12.5px/1.4 var(--mono);color:var(--ink-3)}',
      '.qz .qz-modebar button small{opacity:.75;font-family:var(--mono);font-size:10px}',
      '.qz .qz-content{padding:18px}',
      '.qz .qz-work{display:grid;grid-template-columns:234px minmax(0,1fr);gap:16px;align-items:start}',
      '.qz .qz-rail{padding:16px;display:grid;gap:16px;align-content:start}',
      '.qz .qz-seclist{display:grid;gap:6px;margin-top:8px}',
      '.qz .qz-sec{display:flex;align-items:center;gap:9px;width:100%;text-align:left;padding:8px 10px;border:1px solid var(--line);border-radius:10px;background:#fff;color:var(--ink-2);font:500 13.5px/1.3 var(--display);cursor:pointer}',
      '.qz .qz-sec b{font:600 11px var(--mono);color:var(--ink-3)}',
      '.qz .qz-sec:hover{border-color:var(--accent);background:var(--tint)}',
      '.qz .qz-sec.is-on{background:var(--fresh);border-color:var(--fresh);color:var(--lime)}',
      '.qz .qz-sec.is-on b{color:var(--lime);opacity:.8}',
      '.qz .qz-shortcuts{display:grid;gap:6px;padding-top:12px;border-top:1px solid var(--line-2)}',
      '.qz .qz-shortcuts .chip{justify-content:flex-start;width:100%;white-space:normal;height:auto;min-height:32px;padding:5px 12px;text-align:left}',
      '.qz .qz-shortcuts .chip svg{width:14px;height:14px;flex:none}',
      '.qz .qz-stage{padding:0;overflow:hidden;min-width:0}',
      '.qz .qz-stage-head{display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between;align-items:center;padding:14px 18px;border-bottom:1px solid var(--line);background:rgba(255,255,255,.6)}',
      '.qz .qz-stage-head h2{font-size:20px;margin-top:3px;overflow-wrap:anywhere}',
      '.qz .qz-filters{margin:0}',
      '.qz .qz-filters select{height:34px;border:1px solid var(--line);border-radius:999px;padding:0 12px;background:#fff;color:var(--ink);font:400 13px var(--display);max-width:210px;cursor:pointer}',
      '.qz .qz-stage-body{padding:18px;display:grid;gap:16px}',
      '.qz .qz-top{display:flex;flex-wrap:wrap;gap:8px;justify-content:space-between;align-items:center;font:500 12.5px var(--mono);color:var(--ink-3);font-variant-numeric:tabular-nums}',
      '.qz .qz-top b{color:var(--ink);font-weight:600}',
      '.qz .qz-top .qz-streak{color:var(--sun);font-weight:600}',
      '.qz .qz-meter{width:100%;height:7px;border-radius:99px;overflow:hidden}',
      '.qz .qz-meter i{display:block;height:100%;width:var(--v,0%);border-radius:99px;background:var(--accent);transition:width .3s}',
      '.qz .qz-prompt{padding:16px 18px;display:grid;gap:6px}',
      '.qz .qz-prompt .qz-qtext{font:400 18px/1.5 var(--body);color:var(--ink)}',
      '.qz .qz-opts{grid-template-columns:1fr;gap:8px}',
      '.qz .opts button.qz-opt{display:flex;align-items:flex-start;gap:11px;padding:12px 14px;border:1px solid var(--line);border-radius:12px;background:#fff;font:400 15px/1.45 var(--body);color:var(--ink);text-align:left;transition:border-color .12s,background .12s}',
      '.qz .opts button.qz-opt:not(:disabled):hover{border-color:var(--accent);background:var(--tint)}',
      '.qz .opts button.qz-opt:disabled{cursor:default}',
      '.qz .opts button.qz-opt.is-right{border-color:var(--good);background:var(--good-tint)}',
      '.qz .opts button.qz-opt.is-wrong{border-color:var(--bad);background:var(--bad-tint)}',
      '.qz .opts button.qz-opt.is-muted{opacity:.55;background:#f7f9f4}',
      '.qz .qz-key{font:600 12px var(--mono);font-style:normal;flex:none;width:28px;height:28px;border-radius:8px;display:inline-grid;place-items:center;background:rgba(19,44,39,.07);color:var(--ink-2);border:1px solid var(--line)}',
      '.qz .opts button.qz-opt.is-right .qz-key{background:var(--good);border-color:var(--good);color:#fff}',
      '.qz .opts button.qz-opt.is-wrong .qz-key{background:var(--bad);border-color:var(--bad);color:#fff}',
      '.qz .qz-key svg{width:15px;height:15px}',
      '.qz .qz-why{display:block;margin-top:7px;font:400 12.5px/1.5 var(--display);color:var(--ink-2)}',
      '.qz .qz-why.is-right{color:var(--good)}',
      '.qz .qz-why.is-wrong{color:#a5561d}',
      '.qz .qz-actions{display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between;align-items:center;padding-top:12px;border-top:1px solid var(--line-2)}',
      '.qz .qz-empty{padding:26px;text-align:center;display:grid;gap:10px;justify-items:center}',
      '.qz .qz-empty h3{font-size:22px}',
      '.qz .qz-empty p{font:400 15px/1.5 var(--body);color:var(--ink-2);max-width:46em}',
      '.qz .qz-review{display:grid;gap:10px}',
      '.qz .qz-review-card{padding:14px 16px;border:1px solid var(--line);border-radius:12px;display:grid;gap:8px;background:#fff}',
      '.qz .qz-review-card.is-right{border-color:var(--good);background:var(--good-tint)}',
      '.qz .qz-review-card.is-wrong{border-color:var(--bad);background:var(--bad-tint)}',
      '.qz .qz-review-top{display:flex;flex-wrap:wrap;gap:8px;justify-content:space-between;font:500 11.5px var(--mono);color:var(--ink-3);font-variant-numeric:tabular-nums}',
      '.qz .qz-review-card.is-right .qz-review-top b{color:var(--good)}',
      '.qz .qz-review-card.is-wrong .qz-review-top b{color:#a5561d}',
      '.qz .qz-review-q{font:400 15px/1.5 var(--body);color:var(--ink)}',
      '.qz .qz-review-scheme{font:400 13px/1.45 var(--display);color:var(--ink-2)}',
      '.qz .qz-score{text-align:center;padding:26px 18px;display:grid;gap:10px;justify-items:center}',
      '.qz .qz-score-big{font:300 clamp(34px,5vw,52px)/1 var(--display);color:var(--ink);font-variant-numeric:tabular-nums}',
      '.qz .qz-shield{padding:28px 20px;text-align:center;display:grid;gap:10px;justify-items:center;border-radius:14px;background:linear-gradient(140deg,#10251f,#203e32);color:#fbfde9}',
      '.qz .qz-shield .kicker{color:var(--lime)}',
      '.qz .qz-shield h3{font-size:clamp(22px,3vw,30px);font-weight:300}',
      '.qz .qz-shield p{font:400 15px/1.55 var(--body);color:#d9e6cc;max-width:52em}',
      '.qz .qz-shield b{color:var(--lime)}',
      '.qz .qz-done{padding:18px;display:flex;flex-wrap:wrap;gap:14px;justify-content:space-between;align-items:center;border:1px solid var(--line);border-radius:12px;background:var(--good-tint)}',
      '.qz .qz-done.is-no{background:var(--bad-tint)}',
      '.qz .qz-done-icon{width:40px;height:40px;border-radius:10px;display:grid;place-items:center;background:var(--fresh);color:var(--lime);flex:none}',
      '.qz .qz-done.is-no .qz-done-icon{background:var(--bad);color:#fff}',
      '.qz .qz-timer{padding:11px 15px;border-radius:12px;display:flex;flex-wrap:wrap;gap:12px;justify-content:space-between;align-items:center;background:linear-gradient(140deg,#10251f,#203e32);color:#fbfde9}',
      '.qz .qz-timer .qz-timer-label{font:500 12px var(--mono);letter-spacing:.08em;text-transform:uppercase;opacity:.9;display:inline-flex;align-items:center;gap:8px}',
      '.qz .qz-timer-track{width:min(240px,44vw);height:8px;border-radius:99px;background:rgba(255,255,255,.16);overflow:hidden}',
      '.qz .qz-timer-track i{display:block;height:100%;border-radius:99px;background:var(--lime);transition:width 1s linear}',
      '.qz .qz-timer-num{font:600 17px var(--mono);font-variant-numeric:tabular-nums;padding:3px 9px;border-radius:7px;background:rgba(0,0,0,.25)}',
      '.qz .qz-timer.warn i{background:var(--peach)} .qz .qz-timer.warn .qz-timer-num{color:var(--peach)}',
      '.qz .qz-timer.danger i{background:var(--bad)} .qz .qz-timer.danger .qz-timer-num{color:#fca5a5}',
      '.qz .qz-result{display:grid;gap:14px;padding:18px}',
      '.qz .qz-scheme{padding:14px 16px;border:1px solid var(--line);border-radius:10px;background:#fff;font:400 14px/1.5 var(--body)}',
      '.qz .qz-scheme b{display:block;margin-bottom:5px;font:600 11px var(--mono);letter-spacing:.1em;text-transform:uppercase;color:var(--good)}',
      '.qz .qz-sound{cursor:pointer}',
      '@keyframes qzConfettiFall{0%{opacity:1;transform:translate3d(0,0,0) rotate(0deg)}100%{opacity:0;transform:translate3d(var(--dx,0px),var(--dy,100vh),0) rotate(var(--rot,540deg))}}',
      '.qz-confetti{position:fixed;inset:0;pointer-events:none;z-index:9999;overflow:hidden}',
      '.qz-confetti i{position:absolute;display:block;width:8px;height:12px;border-radius:1px;opacity:0;animation:qzConfettiFall 1.5s ease-out forwards}',
      '@media(max-width:900px){.qz .qz-work{grid-template-columns:minmax(0,1fr)}.qz .qz-rail{display:block}.qz .qz-seclist{grid-template-columns:repeat(2,minmax(0,1fr))}}',
      '@media(max-width:600px){.qz .qz-content,.qz .qz-stage-body{padding:12px}.qz .qz-seclist{grid-template-columns:minmax(0,1fr)}}'
    ].join('\n');
    document.head.appendChild(s);
  }

  var CONFETTI_COLORS = ['#203e32', '#e4eeb2', '#f6bb83', '#97532b'];
  function celebrate(options) {
    try {
      options = options || {};
      var count = options.particleCount || 50, spread = options.spread || 60;
      var origin = options.origin || {};
      var originX = typeof origin.x === 'number' ? origin.x : 0.5;
      var originY = typeof origin.y === 'number' ? origin.y : 0.6;
      var colors = options.colors || CONFETTI_COLORS;
      injectStyle();
      var w = window.innerWidth || document.documentElement.clientWidth || 800;
      var h = window.innerHeight || document.documentElement.clientHeight || 600;
      var span = w * (spread / 100), startX = originX * w, startY = originY * h;
      var host = document.createElement('div');
      host.className = 'qz-confetti';
      host.setAttribute('aria-hidden', 'true');
      var i, p, dx, dy;
      for (i = 0; i < count; i++) {
        p = document.createElement('i');
        dx = (Math.random() - 0.5) * span;
        dy = Math.max(80, h - startY + 60) * (0.7 + Math.random() * 0.5);
        p.style.left = Math.max(0, Math.min(w, startX + dx)) + 'px';
        p.style.top = startY + 'px';
        p.style.background = colors[i % colors.length];
        p.style.setProperty('--dx', (dx * 0.4).toFixed(1) + 'px');
        p.style.setProperty('--dy', dy.toFixed(1) + 'px');
        p.style.setProperty('--rot', Math.round((Math.random() - 0.5) * 1080) + 'deg');
        p.style.animationDuration = (1300 + Math.random() * 400) + 'ms';
        p.style.animationDelay = Math.round(Math.random() * 120) + 'ms';
        host.appendChild(p);
      }
      (document.body || document.documentElement).appendChild(host);
      window.setTimeout(function () { if (host.parentNode) host.parentNode.removeChild(host); }, 1800);
    } catch (err) { /* celebration is optional */ }
  }

  function beep(freq, duration) {
    try {
      var Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      var ctx = new Ctx(), osc = ctx.createOscillator(), gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(0.06, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
      osc.connect(gain); gain.connect(ctx.destination);
      osc.start(); osc.stop(ctx.currentTime + duration);
    } catch (err) { /* audio is optional */ }
  }
  function playTone(st, freq, duration) { if (st.sound) beep(freq, duration); }

  function focusWorkspace(st) {
    if (!window.requestAnimationFrame) return;
    window.requestAnimationFrame(function () {
      var el = st.root && st.root.querySelector('.qz-shell');
      if (el && el.scrollIntoView) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  /* ---------- question bank: LearnData.load('mcq-section1'..'mcq-section6') ---------- */
  function normalQuestion(q, section) {
    var raw = (q && typeof q === 'object') ? q : {};
    var opts = (raw.options && typeof raw.options === 'object') ? raw.options : {};
    var out = {
      id: String(raw.id || ''),
      section: String(raw.section || section),
      chapter: String(raw.chapter || ''),
      question: String(raw.question || ''),
      options: {},
      correctOption: String(raw.correctOption || ''),
      correctAnswer: String(raw.correctAnswer || (opts[raw.correctOption] || '')),
      questionType: String(raw.questionType || ''),
      questionNumber: String(raw.questionNumber || ''),
      explanation: { correct_reason: '', distractor_reasons: {} }
    };
    if (isArray(opts)) {
      for (var i = 0; i < opts.length && i < LETTERS.length; i++) out.options[LETTERS[i]] = String(opts[i]);
    } else {
      for (var k in opts) { if (has(opts, k) && LETTERS.indexOf(k) >= 0) out.options[k] = String(opts[k]); }
    }
    var exp = (raw.explanation && typeof raw.explanation === 'object') ? raw.explanation : {};
    out.explanation.correct_reason = String(exp.correct_reason || '');
    out.explanation.distractor_reasons = (exp.distractor_reasons && typeof exp.distractor_reasons === 'object') ? exp.distractor_reasons : {};
    return out;
  }
  function ensureBank() {
    if (bankPromise) return bankPromise;
    bankError = '';
    if (!window.LearnData || typeof window.LearnData.load !== 'function') {
      bankError = 'Question data is not available in this site.';
      bankPromise = Promise.resolve([]);
      return bankPromise;
    }
    bankPromise = Promise.all([1, 2, 3, 4, 5, 6].map(function (n) {
      try { return window.LearnData.load('mcq-section' + n); }
      catch (err) { return Promise.resolve([]); }
    })).then(function (parts) {
      var out = [];
      parts.forEach(function (arr, index) {
        (isArray(arr) ? arr : []).forEach(function (q) {
          var item = normalQuestion(q, index + 1);
          if (item.id) out.push(item);
        });
      });
      return masteryFilter(out);
    })['catch'](function (err) {
      bankError = 'The question bank did not load. Check your connection and reload.';
      bankPromise = null; /* allow a later retry without reloading the page */
      return [];
    });
    return bankPromise;
  }

  /* ---------- Wrong Only bank + completion counter (same ecbiz_ keys/formats) ---------- */
  function readWrong() {
    var raw = storeGet(WRONG_KEY, null);
    if (raw === null) raw = rawGet(RAW_WRONG, null);
    var map = {}, id;
    if (raw && typeof raw === 'object') {
      if (isArray(raw)) {
        for (id = 0; id < raw.length; id++) {
          if (typeof raw[id] === 'string') map[raw[id]] = { id: raw[id], correctDates: [], missedAt: Date.now() };
        }
        storeSet(WRONG_KEY, map);
        return map;
      }
      for (id in raw) {
        if (!has(raw, id)) continue;
        var v = raw[id] || {};
        map[id] = {
          id: id,
          correctDates: isArray(v.correctDates) ? v.correctDates.slice() : [],
          missedAt: typeof v.missedAt === 'number' ? v.missedAt : Date.now()
        };
      }
    }
    return map;
  }
  function writeWrong(map) { storeSet(WRONG_KEY, map); }
  function wrongIds() {
    var map = readWrong(), ids = [];
    for (var id in map) { if (has(map, id)) ids.push(id); }
    return ids;
  }
  function recordIncorrect(id) {
    if (!id) return;
    var map = readWrong();
    map[id] = { id: id, correctDates: [], missedAt: Date.now() };
    writeWrong(map);
  }
  /* A correct answer counts once per local day; two different days are needed
     before the question leaves the bank. A miss resets the count. */
  function recordCorrect(id) {
    var result = { mastered: false, days: 0 };
    if (!id) return result;
    var map = readWrong(), entry = map[id];
    if (!entry) return result;
    var dates = entry.correctDates.slice(), today = dayKey();
    if (dates.indexOf(today) === -1) dates.push(today);
    if (dates.length >= MASTERY_DAYS_REQUIRED) {
      delete map[id]; writeWrong(map);
      return { mastered: true, days: dates.length };
    }
    entry.correctDates = dates; map[id] = entry; writeWrong(map);
    return { mastered: false, days: dates.length };
  }
  function bumpCompleted() {
    storeSet(COMPLETED_KEY, (num(storeGet(COMPLETED_KEY, 0)) || 0) + 1);
  }
  function readHistory() {
    var h = storeGet(HISTORY_KEY, null);
    if (h === null) h = rawGet(RAW_HISTORY, null);
    return (h && typeof h === 'object' && !isArray(h)) ? h : {};
  }
  function writeHistory(map) { storeSet(HISTORY_KEY, map); }

  /* ---------- Quick Quiz draft persistence ---------- */
  function readDraft() {
    var d = storeGet(DRAFT_KEY, null);
    if (d === null) d = rawGet(RAW_DRAFT, null);
    return (d && typeof d === 'object' && !isArray(d)) ? d : null;
  }
  function clearDraft() { storeDel(DRAFT_KEY); }
  function saveDraft(st) {
    if (st.completed || !st.questions.length || !st.history.length) return;
    try {
      storeSet(DRAFT_KEY, {
        questions: st.questions,
        currentIndex: st.index,
        score: st.score,
        streak: st.streak,
        maxStreak: st.maxStreak,
        answersHistory: st.history,
        quizSize: st.size,
        selectedSection: st.section,
        selectedSubTopic: st.chapter
      });
    } catch (err) { /* storage is optional */ }
  }
  function restoreDraft(st) {
    var d = readDraft();
    if (!d) return false;
    if (isArray(d.questions) && d.questions.length) st.questions = d.questions;
    if (typeof d.currentIndex === 'number' && d.currentIndex >= 0) st.index = d.currentIndex;
    if (typeof d.score === 'number') st.score = d.score;
    if (typeof d.streak === 'number') st.streak = d.streak;
    if (typeof d.maxStreak === 'number') st.maxStreak = d.maxStreak;
    if (isArray(d.answersHistory)) st.history = d.answersHistory;
    if (typeof d.quizSize === 'number') st.size = d.quizSize;
    if (typeof d.selectedSection === 'string') st.section = d.selectedSection;
    if (typeof d.selectedSubTopic === 'string') st.chapter = d.selectedSubTopic;
    return st.questions.length > 0;
  }

  /* ---------- hash state: #tool/open=quiz&qzmode=...&qzsec=... ---------- */
  function parseState(text) {
    var out = {}, parts = String(text || '').replace(/^#/, '').split(/[?&]/), i;
    for (i = 0; i < parts.length; i++) {
      var kv = parts[i], at = kv.indexOf('=');
      if (at < 0) continue;
      var k, v;
      try { k = decodeURIComponent(kv.slice(0, at)); v = decodeURIComponent(kv.slice(at + 1)); }
      catch (err) { continue; }
      if (STATE_KEYS.indexOf(k) >= 0) out[k] = v;
    }
    return out;
  }
  function paramValue(params, key) {
    if (!params) return '';
    if (typeof params.get === 'function') {
      try { return params.get(key) || ''; } catch (err) { }
    }
    if (typeof params === 'string') return parseState(params)[key] || '';
    return params[key] == null ? '' : String(params[key]);
  }
  function readState(params) {
    var s = parseState(location.hash);
    var names = [['qzmode', 'mode'], ['qzsec', 'section'], ['qzchap', 'chapter'],
                 ['qzsize', 'size'], ['qzwrong', 'wrong'], ['qzcad', 'cadence']];
    names.forEach(function (pair) {
      var v = s[pair[0]];
      if (v === undefined) v = s[pair[1]];
      if (v === undefined) v = paramValue(params, pair[0]) || paramValue(params, pair[1]);
      if (v !== undefined && v !== '') s[pair[0]] = v;
    });
    return s;
  }
  function baseHash() {
    var parts = String(location.hash || '').replace(/^#/, '').split(/[?&]/), keep = [], i;
    for (i = 0; i < parts.length; i++) {
      if (!parts[i]) continue;
      var k = parts[i].split('=')[0];
      try { k = decodeURIComponent(k); } catch (err) { }
      if (STATE_KEYS.indexOf(k) >= 0) continue;
      keep.push(parts[i]);
    }
    return '#' + (keep.join('&') || 'tool/open=quiz');
  }
  function syncHash(st) {
    st.hash.mode = st.mode;
    st.hash.sec = st.section === 'all' ? '' : st.section;
    st.hash.chap = st.chapter === 'all' ? '' : st.chapter;
    st.hash.size = String(st.size);
    st.hash.wrong = st.wrongOnly ? '1' : '';
    st.hash.cad = st.challengeType;
  }
  function navigate(st, patch) {
    syncHash(st);
    for (var k in patch) { if (has(patch, k)) st.hash[k] = patch[k]; }
    var parts = [], order = ['mode', 'sec', 'chap', 'size', 'wrong', 'cad'], i;
    for (i = 0; i < order.length; i++) {
      var key = order[i], v = st.hash[key];
      if (v === '' || v === null || v === undefined) continue;
      parts.push('qz' + (key === 'cad' ? 'cad' : key) + '=' + encodeURIComponent(v));
    }
    var hash = st.hashBase + (parts.length ? '&' + parts.join('&') : '');
    if (location.hash === hash) return;
    try {
      if (window.history.replaceState) window.history.replaceState(null, '', hash);
      else location.hash = hash;
    } catch (err) { try { location.hash = hash; } catch (err2) { } }
  }

  /* ---------- the tool ---------- */
  window.LearnTools['quiz'] = {
    title: 'MCQ challenge',
    render: function (host, params) {
      if (!host) return;
      stopTimer();
      var seq = ++renderSeq;
      injectStyle();

      var initial = readState(params);
      var st = {
        seq: seq,
        mode: initial.qzmode === 'drill' || initial.qzmode === 'mode-drill' ? 'drill' : 'challenge',
        items: [], sections: [], section: initial.qzsec || 'all', chapter: initial.qzchap || 'all',
        size: [3, 5, 10, 20].indexOf(Number(initial.qzsize)) >= 0 ? Number(initial.qzsize) : 3,
        wrongOnly: initial.qzwrong === '1',
        questions: [], index: 0, answered: false, selected: null,
        score: 0, streak: 0, maxStreak: 0, history: [], completed: false, notice: '',
        challengeType: initial.qzcad === 'weekly' ? 'weekly' : 'daily',
        challengeId: '', challengeQ: null, records: {},
        seconds: TIMER_SECONDS, running: false, revealed: false, submitted: false,
        selectedOption: null, sound: true, content: null, root: null,
        hashBase: baseHash(),
        hash: {
          mode: initial.qzmode || '', sec: initial.qzsec || '', chap: initial.qzchap || '',
          size: initial.qzsize || '', wrong: initial.qzwrong || '', cad: initial.qzcad || ''
        }
      };
      if (st.section !== 'all' && !/^[1-6]$/.test(st.section)) st.section = 'all';

      host.innerHTML = '';
      var root = document.createElement('div');
      root.className = 'page qz';
      root.innerHTML =
        '<nav class="crumbs" aria-label="Breadcrumb"><a href="#business">Business</a>' +
          '<a href="#tools">Tools</a><span>MCQ challenge</span></nav>' +
        '<header class="page-head">' +
          '<p class="kicker">Cambridge IGCSE Business Studies · 0264</p>' +
          '<h1>MCQ <span>Challenge</span></h1>' +
          '<p>Take the daily or weekly timed challenge, or drill active recall by section and sub-topic. ' +
            'Questions come from the same verified bank used across the course.</p>' +
          '<div class="hm-row">' +
            '<button type="button" class="btn small" data-act="mode-toggle" data-what="toggle">' + ico('target') +
              '<span>Start Chapter Drill</span></button>' +
            '<a class="btn small ghost" href="#tool/open=review">' + ico('clipboard') + '<span>Review Mistakes</span></a>' +
            '<a class="btn small ghost" href="#practice">' + ico('arrow') + '<span>Practice Studio</span></a>' +
            '<a class="btn small ghost" href="#flashcards">' + ico('layers') + '<span>0264 Flashcards</span></a>' +
            '<a class="btn small ghost" href="#tools">Back to tools</a>' +
          '</div>' +
          '<p class="hm-note" data-stats></p>' +
        '</header>' +
        '<div class="panel qz-shell">' +
          '<div class="qz-modebar" data-modebar></div>' +
          '<div class="qz-content" data-content><p class="def-wait">Loading question bank…</p></div>' +
        '</div>' +
        '<p class="call key"><span class="lbl">How it works</span>Wrong Only mistakes leave the bank after you ' +
          'answer them correctly on ' + MASTERY_DAYS_REQUIRED + ' different days; a wrong answer resets the count. ' +
          'Daily and weekly challenges reset at 00:00 UTC and award GIS Points. Progress stays in this browser.</p>';
      host.appendChild(root);
      st.root = root;
      st.content = root.querySelector('[data-content]');

      root.addEventListener('click', function (event) {
        var btn = actionNode(root, event);
        if (!btn || btn.disabled) return;
        handleAction(st, btn.getAttribute('data-act'), btn);
      });
      root.addEventListener('change', function (event) {
        var t = event.target;
        if (!t || !t.getAttribute || t.getAttribute('data-act') !== 'chapter') return;
        st.chapter = t.value || 'all';
        startNewSet(st, st.size, st.section, st.chapter, st.wrongOnly);
      });

      renderModeBar(st);
      ensureBank().then(function (items) {
        if (st.seq !== renderSeq || !st.content) return;
        st.items = items || [];
        var seen = {}, i;
        for (i = 0; i < st.items.length; i++) {
          if (st.items[i] && st.items[i].section) seen[st.items[i].section] = true;
        }
        st.sections = Object.keys(seen).sort(function (a, b) { return (num(a) || 0) - (num(b) || 0); });
        var restored = restoreDraft(st);
        if (restored && st.questions.length) st.questions = masteryFilter(st.questions);
        if (st.mode === 'drill') {
          if (restored && st.index < st.questions.length) renderDrill(st);
          else startNewSet(st, st.size, st.section, st.chapter, st.wrongOnly);
        } else {
          buildChallenge(st);
        }
      })['catch'](function (err) {
        if (!st.content) return;
        st.content.innerHTML = '<div class="fb no">Could not load the question bank: ' +
          e(err && err.message ? err.message : err) + '</div>';
      });
    }
  };

  /* ---------- shared chrome ---------- */
  function renderModeBar(st) {
    var bar = st.root && st.root.querySelector('[data-modebar]');
    if (!bar) return;
    var challengeActive = st.mode === 'challenge';
    bar.innerHTML =
      '<div class="seg" role="group" aria-label="Quiz mode">' +
        '<button type="button" data-act="mode" data-mode="challenge" class="' + (challengeActive ? 'is-on' : '') + '" ' +
          'aria-pressed="' + challengeActive + '">' + ico('zap') +
          '<span>Daily &amp; Weekly Challenge</span><small>60s</small></button>' +
        '<button type="button" data-act="mode" data-mode="drill" class="' + (!challengeActive ? 'is-on' : '') + '" ' +
          'aria-pressed="' + (!challengeActive) + '">' + ico('target') +
          '<span>Chapter Active Recall Drills</span><small>' + st.items.length.toLocaleString() + '</small></button>' +
      '</div>' +
      '<p class="qz-hint">' + (challengeActive
        ? 'Resets in UTC · +' + CHALLENGE_REWARDS.daily + ' daily / +' + CHALLENGE_REWARDS.weekly + ' weekly GIS Points'
        : filteredPool(st).length.toLocaleString() + ' matching questions') + '</p>';

    var toggle = st.root.querySelector('[data-what="toggle"]');
    if (toggle) {
      var toDrill = challengeActive;
      toggle.innerHTML = ico(toDrill ? 'target' : 'zap') +
        '<span>' + (toDrill ? 'Start Chapter Drill' : 'Open 60s Challenge') + '</span>' + ico('arrow');
    }
    var stats = st.root.querySelector('[data-stats]');
    if (stats) {
      stats.textContent = st.items.length.toLocaleString() + ' MCQ questions · ' + st.sections.length +
        ' sections · ' + wrongIds().length + ' in Wrong Only';
    }
  }

  function handleAction(st, action, node) {
    switch (action) {
      case 'mode': {
        var target = node.getAttribute('data-mode');
        if ((target !== 'challenge' && target !== 'drill') || target === st.mode) return;
        stopTimer(); st.mode = target; navigate(st, { mode: target });
        renderModeBar(st);
        if (target === 'drill') startNewSet(st, st.size, st.section, st.chapter, st.wrongOnly);
        else buildChallenge(st);
        focusWorkspace(st);
        return;
      }
      case 'mode-toggle':
        handleAction(st, 'mode', { getAttribute: function () { return st.mode === 'challenge' ? 'drill' : 'challenge'; } });
        return;

      case 'section':
        startNewSet(st, st.size, node.getAttribute('data-section'), 'all', st.wrongOnly);
        return;
      case 'size': {
        var n = parseInt(node.getAttribute('data-size'), 10) || 3;
        startNewSet(st, n, st.section, st.chapter, st.wrongOnly);
        return;
      }
      case 'refresh':
      case 'another':
        startNewSet(st, st.size, st.section, st.chapter, st.wrongOnly);
        return;
      case 'shuffle':
        clearDraft();
        st.questions = shuffle(st.questions);
        st.index = 0; st.answered = false; st.selected = null;
        st.score = 0; st.streak = 0; st.maxStreak = 0;
        st.history = []; st.completed = false; st.notice = '';
        renderDrill(st);
        return;
      case 'wrongonly':
        startNewSet(st, st.size, st.section, st.chapter, !st.wrongOnly);
        return;
      case 'answer':
        answerQuestion(st, node.getAttribute('data-letter'));
        return;
      case 'next':
        nextQuestion(st);
        return;
      case 'master-drill':
        startNewSet(st, 10, st.section, st.chapter, st.wrongOnly);
        return;
      case 'show-all':
        startNewSet(st, st.size, st.section, st.chapter, false);
        return;
      case 'reset-chapter':
        startNewSet(st, st.size, st.section, 'all', st.wrongOnly);
        return;

      case 'cadence': {
        var cad = node.getAttribute('data-cadence');
        if (cad !== 'daily' && cad !== 'weekly') return;
        stopTimer(); st.challengeType = cad;
        navigate(st, { cad: cad });
        buildChallenge(st);
        return;
      }
      case 'sound':
        st.sound = !st.sound; renderChallenge(st);
        return;
      case 'reveal':
        revealChallenge(st);
        return;
      case 'review': {
        st.revealed = true; st.submitted = true;
        var rec = st.records[st.challengeId] || {};
        st.selectedOption = rec.selectedOption && rec.selectedOption !== 'TIME_EXPIRED' ? rec.selectedOption : null;
        renderChallenge(st);
        return;
      }
      case 'option':
        submitChallenge(st, node.getAttribute('data-option'));
        return;

      case 'go': {
        var hash = GO[node.getAttribute('data-go')];
        if (hash) go(hash);
        return;
      }
      default:
        return;
    }
  }

  /* ---------- drill mode ---------- */
  function chaptersFor(st, section) {
    var out = [], seen = {};
    for (var i = 0; i < st.items.length; i++) {
      var q = st.items[i];
      if (q && (section === 'all' || q.section === section) && q.chapter && !seen[q.chapter]) {
        seen[q.chapter] = true; out.push(q.chapter);
      }
    }
    return out.sort();
  }
  function filteredPool(st) {
    var ids = st.wrongOnly ? wrongIds() : null, idMap = {}, i;
    if (ids) for (i = 0; i < ids.length; i++) idMap[ids[i]] = true;
    var out = [];
    for (i = 0; i < st.items.length; i++) {
      var q = st.items[i];
      if (!q) continue;
      if (st.section !== 'all' && q.section !== st.section) continue;
      if (st.chapter !== 'all' && q.chapter !== st.chapter) continue;
      if (st.wrongOnly && !idMap[q.id]) continue;
      out.push(q);
    }
    return masteryFilter(out);
  }
  function buildQuizSet(pool, count) {
    var shuffled = pool.slice().sort(function () { return 0.5 - Math.random(); });
    return shuffled.slice(0, Math.min(count, shuffled.length));
  }
  function startNewSet(st, size, section, chapter, onlyWrong) {
    st.size = size || st.size;
    st.section = section === undefined || section === null ? st.section : section;
    st.chapter = chapter === undefined || chapter === null ? st.chapter : chapter;
    st.wrongOnly = onlyWrong === undefined || onlyWrong === null ? st.wrongOnly : !!onlyWrong;
    clearDraft();
    var chapters = chaptersFor(st, st.section);
    if (st.chapter !== 'all' && chapters.indexOf(st.chapter) === -1) st.chapter = 'all';
    st.questions = buildQuizSet(filteredPool(st), st.size);
    st.index = 0; st.answered = false; st.selected = null;
    st.score = 0; st.streak = 0; st.maxStreak = 0;
    st.history = []; st.completed = false; st.notice = '';
    navigate(st, {});
    renderDrill(st);
  }
  function answerQuestion(st, letter) {
    if (st.answered || st.completed || !st.questions[st.index]) return;
    if (LETTERS.indexOf(letter) === -1) return;
    st.answered = true; st.selected = letter;
    var q = st.questions[st.index];
    var correct = letter === q.correctOption;
    bumpCompleted();
    masteryRecord(q, correct);
    if (correct) {
      st.score++; st.streak++;
      if (st.streak > st.maxStreak) st.maxStreak = st.streak;
      var progress = recordCorrect(q.id);
      if (progress.mastered) {
        st.notice = 'Mastered! You answered this correctly on ' + MASTERY_DAYS_REQUIRED +
          ' different days, so it has left the Wrong Only bank.';
      } else if (progress.days > 0) {
        st.notice = 'Mastery progress ' + progress.days + '/' + MASTERY_DAYS_REQUIRED +
          ' days. Answer it correctly again on a different day to clear it from Wrong Only.';
      }
      earnPoints(3, 'Correct MCQ answer', 'mcq:' + q.id);
    } else {
      st.streak = 0;
      recordIncorrect(q.id);
      st.notice = 'Added to Wrong Only. Get it right on ' + MASTERY_DAYS_REQUIRED + ' different days to remove it.';
    }
    st.history.push({
      item: q,
      selected: q.options && q.options[letter] ? q.options[letter] : '',
      isCorrect: correct
    });
    renderDrill(st);
  }
  function nextQuestion(st) {
    if (st.index < st.questions.length - 1) {
      st.index++; st.answered = false; st.selected = null; st.notice = '';
      renderDrill(st);
    } else {
      st.completed = true;
      clearDraft();
      var pct = st.questions.length ? Math.round((st.score / st.questions.length) * 100) : 0;
      if (pct >= 70) {
        earnPoints(10, 'MCQ drill passed', 'drill:' + todayUTC());
        celebrate({ particleCount: 50, spread: 60, origin: { y: 0.6 } });
      }
      renderDrill(st);
    }
  }

  function optionPresentation(answered, isCorrect, isSelected) {
    var cls = 'qz-opt';
    if (answered) {
      if (isCorrect) cls += ' is-right';
      else if (isSelected) cls += ' is-wrong';
      else cls += ' is-muted';
    }
    return cls;
  }
  function renderDrill(st) {
    if (st.mode !== 'drill' || !st.content) return;
    renderModeBar(st);
    var chapters = chaptersFor(st, st.section), out = [];

    out.push('<div class="qz-work">');
    out.push('<aside class="panel qz-rail" aria-label="Syllabus section filter">');
    out.push('<div><p class="kicker">Syllabus sections</p><div class="qz-seclist" role="group" aria-label="Filter drills by section">');
    out.push('<button type="button" class="qz-sec' + (st.section === 'all' ? ' is-on' : '') + '" data-act="section" data-section="all" ' +
      'aria-pressed="' + (st.section === 'all') + '"><b>ALL</b><span>All Units</span></button>');
    for (var s = 0; s < st.sections.length; s++) {
      var sec = st.sections[s];
      out.push('<button type="button" class="qz-sec' + (st.section === sec ? ' is-on' : '') +
        '" data-act="section" data-section="' + e(sec) + '" aria-pressed="' + (st.section === sec) +
        '"><b>' + e(sec) + '</b><span>' + e(SECTION_LABELS[sec] || ('Section ' + sec)) + '</span></button>');
    }
    out.push('</div></div>');
    out.push('<div class="qz-shortcuts">' +
      '<button type="button" class="chip' + (st.wrongOnly ? ' is-on' : '') + '" data-act="wrongonly" aria-pressed="' +
        st.wrongOnly + '" title="Practise only questions you answered incorrectly. A question leaves Wrong Only after ' +
        MASTERY_DAYS_REQUIRED + ' correct answers on different days.">' + ico('xcircle') +
        '<span>' + (st.wrongOnly ? 'Wrong Only (active)' : 'Wrong Only') + '</span><b>' + wrongIds().length + '</b></button>' +
      '<button type="button" class="chip" data-act="go" data-go="review">' + ico('clipboard') + '<span>Review Mistakes</span></button>' +
      '<button type="button" class="chip" data-act="go" data-go="flashcards">' + ico('layers') + '<span>0264 Flashcards</span></button>' +
      '<button type="button" class="chip" data-act="go" data-go="practice">' + ico('arrow') + '<span>Practice Studio</span></button>' +
      '<button type="button" class="chip" data-act="go" data-go="study-space">' + ico('headphones') + '<span>Study Space</span></button>' +
      '</div></aside>');

    out.push('<section class="panel qz-stage">');
    out.push('<div class="qz-stage-head"><div><p class="kicker">Cambridge Active Recall MCQ Bank</p>' +
      '<h2>' + (st.chapter !== 'all' ? e(st.chapter)
        : st.section === 'all' ? 'All Syllabus Sub-topics'
        : 'Section ' + e(st.section) + ': ' + e(SECTION_LABELS[st.section] || '')) + '</h2></div>');
    out.push('<div class="filterbar qz-filters">');
    out.push('<select data-act="chapter" aria-label="Filter by sub-topic">' +
      '<option value="all"' + (st.chapter === 'all' ? ' selected' : '') + '>All Sub-topics</option>');
    for (var c = 0; c < chapters.length; c++) {
      out.push('<option value="' + e(chapters[c]) + '"' + (st.chapter === chapters[c] ? ' selected' : '') + '>' +
        e(chapters[c]) + '</option>');
    }
    out.push('</select><div class="seg" role="group" aria-label="Number of questions">');
    var sizes = [3, 5, 10, 20];
    for (var i = 0; i < sizes.length; i++) {
      out.push('<button type="button" data-act="size" data-size="' + sizes[i] + '" class="' +
        (st.size === sizes[i] ? 'is-on' : '') + '" aria-pressed="' + (st.size === sizes[i]) + '">' +
        sizes[i] + 'Q</button>');
    }
    out.push('</div><button type="button" class="chip" data-act="refresh" title="Randomize a new question set">' +
      ico('refresh') + '<span>Refresh</span></button>' +
      '<button type="button" class="chip" data-act="shuffle" title="Shuffle the current set">' +
      ico('refresh') + '<span>Shuffle</span></button>');
    out.push('</div></div>');

    out.push('<div class="qz-stage-body">');
    if (!st.questions.length) {
      out.push('<div class="panel qz-empty"><p class="kicker">No Questions Matching Filter</p>' +
        '<h3>' + (st.wrongOnly ? 'You have no flagged mistakes in this selection' : 'No MCQs found for this filter') + '</h3>' +
        '<p>' + (st.wrongOnly
          ? 'Every question answered wrong goes into Wrong Only until you get it right on ' + MASTERY_DAYS_REQUIRED + ' different days.'
          : 'Try broadening your section or sub-topic filter to start a drill.') + '</p>' +
        '<div class="hm-row">' +
        (st.wrongOnly ? '<button type="button" class="btn small" data-act="show-all">Show All Matching Questions</button>' : '') +
        (st.chapter !== 'all' ? '<button type="button" class="btn small ghost" data-act="reset-chapter">Reset Sub-topic Filter</button>' : '') +
        '</div></div>');
    } else if (st.completed) {
      out.push(renderResults(st));
    } else {
      out.push(renderQuestion(st));
    }
    out.push(masteryNote());
    out.push('</div></section></div>');

    saveDraft(st);
    st.content.innerHTML = out.join('');
  }

  function renderQuestion(st) {
    var q = st.questions[st.index], out = [];
    var pct = st.questions.length ? Math.round(((st.index + 1) / st.questions.length) * 100) : 0;
    out.push('<div class="qz-top"><div><b>Question ' + (st.index + 1) + ' of ' + st.questions.length + '</b>' +
      '<span> · Score ' + st.score + ' / ' + st.index + '</span></div>' +
      (st.streak >= 2 ? '<span class="qz-streak">' + st.streak + ' question streak</span>' : '') +
      '</div><div class="meter qz-meter" aria-label="Quiz progress"><i style="--v:' + pct + '%"></i></div>');

    out.push('<div class="panel qz-prompt"><p class="kicker">Question #' + e(q.questionNumber || q.id) +
      ' · ' + e(q.chapter) + ' · ' + e(q.questionType || 'Definition') + '</p>' +
      '<p class="qz-qtext">' + e(q.question) + '</p>' +
      '<p class="hm-note">Select the exact textbook definition or mark scheme answer below.</p></div>');

    var explanation = q.explanation || {};
    var distractors = explanation.distractor_reasons || {};
    out.push('<div class="opts qz-opts">');
    for (var i = 0; i < LETTERS.length; i++) {
      var letter = LETTERS[i];
      var optionText = q.options && q.options[letter] ? q.options[letter] : '';
      var isCorrect = letter === q.correctOption;
      var isSelected = st.selected === letter;
      var reason = isCorrect ? (explanation.correct_reason || '') : (distractors[letter] || '');
      out.push('<button type="button" class="' + optionPresentation(st.answered, isCorrect, isSelected) +
        '" data-act="answer" data-letter="' + letter + '"' + (st.answered ? ' disabled' : '') + '>' +
        '<i class="optk qz-key">' + (st.answered && isCorrect ? ico('check')
          : st.answered && isSelected ? ico('xcircle') : letter) + '</i>' +
        '<div class="qz-opt-body"><span>' + e(optionText) + '</span>');
      if (st.answered && reason) {
        out.push('<span class="qz-why ' + (isCorrect ? 'is-right' : 'is-wrong') + '"><b>' +
          (isCorrect ? '✓ Why correct:' : '✕ Why wrong:') + '</b> ' + e(reason) + '</span>');
      }
      out.push('</div></button>');
    }
    out.push('</div>');

    if (st.answered) {
      out.push('<div class="fb ' + (st.selected === q.correctOption ? 'ok' : 'no') + '">' +
        (st.selected === q.correctOption
          ? ico('check') + ' <b>Correct option selected.</b>'
          : ico('xcircle') + ' <b>Incorrect option selected — added to Wrong Only review bank.</b>') +
        (st.notice ? '<p>' + e(st.notice) + '</p>' : '') + '</div>');
    }
    out.push('<div class="qz-actions"><span class="hm-note">' +
      (st.answered ? 'Review the explanations above before moving on.' : 'Choose one of the four options above.') + '</span>');
    if (st.answered) {
      out.push('<button type="button" class="btn small" data-act="next"><span>' +
        (st.index < st.questions.length - 1 ? 'Next Question' : 'Finish Quiz & View Results') +
        '</span>' + ico('arrow') + '</button>');
    }
    out.push('</div>');
    return out.join('');
  }

  function renderResults(st) {
    var total = st.questions.length, pct = total ? Math.round((st.score / total) * 100) : 0, out = [];
    out.push('<div class="panel qz-score"><p class="kicker">Active Recall Assessment Complete</p>' +
      '<div class="qz-score-big">' + st.score + ' / ' + total + ' (' + pct + '%)</div>' +
      '<p class="hm-note">' + (st.score === total
        ? '100% precision. You nailed every Cambridge definition and avoided every distractor trap.'
        : pct >= 70
          ? 'Strong performance. You accurately identified the majority of verified syllabus definitions.'
          : 'Active recall improves rapidly with repetition. Use Wrong Only mode to drill missed items — get each one right on ' +
            MASTERY_DAYS_REQUIRED + ' different days to clear it.') + '</p>' +
      '<div class="hm-row">' +
        '<button type="button" class="btn small" data-act="another">' + ico('refresh') +
          '<span>Take Another ' + st.size + ' Questions</span></button>' +
        '<button type="button" class="btn small ghost" data-act="master-drill">' + ico('target') +
          '<span>10-Question Master Drill</span></button>' +
        '<button type="button" class="btn small ghost" data-act="go" data-go="review">' + ico('clipboard') +
          '<span>Review Mistakes</span></button>' +
        '<button type="button" class="btn small ghost" data-act="go" data-go="flashcards">' + ico('layers') +
          '<span>Browse Flashcards</span></button>' +
      '</div></div>');
    out.push('<div><p class="kicker">Session answers review</p><div class="qz-review">');
    for (var i = 0; i < st.history.length; i++) {
      var a = st.history[i];
      out.push('<div class="qz-review-card ' + (a.isCorrect ? 'is-right' : 'is-wrong') + '">' +
        '<div class="qz-review-top"><span>Q' + (i + 1) + ' · ' + e(a.item.chapter) + ' · #' +
          e(a.item.questionNumber || a.item.id) + '</span>' +
          '<b>' + (a.isCorrect ? '✓ Correct (+1)' : '✕ Incorrect (0)') + '</b></div>' +
        '<p class="qz-review-q">' + e(a.item.question) + '</p>' +
        '<div class="qz-review-scheme"><b>Mark scheme: </b>' + e(a.item.correctAnswer) +
          (a.isCorrect ? '' : '<br><b>Your selection: </b>' + e(a.selected)) + '</div></div>');
    }
    out.push('</div></div>');
    return out.join('');
  }

  /* ---------- challenge mode ---------- */
  /* The question's own four option texts, or null when the entry cannot
   * supply four non-empty options and a matching correct option. */
  function ownChallengeOptions(item) {
    var src = (item && item.options) || {};
    var keys = Object.keys(src).filter(function (k) { return String(src[k] || '').trim(); });
    if (keys.length !== 4) return null;
    if (!item || keys.indexOf(item.correctOption) === -1) return null;
    var texts = [], i;
    for (i = 0; i < keys.length; i++) texts.push(src[keys[i]]);
    return { texts: texts, correct: src[item.correctOption] };
  }
  function buildChallenge(st) {
    st.records = readHistory();
    st.challengeId = st.challengeType === 'daily' ? 'daily-' + todayUTC() : 'weekly-' + isoWeekKey();
    var pool = masteryFilter(st.items), a;
    if (st.challengeType === 'weekly') {
      var advanced = [];
      for (a = 0; a < pool.length; a++) {
        if (pool[a].questionType !== '2-Mark') advanced.push(pool[a]);
      }
      if (advanced.length) pool = advanced;
    }
    if (!pool.length) { st.challengeQ = null; renderChallenge(st); return; }
    var rng = mulberry32(hashString(st.challengeId));
    var target = null, own = null, tries;
    for (tries = 0; tries < pool.length && tries < 40; tries++) {
      var cand = pool[Math.floor(rng() * pool.length)];
      var candOptions = ownChallengeOptions(cand);
      if (candOptions) { target = cand; own = candOptions; break; }
    }
    if (!target) { st.challengeQ = null; renderChallenge(st); return; }
    var all = own.texts.slice();
    all.sort(function () { return rng() - 0.5; });
    st.challengeQ = { target: target, options: all, correctAnswer: own.correct };
    st.seconds = TIMER_SECONDS; st.running = false; st.revealed = false;
    st.submitted = false; st.selectedOption = null;
    renderChallenge(st);
  }
  function revealChallenge(st) {
    st.revealed = true; st.seconds = TIMER_SECONDS; st.submitted = false;
    st.selectedOption = null; st.running = true;
    playTone(st, 600, 0.1);
    renderChallenge(st);
    stopTimer();
    activeTimer = setInterval(function () {
      if (!st.root || st.root.isConnected === false || st.seq !== renderSeq) { stopTimer(); return; }
      if (!st.running || st.submitted || st.seconds <= 0) { stopTimer(); return; }
      st.seconds--;
      if (st.seconds <= 0) {
        stopTimer(); st.running = false; st.submitted = true;
        st.selectedOption = 'TIME_EXPIRED';
        saveChallengeResult(st, 'TIME_EXPIRED', false, 0);
        playTone(st, 300, 0.2);
        renderChallenge(st);
        return;
      }
      if (st.seconds <= 10) playTone(st, 950, 0.05);
      updateTimerDisplay(st);
    }, 1000);
  }
  function saveChallengeResult(st, selected, isCorrect, bonus) {
    st.records[st.challengeId] = {
      challengeId: st.challengeId,
      dateCompleted: new Date().toISOString(),
      isCorrect: !!isCorrect,
      timeRemainingSeconds: st.seconds,
      bonusCoinsEarned: bonus || 0,
      selectedOption: selected
    };
    writeHistory(st.records);
  }
  function submitChallenge(st, option) {
    if (st.submitted || st.seconds <= 0 || !st.challengeQ) return;
    if (st.records[st.challengeId]) return; /* already completed today / this week */
    stopTimer();
    st.running = false; st.submitted = true; st.selectedOption = option;
    var correct = option === st.challengeQ.correctAnswer;
    var bonus = correct ? CHALLENGE_REWARDS[st.challengeType] : 0;
    masteryRecord(st.challengeQ.target, correct);
    if (correct) {
      earnPoints(bonus, st.challengeType === 'daily' ? 'Daily challenge solved' : 'Weekly challenge solved',
        'challenge:' + st.challengeId);
      celebrate({ particleCount: 85, spread: 68, origin: { y: 0.65 } });
      playTone(st, 1200, 0.15);
    } else {
      playTone(st, 250, 0.15);
    }
    saveChallengeResult(st, option, correct, bonus);
    renderChallenge(st);
  }
  function timerTone(seconds) {
    return seconds > 30 ? '' : seconds > 10 ? ' warn' : ' danger';
  }
  function updateTimerDisplay(st) {
    if (!st.content) return;
    var bar = st.content.querySelector('#qz-timer-bar');
    var txt = st.content.querySelector('#qz-timer-text');
    if (bar) {
      bar.style.width = Math.round((st.seconds / TIMER_SECONDS) * 100) + '%';
      bar.parentNode.className = 'qz-timer-track' + timerTone(st.seconds);
    }
    if (txt) txt.textContent = pad2(Math.floor(st.seconds / 60)) + ':' + pad2(st.seconds % 60);
    var wrap = st.content.querySelector('#qz-timer-wrap');
    if (wrap) wrap.className = 'qz-timer' + timerTone(st.seconds);
  }
  function renderChallenge(st) {
    if (st.mode !== 'challenge' || !st.content) return;
    renderModeBar(st);
    if (!st.challengeQ) {
      st.content.innerHTML = '<div class="fb">No challenge question is available.</div>';
      if (bankError) st.content.innerHTML += '<div class="fb no">' + e(bankError) + '</div>';
      return;
    }
    var target = st.challengeQ.target, daily = st.challengeType === 'daily';
    var bonus = CHALLENGE_REWARDS[st.challengeType];
    var record = st.records[st.challengeId], completed = !!record;
    var wasCorrect = !!(record && record.isCorrect), out = [];

    out.push('<div class="qz-stage-head"><div><p class="kicker">Synchronized Global Assessment · Same Question Worldwide Today</p>' +
      '<h2>Daily &amp; Weekly Timed Challenge</h2>' +
      '<p class="hm-note">' + (daily ? 'Date: ' + e(todayUTC()) : 'Week: ' + e(isoWeekKey())) +
      ' · ' + e(target.chapter) + ' · +' + bonus + ' GIS Points</p></div>' +
      '<div class="hm-row"><div class="seg" role="group" aria-label="Challenge cadence">' +
      '<button type="button" data-act="cadence" data-cadence="daily" class="' + (daily ? 'is-on' : '') + '">' +
      ico('zap') + '<span>Daily Blitz</span><small>+' + CHALLENGE_REWARDS.daily + '</small></button>' +
      '<button type="button" data-act="cadence" data-cadence="weekly" class="' + (!daily ? 'is-on' : '') + '">' +
      ico('award') + '<span>Weekly Master</span><small>+' + CHALLENGE_REWARDS.weekly + '</small></button>' +
      '</div><button type="button" class="chip qz-sound" data-act="sound" title="' +
      (st.sound ? 'Mute timer ticks' : 'Enable timer ticks') + '" aria-label="' +
      (st.sound ? 'Mute timer ticks' : 'Enable timer ticks') + '">' +
      ico(st.sound ? 'volume2' : 'volumeX') + '</button></div></div>');

    out.push('<div class="qz-stage-body">');
    if (!st.revealed && !completed) {
      out.push('<div class="qz-shield"><p class="kicker">' + ico('clock') +
        '<span> 1-Minute Active Recall Timer</span></p>' +
        '<h3>' + (daily ? "Today's Global Blitz Challenge" : "This Week's Master Challenge") + '</h3>' +
        '<p>Every student worldwide receives this exact ' + e(target.chapter) + ' question. Once you reveal it, ' +
        'you have <strong>exactly 60 seconds</strong> to pick the verified Cambridge mark scheme answer for ' +
        '<b>+' + bonus + ' GIS Points</b>.</p>' +
        '<button type="button" class="btn" data-act="reveal">' + ico('zap') +
        '<span>Reveal Question &amp; Start 60s Clock</span>' + ico('arrow') + '</button></div>');
    } else if (!st.revealed && completed) {
      out.push('<div class="qz-done' + (wasCorrect ? '' : ' is-no') + '">' +
        '<div class="hm-row"><span class="qz-done-icon">' + (wasCorrect ? ico('check') : ico('xcircle')) + '</span>' +
        '<div><p class="kicker">' + (daily ? 'Daily Blitz Complete' : 'Weekly Master Complete') + '</p>' +
        '<h3>' + (wasCorrect ? 'Challenge completed with full marks' : 'Challenge completed — review mark scheme') + '</h3>' +
        '<p class="hm-note">' + (wasCorrect
          ? 'Answered with ' + e(record.timeRemainingSeconds) + 's remaining · +' +
            e(record.bonusCoinsEarned) + ' GIS Points credited'
          : 'Time expired or a distractor was selected. Inspect the official mark scheme below.') + '</p></div></div>' +
        '<button type="button" class="btn small" data-act="review"><span>Review Question &amp; Answer</span>' +
        ico('arrow') + '</button></div>');
    }
    if (st.revealed) {
      if (!st.submitted) {
        out.push('<div class="qz-timer' + timerTone(st.seconds) + '" id="qz-timer-wrap">' +
          '<span class="qz-timer-label">' + ico('timer') + ' Active Recall Countdown</span>' +
          '<div class="hm-row"><div class="qz-timer-track' + timerTone(st.seconds) + '">' +
          '<i id="qz-timer-bar" style="width:' + Math.round((st.seconds / TIMER_SECONDS) * 100) + '%"></i></div>' +
          '<div class="qz-timer-num" id="qz-timer-text">' + pad2(Math.floor(st.seconds / 60)) + ':' +
          pad2(st.seconds % 60) + '</div></div></div>');
      }
      out.push('<div class="panel qz-prompt"><p class="kicker">Question #' + e(target.questionNumber || target.id) +
        ' · ' + e(target.questionType || 'MCQ') + ' · 1 correct · 3 distractors</p>' +
        '<p class="qz-qtext">' + e(target.question) + '</p></div>');
      out.push('<div class="opts qz-opts">');
      for (var i = 0; i < st.challengeQ.options.length; i++) {
        var option = st.challengeQ.options[i];
        var isAnswer = option === st.challengeQ.correctAnswer;
        var isPicked = st.selectedOption === option;
        out.push('<button type="button" class="' + optionPresentation(st.submitted, isAnswer, isPicked) +
          '" data-act="option" data-option="' + e(option) + '"' + (st.submitted ? ' disabled' : '') + '>' +
          '<i class="optk qz-key">' + (st.submitted && isAnswer ? ico('check')
            : st.submitted && isPicked ? ico('xcircle') : LETTERS[i]) + '</i>' +
          '<div class="qz-opt-body"><span>' + e(option) + '</span>');
        if (st.submitted && isAnswer) out.push('<span class="qz-why is-right"><b>Exact Cambridge mark scheme answer</b></span>');
        if (st.submitted && isPicked && !isAnswer) out.push('<span class="qz-why is-wrong"><b>Your selection — distractor</b></span>');
        out.push('</div></button>');
      }
      out.push('</div>');
      if (st.submitted) {
        var isCorrect = st.selectedOption === st.challengeQ.correctAnswer;
        out.push('<div class="panel qz-result"><div class="hm-row">' +
          (isCorrect ? ico('check') : ico('xcircle')) +
          '<div><h3>' + (isCorrect ? 'Senior Examiner Assessment: Full Marks (+' + bonus + ' Coins)'
            : 'Senior Examiner Assessment &amp; Mark Scheme') + '</h3>' +
          '<p class="hm-note">' + (isCorrect
            ? 'Flawless active recall under timed conditions. You matched the Cambridge mark scheme.'
            : 'Time expired or a distractor was selected. Study the official mark scheme phrasing below.') + '</p>' +
          '</div></div><div class="qz-scheme"><b>Official Cambridge Mark Scheme</b>' +
          e(st.challengeQ.correctAnswer) + '</div>' +
          '<div class="qz-actions"><div class="hm-row">' +
          '<button type="button" class="btn small" data-act="go" data-go="study-space">' + ico('coins') +
            '<span>Spend GIS Points in Study Space</span></button>' +
          '<button type="button" class="btn small ghost" data-act="go" data-go="practice">' +
            '<span>More Practice Questions</span>' + ico('arrow') + '</button></div>' +
          '<span class="hm-note">Next global challenge unlocks at 00:00 UTC</span></div></div>');
      }
    }
    out.push(masteryNote());
    out.push('</div>');
    st.content.innerHTML = out.join('');
  }
})();
