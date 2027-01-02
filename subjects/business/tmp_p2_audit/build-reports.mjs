#!/usr/bin/env node
/* Rebuild NUMBER-DEFECTS.md (full pre-fix audit list) and patch the summary
   line of NUMBER-FIXES-TYPE1.md from the fix run log. */
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
const rep = JSON.parse(readFileSync(join(root, 'tmp_p2_audit/fix-report.json'), 'utf8'));
const cur = JSON.parse(readFileSync(join(root, 'tmp_p2_audit/defects-type1.json'), 'utf8'));
const fixed = rep.filter(r => r.status === 'FIXED');
const fmt = v => Math.round(v).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
const total = fixed.length + cur.length;

let md = '# Paper 2 number defects — type 1 (staff count / wage bill vs the case\'s own costs)\n\n';
md += '_Re-scanned on 2027-01-02 by `tmp_p2_audit/scan-type1.mjs` (the original copy of this file was not on disk). The table lists every case found in the pre-fix bank; the verdict column says what this run did with it._\n\n';
md += '**Defect.** The case states a staff count and an average salary, so its wage bill is staff × salary. Wages are part of the business\'s own costs, but in these cases the wage bill is larger than the case\'s fixed costs — often larger than its total costs or revenue — so the case cannot add up.\n\n';
md += `**Count:** ${total} of 3,000 cases. **Verdicts:** ${fixed.length} fixed (35 salary-only, ${fixed.length - 35} staff/salary) and ${cur.length} left for a rewrite.\n\n`;
md += '**Fix rule.** Wage bill brought to at most 90% of fixed costs in both years (at least 10% left for other overheads), with at least 6 staff and an average salary of at least 10,000; salary-only fixes keep the bill at or below 80% and salary at least 12,000. `rewrite` = fixed costs are too small for any plausible staff/salary pair (wage bill is a multiple of revenue), left alone per the run rule.\n\n';
md += '| Case | Sec | Before (as found) | Verdict |\n| --- | --- | --- | --- |\n';
for (const r of fixed) md += `| ${r.id} | ${r.section} | ${r.was} | fixed |\n`;
for (const d of cur) md += `| ${d.id} | ${d.section} | wage bill ${fmt(d.wage_bill_y1)}/${fmt(d.wage_bill_y2)} vs fixed costs ${fmt(d.fixed_y1)}/${fmt(d.fixed_y2)} (bill is ${d.bill_multiple_of_fixed}× fixed, revenue ${fmt(d.revenue_y2)}) | rewrite |\n`;
writeFileSync(join(root, 'tmp_p2_audit/NUMBER-DEFECTS.md'), md);
console.log('NUMBER-DEFECTS.md rows:', total);

let fx = readFileSync(join(root, 'tmp_p2_audit/NUMBER-FIXES-TYPE1.md'), 'utf8');
fx = fx.replace(/\*\*Summary:\*\* \d+ affected/, `**Summary:** ${total} affected`);
writeFileSync(join(root, 'tmp_p2_audit/NUMBER-FIXES-TYPE1.md'), fx);
console.log(fx.match(/\*\*Summary:\*\*[^\n]*/)[0]);
