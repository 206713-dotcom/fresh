import test from 'node:test';
import assert from 'node:assert/strict';
import { countWords, papers, tasks } from '../subjects/english/practice.mjs';
import { validateFeedback } from '../subjects/english/marking.mjs';

test('every practice task has a unique ID, known paper and consistent mark allocation', () => {
  assert.equal(new Set(tasks.map(task => task.id)).size, tasks.length);
  for (const task of tasks) {
    assert.ok(papers.some(paper => paper.id === task.paper));
    assert.equal(task.criteria.reduce((sum, [, max]) => sum + max, 0), task.marks);
    assert.ok(task.timing > 0 && task.example && task.prompt);
  }
  assert.deepEqual(tasks.find(task => task.id === 'summary').target, [0, 120]);
  assert.deepEqual(tasks.filter(task => task.marks === 40 && !task.group).map(task => task.number), ['2', '3', '4', '5']);
});

test('word counts handle punctuation, contractions and blank drafts', () => {
  assert.equal(countWords(''), 0);
  assert.equal(countWords('“Don’t stop,” she said. Twenty-five!'), 5);
});

test('mark totals are computed from bounded marks with exact evidence', () => {
  const task = tasks.find(task => task.id === 'extended');
  const answer = 'Alma closed the footpath. The council was told.';
  const valid = {
    criteria: [
      { mark: 2, evidence: 'Alma closed the footpath', comment: 'One relevant action.' },
      { mark: 3, evidence: 'The council was told.', comment: 'The expression is straightforward.' },
    ],
    nextStep: 'Develop the risks behind the actions.',
  };
  assert.equal(validateFeedback(valid, task, answer).total, 5);
  for (const invalid of [{ mark: 11 }, { mark: 2.5 }, { evidence: 'Invented quotation' }, { evidence: '' }]) {
    assert.throws(() => validateFeedback({
      ...valid,
      criteria: [{ ...valid.criteria[0], ...invalid }, valid.criteria[1]],
    }, task, answer));
  }
  assert.throws(() => validateFeedback({ ...valid, criteria: [] }, task, answer));
  assert.throws(() => validateFeedback({ ...valid, nextStep: '' }, task, answer));
});

test('draft analysis counts sentences, length bands and case-insensitive repetitions', async () => {
  const { analyseDraft } = await import('../subjects/english/learning.mjs');
  const result = analyseDraft('River water rose. The river moved.');
  assert.deepEqual(result, {
    words: 6, sentences: 2, average: 3, distribution: [2, 0, 0], distinct: 5, repeated: [['river', 2]],
  });
  assert.equal(analyseDraft(' ').sentences, 0);
});

test('exam attempts recover a valid task and preserve an absolute deadline', async () => {
  const { readAttempt, timeRemaining } = await import('../subjects/english/exam.mjs');
  const saved = { task: tasks[0].id, answer: 'An answer.', endsAt: 2000, submittedAt: null };
  assert.deepEqual(readAttempt(JSON.stringify(saved), tasks), saved);
  assert.equal(readAttempt('{invalid', tasks), null);
  assert.equal(readAttempt(JSON.stringify({ ...saved, task: 'missing' }), tasks), null);
  assert.equal(timeRemaining(saved.endsAt, 1100), 1);
  assert.equal(timeRemaining(saved.endsAt, 2100), 0);
});

test('evaluation reports error and agreement while rejecting leaked passage groups', async () => {
  const { evaluateMarking } = await import('../scripts/evaluate-english-0500.mjs');
  const { rubricVersion } = await import('../subjects/english/practice.mjs');
  const input = {
    rubricVersion, markerVersion:'test model', calibrationGroups:['training'],
    cases:[
      { id:'a', task:'comprehension', passageGroup:'test A', reference:'fixture A', human:[1,3,0,0,0,0], model:[1,1,0,0,0,0], repeat:[1,1,0,0,0,0] },
      { id:'b', task:'comprehension', passageGroup:'test B', reference:'fixture B', human:[1,2,0,0,0,0], model:[1,2,0,0,0,0], repeat:[1,3,0,0,0,0] },
    ],
  };
  assert.deepEqual(evaluateMarking(input).tasks.comprehension, {
    cases:2, passageGroups:2, exact:1, withinOne:1, withinTwo:2,
    meanAbsoluteError:1, meanSignedError:-1, repeatCases:2, repeatExact:1,
  });
  assert.throws(() => evaluateMarking({ ...input, calibrationGroups:['test A'] }), /held-out/);
  assert.throws(() => evaluateMarking({ ...input, cases:[{ ...input.cases[0], model:[2,0,0,0,0,0] }] }), /criterion marks/);
});

