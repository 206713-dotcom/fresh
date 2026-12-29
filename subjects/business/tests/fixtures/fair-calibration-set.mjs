/* Fair-marking calibration set for the EcBiz Business instant examiner.
 *
 * Real questions, mark schemes, model answers and cases from data/paper1.json and
 * data/paper2.json (bands 2/4/6/8/12). For every question it builds nine answer
 * shapes: the model answer (tags stripped), the model answer reworded in a
 * student's own words, a partial answer (first paragraph of the reworded answer),
 * the Harrowfield student answer, off-topic text, a case-study copy,
 * connective-only waffle, a repeated paragraph and an empty answer.
 *
 * Used by business-marker-fair-calibration.test.mjs and by the before/after
 * table script (node subjects/business/tests/fixtures/fair-calibration-set.mjs [ref]).
 */
import { readFileSync } from 'node:fs';
import { paper2Bank } from './paper2-bank.mjs';
import { runInNewContext } from 'node:vm';
import { execFileSync } from 'node:child_process';

const dataDir = new URL('../../data/', import.meta.url);
const markerPath = new URL('../../js/views/ai-marker.js', import.meta.url);

function loadData(file) {
  return (file === 'paper2.json' ? paper2Bank() : JSON.parse(readFileSync(new URL(file, dataDir), 'utf8'))).map(s =>
    Object.assign({}, s, { questions: typeof s.questions === 'string' ? JSON.parse(s.questions) : s.questions }));
}

/* Same case context the live practice page sends (practice.js p2Context). */
const caseText = v => v == null ? '' : typeof v === 'string' ? v : JSON.stringify(v, null, 2);
function p2Context(sc) {
  const c = sc.case_study_insert || {}, fin = c.appendix_2_financial_data; let sum = '';
  if (fin && fin.rows && fin.rows.length) sum = (fin.title || 'Financials') + ': ' + fin.rows.filter(r => r && r.length).map(r => r[0] + ' ($' + r[r.length - 1] + 'm)').join(', ');
  return [c.main_stem, caseText(c.appendix_1_marketing_ops), sum, caseText(c.appendix_3_external_environment)].filter(x => String(x || '').trim()).join('\n');
}

/* The same payload shape practice.js passes to EC.autoMark. */
function payload(sc, q, paper, answer) {
  const keys = q.qwen_marking_keys || {}, stem = paper === 2 ? p2Context(sc) : sc.scenario_stem;
  return { questionId: sc.scenario_id + ':' + (q.part || q.number), scenarioId: sc.scenario_id, part: q.part || q.number, unit: sc.unit, paper,
    markValue: q.mark_value, mark_value: q.mark_value, questionText: q.question_text, question_text: q.question_text,
    caseStem: stem, caseMainStem: stem, scenario_stem: stem, case_stem: stem, answer,
    markScheme: q.mark_scheme || {}, mark_scheme: q.mark_scheme || {}, validAppWords: keys.valid_app_words || [], qwen_marking_keys: keys,
    modelAnswer: q.model_answer || '', model_answer: q.model_answer || '', indicativeKnowledgePoints: (q.mark_scheme || {}).knowledge_max_2 || [] };
}

export const HARROWFIELD = `Issuing ordinary shares provides permanent capital that does not need to be repaid, and dividends are not compulsory. Since Harrowfield Bakery only has $70,000 in cash and $300,000 in current liabilities, avoiding compulsory repayments would reduce cash flow pressure. However, as a private limited company, it cannot sell shares to the general public, so raising $600,000 from existing shareholders may be difficult.

A 10-year bank loan would prevent dilution of shareholders' ownership and allow the cost of the automated ovens to be spread over several years. However, at 6% interest, the initial annual interest expense would be $36,000, reducing profits. Additionally, existing non-current liabilities would increase from $500,000 to $1.1 million, increasing gearing and the risk of insolvency.

I recommend issuing ordinary shares rather than taking out the bank loan. With annual operating overheads of $600,000 and limited cash reserves, compulsory loan repayments could create serious liquidity problems, particularly if the automated ovens take longer than expected to generate cost savings. Unlike a bank loan, ordinary shares provide greater financial flexibility because dividends can be withheld when profits are low. Therefore, equity finance is more suitable, provided existing shareholders can raise the required $600,000.`;

/* Strong answers written the way students write (plain connectives such as
 * "so", "since", "this would", conditions, no exemplar phrasing). */
