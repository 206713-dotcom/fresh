/* EcBiz Business — native learn-site "Themes" / theme shop tool.
 * Port of the Themes section of subjects/business/js/views/misc.js (read only).
 * It renders straight into the host element: the five-theme shop list, apply and
 * coin-unlock flow, the shared FreshPoints wallet, and the same ecbiz_* keys and
 * formats (theme, unlocked_themes) as the old workspace. Applying a theme sets
 * data-theme / .dark and the theme custom properties on <html>, so the whole
 * study site changes with the choice, just as the old site theme did.
 * Plain ES5, no dependencies and no generated code. Navigation uses location.hash. */
(function () {
  'use strict';
  window.LearnTools = window.LearnTools || {};

  var STYLE_ID = 'learn-themes-style';
  var SUBJECT = 'Business';
  var THEME_KEY = 'theme';              /* LearnData.store -> ecbiz_theme */
  var UNLOCKED_KEY = 'unlocked_themes'; /* LearnData.store -> ecbiz_unlocked_themes */
  var BASE_UNLOCKED = ['daylight', 'midnight'];

  /* The catalogue, prices and swatches copied from the old theme shop. */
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
  var THEME_VARS = {
    daylight: { '--ec-green': '#203e32', '--ec-green-soft': '#e8f0e9', '--ec-ink': '#1c1917', '--ec-muted': '#57534e', '--ec-line': '#e7e5e4', '--ec-red': '#8b1e1e', '--ec-cream': '#faf9f6' },
    midnight: { '--ec-green': '#2f6b52', '--ec-green-soft': '#152a22', '--ec-ink': '#e8f0eb', '--ec-muted': '#9fb3aa', '--ec-line': '#2b3d35', '--ec-red': '#f87171', '--ec-cream': '#0d1613' },
    sepia: { '--ec-green': '#4c3a16', '--ec-green-soft': '#efe2c4', '--ec-ink': '#372a17', '--ec-muted': '#6a5840', '--ec-line': '#d9c49c', '--ec-red': '#8b1e1e', '--ec-cream': '#f2e7cf' },
    blueprint: { '--ec-green': '#174a6b', '--ec-green-soft': '#e2eefb', '--ec-ink': '#12314a', '--ec-muted': '#4a6580', '--ec-line': '#c4d8ec', '--ec-red': '#b42318', '--ec-cream': '#eaf2fb' },
    sakura: { '--ec-green': '#7a2f45', '--ec-green-soft': '#fbe8f0', '--ec-ink': '#3f1f2a', '--ec-muted': '#7a5561', '--ec-line': '#f0cfd9', '--ec-red': '#9f1239', '--ec-cream': '#fdf0f4' }
  };
  /* The old site's index variables — they change the visible page palette too. */
  var THEME_INDEX_VARS = {
    daylight: { '--paper': '#f6f4ed', '--card': '#fffefa', '--ink': '#192e28', '--muted': '#4b5c54', '--line': '#d4d9cf', '--green': '#203e32' },
    midnight: { '--paper': '#0d1613', '--card': '#16211c', '--ink': '#e8f0eb', '--muted': '#9fb3aa', '--line': '#2b3d35', '--green': '#2f6b52' },
    sepia: { '--paper': '#f2e7cf', '--card': '#fbf5e6', '--ink': '#372a17', '--muted': '#6a5840', '--line': '#d9c49c', '--green': '#4c3a16' },
    blueprint: { '--paper': '#eaf2fb', '--card': '#f4f9ff', '--ink': '#12314a', '--muted': '#4a6580', '--line': '#c4d8ec', '--green': '#174a6b' },
    sakura: { '--paper': '#fdf0f4', '--card': '#fff8fa', '--ink': '#3f1f2a', '--muted': '#7a5561', '--line': '#f0cfd9', '--green': '#7a2f45' }
  };
  var THEME_KNOWN = ['daylight', 'midnight', 'sepia', 'blueprint', 'sakura'];

  /* Three tiny inline icons from the old shop (sun, moon, check). */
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
     with a direct localStorage fallback if the site data module is not loaded. */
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
    for (var i = 0; i < THEMES.length; i++) if (THEMES[i].id === id) return THEMES[i];
    return THEMES[0];
  }
  function unlockedThemes() {
    var saved = storeGet(UNLOCKED_KEY, []), out = BASE_UNLOCKED.slice();
    if (isArray(saved)) {
      saved.forEach(function (id) {
        if (out.indexOf(id) < 0 && has(THEME_VARS, id)) out.push(id);
      });
    }
    return out;
  }
  function applyTheme(id) {
    var theme = themeById(id), html = document.documentElement, group;
    if (!html) return;
    html.setAttribute('data-theme', theme.id);
    if (html.classList) html.classList.toggle('dark', !!theme.dark);
    group = THEME_VARS[theme.id] || {};
    Object.keys(group).forEach(function (key) { html.style.setProperty(key, group[key]); });
    group = THEME_INDEX_VARS[theme.id] || {};
    Object.keys(group).forEach(function (key) { html.style.setProperty(key, group[key]); });
    if ('colorScheme' in html.style) html.style.colorScheme = theme.dark ? 'dark' : 'light';
    storeSet(THEME_KEY, theme.id);
  }
  function currentThemeId() {
    var id = storeGet(THEME_KEY, 'daylight');
    /* Migrate the original theme ids saved by the React app. */
    if (id === 'dark' || id === 'midnight') id = 'midnight';
    else if (id === 'light') id = 'daylight';
    if (THEME_KNOWN.indexOf(id) === -1) id = 'daylight';
    var unlocked = storeGet(UNLOCKED_KEY, BASE_UNLOCKED);
    if (!isArray(unlocked)) unlocked = BASE_UNLOCKED.slice();
    if (unlocked.indexOf(id) === -1) id = 'daylight';
    return id;
  }
  applyTheme(currentThemeId());

  function themePick(id) {
    var theme = themeById(id), unlocked = unlockedThemes();
    if (theme.id !== id) return Promise.resolve({ ok: false, msg: 'Unknown theme.' });
    if (unlocked.indexOf(id) >= 0) {
      applyTheme(id);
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
      return list.indexOf(id) === -1 && { unlocked_themes: list.concat(id), theme: id };
    }).then(function (ok) {
      if (!ok) return { ok: false, msg: 'Could not buy this theme. Check your GIS Points balance.' };
      applyTheme(id);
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

  /* Module-only styling: the site's own classes do the heavy lifting. */
  function injectStyle() {
    if (document.getElementById(STYLE_ID)) return;
    var s = document.createElement('style');
    s.id = STYLE_ID;
    s.textContent = [
      '.thm{display:grid;gap:18px;max-width:720px;margin:0 auto}',
      '.thm .thm-coins{display:inline-flex;align-items:center;gap:8px;padding:8px 14px;border-radius:999px;border:1px solid #d9a441;background:rgba(217,164,65,.12);color:#8a5a12;font:600 13px var(--display)}',
      '.thm .thm-shop{padding:10px 12px;display:grid;gap:8px}',
      '.thm .thm-shop-head{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:2px 4px}',
      '.thm .thm-shop-lbl{font:600 11px var(--display);letter-spacing:.12em;text-transform:uppercase;color:var(--ink-3)}',
      '.thm .thm-bal{font:600 12px var(--display);color:var(--ink-2)}',
      '.thm .thm-list{display:grid;gap:6px;max-height:340px;overflow-y:auto;overscroll-behavior:contain}',
      '.thm .thm-item{display:flex;align-items:center;gap:10px;width:100%;text-align:left;padding:10px 12px;border:1px solid transparent;border-radius:12px;background:transparent;cursor:pointer;color:var(--ink);transition:background .15s,border-color .15s}',
      '.thm .thm-item:hover{background:#fff;border-color:var(--line)}',
      '.thm .thm-item.is-on{border-color:rgba(47,109,79,.5);background:rgba(47,109,79,.09)}',
      '.thm .thm-swatches{display:flex;flex:0 0 auto;margin-left:4px}',
      '.thm .thm-swatch{width:16px;height:16px;border-radius:50%;border:1px solid rgba(0,0,0,.16)}',
      '.thm .thm-swatches .thm-swatch+.thm-swatch{margin-left:-6px}',
      '.thm .thm-info{display:grid;gap:2px;min-width:0;flex:1 1 auto}',
      '.thm .thm-name{display:flex;align-items:center;gap:5px;font:600 13.5px var(--display);color:var(--ink)}',
      '.thm .thm-truncate{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
      '.thm .thm-blurb{font:400 11px/1.35 var(--display);color:var(--ink-3)}',
      '.thm .thm-price{flex:0 0 auto;font:600 11px var(--display);color:var(--ink-3)}',
      '.thm .thm-price.is-active{color:var(--good,#2f7d4f)}',
      '.thm .thm-price.is-owned{color:var(--ink-3)}',
      '.thm .thm-price.is-afford{color:#a86b12}',
      '.thm .thm-price.is-poor{color:#b4483f}',
      '.thm .thm-dim{opacity:.6}',
      '.thm .thm-check{color:var(--good,#2f7d4f)}',
      '.thm .thm-ico{display:block;flex:0 0 auto}',
      '.thm .thm-note{margin:0;padding:4px 6px 2px;font:400 11px/1.4 var(--display);color:var(--ink-3)}',
      '.thm .thm-msg{margin:0;padding:11px 14px;border-radius:12px;border:1px solid var(--line);font:500 13.5px/1.4 var(--display)}',
      '.thm .thm-msg.ok{background:var(--good-tint,#e6f2dc);border-color:rgba(47,125,79,.4);color:var(--good,#2f7d4f)}',
      '.thm .thm-msg.no{background:#fff1f1;border-color:#f0c2bd;color:#a13b32}',
      '.thm .thm-msg:empty{display:none}',
      '@media(max-width:640px){.thm .thm-blurb{font-size:10.5px}.thm .thm-list{max-height:none}}'
    ].join('\n');
    document.head.appendChild(s);
  }

  /* params is part of the LearnTools contract: a URLSearchParams-like object,
     a plain map, or a hash string. Only an already-unlocked theme hint is applied. */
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
  /* Reflect the chosen theme in the site's hash without forcing a router
     re-render (which would drop the toast). Keeps #tool/open=themes intact. */
  function writeHashTheme(id) {
    var parts = String(location.hash || '').replace(/^#/, '').split(/[?&]/), out = [], i, kv, k, seen = false;
    for (i = 0; i < parts.length; i++) {
      kv = parts[i];
      if (!kv) continue;
      k = kv.split('=')[0];
      if (k === 'theme') { seen = true; if (id) out.push('theme=' + encodeURIComponent(id)); }
      else out.push(kv);
    }
    if (!seen && id) out.push('theme=' + encodeURIComponent(id));
    var next = '#' + out.join('&');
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

  window.LearnTools['themes'] = {
    title: 'Themes',
    render: function (host, params) {
      if (!host) return;
      injectStyle();

      /* A hash/param hint such as #tool/open=themes&theme=sepia restores a
         choice that was already unlocked in this browser. */
      var hint = param(params, 'theme') || hashParam('theme');
      if (hint && themeById(hint).id === hint && unlockedThemes().indexOf(hint) >= 0) applyTheme(hint);

      if (host.__learnThemesCleanup) {
        try { host.__learnThemesCleanup(); } catch (e) { }
        host.__learnThemesCleanup = null;
      }

      host.innerHTML = '';
      var root = document.createElement('div');
      root.className = 'page thm';
      root.innerHTML =
        '<nav class="crumbs" aria-label="Breadcrumb"><a href="#business">Business</a>' +
          '<a href="#tools">Tools</a><span>Themes</span></nav>' +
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

      function onPointsChange() {
        /* Re-price the shop when the shared wallet changes elsewhere. */
        draw();
      }
      window.addEventListener(pointsEvent(), onPointsChange);
      host.__learnThemesCleanup = function () { window.removeEventListener(pointsEvent(), onPointsChange); };

      root.addEventListener('click', function (event) {
        var btn = actionNode(root, event);
        if (!btn || btn.disabled) return;
        var id = btn.getAttribute('data-id');
        if (!id) return;
        themePick(id).then(function (result) {
          toastBox.innerHTML = '<div role="status" class="thm-msg ' + (result.ok ? 'ok' : 'no') + '">' +
            esc(result.msg) + '</div>';
          if (result.ok) writeHashTheme(id);
          draw();
        });
      });

      draw();
    }
  };
})();
