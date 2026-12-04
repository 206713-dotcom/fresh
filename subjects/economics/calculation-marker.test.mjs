import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';
import { markCalculation } from './calculation-marker.mjs';

const bank = await readFile(new URL('./exam-practice.js', import.meta.url), 'utf8');
const questions = runInNewContext(bank + '\nexamPracticeQuestions;');
const samples = {
  '0455-EXAM-C04-04': [
    [0, 'quark blurr thizz'],
    [0, '24,000 × 276,000'],
    [0, '24,000 ÷ 360,000 × 100 = 6.67%'],
    [0, '276,000 ÷ 300,000 × 100 = 92%'],
    [0, '24,000 people, macroprudential friction.'],
    [1, '24,000 ÷ (276,000 + 24,000) × 100 = 0.8%'],
    [1, '24,000 / 300,000 × 100 = 80%'],
    [2, '24,000 ÷ (276,000 + 24,000) × 100 = 8%'],
    [2, 'Labour force equals 300 thousand. 24 thousand is eight per cent of that.'],
    [2, '8%']
  ],
  '0455-EXAM-C03-06': [
    [0, '120 × 4 = 480 dollars, so profit is $480.'],
    [0, 'There is no way the profit is $420.'],
    [0, '$420 or $660'],
    [1, '120 × $9 = $1,080. My answer is $900.'],
    [1, '120 × 4 + 180 = 660; profit is $660.'],
    [1, '120 × 9 = 1,080; 180 + 120 × 4 = 660; Profit = 440.'],
    [2, '1080 − 660 = $420'],
    [2, 'Profit: $420'],
    [2, '$420 profit'],
    [2, '120 × (9 − 4) − 180']
  ],
  '0455-EXAM-C06-06': [
    [0, 'Deficit of $2bn'],
    [0, 'A trade imbalance has a multiplier randomflux.'],
    [0, 'All four balances should be added as positive values, for a $22bn surplus.'],
    [0, 'Either a surplus of $2bn or a deficit of $2bn.'],
    [1, '7 − 9 + 5 − 1 = −$2bn'],
    [1, '(7 + 5) − (9 + 1) = +$1bn'],
    [2, '+$2bn'],
    [2, 'Surplus of $2 billion'],
    [2, 'Current account balance = +$2bn'],
    [2, '7 − 9 + 5 − 1 = $2bn surplus']
  ]
};

for (const [id, attempts] of Object.entries(samples)) {
  test(id + ' marks zero, partial and full answers', () => {
    const question = questions.find(question => question.id === id);
    assert.ok(question);
    for (const [expected, answer] of attempts) {
      const grade = markCalculation(question, answer);
      assert.equal(grade.score, expected, answer);
      assert.equal(grade.provisional, false);
    }
  });
}

test('a stray percentage cannot complete unrelated working', () => {
  const question = questions.find(question => question.id === '0455-EXAM-C04-04');
  for (const answer of ['The unemployment rate is not 8%.', '24 thousand is 8% of 60000.', '8% or 7%']) {
    assert.equal(markCalculation(question, answer).score, 0, answer);
  }
});

test('unannotated written questions continue to use the normal marker', () => {
  const question = questions.find(question => question.id === '0455-EXAM-C01-02');
  assert.equal(markCalculation(question, 'Grain dryer and van.'), undefined);
});


const additionalCases = {
  "0455-EXAM-C04-04": [
    [
      2,
      "Unemployment is 8.00 percent."
    ],
    [
      2,
      "24k divided by 300k times 100"
    ],
    [
      1,
      "24 000 / (24 000 + 276 000) x 100 = 0.08%"
    ],
    [
      0,
      "300000 / 24000 × 100 = 1250%"
    ]
  ],
  "0455-EXAM-C03-06": [
    [
      2,
      "The firm made a profit of 420 dollars."
    ],
    [
      2,
      "(9 − 4) × 120 − 180 = 420"
    ],
    [
      1,
      "Total cost = 180 + 480 = $660. Profit = $430."
    ],
    [
      0,
      "120 × 9 = 1,000. Profit: $340."
    ]
  ],
  "0455-EXAM-C06-06": [
    [
      2,
      "The current account has a surplus of 2 billion dollars."
    ],
    [
      2,
      "$+2bn"
    ],
    [
      1,
      "(7 − 9) + (5 − 1) = −$3bn"
    ],
    [
      0,
      "The balance was a deficit of $2bn."
    ]
  ]
};

test('alternative notation and wrong intermediate values', () => {
  for (const [id, cases] of Object.entries(additionalCases)) {
    const question = questions.find(question => question.id === id);
    for (const [expected, answer] of cases) {
      assert.equal(markCalculation(question, answer).score, expected, answer);
    }
  }
});
