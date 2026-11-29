import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const root = new URL('../', import.meta.url);
const progressSource = readFileSync(new URL('js/views/progress.js', root), 'utf8');

/* A wrong-bank entry carries `question`, which is in progress.js RECORD_FIELDS.
 * That is exactly why the old collectData() mistook it for a marked submission. */
const WRONG_ID = 'P1_U3_MCQ_001';
const WRONG_QUESTION = 'Which of these is a business stakeholder?';
const wrongOnly = {
  ecbiz_mcq_wrong: JSON.stringify({
    [WRONG_ID]: {
      id: WRONG_ID,
      question: WRONG_QUESTION,
      correctAnswer: 'Employees',
      correctDates: [],
      missedAt: 1700000000000,
    },
  }),
};

/* Keys the fix must leave alone: glossary progress, achievements, GIS points
 * and checklist ratings. */
const UNRELATED = {
  ecbiz_glossaryMastered: JSON.stringify(['term-1']),
  ecbiz_claimed_achievements: JSON.stringify({ first_submission: 1 }),
  'fresh:gis-points:v1': JSON.stringify({ balance: 12 }),
  ecbiz_subpoint_ratings_v2: JSON.stringify({ '1.1.1-pt-1': 'easy' }),
};

const REAL_ID = 'P1_U2_SET_01-a';
const REAL_QUESTION = 'Explain one advantage of delegation.';
const realSubmission = {
  ecbiz_submissions: JSON.stringify([{
    id: 'sub-1',
    questionId: REAL_ID,
    questionTitle: REAL_QUESTION,
    studentAnswer: 'Delegation frees the manager for strategic work.',
    result: {
      totalScore: 6,
      maxMarks: 8,
      percentage: 75,
      aoBreakdown: { ao2: { score: 6, max: 8 } },
    },
    timestamp: '2026-01-01T00:00:00.000Z',
  }]),
};

/* Load the real IIFE with a fake DOM/storage. The hook only references names
 * that already exist in the unfixed file, so the assertions (not the hook) are
 * what fail before the fix. */
function makeHarness(seed) {
  const store = new Map(Object.entries(seed));
  const definitions = {};
  const confirmCalls = [];
  const listeners = {};
  let renders = 0;

  const localStorage = {
    getItem: (key) => (store.has(key) ? store.get(key) : null),
    setItem: (key, value) => store.set(key, String(value)),
    removeItem: (key) => store.delete(key),
    key: (index) => Array.from(store.keys())[index] || null,
    get length() { return store.size; },
  };
  const EC = {
    esc: (value) => String(value == null ? '' : value),
    register: (name, definition) => { definitions[name] = definition; },
    store: {
      get(key, fallback) {
        const raw = localStorage.getItem('ecbiz_' + key);
        if (raw === null) return fallback;
        try { return JSON.parse(raw); } catch (err) { return raw; }
      },
      set(key, value) { localStorage.setItem('ecbiz_' + key, JSON.stringify(value)); },
      del(key) { localStorage.removeItem('ecbiz_' + key); },
    },
    load: () => Promise.resolve([]),
    render: () => { renders += 1; },
    points: () => 12,
  };
  const main = {
    innerHTML: '',
    /* Only expose buttons that are actually present in the rendered markup. */
    querySelector(selector) {
      const idToken = selector[0] === '#' ? 'id="' + selector.slice(1) + '"' : selector;
      if (!main.innerHTML.includes(idToken)) return null;
      return {
        style: {},
        isConnected: true,
        innerHTML: '',
        addEventListener(type, fn) { listeners[selector + ':' + type] = fn; },
      };
    },
    querySelectorAll: () => [],
  };
  const window = {
    EC, localStorage,
    confirm(message) { confirmCalls.push(message); return true; },
    location: { href: '' },
  };
  const document = { createElement: () => ({ style: {} }), body: { appendChild: () => {} } };

  const anchor = "  window.EC.register('progress', {";
  assert.ok(progressSource.includes(anchor), 'progress.js register hook moved');
  const hooked = progressSource.replace(anchor,
    '  window.__progressTest = { collectData: collectData, buildCsv: buildCsv };\n' + anchor);
  runInNewContext(hooked, {
    window, EC, document, localStorage, console,
    Object, Array, Promise, JSON, Date, Math, String, Number, RegExp, Error,
    isFinite, parseInt, parseFloat, setTimeout, clearTimeout,
  });

  return {
    main,
    definition: definitions.progress,
    api: window.__progressTest,
    store,
    listeners,
    confirmCalls,
    renders: () => renders,
  };
}

