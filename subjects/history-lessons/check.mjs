// node subjects/history-lessons/check.mjs : every lesson file matches its topic's sections (FORMAT.md)
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { studyTopics } from '../history-study.js';
const dir = new URL('./', import.meta.url), errs = [], K = ['Cause', 'Consequence', 'Turning point', 'Significance', 'Debate'];
const words = (s) => (String(s).match(/\S+/g) || []).length;
let n = 0, missing = [];
for (const [id, secs] of Object.entries(studyTopics)) {
  const f = new URL(`${id}.json`, dir);
  if (!existsSync(f)) { missing.push(id); continue; }
  let L; try { L = JSON.parse(readFileSync(f, 'utf8')); } catch (e) { errs.push(`${id}: bad JSON (${e.message})`); continue; }
  if (L.topic !== id) errs.push(`${id}: "topic" should be ${id}`);
  if (!Array.isArray(L.sections) || L.sections.length !== secs.length) { errs.push(`${id}: needs ${secs.length} sections`); continue; }
  L.sections.forEach((s, i) => {
    const at = `${id} §${i + 1}`, want = secs[i];
    n++;
    if (s.title !== want.title) errs.push(`${at}: title should be "${want.title}"`);
    const w = words(s.story); if (w < 200 || w > 450) errs.push(`${at}: story is ${w} words (200–450)`);
    if (!Array.isArray(s.dates) || s.dates.length < 3 || s.dates.some((d) => !Array.isArray(d) || d.length !== 2 || !d[0] || !d[1])) errs.push(`${at}: dates need 3+ [when, what] pairs`);
    if (!Array.isArray(s.points) || s.points.length < 3 || s.points.some((p) => !K.includes(p.k) || !p.t)) errs.push(`${at}: points need 3+ with k in ${K.join('/')}`);
    const q10 = (want.parts.find((p) => p.marks === 10) || {}).prompt;
    if (!s.model || s.model.q !== q10) errs.push(`${at}: model.q should be the 10-mark question: ${q10}`);
    if (!s.model || !Array.isArray(s.model.paras) || s.model.paras.length < 3 || s.model.paras.some((p) => !p.text || !p.note)) errs.push(`${at}: model needs 3+ paras with text and note`);
    else { const mw = s.model.paras.reduce((a, p) => a + words(p.text), 0); if (mw < 230 || mw > 520) errs.push(`${at}: model is ${mw} words (230–520)`); }
    if (!s.model || !s.model.level) errs.push(`${at}: model.level missing`);
    if (!s.mistake || !s.mistake.not || !s.mistake.write || !s.mistake.why) errs.push(`${at}: mistake needs not, write, why`);
    if (/\$\{|<[a-z]/i.test(JSON.stringify(s))) errs.push(`${at}: no \${ or HTML`);
  });
}
if (errs.length) { console.error(errs.join('\n')); process.exit(1); }
console.log(`${n} sections checked${missing.length ? `; not written yet: ${missing.join(', ')}` : ''}.`);
