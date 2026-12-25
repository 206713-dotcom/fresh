// The homepage's subject directory, and the sections after it. An old copy of the list was merged over the new one once
// (24 December 2026): it dropped seven subjects, the search, two bands and the top of the Krillion section.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, statSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const home = readFileSync(new URL('index.html', root), 'utf8');
const list = home.slice(home.indexOf('<ul class="grid">'), home.indexOf('</ul>', home.indexOf('<ul class="grid">')));
const cards = [...list.matchAll(/<li class="card[\s\S]*?<\/li>/g)].map(m => m[0]);

test('every subject has a full card, and the count says how many', () => {
  for (const name of ['Mathematics', 'First Language English', 'Literature in English', 'Chinese', 'IELTS', 'Biology', 'Chemistry', 'Physics', 'Coordinated Science', 'GCSE PE', 'Computer Science', 'Python', 'Design &amp; Technology', 'Design and Technology Graphics Product', 'Geography', 'History', 'Sociology', 'Music', 'Drama', 'Economics', 'Business', 'SAT', 'SEL &amp; Wellbeing'])
    assert.ok(cards.some(c => c.includes(`<h3>${name}</h3>`)), name + ' is missing from the homepage');
  for (const c of cards) for (const part of ['data-area=', 'class="card-top"', 'class="code"', 'class="card-link"', 'class="card-tags"']) assert.ok(c.includes(part), part + ' missing in ' + c.slice(0, 200));
  assert.match(home, new RegExp(`id="count"[^>]*>${cards.length} subjects<`));
});
test('every card opens a page the browser can run', () => {
  for (const c of cards) {
    const url = new URL(/href="([^"#]+)/.exec(c)[1], root);
    const file = existsSync(url) && statSync(url).isDirectory() ? new URL('index.html', url.href.replace(/\/?$/, '/')) : url;
    assert.ok(existsSync(file), file.pathname);
    assert.doesNotMatch(readFileSync(file, 'utf8'), /src="[^"]*\.tsx"/, file.pathname + ' is source code: link to its built copy');
  }
});
test('every subject has its object, in the opening and on its tile', () => {
  const things = readFileSync(new URL('home-things.js', root), 'utf8'), order = [...things.slice(things.indexOf('const make = {')).matchAll(/^    '?([a-z][a-z-]*)'?\(k\) \{/gm)].map(m => m[1]);
  for (const c of cards) {
    const id = /<h3>([^<]+)/.exec(c)[1].replace(/&amp;/g, 'and').toLowerCase().replace(/[^a-z0-9]+/g, '-'), at = order.indexOf(id), pic = /class="thing" style="--x:(\d);--y:(\d+)"/.exec(c);
    assert.ok(at >= 0, id + ' needs an object in home-things.js'); assert.ok(pic, id + ' needs its picture on the tile');
    assert.equal(+pic[1] + 6 * +pic[2], at, id + ' shows another subject\'s picture');
  }
  assert.ok(existsSync(new URL('assets/home/things.webp', root)));
});
test('everything else on Fresh is one tap away, with its picture', () => {
  const hub = home.slice(home.indexOf('<ul class="hub-grid">'), home.indexOf('</ul>', home.indexOf('<ul class="hub-grid">')));
  for (const to of ['showcase/', 'krillion/', 'practical/', 'celestial-atlas/', 'beyond/', 'build-with-ai/', 'world/', 'jam/', 'since-1958/', 'subjects/key-notes/', 'subjects/science.html', 'https://junyi-chai.github.io/fresh-extracurricular/']) assert.ok(hub.includes(`href="${to}"`), to);
  for (const [, src] of hub.matchAll(/src="([^"]+)"/g)) assert.ok(existsSync(new URL(src, root)), src);
});
test('the search, the bands and Krillion are whole, and the tags balance', () => {
  for (const part of ['id="search"', 'id="group-chips"', 'href="practical/"', 'href="celestial-atlas/"', 'id="krillion"', 'class="krill-surf"', 'href="krillion/"']) assert.ok(home.includes(part), part);
  for (const tag of ['section', 'div', 'ul', 'li', 'a']) assert.equal((home.match(new RegExp(`<${tag}[\\s>]`, 'g')) || []).length, (home.match(new RegExp(`</${tag}>`, 'g')) || []).length, `<${tag}> tags`);
});
