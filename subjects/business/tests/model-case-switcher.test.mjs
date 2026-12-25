import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const modelsSrc = fs.readFileSync(path.join(here, '../learn/site/models.js'), 'utf8');
const pricingSrc = fs.readFileSync(path.join(here, '../learn/site/views/model-pricingStrategies.js'), 'utf8');

function loadModels() {
  const sandbox = {
    window: { matchMedia: () => ({ matches: true }) },
    document: { documentElement: { classList: { contains: () => false } }, getElementById: () => ({}) },
    console, setTimeout, clearTimeout, requestAnimationFrame: () => 0, cancelAnimationFrame: () => {},
  };
  vm.createContext(sandbox);
  vm.runInContext(modelsSrc, sandbox);
  return sandbox.window.Models;
}

/* Minimal element stub for exercising CASE_TOOLS.wireAnswer without a browser. */
function fakeEl(extra = {}) {
  const listeners = {};
  return Object.assign({
    value: '', textContent: '', innerHTML: '', hidden: false, disabled: false, isConnected: true,
    addEventListener(type, fn) { (listeners[type] ||= []).push(fn); },
    async fire(type) { for (const fn of listeners[type] || []) await fn({ preventDefault() {} }); },
  }, extra);
}

function fakeAnswerBox() {
  const map = {
    '[data-mc-input]': fakeEl(),
    '[data-mc-submit]': fakeEl(),
    '[data-mc-feedback]': fakeEl({ hidden: true }),
    '[data-mc-model]': fakeEl({ hidden: true }),
    '[data-mc-model-text]': fakeEl(),
  };
  const box = fakeEl({
    querySelector: sel => map[sel] || null,
    map,
  });
  const root = fakeEl({ querySelector: () => box });
  box.parentElement = root;
  return box;
}

const tick = () => new Promise(r => setTimeout(r, 5));

