#!/usr/bin/env node
/* Checks one new Paper 2 batch file while the 300 cases are being written.
     node tools/check-paper2-batch.mjs data/new-paper2-section-2b.json
   It fails on any fault in the batch's own cases, and on anything the batch repeats from the cases
   already written in the other data/new-paper2-section-*.json files: an id, a business name, a case
   opening, or a question stem (after normalising the business name out) that would appear more than
   three times across the whole bank. */
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join, basename, resolve } from 'node:path';
import { checkPaper2, businessNames, normaliseStem } from './check-paper2.mjs';

const DATA = fileURLToPath(new URL('../data/', import.meta.url));
const arg = process.argv[2];
if (!arg) { console.error('usage: node tools/check-paper2-batch.mjs <path-to-batch.json>'); process.exitCode = 1; }
else {
  const target = resolve(arg);
  const mine = JSON.parse(readFileSync(target, 'utf8'));
  if (!Array.isArray(mine)) { console.error(basename(target) + ': top level is not an array'); process.exitCode = 1; }
  else {
    const others = [];
    for (const f of readdirSync(DATA)) {
      if (!/^new-paper2-section-.*\.json$/.test(f)) continue;
      const p = join(DATA, f);
      if (resolve(p) === target) continue;
      try { const a = JSON.parse(readFileSync(p, 'utf8')); if (Array.isArray(a)) others.push(...a); } catch (e) { }
    }
    const res = checkPaper2(mine, { partial: true });
    const errs = res.errors.slice();
    const myIds = new Set(mine.map(c => c.scenario_id));
    const otherIds = new Set(others.map(c => c.scenario_id));
    const otherNames = new Map(others.map(c => [String(c.business_name || '').trim().toLowerCase(), c.scenario_id]));
    const opening = c => String(((c.case_study_insert || {}).main_stem || '')).toLowerCase().replace(/[^a-z ]+/g, ' ').replace(/\s+/g, ' ').split(' ').slice(0, 12).join(' ');
    const otherOpen = new Map(others.map(c => [opening(c), c.scenario_id]));
    const stemCount = new Map();
    for (const c of mine.concat(others)) for (const q of (c.questions || [])) {
      if (!q) continue;
      const k = normaliseStem(q.question_text, businessNames(c));
      stemCount.set(k, (stemCount.get(k) || 0) + 1);
    }
    const otherStems = new Set();
    for (const c of others) for (const q of (c.questions || [])) if (q) otherStems.add(normaliseStem(q.question_text, businessNames(c)));
    for (const c of mine) {
      const id = c.scenario_id;
      if (otherIds.has(id)) errs.push(`${id}: scenario_id already used by an earlier batch`);
      const bn = String(c.business_name || '').trim().toLowerCase();
      if (otherNames.has(bn)) errs.push(`${id}: business_name "${c.business_name}" already used by ${otherNames.get(bn)}`);
      if (otherOpen.has(opening(c))) errs.push(`${id}: case opening already used by ${otherOpen.get(opening(c))}`);
      for (const q of (c.questions || [])) {
        if (!q) continue;
        const k = normaliseStem(q.question_text, businessNames(c));
        if (otherStems.has(k)) errs.push(`${id} ${q.number}: same question stem as a case already written: "${k.slice(0, 90)}"`);
        else if ((stemCount.get(k) || 0) > 3) errs.push(`${id} ${q.number}: stem appears ${stemCount.get(k)} times across the bank: "${k.slice(0, 90)}"`);
      }
    }
    console.log(`${basename(target)}: ${mine.length} cases against ${others.length} already written, ${errs.length} errors`);
    for (const e of errs.slice(0, 80)) console.log('  ERROR', e);
    if (errs.length > 80) console.log(`  ... ${errs.length - 80} more`);
    if (errs.length) process.exitCode = 1;
  }
}
