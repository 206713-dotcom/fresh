/* EcBiz Business: video resume / progress helpers for the native player (site/vplayer.js).
 * Loaded before vplayer.js; everything is guarded so the player still works if this file is absent.
 * No dependencies. Talks to the same store record as js/views/videos.js and site/vplayer.js:
 *   localStorage["ecbiz_video_progress"][video_id] = { watched_sec, completed, last_scene }
 * This file ONLY reads and merges writes; it never replaces the whole map and never removes another
 * video's record. C1 (hydrateProgress in js/views/videos.js) is deliberately left untouched.
 */
(function () {
  "use strict";
  if (window.BizVideoResume) return;

  var KEY = "ecbiz_video_progress";
  var MIN_WATCHED = 5;   // seconds: below this a resume prompt is not worth showing

  function asMap(v) { return v && typeof v === "object" && !Array.isArray(v) ? v : {}; }
  function reducedMotion() {
    try { return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches); } catch (e) { return false; }
  }
  /* Re-read on EVERY call. A cached copy is exactly what caused the old cold-open wipe (C1). */
  function readAll() {
    try { return asMap(JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (e) { return {}; }
  }
  function num(v) { var n = Number(v); return isFinite(n) && n > 0 ? n : 0; }

  /* Normalised read. Returns null when there is no usable record for this id. */
  function read(videoId) {
    if (!videoId) return null;
    var r = readAll()[videoId];
    if (!r || typeof r !== "object" || Array.isArray(r)) return null;
    return {
      watched_sec: num(r.watched_sec),
      last_scene: num(r.last_scene),
      completed: !!r.completed
    };
  }

  /* Merge a patch into one id. watched_sec stays a high-water mark (the convention both players use),
     completed is sticky, last_scene is replaced. Other ids are always preserved. */
  function write(videoId, patch) {
    if (!videoId || !patch || typeof patch !== "object") return null;
    var all = readAll(), pr = asMap(all[videoId]);
    var sec = patch.seconds != null ? patch.seconds : patch.watched_sec;
    if (sec != null) {
      sec = num(sec);
      if (sec) pr.watched_sec = Math.max(num(pr.watched_sec), Math.round(sec));
    }
    var scene = patch.scene != null ? patch.scene : patch.last_scene;
    if (scene != null) pr.last_scene = Math.max(1, Math.round(num(scene)));
    if (patch.completed) pr.completed = true;
    all[videoId] = pr;
    try { localStorage.setItem(KEY, JSON.stringify(all)); } catch (e) {}
    return pr;
  }

  function format(seconds) {
    var s = Math.max(0, Math.floor(num(seconds)));
    return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
  }
  function shouldOffer(rec) { return !!(rec && !rec.completed && rec.watched_sec > MIN_WATCHED); }

  /* Previous / next video inside the same unit (1..6), using the merged 86-video list the player
     already loads. Accepts an id array, a video array, or an id -> video map. `group` can override
     the unit so a caller can scope navigation to, say, a single lesson playlist. */
  function neighbours(videoId, list, group) {
    var empty = { prev: null, next: null };
    if (!videoId || !list) return empty;
    var items = !Array.isArray(list) ? Object.keys(list).map(function (k) { return list[k]; }) : list;
    var idOf = function (v) { return v && (v.video_id || v.id); };
    var unitOf = function (v) { return v && (v.unit_number || v.unit); };
    var cur = null, i;
    for (i = 0; i < items.length; i++) if (idOf(items[i]) === videoId) { cur = items[i]; break; }
    if (!cur) return empty;
    var g = group != null ? group : unitOf(cur);
    var scoped = [];
    for (i = 0; i < items.length; i++) if (idOf(items[i]) && unitOf(items[i]) === g) scoped.push(items[i]);
    for (i = 0; i < scoped.length; i++) if (idOf(scoped[i]) === videoId) break;
    if (i >= scoped.length) return empty;
    return { prev: i > 0 ? scoped[i - 1] : null, next: i < scoped.length - 1 ? scoped[i + 1] : null };
  }

  /* Small inline chooser. Uses only the player's existing bv-* classes, so no new stylesheet is
     needed. `before` optionally inserts it above the control bar instead of at the end. */
  function choice(host, rec, handlers) {
    handlers = handlers || {};
    if (!host || !rec) return null;
    var wrap = document.createElement("div");
    wrap.className = "bv-bar bv-resume";
    wrap.setAttribute("role", "group");
    wrap.setAttribute("aria-label", "Resume video");
    wrap.style.display = "none";   /* .bv-bar sets display:grid, so [hidden] alone is not enough */
    wrap.innerHTML =
      '<div class="bv-ctrl"><span class="bv-scene">Continue watching?</span><div class="bv-grp">' +
        '<button type="button" class="bv-btn bv-resume-go">Resume from ' + format(rec.watched_sec) + '</button>' +
        '<button type="button" class="bv-btn bv-resume-start">Start over</button>' +
      '</div></div>';
    var goBtn = wrap.querySelector(".bv-resume-go"), startBtn = wrap.querySelector(".bv-resume-start");
    function pick(seconds) {
      wrap.style.display = "none";
      if (typeof handlers.onPick === "function") handlers.onPick(seconds);
    }
    goBtn.addEventListener("click", function () { pick(rec.watched_sec); });
    startBtn.addEventListener("click", function () { pick(0); });
    if (handlers.before && handlers.before.parentNode === host) host.insertBefore(wrap, handlers.before);
    else host.appendChild(wrap);
    return {
      el: wrap,
      show: function () { wrap.style.display = ""; },   /* restores .bv-bar's display:grid */
      hide: function () { wrap.style.display = "none"; },
      destroy: function () { if (wrap.parentNode) wrap.parentNode.removeChild(wrap); }
    };
  }

  window.BizVideoResume = {
    KEY: KEY,
    readAll: readAll,
    read: read,
    write: write,
    format: format,
    shouldOffer: shouldOffer,
    neighbours: neighbours,
    choice: choice,
    reducedMotion: reducedMotion
  };
})();
