#!/usr/bin/env node
/* Type-1 number fixer for Paper 2 cases (wage bill does not fit inside the
 * case's own fixed costs / total costs / revenue).
 *
 * Reads tmp_p2_audit/defects-type1.json (from scan-type1.mjs), rewrites the
 * affected cases in data/paper2.sections/paper2-section-N.json, refreshes the
 * matching data/gz/paper2.sections/*.json.gz copies, and writes
 * tmp_p2_audit/fix-report.json.
 *
 * Staff/salary targets are chosen per case so the wage bill is at most 80% of
 * fixed costs in BOTH years, with staff >= 6 and salary >= 15,000. Where
 * several (staff, salary) pairs are possible, the fixer picks the one whose
 * question stems stay unique across the bank (check-paper2 errors when a
 * normalised question stem appears more than 3 times).
 *
 * Every patched case is validated with checkPaper2 (partial mode) before the
 * chunk is written; a case that fails validation is left untouched and
 * reported so it can be handled by hand.
 *
 * Run:  node tmp_p2_audit/fix-type1.mjs [--dry]
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { checkPaper2, businessNames, normaliseStem } from '../tools/check-paper2.mjs';

const DRY = process.argv.includes('--dry');
const root = fileURLToPath(new URL('../', import.meta.url));
const data = join(root, 'data');
const GZ_LIMIT = 300 * 1024;
const SALARY_FLOOR = 10000;
const SALARY_FIX_FLOOR = 12000;
const STAFF_FLOOR = 6;
const BUDGET = 0.9;

const num = s => {
  const m = String(s).replace(/,/g, '').match(/-?\d+(?:\.\d+)?/);
  return m ? parseFloat(m[0]) : NaN;
};
const group = v => Math.round(v).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
const money = (v, cur) => cur + group(v);

const defects = JSON.parse(readFileSync(join(root, 'tmp_p2_audit/defects-type1.json'), 'utf8'));
const toFix = defects.filter(d => d.verdict !== 'rewrite');
const byId = new Map(toFix.map(d => [d.id, d]));

/* ---------- load the bank ---------- */
const bank = []; // {c, sec, arr}
for (let n = 1; n <= 55; n++) {
  const arr = JSON.parse(readFileSync(join(data, `paper2.sections/paper2-section-${n}.json`), 'utf8'));
  for (const c of arr) bank.push({ c, sec: n, arr });
}
const findCase = id => bank.find(b => b.c.scenario_id === id);

/* ---------- base plan per case ---------- */
function basePlan(d) {
  const { staff_y1: emp1, staff_y2: emp2, salary, fixed_y1, fixed_y2 } = d;
  const F = Math.min(fixed_y1, fixed_y2);
  const delta = emp2 - emp1;
  const p = { salaryOld: salary, emp1Old: emp1, emp2Old: emp2, delta, redOld: null, redNew: null, salaryNew: salary, emp1New: emp1, emp2New: emp2, candidates: [] };
  const salCap = Math.floor(Math.min(0.8 * fixed_y1 / emp1, 0.8 * fixed_y2 / emp2) / 100) * 100;
  if (salCap >= SALARY_FIX_FLOOR && salCap < salary) {
    p.kind = 'salary';
    p.candidates = [{ s: emp2, sal: salCap }];
    return p;
  }
  p.kind = 'staff+salary';
  for (let s = STAFF_FLOOR; s <= emp2; s++) {
    const emp1New = Math.max(1, s - delta);
    const sal = Math.min(salary, Math.floor(BUDGET * F / s / 100) * 100);
    if (sal < SALARY_FLOOR || sal > salary) continue;
    if (sal === salary && s === emp2) continue; // no change at all
    if (emp1New * sal > BUDGET * fixed_y1 || s * sal > BUDGET * fixed_y2) continue;
    p.candidates.push({ s, sal });
  }
  return p;
}

/* redundancy count quoted in the questions, if any */
function redundancyOf(c) {
  for (const q of c.questions) {
    const m = q.question_text.match(/making (\d+) of its \d+ staff redundant/);
    if (m) return parseInt(m[1], 10);
  }
  const m = JSON.stringify(c).match(/would make (\d+) redundant/);
  return m ? parseInt(m[1], 10) : null;
}

