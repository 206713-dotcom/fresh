import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

/* Offline, deterministic harness: execute the REAL sw.js in a vm with mocked
 * self/caches/fetch, then drive its registered handlers. No browser, no network. */
const root = new URL('../', import.meta.url);
const swSource = readFileSync(new URL('sw.js', root), 'utf8');

const ORIGIN = 'https://example.test';
const GGUF = 'ecbiz-business-qwen3-gguf-v1';
const version = /const CACHE_VERSION = '([^']+)'/.exec(swSource)[1];
const ASSETS = `ecbiz-business-${version}-assets`;
const DATA = `ecbiz-business-${version}-data`;
const PREV = ['ecbiz-business-v1-assets', 'ecbiz-business-v1-data']
  .filter(n => n !== ASSETS && n !== DATA);

function makeResponse({ ok = true, type = 'application/json', body = null } = {}) {
  return {
    ok, type: 'basic', body,
    headers: { get(name) { return String(name).toLowerCase() === 'content-type' ? type : null; } },
    clone() { return makeResponse({ ok, type, body }); },
  };
}

function makeCache(name, entries = []) {
  const store = [...entries];
  return {
    name,
    _store: store,
    async keys() { return [...store]; },
    async match(request) {
      const url = typeof request === 'string' ? request : request.url;
      const found = store.find(k => k.url === url);
      return found ? found.response : undefined;
    },
    async put(request, response) { store.push({ url: request.url, response }); },
    async delete(request) {
      const url = typeof request === 'string' ? request : request.url;
      const i = store.findIndex(k => k.url === url);
      if (i < 0) return false;
      store.splice(i, 1);
      return true;
    },
  };
}

function loadWorker({ cacheNames = [], entries = {}, fetchImpl } = {}) {
  const handlers = {};
  const deletes = [];
  const opened = [];
  const map = new Map();
  for (const name of cacheNames) map.set(name, makeCache(name, entries[name] || []));
  const self = {
    location: { origin: ORIGIN },
    addEventListener(type, fn) { (handlers[type] ||= []).push(fn); },
    skipWaiting: () => Promise.resolve(),
    clients: { claim: () => Promise.resolve() },
  };
  const caches = {
    async keys() { return [...map.keys()]; },
    async delete(name) { deletes.push(name); return map.delete(name); },
    async open(name) {
      opened.push(name);
      if (!map.has(name)) map.set(name, makeCache(name, []));
      return map.get(name);
    },
  };
  runInNewContext(swSource, {
    self, caches, URL, fetch: fetchImpl || (() => Promise.reject(new Error('offline'))),
  }, { filename: 'sw.js' });
  return { handlers, deletes, opened, map };
}

async function fireActivate(w) {
  for (const fn of w.handlers.activate || []) {
    let work;
    fn({ waitUntil(promise) { work = promise; } });
    if (work) await work;
  }
}

function fireFetch(w, request) {
  const out = [];
  const event = { request, respondWith(promise) { out.push(promise); } };
  for (const fn of w.handlers.fetch || []) fn(event);
  return out;
}

test('activate deletes only explicitly owned old caches; the GGUF cache survives', async () => {
  const survivors = [ASSETS, DATA, GGUF, 'ecbiz-business-qwen3-gguf-v2', 'ecbiz-unrelated-cache'];
  const w = loadWorker({ cacheNames: [...survivors, ...PREV] });
  await fireActivate(w);

  assert.deepEqual([...w.deletes].sort(), [...PREV].sort(),
    'only exact, previously shipped names owned by the SW may be deleted');
  for (const name of survivors) assert.ok(w.map.has(name), name + ' must survive activation');
  assert.doesNotMatch(swSource, /indexOf\(PREFIX\)\s*===\s*0/, 'no prefix/substring matching');
  assert.match(swSource, /must never be added to this list or deleted/);
});

test('activate prunes stale ?v= duplicates down to one key per pathname', async () => {
  const w = loadWorker({
    cacheNames: [ASSETS, DATA],
    entries: {
      [ASSETS]: [
        { url: `${ORIGIN}/s/site/app.js?v=biz-A1` },
        { url: `${ORIGIN}/s/site/style.css?v=css-1` },
        { url: `${ORIGIN}/s/site/app.js?v=biz-A2` },
        { url: `${ORIGIN}/s/site/app.js?v=biz-A3` },
        { url: `${ORIGIN}/s/site/other.js?v=o-1` },
      ],
    },
  });
  await fireActivate(w);

  assert.deepEqual(
    w.map.get(ASSETS)._store.map(k => k.url).sort(),
    [
      `${ORIGIN}/s/site/app.js?v=biz-A3`,
      `${ORIGIN}/s/site/style.css?v=css-1`,
      `${ORIGIN}/s/site/other.js?v=o-1`,
    ].sort(),
    'the newest insertion wins per pathname; older ?v= keys are gone',
  );
});

test('.json.gz requests take the stale-while-revalidate (data) path', async () => {
  const url = `${ORIGIN}/subjects/business/data/gz/paper1.json.gz`;
  const stale = makeResponse({ type: 'application/gzip' });
  const fresh = makeResponse({ type: 'application/octet-stream' });
  const w = loadWorker({
    cacheNames: [ASSETS, DATA],
    entries: { [DATA]: [{ url, response: stale }] },
    fetchImpl: () => Promise.resolve(fresh),
  });

  const [served] = fireFetch(w, { method: 'GET', url, mode: 'cors' });
  assert.ok(served, 'the SW must intercept .json.gz requests');
  assert.equal(await served, stale, 'the stale gzip copy is served immediately');
  assert.ok(w.opened.includes(DATA), 'stale-while-revalidate opens the data cache');
  assert.ok(!w.opened.includes(ASSETS), 'a data request never opens the assets cache');
  assert.ok(swSource.includes('/\\/data\\/.*\\.json\\.gz$/i'), 'fetch matcher accepts .json.gz');
  assert.ok(swSource.includes('/(?:gzip|octet-stream)/'), 'validation accepts gzip content types');
});

test('HTML and !ok cached gzip entries are rejected in favour of the network', async () => {
  for (const bad of [makeResponse({ type: 'text/html' }), makeResponse({ ok: false, type: 'application/gzip' })]) {
    const url = `${ORIGIN}/subjects/business/data/gz/paper1.json.gz`;
    const good = makeResponse({ type: 'application/gzip' });
    const w = loadWorker({
      cacheNames: [ASSETS, DATA],
      entries: { [DATA]: [{ url, response: bad }] },
      fetchImpl: () => Promise.resolve(good),
    });
    const [served] = fireFetch(w, { method: 'GET', url, mode: 'cors' });
    assert.equal(await served, good, 'an HTML or !ok entry must not be served');
    assert.ok(!w.map.get(DATA)._store.some(k => k.response === bad), 'the bad entry is evicted');
  }
});

test('navigation requests are still never intercepted', () => {
  const w = loadWorker({ cacheNames: [ASSETS, DATA] });
  const out = fireFetch(w, {
    method: 'GET', url: `${ORIGIN}/subjects/business/learn/index.html`, mode: 'navigate',
  });
  assert.equal(out.length, 0);
});
