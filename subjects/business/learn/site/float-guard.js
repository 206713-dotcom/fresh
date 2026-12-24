/* EcBiz Business — keep the shared Freshly helper off the page's own controls on phones.
 *
 * WHY. freshly/freshly.js is shared by every subject, so Business cannot change it.
 * On a first visit it shows a one-time promo bubble ("Hi, I'm Freshly! Ask me where
 * anything is on Fresh.") that is ~220px wide and sits ~25px above the round
 * launcher. On a 390px phone that bubble lands straight on top of the page's own
 * "Diagnostic test" button and the line under it:
 *   bubble 733 -> 785,  left 10 -> 231   (measured at 390x844)
 *   button 720 -> 764,  left 20 -> 157
 * The helper itself is fine — the launcher and the panel do not cover anything.
 * So Business hides ONLY that bubble, and only on phones.
 *
 * HOW. The bubble lives inside #freshly-root's OPEN shadow root, where page CSS
 * cannot reach it. This file injects one <style> into that shadow root that hides
 * .fy-nudge. .fy-launch (the round helper button) and .fy-panel (the chat panel)
 * are never touched. On wider screens nothing is injected (and if the window is
 * widened, the rule is removed again).
 *
 * It is deliberately tiny and defensive: no dependencies, no build step, no
 * fetch, idempotent, tolerant of the shadow host appearing later (a few cheap
 * retries plus a body childList observer), and silent if #freshly-root never
 * appears at all.
 */
(function () {
  'use strict';

  var PHONE_MAX = 600;
  var STYLE_ID = 'biz-float-guard';
  var CSS = '.fy-nudge { display: none !important; }';
  var MAX_TRIES = 20;
  var RETRY_MS = 500;

  function isPhone() {
    try {
      if (window.matchMedia) return window.matchMedia('(max-width: ' + PHONE_MAX + 'px)').matches;
      return window.innerWidth <= PHONE_MAX;
    } catch (e) {
      return false;
    }
  }

  function shadowOf() {
    var host = document.getElementById('freshly-root');
    return host && host.shadowRoot ? host.shadowRoot : null;
  }

  /* Returns true once the shadow host is there (whether or not a rule was needed),
     false while it is still missing. Never throws. */
  function apply() {
    var shadow = shadowOf();
    if (!shadow) return false;
    try {
      var style = shadow.getElementById(STYLE_ID);
      if (isPhone()) {
        if (!style) {
          style = document.createElement('style');
          style.id = STYLE_ID;
          style.textContent = CSS;
          shadow.appendChild(style);
        }
      } else if (style && style.parentNode) {
        style.parentNode.removeChild(style);
      }
    } catch (e) { /* a broken shadow root must not break the page */ }
    return true;
  }

  var tries = 0;
  var observer = null;

  function stop() {
    if (observer) {
      try { observer.disconnect(); } catch (e) { }
      observer = null;
    }
  }

  function attempt() {
    if (apply()) { stop(); return; }
    if (tries++ >= MAX_TRIES) { stop(); return; }
    window.setTimeout(attempt, RETRY_MS);
  }

  function watch() {
    if (apply()) return;
    attempt();
    if (!observer && typeof MutationObserver === 'function' && document.body) {
      try {
        observer = new MutationObserver(function () {
          if (apply()) stop();
        });
        observer.observe(document.body, { childList: true });
      } catch (e) { }
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', watch, { once: true });
  } else {
    watch();
  }

  /* Rotating a phone, or resizing a desktop window, re-evaluates the phone rule. */
  window.addEventListener('resize', function () { apply(); }, { passive: true });
})();
