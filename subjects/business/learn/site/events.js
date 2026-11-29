/* EcBiz shared DOM events — tiny, dependency-free notification helper.
   window.BizEvents.historyChanged() dispatches "biz:history-change" on document;
   chrome.js listens for it and refreshes the review badge. Safe no-op when
   CustomEvent or document is unavailable (non-browser / older runtimes). */
(function () {
  'use strict';

  function historyChanged() {
    if (typeof CustomEvent !== 'function' || typeof document === 'undefined') return;
    try {
      if (typeof document.dispatchEvent === 'function') {
        document.dispatchEvent(new CustomEvent('biz:history-change', { detail: { at: Date.now() } }));
      }
    } catch (e) { }
  }

  window.BizEvents = { historyChanged: historyChanged };
})();
