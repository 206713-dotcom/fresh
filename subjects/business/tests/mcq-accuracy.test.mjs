/* MCQ accuracy pair (ecbiz_mcq_acc_answered / ecbiz_mcq_acc_correct).
 * The percentage on My progress must come from this pair — written through one
 * helper, once per countable answer — never from the lifetime counters, which
 * are far older than mcq_correct and would show nonsense like 1/101 = 1%.
 * Practice rounds count on both sides of the pair; the lifetime mcq_correct
 * counter still excludes them. */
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

test('seeded old history: a correct drill answer shows 100% (1/1), never 1%', async () => {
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
  assert.match(line, /101 answered in drills, challenges and boss battles, 1 correct · 100% accuracy \(1\/1 since this update\)/);
  assert.doesNotMatch(line, /\(1%\)/, 'must not show the old 1/101 = 1% figure');
  assert.doesNotMatch(line, /\b1% accuracy/, 'must not show 1% accuracy');
});

test('a correct Practice round moves both accuracy counters', async () => {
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
  assert.equal(h.localStorage.getItem('ecbiz_mcq_correct'), null, 'the lifetime correct counter still excludes practice');

  const host2 = addHost(h);
  h.window.BizTools.render('progress', host2, '');
  assert.match(readLine(host2), /100% accuracy \(1\/1 since this update\)/);
});

test('a fresh profile shows no percentage at all', () => {
  const h = newSandbox();
  h.run(TOOLS);

  const host = addHost(h);
  h.window.BizTools.render('progress', host, '');
  const line = readLine(host);

  assert.match(line, /0 answered in drills, challenges and boss battles, 0 correct/);
  assert.doesNotMatch(line, /%/, 'no percentage without any attempts');
});

test('the accuracy pair is written only through one helper, once per answer', () => {
  /* tools.js helper: answered always increments, correct only under if (ok) */
  const hStart = toolsSrc.indexOf('const bumpAccuracy = ok =>');
  assert.ok(hStart > -1, 'tools.js defines the bumpAccuracy helper');
  const hEnd = toolsSrc.indexOf('};', hStart) + 2;
  const helper = toolsSrc.slice(hStart, hEnd);
  assert.match(helper, /S\.set\('mcq_acc_answered'/, 'answered always increments');
  assert.match(helper, /if \(ok\) S\.set\('mcq_acc_correct'/, 'correct increments only when ok');

  /* no other code path writes either key in tools.js */
  assert.equal(toolsSrc.split("S.set('mcq_acc_").length - 1, 2, 'the pair is written only inside the helper');
  assert.equal(toolsSrc.slice(0, hStart).split("S.set('mcq_acc_").length - 1, 0, 'no writes before the helper');
  assert.equal(toolsSrc.slice(hEnd).split("S.set('mcq_acc_").length - 1, 0, 'no writes after the helper');

  /* drill answer() — the drill page's next() is not the first in the file, so
     bound the slice by the next occurrence after this function's start */
  const drillStart = toolsSrc.indexOf('function answer(k)');
  const drillEnd = toolsSrc.indexOf('function next()', drillStart);
  const drill = toolsSrc.slice(drillStart, drillEnd > drillStart ? drillEnd : drillStart + 800);
  assert.match(drill, /bumpAccuracy\(ok\)/, 'drill answer bumps accuracy');

  /* quiz submit(): called unconditionally, never gated on practice */
  const submit = toolsSrc.slice(toolsSrc.indexOf('function submit(i)'), toolsSrc.indexOf('const barTone'));
  assert.match(submit, /bumpAccuracy\(ok\)/, 'quiz submit bumps accuracy');
  assert.doesNotMatch(submit, /if \(ok && st\.type !== 'practice'\) bumpAccuracy/, 'practice answers are not excluded from accuracy');

  /* tools.js boss resolve(): exactly one call in each answer branch */
  const resolve = toolsSrc.slice(toolsSrc.indexOf('function resolve(k)'), toolsSrc.indexOf('function cont()'));
  assert.match(resolve, /bumpAccuracy\(true\)/, 'boss correct branch bumps accuracy');
  assert.match(resolve, /bumpAccuracy\(false\)/, 'boss wrong branch bumps accuracy');
  assert.equal(resolve.split('bumpAccuracy(').length - 1, 2, 'one call per boss answer branch');

  /* boss-canvas.js answerQuestion(): one call driven by the correct flag */
  const canvasStart = bossSrc.indexOf('function answerQuestion(st, idx)');
  assert.ok(canvasStart > -1, 'boss-canvas defines answerQuestion');
  const canvas = bossSrc.slice(canvasStart, canvasStart + 1200);
  assert.match(canvas, /bumpAccuracy\(/, 'canvas answer bumps accuracy');
  assert.equal(canvas.split('bumpAccuracy(').length - 1, 1, 'one accuracy call per canvas answer');

  /* boss-canvas.js writes the pair only through its own helper */
  const cStart = bossSrc.indexOf('function bumpAccuracy(ok)');
  assert.ok(cStart > -1, 'boss-canvas defines its helper');
  const cEnd = bossSrc.indexOf('}', cStart) + 1;
  const cHelper = bossSrc.slice(cStart, cEnd);
  assert.match(cHelper, /storeSet\('mcq_acc_answered'/, 'canvas answered always increments');
  assert.match(cHelper, /if \(ok\) storeSet\('mcq_acc_correct'/, 'canvas correct only when ok');
  assert.equal(bossSrc.split("storeSet('mcq_acc_").length - 1, 2, 'canvas pair written only in the helper');
});

test('old visitors keep their lifetime count and no pair is created', () => {
  const h = newSandbox({ ecbiz_mcq_completed: '100', ecbiz_mcq_correct: '9' });
  h.run(TOOLS);

  const host = addHost(h);
  h.window.BizTools.render('progress', host, '');
  const line = readLine(host);

  assert.match(line, /100 answered in drills, challenges and boss battles, 9 correct/);
  assert.doesNotMatch(line, /%/, 'no percentage without an accuracy pair');
  assert.equal(h.localStorage.getItem('ecbiz_mcq_acc_answered'), null, 'rendering must not create the pair');
  assert.equal(h.localStorage.getItem('ecbiz_mcq_acc_correct'), null);
});
