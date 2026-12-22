// SAT: one section at a time. Every address the site and Freshly use must open a section that exists.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const read = p => readFileSync(new URL('../' + p, import.meta.url), 'utf8');
const html = read('subjects/sat/index.html');
const literal = name => { const from = html.indexOf(`const ${name} = `) + `const ${name} = `.length, end = html.indexOf(name === 'SKILLS' || name === 'DOMAINS' ? '\n  ];' : '\n  };', from); return vm.runInNewContext('(' + html.slice(from, end + 4) + ')'); };
const ROUTES = literal('ROUTES'), SKILLS = literal('SKILLS'), DOMAINS = literal('DOMAINS');
const views = new Set([...html.matchAll(/data-view="([\w-]+)"/g)].map(m => m[1]));
const lessons = new Set([...html.matchAll(/^ {4}'?([\w-]+)'?: \{ title: /gm)].map(m => m[1]));

const opens = hash => {
  const [id, sub] = hash.split('/');
  if (sub && sub !== 'practice') return false;
  if (id.startsWith('s-')) return SKILLS.some(s => 's-' + s.id === id);
  if (id.startsWith('d-')) return DOMAINS.some(d => 'd-' + d.id === id);
  if (id.startsWith('lesson-')) return lessons.has(id.slice(7));
  return Boolean(ROUTES[id]);
};

test('every route opens a section on the page', () => {
  for (const [id, [view]] of Object.entries(ROUTES)) assert.ok(views.has(view), `#${id} opens ${view}, which is not on the page`);
  for (const v of views) assert.ok(v === 'skill' || v === 'lesson' || Object.values(ROUTES).some(r => r[0] === v), `no address opens ${v}`);
});

test('the addresses of the old one-page site still work', () => {
  for (const id of ['dashboard', 'glance', 'syllabus', 'mocks', 'toolkit', 'revise', 'videos', 'module', 'vocab', 'games', 'strategy', 'plan', 'resources']) assert.ok(opens(id), '#' + id);
});

test('links written in the page, and Freshly’s links to it, open a section', () => {
  const inPage = [...html.matchAll(/href="#([\w/-]+)"/g)].map(m => m[1]).filter(h => h !== 'main');
  const freshly = [...read('freshly/packs/sat.json').matchAll(/subjects\/sat\/index\.html#([\w/-]+)/g)].map(m => m[1]);
  assert.ok(freshly.length >= 30);
  for (const h of new Set([...inPage, ...freshly])) assert.ok(opens(h), '#' + h);
});

test('the question bank is whole: four different choices, an answer that exists, no question twice', () => {
  const box = { window: {} };
  vm.runInNewContext(read('subjects/sat/sat-bank.js'), box);
  const ids = new Set(), seen = new Set();
  for (const s of SKILLS) for (const q of box.window.SAT_BANK[s.id]) {
    assert.ok(!ids.has(q.id), `${q.id} is used twice`); ids.add(q.id);
    const text = [q.passage, q.stem, q.choices].join('|');
    assert.ok(!seen.has(text), `${q.id} repeats another question`); seen.add(text);
    assert.ok(q.explain, `${q.id} has no explanation`);
    if (q.choices) assert.ok(new Set(q.choices).size === 4 && q.choices[q.answer] !== undefined, q.id);
    else assert.ok(q.show && q.spr.length && q.spr.every(Number.isFinite), q.id);
  }
});
