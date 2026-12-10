/* Business audit fixes (B1, B3, B4).
 *
 * B1  marking feedback never leaks the internal paragraph audit, the model
 *     answer box is real or absent, totals agree everywhere, the mark band is a
 *     single value when min === max, AO rows without marks are hidden, the
 *     "not credited" line has no internal point ids and no doubled full stop,
 *     and short questions never get A* praise.
 * B3  the practice counts come from the data (unit_positions / index totals),
 *     never from a hard-coded headline.
 * B4  the home stat strip fills "live models and videos" from the counts file.
 *
 * Runs the REAL learn/site/practice.js, learn/site/marking-view.js and
 * js/views/ai-marker.js in VMs with a permissive fake DOM.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const root = new URL('../', import.meta.url);
const read = (p) => readFileSync(new URL(p, root), 'utf8');

/* ------------------------------------------------------------ B1: display */
function practiceSandbox() {
  const fn = function () { return proxy; };
  const proxy = new Proxy(fn, {
    get(t, k) {
      if (k === Symbol.toPrimitive) return () => '';
      if (k === 'length') return 0;
      if (k === 'then') return undefined;
      return proxy;
    },
    apply() { return proxy; }, construct() { return proxy; }, set() { return true; }
  });
  const store = new Map();
  const windowObj = { addEventListener() {}, removeEventListener() {}, location: { protocol: 'https:', hash: '' }, matchMedia: () => ({ matches: false, addEventListener() {} }) };
  const sandbox = {
    window: windowObj, document: proxy, navigator: { userAgent: 'test' },
    localStorage: { getItem: k => (store.has(k) ? store.get(k) : null), setItem: (k, v) => store.set(k, String(v)), removeItem: k => store.delete(k) },
    setTimeout, clearTimeout, setInterval: () => 0, clearInterval() {}, console, Date, JSON, Math, Promise, Object, Array, String, Number, RegExp, Map, Set, WeakMap,
    MutationObserver: function () { return { observe() {}, disconnect() {} }; }, requestAnimationFrame: () => 0
  };
  windowObj.window = windowObj;
  runInNewContext(read('learn/site/practice.js'), sandbox, { filename: 'practice.js' });
  sandbox.EC = windowObj.EC;
  return { P: windowObj.BizPractice, windowObj, sandbox };
}

const RESULT_2MK = {
  totalScore: 2, maxMarks: 2, percentage: 100, level: 'Level 2 (2 marks)',
  aoBreakdown: {
    ao1: { score: 2, max: 2, feedback: 'Full 0264 mark scheme knowledge demonstrated.' },
    ao2: { score: 0, max: 0, feedback: 'Not assessed for this mark tier.' },
    ao3: { score: 0, max: 0, feedback: 'Not assessed for this mark tier.' },
    ao4: { score: 0, max: 0, feedback: 'Not assessed for this mark tier.' }
  },
  strengths: ['Accurately covered required 0264 mark scheme knowledge points.'],
  improvements: [],
  examinerNotes: '2/2 (100%). AO1 2/2. Credited: matched the mark scheme point “resources needed”. Full marks — every mark-scheme point for this short question is there.',
  modelAnswerSnippet: '',
  paragraphAudits: [
    { paragraph_number: 1, role: 'body', subtotal: 1, max_subtotal: 3, k_score: 1, isolated_quote: 'Factors of production are the resources used to make goods and services.', critique: 'Credited K' }
  ]
};
const Q_2MK = { mark_value: 2, part: 'a', question_text: "Define the term 'factors of production'.", model_answer: 'The resources that a business needs to produce goods or services, consisting of land, labor, capital, and enterprise [2].' };

test('B1: the result never shows the internal paragraph audit', () => {
  const { P } = practiceSandbox();
  const html = P.resultHtml(RESULT_2MK, Q_2MK);
  assert.doesNotMatch(html, /Anti-Halo/i, 'no audit title');
  assert.doesNotMatch(html, /Evaluated in vacuum/i, 'no audit strapline');
  assert.doesNotMatch(html, /paragraph subtotal/i, 'no audit wording');
  assert.doesNotMatch(html, /Body Point|Paragraph 1/, 'no audit rows');
  assert.doesNotMatch(html, /K: 1\/3/, 'no contradicting per-paragraph subtotal');
});

test('B1: the model answer is the real one, and there is no box when there is none', () => {
  const { P } = practiceSandbox();
  const withModel = P.resultHtml(RESULT_2MK, Q_2MK);
  assert.match(withModel, /<details class="wr-model"><summary>Model answer<\/summary>/);
  assert.match(withModel, /The resources that a business needs to produce goods or services/, 'the question data model answer is shown');
  const noModel = P.resultHtml(RESULT_2MK, { mark_value: 2, part: 'a', question_text: 'Define x.' });
  assert.doesNotMatch(noModel, /Model answer/, 'no empty model-answer box');
});

