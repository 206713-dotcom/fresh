import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { paper2Bank } from './fixtures/paper2-bank.mjs';
import { runInNewContext } from 'node:vm';

const root = new URL('../', import.meta.url);
const read = (p) => readFileSync(new URL(p, root), 'utf8');

const mocksSource = read('js/views/mocks.js');
const paper1 = JSON.parse(read('data/paper1.json'));
const paper2 = paper2Bank();

const CONFIGS = ['paper1', 'paper2_full', 'paper1_full_exam', 'paper2_full_exam', 'paper2_short'];

/* Plain values so deep comparisons do not trip over the vm realm. */
const plain = (value) => JSON.parse(JSON.stringify(value));
const flush = async () => {
  for (let i = 0; i < 6; i += 1) await new Promise((resolve) => setImmediate(resolve));
};

/* Loads the real IIFE with a fake DOM and the real question banks. The `store`
 * Map is shared across harnesses, so a second harness is a page reload with the
 * same localStorage. A test-only hook exposes the view's own functions; it uses
 * only names that exist in the unfixed file, so the assertions (not the hook)
 * are what fail before the fix. */
function makeHarness(store, shared = { paper1, paper2 }) {
  const main = {
    innerHTML: '',
    querySelector: (selector) => (selector === '[data-ec-mocks-root]' ? {} : null),
    querySelectorAll: () => [],
    addEventListener: () => {},
    removeEventListener: () => {},
    contains: () => true,
    closest: () => null,
  };
  const localStorage = {
    getItem: (key) => (store.has(key) ? store.get(key) : null),
    setItem: (key, value) => store.set(key, String(value)),
    removeItem: (key) => store.delete(key),
    key: (index) => Array.from(store.keys())[index] || null,
    get length() { return store.size; },
  };
  const EC = {
    esc: (value) => String(value == null ? '' : value),
    register: () => {},
    store: {
      get(key, fallback) {
        const raw = localStorage.getItem('ecbiz_' + key);
        if (raw === null) return fallback;
        try { return JSON.parse(raw); } catch (err) { return raw; }
      },
      set(key, value) { localStorage.setItem('ecbiz_' + key, JSON.stringify(value)); },
      del(key) { localStorage.removeItem('ecbiz_' + key); },
    },
    load(name) {
      return Promise.resolve(name === 'paper1' ? shared.paper1 : shared.paper2);
    },
    navigate: () => {},
  };
  const document = {
    body: { classList: { toggle: () => {} } },
    head: { appendChild: () => {} },
    getElementById: () => null,
    createElement: () => ({ style: {} }),
    querySelectorAll: () => [],
  };
  const window = {
    EC, document, localStorage,
    parent: null,
    setInterval: () => 1,
    clearInterval: () => {},
    scrollTo: () => {},
    confirm: () => true,
    location: { origin: 'https://example.test' },
  };
  window.parent = window;

  const anchor = '  window.EC.register("mocks", definition);';
  assert.ok(mocksSource.includes(anchor), 'mocks.js register hook moved');
  const hook = `  window.__mocksTest = {
    definition: definition,
    render: definition.render,
    startExam: startExam,
    restoreExam: restoreExam,
    saveDraft: saveDraft,
    readDraft: readDraft,
    state: function () {
      return { exam: exam, answers: answers, currentIndex: currentIndex,
        caseTab: caseTab, showCaseStudy: showCaseStudy, timeLeft: timeLeft,
        deadline: deadline, stage: stage, draftNotice: draftNotice };
    }
  };
`;
  runInNewContext(mocksSource.replace(anchor, hook + anchor), {
    window, EC, document, localStorage, console,
    Object, Array, Promise, JSON, Date, Math, String, Number, RegExp, Error,
    isFinite, parseInt, parseFloat,
    setTimeout, clearTimeout, setImmediate,
  });
  return { main, api: window.__mocksTest, localStorage };
}

async function startAndType(id, store) {
  const harness = makeHarness(store);
  harness.api.render(harness.main, {}, 'mocks');
  harness.api.startExam(id);
  await flush();
  assert.equal(harness.api.state().stage, 'active', `${id} should start`);

  const state = harness.api.state();
  const questions = plain(state.exam.questions);
  const answers = {};
  questions.forEach((q) => q.parts.forEach((part) => {
    answers[part.id] = `Typed answer for ${part.id}`;
  }));
  Object.assign(state.answers, answers);
  harness.api.saveDraft();
  return { harness, questions, answers, draft: harness.api.readDraft() };
}

function expectedPicks(questions) {
  return questions.map((q) => {
    const cut = q.id.lastIndexOf('-');
    return [q.id.slice(0, cut), q.id.slice(cut + 1)];
  });
}

