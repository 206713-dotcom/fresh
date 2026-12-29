/* One-off validation for the MCQ bank repair pass. Run: node tools/validate-mcq-bank.mjs */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const all = [];
const banks = [];
for (let s = 1; s <= 6; s++) {
  const p = path.join(root, 'data', `mcq-section${s}.json`);
  const raw = fs.readFileSync(p, 'utf8');
  const j = JSON.parse(raw);
  banks.push(j);
  for (const q of j) all.push(q);
  const out = JSON.stringify(j, null, 2).replace(/\n/g, '\r\n') + (raw.endsWith('\r\n') ? '\r\n' : '');
  if (out !== raw) console.log('FORMAT MISMATCH section', s);
  const crlf = (raw.match(/\r\n/g) || []).length;
  const lf = (raw.match(/\n/g) || []).length;
  if (crlf !== lf) console.log('MIXED EOL section', s);
}
console.log('total', all.length, 'per section', banks.map(b => b.length));
const ids = all.map(q => q.id);
console.log('unique ids', new Set(ids).size, 'of', ids.length);
const stems = all.map(q => q.question.trim().toLowerCase());
console.log('unique stems', new Set(stems).size, 'of', stems.length);
console.log('XMCQ anywhere', all.filter(q => JSON.stringify(q).match(/XMCQ/i)).length);
console.log('factoring anywhere', all.filter(q => JSON.stringify(q).match(/factoring/i)).map(q => q.id));
console.log('questionNumber!=id', all.filter(q => q.questionNumber !== q.id).length);
console.log('bad option keys', all.filter(q => Object.keys(q.options).sort().join('') !== 'ABCD').length);
console.log('bad correctOption', all.filter(q => !['A', 'B', 'C', 'D'].includes(q.correctOption)).length);
console.log('correctAnswer mismatch', all.filter(q => q.correctAnswer !== q.options[q.correctOption]).map(q => q.id));
console.log('dup option texts within q', all.filter(q => new Set(Object.values(q.options).map(x => x.trim())).size < 4).map(q => q.id));
console.log('empty options', all.filter(q => Object.values(q.options).some(v => !v || !v.trim())).length);
console.log('questionType set', [...new Set(all.map(q => q.questionType))]);
console.log('id prefix != section field', all.filter(q => !q.id.startsWith(`P1_U${q.section}_`)).map(q => `${q.id} sec${q.section}`));
console.log('non-MCQ id shape', all.filter(q => !/^P1_U\d+_MCQ_\d+$/.test(q.id)).map(q => q.id));

const tails = [
  'regardless of the size of the firm', 'regardless of the level of competition', 'in all market conditions',
  'under any legal structure', 'at any price charged', 'in every industry',
  'as a general rule for all businesses', 'for every type of product', 'without any additional training',
  'for all customers equally', 'in the same way for every stakeholder', 'without considering opportunity cost',
  'even if demand is falling', 'in both the short and long run', 'whether the business is profitable or not',
  'even when fixed costs are high', 'with no effect on unit costs', 'even if sales revenue rises',
  'in normal trading conditions', 'for both private and public sector organisations', 'regardless of profit',
];
const hits = [];
for (const q of all) {
  for (const k of ['A', 'B', 'C', 'D']) {
    const low = q.options[k].toLowerCase();
    for (const t of tails) if (low.includes(t)) hits.push(`${q.id} ${k} [${t}] ${q.options[k]}`);
  }
}
console.log('tail phrase hits in options', hits.length);
hits.slice(0, 30).forEach(x => console.log('  ' + x));

const re2 = /\b(regardless of (?:profit|cost|demand|sales)|in all (?:industr|market|business)|for all (?:firms|businesses)|for any (?:firms|businesses|business)|under any|at any price|as a general rule)/i;
const h2 = [];
for (const q of all) {
  for (const k of ['A', 'B', 'C', 'D']) if (re2.test(q.options[k])) h2.push(`${q.id} ${k}: ${q.options[k]}`);
}
console.log('residual named phrase options', h2.length);
h2.slice(0, 20).forEach(x => console.log('  ' + x));

const endRe = /\b(and|or|but|with|because|for|the|of|to|in|by|as)\s*\.$/i;
console.log('options ending conjunction/stop', all.filter(q => Object.values(q.options).some(v => endRe.test(v))).map(q => q.id));

// stems with filler phrases
const stemHits = all.filter(q => tails.some(t => q.question.toLowerCase().includes(t))).map(q => q.id);
console.log('stems containing tail phrases', stemHits.length, stemHits.slice(0, 10));
