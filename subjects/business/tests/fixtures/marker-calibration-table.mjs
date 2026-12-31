/* Calibration table for the Business instant marker (rules-only path).
 *
 * One real 8-mark question and one real 12-mark question from the rebuilt
 * Paper 2 bank (P2_SET_07), each answered in 13 shapes. Every shape has an
 * expected score stated here BEFORE it is run; the test fails if any answer is
 * more than one mark away. This guards against both under-crediting strong
 * prose and over-crediting thin, keyword-stuffed or copied answers.
 */
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const dataDir = new URL('../../data/', import.meta.url);
const markerPath = new URL('../../js/views/ai-marker.js', import.meta.url);

function loadCase() {
  const arr = JSON.parse(readFileSync(new URL('paper2.sections/paper2-section-1.json', dataDir), 'utf8'));
  const c = arr.find(x => x.scenario_id === 'P2_SET_07');
  if (!c) throw new Error('P2_SET_07 not found in paper2-section-1.json');
  return c;
}
const CASE = loadCase();
const Q8 = CASE.questions.find(q => q.number === '1(a)');
const Q12 = CASE.questions.find(q => q.number === '1(b)');

const caseText = v => v == null ? '' : typeof v === 'string' ? v : JSON.stringify(v, null, 2);
function p2Context(sc) {
  const c = sc.case_study_insert || {}, fin = c.appendix_2_financial_data; let sum = '';
  if (fin && fin.rows && fin.rows.length) sum = (fin.title || 'Financials') + ': ' + fin.rows.filter(r => r && r.length).map(r => r[0] + ' ($' + r[r.length - 1] + 'm)').join(', ');
  return [c.main_stem, caseText(c.appendix_1_marketing_ops), sum, caseText(c.appendix_3_external_environment)].filter(x => String(x || '').trim()).join('\n');
}

export function payload(q, answer) {
  const keys = q.qwen_marking_keys || {}, stem = p2Context(CASE);
  return {
    questionId: CASE.scenario_id + ':' + (q.part || q.number), scenarioId: CASE.scenario_id, part: q.part || q.number,
    unit: CASE.unit, paper: 2, markValue: q.mark_value, mark_value: q.mark_value,
    questionText: q.question_text, question_text: q.question_text,
    caseStem: stem, caseMainStem: stem, scenario_stem: stem, case_stem: stem, answer,
    markScheme: q.mark_scheme || {}, mark_scheme: q.mark_scheme || {},
    validAppWords: keys.valid_app_words || [], qwen_marking_keys: keys,
    modelAnswer: q.model_answer || '', model_answer: q.model_answer || '',
    indicativeKnowledgePoints: ((q.mark_scheme || {}).points_max_2 || (q.mark_scheme || {}).identification_max_4 || (q.mark_scheme || {}).identification_max_2 || (q.mark_scheme || {}).knowledge_max_2 || [])
  };
}

const CASE_COPY = String(CASE.case_study_insert.main_stem);

const EIGHT = {
  model: Q8.model_answer,
  threeQuarter: "ALJU adds value by making its cold-pressed juice in small batches to its own recipe in Liverpool, so customers get a fresher drink than mass-produced rivals and are willing to pay £3.30 a bottle. It also sells 31% of orders through its online shop and social media and uses 100% recyclable packaging, which gives customers convenience and environmental credentials that encourage repeat orders.",
  half: "ALJU adds value by making its cold-pressed juice in small batches to its own recipe in Liverpool, so customers can taste the difference from mass-produced juice and are willing to pay £3.30 a bottle. That higher price helps cover its £86,500 fixed costs.",
  onePoint: "Making cold-pressed juice in small batches to its own recipe in Liverpool gives customers a fresher drink than mass-produced alternatives, so they are willing to pay £3.30 a bottle.",
  twoThin: "ALJU makes its juice in small batches to its own recipe in Liverpool, so it tastes fresh. It also uses 100% recyclable packaging, so customers return.",
  keywordSoup: "small batches, own recipe, freshness, £3.30 per bottle, 100% recyclable packaging, online shop, 31% of orders, convenience, loyalty, Liverpool.",
  soupConnectives: "Freshness matters because customers pay more. The online shop helps customers. Packaging therefore adds value because customers like convenience.",
  caseCopy: CASE_COPY,
  caseCopyPlusSentence: CASE_COPY + " This adds value because customers pay £3.30 a bottle.",
  blank: "",
  proseFull: "The firm presses its drinks in small batches using its own recipe at its Liverpool site, so shoppers get something fresher than a mass-produced carton and are happy to pay more for it; that higher price lifts the money made on each bottle. It also runs an online shop and uses packaging that can be recycled completely, which saves customers time and gives them an ethical reason to come back, so repeat trade keeps sales steadier.",
  proseHalf: "The firm presses its drinks in small batches using its own recipe at its Liverpool site, so shoppers get something fresher than a mass-produced carton and are happy to pay more for it.",
  proseOnePoint: "Pressing its drinks in small batches using its own recipe gives shoppers something fresher than a mass-produced carton, so they will pay more for it."
};

