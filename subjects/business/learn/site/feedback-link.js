/* EcBiz Business — learn-site feedback / bug-report link (P1 parity G9, item 10).
 *
 * Port of the two Google Form links in the old workspace shell
 * (js/app.js:174 Resources dropdown, js/app.js:232 mobile drawer). Both used
 * the same destination: https://docs.google.com/forms/d/e/1FAIpQLSfujcWsOk5Kp0KFs2NlalKPPfgx6S5J6UTDIt2ykfC8ANiRYw/viewform. There is no
 * in-app form; the link opens the existing Google Form in a new tab.
 *
 * Item 10: the link is now contextual. A document-level click listener
 * intercepts any [data-biz-report] / [data-biz-feedback] anchor, cancels the
 * navigation and opens a small accessible dialog that shows WHERE the reader
 * is (page name, section/tab, full URL including the hash). The reader can add
 * "What went wrong?", then "Copy & open the form": the plain-text report is
 * copied to the clipboard and the Google Form opens in a new tab. The form
 * itself cannot be prefilled from a static page, so the dialog says so and the
 * location line is copied for the reader to paste.
 *
 * If the dialog cannot be built, preventDefault() is never called, so the
 * anchor keeps its real href/target and still opens the form. Without JS the
 * plain link works as before.
 *
 * Dependency-free: no fetch, no EC API, no CSS/font/icon dependency. Markup
 * reuses the chrome classes .biz-menu-item / .biz-drawer-item / .chip and the
 * site's existing CSS variables. Injection is idempotent. The learn header
 * ends at Tools, so a Resources menu / mobile drawer (if another page mounts
 * one) is the only automatic target; nothing is appended to the header bar.
 *
 * Public API (window.BizFeedbackLink):
 *   inject(host)  – add the link to host (element or selector). With no host,
 *                   target #resourcesMenu and #bizMobileNav only. Returns the
 *                   added anchor(s) or null.
 *   remove(host)  – remove links this module added (everywhere if no host).
 *   links()       – the links currently in the document.
 *   URL, label    – constants.
 *   open(trigger) – open the report dialog (returns true when it opened).
 *   close()       – close it if open.
 *   pageInfo()    – { name, section, route, url } for the current page.
 *   compose(what) – the plain-text report for the current page.
 */
