import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createContext, runInContext } from 'node:vm';

async function loadStudyData() {
  const context = createContext({localStorage:{getItem:() => null}});
  for (const name of ['set-text-guides', 'hullabaloo-practice', 'quote-practice']) {
    const script = await readFile(new URL('../english-study-desk/' + name + '.js', import.meta.url), 'utf8');
    runInContext(script, context, {filename:name + '.js'});
  }
  return source => runInContext(source, context);
}

test('Hullabaloo adds 16 questions to each of the 25 chapters and retains the original question order', async () => {
  const run = await loadStudyData();
  run(`const timedTopics = {hullabaloo:{questions:Array.from({length:320}, (_, i) => ({prompt:'Original ' + i}))}};
    installHullabalooQuestions();`);
  assert.equal(run('timedTopics.hullabaloo.questions.length'), 320);
  assert.equal(run('timedTopics.hullabaloo.questions[319].prompt'), 'Original 319');
  assert.equal(run('timedTopics.hullabaloo.questions[319].chapter'), 19);
  assert.equal(run('timedTopics["bank-hullabaloo"].questions.length'), 400);
  assert.equal(run('new Set(timedTopics["bank-hullabaloo"].questions.map(item => item.prompt)).size'), 400);
  assert.ok(run(`timedTopics["bank-hullabaloo"].questions.every((item,index) =>
    item.chapter === Math.floor(index / 16) + 1 && item.passage.includes('Scene summary') && item.hint)`));
});

test('the Hullabaloo-only draw excludes its previous quote and the private bank deduplicates and caps imports', async () => {
  const run = await loadStudyData();
  assert.equal(run('hullabalooQuotations.length'), 14);
  assert.ok(run(`const initial = drawQuote(null, true, () => 0);
    drawQuote(initial.item, true, () => 0).item !== initial.item &&
    initial.group.title === "Hullabaloo in the Guava Orchard"`));
  assert.equal(run(`addHullabalooQuotes("2 | carrying the world over his head\\n99 | Invalid chapter").skipped`), 2);
  assert.equal(run(`addHullabalooQuotes(Array.from({length:10001}, (_, index) =>
    "19 | Practice entry " + index).join("\\n")).added`), 10000);
  assert.equal(run('personalHullabalooQuotes.length'), 10000);
  assert.equal(run('drawQuote(null, true, () => .99999).item.line'), 'Practice entry 9999');
});
