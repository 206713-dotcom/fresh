// What is said in the Riemann film (riemann/js/rh-film.js), or with --intro in the story film before it (rh-intro.js), as
// JSON for .beyond-narration/plan.mjs: each chapter's captions as spoken lines (say.js, say-intro.js).
// With --check it lists the lines instead. It stops on a caption with maths and no spoken line.
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url), ROOT = fileURLToPath(new URL('../', import.meta.url));
const INTRO = process.argv.includes('--intro');
const F = INTRO ? { js: 'rh-intro.js', api: 'RHIntro', say: './say-intro.js', name: 'intro' } : { js: 'rh-film.js', api: 'RHFilm', say: './say.js', name: 'film' };

// the film's captions, read as the page reads them
globalThis.window = globalThis; globalThis.self = globalThis; globalThis.document = { currentScript: { src: 'x' } };
require(ROOT + 'riemann/js/rh-math.js'); require(ROOT + 'riemann/js/' + F.js);
const SCENES = window[F.api].scenes, SAY = require(F.say), sig = window[F.api].sig();
if (SAY.length !== SCENES.length) throw Error(F.say + ' has ' + SAY.length + ' chapters, the film ' + SCENES.length);
// the voice knows how to say the names: only the punctuation is made plain
const PLAIN = [[/…/g, ','], [/[“”]/g, ''], [/’/g, "'"], [/\s+/g, ' ']];
const lines = SCENES.map((sc, i) => {
  if (SAY[i].length !== sc.caps.length) throw Error(`chapter ${i + 1}: ${sc.caps.length} captions, ${SAY[i].length} spoken lines`);
  return sc.caps.map((c, j) => {
    const s = SAY[i][j] ?? c;
    if (/[ζσπ½⅓¼⅑ˢᵏ⁻√ψγβξ≈−|^²]/.test(s)) throw Error(`chapter ${i + 1}, caption ${j + 1} needs a spoken line: ${c}`);
    return PLAIN.reduce((a, r) => a.replace(r[0], r[1]), s).replace(/^[,\s]+|[,\s]+$/g, '').trim();
  });
});
if (process.argv.includes('--check')) lines.forEach((l, i) => l.forEach(s => console.log(i + 1, s)));
else console.log(JSON.stringify({ id: 'riemann-' + F.name, kind: F.name, sig, json: `riemann/audio/${F.name}.json`, mp3: `riemann/audio/${F.name}-2.mp3`,
  scenes: lines.map((say, i) => ({ say, hold: SCENES[i].hold || 0 })) }));
