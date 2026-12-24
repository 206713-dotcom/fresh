// storage.js - IndexedDB model cache and last-result persistence for the OCR test page.
// Plain ES module, no imports, no build step. The database is opened lazily on first use.

var DB_NAME = 'ocr-test-db';
var DB_VERSION = 1;
var STORE_NAMES = ['models', 'results', 'meta'];
var PROGRESS_INTERVAL_MS = 120;
var MAX_SINGLE_WRITE_BYTES = 200 * 1024 * 1024;

var dbPromise = null;

// Synchronous capability probe. Does not open the database.
export function storageAvailable() {
  try {
    if (typeof indexedDB === 'undefined' || indexedDB === null) return false;
    return typeof indexedDB.open === 'function';
  } catch (e) {
    return false;
  }
}

function requestToPromise(req) {
  return new Promise(function (resolve, reject) {
    req.onsuccess = function () { resolve(req.result); };
    req.onerror = function () { reject(req.error || new Error('IndexedDB request failed')); };
  });
}

function txDone(tx) {
  return new Promise(function (resolve, reject) {
    tx.oncomplete = function () { resolve(); };
    tx.onerror = function () { reject(tx.error || new Error('IndexedDB transaction failed')); };
    tx.onabort = function () { reject(tx.error || new Error('IndexedDB transaction aborted')); };
  });
}

// Opens and upgrades the database. Resolves with IDBDatabase, or null when
// storage is unavailable/blocked. The promise is cached after the first call.
export function openDb() {
  if (dbPromise) return dbPromise;
  if (!storageAvailable()) return Promise.resolve(null);

  dbPromise = new Promise(function (resolve, reject) {
    var req;
    try {
      req = indexedDB.open(DB_NAME, DB_VERSION);
    } catch (e) {
      reject(e);
      return;
    }
    req.onupgradeneeded = function () {
      var db = req.result;
      for (var i = 0; i < STORE_NAMES.length; i++) {
        if (!db.objectStoreNames.contains(STORE_NAMES[i])) {
          db.createObjectStore(STORE_NAMES[i]);
        }
      }
    };
    req.onsuccess = function () {
      var db = req.result;
      db.onversionchange = function () {
        try { db.close(); } catch (e) { /* ignore */ }
        dbPromise = null;
      };
      resolve(db);
    };
    req.onerror = function () { reject(req.error || new Error('IndexedDB open failed')); };
    // onblocked: another tab holds an old version. Keep waiting; do not resolve.
  }).catch(function () {
    dbPromise = null; // allow a later retry
    return null;
  });

  return dbPromise;
}

async function modelGet(url) {
  var db = await openDb();
  if (!db) return null;
  try {
    var tx = db.transaction('models', 'readonly');
    var done = txDone(tx);
    var rec = await requestToPromise(tx.objectStore('models').get(url));
    await done;
    return rec || null;
  } catch (e) {
    return null;
  }
}

async function modelPut(record) {
  if (!record || record.bytes > MAX_SINGLE_WRITE_BYTES) return false;
  var db = await openDb();
  if (!db) return false;
  try {
    var tx = db.transaction('models', 'readwrite');
    var done = txDone(tx);
    tx.objectStore('models').put(record, record.url);
    await done;
    return true;
  } catch (e) {
    // QuotaExceededError, aborted transaction, private mode, etc. Stay silent.
    return false;
  }
}

function readStream(body, url, total, onProgress) {
  return (async function () {
    var reader = body.getReader();
    var chunks = [];
    var loaded = 0;
    var lastEmit = 0;

    function emit(force) {
      if (!onProgress) return;
      var now = Date.now();
      if (!force && now - lastEmit < PROGRESS_INTERVAL_MS) return;
      lastEmit = now;
      try {
        onProgress({ url: url, loaded: loaded, total: total, fromCache: false });
      } catch (e) {
        // A broken progress handler must not break the download.
      }
    }

    emit(true);
    for (;;) {
      var step = await reader.read();
      if (step.done) break;
      var chunk = step.value;
      if (chunk && chunk.byteLength) {
        chunks.push(chunk);
        loaded += chunk.byteLength;
        emit(false);
      }
    }

    var out = new Uint8Array(loaded);
    var offset = 0;
    for (var i = 0; i < chunks.length; i++) {
      out.set(chunks[i], offset);
      offset += chunks[i].byteLength;
    }
    emit(true);
    return out.buffer;
  })();
}

