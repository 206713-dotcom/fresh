/* Calibration table for the Business instant marker (rules-only path).
 *
 * One real 8-mark question and one real 12-mark question from the written
 * Paper 2 bank (P2_SET_3001), each answered in 13 shapes. Every shape has an
 * expected score stated here BEFORE it is run; the test fails if any answer is
 * more than one mark away. This guards against both under-crediting strong
 * prose and over-crediting thin, keyword-stuffed or copied answers.
 */
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const dataDir = new URL('../../data/', import.meta.url);
const markerPath = new URL('../../js/views/ai-marker.js', import.meta.url);

function loadSection56() {
  return JSON.parse(readFileSync(new URL('paper2.sections/paper2-section-56.json', dataDir), 'utf8'));
}
const CASE = loadSection56()[0];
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
  threeQuarter: "NB adds value by baking fresh bread and cakes on the premises in Leeds, so customers get products that are fresher than those from a large supermarket and are willing to pay more for them. It also sells filled sandwiches and runs a loyalty card with 3,200 members, giving customers convenience and rewards, which builds repeat visits and protects revenue.",
  half: "NB adds value by baking fresh bread and cakes on the premises in Leeds, so customers enjoy products that are fresher than those from a large supermarket. This means customers are willing to pay more, which helps NB protect its revenue.",
  onePoint: "Baking fresh bread and cakes on the premises in Leeds makes the products fresher than those from a supermarket, so customers are willing to pay more for them.",
  twoThin: "NB bakes bread and cakes on the premises in Leeds, so they are fresh. It also has a loyalty card with 3,200 members, so customers return.",
  keywordSoup: "freshness, convenience, loyalty card, sandwiches, 3,200 members, premium price, repeat visits, revenue, £520,000, £470,000, Leeds.",
  soupConnectives: "Freshness is important because customers pay more. The loyalty card has 3,200 members so they return. Sandwiches therefore add value and revenue rises because customers like convenience.",
  caseCopy: CASE_COPY,
  caseCopyPlusSentence: CASE_COPY + " This adds value because customers pay more.",
  blank: "",
  proseFull: "The firm makes its loaves and pastries on site each morning, so shoppers get something fresher than a supermarket loaf and are happy to pay a premium for it; that premium lifts the money taken on each sale. It also offers ready-made sandwiches and a reward scheme with 3,200 card holders, which saves busy customers time and encourages them to come back, so repeat trade keeps sales steadier.",
  proseHalf: "The firm makes its loaves and pastries on site each morning, so shoppers get something fresher than a supermarket loaf and are happy to pay a premium for it.",
  proseOnePoint: "Making its loaves and pastries on site each morning gives shoppers something fresher than a supermarket loaf, so they will pay a premium for it."
};

const TWELVE = {
  model: Q12.model_answer,
  threeQuarter: "Opening a third shop at the retail park would increase NB's selling space and could lift revenue above the current £470,000. However, the retail park unit would cost £2,400 a month in rent, which is £28,800 a year, and NB's net profit has already fallen to £8,000 while a national chain has opened two stores nearby. Expanding online delivery is likely the better growth option because it uses the existing Leeds kitchen and taps demand shown by the 18% growth in online orders. On balance, NB should test online delivery first and delay the third shop until profit recovers.",
  half: "Opening a third shop at the retail park would increase NB's selling space and could lift revenue above the current £470,000. However, the unit would cost £2,400 a month in rent, which adds £28,800 a year in fixed costs at a time when net profit has fallen to £8,000, so the extra shop looks risky.",
  onePoint: "Opening a third shop would increase selling space and could lift revenue above the current £470,000, but the retail park unit costs £2,400 a month and NB's net profit is only £8,000.",
  twoThin: "A new shop would give the bakery more selling space. Renting the retail park unit adds £2,400 a month of fixed costs. Home delivery would use the kitchen the bakery already has, and online orders are rising.",
  keywordSoup: "growth, revenue, retail park, rent, £2,400 a month, £28,800 a year, net profit £8,000, national chain, online delivery, 18% growth, retained profit, competition.",
  soupConnectives: "A new shop increases revenue because it has more selling space. The rent is £2,400 a month so fixed costs rise. Online delivery is better because orders grew 18% and the kitchen already exists.",
  caseCopy: CASE_COPY,
  caseCopyPlusSentence: CASE_COPY + " Opening a new shop is better because revenue would rise.",
  blank: "",
  proseFull: "The firm could add a third outlet at the retail park, which would give it more counter space and could push turnover above the current £470,000, but the new unit carries rent of £2,400 every month, or £28,800 over a year. With net profit already down to £8,000 and a national rival having opened two nearby stores, the extra fixed cost is risky. Growing through home delivery looks stronger because demand there has risen 18% and the existing kitchen can supply it after an £18,000 conversion, so the firm should expand delivery first and wait before committing to another shop.",
  proseHalf: "The firm could add a third outlet at the retail park, which would give it more counter space and could push turnover above the current £470,000, but the new unit carries rent of £2,400 every month, or £28,800 over a year. With net profit already down to £8,000 and a national rival having opened two nearby stores, the extra fixed cost is risky.",
  proseOnePoint: "Adding a third outlet at the retail park would give the firm more counter space and could push turnover above the current £470,000, but the new unit carries rent of £2,400 every month."
};

export const TABLE = [
  ...Object.entries(EIGHT).map(([shape, answer]) => ({
    id: 'P2_SET_3001:1(a)/' + shape, mark: 8, shape, answer,
    expected: { model: 8, threeQuarter: 6, half: 4, onePoint: 3, twoThin: 4, keywordSoup: 1, soupConnectives: 1, caseCopy: 0, caseCopyPlusSentence: 1, blank: 0, proseFull: 7, proseHalf: 4, proseOnePoint: 3 }[shape]
  })),
  ...Object.entries(TWELVE).map(([shape, answer]) => ({
    id: 'P2_SET_3001:1(b)/' + shape, mark: 12, shape, answer,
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
