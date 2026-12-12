/* MCQ accuracy pair (ecbiz_mcq_acc_answered / ecbiz_mcq_acc_correct).
 * The pair is written through the one BizMcq recorder in tools.js, once per
 * countable answer. The progress CARD no longer reads it: both the count and
 * the percentage there come from the same two fields, ecbiz_mcq_completed and
 * ecbiz_mcq_correct (1/101 = 1% is the honest figure). The pair keeps moving
 * with every answer — the recorder drives it and the lifetime counter with
 * one flag, and the v2 migration reconciles the two correct counters to the
 * higher value, so they stay equal. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { newSandbox } from './fixtures/tools-dom.mjs';

const site = new URL('../learn/site/', import.meta.url);
const TOOLS = new URL('tools.js', site);
const BOSS = new URL('boss-canvas.js', site);
const toolsSrc = existsSync(TOOLS) ? readFileSync(TOOLS, 'utf8') : '';
const bossSrc = existsSync(BOSS) ? readFileSync(BOSS, 'utf8') : '';

/* One shape serves both pages: drill reads options/correctOption, and the quiz
   card now shows the question's own four options (shuffled) too. Every fixture
   question has the same four option texts and correct option 'A' = 'a', so the
   card always contains 'a' exactly once and the tests click that one. */
const QUESTIONS = Array.from({ length: 4 }, (_, i) => ({
  id: 'U1_TEST_' + i, question: 'Question ' + i, section: '1',
  chapter: '1.1 Business activity',
  options: { A: 'a', B: 'b', C: 'c', D: 'd' },
  correctOption: 'A', correctAnswer: 'a', questionType: '2-Mark',
  explanation: { correct_reason: 'because' },
}));
const flush = () => new Promise(resolve => setTimeout(resolve, 0));

const stubFetch = h => {
  h.sandbox.fetch = url => Promise.resolve({
    ok: true,
    json: () => Promise.resolve(/mcq-section1\.json/.test(String(url)) ? QUESTIONS : []),
  });
  /* tools.js reduceMotion() calls the bare matchMedia global; the fixture only
     sets window.matchMedia. Supply it so a correct answer's confetti is safe. */
  h.sandbox.matchMedia = () => ({ matches: false });
};
const addHost = h => h.document.body.appendChild(h.document.createElement('div'));
const readLine = host => {
  const stat = host.querySelectorAll('.bt-stat').find(n => /Multiple choice/.test(n.textContent));
  assert.ok(stat, 'Multiple choice stat exists');
  return stat.textContent;
};

test('seeded old history: count and percentage share one ledger (1/101 = 1%, never the pair)', async () => {
  const h = newSandbox({ ecbiz_mcq_completed: '100' });
  stubFetch(h);
  h.run(TOOLS);

  const host = addHost(h);
  h.window.BizTools.render('drill', host, '1');
  await flush(); await flush(); await flush();

  const correct = host.querySelectorAll('[data-bt="answer"]')[0];
  assert.ok(correct, 'a drill option is rendered');
  assert.equal(correct.getAttribute('data-k'), 'A', 'the first option is the correct one');
  correct.click();

  assert.equal(h.localStorage.getItem('ecbiz_mcq_completed'), '101', 'lifetime counter keeps counting');
  assert.equal(h.localStorage.getItem('ecbiz_mcq_acc_answered'), '1');
  assert.equal(h.localStorage.getItem('ecbiz_mcq_acc_correct'), '1');

  const host2 = addHost(h);
  h.window.BizTools.render('progress', host2, '');
  const line = readLine(host2);
  assert.match(line, /MCQs answered · 1 correct, 1% accuracy/,
    'the card divides the same counter it shows: 1 over 101, rounded');
  assert.doesNotMatch(line, /\b100% accuracy/,
    'the pair (1/1 = 100%) must not leak into the card');
});

test('a correct Practice round moves the accuracy pair and the lifetime counters', async () => {
  const h = newSandbox();
  stubFetch(h);
  h.run(TOOLS);

  const host = addHost(h);
  h.window.BizTools.render('quiz', host, '');
  await flush(); await flush(); await flush();

  const practice = host.querySelectorAll('[data-bt="type"]').find(b => b.getAttribute('data-v') === 'practice');
  assert.ok(practice, 'Practice segment exists');
  practice.click();

  const reveal = host.querySelector('[data-bt="reveal"]');
  assert.ok(reveal, 'Start the clock button exists');
  reveal.click();

  const opts = host.querySelectorAll('[data-bt="opt"]');
  assert.equal(opts.length, 4, 'the four bank options are rendered');
  /* The card carries the question's own four options, shuffled, so the correct
     one is no longer the only option (or always slot 0). The fixture's correct
     option text is 'a'; click that one wherever it landed. */
  const correct = opts.find(o => {
    const span = o.querySelector('span');
    return span && span.textContent.trim() === 'a';
  });
  assert.ok(correct, 'the correct option (a) is on the card');
  correct.click();

  assert.equal(h.localStorage.getItem('ecbiz_mcq_acc_answered'), '1');
  assert.equal(h.localStorage.getItem('ecbiz_mcq_acc_correct'), '1', 'a correct practice answer counts on both sides');
  assert.equal(h.localStorage.getItem('ecbiz_mcq_completed'), '1');
  assert.equal(h.localStorage.getItem('ecbiz_mcq_correct'), '1',
    'a correct practice answer now also counts in the lifetime correct counter (one flag drives both)');

  const host2 = addHost(h);
  h.window.BizTools.render('progress', host2, '');
  assert.match(readLine(host2), /MCQs answered · 1 correct, 100% accuracy/);
});

