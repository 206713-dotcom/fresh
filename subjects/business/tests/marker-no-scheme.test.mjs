/* Marker tool page: when no scheme is pasted, look up the bank question's own
 * scheme; when the question is unknown, show a no-scheme line and no score.
 * Practice, mock and local-AI paths are untouched. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { newSandbox } from './fixtures/tools-dom.mjs';

const root = new URL('../', import.meta.url);
const read = (p) => readFileSync(new URL(p, root), 'utf8');
const readJSON = (p) => JSON.parse(read(p));
const index = readJSON('data/marker-question-index.json');

function norm(s) { return String(s == null ? '' : s).toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim(); }
function hash(s) {
  const bytes = new TextEncoder().encode(norm(s));
  let fnv = 0x811c9dc5, djb = 5381;
  for (const b of bytes) { fnv = Math.imul(fnv ^ b, 0x01000193) >>> 0; djb = (Math.imul(djb, 33) + b) >>> 0; }
  return (fnv >>> 0).toString(16).padStart(8, '0') + (djb >>> 0).toString(16).padStart(8, '0');
}

function makePage() {
  const { window, document, localStorage, sandbox, run } = newSandbox({
    'biz.marker_mode': 'instant',
  });
  sandbox.TextEncoder = TextEncoder;
  window.TextEncoder = TextEncoder;
  const urls = [];
  window.fetch = (url) => {
    const u = String(url);
    urls.push(u);
    if (u === '../data/marker-question-index.json') {
      return Promise.resolve({ ok: true, status: 200, json: () => Promise.resolve(index) });
    }
    const m = /^\.\.\/data\/(paper1\.sections\/paper1-section-\d+\.json|paper2\.sections\/paper2-section-\d+\.json|other-paper2-cases\.json)$/.exec(u);
    if (m) return Promise.resolve({ ok: true, status: 200, json: () => Promise.resolve(readJSON('data/' + m[1])) });
    return Promise.resolve({ ok: false, status: 404 });
  };
  window.EC = {
    esc: (v) => String(v == null ? '' : v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])),
    register: () => {},
    store: { get: () => false, set: () => {}, remove: () => {} },
  };
  run(new URL('js/views/ai-marker.js', root));
  window.BizPractice = {
    load: () => Promise.resolve(window.EC),
    panelHtml: () => '',
    mountPanel: () => () => {},
  };
  run(new URL('learn/site/tools.js', root));
  const host = document.createElement('div');
  document.body.appendChild(host);
  window.BizTools.render('marker', host);
  const body = host.querySelector('.bt-body');
  const set = (sel, value) => { const el = body.querySelector(sel); assert.ok(el, sel); el.value = value; };
  async function clickMark() {
    const btn = body.querySelector('[data-bt="mark"]');
    btn.click();
    for (let i = 0; i < 30; i++) await new Promise((r) => setImmediate(r));
    return { result: body.querySelector('[data-bt-result]').innerHTML, status: body.querySelector('[data-bt-status]').textContent };
  }
  return { window, document, localStorage, body, set, clickMark, urls };
}

test('ai-marker loader tokens agree and tools version pins hold', () => {
  assert.match(read('learn/index.html'), /site\/tools\.js\?v=biz-44/);
  const practiceToken = /\.\.\/js\/views\/ai-marker\.js\?v=([\w-]+)/.exec(read('learn/site/practice.js'))?.[1];
  const appToken = /\.\/js\/views\/ai-marker\.js\?v=([\w-]+)/.exec(read('js/app.js'))?.[1];
  assert.ok(practiceToken && appToken, 'both ai-marker loaders carry a ?v= token');
  assert.equal(practiceToken, appToken);
  assert.doesNotMatch(read('learn/index.html'), /site\/tools\.js\?v=biz-43/);
});

test('the bank index resolves the exact question to a section with a real scheme', () => {
  const q = "Define 'globalisation'.";
  const sections = index.questions[hash(q)];
  assert.ok(Array.isArray(sections) && sections.length, 'index has the question');
  const sec = readJSON(`data/paper1.sections/paper1-section-${sections[0]}.json`);
  const found = sec.flatMap((sc) => sc.questions.map((qq) => ({ sc, qq })))
    .find(({ qq }) => norm(qq.question_text) === norm(q));
  assert.ok(found, 'exact question text confirmed in section');
  assert.equal(found.qq.mark_value, 2);
  assert.ok(Object.keys(found.qq.mark_scheme || {}).length, 'the bank question has its own scheme');
});

test('instant examiner refuses a scheme-less flagged payload without inventing a scheme', () => {
  const p = makePage();
  const r = p.window.EC.autoMark({
    answer: 'Globalisation is the increasing integration of world economies through trade.',
    questionText: 'Define "globalisation".',
    markValue: 2, mark_value: 2, questionType: 'paper1_2m',
    markScheme: {}, mark_scheme: {}, requireScheme: true,
  });
  assert.equal(r.unmarkable, true);
  assert.equal(r.totalScore, null);
  assert.match(r.reason, /No mark scheme for this question/);
  /* Practice/mock calls never pass requireScheme, so their behaviour is unchanged. */
  const normal = p.window.EC.autoMark({
    answer: 'Globalisation is the increasing integration of world economies through trade.',
    questionText: 'Define "globalisation".',
    markValue: 2, mark_value: 2, questionType: 'paper1_2m',
    markScheme: {}, mark_scheme: {},
  });
  assert.equal(typeof normal.totalScore, 'number');
});

