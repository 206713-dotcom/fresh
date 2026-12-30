#!/usr/bin/env node
/* Checks the Paper 2 cases (the 300 hand-written chunks 56..61, or the whole bank).
   node tools/check-paper2.mjs                       checks all six written chunks (must be 50 each, 300 in all)
   node tools/check-paper2.mjs --all                 checks every chunk in the bank (3,300 cases)
   node tools/check-paper2.mjs --old                 checks the 3,000 rebuilt old cases (chunks 1..55)
   node tools/check-paper2.mjs --file <path>         checks one file (50 cases unless --partial)
   node tools/check-paper2.mjs --file <path> --partial  checks one file while it is being written
   Exports checkPaper2(cases, opts) for the test suite. */
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join, basename } from 'node:path';

const DATA = fileURLToPath(new URL('../data/', import.meta.url));
export const SECTIONS = ['1', '2', '3', '4', '5', '6'];
export const Q_NUMBERS = ['1(a)', '1(b)', '2(a)', '2(b)', '3(a)', '3(b)', '4(a)', '4(b)'];
export const Q_MARKS = [8, 12, 8, 12, 8, 12, 8, 12];
const BANNED_ANSWER = [/described in the case/i, /in the case \[/i, /Official Cambridge Mark Scheme Exemplar/i, /\[(?:app|an|k)\]/i];
const TRADE_Q = /\b(exchange rate|exchange rates|currency|currencies|international trade|overseas trade|export\w*|import\w*|foreign trade|globali[sz]ation|tariff\w*|quota\w*|trade barrier\w*)\b/i;
const TRADE_CASE = /\b(export\w*|import\w*|overseas|foreign|trade)\b/i;

const STOP = new Set('the a an of to in on for and or is are was were be been being that this these those with from by at as it its their there they them then than into over under about after before between within without which who whom whose what when where why how not no can could may might must should would will shall do does did done have has had having also more most less least very much many some any each every other another such only just even still well good bad business businesses company firm case study paper marks mark answer question'.split(' '));

export function caseText(c) {
  const i = (c && c.case_study_insert) || {};
  const parts = [i.main_stem, i.appendix_1_marketing_ops, i.appendix_3_external_environment];
  const t = i.appendix_2_financial_data;
  if (t) {
    parts.push(t.title);
    if (Array.isArray(t.headers)) parts.push(t.headers.join(' '));
    if (Array.isArray(t.rows)) for (const r of t.rows) if (Array.isArray(r)) parts.push(r.join(' '));
  }
  return parts.filter(Boolean).join('\n');
}

export function numbersIn(text) {
  const out = [];
  const re = /([£$€])?\s?(\d[\d,]*(?:\.\d+)?)(?:\s?(million|billion|thousand|bn|m|k)\b)?\s?(%)?/gi;
  const SIZE = { million: 1e6, m: 1e6, thousand: 1e3, k: 1e3, billion: 1e9, bn: 1e9 };
  for (const m of String(text || '').matchAll(re)) {
    let v = parseFloat(m[2].replace(/,/g, ''));
    if (!isFinite(v)) continue;
    if (m[3]) v *= SIZE[m[3].toLowerCase()] || 1;
    out.push({ raw: m[0].trim(), v, money: !!m[1], pct: !!m[4] });
  }
  return out;
}
const near = (a, b, by = 0.015) => Math.abs(a - b) <= Math.max(Math.abs(b) * by, 0.011);

export function businessNames(c) {
  const names = new Set();
  if (c.business_name) names.add(String(c.business_name).trim());
  const m = /^([A-Z][A-Za-z0-9&'’.-]*(?:\s+[A-Z][A-Za-z0-9&'’.-]*){0,4})(?:\s*\(([A-Z][A-Z0-9]{1,5})\))?/.exec(String((c.case_study_insert || {}).main_stem || '').trim());
  if (m) {
    names.add(m[1].trim());
    if (m[2]) names.add(m[2].trim());
  }
  if (c.business_abbreviation) names.add(String(c.business_abbreviation).trim());
  return [...names].filter(Boolean).sort((a, b) => b.length - a.length);
}

