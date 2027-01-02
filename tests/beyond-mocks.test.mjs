// Fresh Beyond: the fixed OFM mock papers (beyond/data/mocks/). Run: node --test tests/beyond-mocks.test.mjs
// Each paper is 25 four-option multiple-choice questions on the STPM syllabus (OFM rounds 1 and 2: topics 1–26), with a
// worked explanation for every question. The key must not give itself away: the letters are spread evenly and the right
// option is no more often the longest (or the shortest) than chance would make it.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url)), B = path.join(root, 'beyond'), D = path.join(B, 'data/mocks');
const require = createRequire(import.meta.url), katex = require(path.join(B, 'js/katex.min.js'));
const LECT = {};   // lecture id → topic number, from the course trees
for (const p of ['ofm-1', 'ofm-2', 'ofm-3']) for (const T of JSON.parse(readFileSync(path.join(B, `data/tree-${p}.json`), 'utf8')).topics) for (const L of T.lectures) LECT[L.id] = +T.n;
const BP0 = new Set(['bp0-a', 'bp0-b'].flatMap(p => JSON.parse(readFileSync(path.join(B, `data/tree-${p}.json`), 'utf8')).topics.flatMap(T => T.lectures.map(L => L.id))));   // BPhO Round 0: its papers keep the same rules, on its own lessons
const files = existsSync(D) ? readdirSync(D).filter(f => /^(ofm|bp0)-m\d+\.json$/.test(f)).sort((a, b) => b.slice(0, 3).localeCompare(a.slice(0, 3)) || parseInt(a.slice(5)) - parseInt(b.slice(5))) : [];
const papers = files.map(f => ({ f, p: JSON.parse(readFileSync(path.join(D, f), 'utf8')) }));
// what a reader sees of an option: TeX commands and braces removed, so "longest" means longest on the screen
const seen = s => String(s).replace(/\\(?:text|mathrm|,|;|!|quad|left|right|dfrac|tfrac|frac)\b/g, '').replace(/\\[a-zA-Z]+/g, 'x').replace(/[{}$^_\\]/g, '').replace(/\s+/g, ' ').trim().length;
const texOk = (s, where) => { const t = String(s); assert.equal((t.match(/\$/g) || []).length % 2, 0, `${where}: unbalanced $`); for (const m of t.matchAll(/\$([^$]+)\$/g)) { try { katex.renderToString(m[1], { throwOnError: true }); } catch (e) { assert.fail(`${where}: TeX does not render: ${m[1]} (${e.message})`); } } };

test('the mock index lists every paper, and every paper exists', { skip: !papers.length && 'no mock papers yet' }, () => {
  const idx = JSON.parse(readFileSync(path.join(D, 'index.json'), 'utf8'));
  assert.deepEqual(idx.papers.map(x => x.file), files, 'index.json lists exactly the paper files, in order');
  idx.papers.forEach(x => { assert.ok(x.id && x.title, 'each index entry has an id and a title'); });
});

for (const { f, p } of papers) test(`${f}: 25 sound questions on the syllabus, with a key that gives nothing away`, () => {
  assert.ok(p.id && p.title, 'id and title');
  assert.equal(p.q.length, 25, '25 questions');
  const keys = [0, 0, 0, 0]; let longest = 0, shortest = 0, run = 1;
  const sem = [0, 0, 0], topics = new Set();
  p.q.forEach((x, i) => {
    const w = `${f} Q${i + 1}`;
    if (/^bp0/.test(f)) assert.ok(BP0.has(x.l), `${w}: l must be a Round 0 lesson (got ${x.l})`); else assert.ok(LECT[x.l], `${w}: l must be an OFM lecture id in topics 1–26 (got ${x.l})`);
    if (!/^bp0/.test(f)) assert.ok(LECT[x.l] >= 1 && LECT[x.l] <= 26, `${w}: topic 1–26`);
    assert.ok(typeof x.q === 'string' && x.q.length > 40, `${w}: a full question`);
    assert.ok(Array.isArray(x.o) && x.o.length === 4 && x.o.every(o => typeof o === 'string' && o.trim()), `${w}: four options`);
    assert.equal(new Set(x.o.map(o => o.trim())).size, 4, `${w}: four different options`);
    assert.ok(Number.isInteger(x.a) && x.a >= 0 && x.a < 4, `${w}: a is 0–3`);
    assert.ok(typeof x.y === 'string' && x.y.length >= 160, `${w}: a full explanation (y, at least 160 characters)`);
    [x.q, ...x.o, x.y].forEach((s, k) => texOk(s, `${w} ${['stem', 'A', 'B', 'C', 'D', 'explanation'][k]}`));
    keys[x.a]++; if (i && x.a === p.q[i - 1].a) { run++; assert.ok(run <= 3, `${w}: the same letter four times running`); } else run = 1;
    const L = x.o.map(seen), mx = Math.max(...L), mn = Math.min(...L);
    if (L[x.a] === mx && L.filter(v => v === mx).length === 1) longest++;
    if (L[x.a] === mn && L.filter(v => v === mn).length === 1) shortest++;
    const t = LECT[x.l] || x.l; sem[t <= 12 ? 0 : t <= 19 ? 1 : 2]++; topics.add(t);
  });
  keys.forEach((k, j) => assert.ok(k >= 4 && k <= 8, `${f}: ${'ABCD'[j]} is the answer ${k} times (keep each letter 4–8)`));
  assert.ok(longest <= 8, `${f}: the right option is the longest in ${longest} of 25 (at most 8)`);
  assert.ok(shortest <= 8, `${f}: the right option is the shortest in ${shortest} of 25 (at most 8)`);
  if (!/^bp0/.test(f)) assert.ok(sem[0] >= 9 && sem[1] >= 7 && sem[2] >= 6, `${f}: semesters 1/2/3 have ${sem.join('/')} questions (need at least 9/7/6)`);
  assert.ok(topics.size >= 15, `${f}: ${topics.size} topics (need at least 15)`);
});

test('no question appears in two papers, and across all papers the key stays fair', { skip: papers.length < 2 && 'fewer than two papers' }, () => {
  const stems = new Map(); let n = 0, longest = 0;
  for (const { f, p } of papers) p.q.forEach((x, i) => {
    const k = x.q.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 90); assert.ok(!stems.has(k), `${f} Q${i + 1} repeats ${stems.get(k)}`); stems.set(k, `${f} Q${i + 1}`);
    const L = x.o.map(seen), mx = Math.max(...L); n++; if (L[x.a] === mx && L.filter(v => v === mx).length === 1) longest++;
  });
  assert.ok(longest / n <= 0.3, `the right option is the longest in ${longest} of ${n} questions overall (at most 30%)`);
});