test('the expanded bank has 400 questions per workspace and valid timed-task links', async () => {
  const { extraLabPassages, extraNotebookExercises, extraWorkshopCases, extraDeskTasks } =
    await import('../subjects/english/expanded-bank.mjs');
  assert.equal(extraLabPassages.reduce((count, item) => count + item.questions.length, 0), 400);
  const timedIds = new Set(extraDeskTasks.map(task => task.id));
  assert.equal(timedIds.size, 400);
  assert.equal(extraNotebookExercises.length, 400);
  assert.equal(new Set(extraWorkshopCases.map(item => item.id)).size, 400);
  assert.ok(extraWorkshopCases.every(item => timedIds.has(item.task) && item.source && item.versions.length === 3));
  assert.ok(extraLabPassages.every(item => item.source && item.questions.every(([question, answer]) => question && answer)));
  assert.ok(extraNotebookExercises.every(item => item.question && item.context && item.example));
});

test('section banks have 400 written tasks and 5,000 answerable MCQs in each section', async () => {
  const { essayCount, quizCount, languageSections, literatureSections, literatureEssayTopic, quizQuestion } =
    await import('../subjects/english/large-practice.mjs');
  for (const [course, sections] of [['language', languageSections], ['literature', literatureSections]]) {
    for (const [section, title] of Object.entries(sections)) {
      const written = course === 'language' ? tasks.filter(task => task.group === 'Section bank · ' + title)
        : literatureEssayTopic(section).questions;
      assert.equal(written.length, essayCount);
      assert.equal(new Set(written.map(task => task.prompt)).size, essayCount);

      const signatures = new Set();
      for (let index = 0; index < quizCount; index++) {
        const item = quizQuestion(course, section, index);
        assert.equal(item.options.length, 3);
        assert.equal(new Set(item.options).size, 3);
        assert.ok(item.passage && item.prompt && item.explanation && item.options[item.correct]);
        signatures.add(item.passage + '\n' + item.prompt);
      }
      assert.equal(signatures.size, quizCount);
    }
  }
});

test('technique quizzes offer 6,800 distinct questions with answer keys', async () => {
  const { techniqueTopics } = await import('../subjects/english/technique-quiz.mjs');
  const { techniqueSet, techniqueSetCount, techniqueSetSize } =
    await import('../subjects/english/technique-bank.mjs');
  let total = 0;
  for (const topic of techniqueTopics) {
    const count = techniqueSetCount(topic);
    const seen = new Set();
    assert.deepEqual(techniqueSet(topic, 0).items, topic.questions);
    for (let index = 0; index < count; index++) {
      const { context, items } = techniqueSet(topic, index);
      assert.equal(items.length, techniqueSetSize);
      for (const [prompt, options, correct, explanation] of items) {
        assert.equal(new Set(options).size, 3);
        assert.ok(options[correct] && explanation);
        seen.add(JSON.stringify([context, prompt, [...options].sort()]));
      }
    }
    assert.equal(seen.size, count * techniqueSetSize);
    total += seen.size;
  }
  assert.equal(total, 6800);
});

test('generated English passages have enough material for multi-point analysis', async () => {
  const { languageEssays, literatureEssayTopic, quizQuestion } = await import('../subjects/english/large-practice.mjs');
  const written = languageEssays().filter(task => task.source);
  assert.ok(written.every(task => task.source.split(/\s+/).length >= 300));
  for (const section of ['poetry', 'prose', 'drama', 'unseen']) {
    const questions = literatureEssayTopic(section).questions;
    const minimum = section === 'poetry' ? 90 : 180;
    assert.ok(questions.every(task => task.passage.split(/\s+/).length >= minimum));
    assert.ok(quizQuestion('literature', section, 0).passage.split(/\s+/).length >= minimum);
  }
});

test('Question 1 has 400 distinct six-part sets with answers that total 20 marks', () => {
  const bank = tasks.filter(task => task.group === 'Question 1 · Comprehension (A–F)');
  assert.equal(bank.length, 400);
  assert.equal(new Set(bank.map(task => task.prompt)).size, 400);
  for (const task of [...bank, tasks.find(task => task.id === 'comprehension')]) {
    const letters = text => [...text.matchAll(/^\(([a-f])\)/gm)].map(match => match[1]).join('');
    assert.equal(letters(task.prompt), 'abcdef');
    assert.equal(letters(task.example), 'abcdef');
    assert.deepEqual(task.criteria.map(([, marks]) => marks), [1, 4, 2, 2, 6, 5]);
    assert.ok(countWords(task.source) >= 240);
  }
});

test('the mock catalogue has 51 complete 80-mark papers per component', async () => {
  const { paperMocks } = await import('../subjects/english/paper-mock-data.mjs');
  assert.equal(new Set(paperMocks.map(paper => paper.id)).size, 102);
  for (const kind of ['p1', 'p2']) assert.equal(paperMocks.filter(paper => paper.kind === kind).length, 51);
  for (const paper of paperMocks) {
    assert.equal(paper.questions.reduce((total, question) => total + question.marks, 0), 80);
    for (const question of paper.questions) {
      assert.ok(question.review && (question.prompt || question.options?.length === 4));
      if (question.source === 'both') assert.ok(paper.sources.A && paper.sources.B);
      else if (question.source) assert.ok(paper.sources[question.source]);
    }
  }
});
