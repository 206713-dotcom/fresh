import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { evaluate as evaluateStandard, writtenAnswerLimit } from './trained-marker.js';
import { evaluate } from './economics-written-marker.mjs';

const question = {
  prompt: 'Explain how higher interest rates can affect borrowing.',
  scheme: 'Higher interest rates increase the cost of borrowing.'
};
const report = () => assert.fail('A zero-credit answer should not load the marker');

test('bare letters and placeholders score zero across written mark types', async () => {
  for (const marks of [2, 4, 6, 8]) {
    for (const answer of ['a', ' A. ', 'ａ', 'z!', 'aAaA', 'a a a', '...', 'I don’t know', 'N/A']) {
      const result = await evaluateStandard({ ...question, marks }, answer, report);
      assert.equal(result.score, 0, `${marks}-mark answer: ${answer}`);
      assert.deepEqual(result.credits, []);
    }
  }
});

test('the discussion preview also rejects single letters without calling the model', async t => {
  enableDiscussionPreview(t);
  const result = await evaluate({ ...question, marks: 8 }, 'a', report);
  assert.equal(result.score, 0);
});

function enableDiscussionPreview(t) {
  const original = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
  Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: { getItem: () => 'true' } });
  t.after(() => {
    if (original) Object.defineProperty(globalThis, 'localStorage', original);
    else delete globalThis.localStorage;
  });
}

test('the preview cannot award a higher mark than the rubric check supports', async t => {
  enableDiscussionPreview(t);
  const moduleUrl = code => 'data:text/javascript;base64,' + Buffer.from(code).toString('base64');
  const rubric = moduleUrl(`
    export const writtenAnswerLimit = () => undefined;
    export const unload = async () => {};
    export const scoreWrittenAnswer = async () => ({ score: 1, feedback: 'A relevant statement.' });
    export const review = async (_q, _answer, grade) => grade;
  `);
  const preview = moduleUrl('export const scoreDiscussion = async () => 8;');
  const source = await readFile(new URL('./economics-written-marker.mjs', import.meta.url), 'utf8');
  const marker = await import(moduleUrl(source.replaceAll('./trained-marker.js?v=answer-evidence-1', rubric)
    .replace('./discussion-preview.mjs?v=1', preview)));
  const result = await marker.evaluate({ ...question, marks: 8 }, 'Borrowing costs rise.');
  assert.equal(result.score, 1);
  assert.equal(result.feedback, 'A relevant statement.');
});

test('one-word identification, letter labels and numeric answers can still earn credit', () => {
  assert.equal(writtenAnswerLimit({ ...question, marks: 2 }, 'Inflation'), 1);
  assert.equal(writtenAnswerLimit({ ...question, marks: 6 }, 'Inflation'), 1);
  assert.equal(writtenAnswerLimit({ ...question, marks: 8 }, 'Inflation'), 0);
  assert.equal(writtenAnswerLimit({ ...question, marks: 2, prompt: 'Identify the letter for equilibrium.' }, 'A'), 1);
  assert.equal(writtenAnswerLimit({ ...question, marks: 2 }, '−3%'), undefined);
  assert.equal(writtenAnswerLimit({ ...question, marks: 6 }, 'Borrowing costs rise.'), undefined);
});
