// Picks the Paper 1 case sets that best match each Business lesson (the cases written for Fresh first, then the hand-picked
// ones, then the rest of the bank without the cases its check left out) and writes them, unchanged, so a
// lesson page can offer exam practice without downloading the full 31 MB Paper 1 bank.
// Run: node scripts/business-lesson-practice.mjs
//
// The identical payload is written to TWO destinations:
//   * learn/data/lesson-practice.json      - the canonical data directory used by the learn site's
//                                            versioned data loader (and kept for older/deep links).
//   * learn/site/data/lesson-practice.json - the runtime URL. app.js and tools.js are served from
//                                            learn/site/ and fetch the relative path
//                                            'data/lesson-practice.json', which resolves under that
//                                            directory; without a copy there the requests 404.
// Keep the two files byte-identical: regenerate with this script rather than editing either by hand.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
const data = f => JSON.parse(readFileSync(path.join(root, 'subjects/business/data', f), 'utf8'));
const lessons = Object.values(data('lessons.json')).flatMap(s => s.lessons);
const glossary = data('glossary.json');
const leftOut = new Set(data('paper1-index.json').left_out || []);
const fresh = data('new-cases-p1.json').cases, freshIds = new Set(fresh.map(s => s.scenario_id));
const picked = new Set(data('featured-p1.json').cases.map(s => s.scenario_id));
const paper1 = [...fresh, ...data('paper1.json').filter((s, i) => !leftOut.has(i + 1))];
// Which lesson owns a 0264 code: an exact syllabus code wins, otherwise the longest parent code does
// (the same rule as codeOwner in learn/site/app.js). Glossary terms and Paper 1 cases carry 0264 codes.
const codeOwner = code => {
  const s = String(code || '').split(' ')[0], exact = lessons.find(l => l.syllabusCodes.includes(s));
  if (exact) return exact.id;
  let best = null;
  for (const l of lessons) for (const c of l.syllabusCodes) if (s.startsWith(c + '.') && (!best || c.length > best.c.length)) best = { id: l.id, c };
  return best && best.id;
};
const PER_LESSON = 3;

const norm = s => String(s || '').toLowerCase().replace(/[^a-z0-9%$ ]+/g, ' ').replace(/\s+/g, ' ');
const out = {}, used = new Set();
for (const l of lessons) {
  const terms = new Set();
  for (const c of l.concepts) {
    terms.add(norm(c.lead));
    for (const m of String(c.text).matchAll(/\[\[(.+?)\]\]/g)) terms.add(norm(m[1]));
  }
  for (const g of glossary) if (codeOwner(g.syllabusRef) === l.id) terms.add(norm(g.term.replace(/\s*\(.*\)$/, '')));
  const keys = [...terms].filter(t => t.length > 3);
  const unit = 'Unit ' + l.id.split('.')[0] + ':';
  const scored = paper1.filter(s => s.unit.startsWith(unit) && !used.has(s.scenario_id)).map(s => {
    const qs = norm(s.questions.map(q => q.question_text).join(' ')), stem = norm(s.scenario_stem);
    let score = 0; for (const k of keys) { if (qs.includes(k)) score += 3; if (stem.includes(k)) score += 1; }
    // a case chaptered to this lesson comes before any case from another lesson
    const own = codeOwner(s.chapter) === l.id;
    return [score + (own ? 1e6 : 0) + (own && freshIds.has(s.scenario_id) ? 2e5 : own && picked.has(s.scenario_id) ? 1e5 : 0), s];
  }).sort((a, b) => b[0] - a[0] || a[1].scenario_id.localeCompare(b[1].scenario_id));
  out[l.id] = scored.slice(0, PER_LESSON).map(([, s]) => { used.add(s.scenario_id); return s; });
}
const jsonOut = JSON.stringify(out);
for (const dest of ['learn/data/lesson-practice.json', 'learn/site/data/lesson-practice.json']) {
  const target = path.join(root, 'subjects/business', dest);
  mkdirSync(path.dirname(target), { recursive: true });
  writeFileSync(target, jsonOut);
}
console.log(Object.entries(out).map(([k, v]) => k + ':' + v.map(s => s.scenario_id).join(',')).join('\n'));
