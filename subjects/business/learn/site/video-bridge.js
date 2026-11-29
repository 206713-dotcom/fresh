/* EcBiz Business — SPA video deep-link bridge (G8).
 *
 * Port of the old `subjects/business/video.html` entry page into the hash-routed
 * learn site. The old page was an iframe whose only job was: read ?id=, resolve
 * it against the 25-film manifest + 61 syllabus-point videos, open the player,
 * and tell the embedding page when the viewer closed it:
 *     parent.postMessage({ type: 'fresh-video-closed', id }, location.origin)
 *
 * This file does the same thing without an iframe and without new dependencies:
 *   - understands #video/<id> (SPA route) and ?id=<id> (legacy/embed query);
 *   - resolves ids exactly like the old video-id-resolver.js did (exact manifest
 *     id wins, then exact syllabus id / chapter code, then short id -> first
 *     syllabus point) against the SAME merged catalogues (25 + 61);
 *   - mounts window.BizVideo (site/vplayer.js) inline via its public mount();
 *   - posts the identical fresh-video-closed payload on close, including to
 *     window.parent when framed, and listens for fresh-video-open messages;
 *   - always renders a message (never a blank host), including when the player
 *     is missing or an id cannot be found.
 *
 * Only learn CSS classes are used (.def-wait, .page); no stylesheet, font, icon
 * or script dependency is added. No other source file is edited by this module.
 *
 * Public API (window.BizVideoBridge) — see OWNER-G8.md for the integration hooks:
 *   route(host, id, opts)  -> cleanup function. Mounts the exact resolved id.
 *                             opts: { root, autoplay, postId, onOpen, onClose,
 *                             onClosed, ownedHost }.
 *   canHandle(input, query?) -> boolean. True for #video/<id> or ?id=V...
 *   parseId(input, query?)   -> id string or null (hash wins over query).
 *   parse(input, query?)     -> { id, via, raw }.
 *   resolve(id)              -> Promise<{ id, video }|null> (exact, merged catalogues).
 *   open(id, host?, opts?)   -> cleanup. Opens into a managed host.
 *   auto()                   -> cleanup|null. Opens the id found in the URL.
 *   close()                  -> dispose the last active route.
 *   currentId()              -> active resolved id or null.
 *   ready()                  -> Promise (catalogues loaded).
 *   ensureHost()             -> the managed #video-bridge-host element.
 *   OPEN_TYPE / CLOSE_TYPE   -> 'fresh-video-open' / 'fresh-video-closed'.
 */
