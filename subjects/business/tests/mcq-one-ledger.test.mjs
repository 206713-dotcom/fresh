/* One MCQ ledger for the whole site.
 * A drill answer on the tools page and a lesson-quiz answer on the study site
 * must land in the SAME counters — ecbiz_mcq_completed, ecbiz_mcq_correct and
 * the accuracy pair — through the single BizMcq recorder, with
 * ecbiz_mcq_by_source saying which surface each answer came from. The one-time
 * migration lifts old biz.stats history into the same ledger exactly once and
 * reconciles the two correct counters (the old split ledgers let them drift a
 * few apart) to the higher value, so a returning visitor's progress card shows
 * one correct count whose percentage divides the same total it displays. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { newSandbox } from './fixtures/tools-dom.mjs';

const site = new URL('../learn/site/', import.meta.url);
const TOOLS = new URL('tools.js', site);
const APP = new URL('app.js', site);
const VPLAYER = new URL('vplayer.js', site);
const DIAGNOSTIC = new URL('diagnostic.js', site);
const read = f => readFileSync(f, 'utf8');

/* Same fixture bank as mcq-correct.test.mjs: correctOption 'A' is always the
   first rendered option in the drill. */
const QUESTIONS = Array.from({ length: 4 }, (_, i) => ({
  id: 'U1_TEST_' + i, question: 'Question ' + i, section: '1',
  chapter: '1.1 Business activity',
  options: { A: 'a', B: 'b', C: 'c', D: 'd' }, correctOption: 'A',
  explanation: { correct_reason: 'because' },
}));
const flush = () => new Promise(resolve => setTimeout(resolve, 0));

test('a drill answer and a lesson-quiz answer land in the same ledger', async () => {
  const h = newSandbox();
  h.sandbox.fetch = () => Promise.resolve({ ok: true, json: () => Promise.resolve(QUESTIONS) });
  /* tools.js reduceMotion() calls the bare matchMedia global; supply it so a
     correct answer's confetti is safe. */
  h.sandbox.matchMedia = () => ({ matches: false });
  h.run(TOOLS);

  /* The drill half: a correct answer through the rendered drill page. */
  const host = h.document.body.appendChild(h.document.createElement('div'));
  h.window.BizTools.render('drill', host, '1');
  await flush(); await flush(); await flush();

  const correct = host.querySelectorAll('[data-bt="answer"]')[0];
  assert.ok(correct, 'a drill option is rendered');
  assert.equal(correct.getAttribute('data-k'), 'A', 'the first option is the correct one');
  correct.click();

  assert.equal(h.localStorage.getItem('ecbiz_mcq_completed'), '1');
  assert.equal(h.localStorage.getItem('ecbiz_mcq_correct'), '1');
  assert.equal(h.localStorage.getItem('ecbiz_mcq_acc_answered'), '1');
  assert.equal(h.localStorage.getItem('ecbiz_mcq_acc_correct'), '1');

  /* The lesson-quiz half: the same ledger through the exported recorder, the
     way app.js reports a lesson quiz answer (a wrong one this time). */
  h.window.BizMcq.record({ correct: false, source: 'lesson', qid: 'U1_TEST_9' });

  assert.equal(h.localStorage.getItem('ecbiz_mcq_completed'), '2', 'both surfaces count in one total');
  assert.equal(h.localStorage.getItem('ecbiz_mcq_correct'), '1', 'the wrong lesson answer does not move correct');
  assert.equal(h.localStorage.getItem('ecbiz_mcq_acc_answered'), '2');
  assert.equal(h.localStorage.getItem('ecbiz_mcq_acc_correct'), '1');
  assert.equal(h.localStorage.getItem('ecbiz_mcq_correct'), h.localStorage.getItem('ecbiz_mcq_acc_correct'),
    'the two correct counters stay equal after every answer');

  const bySource = JSON.parse(h.localStorage.getItem('ecbiz_mcq_by_source'));
  assert.deepEqual(bySource.drill, { answered: 1, correct: 1 }, 'the drill answer is counted for drill');
  assert.deepEqual(bySource.lesson, { answered: 1, correct: 0 }, 'the lesson answer is counted for lesson');

  const wrong = JSON.parse(h.localStorage.getItem('ecbiz_mcq_wrong'));
  assert.equal(wrong['U1_TEST_9'].source, 'lesson',
    'the wrong lesson answer is rewritten in the wrong bank with its source');

  /* The card divides the same total it displays: 1 correct over 2 answered. */
  const hostP = h.document.body.appendChild(h.document.createElement('div'));
  h.window.BizTools.render('progress', hostP, '');
  const stat = hostP.querySelectorAll('.bt-stat').find(n => /Multiple choice/.test(n.textContent));
  assert.ok(stat, 'Multiple choice stat exists');
  assert.equal(stat.querySelector('b').textContent, '2', 'the big number is the total answered');
  assert.match(stat.textContent, /MCQs answered · 1 correct, 50% accuracy/,
    'the displayed percentage is correct over completed, rounded');
});

