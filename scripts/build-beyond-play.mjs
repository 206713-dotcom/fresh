// Fresh Beyond, Play: writes beyond/js/play-list.js, the list of every machine (title, goals, file, the lectures that show it),
// from the machines themselves, the older labs and the lecture texts. Run it after adding or changing one:
//   node scripts/build-beyond-play.mjs
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

export const B = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'beyond');
const read = f => readFileSync(path.join(B, f), 'utf8');

// the machines, loaded without a page
export function machines() {
  const M = { sin: 1 }, out = {}; const box = vm.createContext({ console, Math, JSON, Date, matchMedia: () => ({ matches: false }), localStorage: { getItem: () => null, setItem() { } }, setTimeout, clearTimeout });
  box.window = box; vm.runInContext(read('js/play.js'), box, { filename: 'play.js' });
  for (const f of readdirSync(path.join(B, 'js/play')).filter(f => f.endsWith('.js')).sort()) { const had = new Set(Object.keys(box.Play.DEF)); vm.runInContext(read('js/play/' + f), box, { filename: f }); for (const n of Object.keys(box.Play.DEF)) if (!had.has(n)) out[n] = { f: f.slice(0, -3), d: box.Play.DEF[n] }; }
  return { out, box };
}
const plain = s => String(s).replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
// which lecture shows which lab: "!lab name" in the texts, in the order of the courses
function used() {
  const C = JSON.parse(read('data/courses.json')), U = {}, K = {};
  for (const c of C.courses) for (const p of c.parts || []) { if (!existsSync(path.join(B, `data/tree-${p}.json`))) continue; for (const f of JSON.parse(read(`data/tree-${p}.json`)).files) { let id = ''; for (const l of read(f).split('\n')) { const m = /^==\s+(\S+)/.exec(l), q = /^!lab\s+(\S+)/.exec(l); if (m) id = m[1]; if (q) { (U[q[1]] = U[q[1]] || []).push(id); K[q[1]] = K[q[1]] || c.play || c.title; } } } }
  return { U, K };
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const { out } = machines(), { U, K } = used(), L = [];
  for (const [n, { f, d }] of Object.entries(out)) L.push({ n, f, t: d.title, s: plain(d.line), g: (d.goals || []).length, k: d.kind || K[n] || 'More', at: [...new Set([...(U[n] || []), ...(d.at || [])])] });
  // the older labs: their title and note stand in frame(el, 'title', 'note', …)
  for (const f of ['la-labs', 'ps-labs', 'pr-labs', 'de-labs', 'rq-labs', 'cx-labs', 'labs', 'geo-kit']) {
    const src = read(`js/${f}.js`), fn = [...src.matchAll(/function (\w+)\(el[^)]*\) \{([\s\S]*?)(?=\n {2}function |\n {2}(?:const LABS|Object\.entries|\/\* -))/g)];
    for (const [, n, body] of fn) { const m = /frame\(el, '((?:[^'\\]|\\.)*)', '((?:[^'\\]|\\.)*)'/.exec(body); if (!m || out[n]) continue; const at = U[n]; if (!at && f !== 'labs') continue; L.push({ n, t: m[1].replace(/\\'/g, "'"), s: plain(m[2].replace(/\\'/g, "'")).split(/(?<=[.?!])\s/)[0], g: 0, k: f === 'labs' ? 'Calculus' : f === 'rq-labs' ? 'Physics' : 'Mathematics', at: at || [] }); }
  }
  const ver = createHash('sha256').update(readdirSync(path.join(B, 'js/play')).sort().map(f => read('js/play/' + f)).join('')).digest('hex').slice(0, 8);
  const first = {}; for (const l of L) if (l.f) for (const a of l.at) if (!(U[l.n] || []).includes(a)) (first[a] = first[a] || []).push(l.n);
  writeFileSync(path.join(B, 'js/play-list.js'), `/* Written by scripts/build-beyond-play.mjs. Do not edit by hand. n: name, f: file in js/play (none: an older lab), t: title, s: one line,\n   g: goals, k: group on the Play page, at: its lectures. PLAY_AT: the machines an older lecture shows first. */\nwindow.PLAY_V = '${ver}';\nwindow.PLAY_LIST = [\n${L.map(l => JSON.stringify(l)).join(',\n')}\n];\nwindow.PLAY_AT = ${JSON.stringify(first)};\n`);
  console.log(`${L.length} machines, ${L.filter(l => l.f).length} with goals (${L.reduce((a, l) => a + l.g, 0)}), in ${Object.keys(first).length} older lectures`);
}
