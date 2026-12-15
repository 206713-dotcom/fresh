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
// the lesson films: one cue per beat, with a Your turn's thinking time after the voice (the same hash as lit-film.js)
const plain = s => String(s || '').replace(/\*\*/g, '').replace(/\s+/g, ' ').trim();
const filmDir = new URL('../english-study-desk/course/films/', import.meta.url);
for (const f of readdirSync(filmDir).filter(n => n.endsWith('.json'))) {
  for (const [id, film] of Object.entries(JSON.parse(readFileSync(new URL(f, filmDir), 'utf8')).films || {})) {
    const cues = film.scenes.flatMap(s => s.beats.filter(b => b && b.say).map(b => { const a = (b.add || []).find(x => x.ask); return [plain(b.say), 0, a ? a.secs : 0]; }));
    let h = 0x811c9dc5; const str = 'film1am_fenrir' + JSON.stringify(cues);
    for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
    out['film-' + id] = { sig: h.toString(16).padStart(8, '0'), cues };
  }
}
writeFileSync(new URL('./cues.json', import.meta.url), JSON.stringify(out));
console.log(Object.keys(out).length + ' videos and films');
