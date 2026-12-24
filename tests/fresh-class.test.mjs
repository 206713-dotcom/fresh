// Fresh Game (fresh-class.js + class/<subject>.js): checks every subject pack. Run: node --test tests/fresh-class.test.mjs
// One pack only: FRESH_CLASS=biology node --test tests/fresh-class.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import path from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
const only = process.env.FRESH_CLASS;
const files = readdirSync(path.join(root, 'class')).filter((f) => f.endsWith('.js') && (!only || f === only + '.js'));
const POINTS = ['mathematics', 'english-language', 'english-literature', 'biology', 'chemistry', 'computer-science', 'design-and-technology', 'geography', 'history', 'sociology', 'economics', 'business-studies', 'sat'];
const LOOKS = ['blob', 'crystal', 'machine', 'eye', 'serpent'];
const MOTIFS = ['cells', 'atoms', 'gears', 'stars', 'waves', 'hex', 'grid', 'map', 'chart', 'chars'];
const hex = /^#[0-9a-f]{6}$/i;

function load(f) {
  let pack;
  vm.runInNewContext(readFileSync(path.join(root, 'class', f), 'utf8'), { window: { FreshClass: { register: (p) => (pack = p) } } });
  return pack;
}

test('engine parses', () => { new vm.Script(readFileSync(path.join(root, 'fresh-class.js'), 'utf8')); });

for (const f of files) test('pack ' + f, () => {
  const p = load(f), id = f.slice(0, -3);
  assert.ok(p, 'calls window.FreshClass.register');
  assert.equal(p.id, id, 'id matches file name');
  assert.ok(POINTS.includes(p.points), 'points is a GIS Points subject id');
  assert.ok(p.name);
  const t = p.theme;
  for (const k of ['accent', 'ink', 'boss']) assert.match(t[k], hex, 'theme.' + k);
  assert.ok(t.bg.length === 2 && t.bg.every((c) => hex.test(c)), 'theme.bg: two #rrggbb');
  assert.ok(t.glyph && t.glyph.length <= 3, 'theme.glyph');
  assert.ok(MOTIFS.includes(t.motif), 'theme.motif');
  if (t.motif === 'chars') assert.ok(t.chars?.length >= 4, 'chars motif needs theme.chars');
  assert.equal(p.moves.length, 3, 'three moves');
  assert.equal(p.bosses.length, 3, 'three bosses');
  for (const b of p.bosses) { assert.ok(b.name && b.attack); assert.ok(LOOKS.includes(b.look), b.name + ' look'); assert.ok(b.hp >= 60 && b.hp <= 400); if (b.color) assert.match(b.color, hex); }
  assert.ok(p.questions.length >= 36, 'at least 36 questions, has ' + p.questions.length);
  const seen = new Set();
  for (const q of p.questions) {
    const where = JSON.stringify(q.q).slice(0, 70);
    assert.ok(q.t && q.q && q.a && q.why, 'needs t, q, a, why: ' + where);
    assert.equal(q.w.length, 3, 'three wrong options: ' + where);
    const all = [q.a, ...q.w].map((s) => s.trim().toLowerCase());
    assert.equal(new Set(all).size, 4, 'options all different: ' + where);
    assert.ok(!seen.has(q.q), 'duplicate question: ' + where); seen.add(q.q);
    assert.ok([q.a, ...q.w].every((s) => s.length <= 140), 'options short enough for buttons: ' + where);
  }
  assert.ok(new Set(p.questions.map((q) => q.t)).size >= 4, 'at least 4 topics');
  const mix = p.questions.filter((q) => q.mix);
  assert.ok(p.questions.every((q) => q.mix === undefined || q.mix === 1), 'mix is 1 or absent');
  assert.ok(mix.length >= 20, 'at least 20 common mix-up questions, has ' + mix.length);
  assert.ok(p.activities.length >= 2, 'at least 2 activities');
  for (const a of p.activities) {
    assert.ok(a.title && a.prompt);
    if (a.type === 'order') { assert.ok(a.items.length >= 4 && a.items.length <= 9); assert.equal(new Set(a.items).size, a.items.length); }
    else if (a.type === 'sort') { assert.ok(a.groups.length >= 2 && a.groups.length <= 4); assert.ok(a.items.length >= 6 && a.items.length <= 14); assert.equal(new Set(a.items.map((x) => x[0])).size, a.items.length); assert.ok(a.items.every((x) => Number.isInteger(x[1]) && x[1] >= 0 && x[1] < a.groups.length)); }
    else if (a.type === 'match') { assert.ok(a.items.length >= 4 && a.items.length <= 8); assert.equal(new Set(a.items.map((x) => x[0])).size, a.items.length); assert.equal(new Set(a.items.map((x) => x[1])).size, a.items.length); }
    else assert.fail('activity type ' + a.type);
  }
  assert.equal(p.lesson, undefined, 'no lesson plans: Fresh Game is games only');
  // Memory needs 6 pairs with no text used twice (same rule as pairPool in fresh-class.js)
  const used = new Set(); let pairs = 0;
  const add = (a, b) => { const ka = a.toLowerCase(), kb = b.toLowerCase(); if (used.has(ka) || used.has(kb)) return; used.add(ka); used.add(kb); pairs++; };
  for (const a of p.activities) if (a.type === 'match') for (const [x, y] of a.items) add(x, y);
  for (const q of p.questions) if (q.q.length <= 90 && q.a.length <= 45) add(q.q, q.a);
  assert.ok(pairs >= 6, 'Memory needs 6 pairs, has ' + pairs);
});
