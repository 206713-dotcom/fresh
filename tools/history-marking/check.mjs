import assert from 'node:assert/strict';
import { makeHistoryTask, rubrics } from '../../subjects/history-mark-rubric.mjs';
import { markHistoryEvidence } from '../../subjects/history-mark-score.mjs';

// New prompts and responses held out from fitting. Evidence classifications are
// independently supplied here, to isolate scoring from Qwen's evidence extraction.
const cases = [
  ['Italian unification', 'p1-describe', 3, 4, 3, [
    ['fact', 'Piedmont gained Lombardy in 1859.'],
    ['fact', 'Garibaldi captured Sicily.'],
    ['fact', 'Venetia joined Italy in 1866.'],
    ['none', 'France was part of Italy.']
  ]],
  ['Irrelevant detail', 'p1-describe', 0, 0, 0, [
    ['none', 'The Roman Republic preceded the Treaty of Versailles by centuries.']
  ]],
  ['Collapse of the Provisional Government', 'p1-explain', 3, 4, 5, [
    ['explanation', 'Continuing the war increased desertion and took food and transport away from cities, so workers and soldiers lost confidence in the government.'],
    ['context', 'The failed June Offensive deepened that loss of confidence.']
  ]],
  ['Bolshevik support identified only', 'p1-explain', 2, 1, 2, [
    ['reason', 'The Bolsheviks promised land.']
  ]],
  ['Appeasement, one side only', 'p1-evaluate', 5, 4, 5, [
    ['explanation', 'Munich weakened Czechoslovakia because the loss of the Sudeten border areas removed fortifications that could have slowed a German attack.'],
    ['explanation', 'British and French concessions also showed Hitler that threatening war could achieve his aims without an immediate military response.'],
    ['judgement', 'That made appeasement important.']
  ]],
  ['Korean containment, reasoned verdict', 'p1-evaluate', 5, 4, 10, [
    ['explanation', 'UN intervention prevented the North from conquering South Korea, so the original objective of preserving the South was met.'],
    ['counter', 'The enlarged objective of unifying the peninsula failed because China intervened and the armistice kept Korea divided.'],
    ['judgement', 'I would give more weight to preserving the South, since the intervention responded to an attack on an existing state and unification was a later expansion of the objective.']
  ]],
  ['Compare views of US power in Cuba', 'p2-compare', 5, 4, 7, [
    ['comparison', 'Both documents give the USA a prominent role in Cuba after Spain leaves.'],
    ['source', 'The peace treaty describes occupation while the amendment describes a power to intervene even after independence, so the difference is between direct temporary rule and lasting conditional influence.']
  ]],
  ['Compare two Versailles documents by date', 'p2-compare', 2, 1, 2, [
    ['background', 'The Allies replied after the Germans submitted their objections.']
  ]],
  ['Purpose of an annexation statement', 'p2-purpose', 5, 2, 8, [
    ['explanation', 'The administration wanted Filipinos to accept its authority.'],
    ['source', 'Promising protection of people and property presented military control as a benefit.'],
    ['context', 'The statement followed Spain’s cession, which Filipino independence leaders had not accepted.']
  ]],
  ['Purpose missed', 'p2-purpose', 3, 0, 3, [
    ['source', 'The statement described US control as providing good government.']
  ]],
  ['Czechoslovak programme and Polish demands', 'p2-crosscheck', 4, 2, 6, [
    ['comparison', 'Both want more public discussion, but the Polish demand for an independent union goes further than the Czechoslovak party’s proposal to renew socialism.'],
    ['source', 'The Gdańsk workers also wanted the right to strike.']
  ]],
  ['Cross-check by publication format alone', 'p2-crosscheck', 2, 4, 2, [
    ['background', 'One was a government programme, the other was a list of demands.']
  ]],
  ['Usefulness of the German delegation', 'p2-utility', 5, 4, 8, [
    ['source', 'The delegation argues that the economic terms could make it harder for Germany to comply, so the letter is direct evidence of that objection.'],
    ['context', 'It was attempting to change the draft, which gave the delegation a reason to stress hardship.'],
    ['judgement', 'It is strong evidence of the negotiators’ case, but evidence such as budget records is needed to decide whether their prediction was accurate.']
  ]],
  ['Usefulness asserted', 'p2-utility', 1, 3, 1, [
    ['background', 'It seems useful because it was produced at the time.']
  ]],
  ['Documents both support and challenge US self-rule', 'p2-synthesis', 4, 1, 7, [
    ['source', 'The peace treaty ceded the Philippines to America.'],
    ['explanation', 'That undermines the claim since Filipinos did not determine the terms of cession.'],
    ['counter', 'The amendment promised to preserve Cuban independence, which supports the claim in the limited sense that Cuba retained a separate government.']
  ]],
  ['Sources named without inference', 'p2-synthesis', 2, 3, 2, [
    ['source', 'A is the treaty and B promises good government.']
  ]],
  ['New Economic Policy account', 'p4-account', 2, 2, 8, [
    ['fact', 'Civil war and requisitioning left the economy in crisis.'],
    ['sequence', 'After the Kronstadt rising in 1921, the Bolsheviks replaced requisition with a tax in kind and let peasants trade surplus produce, while the state retained heavy industry.']
  ]],
  ['Account with scattered detail', 'p4-account', 1, 1, 2, [
    ['fact', 'The Bolsheviks introduced a tax. Some prices changed.']
  ]],
  ['League humanitarian work discussion', 'p4-discuss', 5, 2, 23, [
    ['explanation', 'Travel documents let stateless refugees cross borders to find work or safety, addressing an immediate problem that national passports could not solve.'],
    ['explanation', 'The health network shared outbreak information between countries, which had wider and more enduring benefits than any single refugee settlement.'],
    ['judgement', 'There is no single measure of importance: in immediate relief the refugee work had a more tangible impact, but sustained health cooperation had wider reach and outlasted particular crises.']
  ]],
  ['League work discussed with assertions', 'p4-discuss', 2, 2, 8, [
    ['reason', 'The League helped refugees and improved health. Both were very important.']
  ]]
];

