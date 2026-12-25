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
test('the Showcase: a front page with every link under it, and a page for each animation', () => {
  const css = read('showcase/showcase.css'), page = read('showcase/index.html'), js = read('showcase/showcase.js'), film = read('showcase/film.js'), sky = read('showcase/scenes/sky.js');
  const views = [...js.matchAll(/^    \{ id: '(\w+)', at: '([\w-]*)', name: '([^']+)', long: ([\d.]+)/gm)].map((m) => ({ id: m[1], at: m[2], long: +m[4] }));
  assert.deepEqual(views.map((v) => v.id), ['front', 'float', 'spine', 'sky', 'dust', 'wall', 'hand']);
  assert.deepEqual(views[0], { id: 'front', at: '', long: 0 }, 'the front page must stay one screen, with the links right under it');
  const taken = new Set([...builds.map((b) => b.id), 'all', 'send']);
  for (const { id, at: h, long } of views) {
    assert.ok(long < 3, `${id}: ${long} screens is too long a scroll`); assert.ok(!taken.has(h), `#${h} is used twice`); taken.add(h);
    assert.match(read(`showcase/scenes/${id}.js`), new RegExp(`FreshScenes\\.${id} = async`), id);
    for (const f of [`p-${id}`, `p-${id}-tall`, ...(h ? [`d-${id}`] : [])]) assert.ok(existsSync(at(`showcase/img/${f}.webp`)), `${f}.webp is missing. Run node showcase/pages.mjs ${id}`);
  }
  const stops = sky.match(/STOPS = \[([\d., ]+)\]/)[1].split(',').map(Number); assert.ok(stops[stops.length - 1] < views[3].long, 'Islands is not long enough for its last stop (STOPS in scenes/sky.js)');
  assert.ok(page.indexOf('id="all"') > page.indexOf('id="sky"') && page.indexOf('id="all"') < page.indexOf('id="list"'), 'every link comes right after the first screen');
  assert.match(page, /<script>if \(window\.WebGL2RenderingContext[^\n]*prefers-reduced-motion[^\n]*classList\.add\('sc-film'\)/, 'the page must be still for reduced motion and low graphics mode');
  assert.ok(page.indexOf('fresh-lite.js') < page.indexOf("add('sc-film')"), 'low graphics mode is known only after fresh-lite.js');
  for (const f of ['isles.js', 'film.js']) { assert.ok(js.includes(`${f}?v=`), `showcase.js does not load ${f}`); assert.ok(existsSync(at('showcase/' + f)), f); }
  assert.ok(sky.includes('scenes/blocks.js?v=') && existsSync(at('showcase/scenes/blocks.js')), 'scenes/blocks.js'); assert.ok(film.includes('scenes/${s.id}.js?v='));
  assert.match(js, /classList\.remove\('sc-film'\)/, 'if a picture breaks, the page must go on with the still ones');
  const ids = new Set([...page.matchAll(/ id="([\w-]+)"/g)].map((m) => m[1])); for (const [, id] of js.matchAll(/\$\('([\w-]+)'\)/g)) assert.ok(ids.has(id), `showcase.js looks for #${id}, which is not on the page`);
  assert.match(css, /--film/);
});
