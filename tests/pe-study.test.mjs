import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import { buildMcqs, buildWritten, units } from '../subjects/physical-education/question-bank.mjs';
import { paper, sets } from '../subjects/physical-education/mock-data.mjs';

test('PE question IDs, answers, marking points and lesson links are valid', () => {
  const mcqs = buildMcqs();
  const written = buildWritten();
  const lesson = readFileSync(new URL('../subjects/physical-education/learn.html', import.meta.url), 'utf8');
  for (const [bank, count] of [[mcqs, 3000], [written, 1000]]) {
    assert.equal(bank.length, count);
    assert.equal(new Set(bank.map(question => question.id)).size, bank.length);
    for (const question of bank) {
      assert.ok(question.prompt.trim());
      assert.ok(units[question.unit]);
      // Question links use #lesson-(unit + 1); the lesson that replaced it carries data-was.
      assert.ok(lesson.includes('data-was="lesson-' + (question.unit + 1) + '"'));
      assert.ok(lesson.includes('data-quiz="' + question.unit + '"'));
    }
  }
  for (const { options, answer, explanation } of mcqs) {
    assert.equal(new Set(options).size, 4);
    assert.ok(options[answer] && explanation.trim());
  }
  for (const { marks, points, model } of written) {
    assert.equal(points.length, marks);
    assert.ok(points.every(point => point.trim()) && model.trim());
  }
});

test('the original PE paper contains 100 marks and covers all 12 lessons', () => {
  assert.equal(sets.full.minutes, 105);
  assert.equal(paper.reduce((total, question) => total + question.points.length, 0), 100);
  assert.equal(new Set(paper.map(question => question.unit)).size, 12);
  assert.equal(new Set(paper.map(question => question.prompt)).size, paper.length);
});

test('all lesson pools retain both multiple-choice and written practice coverage', () => {
  for (const [index] of units.entries()) {
    assert.ok(buildMcqs(String(index)).length >= 30);
    assert.ok(buildWritten(String(index)).length > 0);
  }
});

test('Mock B has 100 marks, covers all lessons and uses different scenarios from Mock A', () => {
  const { minutes, questions } = sets.transfer;
  assert.equal(minutes, 105);
  assert.equal(questions.reduce((total, question) => total + question.points.length, 0), 100);
  assert.equal(new Set(questions.map(question => question.unit)).size, 12);
  const prompts = new Set(paper.map(question => question.prompt));
  assert.ok(questions.every(question => !prompts.has(question.prompt) && question.points.every(point => point.trim())));
});

test('the diagnostic covers four subject areas and data drills have valid answers', async () => {
  const { diagnostic, drills } = await import('../subjects/physical-education/studio-data.mjs');
  assert.equal(diagnostic.length, 8);
  assert.equal(new Set(diagnostic.map(([unit]) => Math.floor(unit / 3))).size, 4);
  assert.ok(diagnostic.every(([, , , options, correct, explanation]) =>
    new Set(options).size === options.length && options[correct] && explanation));
  assert.deepEqual(drills.map(drill => drill.answer), [39, 1.4, 60]);
});

test('technique check covers every coursework activity with a drawable fault and a real lesson link', async () => {
  const { SCENARIOS, CATEGORIES, LESSONS } = await import('../subjects/physical-education/technique-data.mjs');
  const { figure, PARTS } = await import('../subjects/physical-education/technique-figure.mjs');
  const learn = readFileSync(new URL('../subjects/physical-education/learn.html', import.meta.url), 'utf8');
  assert.equal(new Set(SCENARIOS.map(item => item.activity)).size, 36);
  for (const item of SCENARIOS) {
    assert.ok(CATEGORIES.includes(item.category), item.activity);
    assert.ok(PARTS.some(([key]) => key === item.part), item.activity);
    assert.ok(LESSONS[item.lesson] && learn.includes(`id="lesson-${item.lesson}"`), item.activity);
    for (const list of [item.fault, item.fix]) assert.equal(new Set(list).size, 3, item.activity);
    for (const pose of [item.wrong, item.right]) {
      const markup = figure(pose, item.props);
      assert.ok(!markup.includes('NaN') && markup.includes(`data-part="${item.part}"`), item.activity);
    }
  }
});

test('random question selection respects pool boundaries and skips the current question', async () => {
  const { randomQuestionIndex } = await import('../subjects/physical-education/random-question.mjs');
  assert.equal(randomQuestionIndex(1, 0), 0);
  assert.equal(randomQuestionIndex(4, -1, () => 0.99), 3);
  assert.equal(randomQuestionIndex(4, 0, () => 0), 1);
  assert.equal(randomQuestionIndex(4, 2, () => 0.50), 1);
  assert.equal(randomQuestionIndex(4, 2, () => 0.99), 3);
});
