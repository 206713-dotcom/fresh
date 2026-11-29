/* P1 parity test — G12: gz-first boot data + nav-intent prefetch.
 *
 * Real module: learn/site/boot-loader.js exposes window.BizBootLoader with
 *   boot(names) -> Promise<array>, load(name) -> Promise<data>,
 *   prefetch(name), normalise(name), has(name), clear(), NAV_DATA.
 * The gz URL choice lives in site/data.js behind window.LearnData.load(); this
 * module normalises the name, calls that pipeline first, and falls back to a
 * plain fetch(data/<name>.json) when it rejects. Nav listeners are installed
 * once automatically at load (no separate installPrefetch() is exported).
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { createContext, runInContext } from 'node:vm';

const moduleUrl = new URL('../learn/site/boot-loader.js', import.meta.url);
const READY = existsSync(moduleUrl);
const skip = READY ? false : 'NOT READY: learn/site/boot-loader.js is missing';
const source = READY ? readFileSync(moduleUrl, 'utf8') : '';
const DATA_FILES = ['lessons', 'one-page-sheets', 'revision-summaries',
  'compare-notes-static', 'glossary', 'syllabus-static'];

/* ----------------------------- tiny fake DOM ----------------------------- */
function makeEl(tag = 'div', attrs = {}) {
  const el = {
    tagName: String(tag).toUpperCase(), nodeType: 1,
    attrs: Object.assign(Object.create(null), attrs),
    style: {}, children: [], parentNode: null, listeners: Object.create(null),
    setAttribute(k, v) { this.attrs[k] = String(v); },
    getAttribute(k) { return Object.prototype.hasOwnProperty.call(this.attrs, k) ? this.attrs[k] : null; },
    appendChild(c) { c.parentNode = this; this.children.push(c); return c; },
    addEventListener(t, fn) { (this.listeners[t] || (this.listeners[t] = [])).push(fn); },
    removeEventListener(t, fn) { const l = this.listeners[t] || []; const i = l.indexOf(fn); if (i > -1) l.splice(i, 1); },
  };
  return el;
}

function harness({ learnDataFails = false, withLearnData = true } = {}) {
  const fetched = [], loaded = [], docListeners = Object.create(null);
  const dataFor = (name) => ({ name, rows: [1, 2, 3] });
  const response = (url) => ({
    ok: true, status: 200, url,
    json: () => Promise.resolve(dataFor((String(url).match(/([^/]+)\.json(?:\.gz)?$/) || [])[1] || '')),
  });
  const fetch = (url) => { fetched.push(String(url)); return Promise.resolve(response(url)); };

  const body = makeEl('body'), head = makeEl('head');
  const document = {
    body, head,
    createElement: (tag) => makeEl(tag),
    getElementById: () => null,
    querySelector: () => null,
    querySelectorAll: () => [],
    addEventListener(t, fn) { (docListeners[t] || (docListeners[t] = [])).push(fn); },
    removeEventListener(t, fn) { const l = docListeners[t] || []; const i = l.indexOf(fn); if (i > -1) l.splice(i, 1); },
  };
  const LearnData = withLearnData ? {
    load: (name) => {
      loaded.push(String(name));
      return learnDataFails
        ? Promise.reject(new Error('gz pipeline failed'))
        : Promise.resolve(dataFor(String(name)));
    },
    store: { get: (k, d) => d, set() {}, remove() {} },
    raw: { get: (k, d) => d, set() {} },
  } : null;
  const window = {
    document, console, fetch, LearnData,
    setTimeout, clearTimeout, setInterval, clearInterval,
    addEventListener() {}, removeEventListener() {},
    location: { origin: 'https://example.test', pathname: '/business/learn/index.html' },
    URL, URLSearchParams,
  };
  window.window = window;
  const sandbox = {
    window, document, console, fetch, URL, URLSearchParams,
    Object, Array, Promise, JSON, Date, Math, String, Number, Boolean, RegExp, Error,
    setTimeout, clearTimeout, setInterval, clearInterval,
  };
  createContext(sandbox);
  if (READY) runInContext(source, sandbox, { filename: 'boot-loader.js' });
  const api = window.BizBootLoader || null;
  const rerun = () => { if (READY) runInContext(source, sandbox, { filename: 'boot-loader.js' }); };
  const flush = async () => { for (let i = 0; i < 10; i += 1) await new Promise(r => setImmediate(r)); };
  return { window, document, body, head, api, fetched, loaded, docListeners, rerun, flush };
}

const apiOf = (h) => {
  assert.ok(h.api, 'boot-loader.js must expose window.BizBootLoader');
  return h.api;
};

