/* Register the Business service worker. Registration is best-effort: if the
 * browser or the worker file is unavailable the site simply runs online. */
(function () {
  'use strict';
  if (!('serviceWorker' in navigator)) return;
  try {
    navigator.serviceWorker.register('../../sw.js?v=biz-SW1', { scope: '../../' }).catch(function () { });
  } catch (e) { }
})();