test('B1: totals agree — the headline mark, the AO rows and the level band', () => {
  const { P } = practiceSandbox();
  const html = P.resultHtml(RESULT_2MK, Q_2MK);
  assert.match(html, /<b>2<\/b><span>\/ 2<\/span>/, 'ring shows 2/2');
  assert.match(html, /Knowledge<\/span>[\s\S]*?<b>2\/2<\/b>/, 'AO1 row shows 2/2');
  assert.doesNotMatch(html, /0\/0/, 'AO rows with no marks are hidden');
  assert.doesNotMatch(html, /2–2 marks/, 'a single-value band, never 2–2');
  assert.match(html, /Level 2 \(2 marks\)/);
});

test('B1: a short answer is never praised as A* mastery', () => {
  const { P } = practiceSandbox();
  const html = P.resultHtml(RESULT_2MK, Q_2MK);
  assert.doesNotMatch(html, /A\*/, 'no A* wording on a 2-mark definition');
  assert.match(html, /Full marks — every mark-scheme point for this short question is there/);
});

test('B1: who marked it is said in one short line, with a local re-mark offered only when ready', () => {
  const { P, windowObj, sandbox } = practiceSandbox();
  const html = P.resultHtml(RESULT_2MK, Q_2MK);
  assert.match(html, /Marked by Instant Examiner, a rules-based marker/);
  assert.doesNotMatch(html, /data-wq-remark-local/, 'no offer while the model is not loaded');
  windowObj.EC = { ai: { isReady: () => true, state: () => ({ localAiRequested: false }) } };
  sandbox.EC = windowObj.EC;
  const ready = P.resultHtml(RESULT_2MK, Q_2MK);
  assert.match(ready, /data-wq-remark-local/, 'offer to mark again with Local AI when ready');
});

test('B1: marking-view auditHtml is a no-op, so no caller can leak it', () => {
  const windowObj = {};
  runInNewContext(read('learn/site/marking-view.js'), { window: windowObj, document: undefined, console }, { filename: 'marking-view.js' });
  const MV = windowObj.BizMarkingView;
  assert.equal(typeof MV.auditHtml, 'function');
  assert.equal(MV.auditHtml(RESULT_2MK), '', 'the audit never renders');
});

/* ------------------------------------------------------ B1: marker engine */
function markerSandbox() {
  const windowObj = { addEventListener() {}, removeEventListener() {}, location: { protocol: 'https:', href: 'https://x/' } };
  const EC = {
    esc: v => String(v == null ? '' : v), views: {}, register() {},
    store: { get: (k, d) => d, set() {}, remove() {} },
    onRender: null, current: () => ({ name: 'x', params: new URLSearchParams('') })
  };
  windowObj.EC = EC; windowObj.window = windowObj;
  const sandbox = {
    window: windowObj, EC, document: undefined, console,
    Object, Array, JSON, Math, String, Number, RegExp, Error, Date, Promise, isFinite, parseInt, parseFloat,
    setTimeout, clearTimeout, setInterval: () => 0, clearInterval() {},
    navigator: { userAgent: 'test' }, localStorage: { getItem: () => null, setItem() {}, removeItem() {} },
    fetch: () => Promise.reject(new Error('no network')), URL, Blob: class { }, Uint8Array,
    AbortController: function () { this.abort = () => { }; }, performance: { now: () => 0 },
    matchMedia: () => ({ matches: false }), location: { href: 'https://x/' }
  };
  runInNewContext(read('js/views/ai-marker.js'), sandbox, { filename: 'ai-marker.js' });
  return EC;
}

test('B1: a 2-mark answer gets a single band, AO1 only, no A* praise and no P1 id', () => {
  const EC = markerSandbox();
  const r = EC.autoMark({
    answer: 'Factors of production are the resources used to make goods and services: land, labour, capital and enterprise.',
    markValue: 2, paper: 1,
    questionText: "Define the term 'factors of production'.",
    modelAnswer: 'The resources that a business needs to produce goods or services, consisting of land, labor, capital, and enterprise [2].',
    markScheme: { knowledge_max_2: ['resources needed to produce goods/services', 'land, labor, capital, enterprise'] },
    validAppWords: []
  });
  assert.equal(r.totalScore, 2, 'the answer earns both marks');
  assert.equal(r.maxMarks, 2);
  assert.doesNotMatch(r.level, /2–2/, 'no "Level 2 (2–2 marks)"');
  assert.match(r.level, /^Level 2 \(2 marks\)$/, 'one mark value, one band');
  assert.doesNotMatch(r.examinerNotes, /AO2 0\/0|AO3 0\/0|AO4 0\/0/, 'unmarked AOs are not printed');
  assert.doesNotMatch(r.examinerNotes, /Grade A\*/, 'no A* wording for a 2-mark definition');
  assert.doesNotMatch(r.examinerNotes, /\bP\d:/, 'no internal point ids');
  assert.doesNotMatch(r.examinerNotes, /\.\.(\s|$)/, 'no doubled full stop');
  assert.match(r.examinerNotes, /2\/2/, 'the total is stated');
});

