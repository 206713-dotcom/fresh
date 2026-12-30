import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

/* Counter / navigation regression for the lazy Paper 2 bank.
 *
 * The real js/views/paper2.js IIFE is executed in a VM with a fake window,
 * EC and document. EC.load serves the real paper2-index.json and section
 * files from disk, exactly like fast-load.js resolves them on the site.
 * A test-only hook exposes the view's OWN helpers and handlers by name —
 * it asserts on what the unfixed view actually renders/does, not on the
 * hook. No source file is modified and no network is used.
 *
 * ASSUMED API (must stay in sync with any fix owner):
 *   - registration hook: `  EC.register('paper2', {` (the view registers a
 *     literal object; no `definition` variable to expose).
 *   - view internals: `renderAll`, `stepCase`, `selectCase`, `loadSection`,
 *     `globalIndexOf`, `sectionForGlobal`, `totalCases`, `sectionMeta`,
 *     and the module-local `state`.
 *   - counter contract: `renderAll()` writes a single text span between
 *     the `[data-act="prev-case"]` and `[data-act="next-case"]` buttons:
 *     either `Case <position> of <total>` or the shipped `<position> / <total>`
 *     (comma-grouped total). The full active set is the visible set the
 *     index offers: the 300 written cases, with places 1..3000 left out.
 *   - navigation contract: `stepCase(+1/-1)` advances/retreats one offered
 *     case without wrap at the ends, and crosses section boundaries by
 *     loading the next section before rendering the new index.
 */

const root = new URL('../', import.meta.url);
const read = (p) => readFileSync(new URL(p, root), 'utf8');

const source = read('js/views/paper2.js');
const indexJson = JSON.parse(read('data/paper2-index.json'));
const SIZE = indexJson.sectionSize;          // 55 cases per old chunk, from the index
const OFFERED = indexJson.total - indexJson.left_out.length; // 300 written cases
const FIRST_OFFERED = indexJson.left_out.length + 1;         // place 3001 (P2_SET_3001)
const FIRST_SECTION = indexJson.sections.find(s => s.start === FIRST_OFFERED);
const NEXT_SECTION = indexJson.sections.find(s => s.n === FIRST_SECTION.n + 1);
const section1 = JSON.parse(read('data/paper2.sections/paper2-section-1.json'));

/* Every chunk is real data from disk. Loading them all keeps the harness
 * honest: a wrapping Prev must visibly land on the last offered case, not
 * silently fail to load an unknown chunk. */
const sectionCache = {};
for (let n = 1; n <= indexJson.sections.length; n += 1) {
  sectionCache[n] = JSON.parse(read(`data/paper2.sections/paper2-section-${n}.json`));
}
const plain = (value) => JSON.parse(JSON.stringify(value));
const flush = async () => {
  for (let i = 0; i < 8; i += 1) await new Promise((resolve) => setImmediate(resolve));
};

/* ----------------------------- tiny fake DOM ----------------------------- */
/* The view only needs innerHTML plus querySelector on a few fixed selectors;
 * the counter is read from the rendered HTML so the assertion sees exactly
 * what the browser would show. */
function makeMain() {
  const main = {
    _html: '',
    listeners: {},
    get innerHTML() { return this._html; },
    set innerHTML(html) { this._html = String(html == null ? '' : html); },
    querySelector(selector) {
      if (selector === '[data-p2-section-status]' || selector === '[data-p2-inline-status]') {
        return { hidden: false, textContent: '' };
      }
      if (selector === '#p2-picker-list' || selector === '#p2-picker-count') {
        return { innerHTML: '', textContent: '' };
      }
      if (selector === '[data-ai-engine-host]') return { innerHTML: '' };
      if (selector === '#p2-timer-val') return { textContent: '0:00' };
      return null;
    },
    querySelectorAll() { return []; },
    addEventListener(type, fn) { (this.listeners[type] ||= []).push(fn); },
    removeEventListener() {},
    contains() { return true; },
    closest() { return null; },
    setAttribute() {},
    getAttribute() { return null; },
  };
  /* Dispatch through the same delegated handler the view binds on the real
   * element: target = button, main = this (the loop stops at main). */
  main.clickAction = function (act) {
    const target = { getAttribute: (key) => (key === 'data-act' ? act : null) };
    (this.listeners.click || []).forEach((fn) => fn({ target }));
  };
  return main;
}

