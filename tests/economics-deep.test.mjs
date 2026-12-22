// Economics, Go deeper (subjects/economics/lesson-deep.js): every lesson has a section, every sum written in it
// is right, and every diagram's curves cross where its labels say. Run: node --test tests/economics-deep.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const dir = new URL('../subjects/economics/', import.meta.url);
const context = { window: {} };
vm.createContext(context);
vm.runInContext(readFileSync(new URL('lesson-deep.js', dir), 'utf8'), context);
vm.runInContext(readFileSync(new URL('catalog.js', dir), 'utf8') + ';window.catalog = catalog', context);
const { lessonDeep, econDeepFigure, catalog } = context.window;
const lessons = catalog.flatMap(c => c.groups.flatMap(g => g.lessons));
const strings = e => [...e.steps, ...(e.chain ? [e.chain[0], ...e.chain[1]] : []), ...(e.table || []).flat(), ...(e.ex || []), ...(e.not || []).flat(), e.tip, ...[e.fig, e.fig2].filter(Boolean).flatMap(f => [f.title, f.caption])];

test('every lesson has a complete Go deeper section', () => {
  for (const { id, title } of lessons) {
    const e = lessonDeep[id];
    assert.ok(e, `${id} ${title} has no entry`);
    assert.ok(e.steps.length >= 2 && e.ex.length === 2 && e.not.length >= 2 && e.tip, `${id} is missing a part`);
    if (e.chain) assert.ok(e.chain[1].length >= 4 && e.chain[1].length <= 6, `${id} chain length`);
    if (e.table) assert.ok(e.table.every(r => r.length === e.table[0].length), `${id} table rows differ in length`);
    for (const s of strings(e)) assert.ok(typeof s === 'string' && !/—|undefined|<|\$\{/.test(s), `${id}: ${s}`);
  }
  assert.equal(Object.keys(lessonDeep).length, lessons.length);
});

test('every sum written in the text is right', () => {
  let sums = 0;
  const number = '\\(?[+−-]?\\$?[\\d,]*\\.?\\d+(?: (?:billion|million))?%?\\)?';
  const sum = `${number}(?: ?[×÷+−] ?${number})*`, chain = new RegExp(`${sum}(?: = (?:about )?${sum})+`, 'g'); // a ÷ b = c, or a ÷ (b + c) = d ÷ e = f
  const clean = s => s.replace(/ (?:billion|million)/g, m => m === ' billion' ? 'e9' : 'e6').replace(/[$,%]/g, '').replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-').replace(/ /g, '');
  for (const [id, e] of Object.entries(lessonDeep)) for (const s of strings(e)) for (const m of s.matchAll(chain)) {
    const parts = m[0].split(/ = (?:about )?/), right = parts.pop();
    if (/% of $/.test(s.slice(Math.max(0, m.index - 6), m.index))) continue; // "10% of $10,000 = $1,000" is not a plain sum
    const said = Number(vm.runInNewContext(clean(right))), places = (right.match(/\.(\d+)/)?.[1] || '').length;
    for (const left of parts) {
      if ((left.match(/\(/g) || []).length !== (left.match(/\)/g) || []).length || !/[×÷+−] /.test(left)) continue;
      const value = Number(vm.runInNewContext(clean(left)));
      // the answer may be given as a percentage, or in billions or millions like the figures before it
      const scales = [1, ...(/%$/.test(right) && !/%/.test(left) ? [100] : []), ...(/illion/.test(left) && !/illion/.test(right) ? [1e-9, 1e-6] : []), ...(/illion/.test(right) && !/illion/.test(left) ? [1e6, 1e9] : [])];
      assert.ok(scales.some(k => Math.abs(value * k - said) <= Math.max(0.5 * 10 ** -places, 1e-9 * Math.abs(said)) + 1e-9), `${id}: ${m[0]} gives ${value}`);
      if (process.env.SHOW_SUMS) console.log(id, left, '=', right);
      sums++;
    }
  }
  assert.ok(sums >= 60, `only ${sums} sums were found`);
});

const paths = svg => [...svg.matchAll(/<path d="M([\d.]+) ([\d.]+)L([\d.]+) ([\d.]+)" fill="none" stroke="#[0-9a-f]+" stroke-width="3"(?: stroke-dasharray="7 5")?\/><text x="[\d.]+" y="[\d.]+">([^<]+)</g)]
  .map(([, x1, y1, x2, y2, name]) => ({ name, x1: +x1, y1: +y1, x2: +x2, y2: +y2 }));
const cross = (a, b) => { const ma = (a.y2 - a.y1) / (a.x2 - a.x1), mb = (b.y2 - b.y1) / (b.x2 - b.x1), x = (b.y1 - a.y1 + ma * a.x1 - mb * b.x1) / (ma - mb); return [x, a.y1 + ma * (x - a.x1)]; };

test('diagrams: demand slopes down, supply slopes up, and each equilibrium dot is on the crossing', () => {
  let drawn = 0;
  for (const [id, e] of Object.entries(lessonDeep)) for (const f of [e.fig, e.fig2].filter(Boolean)) {
    const svg = econDeepFigure(f); drawn++;
    assert.ok(svg.includes('<svg') && !/NaN|undefined/.test(svg), `${id} ${f.k}`);
    const lines = paths(svg), D = lines.filter(l => /^D|D$/.test(l.name)), S = lines.filter(l => /^S|S$/.test(l.name)), dots = [...svg.matchAll(/<circle cx="([\d.]+)" cy="([\d.]+)"/g)].map(m => [+m[1], +m[2]]);
    // on screen y grows downwards
    for (const l of D) assert.ok((l.y2 - l.y1) / (l.x2 - l.x1) > 0, `${id}: ${l.name} should slope down`);
    for (const l of S) assert.ok((l.y2 - l.y1) / (l.x2 - l.x1) < 0, `${id}: ${l.name} should slope up`);
    if (['eq', 'dshift', 'mk', 'maxp', 'minp', 'gaps', 'tax'].includes(f.k)) {
      const [first, last] = [cross(D[0], S[0]), cross(D.at(-1), S.at(-1))];
      for (const [x, y] of [first, last]) assert.ok(dots.some(([a, b]) => Math.hypot(a - x, b - y) < .6), `${id}: no dot at the equilibrium of ${f.k}`);
      if (f.k === 'mk') {
        if (f.d && !f.s) assert.ok(Math.sign(last[0] - first[0]) === Math.sign(f.d) && Math.sign(first[1] - last[1]) === Math.sign(f.d), `${id}: a demand shift moves price and quantity together`);
        if (f.s && !f.d) assert.ok(Math.sign(last[0] - first[0]) === Math.sign(f.s) && Math.sign(last[1] - first[1]) === Math.sign(f.s), `${id}: a supply shift moves price and quantity opposite ways`);
      }
    }
  }
  assert.ok(drawn >= 18, `${drawn} diagrams`);
});
