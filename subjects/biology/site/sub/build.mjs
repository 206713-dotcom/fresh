// node subjects/biology/site/sub/build.mjs  — writes site/sub/index.json, the small list the page loads at start:
// every syllabus subtopic lesson (its code, title, tier, the old lessons it merges, first look, section headings,
// size) and how many questions and cards each topic file holds. Run check.mjs first. Bump SUB_V in site/app.js after.
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
const here = dirname(fileURLToPath(import.meta.url));
const syl = JSON.parse(readFileSync(join(here, '..', 'extra', 'syllabus.json'), 'utf8'));
const out = { subs: [], topics: {} };
for (const f of readdirSync(here).filter(f => /^t\d\d\.json$/.test(f)).sort()) {
  const d = JSON.parse(readFileSync(join(here, f), 'utf8')), t = d.topic;
  for (const s of d.subtopics || []) {
    const objs = syl.objectives.filter(o => o.id.startsWith(s.code + '.'));
    const tier = objs.length && objs.every(o => o.tier === 'supplement') ? 'supplement' : 'core';
    const heads = (s.notes || []).filter(L => L.startsWith('## ')).map(L => L.slice(3).trim());
    const words = (s.notes || []).join(' ').split(/\s+/).length;
    out.subs.push({ code: s.code, title: s.title, topicId: t, tier, from: s.from, first: s.first, heads, words, q: (d.questions || []).filter(q => (q.subs || []).includes(s.code)).length, c: (d.cards || []).filter(c => c.sub === s.code).length });
  }
  const key = c => { let h = 5381; for (const ch of String(c.sub + '|' + c.front)) h = ((h << 5) + h + ch.charCodeAt(0)) >>> 0; return 'k-' + t + '-' + h.toString(36); };   // the same as cardKey in site/app.js
  out.topics[t] = { cards: (d.cards || []).map(c => [key(c), c.tier]), q: (d.questions || []).length, marks: (d.questions || []).reduce((a, q) => a + (q.parts || []).reduce((b, p) => b + (p.max || 0), 0), 0), c: (d.cards || []).length };
}
writeFileSync(join(here, 'index.json'), JSON.stringify(out));
console.log(`index.json: ${out.subs.length} subtopic lessons in ${Object.keys(out.topics).length} topics`);
