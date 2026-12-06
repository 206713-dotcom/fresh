/* Register the Business service worker. Registration is best-effort: if the
 * browser or the worker file is unavailable the site simply runs online. */
(function () {
  'use strict';
  if (!('serviceWorker' in navigator)) return;
  try {
    /* From learn/index.html, one level up is subjects/business/: the worker and its full scope. */
    navigator.serviceWorker.register('../sw.js?v=biz-SW12', { scope: '../' }).catch(function () { });
  } catch (e) { }
})();