test('check 1: 2-mark "Define \'globalisation\'" with no scheme pasted marks 2 out of 2', async () => {
  const p = makePage();
  p.set('[data-bt-qtext]', "Define 'globalisation'.");
  p.set('[data-bt-answer]', 'Globalisation is the increasing integration and interconnectedness of world economies, markets and cultures through international trade and the movement of capital.');
  const { result, status } = await p.clickMark();
  assert.match(status, /bank question/);
  assert.match(result, /<b>2<\/b><span>\/ 2<\/span>/, '2 out of 2');
  assert.doesNotMatch(result, /data-bt-no-scheme/);
  assert.ok(p.urls.some((u) => u === '../data/marker-question-index.json'), 'loaded the bank index');
  assert.ok(p.urls.some((u) => /paper1-section-\d+\.json/.test(u)), 'loaded the matching bank section');
});

test('check 2: 4-mark explain on a bank question marks sensibly', async () => {
  const p = makePage();
  p.set('[data-bt-qtext]', 'Explain two impacts on this business of the government imposing a 25% import tariff on raw leather.');
  p.set('[data-bt-answer]', 'Impact 1: Increased unit production costs, adding £280,000 to annual raw material expenses for leather footwear manufacturing. Impact 2: Reduced profit margins, because the firm cannot pass the 25% import tariff costs onto price-sensitive domestic buyers.');
  const { result, status } = await p.clickMark();
  assert.match(status, /bank question/);
  const m = /<b>(\d+)<\/b><span>\/ 4<\/span>/.exec(result);
  assert.ok(m, 'scored out of 4');
  assert.ok(Number(m[1]) >= 2 && Number(m[1]) <= 4, 'sensible 4-mark score: ' + m[1]);
  assert.equal(JSON.parse(p.localStorage.getItem('ecbiz_submissions') || '[]').length, 1);
});

