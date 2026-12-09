import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';

const sources = ['paper1-bank.js', 'paper1-render.js']
  .map(name => readFileSync(new URL(name, import.meta.url), 'utf8'));
const context = vm.createContext({});
vm.runInContext(sources.join('\n') + '\nglobalThis.paper1 = EconPaper1; globalThis.view = EconPaper1View;', context);
const { paper1, view } = context;
const { practice, mocks, byId } = paper1.build();
const keyCounts = items => [0, 1, 2, 3].map(k => items.filter(item => item.answer === k).length);
const hasDiagram = item => Boolean(item.graph || item.optionGraphs);
const hasVisual = item => Boolean(item.data || hasDiagram(item) || item.rows);

function longestOptionAccuracy(items) {
  const correct = items.reduce((sum, item) => {
    const lengths = item.options.map(option => option.length);
    const longest = Math.max(...lengths);
    return sum + (lengths[item.answer] === longest ? 1 / lengths.filter(length => length === longest).length : 0);
  }, 0);
  return correct / items.length;
}

test('chapter bank covers the official checklist with balanced key positions', () => {
  assert.equal(practice.length, 3000);
  for (let chapter = 0; chapter < 6; chapter++) {
    const items = practice.filter(item => item.c === chapter);
    assert.deepEqual(keyCounts(items), [125, 125, 125, 125]);
    assert.equal(items.filter(hasVisual).length, 250);
    assert.equal(items.slice(0, 10).filter(hasVisual).length, 5);
    assert.ok(longestOptionAccuracy(items) <= 0.26);
  }
  const checklist = readFileSync(new URL('revision-lab.js', import.meta.url), 'utf8').split('const checklistOutcomes')[1];
  const official = [...checklist.matchAll(/\["([1-6]\.\d+\.\d+)","/g)].map(match => match[1]).sort();
  assert.equal(official.length, 113);
  assert.deepEqual([...new Set(practice.map(item => item.outcome))].sort(), official);
});

test('numbered and random papers have 20 text and 20 visual questions', () => {
  assert.equal(mocks.length, 50);
  for (const paper of [...mocks, ...Array.from({length: 12}, () => paper1.mixedPaper())]) {
    assert.equal(new Set(paper.map(item => item.id)).size, 40);
    assert.deepEqual(keyCounts(paper), [10, 10, 10, 10]);
    assert.equal(paper.filter(hasVisual).length, 20);
    assert.ok([5, 6].includes(paper.filter(hasDiagram).length));
    for (let offset = 0; offset < paper.length; offset += 10) {
      const block = paper.slice(offset, offset + 10);
      assert.equal(block.filter(hasVisual).length, 5);
      assert.ok([1, 2].includes(block.filter(hasDiagram).length));
    }
  }
  assert.ok(longestOptionAccuracy(mocks.flat()) <= 0.26);
  const active = [...practice, ...mocks.flat()];
  assert.equal(new Set(active.map(item => item.id)).size, 5000);
  for (const item of active.filter(item => item.id.endsWith('-TEXT'))) {
    const original = byId.get(item.id.slice(0, -5));
    assert.ok(original && hasVisual(original), item.id);
    assert.equal(original.answer, item.answer, item.id);
    if (item.id.includes('-CH')) assert.equal(paper1.archivedPractice(original.id), original);
  }
});

test('every item renders four choices and any supplied figure uses finite coordinates', () => {
  for (const item of byId.values()) {
    assert.equal(new Set(item.options).size, 4, item.id);
    assert.ok(item.why, item.id);
    assert.doesNotMatch(item.q, /consider this|which best illustrates/i);
    const html = view.stimulus(item) + view.radios(item, 'test', {required: false});
    assert.equal((html.match(/type="radio"/g) ?? []).length, 4, item.id);
    assert.doesNotMatch(html, /\b(?:NaN|undefined|Infinity)\b/, item.id);
    if (item.optionGraphs) assert.equal((html.match(/<svg/g) ?? []).length, 4, item.id);
    if (item.rows) assert.match(html, /scope="col"/, item.id);
  }
});

