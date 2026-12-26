/* Rebuild the compact marker question index used by the marker tool page.
 * Paper 1 entries are keyed by a hash of the normalised question text; Paper 2
 * entries are keyed by a hash of the normalised case stem and carry only the
 * section, scenario index and short hashes of that case's questions. The exact
 * strings are always confirmed in the bank section before a scheme is used, so
 * no case text is shipped in the index. */
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const dataDir = join(dirname(fileURLToPath(import.meta.url)), '..', 'data');
const indexPath = join(dataDir, 'marker-question-index.json');

function norm(s) {
  return String(s == null ? '' : s).toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
}
function hash(s) {
  const bytes = new TextEncoder().encode(norm(s));
  let fnv = 0x811c9dc5, djb = 5381;
  for (const b of bytes) {
    fnv = Math.imul(fnv ^ b, 0x01000193) >>> 0;
    djb = (Math.imul(djb, 33) + b) >>> 0;
  }
  return (fnv >>> 0).toString(16).padStart(8, '0') + (djb >>> 0).toString(16).padStart(8, '0');
}

const idx = JSON.parse(readFileSync(indexPath, 'utf8'));
const cases = {};
const sections = readdirSync(join(dataDir, 'paper2.sections'))
  .filter(f => /^paper2-section-\d+\.json$/.test(f))
  .sort((a, b) => Number(a.match(/section-(\d+)\.json/)[1]) - Number(b.match(/section-(\d+)\.json/)[1]));
let questions = 0;
for (const file of sections) {
  const n = Number(file.match(/section-(\d+)\.json/)[1]);
  const sec = JSON.parse(readFileSync(join(dataDir, 'paper2.sections', file), 'utf8'));
  sec.forEach((sc, i) => {
    const stem = sc && sc.case_study_insert && sc.case_study_insert.main_stem;
    if (!stem) return;
    const key = hash(stem);
    if (cases[key]) throw new Error('duplicate case stem hash ' + key + ' in ' + file);
    const qs = (sc.questions || []).map(q => hash(q.question_text).slice(0, 8));
    cases[key] = [n, i, qs];
    questions += qs.length;
  });
}
/* Other Paper 2 case bank: section number 0 means other-paper2-cases.json.
   Its questions have no official mark_scheme, so lookup refuses them rather
   than inventing one, but they are still indexed for completeness. */
const other = JSON.parse(readFileSync(join(dataDir, 'other-paper2-cases.json'), 'utf8'));
other.forEach((c, i) => {
  const stem = [c.backgroundStory, c.operationsAndWorkforce, c.marketAndStrategy]
    .filter(Boolean).join('\n\n') || c.overviewSummary || '';
  if (!stem) return;
  const key = hash(stem);
  if (cases[key]) throw new Error('duplicate case stem hash ' + key + ' in other-paper2-cases.json');
  cases[key] = [0, i, (c.questions || []).map(q => hash(q.questionText || q.question_text).slice(0, 8))];
  questions += (c.questions || []).length;
});

idx.paper2 = {
  bank: 'paper2',
  sectionPath: 'paper2.sections/paper2-section-',
  total: questions,
  cases
};
writeFileSync(indexPath, JSON.stringify(idx));
console.log('marker-question-index.json:', Buffer.byteLength(JSON.stringify(idx)), 'bytes;',
  Object.keys(idx.questions).length, 'Paper 1 question hashes;',
  Object.keys(cases).length, 'Paper 2 case stems;', questions, 'Paper 2 questions');
