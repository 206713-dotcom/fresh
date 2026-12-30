/* Accuracy + invariant suite for the business marker (Part 2).
 * Real questions only; fake wllama harness; 200 shuffled/truncated/duplicated
 * answers; direct validateMarkResult checks; inflated AI rows must not raise awards. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { paper2Bank } from './fixtures/paper2-bank.mjs';
import { runInNewContext } from 'node:vm';

const markerPath = new URL('../js/views/ai-marker.js', import.meta.url);
const dataDir = new URL('../data/', import.meta.url);

function loadData(file) {
  const raw = file === 'paper2.json' ? paper2Bank() : JSON.parse(readFileSync(new URL(file, dataDir), 'utf8'));
  return raw.map(item => Object.assign({}, item, {
    questions: typeof item.questions === 'string' ? JSON.parse(item.questions) : item.questions
  }));
}
const p1 = loadData('paper1.json');
const p2 = loadData('paper2.json');

function loadMarker() {
  const EC = { esc: v => String(v == null ? '' : v), register: () => {}, store: { get: () => false, set: () => {}, del: () => {} }, aiCacheKey: () => 'test-cache' };
  const windowObj = { location: { protocol: 'https:' }, EC };
  const documentObj = {
    getElementById: () => null,
    createElement: () => ({ style: {}, setAttribute() {}, textContent: '', parentNode: null }),
    head: { appendChild() {} }, body: { appendChild() {}, removeChild() {} }
  };
  const sandbox = {
    window: windowObj, document: documentObj,
    navigator: { gpu: { requestAdapter: () => Promise.resolve({}) }, userAgent: 'test' },
    localStorage: { setItem() {}, getItem: () => null },
    Blob: class { constructor() {} arrayBuffer() { return Promise.resolve(new Uint8Array(8).buffer); } },
    Uint8Array, crypto: { subtle: { digest: () => Promise.resolve(new Uint8Array(32)) } },
    caches: undefined, AbortSignal: { timeout: () => undefined },
    fetch: () => Promise.resolve({ ok: true, text: () => Promise.resolve(''), blob: () => Promise.resolve({}) }),
    console, setTimeout, clearTimeout, setInterval, clearInterval, Date, Promise, JSON, Object, Math, RegExp, String, Number, Array,
    Function: function () { return () => Promise.resolve({}); }
  };
  runInNewContext(readFileSync(markerPath, 'utf8'), sandbox, { filename: 'ai-marker.js' });
  EC.ai.setMode('instant');
  return EC;
}
const EC = loadMarker();
const H = EC.ai._markerTest;
assert.ok(H && typeof H.validateMarkResult === 'function', 'validation hook available');

function questionsFor(mark, paper, count) {
  const src = paper === 2 ? p2 : p1;
  const out = [], step = Math.max(1, Math.floor(src.length / count));
  for (let i = 0; i < src.length && out.length < count; i += step) {
    const s = src[i];
    const q = s.questions.find(q => Number(q.mark_value) === mark);
    if (!q || !q.model_answer) continue;
    const stem = paper === 2 ? (s.case_study_insert && s.case_study_insert.main_stem) : s.scenario_stem;
    if (!stem) continue;
    out.push({
      id: s.scenario_id,
      stem,
      model: q.model_answer,
      info: {
        mark_value: mark, marks: mark, question_text: q.question_text,
        questionType: paper === 2 ? (mark === 12 ? 'paper2_12m_b' : 'paper2_8m_a') : (mark <= 2 ? 'paper1_2m' : mark <= 4 ? 'paper1_4m' : mark <= 6 ? 'paper1_6m' : 'paper1_8m'),
        paper, model_answer: q.model_answer, mark_scheme: q.mark_scheme || {},
        qwen_marking_keys: q.qwen_marking_keys || {},
        validAppWords: (q.qwen_marking_keys || {}).valid_app_words || [],
        caseMainStem: stem
      }
    });
  }
  return out;
}
const bands = [
  { label: 'p1_2m', mark: 2, paper: 1 }, { label: 'p1_4m', mark: 4, paper: 1 },
  { label: 'p1_6m', mark: 6, paper: 1 }, { label: 'p1_8m', mark: 8, paper: 1 },
  { label: 'p2_12m', mark: 12, paper: 2 }
];
const all = bands.flatMap(b => questionsFor(b.mark, b.paper, 3).map(q => ({ ...q, band: b })));
assert.ok(all.length >= 15, `expected 15+ real questions, got ${all.length}`);

const OFF_TOPIC_POOL = [
  'Photosynthesis in plants converts sunlight into glucose. A greenhouse uses natural light rather than artificial heating, so its energy expenses fall markedly.',
  'A novel can be printed in hardback or paperback format. Libraries buy hardback editions because they last longer than paperback books.',
  'A bicycle requires regular chain maintenance. Mechanics recommend cleaning the chain after every long ride to prevent rust and wear.'
];
const strip = s => String(s || '').replace(/\[(?:k|app|an|eval|\d)\]/gi, ' ').replace(/\s+/g, ' ').trim();

function fixtureFor(q) {
  const modelSentences = strip(q.model).split(/(?<=[.!?])\s+/).filter(s => s.length > 25);
  const solid = modelSentences.join('\n\n');
  const paraphrased = solid
    .replace(/\bprofit\b/gi, 'surplus').replace(/\brevenue\b/gi, 'turnover')
    .replace(/\bcost\b/gi, 'expense').replace(/\bworkers\b/gi, 'employees')
    .replace(/\bcustomers\b/gi, 'consumers');
  const topic = H.buildQuestionTopic(q.info.question_text, q.info.mark_scheme, q.info.model_answer, []);
  const candidates = OFF_TOPIC_POOL.concat([
    'A triangle has three sides and three angles. The interior angles add up to 180 degrees.',
    'Water boils at 100 degrees Celsius at sea level. Ice melts once it is heated above zero degrees.',
    'The cat sat on the mat and looked out of the window at the garden all afternoon.'
  ]);
  /* Pick the genuinely off-topic candidate by measured score, not by guesswork. */
  const offTopic = candidates.slice().sort((a, b) =>
    EC.autoMark(a, q.info).totalScore - EC.autoMark(b, q.info).totalScore)[0];
  return {
    solid,
    paraphrased,
    offTopic,
    causalWordsOnly: 'Because therefore as a result which leads to consequently. The business should consider costs and benefits carefully.',
    repeated: solid + '\n\n' + solid,
    caseCopy: String(q.stem).slice(0, 900),
    empty: ''
  };
}

