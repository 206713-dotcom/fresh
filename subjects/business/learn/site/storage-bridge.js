/* EcBiz Business: bridge between the two localStorage schemes used by the study site.
   The workspace tools store under "ecbiz_*"; the study site's own app/practice store uses
   raw "biz.*" keys. This module performs ONE migration of the exam/practice layout
   preference (ecbiz_exam_layout -> biz.practice_layout) and offers small, guarded
   namespaced get/set helpers so callers never have to hand-build a prefixed key.

   It never deletes an ecbiz_* key, never calls FreshPoints and never touches marking or
   answer data (biz.written, biz.history, ecbiz_mcq_*, ...). All storage access is wrapped
   so a corrupt JSON value or a blocked/private localStorage cannot throw. */
(function () {
  'use strict';

  var MOCK_KEY = 'ecbiz_exam_layout';        // values: stacked | columns
  var PRACTICE_KEY = 'biz.practice_layout';  // values: stacked | split

  /* ---------- low-level, throw-free storage ---------- */
  function getItem(key) { try { return window.localStorage.getItem(key); } catch (e) { return null; } }
  function setItem(key, value) { try { window.localStorage.setItem(key, String(value)); return true; } catch (e) { return false; } }
  function removeItem(key) { try { window.localStorage.removeItem(key); return true; } catch (e) { return false; } }

  function decode(raw, fallback) {
    if (raw === null || raw === undefined) return fallback;
    try { return JSON.parse(raw); } catch (e) { return fallback; }
  }
  function encode(value) { try { return JSON.stringify(value); } catch (e) { return null; } }

  /* ---------- namespaces ---------- */
  // Keys that start with "ecbiz_" belong to the workspace store; "biz." to the study-site
  // store. An unprefixed key is treated as a raw localStorage name.
  function namespaceOf(key) {
    var k = String(key == null ? '' : key);
    if (k.indexOf('ecbiz_') === 0) return 'ecbiz';
    if (k.indexOf('biz.') === 0) return 'biz';
    return null;
  }
  function keyFor(ns, key) {
    var k = String(key == null ? '' : key);
    if (ns === 'ecbiz') return k.indexOf('ecbiz_') === 0 ? k : 'ecbiz_' + k;
    if (ns === 'biz') return k.indexOf('biz.') === 0 ? k : 'biz.' + k;
    return k;
  }
  function read(ns, key, fallback) { return decode(getItem(keyFor(ns, key)), fallback); }
  function write(ns, key, value) {
    var s = encode(value);
    return s === null ? false : setItem(keyFor(ns, key), s);
  }

  /* ---------- generic get/set (namespace detected from the key prefix) ---------- */
  function get(key, fallback) {
    var ns = namespaceOf(key);
    return ns ? read(ns, key, fallback) : decode(getItem(String(key == null ? '' : key)), fallback);
  }
  function set(key, value) {
    var ns = namespaceOf(key), s = encode(value);
    if (s === null) return false;
    return setItem(ns ? keyFor(ns, key) : String(key == null ? '' : key), s);
  }

  var biz = {
    get: function (key, fallback) { return read('biz', key, fallback); },
    set: function (key, value) { return write('biz', key, value); },
    raw: function (key) { return getItem(keyFor('biz', key)); }
  };
  var ecbiz = {
    get: function (key, fallback) { return read('ecbiz', key, fallback); },
    set: function (key, value) { return write('ecbiz', key, value); },
    raw: function (key) { return getItem(keyFor('ecbiz', key)); },
    del: function (key) { return removeItem(keyFor('ecbiz', key)); }
  };

  /* ---------- the one-time layout migration ---------- */
  var last = null;

  /* Only the two documented values are valid; anything else (corrupt JSON, a stale
     value from another build) is ignored rather than written through. */
  function validMock(v) { return v === 'stacked' || v === 'columns'; }
  function validPractice(v) { return v === 'stacked' || v === 'split'; }

  function migrateOnce() {
    /* Presence is checked on the RAW value: a corrupt practice value still occupies the
       key, and overwriting user data would be worse than leaving it alone. */
    var practiceRaw = getItem(PRACTICE_KEY);
    if (practiceRaw !== null) {
      last = { migrated: false, reason: 'practice-key-present' };
      return last;
    }
    var mock = decode(getItem(MOCK_KEY), null);
    if (!validMock(mock)) {
      last = { migrated: false, reason: 'no-valid-mock-layout' };
      return last;
    }
    var value = mock === 'columns' ? 'split' : 'stacked';
    var ok = write('biz', PRACTICE_KEY, value);
    /* Deliberately no S.del / removeItem on MOCK_KEY: the ecbiz key is never destroyed. */
    last = {
      migrated: ok,
      from: MOCK_KEY,
      to: PRACTICE_KEY,
      value: value,
      reason: ok ? 'migrated' : 'write-failed'
    };
    return last;
  }

  /* Read the effective practice layout. migrateOnce() is idempotent (it only writes when
     the practice key is absent and a valid mock value exists), so calling it here makes
     the preference available even if the boot hook was missed, without a second write. */
  function layout() {
    migrateOnce();
    var v = read('biz', PRACTICE_KEY, null);
    return validPractice(v) ? v : 'stacked';
  }
  function setLayout(value) {
    var v = value === 'columns' ? 'split' : value; // tolerate the mock vocabulary
    if (!validPractice(v)) return false;
    return write('biz', PRACTICE_KEY, v);
  }

  window.BizStorageBridge = {
    KEYS: { mock: MOCK_KEY, practice: PRACTICE_KEY },
    migrateOnce: migrateOnce,
    layout: layout,
    setLayout: setLayout,
    get: get,
    set: set,
    namespaceOf: namespaceOf,
    key: keyFor,
    biz: biz,
    ecbiz: ecbiz,
    lastMigration: function () { return last; }
  };
})();
