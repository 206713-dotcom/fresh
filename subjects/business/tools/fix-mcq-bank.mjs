/* One-off MCQ bank repair pass.
 *
 * - De-duplicates questions by stem text (keeps the normal MCQ id copy).
 * - Renumbers remaining XMCQ ids to the next P1_U<sec>_MCQ_NNN number.
 * - Fixes the two factoring questions (5.1 Business finance).
 * - Fixes the bakery/trainers question and other glaring business/product
 *   mismatches in Unit 1.
 * - Strips the stock filler tails from options and keeps correctAnswer in
 *   step with options[correctOption].
 *
 * Run: node tools/fix-mcq-bank.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const files = [1, 2, 3, 4, 5, 6].map(n => path.join(root, 'data', `mcq-section${n}.json`));

const loaded = files.map(p => {
  const raw = fs.readFileSync(p, 'utf8');
  return {
    p, raw,
    crlf: raw.includes('\r\n'),
    trailing: raw.endsWith('\r\n') ? '\r\n' : raw.endsWith('\n') ? '\n' : '',
    data: JSON.parse(raw),
  };
});

const before = loaded.map(f => f.data.length);
const beforeTotal = before.reduce((a, b) => a + b, 0);

/* ------------------------------------------------------------------ dedup */

const entries = [];
loaded.forEach((f, fi) => f.data.forEach((q, idx) => entries.push({ fi, sec: fi + 1, idx, q })));

const byStem = new Map();
for (const e of entries) {
  const key = e.q.question.trim().toLowerCase();
  if (!byStem.has(key)) byStem.set(key, []);
  byStem.get(key).push(e);
}

const drop = new Set();
let dupGroups = 0;
let dupRemoved = 0;
for (const group of byStem.values()) {
  if (group.length < 2) continue;
  dupGroups++;
  const ranked = group.slice().sort((a, b) => {
    const ax = /XMCQ/i.test(a.q.id) ? 1 : 0;
    const bx = /XMCQ/i.test(b.q.id) ? 1 : 0;
    if (ax !== bx) return ax - bx;
    if (a.fi !== b.fi) return a.fi - b.fi;
    return a.idx - b.idx;
  });
  for (const e of ranked.slice(1)) {
    drop.add(e.q);
    dupRemoved++;
  }
}
for (const f of loaded) f.data = f.data.filter(q => !drop.has(q));

/* --------------------------------------------------------------- renumber */

const xmcqBefore = loaded.flatMap(f => f.data).filter(q => /XMCQ/i.test(q.id)).length;
const usedIds = new Set(loaded.flatMap(f => f.data).filter(q => !/XMCQ/i.test(q.id)).map(q => q.id));
const maxNumBySection = new Map();
for (const q of loaded.flatMap(f => f.data)) {
  const m = /^P1_U(\d+)_MCQ_(\d+)$/.exec(q.id);
  if (!m) continue;
  const sec = Number(m[1]);
  maxNumBySection.set(sec, Math.max(maxNumBySection.get(sec) || 0, Number(m[2])));
}
const renumbered = [];
for (const f of loaded) {
  for (const q of f.data) {
    if (!/XMCQ/i.test(q.id)) continue;
    const sec = Number(q.section);
    let n = (maxNumBySection.get(sec) || 0) + 1;
    let id = `P1_U${sec}_MCQ_${String(n).padStart(3, '0')}`;
    while (usedIds.has(id)) {
      n++;
      id = `P1_U${sec}_MCQ_${String(n).padStart(3, '0')}`;
    }
    maxNumBySection.set(sec, n);
    usedIds.add(id);
    renumbered.push({ oldId: q.id, newId: id });
    q.id = id;
    q.questionNumber = id;
  }
}

/* ------------------------------------------------------- content repairs */

const allQs = loaded.flatMap(f => f.data);
const byId = new Map(allQs.map(q => [q.id, q]));

