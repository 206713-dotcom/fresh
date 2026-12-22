// The MCQs page (subjects/history-quiz.js): the longer questions, built from the notes, are shown in two parts with nothing lost
import test from 'node:test';
import assert from 'node:assert/strict';
import { readPrompt } from '../subjects/history-quiz.js';
import { studyTopics } from '../subjects/history-study.js';
import { expandHistoryRecall } from '../subjects/history-recall-expansion.js';

test('every question built from the notes is shown whole, its opening apart from what it asks about', () => {
  for (const [, question] of expandHistoryRecall(studyTopics).quizzes) {
    const [stem, about] = readPrompt(question);
    if (question.startsWith('Check these notes on')) assert.deepEqual([stem, about], ['Which question and answer match?', []]);
    else {
      assert.ok(about.length, question);
      assert.equal([stem, ...about].join(' ').replace(/\s+/g, ' '), question.replace(' Evidence from the notes:', '').replace(/\s+/g, ' '));
    }
  }
  assert.deepEqual(readPrompt('Who led the French delegation?'), ['Who led the French delegation?', []]);
});
