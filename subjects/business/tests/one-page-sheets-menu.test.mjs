/* Menu entry "One-page sheets" -> browsable per-lesson On one page index. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const read = (p) => readFileSync(new URL(p, root), 'utf8');

function loadFeatures() {
  const fake = {};
  new Function('window', read('explore/features.js'))(fake);
  return fake.BizExploreFeatures;
}

test('Learn menu names Chapter sheets, One-page sheets and Key notes distinctly', () => {
  const { groups } = loadFeatures();
  const learn = groups.find((g) => g.title === 'Learn');
  assert.ok(learn, 'Learn group exists');
  const names = learn.items.map((i) => i.name);
  assert.ok(!names.includes('Revision notes'), 'Revision notes menu name is gone');
  assert.equal(names.filter((n) => n === 'Chapter sheets').length, 1);
  assert.equal(names.filter((n) => n === 'One-page sheets').length, 1);
  assert.equal(names.filter((n) => n === 'Key notes').length, 1);

  const chapter = learn.items.find((i) => i.name === 'Chapter sheets');
  assert.equal(chapter.hrefs.learn, '#tool/sheets', 'Chapter sheets keeps its destination');
  assert.equal(chapter.hrefs.workspace, '?open=lessons');

  const onePage = learn.items.find((i) => i.name === 'One-page sheets');
  assert.equal(onePage.hrefs.learn, '#one-page-sheets', 'One-page sheets opens the per-lesson index');
  assert.ok(onePage.sites.includes('learn'), 'One-page sheets is visible on the learn site');

  const keyNotes = learn.items.find((i) => i.name === 'Key notes');
  assert.deepEqual(keyNotes.hrefs, { learn: '../../key-notes/#business-studies' });
  assert.deepEqual(Array.from(keyNotes.sites), ['learn']);
});

test('app.js wires the index route and direct On one page lesson deep links', () => {
  const app = read('learn/site/app.js');
  assert.match(app, /function vOnePage\(\)/);
  assert.match(app, /else if \(h === 'one-page-sheets'\) vOnePage\(\);/);
  assert.match(app, /t === 'On one page' \? ' data-one-page="1"' : ''/);
  assert.match(app, /BY\[h\.slice\(0, -12\)\]/);
  assert.match(app, /href="#\$\{L\.id\}\/on-one-page"/);
  const css = read('learn/site/app.css');
  assert.match(css, /\.op-list \{ display: grid; grid-template-columns: minmax\(0, 1fr\)/);
});

test('service worker and matching ?v= tags are bumped together', () => {
  const sw = read('sw.js');
  const reg = read('learn/site/sw-register.js');
  const html = read('learn/index.html');
  const cacheVersion = /const CACHE_VERSION = '([^']+)';/.exec(sw)?.[1];
  assert.ok(cacheVersion, 'sw.js declares CACHE_VERSION');
  assert.match(sw, /const ASSETS_CACHE = PREFIX \+ CACHE_VERSION \+ '-assets';/);
  assert.match(sw, /const DATA_CACHE = PREFIX \+ CACHE_VERSION \+ '-data';/);
  const jsTag = /sw\.js\?v=([\w-]+)'/.exec(reg);
  const htmlTag = /src="site\/sw-register\.js\?v=([\w-]+)"/.exec(html);
  assert.ok(jsTag && htmlTag, 'both sw version tags exist');
  assert.equal(jsTag[1], htmlTag[1]);
  assert.match(html, /features\.js\?v=biz-menu-5/);
  assert.match(html, /site\/app\.js\?v=inside-11/);
  assert.match(html, /site\/app\.css\?v=biz-18/);
});
