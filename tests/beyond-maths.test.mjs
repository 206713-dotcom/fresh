// Fresh Beyond: the drawing kits behind Linear Algebra, The Proof Toolkit and Olympiad Problem Solving are exact.
// node --test tests/beyond-maths.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
const B = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'beyond');
const read = f => readFileSync(path.join(B, f), 'utf8');
const box = vm.createContext({ console, Math }); box.globalThis = box;
for (const f of ['js/la-kit.js', 'js/ps-kit.js', 'js/geo-kit.js']) vm.runInContext(read(f), box, { filename: f });
const LA = box.LA, near = (a, b, e = 1e-6) => assert.ok(Math.abs(a - b) < e, `${a} is not ${b}`);
const plain = x => JSON.parse(JSON.stringify(x));

test('la-kit: products, determinants, eigenvalues, singular values', () => {
  assert.deepEqual(plain(LA.mul([[1, 2], [3, 4]], [[0, 1], [1, 0]])), [[2, 1], [4, 3]]);
  near(LA.det3([[2, 0, 1], [1, 3, 2], [0, 1, 1]]), 3);
  const e = LA.eig2([[2, 1], [1, 2]]).map(x => x.l).sort(); near(e[0], 1); near(e[1], 3);
  assert.equal(LA.eig2([[0, -1], [1, 0]]), null);
  const M = LA.between([[1, 0], [0, 1]], LA.rot(Math.PI / 2), .5); near(M[0][0], Math.SQRT1_2); near(M[1][0], Math.SQRT1_2);   // a turn is shown as a turn
});

test('ps-kit: the tromino tiling covers every square but the missing one, once', () => {
  for (const [k, r, c] of [[1, 0, 1], [2, 3, 0], [3, 1, 2], [4, 9, 9]]) {
    const n = 2 ** k, seen = new Map(); LA.trominoes(k, r, c).forEach(t => t.cells.forEach(q => seen.set(q.join(), (seen.get(q.join()) || 0) + 1)));
    assert.equal(seen.size, n * n - 1); assert.ok(!seen.has(`${r},${c}`)); assert.ok([...seen.values()].every(v => v === 1));
  }
});

test('geo-kit: constructions come out exactly, wherever the points are', () => {
  const { solve, value } = LA.geo, tri = [['A', 'xy', -90, 165], ['B', 'xy', -205, -120], ['C', 'xy', 205, -120]];
  for (const set of [{}, { A: [40, 150] }, { A: [170, 90] }, { A: [-150, 60] }]) {
    const P = solve([...tri, ['O', 'circum', 'A', 'B', 'C'], ['G', 'centroid', 'A', 'B', 'C'], ['H', 'ortho', 'A', 'B', 'C'], ['I', 'incentre', 'A', 'B', 'C'], ['D', 'bis', 'A', 'B', 'C']], set);
    near(value(P, 'GH/OG', 40), 2, 1e-6); near(value(P, 'OA/OB', 40), 1); near(value(P, 'BD/DC', 40), value(P, 'AB/AC', 40)); near(value(P, '<BAI', 40), value(P, '<IAC', 40));
  }
  for (const a of [40, 95, 160]) {
    const P = solve([['O', 'xy', 0, 0], ['c', 'rad', 'O', 180], ['A', 'on', 'c', 215], ['B', 'on', 'c', 325], ['P', 'on', 'c', 95], ['Q', 'xy', -260, 40], ['X', 'again', 'Q', 'P', 'c'], ['T', 'tan', 'Q', 'c', 1]], { P: a });
    near(value(P, '<APB', 40), 55); near(value(P, 'QX*QP', 40), value(P, 'QT*QT', 40), 1e-5);
  }
});

test('every picture in the notes uses a kind that exists', () => {
  const ok = new Set([...Object.keys(LA.ITEMS), 'text', 'tex']), bad = [];
  for (const c of JSON.parse(read('data/courses.json')).courses) for (const p of c.parts || []) {
    for (const f of JSON.parse(read(`data/tree-${p}.json`)).files) for (const m of read(f.split('?')[0]).matchAll(/^!fig (\{.*\}) \|/gm)) { const o = JSON.parse(m[1]); for (const i of o.items || [o]) if (!ok.has(i.t)) bad.push(`${f}: ${i.t}`); }
  }
  assert.deepEqual(bad, []);
});