export const HANDWRITTEN = {
  'P1_U2_SET_07:a': `It is when a new worker is trained at their own workplace, learning while they actually do their normal job, for example by watching an experienced colleague.`,
  'P1_SET_1592:b': `One benefit is more added value. Milling turns grain into flour that sells for more, and Thornleigh only makes $420,000 from milling, which is 25% of its $1.68 million revenue, so there is room to grow.

Another benefit is using its supplies better. It already stores grain from 90 farms, so an upgrade that doubles flour output would turn more of that stored grain into a higher value product for the 12 bakeries.`,
  'P1_U4_SET_26:c': `Firstly the laser cutters raise labour productivity. Each worker could make 400 pairs a month instead of 250, so the labour cost of every pair of jeans falls and DenimCo gets closer to its $8.50 unit cost target.

Secondly they cut fabric more accurately, so less denim is wasted as scraps. Since fabric is a big part of the $7.00 variable cost per pair, wasting less would lower the variable cost of each pair and improve the profit margin.`,
  'P1_SET_3640:d': `Investing in better packing could cut the amount of fruit that is damaged and wasted. Since packaging costs have already gone up by 6%, wasting less would bring costs down and help Kofu offer the lower prices the supermarkets want, so it keeps their orders.

On the other hand, spending money now makes it harder to hit the $52,000 profit target. The 34 packers have already had their bonus delayed, so if money goes on packing instead of their bonus they may lose motivation and work more slowly, and the growers who want quicker payment would also have to wait.

I think the board should invest, but only if the savings from less waste pay back the cost quickly, for example within a year. If the savings are slow, protecting the $52,000 target and paying the packers' bonus is the safer choice because unhappy packers could damage quality.`,
  'P1_U2_SET_36:d': `Sending the 12 new baristas to the Barista Academy means they learn espresso skills properly away from the busy cafes. This would make the coffee more consistent in the 3 new cafes, so there would be fewer slow-service complaints and customers would come back.

However the course costs $800 per recruit, which is $9,600 in total, and the new staff cannot work during the course, so costs go up before the cafes open. Shadowing is free and they learn on real shifts, but the 35 existing baristas are already overwhelmed in the morning rush, so they would not have time to teach properly and mistakes would continue.

Overall I would choose the academy because the chain's problem is inconsistent espresso, and $9,600 is small compared with $1.6m revenue. Shadowing would only work if the trainees were placed on quieter afternoon shifts.`,
  'P2_SET_2418:1(a)': `One advantage is that retained profit has no interest. If ALR borrowed the extra $1,200,000 instead, at a 5.60% interest rate it would pay about $67,200 a year, which would add to its $1,500,000 fixed costs and reduce profit. Using retained profit avoids this, so more cash is left to run the terminal.

A second advantage is that ALR keeps control. No new lender can put conditions on the business and there is no repayment date, which matters because ALR already has a $2,000,000 bank loan. This lowers the risk that it struggles to repay if the 11.4% missed-departure problem means customers leave.`,
  'P2_SET_1244:1(b)': `The planned mix of a $1,600,000 loan and $1,200,000 of shares spreads the risk. At the 4.00% rate the loan interest would be about $64,000 a year, and since operating profit is $240,000 FCN can afford this. Issuing only $1,200,000 of shares also means the current owners lose less control.

Issuing shares for the full $2,800,000 means FCN pays no interest at all, so cash flow is protected while 9.2% of chargers are offline. However the shareholders' ownership would be diluted a lot and they would expect dividends, so future profit is shared with more people.

Leasing the chargers means FCN does not need to find $2,800,000 now and the leasing company would repair them, which helps because there are 1.9 faults per charger each month. But FCN would never own the chargers and lease payments would carry on even if sales fall, which raises fixed costs.

I recommend the planned loan and share issue. The $64,000 interest is easily covered by $240,000 operating profit, FCN owns the chargers and dilution is limited. A full share issue gives away too much control, and leasing is more expensive in the long run, so it is rejected, provided interest rates do not rise sharply.`
};

export const OFF_TOPIC = 'Photosynthesis in plants converts sunlight into glucose inside the leaves. Water boils at 100 degrees Celsius at sea level and ice melts once it is heated above zero degrees, which is why lakes freeze in winter.';
export const WAFFLE = 'Because of this, therefore, as a result, which leads to, consequently. On the other hand, however, overall, in conclusion it depends. So this means that the business should think about it carefully because it is important and it would lead to things happening.';