(function () {
  'use strict';

  var URL = 'https://docs.google.com/forms/d/e/1FAIpQLSfujcWsOk5Kp0KFs2NlalKPPfgx6S5J6UTDIt2ykfC8ANiRYw/viewform';
  var LABEL = 'Feedback / bug report';
  var ATTR = 'data-biz-feedback';
  var DIALOG_ID = 'biz-report-dialog';

  /* Hash route -> human page name. Mirrors learn/site/app.js route(). */
  var PAGES = {
    '': 'Home', 'start': 'Home', 'enter': 'Home',
    'business': 'Lessons', 'models': 'Live models', 'films': 'Videos',
    'terms': 'Key terms', 'flashcards': 'Flashcards', 'quiz': 'Quick quiz',
    'diagnostic': 'Diagnostic test', 'record': 'Your record',
    'practice': 'Practice', 'practice/p2': 'Practice', 'tools': 'Tools',
    'pastpapers': 'Past papers', 'tool/pastpapers': 'Past papers',
    'export': 'Export', 'sources': 'Sources', 'help': 'Help'
  };
  /* #tool/<name> -> human tool name (keys match LearnTools[...] names). */
  var TOOLS = {
    'progress': 'Progress', 'mocks': 'Mock exams', 'checklist': 'Checklist',
    'marker': 'AI marker', 'ai-marker': 'AI marker',
    'boss': 'Boss battle', 'boss-battle': 'Boss battle',
    'compare': 'Compare', 'drill': 'MCQ drill', 'glossary': 'Glossary',
    'themes': 'Themes', 'avatar': 'Avatar studio',
    'videos': 'Videos', 'quiz': 'Quick quiz', 'pastpapers': 'Past papers'
  };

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
    /* No bar fallback: the learn header ends at the Tools link, so nothing
       (including this feedback chip) may be appended after it. The link is
       injected only into a Resources menu or mobile drawer when one exists;
       remove any stale chip from an older cached build. */
    var chip = $('.biz-feedback-bar');
    if (chip && chip.parentNode) chip.parentNode.removeChild(chip);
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

  /* ------------------------------------------------------------------ *
   * Where am I? (page name, section, full URL)
   * ------------------------------------------------------------------ */

  function hashPath() {
    var h = '';
    try { h = String((window.location && window.location.hash) || ''); } catch (e) { h = ''; }
    h = h.replace(/^#/, '');
    try { h = decodeURIComponent(h); } catch (e2) { /* keep the raw hash */ }
    return h.split('?')[0];
  }

  function trim(value) { return String(value == null ? '' : value).replace(/^\s+|\s+$/g, ''); }

  function pretty(slug) {
    var text = trim(slug).replace(/[-_/]+/g, ' ');
    if (!text) return '';
    return text.replace(/\b[a-z]/g, function (c) { return c.toUpperCase(); });
  }

  /* The lesson title is on the page as an <h1>; fall back to document.title
     ("Lesson title · EcBiz Business") when the view has not painted yet. */
  function lessonTitle() {
    var h = $('#view .lect-head h1');
    var text = h && h.textContent ? trim(h.textContent.replace(/\s+/g, ' ')) : '';
    if (text) return text;
    var title = trim(document.title);
    /* A 404 page also has an <h1>; do not report that as the lesson name. */
    if (!title || /isn't here|not found/i.test(title)) return '';
    var at = title.indexOf(' · ');
    if (at > 0) return title.slice(0, at);
    return '';
  }

  function toolName(rest) {
    /* #tool/open=checklist is an alias used by progress.js. */
    if (/^open=/.test(rest)) {
      var q = rest.slice(5).split('&')[0];
      return q || 'progress';
    }
    return rest.split('/')[0];
  }

  function tabName(path, name) {
    if (!path || path === 'start' || path === 'enter') return 'Home';
    if (path.indexOf('tool/') === 0 || path === 'tools' ||
        path === 'pastpapers' || path === 'tool/pastpapers') return 'Tools';
    if (path.indexOf('practice') === 0) return 'Practice';
    if (path === 'films' || path.indexOf('video/') === 0) return 'Videos';
    if (path === 'terms') return 'Key terms';
    if (path === 'flashcards') return 'Flashcards';
    if (path === 'quiz') return 'Quick quiz';
    if (path === 'models') return 'Live models';
    if (path === 'business') return 'Lessons';
    if (path === 'diagnostic') return 'Diagnostic test';
    if (path === 'record') return 'Your record';
    if (PAGES[path]) return PAGES[path];
    if (path.indexOf('info/') === 0) return 'About';
    /* Anything else is a lesson route. */
    return 'Lessons';
  }

  function pageInfo() {
    var path = hashPath();
    var name = PAGES[path] || '';
    if (!name) {
      if (path.indexOf('tool/') === 0) {
        name = TOOLS[toolName(path.slice(5))] || 'Tools';
      } else if (path.indexOf('info/') === 0) {
        name = pretty(path.slice(5)) || 'About';
      } else if (path.indexOf('video/') === 0) {
        name = 'Video';
      } else if (path) {
        name = lessonTitle() || pretty(path);
      } else {
        name = 'Home';
      }
    }
    var url = '';
    try { url = String((window.location && window.location.href) || ''); } catch (e) { url = ''; }
    return { name: name, section: tabName(path, name), route: path || 'start', url: url };
  }

  function compose(what) {
    var info = pageInfo();
    var note = trim(what);
    return 'Where: ' + info.name + ' · ' + info.url + '\n' +
      'What happened: ' + (note || '—');
  }

  /* ------------------------------------------------------------------ *
   * Clipboard and the form tab
   * ------------------------------------------------------------------ */

  function legacyCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '-1000px';
    ta.style.left = '-1000px';
    document.body.appendChild(ta);
    var ok = false;
    try {
      ta.select();
      if (ta.setSelectionRange) ta.setSelectionRange(0, ta.value.length);
      ok = document.execCommand('copy');
    } catch (e) { ok = false; }
    if (ta.parentNode) ta.parentNode.removeChild(ta);
    return ok;
  }

  function copyText(text) {
    var nav = window.navigator;
    var clip = nav && nav.clipboard;
    if (clip && typeof clip.writeText === 'function') {
      try {
        return clip.writeText(text).then(function () { return true; }, function () { return legacyCopy(text); });
      } catch (e) { return Promise.resolve(legacyCopy(text)); }
    }
    return Promise.resolve(legacyCopy(text));
  }

  /* A real anchor click keeps the exact rel="noopener noreferrer" the plain
     link has (window.open with noopener returns no handle and is less
     reliable). */
  function openForm() {
    try {
      var a = document.createElement('a');
      a.href = URL;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.style.position = 'fixed';
      a.style.top = '-1000px';
      a.style.left = '-1000px';
      document.body.appendChild(a);
      a.click();
      setTimeout(function () { if (a.parentNode) a.parentNode.removeChild(a); }, 0);
      return true;
    } catch (e) { return false; }
  }

  /* ------------------------------------------------------------------ *
   * The dialog
   * ------------------------------------------------------------------ */

  function dialogHtml(info) {
    return '<div class="biz-report" role="dialog" aria-modal="true" ' +
        'aria-labelledby="biz-report-title" aria-describedby="biz-report-desc" tabindex="-1">' +
        '<div class="biz-report-head">' +
          '<p class="kicker">Report a problem</p>' +
          '<h2 id="biz-report-title">Tell us what went wrong</h2>' +
          '<button type="button" class="biz-report-x" data-close aria-label="Close">×</button>' +
        '</div>' +
        '<p class="biz-report-desc" id="biz-report-desc">The Google Form opens in a new tab. ' +
          'A static page cannot prefill that form, so your location line is copied for you to paste ' +
          'into its first question.</p>' +
        '<div class="biz-report-where">' +
          '<label>Page<input type="text" readonly value="' + esc(info.name) + '"></label>' +
          '<label>Section<input type="text" readonly value="' + esc(info.section) + '"></label>' +
          '<label class="biz-report-url">Address<input type="text" readonly value="' + esc(info.url) + '"></label>' +
        '</div>' +
        '<label class="biz-report-what">What went wrong?' +
          '<span>Optional, but it helps us reproduce it.</span>' +
          '<textarea rows="4" placeholder="e.g. The video for Unit 2 would not play on my phone."></textarea>' +
        '</label>' +
        '<label class="biz-report-preview" hidden>Report text (copy it yourself)' +
          '<textarea rows="3" readonly></textarea>' +
        '</label>' +
        '<p class="biz-report-status" role="status" aria-live="polite"></p>' +
        '<div class="biz-report-actions">' +
          '<button type="button" class="btn small" data-biz-report-copy>Copy &amp; open the form</button>' +
          '<button type="button" class="chip" data-close>Cancel</button>' +
        '</div>' +
      '</div>';
  }

  function openReport(trigger) {
    if (!document.body) return false;
    if (document.getElementById(DIALOG_ID)) return true;
    var info = pageInfo();
    var overlay = document.createElement('div');
    overlay.id = DIALOG_ID;
    overlay.className = 'biz-report-ov';
    overlay.setAttribute('data-biz-report-overlay', '');
    overlay.innerHTML = dialogHtml(info);
    document.body.appendChild(overlay);
    document.body.classList.add('biz-report-open');

    var dialog = overlay.querySelector('.biz-report');
    var textarea = overlay.querySelector('.biz-report-what textarea');
    var status = overlay.querySelector('.biz-report-status');
    var preview = overlay.querySelector('.biz-report-preview');
    var previewText = overlay.querySelector('.biz-report-preview textarea');
    var copyButton = overlay.querySelector('[data-biz-report-copy]');
    var opener = isEl(trigger) ? trigger : null;

    function close() {
      var node = document.getElementById(DIALOG_ID);
      if (!node) return;
      if (node.parentNode) node.parentNode.removeChild(node);
      document.body.classList.remove('biz-report-open');
      var back = opener;
      opener = null;
      if (back && typeof back.focus === 'function') {
        try { back.focus({ preventScroll: true }); }
        catch (e) { try { back.focus(); } catch (e2) { /* gone */ } }
      }
    }

    function setStatus(text) { if (status) status.textContent = text; }

    function doCopy() {
      var report = compose(textarea ? textarea.value : '');
      /* Start the clipboard write inside the click gesture, then open the
         form synchronously so the popup is not blocked. */
      copyText(report).then(function (ok) {
        if (ok) {
          setStatus('Location copied. Paste it into the first question of the form.');
        } else {
          setStatus('Automatic copy did not work. Select the text below and copy it yourself.');
          if (preview && previewText) {
            preview.hidden = false;
            previewText.value = report;
            try { previewText.focus(); previewText.select(); } catch (e) { /* ignore */ }
          }
        }
      }, function () {
        setStatus('Automatic copy did not work. Select the text below and copy it yourself.');
        if (preview && previewText) {
          preview.hidden = false;
          previewText.value = report;
          try { previewText.focus(); previewText.select(); } catch (e) { /* ignore */ }
        }
      });
      var opened = openForm();
      if (!opened) setStatus('The form did not open. Use the copied location line and the link in the footer.');
    }

    overlay.addEventListener('click', function (event) {
      if (event.target === overlay) { close(); return; }
      var target = event.target;
      if (!target || !target.closest) return;
      if (target.closest('[data-close]')) { close(); return; }
      if (target.closest('[data-biz-report-copy]')) doCopy();
    });

    overlay.addEventListener('keydown', function (event) {
      if (!event) return;
      if (event.key === 'Escape' || event.key === 'Esc' || event.keyCode === 27) {
        if (event.preventDefault) event.preventDefault();
        if (event.stopPropagation) event.stopPropagation();
        close();
        return;
      }
      if (event.key !== 'Tab') return;
      var focusables = dialog.querySelectorAll('button, textarea, input, [href], [tabindex]:not([tabindex="-1"])');
      var list = [];
      [].forEach.call(focusables, function (el) {
        if (el.disabled || el.hidden) return;
        if (el.type === 'hidden') return;
        list.push(el);
      });
      if (!list.length) return;
      var first = list[0], last = list[list.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        if (event.preventDefault) event.preventDefault();
        try { last.focus(); } catch (e) { /* ignore */ }
      } else if (!event.shiftKey && document.activeElement === last) {
        if (event.preventDefault) event.preventDefault();
        try { first.focus(); } catch (e) { /* ignore */ }
      }
    });

    if (textarea) {
      try { textarea.focus({ preventScroll: true }); }
      catch (e) { try { textarea.focus(); } catch (e2) { /* ignore */ } }
    }
    return true;
  }

  function closeReport() {
    var node = document.getElementById(DIALOG_ID);
    if (!node) return false;
    if (node.parentNode) node.parentNode.removeChild(node);
    document.body.classList.remove('biz-report-open');
    return true;
  }

  /* Intercept the footer link and every link this module injects. Only a
     successful dialog open cancels the navigation; otherwise the real href
     (the Google Form, target=_blank) still works. */
  function reportLink(node) {
    if (!node || node.nodeType !== 1 || !node.closest) return null;
    return node.closest('[data-biz-report], [' + ATTR + '], .biz-feedback');
  }

  function onClick(event) {
    if (!event || event.defaultPrevented) return;
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    var link = reportLink(event.target);
    if (!link) return;
    var opened = false;
    try { opened = openReport(link); } catch (e) { opened = false; }
    if (opened && event.preventDefault) event.preventDefault();
  }

  document.addEventListener('click', onClick, false);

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
    links: links,
    open: openReport,
    close: closeReport,
    pageInfo: pageInfo,
    compose: compose
  });
}());
