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
    for (const p of [b.id, 'c-' + b.id]) assert.ok(existsSync(at(`showcase/posters/${p}.webp`)), `${b.id}: no poster ${p}.webp. Run node showcase/posters.mjs ${b.id}`);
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
test('the Showcase goes step by step: a few answers on each screen, and every build two or three taps from the front', () => {
  const css = read('showcase/showcase.css'), page = read('showcase/index.html'), js = read('showcase/showcase.js'), film = read('showcase/film.js'), cast = read('showcase/scenes/cast.js'), sky = read('showcase/scenes/sky.js');
  const scenes = [...js.matchAll(/^    \{ id: '(\w+)', ground: /gm)].map((m) => m[1]), groups = [...js.matchAll(/^    \{ id: '(\w+)', name: '[^']+', line: '[^']+', pic: '([\w-]+)', first: \[([^\]]*)\]/gm)].map((m) => ({ id: m[1], pic: m[2], first: m[3].match(/[\w-]+/g) || [] }));
  const steps = [...js.matchAll(/^  step\('(\w*)', '(\w+)'/gm)].map((m) => ({ at: m[1], scene: m[2] })), study = builds.filter((b) => b.kind === 'Study sites'), play = builds.filter((b) => b.kind !== 'Study sites');
  assert.deepEqual(steps.map((s) => s.at), ['', 'play', 'study', 'make', 'all']); assert.deepEqual(groups.map((g) => g.id), ['maths', 'science', 'languages', 'humanities', 'arts']);
  // never a long list to choose from: 7 at the most on one screen (Linze, 26 December 2026: "too many buttons")
  assert.ok(play.length < 8, `${play.length} things to play on one screen: put them in groups, as in Study`); assert.ok(groups.length < 8);
  for (const b of study) { assert.ok(groups.some((g) => g.id === b.group), `${b.id}: group must be one of ${groups.map((g) => g.id)}`); assert.ok(b.teaches, `${b.id}: teaches (the subject, for its button) is missing`); }
  for (const g of groups) { const of = study.filter((b) => b.group === g.id).map((b) => b.id); assert.ok(of.length > 1 && of.length < 8, `${g.id} has ${of.length} sites: 2 to 7 fit one screen`); for (const id of [g.pic, ...g.first]) assert.ok(of.includes(id), `${g.id}: ${id} is not in that group`); }
  for (const [, id] of js.matchAll(/door\('[^']*', '[^']*', '[^']*', '([\w-]+)'\)/g)) assert.ok(existsSync(at(['play', 'study', 'make'].includes(id) ? `showcase/img/h-${id}.webp` : `showcase/posters/c-${id}.webp`)), `no picture for "${id}". The doors: node showcase/pages.mjs front. A build: node showcase/posters.mjs ${id}`);
  // the answers of a step are one list, and a row stays short: a name and a few words
  for (const b of play) assert.ok(b.is && b.is.length < 32, `${b.id}: "is" (a few words for its row in the list) is missing or too long`);
  // an address belongs to one step, and to nothing on the page, or the browser would jump there
  const taken = new Set(['send']), ids = new Set([...page.matchAll(/ id="([\w-]+)"/g)].map((m) => m[1])); for (const h of [...steps.map((s) => s.at), ...groups.map((g) => g.id), ...builds.map((b) => b.id)]) { assert.ok(!taken.has(h), `#${h} is used twice`); assert.ok(!ids.has(h), `#${h} is a step, so nothing on the page may have that id`); taken.add(h); }
  for (const [, id] of js.matchAll(/\$\('([\w-]+)'\)/g)) assert.ok(ids.has(id), `showcase.js looks for #${id}, which is not on the page`);
  assert.equal(scenes[0], 'front'); for (const s of steps) assert.ok(scenes.includes(s.scene), s.scene);
  for (const id of scenes) { assert.match(id === 'plain' ? film : read(`showcase/scenes/${id}.js`), new RegExp(`FreshScenes\\.${id} = async`), id); if (!['front', 'sky', 'dust', 'plain'].includes(id)) for (const f of [`p-${id}`, `p-${id}-tall`]) assert.ok(existsSync(at(`showcase/img/${f}.webp`)), `${f}.webp is missing. Run node showcase/pages.mjs ${id}`); }
  assert.match(page, /<script>if \(window\.WebGL2RenderingContext[^\n]*prefers-reduced-motion[^\n]*classList\.add\('sc-film'\)/, 'the page must be still for reduced motion and low graphics mode');
  assert.ok(page.indexOf('fresh-lite.js') < page.indexOf("add('sc-film')"), 'low graphics mode is known only after fresh-lite.js');
  for (const f of ['isles.js', 'film.js']) { assert.ok(js.includes(`${f}?v=`), `showcase.js does not load ${f}`); assert.ok(existsSync(at('showcase/' + f)), f); }
  assert.ok(sky.includes('scenes/blocks.js?v=') && existsSync(at('showcase/scenes/blocks.js')), 'scenes/blocks.js'); assert.ok(film.includes('scenes/${s.id}.js?v=')); for (const f of ['astronaut', 'column', 'hand']) assert.ok(cast.includes(f), `cast.js has no ${f}`);
  assert.match(js, /classList\.remove\('sc-film'\)/, 'if a picture breaks, the page must go on with the still ones'); assert.match(css, /\.sc-top :is\(\.gisp-floating/, 'nothing floats over the first screen of a step');
});
test('a quick tap or Back in the middle of a change never leaves the Showcase on an empty screen', async () => {
  const names = new Set(), classes = { add: (c) => names.add(c), remove: (c) => names.delete(c), contains: (c) => names.has(c) }, box = { left: 0, top: 0, right: 800, bottom: 600, width: 800, height: 600 };
  const el = () => ({ classList: classes, style: {}, hidden: false, offsetHeight: 600, addEventListener() {}, getBoundingClientRect: () => box }), els = {};
  const w = { console, performance, setTimeout, scrollY: 0, innerWidth: 800, innerHeight: 600, document: { getElementById: (id) => (els[id] ||= el()), fonts: { load: async () => {} } } }; w.window = w.self = w;
  vm.createContext(w); vm.runInContext(read('practical/vendor/three.min.js'), w);
  const st = { R: { capabilities: { isWebGL2: true } }, w: 800, h: 600, time: 0, fit() {}, pause() {}, draw() {} }; w.FreshIsle = { stage: () => st };
  const scene = () => async () => ({ scene: {}, camera: {}, frame() {}, step() {} }); w.FreshScenes = { front: scene(), list: scene() };
  vm.runInContext(read('showcase/film.js'), w);
  let next = 0, shown = 0; const SCENE = [0, 1, 1];          // the front, and two steps that share a picture
  const film = await w.FreshFilm({ scenes: [{ id: 'front' }, { id: 'list' }], list: [{ sky: [] }], v: 1, view: () => { shown = next; }, at: () => SCENE[next], ground: () => ['#000000', '#ffffff'], door: () => null, lost: () => assert.fail('the picture was given up') });
  const go = (step, back) => { next = step; film.open(SCENE[step], { back }); }, run = async (n) => { for (let i = 0; i < n; i++) { st.frame(st.time += .016, .016); await new Promise((r) => setImmediate(r)); } };
  const open = (l) => { assert.ok(!film.busy() && !names.has('is-cut'), `${l}: the screen stays empty`); assert.equal(shown, next, `${l}: the wrong step`); assert.equal(film.on(), SCENE[next], `${l}: the wrong picture`); };
  // a change takes about 60 frames: the second tap comes after every number of them, forwards and back
  for (let n = 0; n < 70; n += 2) for (const [first, then, back] of [[1, 2, false], [1, 0, true], [2, 1, true]]) {
    go(0, true); await run(90); open('at the start'); go(first); await run(n); go(then, back); await run(90); open(`step ${first}, then ${then} after ${n} frames`);
  }
});