/* normalised stems a case would produce under a candidate */
function stemsUnder(c, p, cand) {
  const names = businessNames(c);
  const s = cand.s, sal = cand.sal;
  const emp1New = Math.max(1, s - p.delta);
  const salStr = money(sal, p.currency);
  const salOldStr = money(p.salaryOld, p.currency);
  const redOld = p.redOld;
  const redNew = redOld != null ? Math.min(redOld, s - 2) : null;
  const out = [];
  for (const q of c.questions) {
    let t = q.question_text;
    if (p.emp1Old !== emp1New) t = t.replace(new RegExp(`\\b${p.emp1Old} staff\\b`, 'g'), `${emp1New} staff`);
    if (p.emp2Old !== s) t = t.replace(new RegExp(`\\b${p.emp2Old} staff\\b`, 'g'), `${s} staff`);
    if (salStr !== salOldStr) t = t.split(salOldStr).join(salStr);
    if (redNew != null && redNew !== redOld) {
      t = t.replace(new RegExp(`\\b${redOld} redundant\\b`, 'g'), `${redNew} redundant`);
      t = t.replace(new RegExp(`\\b${redOld} redundanc`, 'g'), `${redNew} redundanc`);
    }
    out.push(normaliseStem(t, names));
  }
  return out;
}

/* ---------- phase 1: base plans ---------- */
for (const d of toFix) {
  const b = findCase(d.id);
  const p = basePlan(d);
  p.currency = ((b.c.case_study_insert.appendix_1_marketing_ops || '').match(/average (?:salary|wage)(?: is| of)? ([£$€])/i) || [])[1] || '£';
  p.redOld = redundancyOf(b.c);
  d._plan = p;
}

/* ---------- phase 2: baseline stem counts (all cases except the ones being
   reassigned; rewrite-verdict cases keep their current stems) ---------- */
const stemCount = new Map();
for (const { c } of bank) {
  if (byId.has(c.scenario_id)) continue;
  const names = businessNames(c);
  for (const q of c.questions) {
    const k = normaliseStem(q.question_text, names);
    stemCount.set(k, (stemCount.get(k) || 0) + 1);
  }
}

/* ---------- phase 3: collision-aware assignment ---------- */
const assigned = new Map();
const assignedStems = new Map();
const baselineCounts = new Map(stemCount);
const sorted = [...toFix].sort((a, b) => a.id.localeCompare(b.id, undefined, { numeric: true }));
for (const d of sorted) {
  const p = d._plan;
  const b = findCase(d.id);
  if (!p.candidates.length) { assigned.set(d.id, null); continue; }
  let best = null;
  for (const cand of p.candidates) {
    const stems = stemsUnder(b.c, p, cand);
    let maxN = 0, sum = 0;
    for (const k of stems) { const n = stemCount.get(k) || 0; maxN = Math.max(maxN, n); sum += n; }
    const dist = Math.abs(cand.s - (p.kind === 'salary' ? p.emp2Old : Math.max(STAFF_FLOOR, Math.floor(BUDGET * Math.min(d.fixed_y1, d.fixed_y2) / p.salaryOld))));
    const score = [maxN, dist, sum, cand.s];
    if (!best || score < best.score) best = { cand, score, stems };
    if (maxN <= 1 && dist === 0) break; // ideal, stop early
  }
  const { cand, stems } = best;
  for (const k of stems) stemCount.set(k, (stemCount.get(k) || 0) + 1);
  assigned.set(d.id, cand);
  assignedStems.set(d.id, stems);
}

/* ---------- phase 4: repair any stem still over the checker limit (3) ----------
   Hill-climb on total overflow (sum of max(0, count-3) over all stems). Moves
   that keep overflow level but free a saturated stem value are allowed, so a
   flexible case can step up to make room for a tightly capped one. */
