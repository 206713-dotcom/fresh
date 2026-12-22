/* EcBiz Business — learn-site aliases for the old quiz routes (P1 / G16).
 * No build step, no dependencies, no data edits, and NO changes to quiz flow:
 * this file never renders questions, timers, marks, drafts or navigation itself.
 * It only resolves a legacy route name to the tool the live site already has and
 * hands rendering back to window.BizTools.render() (the same path app.js vTool uses).
 *
 *   OLD site: ?open=challenge / ?open=quick-quiz loaded quiz.js, but core.js had
 *             no alias for them, so on a cold load the view was never registered.
 *   NEW site: #quiz is the site's quick quiz; #tool/open=quiz is the MCQ challenge
 *             (daily / weekly / practice rounds); #tool/open=drill is the drill.
 *             #challenge and #quick-quiz currently fall through to v404().
 *
 * Route map (the only residual gap — custom timers are absent in BOTH builds):
 *   challenge   -> quiz  in DAILY mode      (today's 60 s challenge)
 *   quick-quiz  -> quiz  in PRACTICE mode   (unlimited practice rounds)
 *   drill       -> drill tool               (chapter active-recall drills)
 *
 * Exposed API: window.BizQuizAliases = {
 *   routes, resolve(input), canonicalHash(input), isAlias(input),
 *   apply(host, opts) -> cleanup|null, takeMode(), requestedMode(),
 *   active(), clear()
 * }.
 */
