// The Showcase and Fresh Jam: every build opens something real and has its picture and island, and the jam's dates make sense.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import vm from 'node:vm';
const at = (p) => new URL('../' + p, import.meta.url), read = (p) => readFileSync(at(p), 'utf8');
const run = (p) => { const w = {}; vm.runInNewContext(read(p), { window: w }); return w; };
const builds = run('showcase/data.js').FRESH_BUILDS, jam = run('jam/data.js').FRESH_JAM, isle = read('community/isle.js') + read('showcase/isles.js');

test('every build on the Showcase is complete and opens', () => {
  const ids = new Set(), isles = new Set();
  for (const b of builds) {
    for (const k of ['id', 'name', 'kind', 'href', 'by', 'line', 'made', 'isle', 'sky']) assert.ok(b[k], `${b.id || b.name}: no ${k}`);
    assert.ok(!ids.has(b.id), `${b.id} is listed twice`); ids.add(b.id);
    assert.ok(['Games', 'Space', 'Labs and tools', 'Study sites'].includes(b.kind), `${b.id}: unknown kind ${b.kind}`);
    if (b.shot !== false) assert.ok(existsSync(at(`showcase/img/${b.id}.webp`)), `${b.id}: showcase/img/${b.id}.webp is missing`);
    for (const p of [b.id, 's-' + b.id]) assert.ok(existsSync(at(`showcase/posters/${p}.webp`)), `${b.id}: no poster ${p}.webp. Run node showcase/posters.mjs ${b.id}`);
    assert.match(isle, new RegExp(`\\n\\s+${b.isle}\\(\\) \\{`), `${b.id}: no island "${b.isle}" in community/isle.js or showcase/isles.js`);
    assert.ok(!isles.has(b.isle), `${b.id}: "${b.isle}" is another build's island`); isles.add(b.isle);
    assert.equal(b.sky.filter((c) => /^#[\da-f]{6}$/i.test(c)).length, 4, `${b.id}: sky needs four colours, from the horizon up and then the sun`);
    if (/^https:/.test(b.href)) continue;
    assert.match(b.href, /^\.\.\//, `${b.id}: ${b.href}`);
    const p = b.href.slice(3).split(/[?#]/)[0]; assert.ok(existsSync(at(p.endsWith('/') ? p + 'index.html' : p)), `${b.id}: ${p} does not exist`);
  }
});
test('the jam starts, ends and closes in order, with a theme that can be read', () => {
  const t = [jam.start, jam.end, jam.votes].map((s) => { assert.match(s, /\+08:00$/, 'dates are Kuala Lumpur time'); return Date.parse(s); });
  assert.ok(t[0] < t[1] && t[1] < t[2]);
  assert.ok(Buffer.from(jam.theme, 'base64').toString().length > 3);
  for (const e of jam.entries) { assert.ok(e.name && e.line && /^https:|^\.\.\//.test(e.href), JSON.stringify(e)); if (e.img) assert.ok(existsSync(at('jam/' + e.img)), e.img); }
});
test('the bar links only to pages that exist', () => {
  for (const [, id] of read('community/bar.js').matchAll(/^    \['([\w-]+)', '/gm)) assert.ok(existsSync(at(`${id}/index.html`)), id);
});
test('the Showcase film: the page is as long as its stops, and it only plays where it can', () => {
  const sky = read('showcase/sky.js'), css = read('showcase/showcase.css'), page = read('showcase/index.html'), js = read('showcase/showcase.js');
  const film = read('showcase/film.js'), long = sky.match(/LONG = ([\d.]+)/)[1], scenes = [...film.matchAll(/^    \{ id: '(\w+)',[^\n]*?\bat: ([\d.]+)/gm)].map((m) => [m[1], +m[2]]);
  const stops = [...sky.match(/STOPS = \[([\d., ]+)\]/)[1].split(',').map(Number), ...scenes.slice(1).map((s) => s[1]), +long];
  assert.deepEqual(scenes.map((s) => s[0]), ['sky', 'dust', 'float', 'spine', 'wall', 'hand']);
  for (const [id] of scenes.slice(1)) assert.match(read(`showcase/scenes/${id}.js`), new RegExp(`FreshScenes\\.${id} = async`), id);
  stops.forEach((s, i) => assert.ok(!i || s > stops[i - 1], `stop ${i} comes before the one above it`));
  assert.equal(+css.match(/--film: ([\d.]+)/)[1], +long, 'the track in showcase.css (--film) and LONG in sky.js must be the same');
  assert.equal(film.match(/LONG = ([\d.]+)/)[1], long, 'LONG in film.js and sky.js must be the same');
  assert.match(page, /<script>if \(window\.WebGL2RenderingContext[^\n]*prefers-reduced-motion[^\n]*classList\.add\('sc-film'\)/, 'the page must be still for reduced motion and low graphics mode');
  assert.ok(page.indexOf('fresh-lite.js') < page.indexOf("add('sc-film')"), 'low graphics mode is known only after fresh-lite.js');
  for (const f of ['isles.js', 'blocks.js', 'sky.js', 'film.js']) { assert.ok(js.includes(`${f}?v=`), `showcase.js does not load ${f}`); assert.ok(existsSync(at('showcase/' + f)), f); }
  assert.match(js, /classList\.remove\('sc-film'\)/, 'if the sky breaks, the long track must go');
  for (const id of ['hello', 'pick', 'act', 'act-h', 'act-p', 'act-row', 'acts', 'names', 'tag', 'dock', 'isles']) assert.ok(page.includes(`id="${id}"`), id);
});
