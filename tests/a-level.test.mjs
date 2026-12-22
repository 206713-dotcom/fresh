// A Level (subjects/a-level): every subject's lessons, and the way to them from its own site. Run: node --test tests/a-level.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { load, subjects } from '../subjects/a-level/build.mjs';

const read = (f) => readFileSync(new URL('../' + f, import.meta.url), 'utf8');

// the page of each site, and the files that put A Level in its menu
const SITES = {
  biology: ['subjects/biology/index.html', 'subjects/biology/site/app.js'], economics: ['subjects/economics/index.html', 'subjects/economics/site/app.js'],
  business: ['subjects/business/learn/index.html', 'subjects/business/learn/site/app.js'], 'computer-science': ['subjects/igcse-cs/index.html', 'subjects/igcse-cs/app.js'],
  geography: ['subjects/geography/index.html', 'subjects/geography/js/app.js'], history: ['subjects/history.html'],
  'english-literature': ['english-study-desk/index.html', 'english-study-desk/lit-menu.js'], mandarin: ['subjects/mandarin/index.html', 'subjects/mandarin/js/app.js'],
  music: ['subjects/music/index.html', 'subjects/music/hub.js'], 'design-and-technology': ['subjects/design-and-technology/index.html'], drama: ['subjects/drama/index.html', 'subjects/drama/js/app.js'],
};

test('every subject is listed, has lessons and has a site', () => {
  const window = {}; new Function('window', read('subjects/a-level/js/subjects.js'))(window);
  assert.deepEqual(window.AL_SUBJECTS.map((s) => s.id).sort(), Object.keys(SITES).sort());
  assert.deepEqual([...subjects()].sort(), Object.keys(SITES).sort());
});

for (const [id, files] of Object.entries(SITES)) {
  test(`${id}: the lessons have nothing to fix and data/${id}.json is up to date`, () => {
    const { topics, problems } = load(id);
    assert.deepEqual(problems, []);
    const built = JSON.parse(read(`subjects/a-level/data/${id}.json`)).topics.flatMap((t) => t.lessons.map((l) => l.id ?? l[0]));
    assert.deepEqual(built, topics.flatMap((t) => t.lessons.map((l) => l.id)), 'run node subjects/a-level/build.mjs');
  });
  test(`${id}: its site opens A Level and links to it`, () => {
    const tag = read(files[0]).match(/<script[^>]*src="([^"]*a-level\/embed\.js)[^"]*"[^>]*>/);
    assert.ok(tag, `${files[0]} has the embed.js line`);
    assert.ok(tag[0].includes(`data-subject="${id}"`), 'for its own subject');
    assert.ok(existsSync(new URL(tag[1], new URL('../' + files[0], import.meta.url))), 'and the address is right');
    assert.ok(files.some((f) => read(f).includes('#a-level')), 'its menu links to #a-level');
  });
}
