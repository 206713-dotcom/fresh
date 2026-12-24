// PyQuest: the checkpoint questions, and what an open course may and may not hand out.
import test from 'node:test';
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {mkdtempSync, rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {CHECKPOINT_BANK} from '../subjects/pyquest/checkpoint-bank.js';
import {LESSONS} from '../subjects/pyquest/lessons.js';

const python = spawnSync('python3', ['--version']).status === 0;

test('sixteen checkpoints of eight questions, each with four different options', () => {
  assert.equal(CHECKPOINT_BANK.length, 16);
  for (const [group, questions] of CHECKPOINT_BANK.entries()) {
    assert.equal(questions.length, 8, `checkpoint ${group + 1}`);
    for (const {q, a, correct, why} of questions) {
      assert.equal(new Set(a).size, 4, q);
      assert.ok(Number.isInteger(correct) && correct >= 0 && correct < 4, q);
      assert.ok(why.length > 15, q);
    }
  }
});

test('the marked answer is what each program prints, and no other option is', {skip: !python && 'python3 is not installed'}, () => {
  const folder = mkdtempSync(join(tmpdir(), 'pyquest-'));
  const trim = text => text.split('\n').map(line => line.trimEnd()).join('\n').trim();
  try {
    for (const {q, code, a, correct} of CHECKPOINT_BANK.flat().filter(item => item.code && !item.code.includes('randint'))) {
      const run = spawnSync('python3', ['-c', code], {cwd: folder, encoding: 'utf8'});
      assert.equal(run.status, 0, code + run.stderr);
      assert.deepEqual(a.map(option => trim(option) === trim(run.stdout)), a.map((_, i) => i === correct), `${q}\n${code}\n${run.stdout}`);
    }
  } finally {
    rmSync(folder, {recursive: true, force: true});
  }
});

test('a checkpoint pays and passes only when its four lessons are finished', async () => {
  const store = new Map();
  globalThis.localStorage = {getItem: key => store.get(key) ?? null, setItem: (key, value) => store.set(key, String(value)), removeItem: key => store.delete(key)};
  let coins = 0;
  globalThis.window = {addEventListener() {}, removeEventListener() {}, FreshPoints: {
    key: 'points', balance: () => coins,
    transaction: (_, work) => work({balance: () => coins, adjust: n => { coins += n; return true; }, write: (key, value) => store.set(key, JSON.stringify(value))})
  }};
  const {passLocalCheckpoint, readLocalGame} = await import('../subjects/pyquest/local-game.js');
  const right = CHECKPOINT_BANK[4].map(item => item.correct);
  const unit = LESSONS.slice(16, 20).map(lesson => lesson.id);
  const progress = completed => () => ({completed, questDone: [], quizCorrect: [], igcseCorrect: []});

  assert.throws(() => passLocalCheckpoint('local-learner', 4, right, progress(unit.slice(1))), /four lessons/);
  assert.equal(coins, 0);
  assert.deepEqual(readLocalGame('local-learner').passedCheckpoints, []);

  // Unit 5 counts with units 1 to 4 untouched, and pays once: four lessons and one checkpoint.
  await passLocalCheckpoint('local-learner', 4, right, progress(unit));
  assert.deepEqual(readLocalGame('local-learner').passedCheckpoints, [4]);
  assert.equal(coins, 4 * 10 + 15);
  await passLocalCheckpoint('local-learner', 4, right, progress(unit));
  assert.equal(coins, 4 * 10 + 15);
});

test('topic chips and "builds on" name real lessons, and nothing builds on itself', async () => {
  const {TOPICS, BUILDS_ON} = await import('../subjects/pyquest/course-map.js');
  const ids = new Set(LESSONS.map(lesson => lesson.id));
  for (const [id, , lessons] of TOPICS) for (const lesson of lessons) assert.ok(ids.has(lesson), `${id}: ${lesson}`);
  for (const [lesson, needs] of Object.entries(BUILDS_ON)) for (const id of [lesson, ...needs]) assert.ok(ids.has(id) && !needs.includes(lesson), `${lesson}: ${id}`);
});

test('error help names common slips, and a worked-out answer is not taken for a typed one', async () => {
  const {explainError, onlyPrintsLiterals, oddOutput} = await import('../subjects/pyquest/py-errors.js');
  const hint = (line, error = 'SyntaxError: invalid syntax') => explainError(`File "main.py", line 1\n    ${line}\n    ^\n${error}`).hint;
  assert.match(hint('else if x > 3:', "SyntaxError: expected ':'"), /elif/);
  assert.match(hint('if x => 3:'), />=/);
  assert.match(hint('OUTPUT "Hi"'), /pseudocode/);
  assert.match(hint('print(Hello there)'), /quotation marks/);
  assert.doesNotMatch(hint('name = input("a && b"', "SyntaxError: '(' was never closed"), /&&/);
  assert.match(hint('print(x[0])', "NameError: name 'Print' is not defined. Did you mean: 'print'?"), /Did you mean print/);
  assert.match(oddOutput('<function f at 0x12>', '5'), /f\(\)/);
  assert.equal(oddOutput('None', 'None'), '');
  for (const code of ['print(12)', 'print([1, 27, 125])', 'print("a + b") # n']) assert.ok(onlyPrintsLiterals(code), code);
  for (const code of ['print([n**3 for n in range(1, 10, 2)])', 'print({n: n*n for n in range(1, 6)})', 'print(6 * 7)']) assert.ok(!onlyPrintsLiterals(code), code);
});
