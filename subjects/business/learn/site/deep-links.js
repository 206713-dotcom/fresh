/* EcBiz Business — in-app deep links and legacy aliases (G11).
   Standalone, no dependencies. Loaded before site/app.js; call
   window.BizDeepLinks.redirectIfNeeded() once at boot.

   Scope: subjects/fresh-embed.js OWNS the old-entry-page ?open= / ?tab= / ?view=
   -> #hash redirect table (and the bare-hash map). This module deliberately does
   NOT re-map those names. It handles only the residue fresh-embed does not know:
     signin / sign-in / signup / sign-up -> overview (#start), with a short
       non-blocking note that accounts were removed;
     dashboard -> #tool/progress;
     quick-quiz / challenge -> #quiz;
     ?id=VID... -> #video/<id> (the bridge owned by G8 / site/video-bridge.js).
   It also consumes the #tool/open=<alias> FORM that fresh-embed produces for
   unknown old ?open= links, so old bookmarks to those aliases still land.
   The canonical hash is written with history.replaceState (no extra history
   entry) and a hashchange is dispatched so an already-attached router reacts.
*/
(function () {
  'use strict';
  if (window.BizDeepLinks) return;

  var ALIAS = {
    'signin': { hash: '#start', note: true },
    'sign-in': { hash: '#start', note: true },
    'signup': { hash: '#start', note: true },
    'sign-up': { hash: '#start', note: true },
    'dashboard': { hash: '#tool/progress' },
    'quick-quiz': { hash: '#quiz' },
    'challenge': { hash: '#quiz' }
  };
  var NOTE = 'Accounts are no longer part of Business — everything is saved on this device. You are on the overview.';
  var ID_OK = /^[A-Za-z0-9_.-]+$/;
  var didRedirect = false;
  var noteEl = null, noteTimer = 0;

  function clean(v) { return String(v == null ? '' : v).trim().toLowerCase(); }
  function decoded(s) { try { return decodeURIComponent(s); } catch (e) { return s; } }

  /* Read the three query keys we own. `search` is optional (tests pass a string). */
  function parse(search) {
    var href = location.href;
    var q = new URLSearchParams(search == null ? location.search : search);
    var hash = '';
    try { hash = decoded(new URL(href).hash.slice(1)); } catch (e) { hash = decoded(String(location.hash || '').slice(1)); }
    return { open: q.get('open'), tab: q.get('tab'), id: q.get('id'), view: q.get('view'), hash: hash };
  }

  /* Resolve an input to { hash, note, source } or null. Query aliases win over
     the hash form, which wins over ?id=. Unknown names are left to fresh-embed. */
  function resolve(input) {
    var p = input && typeof input === 'object' ? input : parse(input);
    var name = clean(p.open || p.tab);
    if (Object.prototype.hasOwnProperty.call(ALIAS, name)) {
      var a = ALIAS[name];
      return { hash: a.hash, note: !!a.note, source: (p.open ? 'open' : 'tab') + '=' + name };
    }
    var hm = /^tool\/open=(.+)$/.exec(p.hash || '');
    if (hm) {
      var rest = decoded(hm[1]), hp = new URLSearchParams(rest);
      var hname = clean(hp.get('open') || rest.split('&')[0]);
      if (Object.prototype.hasOwnProperty.call(ALIAS, hname)) {
        var b = ALIAS[hname];
        return { hash: b.hash, note: !!b.note, source: 'hash=tool/open=' + hname };
      }
    }
    var id = String(p.id || '').trim();
    if (id && ID_OK.test(id)) {
      return { hash: '#video/' + encodeURIComponent(id), note: false, source: 'id=' + id };
    }
    return null;
  }

  /* Rewrite the URL to the canonical hash. Drop only the query keys we consumed,
     preserving any unrelated parameters and the original pathname. */
  function consumeUrl(res) {
    var pathname, search;
    try {
      var u = new URL(location.href);
      u.searchParams.delete('open');
      u.searchParams.delete('tab');
      u.searchParams.delete('id');
      pathname = u.pathname;
      search = u.searchParams.toString();
    } catch (e) {
      pathname = location.pathname || '';
      search = '';
    }
    return pathname + (search ? '?' + search : '') + res.hash;
  }

  function dismiss() {
    if (noteTimer) { clearTimeout(noteTimer); noteTimer = 0; }
    if (noteEl && noteEl.parentNode) noteEl.parentNode.removeChild(noteEl);
    noteEl = null;
  }

  /* A polite status toast, never a modal: no overlay, no focus trap, dismissible
     and auto-hidden. Inline styles keep this file dependency-free. */
  function showNote() {
    if (noteEl) return;
    noteEl = document.createElement('div');
    noteEl.className = 'biz-deeplinks-note';
    noteEl.setAttribute('role', 'status');
    noteEl.textContent = NOTE;
    var x = document.createElement('button');
    x.type = 'button';
    x.setAttribute('aria-label', 'Dismiss');
    x.textContent = '\u00d7';
    x.style.cssText = 'position:absolute;right:6px;top:5px;border:0;background:transparent;color:#eaf6ee;font:20px/1 system-ui,sans-serif;padding:2px 7px;cursor:pointer';
    x.addEventListener('click', dismiss);
    noteEl.appendChild(x);
    noteEl.style.cssText = 'position:fixed;left:50%;bottom:18px;transform:translateX(-50%);width:max-content;max-width:calc(100vw - 24px);box-sizing:border-box;z-index:9999;padding:10px 38px 10px 14px;border:1px solid rgba(63,143,95,.55);border-radius:10px;background:#10251a;color:#eaf6ee;font:500 13px/1.45 system-ui,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.35)';
    (document.body || document.documentElement).appendChild(noteEl);
    noteTimer = setTimeout(dismiss, 7000);
  }

  /* Called once at boot. Safe to call repeatedly: the first successful redirect
     latches. Returns true only when it actually rewrote the URL. */
  function redirectIfNeeded() {
    if (didRedirect) return false;
    var res = resolve();
    if (!res) return false;
    didRedirect = true;
    try { history.replaceState(null, '', consumeUrl(res)); }
    catch (e) { try { location.hash = res.hash.slice(1); } catch (e2) { } }
    try { dispatchEvent(new Event('hashchange')); } catch (e) { }
    if (res.note) showNote();
    return true;
  }

  window.BizDeepLinks = {
    ALIAS: ALIAS,
    NOTE: NOTE,
    parse: parse,
    resolve: resolve,
    redirectIfNeeded: redirectIfNeeded,
    dismissNote: dismiss,
    /* test helper only: re-arm the one-shot guard and remove any toast */
    reset: function () { didRedirect = false; dismiss(); }
  };
})();