function makeHarness() {
  const requested = [];
  const fetched = [];
  const main = makeMain();
  const store = new Map();
  const localStorage = {
    getItem: (key) => (store.has(key) ? store.get(key) : null),
    setItem: (key, value) => store.set(key, String(value)),
    removeItem: (key) => store.delete(key),
    key: (i) => Array.from(store.keys())[i] || null,
    get length() { return store.size; },
  };
  const EC = {
    esc: (value) => String(value == null ? '' : value),
    register(name, definition) { if (name === 'paper2') this.definition = definition; },
    store: {
      get(key, fallback) {
        const raw = localStorage.getItem('ecbiz_' + key);
        if (raw === null) return fallback;
        try { return JSON.parse(raw); } catch (err) { return raw; }
      },
      set(key, value) { localStorage.setItem('ecbiz_' + key, JSON.stringify(value)); },
      del(key) { localStorage.removeItem('ecbiz_' + key); },
    },
    /* Mirrors fast-load.js: loadName -> the plain section file on disk. */
    load(name) {
      requested.push(name);
      if (name === 'paper2-index') return Promise.resolve(indexJson);
      if (name === 'paper2') return Promise.resolve([]);
      const m = /^paper2\.sections\/paper2-section-(\d+)$/.exec(name);
      if (m && sectionCache[Number(m[1])]) return Promise.resolve(sectionCache[Number(m[1])]);
      return Promise.reject(new Error('Unexpected load: ' + name));
    },
    navigate() {},
  };
  const document = {
    body: { style: {}, classList: { toggle() {} } },
    head: { appendChild() {} },
    getElementById() { return null; },
    createElement() { return { style: {}, setAttribute() {}, getContext() { return null; } }; },
    addEventListener() {},
    removeEventListener() {},
    querySelectorAll() { return []; },
  };
  const window = {
    EC, document, localStorage,
    location: { origin: 'https://example.test', protocol: 'https:', pathname: '/practice/p2' },
    parent: null,
    setInterval: () => 1,
    clearInterval() {},
    setTimeout: () => 1,
    clearTimeout() {},
    scrollTo() {},
    confirm: () => true,
    history: { replaceState() {} },
  };
  window.parent = window;

  /* Same hook technique as tests/mock-resume.test.mjs: inject a test-only
   * object just before the real register call, changing no view logic. The
   * view registers a literal object (no `definition` variable), so the hook
   * exposes the in-scope internals directly and the fake EC.register below
   * captures the definition it receives. */
  const anchor = "  EC.register('paper2', {";
  assert.ok(source.includes(anchor), 'paper2.js register hook moved — update the test hook');
  const hook = `  window.__p2Test = {
    renderAll: renderAll,
    stepCase: stepCase,
    selectCase: selectCase,
    loadSection: loadSection,
    globalIndexOf: globalIndexOf,
    sectionForGlobal: sectionForGlobal,
    totalCases: totalCases,
    sectionMeta: sectionMeta,
    maybePrefetch: maybePrefetch,
    state: function () {
      return { data: state.data, index: state.index, section: state.section,
        sections: state.sections, totalCases: state.totalCases,
        sectionCache: state.sectionCache, qidx: state.qidx, ready: state.ready,
        filterUnit: state.filterUnit };
    }
  };
`;
  runInNewContext(source.replace(anchor, hook + anchor), {
    window, EC, document, localStorage, console,
    history: window.history, location: window.location,
    Object, Array, Promise, JSON, Date, Math, String, Number, RegExp, Error,
    isFinite, parseInt, parseFloat,
    /* The 30 s watchdog must not fire during a deterministic test. */
    setTimeout: () => 1, clearTimeout() {},
    setInterval: () => 1, clearInterval() {},
    setImmediate,
    fetch: (url) => { fetched.push(String(url)); return Promise.reject(new Error('unexpected fetch: ' + url)); },
  });
  return { main, api: window.__p2Test, definition: EC.definition, requested, fetched, window, document };
}

