// Fresh Biology · writes site/art/map.js from the diagram files in this folder (cs.js and tNN.js).
// map.js is small and loaded with the page; the drawings themselves load only when a lesson that has one opens.
// Run after adding or changing a diagram:  node subjects/biology/site/art/build-map.mjs
// It also checks every diagram: a title, a caption, an svg, and lessons that exist in the Biology course.
import {readdirSync, writeFileSync} from 'node:fs';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {dirname, join} from 'node:path';
const here = dirname(fileURLToPath(import.meta.url));
const {lessons} = await import(pathToFileURL(join(here, '../../src/content.js')).href);
const {gisDiagramByKey} = await import(pathToFileURL(join(here, '../../src/curriculum/gis-diagrams.js')).href);
const ids = new Set(lessons.map(l => l.id));
const files = readdirSync(here).filter(f => f === 'cs.js' || /^t\d\d\.js$/.test(f)).sort();
const MAP = {}, FILE = {}, REPL = {}, problems = [];
for (const f of files) {
  const {ART} = await import(pathToFileURL(join(here, f)).href);
  for (const [key, a] of Object.entries(ART || {})) {
    if (FILE[key]) problems.push(`${key} is in both ${FILE[key]}.js and ${f}`);
    FILE[key] = f.replace(/\.js$/, '');
    if (!a.title || !a.caption || !/^<svg[\s\S]*<\/svg>$/.test(String(a.svg).trim())) problems.push(`${key}: needs a title, a caption and an svg`);
    if (!Array.isArray(a.lessons) || !a.lessons.length) problems.push(`${key}: no lessons`);
    for (const l of a.lessons || []) { if (!ids.has(l)) { problems.push(`${key}: no lesson ${l}`); continue; } (MAP[l] = MAP[l] || []).push(key); for (const g of a.replaces || []) { if (!gisDiagramByKey[g]) problems.push(`${key}: no labelled diagram ${g}`); else (REPL[l] = REPL[l] || []).includes(g) || REPL[l].push(g); } }
  }
}
if (problems.length) { console.error(problems.join('\n')); process.exit(1); }
const out = `// Written by build-map.mjs from the diagram files in this folder. Do not edit by hand.
// ART_MAP: lesson -> diagrams; ART_FILE: diagram -> the file it is in; ART_REPLACES: lesson -> older labelled diagrams it stands in for.
export const ART_MAP = ${JSON.stringify(MAP)};
export const ART_FILE = ${JSON.stringify(FILE)};
export const ART_REPLACES = ${JSON.stringify(REPL)};
`;
writeFileSync(join(here, 'map.js'), out);
console.log(`map.js: ${Object.keys(FILE).length} diagrams in ${files.length} files, in ${Object.keys(MAP).length} of ${ids.size} lessons`);
