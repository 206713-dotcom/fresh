/* MCQ correct-answer counter (ecbiz_mcq_correct).
 * Drill/challenge/boss answers bump it alongside ecbiz_mcq_completed; practice
 * rounds and wrong answers do not. Progress and CSV show the same line, and
 * visitors with no stored value see 0 correct with no invented percentage. */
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
const readLine = host => {
  const stat = host.querySelectorAll('.bt-stat').find(n => /Multiple choice/.test(n.textContent));
  assert.ok(stat, 'Multiple choice stat exists');
  return stat.textContent;
};

test('a stored lifetime count with no accuracy pair shows no percentage', () => {
  const { host } = renderProgress({ ecbiz_mcq_completed: '12', ecbiz_mcq_correct: '9' });
  const line = readLine(host);
  assert.match(line, /12 answered in drills, challenges and boss battles, 9 correct/);
  assert.doesNotMatch(line, /%/, 'lifetime counters alone can no longer produce a percentage');
});

test('a stored accuracy pair supplies the percentage', () => {
  const { host } = renderProgress({
    ecbiz_mcq_completed: '12', ecbiz_mcq_correct: '9',
    ecbiz_mcq_acc_answered: '12', ecbiz_mcq_acc_correct: '9',
  });
  assert.match(readLine(host), /9 correct · 75% accuracy \(9\/12 since this update\)/);
});

test('an old visitor with no mcq_correct key sees 0 correct and no fake percentage', () => {
  const { host } = renderProgress({ ecbiz_mcq_completed: '12' });
  const line = readLine(host);
  assert.match(line, /12 answered in drills, challenges and boss battles, 0 correct/);
  assert.doesNotMatch(line, /%/, 'no percentage when no value was ever stored');
});

test('a stored zero in the accuracy pair is a real value and earns a real 0%', () => {
  const { host } = renderProgress({
    ecbiz_mcq_completed: '12', ecbiz_mcq_correct: '0',
    ecbiz_mcq_acc_answered: '12', ecbiz_mcq_acc_correct: '0',
  });
  assert.match(readLine(host), /0 correct · 0% accuracy \(0\/12 since this update\)/);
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
  assert.match(csv, /12 answered in drills, challenges and boss battles, 9 correct · 75% accuracy \(9\/12 since this update\)/);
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
  correct.click(); // disabled/ignored after answering
  assert.equal(h.localStorage.getItem('ecbiz_mcq_completed'), '1', 'not counted twice');
  assert.equal(h.localStorage.getItem('ecbiz_mcq_correct'), '1');

  const next = host.querySelectorAll('[data-bt="next"]')[0];
  assert.ok(next, 'Next question button exists');
  next.click();
  await flush();
  const wrong = host.querySelectorAll('[data-bt="answer"]').find(b => b.getAttribute('data-k') === 'B');
  assert.ok(wrong, 'a wrong option is available');
  wrong.click();
  assert.equal(h.localStorage.getItem('ecbiz_mcq_completed'), '2');
  assert.equal(h.localStorage.getItem('ecbiz_mcq_correct'), '1', 'wrong answer does not bump correct');
});

test('bumpCorrect writes through the same ecbiz_ store key shape', () => {
  assert.match(toolsSrc, /const bumpCorrect = \(\) => S\.set\('mcq_correct', num\(S\.get\('mcq_correct', 0\)\) \+ 1\)/);
  assert.match(bossSrc, /function bumpCorrect\(\) \{ storeSet\('mcq_correct', toInt\(storeGet\('mcq_correct', 0\), 0\) \+ 1\); \}/);
});

test('challenge bumps correct only on success and never on practice rounds', () => {
  const submit = toolsSrc.slice(toolsSrc.indexOf('function submit(i)'), toolsSrc.indexOf('const barTone'));
  assert.match(submit, /bumpCompleted\(\); if \(ok && st\.type !== 'practice'\) bumpCorrect\(\);/,
    'challenge counts correct answers but excludes practice rounds');
});

test('boss counts correct answers once per question in both boss implementations', () => {
  const toolsBoss = toolsSrc.slice(toolsSrc.indexOf('function resolve(k)'), toolsSrc.indexOf('function cont()'));
  assert.match(toolsBoss, /if \(ok\) \{[\s\S]*?bumpCompleted\(\); bumpCorrect\(\);/);
  assert.doesNotMatch(toolsBoss.slice(toolsBoss.indexOf('} else {')), /bumpCorrect\(\)/,
    'wrong boss answers do not bump correct');
  const canvasAnswer = bossSrc.slice(bossSrc.indexOf('function answerQuestion(st, idx)'), bossSrc.indexOf('function answerQuestion') + 1200);
  assert.match(canvasAnswer, /bumpCompleted\(\);\s*\n\s*if \(correct\) \{\s*\n\s*bumpCorrect\(\);/);
});
