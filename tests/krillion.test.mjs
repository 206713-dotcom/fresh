// Krillion (krillion/): the question banks and the marking. Run: node --test tests/krillion.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { createRequire } from 'node:module';
import vm from 'node:vm';
import { all } from '../krillion/check.mjs';
const K = createRequire(import.meta.url)('../krillion/match.js');
const { out, banks } = all();
const root = new URL('../', import.meta.url), read = (f) => readFileSync(new URL(f, root), 'utf8');
const box = { window: {} }; vm.runInNewContext(read('krillion/subjects.js'), box);
const SUBS = box.window.KRILL_SUBJECTS;
const find = (id, start) => { const q = banks[id].find((x) => x.q.startsWith(start)); assert.ok(q, start); return q; };

test('every bank reads cleanly: each answer is accepted as itself and no near miss is', () => assert.deepEqual(out, []));

test('every subject on the page has a bank with at least two days of questions', () => {
  for (const s of SUBS) {
    const n = (s.from || [s.id]).reduce((t, id) => { assert.ok(banks[id], id); return t + banks[id].filter((q) => !s.from || q.shared).length; }, 0);
    assert.ok(n >= 14, `${s.id} has ${n} questions`);
  }
});

test('typed answers: spellings, plurals and small typos count; near misses and other things do not', () => {
  const enz = find('biology', 'Name an enzyme'), alk = find('chemistry', 'Name an organic'), ion = find('chemistry', 'Name an ion'), unit = find('physics', 'Name a unit');
  const says = (q, s) => (K.check(q, s).answer || {}).name;
  assert.equal(says(enz, ' Amylase '), 'amylase'); assert.equal(says(enz, 'amilase'), 'amylase'); assert.equal(says(enz, 'proteases'), 'protease');
  assert.equal(says(enz, 'bile'), undefined); assert.ok(K.check(enz, 'bile').no); assert.equal(says(enz, 'insulin'), undefined); assert.equal(says(enz, ''), undefined);
  assert.equal(says(alk, 'ethane'), 'ethane'); assert.equal(says(alk, 'ethene'), 'ethene'); assert.equal(says(alk, 'propan-1-ol'), 'propanol');
  assert.equal(says(ion, 'Fe³⁺'), 'iron(III)'); assert.equal(says(unit, 'N/m'), 'N/m'); assert.equal(says(unit, 'Nm'), 'newton metre');
});

test('the number questions list every right answer and nothing else', () => {
  const upTo = (n, f, from = 1) => Array.from({ length: n - from + 1 }, (_, i) => i + from).filter(f), prime = (n) => n > 1 && !upTo(n - 1, (d) => n % d === 0, 2).length;
  const list = (f, n) => { const a = []; for (let i = 1; f(i) <= n; i++) a.push(f(i)); return a; };
  const fib = [0, 1, 2]; while (fib.at(-1) + fib.at(-2) < 10000) fib.push(fib.at(-1) + fib.at(-2));
  const want = {
    'Give a prime': upTo(100, prime), 'Give a factor of 360': upTo(360, (n) => 360 % n === 0), 'Give a square number': list((n) => n * n, 1000),
    'Give a cube number': list((n) => n ** 3, 10000), 'Give a triangular': list((n) => n * (n + 1) / 2, 300), 'Give a Fibonacci': fib,
    'Give a power of 2': Array.from({ length: 17 }, (_, i) => 2 ** i), 'Give an angle': [0, 30, 90, 150, 180, 210, 270, 330, 360],
    'Give the size': upTo(360, (n) => n > 2 && 360 % n === 0).map((n) => 180 - 360 / n).filter(Number.isInteger),
  };
  for (const [q, w] of Object.entries(want)) assert.deepEqual(find('mathematics', q).answers.map((a) => +a.name).sort((a, b) => a - b), [...w].sort((a, b) => a - b), q);
});

test('the homepage opens Krillion, and Krillion leads back', () => {
  const home = read('index.html'), page = read('krillion/index.html');
  assert.match(home, /id="krillion"[\s\S]*?href="krillion\/"/); assert.match(page, /href="\.\.\/" aria-label="Back to the Fresh homepage"/);
  for (const m of page.matchAll(/(?:src|href)="([^"#:]+?)(?:\?[^"]*)?"/g)) assert.ok(existsSync(new URL(m[1], new URL('krillion/', root))), m[1]);
});

test('the top percent: always the same for the same dive, better the deeper it is, and like a class of students', () => {
  const C = createRequire(import.meta.url)('../krillion/curve.js');
  for (const s of SUBS) {
    const qs = (s.from || [s.id]).flatMap((id) => banks[id].filter((q) => !s.from || q.shared)).slice(0, 7), c = C.of(qs, s.id), again = C.of(qs, s.id); let last = 101;
    for (let m = 0; m <= C.MAX; m += 50) { const p = c.top(m); assert.equal(p, again.top(m)); assert.ok(p <= last && p >= 0, `${s.id} ${m}`); last = p; }
    assert.ok(c.top(2100) > 35 && c.top(2100) < 65, `${s.id}: seven middling answers are about average`); assert.ok(c.top(3500) < 15 && c.top(5000) < 1, s.id);
  }
  assert.equal(C.say(0), 'Top 0.1%'); assert.equal(C.say(.34), 'Top 0.3%'); assert.equal(C.say(12.4), 'Top 12%'); assert.equal(C.say(100), 'Top 99%');
});