/* --------------------------------- tests -------------------------------- */
test('G12: BizBootLoader exposes boot/load/prefetch/normalise and auto-wires nav intent', { skip }, () => {
  const h = harness();
  const api = apiOf(h);
  for (const name of ['boot', 'load', 'prefetch', 'normalise', 'has', 'clear']) {
    assert.equal(typeof api[name], 'function', `BizBootLoader.${name}() must be a function`);
  }
  assert.ok(api.NAV_DATA && typeof api.NAV_DATA === 'object', 'a nav->data map is exposed');
  assert.ok((h.docListeners.pointerover || []).length > 0, 'pointerover is wired at load');
  assert.ok((h.docListeners.focusin || []).length > 0, 'focusin is wired at load');
});

test('G12: normalise strips json/json.gz suffixes and load uses the gz pipeline first', { skip }, async () => {
  const h = harness();
  const api = apiOf(h);
  assert.equal(api.normalise('lessons'), 'lessons');
  assert.equal(api.normalise('lessons.json'), 'lessons');
  assert.equal(api.normalise('lessons.json.gz'), 'lessons');
  await api.load('lessons.json.gz');
  await h.flush();
  assert.deepEqual(h.loaded, ['lessons'],
    'the boot loader asks LearnData (the gz-first pipeline) for the bare name');
  assert.equal(api.has('lessons'), true, 'the loaded name is cached');
  assert.equal(h.fetched.length, 0, 'a successful gz pipeline needs no plain fetch');
});

test('G12: when the gz pipeline fails the plain data/<name>.json fallback is used', { skip }, async () => {
  const h = harness({ learnDataFails: true });
  const api = apiOf(h);
  const data = await api.load('glossary');
  await h.flush();
  assert.equal(h.loaded[0], 'glossary', 'the gz pipeline is attempted first');
  assert.ok(h.fetched.some(u => /data\/glossary\.json(?:$|\?)/.test(u)),
    'the plain JSON mirror is the fallback');
  assert.equal(data.name, 'glossary', 'the fallback data is returned to the caller');
});

test('G12: boot() resolves an ordered array for all six boot files', { skip }, async () => {
  const h = harness();
  const api = apiOf(h);
  const result = await api.boot(DATA_FILES);
  await h.flush();
  assert.ok(Array.isArray(result), 'boot() always resolves to an array');
  assert.equal(result.length, DATA_FILES.length);
  assert.deepEqual(result.map(r => r.name), DATA_FILES, 'order matches the requested names');
  for (const name of DATA_FILES) assert.ok(h.loaded.includes(name), `LearnData.load(${name}) is used`);
});

test('G12: prefetch() is de-duplicated by the load cache', { skip }, async () => {
  const h = harness();
  const api = apiOf(h);
  await api.prefetch('glossary');
  await api.prefetch('glossary.json');
  await api.prefetch('glossary');
  await h.flush();
  assert.equal(h.loaded.filter(n => n === 'glossary').length, 1,
    'repeated prefetch of one name performs one piece of work');
  assert.equal(api.has('glossary'), true);
});

test('G12: re-running the module does not install duplicate listeners', { skip }, () => {
  const h = harness();
  apiOf(h);
  assert.equal((h.docListeners.pointerover || []).length, 1);
  assert.equal((h.docListeners.focusin || []).length, 1);
  h.rerun();
  assert.equal((h.docListeners.pointerover || []).length, 1, 'pointerover stays registered once');
  assert.equal((h.docListeners.focusin || []).length, 1, 'focusin stays registered once');
});

test('G12: hovering/focusing the same nav target does not repeat the work', { skip }, async () => {
  const h = harness();
  const api = apiOf(h);
  const link = h.body.appendChild(makeEl('a', { 'data-nav': 'tools', href: '#tools' }));
  const child = makeEl('span');
  child.closest = (sel) => (/data-nav/.test(sel) ? link : null);
  link.appendChild(child);
  const fire = (type) => {
    for (const fn of (h.docListeners[type] || []).slice()) {
      fn({ type, target: child, closest: (sel) => (/data-nav/.test(sel) ? link : null) });
    }
  };
  fire('pointerover');
  fire('focusin');
  await h.flush();
  assert.deepEqual(h.loaded.slice().sort(), ['glossary', 'syllabus-static'],
    'nav intent warms the data mapped to that nav target');
  const first = h.loaded.length + h.fetched.length;
  assert.ok(first > 0, 'nav intent triggers prefetch work');
  for (let i = 0; i < 3; i += 1) { fire('pointerover'); fire('focusin'); }
  await h.flush();
  assert.equal(h.loaded.length + h.fetched.length, first,
    'repeated hover/focus of the same target must be de-duplicated');
  assert.ok(api.has('glossary'), 'the warmed name is cached');
});

test('G12: prefetch of a non-nav element is a no-op', { skip }, async () => {
  const h = harness();
  apiOf(h);
  const plain = h.body.appendChild(makeEl('p', { class: 'intro' }));
  for (const type of ['pointerover', 'focusin']) {
    for (const fn of (h.docListeners[type] || []).slice()) {
      fn({ type, target: plain, closest: () => null });
    }
  }
  await h.flush();
  assert.equal(h.loaded.length + h.fetched.length, 0, 'hovering non-nav content prefetches nothing');
});