export function normaliseStem(text, names) {
  let s = String(text || '').toLowerCase();
  for (const n of names) {
    if (!n) continue;
    const esc = n.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    s = s.replace(new RegExp('\\b' + esc + '\\b', 'g'), ' thebusiness ');
  }
  s = s.replace(/[’']s\b/g, '').replace(/[^a-z0-9]+/g, ' ').replace(/\s+/g, ' ').trim();
  return s;
}

function hasArithmetic(s) {
  return /[=]/.test(s) && /\d/.test(s) && /[+\-×x*/÷−]/.test(s) && /\d\s*[+\-×x*/÷−]\s*£?\d/.test(s.replace(/£/g, ''));
}

function hasSentence(s) {
  const plain = String(s || '');
  const words = plain.split(/\s+/).filter(w => /[A-Za-z]{2,}/.test(w));
  if (words.length < 6) return false;
  return /[A-Za-z]{4,}\s+[A-Za-z]{2,}\s+[A-Za-z]{2,}/.test(plain);
}

function buildDerived(c) {
  const text = caseText(c);
  const base = numbersIn(text).flatMap(n => n.pct ? [n.v, n.v / 100, 1 - n.v / 100, 1 + n.v / 100, 100 - n.v] : [n.v]).filter(v => isFinite(v) && v !== 0);
  const uniq = [...new Set(base)];
  const one = [];
  for (const x of uniq) for (const y of uniq) one.push(x + y, Math.abs(x - y), x * y, x / y);
  const uniqSorted = [...new Set(uniq)].filter(v => isFinite(v)).sort((a, b) => a - b);
  const oneSorted = [...new Set(one)].filter(v => isFinite(v) && Math.abs(v) < 1e12).sort((a, b) => a - b);
  return { uniq, uniqSorted, oneSorted };
}
function sortedNear(sorted, target, tol) {
  let lo = 0, hi = sorted.length - 1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    const val = sorted[mid];
    if (Math.abs(val - target) <= tol) return true;
    if (val < target) lo = mid + 1; else hi = mid - 1;
  }
  return false;
}
function sortedInRange(sorted, center, width, cb) {
  let lo = 0, hi = sorted.length;
  const min = center - width, max = center + width;
  while (lo < hi) { const mid = (lo + hi) >> 1; if (sorted[mid] < min) lo = mid + 1; else hi = mid; }
  for (let i = lo; i < sorted.length && sorted[i] <= max; i++) { if (cb(sorted[i])) return true; }
  return false;
}
function twoStepOk(oneSorted, uniqSorted, v) {
  const tol = Math.max(Math.abs(v) * 0.012, 0.011);
  for (const b of uniqSorted) {
    if (sortedInRange(oneSorted, v - b, tol, k => near(k + b, v, 0.012))) return true;
    if (sortedInRange(oneSorted, b + v, tol, k => near(Math.abs(k - b), v, 0.012))) return true;
    if (sortedInRange(oneSorted, b - v, tol, k => near(Math.abs(k - b), v, 0.012))) return true;
    if (b !== 0 && sortedInRange(oneSorted, v / b, tol / Math.abs(b), k => near(k * b, v, 0.012))) return true;
    if (b !== 0 && sortedInRange(oneSorted, v * b, tol * Math.abs(b), k => near(k / b, v, 0.012))) return true;
    if (b !== 0 && v !== 0) {
      const w = tol * Math.abs(b) / (Math.abs(v) * Math.abs(v)) + 0.0001;
      if (sortedInRange(oneSorted, b / v, w, k => { const d = b / k; return isFinite(d) && near(d, v, 0.012); })) return true;
    }
  }
  return false;
}
function checkArithmeticInAnswer(c, q, errs, derived) {
  const a = q.model_answer || '';
  // verify simple binary equations a op b = c
  const re = /(?:£|\$|€)?(\d[\d,]*(?:\.\d+)?)\s*(?:\s?(million|billion|thousand|m|k|bn)\b)?\s*([+\-×x*/÷−])\s*(?:£|\$|€)?(\d[\d,]*(?:\.\d+)?)\s*(?:\s?(million|billion|thousand|m|k|bn)\b)?\s*(?:=|equals|gives|leaves)\s*(?:about |around |roughly |approximately )?(?:£|\$|€)?(\d[\d,]*(?:\.\d+)?)/gi;
  const SIZE = { million: 1e6, m: 1e6, thousand: 1e3, k: 1e3, billion: 1e9, bn: 1e9 };
  const val = (n, s) => parseFloat(String(n).replace(/,/g, '')) * (SIZE[String(s || '').toLowerCase()] || 1);
  for (const m of a.matchAll(re)) {
    const x = val(m[1], m[2]), y = val(m[4], m[5]), r = val(m[6], null);
    const op = m[3];
    const got = /-|−/.test(op) ? x - y : /\+/.test(op) ? x + y : /[×x*]/.test(op) ? x * y : x / y;
    if (!near(got, r, 0.02) && !near(got * 100, r, 0.02) && !near(got / 100, r, 0.02)) {
      errs.push(`${c.scenario_id} ${q.number}: arithmetic does not reconcile: ${m[0]}`);
    }
  }
  // every figure in the answer should be in the case, or reachable from its figures
  const d = derived || buildDerived(c);
  for (const n of numbersIn(a)) {
    if (n.v <= 12 && !n.money) continue;
    const vs = n.pct ? [n.v, n.v / 100] : [n.v];
    let ok = false;
    for (const v of vs) {
      const tol = Math.max(Math.abs(v) * 0.012, 0.011);
      if (sortedNear(d.uniqSorted, v, tol) || sortedNear(d.oneSorted, v, tol) || twoStepOk(d.oneSorted, d.uniqSorted, v)) { ok = true; break; }
    }
    if (!ok) { errs.push(`${c.scenario_id} ${q.number}: figure not stated in or derivable from the case: ${n.raw}`); break; }
  }
}

function checkOneCase(c, errs, warns) {
  const id = c && c.scenario_id || '(no id)';
  if (!c || typeof c !== 'object') { errs.push(`${id}: not an object`); return; }
  if (!/^P2_SET_(?:\d{1,4})$/.test(String(c.scenario_id || ''))) errs.push(`${id}: scenario_id should be a P2_SET number`);
  if (!c.business_name || String(c.business_name).trim().length < 2) errs.push(`${id}: missing business_name`);
  if (!SECTIONS.includes(String(c.syllabus_section))) errs.push(`${id}: syllabus_section must be 1-6`);
  const csi = c.case_study_insert || {};
  const stem = String(csi.main_stem || '');
  if (stem.length < 220) errs.push(`${id}: main_stem is too short (${stem.length} chars)`);
  if (c.business_name && !stem.toLowerCase().includes(String(c.business_name).toLowerCase().split(/\s+/)[0].toLowerCase())) errs.push(`${id}: business name not in main_stem`);
  if (!String(csi.appendix_1_marketing_ops || '').trim()) errs.push(`${id}: appendix_1_marketing_ops missing`);
  if (!String(csi.appendix_3_external_environment || '').trim()) errs.push(`${id}: appendix_3_external_environment missing`);
  const fin = csi.appendix_2_financial_data;
  if (!fin || typeof fin !== 'object' || !Array.isArray(fin.headers) || !Array.isArray(fin.rows)) {
    errs.push(`${id}: appendix_2_financial_data must be a table with headers and rows`);
  } else {
    if (fin.headers.length < 2) errs.push(`${id}: appendix_2 table needs at least two columns`);
    if (fin.rows.length < 3) errs.push(`${id}: appendix_2 table needs at least three rows`);
    for (const r of fin.rows) {
      if (!Array.isArray(r) || r.length !== fin.headers.length) errs.push(`${id}: appendix_2 row length does not match headers`);
      else if (!r.some(x => /\d/.test(String(x)))) errs.push(`${id}: appendix_2 row has no figures`);
    }
  }
  const fullText = caseText(c);
  const nums = numbersIn(fullText);
  if (nums.length < 6) errs.push(`${id}: case needs at least six figures (found ${nums.length})`);
  if (!/[\d]/.test(fullText)) errs.push(`${id}: case has no numeric data`);
  if (!/\b(?:is|was|has|are|were|makes|sells|produces|provides|runs|operates|plans|wants|needs)\b/i.test(stem)) errs.push(`${id}: main_stem is not a situation`);

  const qs = Array.isArray(c.questions) ? c.questions : [];
  if (qs.length !== 8) errs.push(`${id}: expected 8 questions, found ${qs.length}`);
  let total = 0;
  const names = businessNames(c);
  const derived = buildDerived(c);
  qs.forEach((q, i) => {
    if (!q || typeof q !== 'object') { errs.push(`${id}: question ${i + 1} missing`); return; }
    if (q.number !== Q_NUMBERS[i]) errs.push(`${id} q${i + 1}: number should be ${Q_NUMBERS[i]} (got ${q.number})`);
    if (Number(q.mark_value) !== Q_MARKS[i]) errs.push(`${id} ${q.number}: mark_value should be ${Q_MARKS[i]} (got ${q.mark_value})`);
    total += Number(q.mark_value) || 0;
    if (!SECTIONS.includes(String(q.syllabus_section))) errs.push(`${id} ${q.number}: syllabus_section must be 1-6`);
    const qt = String(q.question_text || '').trim();
    if (qt.length < 12) errs.push(`${id} ${q.number}: question_text too short`);
    if (/\bdescribed in the case\b/i.test(qt)) errs.push(`${id} ${q.number}: question uses "described in the case"`);
    const ma = String(q.model_answer || '').trim();
    if (!ma) errs.push(`${id} ${q.number}: model_answer missing`);
    if (ma.split(/\s+/).length < (q.mark_value >= 12 ? 55 : 35)) errs.push(`${id} ${q.number}: model_answer too short (${ma.split(/\s+/).length} words)`);
    for (const re of BANNED_ANSWER) if (re.test(ma)) errs.push(`${id} ${q.number}: model_answer contains banned text ${re}`);
    if (/[{}]/.test(ma)) errs.push(`${id} ${q.number}: model_answer contains an unrendered brace token`);
    if (/\[[^\]]+\]/.test(ma)) errs.push(`${id} ${q.number}: model_answer contains a bracket token`);
    if (!hasSentence(ma)) errs.push(`${id} ${q.number}: model_answer is not written in sentences (bare list of numbers?)`);
    if (/^[\s\d.,;:%£$€()+\-*/=]+$/.test(ma)) errs.push(`${id} ${q.number}: model_answer is only numbers`);
    // case fact
    const lower = ma.toLowerCase();
    const hasName = names.some(n => lower.includes(n.toLowerCase()));
    const caseNumKeys = new Set(numbersIn(fullText).map(n => String(n.v)));
    const hasNum = numbersIn(ma).some(n => caseNumKeys.has(String(n.v)));
    const distinctive = (fullText.toLowerCase().match(/[a-z]{5,}/g) || []).filter(w => !STOP.has(w));
    const hasDistinct = [...new Set(distinctive)].some(w => lower.includes(w));
    if (!(hasName || hasNum || hasDistinct)) errs.push(`${id} ${q.number}: model_answer names no fact from its case`);
    // mark scheme allocations sum to mark
    const ms = q.mark_scheme;
    if (!ms || typeof ms !== 'object' || Array.isArray(ms) || !Object.keys(ms).length) {
      errs.push(`${id} ${q.number}: mark_scheme missing`);
    } else {
      const keys = Object.keys(ms);
      const isCalcQ = /\bcalculate\b/i.test(qt);
      const lvKeys = keys.filter(k => /^level_\d+_\d+_to_\d+$/.test(k));
      if (lvKeys.length) {
        /* Level-of-response bands: level_<n>_<lo>_to_<hi>, each with a descriptor,
           contiguous from 1 to the question's mark value. 12-mark questions use the
           three official 0264 levels (1-4, 5-8, 9-12). */
        if (lvKeys.length !== keys.length) errs.push(`${id} ${q.number}: mark_scheme mixes level bands with other allocations`);
        const bands = [];
        for (const k of lvKeys) {
          const m = /^level_(\d+)_(\d+)_to_(\d+)$/.exec(k);
          const arr = Array.isArray(ms[k]) ? ms[k] : [ms[k]];
          if (!arr.length || arr.some(x => !String(x == null ? '' : x).trim())) errs.push(`${id} ${q.number}: mark_scheme ${k} is empty`);
          bands.push({ lo: Number(m[2]), hi: Number(m[3]), k, arr });
        }
        bands.sort((a, b) => a.lo - b.lo);
        let expect = 1;
        for (const b of bands) {
          if (b.lo !== expect) errs.push(`${id} ${q.number}: level bands leave a gap or overlap at mark ${expect}`);
          expect = b.hi + 1;
        }
        if (expect - 1 !== Number(q.mark_value)) errs.push(`${id} ${q.number}: level bands cover 1-${expect - 1}, not 1-${q.mark_value}`);
        if (Number(q.mark_value) === 12 && bands.length !== 3) errs.push(`${id} ${q.number}: a 12-mark scheme needs the three official levels`);
        if (Number(q.mark_value) === 12) {
          /* Cambridge level descriptors: each level carries its knowledge,
             discussion and judgement part (three parts, not one paragraph). */
          const LV = {
            level_1_1_to_4: [
              [/limited knowledge and understanding[^.]*in context/i, 'limited knowledge in context'],
              [/limited discussion/i, 'limited discussion'],
              [/simple judgement/i, 'a simple judgement']
            ],
            level_2_5_to_8: [
              [/good knowledge and understanding[^.]*in context/i, 'good knowledge in context'],
              [/detailed discussion of at least one option/i, 'detailed discussion of at least one option'],
              [/judgement with some justification/i, 'a judgement with some justification']
            ],
            level_3_9_to_12: [
              [/excellent knowledge and understanding[^.]*in context/i, 'excellent knowledge in context'],
              [/detailed discussion of every option/i, 'detailed discussion of every option the question names'],
              [/well-justified (?:recommendation|conclusion)/i, 'a well-justified recommendation/conclusion'],
              [/reject/i, 'why the alternatives were rejected']
            ]
          };
          for (const b of bands) {
            const req = LV[b.k];
            if (!req) continue;
            if (b.arr.length < 3) errs.push(`${id} ${q.number}: ${b.k} must carry three parts (knowledge, discussion, judgement), not one paragraph`);
            const txt = b.arr.join(' ');
            for (const [re, label] of req) if (!re.test(txt)) errs.push(`${id} ${q.number}: ${b.k} must state ${label}`);
          }
        }
        if (isCalcQ && !Object.values(ms).some(v => /=/.test(Array.isArray(v) ? v.join(' ') : String(v || '')))) {
          errs.push(`${id} ${q.number}: calculate question needs the calculation working in its band descriptors`);
        }
      } else {
        let sum = 0, allocCount = 0;
        for (const [k, v] of Object.entries(ms)) {
          const m = /^([a-z][a-z0-9_]*)_max_(\d+)$/i.exec(k);
          if (!m) { errs.push(`${id} ${q.number}: mark_scheme key "${k}" is not an allocation ending _max_N`); continue; }
          const n = Number(m[2]);
          const arr = Array.isArray(v) ? v : [v];
          if (!arr.length || arr.some(x => !String(x == null ? '' : x).trim())) errs.push(`${id} ${q.number}: mark_scheme ${k} is empty`);
          sum += n; allocCount++;
        }
        if (allocCount < 2) errs.push(`${id} ${q.number}: mark_scheme needs at least two allocations`);
        if (sum !== Number(q.mark_value)) errs.push(`${id} ${q.number}: mark_scheme allocations sum to ${sum}, not ${q.mark_value}`);
        if (Number(q.mark_value) === 12) errs.push(`${id} ${q.number}: 12-mark scheme must be level-of-response bands (level_1_1_to_4, level_2_5_to_8, level_3_9_to_12)`);
        if (isCalcQ && !keys.some(k => /^working_max_\d+$/i.test(k))) errs.push(`${id} ${q.number}: calculate question needs a working_max_N allocation in the mark scheme`);
        if (Number(q.mark_value) === 8) {
          if (q.number === '3(a)' && isCalcQ) {
            /* The third-question data part is 2 + 2 + 4: two calculation parts
               (method and result) and a 4-mark state/explain part. */
            for (const k of ['working_max_2', 'answer_max_2', 'explanation_max_4']) {
              if (!(k in ms)) errs.push(`${id} ${q.number}: data question must use 2 + 2 + 4 (working_max_2, answer_max_2, explanation_max_4); missing ${k}`);
            }
            for (const k of keys) if (!['working_max_2', 'answer_max_2', 'explanation_max_4'].includes(k)) errs.push(`${id} ${q.number}: data question has unexpected allocation ${k} (must be 2 + 2 + 4)`);
          } else if (isCalcQ) {
            if (!keys.some(k => /^explanation_max_\d+$/i.test(k))) errs.push(`${id} ${q.number}: calculate part needs an explanation allocation as well as working marks`);
          } else {
            /* Cambridge 8-mark shape: identification (or points) named separately
               from the explanation, never the old knowledge/application/analysis split. */
            const twoSided = /\btwo advantages\b|\btwo disadvantages\b/i.test(qt);
            if (twoSided) {
              if (!('identification_max_4' in ms)) errs.push(`${id} ${q.number}: two-advantage/two-disadvantage 8-mark scheme needs identification_max_4`);
              if (!('explanation_max_4' in ms)) errs.push(`${id} ${q.number}: two-advantage/two-disadvantage 8-mark scheme needs explanation_max_4`);
            } else {
              if (!('points_max_2' in ms) && !('identification_max_2' in ms)) errs.push(`${id} ${q.number}: 8-mark scheme needs points_max_2 (or identification_max_2)`);
              if (!('explanation_max_6' in ms)) errs.push(`${id} ${q.number}: 8-mark scheme needs explanation_max_6`);
            }
          }
        }
        for (const k of keys.filter(k => /^explanation_max_\d+$/i.test(k))) {
          const txt = (Array.isArray(ms[k]) ? ms[k] : [ms[k]]).join(' ');
          if (!/one explanation mark per point has to be applied to the context of the case/i.test(txt)) {
            errs.push(`${id} ${q.number}: ${k} must say that one explanation mark per point has to be applied to the context of the case`);
          }
        }
      }
    }
    if (/\bcalculate\b/i.test(qt)) {
      if (!hasArithmetic(ma)) errs.push(`${id} ${q.number}: calculate question model answer has no arithmetic`);
    }
    // application words should be real case facts
    const keys = q.qwen_marking_keys;
    if (!keys || !Array.isArray(keys.valid_app_words) || !keys.valid_app_words.length) errs.push(`${id} ${q.number}: qwen_marking_keys.valid_app_words missing`);
    else if (keys.valid_app_words.some(w => !String(w).trim())) errs.push(`${id} ${q.number}: empty valid_app_words entry`);
    // exchange-rate / international trade needs trade words in case
    if (TRADE_Q.test(qt) && !TRADE_CASE.test(fullText)) errs.push(`${id} ${q.number}: trade/exchange-rate question on a case with no exporting/importing/overseas/foreign/trade`);
    // numeric reconciliation
    if (ma) checkArithmeticInAnswer(c, q, errs, derived);
  });
  if (total !== 80) errs.push(`${id}: eight marks sum to ${total}, not 80`);
  // four groups, four distinct syllabus sections, group 1 is the home section
  const groups = [[0, 1], [2, 3], [4, 5], [6, 7]].map(([a, b]) => [qs[a], qs[b]]);
  const secs = groups.map(g => g[0] && g[1] ? (String(g[0].syllabus_section) === String(g[1].syllabus_section) ? String(g[0].syllabus_section) : `mixed:${g[0].syllabus_section}/${g[1].syllabus_section}`) : 'missing');
  if (new Set(secs).size !== 4 || secs.some(s => /mixed|missing/.test(s))) errs.push(`${id}: question groups do not span four distinct syllabus sections (${secs.join(', ')})`);
  if (qs[0] && String(qs[0].syllabus_section) !== String(c.syllabus_section)) errs.push(`${id}: group 1 must be the case's home section ${c.syllabus_section} (got ${qs[0].syllabus_section})`);
}

