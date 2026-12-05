import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';
import { markSourceItems } from './source-item-marker.mjs';

const bank = await readFile(new URL('./exam-practice.js', import.meta.url), 'utf8');
const questions = runInNewContext(bank + '\nexamPracticeQuestions;');
const question = questions.find(question => question.id === '0455-EXAM-C01-02');

const attempts = [
  [0, 'zhraq and blurg'],
  [0, 'Rented land and the two drivers.'],
  [0, 'Capital is marginal propensity, allocative efficiency and a liquidity multiplier.'],
  [1, 'A grain dryer.'],
  [1, 'Delivery van and the land.'],
  [1, 'The thing which dries their grain plus shmurkle.'],
  [1, 'The grain dryer, the grain dryer.'],
  [2, 'Grain dryer and delivery van.'],
  [2, 'The machine for drying the grain and the van used for deliveries.'],
  [2, 'delivery van, grain drier'],
  [1, 'It is not the grain dryer, but the delivery van.'],
  [1, 'Delivery vehicle and a van.'],
  [2, '1. Crop drying machine\n2. Vehicle used to deliver grain'],
  [1, 'Rented land, driver, grain drier, delivery van'],
  [0, 'The grain dryer is not being used, and the driver.']
];

test('identification credits distinct source items and accepts equivalent names', () => {
  for (const [score, answer] of attempts) {
    const grade = markSourceItems(question, answer);
    assert.equal(grade.score, score, answer);
    assert.equal(grade.credits.length, score);
    for (const credit of grade.credits) assert.ok(answer.includes(credit.evidence));
  }
});
