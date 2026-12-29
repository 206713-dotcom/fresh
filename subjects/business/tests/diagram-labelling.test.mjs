import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const root = new URL('../', import.meta.url);
const read = p => readFileSync(new URL(p, root), 'utf8');

function loadApi(storage) {
  const sandbox = { window: {}, console };
  if (storage) sandbox.window.localStorage = storage;
  vm.createContext(sandbox);
  vm.runInContext(read('learn/site/diagram-labelling.js'), sandbox, { filename: 'diagram-labelling.js' });
  return sandbox.window.BizDiagramLabelling;
}

function fakeStorage(initial = {}) {
  const map = new Map(Object.entries(initial));
  return {
    getItem(k) { return map.has(k) ? map.get(k) : null; },
    setItem(k, v) { map.set(k, String(v)); },
    removeItem(k) { map.delete(k); },
  };
}

test('four in-scope diagrams use the site renderers with real labels and one-line mark-scheme feedback', () => {
  const api = loadApi();
  assert.ok(api, 'BizDiagramLabelling is exported');
  const types = api._types;
  assert.deepEqual(Array.from(types, t => t.model), ['organisation', 'cashFlow', 'breakEven', 'plc']);
  assert.equal(types.length, 4);

  for (const t of types) {
    assert.ok(t.slots.length >= 4, `${t.id} has multiple label slots`);
    const keys = t.slots.map(s => s.key);
    assert.equal(new Set(keys).size, keys.length, `${t.id} slot keys are unique`);
    for (const s of t.slots) assert.ok(s.label && s.label.trim(), `non-empty label for ${s.key}`);
    assert.ok(typeof t.feedback === 'string' && t.feedback.trim().length > 20, `${t.id} has feedback`);
    assert.ok(!/[\r\n]/.test(t.feedback), `${t.id} feedback is a single line`);
  }

  /* Grounding check: feedback phrases come from the site's own syllabus markScheme entries. */
  const syl = JSON.parse(read('data/syllabus-static.json'));
  const schemeText = syl.map(p => (p.text || '') + ' ' + (p.markScheme || '')).join('\n');
  for (const phrase of [
    'many hierarchical levels with narrow spans of control',
    'introduction, growth, maturity, decline',
    'Break-even chart plots total revenue and total cost against output',
    'intersection shows break-even output',
    'gap shows profit or loss',
  ]) assert.ok(schemeText.toLowerCase().includes(phrase.toLowerCase()), `mark scheme / syllabus contains: ${phrase}`);
});

test('Check marking marks each slot right or wrong without moving placements', () => {
  const api = loadApi();
  const t = api._types[2]; // break-even: 6 slots
  const placements = {};
  t.slots.forEach(s => { placements[s.key] = null; });
  /* Put two labels in swapped slots, fill two correctly, leave the rest empty. */
  placements[t.slots[0].key] = t.slots[1].key;
  placements[t.slots[1].key] = t.slots[0].key;
  placements[t.slots[2].key] = t.slots[2].key;
  const snapshot = JSON.stringify(placements);
  const res = api._markAll(placements, t.slots);
  assert.equal(JSON.stringify(placements), snapshot, 'placements are not moved or edited by Check');
  assert.equal(res[t.slots[0].key], false, 'swapped label is wrong');
  assert.equal(res[t.slots[1].key], false, 'swapped label is wrong in its slot');
  assert.equal(res[t.slots[2].key], true, 'correct placement is right');
  assert.equal(res[t.slots[3].key], false, 'empty slot is marked not right');
});

test('tray starts as a full shuffle permutation and never deals the exact home order', () => {
  const api = loadApi();
  const keys = Array.from(api._types[1].slots, s => s.key);
  for (let i = 0; i < 200; i++) {
    const out = Array.from(api._shuffle(keys, () => (i * 37 % 101) / 101));
    assert.equal(out.length, keys.length);
    assert.deepEqual(out.slice().sort(), keys.slice().sort(), 'same labels, none duplicated or lost');
    assert.notDeepEqual(out, keys, 'never identical to home order');
  }
});

test('completed diagram ids are remembered on the device and read back safely', () => {
  const st = fakeStorage();
  const api = loadApi(st);
  assert.deepEqual(Array.from(api.completed()), []);
  assert.equal(api.isComplete('break-even'), false);

  st.setItem(api.KEY, JSON.stringify(['break-even', 'organisation', 'break-even', 'not-a-type']));
  assert.deepEqual(Array.from(api.completed()).sort(), ['break-even', 'organisation']);
  assert.equal(api.isComplete('organisation'), true);

  st.setItem(api.KEY, '{broken json');
  assert.deepEqual(Array.from(api.completed()), [], 'corrupt storage degrades safely');

  /* Record page reads the same key and exposes a card for it; plan.js stays read-only and untouched. */
  const appJs = read('learn/site/app.js');
  assert.match(appJs, /store\.get\('biz\.diagramLabelling', \[\]\)/);
  assert.match(appJs, /data-diagram-card="record"/);
  assert.match(appJs, /h === 'diagrams' \|\| h\.startsWith\('diagrams\/'\)/);
  assert.match(appJs, /window\.BizDiagramLabelling && window\.BizDiagramLabelling\.mount\(view/);
  const html = read('learn/index.html');
  assert.doesNotMatch(html, /diagram-labelling\.js/, 'lazy-loaded only on the #diagrams route');
});

test('renderers keep normal label drawing unless __labelHook is present on the .fig root', () => {
  const models = read('learn/site/models.js');
  const org = read('learn/site/views/model-organisation.js');
  assert.match(models, /function labelHook\(g\)/);
  assert.match(models, /else txtOn\(g, s, best\[1\]\[0\]/, 'placer still draws normally without hook');
  assert.match(org, /function slotTxt\(g, key/);
  assert.ok(org.includes('txt(g, s, x, y, col, px, al, w);'), 'org chart txt fallback intact');
  assert.match(read('learn/site/app.js'), /model-organisation\.js\?v=3/);
  assert.match(read('learn/site/app.js'), /models\.js\?v=mint-16/);
});

test('CACHE_VERSION is defined and the SW pins agree with their loaders', () => {
  const sw = read('sw.js');
  const cacheVersion = /const CACHE_VERSION = '([^']+)';/.exec(sw)?.[1];
  assert.ok(cacheVersion, 'sw.js declares CACHE_VERSION');
  assert.match(sw, /const ASSETS_CACHE = PREFIX \+ CACHE_VERSION \+ '-assets';/);
  assert.match(sw, /const DATA_CACHE = PREFIX \+ CACHE_VERSION \+ '-data';/);
  const reg = read('learn/site/sw-register.js');
  const html = read('learn/index.html');
  const jsTag = /sw\.js\?v=([\w-]+)'/.exec(reg)?.[1];
  const htmlTag = /src="site\/sw-register\.js\?v=([\w-]+)"/.exec(html)?.[1];
  assert.ok(jsTag && htmlTag, 'both sw version tags exist');
  assert.equal(jsTag, htmlTag);
});
