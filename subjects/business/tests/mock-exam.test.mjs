/* Mock exams on the study site: end-to-end loader regression.
 *
 * learn/site/tools.js used to fetch paperN-section-N.json from the data root
 * (a 404). The chunks actually live in data/paperN.sections/ under the now
 * single canonical name paperN-section-N.json and are listed in the small
 * indexes. This runs the real tools.js IIFE in a VM with a fake DOM, a
 * localStorage harness and a fetch stub that serves the real on-disk
 * chunks. No network, no monolithic bank and no dependence on wall-clock
 * delays: the retry backoff is driven synchronously by the harness.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const root = new URL('../', import.meta.url);
const read = (p) => readFileSync(new URL(p, root), 'utf8');
const readJSON = (p) => JSON.parse(read(p));
const source = read('learn/site/tools.js');
const indexes = {
  1: readJSON('data/paper1-index.json'),
  2: readJSON('data/paper2-index.json'),
};

/* Tools.js keeps Math.random calls in question selection. Pin them so the
 * same cases (and therefore the same chunk numbers) are chosen every run. */
const fixedRandom = Object.create(Math);
fixedRandom.random = () => 0;

function makeElement(extra) {
  const el = {
    innerHTML: '',
    isConnected: true,
    listeners: Object.create(null),
    style: { setProperty() {} },
    dataset: {},
    classList: { toggle() {}, add() {}, remove() {} },
    addEventListener(type, fn) { (this.listeners[type] || (this.listeners[type] = [])).push(fn); },
    removeEventListener() {},
    querySelector() { return makeElement(); },
    querySelectorAll() { return []; },
    isEmpty() { return !String(this.innerHTML).trim(); },
    click(action) {
      const button = {
        dataset: { bt: 'start', id: action.id, p: String(action.paper) },
        disabled: false,
        classList: { contains: () => false },
        closest(sel) {
          const m = /^\[data-([a-z-]+)\]$/.exec(sel);
          if (!m) return null;
          const key = m[1].replace(/-([a-z])/g, (_, c) => c.toUpperCase());
          return Object.prototype.hasOwnProperty.call(this.dataset, key) ? this : null;
        },
      };
      (this.listeners.click || []).forEach((fn) => fn({ target: button }));
    },
  };
  return Object.assign(el, extra || {});
}

/* fetch only knows the two indexes and the canonical raw chunk URLs. Anything
 * else (a root-level paperN-section-N.json or a paperN.json bank) answers
 * 404 and is counted, so a bad URL cannot pass silently. */
