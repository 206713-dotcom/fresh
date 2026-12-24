import assert from 'node:assert/strict';
import test from 'node:test';
import { recallQuestions, studyTopics } from '../subjects/history-study.js';
import { expandHistoryRecall } from '../subjects/history-recall-expansion.js';
import { paperFourModels } from '../subjects/history-paper-four-models.js';
import { paperFourMocks } from '../subjects/history-mocks.js';
import { makeHistoryTask } from '../subjects/history-mark-rubric.mjs';

test('expanded recall banks contain 2,040 distinct, answerable items each', () => {
  const { quizzes, flashcards } = expandHistoryRecall(studyTopics);
  const cards = Object.values(flashcards).flat(2);
  assert.equal(quizzes.length, 2040);
  assert.equal(cards.length, 2040);
  assert.equal(new Set(cards.map(({ prompt, answer }) => JSON.stringify([prompt, answer]))).size, cards.length);
  const quizKeys = new Set();
  for (const [topic, prompt, options, correct, explanation, section] of quizzes) {
    assert.ok(studyTopics[topic][section]);
    assert.ok(studyTopics[topic] && prompt && options[correct] && explanation);
    assert.equal(new Set(options).size, 4);
    quizKeys.add(JSON.stringify([topic, prompt, [...options].sort()]));
  }
  assert.equal(quizKeys.size, quizzes.length);
});

test('all Paper 4 pairs have marking rubrics and existing pairs retain model excerpts', () => {
  for (const [depth, models] of Object.entries(paperFourModels)) {
    const groups = paperFourMocks.flatMap(exam => exam.sections.find(section => section.id === depth).groups);
    assert.equal(groups.length, 6);
    assert.equal(models.length, 4);
    assert.ok(groups.every(({ parts }) => parts.length === 2 && parts.every(part => part.guidance)));
    for (const [{ parts }, excerpts] of groups.slice(0, models.length).map((group, index) => [group, models[index]])) {
      assert.deepEqual(parts.map(part => part.marks), [15, 25]);
      assert.equal(parts.length, excerpts.length);
      assert.deepEqual(parts.map((part, index) => makeHistoryTask('4', part, {example: excerpts[index]}).type),
        ['p4-account', 'p4-discuss']);
      assert.ok(excerpts.every(excerpt => excerpt.trim().length > 0));
    }
  }
});

test('existing recall questions are assigned to their source section', () => {
  for (const [topic, prompt, , , , section] of recallQuestions) {
    assert.ok(studyTopics[topic][section].facts.some(fact => fact.prompt === prompt));
  }
});

test('Paper 2 mocks cover every prescribed year, series and Core option', async () => {
  const { prescribed } = await import('../subjects/history-content.js');
  const { paperTwoMocks } = await import('../subjects/history-mocks.js');
  for (const [year, series] of Object.entries(prescribed)) {
    for (const [name, options] of Object.entries(series)) {
      const exam = paperTwoMocks.find(mock => mock.year === year && mock.series === name);
      assert.ok(exam);
      assert.deepEqual(exam.sections.map(section => section.id), Object.keys(options).map(key => 'core-' + key));
      for (const { groups } of exam.sections) {
        assert.equal(groups.length, 1);
        const [{ parts, sources }] = groups;
        assert.equal(sources.length, 5);
        assert.equal(parts.length, 5);
        assert.equal(parts.reduce((total, part) => total + part.marks, 0), 40);
        assert.ok(sources.every(([label, passage, url]) => label && passage && URL.canParse(url)));
      }
    }
  }
  assert.equal(new Set(paperTwoMocks.map(mock => mock.id)).size, paperTwoMocks.length);
  assert.deepEqual(paperTwoMocks.filter(mock => mock.year === '2027').map(mock => mock.id),
    ['paper2-1', 'paper2-2', 'paper2-3']);
});

test('flashcard ratings return a future date and adjust the interval', async () => {
  const { nextReview } = await import('../subjects/history-workspace.mjs');
  assert.deepEqual(nextReview('Again', 4, 0), { interval: 0, due: 600000 });
  assert.deepEqual(nextReview('Hard', 4, 0), { interval: 5, due: 432000000 });
  assert.deepEqual(nextReview('Got it', 4, 0), { interval: 8, due: 691200000 });
});
