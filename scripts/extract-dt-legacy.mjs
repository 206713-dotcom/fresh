// Reads the old RM Revise app (subjects/design-and-technology/legacy.html) and writes its data to
// subjects/design-and-technology/site/data/legacy.json, so the new Blueprint site keeps every question and term.
// Run: node scripts/extract-dt-legacy.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import vm from 'node:vm';

const root = fileURLToPath(new URL('../', import.meta.url));
const src = readFileSync(path.join(root, 'subjects/design-and-technology/legacy.html'), 'utf8');
const NAMES = ['QUIZ', 'WRITTEN', 'CHALLENGE', 'GLOSS', 'MATERIALS', 'PROCESSES', 'JOINTS', 'TOOLS', 'ADHESIVES', 'METALJOIN', 'TEMPER', 'FINISHES', 'MNEMO', 'PATH', 'TOPICS', 'SYLLABUS'];

// the text of `const NAME = <literal>` up to the bracket that closes the literal (strings, templates and comments skipped)
function literal(name) {
  const m = new RegExp(`(?:^|\\n)\\s*const ${name}\\s*=\\s*`).exec(src);
  if (!m) throw new Error(`${name} not found in legacy.html`);
  let i = m.index + m[0].length; const start = i, stack = [];
  for (; i < src.length; i++) {
    const c = src[i], n = src[i + 1];
    if (c === '/' && n === '/') { i = src.indexOf('\n', i); continue; }
    if (c === '/' && n === '*') { i = src.indexOf('*/', i) + 1; continue; }
    if (c === '"' || c === "'" || c === '`') {
      for (i++; i < src.length && src[i] !== c; i++) {
        if (src[i] === '\\') i++;
        else if (c === '`' && src[i] === '$' && src[i + 1] === '{') { let d = 1; i += 2; for (; d && i < src.length; i++) { if (src[i] === '{') d++; else if (src[i] === '}') d--; } i--; }
      }
      continue;
    }
    if ('[{('.includes(c)) stack.push(c);
    else if (']})'.includes(c)) { stack.pop(); if (!stack.length) return src.slice(start, i + 1); }
  }
  throw new Error(`${name} never closes`);
}

// a few literals call helpers (an icon or a colour); give them harmless stand-ins
const ctx = vm.createContext({ esc: s => String(s), ICON: new Proxy({}, { get: () => '' }) });
const out = { source: 'subjects/design-and-technology/legacy.html (RM Revise)', extracted: new Date().toISOString().slice(0, 10) };
for (const name of NAMES) {
  const value = vm.runInContext('(' + literal(name) + ')', ctx);
  out[name] = JSON.parse(JSON.stringify(value, (k, v) => typeof v === 'function' ? undefined : v));
}
const file = path.join(root, 'subjects/design-and-technology/site/data/legacy.json');
writeFileSync(file, JSON.stringify(out, null, 1) + '\n');
console.log(NAMES.map(n => `${n}: ${Array.isArray(out[n]) ? out[n].length : Object.keys(out[n]).length}`).join('\n'));
console.log('Wrote', path.relative(root, file));