const stemFixes = {
  // C: bakery selling trainers -> bakery products (numbers/answer unchanged)
  P1_U1_MCQ_792: [
    'Boateng Bakery Ltd sells 200 units of trainers in Kuala Lumpur. Total sales of trainers in the whole market are 500 units. What is the firm\'s market share?',
    'Boateng Bakery Ltd sells 200 units of loaves in Kuala Lumpur. Total sales of loaves in the whole market are 500 units. What is the firm\'s market share?',
  ],
  // Glaring business/product mismatches in Unit 1
  P1_U1_MCQ_527: [
    'Okafor Dairy Ltd is a laptops business in Nairobi with 35 employees and annual sales revenue of £3m. Which pair of measures could be used to assess the size of this business?',
    'Okafor Laptops Ltd is a laptops business in Nairobi with 35 employees and annual sales revenue of £3m. Which pair of measures could be used to assess the size of this business?',
  ],
  P1_U1_MCQ_627: [
    'A bottled water manufacturer in Accra, Lin Bakery Ltd, has bought a chain of retail shops that sells its finished products straight to the public. What type of integration is this?',
    'A bottled water manufacturer in Accra, Lin Water Ltd, has bought a chain of retail shops that sells its finished products straight to the public. What type of integration is this?',
  ],
  P1_U1_MCQ_640: [
    'A large chocolate bars business in Lyon, Ferrari Bakery Ltd, has shares that are traded on a stock exchange and can be bought by members of the general public. What type of company is it?',
    'A large chocolate bars business in Lyon, Ferrari Confectionery Ltd, has shares that are traded on a stock exchange and can be bought by members of the general public. What type of company is it?',
  ],
  P1_U1_MCQ_730: [
    'Singh Bakery Ltd is a LED bulbs business in Toronto with 35 employees and annual sales revenue of £12m. Which pair of measures could be used to assess the size of this business?',
    'Singh Lighting Ltd is a LED bulbs business in Toronto with 35 employees and annual sales revenue of £12m. Which pair of measures could be used to assess the size of this business?',
  ],
  P1_U1_MCQ_773: [
    'A textbooks manufacturer in Cairo, Mensah Bakery Ltd, has bought a chain of retail shops that sells its finished products straight to the public. What type of integration is this?',
    'A textbooks manufacturer in Cairo, Mensah Publishing Ltd, has bought a chain of retail shops that sells its finished products straight to the public. What type of integration is this?',
  ],
  P1_U1_MCQ_776: [
    'Adeyemi Textiles Ltd, a LED bulbs firm in Kampala, stopped trading even though it was making sales, because it could not pay its suppliers and had too little cash to keep operating. What was the most likely cause of failure?',
    'Adeyemi Lighting Ltd, a LED bulbs firm in Kampala, stopped trading even though it was making sales, because it could not pay its suppliers and had too little cash to keep operating. What was the most likely cause of failure?',
  ],
  P1_U1_MCQ_796: [
    'Okafor Dairy Ltd wants to increase the proportion of total sales in the ceramic tiles market in Auckland that it captures for itself. Which objective is this?',
    'Okafor Dairy Ltd wants to increase the proportion of total sales in the dairy market in Auckland that it captures for itself. Which objective is this?',
  ],
  P1_U1_MCQ_806: [
    'Larsen Dairy Ltd makes denim clothing in Manila. Which factor of production is illustrated by the machines, tools and delivery vans used in the production process?',
    'Larsen Clothing Ltd makes denim clothing in Manila. Which factor of production is illustrated by the machines, tools and delivery vans used in the production process?',
  ],
  P1_U1_MCQ_845: [
    'Larsen Dairy Ltd wants to increase the proportion of total sales in the furniture market in Bristol that it captures for itself. Which objective is this?',
    'Larsen Dairy Ltd wants to increase the proportion of total sales in the dairy market in Bristol that it captures for itself. Which objective is this?',
  ],
  P1_U1_MCQ_923: [
    'A bottled water manufacturer in Dublin, Boateng Textiles Ltd, has bought a chain of retail shops that sells its finished products straight to the public. What type of integration is this?',
    'A bottled water manufacturer in Dublin, Boateng Water Ltd, has bought a chain of retail shops that sells its finished products straight to the public. What type of integration is this?',
  ],
  P1_U1_MCQ_932: [
    'Singh Dairy Ltd is a privately owned laptops company in Kampala. Its shares are not traded on a stock exchange and its owners enjoy limited liability. What type of business organisation is it?',
    'Singh Laptops Ltd is a privately owned laptops company in Kampala. Its shares are not traded on a stock exchange and its owners enjoy limited liability. What type of business organisation is it?',
  ],
};
for (const [id, [from, to]] of Object.entries(stemFixes)) {
  const q = byId.get(id);
  if (!q) throw new Error(`stem fix target missing: ${id}`);
  if (q.question !== from) throw new Error(`stem fix mismatch: ${id}`);
  q.question = to;
}

/* B1: P1_U5_MCQ_1521 - replace Factoring distractor D */
{
  const q = byId.get('P1_U5_MCQ_1521');
  if (!q) throw new Error('missing P1_U5_MCQ_1521');
  if (q.options.D !== 'Factoring its receivables') throw new Error('1521 D unexpected: ' + q.options.D);
  q.options.D = 'Extended trade credit from its suppliers';
  q.explanation.distractor_reasons.D =
    'Trade credit is short-term finance linked to purchases from suppliers; it cannot fund a £120,000 branch investment or provide a fixed long-term repayment schedule.';
}

