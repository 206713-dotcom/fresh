/* EcBiz Business — native Achievements tool for the study site.
 * Port of the achievements block of subjects/business/js/views/misc.js (read only).
 * It renders straight into the host element as a normal page (the old workspace
 * showed the same UI as a dialog); no embedded workspace page and no framework.
 *
 * The 14 badge definitions, their progress criteria, the locked / ready / claimed
 * states, the "Claim" and "Claim All" actions and the filter bar all match the
 * original. Persistence keeps the same ecbiz_* keys and formats: claimed IDs live
 * in ecbiz_claimed_achievements and every criterion reads its original key through
 * window.LearnData.store (which adds the ecbiz_ prefix). GIS Points use the shared
 * window.FreshPoints wallet already loaded by the site (earn with the same
 * "achievement:<id>" claim token as before).
 *
 * Plain static ES5 with no embedding, dynamic code or dependencies.
 * Navigation is only through location.hash ("Done" / the X return to #tools). */
(function () {
  'use strict';
  window.LearnTools = window.LearnTools || {};

  var STYLE_ID = 'learn-achievements-style';
  var HOME_HASH = '#tools';
  var SUBJECT = 'Business';
  var CLAIMED_KEY = 'claimed_achievements'; /* LearnData.store -> ecbiz_claimed_achievements */
  var toastTimer = null;
  var pointsCleanup = null;

  var CONFETTI_COLORS = ['#e8875a', '#2f7d4f', '#6366f1', '#ec4899', '#e4eeb2', '#38bdf8'];

  /* ---------- tiny helpers ---------- */
  function esc(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }
  function isArray(v) { return Object.prototype.toString.call(v) === '[object Array]'; }
  function has(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }
  function num(v) { var n = Number(v); return isFinite(n) ? n : 0; }
  function storeGet(key, fallback) {
    try {
      if (window.LearnData && window.LearnData.store) return window.LearnData.store.get(key, fallback);
    } catch (e) { /* storage blocked */ }
    return fallback;
  }
  function storeSet(key, value) {
    try { if (window.LearnData && window.LearnData.store) window.LearnData.store.set(key, value); } catch (e) { }
  }
  function actionNode(root, event) {
    var node = event.target;
    while (node && node !== root && node.getAttribute) {
      if (node.getAttribute('data-act')) return node;
      node = node.parentNode;
    }
    return null;
  }
  function goHome() { try { if (location.hash !== HOME_HASH) location.hash = HOME_HASH; } catch (e) { } }

  /* ---------- GIS Points wallet (same adapters as the other native tools) ---------- */
  function points() {
    var fp = window.FreshPoints;
    if (fp && typeof fp.balance === 'function') {
      try { return fp.balance(); } catch (e) { return 0; }
    }
    return num(storeGet('study_coins', 0));
  }
  function earn(amount, label, claim) {
    var fp = window.FreshPoints;
    if (!fp || typeof fp.earn !== 'function') return;
    try {
      var p = fp.earn(SUBJECT, amount, label, claim);
      if (p && typeof p.catch === 'function') p.catch(function () { });
    } catch (e) { /* points are optional */ }
  }
  function pointsEvent() {
    var fp = window.FreshPoints;
    return fp && fp.changeEvent ? fp.changeEvent : 'fresh:gis-points-change';
  }
  function bindPoints(els) {
    if (pointsCleanup) { pointsCleanup(); pointsCleanup = null; }
    var evt = pointsEvent();
    function onChange() {
      if (!els.coins || !els.coins.parentNode) { pointsCleanup(); pointsCleanup = null; return; }
      els.coins.textContent = points();
    }
    try { window.addEventListener(evt, onChange); } catch (e) { return; }
    pointsCleanup = function () { try { window.removeEventListener(evt, onChange); } catch (e) { } };
  }

  /* ---------- inline Lucide-style icons (no icon library) ---------- */
  var ICON_PATHS = {
    trophy: '<path d="M10 14.66v1.626a2 2 0 0 1-.976 1.696A5 5 0 0 0 7 21.978"></path><path d="M14 14.66v1.626a2 2 0 0 0 .976 1.696A5 5 0 0 1 17 21.978"></path><path d="M18 9h1.5a1 1 0 0 0 0-5H18"></path><path d="M4 22h16"></path><path d="M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z"></path><path d="M6 9H4.5a1 1 0 0 1 0-5H6"></path>',
    x: '<path d="M18 6 6 18"></path><path d="m6 6 12 12"></path>',
    sparkles: '<path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3z"></path>',
    check: '<path d="M20 6 9 17l-5-5"></path>',
    lock: '<rect x="3" y="11" width="18" height="11" rx="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path>'
  };
  function ic(name, size, cls) {
    var body = ICON_PATHS[name];
    if (!body) return '';
    return '<svg xmlns="http://www.w3.org/2000/svg" width="' + (size || 16) + '" height="' + (size || 16) +
      '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" ' +
      'stroke-linecap="round" stroke-linejoin="round" class="ach-ico' + (cls ? ' ' + cls : '') +
      '" aria-hidden="true">' + body + '</svg>';
  }

  /* ---------- module-only CSS: the site classes do the heavy lifting ---------- */
  function injectStyle() {
    if (document.getElementById(STYLE_ID)) return;
    var s = document.createElement('style');
    s.id = STYLE_ID;
    s.textContent = [
      '.ach{display:grid;gap:0;max-width:64rem;margin:0 auto}',
      '.ach .ach-panel{display:flex;flex-direction:column;overflow:hidden}',
      '.ach .ach-head{display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between;padding:18px 22px;border-bottom:1px solid var(--line);background:rgba(255,255,255,.5)}',
      '.ach .ach-brand{display:flex;gap:12px;align-items:center;min-width:0}',
      '.ach .ach-badge{width:46px;height:46px;border-radius:14px;display:grid;place-items:center;flex:none;background:var(--sun-tint);border:1px solid rgba(232,135,90,.35);color:#a4551d}',
      '.ach .ach-head h2{font:400 20px/1.2 var(--display);margin:0 0 4px;color:var(--ink)}',
      '.ach .ach-head p{margin:0;font:400 13px/1.45 var(--body);color:var(--ink-3);max-width:44em}',
      '.ach .ach-ready{display:inline-flex;align-items:center;padding:2px 9px;border-radius:999px;font:700 10px/1.5 var(--display);letter-spacing:.04em;text-transform:uppercase;background:var(--good);color:#fff}',
      '.ach .ach-coins{display:inline-flex;align-items:center;gap:6px;padding:7px 12px;border-radius:999px;border:1px solid rgba(232,135,90,.4);background:var(--sun-tint);color:#8a4a20;font:600 13px var(--display);white-space:nowrap}',
      '.ach .ach-coins-label{font-size:10px;opacity:.8}',
      '.ach .ach-x{width:34px;height:34px;border-radius:10px;border:1px solid var(--line);background:#fff;color:var(--ink-3);display:grid;place-items:center;cursor:pointer}',
      '.ach .ach-x:hover{border-color:var(--accent);color:var(--accent)}',
      '.ach .ach-toast:empty{display:none}',
      '.ach .ach-toast{margin:14px 22px 0;padding:10px 14px;border-radius:12px;background:var(--good-tint);border:1px solid rgba(47,125,79,.3);color:#145c36;font:500 13.5px/1.5 var(--body);display:flex;flex-wrap:wrap;gap:6px 14px;align-items:center;justify-content:space-between}',
      '.ach .ach-toast-row{display:flex;gap:8px;align-items:center}',
      '.ach .ach-toast-pts{font-weight:600;color:#8a4a20}',
      '.ach .ach-tools{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;padding:12px 22px;border-bottom:1px solid var(--line);background:rgba(19,44,39,.02)}',
      '.ach .ach-filters{display:flex;flex-wrap:wrap;gap:6px}',
      '.ach .ach-filters .chip.is-ready-on{background:var(--good);border-color:var(--good);color:#fff}',
      '.ach .ach-filter-n{font:700 10px/1 var(--display);padding:2px 6px;border-radius:999px;background:var(--good);color:#fff;margin-left:6px}',
      '.ach .ach-claimall{background:linear-gradient(135deg,#e8875a,#c9693d);color:#fff;border-color:transparent}',
      '.ach .ach-claimall:hover{filter:brightness(1.06)}',
      '.ach .ach-list{display:grid;gap:10px;padding:18px 22px}',
      '.ach .ach-card{display:grid;grid-template-columns:52px minmax(0,1fr) auto;gap:14px;align-items:start;padding:14px 16px;border:1px solid var(--line);border-radius:14px;background:#fff}',
      '.ach .ach-card.is-ready{border-color:rgba(47,125,79,.45);background:linear-gradient(135deg,var(--good-tint),#fff 55%);box-shadow:0 0 0 1px rgba(47,125,79,.1)}',
      '.ach .ach-card.is-claimed{opacity:.72;background:rgba(255,255,255,.55)}',
      '.ach .ach-icon{width:52px;height:52px;border-radius:14px;display:grid;place-items:center;font-size:26px;background:var(--paper);border:1px solid var(--line);line-height:1}',
      '.ach .ach-card.is-ready .ach-icon{background:var(--good-tint);border-color:rgba(47,125,79,.35)}',
      '.ach .ach-main{min-width:0;display:grid;gap:6px}',
      '.ach .ach-main h3{margin:0;font:500 16px/1.3 var(--display);color:var(--ink)}',
      '.ach .ach-reward{padding:2px 8px;border-radius:999px;font:700 10.5px/1.5 var(--display);letter-spacing:.04em;text-transform:uppercase;background:var(--sun-tint);color:#8a4a20;border:1px solid rgba(232,135,90,.25);white-space:nowrap}',
      '.ach .ach-desc{margin:0;font:400 13.5px/1.5 var(--body);color:var(--ink-2)}',
      '.ach .ach-prog{display:flex;align-items:center;gap:10px;max-width:26em}',
      '.ach .ach-bar{flex:1;height:7px}',
      '.ach .ach-bar i{background:var(--accent)}',
      '.ach .ach-card.is-ready .ach-bar i{background:var(--good)}',
      '.ach .ach-card.is-claimed .ach-bar i{background:var(--ink-3)}',
      '.ach .ach-count{font:600 11px var(--display);color:var(--ink-3);font-variant-numeric:tabular-nums;white-space:nowrap}',
      '.ach .ach-act{align-self:center;justify-self:end;text-align:right;min-width:108px}',
      '.ach .ach-claim{background:linear-gradient(135deg,#2f7d4f,#238560);color:#fff;border-color:transparent;white-space:nowrap}',
      '.ach .ach-claimed-label,.ach .ach-locked{display:inline-flex;align-items:center;gap:5px;padding:6px 10px;border-radius:10px;font:600 11.5px var(--display);color:var(--ink-3);background:rgba(19,44,39,.05);white-space:nowrap}',
      '.ach .ach-claimed-label{color:var(--good);background:var(--good-tint)}',
      '.ach .ach-empty{padding:34px 18px;text-align:center;display:grid;gap:6px;justify-items:center;color:var(--ink-3);font:400 14px var(--body)}',
      '.ach .ach-foot{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;padding:14px 22px;border-top:1px solid var(--line);font:500 13px var(--display);color:var(--ink-2)}',
      '@keyframes achFall{0%{opacity:1;transform:translate3d(0,0,0) rotate(0deg)}100%{opacity:0;transform:translate3d(var(--dx,0px),var(--dy,100vh),0) rotate(var(--rot,540deg))}}',
      '.ach-confetti{position:fixed;inset:0;z-index:9999;pointer-events:none;overflow:hidden}',
      '.ach-confetti i{position:absolute;width:8px;height:12px;border-radius:2px;animation:achFall 1.6s ease-out forwards}',
      '@media(max-width:760px){.ach .ach-card{grid-template-columns:42px minmax(0,1fr)}.ach .ach-icon{width:42px;height:42px;font-size:22px}.ach .ach-act{grid-column:2;justify-self:start;text-align:left}.ach .ach-head,.ach .ach-tools,.ach .ach-foot{padding-left:16px;padding-right:16px}.ach .ach-list{padding:16px}}'
    ].join('\n');
    document.head.appendChild(s);
  }

  /* Zero-dependency confetti burst (canvas-confetti compatible options). */
  function confettiBurst(opts) {
    opts = opts || {};
    try {
      var count = Math.max(10, Math.min(140, num(opts.particleCount) || 70));
      var spread = num(opts.spread) || 60;
      var originY = opts.origin && opts.origin.y != null ? num(opts.origin.y) : 0.6;
      var host = document.createElement('div');
      host.className = 'ach-confetti';
      host.setAttribute('aria-hidden', 'true');
      var w = window.innerWidth || 900, h = window.innerHeight || 700, i;
      for (i = 0; i < count; i++) {
        var drift = (Math.random() - 0.5) * spread * 2;
        var p = document.createElement('i');
        p.style.left = (w / 2 + drift * 2) + 'px';
        p.style.top = (h * originY * 0.25) + 'px';
        p.style.background = CONFETTI_COLORS[i % CONFETTI_COLORS.length];
        p.style.setProperty('--dx', Math.round(drift * 2) + 'px');
        p.style.setProperty('--dy', Math.round(h * (0.6 + Math.random() * 0.5)) + 'px');
        p.style.setProperty('--rot', Math.round((Math.random() - 0.5) * 1080) + 'deg');
        p.style.animationDelay = Math.round(Math.random() * 120) + 'ms';
        host.appendChild(p);
      }
      (document.body || document.documentElement).appendChild(host);
      window.setTimeout(function () { if (host.parentNode) host.parentNode.removeChild(host); }, 1900);
    } catch (e) { }
  }

  /* ---------- progress criteria, read from the same ecbiz_* data as before ---------- */
  function submissions() {
    var list = storeGet('submissions', []);
    if (!isArray(list)) list = [];
    if (list.length) return list;
    /* The old view scanned every store key when ecbiz_submissions was empty.
       LearnData.store has no keys() helper, so walk localStorage's ecbiz_ keys. */
    var out = [], i, j, k, val;
    try {
      var keys = Object.keys(window.localStorage);
      for (i = 0; i < keys.length && out.length < 100; i++) {
        k = keys[i];
        if (k.indexOf('ecbiz_') !== 0 || k === 'ecbiz_submissions') continue;
        try { val = JSON.parse(window.localStorage.getItem(k)); } catch (e) { continue; }
        if (!isArray(val)) continue;
        for (j = 0; j < val.length && out.length < 100; j++) {
          var item = val[j];
          if (item && typeof item === 'object' &&
              (item.result || item.totalScore != null || item.aoBreakdown)) out.push(item);
        }
      }
    } catch (e) { /* storage blocked */ }
    return out;
  }

  function definitions() {
    var subs = submissions();
    var rated = storeGet('subpoint_ratings_v2', {});
    var ratedCount = (rated && typeof rated === 'object' && !isArray(rated)) ? Object.keys(rated).length : 0;
    var custom = storeGet('avatar_customization', null);
    var styled = !!(custom && (isArray(custom.unlockedItems) && custom.unlockedItems.length > 6 ||
      custom.hairId !== 'hair-1' || custom.topId !== 'top-1' ||
      custom.bottomId !== 'bot-1' || custom.shoeId !== 'shoe-1'));
    var gm = storeGet('glossaryMastered', []);
    var mt = storeGet('mastered_terms', []);
    var mastered = (isArray(gm) ? gm.length : 0) + (isArray(mt) ? mt.length : 0);
    var highest = 0, ao2 = false;
    subs.forEach(function (s) {
      var r = (s && s.result && typeof s.result === 'object') ? s.result : s;
      if (!r || typeof r !== 'object') return;
      var pct = num(r.percentage);
      if (!pct && num(r.maxMarks) > 0) pct = Math.round(num(r.totalScore) / num(r.maxMarks) * 100);
      if (pct > highest) highest = pct;
      var ao = r.aoBreakdown || s.aoBreakdown || {};
      if ((ao.ao2 && num(ao.ao2.score) > 0) ||
          (r.ruleEnforcement && r.ruleEnforcement.appWordsPassed)) ao2 = true;
    });
    var focusSessions = Math.max(0, num(storeGet('completed_focus_sessions', 0)));
    var customTimer = storeGet('used_custom_timer', false) === true;
    var boss = Math.max(0, num(storeGet('boss_battles_count', 0)));

    function def(id, title, desc, category, reward, icon, req, current) {
      return { id: id, title: title, desc: desc, category: category, reward: reward,
               icon: icon, req: req, current: Math.max(0, Math.min(req, Math.floor(num(current)))) };
    }
    return [
      def('first_submission', 'First Exam Step', 'Submit your first Cambridge Paper 1 or Paper 2 question response.', 'exam', 5, '✍️', 1, subs.length),
      def('ao2_keyword_scan', 'Context Champion', 'Incorporate authentic case study facts to satisfy the strict AO2 application rules.', 'exam', 5, '🎯', 1, ao2 ? 1 : 0),
      def('merit_scholar_70', 'Merit Scholar', 'Score 70% or higher on any Cambridge examination question response.', 'exam', 10, '🏅', 70, highest),
      def('distinction_full_marks', 'Distinction Mastery', 'Achieve a perfect 100% full-marks score on any assessment question.', 'exam', 15, '🌟', 100, highest),
      def('submissions_5', 'Dedicated Candidate', 'Complete 5 or more total question submissions across the revision studio.', 'exam', 10, '📚', 5, subs.length),
      def('submissions_10', 'Cambridge Veteran', 'Complete 10 or more total verified question responses.', 'exam', 15, '🏆', 10, subs.length),
      def('checklist_5', 'Syllabus Triage', 'Rate 5 syllabus subpoints (Easy, Moderate, Hard) in the 0264 Checklist.', 'syllabus', 5, '📋', 5, ratedCount),
      def('checklist_15', 'Confidence Auditor', 'Rate 15 syllabus subpoints to clearly pinpoint your knowledge gaps.', 'syllabus', 10, '🔍', 15, ratedCount),
      def('checklist_25', 'Curriculum Cartographer', 'Rate 25 syllabus subpoints across Section 1 & Section 2.', 'syllabus', 15, '🗺️', 25, ratedCount),
      def('focus_session_done', 'Deep Focus Novice', 'Complete at least one timed focus session in the Lo-Fi Study Space.', 'focus', 5, '🎧', 1, focusSessions),
      def('custom_focus_time', 'Tailored Pacing', 'Use a custom focus duration (e.g. 12m, 13m, 15m) in Study Space.', 'focus', 5, '⏱️', 1, customTimer ? 1 : 0),
      def('boss_battle_init', 'Arena Contender', 'Enter and fight in the 2D Boss Battle Arena against the Syllabus Overlords.', 'combat', 5, '⚔️', 1, boss),
      def('avatar_stylist', 'Cambridge Couturier', 'Personalise your student avatar with distinct hairstyles, clothing, or skin tones.', 'scholar', 5, '🎨', 1, styled ? 1 : 0),
      def('mastered_glossary_5', 'Terminology Master', 'Mark 5 or more key Cambridge business concepts as mastered in the Glossary.', 'scholar', 5, '📖', 5, mastered)
    ];
  }

  function readClaimed() {
    var v = storeGet(CLAIMED_KEY, []);
    return isArray(v) ? v : [];
  }
  function stateOf(st, d) {
    var done = d.current >= d.req;
    var claimed = st.claimed.indexOf(d.id) >= 0;
    return { done: done, claimed: claimed, claimable: done && !claimed };
  }

  /* ---------- rendering and actions ---------- */
  function scheduleToast(st, els, ms) {
    if (toastTimer !== null) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      st.toast = null; toastTimer = null;
      if (els.toast) els.toast.innerHTML = '';
    }, ms || 3000);
  }
  function drawToast(st, els) {
    if (!st.toast) { els.toast.innerHTML = ''; return; }
    els.toast.innerHTML = '<div class="ach-toast-row">' + ic('sparkles', 16) +
      '<span>Claimed reward for <strong>' + esc(st.toast.title) + '</strong>!</span></div>' +
      '<span class="ach-toast-pts">+' + esc(st.toast.coins) + ' GIS Points ✦</span>';
  }
  function award(st, d) {
    st.claimed.push(d.id);
    storeSet(CLAIMED_KEY, st.claimed);
    earn(d.reward, 'Achievement: ' + d.title, 'achievement:' + d.id);
  }
  function claim(st, els, id) {
    var d = null, i;
    for (i = 0; i < st.defs.length; i++) if (st.defs[i].id === id) d = st.defs[i];
    if (!d || !stateOf(st, d).claimable) return;
    award(st, d);
    confettiBurst({ particleCount: 70, spread: 60, origin: { y: 0.6 } });
    st.toast = { title: d.title, coins: d.reward };
    scheduleToast(st, els, 3000);
    refresh(st, els, false);
  }
  function claimAll(st, els) {
    var total = 0;
    st.defs.forEach(function (d) { if (stateOf(st, d).claimable) { award(st, d); total += d.reward; } });
    if (!total) return;
    confettiBurst({ particleCount: 120, spread: 80, origin: { y: 0.5 } });
    st.toast = { title: 'All Available Rewards', coins: total };
    scheduleToast(st, els, 3500);
    refresh(st, els, false);
  }

  function draw(st, els) {
    els.coins.textContent = points();
    els.count.textContent = st.claimed.length;
    els.total.textContent = st.defs.length;
    var claimable = st.defs.filter(function (d) { return stateOf(st, d).claimable; }).length;
    els.ready.innerHTML = claimable
      ? '<span class="ach-ready">' + claimable + ' Ready to Claim!</span>' : '';

    var filters = [
      ['all', 'All (' + st.defs.length + ')'],
      ['claimable', 'Ready to Claim' + (claimable ? '<span class="ach-filter-n">' + claimable + '</span>' : '')],
      ['in_progress', 'In Progress'],
      ['claimed', 'Claimed (' + st.claimed.length + ')']
    ];
    els.filters.innerHTML = filters.map(function (f) {
      var on = st.filter === f[0];
      return '<button type="button" class="chip' + (on ? ' is-on' : '') +
        (f[0] === 'claimable' && on ? ' is-ready-on' : '') +
        '" data-act="filter" data-filter="' + f[0] + '">' + f[1] + '</button>';
    }).join('');
    els.claimAll.innerHTML = claimable
      ? '<button type="button" class="btn small ach-claimall" data-act="claim-all">' + ic('sparkles', 14) +
        ' Claim All Rewards (' + claimable + ')</button>' : '';

    var list = st.defs.filter(function (d) {
      var s = stateOf(st, d);
      if (st.filter === 'claimable') return s.claimable;
      if (st.filter === 'in_progress') return !s.done;
      if (st.filter === 'claimed') return s.claimed;
      return true;
    });
    if (!list.length) {
      els.list.innerHTML = '<div class="ach-empty">' + ic('trophy', 36, 'opacity-30') +
        '<p>No achievements match this filter.</p></div>';
      drawToast(st, els);
      return;
    }
    els.list.innerHTML = list.map(function (d) {
      var s = stateOf(st, d);
      var pct = Math.min(100, Math.round(d.current / d.req * 100));
      var cardCls = s.claimable ? 'is-ready' : (s.claimed ? 'is-claimed' : '');
      var reward = '<span class="ach-reward">+' + d.reward + ' GIS Points</span>';
      var action = s.claimed
        ? '<span class="ach-claimed-label">' + ic('check', 14) + ' Claimed</span>'
        : s.claimable
        ? '<button type="button" class="btn small ach-claim" data-act="claim" data-id="' + esc(d.id) + '">' +
            ic('sparkles', 14) + ' Claim +' + d.reward + ' ✦</button>'
        : '<span class="ach-locked">' + ic('lock', 12) + ' ' + pct + '% Done</span>';
      return '<article class="panel ach-card ' + cardCls + '">' +
        '<div class="ach-icon" aria-hidden="true">' + esc(d.icon) + '</div>' +
        '<div class="ach-main"><div class="hm-row"><h3>' + esc(d.title) + '</h3>' + reward + '</div>' +
          '<p class="ach-desc">' + esc(d.desc) + '</p>' +
          '<div class="ach-prog"><span class="meter ach-bar" role="progressbar" aria-valuemin="0" aria-valuemax="' +
            d.req + '" aria-valuenow="' + d.current + '"><i style="--v:' + pct + '%"></i></span>' +
            '<span class="ach-count">' + d.current + ' / ' + d.req + '</span></div>' +
        '</div><div class="ach-act">' + action + '</div></article>';
    }).join('');
    drawToast(st, els);
  }
  function refresh(st, els, recompute) {
    if (recompute !== false) st.defs = definitions();
    st.claimed = readClaimed();
    draw(st, els);
  }

  /* ---------- public module ---------- */
  window.LearnTools['achievements'] = {
    title: 'Achievements',
    render: function (host, params) {
      if (!host) return;
      injectStyle();
      if (toastTimer !== null) { window.clearTimeout(toastTimer); toastTimer = null; }
      var st = { filter: 'all', defs: [], claimed: [], toast: null };

      host.innerHTML =
        '<div class="page ach">' +
          '<nav class="crumbs" aria-label="Breadcrumb"><a href="#business">Business</a>' +
            '<a href="#tools">Tools</a><span>Achievements</span></nav>' +
          '<header class="page-head">' +
            '<p class="kicker">Cambridge IGCSE Business Studies · 0264</p>' +
            '<h1>Achievements</h1>' +
            '<p>Fourteen milestones across exam practice, syllabus review, focus and the study games. ' +
              'Claim each one for bonus GIS Points to spend on cosmetics and themes.</p>' +
          '</header>' +
          '<section class="panel ach-panel" aria-label="Achievements and milestones">' +
            '<div class="ach-head"><div class="ach-brand">' +
              '<div class="ach-badge" aria-hidden="true">' + ic('trophy', 22) + '</div>' +
              '<div><div class="hm-row"><h2>Achievements &amp; Milestones</h2><span data-ready></span></div>' +
                '<p>Accomplish study targets to claim bonus GIS Points for cosmetics &amp; themes.</p></div>' +
            '</div><div class="hm-row">' +
              '<div class="ach-coins" aria-label="GIS Points balance"><span aria-hidden="true">✦</span>' +
                '<span data-coins>0</span><span class="ach-coins-label">GIS Points</span></div>' +
              '<button type="button" class="ach-x" data-act="close" title="Back to tools" aria-label="Back to tools">' +
                ic('x', 18) + '</button>' +
            '</div></div>' +
            '<div class="ach-toast" data-toast role="status" aria-live="polite"></div>' +
            '<div class="ach-tools"><div class="ach-filters" data-filters></div><div data-claimall></div></div>' +
            '<div class="ach-list" data-list></div>' +
            '<div class="ach-foot"><div>Total Unlocked: <strong data-count>0</strong> / <span data-total>14</span></div>' +
              '<button type="button" class="btn small ghost" data-act="close">Done</button></div>' +
          '</section>' +
        '</div>';

      var root = host.querySelector('.ach');
      var els = {
        ready: root.querySelector('[data-ready]'),
        coins: root.querySelector('[data-coins]'),
        toast: root.querySelector('[data-toast]'),
        filters: root.querySelector('[data-filters]'),
        claimAll: root.querySelector('[data-claimall]'),
        list: root.querySelector('[data-list]'),
        count: root.querySelector('[data-count]'),
        total: root.querySelector('[data-total]')
      };
      bindPoints(els);
      root.addEventListener('click', function (event) {
        var btn = actionNode(root, event);
        if (!btn) return;
        var act = btn.getAttribute('data-act');
        if (act === 'close') goHome();
        else if (act === 'filter') { st.filter = btn.getAttribute('data-filter'); draw(st, els); }
        else if (act === 'claim') claim(st, els, btn.getAttribute('data-id'));
        else if (act === 'claim-all') claimAll(st, els);
      });
      refresh(st, els, true);
    }
  };
})();