let errorTotal = 0;
let exact = 0;
const mismatches = [];
for (const [name, type, band, strength, expected, spans] of cases) {
  const task = { type, marks: rubrics[type].max };
  const answer = spans.map(([, quote]) => quote).join(' ');
  const evidence = spans.filter(([kind]) => kind !== 'none').map(([kind, quote]) =>
    ({ kind, quote, comment: 'Credit only for the skill shown.' }));
  const result = markHistoryEvidence(task, { band, strength, evidence, nextStep: 'Develop the least supported point.' }, answer);
  const error = Math.abs(result.total - expected);
  if (!error) exact++;
  else mismatches.push({ name, expected, predicted: result.total });
  errorTotal += error;
  assert(error <= 1, name + ': expected ' + expected + ', got ' + result.total);
}

const describe = makeHistoryTask('1', { marks: 4, prompt: 'Describe the post-war settlement.', guidance: 'Check factual accuracy.' });
assert.throws(() => markHistoryEvidence(describe, {
  band: 4, strength: 4, nextStep: 'Try again.', evidence: [{ kind: 'fact', quote: 'Invented evidence', comment: 'Invalid.' }]
}, 'This sentence does not contain that claim.'), /match its evidence/);
const duplicate = { kind: 'fact', quote: 'Conscription was abolished.', comment: 'Accurate detail.' };
assert.equal(markHistoryEvidence(describe, {
  band: 4, strength: 4, nextStep: 'Add another restriction.', evidence: [duplicate, duplicate]
}, duplicate.quote).total, 1);
console.log(JSON.stringify({ sampleCount: cases.length, exact, withinOne: cases.length,
  meanAbsoluteError: errorTotal / cases.length, mismatches }, null, 2));