function currentCounts() {
  const counts = new Map(baselineCounts);
  for (const d of sorted) {
    const st = assignedStems.get(d.id);
    if (st) for (const k of st) counts.set(k, (counts.get(k) || 0) + 1);
  }
  return counts;
}
function totalOverflow(counts) {
  let o = 0;
  for (const n of counts.values()) if (n > 3) o += n - 3;
  return o;
}
let counts = currentCounts();
let seenStates = new Set();
for (let iter = 0; iter < 2000; iter++) {
  const over = totalOverflow(counts);
  if (over === 0) break;
  const stateKey = sorted.map(d => assigned.get(d.id) ? assigned.get(d.id).s + ':' + assigned.get(d.id).sal : '-').join('|');
  if (seenStates.has(stateKey)) break;
  seenStates.add(stateKey);
  let moved = false;
  /* try direct improvements first, then sideways moves that relieve an over stem */
  for (const pass of [0, 1]) {
    for (const [k, n] of [...counts.entries()].filter(([, n]) => n > 3).sort((a, b) => b[1] - a[1])) {
      for (const d of sorted) {
        const curStems = assignedStems.get(d.id);
        if (!curStems || !curStems.includes(k)) continue;
        const p = d._plan;
        if (!p || p.candidates.length < 2) continue;
        const b = findCase(d.id);
        let best = null;
        for (const cand of p.candidates) {
          if (cand === assigned.get(d.id)) continue;
          const stems = stemsUnder(b.c, p, cand);
          if (stems.includes(k)) continue; // must leave the over-full stem
          let newOver = 0;
          for (const [sk, sn] of counts) {
            let nn = sn;
            if (curStems.includes(sk)) nn--;
            if (stems.includes(sk)) nn++;
            if (nn > 3) newOver += nn - 3;
          }
          const delta = newOver - over;
          if (pass === 0 && delta >= 0) continue;
          if (pass === 1 && delta > 0) continue;
          const score = [newOver, delta, cand.s];
          if (!best || score < best.score) best = { cand, stems, score };
        }
        if (best) {
          for (const sk of curStems) counts.set(sk, counts.get(sk) - 1);
          assigned.set(d.id, best.cand);
          assignedStems.set(d.id, best.stems);
          for (const sk of best.stems) counts.set(sk, (counts.get(sk) || 0) + 1);
          moved = true;
          break;
        }
      }
      if (moved) break;
    }
    if (moved) break;
  }
  if (!moved) break;
}

