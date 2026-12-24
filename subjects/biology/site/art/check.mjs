// Fresh Biology · check and picture the drawn diagrams in one or more files of site/art/.
//   node subjects/biology/site/art/check.mjs t11 t12 [--out <folder>]
// Checks each diagram (title, caption, svg, lessons that exist, labelled diagrams it replaces that exist, a key that
// starts with the file name) and renders every one to <folder>/<key>.png at the lesson's width, so it can be looked
// at: labels must not overlap, run off the edge or cover the drawing. Does not touch map.js (build-map.mjs does).
import {createRequire} from 'node:module';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {dirname, join} from 'node:path';
import {mkdirSync} from 'node:fs';
const here = dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2), oi = args.indexOf('--out');
const out = oi >= 0 ? args[oi + 1] : join(here, '.check');
const names = args.filter((a, i) => a !== '--out' && i !== oi + 1);
const {lessons} = await import(pathToFileURL(join(here, '../../src/content.js')).href);
const {gisDiagramByKey} = await import(pathToFileURL(join(here, '../../src/curriculum/gis-diagrams.js')).href);
const ids = new Set(lessons.map(l => l.id));
const problems = [], all = [];
for (const n of names) {
  const {ART} = await import(pathToFileURL(join(here, n.replace(/\.js$/, '') + '.js')).href + '?t=' + Date.now());
  for (const [key, a] of Object.entries(ART || {})) {
    all.push([key, a]);
    if (!key.startsWith(n.replace(/\.js$/, '') + '-') && n !== 'cs') problems.push(`${key}: the key should start with "${n}-"`);
    if (!a.title || !a.caption) problems.push(`${key}: needs a title and a caption`);
    if (!/^<svg[\s\S]*<\/svg>$/.test(String(a.svg || '').trim())) problems.push(`${key}: svg must be one <svg>…</svg>`);
    if (/<script|on[a-z]+=/i.test(a.svg || '')) problems.push(`${key}: no scripts or event attributes in an svg`);
    if (!Array.isArray(a.lessons) || !a.lessons.length) problems.push(`${key}: no lessons`);
    for (const l of a.lessons || []) if (!ids.has(l)) problems.push(`${key}: no lesson ${l}`);
    for (const g of a.replaces || []) if (!gisDiagramByKey[g]) problems.push(`${key}: no labelled diagram ${g}`);
  }
}
const ids2 = all.map(([k]) => k); ids2.forEach((k, i) => { if (ids2.indexOf(k) !== i) problems.push(`${k}: used twice`); });
// gradient and other ids must be unique across every diagram, because a lesson can show several on one page
const seen = {};
for (const [k, a] of all) for (const m of String(a.svg).matchAll(/\sid="([^"]+)"/g)) { if (seen[m[1]] && seen[m[1]] !== k) problems.push(`${k}: id "${m[1]}" is also used in ${seen[m[1]]}`); seen[m[1]] = k; }
mkdirSync(out, {recursive: true});
const {chromium} = createRequire(import.meta.url)('playwright');
const b = await chromium.launch(), p = await b.newPage({viewport: {width: 760, height: 600}, deviceScaleFactor: 1});
for (const [key, a] of all) {
  await p.setContent(`<!doctype html><meta charset=utf-8><style>body{margin:0;padding:10px;background:#fff;width:740px;font-family:Jost,system-ui,sans-serif}svg{width:720px;height:auto;display:block}p{font:14px/1.4 system-ui;margin:6px 0 0;color:#333}</style>${a.svg}<p><b>${a.title}</b> ${a.caption}</p>`);
  const over = await p.evaluate(() => { const s = document.querySelector('svg'), R = s.getBoundingClientRect(), out = []; s.querySelectorAll('text').forEach(t => { const r = t.getBoundingClientRect(); if (r.left < R.left - 1 || r.top < R.top - 1 || r.right > R.right + 1 || r.bottom > R.bottom + 1) out.push(t.textContent.slice(0, 30)); }); return out; });   // as drawn on screen, so turned labels count right
  if (over.length) problems.push(`${key}: text outside the drawing: ${over.join(' | ')}`);
  await p.screenshot({path: join(out, key + '.png'), fullPage: true});
}
await b.close();
console.log(`${all.length} diagrams checked, pictures in ${out}`);
if (problems.length) { console.error(problems.join('\n')); process.exit(1); }
