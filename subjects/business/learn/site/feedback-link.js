/* EcBiz Business — learn-site feedback / bug-report link (P1 parity G9).
 *
 * Port of the two Google Form links in the old workspace shell
 * (js/app.js:174 Resources dropdown, js/app.js:232 mobile drawer). Both used
 * the same destination: https://forms.gle/6X2CAR1LkSQGRBx68. There is no
 * in-app form; the link opens the existing Google Form in a new tab.
 *
 * Dependency-free: no fetch, no EC API, no CSS/font/icon dependency. Markup
 * reuses the chrome classes .biz-menu-item / .biz-drawer-item / .chip and the
 * site's existing CSS variables. Injection is idempotent and safe to call
 * before or after BizChrome.mount(): a temporary header chip is replaced by
 * the dropdown + drawer links when the chrome appears.
 *
 * Public API (window.BizFeedbackLink):
 *   inject(host)  – add the link to host (element or selector). With no host,
 *                   target #resourcesMenu and #bizMobileNav, falling back to
 *                   the header bar. Returns the added anchor(s) or null.
 *   remove(host)  – remove links this module added (everywhere if no host).
 *   links()       – the links currently in the document.
 *   URL, label    – constants.
 */
(function () {
  'use strict';

  var URL = 'https://forms.gle/6X2CAR1LkSQGRBx68';
  var LABEL = 'Feedback / bug report';
  var ATTR = 'data-biz-feedback';

  function $(selector, root) { return (root || document).querySelector(selector); }
  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }
  function isEl(node) { return !!(node && node.nodeType === 1); }
  function resolve(host) {
    if (!host) return null;
    if (typeof host === 'string') {
      try { return $(host); }
      catch (e) { return document.getElementById(host.replace(/^#/, '')); }
    }
    return isEl(host) ? host : null;
  }
  function isMenu(node) { return node.id === 'resourcesMenu' || !!(node.classList && node.classList.contains('biz-menu')); }
  function isDrawer(node) { return node.id === 'bizMobileNav' || !!(node.classList && node.classList.contains('biz-drawer')); }

  /* One anchor factory: the security attributes exactly match the old shell
     (target="_blank" rel="noopener noreferrer" — rel includes noopener). */
  function makeLink(className, body, menuitem) {
    var a = document.createElement('a');
    a.className = className;
    a.href = URL;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.title = LABEL + ' (opens in a new tab)';
    a.setAttribute('aria-label', LABEL + ' — opens in a new tab');
    if (menuitem) a.setAttribute('role', 'menuitem');
    a.setAttribute(ATTR, '');
    a.innerHTML = body;
    return a;
  }
  function menuLink() {
    return makeLink('biz-menu-item biz-feedback',
      '<span>💡 ' + esc(LABEL) + '</span><small>Report a bug or send a suggestion ↗</small>', true);
  }
  function drawerLink() {
    return makeLink('biz-drawer-item biz-feedback',
      '<span>💡 ' + esc(LABEL) + '</span><small class="biz-pill">Feedback ↗</small>', false);
  }
  function barLink() {
    return makeLink('chip biz-feedback biz-feedback-bar',
      '<span aria-hidden="true">💡</span> ' + esc(LABEL), false);
  }

  function inject(host) {
    /* No host: cover both places the old shell had the link. */
    if (host === undefined || host === null) return injectAll();
    var node = resolve(host);
    if (!node) return null;
    if (node.getAttribute && node.getAttribute(ATTR) !== null) return node;
    if (node.querySelector) {
      var already = node.querySelector('[' + ATTR + ']');
      if (already) return already;
    }
    var a = isMenu(node) ? menuLink() : isDrawer(node) ? drawerLink() : barLink();
    node.appendChild(a);
    return a;
  }

  function injectAll() {
    var out = [], menu = $('#resourcesMenu'), drawer = $('#bizMobileNav');
    if (menu) { var m = inject(menu); if (m) out.push(m); }
    if (drawer) { var d = inject(drawer); if (d) out.push(d); }
    if (!menu && !drawer) {
      var bar = $('#bar') || $('header.bar') || $('.bar');
      if (bar) { var b = inject(bar); if (b) out.push(b); }
    } else {
      /* The pre-chrome header chip was only a fallback; the menu and drawer
         now carry the link, so do not show the same link three times. */
      var chip = $('.biz-feedback-bar');
      if (chip && chip.parentNode) chip.parentNode.removeChild(chip);
    }
    return out;
  }

  function remove(host) {
    var nodes = [];
    if (host) {
      var node = resolve(host);
      if (!node) return;
      if (node.getAttribute && node.getAttribute(ATTR) !== null) nodes.push(node);
      if (node.querySelectorAll) {
        [].forEach.call(node.querySelectorAll('[' + ATTR + ']'), function (a) { nodes.push(a); });
      }
    } else {
      [].forEach.call(document.querySelectorAll('[' + ATTR + ']'), function (a) { nodes.push(a); });
    }
    nodes.forEach(function (a) { if (a.parentNode) a.parentNode.removeChild(a); });
  }

  function links() { return [].slice.call(document.querySelectorAll('[' + ATTR + ']')); }

  /* Run once on DOM ready (header bar) and again when app.js finishes booting
     (BizChrome has mounted its menus by then). Both passes are idempotent. */
  function boot() { inject(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot, { once: true });
  else boot();
  document.addEventListener('fresh-science-ready', boot);

  window.BizFeedbackLink = Object.freeze({
    URL: URL,
    label: LABEL,
    inject: inject,
    remove: remove,
    links: links
  });
}());