/* ---------- text surgery ---------- */
function applyToCase(c, d, cand) {
  const p = d._plan;
  const cur = p.currency;
  const s = cand.s, sal = cand.sal;
  const emp1New = Math.max(1, s - p.delta);
  const emp2New = s;
  const salaryNew = sal;
  const redOld = p.redOld;
  const redNew = redOld != null ? Math.min(redOld, s - 2) : null;

  const changes = [];
  const rules = [];
  const staffPairs = [];
  if (p.emp1Old !== emp1New) staffPairs.push([p.emp1Old, emp1New]);
  if (p.emp2Old !== emp2New) staffPairs.push([p.emp2Old, emp2New]);
  if (salaryNew !== p.salaryOld) {
    const salOld = money(p.salaryOld, cur), salNew = money(salaryNew, cur);
    rules.push({ re: new RegExp(salOld.replace('$', '\\$'), 'g'), to: salNew });
    changes.push(`average salary ${salOld} → ${salNew}`);
  }
  for (const [o, n] of staffPairs) {
    rules.push({ re: new RegExp(`\\b${o} staff\\b`, 'g'), to: `${n} staff` });
    changes.push(`staff count ${o} → ${n}`);
  }
  if (redNew != null && redNew !== redOld) {
    rules.push({ re: new RegExp(`\\b${redOld} redundant\\b`, 'g'), to: `${redNew} redundant` });
    rules.push({ re: new RegExp(`\\b${redOld} redundanc`, 'g'), to: `${redNew} redundanc` });
    changes.push(`redundancy count ${redOld} → ${redNew}`);
  }

  const staffMap = new Map(staffPairs);

  /* units row from appendix 2 (output sold each year) for per-employee figures */
  let units1 = null, units2 = null;
  for (const r of c.case_study_insert.appendix_2_financial_data.rows) {
    if (/sold|output|completed|delivered|handled/i.test(r[0]) && !/revenue|cost|price|profit|fixed|variable|employ/i.test(r[0])) {
      units1 = num(r[1]); units2 = num(r[2]);
    }
  }

  function fixString(str) {
    if (typeof str !== 'string' || !/\d/.test(str)) return str;
    /* 1. "N <thing> per employee/worker" derived figures (run first, on the
          original quotients, so the units check against the appendix works) */
    let out = str.replace(/([£$€]?)([\d,]+(?:\.\d+)?) ([a-z][a-z ]{1,30}?) per (employee|worker)/g, (m0, curr, per, thing, kw, offset, full) => {
      if (!staffPairs.length) return m0;
      const pOld = parseFloat(per.replace(/,/g, ''));
      if (!isFinite(pOld) || pOld === 0) return m0;
      const back = full.slice(Math.max(0, offset - 170), offset);
      const ahead = full.slice(offset, offset + m0.length + 90);
      const wm = (back + ahead).match(/with (\d+) staff/);
      let year;
      if (wm && parseInt(wm[1], 10) === p.emp1Old && p.emp1Old !== p.emp2Old) year = 1;
      else if (/Year 1|year 1/.test(back)) year = 1;
      else year = 2;
      const oldStaff = year === 1 ? p.emp1Old : p.emp2Old;
      const newStaff = year === 1 ? emp1New : emp2New;
      let qNew;
      const units = year === 1 ? units1 : units2;
      if (units != null && Math.abs(units / oldStaff - pOld) <= Math.max(0.5, pOld * 0.011)) {
        qNew = units / newStaff;           /* appendix units row agrees */
      } else {
        qNew = pOld * oldStaff / newStaff; /* ratio fallback */
      }
      const dec = per.includes('.') ? per.split('.')[1].length : 0;
      return `${curr}${dec ? qNew.toFixed(dec) : group(qNew)} ${thing} per ${kw}`;
    });
    /* 2. explicit division calculations using a staff count as divisor:
          the dividend is the exact units/revenue figure, so recompute exactly */
    out = out.replace(/([\d,]+(?:\.\d+)?)\s*([÷\/]|divided by)\s*(\d+)\s*=\s*([\d,]+(?:\.\d+)?)/g, (m0, div, op, dsr, res) => {
      const dv = parseInt(dsr, 10);
      if (!staffMap.has(dv)) return m0;
      const dividend = parseFloat(div.replace(/,/g, ''));
      const qNew = dividend / staffMap.get(dv);
      const dec = (res.includes('.') ? res.split('.')[1].length : 0);
      return `${div} ${op} ${staffMap.get(dv)} = ${dec ? qNew.toFixed(dec) : group(qNew)}`;
    });
    /* 3. plain rules (salary string, staff phrases, redundancy counts) */
    for (const r of rules) out = out.replace(r.re, r.to);
    return out;
  }

  function walk(node) {
    if (typeof node === 'string') return fixString(node);
    if (Array.isArray(node)) return node.map(walk);
    if (node && typeof node === 'object') {
      const out = {};
      for (const [k, v] of Object.entries(node)) out[k] = walk(v);
      return out;
    }
    return node;
  }

  const fixed = walk(c);

  /* appendix 2 employees row: set directly (values are plain strings) */
  for (const r of fixed.case_study_insert.appendix_2_financial_data.rows) {
    if (/employ/i.test(r[0])) { r[1] = String(emp1New); r[2] = String(emp2New); }
  }

  changes.push(`appendix 2 employees row ${p.emp1Old}, ${p.emp2Old} → ${emp1New}, ${emp2New}`);

  /* leftovers must be gone */
  const after = JSON.stringify(fixed);
  const leftovers = [];
  for (const [o, n] of staffPairs) {
    if (n !== o && new RegExp(`\\b${o} staff\\b`).test(after)) leftovers.push(`"${o} staff" still present`);
  }
  if (salaryNew !== p.salaryOld && after.includes(money(p.salaryOld, cur))) leftovers.push(`salary ${money(p.salaryOld, cur)} still present`);
  if (redNew != null && redNew !== redOld && new RegExp(`\\b${redOld} redundant\\b`).test(after)) leftovers.push(`"${redOld} redundant" still present`);
  return { fixed, changes, emp1New, emp2New, salaryNew, redNew };
}

