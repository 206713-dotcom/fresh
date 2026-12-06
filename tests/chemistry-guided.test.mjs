// Quilio Chemistry: Guided practice (subjects/chemistry/js/guided.js) and the marker option it uses
// (QuilioMarker.mark with every: true: the local AI checks every mark-scheme point; it adds marks, never takes one away).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CH = path.join(root, 'subjects/chemistry');
const read = p => fs.readFileSync(path.join(CH, p), 'utf8');
const marker = () => { const ctx = vm.createContext({ setTimeout, clearTimeout, AbortController, console, Promise }); vm.runInContext(read('js/ai-marker.js'), ctx); return ctx.QuilioMarker; };
const Q = { k: 2, q: 'Explain what is meant by an ionic bond.', p: [['a strong electrostatic attraction', 'electrostatic|attraction'], ['between oppositely charged ions', 'oppositely charged|positive and negative ions']], a: 'An ionic bond is a strong electrostatic attraction between oppositely charged ions.' };
function fake(decide) {
  const asked = [];
  return { asked, complete: async prompt => { const point = [...prompt.matchAll(/Claim: (.*)\n/g)].pop()[1]; asked.push(point); return decide(point); } };
}

test('every: true puts every point to the AI, even ones the key words found, and the AI only adds marks', async () => {
  const M = marker(), ans = 'There is an electrostatic attraction between oppositely charged ions in the lattice.';
  const yes = fake(() => 'yes"}'), r = await M.mark(Q, ans, { complete: yes.complete, every: true });
  assert.equal(yes.asked.length, 2, 'both points asked'); assert.equal(r.via, 'ai'); assert.equal(r.score, 2);
  assert.ok(r.points.every(p => p.by === 'ai' && p.asked));
  const no = fake(p => /oppositely/.test(p) ? 'no"}' : 'yes"}'), r2 = await M.mark(Q, ans, { complete: no.complete, every: true });
  assert.equal(r2.score, 2, 'a point the key words matched keeps its mark');
  assert.equal(r2.points.find(p => /oppositely/.test(p.text)).by, 'keywords');
  const half = 'There is an electrostatic attraction in the lattice.', hy = fake(() => 'yes"}'), r4 = await M.mark(Q, half, { complete: hy.complete, every: true });
  assert.equal(hy.asked.length, 2); assert.ok(r4.points.every(p => p.hit));
  // without the option, nothing changes: full key-word marks mean the AI is not asked
  const off = fake(() => 'no"}'), r3 = await M.mark(Q, ans, { complete: off.complete });
  assert.equal(off.asked.length, 0); assert.equal(r3.score, 2);
});

test('every: true keeps the fair-play rules and falls back to key words if the AI fails', async () => {
  const M = marker(), ask = fake(() => 'yes"}');
  const blank = await M.mark(Q, 'ions', { complete: ask.complete, every: true });
  assert.equal(blank.via, 'rules'); assert.equal(blank.score, 0); assert.equal(ask.asked.length, 0);
  const broken = await M.mark(Q, 'An electrostatic attraction holds the ions together.', { complete: async () => { throw new Error('no engine'); }, every: true });
  assert.equal(broken.via, 'keywords'); assert.equal(broken.score, 1); assert.match(broken.reason, /could not run/);
});

test('Guided practice is routed, linked, versioned and marks through the shared marker', () => {
  const html = read('index.html'), app = read('js/app.js'), g = read('js/guided.js');
  assert.match(html, /<script defer src="js\/guided\.js\?v=[^"]+"><\/script>/);
  assert.match(html, /<link rel="stylesheet" href="guided\.css\?v=[^"]+">/);
  assert.ok(html.indexOf('js/guided.js') > html.indexOf('js/ai-marker.js'), 'after the marker');
  assert.match(app, /h === 'guided' && window\.Guided\) Guided\.page\(view\)/);
  assert.match(app, /href="#guided"/);
  assert.match(g, /QM\.mark\(q, answer, ready \? \{ complete, every: true/);
  assert.doesNotMatch(g, /QM\.instant|QM\.follow/, 'no instant key-word result first');
  assert.equal((g.match(/\.download\(/g) || []).length, 1, 'the download starts only from the button');
});
