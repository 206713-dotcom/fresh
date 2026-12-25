/* subjects/business/explore/explore-menu.js
 *
 * Behaviour for the Business "Explore" menu. The inventory lives in
 * window.BizExploreFeatures (explore/features.js); the markup only supplies
 * [data-explore] wrappers. No dependencies, no header DOM is replaced, and the
 * file is safe to evaluate twice or to load when the inventory is absent.
 *
 * Public API: window.BizExploreMenu = {
 *   init, open, close, isOpen, render, syncLocation, configure,
 *   escapeHtml, pickHref, pageKind, visibleItems, renderHtml
 * }
 */
(function (w) {
  'use strict';

  if (!w) return;
  /* If the script is evaluated twice, keep the first instance and its state so
   * no listener is bound twice and no wrapper is rendered twice. */
  if (w.BizExploreMenu && w.BizExploreMenu.__bizExploreState) return;

  var ARROW = '<svg class="biz-explore-arrow" viewBox="0 0 16 16" aria-hidden="true" focusable="false">' +
    '<path d="M6 3l5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.6" ' +
    'stroke-linecap="round" stroke-linejoin="round"/></svg>';

  /* A deliberately tiny allowlist so an inventory icon may be an inline svg
   * without letting data inject scripts / handlers. Anything else is text. */
  var SAFE_SVG = /^<svg\b[^>]*>(?:<\/?(?:path|circle|rect|line|polyline|polygon|g|title|desc)\b[^>]*\/?>|[^<])*<\/svg>$/i;
  var UNSAFE_ATTR = /\bon[a-z]+\s*=|javascript:|<\s*script|foreignobject|xlink:href|(?:^|\s)href\s*=\s*(?!["']?#)/i;

  var state = {
    wrappers: [],
    boundDocs: [],
    active: null,
    page: 'workspace',
    closeDelay: 200,
    locationKey: '',
    /* Keyboard focus opens the menu; pointer/tap focus does not (the click
       handler owns that). Escape's focus return must not re-open it. */
    keyboard: false,
    suppressFocusOpen: null
  };

  /* ------------------------------ pure helpers ----------------------------- */

  function escapeHtml(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function iconHtml(icon) {
    var text = String(icon == null ? '' : icon);
    if (text && SAFE_SVG.test(text) && !UNSAFE_ATTR.test(text)) return text;
    return escapeHtml(text);
  }

  function pageKind(location, doc) {
    var loc = location || w.location || {};
    var path = String(loc.pathname || '');
    if (/\/learn\//.test(path)) return 'learn';
    var hash = String(loc.hash || '');
    if (/#view\b/.test(hash)) return 'learn';
    if (doc) {
      try {
        if (doc.getElementById && doc.getElementById('view')) return 'learn';
        if (doc.querySelector && doc.querySelector('.bar')) return 'learn';
      } catch (e) { /* non-DOM doc */ }
    }
    return 'workspace';
  }

  /* Only items valid for this page survive the `sites` filter. A missing
   * `sites` field means "both"; an explicit array is authoritative. */
  function visibleItems(group, page) {
    if (!group || !Array.isArray(group.items)) return [];
    return group.items.filter(function (item) {
      if (!item || typeof item !== 'object') return false;
      var sites = item.sites;
      if (Array.isArray(sites) && sites.indexOf(page) === -1) return false;
      return true;
    });
  }

  function pickHref(item, page) {
    var hrefs = item && item.hrefs;
    if (!hrefs || typeof hrefs !== 'object') return '#';
    var primary = hrefs[page];
    if (typeof primary === 'string' && primary) return primary;
    var other = page === 'learn' ? hrefs.workspace : hrefs.learn;
    return (typeof other === 'string' && other) ? other : '#';
  }

  function slug(value) {
    return String(value == null ? '' : value).toLowerCase()
      .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  }

  function groupsForPage(features, page) {
    var groups = features && Array.isArray(features.groups) ? features.groups
      : (Array.isArray(features) ? features : []);
    return groups.filter(function (group) {
      return group && Array.isArray(group.items) && visibleItems(group, page).length > 0;
    });
  }

  function renderHtml(features, page) {
    var groups = groupsForPage(features, page);
    var used = Object.create(null);
    var html = '';
    groups.forEach(function (group, gi) {
      var items = visibleItems(group, page);
      if (!items.length) return;
      html += '<section class="biz-explore-col biz-explore-group" role="group">';
      html += '<h4>' + escapeHtml(group.title) + '</h4>';
      group.items.forEach(function (item, ii) {
        if (items.indexOf(item) === -1) return;
        var base = (slug(group.title) || 'g' + (gi + 1)) + '--' + (slug(item.name) || 'i' + (ii + 1));
        var key = base, n = 2;
        while (used[key]) { key = base + '-' + n++; }
        used[key] = 1;
        var external = item.external === true
          ? ' target="_blank" rel="noopener noreferrer"' : '';
        var action = typeof item.action === 'string' && item.action
          ? ' data-explore-action="' + escapeHtml(item.action) + '"' : '';
        html += '<a role="menuitem" class="biz-explore-item" href="' + escapeHtml(pickHref(item, page)) +
          '" data-explore-item="' + escapeHtml(key) + '" tabindex="-1"' + action + external + '>' +
          '<span class="biz-explore-ic biz-explore-icon" aria-hidden="true">' + iconHtml(item.icon) + '</span>' +
          '<span class="biz-explore-tx biz-explore-text"><b class="biz-explore-name">' +
          escapeHtml(item.name) + '</b><small class="biz-explore-desc">' +
          escapeHtml(item.desc) + '</small></span>' + ARROW + '</a>';
      });
      html += '</section>';
    });
    return html;
  }

  /* ------------------------------ DOM plumbing ----------------------------- */

  function docOf() { return state.doc || w.document || null; }

  function on(el, type, fn) {
    if (el && typeof el.addEventListener === 'function') el.addEventListener(type, fn);
  }

  function matches(node, selector) {
    if (!node || node.nodeType !== 1) return false;
    if (typeof node.matches === 'function') {
      try { return node.matches(selector); } catch (e) { /* fall through */ }
    }
    return false;
  }

  function closest(node, selector, limit) {
    for (var at = node; at && at.nodeType === 1; at = at.parentNode) {
      if (matches(at, selector)) return at;
      if (at === limit) break;
    }
    return null;
  }

  function findParts(wrapper, doc) {
    var q = function (sel) {
      return (wrapper && typeof wrapper.querySelector === 'function') ? wrapper.querySelector(sel) : null;
    };
    var button = q('.biz-explore-btn');
    var panel = q('.biz-explore-panel');
    var controls = wrapper && typeof wrapper.getAttribute === 'function'
      ? wrapper.getAttribute('aria-controls') : null;
    if (!panel && controls && doc && doc.getElementById) panel = doc.getElementById(controls);
    if (!panel && doc && doc.getElementById) panel = doc.getElementById('biz-explore-panel');
    var grid = (panel && typeof panel.querySelector === 'function')
      ? panel.querySelector('[data-explore-grid]') : null;
    if (!grid) grid = q('[data-explore-grid]');
    if (!grid && doc && doc.querySelector) grid = doc.querySelector('[data-explore-grid]');
    return { button: button, panel: panel, grid: grid };
  }

  function hoverCapable() {
    try {
      return !!(w.matchMedia && w.matchMedia('(hover: hover) and (pointer: fine)').matches);
    } catch (e) { return false; }
  }

  function locationKey() {
    var loc = w.location || {};
    return String(loc.pathname || '') + '?' + String(loc.search || '') + String(loc.hash || '');
  }

  function recordFor(node) {
    if (!node) return state.active || state.wrappers[0] || null;
    for (var i = 0; i < state.wrappers.length; i++) {
      var rec = state.wrappers[i];
      if (rec.wrapper === node || rec.button === node || rec.panel === node || rec.grid === node) return rec;
      if (rec.wrapper && typeof rec.wrapper.contains === 'function' && rec.wrapper.contains(node)) return rec;
    }
    return null;
  }

  function itemNodes(rec) {
    if (!rec || !rec.grid || typeof rec.grid.querySelectorAll !== 'function') return [];
    var nodes = Array.prototype.slice.call(rec.grid.querySelectorAll('.biz-explore-item'));
    return nodes.filter(function (n) { return !n.hidden; });
  }

  function setRoving(rec, index) {
    itemNodes(rec).forEach(function (node, i) {
      node.setAttribute('tabindex', i === index ? '0' : '-1');
    });
  }

  function focusItem(rec, index) {
    var items = itemNodes(rec);
    if (!items.length) return false;
    var at = Math.max(0, Math.min(items.length - 1, index));
    setRoving(rec, at);
    if (typeof items[at].focus === 'function') items[at].focus();
    return true;
  }

  function isOpen(rec) {
    return !!(rec && rec.panel && !rec.panel.hidden);
  }

  function cancelClose(rec) {
    if (rec && rec.timer) {
      if (typeof w.clearTimeout === 'function') w.clearTimeout(rec.timer);
      rec.timer = 0;
    }
  }

  function scheduleClose(rec) {
    cancelClose(rec);
    if (!rec || typeof w.setTimeout !== 'function') return;
    rec.timer = w.setTimeout(function () {
      rec.timer = 0;
      close(rec);
    }, state.closeDelay);
  }

  function closeAll() {
    state.wrappers.slice().forEach(function (rec) { close(rec); });
  }

  function open(rec) {
    if (!rec || !rec.panel || !itemNodes(rec).length) return false;
    state.wrappers.forEach(function (other) { if (other !== rec) close(other); });
    cancelClose(rec);
    rec.panel.hidden = false;
    /* The homepage panel is viewport-centred (fixed) so it cannot clip at
       either screen edge. Anchor its top to the pill on every open, since the
       hero row sits below the subject nav and shifts on small screens. */
    if (rec.wrapper && rec.wrapper.closest && rec.wrapper.closest('.start-top') &&
        rec.button && rec.button.getBoundingClientRect) {
      try { rec.panel.style.top = Math.round(rec.button.getBoundingClientRect().bottom + 10) + 'px'; }
      catch (e) { /* keep the CSS fallback */ }
    }
    rec.panel.setAttribute('aria-hidden', 'false');
    if (rec.button) rec.button.setAttribute('aria-expanded', 'true');
    if (rec.wrapper && rec.wrapper.classList) rec.wrapper.classList.add('is-open');
    state.active = rec;
    setRoving(rec, 0);
    return true;
  }

  function close(rec, opts) {
    if (!rec) return false;
    cancelClose(rec);
    rec.hoverOpened = false;
    if (rec.panel) {
      rec.panel.hidden = true;
      rec.panel.setAttribute('aria-hidden', 'true');
    }
    if (rec.button) rec.button.setAttribute('aria-expanded', 'false');
    if (rec.wrapper && rec.wrapper.classList) rec.wrapper.classList.remove('is-open');
    setRoving(rec, -1);
    if (state.active === rec) state.active = null;
    if (opts && opts.focusButton && rec.button && typeof rec.button.focus === 'function') {
      state.suppressFocusOpen = rec.button;
      try { rec.button.focus(); } finally { state.suppressFocusOpen = null; }
    }
    return true;
  }

  function toggle(rec) {
    if (isOpen(rec)) return close(rec);
    return open(rec);
  }

  /* Menu > More > Games opens the Fresh Game overlay (window.FreshClass.open).
   * If the game script has not loaded yet, fall back to the #games hash route,
   * which app.js also handles by opening the overlay. */
  function openGames() {
    try {
      if (w.FreshClass && typeof w.FreshClass.open === 'function') { w.FreshClass.open(); return true; }
    } catch (e) { /* fall through to the hash route */ }
    try { w.location.hash = '#games'; } catch (e2) { }
    return false;
  }

  function onKey(ev, rec, fromButton) {
    if (!ev || !rec) return;
    var key = ev.key || ev.code || '';
    if (key === 'Escape' || key === 'Esc') {
      if (!ev.__bizExploreHandled) {
        ev.__bizExploreHandled = true;
        close(rec, { focusButton: true });
      }
      return;
    }
    if (key !== 'ArrowDown' && key !== 'ArrowUp' && key !== 'Home' && key !== 'End') return;
    if (fromButton && !isOpen(rec)) open(rec);
    if (!isOpen(rec)) return;
    var items = itemNodes(rec);
    if (!items.length) return;
    if (typeof ev.preventDefault === 'function') ev.preventDefault();
    var doc = rec.doc || docOf();
    var active = doc && doc.activeElement;
    var at = fromButton ? -1 : items.indexOf(active);
    var next;
    if (key === 'Home') next = 0;
    else if (key === 'End') next = items.length - 1;
    else if (key === 'ArrowDown') next = at < 0 ? 0 : (at + 1) % items.length;
    else next = at < 0 ? items.length - 1 : (at - 1 + items.length) % items.length;
    focusItem(rec, next);
  }

  function syncLocation() {
    var key = locationKey();
    var changed = !!state.locationKey && key !== state.locationKey;
    if (changed) closeAll();
    state.locationKey = key;
    return changed;
  }

  function bindWrapper(wrapper, doc) {
    if (!wrapper || wrapper.nodeType !== 1) return null;
    for (var i = 0; i < state.wrappers.length; i++) {
      if (state.wrappers[i].wrapper === wrapper) return state.wrappers[i];
    }
    var parts = findParts(wrapper, doc);
    var rec = {
      wrapper: wrapper, button: parts.button, panel: parts.panel, grid: parts.grid,
      doc: doc, timer: 0, hoverOpened: false
    };
    if (rec.button) {
      rec.button.setAttribute('aria-expanded', 'false');
      if (rec.panel && rec.panel.id && !rec.button.getAttribute('aria-controls')) {
        rec.button.setAttribute('aria-controls', rec.panel.id);
      }
      on(rec.button, 'click', function () {
        /* Keyboard focus has already opened the panel; Enter/Space must not
           immediately close it. Pointer/tap clicks still toggle normally. */
        if (state.keyboard && isOpen(rec)) return;
        /* Hovering the pill opens the panel, so the click that follows the
           hover would toggle it straight back shut. The first click after a
           hover-open keeps the panel up; later clicks toggle as usual. */
        if (rec.hoverOpened && isOpen(rec)) { rec.hoverOpened = false; return; }
        rec.hoverOpened = false;
        toggle(rec);
      });
      on(rec.button, 'keydown', function (ev) { onKey(ev, rec, true); });
      on(rec.button, 'focus', function () {
        if (state.suppressFocusOpen === rec.button) return;
        if (state.keyboard || matches(rec.button, ':focus-visible')) open(rec);
      });
    }
    if (rec.panel) {
      rec.panel.hidden = true;
      rec.panel.setAttribute('aria-hidden', 'true');
      on(rec.panel, 'mouseenter', function () { cancelClose(rec); });
      on(rec.panel, 'mouseover', function () { cancelClose(rec); });
    }
    if (rec.grid) {
      rec.grid.setAttribute('role', 'menu');
      on(rec.grid, 'keydown', function (ev) { onKey(ev, rec, false); });
      on(rec.grid, 'click', function (ev) {
        var link = closest(ev && ev.target, '.biz-explore-item', rec.grid);
        if (!link) return;
        var action = link.getAttribute && link.getAttribute('data-explore-action');
        if (action === 'games') {
          if (ev && typeof ev.preventDefault === 'function') ev.preventDefault();
          openGames();
        }
        close(rec);
      });
    }
    on(wrapper, 'mouseenter', function () {
      if (hoverCapable()) { cancelClose(rec); if (open(rec)) rec.hoverOpened = true; }
    });
    on(wrapper, 'mouseleave', function () { scheduleClose(rec); });
    if (typeof wrapper.setAttribute === 'function') wrapper.setAttribute('data-explore-ready', '');
    state.wrappers.push(rec);
    return rec;
  }

  function bindDocument(doc) {
    if (!doc || state.boundDocs.indexOf(doc) !== -1) return;
    state.boundDocs.push(doc);
    state.doc = doc;
    state.locationKey = locationKey();
    on(doc, 'click', function (ev) {
      syncLocation();
      var target = ev && ev.target;
      if (state.active && !(target && state.active.wrapper &&
          typeof state.active.wrapper.contains === 'function' &&
          state.active.wrapper.contains(target))) close(state.active);
    });
    on(doc, 'pointerdown', function () { state.keyboard = false; });
    on(doc, 'keydown', function (ev) {
      state.keyboard = true;
      if (ev && (ev.key === 'Escape' || ev.key === 'Esc') && !ev.__bizExploreHandled) {
        var rec = state.active;
        if (isOpen(rec)) {
          ev.__bizExploreHandled = true;
          close(rec, { focusButton: true });
        }
      }
    });
    on(doc, 'focusin', syncLocation);
    on(w, 'hashchange', function () { closeAll(); state.locationKey = locationKey(); });
    on(w, 'popstate', function () { closeAll(); state.locationKey = locationKey(); });
  }

  /* -------------------------------- public API ----------------------------- */

  function init(doc) {
    doc = doc || w.document || null;
    if (!doc || typeof doc.querySelectorAll !== 'function') return api;
    state.page = pageKind(w.location, doc);
    var wrappers = doc.querySelectorAll('[data-explore]');
    for (var i = 0; i < wrappers.length; i++) bindWrapper(wrappers[i], doc);
    bindDocument(doc);
    render({ doc: doc, page: state.page });
    return api;
  }

  function render(opts) {
    opts = opts || {};
    var doc = opts.doc || docOf();
    var page = opts.page || (doc ? pageKind(w.location, doc) : state.page);
    var features = opts.features != null ? opts.features : w.BizExploreFeatures;
    var html = renderHtml(features, page);
    var count = 0;
    state.wrappers.forEach(function (rec) {
      if (doc && rec.doc && rec.doc !== doc) return;
      if (!rec.grid || typeof rec.grid.innerHTML !== 'string') return;
      rec.grid.innerHTML = html;
      count++;
      setRoving(rec, isOpen(rec) ? 0 : -1);
    });
    return count;
  }

  var api = {
    version: '1.0',
    __bizExploreState: state,
    init: init,
    open: function (which) { return open(recordFor(which)); },
    close: function (which) { return close(recordFor(which)); },
    isOpen: function (which) {
      var rec = recordFor(which);
      return rec ? isOpen(rec) : false;
    },
    render: render,
    syncLocation: syncLocation,
    configure: function (opts) {
      if (opts && typeof opts.closeDelay === 'number') state.closeDelay = opts.closeDelay;
      return state.closeDelay;
    },
    /* Pure helpers (also handy for unit tests without a DOM). */
    escapeHtml: escapeHtml,
    iconHtml: iconHtml,
    pickHref: pickHref,
    pageKind: function (location, doc) { return pageKind(location || w.location, doc || docOf()); },
    visibleItems: visibleItems,
    groupsForPage: groupsForPage,
    renderHtml: renderHtml
  };

  w.BizExploreMenu = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;

  /* The pages load this as a deferred classic script and only supply the
   * wrappers, so bootstrap here. init() is idempotent if a page calls it too. */
  if (w.document && typeof w.document.addEventListener === 'function') {
    if (w.document.readyState === 'loading') {
      w.document.addEventListener('DOMContentLoaded', function () { init(w.document); });
    } else {
      init(w.document);
    }
  }
})(typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : null));