export const stripTags = s => String(s || '').replace(/\[(?:k|app|an|eval|ao\d|\d)\]/gi, '').replace(/[ \t]+([.,;:])/g, '$1').replace(/[ \t]{2,}/g, ' ').trim();

/* Student rewording: ordinary words and connectives instead of the exemplar's
 * phrasing. Business terms and case figures stay (students use them too). */
const REWORD = [
  [/^Point (?:one|1)\s*[:.-]\s*/gim, 'Firstly, '], [/^Point (?:two|2)\s*[:.-]\s*/gim, 'Secondly, '], [/^Point (?:three|3)\s*[:.-]\s*/gim, 'Also, '],
  [/^Reason (?:one|1)\s*[:.-]\s*/gim, 'One reason is '], [/^Reason (?:two|2)\s*[:.-]\s*/gim, 'Another reason is '],
  [/^Way (?:one|1)\s*[:.-]\s*/gim, 'One way is '], [/^Way (?:two|2)\s*[:.-]\s*/gim, 'Another way is '],
  [/^For\s*:\s*/gim, 'On the plus side, '], [/^Against\s*:\s*/gim, 'On the downside, '],
  [/^Conclusion\s*:\s*/gim, 'In my opinion, '], [/^Recommendation\s*:\s*/gim, 'I would recommend this: '],
  [/\bsignificantly\b/gi, 'a lot'], [/\bsubstantially\b/gi, 'a lot'], [/\bconsiderably\b/gi, 'quite a bit'],
  [/\bwhich means\b/gi, 'so'], [/\bthis means\b/gi, 'so'], [/\bmeaning\b/gi, 'so'],
  [/\bconsequently\b/gi, 'so'], [/\bas a result\b/gi, 'so'], [/\bthereby\b/gi, 'and so'],
  [/\bin order to\b/gi, 'to'], [/\btherefore\b/gi, 'so'], [/\bhence\b/gi, 'so'],
  [/\bOverall,\s*/g, 'All in all, '], [/\bIn conclusion,\s*/g, 'To sum up, '], [/\bis recommended\b/gi, 'is the better choice'],
  [/\bsafeguards?\b/gi, 'protects'], [/\benables?\b/gi, 'lets'], [/\butili[sz]e[sd]?\b/gi, 'uses'], [/\bensures?\b/gi, 'makes sure'],
  [/\bobtain\b/gi, 'get'], [/\bpurchase\b/gi, 'buy'], [/\bacquire\b/gi, 'get'], [/\bsufficient\b/gi, 'enough'],
  [/\bapproximately\b/gi, 'about'], [/\bdemonstrates?\b/gi, 'shows'], [/\bindicates?\b/gi, 'shows'],
  [/\bincurs?\b/gi, 'has'], [/\bcarries\b/gi, 'has'], [/\bmay\b/gi, 'might'], [/\bcould\b/gi, 'might'],
  [/\bincreases\b/gi, 'pushes up'], [/\breduces\b/gi, 'cuts'], [/\braises\b/gi, 'pushes up'], [/\blowers\b/gi, 'brings down'],
  [/\bimproves\b/gi, 'makes better'], [/\bboosts\b/gi, 'pushes up'], [/\bsignificant\b/gi, 'big'], [/\bsubstantial\b/gi, 'big'],
  [/\bcomfortably\b/gi, 'easily'], [/\bimmediate\b/gi, 'instant'], [/\bexisting\b/gi, 'current'], [/\bfacilitates?\b/gi, 'helps'],
  [/\bHowever,\s*/g, 'But '], [/\bAdditionally,\s*/g, 'Also, '], [/\bFurthermore,\s*/g, 'Also, '], [/\bwhereas\b/gi, 'while'],
  [/\bdirect\b/gi, 'clear'], [/\bpotential\b/gi, 'possible'], [/\bpreserves?\b/gi, 'keeps']
];
export function reword(model) {
  let t = stripTags(model);
  /* Break a one-block model answer into the paragraphs a student would write. */
  if (!/\n\s*\n/.test(t)) {
    t = t.replace(/\s+(?=(?:However|A disadvantage|Another|Secondly|Second|Overall|In conclusion|Conclusion|Recommendation|External Source|Internal Source|Reason 2|Point 2|Point two|Way 2|Against|On the other hand|A 10-year|Alternatively|In contrast)\b)/g, '\n\n');
  }
  for (const [re, to] of REWORD) t = t.replace(re, to);
  return t.replace(/\b(so|and so)\s+so\b/gi, 'so').replace(/(^|[.!?]\s+|\n)([a-z])/g, (m, a, b) => a + b.toUpperCase()).trim();
}