test('the one-time migration lifts biz.stats history into the ledger once', () => {
  const h = newSandbox({ 'biz.stats': JSON.stringify({ c: 5, cr: 2 }) });
  h.run(TOOLS);

  assert.equal(h.localStorage.getItem('ecbiz_mcq_completed'), '5', 'completed is seeded from biz.stats.c');
  assert.equal(h.localStorage.getItem('ecbiz_mcq_correct'), '2', 'correct is seeded from biz.stats.cr');
  assert.equal(h.localStorage.getItem('ecbiz_mcq_acc_answered'), '5');
  assert.equal(h.localStorage.getItem('ecbiz_mcq_acc_correct'), '2');
  assert.ok(h.localStorage.getItem('ecbiz_mcq_migrated_v2'), 'the migration is marked as done');

  /* The progress card shows the migrated history, not 0. */
  const host = h.document.body.appendChild(h.document.createElement('div'));
  h.window.BizTools.render('progress', host, '');
  const stat = host.querySelectorAll('.bt-stat').find(n => /Multiple choice/.test(n.textContent));
  assert.ok(stat, 'Multiple choice stat exists');
  assert.equal(stat.querySelector('b').textContent, '5', 'the card shows the migrated total, not 0');
  assert.match(stat.textContent, /MCQs answered · 2 correct, 40% accuracy/);

  /* Reloading the page re-runs tools.js; the guard must not double the counts. */
  h.run(TOOLS);
  assert.equal(h.localStorage.getItem('ecbiz_mcq_completed'), '5', 'the migration never double counts');
  assert.equal(h.localStorage.getItem('ecbiz_mcq_correct'), '2', 'the migration never double counts');
});

