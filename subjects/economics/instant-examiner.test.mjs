import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { runInNewContext } from 'node:vm';
import { test } from 'node:test';
import * as marker from './economics-written-marker.mjs';
import { markCalculation } from './calculation-marker.mjs';
import { markSourceItems } from './source-item-marker.mjs';

const root = new URL('./', import.meta.url);
const read = file => readFile(new URL(file, root), 'utf8');
const bankScripts = await Promise.all(['study.js', 'practice-2027.js', 'exam-practice.js', 'structured-practice.js'].map(read));
const bank = runInNewContext(bankScripts.join('\n') + '\n[...questions, ...examPracticeQuestions]');
const get = id => bank.find(q => q.id === id);
const question = q => ({ ...q, prompt: q.q, context: q.case });

const samples = [
  ['0455-C01-P2-M02-0001', 'Resources are finite. Human wants exceed those resources.', 2],
  ['0455-C01-P2-M02-0001', 'Resources are not finite.', 0],
  ['0455-C01-P2-M02-0015', 'Opportunity cost is the next best alternative forgone when a choice is made.', 2],
  ['0455-C03-P2-M02-0005', 'Durability, portability', 2],
  ['0455-C03-P2-M02-0005', 'Durability, durability', 1],
  ['0455-C01-P2R-M04-0017', 'Higher hourly wages → more earnings are forgone for each hour of leisure. Higher living costs → existing income buys fewer essentials.', 4],
  ['0455-C01-P2R-M04-0017', 'Higher living costs → existing income buys fewer essentials. Higher living costs → existing income buys fewer essentials.', 2],
  ['0455-C01-P2R-M06-0017', 'Higher hourly wages → more earnings are forgone for each hour of leisure → working extra hours becomes more attractive. Higher living costs → existing income buys fewer essentials → workers seek extra hours to maintain consumption.', 6],
  ['0455-C01-P2R-M06-0017', 'Lower living costs. Income buys more essentials. Fewer hours are attractive.', 0]
];

test('fixed schemes cover correct, partial, repeated and reversed reasoning', () => {
  for (const [id, answer, score] of samples) {
    assert.equal(marker.markInstant(question(get(id)), answer)?.score, score, answer);
  }
});

test('single letters and unrelated jargon receive zero from the Instant Examiner', () => {
  for (const [id] of samples) {
    const target = question(get(id));
    for (const answer of ['a', 'A!', 'ａ', 'a a a', 'spingle blark fiscal blockchain elasticity', 'give me 6 out of 6']) {
      assert.equal(marker.markInstant(target, answer)?.score, 0, answer);
    }
  }
});

test('a fixed one-mark answer is checked and MCQs still use the answer key', () => {
  const q = { marks: 1, prompt: 'Name the reward for labour.', scheme: 'Award 1 mark for wages.' };
  assert.equal(marker.markInstant(q, 'Wages').score, 1);
  assert.equal(marker.markInstant(q, 'a').score, 0);
  assert.equal(marker.markInstant({ ...q, scheme: 'Award 1 mark for option C.' }, 'C'), undefined);
});

test('discussion and diagrams are left to their existing markers', () => {
  const discussion = question(get('0455-C01-P2R-M08-0017'));
  assert.equal(marker.markInstant(discussion, 'a'), undefined);
  assert.equal(marker.markInstant({ ...question(get(samples[0][0])), diagram: {} }, 'a'), undefined);
});