export function partial(text) {
  const t = String(text);
  const paras = t.split(/\n\s*\n/).map(s => s.trim()).filter(Boolean);
  const allSents = t.split(/(?<=[.!?])\s+/).filter(Boolean);
  if (paras.length >= 2) {
    const firstSents = paras[0].split(/(?<=[.!?])\s+/).filter(Boolean);
    /* A prose model answer may only break before its last sentence; taking
     * that whole first paragraph would be almost the full answer. Keep the
     * partial shape genuinely partial: at most half the sentences. */
    if (firstSents.length >= 2 && allSents.length >= 3 && firstSents.length > Math.ceil(allSents.length / 2)) {
      return allSents.slice(0, Math.max(1, Math.floor(allSents.length / 2))).join(' ');
    }
    return paras[0];
  }
  const sents = String(text).split(/(?<=[.!?])\s+/).filter(Boolean);
  if (sents.length >= 2) return sents.slice(0, Math.max(1, Math.floor(sents.length / 2))).join(' ');
  /* a one-sentence definition: its first half (one of the two defining features) */
  const words = String(text).split(/\s+/);
  return words.slice(0, Math.ceil(words.length / 2)).join(' ').replace(/[,;:]$/, '') + '.';
}

/* Paper 2 cases students can actually open: positions listed in left_out are
 * hidden (old machine-made cases), so calibration must not sample them. */
function offeredPaper2() {
  const idx = JSON.parse(readFileSync(new URL('paper2-index.json', dataDir), 'utf8'));
  const left = new Set((idx.left_out || []).map(Number));
  return loadData('paper2.json').filter((sc, i) => !left.has(i + 1));
}

/* ~40 questions: Paper 1 2m x6, 4m x8, 6m x8, 8m x8 (incl. Harrowfield), Paper 2 8m x5, 12m x5. */
export function buildSet() {
  const p1 = loadData('paper1.json'), p2 = offeredPaper2();
  const pick = (src, mark, count, paper, offset = 0) => {
    const out = [], step = Math.floor(src.length / count);
    for (let i = offset; i < src.length && out.length < count; i += step) {
      for (let j = i; j < Math.min(src.length, i + 20); j++) {
        const sc = src[j], q = sc.questions.find(x => Number(x.mark_value) === mark && x.model_answer && x.question_text && !x.sub_parts);
        if (q) { out.push({ sc, q, paper }); break; }
      }
    }
    return out;
  };
  const harrow = p1.find(s => s.scenario_id === 'P1_U5_SET_02');
  const items = [
    ...pick(p1, 2, 6, 1, 37), ...pick(p1, 4, 8, 1, 91), ...pick(p1, 6, 8, 1, 153),
    { sc: harrow, q: harrow.questions.find(q => q.mark_value === 8), paper: 1 }, ...pick(p1, 8, 7, 1, 211),
    ...pick(p2, 8, 5, 2, 17), ...pick(p2, 12, 5, 2, 43)
  ];
  return items.map(({ sc, q, paper }) => {
    const model = stripTags(q.model_answer), own = reword(q.model_answer), first = partial(own);
    const stem = paper === 2 ? p2Context(sc) : sc.scenario_stem;
    return {
      id: sc.scenario_id + ':' + (q.part || q.number), mark: Number(q.mark_value), paper,
      harrowfield: sc.scenario_id === 'P1_U5_SET_02',
      info: a => payload(sc, q, paper, a),
      answers: {
        model, own, student: HANDWRITTEN[sc.scenario_id + ':' + (q.part || q.number)] || null, partial: first, harrowfield: HARROWFIELD, offTopic: OFF_TOPIC,
        caseCopy: String(paper === 2 ? (sc.case_study_insert || {}).main_stem : stem).slice(0, 900),
        waffle: WAFFLE, repeated: [first, first, first].join('\n\n'), empty: ''
      }
    };
  });
}