test('check 3: unknown question shows the no-scheme line and no score', async () => {
  const p = makePage();
  p.set('[data-bt-qtext]', 'Evaluate the impact of a totally made-up question on a hypothetical business.');
  p.set('[data-bt-answer]', 'This is a correct and detailed answer with plenty of words about the made-up topic.');
  const { result } = await p.clickMark();
  assert.match(result.replace(/&#39;/g, "'"), /No mark scheme for this question, so it can't be marked/);
  assert.match(result, /data-bt-no-scheme/);
  assert.doesNotMatch(result, /<\/b><span>\/ \d+<\/span>/, 'no 0 out of marks score');
  assert.equal(JSON.parse(p.localStorage.getItem('ecbiz_submissions') || '[]').length, 0, 'nothing scored is saved');
});

/* Paper 2 bank: case stem + question text, exact normalised match only. */
const FIRST_P2 = readJSON('data/paper2.sections/paper2-section-1.json');
const FIRST_CASE = FIRST_P2[0];
const CASE_STEM = FIRST_CASE.case_study_insert.main_stem;
const P2_EVAL = FIRST_CASE.questions.find(q => q.number === '3(b)');
const P2_EXPLAIN = FIRST_CASE.questions.find(q => q.number === '2(a)');

test('the compact Paper 2 index covers the sections and other cases without shipping case text', () => {
  const p2 = index.paper2;
  assert.ok(p2 && p2.cases, 'index has Paper 2 cases');
  assert.ok(Object.keys(p2.cases).length >= 3300, 'all Paper 2 case stems indexed (3,000 old + 300 written)');
  assert.equal(p2.total, 26402, '3,300 section cases x 8 questions = 26,400, plus 2 other-case questions');
  assert.ok(p2.cases[hash(CASE_STEM)], 'first case stem hashes to a section entry');
  assert.match(read('data/marker-question-index.json').length.toString(), /\d+/);
  assert.ok(read('data/marker-question-index.json').length < 1e6, 'index stays compact');
  assert.doesNotMatch(read('data/marker-question-index.json'), /Tasty Treats \(TT\) was established/, 'no whole cases in the index');
  const other = readJSON('data/other-paper2-cases.json')[0];
  const stem = [other.backgroundStory, other.operationsAndWorkforce, other.marketAndStrategy].filter(Boolean).join('\n\n');
  assert.ok(p2.cases[hash(stem)][0] === 0, 'other-paper2-cases.json is indexed');
});

test('check 4: 12-mark Paper 2 evaluation pasted with no scheme marks 12/12 for the bank model answer', async () => {
  const p = makePage();
  assert.equal(P2_EVAL.mark_value, 12);
  assert.ok(P2_EVAL.mark_scheme['level_3_9_to_12'], 'bank question has its own level scheme');
  p.set('[data-bt-type]', 'paper2_12m_b');
  p.set('[data-bt-qtext]', P2_EVAL.question_text);
  p.set('[data-bt-case]', CASE_STEM);
  p.set('[data-bt-answer]', P2_EVAL.model_answer);
  const { result, status } = await p.clickMark();
  assert.match(status, /Matched a bank question \(Paper 2, 12 marks\)/);
  assert.match(result, /<b>12<\/b><span>\/ 12<\/span>/, 'full marks for the bank model answer');
  assert.doesNotMatch(result, /data-bt-no-scheme/);
  assert.ok(p.urls.some(u => u === '../data/paper2.sections/paper2-section-1.json'), 'loaded the Paper 2 bank section');
  assert.equal(JSON.parse(p.localStorage.getItem('ecbiz_submissions') || '[]').length, 1);
  assert.equal(JSON.parse(p.localStorage.getItem('ecbiz_submissions') || '[]')[0].paper, 2);
});

test('check 5: 8-mark Paper 2 explain pasted with no scheme marks sensibly against its own scheme', async () => {
  const p = makePage();
  assert.equal(P2_EXPLAIN.mark_value, 8);
  p.set('[data-bt-type]', 'paper2_8m_a');
  p.set('[data-bt-qtext]', P2_EXPLAIN.question_text);
  p.set('[data-bt-case]', CASE_STEM);
  p.set('[data-bt-answer]', 'Tasty Treats could aim to increase market share in its 50 cafes, because winning more customers in Country X raises sales and helps cover its costs. It could also aim to improve liquidity, since cutting trade payables from 5.0 to 3.0 would reduce the pressure from the bank overdraft rising from 0.0 to 5.0 and protect its cash flow.');
  const { result, status } = await p.clickMark();
  assert.match(status, /Matched a bank question \(Paper 2, 8 marks\)/);
  const m = /<b>(\d+)<\/b><span>\/ 8<\/span>/.exec(result);
  assert.ok(m, 'scored out of 8');
  assert.ok(Number(m[1]) >= 3 && Number(m[1]) <= 8, 'sensible 8-mark score: ' + m[1]);
  assert.doesNotMatch(result, /data-bt-no-scheme/);

  const full = makePage();
  full.set('[data-bt-type]', 'paper2_8m_a');
  full.set('[data-bt-qtext]', P2_EXPLAIN.question_text);
  full.set('[data-bt-case]', CASE_STEM);
  full.set('[data-bt-answer]', P2_EXPLAIN.model_answer);
  const r2 = await full.clickMark();
  assert.match(r2.result, /<b>8<\/b><span>\/ 8<\/span>/, 'bank model answer reaches full marks');
});

test('check 6: Paper 2 question not in the bank, or with the wrong case stem, shows the no-scheme line', async () => {
  const p = makePage();
  p.set('[data-bt-type]', 'paper2_12m_b');
  p.set('[data-bt-qtext]', 'Evaluate the impact of a totally made-up Paper 2 question on a hypothetical company.');
  p.set('[data-bt-case]', CASE_STEM);
  p.set('[data-bt-answer]', 'This is a long and detailed evaluation with plenty of words about the made-up topic and its consequences.');
  const { result } = await p.clickMark();
  assert.match(result.replace(/&#39;/g, "'"), /No mark scheme for this question, so it can't be marked/);
  assert.match(result, /data-bt-no-scheme/);
  assert.doesNotMatch(result, /<\/b><span>\/ \d+<\/span>/, 'no score shown');
  assert.equal(JSON.parse(p.localStorage.getItem('ecbiz_submissions') || '[]').length, 0);

  const wrong = makePage();
  wrong.set('[data-bt-type]', 'paper2_12m_b');
  wrong.set('[data-bt-qtext]', P2_EVAL.question_text);
  wrong.set('[data-bt-case]', FIRST_P2[1].case_study_insert.main_stem);
  wrong.set('[data-bt-answer]', P2_EVAL.model_answer);
  const r2 = await wrong.clickMark();
  assert.match(r2.result.replace(/&#39;/g, "'"), /No mark scheme for this question, so it can't be marked/);
  assert.doesNotMatch(r2.result, /<\/b><span>\/ \d+<\/span>/, 'no score when the case does not match');
});

test('a bank hit does not leak its scheme into the next scheme-less question on the same page', async () => {
  const p = makePage();
  p.set('[data-bt-type]', 'paper2_12m_b');
  p.set('[data-bt-qtext]', P2_EVAL.question_text);
  p.set('[data-bt-case]', CASE_STEM);
  p.set('[data-bt-answer]', P2_EVAL.model_answer);
  const first = await p.clickMark();
  assert.match(first.result, /<b>12<\/b><span>\/ 12<\/span>/);

  p.set('[data-bt-qtext]', 'Evaluate the impact of a totally made-up Paper 2 question on a hypothetical company.');
  p.set('[data-bt-answer]', 'This is a long and detailed evaluation with plenty of words about the made-up topic and its consequences for the business.');
  const second = await p.clickMark();
  assert.match(second.result.replace(/&#39;/g, "'"), /No mark scheme for this question, so it can't be marked/);
  assert.doesNotMatch(second.result, /<\/b><span>\/ \d+<\/span>/);

  p.set('[data-bt-qtext]', "Define 'globalisation'.");
  p.set('[data-bt-case]', '');
  p.set('[data-bt-answer]', 'Globalisation is the increasing integration and interconnectedness of world economies, markets and cultures through international trade and the movement of capital.');
  const third = await p.clickMark();
  assert.match(third.result, /<b>2<\/b><span>\/ 2<\/span>/);
});
