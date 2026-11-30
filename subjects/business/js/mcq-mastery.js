/* EcBiz Business — MCQ mastery (plain ES5 global, no build step).
 * Loaded by BOTH the main workspace (Business.html / index.html) and the study
 * site (learn/index.html). The raw localStorage keys are shared between the two
 * pages on the same origin: the workspace's EC.store prefixes keys with
 * "ecbiz_", while the study site uses raw "biz.*" keys.
 *
 * API (window.BizMcqMastery):
 *   record(id, correct, now)      -> bool (true when this answer newly hides the id)
 *                                    Only correct answers add timestamps; wrong
 *                                    answers are ignored (they never reset it).
 *   isHidden(id, now)             -> bool
 *   filter(list, idFn, now)       -> { items: Array, hiddenCount: Number,
 *                                      hiddenIds: Array }
 *                                    idFn(item, index) may return the id; by
 *                                    default item.id (or the item itself) is
 *                                    used. All values are string-normalised.
 *   hiddenCount(now)              -> Number of ids hidden right now
 *   hiddenIds(now)                -> Array of ids hidden right now
 *   noteHtml(count, cls)          -> minimal note markup ("" when count is 0)
 *   clear()                       -> forget all timestamps and hidden state
 *
 * Rule: two correct answers on two distinct UTC days, both within the last 7
 * days, hide the question from the day of the second correct answer until 14
 * days later. It then reappears automatically, with no manual unhide. Old
 * timestamps are pruned lazily. `now` is an epoch-ms argument on every method
 * so clocks can be controlled (tests need no waiting); it defaults to Date.now().
 *
 * Storage format:
 *   "biz.mcq_mastery"        -> JSON map id -> array of correct epoch-ms times
 *   "biz.mcq_mastery_hidden" -> JSON map id -> epoch-ms hide-until timestamp
 * The second key is what keeps the two-week hide alive once the rolling 7-day
 * window has passed. Corrupt JSON, wrong shapes and missing localStorage are
 * tolerated; an in-memory map is used when localStorage is unavailable.
 */