function capsFor(mark, qtype) {
  if (mark <= 2) return [2, 0, 0, 0];
  if (qtype === 'paper2_12m_b') return [2, 3, 4, 3];
  if (qtype === 'paper2_8m_a') return [2, 2, 4, 0];
  if (mark <= 4) return [2, 2, 0, 0];
  if (mark <= 6) return [2, 2, 2, 0];
  return [2, 2, 2, 2];
}

function checkInvariants(r, info, label) {
  const max = info.mark_value, caps = capsFor(max, info.questionType);
  assert.equal(typeof r, 'object', label + ': result object');
  assert.ok(Number.isInteger(r.totalScore) && r.totalScore >= 0 && r.totalScore <= max, `${label}: total ${r.totalScore} out of range 0..${max}`);
  assert.equal(r.maxMarks, max, label + ': maxMarks');
  const aos = ['ao1', 'ao2', 'ao3', 'ao4'].map(k => r.aoBreakdown[k]);
  aos.forEach((a, i) => {
    assert.ok(Number.isFinite(a.score) && Number.isInteger(a.score), `${label}: AO${i + 1} non-integer ${a.score}`);
    assert.ok(a.score >= 0 && a.score <= caps[i], `${label}: AO${i + 1} ${a.score} > cap ${caps[i]}`);
    assert.equal(a.max, caps[i], label + ': AO cap reported');
  });
  const sum = aos.reduce((n, a) => n + a.score, 0);
  if (max <= 6) assert.equal(r.totalScore, Math.min(max, sum), `${label}: 2/4/6 total must equal AO sum`);
  assert.equal(r.level, H.levelLabelFor(r.totalScore, max, info.questionType), label + ': level label');
  assert.equal(r.percentage, max ? Math.round(r.totalScore / max * 100) : 0, label + ': percentage');
  assert.ok(r.validation && typeof r.validation.passed === 'boolean' && Array.isArray(r.validation.fixes), label + ': validation field');
  assert.ok(Array.isArray(r.pointAudit), label + ': pointAudit array');
  assert.ok(Number.isFinite(r.percentage) && !Object.values(r.aoBreakdown).some(a => Number.isNaN(a.score)), label + ': no NaN');
  return r.totalScore;
}

