/* EcBiz Business — LIVE Scholar Avatar Studio
 * (port of learn/site/views/avatar.js, read only).
 *
 * The dormant port registered on window.LearnTools, which the live router
 * never reads. This module keeps every design, price, label, toast, the
 * ecbiz_avatar_customization shape and the FreshPoints('Business', …) wallet
 * flow, but exposes window.BizAvatarStudio with mount/render plus an
 * avatarHtml() helper the integrator can drop into the header/footer. It also
 * registers a page into window.BizTools.PAGES['avatar'] when available.
 *
 * Plain ES5, no dependencies, no build step. Script order: load after
 * site/tools.js (and after site/data.js if available) and before site/app.js;
 * a DOMContentLoaded re-register makes PAGES survive either order. */
(function () {
  'use strict';
  var API = (window.BizAvatarStudio = window.BizAvatarStudio || {});
  var STYLE_ID = 'learn-avatar-style';
  var SUBJECT = 'Business';
  var CUSTOM_KEY = 'avatar_customization'; /* LearnData.store -> ecbiz_avatar_customization */
  var HASH_KEY = 'cat';
  var FIELD = { skin: 'skinToneId', hair: 'hairId', top: 'topId', bottom: 'bottomId', shoe: 'shoeId' };

  /* --------------------------------------------------------------- */
  /* Wardrobes — the exact built-in fallbacks from the source view.     */
  /* [id, name, color, cost, icon, description, rarity, secondary]     */
  /* --------------------------------------------------------------- */
  var SKINS = [
    ['skin-1', 'Fair Ivory', '#F7D0B3', 0, '', 'Classic academic light tone', '', ''],
    ['skin-2', 'Warm Peach', '#E8B18A', 0, '', 'Warm natural peach tone', '', ''],
    ['skin-3', 'Sunlit Olive', '#D19C74', 0, '', 'Sun-kissed olive complexion (Free)', '', ''],
    ['skin-4', 'Golden Bronze', '#A76E43', 0, '', 'Rich golden bronze complexion (Free)', '', ''],
    ['skin-5', 'Deep Amber', '#7B4B27', 0, '', 'Deep radiant amber tone (Free)', '', ''],
    ['skin-6', 'Espresso', '#4B2810', 0, '', 'Deep polished espresso tone (Free)', '', ''],
    ['skin-7', 'Cyberpunk Azure', '#38BDF8', 150, '', 'Synthetic blue holographic android tone', '', ''],
    ['skin-8', 'Celestial Gold', '#FDE047', 320, '', 'Legendary gilded valedictorian complexion', '', ''],
    ['skin-9', 'Void Onyx', '#0F0A1E', 320, '', 'Legendary deep cosmic void complexion', '', '']
  ];
  function cosmetic(id, name, color, cost, icon, desc, rarity, secondary) {
    return [id, name, color, cost, icon, desc, rarity || '', secondary || ''];
  }
  var HAIRS = [
    cosmetic('hair-1', 'Scholar Side-Part', '#2B2118', 0, '\uD83D\uDC68\u200D\uD83C\uDF93', 'Neat, classic side part for exam focus', 'common'),
    cosmetic('hair-2', 'Academic Neat Crop', '#171717', 20, '\uD83D\uDC87', 'Short tapered crop with sharp edges', 'common'),
    cosmetic('hair-3', 'Messy Revision Curls', '#451A03', 40, '\uD83D\uDC68\u200D\uD83D\uDCB1', 'Voluminous wild curls from late-night cramming', 'rare'),
    cosmetic('hair-4', 'Modern Textured Quiff', '#3B2219', 60, '\u2728', 'Upswept brushed-back modern styling', 'rare'),
    cosmetic('hair-5', 'Sleek High Ponytail', '#1C1917', 85, '\uD83D\uDC71\u200D\u2640\uFE0F', 'High ponytail tied with an exam ribbon', 'rare'),
    cosmetic('hair-6', 'Curly High-Top Fade', '#0A0A0A', 110, '\uD83D\uDC89', 'Crisp gradient fade with tight coils', 'epic'),
    cosmetic('hair-7', 'Spiky Anime Protagonist', '#DC2626', 145, '\uD83D\uDD25', 'Fiery red spikes ready to conquer the syllabus', 'epic'),
    cosmetic('hair-8', 'Regal Braided Crown', '#78350F', 180, '\uD83D\uDC51', 'Intricately woven braids wrapped over crown', 'epic'),
    cosmetic('hair-9', 'Platinum Valedictorian', '#F1F5F9', 250, '\u26A1', 'Striking silver-platinum flowing locks', 'legendary'),
    cosmetic('hair-10', 'Cyber Matrix Mohawk', '#06B6D4', 350, '\uD83E\uDD16', 'Glowing neon cyan holographic mohawk', 'legendary'),
    cosmetic('hair-11', 'Crimson Comet Side-Sweep', '#B91C1C', 420, '\u2604\uFE0F', 'Blazing crimson side-swept fringe', 'epic'),
    cosmetic('hair-12', "Examiner's Silver Sweep", '#E2E8F0', 460, '\uD83D\uDCCF', 'Polished silver sweep of a master examiner', 'epic'),
    cosmetic('hair-13', "Chairman's Platinum Wave", '#CBD5E1', 520, '\uD83C\uDF0A', 'Flowing platinum waves of a boardroom legend', 'legendary', '#FDE047'),
    cosmetic('hair-14', 'Obsidian Twilight Perm', '#2E1065', 580, '\uD83C\uDF19', 'Deep violet twilight curls from late-night study', 'legendary', '#A78BFA'),
    cosmetic('hair-15', 'Quantum Gradient Fade', '#22D3EE', 650, '\u269B\uFE0F', 'Holographic cyan fade that shifts hue', 'legendary')
  ];
  var TOPS = [
    cosmetic('top-1', 'Candidate Basic Tee', '#F8FAFC', 0, '\uD83D\uDC55', 'Clean white combed cotton exam tee', 'common', '#CBD5E1'),
    cosmetic('top-2', 'Cambridge Navy Blazer', '#0F2042', 25, '\uD83E\uDDE5', 'Formal navy wool blazer with gold brass buttons', 'common', '#F59E0B'),
    cosmetic('top-3', 'Oxford Burgundy Knit Vest', '#881337', 45, '\uD83D\uDC54', 'Scholastic cable-knit sweater vest over collar', 'rare', '#FDE68A'),
    cosmetic('top-4', 'Campus Varsity Bomber', '#047857', 70, '\u269C', 'Emerald green wool jacket with leather sleeves', 'rare', '#FEF08A'),
    cosmetic('top-5', 'Pinstripe Business Shirt', '#0284C7', 95, '\uD83D\uDCBC', 'Sharp tailored sky-blue pinstripe executive shirt', 'rare', '#FFFFFF'),
    cosmetic('top-6', 'Vintage Scholar Trench', '#78350F', 130, '\uD83E\uDDE5', 'Distressed amber-brown leather scholar coat', 'epic', '#451A03'),
    cosmetic('top-7', 'Study Space Lo-Fi Hoodie', '#7C3AED', 170, '\uD83C\uDFA7', 'Plush oversized lavender hoodie with lo-fi badge', 'epic', '#C4B5FD'),
    cosmetic('top-8', 'Wall Street Silk Waistcoat', '#1E293B', 220, '\uD83D\uDCC8', 'Charcoal damask vest with antique gold pocket chain', 'epic', '#FBBF24'),
    cosmetic('top-9', 'Royal Valedictorian Robe', '#991B1B', 320, '\uD83C\uDF93', 'Crimson ceremonial velvet robe with gold satin trim', 'legendary', '#FDE047'),
    cosmetic('top-10', 'Quantum Cyber Carbon Plate', '#06B6D4', 480, '\uD83D\uDEE1\uFE0F', 'Glowing reactive nanofiber chest armor with neon lights', 'legendary', '#A855F7')
  ];
  var BOTTOMS = [
    cosmetic('bot-1', 'Standard Exam Trousers', '#334155', 0, '\uD83D\uDC56', 'Ironed charcoal grey school slacks', 'common'),
    cosmetic('bot-2', 'Navy Pleated Chinos', '#1E293B', 20, '\uD83D\uDC56', 'Tailored slim-fit midnight navy chinos', 'common'),
    cosmetic('bot-3', 'Campus Denim Jeans', '#2563EB', 40, '\uD83D\uDC56', 'Washed indigo durable university denim', 'rare'),
    cosmetic('bot-4', 'Sand Khaki Slacks', '#D97706', 60, '\uD83D\uDC56', 'Breathable tailored sand-beige summer trousers', 'rare'),
    cosmetic('bot-5', 'Highland Academic Plaid', '#991B1B', 85, '\uD83C\uDFF4', 'Crisp red and black woven tartan check trousers', 'rare', '#1E293B'),
    cosmetic('bot-6', 'Athletic Striped Trackpants', '#0F172A', 115, '\uD83C\uDFC3', 'Matte black runners with dual speed stripes', 'epic', '#38BDF8'),
    cosmetic('bot-7', 'Olive Field Cargo Pants', '#3F6212', 150, '\uD83D\uDDE1\uFE0F', 'Tactical pocketed cargo pants with brass clasps', 'epic'),
    cosmetic('bot-8', 'Retro High-Waist Trousers', '#78350F', 200, '\uD83D\uDD70\uFE0F', '1950s scholastic wide-leg camel wool trousers', 'epic'),
    cosmetic('bot-9', 'Tuxedo Satin-Stripe Slacks', '#020617', 280, '\uD83E\uDD19', 'Midnight black formal trousers with silk side-braid', 'legendary', '#E2E8F0'),
    cosmetic('bot-10', 'Cyber Neon Matrix Joggers', '#0369A1', 420, '\u26A1', 'Matte graphite techwear with pulsating neon piping', 'legendary', '#06B6D4')
  ];
  var SHOES = [
    cosmetic('shoe-1', 'Black Polish Loafers', '#1E293B', 0, '\uD83D\uDC5E', 'Standard issue shiny black school shoes', 'common'),
    cosmetic('shoe-2', 'Clean White Court Sneakers', '#F8FAFC', 20, '\uD83D\uDC5F', 'Minimalist leather white casual sneakers', 'common'),
    cosmetic('shoe-3', 'Tan Leather Oxford Brogues', '#B45309', 40, '\uD83D\uDC5E', 'Perforated burnished cognac leather brogues', 'rare'),
    cosmetic('shoe-4', 'High-Top Retro Sneakers', '#DC2626', 65, '\uD83C\uDFC0', 'Iconic red, white & black basketball high-tops', 'rare', '#111827'),
    cosmetic('shoe-5', 'Black Chelsea Boots', '#09090B', 90, '\uD83E\uDDDE', 'Sleek elastic-sided polished urban boots', 'rare'),
    cosmetic('shoe-6', 'Chunky Platform Runners', '#E2E8F0', 125, '\uD83D\uDC5F', 'Max-cushion streetwear platform sneakers', 'epic', '#3B82F6'),
    cosmetic('shoe-7', 'Cordovan Wine Derbies', '#4C0519', 165, '\uD83D\uDC5E', 'Deep burgundy high-shine formal calfskin shoes', 'epic'),
    cosmetic('shoe-8', 'Royal Gold Wingtip Slippers', '#CA8A04', 230, '\u2728', 'Gold thread embroidered velvet ceremonial loafers', 'epic', '#FEF08A'),
    cosmetic('shoe-9', 'Anti-Gravity Hover-Jets', '#0284C7', 340, '\uD83D\uDE80', 'Magnetic levitation boots that float 2 inches up', 'legendary', '#38BDF8'),
    cosmetic('shoe-10', 'Mythic Diamond Striders', '#38BDF8', 500, '\uD83D\uDC8E', 'Custom diamond-encrusted soles that leave sparkle trails', 'legendary', '#F0FDFA')
  ];
  var AV_DEFAULT = {
    skinToneId: 'skin-1', hairId: 'hair-1', topId: 'top-1', bottomId: 'bot-1', shoeId: 'shoe-1',
    unlockedItems: ['skin-1', 'skin-2', 'skin-3', 'skin-4', 'skin-5', 'skin-6', 'hair-1', 'top-1', 'bot-1', 'shoe-1']
  };

  /* --------------------------------------------------------------- */
  /* Small ES5 helpers and learn-site adapters                         */
  /* --------------------------------------------------------------- */
  function esc(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }
  function isArray(v) { return Object.prototype.toString.call(v) === '[object Array]'; }
  function num(v) { var n = Number(v); return isFinite(n) ? n : 0; }
  function storeGet(key, d) {
    try {
      if (window.LearnData && window.LearnData.store) return window.LearnData.store.get(key, d);
    } catch (e) { }
    try {
      var v = localStorage.getItem('ecbiz_' + key);
      return v === null ? d : JSON.parse(v);
    } catch (e2) { return d; }
  }
  function storeSet(key, value) {
    try {
      if (window.LearnData && window.LearnData.store) { window.LearnData.store.set(key, value); return; }
    } catch (e) { }
    try { localStorage.setItem('ecbiz_' + key, JSON.stringify(value)); } catch (e2) { }
  }
  function wallet() { return window.FreshPoints || null; }
  function points() {
    var fp = wallet();
    if (fp && typeof fp.balance === 'function') {
      try { return num(fp.balance()); } catch (e) { }
    }
    return num(storeGet('study_coins', 0));
  }
  function pointsEvent() {
    var fp = wallet();
    return (fp && fp.changeEvent) ? fp.changeEvent : 'fresh:gis-points-change';
  }
  /* Mirrors EC.spendPoints(): debit the shared wallet and write the ecbiz_*
     records in the same transaction so a failed debit never unlocks an item. */
  function spend(amount, label, purchase) {
    var fp = wallet();
    if (!fp || typeof fp.transaction !== 'function') return Promise.resolve(false);
    try {
      return fp.transaction(SUBJECT, function (w) {
        var records = purchase ? purchase() : null;
        if (!records || (amount && !w.adjust(-amount, label))) return false;
        Object.keys(records).forEach(function (name) { w.write('ecbiz_' + name, records[name]); });
        return true;
      }).catch(function () { return false; });
    } catch (e) { return Promise.resolve(false); }
  }
  function actionNode(root, event) {
    var node = event.target;
    while (node && node !== root && node.getAttribute) {
      if (node.getAttribute('data-act')) return node;
      node = node.parentNode;
    }
    return null;
  }
  function paramValue(params, key) {
    if (!params) return '';
    if (typeof params.get === 'function') { try { return params.get(key) || ''; } catch (e) { } }
    if (typeof params === 'string') {
      var parts = params.replace(/^#/, '').split(/[?&]/), i, at;
      for (i = 0; i < parts.length; i++) {
        at = parts[i].indexOf('=');
        if (at < 0) continue;
        try {
          if (decodeURIComponent(parts[i].slice(0, at)) === key) return decodeURIComponent(parts[i].slice(at + 1));
        } catch (e) { }
      }
    } else if (typeof params === 'object' && params[key] != null) return String(params[key]);
    return '';
  }
  function readCat(params) {
    var v = paramValue(params, HASH_KEY);
    if (!v) {
      var parts = String(location.hash || '').replace(/^#/, '').split(/[?&]/), i, at, k;
      for (i = 0; i < parts.length; i++) {
        at = parts[i].indexOf('=');
        if (at < 0) continue;
        k = parts[i].slice(0, at);
        try { k = decodeURIComponent(k); } catch (e) { }
        if (k === HASH_KEY) { try { v = decodeURIComponent(parts[i].slice(at + 1)); } catch (e2) { v = parts[i].slice(at + 1); } }
      }
    }
    return v === 'skin' || v === 'hair' || v === 'top' || v === 'bottom' || v === 'shoe' ? v : 'skin';
  }
  /* Keep category switches on a route the live router can reload. The home
     banner opens #tool/avatar, and appending "&cat=<cat>" gives
     #tool/avatar&cat=<cat> — app.js toolName() then reads the tool as
     "avatar&cat=<cat>" and a reload 404s. Canonicalise to #tool/open=avatar
     (the form boss-canvas.js uses, which toolName() understands) while keeping
     any unrelated params. */
  function baseHash() {
    var parts = String(location.hash || '').replace(/^#/, '').split(/[?&]/), keep = [], i, k;
    for (i = 0; i < parts.length; i++) {
      if (!parts[i]) continue;
      k = parts[i].split('=')[0];
      try { k = decodeURIComponent(k); } catch (e) { }
      if (k === HASH_KEY || k === 'open' || /^tool\//.test(k)) continue;
      keep.push(parts[i]);
    }
    return '#tool/open=avatar' + (keep.length ? '&' + keep.join('&') : '');
  }
  function writeCat(cat) {
    var hash = baseHash() + (cat === 'skin' ? '' : '&' + HASH_KEY + '=' + encodeURIComponent(cat));
    if (location.hash === hash) return;
    try { if (window.history.replaceState) window.history.replaceState(null, '', hash); else location.hash = hash; }
    catch (e) { try { location.hash = hash; } catch (e2) { } }
  }
  function go(hash) { try { location.hash = hash; } catch (e) { } }

  /* --------------------------------------------------------------- */
  /* Module-only styling (site classes/vars do the heavy lifting).    */
  /* --------------------------------------------------------------- */
  function injectStyle() {
    if (document.getElementById(STYLE_ID)) return;
    var s = document.createElement('style');
    s.id = STYLE_ID;
    s.textContent = [
      '.lav{display:grid;gap:16px}',
      '.lav .lav-bar{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between}',
      '.lav .lav-actions{display:flex;flex-wrap:wrap;gap:8px;align-items:center}',
      '.lav .lav-wallet{display:inline-flex;align-items:center;gap:7px;height:34px;padding:0 14px;border-radius:999px;border:1px solid rgba(201,154,30,.45);background:var(--sun-tint);color:var(--ink);font:500 13.5px var(--display);font-variant-numeric:tabular-nums}',
      '.lav .lav-wallet span{color:#a1701b;font-size:16px;line-height:1}',
      '.lav .lav-layout{display:grid;grid-template-columns:minmax(260px,340px) minmax(0,1fr);gap:18px;align-items:start}',
      '.lav .lav-preview{padding:18px;display:grid;gap:14px;justify-items:center}',
      '.lav .lav-preview h2{font:500 16px/1.3 var(--display);color:var(--ink);margin:0}',
      '.lav .lav-stage{width:100%;max-width:230px;aspect-ratio:160/220;display:grid;place-items:center;border-radius:16px;border:1px solid var(--line);background:linear-gradient(180deg,#f4f8fd,#e4ecf5)}',
      '.lav .lav-stage svg{width:100%;height:100%;filter:drop-shadow(0 10px 12px rgba(10,36,64,.18))}',
      '.lav .lav-equipped{width:100%;display:grid;gap:6px;border-top:1px solid var(--line);padding-top:12px}',
      '.lav .lav-eqrow{display:flex;justify-content:space-between;gap:10px;font:400 12.5px/1.35 var(--display);color:var(--ink-3)}',
      '.lav .lav-eqrow b{font-weight:500;color:var(--ink);text-align:right;max-width:68%}',
      '.lav .lav-wardrobe{padding:18px;display:grid;gap:14px;min-width:0}',
      '.lav .lav-tabs{display:flex;flex-wrap:wrap;gap:7px;border-bottom:1px solid var(--line);padding-bottom:12px}',
      '.lav .lav-tab{display:inline-flex;align-items:center;height:34px;padding:0 13px;border-radius:999px;border:1px solid var(--line);background:var(--card,var(--glass));color:var(--ink-2);font:500 13px var(--display);white-space:nowrap;cursor:pointer}',
      '.lav .lav-tab:hover{border-color:var(--accent);color:var(--accent)}',
      '.lav .lav-tab[aria-pressed="true"]{background:var(--ink);border-color:var(--ink);color:var(--card,var(--paper))}',
      '.lav .lav-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:10px}',
      '.lav .lav-card{display:flex;flex-direction:column;justify-content:space-between;gap:10px;padding:13px;border:1px solid var(--line);border-radius:14px;background:var(--card,var(--glass));min-width:0}',
      '.lav .lav-card.is-on{border-color:var(--accent);background:var(--tint);box-shadow:inset 0 0 0 2px rgba(47,107,79,.16)}',
      '.lav .lav-top{display:flex;align-items:flex-start;gap:10px;min-width:0}',
      '.lav .lav-icon{font-size:23px;line-height:1;flex:none}',
      '.lav .lav-swatch{width:34px;height:34px;border-radius:50%;flex:none;box-shadow:inset 0 0 0 1px rgba(0,0,0,.18)}',
      '.lav .lav-name{display:flex;flex-wrap:wrap;align-items:center;gap:6px;font:500 14px/1.3 var(--display);color:var(--ink);min-width:0}',
      '.lav .lav-desc{font:400 12.5px/1.45 var(--body);color:var(--ink-2);margin:3px 0 0}',
      '.lav .lav-badge{display:inline-block;padding:2px 7px;border-radius:999px;background:var(--line-2);color:var(--ink-3);font:600 9.5px/1.4 var(--display);letter-spacing:.06em;text-transform:uppercase;white-space:nowrap}',
      '.lav .lav-badge.rare{background:rgba(14,165,233,.14);color:#0369a1}',
      '.lav .lav-badge.epic{background:rgba(147,51,234,.14);color:#7e22ce}',
      '.lav .lav-badge.legendary{background:var(--sun-tint);color:#92610f}',
      '.lav .lav-foot{display:flex;flex-wrap:wrap;gap:6px;align-items:center;border-top:1px solid var(--line-2);padding-top:9px}',
      '.lav .lav-cost{font:500 11.5px var(--display);color:var(--ink-3);font-variant-numeric:tabular-nums}',
      '.lav .lav-hint{font:400 11px var(--display);color:var(--ink-3);margin-right:auto}',
      '.lav .lav-action{margin-left:auto}',
      '.lav .lav-btn{height:30px;padding:0 11px;border-radius:999px;border:1px solid var(--line);background:var(--card,var(--glass));color:var(--ink);font:500 12px var(--display);white-space:nowrap;cursor:pointer}',
      '.lav .lav-btn:hover{border-color:var(--accent);color:var(--accent)}',
      '.lav .lav-buy{border-color:var(--sun);background:var(--sun-tint)}',
      '.lav .lav-buy:disabled{opacity:.55;cursor:not-allowed}',
      '.lav .lav-equipped-tag{display:inline-flex;align-items:center;gap:4px;color:var(--accent);font:600 12px var(--display)}',
      '.lav .lav-toast{padding:10px 14px;border-radius:12px;background:var(--good-tint);border:1px solid var(--good);color:var(--ink);font:500 13.5px/1.45 var(--display)}',
      '.lav .lav-note{font:400 14px/1.5 var(--body);color:var(--ink-2);margin:0}',
      '.biz-avatar{display:inline-flex;align-items:center;justify-content:center;vertical-align:middle;overflow:hidden;border-radius:50%;flex:none}',
      '.biz-avatar svg{display:block;width:100%;height:100%}',
      '@media(max-width:860px){.lav .lav-layout{grid-template-columns:minmax(0,1fr)}.lav .lav-preview h2{margin-top:0}}'
    ].join('\n');
    document.head.appendChild(s);
  }

  /* --------------------------------------------------------------- */
  /* Inline icons and the live SVG scholar (ported unchanged)          */
  /* --------------------------------------------------------------- */
  var ICON_PATHS = {
    sparkles: '<path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3z"></path>',
    wand: '<path d="m15 4 5 5"></path><path d="M3 21v-4l12-12 4 4L7 21H3z"></path><path d="m18 2 1 2 2 1-2 1-1 2-1-2-2-1 2-1z"></path>',
    check: '<path d="M20 6 9 17l-5-5"></path>',
    lock: '<rect x="3" y="11" width="18" height="11" rx="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path>'
  };
  function ic(name, size) {
    var body = ICON_PATHS[name];
    if (!body) return '';
    return '<svg xmlns="http://www.w3.org/2000/svg" width="' + size + '" height="' + size +
      '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" ' +
      'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + body + '</svg>';
  }

  /* Each hairstyle keeps its own silhouette; geometry mirrors the source. */
  function avatarHair(id, color) {
    var c = esc(color);
    var cap = '<path d="M 58 36 C 58 16, 102 16, 102 36 C 102 24, 94 20, 80 20 C 66 20, 58 24, 58 36 Z" fill="' + c + '"/>';
    switch (id) {
      case 'hair-2':
        return cap + '<path d="M 61 33 Q 80 24 99 33 L 97 29 Q 80 22 63 29 Z" fill="' + c + '"/>';
      case 'hair-3':
        return '<path d="M 56 34 C 52 16 68 9 80 13 C 92 7 108 14 104 34 Z" fill="' + c + '"/>' +
          '<circle cx="61" cy="23" r="6" fill="' + c + '"/><circle cx="73" cy="16" r="6.5" fill="' + c + '"/>' +
          '<circle cx="87" cy="15" r="6.5" fill="' + c + '"/><circle cx="99" cy="24" r="6" fill="' + c + '"/>';
      case 'hair-4':
        return cap + '<path d="M 59 30 C 64 13 87 7 101 22 C 96 15 78 14 70 21 C 66 25 62 27 59 30 Z" fill="' + c + '"/>';
      case 'hair-5':
        return '<path d="M 97 29 C 114 29 122 45 116 61 C 112 72 105 80 99 87 C 110 72 109 55 100 44 Z" fill="' + c + '"/>' +
          cap + '<path d="M 58 30 Q 70 20 86 28 Q 72 24 58 34 Z" fill="' + c + '"/>' +
          '<ellipse cx="99" cy="31" rx="4.5" ry="3" fill="#BE123C"/>';
      case 'hair-6':
        return cap + '<path d="M 62 19 Q 80 1 98 19 L 96 27 Q 80 13 64 27 Z" fill="' + c + '"/>' +
          '<circle cx="68" cy="18" r="4" fill="' + c + '"/><circle cx="80" cy="12" r="4.5" fill="' + c + '"/>' +
          '<circle cx="92" cy="18" r="4" fill="' + c + '"/>';
      case 'hair-7':
        return cap + '<path d="M 59 24 L 65 7 L 70 20 L 77 3 L 82 20 L 90 5 L 94 21 L 101 11 L 101 29 Z" fill="' + c + '"/>';
      case 'hair-8':
        return cap + '<path d="M 58 32 Q 59 17 72 13 Q 82 9 92 15 Q 102 19 102 32" stroke="' + c +
          '" stroke-width="5.5" fill="none" stroke-linecap="round" stroke-dasharray="2 5"/>';
      case 'hair-9':
        return '<path d="M 56 34 C 51 17 66 7 80 9 C 94 7 109 17 104 34 L 107 68 C 99 58 100 44 98 36 L 62 36 C 60 44 61 58 53 68 Z" fill="' + c + '"/>' + cap;
      case 'hair-10':
        return cap + '<path d="M 71 21 C 73 3 87 3 89 21 Z" fill="' + c + '"/>' +
          '<path d="M 75 15 L 80 1 L 85 15 Z" fill="' + c + '"/>';
      case 'hair-11':
        return cap + '<path d="M 56 33 Q 64 16 88 19 Q 102 22 102 33 Q 84 25 56 37 Z" fill="' + c + '"/>';
      case 'hair-12':
        return '<path d="M 58 32 L 57 20 Q 80 11 102 20 L 101 32 Q 80 25 58 32 Z" fill="' + c + '"/>' +
          '<path d="M 57 28 Q 80 18 102 28 L 101 33 Q 80 24 58 33 Z" fill="' + c + '"/>';
      case 'hair-13':
        return cap + '<path d="M 56 34 Q 62 14 76 17 Q 70 8 86 12 Q 82 6 96 13 Q 106 17 103 33 Q 92 22 80 24 Q 66 24 56 34 Z" fill="' + c + '"/>';
      case 'hair-14':
        return '<circle cx="60" cy="26" r="6" fill="' + c + '"/><circle cx="71" cy="17" r="7" fill="' + c + '"/>' +
          '<circle cx="84" cy="15" r="7.5" fill="' + c + '"/><circle cx="96" cy="18" r="6.5" fill="' + c + '"/>' +
          '<circle cx="103" cy="27" r="5.5" fill="' + c + '"/>' + cap;
      case 'hair-15':
        return cap + '<rect x="59" y="7" width="42" height="14" rx="3.5" fill="' + c + '"/>' +
          '<rect x="63" y="4" width="34" height="5" rx="2.5" fill="' + c + '" opacity="0.75"/>';
      default:
        return cap + '<path d="M 58 30 Q 70 20 86 28 Q 72 24 58 34 Z" fill="' + c + '"/>';
    }
  }

  /* --------------------------------------------------------------- */
  /* Authoritative wardrobes (JSON files), with the built-ins fallback */
  /* --------------------------------------------------------------- */
  function byId(list, id) {
    var i;
    for (i = 0; i < list.length; i++) if (list[i][0] === id) return list[i];
    return list[0];
  }
  function currentCustom() {
    var saved = storeGet(CUSTOM_KEY, null);
    return {
      skinToneId: saved && saved.skinToneId || AV_DEFAULT.skinToneId,
      hairId: saved && saved.hairId || AV_DEFAULT.hairId,
      topId: saved && saved.topId || AV_DEFAULT.topId,
      bottomId: saved && saved.bottomId || AV_DEFAULT.bottomId,
      shoeId: saved && saved.shoeId || AV_DEFAULT.shoeId,
      unlockedItems: (saved && isArray(saved.unlockedItems) ? saved.unlockedItems : AV_DEFAULT.unlockedItems).slice()
    };
  }
  function avatarSvg(custom) {
    custom = custom || currentCustom();
    var skin = byId(SKINS, custom.skinToneId), hair = byId(HAIRS, custom.hairId);
    var top = byId(TOPS, custom.topId), bottom = byId(BOTTOMS, custom.bottomId);
    var shoe = byId(SHOES, custom.shoeId);
    var s = esc(skin[2]), t = esc(top[2]), b = esc(bottom[2]), sh = esc(shoe[2]), hr = esc(hair[2]);
    var html = '<svg viewBox="0 0 160 220" role="img" aria-label="Avatar preview">' +
      '<ellipse cx="80" cy="210" rx="45" ry="8" fill="rgba(0,0,0,0.18)"/>' +
      '<rect x="58" y="115" width="18" height="75" rx="4" fill="' + b + '"/>' +
      '<rect x="84" y="115" width="18" height="75" rx="4" fill="' + b + '"/>';
    if (bottom[7]) {
      html += '<line x1="58" y1="120" x2="58" y2="185" stroke="' + esc(bottom[7]) + '" stroke-width="2"/>' +
        '<line x1="102" y1="120" x2="102" y2="185" stroke="' + esc(bottom[7]) + '" stroke-width="2"/>';
    }
    html += '<ellipse cx="64" cy="193" rx="14" ry="7" fill="' + sh + '"/>' +
      '<ellipse cx="96" cy="193" rx="14" ry="7" fill="' + sh + '"/>';
    if (shoe[7]) {
      html += '<circle cx="64" cy="192" r="3" fill="' + esc(shoe[7]) + '"/>' +
        '<circle cx="96" cy="192" r="3" fill="' + esc(shoe[7]) + '"/>';
    }
    html += '<rect x="36" y="66" width="12" height="48" rx="5" fill="' + t + '"/>' +
      '<circle cx="42" cy="118" r="6" fill="' + s + '"/>' +
      '<rect x="112" y="66" width="12" height="48" rx="5" fill="' + t + '"/>' +
      '<circle cx="118" cy="118" r="6" fill="' + s + '"/>' +
      '<rect x="48" y="60" width="64" height="60" rx="8" fill="' + t + '"/>';
    if (top[7]) html += '<path d="M 68 60 L 80 85 L 92 60 Z" fill="' + esc(top[7]) + '"/>';
    html += '<rect x="48" y="114" width="64" height="6" fill="#18181B"/>' +
      '<rect x="74" y="113" width="12" height="8" rx="1" fill="#EAB308"/>' +
      '<rect x="74" y="50" width="12" height="14" rx="2" fill="' + s + '"/>' +
      '<circle cx="80" cy="38" r="22" fill="' + s + '"/>' +
      '<circle cx="73" cy="36" r="2.5" fill="#1E293B"/><circle cx="87" cy="36" r="2.5" fill="#1E293B"/>' +
      '<path d="M 74 44 Q 80 49 86 44" stroke="#1E293B" stroke-width="1.8" fill="none" stroke-linecap="round"/>' +
      avatarHair(hair[0], hr) + '</svg>';
    return html;
  }

  /* Header/footer helper: small, self-contained, uses the live theme tokens. */
  function avatarHtml(opts) {
    opts = opts || {};
    var size = num(opts.size) || 28, h = Math.round(size * 220 / 160);
    var cls = opts.cls ? ' ' + esc(opts.cls) : '';
    injectStyle();
    var svg = avatarSvg(opts.custom || currentCustom()).replace(
      '<svg ', '<svg style="display:block;width:100%;height:100%" '
    );
    if (opts.href) {
      return '<a class="biz-avatar' + cls + '" href="' + esc(opts.href) +
        '" style="width:' + size + 'px;height:' + h + 'px" aria-label="Open avatar studio">' + svg + '</a>';
    }
    return '<span class="biz-avatar' + cls + '" style="width:' + size + 'px;height:' + h + 'px" role="img" aria-label="Your scholar avatar">' + svg + '</span>';
  }

  /* JSON catalogs override the built-ins when loaded (as in the port). The
     official files live at subjects/business/data/, so try LearnData.load's
     learn/data path first, then the real path (gz first, plain fallback). */
  var catalogPromise = null;
  function fetchJson(path) {
    return fetch(path).then(function (r) { if (!r.ok) throw new Error(path + ' ' + r.status); return r.json(); });
  }
  function fetchGz(path) {
    if (typeof DecompressionStream === 'undefined') return Promise.reject(new Error('no DecompressionStream'));
    return fetch(path).then(function (r) {
      if (!r.ok) throw new Error(path + ' ' + r.status);
      return r.arrayBuffer();
    }).then(function (buf) {
      var ds = new DecompressionStream('gzip');
      return new Response(new Blob([buf]).stream().pipeThrough(ds)).text();
    }).then(function (txt) { return JSON.parse(txt); });
  }
  function guarded(name) {
    var first = Promise.resolve([]);
    try {
      if (window.LearnData && typeof window.LearnData.load === 'function') {
        first = Promise.resolve(window.LearnData.load(name)).then(function (v) { return isArray(v) ? v : []; }, function () { return []; });
      }
    } catch (e) { first = Promise.resolve([]); }
    return first.then(function (rows) {
      if (rows && rows.length) return rows;
      return fetchGz('../../data/gz/' + name + '.json.gz')
        .catch(function () { return fetchJson('../../data/' + name + '.json'); })
        .catch(function () { return []; });
    });
  }
  function loadCatalogs() {
    if (catalogPromise) return catalogPromise;
    catalogPromise = Promise.all([
      guarded('skin-tones'), guarded('hair-designs'), guarded('top-designs'),
      guarded('bottom-designs'), guarded('shoe-designs')
    ]).then(function (sets) {
      function rows(list, skin) {
        var out = [];
        (list || []).forEach(function (r) {
          if (!r || !r.id) return;
          out.push(skin
            ? [String(r.id), String(r.name || ''), String(r.color || '#888888'), num(r.cost), '', String(r.description || ''), '', '']
            : [String(r.id), String(r.name || ''), String(r.previewColor || '#888888'), num(r.cost),
               String(r.icon || ''), String(r.description || ''), String(r.rarity || ''), String(r.secondaryColor || '')]);
        });
        return out;
      }
      if (sets[0].length) SKINS = rows(sets[0], true);
      if (sets[1].length) HAIRS = rows(sets[1]);
      if (sets[2].length) TOPS = rows(sets[2]);
      if (sets[3].length) BOTTOMS = rows(sets[3]);
      if (sets[4].length) SHOES = rows(sets[4]);
      return true;
    }).catch(function () { return false; });
    return catalogPromise;
  }

  /* --------------------------------------------------------------- */
  /* The tool                                                         */
  /* --------------------------------------------------------------- */
  var activeHost = null, activeState = null;
  function unmount() {
    var st = activeState;
    if (st && st.timer !== null) clearTimeout(st.timer);
    activeState = null; activeHost = null;
  }

  function render(host, params) {
    if (!host) return Promise.resolve(false);
    injectStyle();
    unmount();
    activeHost = host;

    var custom = currentCustom();
    var st = {
      custom: custom, category: readCat(params), toast: '', timer: null,
      busy: false, generation: 0
    };
    activeState = st;

    host.innerHTML = '';
    var root = document.createElement('div');
    root.className = 'page lav';
    host.appendChild(root);
    host.__bizAvatarCleanup = unmount;

    function cats() {
      return [
        ['skin', '\uD83C\uDFA8 Skin Tones', SKINS],
        ['hair', '\uD83D\uDC87 Hairstyles (' + HAIRS.length + ')', HAIRS],
        ['top', '\uD83D\uDC55 Clothing / Tops (' + TOPS.length + ')', TOPS],
        ['bottom', '\uD83D\uDC56 Pants / Bottoms (' + BOTTOMS.length + ')', BOTTOMS],
        ['shoe', '\uD83D\uDC5F Shoes (' + SHOES.length + ')', SHOES]
      ];
    }
    function listFor(cat) {
      var all = cats(), i;
      for (i = 0; i < all.length; i++) if (all[i][0] === cat) return all[i][2];
      return SKINS;
    }
    function isUnlocked(item) { return num(item[3]) === 0 || st.custom.unlockedItems.indexOf(item[0]) >= 0; }
    function equippedId(cat) { return st.custom[FIELD[cat]]; }
    function save() { storeSet(CUSTOM_KEY, st.custom); }
    function copyCustom(src) {
      return {
        skinToneId: src.skinToneId, hairId: src.hairId, topId: src.topId,
        bottomId: src.bottomId, shoeId: src.shoeId,
        unlockedItems: (isArray(src.unlockedItems) ? src.unlockedItems : []).slice()
      };
    }
    function refreshCustom() {
      var fresh = storeGet(CUSTOM_KEY, null);
      if (fresh && typeof fresh === 'object') st.custom = copyCustom(fresh);
    }

    function rarityBadge(rarity) {
      var r = String(rarity || 'common').toLowerCase();
      if (r === 'legendary') return '<span class="lav-badge legendary">Legendary</span>';
      if (r === 'epic') return '<span class="lav-badge epic">Epic</span>';
      if (r === 'rare') return '<span class="lav-badge rare">Rare</span>';
      return '<span class="lav-badge">Common</span>';
    }
    function itemHtml(item, cat) {
      var cost = num(item[3]), eq = equippedId(cat) === item[0], un = isUnlocked(item);
      var afford = points() >= cost, isSkin = cat === 'skin';
      var action = eq
        ? '<span class="lav-equipped-tag">' + ic('check', 14) + ' Equipped</span>'
        : un
        ? '<button type="button" class="lav-btn lav-action" data-act="equip" data-cat="' + cat + '" data-id="' + esc(item[0]) + '">Equip</button>'
        : '<button type="button" class="lav-btn lav-buy lav-action" data-act="buy" data-cat="' + cat + '" data-id="' + esc(item[0]) + '"' +
          (afford ? '' : ' disabled') + '>' + ic('lock', 12) + '<span>' +
          (isSkin ? cost + ' ✦' : 'Unlock ' + cost + ' ✦') + '</span></button>';
      var badge = rarityBadge(item[6]);
      var costLine = cost === 0 ? (isSkin ? '' : 'Starter Default') : (isSkin ? '' : cost + ' GIS Points');
      return '<article class="lav-card' + (eq ? ' is-on' : '') + '"><div class="lav-top">' +
        (isSkin
          ? '<span class="lav-swatch" style="background:' + esc(item[2]) + '" aria-hidden="true"></span>' +
            '<div class="min-w-0"><div class="lav-name"><span>' + esc(item[1]) + '</span>' +
              (cost === 0 ? '<span class="lav-badge">Free</span>' : badge) +
              '</div><p class="lav-desc">' + esc(item[5] || '') + '</p></div>'
          : '<span class="lav-icon" aria-hidden="true">' + esc(item[4] || '\uD83C\uDF81') + '</span>' +
            '<div class="min-w-0"><div class="lav-name">' + badge + '</div><div class="lav-desc" style="margin:4px 0 0;font-weight:500;color:var(--ink);font-family:var(--display)">' +
              esc(item[1]) + '</div><p class="lav-desc">' + esc(item[5] || '') + '</p></div>') +
        '</div><div class="lav-foot">' +
          '<span class="lav-cost">' + (cost === 0 ? 'Free' : '✦ ' + cost) + '</span>' +
          (costLine ? '<span class="lav-hint">' + costLine + '</span>' : '') +
          action + '</div></article>';
    }

    function draw() {
      var list = listFor(st.category);
      var equippedRows = [
        ['Skin:', byId(SKINS, st.custom.skinToneId)[1]],
        ['Hair:', byId(HAIRS, st.custom.hairId)[1]],
        ['Top:', byId(TOPS, st.custom.topId)[1]],
        ['Pants:', byId(BOTTOMS, st.custom.bottomId)[1]],
        ['Shoes:', byId(SHOES, st.custom.shoeId)[1]]
      ];
      root.innerHTML =
        '<nav class="crumbs" aria-label="Breadcrumb"><a href="#business">Business</a>' +
          '<a href="#tools">Tools</a><span>Avatar</span></nav>' +
        '<header class="page-head"><p class="kicker">Cambridge IGCSE Business Studies · 0264</p>' +
          '<h1>Scholar Avatar Studio</h1>' +
          '<p>Unlock hairstyles, clothing, slacks and shoes with GIS Points earned across your studies, ' +
            'then dress the scholar you take into Boss Battle.</p></header>' +
        '<div class="lav-bar"><div class="lav-actions">' +
          '<span class="lav-wallet"><span aria-hidden="true">✦</span><b>' + points() + '</b> GIS Points</span>' +
          '<button type="button" class="lav-btn" data-act="randomize" title="Randomise from your unlocked wardrobe">' +
            ic('wand', 14) + ' Randomise</button></div>' +
          '<a class="btn small ghost" href="#tools">Back to Tools →</a></div>' +
        (st.toast ? '<div role="status" class="lav-toast">' + esc(st.toast) + '</div>' : '') +
        '<div class="lav-layout">' +
          '<section class="panel lav-preview" aria-label="Live avatar preview">' +
            '<h2>Live Avatar Preview</h2>' +
            '<div class="lav-stage">' + avatarSvg(st.custom) + '</div>' +
            '<div class="lav-equipped">' + equippedRows.map(function (row) {
              return '<div class="lav-eqrow"><span>' + esc(row[0]) + '</span><b>' + esc(row[1]) + '</b></div>';
            }).join('') + '</div></section>' +
          '<section class="panel lav-wardrobe" aria-label="Avatar wardrobe">' +
            '<div class="lav-tabs" role="group" aria-label="Costume category">' + cats().map(function (c) {
              return '<button type="button" class="lav-tab" aria-pressed="' + (st.category === c[0] ? 'true' : 'false') +
                '" data-act="cat" data-cat="' + c[0] + '">' + esc(c[1]) + '</button>';
            }).join('') + '</div>' +
            '<div class="lav-grid">' + list.map(function (item) { return itemHtml(item, st.category); }).join('') + '</div>' +
          '</section></div>' +
        '<p class="lav-note">Your outfit is saved on this device and shared with Boss Battle. ' +
          'Purchases spend your shared GIS Points wallet.</p>';
    }

    function onPointsChange() { if (activeState === st && root.parentNode) draw(); }
    window.addEventListener(pointsEvent(), onPointsChange);
    var offPoints = function () { window.removeEventListener(pointsEvent(), onPointsChange); };
    var oldClean = host.__bizAvatarCleanup;
    host.__bizAvatarCleanup = function () { offPoints(); unmount(); if (oldClean) { try { oldClean(); } catch (e) { } } };

    function toast(msg) {
      st.toast = msg;
      if (st.timer !== null) clearTimeout(st.timer);
      st.timer = setTimeout(function () {
        st.timer = null;
        if (activeState !== st) return;
        st.toast = '';
        var node = root.querySelector('[role="status"]');
        if (node && node.parentNode) node.parentNode.removeChild(node);
      }, 3000);
      draw();
    }
    function pick(cat, id) {
      if (!FIELD[cat]) return;
      st.custom[FIELD[cat]] = id;
      save();
      toast('Avatar updated!');
    }
    function exit() { go('#tools'); }

    root.addEventListener('click', function (event) {
      var btn = actionNode(root, event);
      if (!btn || st.busy) return;
      var act = btn.getAttribute('data-act'), cat = btn.getAttribute('data-cat'), id = btn.getAttribute('data-id');
      if (act === 'cat') {
        if (!FIELD[cat]) return;
        st.category = cat; st.toast = ''; writeCat(cat); draw(); return;
      }
      if (act === 'close') { exit(); return; }
      if (act === 'equip') { pick(cat, id); return; }
      if (act === 'buy') {
        var item = byId(listFor(cat), id);
        if (!item || isUnlocked(item)) return;
        var cost = num(item[3]);
        if (!wallet() || typeof wallet().transaction !== 'function') {
          toast('GIS Points are unavailable right now. Try again in a moment.'); return;
        }
        if (points() < cost) { toast('Need ' + (cost - points()) + ' more GIS Points.'); return; }
        if (!FIELD[cat]) return;
        st.busy = true;
        spend(cost, 'Avatar cosmetic', function () {
          var current = storeGet(CUSTOM_KEY, null);
          var base = current && typeof current === 'object' ? copyCustom(current) : copyCustom(st.custom);
          if (base.unlockedItems.indexOf(id) !== -1) return null;
          base.unlockedItems.push(id);
          base[FIELD[cat]] = id;
          return { avatar_customization: base };
        }).then(function (ok) {
          st.busy = false;
          if (activeState !== st || !root.parentNode) return;
          if (!ok) { toast('Could not save that unlock. Check your GIS Points and try again.'); return; }
          refreshCustom();
          st.toast = 'Unlocked and equipped ' + item[1] + '!';
          draw();
        });
        return;
      }
      if (act === 'randomize') {
        cats().forEach(function (c) {
          var pool = c[2].filter(isUnlocked);
          if (!pool.length) return;
          st.custom[FIELD[c[0]]] = pool[Math.floor(Math.random() * pool.length)][0];
        });
        save();
        toast('Randomised from your unlocked wardrobe!');
      }
    });

    draw();
    return loadCatalogs().then(function () {
      if (activeState !== st || !root.parentNode || !document.body.contains(root)) return false;
      draw();
      return true;
    });
  }

  API.SKINS = SKINS;
  API.HAIRS = HAIRS;
  API.TOPS = TOPS;
  API.BOTTOMS = BOTTOMS;
  API.SHOES = SHOES;
  API.AV_DEFAULT = AV_DEFAULT;
  API.FIELD = FIELD;
  API.getCustomization = currentCustom;
  API.avatarSvg = avatarSvg;
  API.avatarHtml = avatarHtml;
  API.points = points;
  API.loadCatalogs = loadCatalogs;
  API.mount = render;
  API.render = render;
  API.unmount = unmount;

  function register() {
    var B = window.BizTools;
    if (!B) return;
    if (!B.PAGES) B.PAGES = {};
    if (B.PAGES.avatar) return;
    B.PAGES.avatar = function (ctx) {
      var host = ctx && (ctx.body || ctx.root);
      if (!host) return Promise.resolve(false);
      var p = render(host, ctx && ctx.arg);
      if (ctx && typeof ctx.cleanup === 'function') ctx.cleanup(function () {
        if (typeof host.__bizAvatarCleanup === 'function') host.__bizAvatarCleanup();
      });
      return p;
    };
  }
  register();
  if (document.addEventListener) document.addEventListener('DOMContentLoaded', register);
})();