function questionsPracticed(html) {
  const match = /Questions Practiced<\/span>\s*<div class="[^"]*">([^<]*)<\/div>/.exec(html);
  assert.ok(match, 'Questions Practiced stat card was not rendered');
  return match[1].trim();
}

test('the wrong-question bank is not counted as Questions Practiced or exported as exam practice', () => {
  const h = makeHarness({ ...wrongOnly, ...UNRELATED });
  h.definition.render(h.main, {}, 'progress');

  assert.equal(questionsPracticed(h.main.innerHTML), '0',
    'a wrong-bank entry must not inflate the exam submission count');
  assert.ok(!h.main.innerHTML.includes(WRONG_QUESTION),
    'a wrong-bank question must not appear as a saved answer');
  assert.ok(h.main.innerHTML.includes('No essays or questions completed yet.'),
    'with only wrong-bank data there is no exam history to show');

  const data = h.api.collectData();
  assert.equal(data.records.length, 0, 'collectData must ignore the wrong bank');
  assert.equal(data.submissionKeys.length, 0, 'the wrong bank is not a submission key');

  const csv = h.api.buildCsv(data);
  assert.ok(!csv.includes(WRONG_QUESTION), 'CSV must not list the wrong bank as Exam practice');
});

test('Clear History removes the wrong-question bank with the same confirm dialog', () => {
  const h = makeHarness({ ...wrongOnly, ...UNRELATED });
  h.definition.render(h.main, {}, 'progress');

  assert.ok(h.main.innerHTML.includes('id="ec-progress-clear"'),
    'Clear History must be offered when wrong-bank data is the only data');
  const handler = h.listeners['#ec-progress-clear:click'];
  assert.equal(typeof handler, 'function', 'the Clear History button must be wired');

  handler();

  assert.equal(h.confirmCalls.length, 1, 'one shared confirmation dialog');
  assert.match(h.confirmCalls[0], /local submission history/);
  assert.equal(h.store.has('ecbiz_mcq_wrong'), false, 'the wrong key must be removed');
  assert.equal(h.renders(), 1, 'the view is refreshed after clearing');
  for (const key of Object.keys(UNRELATED)) {
    assert.equal(h.store.get(key), UNRELATED[key], `${key} must survive Clear History`);
  }
});

test('a real submission is still counted, exported and cleared', () => {
  const h = makeHarness({ ...realSubmission, ...wrongOnly, ...UNRELATED });
  h.definition.render(h.main, {}, 'progress');

  assert.equal(questionsPracticed(h.main.innerHTML), '1',
    'a genuine ecbiz_submissions entry must still count');
  const csv = h.api.buildCsv(h.api.collectData());
  assert.ok(csv.includes(REAL_QUESTION), 'the real submission must still be exported');
  assert.ok(!csv.includes(WRONG_QUESTION), 'the wrong bank must not be exported');

  h.listeners['#ec-progress-clear:click']();
  assert.equal(h.store.get('ecbiz_submissions'), '[]', 'real submissions are reset, not deleted');
  assert.equal(h.store.has('ecbiz_mcq_wrong'), false, 'wrong bank is cleared in the same action');
  for (const key of Object.keys(UNRELATED)) {
    assert.equal(h.store.get(key), UNRELATED[key], `${key} must survive Clear History`);
  }
});
