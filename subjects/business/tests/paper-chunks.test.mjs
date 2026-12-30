import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { runInNewContext } from 'node:vm';
import { paper2Bank } from './fixtures/paper2-bank.mjs';

const root = new URL('../', import.meta.url);
const read = (p) => readFileSync(new URL(p, root), 'utf8');
const readJSON = (p) => JSON.parse(read(p));
const onDisk = (p) => fileURLToPath(new URL(p, root));

const BANKS = [
  { paper: 1, size: 100, idx: readJSON('data/paper1-index.json'), mono: readJSON('data/paper1.json') },
  { paper: 2, size: null, idx: readJSON('data/paper2-index.json'), mono: paper2Bank() }
];

for (const bank of BANKS) {
  const p = bank.paper, idx = bank.idx, mono = bank.mono, prefix = `paper${p}`;

  test(`paper ${p}: chunks are ${p === 1 ? '100' : 'index-defined'} cases and concatenate to the monolithic bank`, () => {
    const size = p === 1 ? bank.size : idx.sectionSize;
    assert.ok(idx.sections.length > 1, 'the index describes multiple chunks');
    assert.equal(idx.total, mono.length);
    assert.equal(idx.sections.reduce((a, s) => a + s.count, 0), mono.length,
      'index counts add up to the full bank');
    let concatenated = [];
    idx.sections.forEach((sec, i) => {
      const file = `data/${prefix}.sections/${prefix}-section-${sec.n}.json`;
      const arr = readJSON(file);
      assert.equal(sec.count, arr.length, `chunk ${sec.n} has the size the index says`);
      if (p === 1) {
        const expected = i === idx.sections.length - 1
          ? mono.length - (idx.sections.length - 1) * size : size;
        assert.equal(sec.count, expected, `chunk ${sec.n} has the expected size`);
      }
      concatenated = concatenated.concat(arr);
    });
    assert.deepEqual(concatenated, mono, 'every case is present exactly once, in original order');
  });

  test(`paper ${p}: index metadata matches chunks on disk`, () => {
    let pos = 1;
    idx.sections.forEach((sec) => {
      assert.equal(sec.n, Number(sec.n));
      assert.equal(sec.start, pos, 'start of chunk follows the previous end');
      assert.equal(sec.end, pos + sec.count - 1, 'end matches start + count - 1');
      assert.equal(sec.id, `section-${sec.n}`);
      assert.equal(sec.loadName, `${prefix}.sections/${prefix}-section-${sec.n}`);
      /* Both indexes point straight at the raw chunk (the gz copies were deleted). */
      const advertised = sec.gz || sec.raw;
      assert.match(advertised, new RegExp(`^${prefix}\\.sections/${prefix}-section-${sec.n}\\.json$`));
      assert.ok(!('gzBytes' in sec), 'no stale gzBytes for a removed gz copy');
      const raw = `data/${advertised}`;
      assert.ok(existsSync(onDisk(raw)), `${raw} exists`);
      pos = sec.end + 1;
    });
    assert.equal(pos - 1, mono.length);
  });

  test(`paper ${p}: raw chunks stay small enough to load one at a time`, () => {
    /* The gz copies were removed (only the old workspace's fast-load.js read them); the site fetches these. */
    for (const sec of idx.sections) {
      const bytes = readFileSync(onDisk(`data/${prefix}.sections/${prefix}-section-${sec.n}.json`)).length;
      assert.ok(bytes > 0 && bytes < 4 * 1024 * 1024, `chunk ${sec.n} is ${bytes} bytes`);
    }
  });
}

test('paper 1 index preserves its published topic metadata', () => {
  const idx = readJSON('data/paper1-index.json');
  assert.equal(idx.schema_version, 1);
  assert.equal(Object.keys(idx.topics).length, 6);
  assert.deepEqual(Object.keys(idx.topic_counts).sort(),
    Object.keys(idx.topic_counts).sort());
  assert.equal(idx.case_topics.length, 6000);
  assert.equal(idx.syllabusSections.length, 6);
  assert.deepEqual(idx.unit_positions['1'].length, 1000);
});