(function () {
  'use strict';
  if (window.BizQuizAliases) return;

  /* ------------------------------------------------------------------ routes */
  var ROUTES = Object.freeze({
    challenge: Object.freeze({
      alias: 'challenge', tool: 'quiz', mode: 'daily',
      hash: '#tool/open=quiz', label: 'Daily MCQ challenge'
    }),
    'quick-quiz': Object.freeze({
      alias: 'quick-quiz', tool: 'quiz', mode: 'practice',
      hash: '#tool/open=quiz', label: 'Practice rounds'
    }),
    drill: Object.freeze({
      alias: 'drill', tool: 'drill', mode: '',
      hash: '#tool/open=drill', label: 'Chapter MCQ drill'
    })
  });
  var QUIZ_MODES = Object.freeze(['daily', 'weekly', 'practice']);

  /* ------------------------------------------------------------------- state */
  var activeRoute = null;   // last route successfully applied
  var pendingMode = '';     // 'daily' | 'practice' — consumed by the quiz page
  var MODE_KEY = 'biz.quizAlias.mode';

  function esc(v) {
    return String(v == null ? '' : v)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function storageGet(key, fallback) {
    try {
      var s = window.sessionStorage || window.localStorage;
      if (!s) return fallback;
      var v = s.getItem(key);
      return v === null ? fallback : v;
    } catch (e) { return fallback; }
  }
  function storageSet(key, value) {
    try {
      var s = window.sessionStorage || window.localStorage;
      if (!s) return;
      if (value) s.setItem(key, value); else s.removeItem(key);
    } catch (e) { /* storage is optional */ }
  }
  function validMode(mode) {
    return QUIZ_MODES.indexOf(String(mode || '')) >= 0 ? String(mode) : '';
  }

  /* ------------------------------------------------------------- name parsing */
  /* Accepts an alias, a hash (#challenge, #tool/open=challenge, #quick-quiz/2),
     an old query string (?open=challenge) or a URLSearchParams-like object. */
  function normalise(input) {
    var s = input;
    if (s && typeof s.get === 'function') {
      try { s = s.get('open') || s.get('alias') || s.get('route') || ''; }
      catch (e) { s = ''; }
    }
    if (s == null) {
      try { var loc = window.location; s = (loc && loc.hash) || ''; } catch (e) { s = ''; }
    }
    s = String(s).trim();
    try { s = decodeURIComponent(s); } catch (e) { /* leave as-is */ }
    s = s.replace(/^[#?]+/, '')      // #challenge / ?challenge
         .replace(/^tool\//i, '')    // tool/open=challenge
         .replace(/^open=/i, '')     // open=challenge (old ?open= links)
         .split(/[?&/]/)[0]          // drop any extra state / sub-argument
         .toLowerCase();
    return s;
  }
  function resolve(input) {
    var name = normalise(input);
    return Object.prototype.hasOwnProperty.call(ROUTES, name) ? ROUTES[name] : null;
  }
  function isAlias(input) { return !!resolve(input); }
  /* What a drill link asks for after its name: the section ('1'..'6') in #tool/drill/3 or #tool/open=drill&section=3,
     or 'wrong' in #tool/drill/wrong. */
  function drillArg(input) {
    var s = String(input == null ? '' : input), m = /drill\/([1-6]|wrong)\b/i.exec(s) || /[?&](?:section|unit)=([1-6])\b/i.exec(s);
    return m ? m[1].toLowerCase() : '';
  }
  function canonicalHash(input) {
    var r = resolve(input);
    return r ? r.hash : null;
  }
  function setMode(mode) {
    pendingMode = validMode(mode);
    storageSet(MODE_KEY, pendingMode);
    return pendingMode;
  }
  /* Peek / consume the requested quiz page mode. The integrator calls takeMode()
     once in tools.js PAGES.quiz when it builds a new challenge so that
     'quick-quiz' opens on practice rounds and 'challenge' opens on today's. */
  function requestedMode() { return validMode(pendingMode || storageGet(MODE_KEY, '')); }
  function takeMode() {
    var m = requestedMode();
    pendingMode = '';
    storageSet(MODE_KEY, '');
    return m;
  }
  function active() { return activeRoute; }
  function clear() {
    activeRoute = null;
    pendingMode = '';
    storageSet(MODE_KEY, '');
  }

  /* -------------------------------------------------------------- navigation */
  function go(hash) {
    if (!hash) return;
    try {
      var loc = window.location;
      if (loc) { loc.hash = hash; return; } // fires hashchange -> app.js route()
    } catch (e) { /* navigation is optional */ }
  }
  function noop() { }

  /* Best effort, no timers: if the quiz page is already rendered, press the
     matching mode button. PAGES.quiz exposes buttons as
     [data-bt="type"][data-v="daily|weekly|practice"]. The authoritative hook is
     takeMode() above; this only helps when a host was rendered a moment ago. */
  function selectMode(host, mode) {
    mode = validMode(mode);
    if (!mode || !host || typeof host.querySelectorAll !== 'function') return;
    try {
      var buttons = host.querySelectorAll('[data-bt="type"][data-v="' + mode + '"]'), i;
      for (i = 0; i < buttons.length; i++) {
        var b = buttons[i];
        if (b.classList && b.classList.contains('is-on')) return;
        if (typeof b.click === 'function') { b.click(); return; }
        if (typeof b.dispatchEvent === 'function' && window.MouseEvent) {
          b.dispatchEvent(new MouseEvent('click', { bubbles: true })); return;
        }
      }
    } catch (e) { /* the live page owns its own mode switch */ }
  }

  /* ------------------------------------------------------------------- apply */
  /* apply(host, opts) sets the chosen tool/route:
     - resolves the alias from opts.alias / opts.route / the current hash;
     - remembers the mode for the quiz page (takeMode());
     - renders the CANONICAL tool through BizTools.render() when a host is given,
       returning that function's cleanup so app.js cleanups can own it;
     - otherwise sets the canonical hash so the existing router renders it.
     Nothing here edits quiz.js / tools.js / app.js state or replaces quiz flow. */
  function apply(host, opts) {
    opts = opts || {};
    var alias = '';
    if (typeof host === 'string') { alias = host; host = null; } // apply('challenge')
    alias = opts.alias || opts.route || alias;
    var route = resolve(alias);
    if (!route) return null;

    activeRoute = route;
    var mode = (route.tool === 'quiz')
      ? (validMode(opts.mode) || route.mode)
      : '';
    setMode(mode);

    var hasHost = !!(host && typeof host.appendChild === 'function' && typeof host.querySelector === 'function');
    var tools = window.BizTools;
    if (hasHost && tools && typeof tools.render === 'function' && !opts.navigate) {
      var stop = tools.render(route.tool, host, opts.arg != null ? opts.arg : (mode || (route.tool === 'drill' ? drillArg(alias) : '')));
      selectMode(host, mode);
      return (typeof stop === 'function') ? stop : noop;
    }

    go(route.hash);
    return noop;
  }

  window.BizQuizAliases = Object.freeze({
    routes: ROUTES,
    resolve: resolve,
    canonicalHash: canonicalHash,
    isAlias: isAlias,
    apply: apply,
    takeMode: takeMode,
    requestedMode: requestedMode,
    active: active,
    clear: clear,
    escapeHtml: esc
  });
}());