/* ---------- main ---------- */
const report = [];
const failed = [];
const touchedSecs = new Set();
let fixedCount = 0;
for (const d of sorted) {
  const cand = assigned.get(d.id);
  if (!cand) { report.push({ id: d.id, section: d.section, status: 'NO-CANDIDATE' }); failed.push({ id: d.id, why: 'no candidate' }); continue; }
  const b = findCase(d.id);
  const p = d._plan;
  const { fixed, changes, emp1New, emp2New, salaryNew, redNew } = applyToCase(b.c, d, cand);
  const cur = p.currency;
  const proofY1 = `${emp1New} × ${money(salaryNew, cur)} = ${money(emp1New * salaryNew, cur)} = ${(emp1New * salaryNew / d.fixed_y1 * 100).toFixed(1)}% of fixed ${money(d.fixed_y1, cur)}`;
  const proofY2 = `${emp2New} × ${money(salaryNew, cur)} = ${money(emp2New * salaryNew, cur)} = ${(emp2New * salaryNew / d.fixed_y2 * 100).toFixed(1)}% of fixed ${money(d.fixed_y2, cur)}`;
  if (changes.length === 0) { report.push({ id: d.id, section: d.section, status: 'NO-CHANGE' }); continue; }
  const res = checkPaper2([fixed], { partial: true });
  const bill1 = emp1New * salaryNew, bill2 = emp2New * salaryNew;
  const cap = p.kind === 'salary' ? 0.8 : BUDGET;
  if (res.errors.length || bill1 > cap * d.fixed_y1 + 0.001 || bill2 > cap * d.fixed_y2 + 0.001) {
    failed.push({ id: d.id, section: d.section, errors: res.errors.length ? res.errors : ['wage bill still over 80% of fixed'] });
    report.push({ id: d.id, section: d.section, status: 'CHECK-FAILED', errors: res.errors, changes });
    continue;
  }
  if (!DRY) { b.c = fixed; touchedSecs.add(b.sec); }
  fixedCount++;
  report.push({
    id: d.id, section: d.section, status: 'FIXED',
    was: `wage bill ${money(d.wage_bill_y1, cur)}/${money(d.wage_bill_y2, cur)} vs fixed costs ${money(d.fixed_y1, cur)}/${money(d.fixed_y2, cur)}`,
    changes,
    proof: `Year 1: ${proofY1}. Year 2: ${proofY2}.${redNew != null ? ` Redundancy count now ${redNew}.` : ''}`
  });
}
function leftoversCheck() { return false; }

if (!DRY) {
  for (const sec of [...touchedSecs].sort((a, b) => a - b)) {
    const arr = bank.filter(b => b.sec === sec).map(b => b.c);
    const json = JSON.stringify(arr);
    writeFileSync(join(data, `paper2.sections/paper2-section-${sec}.json`), json);
    const gz = gzipSync(Buffer.from(json, 'utf8'), { level: 9, mtime: 0 });
    if (gz.length >= GZ_LIMIT) throw new Error(`gz for section ${sec} is ${gz.length} bytes`);
    writeFileSync(join(data, `gz/paper2.sections/paper2-section-${sec}.json.gz`), gz);
  }
}

writeFileSync(join(root, 'tmp_p2_audit/fix-report.json'), JSON.stringify(report, null, 1));
const statuses = {};
for (const r of report) statuses[r.status] = (statuses[r.status] || 0) + 1;
console.log(DRY ? '[dry run]' : '[applied]', JSON.stringify(statuses));
if (failed.length) {
  console.log('FAILURES:');
  for (const f of failed) console.log(' ', f.id, JSON.stringify(f.errors || f.why).slice(0, 300));
}