/* B2: P1_U5_MCQ_1836 - rewrite as a 5.1 Business finance question (hire purchase) */
{
  const q = byId.get('P1_U5_MCQ_1836');
  if (!q) throw new Error('missing P1_U5_MCQ_1836');
  if (q.chapter !== '5.1 Business finance') throw new Error('1836 chapter unexpected: ' + q.chapter);
  q.question =
    'A bakery in Cork, Ireland needs to replace its delivery van, which it expects to use for five years. It wants to avoid a large one-off cash payment and does not want to give up ownership of the business. Which source of finance is most suitable?';
  q.options = {
    A: 'An overdraft on its current account',
    B: 'Hire purchase',
    C: 'Issuing ordinary shares to new investors',
    D: 'Trade credit from its flour supplier',
  };
  q.correctOption = 'B';
  q.correctAnswer = 'Hire purchase';
  q.explanation = {
    correct_reason:
      'Hire purchase lets the bakery use the van straight away and pay for it in instalments over several years, matching the cost to the period the asset is used, without issuing shares or giving up ownership of the business.',
    distractor_reasons: {
      A: 'An overdraft is short-term finance repayable on demand, so it is unsuitable for funding a five-year delivery van.',
      B: 'Hire purchase lets the bakery use the van straight away and pay for it in instalments over several years, matching the cost to the period the asset is used, without issuing shares or giving up ownership of the business.',
      C: "Issuing ordinary shares would bring in permanent capital but would dilute the owners' control of the business, which conflicts with their wish not to give up ownership.",
      D: 'Trade credit is short-term finance from suppliers for goods bought on account; it is not designed to fund a five-year delivery van.',
    },
  };
}

/* ----------------------------------------------------------- filler tails */

const TAIL_CLAUSES = [
  'regardless of the size of the firm',
  'regardless of the level of competition',
  'in all market conditions',
  'under any legal structure',
  'at any price charged',
  'in every industry',
  'as a general rule for all businesses',
  'for every type of product',
  'without any additional training',
  'for all customers equally',
  'in the same way for every stakeholder',
  'without considering opportunity cost',
  'even if demand is falling',
  'in both the short and long run',
  'whether the business is profitable or not',
  'even when fixed costs are high',
  'with no effect on unit costs',
  'even if sales revenue rises',
  'in normal trading conditions',
  'for both private and public sector organisations',
  'regardless of profit',
].sort((a, b) => b.length - a.length);

function stripTails(text) {
  let s = text.trim();
  const hadStop = s.endsWith('.');
  if (hadStop) s = s.slice(0, -1).trimEnd();
  let changed = false;
  for (let guard = 0; guard < 30; guard++) {
    const low = s.toLowerCase();
    const clause = TAIL_CLAUSES.find(c => low.endsWith(c));
    if (!clause) break;
    s = s.slice(0, s.length - clause.length).trimEnd();
    changed = true;
  }
  if (!changed) return { changed: false, text };
  s = s.replace(/\s+(?:and|or|but)$/i, '').trimEnd();
  s = s.replace(/[,;]+$/, '').trimEnd();
  return { changed: true, text: s + '.' };
}

let tailQuestions = 0;
let tailOptions = 0;
let answerKeyTextUpdates = 0;
const tailQuestionIds = new Set();
for (const q of allQs) {
  for (const k of ['A', 'B', 'C', 'D']) {
    const r = stripTails(q.options[k]);
    if (r.changed) {
      q.options[k] = r.text;
      tailOptions++;
      tailQuestionIds.add(q.id);
    }
  }
  if (q.correctAnswer !== q.options[q.correctOption]) {
    q.correctAnswer = q.options[q.correctOption];
    answerKeyTextUpdates++;
  }
}
tailQuestions = tailQuestionIds.size;

/* Three questions whose wrong options became identical after the tails were
 * removed. Reword the duplicate distractor only; the correct answer is
 * untouched. */
{
  const q = byId.get('P1_U2_MCQ_1013');
  if (!q || q.options.A !== q.options.C) throw new Error('1013 duplicate assumption broken');
  q.options.C = 'Hygiene factors, because praise and responsibility are external conditions of work.';
}
{
  const q = byId.get('P1_U3_MCQ_1167');
  if (!q || q.options.B !== q.options.D) throw new Error('1167 duplicate assumption broken');
  q.options.B = 'It rose to £42,500, an increase of £2,500.';
}
{
  const q = byId.get('P1_U6_MCQ_660');
  if (!q || q.options.A !== q.options.C) throw new Error('660 duplicate assumption broken');
  q.options.C = 'It causes the currency to depreciate because higher interest rates reduce demand for the currency.';
}

/* ----------------------------------------------------------------- write */

for (const f of loaded) {
  const out = JSON.stringify(f.data, null, 2).replace(/\n/g, f.crlf ? '\r\n' : '\n') + f.trailing;
  fs.writeFileSync(f.p, out, 'utf8');
}

const after = loaded.map(f => f.data.length);
console.log(JSON.stringify({
  before, beforeTotal,
  after, afterTotal: after.reduce((a, b) => a + b, 0),
  dupGroups, dupRemoved,
  xmcqBefore, xmcqRenumbered: renumbered.length,
  renumberFirst: renumbered.slice(0, 3),
  renumberLast: renumbered.slice(-3),
  tailQuestions, tailOptions, answerKeyTextUpdates,
  stemFixIds: Object.keys(stemFixes),
}, null, 2));
