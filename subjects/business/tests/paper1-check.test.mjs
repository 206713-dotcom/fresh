/* The Paper 1 bank check, the cases it leaves out, the cases written for Fresh, and links to one MCQ drill section. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const at = f => fileURLToPath(new URL('../' + f, import.meta.url));
const json = f => JSON.parse(readFileSync(at(f), 'utf8'));

test('left_out in the index is what the check finds, and the new cases have no faults', () => {
  const said = execFileSync('node', [at('tools/check-paper1.mjs')], { encoding: 'utf8' });
  const n = Number(/(\d+) are left out/.exec(said)[1]);
  assert.equal(json('data/paper1-index.json').left_out.length, n, 'run node subjects/business/tools/check-paper1.mjs --write');
  assert.match(said, /new cases .*no faults found/);
});

test('no lesson or hand-picked case is one the check left out', () => {
  const bank = json('data/paper1.json'), out = new Set(json('data/paper1-index.json').left_out.map(p => bank[p - 1].scenario_id));
  const shown = [...json('data/featured-p1.json').cases, ...Object.values(json('learn/data/lesson-practice.json')).flat()];
  assert.deepEqual(shown.filter(c => out.has(c.scenario_id)).map(c => c.scenario_id), []);
  const fresh = json('data/new-cases-p1.json').cases;
  assert.deepEqual(json('data/featured-p1.json').cases.slice(-fresh.length), fresh, 'run node subjects/business/tools/featured-cases.cjs');
});

test('a link to one drill section opens that section', () => {
  const asked = [], window = { BizTools: { render: (name, host, arg) => { asked.push(name + ':' + arg); } } };
  vm.runInNewContext(readFileSync(at('learn/site/quiz-aliases.js'), 'utf8'), { window });
  const host = { appendChild() { }, querySelector() { }, querySelectorAll: () => [] };
  for (const h of ['tool/drill/3', 'tool/open=drill&section=4', 'tool/drill/wrong', 'tool/drill']) window.BizQuizAliases.apply(host, { alias: h });
  assert.deepEqual(asked, ['drill:3', 'drill:4', 'drill:wrong', 'drill:']);
});
