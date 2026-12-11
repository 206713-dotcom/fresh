import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {test} from 'node:test';
import vm from 'node:vm';
import {findModelAnswer} from '../model-answer-bank.mjs';

const read = name => readFile(new URL('../' + name, import.meta.url), 'utf8');
const bank = vm.createContext({});
for (const file of [
  'study.js', 'practice-2027.js', 'exam-practice.js', 'structured-practice.js',
  'mock-paper-1.js', 'mock-paper-2-choices.js', 'mock-paper-2.js'
]) {
  vm.runInContext(await read(file), bank);
}

function checkAnswer(question) {
  const model = findModelAnswer(question);
  assert.match(model?.answer ?? '', /[.!?]$/, question.id);
  assert.doesNotMatch(model.answer, /→|\(1\)|Award \d|Credit each/, question.id);
  return model;
}

function checkDiscussion(question, model) {
  const paragraphs = model.answer.split('\n\n');
  assert(paragraphs.length >= 3, question.id);
  assert(paragraphs.at(-1).split(/\s+/).length >= 12, question.id);
  assert(model.answer.split(/\s+/).length >= 100, question.id);
}

test('the complete Practice bank has fixed worked answers or multiple-choice explanations', () => {
  const questions = vm.runInContext('[...questions, ...examPracticeQuestions]', bank);
  assert(questions.length > 13000);
  for (const item of questions) {
    if (item.options) {
      assert(item.why || item.scheme, item.id);
      continue;
    }
    const model = checkAnswer(item);
    if (item.calculation) assert.equal(model.answer, item.calculation.worked, item.id);
    if (item.sourceItems) assert.equal(model.answer, item.sourceItems.modelResponse, item.id);
    if (item.marks === 8) checkDiscussion(item, model);
    if (item.marks === 4 && item.id.includes('P2R')) assert(model.alternatives, item.id);
  }
  assert.equal(findModelAnswer({id:'to-be-authored'}), undefined);
});

test('the original and all 50 numbered Paper 2 mocks have model answers', async () => {
  const source = await read('revision-lab.js');
  const start = source.indexOf('const revisionPaper2 =');
  const end = source.indexOf('const revisionSources', start);
  const legacy = vm.runInNewContext(source.slice(start, end) + '\nrevisionPaper2')
    .map(group => ({parts:group.parts.map(([marks, prompt, scheme]) => ({marks, prompt, scheme}))}));
  const papers = vm.runInContext('numberedPaper2', bank);
  assert.equal(papers.length, 50);
  for (const [paperIndex, groups] of [legacy, ...papers].entries()) {
    const prefix = paperIndex ? 'mock-p2-' + paperIndex : 'mock';
    for (const [groupIndex, {parts}] of groups.entries()) {
      for (const [index, question] of parts.entries()) {
        const item = {...question, id:prefix + '-' + groupIndex + '-' + index};
        const model = checkAnswer(item);
        if (item.marks === 8) checkDiscussion(item, model);
        if (item.id === 'mock-0-3') assert.match(model.answer, /vertical axis price/i);
      }
    }
  }
});