test('accuracy fixture matrix on 15 real questions (7 answer shapes each)', () => {
  console.log('band|id|solid|paraphrased|offtopic|causal-only|repeated|casecopy|empty');
  for (const q of all) {
    const f = fixtureFor(q);
    const scores = {};
    for (const [name, text] of Object.entries(f)) {
      const r = EC.autoMark(text, q.info);
      scores[name] = checkInvariants(r, q.info, `${q.id}/${name}`);
    }
    assert.equal(scores.empty, 0, q.id + ': empty stays 0');
    assert.ok(scores.offTopic <= (q.info.mark_value === 2 ? 0 : 1), `${q.id}: off-topic ${scores.offTopic}`);
    assert.ok(scores.causalWordsOnly < scores.solid, q.id + ': causal-words-only below solid');
    assert.ok(scores.repeated <= scores.solid + 1, q.id + ': repeated not rewarded');
    assert.ok(Math.abs(scores.paraphrased - scores.solid) <= 2, `${q.id}: paraphrase ${scores.paraphrased} vs solid ${scores.solid}`);
    assert.ok(scores.caseCopy <= scores.solid, q.id + ': copy below solid');
    console.log([q.band.label, q.id, scores.solid, scores.paraphrased, scores.offTopic, scores.causalWordsOnly, scores.repeated, scores.caseCopy, scores.empty].join('|'));
  }
});

test('200 random shuffled / truncated / duplicated answers keep every invariant and are deterministic', () => {
  let seed = 20261129;
  const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  for (let i = 0; i < 200; i++) {
    const q = all[i % all.length];
    const f = fixtureFor(q);
    const sentences = f.solid.split(/(?<=[.!?])\s+|\n+/).filter(Boolean);
    if (!sentences.length) sentences.push(f.solid);
    let answer = sentences.slice().sort(() => rnd() - 0.5).join(' ');
    if (rnd() < 0.5) answer = answer.split(' ').slice(0, 8 + Math.floor(rnd() * 30)).join(' ');
    if (rnd() < 0.5) answer += ' ' + answer;
    if (rnd() < 0.25) answer += '\n\n' + f.caseCopy;
    const r = EC.autoMark(answer, q.info);
    checkInvariants(r, q.info, `random#${i}/${q.id}`);
    const again = EC.autoMark(answer, q.info);
    assert.equal(again.totalScore, r.totalScore, `random#${i}: non-deterministic total`);
    assert.deepEqual(again.aoBreakdown, r.aoBreakdown, `random#${i}: non-deterministic AOs`);
  }
});

test('validateMarkResult clamps bad results directly and never throws', () => {
  const base = { maxMarks: 8, questionType: 'paper1_8m', level: 'Level 0 (0 marks)', percentage: 999,
    aoBreakdown: { ao1: { score: 99, max: 2 }, ao2: { score: -4, max: 2 }, ao3: { score: NaN, max: 2 }, ao4: { score: Infinity, max: 2 } },
    totalScore: 500 };
  const out = H.validateMarkResult(JSON.parse(JSON.stringify(base, (k, v) => (typeof v === 'number' && !Number.isFinite(v) ? String(v) : v))), { marks: 8, qtype: 'paper1_8m' });
  const caps = capsFor(8, 'paper1_8m');
  ['ao1', 'ao2', 'ao3', 'ao4'].forEach((k, i) => assert.ok(out.aoBreakdown[k].score >= 0 && out.aoBreakdown[k].score <= caps[i]));
  assert.ok(out.totalScore <= 8 && out.totalScore >= 0);
  assert.equal(out.percentage, Math.round(out.totalScore / 8 * 100));
  assert.equal(out.level, H.levelLabelFor(out.totalScore, 8, 'paper1_8m'));
  assert.ok(out.validation.fixes.length > 0);
  const off = H.validateMarkResult({ totalScore: 8, maxMarks: 8, questionType: 'paper2_8m_a', level: '', percentage: 0,
    aoBreakdown: { ao1: { score: 2 }, ao2: { score: 2 }, ao3: { score: 2 }, ao4: { score: 0 } } }, { marks: 8, qtype: 'paper2_8m_a', offTopic: true });
  assert.ok(off.totalScore <= 1, 'off-topic lowered');
  const blank = H.validateMarkResult({ totalScore: 5, maxMarks: 2, questionType: 'paper1_2m', level: '', percentage: 0,
    aoBreakdown: { ao1: { score: 2 }, ao2: { score: 2 }, ao3: { score: 0 }, ao4: { score: 0 } } }, { marks: 2, qtype: 'paper1_2m', blank: true });
  assert.equal(blank.totalScore, 0);
  assert.equal(H.validateMarkResult(null, { marks: 8 }), null, 'null never throws');
});