test('a fresh profile shows no percentage at all', () => {
  const h = newSandbox();
  h.run(TOOLS);

  const host = addHost(h);
  h.window.BizTools.render('progress', host, '');
  const line = readLine(host);

  assert.match(line, /MCQs answered · 0 correct/);
  assert.doesNotMatch(line, /%/, 'no percentage without any attempts');
});

test('the accuracy pair is written only through the one recorder, once per answer', () => {
  /* tools.js recorder: answered always increments, correct only under if (ok) */
  const bStart = toolsSrc.indexOf('const BizMcq = {');
  assert.ok(bStart > -1, 'tools.js defines the BizMcq recorder');
  assert.match(toolsSrc, /window\.BizMcq = BizMcq;/, 'the recorder is exported for the other surfaces');
  const bEnd = toolsSrc.indexOf('(function migrateMcqLedger', bStart);
  const recorder = toolsSrc.slice(bStart, bEnd > bStart ? bEnd : bStart + 900);
  assert.match(recorder, /S\.set\('mcq_acc_answered'/, 'answered always increments');
  assert.match(recorder, /if \(ok\) S\.set\('mcq_acc_correct'/, 'correct increments only when ok');

  /* no other code path writes either key in tools.js beyond the recorder, the
     legacy fallback helper it supersedes, the one-time migration that only
     raises the pair to the old biz.stats counts, and the same migration's
     reconcile-to-the-higher-value pass (2 + 2 + 2 + 1 writes) */
  assert.equal(toolsSrc.split("S.set('mcq_acc_").length - 1, 7,
    'the pair is written only inside the recorder, the old bumpAccuracy helper and the migration');

  /* drill answer() — the drill page's next() is not the first in the file, so
     bound the slice by the next occurrence after this function's start */
  const drillStart = toolsSrc.indexOf('function answer(k)');
  const drillEnd = toolsSrc.indexOf('function next()', drillStart);
  const drill = toolsSrc.slice(drillStart, drillEnd > drillStart ? drillEnd : drillStart + 800);
  assert.equal(drill.split('window.BizMcq.record(').length - 1, 1, 'one recorder call per drill answer');
  assert.match(drill, /source: 'drill'/, 'drill tags its source');

  /* quiz submit(): called unconditionally, never gated on practice */
  const submit = toolsSrc.slice(toolsSrc.indexOf('function submit(i)'), toolsSrc.indexOf('const barTone'));
  assert.equal(submit.split('window.BizMcq.record(').length - 1, 1, 'one recorder call per quiz answer');
  assert.match(submit, /BizMcq\.record\(\{ correct: ok, source: 'challenge'/,
    'practice answers are not excluded from the recorder');

  /* tools.js boss resolve(): exactly one call in each answer branch */
  const resolve = toolsSrc.slice(toolsSrc.indexOf('function resolve(k)'), toolsSrc.indexOf('function cont()'));
  assert.equal(resolve.split('window.BizMcq.record(').length - 1, 2, 'one recorder call per boss answer branch');
  assert.match(resolve, /source: 'boss'/, 'boss tags its source');

  /* boss-canvas.js answerQuestion(): one recorder call, with the old helper as
     the guarded fallback; the helper writes the pair exactly once per answer */
  const canvasStart = bossSrc.indexOf('function answerQuestion(st, idx)');
  assert.ok(canvasStart > -1, 'boss-canvas defines answerQuestion');
  const canvas = bossSrc.slice(canvasStart, canvasStart + 1400);
  assert.equal(canvas.split('window.BizMcq.record(').length - 1, 1, 'one recorder call per canvas answer');
  assert.match(canvas, /else \{ bumpCompleted\(\); if \(correct\) bumpCorrect\(\); bumpAccuracy\(correct\); \}/,
    'the old bumps remain as the fallback');
  assert.equal(bossSrc.split('bumpAccuracy(').length - 1, 2,
    'bumpAccuracy appears exactly once outside the fallback (its definition)');

  /* boss-canvas.js writes the pair only through its own helper */
  const cStart = bossSrc.indexOf('function bumpAccuracy(ok)');
  assert.ok(cStart > -1, 'boss-canvas defines its helper');
  const cEnd = bossSrc.indexOf('}', cStart) + 1;
  const cHelper = bossSrc.slice(cStart, cEnd);
  assert.match(cHelper, /storeSet\('mcq_acc_answered'/, 'canvas answered always increments');
  assert.match(cHelper, /if \(ok\) storeSet\('mcq_acc_correct'/, 'canvas correct only when ok');
  assert.equal(bossSrc.split("storeSet('mcq_acc_").length - 1, 2, 'canvas pair written only in the helper');
});

test('old visitors keep their lifetime count and the card never creates the pair', () => {
  const h = newSandbox({ ecbiz_mcq_completed: '100', ecbiz_mcq_correct: '9' });
  h.run(TOOLS);

  const host = addHost(h);
  h.window.BizTools.render('progress', host, '');
  const line = readLine(host);

  assert.match(line, /MCQs answered · 9 correct, 9% accuracy/,
    'the percentage comes from the same lifetime pair: 9 over 100');
  assert.equal(h.localStorage.getItem('ecbiz_mcq_acc_answered'), null,
    'nothing here creates the answered side of the pair');
  assert.equal(h.localStorage.getItem('ecbiz_mcq_acc_correct'), '9',
    'the one-time v2 reconcile copies the lifetime correct count into the pair; the card itself still reads the lifetime pair');
});