/* Reads the counter span between the Prev / Next buttons from rendered HTML. */
function readCounter(main) {
  const html = main.innerHTML;
  assert.ok(html.includes('data-act="prev-case"') && html.includes('data-act="next-case"'),
    'expected the case navigation toolbar in the rendered view');
  const m = /data-act="prev-case"[\s\S]*?<\/button>\s*(?:<[^>]+>\s*)*Case\s+([\d,]+)\s+of\s+([\d,]+)/.exec(html);
  const fallback = /data-act="prev-case"[\s\S]*?<\/button>\s*(?:<[^>]+>\s*)*([\d,]+)\s*\/\s*([\d,]+)/.exec(html);
  const hit = m || fallback;
  assert.ok(hit, 'no "Case N of M" (or "N / M") counter found between Prev and Next: ' +
    html.slice(0, 600));
  return {
    position: Number(hit[1].replace(/,/g, '')),
    total: Number(hit[2].replace(/,/g, '')),
    text: hit[0].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim(),
  };
}

async function startHarness() {
  const harness = makeHarness();
  const done = harness.definition.render(harness.main, null);
  await done;
  await flush();
  const state = harness.api.state();
  assert.equal(state.ready, true, 'the view should finish booting');
  return harness;
}

function currentScenarioId(harness) {
  const state = harness.api.state();
  const sc = state.data[state.index];
  return sc && sc.scenario_id;
}

/* Drive the real p2-unit <select> handler so filterUnit is set the same way
 * the browser sets it, then let the section load settle. */
async function chooseSection(harness, n) {
  const select = {
    getAttribute: (key) => (key === 'id' ? 'p2-unit' : null),
    value: 'section-' + n
  };
  (harness.main.listeners.change || []).forEach((fn) => fn({ target: select }));
  await flush();
  assert.equal(harness.api.state().filterUnit, 'section-' + n);
}

test('counter total reflects the visible set (300 written cases, not 3,300)', async () => {
  const harness = await startHarness();
  const state = harness.api.state();

  assert.equal(state.totalCases, OFFERED, 'the active set is the 300 cases the index offers (left_out hides the old 3,000)');
  assert.equal(OFFERED, 300, 'the visible set is exactly the 300 written cases');
  assert.equal(indexJson.sections.length, 61, 'the index describes 61 chunks: 55 old ones and 6 of written cases');
  assert.equal(section1.length, SIZE, `chunk 1 on disk holds ${SIZE} cases`);

  const counter = readCounter(harness.main);
  assert.equal(counter.position, 1, 'first offered case should show position 1');
  assert.equal(counter.total, 300,
    `counter must say "1 / 300" (300), not "1 / 3,300" — the old cases are left out`);
  assert.equal(currentScenarioId(harness), 'P2_SET_3001', 'the first offered case is the first written one');
  assert.ok(!/3,300/.test(counter.text), 'the hidden old cases never appear in the counter');
  assert.ok(!new RegExp(`Case\\s+\\d+\\s+of\\s+${SIZE}\\b`).test(harness.main.innerHTML),
    'the toolbar must not label the active set as one old chunk');
});

test('Next from the first case moves to case 2 of the SAME set, not case 1 again', async () => {
  const harness = await startHarness();
  const firstId = currentScenarioId(harness);
  assert.equal(firstId, 'P2_SET_3001');

  harness.main.clickAction('next-case');
  await flush();

  const counter = readCounter(harness.main);
  assert.equal(counter.position, 2, 'Next must advance the displayed case position from 1 to 2');
  assert.equal(counter.total, 300, 'the active set must stay the visible 300 after Next');
  assert.equal(currentScenarioId(harness), 'P2_SET_3002', 'the second written case should load');
  assert.equal(harness.api.state().section, FIRST_SECTION.n, 'still inside the first written chunk');
  assert.notEqual(currentScenarioId(harness), firstId, 'Next must not leave the case at case 1');
});

