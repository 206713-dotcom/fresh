import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import vm from 'node:vm';

const dir = new URL('../english-study-desk/', import.meta.url);
async function load() {
  const ctx = vm.createContext({document: {currentScript: {src: 'https://example.invalid/a.js', dataset: {}}, createElement: () => ({getContext: () => null})},
    localStorage: {getItem: () => null, setItem() {}}, matchMedia: () => ({matches: false}), addEventListener() {}, URL});
  ctx.window = ctx;
  const extra = (await readdir(dir)).filter(f => /^set-text-path-.+\.js$/.test(f));
  for (const f of ['set-text-guides.js', 'set-text-storyboards.js', 'set-text-direction.js', 'set-text-art.js', 'set-text-recordings.js', 'set-text-player.js', 'set-text-path.js', ...extra, 'lit-video.js'])
    vm.runInContext(await readFile(new URL(f, dir), 'utf8'), ctx, {filename: f});
  return src => vm.runInContext(src, ctx);
}

test('every chapter of the novel and scene of the play has a learning-path unit with checked questions', async () => {
  const run = await load();
  for (const [id, n, per] of [['hullabaloo', 25, 4], ['midsummer', 9, 5]]) {
    assert.equal(run(`setTextGuides.${id}.entries.filter(e => setTextPath.${id}.units[e[0]]).length`), n);
    assert.ok(run(`Object.values(setTextPath.${id}.units).every(u => u.goal && u.points.length >= 3 && u.think && u.link && u.check.length === ${per} &&
      u.check.every(([q, o, a, w]) => q && o.length === 4 && new Set(o).size === 4 && a >= 0 && a < 4 && w))`), id);
    // the parts cover every unit once, in order
    assert.equal(run(`(() => { const g = setTextGuides.${id}, ix = k => g.entries.findIndex(e => e[0] === String(k)); let at = 0;
      for (const [, a, b] of setTextPath.${id}.parts) { if (ix(a) !== at || ix(b) < ix(a)) return -1; at = ix(b) + 1; } return at; })()`), n);
  }
});

test('every video builds, with its questions, a cold open and a script the narrator can record', async () => {
  const run = await load();
  const videos = JSON.parse(run(`JSON.stringify(['hullabaloo','midsummer'].flatMap(id => setTextGuides[id].entries.map((_, i) => {
    const v = LitVideo.get(id, i), c = LitVideo._cues(v); return {id: c.id, sig: c.sig, dur: v.dur, q: v.questions, first: v.scenes[0].k, empty: c.cues.filter(x => !x[0].trim()).length};
  })))`));
  assert.equal(videos.length, 34);
  assert.equal(new Set(videos.map(v => v.id)).size, 34);
  for (const v of videos) {
    assert.equal(v.first, 'intro', v.id);
    assert.ok(v.q >= 4 && v.empty === 0 && v.dur > 120 && /^[0-9a-f]{8}$/.test(v.sig), v.id);
  }
});
