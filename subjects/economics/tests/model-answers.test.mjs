import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import vm from 'node:vm';
import * as marker from '../economics-written-marker.mjs';
import { markCalculation } from '../calculation-marker.mjs';
import { markSourceItems } from '../source-item-marker.mjs';

const read = name => readFile(new URL('../' + name, import.meta.url), 'utf8');
const bank = vm.createContext({});
for (const name of ['study.js', 'practice-2027.js', 'exam-practice.js', 'structured-practice.js']) {
  vm.runInContext(await read(name), bank);
}

test('all written Practice questions have an answer without a local AI download', async () => {
  const questions = vm.runInContext('[...questions, ...examPracticeQuestions]', bank).filter(question => !question.options);
  assert(questions.length > 400);
  for (const item of questions) {
    const question = {...item, prompt: item.q, context: item.case};
    const result = question.calculation ? markCalculation(question, '')
      : question.sourceItems ? markSourceItems(question, '') : await marker.generateModelAnswer(question);
    assert.match(result?.modelResponse ?? '', /[.!?]$/, question.id);
    assert.doesNotMatch(result.modelResponse, /→|\(1\)|Award \d|Credit each/, question.id);
  }
});

test('revision, successful verification and worked-answer fallback use the question-specific content', async () => {
  const source = (await read('trained-marker.js'))
    .replace(/^import\s+\{[\s\S]*?\}\s+from\s+[^\n]+/m, '')
    .replace(/^import[^\n]+\n/gm, '')
    .replace(/^export \{[^\n]+\n/gm, '')
    .replace(/^export\s+/gm, '');
  const subject = {prompt: 'Explain the impact of a lower interest rate on investment.', scheme: 'Lower costs of borrowing and increased investment.', marks: 4};
  const question = {...subject, id:'0455-EXAM-C02-07', prompt:'Use the schedules to analyse what would happen if a legal minimum price of $12 were introduced.'};
  const messages = [];
  const simulated = (replies, getExample) => vm.runInNewContext(source + '\nengine = injectedEngine; generateModelAnswer', {
    console, setTimeout, clearTimeout,
    workedAnswerFromScheme: getExample,
    injectedEngine: { async createChatCompletion({messages: prompt}) {
      messages.push(prompt);
      return {choices:[{message:{content:replies.shift()}}]};
    }}
  });
  const fallback = simulated(['none', 'none'], () => 'The $12 minimum price is binding and causes excess supply.');
  assert.match((await fallback(question)).modelResponse, /binding.*excess supply/);
  const full = 'A lower interest rate reduces borrowing costs, so more investment projects have an expected return greater than the cost of finance.';
  const verify = simulated([
    'Investment increases.', '{"fullMarks":false,"fix":"Explain borrowing costs."}', full,
    '<think>Check the response.</think>\n{"fullMarks":true,"fix":""}'
  ], () => '');
  const result = await verify(subject);
  assert.equal(result.modelResponseVerified, true);
  assert.equal(result.modelResponse, full);
  assert.match(messages.at(-2).at(-1).content, /Explain borrowing costs/);
});
