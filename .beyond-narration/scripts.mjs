// The Beyond videos' scripts, read exactly as the page reads them. film(id) and script(id) give { v, cues, sig }: the lesson,
// what is said in each scene (cues[i].say, a sentence at a time) and the signature a recording must carry to be played.
import { readdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import vm from 'node:vm';
const require = createRequire(import.meta.url), ROOT = fileURLToPath(new URL('../', import.meta.url));
const BMath = require(ROOT + 'beyond/js/mathexpr.js');
const win = { BMath }; const ctx = vm.createContext(Object.assign(win, { window: win, location: { hostname: 'localhost' }, console, Math, JSON, Object, Array, String, Number, Map, Set, isFinite, Infinity, NaN, Promise, WeakMap, parseFloat, parseInt, setTimeout, Path2D: class { } }));
for (const f of [...['la', 'ps', 'geo', 'pr', 'de', 'rq', 'cx', 'vl'].map(k => `beyond/js/${k}-kit.js`), 'beyond/js/vl-core.js', 'beyond/js/video-lessons.js', 'beyond/js/films.js']) vm.runInContext(readFileSync(ROOT + f, 'utf8'), ctx);
const LIB = {}; win.BVL.add = (id, v) => { LIB[id] = v; };
const pack = v => ({ v, cues: win.BVLCore.cues(v), sig: win.BVLCore.sig(v) });
export const LESSONS = readdirSync(ROOT + 'beyond/vl').filter(f => f.endsWith('.js')).map(f => f.slice(0, -3));
export function script(id) { vm.runInContext(readFileSync(ROOT + `beyond/vl/${id}.js`, 'utf8'), ctx); return pack(win.BVLCore.prepare(LIB[id])); }
// a lecture with a long lesson plays that instead of its short film
const SHORT = {}; for (const f of readdirSync(ROOT + 'beyond/films').filter(f => f.endsWith('.json'))) for (const x of JSON.parse(readFileSync(ROOT + 'beyond/films/' + f, 'utf8')).films) if (!win.BVL.has(x.lecture)) SHORT[x.lecture] = x;
export const FILMS = Object.keys(SHORT);
export function film(id) { if (!SHORT[id]) throw Error('no film for ' + id); return pack(win.Films.lesson(SHORT[id])); }
// the 3D films (beyond/cine/): read through the page's own player, so a recording's signature is the one the page looks for
let C3 = null;
export const CINE = readdirSync(ROOT + 'beyond/cine').filter(f => f.endsWith('.js')).map(f => f.slice(0, -3));
export function cine(id) {
  if (!C3) {
    C3 = { console, setTimeout, performance, location: { hostname: 'localhost' }, localStorage: { getItem: () => null, setItem() { } }, document: { addEventListener() { } } }; C3.window = C3.self = C3; vm.createContext(C3);
    for (const f of ['practical/vendor/three.min.js', 'beyond/js/vl-core.js', 'beyond/js/cine-kit.js', 'beyond/js/cine.js']) vm.runInContext(readFileSync(ROOT + f, 'utf8'), C3);
  }
  vm.runInContext(readFileSync(ROOT + `beyond/cine/${id}.js`, 'utf8'), C3); const f = C3.Cine.LIB[id], K = C3.CineKit.kit(C3.THREE, null), Core = C3.BVLCore, v = Core.prepare(C3.Cine.raw(f, f.make(K).scenes));
  return { v, cues: Core.cues(v), sig: Core.sig(v) };
}
