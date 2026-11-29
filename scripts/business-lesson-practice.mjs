// Picks the Paper 1 case sets that best match each Business lesson and writes them, unchanged, to
// subjects/business/learn/data/lesson-practice.json, so a lesson page can offer exam practice without
// downloading the full 31 MB Paper 1 bank. Run: node scripts/business-lesson-practice.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
const data = f => JSON.parse(readFileSync(path.join(root, 'subjects/business/data', f), 'utf8'));
const lessons = Object.values(data('lessons.json')).flatMap(s => s.lessons);
const glossary = data('glossary.json');
const paper1 = data('paper1.json');
// lesson → the topic codes the glossary uses (the same map as site/app.js)
const OLD = { '1.1': ['1.1', '1.2'], '1.2': ['1.3'], '1.3': ['1.4'], '1.4': ['1.5'], '2.1': ['2.3'], '2.2': ['2.2'], '2.3': ['2.4'], '2.4': ['2.1'], '3.1': ['3.1'], '3.2': ['3.2'], '3.3': ['3.3'], '3.4': ['3.4'], '4.1': ['4.1'], '4.2': [], '4.3': ['4.2'], '4.4': ['4.3', '4.4'], '5.1': ['5.1'], '5.2': ['5.2'], '5.3': ['5.3'], '5.4': ['5.4', '5.5'], '6.1': ['6.1'], '6.2': ['6.3'], '6.3': ['6.2'], '6.4': ['6.2'] };
const PER_LESSON = 3;

const norm = s => String(s || '').toLowerCase().replace(/[^a-z0-9%$ ]+/g, ' ').replace(/\s+/g, ' ');
const out = {}, used = new Set();
for (const l of lessons) {
  const terms = new Set();
  for (const c of l.concepts) {
    terms.add(norm(c.lead));
    for (const m of String(c.text).matchAll(/\[\[(.+?)\]\]/g)) terms.add(norm(m[1]));
  }
  for (const g of glossary) if (OLD[l.id].includes(String(g.syllabusRef).split(' ')[0])) terms.add(norm(g.term.replace(/\s*\(.*\)$/, '')));
  const keys = [...terms].filter(t => t.length > 3);
  const unit = 'Unit ' + l.id.split('.')[0] + ':';
  const scored = paper1.filter(s => s.unit.startsWith(unit) && !used.has(s.scenario_id)).map(s => {
    const qs = norm(s.questions.map(q => q.question_text).join(' ')), stem = norm(s.scenario_stem);
    let score = 0; for (const k of keys) { if (qs.includes(k)) score += 3; if (stem.includes(k)) score += 1; }
    return [score, s];
  }).sort((a, b) => b[0] - a[0] || a[1].scenario_id.localeCompare(b[1].scenario_id));
  out[l.id] = scored.slice(0, PER_LESSON).map(([, s]) => { used.add(s.scenario_id); return s; });
}
mkdirSync(path.join(root, 'subjects/business/learn/data'), { recursive: true });
writeFileSync(path.join(root, 'subjects/business/learn/data/lesson-practice.json'), JSON.stringify(out));
console.log(Object.entries(out).map(([k, v]) => k + ':' + v.map(s => s.scenario_id).join(',')).join('\n'));
