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
    const m = /^\.\.\/data\/(paper1\.sections\/paper1-section-\d+\.json)$/.exec(u);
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

test('version tags are bumped on the changed files', () => {
  assert.match(read('learn/index.html'), /site\/tools\.js\?v=biz-42/);
  assert.match(read('learn/site/practice.js'), /\.\.\/js\/views\/ai-marker\.js\?v=fresh-24/);
  assert.match(read('js/app.js'), /\.\/js\/views\/ai-marker\.js\?v=fresh-24/);
  assert.doesNotMatch(read('learn/index.html'), /site\/tools\.js\?v=biz-41/);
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
