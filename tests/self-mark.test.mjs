// "Mark it myself" (subjects/self-mark.js): the sums behind it, and every subject with written answers offering it.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createRequire } from 'node:module';

const { parts } = createRequire(import.meta.url)('../subjects/self-mark.js');
const read = file => fs.readFileSync(new URL('../subjects/' + file, import.meta.url), 'utf8');
const v = (on = [], pick = {}) => ({ on: new Set(on), pick });

test('ticked points count, and never more than the marks of the question', () => {
  const o = { max: 2, points: ['a', 'b', 'c'] };
  assert.deepEqual(parts(o, v()).hits, [false, false, false]);
  assert.equal(parts(o, v(['0-1'])).score, 1);
  assert.equal(parts(o, v(['0-0', '0-1', '0-2'])).score, 2);
  assert.deepEqual(parts(o, v(['0-2'])).hits, [false, false, true]);
});

test('each part of a scheme has its own maximum', () => {
  const o = { max: 8, groups: [{ max: 2, points: ['a', 'b'] }, { max: 6, points: ['up to 3 marks per point'] }] };
  assert.equal(parts(o, v(['0-0', '0-1'], { 1: 4 })).score, 6);
  assert.equal(parts(o, v(['1-0'])).score, 0, 'a part with fewer points than marks is chosen, not ticked');
});

test('alternative routes: the best one counts, not the sum', () => {
  const o = { max: 2, best: true, groups: [{ max: 2, points: ['a', 'b'] }, { max: 2, points: ['c', 'd'] }] };
  assert.equal(parts(o, v(['0-0', '1-0'])).score, 1);
  assert.equal(parts(o, v(['0-0', '1-0', '1-1'])).score, 2);
});

test('a scheme without points: the student chooses the mark', () => {
  assert.equal(parts({ max: 6, scheme: 'levels' }, v([], { 0: 5 })).score, 5);
});

test('every subject with AI marking loads Mark it myself before its own marking code', () => {
  for (const [page, after] of [['chemistry/index.html', 'js/ai-marker.js'], ['igcse-cs/index.html', 'local-marker.js'], ['coordinated-science/index.html', 'local-marker.js'],
    ['economics/index.html', '<script src="site/practice.js'], ['business/learn/index.html', '<script defer src="site/practice.js']]) {
    const html = read(page), at = html.indexOf('self-mark.js');
    assert.ok(at > 0, page); assert.ok(html.indexOf(after) > at, page + ': before ' + after);
  }
  assert.match(read('biology/site/app.js'), /data-bself>Mark it myself</);
});

test('only the AI buttons wait for the download; the answer boxes stay open', () => {
  assert.match(read('local-marker.js'), /lock: '\[data-lm="mark"\], \[data-gp="mark"\]'/);
  assert.match(read('economics/site/practice.js'), /const LOCK = '\[data-wq-ai\] \[data-wq-mark\], \[data-wq-local\]'/);
  // homework is the exception: its marks go to the teacher
  assert.match(read('chemistry/js/ai-marker.js'), /const LOCK = '\.hw-quiet \.q\[data-k="q"\] textarea, \[data-act="mark"\]/);
  assert.match(read('chemistry/js/classroom.js'), /#hwBody \[data-rv="self"\]'\)\.forEach\(b => b\.remove\(\)\)/);
});

test('a save is heard even on cards that stop their own clicks', async () => {
  const on = {}, box = { dataset: { sm: 'x' }, querySelector: () => ({ textContent: '', innerHTML: '' }) };
  const doc = { addEventListener: (type, fn, capture) => { on[type] = { fn, capture }; }, getElementById: () => ({}) };
  const root = { document: doc }; new Function('window', 'module', read('self-mark.js'))(root, undefined);
  let saved = null; root.SelfMark.html('x', { max: 2, points: ['a', 'b'], save: r => { saved = r; } });
  assert.equal(on.click.capture, true); assert.equal(on.change.capture, true);
  on.change.fn({ target: { dataset: { smTick: '0-1' }, checked: true, closest: () => box } });
  on.click.fn({ target: { closest: s => s === '[data-sm]' ? box : { dataset: { smSave: '' } } } });
  assert.deepEqual(saved, { score: 1, max: 2, hits: [false, true] });
});

test('a subject with its own AI: its files are pinned to one version, the page loads it, and its runtime is in the repo', () => {
  const src = read('own-ai/own-ai.js'), list = [...src.matchAll(/^ {4}(\w+): \{ name: .*files: '([^']+)'/gm)];
  assert.deepEqual(list.map(m => m[1]), ['biology']);
  for (const [, id, files] of list) assert.match(files, new RegExp(`^https://raw\\.githubusercontent\\.com/Junyi-chai/fresh-ai/[0-9a-f]{40}/${id}/$`));
  assert.match(read('biology/index.html'), /own-ai\/own-ai\.js\?v=\d+" data-subject="biology"/);
  // the worker borrows the photo reader's copy of the runtime: deleting that folder would stop this AI
  for (const f of ['ort/ort.min.mjs', 'ort/ort-wasm-simd-threaded.mjs', 'ort/ort-wasm-simd-threaded.wasm', 'transformers/transformers.min.js']) assert.ok(read('business/ocr-test/assets/vendor/' + f).length > 1000, f);
});

test('starting a written answer recommends the AI once a visit, and never locks the answer box', () => {
  const root = p => fs.readFileSync(new URL('../' + p, import.meta.url), 'utf8');
  assert.match(root('fresh-ai-gate.js'), /if \(offered \|\| open_\(\)\) return Promise\.resolve\(\);/);
  for (const p of ['business/learn/site/practice.js', 'economics/site/practice.js', 'biology/site/app.js']) assert.match(read(p), /setTimeout\(offerAI, 0, e\.target\)/, p);
  for (const p of ['business/learn/site/tools.js', 'biology/site/tools.js', 'economics/revision-lab.js']) assert.match(read(p), /offerAI\(\)/, p + ': a mock asks before its clock starts');
});