function makeHarness({ failFirstChunk = false } = {}) {
  const urls = [];
  const bad = [];
  const attempts = new Map();
  const delays = [];
  const store = new Map();
  const localStorage = {
    getItem: (k) => (store.has(k) ? store.get(k) : null),
    setItem: (k, v) => store.set(k, String(v)),
    removeItem: (k) => store.delete(k),
  };
  const ok = (value) => Promise.resolve({ ok: true, status: 200, json: () => Promise.resolve(value) });
  const fetchStub = (url) => {
    const u = String(url);
    urls.push(u);
    const rel = u.replace(/^\.\.\/data\//, '');
    if (rel === 'paper1-index.json' || rel === 'paper2-index.json') return ok(indexes[rel[5]]);
    const m = /^paper([12])\.sections\/paper\1-section-(\d+)\.json$/.exec(rel);
    if (m) {
      const key = rel;
      const seen = (attempts.get(key) || 0) + 1;
      attempts.set(key, seen);
      if (failFirstChunk && seen === 1) {
        return Promise.resolve({ ok: false, status: 503, json: () => Promise.reject(new Error('503')) });
      }
      const section = indexes[m[1]].sections.find((s) => String(s.n) === m[2]);
      if (!section) { bad.push(u); return Promise.resolve({ ok: false, status: 404 }); }
      return ok(readJSON(`data/${rel}`));
    }
    bad.push(u);
    return Promise.resolve({ ok: false, status: 404 });
  };

  const body = makeElement();
  const doc = {
    title: '',
    documentElement: makeElement(),
    body: makeElement(),
    querySelector: () => null,
    getElementById: () => null,
    createElement: () => makeElement(),
    addEventListener() {}, removeEventListener() {},
  };
  const win = { localStorage, document: doc, fetch: fetchStub };
  const context = {
    window: win, document: doc, localStorage, fetch: fetchStub,
    console, Promise, Object, Array, JSON, Math: fixedRandom, String, Number,
    RegExp, Error, Set, Map, Boolean, Date, isFinite, parseInt, parseFloat,
    setTimeout(fn, ms) { delays.push(ms); Promise.resolve().then(fn); return 1; },
    clearTimeout() {}, setInterval() { return 1; }, clearInterval() {},
    scrollTo() {}, confirm: () => true, CSS: { escape: (s) => s },
  };
  runInNewContext(source, context);
  assert.ok(win.BizTools && typeof win.BizTools.render === 'function', 'tools.js publishes render');

  const host = makeElement({ querySelector: () => root });
  const root = makeElement({ querySelector: (sel) => (sel === '.bt-body' ? body : makeElement()) });
  const cleanup = win.BizTools.render('mocks', host);
  return { body, urls, bad, attempts, delays, cleanup, localStorage };
}

const flush = async () => { for (let i = 0; i < 12; i++) await new Promise((r) => setImmediate(r)); };

function assertCleanUrls(h, paper) {
  assert.deepEqual(h.bad, [], `no unexpected/404 URLs were requested: ${h.bad.join(', ')}`);
  assert.ok(!h.urls.some((u) => new RegExp(`^\\.\\./data/paper${paper}(-section-\\d+\\.json|\\.json)$`).test(u)),
    'no root-level paperN-section-N.json or monolithic paperN.json request');
  assert.ok(h.urls.includes(`../data/paper${paper}-index.json`), 'the small index was loaded');
  const chunks = h.urls.filter((u) => new RegExp(`^\\.\\./data/paper${paper}\\.sections/paper${paper}-section-\\d+\\.json$`).test(u));
  assert.ok(chunks.length >= 2, `the pool was built from real chunks, got: ${h.urls.join(', ')}`);
  for (const u of chunks) {
    const m = /(\d+)\.json$/.exec(u);
    assert.ok(m, 'unparseable chunk URL: ' + u);
    const n = Number(m[1]);
    assert.ok(indexes[paper].sections.some((s) => s.n === n), `${u} is listed in the index`);
  }
}

async function startExam(paper) {
  const h = makeHarness();
  h.body.click({ id: `paper${paper}_full_exam`, paper });
  await flush();
  h.cleanup();
  return h;
}

test('paper1_full_exam builds a full pool from the index and canonical chunks', async () => {
  const h = await startExam(1);
  const html = h.body.innerHTML;
  assert.ok(html.includes('class="bt-exam"'), `the exam started, got: ${html.slice(0, 300)}`);
  assert.ok(html.includes('Full Paper 1 exam'));
  assert.ok(html.includes('data-bt="go" data-i="0"'), 'the question navigation was rendered from the pool');
  assert.ok(html.includes('data-bt-part='), 'answer parts were built from the pool');
  assert.ok(!html.includes('did not load'), 'no loader error');
  assertCleanUrls(h, 1);
});

test('paper2_full_exam builds a full pool from the index and canonical chunks', async () => {
  const h = await startExam(2);
  const html = h.body.innerHTML;
  assert.ok(html.includes('class="bt-exam"'), `the exam started, got: ${html.slice(0, 300)}`);
  assert.ok(html.includes('Full Paper 2 exam'));
  assert.ok(html.includes('data-bt="go" data-i="0"'), 'the question navigation was rendered from the pool');
  assert.ok(html.includes('data-bt-part='), 'answer parts were built from the pool');
  assert.ok(!html.includes('did not load'), 'no loader error');
  assertCleanUrls(h, 2);
});

test('a transient chunk failure is retried (250 ms) and the exam still loads', async () => {
  const h = makeHarness({ failFirstChunk: true });
  h.body.click({ id: 'paper2_full_exam', paper: 2 });
  await flush();
  h.cleanup();
  assert.ok(h.body.innerHTML.includes('class="bt-exam"'),
    `a one-off 503 must not break the mock: ${h.body.innerHTML.slice(0, 300)}`);
  const retried = [...h.attempts.values()].filter((n) => n > 1);
  assert.ok(retried.length > 0, 'at least one chunk was fetched again after a 503');
  assert.ok(h.delays.includes(250), 'the retry waited the 250 ms backoff');
  assert.deepEqual(h.bad, [], 'no 404 or unexpected URL was requested');
  assertCleanUrls(h, 2);
});
