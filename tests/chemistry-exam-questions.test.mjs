// Quilio Chemistry: the structured exam questions (subjects/chemistry/data/exam-igcse.txt, read by js/exam-questions.js).
// Every part has a full mark scheme, every model answer earns its marks by the site's own marking, copying the question
// earns none, and every calculation's last step gives its answer.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const CH = path.join(path.dirname(fileURLToPath(import.meta.url)), '../subjects/chemistry');
const require = createRequire(import.meta.url);
const read = p => fs.readFileSync(path.join(CH, p), 'utf8').replace(/\r\n/g, '\n');   // Windows checkouts use CRLF
const Guide = require(path.join(CH, 'js/parse.js')), { parse } = require(path.join(CH, 'js/exam-questions.js'));
const warn = [], QS = parse(read('data/exam-igcse.txt'), Guide, warn);
const parts = QS.flatMap(q => q.parts.map(p => ({ ...p, id: q.id + p.l })));
const tree = JSON.parse(read('data/tree.json')).stages.find(s => s.id === 'igcse');
const ctx = vm.createContext({ setTimeout, clearTimeout, AbortController, console, Promise });
vm.runInContext(read('js/ai-marker.js'), ctx); const { instant } = ctx.QuilioMarker;
// answers as they are typed on a keyboard: H2O, not H₂O
const typed = s => s.replace(/\$[^$]*\$/g, ' ').normalize('NFKC').replace(/−/g, '-');

test('the file reads with no warnings, and every IGCSE topic has at least two questions', () => {
  assert.deepEqual(warn, []);
  assert.equal(new Set(QS.map(q => q.id)).size, QS.length);
  for (const t of tree.topics) {
    const hash = 'igcse-t' + t.n, qs = QS.filter(q => q.topic === hash); assert.ok(qs.length >= 2, hash);
    qs.forEach((q, i) => { assert.equal(q.n, i + 1, q.id); assert.ok(q.marks >= 8 && q.marks <= 16, `${q.id}: ${q.marks} marks`); assert.ok(q.parts[0].b.length, q.id + ' has a situation'); assert.equal(new Set(q.parts.map(p => p.l)).size, q.parts.length, q.id); });
  }
  const lecs = new Set(tree.topics.flatMap(t => t.lectures.map(l => l.id))); parts.forEach(p => assert.ok(lecs.has(p.lec), p.id + ' ' + p.lec));
});

test('every part has one kind of answer and one marking point for each mark', () => {
  for (const p of parts) {
    if (p.k === 'c') { assert.equal(p.o.length, 4, p.id); assert.ok(p.right >= 0 && p.m === 1 && p.y, p.id); }
    else { assert.equal(p.p.length, p.m, p.id + ': points and marks'); if (p.k === 'q') { assert.ok(p.a, p.id + ' has a model answer'); p.p.forEach(x => assert.ok(x[1], p.id + ': key words for ' + x[0])); } }
  }
});

test('model answers score full marks, and a copied question scores 0', () => {
  const bad = [];
  for (const p of parts.filter(p => p.k === 'q')) {
    const got = instant(p.it.q, typed(p.a)); if (got.score !== p.m) bad.push(`${p.id}: ${got.score}/${p.m} ${got.flag || ''} ${JSON.stringify(got.hits)}`);
    if (instant(p.it.q, typed(p.q)).score) bad.push(p.id + ': the question copied scores');
  }
  assert.deepEqual(bad, []);
});

test('the last step of each calculation gives the answer', () => {
  for (const p of parts.filter(p => p.k === 'n')) {
    const last = p.p.at(-1)[0].normalize('NFKC').replace(/−/g, '-').replace(/(\d) (?=\d{3}\b)/g, '$1'), a = Number(p.ans[0]); assert.ok(Number.isFinite(a), p.id);
    const nums = (last.match(/-?\d+(?:\.\d+)?/g) || []).map(Number); assert.ok(nums.some(n => Math.abs(n - a) <= 1e-9), `${p.id}: ${a} in "${last}"`);
    // the sums written in the steps are right
    for (const [st] of p.p) for (const m of st.normalize('NFKC').replace(/−/g, '-').replace(/(\d) (?=\d{3}\b)/g, '$1').replace(/(\d+(?:\.\d+)?)% of /g, '$1 ÷ 100 × ').matchAll(/([\d(][\d.()×÷+\- ]*[\d)]) = (-?\d+(?:\.\d+)?)/g)) {
      if (!/[×÷+]| - /.test(m[1])) continue; const v = Function(`return (${m[1].replace(/×/g, '*').replace(/÷/g, '/')})`)(), w = Number(m[2]);
      assert.ok(Math.abs(v - w) <= Math.abs(w) * 0.002 + 1e-12, `${p.id}: ${m[0]} is ${v}`);
    }
  }
});

// Equations written out with their products must balance
test('equations balance', () => {
  const side = s => { const n = {}; let q = 0; for (let t of s.split(' + ')) { t = t.trim().replace(/\((?:s|l|g|aq)\)$/, ''); const m = /^(\d*)(.+)$/.exec(t), k = +(m[1] || 1); let f = m[2];
      const c = /(\^?)([⁰¹²³⁴-⁹]*)([⁺⁻])$/.exec(f) || null; if (c) { q += k * (c[2] ? +c[2].normalize('NFKC') : 1) * (c[3] === '⁺' ? 1 : -1); f = f.slice(0, -c[0].length); } if (f === 'e') continue;
      f = f.normalize('NFKC'); const add = (str, mul) => { str = str.replace(/\(([^()]*)\)(\d*)/g, (x, a, b) => { add(a, mul * +(b || 1)); return ''; }); for (const e of str.matchAll(/([A-Z][a-z]?)(\d*)/g)) n[e[1]] = (n[e[1]] || 0) + mul * +(e[2] || 1); }; add(f, k); } return JSON.stringify([Object.entries(n).sort(), q]); };
  let seen = 0; const text = read('data/exam-igcse.txt');
  const unTex = s => s.replace(/ X\}/, ' C_2H_4}').replace(/^\$\$\\mathrm\{(.*)\}\$\$$/, '$1').replace(/_\{?(\d+)\}?/g, '$1').replace(/\\right(?:arrow|leftharpoons)/, '→').replace(/\((?:g|s|l|aq)\)/g, '');
  const eqs = text.split('\n').filter(l => l.startsWith('$$')).map(unTex).concat([...text.matchAll(/(?:^|: |is |\+ )((?:\d*[A-Z(][\w₀-₉()⁰-⁹²³¹⁺⁻]*|\d*e⁻)(?: \+ (?:\d*[A-Z(][\w₀-₉()⁰-⁹²³¹⁺⁻]*|\d*e⁻))* → [^:.\n|]+?)(?= ::|[.:\n])/gm)].map(m => m[1]));
  for (const e of eqs) { if (/=|[a-z]{4}/.test(e)) continue; const [a, b] = e.split(' → '); if (/^H₂ \+ O₂|^Fe²⁺ → Fe³⁺$/.test(e)) continue; seen++; assert.equal(side(a), side(b), e); }
  assert.ok(seen >= 15, 'equations read: ' + seen);
});