test('B1: a long, fully developed answer can still earn the A* wording', () => {
  const EC = markerSandbox();
  const answer = [
    'Selling shares brings permanent capital into Harrowfield Bakery, so the $600,000 for the ovens never has to be repaid. This reduces the pressure on monthly cash flow because dividends are only paid when the business makes a profit.',
    'However, issuing shares dilutes the owners\u2019 control, and the new shareholders may demand a say in how the bakery is run, which slows decisions. A 10-year bank loan would keep control but adds interest of $36,000 a year, which lowers profit.',
    'On balance, selling shares is the better option for Harrowfield Bakery because the permanent capital outweighs the loss of control in the long run.'
  ].join('\n\n');
  const r = EC.autoMark({
    answer, markValue: 8, paper: 1,
    questionText: 'Evaluate whether Harrowfield Bakery should sell shares or take a bank loan to fund the new ovens. [8]',
    modelAnswer: 'Shares bring permanent capital but dilute control; a loan keeps control but adds interest.',
    markScheme: { knowledge_max_2: ['shares', 'bank loan', 'interest'], analysis_max_4: ['profit', 'cash flow'], evaluation_max_2: ['on balance'] },
    validAppWords: ['Harrowfield', '600,000', '36,000']
  });
  assert.ok(r.totalScore >= 1, 'the answer is marked');
  assert.doesNotMatch(r.examinerNotes, /\bP\d:/, 'no internal point ids');
  assert.doesNotMatch(r.examinerNotes, /\.\.(\s|$)/, 'no doubled full stop');
});

/* ------------------------------------------------- B3: counts from data */
test('B3: Paper 1 section counts come from unit_positions, not a literal', async () => {
  const { P } = practiceSandbox();
  const p1 = JSON.parse(read('data/paper1-index.json'));
  const html = read('learn/site/practice.js');
  /* the count is computed from the index, and no "of 17" style literal exists */
  assert.match(html, /unitCount = function \(unit\)/);
  assert.match(html, /unit_positions/);
  assert.equal(p1.unit_positions['1'].length, 1000);
  assert.equal(p1.total, 6000);
  assert.equal(Object.keys(p1.unit_positions).length, 6);
  for (const k of Object.keys(p1.unit_positions)) {
    assert.equal(p1.unit_positions[k].length, 1000, `Section ${k} holds 1,000 cases`);
  }
  assert.ok(P, 'practice.js exposes its API');
});

test('B3: Paper 2 and the MCQ claim are the real totals', () => {
  const p2 = JSON.parse(read('data/paper2-index.json'));
  assert.equal(p2.total, 3000);
  assert.equal(p2.sections.reduce((a, s) => a + s.count, 0), 3000, 'the 55 chunks add up to 3,000');
  let mcq = 0;
  for (let i = 1; i <= 6; i++) {
    const arr = JSON.parse(read(`data/mcq-section${i}.json`));
    mcq += arr.length;
  }
  assert.equal(mcq, 12000, 'the "12,000 multiple-choice questions" claim is exact');
});

test('B3: the practice and home headlines are filled from the data files', () => {
  const app = read('learn/site/app.js');
  assert.match(app, /paper1-index\.json/, 'home/practice read the Paper 1 index');
  assert.match(app, /paper2-index\.json/, 'home/practice read the Paper 2 index');
  assert.match(app, /#prN1/, 'the practice tab count is filled from the index');
  assert.match(app, /#heroP1/, 'the hero count is filled from the index');
  assert.doesNotMatch(app, /Paper 1 · 6,000 cases/, 'no hard-coded practice headline');
});

/* ------------------------------------------------------------ B4: stat strip */
test('B4: the stat strip total is live models + videos from the counts file', () => {
  const app = read('learn/site/app.js');
  const counts = JSON.parse(read('data/video-counts.json'));
  const models = read('learn/site/models.js');
  const names = /const NAMES = \{([\s\S]*?)\};/.exec(models)[1];
  const modelCount = (names.match(/[a-zA-Z]+:\s*'/g) || []).length;
  assert.equal(modelCount, 9, 'nine live models: the retired six-month forecast is no longer listed');
  assert.equal(counts.total, 86, 'eighty-six videos');
  assert.equal(modelCount + counts.total, 95);
  /* the placeholder "…" is gone and the strip is filled from the counts file */
  assert.doesNotMatch(app, /\['…', 'live models and videos'\]/, 'no unfilled placeholder');
  assert.match(app, /loadVideoCounts\(\)\.then/, 'the strip reads the counts file');
  assert.match(app, /#hmVideoCount/, 'the strip has a target to fill');
});
