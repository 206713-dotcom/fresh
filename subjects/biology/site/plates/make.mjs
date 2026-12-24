/* Fresh Biology: the plates. One drawing for each of the 21 syllabus topics and one for each of the site's tools, each a specimen in
   a microscope's field of view. Run `node subjects/biology/site/plates/make.mjs` after changing one: it writes tNN.svg and
   <tool>.svg beside this file, and the pages show those. Raise PV in ../look.js then. The structures are drawn to shape: keep them so. */
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { cells } from './cells.mjs';
import { body } from './body.mjs';
import { life } from './life.mjs';
import { tools } from './tools.mjs';
const dir = dirname(fileURLToPath(import.meta.url)), all = { ...cells, ...body, ...life, ...tools }, only = process.argv.slice(2);
for (const [k, f] of Object.entries(all)) if (!only.length || only.includes(k)) { const s = f(); writeFileSync(join(dir, k + '.svg'), s); console.log(k, (s.length / 1024).toFixed(1) + ' KB'); }