test('Prev on the first case is disabled at the boundary (no wrap to the last case)', async () => {
  const harness = await startHarness();
  const firstId = currentScenarioId(harness);
  const before = readCounter(harness.main);
  assert.equal(before.position, 1);

  harness.main.clickAction('prev-case');
  await flush();

  const after = readCounter(harness.main);
  assert.equal(after.position, before.position, 'Prev from case 1 must not change the index');
  assert.equal(currentScenarioId(harness), firstId, 'Prev from case 1 must not wrap to the last offered case');
  assert.equal(harness.api.state().index, 0, 'the local section index must stay at 0');
});

test('crossing a section boundary loads the next section and continues with the correct index (no flash)', async () => {
  const harness = await startHarness();

  /* Jump to the last case of the first written chunk using the view's own handler. */
  const lastG = FIRST_SECTION.end - 1;
  harness.api.selectCase(lastG);
  await flush();
  assert.equal(currentScenarioId(harness), `P2_SET_${FIRST_SECTION.end}`);
  assert.equal(harness.api.state().index, FIRST_SECTION.count - 1);
  assert.equal(readCounter(harness.main).position, FIRST_SECTION.count);

  /* Next crosses the boundary into the next written chunk. */
  harness.main.clickAction('next-case');
  await flush();

  const state = harness.api.state();
  assert.equal(state.section, NEXT_SECTION.n, 'the view should now be in the next written chunk');
  assert.equal(state.index, 0, 'local index restarts at 0 inside the new chunk');
  assert.equal(currentScenarioId(harness), `P2_SET_${NEXT_SECTION.start}`, 'the next global case is the next written one');
  assert.ok(state.sectionCache[NEXT_SECTION.n], 'the next chunk must be fetched and cached before the render');
  assert.ok(harness.requested.includes(`paper2.sections/paper2-section-${NEXT_SECTION.n}`),
    'the next chunk load must be requested through EC.load');

  const counter = readCounter(harness.main);
  assert.equal(counter.position, FIRST_SECTION.count + 1, 'the counter must show the visible position');
  assert.equal(counter.total, 300, 'the counter must still show the visible 300');
  assert.ok(!new RegExp(`Case\\s+1\\s+of\\s+${FIRST_SECTION.count}\\b`).test(counter.text),
    'crossing a boundary must not reset the displayed case to "Case 1 of count"');
  assert.ok(!/data-p2-section-status[^>]*hidden=false/.test(harness.main.innerHTML),
    'the chunk-loading status must be cleared once the new case renders (no flash)');

  /* Prev back across the boundary returns to the last case of the first chunk. */
  harness.main.clickAction('prev-case');
  await flush();
  assert.equal(currentScenarioId(harness), `P2_SET_${FIRST_SECTION.end}`);
  assert.equal(harness.api.state().section, FIRST_SECTION.n);
  assert.equal(readCounter(harness.main).position, FIRST_SECTION.count);

  /* Sanity check the data/index shape assumed by the assertions above. */
  assert.equal(plain(state.sectionCache[NEXT_SECTION.n][0].scenario_id), `P2_SET_${NEXT_SECTION.start}`);
});

test('unit filter counter shows the position inside the ACTIVE chunk with a clear label', async () => {
  const harness = await startHarness();
  const n = NEXT_SECTION.n;
  await chooseSection(harness, n);

  assert.equal(harness.api.state().section, n, 'the filtered view opens the chosen written chunk');
  assert.equal(currentScenarioId(harness), `P2_SET_${NEXT_SECTION.start}`);

  const first = readCounter(harness.main);
  assert.equal(first.position, 1, 'position is measured inside the active chunk');
  assert.equal(first.total, NEXT_SECTION.count, `denominator is the active ${NEXT_SECTION.count}-case chunk`);
  assert.match(first.text, new RegExp(`Case 1 of ${NEXT_SECTION.count}`), 'counter reads "Case N of M" for a filtered set');
  assert.match(harness.main.innerHTML, new RegExp(`Case 1 of ${NEXT_SECTION.count} · Section ${n}`),
    'the counter must name the active chunk so the denominator is unambiguous');
  assert.ok(!/\b1\s*\/\s*300\b/.test(harness.main.innerHTML),
    'the full-set counter must not leak into a chunk-filtered view');

  /* The 37th case of the active written chunk. */
  harness.api.selectCase(NEXT_SECTION.start - 1 + 36);
  await flush();
  const mid = readCounter(harness.main);
  assert.equal(mid.position, 37, 'numerator advances within the same active set');
  assert.equal(mid.total, NEXT_SECTION.count, 'denominator stays the active chunk');
  assert.match(harness.main.innerHTML, new RegExp(`Case 37 of ${NEXT_SECTION.count} · Section ${n}`));
});