for (const id of CONFIGS) {
  test(`resuming ${id} restores the identical paper and answers`, async () => {
    const store = new Map();
    const first = await startAndType(id, store);
    const draft = first.draft;

    assert.ok(draft, `${id} should have a resumable draft`);
    assert.ok(draft.bt, 'draft must carry the bt snapshot used by the learn-site mocks page');
    assert.deepEqual(plain(draft.bt.picks), expectedPicks(first.questions),
      'bt.picks must list [scenario_id, part-or-number] in paper order');
    assert.ok(Array.isArray(draft.bt.secs) && draft.bt.secs.length > 0,
      'bt.secs must use the same array shape as learn/site/tools.js');

    // Reload: fresh module state, same localStorage, then click "Resume exam".
    const reloaded = makeHarness(store);
    reloaded.api.render(reloaded.main, {}, 'mocks');
    assert.ok(reloaded.api.state().draftNotice, 'the saved paper should be offered on the picker');
    reloaded.api.restoreExam();
    await flush();

    const restored = reloaded.api.state();
    assert.equal(restored.stage, 'active', `${id} should resume`);
    assert.deepEqual(plain(restored.exam.questions), first.questions,
      'every question object, id and order must be identical after a reload');
    assert.deepEqual(plain(restored.exam.questions.map((q) => q.id)),
      first.questions.map((q) => q.id));
    assert.deepEqual(plain(restored.answers), first.answers,
      'typed answers must survive on their original part ids');
    assert.equal(restored.currentIndex, 0);
    assert.equal(restored.caseTab, 'narrative');
    assert.equal(restored.showCaseStudy, true);
    assert.ok(restored.timeLeft > 0, 'the countdown must carry over');
  });
}

test('a draft written in the learn-site bt shape resumes in the workspace', async () => {
  const scenario = paper1.find((s) => s.questions.some((q) => q.part === 'a' && q.mark_value === 2));
  const question = scenario.questions.find((q) => q.part === 'a' && q.mark_value === 2);
  const partId = `${scenario.scenario_id}-${question.part}`;
  const store = new Map();
  store.set('ecbiz_finance_exam_draft', JSON.stringify({
    answers: { [partId]: 'written on the learn site' },
    deadline: Date.now() + 10 * 60 * 1000,
    timeLeft: 10 * 60,
    currentIndex: 0,
    caseTab: 'narrative',
    examId: 'paper1',
    showCaseStudy: true,
    savedAt: Date.now(),
    bt: { secs: [Number(/^P1_U([1-6])_/.exec(scenario.scenario_id)[1])], picks: [[scenario.scenario_id, question.part]] },
  }));

  const harness = makeHarness(store);
  harness.api.render(harness.main, {}, 'mocks');
  harness.api.restoreExam();
  await flush();

  const state = harness.api.state();
  assert.equal(state.stage, 'active');
  assert.deepEqual(plain(state.exam.questions.map((q) => q.id)), [partId]);
  assert.equal(state.answers[partId], 'written on the learn site');
});

test('an old draft without bt restores without throwing', async () => {
  const store = new Map();
  store.set('ecbiz_finance_exam_draft', JSON.stringify({
    answers: { 'P1_U1_SET_01-a': 'legacy answer' },
    deadline: Date.now() + 10 * 60 * 1000,
    timeLeft: 10 * 60,
    currentIndex: 0,
    caseTab: 'narrative',
    examId: 'paper1',
    showCaseStudy: true,
    savedAt: Date.now(),
  }));

  const harness = makeHarness(store);
  harness.api.render(harness.main, {}, 'mocks');
  harness.api.restoreExam();
  await flush();

  const state = harness.api.state();
  assert.equal(state.stage, 'active');
  assert.ok(state.exam.questions.length > 0, 'the legacy path still builds a paper');
});

test('a missing saved pick falls back to a fresh paper with a small notice', async () => {
  const scenario = paper1[0];
  const partId = `${scenario.scenario_id}-a`;
  const store = new Map();
  store.set('ecbiz_finance_exam_draft', JSON.stringify({
    answers: { [partId]: 'kept only if it still matches', 'NO_SUCH_CASE-b': 'lost answer' },
    deadline: Date.now() + 10 * 60 * 1000,
    timeLeft: 10 * 60,
    currentIndex: 0,
    caseTab: 'narrative',
    examId: 'paper1',
    showCaseStudy: true,
    savedAt: Date.now(),
    bt: { secs: [1], picks: [[scenario.scenario_id, 'a'], ['NO_SUCH_CASE', 'b']] },
  }));

  const harness = makeHarness(store);
  harness.api.render(harness.main, {}, 'mocks');
  harness.api.restoreExam();
  await flush();

  const state = harness.api.state();
  assert.equal(state.stage, 'active', 'restoration must not throw');
  assert.ok(harness.main.innerHTML.includes('data-ec-restore-notice'),
    'the fallback should show a small notice on the exam screen');
  const valid = new Set();
  state.exam.questions.forEach((q) => q.parts.forEach((p) => valid.add(p.id)));
  Object.keys(state.answers).forEach((key) => assert.ok(valid.has(key),
    `answer ${key} does not belong to the fresh paper`));
});
