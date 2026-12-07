/* EcBiz Business — LIVE theme shop (port of learn/site/views/themes.js, read only).
 *
 * The dormant port registered on window.LearnTools, which the live router never
 * reads. This module keeps the catalogue, prices, labels, wallet flow and
 * ecbiz_* storage contract byte-for-byte, but:
 *   - exposes window.BizThemeShop (mount/render + a boot apply),
 *   - registers a page into window.BizTools.PAGES['themes'] when available,
 *   - maps the old --ec-* / index palette onto the LIVE base.css tokens,
 *   - injects [data-theme] / .dark rules so the rest of the forest-green site
 *     actually re-colours, not just the shop panel,
 *   - accepts the chrome's legacy `vintage` id as an alias of `sepia`.
 *
 * Plain ES5, no dependencies, no build step. Script order: load after
 * site/tools.js and before site/app.js; a DOMContentLoaded re-register makes
 * the PAGES entry survive either order. */
(function () {
  'use strict';
  var API = (window.BizThemeShop = window.BizThemeShop || {});
  var STYLE_ID = 'learn-themes-style';
  var LIVE_STYLE_ID = 'biz-theme-live-style';
  var SUBJECT = 'Business';
  var THEME_KEY = 'theme';              /* LearnData.store -> ecbiz_theme */
  var UNLOCKED_KEY = 'unlocked_themes'; /* LearnData.store -> ecbiz_unlocked_themes */
  var BASE_UNLOCKED = ['daylight', 'midnight'];

  /* The catalogue, prices and swatches — copied from the old theme shop. */
  var THEMES = [
    { id: 'daylight', name: 'Daylight', blurb: 'Warm paper and forest green — the original look.', price: 0,
      swatch: ['#f6f4ed', '#203e32', '#f6bb83'], dark: false },
    { id: 'midnight', name: 'Midnight', blurb: 'Low-glare dark mode for late-night revision.', price: 0,
      swatch: ['#0d1613', '#2f6b52', '#f6bb83'], dark: true },
    { id: 'sepia', name: 'Vintage Scholar', blurb: 'Aged paper, dark ink and brass details.', price: 150,
      swatch: ['#f2e7cf', '#4c3a16', '#e9b871'], dark: false },
    { id: 'blueprint', name: 'Blueprint', blurb: 'Cool drafting-table blues and crisp navy ink.', price: 200,
      swatch: ['#eaf2fb', '#174a6b', '#9cc8f5'], dark: false },
    { id: 'sakura', name: 'Sakura', blurb: 'Soft blossom pinks for gentle weekend study.', price: 200,
      swatch: ['#fdf0f4', '#7a2f45', '#f8b7c7'], dark: false }
  ];
  /* Old workspace variables (kept verbatim). */
  var THEME_VARS = {
    daylight: { '--ec-green': '#203e32', '--ec-green-soft': '#e8f0e9', '--ec-ink': '#1c1917', '--ec-muted': '#57534e', '--ec-line': '#e7e5e4', '--ec-red': '#8b1e1e', '--ec-cream': '#faf9f6' },
    midnight: { '--ec-green': '#2f6b52', '--ec-green-soft': '#152a22', '--ec-ink': '#e8f0eb', '--ec-muted': '#9fb3aa', '--ec-line': '#2b3d35', '--ec-red': '#f87171', '--ec-cream': '#0d1613' },
    sepia: { '--ec-green': '#4c3a16', '--ec-green-soft': '#efe2c4', '--ec-ink': '#372a17', '--ec-muted': '#6a5840', '--ec-line': '#d9c49c', '--ec-red': '#8b1e1e', '--ec-cream': '#f2e7cf' },
    blueprint: { '--ec-green': '#174a6b', '--ec-green-soft': '#e2eefb', '--ec-ink': '#12314a', '--ec-muted': '#4a6580', '--ec-line': '#c4d8ec', '--ec-red': '#b42318', '--ec-cream': '#eaf2fb' },
    sakura: { '--ec-green': '#7a2f45', '--ec-green-soft': '#fbe8f0', '--ec-ink': '#3f1f2a', '--ec-muted': '#7a5561', '--ec-line': '#f0cfd9', '--ec-red': '#9f1239', '--ec-cream': '#fdf0f4' }
  };
  /* Old index palette (kept verbatim; --card/--muted/--green are legacy names). */
  var THEME_INDEX_VARS = {
    daylight: { '--paper': '#f6f4ed', '--card': '#fffefa', '--ink': '#192e28', '--muted': '#4b5c54', '--line': '#d4d9cf', '--green': '#203e32' },
    midnight: { '--paper': '#0d1613', '--card': '#16211c', '--ink': '#e8f0eb', '--muted': '#9fb3aa', '--line': '#2b3d35', '--green': '#2f6b52' },
    sepia: { '--paper': '#f2e7cf', '--card': '#fbf5e6', '--ink': '#372a17', '--muted': '#6a5840', '--line': '#d9c49c', '--green': '#4c3a16' },
    blueprint: { '--paper': '#eaf2fb', '--card': '#f4f9ff', '--ink': '#12314a', '--muted': '#4a6580', '--line': '#c4d8ec', '--green': '#174a6b' },
    sakura: { '--paper': '#fdf0f4', '--card': '#fff8fa', '--ink': '#3f1f2a', '--muted': '#7a5561', '--line': '#f0cfd9', '--green': '#7a2f45' }
  };

  /* LIVE mapping: the port's palette translated to the tokens base.css really
     uses. Daylight deliberately matches base.css :root so the original
     forest-green look is unchanged. Applied after the two legacy groups. */
  var LIVE_VARS = {
    daylight: {
      '--card': '#fffefa', '--muted': '#6f877a', '--green': '#2f6b4f',
      '--paper': '#fffefa', '--glass': 'rgba(255,255,255,.82)', '--glass-2': 'rgba(255,255,255,.6)',
      '--ink': '#132c27', '--ink-2': '#3d5a4c', '--ink-3': '#6f877a',
      '--line': 'rgba(19,44,39,.13)', '--line-2': 'rgba(19,44,39,.07)',
      '--accent': '#2f6b4f', '--accent-2': '#203e32', '--tint': '#f2f7da',
      '--sun': '#e8875a', '--sun-tint': '#fdf0e3', '--good': '#2f7d4f', '--good-tint': '#e6f2dc',
      '--fresh': '#203e32', '--fresh-deep': '#132c27', '--cream': '#f6efd8',
      '--peach': '#f6bb83', '--gold': '#c99a1e', '--lime': '#e4eeb2', '--lime-2': '#f2f7da',
      '--ec-mark': 'rgba(214,228,140,.75)', '--ec-glow': 'rgba(246,187,131,.16)'
    },
    midnight: {
      '--card': '#16211c', '--muted': '#9fb3aa', '--green': '#2f6b52',
      '--paper': '#0d1613', '--glass': 'rgba(22,33,28,.82)', '--glass-2': 'rgba(22,33,28,.6)',
      '--ink': '#e8f0eb', '--ink-2': '#b8c9c0', '--ink-3': '#9fb3aa',
      '--line': 'rgba(232,240,235,.16)', '--line-2': 'rgba(232,240,235,.08)',
      '--accent': '#3f8f6b', '--accent-2': '#2f6b52', '--tint': '#152a22',
      '--sun': '#f6bb83', '--sun-tint': '#2a2118', '--good': '#4cae79', '--good-tint': '#152a22',
      '--fresh': '#2f6b52', '--fresh-deep': '#1b3a2b', '--cream': '#1a2a23',
      '--peach': '#d98a5a', '--gold': '#d9a441', '--lime': '#2f6b52', '--lime-2': '#152a22',
      '--ec-mark': 'rgba(47,109,79,.5)', '--ec-glow': 'rgba(246,187,131,.08)'
    },
    sepia: {
      '--card': '#fbf5e6', '--muted': '#8a7554', '--green': '#4c3a16',
      '--paper': '#f2e7cf', '--glass': 'rgba(251,245,230,.82)', '--glass-2': 'rgba(251,245,230,.6)',
      '--ink': '#372a17', '--ink-2': '#6a5840', '--ink-3': '#8a7554',
      '--line': 'rgba(76,58,22,.22)', '--line-2': 'rgba(76,58,22,.1)',
      '--accent': '#7a5c22', '--accent-2': '#4c3a16', '--tint': '#efe2c4',
      '--sun': '#c7762f', '--sun-tint': '#f6e8cd', '--good': '#6b7a2e', '--good-tint': '#eae0bd',
      '--fresh': '#4c3a16', '--fresh-deep': '#372a17', '--cream': '#f2e7cf',
      '--peach': '#d9a441', '--gold': '#a67c2e', '--lime': '#d9c49c', '--lime-2': '#efe2c4',
      '--ec-mark': 'rgba(217,164,65,.5)', '--ec-glow': 'rgba(201,154,30,.12)'
    },
    blueprint: {
      '--card': '#f4f9ff', '--muted': '#64809b', '--green': '#174a6b',
      '--paper': '#eaf2fb', '--glass': 'rgba(244,249,255,.82)', '--glass-2': 'rgba(244,249,255,.6)',
      '--ink': '#12314a', '--ink-2': '#3a5b78', '--ink-3': '#64809b',
      '--line': 'rgba(23,74,107,.18)', '--line-2': 'rgba(23,74,107,.08)',
      '--accent': '#2e6f9e', '--accent-2': '#174a6b', '--tint': '#e2eefb',
      '--sun': '#c2751f', '--sun-tint': '#fdf0e0', '--good': '#247a86', '--good-tint': '#dff1f3',
      '--fresh': '#174a6b', '--fresh-deep': '#12314a', '--cream': '#eaf2fb',
      '--peach': '#e8a25a', '--gold': '#b8860b', '--lime': '#c4d8ec', '--lime-2': '#e2eefb',
      '--ec-mark': 'rgba(156,200,245,.6)', '--ec-glow': 'rgba(156,200,245,.14)'
    },
    sakura: {
      '--card': '#fff8fa', '--muted': '#a07785', '--green': '#7a2f45',
      '--paper': '#fdf0f4', '--glass': 'rgba(255,248,250,.82)', '--glass-2': 'rgba(255,248,250,.6)',
      '--ink': '#3f1f2a', '--ink-2': '#7a5561', '--ink-3': '#a07785',
      '--line': 'rgba(122,47,69,.18)', '--line-2': 'rgba(122,47,69,.08)',
      '--accent': '#a84460', '--accent-2': '#7a2f45', '--tint': '#fbe8f0',
      '--sun': '#d97a4f', '--sun-tint': '#fdeee5', '--good': '#4a8062', '--good-tint': '#e6f2e9',
      '--fresh': '#7a2f45', '--fresh-deep': '#3f1f2a', '--cream': '#fdf0f4',
      '--peach': '#f8b7c7', '--gold': '#b8748e', '--lime': '#f0cfd9', '--lime-2': '#fbe8f0',
      '--ec-mark': 'rgba(248,183,199,.6)', '--ec-glow': 'rgba(248,183,199,.14)'
    }
  };
  var THEME_KNOWN = ['daylight', 'midnight', 'sepia', 'blueprint', 'sakura'];

  /* The chrome still links to `vintage`; canonicalise it (and the two very old
     React ids) before any lookup, comparison or write. */
  function normaliseThemeId(id) {
    id = String(id == null ? '' : id);
    if (id === 'vintage') return 'sepia';
    if (id === 'dark' || id === 'midnight') return 'midnight';
    if (id === 'light' || id === 'daylight') return 'daylight';
    return id;
  }

  var ICON_PATHS = {
    sun: '<circle cx="12" cy="12" r="4"></circle><path d="M12 2v2"></path><path d="M12 20v2"></path>' +
      '<path d="m4.93 4.93 1.41 1.41"></path><path d="m17.66 17.66 1.41 1.41"></path>' +
      '<path d="M2 12h2"></path><path d="M20 12h2"></path><path d="m6.34 17.66-1.41 1.41"></path>' +
      '<path d="m19.07 4.93-1.41 1.41"></path>',
    moon: '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>',
    check: '<path d="M20 6 9 17l-5-5"></path>'
  };

  function esc(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }
  function isArray(v) { return Object.prototype.toString.call(v) === '[object Array]'; }
  function has(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }
  function num(v) { var n = Number(v); return isFinite(n) ? n : 0; }

  /* Same storage contract as EC.store: LearnData.store prefixes with ecbiz_,
     with a direct localStorage fallback if the data module is not loaded. */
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
      if (window.LearnData && window.LearnData.store) {
        window.LearnData.store.set(key, value);
        return;
      }
    } catch (e) { }
    try { localStorage.setItem('ecbiz_' + key, JSON.stringify(value)); } catch (e2) { }
  }

  /* EC.points() / EC.spendPoints() equivalents, backed by the shared wallet. */
  function points() {
    var fp = window.FreshPoints;
    if (fp && typeof fp.balance === 'function') {
      try { return num(fp.balance()); } catch (e) { }
    }
    return num(storeGet('study_coins', 0));
  }
  function pointsEvent() {
    var fp = window.FreshPoints;
    return (fp && fp.changeEvent) ? fp.changeEvent : 'fresh:gis-points-change';
  }
  function spend(amount, label, purchase) {
    var fp = window.FreshPoints;
    if (!fp || typeof fp.transaction !== 'function') return Promise.resolve(false);
    try {
      return fp.transaction(SUBJECT, function (wallet) {
        var records = purchase ? purchase() : {};
        if (!records || (amount && !wallet.adjust(-amount, label))) return false;
        Object.keys(records).forEach(function (name) { wallet.write('ecbiz_' + name, records[name]); });
        return true;
      }).catch(function () { return false; });
    } catch (e) { return Promise.resolve(false); }
  }

  function themeById(id) {
    id = normaliseThemeId(id);
    for (var i = 0; i < THEMES.length; i++) if (THEMES[i].id === id) return THEMES[i];
    return THEMES[0];
  }
  function unlockedThemes() {
    var saved = storeGet(UNLOCKED_KEY, []), out = BASE_UNLOCKED.slice();
    if (isArray(saved)) {
      saved.forEach(function (raw) {
        var id = normaliseThemeId(raw);
        if (out.indexOf(id) < 0 && has(THEME_VARS, id)) out.push(id);
      });
    }
    return out;
  }
  function setGroup(html, group) {
    if (!group) return;
    Object.keys(group).forEach(function (key) { html.style.setProperty(key, group[key]); });
  }
  function applyTheme(id, persist) {
    var theme = themeById(id), html = document.documentElement;
    if (!html) return false;
    if (theme.id !== normaliseThemeId(id)) return false;
    html.setAttribute('data-theme', theme.id);
    if (html.classList) html.classList.toggle('dark', !!theme.dark);
    setGroup(html, THEME_VARS[theme.id]);
    setGroup(html, THEME_INDEX_VARS[theme.id]);
    setGroup(html, LIVE_VARS[theme.id]);           /* live base.css tokens last */
    if ('colorScheme' in html.style) html.style.colorScheme = theme.dark ? 'dark' : 'light';
    if (persist !== false) storeSet(THEME_KEY, theme.id);
    return true;
  }
  function currentThemeId() {
    var id = normaliseThemeId(storeGet(THEME_KEY, 'daylight'));
    if (THEME_KNOWN.indexOf(id) === -1) id = 'daylight';
    var unlocked = storeGet(UNLOCKED_KEY, BASE_UNLOCKED);
    if (!isArray(unlocked)) unlocked = BASE_UNLOCKED.slice();
    if (unlocked.indexOf(id) === -1 && unlocked.indexOf(normaliseThemeId(id)) === -1) id = 'daylight';
    return id;
  }

  function themePick(id) {
    var theme = themeById(id), wanted = normaliseThemeId(id), unlocked = unlockedThemes();
    if (theme.id !== wanted) return Promise.resolve({ ok: false, msg: 'Unknown theme.' });
    if (unlocked.indexOf(wanted) >= 0) {
      applyTheme(wanted);
      return Promise.resolve({ ok: true, msg: theme.name + ' theme applied.' });
    }
    var balance = points();
    if (balance < theme.price) {
      return Promise.resolve({
        ok: false,
        msg: 'Need ' + (theme.price - balance) + ' more GIS Points to unlock ' + theme.name + '!'
      });
    }
    return spend(theme.price, 'Site theme', function () {
      var list = unlockedThemes();
      return list.indexOf(wanted) === -1 && { unlocked_themes: list.concat(wanted), theme: wanted };
    }).then(function (ok) {
      if (!ok) return { ok: false, msg: 'Could not buy this theme. Check your GIS Points balance.' };
      applyTheme(wanted);
      return { ok: true, msg: 'Unlocked and applied ' + theme.name + '! 🎉' };
    });
  }

  function icon(name, size, cls) {
    var body = ICON_PATHS[name];
    if (!body) return '';
    return '<svg xmlns="http://www.w3.org/2000/svg" width="' + size + '" height="' + size +
      '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" ' +
      'stroke-linecap="round" stroke-linejoin="round" class="thm-ico' + (cls ? ' ' + cls : '') +
      '" aria-hidden="true">' + body + '</svg>';
  }

  function themeMenuHtml() {
    var active = currentThemeId(), unlocked = unlockedThemes(), balance = points();
    var items = THEMES.map(function (t) {
      var owned = unlocked.indexOf(t.id) >= 0, isActive = active === t.id, afford = balance >= t.price;
      var priceCls = isActive ? 'is-active' : owned ? 'is-owned' : afford ? 'is-afford' : 'is-poor';
      return '<button type="button" role="menuitem" class="thm-item' + (isActive ? ' is-on' : '') +
        '" data-act="' + (owned ? 'apply' : 'buy') + '" data-id="' + esc(t.id) + '">' +
        '<span class="thm-swatches">' + t.swatch.map(function (color) {
          return '<span class="thm-swatch" style="background-color:' + esc(color) + '"></span>';
        }).join('') + '</span>' +
        '<span class="thm-info"><span class="thm-name"><span class="thm-truncate">' + esc(t.name) + '</span>' +
          icon(t.dark ? 'moon' : 'sun', 12, 'thm-dim') +
          (isActive ? icon('check', 12, 'thm-check') : '') + '</span>' +
          '<span class="thm-blurb">' + esc(t.blurb) + '</span></span>' +
        '<span class="thm-price ' + priceCls + '">' +
          (isActive ? 'Active' : owned ? 'Owned' : '✦ ' + t.price) + '</span></button>';
    }).join('');
    return '<div role="menu" class="panel thm-shop">' +
      '<div class="thm-shop-head"><span class="thm-shop-lbl">Theme shop</span>' +
        '<span class="thm-bal">✦ <span data-th-coins>' + esc(balance) + '</span></span></div>' +
      '<div class="thm-list">' + items + '</div>' +
      '<p class="thm-note">Theme unlocks are saved in this browser alongside your progress.</p></div>';
  }

  /* Module-only styling for the shop panel (copied from the port). */
  function injectStyle() {
    if (document.getElementById(STYLE_ID)) return;
    var s = document.createElement('style');
    s.id = STYLE_ID;
    s.textContent = [
      /* Same container as every other Tools page: the shared .page width, never
         a narrower centred column (that left the content starting ~240px right
         of the tab row). */
      '.thm{display:grid;gap:18px}',
      '.thm .thm-coins{display:inline-flex;align-items:center;gap:8px;padding:8px 14px;border-radius:999px;border:1px solid #d9a441;background:rgba(217,164,65,.12);color:#8a5a12;font:600 13px var(--display)}',
      '.thm .thm-shop{padding:10px 12px;display:grid;gap:8px}',
      '.thm .thm-shop-head{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:2px 4px}',
      '.thm .thm-shop-lbl{font:600 11px var(--display);letter-spacing:.12em;text-transform:uppercase;color:var(--ink-3)}',
      '.thm .thm-bal{font:600 12px var(--display);color:var(--ink-2)}',
      '.thm .thm-list{display:grid;gap:6px;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));max-height:420px;overflow-y:auto;overscroll-behavior:contain}',
      '.thm .thm-item{display:flex;align-items:center;gap:10px;width:100%;text-align:left;padding:10px 12px;border:1px solid transparent;border-radius:12px;background:transparent;cursor:pointer;color:var(--ink);transition:background .15s,border-color .15s}',
      '.thm .thm-item:hover{background:var(--glass-2);border-color:var(--line)}',
      '.thm .thm-item.is-on{border-color:var(--accent);background:var(--tint)}',
      '.thm .thm-swatches{display:flex;flex:0 0 auto;margin-left:4px}',
      '.thm .thm-swatch{width:16px;height:16px;border-radius:50%;border:1px solid rgba(0,0,0,.16)}',
      '.thm .thm-swatches .thm-swatch+.thm-swatch{margin-left:-6px}',
      '.thm .thm-info{display:grid;gap:2px;min-width:0;flex:1 1 auto}',
      '.thm .thm-name{display:flex;align-items:center;gap:5px;font:600 13.5px var(--display);color:var(--ink)}',
      '.thm .thm-truncate{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
      '.thm .thm-blurb{font:400 11px/1.35 var(--display);color:var(--ink-3)}',
      '.thm .thm-price{flex:0 0 auto;font:600 11px var(--display);color:var(--ink-3)}',
      '.thm .thm-price.is-active{color:var(--good)}',
      '.thm .thm-price.is-owned{color:var(--ink-3)}',
      '.thm .thm-price.is-afford{color:var(--accent)}',
      '.thm .thm-price.is-poor{color:var(--sun)}',
      '.thm .thm-dim{opacity:.6}',
      '.thm .thm-check{color:var(--good)}',
      '.thm .thm-ico{display:block;flex:0 0 auto}',
      '.thm .thm-note{margin:0;padding:4px 6px 2px;font:400 11px/1.4 var(--display);color:var(--ink-3)}',
      '.thm .thm-msg{margin:0;padding:11px 14px;border-radius:12px;border:1px solid var(--line);font:500 13.5px/1.4 var(--display)}',
      '.thm .thm-msg.ok{background:var(--good-tint);border-color:var(--good);color:var(--good)}',
      '.thm .thm-msg.no{background:var(--sun-tint);border-color:var(--sun);color:var(--ink)}',
      '.thm .thm-msg:empty{display:none}',
      '@media(max-width:640px){.thm .thm-blurb{font-size:10.5px}.thm .thm-list{max-height:none}}'
    ].join('\n');
    document.head.appendChild(s);
  }

  /* Site-wide [data-theme] / .dark rules. They reference the live tokens, so
     the single rule set re-colours every theme while daylight keeps the
     original forest-green base.css look. */
  function injectLiveStyle() {
    if (document.getElementById(LIVE_STYLE_ID)) return;
    var s = document.createElement('style');
    s.id = LIVE_STYLE_ID;
    s.textContent = [
      'html[data-theme] body{background:linear-gradient(180deg,var(--tint) 0%,var(--lime-2) 26%,var(--card) 58%,var(--paper) 100%) fixed;background-color:var(--paper);color:var(--ink)}',
      'html[data-theme] body::before{background:radial-gradient(60vmax 60vmax at 90% -16%,rgba(255,255,255,.7),rgba(255,255,255,0) 62%),radial-gradient(50vmax 50vmax at -10% 110%,var(--ec-glow),rgba(246,187,131,0) 60%)}',
      'html[data-theme] .bar{background:var(--glass)}',
      'html[data-theme] .btn{background:var(--fresh);border-color:var(--fresh);color:var(--card)}',
      'html[data-theme] .btn:hover{background:var(--fresh-deep);color:var(--tint)}',
      'html[data-theme] .btn.ghost{background:var(--glass-2);border-color:var(--line);color:var(--ink)}',
      'html[data-theme] .chip.is-on,html[data-theme] .seg button.is-on,html[data-theme] .orb-chips button.is-on{background:var(--fresh);border-color:var(--fresh);color:var(--tint)}',
      'html[data-theme] .notes strong,html[data-theme] .ms strong,html[data-theme] .first-look strong{font-weight:600;background-color:var(--ec-mark);padding:0 .12em;border-radius:.2em;-webkit-box-decoration-break:clone;box-decoration-break:clone}',
      'html[data-theme] .first-look{background:linear-gradient(135deg,var(--tint),var(--card))}',
      'html[data-theme] .lbl,html[data-theme] .call.def .lbl{color:var(--accent)}',
      'html[data-theme] .call{background:var(--glass-2)}',
      'html[data-theme] .call.def{background:var(--tint);border-left-color:var(--fresh)}',
      'html[data-theme] .ms dt{background:var(--glass-2)}',
      'html[data-theme] .dia{background:linear-gradient(180deg,var(--tint),var(--card) 120px)}',
      'html[data-theme] .fig{background:linear-gradient(180deg,var(--tint),var(--card) 120px)}',
      'html[data-theme] .tabs{background:var(--line-2)}',
      'html[data-theme] .meter{background:var(--line)}',
      'html[data-theme] .hm-strip div{background:var(--glass)}',
      'html[data-theme] .hm-strip b{color:var(--accent)}',
      'html[data-theme] .panel,html[data-theme] .toolcard{background:var(--glass);border-color:var(--line)}',
      /* The Local AI card is a dark, video-style card in every theme. Without
         this the generic .panel recolour above makes it pale glass while its
         light text stays, so the heading and model info become unreadable in
         light themes (loading included). Mirror the .vid foreground tokens so
         every state stays AA on the dark gradient; keep the progress track and
         fill bright enough to be seen on it. */
      'html[data-theme] .ai-card,html[data-theme] .ai-card:hover{background:linear-gradient(120deg,var(--fresh-deep),var(--fresh));border-color:var(--line-2);color:color-mix(in srgb,var(--paper) 10%,white)}',
      'html[data-theme] .ai-main .kicker{color:color-mix(in srgb,var(--peach) 35%,white)}',
      'html[data-theme] .ai-main h3{color:color-mix(in srgb,var(--paper) 4%,white)}',
      'html[data-theme] .ai-main p:not(.kicker){color:color-mix(in srgb,var(--paper) 6%,white)}',
      'html[data-theme] .ai-act small{color:color-mix(in srgb,var(--paper) 6%,white)}',
      'html[data-theme] .ai-act .seg button:not(.is-on){color:color-mix(in srgb,var(--paper) 6%,white)}',
      'html[data-theme] .ai-bar{background:rgba(255,255,255,.16)}',
      'html[data-theme] .ai-bar i{background:linear-gradient(90deg,var(--peach),var(--gold))}',
      /* Video cards are intentionally dark in every theme: the generic .panel
         recolor above would otherwise leave their white text on a pale card.
         Derive foregrounds from the theme's paper token so all five palettes
         keep a readable (WCAG AA) dark card without hardcoding one colour. */
      'html[data-theme] .vid,html[data-theme] .vid:hover{background:linear-gradient(120deg,var(--fresh-deep),var(--fresh));border-color:var(--line-2);color:color-mix(in srgb,var(--paper) 10%,white)}',
      'html[data-theme] .vid:focus-visible{outline:2px solid var(--accent);outline-offset:3px}',
      'html[data-theme] .vid .vid-main b{color:color-mix(in srgb,var(--paper) 4%,white)}',
      'html[data-theme] .vid .vid-main small{color:color-mix(in srgb,var(--peach) 35%,white)}',
      'html[data-theme] .vid .vid-main>span{color:color-mix(in srgb,var(--paper) 6%,white)}',
      'html[data-theme] .vid .vid-go{color:color-mix(in srgb,var(--paper) 6%,white)}',
      'html[data-theme] .vid-sec .kicker,html[data-theme] .vid-in{color:var(--ink-2)}',
      'html[data-theme] .start .btn{background:var(--tint);border-color:var(--tint);color:var(--fresh-deep)}',
      'html[data-theme].dark .start{background:linear-gradient(180deg,var(--fresh-deep) 0%,var(--accent-2) 58%,var(--paper) 100%) local;background-color:var(--paper)}',
      'html[data-theme].dark .start .stage-pick a{background:var(--glass);border-color:var(--line)}'
    ].join('\n');
    document.head.appendChild(s);
  }

  function param(params, key) {
    if (!params) return '';
    if (typeof params.get === 'function') {
      try { var v = params.get(key); return v == null ? '' : String(v); } catch (e) { }
    }
    if (typeof params === 'string') {
      var parts = params.replace(/^#/, '').split(/[?&]/), i, kv, at;
      for (i = 0; i < parts.length; i++) {
        kv = parts[i]; at = kv.indexOf('=');
        if (at < 0 || kv.slice(0, at) !== key) continue;
        try { return decodeURIComponent(kv.slice(at + 1)); } catch (e2) { return kv.slice(at + 1); }
      }
      return '';
    }
    return params[key] == null ? '' : String(params[key]);
  }
  function hashParam(key) {
    var parts = String(location.hash || '').replace(/^#/, '').split(/[?&]/), i, kv, at, k, v;
    for (i = 0; i < parts.length; i++) {
      kv = parts[i]; at = kv.indexOf('=');
      if (at < 0) continue;
      k = kv.slice(0, at); v = kv.slice(at + 1);
      try { k = decodeURIComponent(k); v = decodeURIComponent(v); } catch (e) { }
      if (k === key) return v;
    }
    return '';
  }
  /* Reflect a successful apply in the hash WITHOUT leaving a route the live
     router cannot parse. The shop is usually opened as #tool/themes, and simply
     appending "&theme=<id>" produces #tool/themes&theme=<id>: app.js toolName()
     then resolves the tool as "themes&theme=<id>" and a reload 404s. The chrome
     emits #tool/open=themes&theme=<id>, which toolName() understands, so always
     canonicalise to that form (keeping any unrelated params) before writing. */
  function writeHashTheme(id) {
    if (!id) return;
    var parts = String(location.hash || '').replace(/^#/, '').split(/[?&]/), extra = [], i, kv, k;
    for (i = 0; i < parts.length; i++) {
      kv = parts[i];
      if (!kv) continue;
      k = kv.split('=')[0];
      /* Drop the old/bare route segment, any stale theme hint and a stray
         open= key; writeHashTheme supplies the canonical route and theme. */
      if (k === 'theme' || k === 'open' || /^tool\//.test(k)) continue;
      extra.push(kv);
    }
    var next = '#tool/open=themes' +
      (extra.length ? '&' + extra.join('&') : '') +
      '&theme=' + encodeURIComponent(id);
    if (next === location.hash) return;
    try {
      if (window.history && window.history.replaceState) window.history.replaceState(null, '', next);
      else location.hash = next;
    } catch (e) { try { location.hash = next; } catch (e2) { } }
  }
  function actionNode(root, event) {
    var node = event.target;
    while (node && node !== root && node.getAttribute) {
      if (node.getAttribute('data-act')) return node;
      node = node.parentNode;
    }
    return null;
  }

  function render(host, params) {
    if (!host) return function () { };
    injectStyle();
    injectLiveStyle();

    /* A hash/param hint such as #tool/open=themes&theme=vintage (the id the
       live chrome emits) is normalised to sepia and applied when unlocked. */
    var hint = normaliseThemeId(param(params, 'theme') || hashParam('theme'));
    if (hint && themeById(hint).id === hint && unlockedThemes().indexOf(hint) >= 0) applyTheme(hint);

    if (host.__bizThemeCleanup) {
      try { host.__bizThemeCleanup(); } catch (e) { }
      host.__bizThemeCleanup = null;
    }

    host.innerHTML = '';
    var root = document.createElement('div');
    root.className = 'page thm';
    root.innerHTML =
      '<header class="page-head"><p class="kicker">Personalise your study space</p>' +
        '<h1>Themes</h1>' +
        '<p>The two base themes are free. Unlock the rest with GIS Points earned from practice. ' +
        'Your choice is saved on this device.</p>' +
        '<div class="hm-row"><span class="thm-coins"><span aria-hidden="true">✦</span>' +
          '<span data-th-coins>' + esc(points()) + '</span><span>GIS Points</span></span></div></header>' +
      '<div data-th-shop></div>' +
      '<div data-th-toast aria-live="polite"></div>';
    host.appendChild(root);

    var shop = root.querySelector('[data-th-shop]'), toastBox = root.querySelector('[data-th-toast]');
    function draw() {
      shop.innerHTML = themeMenuHtml();
      var nodes = root.querySelectorAll('[data-th-coins]'), i;
      for (i = 0; i < nodes.length; i++) nodes[i].textContent = points();
    }
    function onPointsChange() { draw(); }
    window.addEventListener(pointsEvent(), onPointsChange);

    root.addEventListener('click', function (event) {
      var btn = actionNode(root, event);
      if (!btn || btn.disabled) return;
      var id = btn.getAttribute('data-id');
      if (!id) return;
      themePick(id).then(function (result) {
        toastBox.innerHTML = '<div role="status" class="thm-msg ' + (result.ok ? 'ok' : 'no') + '">' +
          esc(result.msg) + '</div>';
        if (result.ok) writeHashTheme(normaliseThemeId(id));
        draw();
      });
    });

    draw();
    var cleanup = function () { window.removeEventListener(pointsEvent(), onPointsChange); };
    host.__bizThemeCleanup = cleanup;
    return cleanup;
  }

  /* Boot apply: the saved theme must be on <html> before first paint so the
     chosen palette does not flash the default. */
  function boot() { injectLiveStyle(); return applyTheme(currentThemeId(), false); }

  API.THEMES = THEMES;
  API.THEME_VARS = THEME_VARS;
  API.THEME_INDEX_VARS = THEME_INDEX_VARS;
  API.LIVE_VARS = LIVE_VARS;
  API.BASE_UNLOCKED = BASE_UNLOCKED;
  API.normaliseThemeId = normaliseThemeId;
  API.themeById = themeById;
  API.currentThemeId = currentThemeId;
  API.unlockedThemes = unlockedThemes;
  API.applyTheme = applyTheme;
  API.themePick = themePick;
  API.themeMenuHtml = themeMenuHtml;
  API.points = points;
  API.boot = boot;
  API.mount = render;
  API.render = render;
  API.unmount = function (host) {
    var h = host || document.querySelector('[data-biz-page="themes"]');
    if (h && h.__bizThemeCleanup) { try { h.__bizThemeCleanup(); } catch (e) { } h.__bizThemeCleanup = null; }
  };

  function register() {
    var B = window.BizTools;
    if (!B) return;
    if (!B.PAGES) B.PAGES = {};
    if (B.PAGES.themes) return;
    B.PAGES.themes = function (ctx) {
      var host = ctx && (ctx.body || ctx.root);
      if (!host) return;
      var clean = render(host, ctx && ctx.arg);
      if (ctx && typeof ctx.cleanup === 'function' && typeof clean === 'function') ctx.cleanup(clean);
      return clean;
    };
  }
  register();
  if (document.addEventListener) document.addEventListener('DOMContentLoaded', register);
  boot();
})();
