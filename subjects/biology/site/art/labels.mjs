// node subjects/biology/site/art/labels.mjs [cs|t01 …]  — lists each drawn diagram's key, title and the text of its
// labels, so an exam question can point at a label by its exact text ("letters" in site/sub/tNN.json). Read-only.
import { readdirSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';
const here = dirname(fileURLToPath(import.meta.url));
const files = process.argv.slice(2).length ? process.argv.slice(2) : readdirSync(here).filter(f => /^(cs|t\d\d)\.js$/.test(f)).map(f => f.slice(0, -3));
const unq = s => s.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").trim();
for (const f of files) {
  let A; try { A = (await import(pathToFileURL(join(here, f + '.js')).href)).ART || {}; } catch (e) { console.log(`# ${f}: could not load (${e.message})`); continue; }
  for (const [k, a] of Object.entries(A)) {
    const labels = [...String(a.svg).matchAll(/<text\b[^>]*>([\s\S]*?)<\/text>/g)].map(m => unq(m[1])).filter(Boolean);
    console.log(`${k} | ${a.title} | lessons: ${(a.lessons || []).join(' ')}\n   labels: ${[...new Set(labels)].join(' · ')}`);
  }
}
