/* EcBiz Business — live "Boss battle" Canvas arena module.
 *
 * Port of the dormant learn/site/views/boss.js and the old js/views/boss.js into a
 * self-contained, always-loadable script for the native learn site. No build step,
 * no new dependencies and no page wrapper. The whole action layer lives here:
 * requestAnimationFrame arena, jump/shoot/refill/jetpack controls, boss barrages,
 * 6 bosses x 3 difficulties, streak damage, 7 armour tiers, 9 character skins,
 * the ammo ladder, a 10-answer revive trial, Scholar Level, question/mistake banks,
 * claim tokens and synthesised sound.
 *
 * Public contract:
 *   window.BizBossCanvas.mount(host, opts) -> cleanup function
 *   window.BizBossCanvas.render(host, opts) -> alias of mount (LearnTools-style)
 *
 * Storage uses the original ecbiz_* keys and formats. Shared GIS Points are held
 * in window.FreshPoints; shop/chest writes use FreshPoints.transaction so a wallet
 * debit and the ecbiz_* state writes commit together. Question banks are read from
 * ../data/mcq-sectionN.json (LearnData.load is used when the data module is loaded).
 * The three .webp artworks resolve from learn/index.html to ../assets/.
 */
(function () {
  'use strict';

  var API = window.BizBossCanvas = { title: 'Boss battle' };

  var SUBJECT = 'Business';
  var LETTERS = ['A', 'B', 'C', 'D'];
  var REVIEW_KEY = 'mcq_review';              // ecbiz_mcq_review
  var WRONG_KEY = 'mcq_wrong';                // ecbiz_mcq_wrong (shared with MCQ drills)
  var BOSS_WRONG_KEY = 'boss_wrong_questions'; // ecbiz_boss_wrong_questions
  var FILTER_KEY = 'boss_filters';            // ecbiz_boss_filters
  var FLAG_KEY = 'question_flags';            // ecbiz_question_flags
  var MASTERY_DAYS = 2;
  var JETPACK_COST = 200;
  var JETPACK_SECONDS = 3;
  var JETPACK_HOLD_MS = 1000;
  var REVIVE_REQUIRED = 10;
  var FLAG_MAX_TRACKED = 500;
  var FLAG_MAX_NOTE = 240;
  var FLAG_REASONS = ['Typo in question', 'Mark scheme issue', 'Wrong unit / tag', 'Other'];
  var FLAG_CONFIDENCES = ['Pretty sure', 'Very confident', '100% certain'];
  var GROUND_Y = 230;
  var CANVAS_W = 760;
  var CANVAS_H = 270;
  var BOSS_X = CANVAS_W - 110;    /* where the boss stands */
  var BOSS_Y = GROUND_Y - 85;
  var BOSS_LUNGE_MS = 620;        /* wind-up + lunge when the boss fires */
  var BOSS_OUTRO_MS = 1200;       /* defeat / victory animation after the fight ends */

  /* Verified on disk: all three files exist in subjects/business/assets/.
   * These URLs are correct relative to subjects/business/learn/index.html.
   * The Kraken is the cut-out (transparent background, cropped to the character); the painted
   * 1536x1024 original is never loaded, so the boss can never appear as a rectangle again. */
  var ART = {
    kraken: '../assets/boss-kraken-cut.webp',
    desk: '../assets/study-desk-CKSFKB68.webp',
    session: '../assets/study-session-CoD4ngfB.webp'
  };

  var DIFFICULTIES = [
    { id: 'foundation', label: 'Foundation', badge: 'Core 0264',
      description: 'Standard attack rhythm and base velocity.',
      hpMult: 1, speedMult: 1, cadenceMult: 1, rewardMult: 1,
      color: '#10b981', seconds: 40 },
    { id: 'higher', label: 'Higher Tier', badge: 'Grade 7-8 Target',
      description: '+35% Boss HP, +25% projectile velocity and multi-height barrages.',
      hpMult: 1.35, speedMult: 1.25, cadenceMult: 1.22, rewardMult: 1.6,
      color: '#f59e0b', seconds: 25 },
    { id: 'nightmare', label: 'A* Nightmare', badge: 'Grade 9 Ruthless',
      description: '+80% Boss HP, extreme velocity and undulating wave trajectories.',
      hpMult: 1.8, speedMult: 1.55, cadenceMult: 1.45, rewardMult: 2.8,
      color: '#ef4444', seconds: 14 }
  ];

  var BOSSES = [
    { id: 'cash_flow_crisis', name: 'Cash-Flow Kraken',
      title: 'Terror of Insolvency & Liquidity', icon: '\uD83D\uDC19', color: '#0284c7',
      maxHp: 220, attackIntervalMs: 12000, projectileSpeed: 5.5, projectileIcon: '\uD83D\uDCB8' },
    { id: 'hostile_takeover', name: 'Takeover Titan',
      title: 'Predatory Buyouts & Shareholder Clashes', icon: '\uD83E\uDD88', color: '#e11d48',
      maxHp: 320, attackIntervalMs: 10500, projectileSpeed: 6.2, projectileIcon: '\uD83D\uDCC9' },
    { id: 'diseconomy_dragon', name: 'Diseconomy Dragon',
      title: 'Bureaucracy & Scale Inefficiencies', icon: '\uD83D\uDC09', color: '#ea580c',
      maxHp: 440, attackIntervalMs: 9500, projectileSpeed: 6.8, projectileIcon: '\uD83D\uDD25' },
    { id: 'hyperinflation_hydra', name: 'Hyperinflation Hydra',
      title: 'Macroeconomic Shocks & Spiral Costs', icon: '\uD83D\uDC0D', color: '#10b981',
      maxHp: 560, attackIntervalMs: 8800, projectileSpeed: 7.2, projectileIcon: '\uD83D\uDCB9' },
    { id: 'monopoly_overlord', name: 'Monopoly Overlord',
      title: 'Anti-Trust Hegemony & Collusion', icon: '\uD83D\uDC41️', color: '#eab308',
      maxHp: 680, attackIntervalMs: 8200, projectileSpeed: 7.8, projectileIcon: '⚖️' },
    { id: 'grand_examiner', name: 'Cambridge Grand Examiner',
      title: 'Grade Boundary 9 Standard', icon: '\uD83D\uDC51', color: '#9333ea',
      maxHp: 800, attackIntervalMs: 7600, projectileSpeed: 8.4, projectileIcon: '⚡' }
  ];

  var ARMOUR = [
    { id: 'starter', name: 'Candidate Uniform', icon: '\uD83E\uDD4A', damagePerHit: 30, cost: 0,
      description: 'Standard exam uniform. Takes 30 damage per hit.' },
    { id: 'bronze', name: 'Prefect Blazer', icon: '\uD83D\uDEE1️', damagePerHit: 22, cost: 40,
      description: 'Sturdy woven blazer. Takes 22 damage per hit.' },
    { id: 'iron', name: 'Kevlar Formula Sheet', icon: '\uD83D\uDCDC', damagePerHit: 14, cost: 100,
      description: 'Laminated business ratios absorb kinetic impact. Takes 14 damage.' },
    { id: 'diamond', name: 'Cambridge Diamond Robe', icon: '\uD83D\uDC8E', damagePerHit: 6, cost: 220,
      description: 'Mythic examiner regalia. Deflects almost all damage (6 damage).' },
    { id: 'graphene', name: 'Graphene Exosuit', icon: '\uD83E\uDDBE', damagePerHit: 3, cost: 340,
      description: 'Lab-grown carbon lattice. Takes 3 damage per hit.' },
    { id: 'nova', name: 'Nova Chairman Plate', icon: '\uD83C\uDF1F', damagePerHit: 1, cost: 460,
      description: 'Stellar forged plate. Takes 1 damage per hit.' },
    { id: 'grandmaster', name: 'Grandmaster Mantle', icon: '\uD83C\uDFDB️', damagePerHit: 0, cost: 640,
      description: 'Zero damage taken. You are the examiner now.' }
  ];

  /* One character: the student's own Fresh avatar from the main site (see placeAvatar).
     The paid emoji skins were removed — the avatar is what the student wears. */
  var CHARACTERS = [
    { id: 'custom', name: 'Your avatar', icon: '\uD83E\uDDD1\u200D\uD83C\uDF93', cost: 0, flip: false, custom: true },
  ];

  var AMMO_LADDER = [
    { from: 20, to: 35, cost: 60 }, { from: 35, to: 50, cost: 140 },
    { from: 50, to: 65, cost: 240 }, { from: 65, to: 80, cost: 340 },
    { from: 80, to: 100, cost: 480 }
  ];

  var UNIT_OPTIONS = [
    { code: '1', label: '1 · Understanding business activity' },
    { code: '2', label: '2 · People in business' },
    { code: '3', label: '3 · Marketing' },
    { code: '4', label: '4 · Operations management' },
    { code: '5', label: '5 · Financial information and decisions' },
    { code: '6', label: '6 · External influences' }
  ];

  var FOCUS_OPTIONS = [
    { id: 'all', label: 'All questions' },
    { id: 'missed', label: 'Previously missed' },
    { id: 'definitions', label: 'Definitions & key terms' },
    { id: 'calculations', label: 'Calculations & formulas' },
    { id: 'application', label: 'Application & analysis' }
  ];

  var RECALL_RE = /\b(define|state|name|which of the following|what is|identify|select the|choose the|match)\b/i;
  var CALC_RE = /\b(calculate|compute|ratio|margin|percentage|percent|contribution|break-?even|average|profit|rate of)\b/i;
  var APPLY_RE = /\b(recommend|justify|evaluate|assess|analyse|analyze|discuss|to what extent|most important|best|overall)\b/i;

  /* ------------------------------------------------------------------ */
  /* Small ES5 helpers and storage/wallet adapters                       */
  /* ------------------------------------------------------------------ */

  function esc(v) {
    return String(v == null ? '' : v)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function has(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }
  function now() { return Date.now(); }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
  function toInt(v, d) { v = parseInt(v, 10); return isNaN(v) ? d : v; }
  function findById(list, id) {
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }
  function shuffle(arr) {
    var a = arr.slice(), i, j, t;
    for (i = a.length - 1; i > 0; i--) {
      j = Math.floor(Math.random() * (i + 1));
      t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function reduceMotion() {
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  /* The old workspace keys are ecbiz_ prefixed. Honour the same LEGACY fallback
   * the live tools.js uses for the ammo ladder. */
  var LEGACY = { boss_max_ammo: 'max_ammo', study_coins: 'coins' };
  function storeGet(key, d) {
    if (window.LearnData && window.LearnData.store) {
      var viaData = window.LearnData.store.get(key, undefined);
      if (viaData !== undefined) return viaData;
    }
    try {
      var raw = localStorage.getItem('ecbiz_' + key);
      if (raw === null && LEGACY[key]) raw = localStorage.getItem('ecbiz_' + LEGACY[key]);
      if (raw === null) return d;
      try { return JSON.parse(raw); } catch (e) { return raw; }
    } catch (e) { return d; }
  }
  function storeSet(key, value) {
    if (window.LearnData && window.LearnData.store) {
      window.LearnData.store.set(key, value);
      return;
    }
    try { localStorage.setItem('ecbiz_' + key, JSON.stringify(value)); } catch (e) {}
  }

  /* Prefer LearnData when it is on the page; otherwise fetch the same JSON the
   * live practice tools fetch. A failure resolves to [] so callers can guard. */
  function fetchBank(name) {
    try {
      return fetch('../data/' + name + '.json').then(function (r) {
        if (!r.ok) throw new Error(name + ' did not load (' + r.status + ')');
        return r.json();
      });
    } catch (e) { return Promise.reject(e); }
  }
  function load(name) {
    if (window.LearnData && typeof window.LearnData.load === 'function') {
      try {
        return Promise.resolve(window.LearnData.load(name))['catch'](function () { return fetchBank(name); });
      } catch (e) {}
    }
    return fetchBank(name);
  }
  function go(hash) { try { location.hash = hash; } catch (e) {} }
  function localDayKey() {
    var d = new Date();
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
  }

  /* Shared GIS Points wallet (gis-points.js). The game still renders if the
   * wallet script is temporarily unavailable. */
  function walletApi() { return window.FreshPoints || null; }
  function points() {
    var fp = walletApi();
    if (fp && typeof fp.balance === 'function') {
      try { return fp.balance(); } catch (e) { return 0; }
    }
    return toInt(storeGet('study_coins', 0), 0);
  }
  function claimed(claim) {
    var fp = walletApi();
    if (!fp || typeof fp.hasClaim !== 'function') return false;
    try { return fp.hasClaim(SUBJECT, claim); } catch (e) { return false; }
  }
  function earn(amount, label, claim) {
    var fp = walletApi();
    if (!fp || typeof fp.earn !== 'function') return Promise.resolve(false);
    try {
      var p = fp.earn(SUBJECT, amount, label, claim);
      return p && typeof p.catch === 'function' ? p.catch(function () { return false; }) : Promise.resolve(p);
    } catch (e) { return Promise.resolve(false); }
  }
  /* Atomic spend + ecbiz_* state writes: wallet.adjust() debits the shared
   * balance and wallet.write() commits the shop/quest keys in one transaction. */
  function spend(amount, label, purchase) {
    var fp = walletApi();
    if (!fp || typeof fp.transaction !== 'function') return Promise.resolve(false);
    try {
      return fp.transaction(SUBJECT, function (w) {
        var records = purchase ? purchase() : {};
        if (!records || (amount && !w.adjust(-amount, label))) return false;
        Object.keys(records).forEach(function (name) { w.write('ecbiz_' + name, records[name]); });
        return true;
      }).catch(function () { return false; });
    } catch (e) { return Promise.resolve(false); }
  }
  function pointsEvent() {
    var fp = walletApi();
    return (fp && fp.changeEvent) || 'fresh:gis-points-change';
  }

  /* ------------------------------------------------------------------ */
  /* Inline icons (small SVG set, no icon library)                        */
  /* ------------------------------------------------------------------ */

  var ICON_PATHS = {
    'arrow-left': '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
    'arrow-right': '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    'chevron-right': '<path d="m9 18 6-6-6-6"/>',
    'clipboard-list': '<rect width="8" height="4" x="8" y="2" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M12 11h4"/><path d="M12 16h4"/><path d="M8 11h.01"/><path d="M8 16h.01"/>',
    'sparkles': '<path d="M11 2.8 12 8l5.2 1-5.2 1-1 5.2-1-5.2L5.8 9 11 8z"/><path d="M20 2v4"/><path d="M22 4h-4"/><circle cx="4" cy="20" r="2"/>',
    'refresh-cw': '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
    'volume-2': '<path d="M11 4.7a.7.7 0 0 0-1.2-.5L6.4 7.6A1.4 1.4 0 0 1 5.4 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.4a1.4 1.4 0 0 1 1 .4l3.4 3.4a.7.7 0 0 0 1.2-.5z"/><path d="M16 9a5 5 0 0 1 0 6"/><path d="M19.4 18.4a9 9 0 0 0 0-12.8"/>',
    'volume-x': '<path d="M11 4.7a.7.7 0 0 0-1.2-.5L6.4 7.6A1.4 1.4 0 0 1 5.4 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.4a1.4 1.4 0 0 1 1 .4l3.4 3.4a.7.7 0 0 0 1.2-.5z"/><line x1="22" x2="16" y1="9" y2="15"/><line x1="16" x2="22" y1="9" y2="15"/>',
    'crosshair': '<circle cx="12" cy="12" r="10"/><line x1="22" x2="18" y1="12" y2="12"/><line x1="6" x2="2" y1="12" y2="12"/><line x1="12" x2="12" y1="6" y2="2"/><line x1="12" x2="12" y1="22" y2="18"/>',
    'bag': '<path d="M16 10a4 4 0 0 1-8 0"/><path d="M3 6h18"/><path d="M5 6 7 2h10l2 4v14H5z"/>',
    'palette': '<path d="M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"/><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/>',
    'flame': '<path d="M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4"/>',
    'alert': '<path d="m21.7 18-8-14a2 2 0 0 0-3.4 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.7-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
    'rocket': '<path d="M4.5 16.5c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.7-.8.7-2.1-.1-2.9a2.2 2.2 0 0 0-2.9-.1z"/><path d="m12 15-3-3a22 22 0 0 1 2-4A12.9 12.9 0 0 1 22 2c0 2.7-.8 7.5-6 11a22 22 0 0 1-4 2z"/><path d="M9 12H4s.5-3 2-4c1.6-1 5 0 5 0"/><path d="M12 15v5s3-.5 4-2c1-1.6 0-5 0-5"/>',
    'rotate': '<path d="M3 12a9 9 0 1 0 9-9 9.8 9.8 0 0 0-6.7 2.7L3 8"/><path d="M3 3v5h5"/>',
    'heart': '<path d="M2 9.5a5.5 5.5 0 0 1 9.6-3.7.6.6 0 0 0 .8 0A5.5 5.5 0 0 1 22 9.5c0 2.3-1.5 4-3 5.5l-5.5 5.3a2 2 0 0 1-3 0L5 15C3.5 13.5 2 11.8 2 9.5"/>',
    'pause': '<rect x="14" y="3" width="5" height="18" rx="1"/><rect x="5" y="3" width="5" height="18" rx="1"/>',
    'play': '<path d="M5 5a2 2 0 0 1 3-1.7l12 7a2 2 0 0 1 0 3.4l-12 7A2 2 0 0 1 5 19z"/>',
    'swords': '<path d="M14.5 17.5 3 6V3h3l11.5 11.5"/><path d="m13 19 6-6"/><path d="m16 16 4 4"/><path d="m19 21 2-2"/><path d="M14.5 6.5 18 3h3v3l-3.5 3.5"/><path d="M5 14l4 4"/><path d="m7 17-3 3"/><path d="m3 19 2 2"/>',
    'target': '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
    'trash': '<path d="M10 11v6"/><path d="M14 11v6"/><path d="M19 6v14H5V6"/><path d="M3 6h18"/><path d="M8 6V4h8v2"/>',
    'check': '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
    'x': '<circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/>'
  };
  function ico(name, size, cls) {
    var body = ICON_PATHS[name] || '';
    return '<svg xmlns="http://www.w3.org/2000/svg" width="' + (size || 24) + '" height="' + (size || 24) +
      '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"' +
      ' aria-hidden="true" class="bb-ico' + (cls ? ' ' + cls : '') + '">' + body + '</svg>';
  }
  function soundIcon(st) { return ico(st.sound ? 'volume-2' : 'volume-x', 17); }

  /* ------------------------------------------------------------------ */
  /* Module-only stylesheet (learn CSS supplies the variables + chrome)   */
  /* ------------------------------------------------------------------ */

  var CSS = [
    '.bb-root{font-family:var(--body,inherit);color:var(--ink,#132c27);line-height:1.45}',
    '.bb-root *{box-sizing:border-box}',
    '.bb-root button,.bb-root select,.bb-root textarea{font:inherit}',
    '.bb-root button{cursor:pointer}',
    '.bb-root button:disabled{cursor:not-allowed;opacity:.55}',
    '.bb-sr{position:absolute!important;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}',
    '.bb-ico{flex:none;vertical-align:middle}',
    '.bb-top{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;padding:10px 14px;margin-bottom:16px;border-radius:14px;border:1px solid var(--line,rgba(19,44,39,.13));background:var(--glass,rgba(255,255,255,.82))}',
    '.bb-top-actions{display:flex;flex-wrap:wrap;gap:8px;align-items:center}',
    '.bb-btn{display:inline-flex;align-items:center;gap:6px;height:34px;padding:0 12px;border-radius:999px;border:1px solid var(--line,rgba(19,44,39,.13));background:#fff;color:var(--ink-2,#3d5a4c);font-size:13.5px;font-weight:500;white-space:nowrap}',
    '.bb-btn:hover{border-color:var(--accent,#2f6b4f);color:var(--accent,#2f6b4f)}',
    '.bb-btn.is-on,.chip.is-on.bb-btn{background:var(--ink,#132c27);border-color:var(--ink,#132c27);color:#fff}',
    '.bb-coins{padding:5px 11px;border-radius:999px;background:rgba(201,154,30,.16);color:#7a5b10;font:600 12.5px var(--display,inherit);white-space:nowrap}',
    '.bb-hero{position:relative;overflow:hidden;padding:30px 34px;border-radius:20px;color:#fff;background:linear-gradient(120deg,#132c27,#1d3b30 60%,#2b5c46)}',
    '.bb-hero-art{position:absolute;inset:0;background:url("' + ART.session + '") center 38%/cover no-repeat;opacity:.22;pointer-events:none}',
    '.bb-hero-art:after{content:"";position:absolute;inset:0;background:linear-gradient(120deg,rgba(19,44,39,.88),rgba(19,44,39,.55) 60%,rgba(43,92,70,.7))}',
    '.bb-hero>*{position:relative;z-index:1}',
    '.bb-hero-boss{position:absolute;right:26px;top:50%;transform:translateY(-50%);z-index:2;display:grid;justify-items:center;gap:4px;width:230px;padding:18px 16px;border-radius:18px;background:radial-gradient(circle at 50% 30%,color-mix(in srgb,var(--bb-boss,#6fd3b0) 26%,transparent),rgba(8,24,19,.55) 70%);border:1px solid rgba(246,241,223,.16);text-align:center}',
    '.bb-hero-boss-ico{font-size:64px;line-height:1;filter:drop-shadow(0 8px 18px rgba(0,0,0,.45))}',
    '.bb-hero-boss b{font:600 14px/1.2 var(--display,inherit);color:#fff}',
    '.bb-hero-boss small{font:400 11.5px/1.3 var(--display,inherit);color:#cfe0d2}',
    '.bb-hero-boss-hp{margin-top:2px;font:600 11px var(--display,inherit);letter-spacing:.08em;padding:3px 9px;border-radius:999px;background:rgba(0,0,0,.28);color:#e9f5d8}',
    '.bb-hero p{margin:0 0 4px;font:500 12px var(--display,inherit);letter-spacing:.16em;color:#d9eca6}',
    '.bb-hero h1{margin:0 0 8px;font:300 clamp(30px,4vw,48px)/1.05 var(--display,inherit)}',
    '.bb-hero div.bb-lead{max-width:56ch;color:#dbe9dc;font:400 16px/1.5 var(--body,inherit)}',
    '.bb-cta{display:inline-flex;align-items:center;justify-content:center;gap:8px;margin-top:18px;padding:11px 20px;border:0;border-radius:12px;background:var(--lime,#e4eeb2);color:#132c27;font-weight:700;font-size:14px;box-shadow:0 8px 22px -12px rgba(0,0,0,.7)}',
    '.bb-cta:hover{background:#f2f7da}',
    '.bb-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(290px,1fr));gap:16px;margin-top:16px}',
    '.bb-panel{padding:18px 20px;border-radius:16px}',
    '.bb-head{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between;margin-bottom:12px}',
    '.bb-head h2{margin:0;font:500 19px var(--display,inherit);color:var(--ink,#132c27)}',
    '.bb-head span{font:500 12px var(--display,inherit);color:var(--ink-3,#6f877a)}',
    '.bb-picker,.bb-diff{display:grid;gap:8px}',
    '.bb-picker button{display:flex;align-items:center;gap:10px;width:100%;padding:9px 12px;text-align:left;border:1px solid var(--line,rgba(19,44,39,.13));border-radius:12px;background:#fff;color:var(--ink,#132c27)}',
    '.bb-picker button[aria-pressed=true],.bb-diff button[aria-pressed=true]{border-color:var(--accent,#2f6b4f);background:var(--good-tint,#e6f2dc)}',
    '.bb-picker strong{display:block;font-size:14px}',
    '.bb-picker small{display:block;font:500 11.5px var(--display,inherit);color:var(--ink-3,#6f877a)}',
    '.bb-picker .bb-pick-ico{font-size:24px;line-height:1}',
    '.bb-picker .bb-ico:last-child{margin-left:auto;color:var(--ink-3,#6f877a)}',
    '.bb-diff{grid-template-columns:repeat(auto-fit,minmax(120px,1fr))}',
    '.bb-diff button{display:grid;gap:4px;padding:10px;text-align:left;border:1px solid var(--line);border-radius:12px;background:#fff;color:var(--ink)}',
    '.bb-diff button i{display:block;width:100%;height:4px;border-radius:4px}',
    '.bb-diff strong{font-size:13.5px}.bb-diff small{font-size:11.5px;color:var(--ink-3,#6f877a)}',
    '.bb-hint{margin:10px 0;font:400 13px/1.5 var(--body,inherit);color:var(--ink-2,#3d5a4c)}',
    '.bb-sel-match{display:flex;justify-content:space-between;gap:10px;padding:9px 12px;border-radius:10px;background:var(--lime-2,#f2f7da);font-size:13px}',
    '.bb-lobby-actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}',
    '.bb-filters-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:14px}',
    '.bb-fieldset{border:0;margin:0;padding:0}',
    '.bb-fieldset legend,.bb-field>span{display:block;margin-bottom:7px;font:600 11px var(--display,inherit);letter-spacing:.1em;text-transform:uppercase;color:var(--ink-3,#6f877a)}',
    '.bb-filter-chips{display:flex;flex-wrap:wrap;gap:6px}',
    '.bb-filter-chip{height:30px;padding:0 11px;border-radius:999px;border:1px solid var(--line);background:#fff;color:var(--ink-2);font-size:12.5px;font-weight:600}',
    '.bb-filter-chip.is-on{background:var(--ink,#132c27);border-color:var(--ink,#132c27);color:#fff}',
    '.bb-field{display:block}',
    '.bb-select{width:100%;height:36px;padding:0 9px;border:1px solid var(--line);border-radius:10px;background:#fff;color:var(--ink);font-size:13.5px}',
    '.bb-filters-foot{display:grid;gap:6px;margin-top:14px;font:400 12.5px/1.5 var(--body,inherit);color:var(--ink-3,#6f877a)}',
    '.bb-warn{color:#9b2c23;font-weight:600}',
    '.bb-shop{padding:20px;border-radius:18px;background:var(--glass,rgba(255,255,255,.9));border:1px solid var(--line)}',
    '.bb-shop h2{display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin:0;font:500 22px var(--display,inherit)}',
    '.bb-shop h3{margin:16px 0 10px;font:600 11.5px var(--display,inherit);letter-spacing:.11em;text-transform:uppercase;color:var(--ink-3,#6f877a)}',
    '.bb-shop-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(175px,1fr));gap:12px}',
    '.bb-card{display:flex;flex-direction:column;justify-content:space-between;gap:10px;padding:14px;border:1px solid var(--line);border-radius:14px;background:#fff}',
    '.bb-card.is-owned{border-color:var(--good,#2f7d4f);background:var(--good-tint,#e6f2dc)}',
    '.bb-card b{display:block;font:600 14.5px var(--display,inherit)}',
    '.bb-card p{margin:5px 0 0;font:400 12.5px/1.45 var(--body,inherit);color:var(--ink-2,#3d5a4c)}',
    '.bb-card .bb-emoji{font-size:30px;line-height:1}',
    '.bb-card-foot{display:flex;align-items:center;justify-content:space-between;gap:8px;padding-top:9px;border-top:1px solid var(--line)}',
    '.bb-cost{font:600 12px var(--display,inherit);color:#9b2c23}',
    '.bb-shop-row{display:flex;flex-wrap:wrap;gap:14px;align-items:center;justify-content:space-between;padding:14px;margin-top:10px;border:1px solid var(--line);border-radius:14px;background:var(--lime-2,#f2f7da)}',
    '.bb-shop-row p{margin:4px 0 0;font:400 13px/1.5 var(--body,inherit);color:var(--ink-2,#3d5a4c)}',
    '.bb-match{max-width:1100px;margin:0 auto}',
    '.bb-matchbar{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;margin-bottom:12px}',
    '.bb-match-meta{margin:0;font:500 11.5px var(--display,inherit);letter-spacing:.1em;text-transform:uppercase;color:var(--ink-3,#6f877a)}',
    '.bb-matchbar h1{margin:2px 0 0;font:400 26px var(--display,inherit)}',
    '.bb-match-actions{display:flex;flex-wrap:wrap;gap:10px;align-items:center;font:500 13px var(--display,inherit)}',
    '.bb-hud{display:grid;gap:10px}',
    '.bb-enemy{position:relative;overflow:hidden;padding:16px 18px;border-radius:16px;color:#fff;background:linear-gradient(120deg,#0f172a,#291726)}',
    '.bb-enemy-top{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;margin-bottom:10px}',
    '.bb-enemy-id{display:flex;gap:10px;align-items:center}',
    '.bb-enemy-id>.bb-emoji{font-size:36px;line-height:1}',
    '.bb-enemy-name{font:700 18px var(--display,inherit);text-transform:uppercase;letter-spacing:.04em}',
    '.bb-enemy-sub{font:400 11px var(--mono,inherit);color:#a3a3a3}',
    '.bb-badge{display:inline-block;padding:2px 7px;border:1px solid currentColor;border-radius:999px;font:700 10px var(--mono,inherit)}',
    '.bb-badge.warn{color:#fbbf24;background:rgba(245,158,11,.12)}',
    '.bb-badge.bad{color:#fb7185;background:rgba(244,63,94,.14)}',
    '.bb-badge.good{color:#34d399;background:rgba(16,185,129,.12)}',
    '.bb-enemy-hp{text-align:right;font:700 22px var(--mono,inherit);color:#fb7185}',
    '.bb-enemy-hp small{font-size:11px;font-weight:400;color:#a3a3a3}',
    '.bb-track{position:relative;height:24px;overflow:hidden;border:1px solid #3f3f46;border-radius:999px;background:#0a0a0a}',
    '.bb-track-ghost,.bb-track-fill{position:absolute;top:2px;bottom:2px;left:2px;border-radius:999px;transition:width .45s ease}',
    '.bb-track-ghost{background:#f59e0b;opacity:.55}',
    '.bb-track-fill{background:linear-gradient(90deg,#0891b2,#38bdf8)}',
    '.bb-track-fill.enraged{background:linear-gradient(90deg,#d97706,#fbbf24)}',
    '.bb-track-fill.critical{background:linear-gradient(90deg,#e11d48,#fb7185)}',
    '.bb-enemy-foot{display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px;margin-top:8px;font:400 11px var(--mono,inherit);color:#a3a3a3}',
    '.bb-enemy-foot b{color:#fbbf24}',
    '.bb-player{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;padding:10px 14px;border:1px solid var(--line);border-radius:14px;background:var(--glass,rgba(255,255,255,.85))}',
    '.bb-player-id{display:flex;gap:9px;align-items:center;font-size:13px}',
    '.bb-player-id small{display:block;font-size:11.5px;color:var(--ink-3,#6f877a)}',
    '.bb-player-hp{width:130px;height:9px;overflow:hidden;border-radius:999px;background:rgba(19,44,39,.12)}',
    '.bb-player-hp i{display:block;height:100%;background:#2f7d4f;transition:width .3s}',
    '.bb-player-meta{display:flex;flex-wrap:wrap;gap:12px;align-items:center;font:500 12px var(--mono,inherit)}',
    '.bb-lives{color:#9b2c23}',
    '.bb-arena-wrap{position:relative;margin-top:12px;overflow:hidden;border:1px solid #3f3f46;border-radius:16px;background:#090f19}',
    '.bb-canvas{display:block;width:100%;height:auto;touch-action:none;outline:none}',
    /* The player is the student's Fresh avatar from the main site, a real DOM box sitting
       over the canvas (fresh-shop.js draws it in CSS, not pixels), moved every frame.
       Two classes: fresh-avatar.css sets .fa{position:relative} and is injected later. */
    /* The arena backdrop is the same near-black gradient on all six stages, so the player
       carries its own light: a white rim that follows the avatar's real silhouette (the
       canvas halo behind it is drawn by drawPlayerGlow). */
    '.bb-arena-wrap .bb-avatar{position:absolute;left:0;top:0;z-index:2;pointer-events:none;transform-origin:50% 50%;will-change:transform;background:none!important;border:0!important;border-radius:0!important;box-shadow:none!important;overflow:visible!important;filter:drop-shadow(0 0 5px rgba(255,255,255,.65)) drop-shadow(0 0 2px rgba(255,255,255,.45))}',
    '.bb-arena-wrap .bb-avatar[hidden]{display:none}',
    /* the boss stands on the right, so the player squares up to it instead of facing the camera */
    '.bb-arena-wrap .bb-avatar .fa-stage{transform:rotateX(-6deg) rotateY(46deg)}',
    /* the character stands on the arena floor: the canvas draws its ground shadow, so the
       avatar's own soft ellipse (which belongs to the shop tile) is switched off here */
    '.bb-arena-wrap .bb-avatar .fa-shadow{display:none}',
    /* ---- player limb animation (arms, legs, head, body, pet) ------------------------------
       Each limb hangs from a 0x0 joint group (fa-arm-l/r at the shoulder, fa-leg-l/r at the
       hip, fa-hg at the neck, fa-pet beside the feet), so a rotation turns it on the joint.
       Poses are declared flat so they survive prefers-reduced-motion; the looping motion is
       added again only when motion is welcome. */
    '.bb-arena-wrap .bb-avatar[data-anim="run"] .fa-leg-l{rotate:x 22deg}',
    '.bb-arena-wrap .bb-avatar[data-anim="run"] .fa-leg-r{rotate:x -22deg}',
    '.bb-arena-wrap .bb-avatar[data-anim="run"] .fa-arm-l{rotate:x -28deg}',
    '.bb-arena-wrap .bb-avatar[data-anim="run"] .fa-arm-r{rotate:x 28deg}',
    '.bb-arena-wrap .bb-avatar[data-anim="jump"] .fa-leg-l{rotate:x 36deg}',
    '.bb-arena-wrap .bb-avatar[data-anim="jump"] .fa-leg-r{rotate:x 24deg}',
    '.bb-arena-wrap .bb-avatar[data-anim="jump"] .fa-arm-l{rotate:z 134deg}',
    '.bb-arena-wrap .bb-avatar[data-anim="jump"] .fa-arm-r{rotate:z -134deg}',
    '.bb-arena-wrap .bb-avatar[data-anim="shoot"] .fa-arm-r{rotate:z -104deg}',
    '.bb-arena-wrap .bb-avatar[data-anim="shoot"] .fa-arm-l{rotate:x -16deg}',
    '.bb-arena-wrap .bb-avatar[data-anim="hit"] .fa-arm-l{rotate:z 56deg}',
    '.bb-arena-wrap .bb-avatar[data-anim="hit"] .fa-arm-r{rotate:z -56deg}',
    '.bb-arena-wrap .bb-avatar[data-anim="hit"] .fa-hg{rotate:x -15deg}',
    '.bb-arena-wrap .bb-avatar[data-anim="win"] .fa-arm-l{rotate:z 148deg}',
    '.bb-arena-wrap .bb-avatar[data-anim="win"] .fa-arm-r{rotate:z -148deg}',
    '.bb-arena-wrap .bb-avatar[data-anim="lose"] .fa-rig{rotate:z 12deg}',
    '.bb-arena-wrap .bb-avatar[data-anim="lose"] .fa-hg{rotate:x 22deg}',
    '.bb-arena-wrap .bb-avatar[data-anim="lose"] .fa-arm-l{rotate:z 7deg}',
    '.bb-arena-wrap .bb-avatar[data-anim="lose"] .fa-arm-r{rotate:z -7deg}',
    '.bb-arena-wrap .bb-avatar[data-anim="lose"] .fa-leg-l{rotate:x -8deg}',
    '.bb-arena-wrap .bb-avatar[data-anim="lose"] .fa-leg-r{rotate:x 8deg}',
    '@media (prefers-reduced-motion: no-preference){' +
      '.bb-arena-wrap .bb-avatar .fa-eye{animation:bb-fa-blink 4.8s infinite}' +
      '.bb-arena-wrap .bb-avatar .fa-eye-r{animation-delay:.12s}' +
      '.bb-arena-wrap .bb-avatar[data-anim="idle"] .fa-stage{animation:bb-fa-idle 3.2s ease-in-out infinite}' +
      '.bb-arena-wrap .bb-avatar[data-anim="idle"] .fa-body{animation:bb-fa-breathe 3.2s ease-in-out infinite}' +
      '.bb-arena-wrap .bb-avatar[data-anim="idle"] .fa-arm-l{animation:bb-fa-sway 3.4s ease-in-out infinite}' +
      '.bb-arena-wrap .bb-avatar[data-anim="idle"] .fa-arm-r{animation:bb-fa-sway 3.4s ease-in-out infinite reverse}' +
      '.bb-arena-wrap .bb-avatar[data-anim="idle"] .fa-hg{animation:bb-fa-nod 4.6s ease-in-out infinite}' +
      '.bb-arena-wrap .bb-avatar[data-anim="idle"] .fa-pet{animation:bb-fa-pet 2.6s ease-in-out infinite}' +
      '.bb-arena-wrap .bb-avatar[data-anim="run"] .fa-stage{animation:bb-fa-runbob .52s ease-in-out infinite}' +
      '.bb-arena-wrap .bb-avatar[data-anim="run"] .fa-leg-l{animation:bb-fa-leg .52s ease-in-out infinite}' +
      '.bb-arena-wrap .bb-avatar[data-anim="run"] .fa-leg-r{animation:bb-fa-leg .52s ease-in-out infinite reverse}' +
      '.bb-arena-wrap .bb-avatar[data-anim="run"] .fa-arm-l{animation:bb-fa-armswing .52s ease-in-out infinite reverse}' +
      '.bb-arena-wrap .bb-avatar[data-anim="run"] .fa-arm-r{animation:bb-fa-armswing .52s ease-in-out infinite}' +
      '.bb-arena-wrap .bb-avatar[data-anim="run"] .fa-pet{animation:bb-fa-pet .52s ease-in-out infinite}' +
      '.bb-arena-wrap .bb-avatar[data-anim="jump"] .fa-stage{animation:bb-fa-tuck .55s ease-out}' +
      '.bb-arena-wrap .bb-avatar[data-anim="shoot"] .fa-arm-r{animation:bb-fa-recoil .3s ease-out}' +
      '.bb-arena-wrap .bb-avatar[data-anim="shoot"] .fa-stage{animation:bb-fa-kick .3s ease-out}' +
      '.bb-arena-wrap .bb-avatar[data-anim="hit"] .fa-stage{animation:bb-fa-flinch .45s ease-out}' +
      '.bb-arena-wrap .bb-avatar[data-anim="hit"] .fa-rig{animation:bb-fa-reel .45s ease-out}' +
      '.bb-arena-wrap .bb-avatar[data-anim="win"] .fa-stage{animation:bb-fa-hop 1.1s ease-in-out infinite}' +
      '.bb-arena-wrap .bb-avatar[data-anim="win"] .fa-arm-l{animation:bb-fa-cheer-l .9s ease-in-out infinite}' +
      '.bb-arena-wrap .bb-avatar[data-anim="win"] .fa-arm-r{animation:bb-fa-cheer-r .9s ease-in-out infinite}' +
      '.bb-arena-wrap .bb-avatar[data-anim="win"] .fa-pet{animation:bb-fa-pet .7s ease-in-out infinite}' +
      '.bb-arena-wrap .bb-avatar[data-anim="lose"] .fa-stage{animation:bb-fa-slump 1s ease-out both}' +
    '}',
    '@keyframes bb-fa-idle{0%,100%{translate:0 0}50%{translate:0 calc(var(--u) * -.55)}}',
    '@keyframes bb-fa-breathe{0%,100%{scale:1 1 1}50%{scale:1.02 1.04 1}}',
    '@keyframes bb-fa-sway{0%,100%{rotate:x -7deg}50%{rotate:x 9deg}}',
    '@keyframes bb-fa-nod{0%,100%{rotate:z -3deg}50%{rotate:z 3deg}}',
    '@keyframes bb-fa-pet{0%,60%,100%{transform:translateY(0)}75%{transform:translateY(calc(var(--u) * -1.2))}}',
    '@keyframes bb-fa-blink{0%,92%,100%{scale:1 1}95%{scale:1 .1}}',
    '@keyframes bb-fa-runbob{0%,100%{translate:0 0}50%{translate:0 calc(var(--u) * -.75)}}',
    '@keyframes bb-fa-leg{0%,100%{rotate:x 24deg}50%{rotate:x -24deg}}',
    '@keyframes bb-fa-armswing{0%,100%{rotate:x -30deg}50%{rotate:x 30deg}}',
    '@keyframes bb-fa-tuck{0%{translate:0 0}45%{translate:0 calc(var(--u) * -.9)}100%{translate:0 0}}',
    '@keyframes bb-fa-recoil{0%{rotate:z -104deg}30%{rotate:z -130deg}100%{rotate:z -104deg}}',
    '@keyframes bb-fa-kick{0%,100%{translate:0 0}40%{translate:calc(var(--u) * -.55) 0}}',
    '@keyframes bb-fa-flinch{0%,100%{translate:0 0}25%{translate:calc(var(--u) * -1.3) calc(var(--u) * .3)}60%{translate:calc(var(--u) * .5) 0}}',
    '@keyframes bb-fa-reel{0%,100%{rotate:z 0deg}30%{rotate:z -9deg}}',
    '@keyframes bb-fa-hop{0%,100%{translate:0 0}50%{translate:0 calc(var(--u) * -1.7)}}',
    '@keyframes bb-fa-cheer-l{0%,100%{rotate:z 148deg}50%{rotate:z 116deg}}',
    '@keyframes bb-fa-cheer-r{0%,100%{rotate:z -148deg}50%{rotate:z -116deg}}',
    '@keyframes bb-fa-slump{0%{translate:0 0}100%{translate:0 calc(var(--u) * 1.4)}}',
    /* the info bar shows the student's own face instead of the old scholar emoji */
    '.bb-face-slot{display:inline-flex;align-items:center;justify-content:center;flex:none;width:26px;height:26px;overflow:hidden;border-radius:50%;background:rgba(19,44,39,.08)}',
    '.bb-face-slot .fa{--fa-size:42px;transform:translateY(-8px)}',
    '.bb-face-slot .fa-stage{transform:rotateX(-6deg) rotateY(0deg)!important}',
    /* shown only when the avatar cannot paint, so the row never looks broken */
    '.bb-face-empty{display:block;margin:2px auto 0}',
    '.bb-arena-wrap.bb-paused .bb-avatar *{animation-play-state:paused!important}',
    '.bb-canvas:focus-visible{outline:2px solid #38bdf8;outline-offset:-3px}',
    '.bb-floats{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:20;overflow:hidden}',
    '.bb-float{position:absolute;font:800 14px var(--display,inherit);text-shadow:0 2px 4px #000}',
    '.bb-jetstat{position:absolute;top:10px;left:10px;z-index:10;pointer-events:none}',
    /* On a phone the jetpack chip is 87% of the arena width and sits exactly over the player's
       head: at 390px the avatar box is 38..122px and the chip covered all of it, so a jump put
       the character behind the status text. Keep it in the top-right corner instead. */
    '@media (max-width:620px){.bb-arena-wrap .bb-jetstat{left:auto;right:8px;max-width:58%;font-size:11px;line-height:1.3}}',
    '.bb-jetstat span{display:inline-block;padding:4px 10px;border:1px solid #155e75;border-radius:999px;background:rgba(8,47,73,.7);color:#a5f3fc;font:700 11px var(--mono,inherit)}',
    '.bb-overlay{position:absolute;inset:0;z-index:30;display:flex;align-items:center;justify-content:center;padding:16px;text-align:center;color:#fff;background:rgba(0,0,0,.86)}',
    '.bb-overlay[hidden],.bb-arena-wrap[hidden]{display:none}',
    '.bb-overlay h2{margin:6px 0;font:800 24px var(--display,inherit)}',
    '.bb-overlay p{max-width:46ch;margin:6px auto;font:400 13px/1.5 var(--body,inherit);color:#d4d4d4}',
    '.bb-overlay-actions{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:center;margin-top:14px}',
    '.bb-overlay .bb-btn{background:#292929;color:#f5f5f5;border-color:#525252}',
    '.bb-overlay .bb-btn.main{background:#e4eeb2;color:#132c27;border-color:#e4eeb2}',
    '.bb-overlay .bb-btn.revive{background:#10b981;color:#fff;border-color:#34d399}',
    '.bb-reward{display:inline-flex;gap:8px;padding:6px 12px;border:1px solid rgba(52,211,153,.5);border-radius:999px;background:rgba(16,185,129,.16);color:#6ee7b7;font:600 12px var(--mono,inherit)}',
    '.bb-question{position:relative;z-index:5;margin-top:12px;padding:18px 20px;border:2px solid #e11d48;border-radius:18px;color:#fff;background:linear-gradient(135deg,#171717,#0a0a0a)}',
    '.bb-question.revive{border-color:#10b981}',
    '.bb-q-head{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;padding-bottom:10px;border-bottom:1px solid #404040}',
    '.bb-q-kind{font:700 10px var(--mono,inherit);letter-spacing:.12em;text-transform:uppercase;color:#fb7185}',
    '.bb-question.revive .bb-q-kind{color:#6ee7b7}',
    '.bb-q-help{font-size:12px;color:#d4d4d4}',
    '.bb-q-time{padding:6px 10px;border:1px solid #525252;border-radius:10px;background:#262626;font:800 14px var(--mono,inherit)}',
    '.bb-q-time.low{border-color:#e11d48;color:#fb7185}',
    '.bb-q-body{padding:14px 0}',
    '.bb-q-meta{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px;font:400 11px var(--mono,inherit);color:#7dd3fc}',
    '.bb-q-meta em{font-style:normal;padding:2px 7px;border:1px solid #075985;border-radius:999px;background:#0c4a6e;color:#bae6fd}',
    '.bb-q-title{margin:0;font:600 clamp(17px,2vw,22px)/1.4 var(--display,inherit)}',
    '.bb-revive-pips{display:flex;gap:4px;margin-top:12px}',
    '.bb-revive-pips i{height:5px;flex:1;border-radius:999px;background:#404040}',
    '.bb-revive-pips i.on{background:#34d399}',
    '.bb-opts{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:10px}',
    '.bb-opt{display:flex;gap:9px;padding:12px 14px;text-align:left;border:1px solid #404040;border-radius:12px;background:#262626;color:#e5e5e5;font-size:13.5px}',
    '.bb-opt:hover:not(:disabled){background:#333}',
    '.bb-opt .bb-letter{color:#7dd3fc;font:700 13px var(--mono,inherit)}',
    '.bb-opt.right{border-color:#34d399;background:#065f46;color:#fff;font-weight:700}',
    '.bb-opt.dim{opacity:.55;background:#171717}',
    '.bb-feedback{margin-top:14px;padding:12px 14px;border:1px solid #e11d48;border-radius:12px;background:rgba(76,5,25,.6);font-size:13px}',
    '.bb-feedback.ok{border-color:#10b981;background:rgba(6,78,59,.6)}',
    '.bb-feedback b{display:block;margin-bottom:3px}',
    '.bb-feedback-foot{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;margin-top:10px}',
    '.bb-flag{height:auto;padding:5px 10px;border:1px solid transparent;border-radius:8px;background:transparent;color:#a3a3a3;font-size:11.5px;font-weight:600}',
    '.bb-flag:hover{border-color:#525252;background:#262626;color:#fff}',
    '.bb-flag.done{color:#6ee7b7}',
    '.bb-flag-dialog{position:fixed;inset:0;z-index:80;display:flex;align-items:center;justify-content:center;padding:16px}',
    '.bb-flag-backdrop{position:absolute;inset:0;border:0;background:rgba(0,0,0,.6)}',
    '.bb-flag-card{position:relative;width:min(100%,460px);max-height:90vh;overflow:auto;padding:18px;border:1px solid var(--line);border-radius:16px;background:#fff;color:var(--ink)}',
    '.bb-flag-card h3{margin:0 0 4px;font:600 17px var(--display,inherit)}',
    '.bb-flag-card p{font-size:12.5px;color:var(--ink-2,#3d5a4c)}',
    '.bb-flag-card textarea{width:100%;min-height:66px;padding:9px;border:1px solid var(--line);border-radius:10px;font-size:12.5px;resize:vertical}',
    '.bb-flag-reasons,.bb-flag-conf{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}',
    '.bb-flag-reasons label,.bb-flag-conf button{padding:6px 9px;border:1px solid var(--line);border-radius:8px;background:#fff;font-size:11.5px;font-weight:600}',
    '.bb-flag-reasons label.is-on,.bb-flag-conf button.is-on{background:var(--ink,#132c27);color:#fff;border-color:var(--ink,#132c27)}',
    '.bb-flag-foot{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between;margin-top:12px;padding-top:10px;border-top:1px solid var(--line)}',
    '.bb-controls{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px;margin-top:12px}',
    '.bb-controls button{display:flex;align-items:center;justify-content:center;gap:6px;min-height:42px;padding:8px;border:1px solid var(--line);border-radius:12px;background:var(--ink,#132c27);color:#fff;font-size:12.5px;font-weight:700}',
    '.bb-controls button.kbd-shoot{background:#0284c7;border-color:#0284c7}',
    '.bb-controls button.kbd-jet{background:linear-gradient(90deg,#0891b2,#1d4ed8);border-color:#0e7490}',
    '.bb-controls button.kbd-refill{background:#b45309;border-color:#b45309}',
    '.bb-controls kbd{padding:1px 5px;border:1px solid rgba(255,255,255,.5);border-radius:5px;font:600 10px var(--mono,inherit)}',
    '.bb-review{max-width:1000px;margin:0 auto}',
    '.bb-review-hero{padding:22px 24px;border-radius:18px;color:#fff;background:linear-gradient(120deg,#132c27,#2b5c46)}',
    '.bb-review-hero h1{margin:4px 0;font:300 32px var(--display,inherit)}',
    '.bb-review-hero h1 span{color:var(--lime,#e4eeb2)}',
    '.bb-review-hero p{max-width:62ch;font:400 14.5px/1.5 var(--body,inherit);color:#dbe9dc}',
    '.bb-note{margin-top:12px;padding:12px 14px;border:1px solid var(--line);border-radius:12px;background:var(--lime-2,#f2f7da);font-size:13px;color:var(--ink-2,#3d5a4c)}',
    '.bb-modebar{display:flex;flex-wrap:wrap;gap:8px;margin-top:16px}',
    '.bb-modebar button.is-on{background:var(--ink,#132c27);color:#fff;border-color:var(--ink,#132c27)}',
    '.bb-review-list{display:grid;gap:12px;margin-top:14px}',
    '.bb-review-item{padding:15px 17px;border:1px solid var(--line);border-radius:14px;background:var(--glass,rgba(255,255,255,.85))}',
    '.bb-review-item h3{margin:8px 0;font:500 17px/1.4 var(--display,inherit)}',
    '.bb-review-meta{display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px;font:500 11px var(--mono,inherit);color:var(--ink-3,#6f877a)}',
    '.bb-rev-opts{display:grid;gap:6px;margin-top:10px}',
    '.bb-rev-opt{display:flex;gap:9px;align-items:flex-start;padding:9px 11px;text-align:left;border:1px solid var(--line);border-radius:10px;background:#fff;font-size:13px}',
    '.bb-rev-opt.right{border-color:var(--good,#2f7d4f);background:var(--good-tint,#e6f2dc)}',
    '.bb-rev-opt.wrong{border-color:#b91c1c;background:#fef2f2}',
    '.bb-rev-opt i{flex:none;display:grid;place-items:center;width:24px;height:24px;border:1px solid var(--line);border-radius:7px;background:var(--lime-2,#f2f7da);font:700 11px var(--mono,inherit);font-style:normal}',
    '.bb-mark{margin-top:10px;font-size:12.5px;color:#2f6b4f}',
    '.bb-review-actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px;padding-top:10px;border-top:1px solid var(--line)}',
    '.bb-notice{margin-top:10px;padding:10px 12px;border:1px solid var(--good,#2f7d4f);border-radius:10px;background:var(--good-tint,#e6f2dc);font-size:13px;font-weight:600}',
    '.bb-confetti{position:absolute;inset:0;z-index:40;pointer-events:none;overflow:hidden}',
    '.bb-confetti i{position:absolute;top:-12px;width:7px;height:11px;border-radius:2px;animation:bbFall 1.5s ease-in forwards}',
    '@keyframes bbPulse{50%{opacity:.45}}',
    '@keyframes bbFall{to{transform:translate(var(--dx,0),320px) rotate(var(--r,360deg));opacity:0}}',
    /* Reduced motion: no flashing, pulsing or parallax; the game loop still runs. */
    '.bb-root.bb-reduce *,.bb-root.bb-reduce *:before,.bb-root.bb-reduce *:after{animation:none!important;transition:none!important;scroll-behavior:auto!important}',
    '@media (prefers-reduced-motion:reduce){.bb-root *,.bb-root *:before,.bb-root *:after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}',
    '@media (max-width:620px){.bb-hero{padding:22px}.bb-hero-boss{display:none}.bb-panel{padding:15px}.bb-opts{grid-template-columns:1fr}.bb-controls{grid-template-columns:repeat(2,1fr)}.bb-enemy-hp{text-align:left}}'
  ].join('\n');

  var styleAdded = false;
  function ensureStyle() {
    if (styleAdded) return;
    styleAdded = true;
    try {
      if (document.getElementById('bb-canvas-style')) return;
      var style = document.createElement('style');
      style.id = 'bb-canvas-style';
      style.type = 'text/css';
      style.appendChild(document.createTextNode(CSS));
      (document.head || document.documentElement).appendChild(style);
    } catch (e) { /* styles are optional: the module still works unstyled */ }
  }

  /* ------------------------------------------------------------------ */
  /* Persistence: filters, spaced repetition, review + wrong banks        */
  /* ------------------------------------------------------------------ */

  function readMap(key) {
    var raw = storeGet(key, {});
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
    return raw;
  }
  function writeMap(key, map) { storeSet(key, map); }

  function flagNotes() {
    var raw = storeGet(FLAG_KEY, []);
    return Object.prototype.toString.call(raw) === '[object Array]' ? raw : [];
  }
  function isQuestionFlagged(questionId) {
    var notes = flagNotes();
    for (var i = 0; i < notes.length; i++) {
      if (notes[i] && notes[i].questionId === questionId) return true;
    }
    return false;
  }
  function saveLocalQuestionFlag(entry) {
    var notes = flagNotes(), i, kept = [];
    for (i = 0; i < notes.length && kept.length < FLAG_MAX_TRACKED - 1; i++) {
      if (notes[i] && notes[i].questionId !== entry.questionId) kept.push(notes[i]);
    }
    storeSet(FLAG_KEY, [{
      questionId: entry.questionId, reason: entry.reason, confidence: entry.confidence,
      note: entry.note, timestamp: new Date().toISOString()
    }].concat(kept).slice(0, FLAG_MAX_TRACKED));
  }

  function loadFilter() {
    var raw = storeGet(FILTER_KEY, {});
    var units = raw && Array.isArray(raw.units) ? raw.units : [];
    var focus = raw && raw.focus ? raw.focus : 'all';
    var known = false, i;
    for (i = 0; i < FOCUS_OPTIONS.length; i++) if (FOCUS_OPTIONS[i].id === focus) known = true;
    return {
      units: units,
      subsection: raw && typeof raw.subsection === 'string' ? raw.subsection : 'all',
      focus: known ? focus : 'all'
    };
  }
  function saveFilter(filter) { storeSet(FILTER_KEY, filter); }

  function loadBossWrong() { return readMap(BOSS_WRONG_KEY); }
  function recordBossMiss(item, difficulty) {
    var map = loadBossWrong(), old = map[item.id] || {};
    map[item.id] = {
      id: item.id, unit: item.section, chapter: item.chapter, difficulty: difficulty,
      question: item.question, correctAnswer: item.correctAnswer,
      missCount: toInt(old.missCount, 0) + 1, lastMissedAt: now()
    };
    writeMap(BOSS_WRONG_KEY, map);
  }
  function recordBossHit(id) {
    var map = loadBossWrong(), entry = map[id];
    if (!entry) return;
    if (toInt(entry.missCount, 0) <= 1) delete map[id];
    else entry.missCount = toInt(entry.missCount, 0) - 1;
    writeMap(BOSS_WRONG_KEY, map);
  }

  function readWrong() {
    var raw = storeGet(WRONG_KEY, {}), map = {}, id;
    if (Array.isArray(raw)) {
      for (var i = 0; i < raw.length; i++) {
        if (typeof raw[i] === 'string') map[raw[i]] = { id: raw[i], correctDates: [], missedAt: now() };
      }
      writeWrong(map);
      return map;
    }
    if (raw && typeof raw === 'object') {
      for (id in raw) {
        if (!has(raw, id)) continue;
        var v = raw[id] || {};
        var e = {
          id: id,
          correctDates: Array.isArray(v.correctDates) ? v.correctDates : [],
          missedAt: typeof v.missedAt === 'number' ? v.missedAt : now()
        };
        if (v.source) e.source = v.source;
        if (v.sources && typeof v.sources === 'object') e.sources = v.sources;
        map[id] = e;
      }
    }
    return map;
  }
  function writeWrong(map) { writeMap(WRONG_KEY, map); }
  function resetWrongProgress(id) {
    var map = readWrong(), old = map[id];
    if (!old) return;
    var e = { id: id, correctDates: [], missedAt: now() };
    if (old.source) e.source = old.source;
    if (old.sources) e.sources = old.sources;
    map[id] = e;
    writeWrong(map);
  }
  function recordWrongCorrect(id) {
    var map = readWrong(), entry = map[id];
    if (!entry) return;
    var dates = entry.correctDates.slice(), today = localDayKey();
    if (dates.indexOf(today) === -1) dates.push(today);
    if (dates.length >= MASTERY_DAYS) delete map[id];
    else entry.correctDates = dates;
    writeWrong(map);
  }
  function moveToWrong(id) {
    var review = readMap(REVIEW_KEY);
    if (!review[id]) return false;
    var wrong = readWrong();
    wrong[id] = { id: id, correctDates: [], missedAt: now() };
    writeWrong(wrong);
    delete review[id];
    writeMap(REVIEW_KEY, review);
    return true;
  }
  /* Same counter the old app and live practice tools use for answered MCQs. */
  function bumpCompleted() { storeSet('mcq_completed', toInt(storeGet('mcq_completed', 0), 0) + 1); }
  /* Correct-answer counterpart, written through the same ecbiz_ store helpers. */
  function bumpCorrect() { storeSet('mcq_correct', toInt(storeGet('mcq_correct', 0), 0) + 1); }
  /* Accuracy pair (ecbiz_mcq_acc_answered / ecbiz_mcq_acc_correct), the only
     source of the percentage the progress page shows. Both keys move from this
     one helper, once per countable answer, so they can never drift apart. */
  function bumpAccuracy(ok) {
    storeSet('mcq_acc_answered', toInt(storeGet('mcq_acc_answered', 0), 0) + 1);
    if (ok) storeSet('mcq_acc_correct', toInt(storeGet('mcq_acc_correct', 0), 0) + 1);
  }
  function readReview() { return readMap(REVIEW_KEY); }
  function recordReviewMiss(entry) {
    var map = readReview(), old = map[entry.id] || {};
    map[entry.id] = {
      id: entry.id, question: entry.question, options: entry.options,
      correctIndex: entry.correctIndex, chapter: entry.chapter, unit: entry.unit,
      explanation: entry.explanation, reason: entry.reason || '',
      optionKeys: entry.optionKeys || [], reasons: entry.reasons || [],
      correctReason: entry.correctReason || '',
      difficulty: entry.difficulty, missedAt: now(),
      missCount: toInt(old.missCount, 0) + 1
    };
    writeMap(REVIEW_KEY, map);
  }
  function bumpReviewMiss(id) {
    var map = readReview();
    if (!map[id]) return;
    map[id].missCount = toInt(map[id].missCount, 0) + 1;
    map[id].missedAt = now();
    writeMap(REVIEW_KEY, map);
  }
  function removeReview(id) {
    var map = readReview();
    delete map[id];
    writeMap(REVIEW_KEY, map);
  }
  function reviewList() {
    var map = readReview(), out = [], id;
    for (id in map) if (has(map, id)) out.push(map[id]);
    out.sort(function (a, b) { return toInt(b.missedAt, 0) - toInt(a.missedAt, 0); });
    return out;
  }

  /* ------------------------------------------------------------------ */
  /* Question bank from LearnData / data/*.json + classification          */
  /* ------------------------------------------------------------------ */

  var bankPromise = null;
  function loadBank(force) {
    if (force) bankPromise = null;
    if (!bankPromise) {
      var names = ['mcq-section1', 'mcq-section2', 'mcq-section3',
                   'mcq-section4', 'mcq-section5', 'mcq-section6'], loads = [], i;
      for (i = 0; i < names.length; i++) loads.push(load(names[i]));
      bankPromise = Promise.all(loads).then(function (parts) {
        var out = [], j, k, item;
        for (j = 0; j < parts.length; j++) {
          var part = parts[j] || [];
          for (k = 0; k < part.length; k++) {
            item = part[k];
            /* Tolerate banks that only carry correctOption but not the cached
             * correctAnswer string used by the arena. */
            if (item && item.correctAnswer == null && item.options && item.correctOption) {
              item.correctAnswer = item.options[item.correctOption];
            }
            if (!item || !item.question) continue;
            /* Every boss card must show the question's own four options. A bank
             * entry that cannot supply them is dropped here, once, rather than
             * borrowing text from another question at pick time. */
            if (!ownOptions(item)) {
              if (typeof console !== 'undefined' && console.warn) {
                console.warn('Boss bank: skipping ' + (item.id || '?') + ' — needs four usable options');
              }
              continue;
            }
            out.push(item);
          }
        }
        return out;
      });
    }
    return bankPromise;
  }

  function chapterCode(item) {
    var parts = String(item.chapter || '').split(' ');
    return parts.length ? parts[0] : '';
  }
  function matchesFocus(item, focus) {
    var q = String(item.question || '').toLowerCase();
    if (focus === 'definitions') return RECALL_RE.test(q);
    if (focus === 'calculations') return CALC_RE.test(q);
    if (focus === 'application') return APPLY_RE.test(q) || /\b(explain|analyse|analyze)\b/.test(q);
    return true;
  }
  function questionLevel(item) {
    var q = String(item.question || '').toLowerCase(), score = 0;
    if (CALC_RE.test(q)) score += 2;
    if (APPLY_RE.test(q)) score += 2;
    else if (/\b(explain|why|how)\b/.test(q)) score += 1;
    if (RECALL_RE.test(q)) score -= 1;
    return score <= 0 ? 1 : score === 1 ? 2 : 3;
  }
  function buildPool(st) {
    var filter = st.filter, items = st.bank || [], units = null, i;
    if (filter.units.length) {
      units = {};
      for (i = 0; i < filter.units.length; i++) units[filter.units[i]] = true;
    }
    var subsection = filter.subsection === 'all' ? null : filter.subsection;
    var focus = filter.focus === 'all' ? null : filter.focus;
    function pass(item) {
      if (units && !units[item.section]) return false;
      if (subsection && String(item.chapter || '').indexOf(subsection) !== 0) return false;
      if (filter.focus === 'missed') return true;
      if (focus && !matchesFocus(item, focus)) return false;
      return true;
    }
    var pool = [], out;
    for (i = 0; i < items.length; i++) if (pass(items[i])) pool.push(items[i]);
    var widened = false;
    if (!pool.length && (subsection || focus)) {
      widened = true;
      pool = [];
      for (i = 0; i < items.length; i++) {
        var it = items[i];
        if (units && !units[it.section]) continue;
        if (focus && !matchesFocus(it, focus)) continue;
        pool.push(it);
      }
      if (!pool.length) {
        for (i = 0; i < items.length; i++) if (!units || units[items[i].section]) pool.push(items[i]);
      }
    }
    return { items: pool, widened: widened };
  }
  function subsectionsFor(st) {
    var pool = buildPool({ filter: { units: st.filter.units, subsection: 'all', focus: 'all' }, bank: st.bank }).items;
    var tally = {}, order = [], i, code;
    for (i = 0; i < pool.length; i++) {
      code = chapterCode(pool[i]);
      if (!tally[code]) { tally[code] = { code: code, chapter: pool[i].chapter, count: 0 }; order.push(code); }
      tally[code].count++;
    }
    order.sort(function (a, b) {
      var na = toInt(a.split('.')[0], 0), nb = toInt(b.split('.')[0], 0);
      if (na !== nb) return na - nb;
      return a < b ? -1 : a > b ? 1 : 0;
    });
    var out = [];
    for (i = 0; i < order.length; i++) out.push(tally[order[i]]);
    return out;
  }
  /* The question's own four options, keyed as in the bank. Returns null when
   * the entry cannot supply four non-empty options and a matching correct
   * option, so the caller never has to invent one. */
  function ownOptions(item) {
    var src = (item && item.options) || {};
    var keys = Object.keys(src).filter(function (k) { return String(src[k] || '').trim(); });
    if (keys.length !== 4) return null;
    if (!item || keys.indexOf(item.correctOption) === -1) return null;
    var texts = [], i;
    for (i = 0; i < keys.length; i++) texts.push(src[keys[i]]);
    return { keys: keys, texts: texts };
  }
  function pickQuestion(st, difficulty) {
    var filter = st.filter, wrong = loadBossWrong();
    var pool = buildPool(st).items;
    if (filter.focus === 'missed') {
      var missed = [];
      for (var m = 0; m < pool.length; m++) if (wrong[pool[m].id]) missed.push(pool[m]);
      if (missed.length) pool = missed;
    }
    if (!pool.length) pool = st.bank || [];
    if (!pool.length) return null;
    var recent = st.recent || [], usable = [], i;
    for (i = 0; i < pool.length; i++) if (recent.indexOf(pool[i].id) === -1) usable.push(pool[i]);
    if (!usable.length) usable = pool;

    var stage = st.game ? st.game.stage : toInt(storeGet('boss_stage', 1), 1);
    var rage = st.game ? st.game.rage : 0;
    var prefer = Math.min(3, Math.max(1, Math.floor((stage - 1) / 2) + 1 + (rage >= 6 ? 1 : 0)));
    function weight(item) {
      var entry = wrong[item.id];
      var missBoost = entry ? Math.pow(toInt(entry.missCount, 0) + 1, 1.6) : 1;
      var lvl = questionLevel(item);
      var lvlWeight = lvl === prefer ? 3 : Math.abs(lvl - prefer) === 1 ? 1.5 : 0.7;
      return missBoost * lvlWeight;
    }
    var total = 0;
    for (i = 0; i < usable.length; i++) total += weight(usable[i]);
    var target;
    if (total <= 0) target = usable[Math.floor(Math.random() * usable.length)];
    else {
      var r = Math.random() * total;
      target = usable[usable.length - 1];
      for (i = 0; i < usable.length; i++) {
        r -= weight(usable[i]);
        if (r <= 0) { target = usable[i]; break; }
      }
    }
    if (!target) return null;

    var own = ownOptions(target);
    if (!own) {
      /* Defensive only: loadBank() already removed such entries. */
      if (typeof console !== 'undefined' && console.warn) {
        console.warn('Boss battle: refusing question without four options — ' + (target.id || '?'));
      }
      return null;
    }
    st.recent = (recent.concat([target.id])).slice(-6);
    var exp = target.explanation || {};
    var distractorReasons = exp.distractor_reasons || {};
    var order = [], idx, slot, key;
    for (idx = 0; idx < own.keys.length; idx++) order.push(idx);
    order = shuffle(order);
    var options = [], optionKeys = [], reasons = [], correctIndex = -1;
    for (slot = 0; slot < order.length; slot++) {
      idx = order[slot];
      key = own.keys[idx];
      options.push(own.texts[idx]);
      optionKeys.push(key);
      if (key === target.correctOption) {
        correctIndex = slot;
        reasons.push(exp.correct_reason || '');
      } else {
        reasons.push(distractorReasons[key] || '');
      }
    }
    if (correctIndex < 0) return null;
    return {
      id: target.id,
      questionNumber: target.questionNumber || target.id,
      chapter: target.chapter || '',
      question: target.question || '',
      options: options,
      correctIndex: correctIndex,
      explanation: 'Cambridge Mark Scheme: "' + target.correctAnswer + '"',
      reason: exp.correct_reason || '',
      optionKeys: optionKeys,
      reasons: reasons,
      unit: target.section || '',
      difficulty: difficulty,
      item: target
    };
  }

  /* ------------------------------------------------------------------ */
  /* Artwork, view/screen plumbing                                        */
  /* ------------------------------------------------------------------ */

  var activeCleanup = null;
  var currentReduce = false; // mirrors the mounted instance for canvas sprite helpers
  var art = { kraken: null, desk: null, session: null }, artRequested = false;
  function getArt() {
    if (!artRequested) {
      artRequested = true;
      if (typeof Image !== 'undefined') {
        art.kraken = new Image(); art.kraken.src = ART.kraken;
        art.desk = new Image(); art.desk.src = ART.desk;
        art.session = new Image(); art.session.src = ART.session;
      }
    }
    return art;
  }
  function hasImage(img) { return !!(img && img.complete && img.naturalWidth > 0); }

  /* mount() is the live API; render() is a LearnTools-style alias. */
  function mount(host, opts) {
    if (activeCleanup) { activeCleanup(); activeCleanup = null; }
    ensureStyle();
    if (!host) return null;

    var root = document.createElement('div');
    root.className = 'bb-root';
    if (reduceMotion()) root.classList.add('bb-reduce');
    host.innerHTML = '';
    host.appendChild(root);

    var filter = loadFilter();
    if (opts && opts.section) {
      var code = String(opts.section);
      var valid = false, i;
      for (i = 0; i < UNIT_OPTIONS.length; i++) if (UNIT_OPTIONS[i].code === code) valid = true;
      if (valid) { filter.units = [code]; filter.subsection = 'all'; }
    }

    var st = {
      root: root, screen: '', content: null, bank: [], recent: [], bankError: '',
      filter: filter,
      difficulty: storeGet('boss_difficulty', 'foundation'),
      stage: clamp(toInt(storeGet('boss_stage', 1), 1), 1, 999),
      sound: storeGet('boss_sound', true) !== false,
      reduce: reduceMotion(),
      motionCleanup: null,
      game: null, raf: 0, lastTs: 0, qInterval: null,
      controlsCleanup: null, destroyed: false, floatTimers: [],
      flag: { open: false, questionId: '', reason: FLAG_REASONS[0],
              confidence: FLAG_CONFIDENCES[0], note: '', state: 'idle' },
      review: { mode: 'list', ids: [], index: 0, selected: null, feedback: null, notice: '' }
    };
    if (!findById(DIFFICULTIES, st.difficulty)) st.difficulty = 'foundation';
    currentReduce = st.reduce;

    /* Honour a change to the OS motion preference while the game is mounted. */
    if (window.matchMedia) {
      var mq = window.matchMedia('(prefers-reduced-motion: reduce)');
      var onMotion = function () {
        st.reduce = reduceMotion();
        currentReduce = st.reduce;
        root.classList.toggle('bb-reduce', st.reduce);
      };
      if (mq.addEventListener) {
        mq.addEventListener('change', onMotion);
        st.motionCleanup = function () { mq.removeEventListener('change', onMotion); };
      } else if (mq.addListener) {
        mq.addListener(onMotion);
        st.motionCleanup = function () { mq.removeListener(onMotion); };
      }
    }

    function onPointsChange() { syncCoins(st); }
    window.addEventListener(pointsEvent(), onPointsChange);
    st.pointsCleanup = function () { window.removeEventListener(pointsEvent(), onPointsChange); };

    root.addEventListener('click', function (e) {
      var node = e.target;
      while (node && node !== root && (!node.getAttribute || !node.getAttribute('data-act'))) node = node.parentNode;
      if (!node || node === root) return;
      handleAction(st, node.getAttribute('data-act'), node, e);
    });
    root.addEventListener('change', function (e) {
      var node = e.target;
      if (!node || !node.getAttribute) return;
      var act = node.getAttribute('data-act');
      if (act === 'subsection') {
        st.filter.subsection = node.value;
        saveFilter(st.filter);
        renderLobby(st);
      } else if (act === 'focus') {
        st.filter.focus = node.value;
        saveFilter(st.filter);
        renderLobby(st);
      }
    });
    root.addEventListener('input', function (e) {
      var node = e.target;
      if (!node || !node.getAttribute || node.getAttribute('data-act') !== 'flagnote') return;
      st.flag.note = String(node.value || '').slice(0, FLAG_MAX_NOTE);
      var counter = st.root.querySelector('#eb-flag-count');
      if (counter) counter.textContent = st.flag.note.length + '/' + FLAG_MAX_NOTE;
    });

    activeCleanup = function () { cleanup(st); };
    showScreen(st, 'lobby');

    loadBank().then(function (items) {
      if (st.destroyed) return;
      st.bank = items || [];
      st.bankError = st.bank.length ? '' : 'The question bank loaded but contained no questions.';
      if (st.screen === 'lobby') renderLobby(st);
    })['catch'](function (err) {
      if (st.destroyed || !st.content) return;
      st.bankError = 'Could not load the question bank: ' +
        esc(err && err.message ? err.message : err);
      if (st.screen === 'lobby') renderLobby(st);
    });

    return activeCleanup;
  }
  API.mount = mount;
  API.render = function (host, opts) { return mount(host, opts); };

  function clearFloats(st) {
    var i;
    if (st.floatTimers) {
      for (i = 0; i < st.floatTimers.length; i++) clearTimeout(st.floatTimers[i]);
      st.floatTimers = [];
    }
    if (st.content) {
      var host = st.content.querySelector('#eb-floats');
      if (host) host.innerHTML = '';
    }
  }
  function cleanup(st) {
    st.destroyed = true;
    if (st.game) jumpEnd(st);
    stopLoop(st);
    stopOutro(st);
    clearQuestionTimer(st);
    clearFloats(st);
    closeFlagDialog(st, true);
    if (st.controlsCleanup) { st.controlsCleanup(); st.controlsCleanup = null; }
    if (st.pointsCleanup) { st.pointsCleanup(); st.pointsCleanup = null; }
    if (st.avatarCleanup) { st.avatarCleanup(); st.avatarCleanup = null; }
    if (st.motionCleanup) { st.motionCleanup(); st.motionCleanup = null; }
    st.game = null;
  }
  function showScreen(st, screen) {
    if (st.game) jumpEnd(st);
    stopLoop(st);
    stopOutro(st);
    clearQuestionTimer(st);
    clearFloats(st);
    closeFlagDialog(st, true);
    if (st.controlsCleanup) { st.controlsCleanup(); st.controlsCleanup = null; }
    st.screen = screen;
    st._hudHtml = ''; st._jetHtml = '';
    st.root.innerHTML = topbar(st) + '<div id="eb-content"></div>';
    st.content = st.root.querySelector('#eb-content');
    if (screen === 'lobby') renderLobby(st);
    else if (screen === 'shop') renderShop(st);
    else if (screen === 'battle') renderBattle(st);
    else if (screen === 'review') {
      st.review.mode = 'list';
      st.review.ids = []; st.review.index = 0; st.review.active = null;
      st.review.selected = null; st.review.feedback = null;
      renderReview(st);
    }
  }

  function topbar(st) {
    var inBattle = st.screen === 'battle';
    var shopActive = st.screen === 'shop';
    var onLobby = st.screen === 'lobby';
    return '<header class="bb-top">' +
      '<button type="button" class="chip bb-btn" data-act="' + (onLobby ? 'exit' : 'lobby') + '">' + ico('arrow-left', 16) + '<span>' + (onLobby ? 'Business overview' : 'Battle lobby') + '</span></button>' +
      '<div class="bb-top-actions">' +
        '<span class="bb-coins" data-eb-coins aria-label="' + esc(points()) + ' GIS Points">◎ ' + esc(points()) + ' GIS Points</span>' +
        '<button type="button" class="chip bb-btn" data-act="sound" aria-label="' + (st.sound ? 'Mute game audio' : 'Unmute game audio') + '">' + soundIcon(st) + '<span class="bb-sr">' + (st.sound ? 'Sound on' : 'Muted') + '</span></button>' +
        (inBattle ? '' : '<button type="button" class="chip bb-btn" data-act="shop">' + ico('bag', 16) + '<span>' + (shopActive ? 'Battle lobby' : 'Armour shop') + '</span></button>') +
        (inBattle ? '' : '<button type="button" class="chip bb-btn" data-act="review">' + ico('clipboard-list', 16) + '<span>Review mistakes (' + reviewList().length + ')</span></button>') +
      '</div></header>';
  }
  function syncCoins(st) {
    var nodes = st.root.querySelectorAll('[data-eb-coins]'), i;
    var balance = points() + ' GIS Points';
    for (i = 0; i < nodes.length; i++) {
      nodes[i].textContent = '◎ ' + balance;
      nodes[i].setAttribute('aria-label', balance);
    }
  }
  function selectedBoss(st) { return BOSSES[(st.stage - 1) % BOSSES.length]; }
  function computeBoss(base, stage, diffId) {
    var diff = findById(DIFFICULTIES, diffId) || DIFFICULTIES[0];
    var stageScale = 1 + (stage - 1) * 0.16;
    var loop = Math.floor((stage - 1) / BOSSES.length) + 1;
    return {
      id: base.id, name: base.name, title: base.title, icon: base.icon,
      color: base.color, projectileIcon: base.projectileIcon,
      maxHp: Math.round(base.maxHp * stageScale * diff.hpMult),
      projectileSpeed: Number(((base.projectileSpeed + (stage - 1) * 0.28) * diff.speedMult).toFixed(2)),
      attackIntervalMs: Math.max(3600, Math.round(base.attackIntervalMs / (Math.min(2.5, 1 + (stage - 1) * 0.07) * diff.cadenceMult))),
      attackCadenceMs: Math.max(1150, Math.round(2400 / (Math.min(2.2, 1 + (stage - 1) * 0.08) * diff.cadenceMult))),
      stage: stage, loop: loop,
      scaledTitle: 'Stage ' + stage + ' (Loop ' + loop + ') · ' + base.title
    };
  }
  function questionSeconds(diffId, stage) {
    var diff = findById(DIFFICULTIES, diffId) || DIFFICULTIES[0];
    var scale = Math.max(0.7, 1 - 0.05 * Math.max(0, stage - 1));
    return Math.max(8, Math.round(diff.seconds * scale));
  }

  /* ------------------------------------------------------------------ */
  /* Lobby                                                                */
  /* ------------------------------------------------------------------ */

  function renderLobby(st) {
    if (!st.content) return;
    var boss = computeBoss(selectedBoss(st), st.stage, st.difficulty);
    var diff = findById(DIFFICULTIES, st.difficulty);
    var pool = buildPool(st), missed = loadBossWrong();
    var missedCount = 0, k, totalSubsections = 0, i, stageFor, pressed;
    for (k in missed) if (has(missed, k)) missedCount++;
    var secs = questionSeconds(st.difficulty, st.stage);
    var out = [];

    out.push('<section class="bb-hero" aria-labelledby="bb-lobby-title"><div class="bb-hero-art" aria-hidden="true"></div><div class="bb-lead" style="max-width:none">' +
      '<p>IGCSE BUSINESS</p><h1 id="bb-lobby-title">Boss Battle</h1>' +
      '<div class="bb-lead">Dodge attacks and answer Business questions to deal damage and earn GIS Points.</div>' +
      '<button type="button" class="bb-cta" data-act="start">' + ico('swords', 19) + ' Start battle ' + ico('arrow-right', 18) + '</button>' +
      '</div>' +
      /* F5: the right half of the hero used to be empty. Show the boss you are
         about to fight: its portrait, name, title and HP. */
      '<div class="bb-hero-boss" aria-hidden="true" style="--bb-boss:' + esc(boss.color || '#6fd3b0') + '">' +
      '<span class="bb-hero-boss-ico">' + esc(boss.icon || '') + '</span>' +
      '<b>' + esc(boss.name || 'Boss') + '</b><small>' + esc(boss.title || '') + '</small>' +
      '<span class="bb-hero-boss-hp">' + esc(boss.maxHp) + ' HP</span>' +
      '</div></section>');

    if (st.bankError) {
      out.push('<div class="bb-note" role="alert"><span class="bb-warn">' + esc(st.bankError) +
        '</span> <button type="button" class="bb-btn" data-act="retrybank">' + ico('refresh-cw', 14) + ' Retry loading questions</button></div>');
    }

    out.push('<div class="bb-grid">');
    out.push('<section class="panel bb-panel" aria-labelledby="bb-picker-title">' +
      '<div class="bb-head"><h2 id="bb-picker-title">Choose a boss</h2>' +
      (boss.loop > 1 ? '<span>Loop ' + boss.loop + '</span>' : '') + '</div><div class="bb-picker" role="group" aria-label="Select boss">');
    for (i = 0; i < BOSSES.length; i++) {
      stageFor = i + 1 + (boss.loop - 1) * BOSSES.length;
      pressed = (st.stage - 1) % BOSSES.length === i;
      out.push('<button type="button" aria-pressed="' + pressed + '" data-act="boss" data-stage="' + stageFor + '">' +
        '<span class="bb-pick-ico" aria-hidden="true">' + esc(BOSSES[i].icon) + '</span>' +
        '<span><strong>' + esc(BOSSES[i].name) + '</strong><small>Stage ' + stageFor + '</small></span>' +
        ico('chevron-right', 16) + '</button>');
    }
    out.push('</div></section>');

    out.push('<section class="panel bb-panel" aria-labelledby="bb-difficulty-title">' +
      '<div class="bb-head"><h2 id="bb-difficulty-title">Difficulty</h2></div>' +
      '<div class="bb-diff" role="group" aria-label="Battle difficulty">');
    for (i = 0; i < DIFFICULTIES.length; i++) {
      out.push('<button type="button" aria-pressed="' + (st.difficulty === DIFFICULTIES[i].id) + '" data-act="difficulty" data-id="' + DIFFICULTIES[i].id + '">' +
        '<i style="background-color:' + DIFFICULTIES[i].color + '" aria-hidden="true"></i>' +
        '<strong>' + esc(DIFFICULTIES[i].label) + '</strong><small>' + DIFFICULTIES[i].rewardMult + '× rewards</small></button>');
    }
    out.push('</div><p class="bb-hint">' + esc(diff.description) + '</p>');
    out.push('<div class="bb-sel-match"><span>' + esc(boss.icon) + ' <strong>' + esc(boss.name) + '</strong></span><span>' + boss.maxHp + ' HP</span></div>');
    out.push('<div class="bb-lobby-actions">' +
      (st.stage > 1 ? '<button type="button" class="bb-btn" data-act="boss" data-stage="1">' + ico('rotate', 15) + ' Select Stage 1</button>' : '') +
      '<button type="button" class="bb-btn" data-act="review">' + ico('clipboard-list', 15) + ' Review mistakes (' + reviewList().length + ')</button>' +
      '</div></section></div>');

    out.push('<section class="panel bb-panel" aria-labelledby="bb-filters-title">' +
      '<div class="bb-head"><h2 id="bb-filters-title">Question focus</h2><span>' +
      (st.filter.focus === 'missed' ? missedCount.toLocaleString() + ' missed questions' : pool.items.length.toLocaleString() + ' in the pool') +
      '</span></div><div class="bb-filters-grid">');
    out.push('<fieldset class="bb-fieldset"><legend>Units</legend><div class="bb-filter-chips" role="group" aria-label="Filter by unit">' +
      '<button type="button" class="bb-filter-chip' + (!st.filter.units.length ? ' is-on' : '') + '" data-act="allunits" aria-pressed="' + (!st.filter.units.length) + '">All</button>');
    for (i = 0; i < UNIT_OPTIONS.length; i++) {
      var u = UNIT_OPTIONS[i], on = st.filter.units.indexOf(u.code) !== -1;
      out.push('<button type="button" class="bb-filter-chip' + (on ? ' is-on' : '') + '" data-act="unit" data-id="' + u.code +
        '" title="' + esc(u.label) + '" aria-pressed="' + on + '">U' + u.code + '</button>');
    }
    out.push('</div></fieldset>');

    var subs = subsectionsFor(st);
    for (i = 0; i < subs.length; i++) totalSubsections += subs[i].count;
    out.push('<label class="bb-field"><span>Subsection</span><select class="bb-select" data-act="subsection" aria-label="Filter by subsection">' +
      '<option value="all">All subsections (' + totalSubsections.toLocaleString() + ')</option>');
    for (i = 0; i < subs.length; i++) {
      out.push('<option value="' + esc(subs[i].code) + '"' + (st.filter.subsection === subs[i].code ? ' selected' : '') + '>' +
        esc(subs[i].chapter) + ' (' + subs[i].count + ')</option>');
    }
    out.push('</select></label>');

    out.push('<label class="bb-field"><span>Focus mode</span><select class="bb-select" data-act="focus" aria-label="Focus mode">');
    for (i = 0; i < FOCUS_OPTIONS.length; i++) {
      var f = FOCUS_OPTIONS[i];
      var label = f.label + (f.id === 'missed' && missedCount ? ' (' + missedCount + ')' : '');
      out.push('<option value="' + f.id + '"' + (st.filter.focus === f.id ? ' selected' : '') + '>' + esc(label) + '</option>');
    }
    out.push('</select></label></div>');

    out.push('<div class="bb-filters-foot"><span>' + secs + 's per question on ' + esc(diff.label) +
      ' (tightens each stage) · questions escalate as the stage rises</span>');
    if (st.bank.length && pool.items.length < 20) out.push('<span class="bb-warn" role="status">Only ' + pool.items.length.toLocaleString() +
      ' question' + (pool.items.length === 1 ? '' : 's') + ' match — broaden the filters for a varied fight.</span>');
    if (st.filter.focus === 'missed' && !missedCount) out.push('<span class="bb-warn" role="status">No missed questions yet — misses are banked here and resurface until you master them.</span>');
    out.push('<span>Wrong answers also go to the Review page, where you can practise them and choose whether to add them to MCQ Wrong Only.</span></div></section>');

    st.content.innerHTML = out.join('');
  }

  /* ------------------------------------------------------------------ */
  /* Battle setup, HUD and overlays                                       */
  /* ------------------------------------------------------------------ */

  function getMaxAmmo() { return clamp(toInt(storeGet('boss_max_ammo', storeGet('max_ammo', 20)), 20), 20, 100); }
  function shopAmmo(st) {
    if (st.game && typeof st.game.ammo === 'number') return clamp(st.game.ammo, 0, getMaxAmmo());
    return clamp(toInt(storeGet('boss_ammo', getMaxAmmo()), getMaxAmmo()), 0, getMaxAmmo());
  }
  function setShopAmmo(st, value) {
    var v = clamp(value, 0, getMaxAmmo());
    if (st.game) st.game.ammo = v;
    storeSet('boss_ammo', v);
  }
  function getArmour() { return findById(ARMOUR, storeGet('armour_id', 'starter')) || ARMOUR[0]; }
  function getChar() { return CHARACTERS[0]; }   /* one character now: the student's Fresh avatar */
  function hasJetpack() { return storeGet('jetpack_unlocked', false) === true; }
  function studyBonus() {
    var subs = storeGet('submissions', []);
    if (Object.prototype.toString.call(subs) !== '[object Array]') subs = [];
    var total = 0, i, secs;
    for (i = 0; i < subs.length && i < 100; i++) {
      secs = subs[i] && subs[i].timeSpentSeconds;
      total += toInt(secs || 60, 60);
    }
    var level = clamp(1 + Math.floor(total / 180), 1, 50);
    return { damage: 1 + (level - 1) * 0.1, hp: (level - 1) * 10, level: level };
  }

  function startBattle(st, stage, diffId, continueRun) {
    if (st.game) jumpEnd(st);
    if (!st.bank.length) {
      st.bankError = 'The question bank is not available yet — the fight needs questions.';
      showScreen(st, 'lobby');
      return;
    }
    var boss = computeBoss(BOSSES[(stage - 1) % BOSSES.length], stage, diffId);
    var bonus = studyBonus(), maxHp = 100 + bonus.hp;
    var old = st.game;
    st.stage = stage;
    st.difficulty = diffId;
    storeSet('boss_stage', stage);
    storeSet('boss_difficulty', diffId);
    storeSet('boss_battles_count', toInt(storeGet('boss_battles_count', 0), 0) + 1);
    st.recent = [];

    var g = {
      stage: stage, diff: diffId, boss: boss,
      bossHp: boss.maxHp, ghostHp: boss.maxHp,
      playerHp: maxHp, maxPlayerHp: maxHp,
      ammo: getMaxAmmo(), maxAmmo: getMaxAmmo(),
      lives: continueRun && old ? old.lives : 1,
      tokens: continueRun && old ? old.tokens : 0,
      score: continueRun && old ? old.score : 0,
      streak: 0, bestStreak: 0, rage: 0,
      reviveUsed: false, reviveCorrect: 0,
      shots: [], attacks: [], floats: [],
      player: { x: 80, y: 190, vy: 0, isJumping: false, width: 38, height: 48, rotation: 0 },
      lastQuestion: now(), lastBossAttack: now(),
      invincibleUntil: 0, shake: 0, flash: 0,
      startedAt: now(), hitUntil: 0, lungeUntil: 0, endedAt: 0,
      jetpackActive: false, jetpackEnd: 0, jetpackCooldownEnd: 0,
      holdStart: 0, holdTriggered: false, holdSource: '', pendingSalvo: 0,
      question: null, selected: -1, qTimer: 0, feedback: null, pendingAction: null,
      state: 'playing', pausedAt: 0, lastHud: 0,
      sky: null, floor: null
    };
    g.attackInterval = function () {
      return Math.max(4200, Math.round(g.boss.attackIntervalMs / (1 + Math.min(g.rage, 15) * 0.035)));
    };
    g.cadence = function () {
      return Math.max(850, Math.round(g.boss.attackCadenceMs / (1 + Math.min(g.rage, 15) * 0.055)));
    };
    g.projectileSpeed = function () {
      return Math.min(10.5, g.boss.projectileSpeed * (1 + Math.min(g.rage, 15) * 0.05));
    };
    st.game = g;
    showScreen(st, 'battle');
  }

  function renderBattle(st) {
    if (!st.content) return;
    var g = st.game;
    if (!g) { showScreen(st, 'lobby'); return; }
    st.reduce = reduceMotion();
    st.content.innerHTML =
      '<div class="bb-match">' +
        '<div class="bb-matchbar"><div>' +
          '<p class="bb-match-meta">Stage ' + g.stage + ' · ' + esc((findById(DIFFICULTIES, g.diff) || DIFFICULTIES[0]).label) + '</p>' +
          '<h1>' + esc(g.boss.name) + '</h1></div>' +
          '<div class="bb-match-actions"><span id="eb-score">' + g.score.toLocaleString() + ' score</span>' +
          (g.state === 'playing' ? '<button type="button" class="bb-btn" data-act="pause">' + ico('pause', 15) + ' Pause</button>' : '') +
          ((g.state === 'gameover' || g.state === 'victory') ? '<button type="button" class="bb-btn" data-act="lobby">Battle lobby</button>' : '') +
          '</div></div>' +
        '<div class="bb-hud" id="eb-hud"></div>' +
        '<div class="bb-arena-wrap" id="eb-arena">' +
          '<canvas id="eb-canvas" class="bb-canvas" width="' + CANVAS_W + '" height="' + CANVAS_H +
          '" tabindex="' + (g.state === 'playing' ? '0' : '-1') + '" aria-label="Battle arena. Space jumps, F shoots, R refills, and Escape pauses."></canvas>' +
          '<div id="eb-floats" class="bb-floats"></div>' +
          '<div id="eb-jetstat" class="bb-jetstat"></div>' +
          '<div id="eb-overlay" class="bb-overlay" hidden></div>' +
        '</div>' +
        '<div id="eb-question"></div>' +
        '<div id="eb-controls-host"></div>' +
      '</div>';

    st.canvas = st.content.querySelector('#eb-canvas');
    st.ctx = st.canvas ? st.canvas.getContext('2d') : null;
    if (!st.ctx) return;
    getArt();
    /* the player character is the main site's avatar: fetch it once the arena exists */
    withShop(function () { paintAvatar(st); });
    /* the worn look changes in the main site's shop: repaint when this tab hears about it
       (fresh:shop-change) or when another tab writes it (storage) */
    function repaintAvatar() {
      if (!st.avatarPainted) return;
      st.avatarPainted = false;
      paintAvatar(st);
      paintFace(st);
    }
    function onShopStorage(e) { if (!e.key || e.key === 'fresh:shop:v1') repaintAvatar(); }
    window.addEventListener('fresh:shop-change', repaintAvatar);
    window.addEventListener('storage', onShopStorage);
    st.avatarCleanup = function () {
      window.removeEventListener('fresh:shop-change', repaintAvatar);
      window.removeEventListener('storage', onShopStorage);
    };
    var sky = st.ctx.createLinearGradient(0, 0, CANVAS_W, GROUND_Y);
    sky.addColorStop(0, '#090f19'); sky.addColorStop(1, '#280d1a');
    var floor = st.ctx.createLinearGradient(0, GROUND_Y, 0, CANVAS_H);
    floor.addColorStop(0, '#291726'); floor.addColorStop(1, '#0c1018');
    g.sky = sky; g.floor = floor;

    var canvas = st.canvas;
    /* Pointer controls: tap to jump, hold for the jetpack. Works for touch,
     * pen and mouse without any extra libraries. */
    function down(e) {
      if (e.currentTarget.setPointerCapture) { try { e.currentTarget.setPointerCapture(e.pointerId); } catch (err) {} }
      jumpStart(st, 'canvas');
    }
    function up() { jumpEnd(st, 'canvas'); }
    function jetDown(e) {
      var node = e.target && e.target.closest ? e.target.closest('[data-act="jetpack"]') : null;
      if (!node || node.disabled) return;
      if (node.setPointerCapture) { try { node.setPointerCapture(e.pointerId); } catch (err) {} }
      e.preventDefault();
      startJetpackHold(st, 'button');
    }
    function jetUp() { jumpEnd(st, 'button'); }
    canvas.addEventListener('pointerdown', down);
    canvas.addEventListener('pointerup', up);
    canvas.addEventListener('lostpointercapture', up);
    canvas.addEventListener('pointercancel', up);
    st.content.addEventListener('pointerdown', jetDown);
    st.content.addEventListener('lostpointercapture', jetUp);

    var onKeyDown = function (e) { handleKeyDown(st, e); };
    var onKeyUp = function (e) { handleKeyUp(st, e); };
    var onVis = function () { if (st.game && st.game.state === 'playing') pauseBattle(st); };
    var onBlur = function () { jumpEnd(st); };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('pointerup', jetUp);
    window.addEventListener('pointercancel', jetUp);
    window.addEventListener('blur', onBlur);
    document.addEventListener('visibilitychange', onVis);
    st.controlsCleanup = function () {
      canvas.removeEventListener('pointerdown', down);
      canvas.removeEventListener('pointerup', up);
      canvas.removeEventListener('lostpointercapture', up);
      canvas.removeEventListener('pointercancel', up);
      st.content.removeEventListener('pointerdown', jetDown);
      st.content.removeEventListener('lostpointercapture', jetUp);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('pointerup', jetUp);
      window.removeEventListener('pointercancel', jetUp);
      window.removeEventListener('blur', onBlur);
      document.removeEventListener('visibilitychange', onVis);
    };

    renderHud(st);
    renderOverlay(st);
    startLoop(st);
  }

  function controlsMarkup(st) {
    var g = st.game;
    if (!g) return '';
    var jet;
    if (hasJetpack()) {
      var flying = g.jetpackActive && now() < g.jetpackEnd;
      var cool = Math.max(0, Math.ceil((g.jetpackCooldownEnd - now()) / 1000));
      jet = '<button type="button" data-act="jetpack" class="kbd-jet"' + (flying || cool > 0 ? ' disabled' : '') +
        ' title="Shift fires instantly; Space, W, J, arena or this button hold for 1 second">' + ico('rocket', 14) +
        '<span>' + (flying ? 'FLYING (' + Math.max(0, (g.jetpackEnd - now()) / 1000).toFixed(1) + 's)'
          : cool > 0 ? 'Cooldown (' + cool + 's)' : '🚀 JETPACK (Hold 1s)') + '</span></button>';
    } else {
      jet = '<button type="button" data-act="buyjet" class="kbd-jet" title="Purchase Quantum Jetpack for ' + JETPACK_COST + ' GIS Points">' +
        ico('rocket', 14) + '<span>Get Jetpack (' + JETPACK_COST + '✦)</span></button>';
    }
    return '<div class="bb-controls" role="group" aria-label="Combat controls">' +
      '<button type="button" data-act="jump" title="Tap or Space to jump, hold for jetpack"><span>Jump</span><kbd>Space</kbd></button>' +
      '<button type="button" data-act="shoot" class="kbd-shoot" title="Press F or click to shoot (destroys enemy projectiles)">' + ico('crosshair', 15) +
        '<span>Shoot · <span id="eb-ammo">' + g.ammo + '</span></span><kbd>F</kbd></button>' + jet +
      '<button type="button" data-act="refill" class="kbd-refill" title="Press R to refill ammo and heal HP">' + ico('refresh-cw', 14) +
        '<span>Refill</span><kbd>R</kbd></button></div>';
  }
  function syncControls(st) {
    if (!st.content) return;
    var host = st.content.querySelector('#eb-controls-host');
    if (!host) return;
    var playing = !!(st.game && st.game.state === 'playing');
    var want = playing ? controlsMarkup(st) : '';
    if (host.innerHTML !== want) host.innerHTML = want;
  }

  function renderHud(st) {
    var g = st.game;
    if (!g || st.screen !== 'battle' || !st.content) return;
    var bar = st.content.querySelector('#eb-hud');
    if (!bar) return;
    var pct = clamp(g.bossHp / g.boss.maxHp * 100, 0, 100);
    var ghost = clamp(g.ghostHp / g.boss.maxHp * 100, 0, 100);
    var isCritical = pct <= 30, isEnraged = pct <= 60 && pct > 30;
    var elapsed = now() - g.lastQuestion;
    var eta = Math.max(0, Math.ceil((g.attackInterval() - elapsed) / 1000));
    var charging = elapsed >= g.attackInterval() - 2200;
    var armour = getArmour(), char = getChar();
    var hpPct = clamp(g.playerHp / g.maxPlayerHp * 100, 0, 100);
    var isQuestion = g.state === 'question' || g.state === 'revive';
    var badge, threatCls, barCls;
    if (isCritical) {
      badge = '<span class="bb-badge bad">' + ico('flame', 12) + ' CRITICAL DESPERATION PHASE</span>';
    } else if (isEnraged) {
      badge = '<span class="bb-badge warn">' + ico('alert', 12) + ' ENRAGED PHASE</span>';
    } else {
      badge = '<span class="bb-badge good">STAGE ' + g.stage + ' · LOOP ' + g.boss.loop + '</span>';
    }
    threatCls = g.rage > 0 ? 'warn' : 'good';
    barCls = isCritical ? 'critical' : isEnraged ? 'enraged' : '';
    var out = [];

    out.push('<div class="bb-enemy">' +
      '<div class="bb-enemy-top"><div class="bb-enemy-id">' +
        '<span class="bb-emoji" aria-hidden="true">' + esc(g.boss.icon) + '</span>' +
        '<div><div class="bb-enemy-name">' + esc(g.boss.name) + '</div>' +
        '<div class="bb-enemy-sub">' + esc(g.boss.scaledTitle) + '</div></div>' +
      '</div><div>' + badge +
        '<span class="bb-badge ' + threatCls + '" title="Every correct answer enrages the boss: faster projectiles and shorter attack intervals.">⚡ THREAT LV ' + g.rage + '</span>' +
        '<div class="bb-enemy-hp">' + g.bossHp + ' <small>/ ' + g.boss.maxHp + ' HP</small></div>' +
      '</div></div>' +
      '<div class="bb-track" role="progressbar" aria-label="Boss health" aria-valuemin="0" aria-valuemax="' + g.boss.maxHp + '" aria-valuenow="' + g.bossHp + '">' +
        '<div class="bb-track-ghost" style="width:' + ghost + '%"></div>' +
        '<div class="bb-track-fill ' + barCls + '" style="width:' + pct + '%"></div></div>' +
      '<div class="bb-enemy-foot"><span>' + (charging ? '<b>⚡ SPECIAL STRIKE CHARGING!</b>' : 'Next special strike: timed Business question') + '</span>' +
        '<span>' + (isQuestion ? 'Question round' : 'Next question in ' + eta + 's') + '</span></div></div>');

    out.push('<div class="bb-player"><div class="bb-player-id">' +
      '<span class="bb-face-slot" data-bb-face aria-hidden="true"></span><div><b>' + esc(char.name) + '</b>' +
      '<small>(' + esc(armour.name) + ' · takes ' + armour.damagePerHit + ' dmg) · HP: ' + g.playerHp + ' / ' + g.maxPlayerHp + '</small></div></div>' +
      '<div class="bb-player-meta"><div class="bb-player-hp" aria-label="Player health"><i style="width:' + hpPct + '%"></i></div>' +
      '<span>Ammo: ' + g.ammo + '/' + g.maxAmmo + '</span>' +
      (g.ammo <= 4 ? '<button type="button" class="bb-btn" data-act="refill">Refill 15✦</button>' : '') +
      '<span class="bb-lives">' + ico('heart', 14) + ' ' + g.lives + ' ' + (g.lives === 1 ? 'extra life' : 'extra lives') + ' · ' + g.tokens + '/3 tokens</span>' +
      '</div></div>');

    var hudHtml = out.join('');
    if (hudHtml !== st._hudHtml) { bar.innerHTML = hudHtml; st._hudHtml = hudHtml; }
    /* the info bar shows a small face crop of the student's own avatar, not the old emoji */
    var faceSlot = bar.querySelector('[data-bb-face]');
    if (faceSlot) {
      faceSlot.appendChild(faceHost(st));
      if (!st.facePainted) withShop(function () { paintFace(st); });
    }
    var jetHost = st.content.querySelector('#eb-jetstat');
    if (jetHost) {
      var jetHtml = '';
      if (hasJetpack()) {
        var flying = g.jetpackActive && now() < g.jetpackEnd;
        var cool = Math.max(0, Math.ceil((g.jetpackCooldownEnd - now()) / 1000));
        jetHtml = '<span>' + (flying
          ? '🚀 JETPACK ACTIVE: ' + Math.max(0, (g.jetpackEnd - now()) / 1000).toFixed(1) + 's'
          : cool > 0 ? '⏳ Thruster cool: ' + cool + 's' : 'Jetpack ready [Shift instant · Space hold 1s]') + '</span>';
      }
      if (jetHtml !== st._jetHtml) { jetHost.innerHTML = jetHtml; st._jetHtml = jetHtml; }
    }
    var score = st.content.querySelector('#eb-score');
    if (score) score.textContent = g.score.toLocaleString() + ' score';
    var ammo = st.content.querySelector('#eb-ammo');
    if (ammo) ammo.textContent = g.ammo;
  }

  /* ------------------------------------------------------------------ */
  /* Local "flag issue" dialog                                            */
  /* ------------------------------------------------------------------ */

  function flagButtonMarkup(st, questionId) {
    var f = st.flag, i, html = '';
    if (f.state === 'done') {
      html = '<span class="bb-flag done" role="status">✓ Flag saved on this device</span>';
    } else if (isQuestionFlagged(questionId)) {
      html = '<span class="bb-flag done" role="status">✓ Flagged locally</span>';
    } else {
      html = '<button type="button" data-act="flagopen" title="Save an issue note on this device" aria-haspopup="dialog"' +
        ' aria-expanded="' + (f.open ? 'true' : 'false') + '" class="bb-flag">⚑ Flag issue</button>';
    }
    if (f.open) {
      html += '<div class="bb-flag-dialog" role="presentation">' +
        '<button type="button" data-act="flagclose" aria-label="Close report dialog" class="bb-flag-backdrop"></button>' +
        '<div role="dialog" aria-modal="true" aria-labelledby="bb-flag-title" class="bb-flag-card">' +
          '<div class="bb-head"><h3 id="bb-flag-title">⚑ Flag question locally</h3>' +
          '<button type="button" class="bb-btn" data-act="flagclose" aria-label="Close">✕</button></div>' +
          '<p class="bb-enemy-sub">' + esc(questionId) + '</p>' +
          '<p>This note is saved in this browser for your reference.</p>' +
          '<fieldset class="bb-fieldset"><legend>What&apos;s wrong?</legend><div class="bb-flag-reasons">';
      for (i = 0; i < FLAG_REASONS.length; i++) {
        html += '<label data-act="flagreason" data-value="' + esc(FLAG_REASONS[i]) + '" class="' + (f.reason === FLAG_REASONS[i] ? 'is-on' : '') + '">' +
          '<input type="radio" data-act="flagreason" name="bb-flag-reason" value="' + esc(FLAG_REASONS[i]) + '"' +
          (f.reason === FLAG_REASONS[i] ? ' checked' : '') + ' class="bb-sr" />' + esc(FLAG_REASONS[i]) + '</label>';
      }
      html += '</div></fieldset><fieldset class="bb-fieldset"><legend>How sure are you?</legend><div class="bb-flag-conf" role="radiogroup" aria-label="Confidence level">';
      for (i = 0; i < FLAG_CONFIDENCES.length; i++) {
        html += '<button type="button" data-act="flagconf" data-value="' + esc(FLAG_CONFIDENCES[i]) + '" role="radio"' +
          ' aria-checked="' + (f.confidence === FLAG_CONFIDENCES[i]) + '" class="' + (f.confidence === FLAG_CONFIDENCES[i] ? 'is-on' : '') + '">' +
          esc(FLAG_CONFIDENCES[i]) + '</button>';
      }
      html += '</div></fieldset>' +
          '<label class="bb-field" for="flag-note"><span>Note (optional)</span></label>' +
          '<textarea id="flag-note" data-act="flagnote" rows="2" maxlength="' + FLAG_MAX_NOTE + '"' +
          ' placeholder="What exactly is wrong? e.g. option B and the mark scheme disagree about the formula…">' + esc(f.note) + '</textarea>' +
          '<div class="bb-flag-foot"><span id="eb-flag-count">' + f.note.length + '/' + FLAG_MAX_NOTE + '</span>' +
          '<span><button type="button" class="bb-btn" data-act="flagclose">Cancel</button> ' +
          '<button type="button" class="bb-btn is-on" data-act="flagsave">⚑ Save on this device</button></span></div>';
      if (f.state === 'error') {
        html += '<p class="bb-warn" role="alert">This browser could not save your note. Check site storage settings, then try again.</p>';
      }
      html += '</div></div>';
    }
    return html;
  }
  function renderFlagHost(st) {
    if (!st.content) return;
    var host = st.content.querySelector('#eb-flag-host');
    if (!host) return;
    var qid = st.flag.questionId || (st.game && st.game.question ? st.game.question.id : '');
    host.innerHTML = flagButtonMarkup(st, qid);
  }
  function openFlagDialog(st, questionId) {
    st.flag.open = true;
    st.flag.questionId = questionId;
    st.flag.reason = FLAG_REASONS[0];
    st.flag.confidence = FLAG_CONFIDENCES[0];
    st.flag.note = '';
    st.flag.state = 'idle';
    try { st._prevBodyOverflow = document.body.style.overflow; document.body.style.overflow = 'hidden'; } catch (err) {}
    renderFlagHost(st);
    var note = st.content && st.content.querySelector('#flag-note');
    if (note && note.focus) { try { note.focus({ preventScroll: true }); } catch (err2) {} }
  }
  function closeFlagDialog(st, silent) {
    if (!st.flag.open) return;
    st.flag.open = false;
    try { if (document.body) document.body.style.overflow = st._prevBodyOverflow || ''; } catch (err) {}
    if (!silent) renderFlagHost(st);
  }
  function submitFlag(st) {
    var f = st.flag;
    if (f.state === 'sending' || isQuestionFlagged(f.questionId)) return;
    f.state = 'sending';
    try {
      saveLocalQuestionFlag({
        questionId: f.questionId, reason: f.reason, confidence: f.confidence,
        note: String(f.note || '').trim().slice(0, FLAG_MAX_NOTE)
      });
      f.state = 'done';
      closeFlagDialog(st, true);
      renderFlagHost(st);
    } catch (err) {
      f.state = 'error';
      renderFlagHost(st);
    }
  }

  function renderOverlay(st) {
    var g = st.game;
    if (!g || st.screen !== 'battle' || !st.content) return;
    var box = st.content.querySelector('#eb-overlay');
    var qbox = st.content.querySelector('#eb-question');
    if (!box || !qbox) return;
    var html = '', qhtml = '', i;
    var questionRound = g.state === 'question' || g.state === 'revive';

    if (questionRound) {
      var q = g.question;
      if (!q) { qbox.innerHTML = ''; box.innerHTML = ''; return; }
      var revive = g.state === 'revive';
      qhtml = '<section id="eb-question-section" tabindex="-1" aria-labelledby="bb-question-title" class="bb-question' + (revive ? ' revive' : '') + '">' +
        '<div class="bb-q-head"><div><div class="bb-q-kind">' +
          (revive ? 'REVIVE TRIAL · ' + g.reviveCorrect + '/' + REVIVE_REQUIRED + ' CORRECT · Q#' + esc(q.questionNumber) : 'Business question') +
        '</div><div class="bb-q-help">' +
          (revive ? 'Every answer must be correct. One mistake ends the run for good.' : 'A correct answer hits the boss. Choose A–D or press 1–4.') +
        '</div></div><div class="bb-q-time' + (g.qTimer <= 5 && !st.reduce ? ' low' : '') + '" id="eb-qtime">' + g.qTimer + 's</div></div>' +
        '<div class="bb-q-body"><div class="bb-q-meta"><em>0264 Business</em><span>' + esc(q.chapter) + '</span></div>' +
          '<h2 id="bb-question-title" class="bb-q-title">' + esc(q.question) + '</h2>';
      if (revive) {
        qhtml += '<div class="bb-revive-pips">';
        for (i = 0; i < REVIVE_REQUIRED; i++) qhtml += '<i class="' + (i < g.reviveCorrect ? 'on' : '') + '"></i>';
        qhtml += '</div>';
      }
      qhtml += '</div><div class="bb-opts">';
      for (i = 0; i < q.options.length; i++) {
        var right = i === q.correctIndex;
        var cls = 'bb-opt' + (g.feedback ? (right ? ' right' : ' dim') : '');
        qhtml += '<button type="button" data-act="answer" data-i="' + i + '"' + (g.feedback ? ' disabled' : '') +
          ' class="' + cls + '"><span class="bb-letter">' + LETTERS[i] + '.</span><span>' + esc(q.options[i]) + '</span></button>';
      }
      qhtml += '</div>';
      if (g.feedback) {
        qhtml += '<div role="status" class="bb-feedback' + (g.feedback.isCorrect ? ' ok' : '') + '">' +
          '<b>' + (g.feedback.isCorrect ? 'Correct' : 'Correct answer highlighted above') + '</b>' +
          '<span>' + esc(g.feedback.text) + '</span>' +
          '<div class="bb-feedback-foot"><span id="eb-flag-host">' + flagButtonMarkup(st, q.id) + '</span>' +
          '<button type="button" id="eb-continue" data-act="continue" class="bb-cta" style="margin:0">Continue ' + ico('arrow-right', 15) + '</button>' +
          '</div></div>';
      }
      qhtml += '</section>';

    } else if (g.state === 'paused') {
      html = '<div><h2>Battle paused</h2><div class="bb-overlay-actions">' +
        '<button type="button" id="eb-resume" data-act="resume" class="bb-btn main">' + ico('play', 15) + ' Resume battle</button>' +
        '<button type="button" data-act="lobby" class="bb-btn">Leave fight</button></div></div>';

    } else if (g.state === 'gameover') {
      var pct = clamp(g.bossHp / g.boss.maxHp * 100, 0, 100);
      var canRevive = !g.reviveUsed && (g.bestStreak >= 3 || pct <= 40);
      html = '<div><div style="font-size:38px">💀</div>' +
        '<div class="bb-q-kind">STAGE ' + g.stage + ' · LOOP ' + g.boss.loop + '</div>' +
        '<h2 style="color:#fb7185">DEFEATED BY ' + esc(g.boss.name.toUpperCase()) + '</h2>';
      if (canRevive) {
        html += '<div class="bb-note" style="border-color:#10b981;background:rgba(6,78,59,.5);color:#d1fae5">' +
          '<b>⚡ Second Wind Available</b>' +
          '<p>Best streak ' + g.bestStreak + ' · Boss at ' + Math.round(pct) + '% HP. Answer <strong>' + REVIVE_REQUIRED +
          ' questions in a row</strong> correctly to revive at full HP. One mistake ends the run for good.</p>' +
          '<button type="button" data-act="revive" class="bb-btn revive">⚡ Revive Trial · ' + REVIVE_REQUIRED + ' Correct in a Row</button></div>';
      } else {
        html += '<p>' + (g.reviveUsed ? 'Revive trial already used this run.' : 'Build a 3+ answer streak or push the boss below 40% HP to unlock a revive trial.') + '</p>';
      }
      html += '<div class="bb-overlay-actions">' +
        '<button type="button" data-act="retry" class="bb-btn main">↺ Retry Stage ' + g.stage + '</button>' +
        '<button type="button" data-act="restart" class="bb-btn">Restart from Stage 1</button></div></div>';

    } else if (g.state === 'victory') {
      var mult = (findById(DIFFICULTIES, g.diff) || DIFFICULTIES[0]).rewardMult;
      var reward = g.stageReward || 0;
      var scoreGain = Math.round((600 + g.stage * 180) * mult);
      html = '<div><div style="font-size:46px">🏆</div>' +
        '<div class="bb-q-kind" style="color:#6ee7b7">STAGE ' + g.stage + ' ASCENSION CONQUERED · LOOP ' + g.boss.loop + '</div>' +
        '<h2 style="color:#6ee7b7">' + esc(g.boss.name.toUpperCase()) + ' VANQUISHED!</h2>' +
        '<p>Outstanding mastery! You fully drained ' + esc(g.boss.name) + "'s health bar on " +
          esc((findById(DIFFICULTIES, g.diff) || DIFFICULTIES[0]).label) + ' Tier!</p>' +
        '<span class="bb-reward">' + (reward ? '<span>✦ +' + reward + ' GIS Points</span><span>·</span>' : '') +
          '<span>⭐ +' + scoreGain + ' Score</span></span>' +
        '<div class="bb-overlay-actions">' +
          '<button type="button" data-act="ascend" class="bb-btn main">Ascend to Stage ' + (g.stage + 1) + ' (Harder Boss) ' + ico('chevron-right', 15) + '</button>' +
          '<button type="button" data-act="retry" class="bb-btn">↺ Replay Stage ' + g.stage + '</button>' +
          '</div></div>';
    }

    qbox.innerHTML = qhtml;
    box.innerHTML = html;
    /* the card is only on screen when it has something to say (pause, defeat, victory) */
    box.hidden = !html;
    var wrap = st.content.querySelector('#eb-arena');
    if (wrap) { if (questionRound) wrap.setAttribute('hidden', 'hidden'); else wrap.removeAttribute('hidden'); }
    syncControls(st);
    syncFocus(st, questionRound);
  }

  function syncFocus(st, questionRound) {
    var g = st.game;
    if (!g) return;
    if (st.canvas) st.canvas.setAttribute('tabindex', g.state === 'playing' ? '0' : '-1');
    if (st.flag.open) return;
    var host = null, node;
    if (g.state === 'playing') host = st.canvas;
    else if (g.state === 'paused') host = st.content && st.content.querySelector('#eb-resume');
    else if (questionRound) {
      host = st.content && st.content.querySelector('#eb-question-section');
      if (host && host.scrollIntoView && !st.reduce) { try { host.scrollIntoView({ block: 'nearest' }); } catch (err) {} }
    }
    if (g.feedback) {
      node = st.content && st.content.querySelector('#eb-continue');
      if (node) host = node;
    }
    if (host && host.focus) {
      try { host.focus({ preventScroll: true }); }
      catch (err) { try { host.focus(); } catch (err2) {} }
    }
  }

  /* ------------------------------------------------------------------ */
  /* Audio cues                                                           */
  /* ------------------------------------------------------------------ */

  function beep(st, freq, type, duration, gainVal) {
    if (!st.sound) return;
    try {
      var Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!st.actx) st.actx = new Ctx();
      var ctx = st.actx;
      if (ctx.state === 'suspended' && ctx.resume) ctx.resume();
      var osc = ctx.createOscillator(), gain = ctx.createGain();
      osc.type = type || 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(gainVal || 0.12, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
      osc.connect(gain); gain.connect(ctx.destination);
      osc.start(); osc.stop(ctx.currentTime + duration);
    } catch (e) {}
  }
  function sJump(st) { beep(st, 360, 'square', 0.15, 0.12); }
  function sShoot(st) { beep(st, 650, 'sawtooth', 0.12, 0.1); }
  function sHit(st) { beep(st, 130, 'triangle', 0.25, 0.25); }
  function sBossAttack(st) { beep(st, 220, 'sawtooth', 0.3, 0.15); }
  function sBossHurt(st) { beep(st, 170, 'sawtooth', 0.2, 0.15); }
  function sReviveStart(st) { beep(st, 440, 'square', 0.4, 0.2); }
  function sCrit(st) {
    beep(st, 523, 'sine', 0.1, 0.25);
    setTimeout(function () { if (!st.destroyed) beep(st, 659, 'sine', 0.1, 0.25); }, 90);
    setTimeout(function () { if (!st.destroyed) beep(st, 784, 'sine', 0.15, 0.25); }, 180);
    setTimeout(function () { if (!st.destroyed) beep(st, 1046, 'square', 0.3, 0.3); }, 270);
  }
  function sJetpack(st) {
    if (!st.sound) return;
    try {
      var Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!st.actx) st.actx = new Ctx();
      var ctx = st.actx;
      if (ctx.state === 'suspended' && ctx.resume) ctx.resume();
      var osc = ctx.createOscillator(), gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(130, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(320, ctx.currentTime + 0.35);
      osc.frequency.setValueAtTime(240, ctx.currentTime + 1.2);
      gain.gain.setValueAtTime(0.2, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.9);
      osc.connect(gain); gain.connect(ctx.destination);
      osc.start(); osc.stop(ctx.currentTime + 0.9);
    } catch (e) {}
  }

  /* ------------------------------------------------------------------ */
  /* Controls                                                             */
  /* ------------------------------------------------------------------ */

  function startShiftJetpack(st) {
    var g = st.game;
    if (!g || g.state !== 'playing' || g.holdStart || g.jetpackActive) return;
    g.holdTriggered = true;
    g.holdSource = 'shift';
    handleJetpack(st);
  }
  function startJetpackHold(st, source) {
    var g = st.game;
    if (!g || g.state !== 'playing' || g.holdStart) return false;
    g.holdStart = now();
    g.holdTriggered = false;
    g.holdSource = source || 'key';
    return true;
  }
  function endJetpackHold(st, source) {
    var g = st.game;
    if (!g) return;
    if (source && g.holdSource && g.holdSource !== source) return;
    g.holdStart = 0; g.holdTriggered = false; g.holdSource = '';
  }
  function jumpStart(st, source) {
    if (startJetpackHold(st, source || 'key')) handleJump(st);
  }
  function jumpEnd(st, source) { endJetpackHold(st, source); }
  function handleJump(st) {
    var g = st.game;
    if (!g || g.state !== 'playing') return;
    var p = g.player;
    if (!p.isJumping) { p.vy = -14.2; p.isJumping = true; sJump(st); }
  }
  function handleShoot(st) {
    var g = st.game;
    if (!g || g.state !== 'playing') return;
    if (g.ammo <= 0) { addFloat(st, 'NO AMMO! Press [R] to Refill 🎯', 150, 100, '#fbbf24'); return; }
    g.ammo--;
    var p = g.player;
    st.shootUntil = now() + 300;   /* the avatar raises an arm at the boss */
    g.shots.push({ x: p.x + p.width, y: p.y + 18, vx: 14, color: '#38bdf8', id: Math.random() });
    sShoot(st);
    renderHud(st);
  }
  function handleRefill(st) {
    var g = st.game;
    if (!g || (g.state !== 'playing' && g.state !== 'question')) return;
    spend(15, 'Boss Battle refill').then(function (ok) {
      if (!st.destroyed && st.game === g) {
        g.ammo = g.maxAmmo;
        g.playerHp = Math.min(g.maxPlayerHp, g.playerHp + (ok ? 25 : 0));
        sCrit(st);
        addFloat(st, ok ? '+' + g.maxAmmo + ' Ammo & +25 HP Refilled! 🎯 [R]' : 'Emergency +' + g.maxAmmo + ' Ammo Supplied! ⚡ [R]',
          100, 110, ok ? '#10b981' : '#38bdf8');
        syncCoins(st);
        renderHud(st);
      }
    });
  }
  function handleJetpack(st) {
    var g = st.game;
    if (!g || g.state !== 'playing') return;
    if (!hasJetpack()) { addFloat(st, 'Unlock Jetpack in Armour Shop! (' + JETPACK_COST + '✦)', 150, 100, '#fbbf24'); return; }
    if (g.jetpackActive) return;
    if (now() < g.jetpackCooldownEnd) {
      addFloat(st, 'Jetpack cooling down (' + Math.ceil((g.jetpackCooldownEnd - now()) / 1000) + 's)', 150, 100, '#fbbf24');
      return;
    }
    g.jetpackActive = true;
    g.jetpackEnd = now() + JETPACK_SECONDS * 1000;
    sJetpack(st);
    addFloat(st, '🚀 JETPACK ENGAGED! (' + JETPACK_SECONDS + 's)', g.player.x, g.player.y - 25, '#38bdf8');
  }
  function handleKeyDown(st, e) {
    var g = st.game;
    if (!g || st.screen !== 'battle') return;
    if (st.flag.open) {
      if (e.key === 'Escape') { e.preventDefault(); closeFlagDialog(st); }
      return;
    }
    var target = e.target;
    if (e.ctrlKey || e.altKey || e.metaKey) return;
    if (target && target.tagName && /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName)) return;
    if (g.state === 'question' || g.state === 'revive') {
      if (e.repeat || g.feedback) return;
      var key = String(e.key || '').toLowerCase();
      var idx = /^[1-4]$/.test(key) ? toInt(key, 1) - 1 : 'abcd'.indexOf(key);
      if (idx >= 0 && key.length === 1) { e.preventDefault(); answerQuestion(st, idx); }
      return;
    }
    if (g.state !== 'playing') return;
    if (target && target.closest && target.closest('button, a')) return;
    if (e.code === 'Space' || e.code === 'ArrowUp') {
      e.preventDefault();
      if (!e.repeat) jumpStart(st, 'key');
    } else if (e.code === 'KeyF' && !e.repeat) {
      e.preventDefault(); handleShoot(st);
    } else if (e.code === 'KeyR' && !e.repeat) {
      e.preventDefault(); handleRefill(st);
    } else if ((e.code === 'ShiftLeft' || e.code === 'ShiftRight') && !e.repeat) {
      e.preventDefault(); startShiftJetpack(st);
    } else if ((e.code === 'KeyW' || e.code === 'KeyJ') && !e.repeat) {
      e.preventDefault(); startJetpackHold(st, 'thrust');
    } else if (e.code === 'Escape' || e.code === 'KeyP') {
      e.preventDefault(); pauseBattle(st);
    }
  }
  function handleKeyUp(st, e) {
    if (e.code === 'Space' || e.code === 'ArrowUp') jumpEnd(st, 'key');
    else if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') jumpEnd(st, 'shift');
    else if (e.code === 'KeyW' || e.code === 'KeyJ') jumpEnd(st, 'thrust');
  }
  function addFloat(st, text, x, y, color) {
    var host = st.content && st.content.querySelector('#eb-floats');
    if (!host) return;
    var el = document.createElement('div');
    el.className = 'bb-float';
    el.style.left = x + 'px';
    el.style.top = y + 'px';
    var span = document.createElement('span');
    span.style.color = color || '#ef4444';
    span.textContent = text;
    el.appendChild(span);
    host.appendChild(el);
    var timer = setTimeout(function () {
      if (el.parentNode) el.parentNode.removeChild(el);
      var k = st.floatTimers.indexOf(timer);
      if (k !== -1) st.floatTimers.splice(k, 1);
    }, 1300);
    st.floatTimers.push(timer);
    if (st.floatTimers.length > 24) clearTimeout(st.floatTimers.shift());
  }

  /* ------------------------------------------------------------------ */
  /* Canvas loop and sprites                                              */
  /* ------------------------------------------------------------------ */

  /* The arena backdrop is drawn by the battle loop and again by the short outro that plays
     after the fight ends (the loop stops then, but the characters still have to finish their
     victory and defeat animation). */
  function drawArenaBackdrop(st, ctx, ts, reduce) {
    var g = st.game;
    if (!g) return;
    ctx.fillStyle = g.sky; ctx.fillRect(0, 0, CANVAS_W, GROUND_Y);
    ctx.fillStyle = g.floor; ctx.fillRect(0, GROUND_Y, CANVAS_W, CANVAS_H - GROUND_Y);
    /* study-desk.webp: faint arena backdrop; parallax only when motion is allowed. */
    if (hasImage(art.desk)) {
      var dx = reduce ? 0 : (ts / 60) % 18;
      ctx.save(); ctx.globalAlpha = 0.16;
      ctx.drawImage(art.desk, -dx, 0, CANVAS_W + 18, GROUND_Y);
      ctx.restore();
    }
    ctx.strokeStyle = 'rgba(244,117,129,0.22)'; ctx.lineWidth = 1;
    var off = reduce ? 0 : (ts / 20) % 30;
    for (var i = -30; i < CANVAS_W + 30; i += 30) {
      ctx.beginPath(); ctx.moveTo(i - off, GROUND_Y); ctx.lineTo(i - off - 25, CANVAS_H); ctx.stroke();
    }
    ctx.strokeStyle = '#ef647c'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(0, GROUND_Y); ctx.lineTo(CANVAS_W, GROUND_Y); ctx.stroke();
  }

  /* A soft halo and a light rim behind the player. The arena backdrop is the same near-black
     gradient on every stage, and several shop colours are near black too, so the character
     carries its own light. Cheap on purpose: one radial gradient and one stroke, no
     shadowBlur, nothing to reset afterwards. */
  function drawPlayerGlow(ctx, p, bodyH) {
    var cx = p.x + p.width / 2, feet = p.y + p.height;
    /* the light belongs to the drawn figure, not to the empty top of the .fa box */
    var fh = Math.max(p.height, (bodyH || p.height) * AVATAR_FIGURE);
    var rx = Math.max(12, p.width * 0.95), ry = Math.max(12, fh * 0.62);
    var cy = feet - fh * 0.5;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(1, ry / rx);
    var grd = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
    grd.addColorStop(0, 'rgba(255,255,255,0.16)');
    grd.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = grd;
    ctx.beginPath(); ctx.arc(0, 0, rx, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    /* rim: a light edge around the body box, so the silhouette reads against the floor */
    ctx.save();
    ctx.strokeStyle = 'rgba(255,255,255,0.5)';
    ctx.lineWidth = 1.5;
    var rw = p.width + 4, rh = fh + 4;
    ctxRoundRect(ctx, cx - rw / 2, feet - rh + 2, rw, rh, Math.min(rw, rh) * 0.32);
    ctx.stroke();
    ctx.restore();
  }

  /* The player: the student's own Fresh avatar, drawn as DOM over the canvas, plus its
     ground shadow. The limb animation runs in CSS (see ensureStyle) from data-anim. */
  function drawPlayer(st, ctx, g, ts, t, reduce, flying) {
    var p = g.player;
    var k = avatarScale(st);
    var size = avatarFit(st, p);          /* px: the one number the transform and --fa-size share */
    var bodyH = size / k;                 /* the same box in canvas units */
    /* behind the body, and before anything is placed, so a broken stylesheet still leaves
       a lit figure on the floor rather than a capsule */
    drawPlayerGlow(ctx, p, bodyH);
    ctx.save();
    ctx.translate(p.x + p.width / 2, p.y + p.height / 2);
    ctx.rotate(p.rotation);
    /* Invincibility flash after a hit: short blink that always ends at full alpha.
       The DOM avatar's opacity is controlled by placeAvatar and restored to 1 once
       invincibility ends; the canvas blink only affects canvas-drawn fallbacks. */
    if (t < g.invincibleUntil) ctx.globalAlpha = reduce ? 0.6 : (Math.sin(t / 40) > 0 ? 0.35 : 0.85);
    var bob = p.isJumping || reduce ? 0 : Math.sin(ts / 80) * 2;
    /* the player is the student's Fresh avatar; the drawn scholar is the fallback for the
       moments before fresh-shop.js has loaded, and for a stylesheet that never arrived */
    var drawn = placeAvatar(st, p, bob, true, t < g.invincibleUntil, size);
    var scholar = false;
    if (!drawn) { drawScholar(ctx, bob, (bodyH * AVATAR_FIGURE) / SCHOLAR_UNITS, p.height / 2); scholar = true; }
    var body = drawn || scholar;
    var jet = false;
    /* the jetpack is worn on the body: on its own it is a capsule floating over the floor,
       which is exactly what the player looked like when the avatar failed to paint */
    if (body && hasJetpack()) { drawJetpack(ctx, bob, flying, reduce); jet = true; }
    ctx.restore();
    /* record the last draw for the battle test harness */
    st.playerLastDraw = {
      drawn: drawn,
      scholar: scholar,
      halo: true,
      body: body,
      jetpack: jet,
      avatarPx: drawn ? size : 0,
      arenaH: (st.canvas && st.canvas.clientHeight) || CANVAS_H,
      alpha: (t < g.invincibleUntil) ? 0.45 : 1,
      x: p.x, y: p.y, w: p.width, h: p.height,
      pose: drawn ? (st.avatarAnim || 'idle') : 'scholar',
      inside: p.x >= 0 && p.x + p.width <= CANVAS_W && p.y >= 0 && p.y + p.height <= CANVAS_H
    };
    var altitude = Math.max(0, GROUND_Y - p.height - p.y);
    var shadowScale = Math.max(0.28, 1 - altitude / 180);
    ctx.save();
    ctx.fillStyle = 'rgba(0,0,0,' + (0.35 * shadowScale).toFixed(2) + ')';
    ctx.beginPath();
    ctx.ellipse(p.x + p.width / 2, GROUND_Y + 4, 16 * shadowScale, 5 * shadowScale, 0, 0, Math.PI * 2);
    ctx.fill(); ctx.restore();
  }

  /* Boss pose for this frame: entrance drop, idle breathing and sway, wind-up lunge when it
     fires, a shake while it is being hit, and the defeat collapse. Pure maths on one sprite,
     so it costs nothing and holds 60fps. */
  function bossPose(g, t, reduce) {
    var a = { x: 0, y: 0, rot: 0, scale: 1, alpha: 1, flash: false };
    if (!g) return a;
    if (!reduce) {
      var age = t - (g.startedAt || t);
      if (age < 650) {
        var e = clamp(age / 650, 0, 1), ease = 1 - Math.pow(1 - e, 3);
        a.scale = 0.55 + 0.45 * ease;
        a.y = -22 * (1 - ease);
        a.alpha = 0.15 + 0.85 * ease;
      }
      a.y += Math.sin(t / 640) * 3.4;
      a.rot = Math.sin(t / 1450) * 0.05;
      a.scale *= 1 + Math.sin(t / 900) * 0.014;
      if (g.lungeUntil && g.lungeUntil > t) {
        var k = clamp(1 - (g.lungeUntil - t) / BOSS_LUNGE_MS, 0, 1);
        var punch = Math.sin(k * Math.PI);
        a.x = -30 * punch; a.rot -= 0.1 * punch; a.scale *= 1 + 0.06 * punch;
      }
      if (g.flash > 0 || (g.hitUntil && g.hitUntil > t)) {
        a.x += Math.sin(t / 22) * 5;
        a.rot += Math.sin(t / 18) * 0.05;
      }
    }
    a.flash = g.flash > 0;
    if (g.state === 'victory') {
      var dead = clamp((t - (g.endedAt || t)) / 900, 0, 1);
      a.scale *= 1 - 0.88 * dead;
      a.rot += reduce ? 0 : dead * Math.PI * 1.7;
      a.alpha = 1 - dead;
      a.y += dead * 12;
    } else if (g.state === 'gameover') {
      var loom = clamp((t - (g.endedAt || t)) / 900, 0, 1);
      if (!reduce) a.scale *= 1 + 0.08 * loom;
    }
    return a;
  }

  /* The boss is a character on its own: the cut-out (or the drawn glyph for the bosses that
     have no artwork) with a soft ground shadow under it. Never a rectangular picture. */
  function drawBoss(st, ctx, g, ts, t, reduce) {
    var a = bossPose(g, t, reduce);
    var useArt = g.stage % BOSSES.length === 1 && hasImage(art.kraken);
    var groundY = GROUND_Y + 2;
    var sc = Math.max(0.35, a.scale);

    ctx.save();
    ctx.fillStyle = 'rgba(0,0,0,' + (0.34 * a.alpha * sc).toFixed(2) + ')';
    ctx.beginPath();
    ctx.ellipse(BOSS_X + a.x, groundY + 4, 62 * sc, 9 * sc, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.globalAlpha = a.alpha;
    ctx.translate(BOSS_X + a.x, groundY + a.y);
    ctx.rotate(a.rot);
    ctx.scale(a.scale, a.scale);
    if (a.flash) ctx.filter = 'brightness(2.4) saturate(.35)';
    if (useArt) {
      var nw = art.kraken.naturalWidth || 1, nh = art.kraken.naturalHeight || 1;
      var bh = 146, bw = bh * nw / nh;
      if (bw > 220) { bw = 220; bh = bw * nh / nw; }   /* never spill out of the arena */
      ctx.drawImage(art.kraken, -bw / 2, -bh, bw, bh);
    } else {
      ctx.font = '92px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
      ctx.fillText(g.boss.icon, 0, 0);
    }
    ctx.restore();
    if (g.flash > 0) g.flash--;
  }

  /* After victory or defeat the fight loop stops, but the characters still finish their pose.
     This short loop keeps drawing the scene for BOSS_OUTRO_MS, then hands over to the overlay. */
  function startOutro(st) {
    stopLoop(st);
    var g = st.game, canvas = st.canvas, ctx = st.ctx;
    if (!g || !canvas || !ctx || st.destroyed) return;
    stopOutro(st);
    var end = now() + BOSS_OUTRO_MS;
    function step(ts) {
      st.outro = 0;
      var gg = st.game;
      if (!gg || st.destroyed || st.screen !== 'battle') return;
      var t = now();
      ctx.save();
      drawArenaBackdrop(st, ctx, ts, st.reduce);
      drawPlayer(st, ctx, gg, ts, t, st.reduce, false);
      drawBoss(st, ctx, gg, ts, t, st.reduce);
      ctx.restore();
      if (t < end) st.outro = requestAnimationFrame(step);
    }
    st.outro = requestAnimationFrame(step);
  }
  function stopOutro(st) {
    if (st.outro) { cancelAnimationFrame(st.outro); st.outro = 0; }
    if (st.outroTimer) { clearTimeout(st.outroTimer); st.outroTimer = 0; }
  }

  function startLoop(st) {
    var g = st.game;
    if (!g || st.screen !== 'battle' || g.state !== 'playing' || st.raf || st.destroyed) return;
    st.lastTs = 0;
    st.raf = requestAnimationFrame(function (ts) { frame(st, ts); });
  }
  function stopLoop(st) {
    if (st.raf) { cancelAnimationFrame(st.raf); st.raf = 0; }
    st.lastTs = 0;
  }
  function frame(st, ts) {
    st.raf = 0;
    var g = st.game;
    if (!g || st.screen !== 'battle' || g.state !== 'playing' || st.destroyed) return;
    var canvas = st.canvas, ctx = st.ctx;
    if (!canvas || !ctx || !document.body || !document.body.contains(canvas)) { stopLoop(st); return; }
    var dt = st.lastTs ? clamp((ts - st.lastTs) / 16.6667, 0.2, 2) : 1;
    st.lastTs = ts;
    var t = now(), i, j, reduce = st.reduce;

    ctx.save();
    /* No screen shake under prefers-reduced-motion. */
    if (g.shake > 0 && !reduce) {
      ctx.translate((Math.random() - 0.5) * g.shake, (Math.random() - 0.5) * g.shake);
      g.shake *= 0.85;
      if (g.shake < 0.5) g.shake = 0;
    } else g.shake = 0;
    if (g.ghostHp > g.bossHp) g.ghostHp = Math.max(g.bossHp, g.ghostHp - 1.8 * dt);

    drawArenaBackdrop(st, ctx, ts, reduce);

    var p = g.player;
    var flying = g.jetpackActive && t < g.jetpackEnd;
    if (g.jetpackActive && !flying) { g.jetpackActive = false; g.jetpackCooldownEnd = t + 7000; }
    if (g.holdStart && !g.holdTriggered && t - g.holdStart > JETPACK_HOLD_MS) {
      g.holdTriggered = true;
      if (hasJetpack()) handleJetpack(st);
      else addFloat(st, '🚀 Hold to Fly! Get Jetpack in Shop (' + JETPACK_COST + '✦)', p.x, p.y - 25, '#fbbf24');
    }
    if (flying) {
      if (p.y > 72) p.vy = Math.max(-5.5, p.vy - 1.2 * dt);
      else p.vy = reduce ? 0 : Math.sin(t / 140) * 0.9;
      p.isJumping = true;
      p.y += p.vy * dt;
      if (p.y < 35) { p.y = 35; p.vy = 0; }
      p.rotation = reduce ? 0 : Math.sin(t / 180) * 0.08;
    } else {
      p.vy += 0.65 * dt;
      p.y += p.vy * dt;
      if (p.y >= GROUND_Y - p.height) {
        p.y = GROUND_Y - p.height; p.vy = 0; p.isJumping = false; p.rotation = 0;
      } else p.rotation = p.vy * 0.03;
    }
    /* the avatar runs whenever its feet actually move (walk cycle); the arena keeps p.x fixed
       today, so this also feeds the run-in on entrance */
    if (st.lastPX != null && Math.abs(p.x - st.lastPX) > 0.05) st.moveUntil = t + 160;
    st.lastPX = p.x;

    drawPlayer(st, ctx, g, ts, t, reduce, flying);

    drawBoss(st, ctx, g, ts, t, reduce);

    var bossX = BOSS_X, bossY = BOSS_Y;

    if (t - g.lastBossAttack >= g.cadence()) {
      g.lastBossAttack = t;
      g.lungeUntil = t + BOSS_LUNGE_MS;
      sBossAttack(st);
      spawnAttack(st);
      if (g.diff === 'nightmare' && Math.random() < 0.2) g.pendingSalvo = t + 1400;
    }
    if (g.pendingSalvo && t >= g.pendingSalvo) {
      g.pendingSalvo = 0;
      spawnAttack(st, Math.random() < 0.5 ? 'high' : 'low');
    }

    for (i = g.attacks.length - 1; i >= 0; i--) {
      var ba = g.attacks[i];
      ba.x += ba.vx * dt;
      ba.rotation += 0.12 * dt;
      if (ba.tier === 'wave') ba.y = ba.baseY + Math.sin((CANVAS_W - ba.x) * ba.waveFreq) * ba.waveAmp;
      drawAttack(ctx, ba, g);
      if (t >= g.invincibleUntil) {
        var pHurt = { x: p.x + 8, y: p.y + 6, w: p.width - 16, h: p.height - 12 };
        var bHit = { x: ba.x + 4, y: ba.y + 4, w: ba.width - 8, h: ba.height - 8 };
        if (pHurt.x < bHit.x + bHit.w && pHurt.x + pHurt.w > bHit.x &&
            pHurt.y < bHit.y + bHit.h && pHurt.y + pHurt.h > bHit.y) {
          g.attacks.splice(i, 1);
          g.invincibleUntil = t + 850;
          st.hitUntil = t + 520;   /* the avatar flinches */
          sHit(st);
          var armour = getArmour(), dmg = armour.damagePerHit;
          if (g.playerHp - dmg > 0) {
            g.playerHp -= dmg;
          } else if (g.lives > 0) {
            g.lives--; g.playerHp = g.maxPlayerHp;
            addFloat(st, 'Extra life used', 150, 100, '#10b981');
          } else {
            g.playerHp = 0;
            endGame(st); ctx.restore(); return;
          }
          addFloat(st, '-' + dmg + ' HP! (Armour: ' + armour.name + ')', p.x, p.y - 12, '#ef4444');
          continue;
        }
      }
      if (ba.x + ba.width < 0) { g.attacks.splice(i, 1); g.score += 15; }
    }

    for (i = g.shots.length - 1; i >= 0; i--) {
      var shot = g.shots[i];
      shot.x += shot.vx * dt;
      ctx.save();
      ctx.fillStyle = shot.color; ctx.shadowColor = shot.color; ctx.shadowBlur = reduce ? 0 : 10;
      ctx.beginPath(); ctx.arc(shot.x, shot.y, 6, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      var deflected = false;
      for (j = g.attacks.length - 1; j >= 0; j--) {
        var enemy = g.attacks[j];
        var dx = shot.x - (enemy.x + enemy.width / 2), dy = shot.y - (enemy.y + enemy.height / 2);
        if (Math.sqrt(dx * dx + dy * dy) < 24) {
          g.attacks.splice(j, 1); g.shots.splice(i, 1);
          sHit(st);
          addFloat(st, 'DEFLECTED! 💥', enemy.x, enemy.y - 12, '#38bdf8');
          g.score += 30; deflected = true; break;
        }
      }
      if (deflected) continue;
      if (shot.x >= bossX - 25) {
        g.shots.splice(i, 1);
        sBossHurt(st);
        var hitDamage = Math.round(18 * studyBonus().damage);
        g.bossHp = Math.max(0, g.bossHp - hitDamage);
        g.flash = reduce ? 0 : 3; g.hitUntil = t + 280; g.score += 35;
        addFloat(st, '-' + hitDamage + ' Hit!', bossX - 20, bossY - 20, '#38bdf8');
        if (g.bossHp <= 0) { finishStage(st); ctx.restore(); return; }
        continue;
      }
      if (shot.x > CANVAS_W) g.shots.splice(i, 1);
    }

    if (t - g.lastQuestion >= g.attackInterval()) {
      g.lastQuestion = t;
      triggerQuestion(st, false);
      ctx.restore(); return;
    }
    if (t - g.lastHud > 200) { g.lastHud = t; renderHud(st); }
    ctx.restore();
    st.raf = requestAnimationFrame(function (next) { frame(st, next); });
  }

  var AV_SKINS = {
    'skin-1': '#F7D0B3', 'skin-2': '#E8B18A', 'skin-3': '#D19C74',
    'skin-4': '#A76E43', 'skin-5': '#7B4B27', 'skin-6': '#4B2810',
    'skin-7': '#38BDF8', 'skin-8': '#FDE047', 'skin-9': '#0F0A1E'
  };
  var AV_HAIR = {
    'hair-1': ['#2B2118'], 'hair-2': ['#171717'], 'hair-3': ['#451A03'],
    'hair-4': ['#3B2219'], 'hair-5': ['#1C1917'], 'hair-6': ['#0A0A0A'],
    'hair-7': ['#DC2626'], 'hair-8': ['#78350F'], 'hair-9': ['#F1F5F9'],
    'hair-10': ['#06B6D4'], 'hair-11': ['#B91C1C'], 'hair-12': ['#E2E8F0'],
    'hair-13': ['#CBD5E1', '#FDE047'], 'hair-14': ['#2E1065', '#A78BFA'],
    'hair-15': ['#22D3EE']
  };
  var AV_TOP = {
    'top-1': ['#F8FAFC', '#CBD5E1'], 'top-2': ['#0F2042', '#F59E0B'],
    'top-3': ['#881337', '#FDE68A'], 'top-4': ['#047857', '#FEF08A'],
    'top-5': ['#0284C7', '#FFFFFF'], 'top-6': ['#78350F', '#451A03'],
    'top-7': ['#7C3AED', '#C4B5FD'], 'top-8': ['#1E293B', '#FBBF24'],
    'top-9': ['#991B1B', '#FDE047'], 'top-10': ['#06B6D4', '#A855F7'],
    'top-11': ['#312E81', '#E0E7FF'], 'top-12': ['#064E3B', '#FDE68A'],
    'top-13': ['#0F172A', '#22D3EE'], 'top-14': ['#1C1917', '#FDE047'],
    'top-15': ['#0E7490', '#67E8F9']
  };
  var AV_BOTTOM = {
    'bot-1': ['#334155'], 'bot-2': ['#1E293B'], 'bot-3': ['#2563EB'],
    'bot-4': ['#D97706'], 'bot-5': ['#991B1B', '#1E293B'],
    'bot-6': ['#0F172A', '#38BDF8'], 'bot-7': ['#3F6212'], 'bot-8': ['#78350F'],
    'bot-9': ['#020617', '#E2E8F0'], 'bot-10': ['#0369A1', '#06B6D4'],
    'bot-11': ['#111827', '#E2E8F0'], 'bot-12': ['#991B1B', '#111827'],
    'bot-13': ['#1E293B', '#38BDF8'], 'bot-14': ['#422006', '#FBBF24'],
    'bot-15': ['#334E68', '#E2E8F0']
  };
  var AV_SHOE = {
    'shoe-1': ['#1E293B'], 'shoe-2': ['#F8FAFC'], 'shoe-3': ['#B45309'],
    'shoe-4': ['#DC2626', '#111827'], 'shoe-5': ['#09090B'],
    'shoe-6': ['#E2E8F0', '#3B82F6'], 'shoe-7': ['#4C0519'],
    'shoe-8': ['#CA8A04', '#FEF08A'], 'shoe-9': ['#0284C7', '#38BDF8'],
    'shoe-10': ['#38BDF8', '#F0FDFA'], 'shoe-11': ['#0B0B0F'],
    'shoe-12': ['#7F1D1D', '#FDE68A'], 'shoe-13': ['#082F49', '#38BDF8'],
    'shoe-14': ['#1F2937', '#F97316'], 'shoe-15': ['#134E4A', '#34D399']
  };
  function ctxRoundRect(ctx, x, y, w, h, r) {
    var rr = typeof r === 'number' ? r : (r && r[0]) || 0;
    ctx.beginPath();
    if (ctx.roundRect) { ctx.roundRect(x, y, w, h, rr); return; }
    ctx.moveTo(x + rr, y);
    ctx.lineTo(x + w - rr, y); ctx.quadraticCurveTo(x + w, y, x + w, y + rr);
    ctx.lineTo(x + w, y + h - rr); ctx.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
    ctx.lineTo(x + rr, y + h); ctx.quadraticCurveTo(x, y + h, x, y + h - rr);
    ctx.lineTo(x, y + rr); ctx.quadraticCurveTo(x, y, x + rr, y);
    ctx.closePath();
  }
  /* ------------------------------------------------------------------ */
  /* The player is the student's Fresh avatar from the main site          */
  /* ------------------------------------------------------------------ */
  /* fresh-shop.js turns any host element into the avatar the student wears, and injects
     fresh-avatar.css itself. It sits at the repo root, above the subject folders, and is
     fetched the first time a battle arena opens — never on a plain page load. */
  var SHOP_SRC = '../../../fresh-shop.js?v=3';
  var AVATAR_CSS_SRC = '../../../fresh-avatar.css?v=6';
  var AVATAR_UNITS = 118;  /* avatar box height in canvas units (the player box is 48) */
  var SCHOLAR_UNITS = 47;  /* the drawn scholar's natural height, so it can be fitted to the box */
  var AVATAR_FIGURE = 0.7; /* the drawn figure fills the lower ~70% of the .fa box */
  var AVATAR_MIN_PX = 84;  /* floor in px: below this the player stops reading on a phone */
  var AVATAR_MIN_BOX = 8;  /* a painted avatar smaller than this is not on screen at all */
  var AVATAR_CHECK_MS = 1000;
  var AVATAR_RETRY_MS = 5000;
  var AVATAR_GLOW = 'drop-shadow(0 0 5px rgba(255,255,255,.65)) drop-shadow(0 0 2px rgba(255,255,255,.45))';
  var shopState = 0, shopWaiters = [];
  var avatarCssHealed = false;

  /* canvas units per CSS pixel, and back */
  function avatarScale(st) {
    var w = st.canvas && st.canvas.clientWidth ? st.canvas.clientWidth : CANVAS_W;
    return w / CANVAS_W;
  }
  /* One number for the transform and for --fa-size; they must never diverge. Floored so the
     avatar stays readable on a 390px phone, then clamped so the head never leaves the top of
     the canvas while the player flies. */
  function avatarFit(st, p) {
    var k = avatarScale(st);
    var size = AVATAR_UNITS * k;
    if (size < AVATAR_MIN_PX) size = AVATAR_MIN_PX;
    var room = (p.y + p.height) * k - 4;
    if (room > 0 && size > room) size = room;
    return Math.max(0, Math.round(size));
  }
  /* What is actually on screen, not what we believe we painted. The host is the .fa box itself
     (width and height come from --fa-size), so a box far smaller than the size we asked for
     means the stylesheet only half-applied. */
  function avatarBoxOk(host, sizePx) {
    if (!host || typeof host.getBoundingClientRect !== 'function') return false;
    var box = host.getBoundingClientRect();
    if (!box || box.width < AVATAR_MIN_BOX || box.height < AVATAR_MIN_BOX) return false;
    if (sizePx > 0 && box.width < sizePx * 0.5) return false;
    return true;
  }
  /* fresh-shop.js adds fresh-avatar.css with no onerror handler, so a failed, blocked or
     stale load leaves every .fa-* box at 0x0 and nothing retries. Add our own copy exactly
     once and repaint; fresh-shop.js itself stays untouched. */
  function healAvatarCss() {
    if (avatarCssHealed) return;
    avatarCssHealed = true;
    try {
      if (document.querySelector && document.querySelector('link[data-bb-avatar-css]')) return;
      var link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = AVATAR_CSS_SRC;
      link.setAttribute('data-bb-avatar-css', '1');
      (document.head || document.documentElement).appendChild(link);
    } catch (e) { /* the scholar fallback takes over */ }
  }
  /* Relative luminance of a shop colour, so only the near-black palettes are brightened
     inside the arena. Returns null when the value cannot be parsed. */
  function avatarLuma(colour) {
    var raw = String(colour == null ? '' : colour).trim(), r, g, b;
    var hex = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(raw);
    if (hex) {
      var h = hex[1];
      if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
      r = parseInt(h.slice(0, 2), 16); g = parseInt(h.slice(2, 4), 16); b = parseInt(h.slice(4, 6), 16);
    } else {
      var rgb = /^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/i.exec(raw);
      if (!rgb) return null;
      r = parseFloat(rgb[1]); g = parseFloat(rgb[2]); b = parseFloat(rgb[3]);
      if (!isFinite(r) || !isFinite(g) || !isFinite(b)) return null;
    }
    function lin(v) { v = v / 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }
    return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
  }
  function faColour(host) {
    try {
      var cs = window.getComputedStyle ? window.getComputedStyle(host) : null;
      return cs && cs.getPropertyValue ? (cs.getPropertyValue('--fa-c') || '') : '';
    } catch (e) { return ''; }
  }
  /* Midnight, Void, Obsidian and Charcoal vanish against the arena backdrop; brighten them
     here only, so the shop page keeps the exact colours it has today. */
  function avatarFilter(host) {
    var lum = avatarLuma(faColour(host));
    return lum !== null && lum < 0.35 ? AVATAR_GLOW + ' brightness(1.35) saturate(1.05)' : AVATAR_GLOW;
  }

  function withShop(fn) {
    if (window.FreshShop) { fn(); return; }
    shopWaiters.push(fn);
    if (shopState) return;
    shopState = 1;
    var s = document.createElement('script');
    s.src = SHOP_SRC; s.async = true;
    s.onload = function () {
      shopState = 2;
      var q = shopWaiters; shopWaiters = [];
      for (var i = 0; i < q.length; i++) { try { q[i](); } catch (e) {} }
    };
    s.onerror = function () { shopState = 3; shopWaiters = []; };
    (document.head || document.documentElement).appendChild(s);
  }

  function avatarHost(st) {
    /* renderBattle rebuilds #eb-arena on every new fight, so a cached host whose parentNode is
       the *old* arena is detached from the document: it measures 0x0 and paints nothing. Only
       reuse the host while it is still a child of the arena that is on screen right now. */
    var arena = st.content ? st.content.querySelector('#eb-arena') : null;
    if (!arena) return null;
    if (st.avatarHost && st.avatarHost.parentNode === arena) return st.avatarHost;
    var host = document.createElement('div');
    host.className = 'bb-avatar';
    host.hidden = true;
    host.setAttribute('aria-hidden', 'true');
    arena.appendChild(host);
    st.avatarHost = host;
    st.avatarPainted = false;
    st.avatarT = st.avatarS = st.avatarO = '';
    st.avatarCheckAt = 0;
    st.avatarRetryAt = 0;
    return host;
  }

  /* a small face crop of the student's own avatar for the info bar (replaces the old emoji) */
  function faceHost(st) {
    if (st.faceHost) return st.faceHost;
    var host = document.createElement('div');
    host.className = 'bb-face';
    host.setAttribute('aria-hidden', 'true');
    st.faceHost = host;
    paintFace(st);
    return host;
  }
  /* a light ring with a plain silhouette: what the info bar shows when the avatar itself
     cannot paint, so the "Your avatar" row never looks broken */
  var FACE_FALLBACK = '<svg class="bb-face-empty" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">' +
    '<circle cx="12" cy="12" r="10.4" fill="none" stroke="rgba(19,44,39,.34)" stroke-width="1.6"/>' +
    '<circle cx="12" cy="9.4" r="3.3" fill="rgba(19,44,39,.42)"/>' +
    '<path d="M5.9 19.8a6.3 6.3 0 0 1 12.2 0z" fill="rgba(19,44,39,.42)"/></svg>';
  function faceFallback(st) {
    var host = st.faceHost;
    if (!host) return false;
    /* compare the content, not a flag: a retry that repaints the avatar wipes this node, and a
       sticky flag would leave the row blank for the rest of the battle */
    if (host.innerHTML === FACE_FALLBACK) return false;
    st.faceEmpty = true;
    st.facePainted = false;
    try { host.innerHTML = FACE_FALLBACK; } catch (e) { return false; }
    return true;
  }
  function paintFace(st) {
    var host = st.faceHost;
    if (!host || !window.FreshShop || !window.FreshShop.avatar) { faceFallback(st); return false; }
    try { window.FreshShop.avatar(host, null, { motion: 'none', backdrop: false }); }
    catch (e) { faceFallback(st); return false; }
    /* same trap as the arena avatar: painted is not the same as visible */
    if (!avatarBoxOk(host)) { faceFallback(st); return false; }
    st.facePainted = true;
    st.faceEmpty = false;
    return true;
  }

  /* paint once: the worn look only changes in the main shop, never mid battle */
  function paintAvatar(st) {
    var host = avatarHost(st);
    if (!host || !window.FreshShop || !window.FreshShop.avatar) return false;
    /* backdrop:false — the character alone. No tile, frame, rounded box or shop backdrop behind
       it: the arena behind the avatar is the battle scene, never a card. Outfit, hat, extras and
       pet are all still worn and drawn. */
    try { window.FreshShop.avatar(host, null, { motion: 'none', backdrop: false }); } catch (e) { return false; }
    st.avatarPainted = true;
    /* measure on the next frame, not a second later: an unstyled avatar is invisible now */
    st.avatarCheckAt = 0;
    if (!st.avatarBorn) st.avatarBorn = now();
    /* inline, because the brighten depends on the equipped colour; identical to the CSS rule
       for light colours, and it survives a missing stylesheet too */
    try { host.style.filter = avatarFilter(host); } catch (e) {}
    return true;
  }

  /* Which pose the avatar is in. The limb keyframes live in the injected stylesheet below. */
  function avatarPose(st, p) {
    var g = st.game, t = now();
    if (!g) return 'idle';
    if (g.state === 'victory') return 'win';
    if (g.state === 'gameover') return 'lose';
    if (t < (st.shootUntil || 0)) return 'shoot';
    if (t < (st.hitUntil || 0)) return 'hit';
    if (p.isJumping) return 'jump';
    if (t < (st.moveUntil || 0)) return 'run';
    if (st.avatarBorn && t - st.avatarBorn < 620) return 'run';   /* runs in from the left */
    return 'idle';
  }

  /* The avatar was painted once but measured too small — usually a stylesheet that was still
     loading when the first frame ran. The DOM is already built, so re-measuring (one layout
     read on the check tick) recovers in a second instead of waiting for the 5s repaint. */
  function avatarRemeasure(st, sizePx, t) {
    var host = st.avatarHost;
    if (!host || !host.firstChild) return false;
    /* nothing to measure while the arena has no layout (a question round replaces it) */
    if (!st.canvas || !st.canvas.clientWidth) return false;
    /* fresh-shop.js adds fresh-avatar.css at the same moment it paints, so on a cold load the
       first box is always 0x0. Watch closely for the first 1.5s, then fall back to the tick. */
    var grace = st.avatarBorn ? t - st.avatarBorn < 1500 : false;
    if (!grace && t < (st.avatarCheckAt || 0)) return false;
    st.avatarCheckAt = t + AVATAR_CHECK_MS;
    host.hidden = false;
    if (!avatarBoxOk(host, sizePx)) { host.hidden = true; return false; }
    st.avatarPainted = true;
    st.avatarRetryAt = 0;
    st.avatarT = '';   /* the transform was written while hidden: write it again */
    return true;
  }

  /* Keep it on the player's feet. One transform per frame, written only when it changes.
     Returns true only when the avatar is really on screen: painted is not the same as visible. */
  function placeAvatar(st, p, bob, show, dim, sizePx) {
    var host = st.avatarHost;
    if (!show) {
      if (host && !host.hidden) host.hidden = true;
      return false;
    }
    var t = now();
    var k = avatarScale(st);
    var size = sizePx > 0 ? sizePx : avatarFit(st, p);
    if (!st.avatarPainted) {
      if (t < (st.avatarRetryAt || 0)) {
        /* one paint every five seconds at most, but a cheap re-measure in between */
        if (!avatarRemeasure(st, size, t)) return false;
      } else if (!paintAvatar(st)) {
        st.avatarRetryAt = t + AVATAR_RETRY_MS;
        return false;
      }
    }
    host = st.avatarHost;
    if (!host) return false;
    if (host.hidden) host.hidden = false;
    /* Measure what is actually on screen. A missing or stale fresh-avatar.css leaves the host
       at 0x0 (its width only comes from .fa{width:var(--fa-size)}), and the old code returned
       true regardless — which is how the student ended up with a jetpack and no player.
       Skip the judgement entirely while the arena itself has no layout (a question round
       replaces it), or a hidden arena would read as a broken stylesheet. */
    var laidOut = !!(st.canvas && st.canvas.clientWidth > 0);
    if (laidOut && t >= (st.avatarCheckAt || 0)) {
      st.avatarCheckAt = t + AVATAR_CHECK_MS;
      if (!avatarBoxOk(host, size)) {
        st.avatarPainted = false;
        st.avatarRetryAt = t + AVATAR_RETRY_MS;
        host.hidden = true;
        healAvatarCss();
        if (!st.avatarWarned) {
          st.avatarWarned = true;
          try { console.warn('[boss] avatar stylesheet missing — drawing the scholar instead'); } catch (e) {}
        }
        faceFallback(st);
        return false;
      }
      st.avatarRetryAt = 0;
    }
    /* entrance: the avatar runs in from the left edge over 620ms (visual only, p.x never moves) */
    var run = st.avatarBorn ? clamp((now() - st.avatarBorn) / 620, 0, 1) : 1;
    var slide = run < 1 ? -1 * (1 - run) * (1 - run) * 150 : 0;
    var t2 = 'translate3d(' + (((p.x + p.width / 2) * k - size / 2) + slide * k).toFixed(1) + 'px,' +
      ((p.y + p.height) * k - size + bob * k).toFixed(1) + 'px,0) rotate(' + (p.rotation || 0).toFixed(3) + 'rad)';
    if (t2 !== st.avatarT) { st.avatarT = t2; host.style.transform = t2; }
    var s = size.toFixed(1) + 'px';
    if (s !== st.avatarS) { st.avatarS = s; host.style.setProperty('--fa-size', s); }
    var o = dim ? '0.45' : '1';
    /* Always restore full alpha once invincibility ends: never leave the avatar
       dimmed after a hit. Force the write so a stale cached value cannot keep
       the player invisible. */
    if (o !== st.avatarO || (o === '1' && host.style.opacity !== '1')) { st.avatarO = o; host.style.opacity = o; }
    var pose = avatarPose(st, p);
    if (pose !== st.avatarAnim) { st.avatarAnim = pose; host.dataset.anim = pose; }
    return true;
  }

  /* The drawn scholar is the fallback body. It is fitted to the avatar box (same height, feet
     on the hitbox floor) so the halo and rim around that box belong to it, and so it reads as
     a player rather than a stick. */
  function drawScholar(ctx, bob, scale, anchorY) {
    var s = scale > 0 ? scale : 1;
    ctx.save();
    /* the scholar's own feet sit at +22 units; put them on the player's floor */
    ctx.translate(0, (anchorY || 0) - 22 * s);
    if (Math.abs(s - 1) >= 0.001) ctx.scale(s, s);
    drawScholarBody(ctx, bob);
    ctx.restore();
  }
  function drawScholarBody(ctx, bob) {
    var custom = storeGet('avatar_customization', {}) || {};
    var skin = AV_SKINS[custom.skinToneId] || AV_SKINS['skin-1'];
    var hair = AV_HAIR[custom.hairId] || AV_HAIR['hair-1'];
    var top = AV_TOP[custom.topId] || AV_TOP['top-1'];
    var bottom = AV_BOTTOM[custom.bottomId] || AV_BOTTOM['bot-1'];
    var shoe = AV_SHOE[custom.shoeId] || AV_SHOE['shoe-1'];
    var hairColor = hair[0], hairDark = hair[1] || 'rgba(0,0,0,0.4)';
    var hy = bob, angle, bx, by, i, coils;

    ctx.fillStyle = bottom[0];
    ctx.fillRect(-8, 6 + bob, 6, 14); ctx.fillRect(2, 6 + bob, 6, 14);
    if (bottom[1]) {
      ctx.fillStyle = bottom[1];
      ctx.fillRect(-8, 17 + bob, 6, 2); ctx.fillRect(2, 17 + bob, 6, 2);
    }
    ctx.fillStyle = shoe[0];
    ctx.fillRect(-9, 18 + bob, 8, 4); ctx.fillRect(1, 18 + bob, 8, 4);
    if (shoe[1]) {
      ctx.fillStyle = shoe[1];
      ctx.fillRect(-9, 21 + bob, 8, 1); ctx.fillRect(1, 21 + bob, 8, 1);
    }
    ctx.fillStyle = top[0];
    ctxRoundRect(ctx, -10, -8 + bob, 20, 16, 4);
    ctx.fill();
    ctx.fillStyle = '#166534';
    ctx.fillRect(-2, -7 + bob, 4, 14);
    if (top[1]) { ctx.fillStyle = top[1]; ctx.fillRect(-2, -7 + bob, 4, 3); }
    ctx.fillStyle = skin;
    ctx.beginPath(); ctx.arc(0, -14 + bob, 9, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#0F172A';
    ctx.beginPath(); ctx.arc(3, -15 + bob, 1.6, 0, Math.PI * 2); ctx.fill();

    ctx.fillStyle = hairColor;
    switch (custom.hairId) {
      case 'hair-1':
        ctx.beginPath(); ctx.ellipse(0, -16 + hy, 9.3, 6.9, 0, Math.PI, 0); ctx.fill();
        ctx.fillStyle = hairDark; ctx.fillRect(-4.6, -22.6 + hy, 1.7, 5.6);
        break;
      case 'hair-2':
        ctxRoundRect(ctx, -8.6, -22.4 + hy, 17.2, 5.6, 2.4); ctx.fill();
        ctx.fillRect(-8.6, -18 + hy, 17.2, 2.4);
        break;
      case 'hair-3':
        coils = [[-8, -16, 3.6], [-4.6, -20.4, 3.8], [0.2, -22.4, 4], [4.9, -20.4, 3.8], [8.8, -16.2, 3.5]];
        for (i = 0; i < coils.length; i++) {
          ctx.beginPath(); ctx.arc(coils[i][0], coils[i][1] + hy, coils[i][2], 0, Math.PI * 2); ctx.fill();
        }
        ctx.beginPath(); ctx.ellipse(0, -13.4 + hy, 9.3, 4.7, 0, Math.PI, 0); ctx.fill();
        break;
      case 'hair-4':
        ctx.beginPath(); ctx.ellipse(0, -16 + hy, 9.2, 6.3, 0, Math.PI, 0); ctx.fill();
        ctx.beginPath(); ctx.moveTo(-8.4, -17.2 + hy);
        ctx.quadraticCurveTo(-1, -27.5 + hy, 10, -19.5 + hy);
        ctx.quadraticCurveTo(2.5, -22.4 + hy, -8.4, -13.6 + hy);
        ctx.closePath(); ctx.fill();
        break;
      case 'hair-5':
        ctx.beginPath(); ctx.ellipse(0, -16 + hy, 9, 6.7, 0, Math.PI, 0); ctx.fill();
        ctx.beginPath(); ctx.moveTo(8.3, -17.6 + hy);
        ctx.quadraticCurveTo(14.5, -13 + hy, 11.2, -2.5 + hy);
        ctx.quadraticCurveTo(8.6, -10.5 + hy, 5.4, -14 + hy);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#BE123C';
        ctx.beginPath(); ctx.ellipse(8.3, -18 + hy, 2.4, 1.5, 0.3, 0, Math.PI * 2); ctx.fill();
        break;
      case 'hair-6':
        ctxRoundRect(ctx, -7.6, -25 + hy, 15.2, 9.6, 3); ctx.fill();
        coils = [[-5.4, -24.6, 2.4], [0, -25.9, 2.6], [5.4, -24.6, 2.4]];
        for (i = 0; i < coils.length; i++) {
          ctx.beginPath(); ctx.arc(coils[i][0], coils[i][1] + hy, coils[i][2], 0, Math.PI * 2); ctx.fill();
        }
        break;
      case 'hair-7':
        ctx.beginPath(); ctx.ellipse(0, -15 + hy, 9.2, 5.2, 0, Math.PI, 0); ctx.fill();
        ctx.beginPath(); ctx.moveTo(-9.4, -16.6 + hy);
        for (i = 0; i < 6; i++) {
          ctx.lineTo([-7.2, -4.4, -1.6, 1.4, 4.2, 7.1][i] + 1, (-22.5 - (i % 2) * 4) + hy);
          ctx.lineTo([-7.2, -4.4, -1.6, 1.4, 4.2, 7.1][i] + 2.2, -16.6 + hy);
        }
        ctx.closePath(); ctx.fill();
        break;
      case 'hair-8':
        ctx.beginPath(); ctx.ellipse(0, -15.5 + hy, 9.2, 6.1, 0, Math.PI, 0); ctx.fill();
        for (i = 0; i <= 10; i++) {
          angle = Math.PI - (i / 10) * Math.PI;
          bx = Math.cos(angle) * 7.5;
          by = -15.5 + hy - Math.sin(angle) * 6.1;
          ctx.beginPath(); ctx.arc(bx, by, 1.5, 0, Math.PI * 2);
          ctx.fillStyle = i % 2 === 0 ? hairDark : hairColor; ctx.fill();
        }
        ctx.fillStyle = hairColor;
        break;
      case 'hair-9':
        ctx.beginPath(); ctx.ellipse(0, -16 + hy, 9.5, 7.1, 0, Math.PI, 0); ctx.fill();
        ctx.fillRect(-9.6, -15 + hy, 4.5, 16); ctx.fillRect(5.1, -15 + hy, 4.5, 16);
        break;
      case 'hair-10':
        ctx.beginPath(); ctx.ellipse(0, -14.8 + hy, 9.2, 4.8, 0, Math.PI, 0); ctx.fill();
        ctx.beginPath(); ctx.moveTo(-2.6, -17 + hy);
        ctx.lineTo(-2.2, -27.5 + hy); ctx.lineTo(0, -20.5 + hy);
        ctx.lineTo(2.2, -29 + hy); ctx.lineTo(4.4, -17 + hy);
        ctx.closePath(); ctx.fill();
        break;
      case 'hair-11':
        ctx.beginPath(); ctx.ellipse(0, -16 + hy, 9.3, 6.6, 0, Math.PI, 0); ctx.fill();
        ctx.beginPath(); ctx.moveTo(-9.2, -16 + hy);
        ctx.quadraticCurveTo(-2, -25 + hy, 10.2, -19 + hy);
        ctx.lineTo(10.2, -16 + hy);
        ctx.quadraticCurveTo(0, -20.8 + hy, -9.2, -12.6 + hy);
        ctx.closePath(); ctx.fill();
        break;
      case 'hair-12':
        ctxRoundRect(ctx, -8.8, -22.6 + hy, 17.6, 6.4, 1.6); ctx.fill();
        ctx.fillRect(-8.8, -17.6 + hy, 17.6, 2.2);
        break;
      case 'hair-13':
        ctx.beginPath(); ctx.ellipse(0, -16.4 + hy, 9.4, 6.8, 0, Math.PI, 0); ctx.fill();
        ctx.beginPath(); ctx.moveTo(-9, -18.5 + hy);
        ctx.quadraticCurveTo(-4.5, -25.5 + hy, 0.5, -19.5 + hy);
        ctx.quadraticCurveTo(5.5, -25.5 + hy, 9.4, -18 + hy);
        ctx.lineTo(9.4, -15.5 + hy);
        ctx.quadraticCurveTo(4.5, -20.5 + hy, 0.5, -15 + hy);
        ctx.quadraticCurveTo(-4.5, -20.5 + hy, -9, -14.5 + hy);
        ctx.closePath(); ctx.fill();
        break;
      case 'hair-14':
        coils = [[-8.4, -15.6, 3.4], [-5.2, -20, 3.9], [-0.8, -22.2, 4.2], [3.8, -20.4, 4], [8, -15.8, 3.6]];
        for (i = 0; i < coils.length; i++) {
          ctx.beginPath(); ctx.arc(coils[i][0], coils[i][1] + hy, coils[i][2], 0, Math.PI * 2); ctx.fill();
        }
        ctx.beginPath(); ctx.ellipse(0, -13.6 + hy, 9.3, 4.8, 0, Math.PI, 0); ctx.fill();
        break;
      case 'hair-15':
        ctx.shadowColor = '#22D3EE'; ctx.shadowBlur = 6;
        ctxRoundRect(ctx, -7.4, -25.5 + hy, 14.8, 10.5, 2.6); ctx.fill();
        ctx.shadowBlur = 0;
        break;
      default:
        ctx.beginPath(); ctx.ellipse(0, -16.5 + hy, 9.2, 6.8, 0, Math.PI, 0); ctx.fill();
        ctx.fillRect(-2, -21 + hy, 10, 4);
    }
  }
  function drawJetpack(ctx, bob, flying, reduce) {
    ctx.save();
    ctx.fillStyle = '#1e293b'; ctx.strokeStyle = flying ? '#38bdf8' : '#475569'; ctx.lineWidth = 1.5;
    ctx.fillRect(-16, -11 + bob, 7, 18); ctx.strokeRect(-16, -11 + bob, 7, 18);
    ctx.fillStyle = flying ? '#22d3ee' : '#0284c7';
    ctx.beginPath(); ctx.arc(-12.5, -2 + bob, 2.5, 0, Math.PI * 2); ctx.fill();
    if (flying) {
      var flame = reduce ? 18 : 16 + Math.random() * 14;
      ctx.fillStyle = '#f97316';
      ctx.beginPath(); ctx.moveTo(-16, 7 + bob); ctx.lineTo(-12.5, 7 + bob + flame); ctx.lineTo(-9, 7 + bob); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#e0f2fe';
      ctx.beginPath(); ctx.moveTo(-15, 7 + bob); ctx.lineTo(-12.5, 7 + bob + flame * 0.6); ctx.lineTo(-10, 7 + bob); ctx.closePath(); ctx.fill();
    }
    ctx.restore();
  }
  function spawnAttack(st, forceTier) {
    var g = st.game, r = Math.random(), tier = forceTier || 'low';
    if (!forceTier) {
      if (g.diff === 'foundation') tier = r < 0.55 ? 'low' : 'high';
      else if (g.diff === 'higher') tier = r < 0.45 ? 'low' : r < 0.75 ? 'high' : 'mid';
      else tier = r < 0.35 ? 'low' : r < 0.65 ? 'high' : r < 0.85 ? 'mid' : 'wave';
    }
    var y = GROUND_Y - 20, baseY = y, waveAmp = 22, waveFreq = 0.025;
    if (tier === 'high') { y = GROUND_Y - 96; baseY = y; }
    else if (tier === 'mid') { y = GROUND_Y - 50; baseY = y; }
    else if (tier === 'wave') { baseY = GROUND_Y - 60; y = baseY; }
    g.attacks.push({
      x: CANVAS_W - 120, y: y, baseY: baseY,
      vx: -Math.min(g.projectileSpeed(), 9.5),
      width: 24, height: 20, icon: g.boss.projectileIcon, id: Math.random(),
      rotation: 0, tier: tier, waveAmp: waveAmp, waveFreq: waveFreq
    });
  }
  function drawAttack(ctx, ba, g) {
    var color = ba.tier === 'low' ? '#ef4444' : ba.tier === 'mid' ? '#f59e0b'
      : ba.tier === 'high' ? '#06b6d4' : '#c084fc';
    ctx.save();
    ctx.strokeStyle = color; ctx.lineWidth = 1.6;
    ctx.beginPath();
    if (ba.tier === 'low') {
      ctx.moveTo(ba.x + ba.width, GROUND_Y - 2); ctx.lineTo(ba.x + ba.width + 16, GROUND_Y - 2);
    } else if (ba.tier === 'mid') {
      ctx.arc(ba.x + ba.width + 6, ba.y + ba.height / 2, 8, -Math.PI / 2, Math.PI / 2);
    } else if (ba.tier === 'high') {
      ctx.moveTo(ba.x + ba.width, ba.y + ba.height / 2); ctx.lineTo(ba.x + ba.width + 24, ba.y + ba.height / 2);
    } else {
      for (var k = 0; k <= 24; k += 6) {
        var tx = ba.x + ba.width + k;
        var ty = ba.baseY + Math.sin((CANVAS_W - tx) * ba.waveFreq) * ba.waveAmp + ba.height / 2;
        if (k === 0) ctx.moveTo(tx, ty); else ctx.lineTo(tx, ty);
      }
    }
    ctx.stroke(); ctx.restore();
    ctx.save();
    ctx.translate(ba.x + ba.width / 2, ba.y + ba.height / 2);
    ctx.rotate(ba.rotation);
    ctx.shadowColor = color; ctx.shadowBlur = currentReduce ? 0 : 12;
    ctx.font = '22px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(ba.icon, 0, 0);
    ctx.restore();
  }

  /* ------------------------------------------------------------------ */
  /* Question attacks, answers and battle flow                            */
  /* ------------------------------------------------------------------ */

  function clearQuestionTimer(st) {
    if (st.qInterval) { clearInterval(st.qInterval); st.qInterval = null; }
  }
  function startQuestionTimer(st) {
    clearQuestionTimer(st);
    st.qInterval = setInterval(function () {
      var g = st.game;
      if (!g || st.screen !== 'battle' || (g.state !== 'question' && g.state !== 'revive') || g.feedback || document.hidden) return;
      g.qTimer--;
      if (g.qTimer <= 0) { clearQuestionTimer(st); answerQuestion(st, -1); return; }
      var el = st.content && st.content.querySelector('#eb-qtime');
      if (el) el.textContent = '⏱ ' + g.qTimer + 's';
    }, 1000);
  }
  function triggerQuestion(st, revive) {
    var g = st.game;
    if (!g) return;
    jumpEnd(st);
    stopLoop(st); clearQuestionTimer(st);
    var q = pickQuestion(st, g.diff);
    if (!q) {
      st.bankError = 'No questions are available with these filters — widen the question focus in the lobby.';
      g.lastQuestion = now() + 4000;
      startLoop(st);
      return;
    }
    g.question = q; g.selected = -1; g.feedback = null; g.pendingAction = null;
    g.state = revive ? 'revive' : 'question';
    g.lastQuestion = now();
    g.qTimer = questionSeconds(g.diff, g.stage);
    renderOverlay(st); renderHud(st);
    startQuestionTimer(st);
    if (revive) sReviveStart(st); else beep(st, 380, 'square', 0.35, 0.2);
  }
  function answerQuestion(st, idx) {
    var g = st.game;
    if (!g || !g.question || g.feedback || (g.state !== 'question' && g.state !== 'revive')) return;
    clearQuestionTimer(st);
    var q = g.question, correct = idx === q.correctIndex, text = '', action = null;
    /* When the player picked a wrong option, explain that option specifically. */
    var wrongReason = (!correct && idx >= 0 && q.reasons && q.reasons[idx]) ? q.reasons[idx] : '';

    if (correct) {
      recordBossHit(q.id);
      recordWrongCorrect(q.id);
    } else {
      recordBossMiss(q.item, g.diff);
      resetWrongProgress(q.id);
      recordReviewMiss({
        id: q.id, question: q.question, options: q.options, correctIndex: q.correctIndex,
        chapter: q.chapter, unit: q.unit, explanation: q.explanation,
        reason: wrongReason || q.reason, optionKeys: q.optionKeys, reasons: q.reasons,
        correctReason: q.reason, difficulty: q.difficulty
      });
    }
    if (window.BizMcq) window.BizMcq.record({ correct: correct, source: 'boss', qid: q.id });
    else { bumpCompleted(); if (correct) bumpCorrect(); bumpAccuracy(correct); }
    g.selected = idx;

    if (g.state === 'revive') {
      if (correct) {
        g.reviveCorrect++;
        if (g.reviveCorrect >= REVIVE_REQUIRED) {
          g.reviveUsed = true;
          text = 'REVIVE COMPLETE! ' + REVIVE_REQUIRED + '/' + REVIVE_REQUIRED + ' correct in a row. You claw your way back at full HP!';
          action = function () {
            g.reviveCorrect = 0; g.playerHp = g.maxPlayerHp; g.streak = 0;
            g.invincibleUntil = now() + 2000;
            addFloat(st, 'SECOND WIND! FULL HP RESTORED ❤️', 150, 100, '#10b981');
            returnToFight(st);
          };
        } else {
          text = 'Revive trial ' + g.reviveCorrect + '/' + REVIVE_REQUIRED + ' correct. One mistake still ends the run!';
          action = function () { triggerQuestion(st, true); };
        }
      } else {
        g.reviveUsed = true; g.reviveCorrect = 0;
        text = 'REVIVE FAILED — the trial needs ' + REVIVE_REQUIRED + ' correct in a row. ' + q.explanation +
          (wrongReason ? ' ' + wrongReason : '');
        action = function () { g.question = null; g.feedback = null; endGame(st); };
      }
      g.feedback = { isCorrect: correct, text: text };
      g.pendingAction = action;
      renderOverlay(st);
      if (correct) sCrit(st); else sHit(st);
      return;
    }

    if (correct) {
      var nextStreak = g.streak + 1, mult = 1 + Math.min(nextStreak, 10) * 0.2;
      g.streak = nextStreak;
      g.bestStreak = Math.max(g.bestStreak, nextStreak);
      g.rage = Math.min(15, g.rage + 1);
      var damage = Math.round(55 * studyBonus().damage * mult);
      g.bossHp = Math.max(0, g.bossHp - damage);
      g.tokens++;
      var added = Math.floor(g.tokens / 3);
      g.tokens = g.tokens % 3;
      if (added) { g.lives += added; sCrit(st); }
      var claim = 'boss-question:' + q.id;
      var award = claimed(claim) ? 0 : 3;
      if (award) earn(award, 'Boss Battle answer', claim);
      syncCoins(st);
      g.score += Math.round(300 * mult);
      g.shake = 10; g.flash = 8; g.hitUntil = now() + 320;
      text = 'You dealt ' + damage + ' damage. ' + (award ? '+' + award + ' GIS Points. ' : '') +
        (added ? 'You earned an extra life. ' : '') + q.explanation;
      action = function () { if (g.bossHp <= 0) finishStage(st); else returnToFight(st); };
      sCrit(st);
    } else {
      g.streak = 0;
      st.hitUntil = now() + 520;
      var raw = 40, mitigated = Math.max(5, raw - (30 - getArmour().damagePerHit));
      g.playerHp = Math.max(0, g.playerHp - mitigated);
      text = (idx === -1 ? 'Time ran out.' : 'Incorrect.') +
        ' Streak reset to 0. Boss struck through defense! -' + mitigated + ' HP. (Armour absorbed ' +
        (raw - mitigated) + ' damage). ' + q.explanation + (wrongReason ? ' ' + wrongReason : '');
      action = function () {
        if (g.playerHp > 0) returnToFight(st);
        else if (g.lives > 0) {
          g.lives--; g.playerHp = g.maxPlayerHp; g.invincibleUntil = now() + 1200;
          returnToFight(st);
          addFloat(st, 'Extra life used', 150, 100, '#10b981');
        } else { g.question = null; g.feedback = null; endGame(st); }
      };
      sHit(st);
    }
    g.feedback = { isCorrect: correct, text: text };
    g.pendingAction = action;
    renderOverlay(st);
  }
  function continueQuestion(st) {
    var g = st.game;
    if (!g || !g.feedback) return;
    var action = g.pendingAction;
    g.pendingAction = null;
    if (action) action();
  }
  function returnToFight(st) {
    var g = st.game;
    if (!g) return;
    g.feedback = null; g.pendingAction = null; g.question = null;
    g.state = 'playing';
    g.lastQuestion = now(); g.lastBossAttack = now();
    renderOverlay(st); renderHud(st); startLoop(st);
  }
  function celebrate(st) {
    if (st.reduce || !st.content) return;
    var host = st.content.querySelector('#eb-overlay');
    if (!host) return;
    var box = document.createElement('div');
    box.className = 'bb-confetti';
    box.setAttribute('aria-hidden', 'true');
    var colors = ['#e4eeb2', '#38bdf8', '#f59e0b', '#34d399', '#fb7185'];
    for (var i = 0; i < 48; i++) {
      var bit = document.createElement('i');
      bit.style.left = Math.random() * 100 + '%';
      bit.style.background = colors[i % colors.length];
      bit.style.setProperty('--dx', ((Math.random() - 0.5) * 140).toFixed(0) + 'px');
      bit.style.setProperty('--r', (Math.random() * 720 - 360).toFixed(0) + 'deg');
      bit.style.animationDelay = (Math.random() * 0.25).toFixed(2) + 's';
      box.appendChild(bit);
    }
    host.appendChild(box);
    var timer = setTimeout(function () { if (box.parentNode) box.parentNode.removeChild(box); }, 2200);
    st.floatTimers.push(timer);
  }
  function finishStage(st) {
    var g = st.game;
    if (!g || g.state === 'victory') return;
    jumpEnd(st);
    var mult = (findById(DIFFICULTIES, g.diff) || DIFFICULTIES[0]).rewardMult;
    var claim = 'boss-stage:' + g.stage;
    g.stageReward = claimed(claim) ? 0 : 15;
    if (g.stageReward) earn(g.stageReward, 'Boss Battle stage cleared', claim);
    syncCoins(st);
    g.score += Math.round((600 + g.stage * 180) * mult);
    g.state = 'victory'; g.question = null; g.feedback = null;
    g.endedAt = now();
    clearQuestionTimer(st); stopLoop(st);
    renderHud(st); startOutro(st);
    /* let the boss collapse and the avatar celebrate before the result card covers the arena */
    outroThen(st, function () { renderOverlay(st); celebrate(st); });
  }
  function endGame(st) {
    var g = st.game;
    if (!g || g.state === 'gameover') return;
    jumpEnd(st);
    g.state = 'gameover'; g.question = null; g.feedback = null;
    g.endedAt = now();
    clearQuestionTimer(st); stopLoop(st);
    /* the defeat animation plays in the arena: clear any question round and show it again */
    if (st.content) {
      var qbox = st.content.querySelector('#eb-question');
      if (qbox) qbox.innerHTML = '';
      var wrap = st.content.querySelector('#eb-arena');
      if (wrap) wrap.removeAttribute('hidden');
    }
    startOutro(st);
    outroThen(st, function () { renderOverlay(st); });
  }
  /* the result card waits for the defeat / victory animation to play out */
  function outroThen(st, fn) {
    if (st.outroTimer) clearTimeout(st.outroTimer);
    st.outroTimer = setTimeout(function () {
      st.outroTimer = 0;
      if (st.destroyed || st.screen !== 'battle') return;
      fn();
    }, 820);
  }
  function pauseBattle(st) {
    var g = st.game;
    if (!g || g.state !== 'playing') return;
    g.pausedAt = now(); jumpEnd(st); g.state = 'paused';
    stopLoop(st); clearQuestionTimer(st);
    /* freeze the avatar's limb animation with the arena */
    var wrap = st.content && st.content.querySelector('#eb-arena');
    if (wrap) wrap.classList.add('bb-paused');
    renderOverlay(st);
  }
  function resumeBattle(st) {
    var g = st.game;
    if (!g || g.state !== 'paused') return;
    var paused = now() - g.pausedAt;
    g.lastQuestion += paused; g.lastBossAttack += paused; g.invincibleUntil += paused;
    if (g.jetpackActive) g.jetpackEnd += paused;
    if (g.jetpackCooldownEnd > g.pausedAt) g.jetpackCooldownEnd += paused;
    var wrap = st.content && st.content.querySelector('#eb-arena');
    if (wrap) wrap.classList.remove('bb-paused');
    g.state = 'playing'; renderOverlay(st); startLoop(st);
  }
  /* ------------------------------------------------------------------ */
  /* Action dispatcher                                                    */
  /* ------------------------------------------------------------------ */

  function handleAction(st, act, node, e) {
    var g = st.game, id = node.getAttribute('data-id');
    switch (act) {
      case 'exit': go('#business'); return;
      case 'lobby': showScreen(st, 'lobby'); return;
      case 'shop': showScreen(st, 'shop'); return;
      case 'review': showScreen(st, 'review'); return;
      case 'mcq': go('#quiz'); return;
      case 'retrybank':
        st.bankError = '';
        if (st.content) st.content.innerHTML = '<p class="def-wait">Retrying the question bank…</p>';
        loadBank(true).then(function (items) {
          if (st.destroyed) return;
          st.bank = items || [];
          st.bankError = st.bank.length ? '' : 'The question bank contained no questions.';
          if (st.screen === 'lobby') renderLobby(st);
        })['catch'](function (err) {
          if (st.destroyed) return;
          st.bankError = 'Could not load the question bank: ' + esc(err && err.message ? err.message : err);
          if (st.screen === 'lobby') renderLobby(st);
        });
        return;
      case 'flagopen':
        if (g && g.question) openFlagDialog(st, g.question.id);
        return;
      case 'flagclose': closeFlagDialog(st); return;
      case 'flagreason':
        st.flag.reason = node.getAttribute('data-value') || node.getAttribute('value') || FLAG_REASONS[0];
        renderFlagHost(st); return;
      case 'flagconf':
        st.flag.confidence = node.getAttribute('data-value') || FLAG_CONFIDENCES[0];
        renderFlagHost(st); return;
      case 'flagsave': submitFlag(st); return;
      case 'sound':
        st.sound = !st.sound;
        storeSet('boss_sound', st.sound);
        node.innerHTML = soundIcon(st) + '<span class="bb-sr">' + (st.sound ? 'Sound on' : 'Muted') + '</span>';
        node.setAttribute('aria-label', st.sound ? 'Mute game audio' : 'Unmute game audio');
        return;
      case 'start':
        startBattle(st, st.stage, st.difficulty, false); return;
      case 'boss':
        st.stage = clamp(toInt(node.getAttribute('data-stage'), 1), 1, 999);
        storeSet('boss_stage', st.stage); renderLobby(st); return;
      case 'difficulty':
        st.difficulty = findById(DIFFICULTIES, id) ? id : 'foundation';
        storeSet('boss_difficulty', st.difficulty); renderLobby(st); return;
      case 'allunits':
        st.filter.units = []; st.filter.subsection = 'all'; saveFilter(st.filter); renderLobby(st); return;
      case 'unit':
        var pos = st.filter.units.indexOf(id);
        if (pos === -1) st.filter.units.push(id); else st.filter.units.splice(pos, 1);
        st.filter.units.sort(function (a, b) { return toInt(a, 0) - toInt(b, 0); });
        st.filter.subsection = 'all'; saveFilter(st.filter); renderLobby(st); return;
      case 'pause': pauseBattle(st); return;
      case 'resume': resumeBattle(st); return;
      case 'leave': showScreen(st, 'lobby'); return;
      case 'retry': if (g) startBattle(st, g.stage, g.diff, false); return;
      case 'restart': if (g) startBattle(st, 1, g.diff, false); return;
      case 'ascend': if (g) startBattle(st, g.stage + 1, g.diff, true); return;
      case 'revive': if (g) { g.reviveCorrect = 0; triggerQuestion(st, true); } return;
      case 'answer': answerQuestion(st, toInt(node.getAttribute('data-i'), -1)); return;
      case 'continue': continueQuestion(st); return;
      case 'jump': handleJump(st); return;
      case 'shoot': handleShoot(st); return;
      case 'refill': handleRefill(st); return;
      /* Jetpack is hold-only: pointerdown on this button starts the hold. */
      case 'jetpack': return;
      case 'buyjet':
        if (points() < JETPACK_COST) {
          addFloat(st, 'Need ' + JETPACK_COST + ' GIS Points! (You have ' + points() + ')', 150, 100, '#ef4444');
          return;
        }
        spend(JETPACK_COST, 'Boss Battle jetpack', function () {
          return storeGet('jetpack_unlocked', false) ? false : { jetpack_unlocked: true };
        }).then(function (ok) {
          if (!ok || st.destroyed) return;
          syncCoins(st); sCrit(st);
          node.textContent = '🚀 Jetpack Unlocked!'; node.disabled = true;
          addFloat(st, '🚀 QUANTUM JETPACK UNLOCKED! Shift instant, Space / W hold 1s to Fly!', 100, 120, '#06b6d4');
          if (st.screen === 'shop') renderShop(st); else { renderHud(st); syncControls(st); }
        });
        return;
      case 'buyarmour': shopBuyArmour(st, id); return;
      case 'equiparmour': storeSet('armour_id', id); sJump(st); renderShop(st); return;
      case 'upammo': shopUpgradeAmmo(st); return;
      case 'shoprefill':
        if (points() >= 15 && shopAmmo(st) < getMaxAmmo()) {
          spend(15, 'Boss Battle ammo refill', function () {
            return shopAmmo(st) < getMaxAmmo() && { boss_ammo: getMaxAmmo() };
          }).then(function (ok) {
            if (!ok || st.destroyed) return;
            syncCoins(st);
            if (st.game) st.game.ammo = getMaxAmmo();
            sCrit(st);
            renderShop(st);
          });
        }
        return;
      case 'revmode': st.review.mode = node.getAttribute('data-mode') || 'list'; renderReview(st); return;
      case 'revpractice':
        startPractice(st, node.getAttribute('data-ids') ? node.getAttribute('data-ids').split(',') : []);
        return;
      case 'revanswer': reviewAnswer(st, toInt(node.getAttribute('data-i'), -1)); return;
      case 'revnext': reviewNext(st); return;
      case 'revmove':
        if (moveToWrong(id)) {
          st.review.notice = 'Moved to MCQ Wrong Only. Answer it correctly on ' + MASTERY_DAYS + ' different days to clear it.';
          st.review.selected = null; st.review.feedback = null;
          renderReview(st);
        }
        return;
      case 'revremove': removeReview(id); renderReview(st); return;
      case 'revmoveall':
        var all = reviewList(), a;
        for (a = 0; a < all.length; a++) moveToWrong(all[a].id);
        st.review.notice = 'Moved ' + all.length + ' question' + (all.length === 1 ? '' : 's') + ' to MCQ Wrong Only.';
        renderReview(st); return;
      case 'revclear':
        if (window.confirm('Remove every question from your review list?')) {
          storeSet(REVIEW_KEY, {}); st.review.notice = ''; renderReview(st);
        }
        return;
      case 'revback': st.review.mode = 'list'; showScreen(st, 'lobby'); return;
      default: return;
    }
  }

  /* ------------------------------------------------------------------ */
  /* Armour and mods shop                                                 */
  /* ------------------------------------------------------------------ */

  function unlockedList(key, fallback) {
    var list = storeGet(key, fallback);
    return Array.isArray(list) ? list : fallback.slice();
  }
  function shopBuyArmour(st, id) {
    var item = findById(ARMOUR, id);
    if (!item) return;
    spend(item.cost, 'Boss Battle armour', function () {
      var list = unlockedList('unlocked_armour', ['starter']);
      return list.indexOf(id) === -1 && { unlocked_armour: list.concat(id), armour_id: id };
    }).then(function (ok) {
      if (!ok || st.destroyed) return;
      syncCoins(st); sCrit(st); renderShop(st);
    });
  }
  function shopUpgradeAmmo(st) {
    var next = null, i;
    for (i = 0; i < AMMO_LADDER.length; i++) if (AMMO_LADDER[i].from === getMaxAmmo()) next = AMMO_LADDER[i];
    if (!next) return;
    spend(next.cost, 'Boss Battle ammo upgrade', function () {
      return getMaxAmmo() === next.from && { boss_max_ammo: next.to, boss_ammo: next.to };
    }).then(function (ok) {
      if (!ok || st.destroyed) return;
      syncCoins(st);
      if (st.game) st.game.ammo = next.to;
      sCrit(st); renderShop(st);
    });
  }
  function shopCard(item, owned, equipped, buyAct, equipAct, extra) {
    var cls = 'bb-card' + (equipped ? ' is-owned' : '');
    var out = '<div class="' + cls + '"><div><div class="bb-emoji" aria-hidden="true">' + esc(item.icon) + '</div>' +
      '<b>' + esc(item.name) + '</b>' + (extra || '') +
      (item.description ? '<p>' + esc(item.description) + '</p>' : '') + '</div><div class="bb-card-foot">';
    if (equipped) out += '<span class="bb-cost" style="color:#2f7d4f">✓ Equipped</span>';
    else if (owned) out += '<span><button type="button" class="bb-btn" data-act="' + equipAct + '" data-id="' + esc(item.id) + '">Equip</button></span>';
    else out += '<span class="bb-cost">' + item.cost + ' ✦</span><button type="button" class="bb-btn" data-act="' + buyAct +
      '" data-id="' + esc(item.id) + '"' + (points() < item.cost ? ' disabled' : '') + '>Buy</button>';
    return out + '</div></div>';
  }
  function renderShop(st) {
    if (!st.content) return;
    var armourUnlocked = unlockedList('unlocked_armour', ['starter']);
    var armourId = storeGet('armour_id', 'starter');
    var maxAmmo = getMaxAmmo(), nextAmmo = null, i;
    for (i = 0; i < AMMO_LADDER.length; i++) if (AMMO_LADDER[i].from === maxAmmo) nextAmmo = AMMO_LADDER[i];
    var out = [];

    out.push('<div class="bb-shop"><div class="bb-head"><div>' +
      '<h2>🛒 Armour &amp; Mods Upgrades <span class="bb-coins">Balance: ' + esc(points()) + ' GIS Points</span></h2>' +
      '<p class="bb-hint">Better armour reduces damage taken from boss strikes and projectiles.</p></div>' +
      '<button type="button" class="bb-btn" data-act="lobby">Exit Shop</button></div>');

    out.push('<h3>🛡️ Protection armour (reduces hit damage)</h3><div class="bb-shop-grid">');
    for (i = 0; i < ARMOUR.length; i++) {
      var a = ARMOUR[i];
      out.push(shopCard(a, armourUnlocked.indexOf(a.id) !== -1, armourId === a.id,
        'buyarmour', 'equiparmour', '<p class="bb-cost">Takes ' + a.damagePerHit + ' dmg / hit</p>'));
    }
    out.push('</div>');

    out.push('<div class="bb-shop-row"><div><b>🎯 Expanded ammo bandolier</b> · current ' + maxAmmo + ' max' +
      '<p>Increases maximum carried darts. Upgrades climb to 100.</p></div>' +
      '<button type="button" class="bb-btn" data-act="upammo"' + (!nextAmmo || points() < nextAmmo.cost ? ' disabled' : '') + '>' +
      (nextAmmo ? 'Upgrade +' + (nextAmmo.to - nextAmmo.from) + ' · ' + nextAmmo.cost + ' ✦' : 'Maxed out · 100 🎉') + '</button></div>');
    out.push('<div class="bb-shop-row"><div><b>💊 Emergency full ammo refill</b>' +
      '<p>Refill all ' + maxAmmo + ' ammo for battle.</p></div>' +
      '<button type="button" class="bb-btn" data-act="shoprefill"' + (points() < 15 || shopAmmo(st) >= maxAmmo ? ' disabled' : '') + '>Refill Ammo · 15 ✦</button></div>');
    out.push('<div class="bb-shop-row"><div><b>🚀 Quantum Scholar Jetpack</b> · 3.0s aerial flight' +
      '<p>Sustained rocket propulsion flies over ground obstacles, torso projectiles and sine-wave attacks. Press <strong>Shift</strong> or <strong>W</strong> in combat.</p></div>' +
      (hasJetpack() ? '<span class="bb-coins">✓ Unlocked &amp; equipped</span>'
        : '<button type="button" class="bb-btn" data-act="buyjet"' + (points() < JETPACK_COST ? ' disabled' : '') + '>Buy Jetpack · ' + JETPACK_COST + ' ✦</button>') + '</div>');
    out.push('</div>');
    st.content.innerHTML = out.join('');
  }

  /* ------------------------------------------------------------------ */
  /* Wrong-question review                                                */
  /* ------------------------------------------------------------------ */

  function reviewEntry(id) {
    var all = reviewList(), i;
    for (i = 0; i < all.length; i++) if (all[i].id === id) return all[i];
    return null;
  }
  function startPractice(st, ids) {
    if (!ids || !ids.length) return;
    st.review.mode = 'practice';
    st.review.ids = ids;
    st.review.index = 0;
    st.review.selected = null;
    st.review.feedback = null;
    st.review.active = reviewEntry(ids[0]);
    if (st.content) {
      st.root.innerHTML = topbar(st) + '<div id="eb-content"></div>';
      st.content = st.root.querySelector('#eb-content');
    }
    renderReview(st);
  }
  function reviewAnswer(st, idx) {
    var r = st.review, entry = r.active;
    if (!entry || r.selected !== null || idx < 0) return;
    r.selected = idx;
    if (idx === toInt(entry.correctIndex, -1)) {
      removeReview(entry.id);
      r.feedback = {
        correct: true, reason: entry.correctReason || entry.reason || '',
        message: 'Correct — this question has been cleared from your review list.'
      };
    } else {
      bumpReviewMiss(entry.id);
      r.feedback = {
        correct: false,
        reason: (entry.reasons && entry.reasons[idx]) || entry.reason || '',
        message: 'Not quite. It stays in your review list so you can try again another time.'
      };
    }
    renderReview(st);
  }
  function reviewNext(st) {
    var r = st.review;
    if (r.index < r.ids.length - 1) {
      r.index++;
      r.active = reviewEntry(r.ids[r.index]);
      r.selected = null; r.feedback = null;
    } else {
      r.mode = 'list'; r.ids = []; r.index = 0; r.active = null;
      r.selected = null; r.feedback = null;
    }
    renderReview(st);
  }
  function renderReview(st) {
    if (!st.content) return;
    var entries = reviewList(), r = st.review, out = [];
    out.push('<div class="bb-review"><header class="bb-review-hero">' +
      '<p class="bb-match-meta">Cambridge IGCSE Business Studies · Mistake review</p>' +
      '<h1>Mistake <span>Review</span></h1>' +
      '<p>Questions you get wrong in Boss Battle land here. Review the mark scheme answer, practise them again, and decide which ones deserve a place in the MCQ Wrong Only bank.</p>' +
      '<div class="bb-lobby-actions">' +
        '<button type="button" data-act="lobby" class="bb-btn is-on">' + ico('swords', 15) + '<span>Back to Boss Battle</span></button>' +
        '<button type="button" data-act="mcq" class="bb-btn">' + ico('target', 15) + '<span>Open MCQ drills</span></button>' +
      '</div><p>' + entries.length + ' question' + (entries.length === 1 ? '' : 's') + ' waiting for review</p>' +
      '</header><div class="bb-note"><strong>How it works:</strong> practise a mistake here until you are happy with it, then choose <em>Move to Wrong Only</em> to drill it in the MCQ bank. A question only leaves Wrong Only after you answer it correctly on ' +
      MASTERY_DAYS + ' different days — getting it wrong resets the count.</div>');
    if (r.notice) out.push('<div role="status" class="bb-notice">' + esc(r.notice) + '</div>');
    var allIds = entries.map(function (en) { return en.id; }).join(',');
    out.push('<div class="bb-modebar" role="group" aria-label="Review view">' +
      '<button type="button" data-act="revmode" data-mode="list" aria-pressed="' + (r.mode === 'list') + '" class="bb-btn' + (r.mode === 'list' ? ' is-on' : '') + '">' +
        ico('clipboard-list', 16) + ' Review list (' + entries.length + ')</button>' +
      '<button type="button" data-act="revpractice" data-ids="' + esc(allIds) + '"' + (entries.length ? '' : ' disabled') +
        ' aria-pressed="' + (r.mode === 'practice') + '" class="bb-btn' + (r.mode === 'practice' ? ' is-on' : '') + '">' +
        ico('rotate', 16) + ' Practise all (' + entries.length + ')</button></div>');

    if (r.mode === 'practice') {
      var active = r.active;
      if (!active) {
        out.push('<div class="bb-note"><p>This question has already been cleared from your review list.</p>' +
          '<button type="button" data-act="revnext" class="bb-btn is-on">Continue</button></div>');
      } else {
        out.push('<div class="bb-review-list"><div class="bb-review-item">' +
          '<div class="bb-review-meta"><span>Question ' + (r.index + 1) + ' of ' + r.ids.length + '</span>' +
          '<button type="button" data-act="revmode" data-mode="list" class="bb-btn">' + ico('arrow-left', 13) + ' Back to review list</button></div>' +
          '<div class="bb-note" style="margin:10px 0 0"><span class="bb-match-meta">' + (active.unit ? 'Unit ' + esc(active.unit) + ' · ' : '') +
          esc(active.chapter) + '</span><h3>' + esc(active.question) + '</h3></div>');
        var opts = active.options || [], i;
        out.push('<div class="bb-rev-opts">');
        for (i = 0; i < opts.length; i++) {
          var right = i === toInt(active.correctIndex, -1);
          var selected = r.selected === i;
          var cls = 'bb-rev-opt' + (r.feedback ? (right ? ' right' : selected ? ' wrong' : '') : '');
          out.push('<button type="button" data-act="revanswer" data-i="' + i + '"' + (r.feedback ? ' disabled' : '') +
            ' class="' + cls + '"><i>' + (r.feedback && right ? '✓' : r.feedback && selected ? '✕' : LETTERS[i]) + '</i>' +
            '<span>' + esc(opts[i]) + '</span></button>');
        }
        out.push('</div>');
        if (r.feedback) {
          var fbReason = r.feedback.reason || active.reason;
          out.push('<div class="bb-notice">' + esc(r.feedback.message) +
            '<p>' + esc(active.explanation) + (fbReason ? ' — ' + esc(fbReason) : '') + '</p>' +
            '<div class="bb-lobby-actions"><button type="button" data-act="revnext" class="bb-btn is-on">' +
            (r.index < r.ids.length - 1 ? 'Next Question' : 'Finish Practice') + '</button>' +
            (reviewEntry(active.id) ? '<button type="button" data-act="revmove" data-id="' + esc(active.id) + '" class="bb-btn">Move to Wrong Only</button>' : '') +
            '</div></div>');
        }
        out.push('</div></div>');
      }
    } else if (!entries.length) {
      out.push('<div class="bb-note" style="text-align:center;padding:30px"><p>Currently nothing to review.</p>' +
        '<h3>Your review list is empty</h3><p>Any question you answer incorrectly in Boss Battle will appear here for review and practice.</p>' +
        '<button type="button" data-act="lobby" class="bb-btn is-on">Play Boss Battle</button></div>');
    } else {
      out.push('<div class="bb-review-list">');
      for (var k = 0; k < entries.length; k++) {
        var en = entries[k];
        out.push('<div class="bb-review-item"><div class="bb-review-meta"><span>' + (en.unit ? 'Unit ' + esc(en.unit) + ' · ' : '') +
          esc(en.chapter) + ' · missed ' + toInt(en.missCount, 0) + '×</span><span>' +
          esc(new Date(toInt(en.missedAt, 0)).toLocaleDateString()) + '</span></div>' +
          '<h3>' + esc(en.question) + '</h3><div class="bb-rev-opts">');
        var eopts = en.options || [];
        for (var n = 0; n < eopts.length; n++) {
          var ok = n === toInt(en.correctIndex, -1);
          out.push('<div class="bb-rev-opt' + (ok ? ' right' : '') + '"><i>' + (ok ? '✓' : LETTERS[n]) + '</i>' +
            '<span>' + esc(eopts[n]) + '</span></div>');
        }
        out.push('</div><p class="bb-mark"><strong>Mark scheme:</strong> ' + esc(en.explanation) +
          (en.reason ? ' — ' + esc(en.reason) : '') + '</p><div class="bb-review-actions">' +
          '<button type="button" data-act="revpractice" data-ids="' + esc(en.id) + '" class="bb-btn is-on">Practise this</button>' +
          '<button type="button" data-act="revmove" data-id="' + esc(en.id) + '" class="bb-btn">Move to Wrong Only</button>' +
          '<button type="button" data-act="revremove" data-id="' + esc(en.id) + '" class="bb-btn">Remove</button>' +
          '</div></div>');
      }
      out.push('<div class="bb-lobby-actions"><button type="button" data-act="revmoveall" class="bb-btn is-on">Move all to Wrong Only</button>' +
        '<button type="button" data-act="revclear" class="bb-btn">Clear review list</button></div></div>');
    }
    out.push('</div>');
    st.content.innerHTML = out.join('');
  }

  /* ---------- test hooks (exposed only for the battle test suite) ---------- */
  API._test = {
    drawPlayer,
    placeAvatar,
    avatarPose,
    avatarFit,
    avatarLuma,
    drawPlayerGlow,
    drawScholar,
  };
})();
