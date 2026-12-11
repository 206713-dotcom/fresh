// Reads every Literature video script straight from the site's own files, so the recording always matches it.
// Writes cues.json: { "<text>-<unit>": { sig, cues: [[spoken text, shortest seconds], ...] } }
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import vm from 'node:vm';
const dir = new URL('../english-study-desk/', import.meta.url);
const stub = { getContext: () => null, width: 0, height: 0 };
const ctx = vm.createContext({ document: { currentScript: { src: 'https://example.invalid/a.js', dataset: {} }, createElement: () => ({ ...stub }) },
  localStorage: { getItem: () => null, setItem() {} }, matchMedia: () => ({ matches: false }), addEventListener() {}, URL, console });
ctx.window = ctx;
const files = ['set-text-guides.js', 'set-text-storyboards.js', 'set-text-direction.js', 'set-text-art.js', 'set-text-recordings.js', 'set-text-player.js', 'set-text-path.js',
  ...readdirSync(dir).filter(f => /^set-text-path-.+\.js$/.test(f)), 'lit-video.js'];
for (const f of files) vm.runInContext(readFileSync(new URL(f, dir), 'utf8') + '\n;globalThis.__=1;', ctx, { filename: f });
const out = JSON.parse(vm.runInContext(`JSON.stringify(Object.fromEntries(['hullabaloo','midsummer'].flatMap(id =>
  setTextGuides[id].entries.map((_, i) => { const x = LitVideo._cues(LitVideo.get(id, i)); return [x.id, {sig: x.sig, cues: x.cues}]; }))))`, ctx));
writeFileSync(new URL('./cues.json', import.meta.url), JSON.stringify(out));
console.log(Object.keys(out).length + ' videos');
