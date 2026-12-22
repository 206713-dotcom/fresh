// Checks the exam technique lessons (FORMAT.md): node subjects/english/technique/check.mjs
import { readFileSync, readdirSync } from 'node:fs';
const dir = new URL('./', import.meta.url);
const files = readdirSync(dir).filter((f) => f.endsWith('.json')).sort();
const ids = new Set(), errs = [], TASKS = ['comprehension', 'summary', 'attitude', 'short-language', 'language', 'extended', 'directed', 'evaluation', 'descriptive', 'narrative'];
let n = 0;
for (const f of files) {
  let list;
  try { list = JSON.parse(readFileSync(new URL(f, dir), 'utf8')); } catch (e) { errs.push(`${f}: not valid JSON (${e.message})`); continue; }
  if (!Array.isArray(list)) { errs.push(`${f}: must be an array`); continue; }
  for (const l of list) {
    n++;
    const at = `${f} ${l.id || '?'}`, need = (k, t) => { if (t === 'array' ? !Array.isArray(l[k]) || !l[k].length : typeof l[k] !== t || (t === 'string' && !l[k].trim())) errs.push(`${at}: ${k} missing or wrong`); };
    if (!/^[a-z0-9-]+$/.test(l.id || '')) errs.push(`${at}: bad id`);
    if (ids.has(l.id)) errs.push(`${at}: id used twice`); ids.add(l.id);
    if (![0, 1, 2].includes(l.paper)) errs.push(`${at}: paper must be 0, 1 or 2`);
    if (!Number.isInteger(l.topic) || l.topic < 0 || l.topic > 8) errs.push(`${at}: topic must be 0–8`);
    ['q', 'title', 'marks', 'time', 'tests', 'question'].forEach((k) => need(k, 'string'));
    ['asks', 'steps', 'model', 'weak', 'earns', 'check'].forEach((k) => need(k, 'array'));
    if (l.text && (typeof l.text.body !== 'string' || l.text.body.split(/\s+/).length < 60)) errs.push(`${at}: text.body too short`);
    (l.model || []).forEach((m, i) => { if (!m.line || !m.note) errs.push(`${at}: model ${i + 1} needs line and note`); });
    (l.weak || []).forEach((w, i) => { if (!w.not || !w.write || !w.why) errs.push(`${at}: weak ${i + 1} needs not, write and why`); });
    if (!l.tryit || !l.tryit.question || !Array.isArray(l.tryit.checklist) || !l.tryit.sample) errs.push(`${at}: tryit needs question, checklist and sample`);
    if ((l.check || []).length !== 4) errs.push(`${at}: check needs exactly 4 questions`);
    (l.check || []).forEach((c, i) => { if (!c.q || !Array.isArray(c.options) || c.options.length !== 4 || !Number.isInteger(c.answer) || c.answer < 0 || c.answer > 3 || !c.why) errs.push(`${at}: check ${i + 1} malformed`); });
    if (l.practice && !TASKS.includes(l.practice)) errs.push(`${at}: practice must be one of ${TASKS.join(', ')}`);
    const all = JSON.stringify(l);
    if (/\$\{|<script/i.test(all)) errs.push(`${at}: no \${ or <script> in content`);
    if (/[\u{1F300}-\u{1FAFF}]/u.test(all)) errs.push(`${at}: no emoji`);
  }
}
if (errs.length) { console.error(errs.join('\n')); process.exit(1); }
console.log(`${n} lessons in ${files.length} files: all well formed.`);