export function checkPaper2(cases, opts = {}) {
  const errs = [], warns = [];
  if (!Array.isArray(cases)) return { errors: ['not an array'], warnings: [], counts: {} };
  const ids = new Map(), biz = new Map(), stemFreq = new Map();
  const sectionCounts = {};
  for (const c of cases) {
    if (!c) continue;
    const id = c.scenario_id;
    if (ids.has(id)) errs.push(`duplicate scenario_id ${id}`); else ids.set(id, true);
    const bn = String(c.business_name || '').trim().toLowerCase();
    if (bn) { if (biz.has(bn)) errs.push(`duplicate business_name ${c.business_name} (${id} and ${biz.get(bn)})`); else biz.set(bn, id); }
    const sec = String(c.syllabus_section || '');
    sectionCounts[sec] = (sectionCounts[sec] || 0) + 1;
    checkOneCase(c, errs, warns);
    const names = businessNames(c);
    for (const q of (c.questions || [])) {
      if (!q) continue;
      const key = normaliseStem(q.question_text, names);
      stemFreq.set(key, (stemFreq.get(key) || 0) + 1);
    }
  }
  if (!opts.partial) {
    if (opts.singleFile) {
      if (cases.length !== 50) errs.push(`expected 50 cases in this section file, found ${cases.length}`);
      if (opts.section && (sectionCounts[String(opts.section)] || 0) !== cases.length) errs.push(`every case in this file should have syllabus_section ${opts.section}`);
    } else {
      if (cases.length !== 300) errs.push(`expected 300 cases, found ${cases.length}`);
      for (const s of SECTIONS) {
        if ((sectionCounts[s] || 0) !== 50) errs.push(`section ${s} should have 50 cases, found ${sectionCounts[s] || 0}`);
      }
    }
  }
  for (const [stem, n] of stemFreq) if (n > 3) errs.push(`question stem appears ${n} times after normalising the business name: "${stem.slice(0, 120)}"`);
  // near-duplicate case openings
  const openings = new Map();
  for (const c of cases) {
    const op = String(((c.case_study_insert || {}).main_stem || '')).toLowerCase().replace(/[^a-z ]+/g, ' ').replace(/\s+/g, ' ').split(' ').slice(0, 12).join(' ');
    if (openings.has(op)) errs.push(`duplicate case opening: ${c.scenario_id} and ${openings.get(op)}`);
    openings.set(op, c.scenario_id);
  }
  return { errors: errs, warnings: warns, counts: sectionCounts, stems: stemFreq.size };
}

