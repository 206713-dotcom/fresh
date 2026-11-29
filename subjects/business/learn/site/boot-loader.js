/* EcBiz Business — gz-first boot data + nav-intent prefetch (G12).
   Standalone, no dependencies. Exposes window.BizBootLoader.

   app.js keeps its own getJSON for section banks / papers / videos / lesson
   practice. The integrator swaps ONLY the six-file boot Promise.all to
   BizBootLoader.boot([...]) (exact request: .run-notes/requests/OWNER-G12.md).

   Boot path: window.LearnData.load(name) -> data/gz/<name>.json.gz ->
   DecompressionStream -> JSON, with a plain data/<name>.json fallback. If
   site/data.js is absent, a <script> for it is injected lazily and awaited
   before the gz attempt; a timeout falls straight back to plain JSON.
   Results are cached as Promises, so boot() and prefetch() share one fetch.
*/
(function () {
  'use strict';
  if (window.BizBootLoader) return;

  var DATA = '../data/';           /* relative to learn/index.html, as in app.js:11 */
  var cache = Object.create(null); /* name -> Promise<parsed> */
  var failed = Object.create(null);
  var ldWait = null;
  var intentInstalled = false;

  function normalise(name) {
    return String(name == null ? '' : name).trim().replace(/\.json(?:\.gz)?$/i, '');
  }
  function plain(name) {
    return fetch(DATA + name + '.json').then(function (r) {
      if (!r.ok) throw new Error('json ' + r.status + ' ' + name);
      return r.json();
    });
  }

  /* Resolve window.LearnData, injecting site/data.js if it is not on the page.
     Reuse an existing data.js tag if one is present but not finished loading. */
  function ensureLearnData(timeoutMs) {
    if (window.LearnData && typeof window.LearnData.load === 'function') {
      ldWait = null;
      return Promise.resolve(window.LearnData);
    }
    if (ldWait) return ldWait;
    var limit = timeoutMs == null ? 2500 : timeoutMs;
    ldWait = new Promise(function (resolve) {
      var settled = false, timer = 0;
      function finish(ld) {
        if (settled) return;
        settled = true;
        if (timer) clearTimeout(timer);
        resolve(ld && typeof ld.load === 'function' ? ld : null);
      }
      function check() {
        if (window.LearnData && typeof window.LearnData.load === 'function') finish(window.LearnData);
      }
      timer = setTimeout(function () {
        finish(window.LearnData && typeof window.LearnData.load === 'function' ? window.LearnData : null);
      }, limit);

      var src = 'site/data.js';
      var here = document.currentScript;
      if (here && here.src) { try { src = new URL('data.js', here.src).href; } catch (e) { } }

      var tag = null, tags = document.querySelectorAll('script[src]'), i;
      for (i = 0; i < tags.length; i++) {
        if (/data\.js(?:\?|$)/.test(tags[i].getAttribute('src') || '')) { tag = tags[i]; break; }
      }
      if (!tag) {
        tag = document.createElement('script');
        tag.src = src;
        tag.async = true;
        (document.head || document.body).appendChild(tag);
      }
      tag.addEventListener('load', check);
      tag.addEventListener('error', function () { finish(null); });
      check(); /* a freshly injected tag can already have been cached */
    });
    return ldWait;
  }

  /* One name -> one cached Promise of parsed data. Gz first via LearnData,
     plain JSON on any gz/LearnData failure. */
  function load(name) {
    var key = normalise(name);
    if (!key) return Promise.reject(new Error('BizBootLoader: empty data name'));
    if (cache[key]) return cache[key];
    if (failed[key]) return Promise.reject(new Error('BizBootLoader: ' + key + ' failed earlier'));

    var p = ensureLearnData().then(function (LD) {
      if (!LD) return plain(key);
      var lp;
      try { lp = Promise.resolve(LD.load(key)); }
      catch (e) { lp = Promise.reject(e); }
      return lp.then(function (v) { return v; }, function () { return plain(key); });
    }).then(function (v) {
      return v;
    }, function (e) {
      failed[key] = true;
      delete cache[key]; /* allow a later retry (e.g. after reconnect) */
      throw e;
    });
    cache[key] = p;
    return p;
  }

  /* names: array (preferred) or a single name. Always resolves to an ARRAY in
     the same order, so app.js can destructure the six boot files as before. */
  function boot(names) {
    var list = Array.isArray(names) ? names : (names == null ? [] : [names]);
    return Promise.all(list.map(load));
  }

  /* Fire-and-forget warm of one name. Never rejects the caller's chain. */
  function prefetch(name) {
    try { return load(name).then(function () { return true; }, function () { return false; }); }
    catch (e) { return Promise.resolve(false); }
  }

  /* Tool/nav destination -> data to warm on hover or keyboard focus. Deliberately
     small: a single MCQ section, not the multi-MB banks the old fast-load warms
     only on high-memory devices. */
  var NAV_DATA = {
    practice: ['paper1-index'], paper1: ['paper1-index'], paper2: ['paper2-index'],
    mocks: ['paper1-index', 'paper2-index'],
    quiz: ['mcq-section1'], 'quick-quiz': ['mcq-section1'], challenge: ['mcq-section1'],
    drill: ['mcq-section1'], boss: ['mcq-section1'],
    checklist: ['syllabus-static', 'glossary'], progress: ['glossary', 'syllabus-static'],
    business: ['lessons'], lessons: ['lessons'], models: ['lessons'],
    films: ['videos_manifest'], videos: ['videos_manifest'],
    terms: ['glossary'], glossary: ['glossary'], flashcards: ['glossary'],
    tools: ['syllabus-static', 'glossary']
  };

  function onIntent(e) {
    var t = e && e.target;
    if (!t || typeof t.closest !== 'function') return;
    var control = t.closest('[data-tool], [data-nav]');
    if (!control) return;
    var name = control.getAttribute('data-tool') || control.getAttribute('data-nav') || '';
    var list = NAV_DATA[name];
    if (!list) return;
    for (var i = 0; i < list.length; i++) prefetch(list[i]);
  }

  function installIntent() {
    if (intentInstalled || typeof document.addEventListener !== 'function') return;
    intentInstalled = true;
    document.addEventListener('pointerover', onIntent, { passive: true });
    document.addEventListener('focusin', onIntent);
  }
  installIntent();

  window.BizBootLoader = {
    boot: boot,
    prefetch: prefetch,
    load: load,
    normalise: normalise,
    NAV_DATA: NAV_DATA,
    has: function (name) { return !!cache[normalise(name)]; },
    clear: function () { cache = Object.create(null); failed = Object.create(null); ldWait = null; }
  };
})();
