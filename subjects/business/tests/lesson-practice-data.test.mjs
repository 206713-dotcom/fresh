import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(dir, '..');
const canonical = path.join(root, 'learn/data/lesson-practice.json');
const runtime = path.join(root, 'learn/site/data/lesson-practice.json');
const readJSON = f => JSON.parse(fs.readFileSync(f, 'utf8'));

const lessonIds = Object.values(readJSON(path.join(root, 'data/lessons.json')))
  .flatMap(section => section.lessons.map(l => l.id));

test('lesson practice exists at both the canonical and the runtime data path', () => {
  assert.equal(lessonIds.length, 24, 'lessons.json still has the 24 lesson ids');
  for (const file of [canonical, runtime]) {
    assert.ok(fs.existsSync(file), file + ' must exist');
    assert.ok(fs.statSync(file).size > 100000, file + ' must be the full practice bank');
  }
  /* app.js and tools.js (both served from learn/site/) fetch this relative URL,
     so the copy under learn/site/data/ is the one that actually answers. */
  assert.match(fs.readFileSync(path.join(root, 'learn/site/app.js'), 'utf8'), /fetch\('data\/lesson-practice\.json'\)/);
  assert.match(fs.readFileSync(path.join(root, 'learn/site/tools.js'), 'utf8'), /fetch\('data\/lesson-practice\.json'\)/);
});

test('both copies are valid, identical JSON with every lesson and complete question fields', () => {
  const a = fs.readFileSync(canonical);
  const b = fs.readFileSync(runtime);
  assert.ok(a.equals(b), 'learn/site/data copy must be byte-identical to learn/data');
  const practice = readJSON(canonical);
  assert.deepEqual(Object.keys(practice).sort(), [...lessonIds].sort());
  let sets = 0;
  for (const id of lessonIds) {
    assert.ok(Array.isArray(practice[id]) && practice[id].length > 0, id + ' has case sets');
    for (const cs of practice[id]) {
      sets++;
      assert.ok(cs && typeof cs.scenario_id === 'string' && cs.scenario_id, id + ' case set has a scenario_id');
      assert.ok(typeof cs.unit === 'string' && cs.unit, id + ' case set has a unit');
      assert.ok(Array.isArray(cs.questions) && cs.questions.length > 0, cs.scenario_id + ' has questions');
      for (const q of cs.questions) {
        assert.ok(typeof q.question_text === 'string' && q.question_text.trim(), cs.scenario_id + ' question_text');
        assert.ok(typeof q.mark_value === 'number' && q.mark_value > 0, cs.scenario_id + ' mark_value');
        assert.ok(typeof q.model_answer === 'string' && q.model_answer.trim(), cs.scenario_id + ' model_answer');
      }
    }
  }
  assert.equal(sets, 24 * 3, 'three case sets per lesson');
});

test('the generator keeps both destinations in sync', () => {
  const gen = fs.readFileSync(path.resolve(dir, '../../../scripts/business-lesson-practice.mjs'), 'utf8');
  assert.match(gen, /learn\/data\/lesson-practice\.json/);
  assert.match(gen, /learn\/site\/data\/lesson-practice\.json/);
  assert.match(gen, /writeFileSync\(target, jsonOut\)/, 'one payload is written to both targets');
});