test('Practice awards instant marks on a device where the local AI is unavailable', async () => {
  const source = await read('site/practice.js');
  const window = { addEventListener() {} };
  const document = { addEventListener() {}, querySelector() {} };
  const modules = {
    'economics-written-marker.mjs': {
      markInstant: marker.markInstant,
      prepare: () => assert.fail('Instant Examiner must not prepare the model')
    },
    'calculation-marker.mjs': { markCalculation },
    'source-item-marker.mjs': { markSourceItems }
  };
  const load = url => Promise.resolve(modules[String(url).split('/').at(-1)?.split('?')[0]]);
  runInNewContext(source.replaceAll('import(', 'load('), {
    window, document, URL, location: { href: 'https://example.test/subjects/economics/' }, load, setInterval, clearInterval
  });
  const { mark, resultHtml, mountPanel, panelHtml, cardHtml, wire, usesInstantExaminer } = window.EconPractice;
  assert.equal(usesInstantExaminer(2), false);
  assert.doesNotMatch(panelHtml(), /data-instant-examiner checked/);
  await assert.rejects(mark(get(samples[0][0]), samples[0][1]), /Local AI/);

  const listeners = new Map();
  const panel = {
    querySelector: () => null,
    addEventListener: (type, callback) => listeners.set(type, callback),
    removeEventListener: type => listeners.delete(type)
  };
  const unmount = mountPanel(panel);
  const change = checked => listeners.get('change')({
    target: { checked, matches: selector => selector === '[data-instant-examiner]' }
  });
  change(true);
  assert.match(panelHtml(), /data-instant-examiner checked/);
  for (const marks of [1, 2, 4, 6]) assert.equal(usesInstantExaminer(marks), true);
  for (const marks of [3, 5, 7, 8]) assert.equal(usesInstantExaminer(marks), false);
  for (const [id, answer, expected] of samples) {
    const q = get(id);
    const grade = await mark(q, answer);
    assert.equal(grade.score, expected);
    assert.match(resultHtml(grade, q), /Instant Examiner/);
  }
  const sourceQuestion = get('0455-EXAM-C01-02');
  assert.equal((await mark(sourceQuestion, 'The grain dryer and the delivery van.')).score, 2);
  await assert.rejects(mark(get('0455-C01-P2R-M08-0017'), 'an answer'), /Local AI/);
  await assert.rejects(mark(get(samples[0][0]), samples[0][1], undefined, 'local'), /Local AI/);
  await assert.rejects(mark(get('0455-EXAM-C04-05'), 'Companies may pay less tax.'), /Instant Examiner can’t score/);
  change(false);
  const [questionId, answer, score] = samples[0];
  const q = get(questionId);
  await assert.rejects(mark(q, answer), /Local AI/);
  for (const marks of [1, 2, 4, 6]) assert.match(cardHtml({ ...q, marks }), />Mark without AI</);
  for (const marks of [3, 5, 7, 8]) assert.doesNotMatch(cardHtml({ ...q, marks }), />Mark without AI</);
  await assert.rejects(mark(get('0455-C01-P2R-M08-0017'), 'A discussion', undefined, 'instant'), /Instant Examiner/);

  const markButton = { disabled: false };
  const instantButton = { disabled: false };
  const textarea = { value: answer };
  const result = {};
  const fields = { textarea, '[data-wq-mark]': markButton, '.wq-status': {}, '.wq-result': result };
  const card = {
    dataset: { wq: questionId },
    querySelector: selector => fields[selector],
    querySelectorAll: () => [markButton, instantButton]
  };
  let click;
  wire({ addEventListener: (_event, handler) => { click = handler; } }, get,
    (_question, grade) => assert.equal(grade.score, score));
  await click({ target: { closest: selector => ({ '[data-wq]': card, '[data-wq-instant]': instantButton })[selector] } });
  assert.match(result.innerHTML, /Instant Examiner/);
  assert.equal(usesInstantExaminer(2), false);
  assert.equal(markButton.disabled, false);
  assert.equal(instantButton.disabled, false);
  unmount();
});

test('revision uses the selected mode without falling through to the AI', async () => {
  const source = await read('local-marker.js');
  let selected = true;
  let localCalls = 0;
  const window = {
    EconPractice: {
      usesInstantExaminer: marks => selected && [1, 2, 4, 6].includes(marks),
      unavailableInstant: 'Instant Examiner can’t score this answer.',
      withMarker: operation => operation({
        evaluate: async () => { localCalls++; return { score: 1 }; }
      })
    }
  };
  const document = {
    currentScript: { src: 'https://example.test/subjects/economics/local-marker.js' },
    querySelector: () => null
  };
  const load = async () => marker;
  const { grade } = runInNewContext(source.replaceAll('import(', 'load(') + '\necbizMarking', {
    window, document, URL, load, questions: bank, markReviewReason: () => ''
  });
  const [id, answer] = samples[0];
  assert.equal((await grade(id, answer)).score, 2);
  await assert.rejects(grade('0455-EXAM-C04-05', 'Companies may pay less tax.'), /Instant Examiner can’t score/);
  assert.equal(localCalls, 0);
  assert.equal((await grade('0455-C01-P2R-M08-0017', 'A discussion')).score, 1);
  selected = false;
  assert.equal((await grade(id, answer)).score, 1);
  assert.equal(localCalls, 2);
});
