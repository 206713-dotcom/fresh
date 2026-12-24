/* MCQ correct-answer counter (ecbiz_mcq_correct).
 * Every MCQ answer is written through the one BizMcq recorder in tools.js: it
 * bumps ecbiz_mcq_completed alongside ecbiz_mcq_correct (one flag drives both,
 * so a correct practice round counts too) and keeps the accuracy pair. The
 * progress card's big number is the total answered; the grey line is exactly
 * "X correct, Y% accuracy", with BOTH the count and the percentage taken from
 * the same two fields — correct over completed, rounded. The accuracy pair
 * feeds nothing on the card. Visitors with nothing answered see 0 correct
 * with no percentage at all. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { newSandbox } from './fixtures/tools-dom.mjs';

const site = new URL('../learn/site/', import.meta.url);
const TOOLS = new URL('tools.js', site);
const BOSS = new URL('boss-canvas.js', site);
const toolsSrc = existsSync(TOOLS) ? readFileSync(TOOLS, 'utf8') : '';
const bossSrc = existsSync(BOSS) ? readFileSync(BOSS, 'utf8') : '';

const QUESTIONS = Array.from({ length: 4 }, (_, i) => ({
  id: 'U1_TEST_' + i, question: 'Question ' + i, section: '1',
  chapter: '1.1 Business activity',
  options: { A: 'a', B: 'b', C: 'c', D: 'd' }, correctOption: 'A',
  explanation: { correct_reason: 'because' },
}));
const flush = () => new Promise(resolve => setTimeout(resolve, 0));

function renderProgress(seed) {
  const h = newSandbox(seed);
  h.run(TOOLS);
  const host = h.document.body.appendChild(h.document.createElement('div'));
  h.window.BizTools.render('progress', host, '');
  return { h, host };
}
const readStat = host => {
  const stat = host.querySelectorAll('.bt-stat').find(n => /Multiple choice/.test(n.textContent));
  assert.ok(stat, 'Multiple choice stat exists');
  return stat;
};
const readLine = host => readStat(host).textContent;

test('the percentage comes from the same two fields as the count', () => {
  const { host } = renderProgress({ ecbiz_mcq_completed: '12', ecbiz_mcq_correct: '9' });
  const stat = readStat(host);
  assert.equal(stat.querySelector('b').textContent, '12', 'the big number is the total answered');
  assert.match(readLine(host), /MCQs answered · 9 correct, 75% accuracy/,
    '9 over 12, rounded — no separate pair needed');
});

test('the accuracy pair does not drive the card', () => {
  /* The v2 flag is pre-set, so the migration (which would reconcile the two
     correct counters to the higher value) does not run: the divergence stays
     and the card must still divide the counter it displays. */
  const { host } = renderProgress({
    ecbiz_mcq_completed: '12', ecbiz_mcq_correct: '9',
    ecbiz_mcq_acc_answered: '12', ecbiz_mcq_acc_correct: '12',
    ecbiz_mcq_migrated_v2: 'true',
  });
  assert.match(readLine(host), /MCQs answered · 9 correct, 75% accuracy/,
    'the card must not mix the pair in: 9/12 = 75%, never the pair 12/12');
});

test('an old visitor with no mcq_correct key sees 0 correct and a real 0%', () => {
  const { host } = renderProgress({ ecbiz_mcq_completed: '12' });
  const line = readLine(host);
  assert.match(line, /MCQs answered · 0 correct, 0% accuracy/,
    '0 over 12 answered is a real 0%, not an invented one');
});

test('a zero correct count earns a real 0% over the answered total', () => {
  const { host } = renderProgress({
    ecbiz_mcq_completed: '12', ecbiz_mcq_correct: '0',
    ecbiz_mcq_acc_answered: '12', ecbiz_mcq_acc_correct: '0',
  });
  assert.match(readLine(host), /MCQs answered · 0 correct, 0% accuracy/);
});

test('the progress CSV contains the same line', async () => {
  const { h, host } = renderProgress({
    ecbiz_mcq_completed: '12', ecbiz_mcq_correct: '9',
    ecbiz_mcq_acc_answered: '12', ecbiz_mcq_acc_correct: '9',
  });
  const button = host.querySelectorAll('[data-bt="csv"]')[0];
  assert.ok(button, 'CSV button exists');
  button.click();
  await flush(); await flush();
  const csv = h.blobs.filter(b => b && b.text).map(b => b.text).join('');
  assert.match(csv, /9 correct, 75% accuracy/);
});