/* Load ai-marker.js (working copy, or a git ref) in a VM in instant mode. */
export function loadMarker(ref, opts = {}) {
  let source = ref ? execFileSync('git', ['show', ref + ':subjects/business/js/views/ai-marker.js'], { encoding: 'utf8', maxBuffer: 16 << 20 }) : readFileSync(markerPath, 'utf8');
  /* rulesOnly: switch off the verified-exemplar shortcut so the rules alone are measured. */
  if (opts.rulesOnly) {
    const before = source;
    source = source.replace('var isModelMatch = checkIsModelAnswer(', 'var isModelMatch = false && checkIsModelAnswer(');
    if (source === before) throw new Error('rulesOnly patch did not apply');
  }
  const EC = { esc: v => String(v == null ? '' : v), register: () => {}, store: { get: () => false, set: () => {}, del: () => {} }, aiCacheKey: () => 'k' };
  const sandbox = { window: { location: { protocol: 'https:' }, EC }, document: { getElementById: () => null, createElement: () => ({ style: {}, setAttribute() {} }), head: { appendChild() {} }, body: { appendChild() {}, removeChild() {} } },
    navigator: { userAgent: 'test' }, localStorage: { setItem() {}, getItem: () => null }, Uint8Array, caches: undefined, AbortSignal: { timeout: () => undefined },
    fetch: () => Promise.resolve({ ok: true, text: () => Promise.resolve('') }), console: { log() {}, warn() {}, error() {} }, setTimeout, clearTimeout, setInterval, clearInterval, Date, Promise, JSON, Object, Math, RegExp, String, Number, Array,
    Function: function () { return () => Promise.resolve({}); } };
  runInNewContext(source, sandbox, { filename: 'ai-marker.js' });
  EC.ai.setMode('instant');
  return EC;
}

export const SHAPES = ['model', 'own', 'student', 'partial', 'harrowfield', 'offTopic', 'caseCopy', 'waffle', 'repeated', 'empty'];

export function scoreSet(EC, set) {
  return set.map(item => {
    const scores = {}, exemplar = {};
    for (const shape of SHAPES) {
      if (item.answers[shape] == null) { scores[shape] = null; continue; }
      const r = EC.autoMark(item.info(item.answers[shape]));
      scores[shape] = r.totalScore;
      exemplar[shape] = ((r.ruleEnforcement || {}).ruleNotes || []).some(n => /Full exemplar alignment/.test(n));
    }
    return { id: item.id, mark: item.mark, harrowfield: item.harrowfield, scores, exemplar };
  });
}

/* Summary per band: mean % for each shape. */
export function summarise(rows) {
  const bands = [...new Set(rows.map(r => (r.mark === 8 && r.id.startsWith('P2') ? 'P2 8' : r.mark === 12 ? 'P2 12' : 'P1 ' + r.mark)))];
  return bands.map(b => {
    const rs = rows.filter(r => (r.mark === 8 && r.id.startsWith('P2') ? 'P2 8' : r.mark === 12 ? 'P2 12' : 'P1 ' + r.mark) === b);
    const out = { band: b + 'm', n: rs.length };
    for (const s of SHAPES) { const v = rs.filter(r => r.scores[s] != null); out[s] = v.length ? Math.round(v.reduce((n, r) => n + r.scores[s] / r.mark, 0) / v.length * 100) : '-'; }
    return out;
  });
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].replace(/\\/g, '/').split('/').pop())) {
  const set = buildSet();
  const ref = process.argv[2] && process.argv[2] !== 'wc' ? process.argv[2] : null;
  const rulesOnly = process.argv.includes('rules');
  const rows = scoreSet(loadMarker(ref, { rulesOnly }), set);
  console.log((ref || 'working copy') + (rulesOnly ? ' (rules only, exemplar shortcut off)' : '') + ' — ' + set.length + ' questions; * = verified-exemplar shortcut');
  console.log(['id', 'max', ...SHAPES].join('\t'));
  for (const r of rows) console.log([r.id, r.mark, ...SHAPES.map(s => r.scores[s] == null ? '-' : r.scores[s] + (r.exemplar[s] ? '*' : ''))].join('\t'));
  console.log('\nMean % of marks by band');
  console.log(['band', 'n', ...SHAPES].join('\t'));
  for (const s of summarise(rows)) console.log([s.band, s.n, ...SHAPES.map(k => s[k])].join('\t'));
}