// Downloads url once, reusing a cached ArrayBuffer when the version matches.
export async function fetchBytesCached(url, options) {
  var opts = options || {};
  var onProgress = typeof opts.onProgress === 'function' ? opts.onProgress : null;
  var useCache = opts.cache !== false;
  var version = typeof opts.version === 'number' ? opts.version : 1;

  if (useCache) {
    var cached = await modelGet(url);
    if (cached && cached.version === version && cached.buf && cached.buf.byteLength > 0) {
      var size = cached.bytes || cached.buf.byteLength;
      if (onProgress) {
        try {
          onProgress({ url: url, loaded: size, total: size, fromCache: true });
        } catch (e) { /* ignore */ }
      }
      return cached.buf;
    }
  }

  var res = await fetch(url);
  if (!res.ok) {
    throw new Error('HTTP ' + res.status + ' ' + res.statusText + ' - ' + url);
  }

  var total = 0;
  var header = res.headers && typeof res.headers.get === 'function'
    ? res.headers.get('content-length')
    : null;
  if (header) {
    var parsed = parseInt(header, 10);
    if (isFinite(parsed) && parsed > 0) total = parsed;
  }

  var buf;
  if (res.body && typeof res.body.getReader === 'function') {
    buf = await readStream(res.body, url, total, onProgress);
  } else if (typeof res.arrayBuffer === 'function') {
    buf = await res.arrayBuffer();
    if (onProgress) {
      try {
        onProgress({
          url: url,
          loaded: buf.byteLength,
          total: total || buf.byteLength,
          fromCache: false
        });
      } catch (e) { /* ignore */ }
    }
  } else {
    throw new Error('Response body is not readable - ' + url);
  }

  if (useCache && buf && buf.byteLength > 0) {
    await modelPut({
      url: url,
      buf: buf,
      bytes: buf.byteLength,
      ts: Date.now(),
      version: version
    });
  }

  return buf;
}

export async function clearModels() {
  var db = await openDb();
  if (!db) return 0;
  var count = 0;
  try {
    var tx = db.transaction('models', 'readwrite');
    var done = txDone(tx);
    var store = tx.objectStore('models');
    await new Promise(function (resolve, reject) {
      var req = store.openCursor();
      req.onsuccess = function () {
        var cursor = req.result;
        if (!cursor) {
          resolve();
          return;
        }
        cursor.delete();
        count += 1;
        cursor.continue();
      };
      req.onerror = function () { reject(req.error); };
    });
    await done;
  } catch (e) {
    // Return whatever was removed before the failure.
  }
  return count;
}

export async function cacheStats() {
  var stats = { files: 0, bytes: 0 };
  var db = await openDb();
  if (!db) return stats;
  try {
    var tx = db.transaction('models', 'readonly');
    var done = txDone(tx);
    var store = tx.objectStore('models');
    await new Promise(function (resolve, reject) {
      var req = store.openCursor();
      req.onsuccess = function () {
        var cursor = req.result;
        if (!cursor) {
          resolve();
          return;
        }
        var rec = cursor.value;
        stats.files += 1;
        if (rec) {
          if (rec.bytes > 0) stats.bytes += rec.bytes;
          else if (rec.buf && rec.buf.byteLength) stats.bytes += rec.buf.byteLength;
        }
        cursor.continue();
      };
      req.onerror = function () { reject(req.error); };
    });
    await done;
  } catch (e) {
    // Return partial stats.
  }
  return stats;
}

export async function saveResult(obj, id) {
  var key = id === undefined || id === null ? 'last' : String(id);
  var db = await openDb();
  if (!db) return false;
  try {
    var tx = db.transaction('results', 'readwrite');
    var done = txDone(tx);
    tx.objectStore('results').put(obj, key);
    await done;
    return true;
  } catch (e) {
    return false;
  }
}

export async function loadResult(id) {
  var key = id === undefined || id === null ? 'last' : String(id);
  var db = await openDb();
  if (!db) return null;
  try {
    var tx = db.transaction('results', 'readonly');
    var done = txDone(tx);
    var value = await requestToPromise(tx.objectStore('results').get(key));
    await done;
    return value === undefined ? null : value;
  } catch (e) {
    return null;
  }
}

export async function clearResult(id) {
  var key = id === undefined || id === null ? 'last' : String(id);
  var db = await openDb();
  if (!db) return false;
  try {
    var tx = db.transaction('results', 'readwrite');
    var done = txDone(tx);
    tx.objectStore('results').delete(key);
    await done;
    return true;
  } catch (e) {
    return false;
  }
}