const TWELVE = {
  model: Q12.model_answer,
  threeQuarter: "Launching a new variety could attract new customers in Liverpool and spread the risk beyond the existing cold-pressed juice range worth £248,820 a year. With 31% of orders already online, a new flavour could be tested cheaply before a full launch. However, development adds cost when fixed costs are already £86,500, the variable cost is £1.45 a bottle and a rival has cut prices by 14%. Focusing on the existing juice uses the proven £1.85 contribution and the £5,000 marketing budget to win more of the £2,488,200 market. On balance, ALJU should focus on selling more of its existing cold-pressed juice now and test a new variety on a small scale.",
  half: "Launching a new variety could attract new customers in Liverpool and reduce reliance on the existing cold-pressed juice range worth £248,820 a year. However, development adds cost when fixed costs are already £86,500, the variable cost is £1.45 a bottle and a rival has cut prices by 14%, so the risk is high.",
  onePoint: "Launching a new variety could attract new customers in Liverpool, but it adds cost when fixed costs are already £86,500 and a rival has cut prices by 14%.",
  twoThin: "A new variety could bring in new customers and increase revenue. Development costs money and fixed costs are already £86,500. Focusing on the existing juice uses the £1.85 contribution per bottle and the 31% of orders already online, so it could raise profit.",
  keywordSoup: "new variety, product development, revenue, fixed costs, contribution, online orders, price cut, marketing, equipment, Liverpool.",
  soupConnectives: "A new variety increases revenue because it attracts new customers. Development costs money so fixed costs of £86,500 matter. Focusing on the existing juice is better because the contribution is £1.85 and orders online are 31%.",
  caseCopy: CASE_COPY,
  caseCopyPlusSentence: CASE_COPY + " Launching a new variety is better because revenue would rise.",
  blank: "",
  proseFull: "The firm could introduce another flavour of its drink, which would bring in new shoppers in Liverpool and reduce its dependence on one range that brings in £248,820 a year. Because almost a third of buying happens online, it could trial the flavour cheaply and attract customers who currently buy from rivals. However, developing a recipe costs money when fixed costs are already £86,500 and a nearby rival has cut prices by 14%, and a new drink could waste ingredients and complicate production in a site able to make 90,500 bottles, so the risk to the £52,990 profit is high. Growing sales of the existing drink looks stronger because it already earns £1.85 per bottle and the firm could use its £5,000 marketing budget to take more of the £2,488,200 market. On balance, the firm should focus on selling more of the current range and test a new flavour on a small scale, while a full new-variety launch should be rejected because it risks the existing profit and wastes scarce capacity.",
  proseHalf: "The firm could introduce another flavour of its drink, which would bring in new shoppers in Liverpool and reduce its dependence on one range that brings in £248,820 a year. However, developing a recipe costs money when fixed costs are already £86,500 and a nearby rival has cut prices by 14%, so the risk is high.",
  proseOnePoint: "Adding another flavour would bring in new shoppers in Liverpool, but developing a recipe costs money when fixed costs are already £86,500 and a nearby rival has cut prices by 14%."
};

export const TABLE = [
  ...Object.entries(EIGHT).map(([shape, answer]) => ({
    id: 'P2_SET_07:1(a)/' + shape, mark: 8, shape, answer,
    expected: { model: 8, threeQuarter: 6, half: 4, onePoint: 3, twoThin: 4, keywordSoup: 1, soupConnectives: 1, caseCopy: 0, caseCopyPlusSentence: 1, blank: 0, proseFull: 7, proseHalf: 4, proseOnePoint: 3 }[shape]
  })),
  ...Object.entries(TWELVE).map(([shape, answer]) => ({
    id: 'P2_SET_07:1(b)/' + shape, mark: 12, shape, answer,
    expected: { model: 12, threeQuarter: 9, half: 6, onePoint: 4, twoThin: 5, keywordSoup: 1, soupConnectives: 2, caseCopy: 0, caseCopyPlusSentence: 1, blank: 0, proseFull: 10, proseHalf: 6, proseOnePoint: 4 }[shape]
  }))
];

export function loadMarkerRulesOnly() {
  let source = readFileSync(markerPath, 'utf8');
  const before = source;
  source = source.replace('var isModelMatch = checkIsModelAnswer(', 'var isModelMatch = false && checkIsModelAnswer(');
  if (source === before) throw new Error('rulesOnly patch did not apply');
  const EC = { esc: v => String(v == null ? '' : v), register: () => {}, store: { get: () => false, set: () => {}, del: () => {} }, aiCacheKey: () => 'k' };
  const sandbox = {
    window: { location: { protocol: 'https:' }, EC },
    document: { getElementById: () => null, createElement: () => ({ style: {}, setAttribute() {} }), head: { appendChild() {} }, body: { appendChild() {}, removeChild() {} } },
    navigator: { userAgent: 'test' }, localStorage: { setItem() {}, getItem: () => null },
    Uint8Array, caches: undefined, AbortSignal: { timeout: () => undefined },
    fetch: () => Promise.resolve({ ok: true, text: () => Promise.resolve('') }),
    console: { log() {}, warn() {}, error() {} }, setTimeout, clearTimeout, setInterval, clearInterval,
    Date, Promise, JSON, Object, Math, RegExp, String, Number, Array,
    Function: function () { return () => Promise.resolve({}); }
  };
  runInNewContext(source, sandbox, { filename: 'ai-marker.js' });
  EC.ai.setMode('instant');
  return EC;
}

export function scoreTable(EC = loadMarkerRulesOnly()) {
  return TABLE.map(row => {
    const q = row.mark === 8 ? Q8 : Q12;
    const r = EC.autoMark(payload(q, row.answer));
    return { ...row, actual: r.totalScore, ao: r.aoBreakdown };
  });
}
