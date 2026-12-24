// Key Notes (subjects/key-notes): every subject's cards, and a way to them from its site. Run: node --test tests/key-notes.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { check, SUBJECTS } from '../scripts/check-key-notes.mjs';

const read = (f) => readFileSync(new URL('../' + f, import.meta.url), 'utf8');

for (const s of SUBJECTS.filter((x) => !x.own)) test(`${s.name}: every card follows FORMAT.md and its links exist`, () => assert.deepEqual(check(s.id).problems, []));

test('the subjects are listed once each, and their sites exist', () => {
  assert.equal(new Set(SUBJECTS.map((s) => s.id)).size, SUBJECTS.length);
  for (const s of SUBJECTS) assert.ok(existsSync(new URL('../subjects/key-notes/' + (s.own || s.href).replace(/[?#].*$/, ''), import.meta.url)), `${s.id}: its site`);
});

// where each site links to its notes
const FROM = {
  mathematics: 'subjects/elements/js/el-app.js', 'additional-mathematics': 'subjects/elements/js/el-app.js', 'computer-science': 'subjects/igcse-cs/app.js',
  chemistry: 'subjects/chemistry/js/app.js', 'coordinated-science': 'subjects/coordinated-science/app.js', 'english-language': 'subjects/english-language.html',
  'english-literature': 'english-study-desk/course.js', mandarin: 'subjects/mandarin/js/app.js', 'chinese-second-language': 'subjects/mandarin/js/app.js',
  'chinese-first-language': 'subjects/mandarin/js/app.js', geography: 'subjects/geography/index.html', history: 'subjects/history.html', sociology: 'subjects/sociology/index.html',
  economics: 'subjects/economics/index.html', 'business-studies': 'subjects/business/learn/site/app.js', music: 'subjects/music/index.html', drama: 'subjects/drama/index.html', 'physical-education': 'subjects/physical-education/index.html',
  french: 'subjects/french/index.html', spanish: 'subjects/spanish/index.html', malay: 'subjects/malay/index.html', esl: 'subjects/esl/index.html',
  'dt-graphics': 'subjects/dt-graphics/site/app.js', physics: 'subjects/science.html', // Twistor itself has no link: that needs its maintainer
};
test('each site links to its key notes', () => {
  for (const [id, f] of Object.entries(FROM)) { const t = read(f); assert.ok(t.includes('key-notes/#'), `${f} links to Key Notes`); assert.ok(t.includes(id), `${f} names ${id}`); }
  assert.ok(read('index.html').includes('href="subjects/key-notes/"'), 'the homepage links to Key Notes');
});
