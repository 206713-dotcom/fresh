// node subjects/biology/site/sub/dump.mjs t09  — prints everything the site has for one topic, as plain text,
// for writing that topic's merged subtopic lessons (site/sub/tNN.json). Read-only.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
const here = dirname(fileURLToPath(import.meta.url)), site = join(here, '..');
const t = process.argv[2]; if (!/^t\d\d$/.test(t || '')) { console.error('usage: dump.mjs tNN'); process.exit(1); }
const m = await import(join(site, '..', 'src', 'content.js'));
const J = f => { try { return JSON.parse(readFileSync(join(site, f), 'utf8')); } catch (e) { return null; } };
const syl = J('extra/syllabus.json'), ex = J(`extra/${t}.json`) || {}, ex2 = J(`extra2/${t}.json`) || {}, qk = J(`quick/${t}.json`) || {};
const T = m.topics.find(x => x.id === t), n = String(T.n);
const out = [];
out.push(`# Topic ${n} ${T.name}`);
out.push('\n## Syllabus subtopics and objectives');
for (const [k, v] of Object.entries(syl.subtopics)) if (k.split('.')[0] === n) {
  out.push(`\n### ${k} ${v}`);
  for (const o of syl.objectives.filter(o => o.id.startsWith(k + '.'))) out.push(`- ${o.id} [${o.tier}] ${o.text}  -> lessons: ${((ex2.objectives || {})[o.id] || []).join(', ')}`);
  const q = (qk.subtopics || {})[k]; if (q) { out.push('  quick notes:'); (q.points || []).forEach(p => out.push(`  * [${p.tier || 'core'}] ${p.t}`)); if (q.watch) out.push(`  watch: ${q.watch}`); }
}
out.push('\n## Existing lessons (to be merged)');
for (const l of m.lessons.filter(l => l.topicId === t)) {
  out.push(`\n### ${l.id} | ${l.title} | ${l.tier}${l.year ? ' | ' + l.year : ''} | refs ${(l.refs || []).join(' ')}`);
  if (l.body) out.push(l.body);
  for (const s of l.sections || []) out.push(`  [${s[0]}]${s[2] === 'supplement' ? ' (Extended)' : ''} ${s[1]}`);
  if (l.tips && l.tips.length) out.push('  tips: ' + l.tips.join(' | '));
  if (l.mistakes && l.mistakes.length) out.push('  mistakes: ' + l.mistakes.join(' | '));
  for (const x of ((ex.notes || {})[l.id] || [])) out.push(`  + [${x.h}]${x.tier === 'supplement' ? ' (Extended)' : ''} ${[].concat(x.p || []).join(' ')}`);
  for (const tb of ((ex2.tables || {})[l.id] || [])) out.push(`  table: ${tb.title}: ${tb.headers.join(' / ')} :: ${tb.rows.map(r => r.join(' / ')).join(' ;; ')}`);
}
out.push('\n## Glossary terms of this topic');
for (const g of m.glossary.filter(g => g.topicId === t)) out.push(`- ${g.term} [${g.tier}]: ${g.definition}`);
out.push('\n## Existing practice questions (style reference; do NOT copy)');
for (const q of (ex.questions || []).filter(q => q.type === 'written').slice(0, 6)) out.push(`- ${q.stem} :: ${(q.rubric || []).join(' ; ')}`);
console.log(out.join('\n'));
