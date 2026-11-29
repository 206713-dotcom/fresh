/* EcBiz Business — G23 residual a11y: global Escape handling for embedded
 * dialogs/overlays that do not wire Escape themselves, plus focus restore.
 * ONE new file. No frameworks, no build step, no data writes, no other edits.
 *
 * window.BizDialogKeys = { mount(target, opts), unmount(), closeTop(), sweep(),
 *   ready(), version }
 *
 * READ-ONLY: overlays are discovered by querying the live DOM; this module never
 * rewrites a view, never changes a dialog's markup/data and never opens anything.
 * Closing goes through the overlay's OWN close button / close() method / callback
 * so its existing cleanup runs. Only Escape is ever acted on: no Space/arrows/
 * Enter handling, bubble phase, and an early bail on defaultPrevented, modifiers
 * or events inside a video player — so player shortcuts are never hijacked. */
(function () {
  'use strict';

  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  if (window.BizDialogKeys) return;

  var VERSION = 'biz-G23';

  /* Known live overlays (flag dialog, term popover, exam-mode body, generic
     dialogs) plus an explicit opt-in attribute for anything new. Extend via
     opts.selectors. */
  var DEFAULT_SELECTORS = [
    '[data-biz-esc]',
    '[data-biz-dialog]',
    '[data-dialog]',
    '[role="dialog"]',
    '.bfb-dialog', '.bp-dialog', '.bm-dialog', '.kt-pop',
    '.ec-op', '.ec-dialog', '.modal', '.overlay',
    'body.ec-exam-active', 'html.ec-exam-active',
    'body.bp-exam-active', 'html.bp-exam-active'
  ];
  /* Players own Space / ArrowLeft / ArrowRight / Escape. Never touch them. */
  var PLAYER_SELECTORS = [
    '.bv', '.bv-wrap', '.bv-overlay', '.bv-player', '.ecv-overlay', '.lv-overlay',
    '.vplayer', '[data-player]', '[data-vid]', 'video'
  ];
  /* Preference order — the overlay's own control first, so its handler cleans up. */
  var CLOSE_SELECTORS = [
    '[data-biz-esc-close]', '[data-close]', '[data-dismiss]',
    '[data-bfb-close]', '[data-ec-action="exit"]', '[data-ec-action="close"]',
    '[aria-label="Close"]', '[aria-label="close"]', '.kt-x', '.ec-close', '.close'
  ];

  var bound = null;          // { target, opts, onKey, onFocus, unmount }
  var records = [];          // { node, restore, seq }
  var lastOutside = null;    // last focused element outside any dialog
  var seq = 0;

  function matches(node, selector) {
    if (!node || node.nodeType !== 1) return false;
    try {
      if (typeof node.matches === 'function') return node.matches(selector);
      if (typeof node.msMatchesSelector === 'function') return node.msMatchesSelector(selector);
      if (typeof node.webkitMatchesSelector === 'function') return node.webkitMatchesSelector(selector);
    } catch (e) { }
    return false;
  }
  function closest(node, selector) {
    var n = node;
    while (n) {
      if (matches(n, selector)) return n;
      n = n.parentNode;
    }
    return null;
  }
  function inTree(node, root) {
    var n = node;
    while (n) { if (n === root) return true; n = n.parentNode; }
    return false;
  }
  function connected(node) {
    if (!node) return false;
    if (typeof node.isConnected === 'boolean') return node.isConnected;
    var n = node;
    while (n && n.parentNode) n = n.parentNode;
    return !!(n && (n === document.body || n === document.documentElement || n.nodeType === 9));
  }
  function visible(node) {
    if (!node || !connected(node)) return false;
    if (node.hidden === true) return false;
    if (node.style && node.style.display === 'none') return false;
    return true;
  }
  function selectors() {
    var list = (bound && bound.opts && bound.opts.selectors) || [];
    return DEFAULT_SELECTORS.concat(Array.prototype.slice.call(list));
  }
  function findDialogs(root) {
    var scope = root && typeof root.querySelectorAll === 'function' ? root : document;
    var out = [], found, i, j;
    var list = selectors();
    for (i = 0; i < list.length; i++) {
      try { found = scope.querySelectorAll(list[i]); } catch (e) { continue; }
      for (j = 0; j < found.length; j++) if (out.indexOf(found[j]) < 0 && visible(found[j])) out.push(found[j]);
    }
    return out;
  }
  function recordFor(node) {
    for (var i = 0; i < records.length; i++) if (records[i].node === node) return records[i];
    return null;
  }
  function focusOf(node) {
    var ae = null;
    try { ae = document.activeElement; } catch (e) { }
    if (ae && !inTree(ae, node)) return ae;
    return lastOutside && !inTree(lastOutside, node) && connected(lastOutside) ? lastOutside : null;
  }
  function restoreFocus(node) {
    var rec = recordFor(node), el = rec && rec.restore, attr = null, viaAttr = null;
    try { if (node.getAttribute) attr = node.getAttribute('data-esc-return'); } catch (e) { }
    if (attr) { try { viaAttr = document.querySelector(attr); } catch (e) { } }
    if (!el) el = viaAttr;
    if (!el && (bound && bound.opts && bound.opts.restoreFocus)) el = bound.opts.restoreFocus;
    if (!el || typeof el.focus !== 'function' || !connected(el)) return;
    try { el.focus({ preventScroll: true }); } catch (e) { try { el.focus(); } catch (e2) { } }
  }
  function emit(name, node) {
    try {
      var ev;
      if (typeof window.CustomEvent === 'function') ev = new window.CustomEvent(name, { bubbles: true });
      else { ev = document.createEvent('Event'); ev.initEvent(name, true, true); }
      node.dispatchEvent(ev);
    } catch (e) { }
  }
  function closeDialog(node) {
    var btn = null, i, found, didClose = false;
    if (!node) return false;
    for (i = 0; i < CLOSE_SELECTORS.length; i++) {
      try { found = typeof node.querySelectorAll === 'function' ? node.querySelectorAll(CLOSE_SELECTORS[i]) : null; } catch (e) { found = null; }
      if (found && found.length) { btn = found[found.length - 1]; if (btn) break; }
    }
    /* A native <dialog> is closed through its own API; it restores focus itself. */
    if (!btn && typeof node.close === 'function' && matches(node, 'dialog')) {
      try { node.close(); didClose = true; } catch (e) { }
    }
    if (btn && typeof btn.click === 'function') {
      try { btn.click(); didClose = true; } catch (e) { }
    }
    if (!didClose && bound && bound.opts && typeof bound.opts.onEscape === 'function') {
      try { didClose = bound.opts.onEscape(node) !== false; } catch (e) { didClose = true; }
    }
    emit('biz:dialog-escape', node);
    restoreFocus(node);
    for (i = records.length - 1; i >= 0; i--) if (records[i].node === node) records.splice(i, 1);
    return true;
  }
  function closeTop() {
    var list = findDialogs(document);
    if (!list.length) return false;
    return closeDialog(list[list.length - 1]);
  }
  function sweep() {
    records = records.filter(function (rec) { return visible(rec.node); });
    return records.length;
  }
  function onFocusIn(ev) {
    var t = ev && ev.target;
    if (!t || t === document) return;
    for (var i = 0; i < records.length; i++) if (inTree(t, records[i].node)) return;
    if (findDialogs(document).length) return;
    lastOutside = t;
  }
  function onKey(ev) {
    if (!ev) return;
    if (ev.key !== 'Escape' && ev.key !== 'Esc' && ev.keyCode !== 27) return;
    if (ev.defaultPrevented) return;                       // player handler already acted
    if (ev.ctrlKey || ev.metaKey || ev.altKey) return;
    var o = (bound && bound.opts) || {}, t = ev.target || null, ae = null;
    try { ae = document.activeElement; } catch (e) { }
    var skip = o.playerSelectors || PLAYER_SELECTORS, i;
    if (o.includePlayers !== true) {
      for (i = 0; i < skip.length; i++) {
        if (closest(t, skip[i]) || closest(ae, skip[i])) return;
      }
    }
    var list = findDialogs(document);
    if (!list.length) return;
    var node = list[list.length - 1], rec = recordFor(node);
    if (!rec) {
      rec = { node: node, restore: focusOf(node), seq: ++seq };
      records.push(rec);
    }
    if (o.onBeforeEscape) { try { if (o.onBeforeEscape(node) === false) return; } catch (e) { } }
    if (ev.preventDefault) ev.preventDefault();
    closeDialog(node);
  }

  function mount(target, opts) {
    if (bound) {
      if (opts) bound.opts = opts;
      return bound.unmount;
    }
    if (target && typeof target.addEventListener === 'function' && !target.nodeName) {
      opts = target; target = null;
    }
    if (!target || typeof target.addEventListener !== 'function') target = document;
    opts = opts || {};
    bound = { target: target, opts: opts, unmount: null };
    bound.onKey = onKey;
    bound.onFocus = onFocusIn;
    target.addEventListener('keydown', bound.onKey, false);
    if (target === document || target === window) document.addEventListener('focusin', bound.onFocus, true);
    bound.unmount = function () {
      if (!bound) return;
      try { target.removeEventListener('keydown', bound.onKey, false); } catch (e) { }
      try { document.removeEventListener('focusin', bound.onFocus, true); } catch (e) { }
      records = []; lastOutside = null; bound = null;
    };
    return bound.unmount;
  }
  function unmount() { if (bound) bound.unmount(); }

  window.BizDialogKeys = Object.freeze({
    mount: mount,
    unmount: unmount,
    closeTop: closeTop,
    sweep: sweep,
    ready: function () { return !!bound; },
    version: VERSION
  });
})();