(function () {
  "use strict";
  if (typeof window === "undefined") return;

  var KEY = "biz.mcq_mastery";
  var HIDDEN_KEY = "biz.mcq_mastery_hidden";
  var DAY = 86400000;
  var WINDOW_DAYS = 7;
  var HIDE_DAYS = 14;
  var memory = {};
  var LS = null;

  try {
    if (typeof localStorage !== "undefined" && localStorage &&
        typeof localStorage.getItem === "function") LS = localStorage;
  } catch (e) { LS = null; }

  function normaliseId(id) {
    return String(id == null ? "" : id).replace(/^\s+|\s+$/g, "");
  }
  function nowValue(now) {
    var t = typeof now === "number" ? now : Date.now();
    return isFinite(t) ? t : Date.now();
  }
  function validTs(t) { return typeof t === "number" && isFinite(t); }
  function isObject(v) {
    return !!v && typeof v === "object" &&
      Object.prototype.toString.call(v) !== "[object Array]";
  }
  function has(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }

  function readRaw(key) {
    var value = null;
    if (LS) {
      try {
        var raw = LS.getItem(key);
        if (raw !== null && raw !== undefined) value = JSON.parse(raw);
      } catch (e) { value = null; }
    }
    if (value === null || value === undefined) value = memory[key];
    return value;
  }
  function writeRaw(key, value) {
    memory[key] = value;
    if (LS) { try { LS.setItem(key, JSON.stringify(value)); } catch (e) {} }
  }
  function removeRaw(key) {
    delete memory[key];
    if (LS) { try { LS.removeItem(key); } catch (e) {} }
  }

  /* id -> array of epoch-ms correct timestamps */
  function readTimes() {
    var raw = readRaw(KEY), out = {}, id, i, arr, kept;
    if (!isObject(raw)) return out;
    for (id in raw) {
      if (!has(raw, id)) continue;
      if (Object.prototype.toString.call(raw[id]) !== "[object Array]") continue;
      arr = raw[id]; kept = [];
      for (i = 0; i < arr.length; i++) if (validTs(arr[i])) kept.push(arr[i]);
      if (kept.length) out[normaliseId(id)] = kept;
    }
    return out;
  }
  function pruneTimes(times, now) {
    var cutoff = now - WINDOW_DAYS * DAY, changed = false, id, i, arr, kept;
    for (id in times) {
      if (!has(times, id)) continue;
      arr = times[id]; kept = [];
      for (i = 0; i < arr.length; i++) {
        if (arr[i] >= cutoff && arr[i] <= now) kept.push(arr[i]);
      }
      if (kept.length !== arr.length) changed = true;
      if (kept.length) times[id] = kept; else delete times[id];
    }
    return changed;
  }

  /* id -> epoch-ms time until which the id stays hidden */
  function readHidden() {
    var raw = readRaw(HIDDEN_KEY), out = {}, id;
    if (!isObject(raw)) return out;
    for (id in raw) {
      if (!has(raw, id)) continue;
      if (validTs(raw[id])) out[normaliseId(id)] = raw[id];
    }
    return out;
  }
  function pruneHidden(hidden, now) {
    var changed = false, id;
    for (id in hidden) {
      if (!has(hidden, id)) continue;
      if (now >= hidden[id]) { delete hidden[id]; changed = true; }
    }
    return changed;
  }

  function record(id, correct, now) {
    id = normaliseId(id);
    if (!id || !correct) return false; /* wrong answers never reset anything */
    now = nowValue(now);

    var times = readTimes();
    if (pruneTimes(times, now)) writeRaw(KEY, times);
    var arr = times[id] || [];
    if (!arr.length || arr[arr.length - 1] !== now) arr.push(now);
    times[id] = arr;
    writeRaw(KEY, times);

    var days = {}, distinct = 0, latest = -Infinity, i, key;
    for (i = 0; i < arr.length; i++) {
      key = Math.floor(arr[i] / DAY); /* UTC day number */
      if (!has(days, key)) { days[key] = true; distinct++; }
      if (arr[i] > latest) latest = arr[i];
    }

    var hidden = readHidden();
    var changed = pruneHidden(hidden, now);
    var wasHidden = !!hidden[id];
    if (distinct >= 2) {
      var until = Math.floor(latest / DAY) * DAY + HIDE_DAYS * DAY;
      if (!hidden[id] || until > hidden[id]) {
        hidden[id] = until;
        changed = true;
      }
    }
    if (changed) writeRaw(HIDDEN_KEY, hidden);
    return !wasHidden && !!hidden[id];
  }

  function isHidden(id, now) {
    id = normaliseId(id);
    if (!id) return false;
    now = nowValue(now);
    var hidden = readHidden();
    if (!validTs(hidden[id])) return false;
    if (now >= hidden[id]) {
      delete hidden[id]; /* automatic reappearance, persisted */
      writeRaw(HIDDEN_KEY, hidden);
      return false;
    }
    return true;
  }

  function hiddenIds(now) {
    now = nowValue(now);
    var hidden = readHidden();
    if (pruneHidden(hidden, now)) writeRaw(HIDDEN_KEY, hidden);
    return Object.keys(hidden);
  }
  function hiddenCount(now) { return hiddenIds(now).length; }

  function filter(list, idFn, now) {
    var arr = Object.prototype.toString.call(list) === "[object Array]" ? list : [];
    now = nowValue(now);
    var hidden = readHidden();
    if (pruneHidden(hidden, now)) writeRaw(HIDDEN_KEY, hidden);
    var skipped = [], skippedMap = {}, out = [], i, id, item;
    for (i = 0; i < arr.length; i++) {
      item = arr[i];
      id = normaliseId(typeof idFn === "function" ? idFn(item, i)
        : (item && item.id != null ? item.id : item));
      if (id && has(hidden, id)) {
        skipped.push(id); skippedMap[id] = true;
      } else {
        out.push(item);
      }
    }
    return { items: out, hiddenCount: skipped.length, hiddenIds: skipped };
  }

  function noteHtml(count, cls) {
    if (typeof count !== "number") count = hiddenCount();
    if (!count) return "";
    var label = count === 1 ? "question" : "questions";
    return "<p class=\"" + (cls || "hm-note") + " biz-mcq-mastery-note\">" +
      "You got this right on two separate occasions, so it won't appear for two weeks — " +
      count + " " + label + " currently hidden.</p>";
  }

  function clear() {
    removeRaw(KEY);
    removeRaw(HIDDEN_KEY);
  }

  window.BizMcqMastery = {
    record: record,
    isHidden: isHidden,
    filter: filter,
    hiddenCount: hiddenCount,
    hiddenIds: hiddenIds,
    noteHtml: noteHtml,
    clear: clear,
    KEY: KEY,
    HIDDEN_KEY: HIDDEN_KEY,
    WINDOW_DAYS: WINDOW_DAYS,
    HIDE_DAYS: HIDE_DAYS
  };
})();