test('a correct drill answer increments both counters once; a wrong answer only the completed counter', async () => {
  const h = newSandbox();
  h.sandbox.fetch = () => Promise.resolve({ ok: true, json: () => Promise.resolve(QUESTIONS) });
  h.run(TOOLS);
  const host = h.document.body.appendChild(h.document.createElement('div'));
  h.window.BizTools.render('drill', host, '1');
  await flush(); await flush(); await flush();

  const correct = host.querySelectorAll('[data-bt="answer"]')[0];
  assert.equal(correct.getAttribute('data-k'), 'A', 'first option is the correct one');
  correct.click();
  assert.equal(h.localStorage.getItem('ecbiz_mcq_completed'), '1');
  assert.equal(h.localStorage.getItem('ecbiz_mcq_correct'), '1');
  assert.equal(h.localStorage.getItem('ecbiz_mcq_acc_answered'), '1');
  assert.equal(h.localStorage.getItem('ecbiz_mcq_acc_correct'), '1');
  correct.click(); // disabled/ignored after answering
  assert.equal(h.localStorage.getItem('ecbiz_mcq_completed'), '1', 'not counted twice');
  assert.equal(h.localStorage.getItem('ecbiz_mcq_correct'), '1');
  assert.equal(h.localStorage.getItem('ecbiz_mcq_acc_answered'), '1', 'not counted twice');
  assert.equal(h.localStorage.getItem('ecbiz_mcq_acc_correct'), '1');

  const next = host.querySelectorAll('[data-bt="next"]')[0];
  assert.ok(next, 'Next question button exists');
  next.click();
  await flush();
  const wrong = host.querySelectorAll('[data-bt="answer"]').find(b => b.getAttribute('data-k') === 'B');
  assert.ok(wrong, 'a wrong option is available');
  wrong.click();
  assert.equal(h.localStorage.getItem('ecbiz_mcq_completed'), '2');
  assert.equal(h.localStorage.getItem('ecbiz_mcq_correct'), '1', 'wrong answer does not bump correct');
  assert.equal(h.localStorage.getItem('ecbiz_mcq_acc_answered'), '2');
  assert.equal(h.localStorage.getItem('ecbiz_mcq_acc_correct'), '1', 'wrong answer does not bump acc_correct');
});

test('every MCQ answer is written through the one BizMcq recorder', () => {
  /* tools.js defines the recorder and exports it for the other surfaces */
  const bStart = toolsSrc.indexOf('const BizMcq = {');
  assert.ok(bStart > -1, 'tools.js defines the BizMcq recorder');
  assert.match(toolsSrc, /window\.BizMcq = BizMcq;/, 'the recorder is exported for the other surfaces');
  const bEnd = toolsSrc.indexOf('(function migrateMcqLedger', bStart);
  const recorder = toolsSrc.slice(bStart, bEnd > bStart ? bEnd : bStart + 900);
  assert.match(recorder, /S\.set\('mcq_completed'/, 'completed always increments');
  assert.match(recorder, /if \(ok\) S\.set\('mcq_correct'/, 'correct increments only on success');
  assert.match(recorder, /S\.set\('mcq_acc_answered'/, 'acc_answered always increments');
  assert.match(recorder, /if \(ok\) S\.set\('mcq_acc_correct'/, 'acc_correct increments only on success');
  assert.match(recorder, /S\.set\('mcq_by_source'/, 'per-source counters are kept');
  assert.match(recorder, /S\.set\('mcq_wrong'/, 'wrong answers are rewritten in the wrong bank');
});

test('each surface on the tools.js page reports through the recorder once per answer', () => {
  /* drill answer() — the drill page's next() is not the first in the file, so
     bound the slice by the next occurrence after this function's start */
  const drillStart = toolsSrc.indexOf('function answer(k)');
  const drillEnd = toolsSrc.indexOf('function next()', drillStart);
  const drill = toolsSrc.slice(drillStart, drillEnd > drillStart ? drillEnd : drillStart + 800);
  assert.equal(drill.split('window.BizMcq.record(').length - 1, 1, 'drill answers go through the recorder once');
  assert.match(drill, /BizMcq\.record\(\{ correct: ok, source: 'drill', qid: q\.id \}/, 'drill tags its source');
  assert.match(drill, /else \{ bumpCompleted\(\); if \(ok\) bumpCorrect\(\); bumpAccuracy\(ok\); \}/,
    'the old bumps remain as the fallback');

  /* challenge submit(): one flag drives both counters, practice rounds included */
  const submit = toolsSrc.slice(toolsSrc.indexOf('function submit(i)'), toolsSrc.indexOf('const barTone'));
  assert.equal(submit.split('window.BizMcq.record(').length - 1, 1, 'challenge answers go through the recorder once');
  assert.match(submit, /BizMcq\.record\(\{ correct: ok, source: 'challenge'/,
    'a correct practice round now counts in the lifetime correct counter too');
  assert.match(submit, /else \{ bumpCompleted\(\); if \(ok && st\.type !== 'practice'\) bumpCorrect\(\); bumpAccuracy\(ok\); \}/,
    'the fallback keeps the old practice exclusion');

  /* tools.js boss resolve(): exactly one record in each answer branch */
  const resolve = toolsSrc.slice(toolsSrc.indexOf('function resolve(k)'), toolsSrc.indexOf('function cont()'));
  assert.equal(resolve.split('window.BizMcq.record(').length - 1, 2, 'one record per boss answer branch');
  assert.match(resolve, /BizMcq\.record\(\{ correct: true, source: 'boss'/, 'boss correct answers are recorded');
  assert.match(resolve, /BizMcq\.record\(\{ correct: false, source: 'boss'/, 'boss wrong answers are recorded');
});

test('boss-canvas answers through the recorder with the old bumps as fallback', () => {
  const canvasStart = bossSrc.indexOf('function answerQuestion(st, idx)');
  assert.ok(canvasStart > -1, 'boss-canvas defines answerQuestion');
  const canvas = bossSrc.slice(canvasStart, canvasStart + 1400);
  assert.equal(canvas.split('window.BizMcq.record(').length - 1, 1, 'one recorder call per canvas answer');
  assert.match(canvas, /BizMcq\.record\(\{ correct: correct, source: 'boss'/);
  assert.match(canvas, /else \{ bumpCompleted\(\); if \(correct\) bumpCorrect\(\); bumpAccuracy\(correct\); \}/,
    'the old bumps remain as the fallback');
  /* bumpAccuracy is defined once and called only inside that fallback */
  assert.equal(bossSrc.split('bumpAccuracy(').length - 1, 2,
    'bumpAccuracy appears exactly once outside the fallback (its definition)');
});