(function () {
  'use strict';

  var OPEN_TYPE = 'fresh-video-open';
  var CLOSE_TYPE = 'fresh-video-closed';
  var NOT_FOUND = 'That video was not found.';
  var NO_PLAYER = 'The video player did not load. Reload the page to try again.';
  var LOAD_FAIL = 'The video could not be loaded. Check your connection and try again.';
  var LOADING = 'Loading the video…';

  /* ---------------------------------------------------------------- helpers */
  function esc(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }
  function decodeSafe(s) { try { return decodeURIComponent(s); } catch (e) { return s; } }
  function clean(v) { return decodeSafe(String(v == null ? '' : v)).trim(); }
  /* A video id is VID_U<sec>_<digits> (old video.html: ?id=V...) or a chapter
     code such as 1.1 / 1.1.1. Keeps canHandle() from claiming arbitrary id=. */
  function looksLikeId(v) { return /^VID_/i.test(v) || /^\d+(?:\.\d+)+$/.test(v); }
  function noop() { }

  function setMsg(host, msg) {
    if (!host || typeof host.innerHTML !== 'string') return;
    host.innerHTML = '<p class="def-wait">' + esc(msg) + '</p>';
  }

  /* ------------------------------------------------- hash / query parsing */
  function readSource(str, out) {
    str = String(str == null ? '' : str);
    if (!str) return out;
    var hashAt = str.indexOf('#');
    if (hashAt >= 0) {
      /* deep-links.js writes #video/<encodeURIComponent(id)>; decode it back. */
      var frag = decodeSafe(str.slice(hashAt + 1));
      var m = /^video\/(.+)$/i.exec(frag);
      if (m && !out.id) { out.id = clean(m[1]); out.via = 'hash'; out.raw = m[1]; }
    } else if (/^video\//i.test(str)) {
      /* app.js router passes the hash without '#': h = 'video/<id>'. */
      var rm = /^video\/(.+)$/i.exec(str);
      if (rm && !out.id) { out.id = clean(rm[1]); out.via = 'hash'; out.raw = rm[1]; }
    }
    var qAt = str.indexOf('?');
    if (qAt >= 0) {
      var query = str.slice(qAt + 1);
      var hashInQuery = query.indexOf('#');
      if (hashInQuery >= 0) query = query.slice(0, hashInQuery);
      var val = null;
      try { val = new URLSearchParams(query).get('id'); }
      catch (e) { var mm = /(?:^|&)id=([^&]*)/.exec(query); if (mm) val = mm[1]; }
      if (val && !out.id) {
        var v = clean(val);
        if (looksLikeId(v)) { out.id = v; out.via = 'query'; out.raw = val; }
      }
    }
    return out;
  }

  /* No args -> current location. One string -> that hash/query/URL. Two args ->
     explicit hash and query (hash wins). Object -> { hash, search, href }. */
  function parseInput(a, b) {
    var out = { id: null, via: null, raw: null };
    if (a == null && b == null) {
      readSource(typeof location !== 'undefined' ? location.hash : '', out);
      readSource(typeof location !== 'undefined' ? location.search : '', out);
      return out;
    }
    if (b != null) { readSource(a, out); readSource(b, out); return out; }
    if (a && typeof a === 'object') {
      readSource(a.hash || '', out);
      readSource(a.search || '', out);
      if (!out.id && typeof a.href === 'string') readSource(a.href, out);
      return out;
    }
    var s = String(a);
    readSource(s, out);
    /* Bare, already-extracted id (e.g. router passes h.slice(6)). */
    if (!out.id && s.charAt(0) !== '#' && s.charAt(0) !== '?' && looksLikeId(clean(s))) {
      out.id = clean(s); out.via = 'raw'; out.raw = s;
    }
    return out;
  }

  /* ------------------------------------------------- merged video catalogues */
  var catalog = null;
  function fetchJson(name) {
    /* LearnData.load() takes a bare name and appends .json / .json.gz itself.
       Callers here pass names that already end in .json, so strip it first. */
    var bare = String(name || '').replace(/\.json$/, '');
    if (window.LearnData && typeof window.LearnData.load === 'function') return window.LearnData.load(bare);
    return fetch('../data/' + bare + '.json').then(function (r) {
      if (!r.ok) throw new Error(name + ' ' + r.status);
      return r.json();
    });
  }
  function buildIndex(videos) {
    var ix = { byId: Object.create(null), byCode: Object.create(null), byShort: Object.create(null), count: videos.length };
    videos.forEach(function (v) {
      if (!v || !v.video_id) return;
      var id = String(v.video_id), up = id.toUpperCase();
      ix.byId[up] = v; /* first (manifest) wins — exact id keeps the original film */
      if (v.chapter_code) ix.byCode[String(v.chapter_code)] = v;
      /* Short chapter-level ids map to the FIRST point in that chapter, exactly
         as video-id-resolver.js did: VID_U1_01 -> VID_U1_0101 when no original
         matched that exact id. */
      var m = /^VID_U(\d+)_(\d{2})(\d{2})$/.exec(id);
      if (!m) return;
      var keys = ['VID_U' + m[1] + '_' + m[2], 'VID_U' + m[1] + '_' + String(Number(m[2]))];
      keys.forEach(function (k) { var u = k.toUpperCase(); if (!ix.byShort[u]) ix.byShort[u] = v; });
    });
    return ix;
  }
  function loadCatalog() {
    if (catalog) return catalog;
    catalog = Promise.all([
      fetchJson('videos_manifest.json').catch(function () { return { videos: [] }; }),
      fetchJson('syllabus_videos.json').catch(function () { return { videos: [] }; })
    ]).then(function (res) {
      var all = ((res[0] && res[0].videos) || []).concat((res[1] && res[1].videos) || []);
      if (!all.length) { catalog = null; throw new Error('No video catalogues'); }
      return buildIndex(all);
    }).catch(function (e) { catalog = null; throw e; });
    return catalog;
  }
  function resolveIn(raw, ix) {
    var r = clean(raw);
    if (!r) return null;
    var v = ix.byId[r.toUpperCase()] || ix.byCode[r] || ix.byShort[r.toUpperCase()];
    return v ? { id: String(v.video_id), video: v } : null;
  }
  function resolve(raw) {
    return loadCatalog().then(function (ix) { return resolveIn(raw, ix); });
  }

  /* -------------------------------------------------------- postMessage API */
  function post(target, payload) {
    try { target.postMessage(payload, location.origin); }
    catch (e) { try { target.postMessage(payload, '*'); } catch (e2) { } }
  }
  function postClosed(id, opts) {
    var payload = { type: CLOSE_TYPE, id: id == null ? null : id };
    /* video.html posted to `parent`; in a top-level page parent === window, so
       this also delivers locally. When framed, also notify same-page listeners. */
    post(window.parent, payload);
    if (window.parent !== window) post(window, payload);
    if (opts && typeof opts.onClosed === 'function') { try { opts.onClosed(payload); } catch (e) { } }
    return payload;
  }

  /* ------------------------------------------------------------ managed host */
  var managedHost = null;
  function ensureHost() {
    var box = document.getElementById('video-bridge-host');
    if (box && document.body.contains(box)) { box.innerHTML = ''; managedHost = box; return box; }
    /* Keep message-driven opens visible: an untouched SPA keeps #view hidden
       behind the start screen, so use the body in that case. */
    var view = document.getElementById('view');
    var parent = (view && !view.hidden) ? view : (document.getElementById('main') || document.body);
    box = document.createElement('div');
    box.id = 'video-bridge-host';
    box.className = 'page vb-bridge';
    parent.appendChild(box);
    managedHost = box;
    return box;
  }
  function dropHost(box) {
    if (box && box === managedHost && box.parentNode) { box.parentNode.removeChild(box); managedHost = null; }
  }

  /* ----------------------------------------------------------------- routing */
  var routeSeq = 0, current = null, currentId = null;

  function route(host, id, opts) {
    opts = opts || {};
    if (!host || typeof host.appendChild !== 'function') return noop;
    var rawId = id == null ? parseInput().id : clean(id);
    var postId = opts.postId != null ? opts.postId : rawId;
    var token = ++routeSeq, dead = false, stop = null;
    var owned = opts.ownedHost === true;

    function dispose() {
      if (dead) return;
      dead = true;
      if (stop) { try { stop(); } catch (e) { } stop = null; }
      if (current && current.token === token) { current = null; currentId = null; }
      if (owned) dropHost(host);
    }
    function userClose() {
      postClosed(postId, opts);
      dispose();
      /* A router-owned host must never be left blank after the player removes
         itself; the router's onClose/hashchange normally replaces it anyway. */
      if (!owned && host.isConnected && !host.children.length) setMsg(host, 'Video closed.');
      if (typeof opts.onClose === 'function') { try { opts.onClose(); } catch (e) { } }
    }

    /* Only one player at a time: a new route tears down the previous one. */
    if (current) { try { current.cleanup(); } catch (e) { } }
    current = { host: host, token: token, cleanup: dispose };
    currentId = null;

    setMsg(host, LOADING);
    var BV = window.BizVideo;
    if (!BV || typeof BV.mount !== 'function') { setMsg(host, NO_PLAYER); return dispose; }
    if (!rawId) { setMsg(host, NOT_FOUND); return dispose; }

    resolve(rawId).then(function (hit) {
      if (dead || token !== routeSeq) return;
      if (!hit) { setMsg(host, NOT_FOUND); return; }
      currentId = hit.id;
      host.innerHTML = '';
      try {
        stop = BV.mount(host, hit.id, { root: opts.root, autoplay: opts.autoplay, onClose: userClose });
        if (typeof stop !== 'function') stop = null;
      } catch (e) { setMsg(host, LOAD_FAIL); return; }
      if (typeof opts.onOpen === 'function') { try { opts.onOpen(hit); } catch (e) { } }
    }).catch(function () {
      if (dead || token !== routeSeq) return;
      setMsg(host, LOAD_FAIL);
    });
    return dispose;
  }

  /* Open into an explicit host, or a managed one. Used by the message listener
     and by auto(); the SPA router should prefer route(host, id). */
  function open(id, host, opts) {
    var owned = false;
    if (!host || host.nodeType !== 1) { host = ensureHost(); owned = true; }
    opts = opts || {};
    opts.ownedHost = owned;
    return route(host, id, opts);
  }

  function onMessage(e) {
    var d = e && e.data;
    if (!d || typeof d !== 'object' || d.type !== OPEN_TYPE) return;
    /* Accept same-origin messages and messages from our embedding frame. */
    var ok = true;
    try { if (location.origin && e.origin && e.origin !== location.origin && e.source !== window.parent) ok = false; } catch (e2) { }
    if (!ok) return;
    var id = d.id != null ? d.id : (d.videoId != null ? d.videoId : d.video_id);
    if (id == null) return;
    var host = (d.host && d.host.nodeType === 1) ? d.host : null;
    open(id, host, { postId: d.postId != null ? d.postId : id, autoplay: d.autoplay });
  }
  window.addEventListener('message', onMessage);

  function auto() {
    var p = parseInput();
    if (!p.id) return null;
    if (document.querySelector('.bv')) return null;
    return open(p.id, null, { postId: p.id });
  }
  function bootAuto() {
    /* Opt-in: legacy iframe-style embeds set BIZ_VIDEO_BRIDGE_AUTO = true before
       this script loads. The SPA router calls route() itself; no double mount. */
    if (window.BIZ_VIDEO_BRIDGE_AUTO !== true) return;
    auto();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bootAuto, { once: true });
  else bootAuto();

  /* ------------------------------------------------------------------- API */
  window.BizVideoBridge = {
    OPEN_TYPE: OPEN_TYPE,
    CLOSE_TYPE: CLOSE_TYPE,
    route: route,
    open: open,
    auto: auto,
    close: function () { if (current) { try { current.cleanup(); } catch (e) { } } },
    currentId: function () { return currentId; },
    canHandle: function (a, b) { return !!parseInput(a, b).id; },
    parseId: function (a, b) { return parseInput(a, b).id; },
    parse: function (a, b) { return parseInput(a, b); },
    resolve: resolve,
    ready: function () { return loadCatalog().then(function () { return true; }); },
    ensureHost: ensureHost,
    /* Exposed for tests; mirrors old video-id-resolver.js semantics. */
    _index: buildIndex,
    _resolveIn: resolveIn,
    _postClosed: postClosed
  };
})();