test('owned sources never fetch a monolithic paper bank', () => {
  for (const file of ['learn/site/practice.js', 'js/views/paper1.js', 'js/views/paper2.js']) {
    const src = read(file);
    assert.ok(!/fetch\s*\(\s*[^)]*paper[12]\.json/.test(src), `${file} has no paperN.json fetch`);
    assert.ok(!/EC\.load\(\s*['"]paper[12]['"]\s*\)/.test(src), `${file} has no EC.load("paperN") fallback`);
    assert.ok(!/nativeFetch\s*\([^)]*paper[12]\.json/.test(src), `${file} has no nativeFetch fallback`);
  }
});

/* ---------------------- Paper 1 workspace view --------------------------- */
test('Paper 1 workspace reads 60 chunks, keeps six unit sections and restores saved global positions', async () => {
  const source = read('js/views/paper1.js');
  const idx = readJSON('data/paper1-index.json');
  const requested = [];
  const mem = new Map([['p1_last_position', JSON.stringify({ scenarioId: 'P1_U1_SET_199' })]]);
  const store = {
    get: (k, d) => {
      if (!mem.has(k)) return d;
      try { return JSON.parse(mem.get(k)); } catch (e) { return mem.get(k); }
    },
    set: (k, v) => mem.set(k, JSON.stringify(v)),
    remove: (k) => mem.delete(k),
  };
  const EC = {
    esc: String, store, register() {},
    load(name) {
      requested.push(name);
      if (name === 'paper1-index') return Promise.resolve(idx);
      const m = /^paper1\.sections\/(paper1-section-\d+)$/.exec(name);
      if (m) return Promise.resolve(readJSON(`data/paper1.sections/${m[1]}.json`));
      return Promise.reject(new Error('Unexpected load: ' + name));
    },
  };
  const window = { EC };
  const anchor = '  EC.register("practice", definition);';
  assert.ok(source.includes(anchor), 'paper1.js register hook moved — update the test');
  const hook = `  window.__p1Test = {
    installIndex: installIndex, chunkForUnit: chunkForUnit, savedGlobalPosition: savedGlobalPosition,
    loadChunk: loadChunk, topicAt: function (sc) { return topicByScenario[sc.scenario_id]; },
    sections: function () { return sections; }, chunks: function () { return chunks; },
    totalCount: totalCount
  };\n${anchor}`;
  runInNewContext(source.replace(anchor, hook + anchor), {
    window, EC, document: { addEventListener() {} }, console, Promise, Object, Array,
    JSON, Math, String, Number, RegExp, Error, Date,
    setTimeout: () => 1, clearTimeout() {},
  });
  const api = window.__p1Test;
  api.installIndex(idx);
  assert.equal(api.sections().length, 6, 'the unit rail still has six syllabus sections');
  assert.equal(api.chunks().length, 60, 'the index describes 60 lazy chunks');
  assert.equal(api.totalCount(), 6000);
  assert.equal(api.savedGlobalPosition(), 1189, 'saved set id maps to global position 1189');
  assert.equal(api.chunkForUnit('1'), '12', 'that position lives in chunk 12');
  const arr = await api.loadChunk('12');
  assert.equal(arr.length, 100);
  assert.equal(requested[0], 'paper1.sections/paper1-section-12');
  const savedCase = arr.find(sc => sc.scenario_id === 'P1_U1_SET_199');
  assert.ok(savedCase, 'the saved case is inside chunk 12');
  const savedIndex = arr.indexOf(savedCase);
  assert.equal(1101 + savedIndex, 1189, 'the saved case keeps its global position');
  /* recordSection() ran during loadChunk: topic codes follow global positions. */
  assert.equal(api.topicAt(savedCase), idx.case_topics[1188]);
});

/* ------------------------- study-site lazy bank ------------------------- */
function makePracticeHarness(saved) {
  const source = read('learn/site/practice.js');
  const fetched = [];
  const mem = new Map(Object.entries(saved || {}));
  const localStorage = {
    getItem: (k) => (mem.has(k) ? mem.get(k) : null),
    setItem: (k, v) => mem.set(k, String(v)),
    removeItem: (k) => mem.delete(k),
  };
  const dataFor = (url) => {
    const u = String(url);
    const m = /paper([12])(?:-index\.json|\.sections\/paper\1-section-(\d+)\.json)/.exec(u);
    if (!m) throw new Error('Unexpected fetch: ' + u);
    if (u.includes('index.json')) return readJSON(`data/paper${m[1]}-index.json`);
    const idx = readJSON(`data/paper${m[1]}-index.json`);
    const sec = idx.sections.find(s => s.n === Number(m[2]));
    assert.ok(sec, 'chunk is listed in the index: ' + u);
    return readJSON(`data/paper${m[1]}.sections/paper${m[1]}-section-${sec.n}.json`);
  };
  const window = {
    localStorage,
    fetch: (url) => {
      fetched.push(String(url));
      return Promise.resolve({ ok: true, status: 200, json: () => Promise.resolve(dataFor(url)) });
    },
    addEventListener() {}, removeEventListener() {},
  };
  const document = {
    head: { appendChild() {}, append() {} },
    documentElement: { appendChild() {} },
    querySelector: () => null,
    getElementById: () => null,
    createElement: () => ({ style: {}, setAttribute() {}, dataset: {} }),
    addEventListener() {}, removeEventListener() {},
  };
  const anchor = '  window.BizPractice = {';
  assert.ok(source.includes(anchor), 'practice.js export hook moved — update the test');
  const hook = `  window.__practiceTest = { lazyBank: lazyBank, banks: banks, PREFETCH_WITHIN: PREFETCH_WITHIN };\n${anchor}`;
  runInNewContext(source.replace(anchor, hook), {
    window, document, localStorage, console, Promise, Object, Array, JSON, Math,
    String, Number, RegExp, Error, Date, Set, Map,
    setTimeout: (fn) => { if (typeof fn === 'function') fn(); return 1; },
    clearTimeout() {},
  });
  return { api: window.__practiceTest, fetched };
}

const flush = async () => { for (let i = 0; i < 8; i++) await new Promise(r => setImmediate(r)); };

/* Until 21 December 2026 opening a section fetched every chunk that holds one of its cases (about 27 MB over the six
   sections). Now it fetches the chunk with the case on screen, each further case fetches its own, and only a search
   loads the bank. */
test('study site opens Paper 1 with one chunk, fetches others as cases are opened, and prefetches the next near its end', async () => {
  const p1 = readJSON('data/paper1-index.json');
  const unit = p1.unit_positions['1'];
  const chunksOf = h => h.fetched.map(u => /paper1-section-(\d+)\.json/.exec(u)).filter(Boolean).map(m => +m[1]);
  const chunkOf = g => p1.sections.find(s => g >= s.start && g <= s.end).n;
  const local = unit.findIndex(g => g >= p1.sections[0].end - 10);
  const h = makePracticeHarness({ 'biz.pr': JSON.stringify({ unit: '1', at: { 'p1-1': local } }) });
  const resp = await h.api.lazyBank(1);
  assert.equal(resp.ok, true, `fetched: ${h.fetched.join(', ')}`);
  const bank = await resp.json();
  await flush();
  assert.deepEqual(chunksOf(h), [chunkOf(unit[local])], 'only the chunk with the case on screen');
  assert.equal(bank.length, p1.sections[0].count);
  /* The section is still whole: its size comes from the index, not from what is loaded ("Case 1 of 17" was the bug). */
  assert.equal(bank.total, 6000);
  assert.equal(bank.caseCount('1'), unit.length);

  const far = unit.findIndex(g => chunkOf(g) > 10), g = unit[far], sec = p1.sections[chunkOf(g) - 1];
  const sc = await bank.caseAt('1', far);
  assert.equal(sc.scenario_id, readJSON(`data/${sec.raw}`)[g - sec.start].scenario_id, 'a case in another chunk opens');
  assert.deepEqual(chunksOf(h), [1, sec.n], 'with one more chunk');
  await bank.caseAt('1', far);
  assert.equal(chunksOf(h).length, 2, 'and the chunk is kept');

  bank.prefetch();
  await flush();
  assert.deepEqual(chunksOf(h), [1, sec.n, 2], 'within 10 cases of the chunk end, the next chunk is prefetched');
  assert.ok(!h.fetched.some(u => /paper1\.json/.test(u)), 'the monolithic bank is never fetched');
});

test('study site loads all of Paper 1 for a search, and finds every case the section offers', async () => {
  const p1 = readJSON('data/paper1-index.json'), unit = p1.unit_positions['1'], out = new Set(p1.left_out);
  const h = makePracticeHarness({ 'biz.pr': JSON.stringify({ unit: '1', q: 'bakery', at: {} }) });
  const bank = await (await h.api.lazyBank(1)).json();
  await flush();
  assert.equal(new Set(h.fetched.filter(u => /paper1-section-\d+\.json/.test(u))).size, p1.sections.length);
  const offered = unit.filter(g => !out.has(g)).length;
  assert.ok(offered > 0);
  if (out.size) assert.ok(offered < unit.length);
  assert.equal(bank.filter(s => String(s.unit).startsWith('Unit 1:')).length, offered);
  assert.equal(bank.kept('1').length, offered);
  assert.ok(!h.fetched.some(u => /paper1\.json/.test(u)), 'the monolithic bank is never fetched');
});

test('study site maps a section index to the right global case', async () => {
  const p1 = readJSON('data/paper1-index.json');
  const h = makePracticeHarness({ 'biz.pr': JSON.stringify({ unit: '1', at: {} }) });
  const resp = await h.api.lazyBank(1);
  const bank = await resp.json();
  assert.equal(bank.globalCase('1', 0), p1.unit_positions['1'][0]);
  assert.equal(bank.globalCase('1', 999), p1.unit_positions['1'][999]);
  const first = await bank.caseAt('1', 0);
  const last = await bank.caseAt('1', 999);
  assert.ok(first && first.scenario_id, 'the first case of the section loads');
  assert.ok(last && last.scenario_id, 'the last case of the section loads, not a clamped 17th');
  assert.notEqual(first.scenario_id, last.scenario_id);
});

test('study site opens Paper 2 on the new cases chunk, never fetches the hidden old chunks, and offers 300 cases', async () => {
  const p2 = readJSON('data/paper2-index.json');
  const oldChunk = /paper2-section-(?:[1-9]|[1-4]\d|5[0-5])\.json/;
  const h = makePracticeHarness({ 'biz.pr': JSON.stringify({ unit: '1', at: {} }) });
  const resp = await h.api.lazyBank(2);
  assert.equal(resp.ok, true);
  const bank = await resp.json();
  await flush();
  const chunkFetches = h.fetched.filter(u => /paper2\.sections\/paper2-section-\d+\.json/.test(u));
  assert.equal(chunkFetches.length, 1, 'exactly one Paper 2 chunk is fetched initially');
  assert.equal(bank.section, 56, 'the first chunk of written cases is the one opened');
  assert.equal(bank.total, 3300, 'the bank holds the 3,000 old cases and the 300 written ones');
  assert.equal(bank.leftOut.size, 3000, 'the old machine-made cases are left out');
  const kept = bank.kept('1');
  assert.equal(kept.length, 300, 'the 300 written cases are the ones on offer');
  assert.ok(!h.fetched.some(u => /paper2\.json/.test(u)), 'the monolithic bank is never fetched');
  assert.ok(!h.fetched.some(u => oldChunk.test(u)), 'no old machine-made chunk is fetched');
  const first = await bank.caseAt('1', kept[0]);
  const last = await bank.caseAt('1', kept[kept.length - 1]);
  assert.equal(first.scenario_id, 'P2_SET_3001', 'the first offered case is the first written one');
  assert.equal(last.scenario_id, 'P2_SET_3300', 'the last offered case is the last written one');
  assert.equal(p2.sections[p2.sections.length - 1].end, 3300);
  await bank.loadAll();
  assert.equal(bank.filter(() => true).length, 300, 'a search only sees the written cases');
  assert.ok(!h.fetched.some(u => oldChunk.test(u)), 'loading the whole bank for a search still skips the hidden chunks');
});