test('filtered navigation stops at both ends of the active set (no wrap)', async () => {
  const harness = await startHarness();
  const n = NEXT_SECTION.n;
  await chooseSection(harness, n);

  /* Prev on case 1 of the filtered set: no-op, not a wrap to the last case. */
  harness.main.clickAction('prev-case');
  await flush();
  assert.equal(harness.api.state().index, 0);
  assert.equal(currentScenarioId(harness), `P2_SET_${NEXT_SECTION.start}`);
  assert.equal(readCounter(harness.main).position, 1);

  /* Next on the last case of the filtered set: stay put, do not load the next chunk. */
  harness.api.selectCase(NEXT_SECTION.end - 1);
  await flush();
  assert.equal(currentScenarioId(harness), `P2_SET_${NEXT_SECTION.end}`, `last case of chunk ${n}`);
  assert.equal(readCounter(harness.main).position, NEXT_SECTION.count);

  harness.main.clickAction('next-case');
  await flush();
  assert.equal(harness.api.state().section, n, 'must not cross into the next chunk');
  assert.equal(currentScenarioId(harness), `P2_SET_${NEXT_SECTION.end}`);
  assert.equal(readCounter(harness.main).position, NEXT_SECTION.count);
  assert.ok(!harness.requested.includes(`paper2.sections/paper2-section-${n + 1}`),
    'a filtered set ends at its chunk boundary');
});

test('prefetches the next chunk within 10 cases of the current chunk end', async () => {
  const harness = await startHarness();
  /* The slot 10 cases before the end of the first written chunk is inside
     the prefetch window. */
  harness.api.selectCase(FIRST_SECTION.end - 10);
  await flush();
  assert.equal(harness.api.state().section, FIRST_SECTION.n);
  assert.ok(!harness.requested.includes(`paper2.sections/paper2-section-${NEXT_SECTION.n}`),
    'nothing is warmed before the prefetch is triggered');
  harness.api.maybePrefetch();
  await flush();
  assert.ok(harness.requested.includes(`paper2.sections/paper2-section-${NEXT_SECTION.n}`),
    'the next chunk must be requested silently through EC.load');
  assert.ok(harness.api.state().sectionCache[NEXT_SECTION.n],
    'the prefetched chunk must be cached for an instant boundary crossing');
  assert.ok(!/data-p2-section-status[^>]*hidden=false/.test(harness.main.innerHTML),
    'prefetch must not change the UI');
});

test('P2_SET_3001 stays reachable at its own set number and no hidden old chunk is fetched', async () => {
  const harness = makeHarness();
  const done = harness.definition.render(harness.main, new URLSearchParams('case=3001'));
  await done;
  await flush();
  assert.equal(currentScenarioId(harness), 'P2_SET_3001', 'opening set 3001 still returns P2_SET_3001');
  assert.equal(harness.api.state().section, FIRST_SECTION.n, 'it opens the first written chunk');
  assert.equal(harness.api.globalIndexOf({ scenario_id: 'P2_SET_3001' }), 3000, 'numbering is unchanged (place 3001)');
  assert.equal(readCounter(harness.main).total, 300, 'the visible count is 300');
  assert.ok(!harness.requested.some(n => /paper2-section-(?:[1-9]|[1-4]\d|5[0-5])$/.test(n)),
    'no hidden old chunk is requested');
});

test('never fetches the monolithic paper2.json', async () => {
  const harness = await startHarness();
  assert.ok(!harness.fetched.some(u => /paper2\.json/.test(u)), 'no runtime fetch of paper2.json');
  assert.ok(!/fetch\(\s*['"][^'"]*paper2\.json/.test(source), 'source has no paper2.json fetch');
  assert.ok(!/EC\.load\(\s*['"]paper2['"]\s*\)/.test(source), 'source has no EC.load("paper2") fallback');
});
