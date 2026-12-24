/* Business A Level menu: items whose A Level page is not written yet (A Level links
 * rewritten to #a-level/soon/... by a-level/embed.js) stay visible in the Business menu,
 * greyed out and unclickable, with a short "Coming later" hint, instead of landing on
 * "This part of the course is not written yet".
 * Active only while the A Level course is open; IGCSE menu links are left alone.
 * Loaded synchronously in <head> before a-level/embed.js so the capture click guard
 * runs before embed.js's own menu redirect. */
(function () {
  'use strict';

  // Original Business hrefs that embed.js maps to an #a-level/soon/... page.
  var SOON = {
    '#films': 1,
    '#models': 1,
    '#tool/mocks': 1,
    '#pastpapers': 1,
    '#record': 1,
    '#tools': 1,
    '#tool/formulas': 1,
    '#tool/sheets': 1,
    '#tool/compare': 1,
    '#tool/checklist': 1,
    '#tool/review': 1,
    '#tool/progress': 1,
    '#tool/boss': 1,
    '#tool/achievements': 1,
    '#tool/focus': 1,
    '#tool/themes': 1,
    '#help': 1,
    'lab/': 1,
    '../../key-notes/#business-studies': 1,
    '../../../planner.html': 1
  };

  var inALevel = function () { return /^#a-level(\/|$)/.test(location.hash || ''); };

  function blockClick(e) {
    var t = e.target;
    if (!t || !t.closest) return;
    var a = t.closest('a.biz-soon-off');
    if (!a) return;
    e.preventDefault();
    e.stopImmediatePropagation();
  }
  addEventListener('click', blockClick, true);
  addEventListener('auxclick', blockClick, true);
  addEventListener('keydown', function (e) {
    if (e.key !== 'Enter') return;
    var t = e.target;
    var a = t && t.closest && t.closest('a.biz-soon-off');
    if (!a) return;
    e.preventDefault();
    e.stopImmediatePropagation();
  }, true);

  var css = document.createElement('style');
  css.id = 'biz-soon-style';
  css.textContent =
    '.biz-explore-item.biz-soon-off { opacity: .5; filter: grayscale(1); cursor: default; }' +
    '.biz-explore-item.biz-soon-off:hover, .biz-explore-item.biz-soon-off:focus-visible { background: none; }' +
    '.biz-soon-hint { display: block; margin-top: 2px; font-size: 11px; line-height: 1.2; font-weight: 500; letter-spacing: .01em; color: inherit; opacity: .85; }' +
    'header a.biz-soon-off, nav.bnav a.biz-soon-off { opacity: .5; filter: grayscale(1); cursor: default; }';
  (document.head || document.documentElement).appendChild(css);

  function turnOff(a, inMenu) {
    if (!a.classList.contains('biz-soon-off')) a.classList.add('biz-soon-off');
    a.setAttribute('aria-disabled', 'true');
    if (inMenu) {
      if (!a.querySelector('.biz-soon-hint')) {
        var tag = document.createElement('small');
        tag.className = 'biz-soon-hint';
        tag.textContent = 'Coming later';
        (a.querySelector('.biz-explore-tx') || a).appendChild(tag);
      }
    } else if (!a.hasAttribute('data-soon-tip')) {
      a.setAttribute('data-soon-tip', a.getAttribute('title') || '');
      a.setAttribute('title', 'Coming later');
    }
  }

  function turnAllOn() {
    var list = document.querySelectorAll('a.biz-soon-off');
    for (var i = 0; i < list.length; i++) {
      var a = list[i];
      a.classList.remove('biz-soon-off');
      a.removeAttribute('aria-disabled');
      if (a.hasAttribute('data-soon-tip')) {
        var oldTitle = a.getAttribute('data-soon-tip');
        if (oldTitle) a.setAttribute('title', oldTitle); else a.removeAttribute('title');
        a.removeAttribute('data-soon-tip');
      }
      var tags = a.querySelectorAll('.biz-soon-hint');
      for (var k = tags.length - 1; k >= 0; k--) tags[k].remove();
    }
  }

  function sync() {
    if (!inALevel()) { turnAllOn(); return; }
    var list = document.querySelectorAll('[data-explore-grid] a.biz-explore-item, header a[href], nav.bnav a[href]');
    for (var i = 0; i < list.length; i++) {
      var a = list[i];
      if (a.closest('.tabs')) continue;
      var h = a.getAttribute('href') || '';
      if (/^#a-level\/soon(\/|$)/.test(h) || SOON[h]) turnOff(a, !!a.closest('[data-explore-grid]'));
    }
  }

  var queued = false;
  function scheduleSync() {
    if (queued) return;
    queued = true;
    (window.queueMicrotask || function (f) { setTimeout(f, 0); })(function () { queued = false; sync(); });
  }

  addEventListener('hashchange', function () { sync(); setTimeout(sync, 60); });
  addEventListener('popstate', sync);

  function start() {
    sync();
    if (window.MutationObserver && document.body) {
      var mo = new MutationObserver(scheduleSync);
      mo.observe(document.body, { childList: true, subtree: true });
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
