// Writes figs/places.js (which figure goes in which lesson) from the figures themselves, and checks them.
// Run: node figs/build.mjs            (--check: only check, change nothing)
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { createRequire } from 'node:module';
const dir = new URL('.', import.meta.url), require = createRequire(import.meta.url);
const NOT = ['zoom.js', 'words.js', 'kit.js', 'place.js', 'places.js', 'gallery.js'];
export function read() {
  require('./kit.js');
  const F = globalThis.FreshFig, out = {}, bad = [];
  const real = F.def;
  for (const s of Object.keys(F.SUBJ)) {
    if (!readdirSync(dir).includes(s + '.js')) { bad.push(`${s}: figs/${s}.js is missing`); continue; }
    out[s] = [];
    F.def = (id, d) => {
      if (F.DEFS[id]) bad.push(`${id}: used twice`);
      real(id, d); d.s = s;
      if (!d.t || !['sim', 'dia'].includes(d.k) || typeof d.draw !== 'function') bad.push(`${id}: needs t, k (sim or dia) and draw`);
      if (!Array.isArray(d.at) || !d.at.length || d.at.some(a => !a[0] || !(a[1] || a[2]?.sel))) bad.push(`${id}: needs at, [[address, heading]]`);
      out[s].push([id, d.t, d.k, d.at]);
    };
    require(`./${s}.js`);
  }
  for (const f of readdirSync(dir)) if (f.endsWith('.js') && !NOT.includes(f) && !F.SUBJ[f.slice(0, -3)]) bad.push(`figs/${f}: not a subject in SUBJ (kit.js)`);
  return { out, bad, text: `/* Written by figs/build.mjs: do not edit. Subject -> [id, title, kind, [[lesson address, heading, options]]] */\nwindow.FRESH_FIGS = ${JSON.stringify(out).replace(/\],\["/g, '],\n["')};\n` };
}
if (process.argv[1] === new URL(import.meta.url).pathname) {
  const { out, bad, text } = read();
  bad.forEach(b => console.error(b));
  if (!process.argv.includes('--check')) writeFileSync(new URL('places.js', dir), text);
  else if (readFileSync(new URL('places.js', dir), 'utf8') !== text) { bad.push(1); console.error('places.js is out of date: run node figs/build.mjs'); }
  for (const [s, l] of Object.entries(out)) console.log(s.padEnd(12), l.length, `(${l.filter(x => x[2] === 'sim').length} to try)`);
  console.log('total', Object.values(out).flat().length);
  process.exit(bad.length ? 1 : 0);
}