test('the v2 migration reconciles the two correct counters once', () => {
  /* The live shape: the old split ledgers wrote the two correct counts on
     different surfaces, so they sat a few apart (218 vs 221 under 236
     answered), with the v1 flag already set from the first migration. */
  const h = newSandbox({
    ecbiz_mcq_completed: '236', ecbiz_mcq_correct: '218',
    ecbiz_mcq_acc_answered: '236', ecbiz_mcq_acc_correct: '221',
    ecbiz_mcq_migrated_v1: 'true',
  });
  h.run(TOOLS);

  assert.equal(h.localStorage.getItem('ecbiz_mcq_correct'), '221', 'the lower correct counter is raised to the higher');
  assert.equal(h.localStorage.getItem('ecbiz_mcq_acc_correct'), '221', 'the higher one is kept');
  assert.equal(h.localStorage.getItem('ecbiz_mcq_completed'), '236', 'the answered total is untouched');
  assert.equal(h.localStorage.getItem('ecbiz_mcq_acc_answered'), '236', 'the answered pair is untouched');
  assert.ok(h.localStorage.getItem('ecbiz_mcq_migrated_v2'), 'the v2 flag is set');

  /* The card: 221 over 236 rounds to 94. */
  const host = h.document.body.appendChild(h.document.createElement('div'));
  h.window.BizTools.render('progress', host, '');
  const stat = host.querySelectorAll('.bt-stat').find(n => /Multiple choice/.test(n.textContent));
  assert.ok(stat, 'Multiple choice stat exists');
  assert.match(stat.textContent, /MCQs answered · 221 correct, 94% accuracy/,
    '221/236 = 93.6, which rounds to 94 — one count, one percentage');

  /* One more answer: both correct counters move together and stay equal, and
     the percentage recomputes over the new total. */
  h.window.BizMcq.record({ correct: true, source: 'drill', qid: 'U1_TEST_1' });
  assert.equal(h.localStorage.getItem('ecbiz_mcq_correct'), '222');
  assert.equal(h.localStorage.getItem('ecbiz_mcq_acc_correct'), '222');
  assert.equal(h.localStorage.getItem('ecbiz_mcq_completed'), '237');

  /* Reloading twice: the guard holds, nothing drifts or doubles. */
  h.run(TOOLS);
  h.run(TOOLS);
  assert.equal(h.localStorage.getItem('ecbiz_mcq_correct'), '222', 'stable across reloads');
  assert.equal(h.localStorage.getItem('ecbiz_mcq_acc_correct'), '222', 'stable across reloads');
  assert.equal(h.localStorage.getItem('ecbiz_mcq_completed'), '237', 'stable across reloads');
});

test('the v2 migration reconciles in the other direction too', () => {
  const h = newSandbox({
    ecbiz_mcq_completed: '20', ecbiz_mcq_correct: '10',
    ecbiz_mcq_acc_answered: '20', ecbiz_mcq_acc_correct: '8',
    ecbiz_mcq_migrated_v1: 'true',
  });
  h.run(TOOLS);

  assert.equal(h.localStorage.getItem('ecbiz_mcq_correct'), '10', 'the higher lifetime counter is kept');
  assert.equal(h.localStorage.getItem('ecbiz_mcq_acc_correct'), '10', 'the lower pair counter is raised to it');
  const host = h.document.body.appendChild(h.document.createElement('div'));
  h.window.BizTools.render('progress', host, '');
  const stat = host.querySelectorAll('.bt-stat').find(n => /Multiple choice/.test(n.textContent));
  assert.match(stat.textContent, /MCQs answered · 10 correct, 50% accuracy/, '10/20 = 50%');
});

test('every study-site surface reports into the same ledger', () => {
  const appSrc = read(APP), vpSrc = read(VPLAYER), diagSrc = read(DIAGNOSTIC);

  /* app.js markOpts: one recorder call, its source filled in by each caller */
  const mStart = appSrc.indexOf('function markOpts(');
  assert.ok(mStart > -1, 'app.js defines markOpts');
  const markOpts = appSrc.slice(mStart, appSrc.indexOf('\n  }', mStart) + 4);
  assert.ok(markOpts.includes("window.BizMcq.record({ correct: ok, source: source || 'quiz', qid: q.id })"),
    'markOpts reports every answer through the recorder');
  assert.ok(appSrc.includes("markOpts($('#hmQ'), q, pick, 'home');"), 'the home question passes source home');
  assert.ok(appSrc.includes("markOpts(qEl, q, +o.dataset.o, 'quiz')"), 'the quick quiz passes source quiz');
  assert.ok(appSrc.includes("markOpts(qEl, q, +o.dataset.o, 'lesson')"), 'the lesson quiz passes source lesson');

  /* the video recap quiz */
  assert.match(vpSrc, /window\.BizMcq\.record\(\{ correct: ok, source: ["']video["']/,
    'the video recap quiz tags its answers source video');

  /* the diagnostic */
  assert.match(diagSrc, /window\.BizMcq\.record\(\{ correct: ok, source: 'diagnostic'/,
    'the diagnostic tags its answers source diagnostic');
});
