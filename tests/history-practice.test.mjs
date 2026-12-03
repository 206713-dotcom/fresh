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

test('every Paper 4 practice pair has model excerpts and both marking rubrics', () => {
  for (const [depth, models] of Object.entries(paperFourModels)) {
    const groups = paperFourMocks.flatMap(exam => exam.sections.find(section => section.id === depth).groups);
    assert.equal(groups.length, 4);
    assert.equal(groups.length, models.length);
    for (const [{ parts }, excerpts] of groups.map((group, index) => [group, models[index]])) {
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