test('case switcher is shared on window.Models.cases and covers the three requested models only', () => {
  const Models = loadModels();
  assert.ok(Models.cases, 'Models.cases exported');
  for (const fn of ['topHTML', 'answerHTML', 'wireCaseBar', 'wireAnswer', 'syncCaseBar', 'setQuestion', 'resetAnswer']) {
    assert.equal(typeof Models.cases[fn], 'function', fn);
  }
  assert.match(modelsSrc, /M\.breakEven = function \(root\)/);
  assert.match(modelsSrc, /M\.cashFlow = function \(root\)/);
  assert.match(pricingSrc, /Models\.register\('pricingStrategies'/);
  for (const src of [modelsSrc, pricingSrc]) {
    assert.match(src, /label: 'Local bakery'/);
    assert.match(src, /label: 'Global electronics manufacturer'/);
    assert.match(src, /Hearth & Grain Bakery/);
    assert.match(src, /VoltCore Electronics/);
  }
  const top = Models.cases.topHTML({ bakery: { label: 'Local bakery' }, electronics: { label: 'Global electronics manufacturer' } }, 'bakery');
  assert.match(top, /data-mc-case="bakery"/);
  assert.match(top, /data-mc-case="electronics"/);
  assert.match(top, /All figures illustrative/);
  assert.equal(Models.cases.answerHTML().match(/class="mc-a-label">([^<]+)</)[1], 'Why is the answer different for this business?');
});

test('three models keep distinct starting figures per case', () => {
  const be = modelsSrc.split('M.breakEven = function (root) {')[1].split('M.scale =')[0];
  const cf = modelsSrc.split('M.cashFlow = function (root) {')[1].split('M.income =')[0];
  assert.match(be, /bakery:[\s\S]*?state: \{ price: 20, vc: 8, fc: 6000, q: 800 \}/);
  assert.match(be, /electronics:[\s\S]*?state: \{ price: 240, vc: 95, fc: 1200000, q: 12000 \}/);
  assert.match(cf, /open: 2000, sales: 6000/);
  assert.match(cf, /open: 500000, sales: 1200000/);
  assert.match(pricingSrc, /price: 15, cost: 10/);
  assert.match(pricingSrc, /price: 142\.5, cost: 95/);
});

test('answer box falls back to model answer and rubric without blocking when local AI is not ready', async () => {
  const Models = loadModels();
  let aiCalled = false;
  const EC = { ai: { isReady: () => false, getMode: () => 'local' }, autoMark: () => { aiCalled = true; } };
  const box = fakeAnswerBox();
  box.map['[data-mc-input]'].value = 'Because fixed costs are larger for a factory.';
  Models.cases.wireAnswer(box, () => ({ questionText: 'Q?', modelAnswer: 'Model for VoltCore Electronics', rubric: ['Point one', 'Point two'], caseStem: 'Stem', keywords: ['factory'] }));

  await box.map['[data-mc-submit]'].fire('click');
  await tick();
  assert.equal(aiCalled, false, 'autoMark is not called when local AI is not ready');
  assert.equal(box.map['[data-mc-model]'].hidden, false, 'model answer revealed');
  assert.match(box.map['[data-mc-model-text]'].textContent, /VoltCore Electronics/);
  assert.match(box.map['[data-mc-feedback]'].innerHTML, /Local AI is not ready/);
  assert.match(box.map['[data-mc-feedback]'].innerHTML, /Point one/);
  assert.equal(box.map['[data-mc-submit]'].disabled, false, 'submit button not blocked');
});

test('answer box marks with local AI against the short rubric and shows model answer after submit', async () => {
  const Models = loadModels();
  let payloadSeen = null;
  const EC = {
    ai: { isReady: () => true, getMode: () => 'local' },
    autoMark: p => { payloadSeen = p; return Promise.resolve({ isAiEvaluated: true, totalScore: 4, maxMarks: 4, examinerNotes: 'Applied well.', aoBreakdown: { ao2: { score: 2, max: 2 } } }); },
  };
  const box = fakeAnswerBox();
  box.map['[data-mc-input]'].value = 'Hearth & Grain has smaller fixed costs of £6,000.';
  Models.cases.wireAnswer(box, () => ({ questionText: 'Q?', modelAnswer: 'Model for Hearth & Grain', rubric: ['Link fixed costs', 'Use a figure'], caseStem: 'Stem', keywords: ['bakery'] }));
  // Simulate the shared loader resolving to our EC.
  const origEC = globalThis.window;
  const winObj = { EC, BizPractice: { load: () => Promise.resolve(EC) } };
  box._win = winObj;

  // wireAnswer reads window from its closure realm; run a fresh sandbox for the submit path.
  const sandbox = {
    window: Object.assign(winObj, { matchMedia: () => ({ matches: true }) }),
    document: { getElementById: () => ({}), documentElement: { classList: { contains: () => false } } },
    console, setTimeout, clearTimeout, Promise, Event,
  };
  vm.createContext(sandbox);
  vm.runInContext(modelsSrc, sandbox);
  const box2 = fakeAnswerBox();
  box2.map['[data-mc-input]'].value = box.map['[data-mc-input]'].value;
  sandbox.window.Models.cases.wireAnswer(box2, () => ({ questionText: 'Q?', modelAnswer: 'Model for Hearth & Grain', rubric: ['Link fixed costs', 'Use a figure'], caseStem: 'Stem', keywords: ['bakery'] }));
  await box2.map['[data-mc-submit]'].fire('click');
  await tick();
  assert.ok(payloadSeen, 'autoMark called');
  assert.match(payloadSeen.questionText, /Short rubric: Link fixed costs/);
  assert.deepEqual(payloadSeen.markScheme.points, ['Link fixed costs', 'Use a figure']);
  assert.match(box2.map['[data-mc-feedback]'].innerHTML, /Marked by the local AI: 4 \/ 4/);
  assert.equal(box2.map['[data-mc-model]'].hidden, false);
  assert.equal(box2.map['[data-mc-submit]'].disabled, false);
  void origEC;
});
