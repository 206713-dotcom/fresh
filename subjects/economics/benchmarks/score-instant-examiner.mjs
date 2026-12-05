import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { markInstant } from '../economics-written-marker.mjs';
import { markCalculation } from '../calculation-marker.mjs';
import { markSourceItems } from '../source-item-marker.mjs';

const read = file => readFileSync(new URL(file, import.meta.url), 'utf8');
const practiceScripts = ['study.js', 'practice-2027.js', 'exam-practice.js', 'structured-practice.js'];
const bank = runInNewContext(practiceScripts.map(file => read('../' + file)).join('\n') +
  '\n[...questions, ...examPracticeQuestions]');
const asQuestion = q => ({ ...q, prompt: q.q, context: q.case });
const byId = new Map(bank.map(q => [q.id, asQuestion(q)]));
const originalExam = runInNewContext(read('../exam-practice.js') + '\nexamPracticeQuestions');
const originalById = new Map(originalExam.map(q => [q.id, asQuestion(q)]));
const tiers = [2, 4, 6];

function mark(question, answer) {
  return markCalculation(question, answer) ?? markSourceItems(question, answer) ?? markInstant(question, answer);
}

const baseline = JSON.parse(read('2027-marker-baseline.json'))
  .filter(({ question }) => tiers.includes(question.marks))
  .map(({ question, attempts }) => ({ question, cases: attempts.map(([expected, , answer]) => [expected, answer]) }));
const transfer = Object.entries(JSON.parse(read('2027-written-transfer-cases.json')))
  .map(([id, cases]) => ({ question: originalById.get(id), cases }))
  .filter(({ question }) => tiers.includes(question.marks));

for (const [name, set] of [['Development cases', baseline], ['Transfer cases', transfer]]) {
  const rows = set.map(({ question, cases }) => {
    const scores = cases.map(([expected, answer]) => ({ expected, actual: mark(question, answer)?.score }));
    const graded = scores.filter(({ actual }) => actual != null);
    const over = graded.filter(({ actual, expected }) => actual > expected).length;
    return {
      marks: question.marks, question: question.id, responses: scores.length,
      graded: graded.length, exact: graded.filter(({ actual, expected }) => actual === expected).length,
      over, under: graded.filter(({ actual, expected }) => actual < expected).length
    };
  });
  console.log(name);
  console.table(rows);
}

console.log('Instant scheme coverage in the practice bank');
console.table(tiers.map(marks => {
  const questions = [...byId.values()].filter(q => q.marks === marks);
  const supported = questions.filter(q => mark(q, 'a')).length;
  return { marks, questions: questions.length, supported };
}));
