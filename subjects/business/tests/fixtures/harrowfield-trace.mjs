// Trace one real answer through the Business instant examiner: node subjects/business/tests/fixtures/harrowfield-trace.mjs
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
const markerPath = new URL('../../js/views/ai-marker.js', import.meta.url);
const p1 = JSON.parse(readFileSync(new URL('../../data/paper1.json', import.meta.url), 'utf8'));
const sc = p1.find(s => s.scenario_id === 'P1_U5_SET_02');
const qs = typeof sc.questions === 'string' ? JSON.parse(sc.questions) : sc.questions;
const q = qs.find(x => x.mark_value === 8);
const EC = { esc: v => String(v == null ? '' : v), register: () => {}, store: { get: () => false, set: () => {}, del: () => {} }, aiCacheKey: () => 'k' };
const sandbox = { window: { location: { protocol: 'https:' }, EC }, document: { getElementById: () => null, createElement: () => ({ style: {}, setAttribute() {} }), head: { appendChild() {} }, body: { appendChild() {}, removeChild() {} } },
  navigator: { userAgent: 'test' }, localStorage: { setItem() {}, getItem: () => null }, Uint8Array, caches: undefined, AbortSignal: { timeout: () => undefined },
  fetch: () => Promise.resolve({ ok: true, text: () => Promise.resolve('') }), console, setTimeout, clearTimeout, setInterval, clearInterval, Date, Promise, JSON, Object, Math, RegExp, String, Number, Array, Function: function () { return () => Promise.resolve({}); } };
runInNewContext(readFileSync(markerPath, 'utf8'), sandbox, { filename: 'ai-marker.js' });
EC.ai.setMode('instant');
const info = { mark_value: 8, marks: 8, question_text: q.question_text, questionType: 'paper1_8m', paper: 1, model_answer: q.model_answer, mark_scheme: q.mark_scheme, qwen_marking_keys: q.qwen_marking_keys || {}, validAppWords: (q.qwen_marking_keys || {}).valid_app_words || [], caseMainStem: sc.scenario_stem };
export const ANSWER = `Issuing ordinary shares provides permanent capital that does not need to be repaid, and dividends are not compulsory. Since Harrowfield Bakery only has $70,000 in cash and $300,000 in current liabilities, avoiding compulsory repayments would reduce cash flow pressure. However, as a private limited company, it cannot sell shares to the general public, so raising $600,000 from existing shareholders may be difficult.

A 10-year bank loan would prevent dilution of shareholders' ownership and allow the cost of the automated ovens to be spread over several years. However, at 6% interest, the initial annual interest expense would be $36,000, reducing profits. Additionally, existing non-current liabilities would increase from $500,000 to $1.1 million, increasing gearing and the risk of insolvency.

I recommend issuing ordinary shares rather than taking out the bank loan. With annual operating overheads of $600,000 and limited cash reserves, compulsory loan repayments could create serious liquidity problems, particularly if the automated ovens take longer than expected to generate cost savings. Unlike a bank loan, ordinary shares provide greater financial flexibility because dividends can be withheld when profits are low. Therefore, equity finance is more suitable, provided existing shareholders can raise the required $600,000.`;
const answer = process.argv[2] === 'model' ? q.model_answer.replace(/\[(?:k|app|an|eval)\]/g, '') : ANSWER;
const r = EC.autoMark(answer, info);
console.log("SCORE", r.totalScore + "/" + r.maxMarks, "level", r.level, JSON.stringify(r.aoBreakdown));
