#!/usr/bin/env node
/* Strictness regression harness for the Business marker.
 *
 * Loads subjects/business/js/views/ai-marker.js in a Node VM with a minimal
 * window/document stub (same shape as tests/business-marker-accuracy.test.mjs),
 * forces the Instant deterministic engine, and marks a fixed set of answers.
 *
 * Usage:
 *   node subjects/business/tools/test-marker-strict.js            # assert, exit 1 on any FAIL
 *   node subjects/business/tools/test-marker-strict.js --baseline  # print marks only, no assertions
 */
'use strict';

const { readFileSync } = require('node:fs');
const { runInNewContext } = require('node:vm');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');
const BASELINE = process.argv.indexOf('--baseline') !== -1;

/* ---------------------------------------------------------------- loader */

function loadMarker() {
  const EC = {
    esc: v => String(v == null ? '' : v),
    register: () => {},
    store: { get: () => false, set: () => {}, del: () => {} },
    aiCacheKey: () => 'test-cache'
  };
  const windowObj = { location: { protocol: 'https:' }, EC };
  const documentObj = {
    getElementById: () => null,
    createElement: () => ({ style: {}, setAttribute() {}, textContent: '', parentNode: null }),
    head: { appendChild() {} },
    body: { appendChild() {}, removeChild() {} }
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
  runInNewContext(readFileSync(path.join(ROOT, 'js/views/ai-marker.js'), 'utf8'), sandbox, { filename: 'ai-marker.js' });
  EC.ai.setMode('instant');
  return EC;
}

const EC = loadMarker();

/* ------------------------------------------------------------- bank data */

const p1Sets = JSON.parse(readFileSync(path.join(ROOT, 'data/paper1.sections/paper1-section-1.json'), 'utf8'));
const p2Sets = JSON.parse(readFileSync(path.join(ROOT, 'data/paper2.sections/paper2-section-1.json'), 'utf8'));

function setById(list, id) {
  const s = list.find(x => x.scenario_id === id);
  if (!s) throw new Error('scenario not found: ' + id);
  return s;
}
const P1 = setById(p1Sets, 'P1_U1_SET_01');
const P2 = setById(p2Sets, 'P2_SET_01');
const P2_STEM = P2.case_study_insert && P2.case_study_insert.main_stem ? P2.case_study_insert.main_stem : P2.scenario_stem;

function q(marks, index) {
  const list = P1.questions;
  return list[index];
}

function infoFrom(set, question, paper, stemOverride, textOverride) {
  return {
    mark_value: question.mark_value,
    question_text: textOverride || question.question_text,
    paper: paper,
    model_answer: question.model_answer,
    mark_scheme: question.mark_scheme,
    caseMainStem: stemOverride || (paper === 2 ? P2_STEM : set.scenario_stem),
    qwen_marking_keys: question.qwen_marking_keys,
    validAppWords: (question.qwen_marking_keys || {}).valid_app_words || []
  };
}

const TT_Q1A = P2.questions[0];               /* 8m, Explain two advantages and two disadvantages */
const P1_B = q(4, 1);                          /* 4m, Explain two reasons */
const P1_C = q(6, 2);                          /* 6m, Explain two benefits */
const P1_D = q(8, 3);                          /* 8m, Do you think ... Justify */

const TT_INFO = infoFrom(P2, TT_Q1A, 2);
const P1B_INFO = infoFrom(P1, P1_B, 1);
const P1C_INFO = infoFrom(P1, P1_C, 1);
const P1D_INFO = infoFrom(P1, P1_D, 1);
/* Synthetic 6-mark "Explain three ..." on the real TimberCraft mill scheme. */
const P1C3_INFO = infoFrom(P1, P1_C, 1, null,
  'Explain three benefits to TimberCraft of using division of labour in its new processing mill.');

/* ------------------------------------------------------------ answers */

const TT_ADV1 =
  "One advantage is that TT's shareholders benefit from limited liability. This means that if TT's expansion into a new " +
  "\u00a3500,000 flagship cafe fails and the business cannot pay its debts, the shareholders will only lose the money they " +
  "originally invested and will not have to sell their personal possessions.";

const TT_ADV2 =
  "A second advantage is that TT can raise additional capital more easily by selling shares privately to friends, family, " +
  "or private investors. This provides TT with a permanent source of finance to help fund its luxury dessert chain without " +
  "needing to rely solely on a 5-year bank loan that charges interest.";

const TT_DIS1 =
  "However, a disadvantage is that TT cannot sell shares to the general public on a stock exchange. This restricts the " +
  "maximum amount of capital TT can raise, which could slow down its ability to open more than 50 cafes in the future.";

const TT_STRONG_1 =
  "One advantage is limited liability. If the new \u00a3500,000 flagship cafe fails, TT's shareholders can only lose what they " +
  "invested because the company is a separate legal entity, so their personal homes and savings are protected. This makes " +
  "owners more willing to back the expansion of the 50-cafe chain, which helps TT grow.";

const TT_STRONG_2 =
  "A second advantage is that TT can raise capital by selling shares privately to family, friends or private investors. " +
  "Because this avoids borrowing the full \u00a3500,000 on a 5-year bank loan, TT pays less interest each year, which leaves " +
  "more retained profit to fund the 1 store manager and 10 full-time employees at the new cafe.";

const TT_STRONG_3 =
  "One disadvantage is that TT cannot sell shares to the general public. This restricts how much capital it can raise, " +
  "because only a small group of private investors can buy, so TT may be unable to fund more than the one new cafe at a " +
  "time and growth slows.";

const TT_STRONG_4 =
  "A second disadvantage is that shares can only be sold with the agreement of the existing shareholders. Because of this, " +
  "owners cannot easily sell up, and control stays with a small group, so a disagreement over the 100% recyclable packaging " +
  "cost could delay decisions and push up costs.";

const CAL4_1 =
  "One reason is industrialization, because as Country X builds more factories and machines, firms can turn raw materials " +
  "into finished goods more efficiently. TimberCraft can use a mill to turn raw logs into pre-cut wooden beams, so workers " +
  "move from felling timber to processing it.";

const CAL4_2 =
  "A second reason is that secondary sector products have higher added value, so they earn more profit. Pre-cut beams sell " +
  "for more to house builders than raw logs sold to construction firms, so TimberCraft's revenue rises and more firms " +
  "switch to processing.";

const CAL6_1 =
  "One benefit is faster output, because each worker specialises in one task and becomes quicker at it with practice. In " +
  "the new mill, loggers could each run one cutting machine, so more beams are produced per hour, which lets TimberCraft " +
  "meet more orders from house builders and raise revenue.";

const CAL6_2 =
  "A second benefit is lower training time and cost, because a worker only needs to learn one narrow job rather than the " +
  "whole process of turning raw logs into beams. This means new staff become productive quickly, so TimberCraft spends " +
  "less on training and its unit costs fall, which helps it stay competitive.";

const CAL8_1 =
  "One advantage of converting is limited liability, because shareholders can only lose the money they invested. If the " +
  "\u00a3250,000 processing mill fails to earn enough, the owners' homes and savings are protected, so they are more willing to " +
  "take the risk of expanding, which could raise TimberCraft's added value.";

const CAL8_2 =
  "A second advantage is that selling shares can raise extra finance because outside investors can buy a stake. This helps " +
  "pay for the \u00a3250,000 mill without large loans, so interest costs are lower and the expansion can start sooner.";

const CAL8_3 =
  "However, a disadvantage is that a private limited company must publish accounts and has more legal formalities than a " +
  "sole trader. This adds admin cost and means competitors can see TimberCraft's profit, which could reduce its advantage " +
  "when selling beams to house builders.";

const CAL8_4 =
  "Overall, the advantages are greater, because the mill is a large \u00a3250,000 investment with real risk and protesters may " +
  "hurt sales, so protecting the owners' personal wealth and getting extra capital matters more than the extra paperwork, " +
  "which is a small, fixed cost.";

const GENERIC_4PTS =
  "Limited liability protects owners. Shares can be sold privately. Companies cannot sell to the public. Companies have " +
  "more rules.";

const GENERIC_CAL4 = "Industrialisation happens because factories are built. People then move to cities for higher wages.";

function join() {
  return Array.prototype.slice.call(arguments).filter(Boolean).join('\n\n');
}

/* --------------------------------------------------------------- cases */

const CASES = [];
function add(id, group, info, answer, checks, ai) {
  CASES.push({ id, group, info, answer, checks, ai });
}
function atMost(n) { return r => ({ ok: r.totalScore <= n, detail: 'got ' + r.totalScore + '/' + r.maxMarks + ', want <= ' + n }); }
function atLeast(n) { return r => ({ ok: r.totalScore >= n, detail: 'got ' + r.totalScore + '/' + r.maxMarks + ', want >= ' + n }); }
function exactly(n) { return r => ({ ok: r.totalScore === n, detail: 'got ' + r.totalScore + '/' + r.maxMarks + ', want == ' + n }); }
function levelNot(sub) { return r => ({ ok: !new RegExp(sub, 'i').test(r.level || ''), detail: 'level "' + r.level + '" must not match /' + sub + '/' }); }
function notesMatch(re) { return r => { const hay = (r.examinerNotes || '') + ' ' + (r.improvements || []).join(' '); return { ok: re.test(hay), detail: 'notes/improvements must match /' + re.source + '/' }; }; }
function notesNoMatch(re) { return r => { const hay = (r.examinerNotes || '') + ' ' + (r.improvements || []).join(' '); return { ok: !re.test(hay), detail: 'notes/improvements must NOT match /' + re.source + '/' }; }; }

/* TEST 1 - the bug: 3 of 4 points must be <= 6 and never Level 3. */
add('TEST1 three-of-four (bug)', 'TEST', TT_INFO, join(TT_ADV1, TT_ADV2, TT_DIS1), [
  atMost(6), levelNot('Level 3'),
  notesMatch(/one disadvantage|1 disadvantage|only one disadvantage/i),
  notesMatch(/disadvantage/i)
]);

/* TEST 2 - two advantages only, must be <= 4. */
add('TEST2 two-advantages-only', 'TEST', TT_INFO, join(TT_ADV1, TT_ADV2), [atMost(4)]);

/* TEST 3 - strong four-point answer: unchanged (recorded below). */
add('TEST3 strong four-point', 'TEST', TT_INFO, join(TT_STRONG_1, TT_STRONG_2, TT_STRONG_3, TT_STRONG_4), [
  atLeast(7), exactly(8)
]);

/* TEST 4 - one point only, must be <= 2. */
add('TEST4 one-point', 'TEST', TT_INFO, TT_ADV1, [atMost(2)]);

/* TEST 5 - four points but generic, no case fact: <= 3. */
add('TEST5 four-generic', 'TEST', TT_INFO, GENERIC_4PTS, [atMost(3)]);

/* TEST 6 - 6-mark "Explain three ..." with two good points: <= 4. */
add('TEST6 six-mark three-required', 'TEST', P1C3_INFO, join(CAL6_1, CAL6_2), [atMost(4)]);

/* TEST 7 - 4-mark "Explain two ..." with two good points: unchanged. */
add('TEST7 four-mark full', 'TEST', P1B_INFO, join(CAL4_1, CAL4_2), [exactly(4)]);

/* TEST 8 - Paper 1 8m justify, two developed paragraphs, no conclusion: <= 6. */
add('TEST8 justify no conclusion', 'TEST', P1D_INFO, join(CAL8_1, CAL8_2), [atMost(6)]);

/* TEST 9/10 - the local model's paragraph scores can never raise a mark
 * above the rule-only mark (addendum B: final mark = lower of the two). */
const AI_ALL_ONE = [
  { paragraph_number: 1, k_score: 1, app_score: 1, an_score: 1, eval_score: 0 },
  { paragraph_number: 2, k_score: 1, app_score: 1, an_score: 1, eval_score: 0 },
  { paragraph_number: 3, k_score: 1, app_score: 1, an_score: 1, eval_score: 0 },
  { paragraph_number: 4, k_score: 1, app_score: 1, an_score: 1, eval_score: 0 }
];
add('TEST9 AI cannot inflate 3-of-4', 'TEST', TT_INFO, join(TT_ADV1, TT_ADV2, TT_DIS1), [atMost(6), levelNot('Level 3')], AI_ALL_ONE);
add('TEST10 AI cannot inflate generic', 'TEST', TT_INFO, GENERIC_4PTS, [atMost(3)], AI_ALL_ONE);

/* -------------------------------------------------- calibration tests */

add('CAL-4 full', 'CAL', P1B_INFO, join(CAL4_1, CAL4_2), [atLeast(3)]);
add('CAL-4 one point', 'CAL', P1B_INFO, CAL4_1, [atMost(2)]);
add('CAL-4 generic', 'CAL', P1B_INFO, GENERIC_CAL4, [atMost(1)]);
add('CAL-6 full', 'CAL', P1C_INFO, join(CAL6_1, CAL6_2), [atLeast(5)]);
add('CAL-6 one point', 'CAL', P1C_INFO, CAL6_1, [atMost(3)]);
add('CAL-8 full', 'CAL', P1D_INFO, join(CAL8_1, CAL8_2, CAL8_3, CAL8_4), [atLeast(7)]);
add('CAL-8 no conclusion', 'CAL', P1D_INFO, join(CAL8_1, CAL8_2, CAL8_3), [atMost(6)]);
add('CAL-8 one-sided', 'CAL', P1D_INFO, join(CAL8_1, CAL8_2), [atMost(5)]);
add('CAL-8P2 full', 'CAL', TT_INFO, join(TT_STRONG_1, TT_STRONG_2, TT_STRONG_3, TT_STRONG_4), [atLeast(7)]);
add('CAL-8P2 3 of 4', 'CAL', TT_INFO, join(TT_STRONG_1, TT_STRONG_2, TT_STRONG_3), [atMost(6)]);
add('CAL-8P2 2 of 4', 'CAL', TT_INFO, join(TT_STRONG_1, TT_STRONG_2), [atMost(4)]);
add('CAL-8P2 1 of 4', 'CAL', TT_INFO, TT_STRONG_1, [atMost(2)]);
add('Jayden TT answer', 'CAL', TT_INFO, join(TT_ADV1, TT_ADV2, TT_DIS1), [atMost(6)]);

/* ---------------------------------------------------------------- run */

const rows = [];
let fails = 0;
for (const c of CASES) {
  let r;
  try {
    r = c.ai ? EC.autoMark(c.answer, c.info, c.ai) : EC.autoMark(c.answer, c.info);
  } catch (e) {
    rows.push({ id: c.id, mark: 'THROW', detail: e && e.message });
    fails++;
    continue;
  }
  const detail = [];
  let ok = true;
  if (!BASELINE) {
    for (const chk of c.checks) {
      const res = chk(r);
      if (!res.ok) { ok = false; detail.push(res.detail); }
    }
    if (!ok) fails++;
  }
  rows.push({ id: c.id, mark: r.totalScore + '/' + r.maxMarks, level: r.level, ok, detail: detail.join('; '), notes: r.examinerNotes || '' });
}

const width = Math.max.apply(null, rows.map(r => r.id.length)) + 2;
for (const r of rows) {
  const status = BASELINE ? '     ' : (r.ok ? 'PASS ' : 'FAIL ');
  console.log(status + r.id.padEnd(width) + String(r.mark).padEnd(7) + (r.level || ''));
  if (r.detail) console.log('       -> ' + r.detail);
}

if (BASELINE) {
  console.log('\n[baseline mode] ' + rows.length + ' cases printed, no assertions run.');
  process.exit(0);
}

console.log('\n' + (CASES.length - fails) + '/' + CASES.length + ' passed, ' + fails + ' failed.');
if (fails) {
  console.log('\nExaminer notes for failing cases:');
  for (const r of rows) { if (!r.ok) console.log('\n### ' + r.id + ' (' + r.mark + ')\n' + r.notes); }
}
process.exit(fails ? 1 : 0);