function main() {
  const args = process.argv.slice(2);
  const fi = args.indexOf('--file'), hasFile = fi >= 0;
  const partial = args.includes('--partial');
  const allMode = args.includes('--all');
  const oldMode = args.includes('--old');
  let files, secOf = new Map();
  const idx = JSON.parse(readFileSync(join(DATA, 'paper2-index.json'), 'utf8'));
  if (hasFile) {
    files = [args[fi + 1]];
  } else if (allMode) {
    files = (idx.sections || []).map(s => join(DATA, s.file));
  } else if (oldMode) {
    files = (idx.sections || []).filter(s => !s.handWritten).map(s => join(DATA, s.file));
  } else {
    /* The 300 written cases are served as the chunks data/paper2.sections/paper2-section-56..61.json
       (listed as handWritten in data/paper2-index.json), one chunk of 50 for each syllabus section. */
    const hand = (idx.sections || []).filter(s => s.handWritten);
    files = hand.map(s => join(DATA, s.file));
    hand.forEach((s, i) => secOf.set(basename(s.file), String(i + 1)));
  }
  if (!files.length) { console.error('No new-paper2-section-*.json files found'); process.exitCode = 1; return; }
  let all = [], missing = [];
  for (const f of files) {
    if (!existsSync(f)) { missing.push(f); continue; }
    try {
      const arr = JSON.parse(readFileSync(f, 'utf8'));
      if (!Array.isArray(arr)) { console.error(`${basename(f)}: top level is not an array`); process.exitCode = 1; continue; }
      const sm = /new-paper2-section-([1-6])\.json$/.exec(basename(f));
      const section = sm ? sm[1] : secOf.get(basename(f));
      /* With --file the file is judged on its own; without it, the six chunks are judged together below. */
      const res = checkPaper2(arr, { partial: partial || !hasFile, singleFile: hasFile, section });
      console.log(`${basename(f)}: ${arr.length} cases, sections ${JSON.stringify(res.counts)}, ${res.errors.length} errors`);
      for (const e of res.errors.slice(0, 80)) console.log('  ERROR', e);
      if (res.errors.length > 80) console.log(`  ... ${res.errors.length - 80} more`);
      all = all.concat(arr);
    } catch (e) {
      console.error(`${basename(f)}: ${e.message}`);
      process.exitCode = 1;
    }
  }
  if (missing.length) { console.error('Missing:', missing.join(', ')); process.exitCode = 1; }
  if (!hasFile && (allMode || oldMode) && !missing.length) {
    const res = checkPaper2(all, { partial: true });
    console.log(`\nALL: ${all.length} cases, ${res.errors.length} errors`);
    for (const e of res.errors.slice(0, 80)) console.log('  ERROR', e);
    if (res.errors.length > 80) console.log(`  ... ${res.errors.length - 80} more`);
    if (res.errors.length) process.exitCode = 1;
  } else if (!hasFile && !partial && !missing.length) {
    const res = checkPaper2(all, { partial: false });
    console.log(`\nALL: ${all.length} cases, ${res.errors.length} errors`);
    for (const e of res.errors.slice(0, 80)) console.log('  ERROR', e);
    if (res.errors.length > 80) console.log(`  ... ${res.errors.length - 80} more`);
    if (res.errors.length) process.exitCode = 1;
  } else if (all.length && !hasFile) {
    const res = checkPaper2(all, { partial: true });
    if (res.errors.length) process.exitCode = 1;
  }
}
if (process.argv[1] && /check-paper2\.mjs$/.test(process.argv[1].replace(/\\/g, '/'))) main();
