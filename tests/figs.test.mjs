// Fresh figures (figs/): well formed, listed in places.js, and each site still loads them once
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { read } from '../figs/build.mjs';

const root = new URL('../', import.meta.url), text = f => readFileSync(new URL(f, root), 'utf8').replace(/\r\n/g, '\n');   // Windows checkouts use CRLF
const PAGES = {
  history: 'subjects/history.html', sociology: 'subjects/sociology/index.html', english: 'subjects/english/technique.html',
  mandarin: 'subjects/mandarin/index.html', ielts: 'subjects/ielts/index.html', cs: 'subjects/igcse-cs/index.html',
  pe: 'subjects/physical-education/index.html', dtg: 'subjects/dt-graphics/index.html', dt: 'subjects/design-and-technology/index.html',
  music: 'subjects/music/index.html', sat: 'subjects/sat/index.html', coordsci: 'subjects/coordinated-science/index.html',
  python: 'subjects/pyquest/index.html', biology: 'subjects/biology/index.html', business: 'subjects/business/learn/index.html',
  literature: 'english-study-desk/index.html',
};
const { out, bad, text: built } = read();

test('every figure is well formed and places.js is up to date', () => {
  assert.deepEqual(bad, []);
  assert.equal(text('figs/places.js'), built, 'run node figs/build.mjs');
});

test('each subject with figures loads them with one line', () => {
  for (const s of Object.keys(out)) {
    assert.ok(PAGES[s], `${s}: add its page to this test`);
    const lines = text(PAGES[s]).match(/figs\/place\.js\?v=\d+" data-subject="[\w-]+"/g) || [];
    assert.equal(lines.length, 1, `${PAGES[s]}: one figs/place.js line`);
    assert.ok(lines[0].endsWith(`data-subject="${s}"`), `${PAGES[s]}: data-subject="${s}"`);
  }
});

// The sites whose lesson headings can be read from their text files: a renamed heading would lose its figure
const NOTES = ['sociology', 'mandarin', 'ielts'];
test('the headings figures sit under still exist', () => {
  const plain = s => s.toLowerCase().replace(/\\"/g, '"').replace(/[‘’]/g, "'").replace(/\*\*/g, '').replace(/\s+/g, ' ');
  for (const s of NOTES) {
    const dir = `subjects/${s}/src/`, notes = plain(readdirSync(new URL(dir, root)).filter(f => f.endsWith('.txt')).map(f => text(dir + f)).join('\n'));
    for (const [id, , , at] of out[s]) for (const [, heading] of at) if (heading) assert.ok(notes.includes(plain(heading).trim()), `${id}: no heading "${heading}" in ${dir}`);
  }
});
