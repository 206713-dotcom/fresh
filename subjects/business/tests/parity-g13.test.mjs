/* P1 parity test — G13: one-time layout-preference migration (BizStorageBridge).
 *
 * Real contract (read from learn/site/storage-bridge.js, not assumed):
 *   window.BizStorageBridge = { KEYS, migrateOnce(), layout(), setLayout(),
 *     get(), set(), namespaceOf(), key(), biz, ecbiz, lastMigration() }.
 *   migrateOnce() copies ecbiz_exam_layout ("columns" -> "split", "stacked" ->
 *   "stacked") into biz.practice_layout only when that raw key is absent. It
 *   NEVER deletes the ecbiz key, never overwrites an existing practice value,
 *   and ignores corrupt JSON instead of throwing.
 *
 * The real module runs in a node:vm realm against a localStorage stub.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const site = new URL('../learn/site/', import.meta.url);
const candidates = ['storage-bridge.js', 'layout-migrate.js'];
const moduleName = candidates.find(name => existsSync(new URL(name, site)));
const READY = !!moduleName;
const skip = READY ? false : `NOT READY: learn/site/${candidates[0]} (OWNER-G13) is missing`;
const source = READY ? readFileSync(new URL(moduleName, site), 'utf8') : '';

function harness(seed = {}) {
  const mem = new Map(Object.entries(seed));
  const localStorage = {
    getItem: (k) => (mem.has(k) ? mem.get(k) : null),
    setItem: (k, v) => { mem.set(k, String(v)); },
    removeItem: (k) => { mem.delete(k); },
    key: (i) => Array.from(mem.keys())[i] || null,
    get length() { return mem.size; },
  };
  const document = { addEventListener() {}, removeEventListener() {} };
  const window = { document, localStorage, addEventListener() {}, removeEventListener() {} };
  window.window = window;
  const sandbox = {
    window, document, localStorage, console,
    Object, Array, Promise, JSON, Date, Math, String, Number, Boolean, RegExp, Error,
    setTimeout, clearTimeout,
  };
  sandbox.globalThis = sandbox;
  if (READY) runInNewContext(source, sandbox, { filename: moduleName });
  return {
    window, mem, api: window.BizStorageBridge,
    raw: (k) => (mem.has(k) ? mem.get(k) : null),
    value: (k) => { try { return JSON.parse(mem.get(k)); } catch (e) { return mem.get(k); } },
  };
}
function apiOf(h) {
  assert.ok(h.api, `${moduleName} must expose window.BizStorageBridge`);
  assert.equal(typeof h.api.migrateOnce, 'function', 'BizStorageBridge.migrateOnce() must be a function');
  return h.api;
}
const MOCK = 'ecbiz_exam_layout';
const PRACTICE = 'biz.practice_layout';

/* --------------------------------- tests --------------------------------- */

test('G13: migration maps ecbiz_exam_layout columns into biz.practice_layout split', { skip }, () => {
  const h = harness({ [MOCK]: JSON.stringify('columns') });
  const api = apiOf(h);
  const report = api.migrateOnce();
  assert.equal(h.value(PRACTICE), 'split', 'columns must become the practice split layout');
  assert.equal(report.migrated, true);
  assert.equal(report.from, MOCK);
  assert.equal(report.to, PRACTICE);
});

test('G13: migration keeps the ecbiz source key intact (mocks still read it)', { skip }, () => {
  const original = JSON.stringify('columns');
  const h = harness({ [MOCK]: original });
  apiOf(h).migrateOnce();
  assert.equal(h.mem.has(MOCK), true, 'the ecbiz key must not be deleted');
  assert.equal(h.raw(MOCK), original, 'the ecbiz value must be preserved verbatim');
  assert.equal(h.value(PRACTICE), 'split');
});

test('G13: migration is one-time and never overwrites an existing practice key', { skip }, () => {
  for (const existing of ['stacked', 'split', '{corrupt']) {
    const original = existing.startsWith('{') ? existing : JSON.stringify(existing);
    const h = harness({ [MOCK]: JSON.stringify('columns'), [PRACTICE]: original });
    const api = apiOf(h);
    const report = api.migrateOnce();
    assert.equal(h.raw(PRACTICE), original, `an existing biz.practice_layout=${original} must survive`);
    assert.equal(report.migrated, false);
    assert.equal(report.reason, 'practice-key-present');
    api.migrateOnce(); // idempotent on re-run
    assert.equal(h.raw(PRACTICE), original);
    assert.equal(h.raw(MOCK), JSON.stringify('columns'));
  }
});

test('G13: corrupt / unexpected source values never seed a split practice layout', { skip }, () => {
  const bad = ['{not json', 'null', JSON.stringify(42), JSON.stringify({ layout: 'columns' }), JSON.stringify('sideways')];
  for (const raw of bad) {
    const h = harness({ [MOCK]: raw });
    const api = apiOf(h);
    assert.doesNotThrow(() => api.migrateOnce(), `corrupt value ${raw} must not throw`);
    assert.equal(h.raw(PRACTICE), null, `only a valid mock layout may migrate (saw ${raw})`);
    assert.equal(h.raw(MOCK), raw, 'even a corrupt source key must not be deleted');
    assert.equal(api.layout(), 'stacked', 'layout() must fall back safely');
  }
});

test('G13: the bridge addresses both schemes without deleting the exam layout key', { skip }, () => {
  const h = harness();
  const api = apiOf(h);
  assert.equal(api.KEYS.mock, MOCK);
  assert.equal(api.KEYS.practice, PRACTICE);
  assert.equal(api.namespaceOf(MOCK), 'ecbiz');
  assert.equal(api.namespaceOf(PRACTICE), 'biz');
  const code = source.replace(/\/\*[\s\S]*?\*\//g, '');
  assert.match(code, /exam_layout/, 'the bridge must read ecbiz_exam_layout');
  assert.match(code, /practice_layout/, 'the bridge must write biz.practice_layout');
  assert.doesNotMatch(code, /removeItem\(\s*MOCK_KEY\s*\)|[a-zA-Z]+\.del\(\s*['"]exam_layout['"]\s*\)/,
    'migration must not delete the ecbiz exam layout key');
});