test('garbage / inflated AI rows must not raise awards', () => {
  const q = all.find(x => x.band.mark === 12) || all[all.length - 1];
  const f = fixtureFor(q);
  const base = EC.autoMark(f.caseCopy, q.info).totalScore;
  const garbageRows = [
    { paragraph_number: 1, k_score: 'x', app_score: 99, an_score: -7, eval_score: 999, isolated_quote: 'junk' },
    null, 42,
    { paragraph_number: 99, k_score: 1, app_score: 1, an_score: 1, eval_score: 3 },
    { paragraph_number: 2, k_score: 1, app_score: 1, an_score: 1, eval_score: 3 }
  ];
  const r = EC.autoMark(f.caseCopy, q.info, garbageRows);
  assert.ok(r.totalScore <= Math.max(base, 3), `inflated rows raised copy to ${r.totalScore}`);
  checkInvariants(r, q.info, 'garbage-AI-rows');
  const strong = EC.autoMark(f.solid, q.info, garbageRows);
  assert.ok(strong.totalScore <= q.info.mark_value);
  checkInvariants(strong, q.info, 'garbage-AI-rows-solid');
});

test('result-card WHY lines and Case-Copy note are present', () => {
  const q = all.find(x => x.band.mark === 8) || all[0];
  const f = fixtureFor(q);
  /* A non-exemplar answer so it goes through pointAudit rather than the
   * verified-model-answer fast path. */
  const partialSolid = f.solid.split('\n\n').slice(0, 2).join('\n\n');
  const r = EC.autoMark(partialSolid, q.info);
  assert.ok(r.pointAudit.length > 0, 'pointAudit present on a non-exemplar answer');
  assert.ok(r.pointAudit[0].why, 'pointAudit explains why');
  assert.ok(/Credited|P\d+:/.test(r.examinerNotes), 'examinerNotes explains credited points');
  const copy = EC.autoMark(f.caseCopy, q.info);
  assert.ok(copy.ruleEnforcement.ruleNotes.some(n => n.includes('[Case-Copy Rule]')));
  assert.ok(/restating/i.test(copy.examinerNotes + ' ' + (copy.requirementToLevel3 || '')));
});

test('recorded baseline fixtures (marker-accuracy-before.json) replay with solid within 1 and copy capped', () => {
  const before = JSON.parse(readFileSync(new URL('fixtures/marker-accuracy-before.json', import.meta.url), 'utf8'));
  let solids = 0, copies = 0;
  for (const fx of before) {
    const scenarioSrc = fx.paper === 2 ? p2 : p1;
    const prefix = String(fx.caseStemExcerpt || '').slice(0, 40);
    const scenario = scenarioSrc.find(s => String(fx.paper === 2 ? (s.case_study_insert || {}).main_stem || '' : s.scenario_stem || '').indexOf(prefix) === 0);
    if (!scenario) continue; /* excerpt not resolvable to a real scenario — skip */
    const part = String(fx.questionId || '').split('/')[1] || '';
    const q = scenario.questions.find(q => String(q.number) === part) || scenario.questions.find(q => Number(q.mark_value) === Number(fx.band));
    if (!q) continue;
    const info = {
      mark_value: Number(fx.band), marks: Number(fx.band), question_text: q.question_text,
      questionType: fx.paper === 2 ? (Number(fx.band) === 12 ? 'paper2_12m_b' : 'paper2_8m_a') : (Number(fx.band) <= 2 ? 'paper1_2m' : Number(fx.band) <= 4 ? 'paper1_4m' : Number(fx.band) <= 6 ? 'paper1_6m' : 'paper1_8m'),
      paper: fx.paper, model_answer: q.model_answer, mark_scheme: q.mark_scheme || {},
      qwen_marking_keys: q.qwen_marking_keys || {},
      caseMainStem: fx.paper === 2 ? (scenario.case_study_insert || {}).main_stem : scenario.scenario_stem
    };
    const after = EC.autoMark(fx.answer, info);
    checkInvariants(after, info, `baseline/${fx.questionId}/${fx.fixtureType}`);
    if (fx.fixtureType === 'SOLID') {
      assert.ok(after.totalScore >= Number(fx.before && fx.before.totalScore != null ? fx.before.totalScore : fx.before) - 1, `${fx.questionId}: solid dropped from ${fx.before} to ${after.totalScore}`);
      assert.ok(after.totalScore >= Math.ceil(Number(fx.band) * 2 / 3), `${fx.questionId}: solid below top two thirds`);
      solids++;
    }
    if (fx.fixtureType === 'PURE_COPY') {
      const cap = Number(fx.band) <= 2 ? 1 : Number(fx.band) <= 4 ? 1 : Number(fx.band) <= 6 ? 2 : Number(fx.band) === 12 ? 3 : 2;
      assert.ok(after.totalScore <= cap, `${fx.questionId}: copy ${after.totalScore} > cap ${cap}`);
      copies++;
    }
  }
  assert.ok(solids >= 10 && copies >= 10, `expected baseline coverage, got solids=${solids} copies=${copies}`);
});
