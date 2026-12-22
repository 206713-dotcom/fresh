/* The Paper 1 bank check, the cases it leaves out, the cases written for Fresh, and links to one MCQ drill section. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import { loadMarker } from './fixtures/fair-calibration-set.mjs';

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

test('a definition scores for what it says, not for the scheme\'s words in it', () => {
  const cases = json('data/new-cases-p1.json').cases, EC = loadMarker(null, { rulesOnly: true });
  const mark = (term, answer) => {
    const c = cases.find(c => c.questions[0].question_text === `Define '${term}'.`), q = c.questions[0];
    return EC.autoMark({ markValue: 2, mark_value: 2, paper: 1, part: 'a', questionText: q.question_text, caseStem: c.scenario_stem, answer, markScheme: q.mark_scheme, qwen_marking_keys: q.qwen_marking_keys, modelAnswer: q.model_answer }).totalScore;
  };
  for (const [term, answer] of [ // key words with no sentence, the opposite, or the wrong thing counted
    ['stakeholder', 'person group interested affected business'],
    ['quality control', 'checking faults products production sold'],
    ['pressure group', 'group people business government change'],
    ['variable cost', 'A cost that does not change with output, such as rent.'],
    ['variable cost', 'A cost that stays the same whatever the output is.'],
    ['penetration pricing', 'Setting a high price when a new product enters the market, then lowering it.'],
    ['span of control', 'The number of managers who report to one worker.'],
    ['span of control', 'The number of levels of management in a business.'],
    ['entrepreneur', 'A person who avoids risk and does not want to start a business.']
  ]) assert.equal(mark(term, answer), 0, `${term}: ${answer}`);
  for (const [term, answer] of [
    ['entrepreneur', 'Someone who starts up a new business and takes the risk of it failing.'],
    ['stakeholder', 'Any person or group that is affected by what a business does.'],
    ['job description', 'A document which sets out the duties and responsibilities of a job.'],
    ['span of control', 'The number of subordinates that a manager is directly in charge of.'],
    ['market share', 'The proportion of total market sales held by one business.'],
    ['penetration pricing', 'Charging a low price at first so that a new product can gain market share.'],
    ['variable cost', 'Costs that change when output changes, such as raw materials.'],
    ['quality control', 'Inspecting finished products for faults before they are sold to customers.'],
    ['cash flow forecast', 'A prediction of the money coming in and going out of a business each month.'],
    ['profit margin', 'Profit as a percentage of sales revenue.'],
    ['exchange rate', 'The value of one currency expressed in another currency.'],
    ['pressure group', 'An organisation that tries to influence the decisions of businesses or the government.']
  ]) assert.equal(mark(term, answer), 2, `${term}: ${answer}`);
});
