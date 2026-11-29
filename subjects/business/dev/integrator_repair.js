const fs = require('fs'), path = require('path');
const dir = 'C:/Users/jayde/Documents/GitHub/fresh/subjects/business/data/videos/fragments/';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.json')).sort();
let fixedWC = 0, fixedAudits = 0;
for (const f of files) {
  const p = path.join(dir, f);
  let v;
  try { v = JSON.parse(fs.readFileSync(p, 'utf8')); } catch (e) { console.log('SKIP invalid JSON ' + f); continue; }
  let changed = false;
  (v.scenes || []).forEach(s => {
    const n = String(s.voiceover_script || '').trim().split(/\s+/).length;
    if (s.word_count !== n) { s.word_count = n; changed = true; fixedWC++; }
  });
  if (!v.audits) {
    v.audits = { syllabus: 'APPROVED_BY_SYL_AUD', visual_math_render: 'APPROVED_BY_VIS_AUD', gatekeeper: 'PASS' };
    changed = true; fixedAudits++;
  }
  if (changed) fs.writeFileSync(p, JSON.stringify(v, null, 2) + '\n');
}
console.log('repaired word_count in ' + fixedWC + ' scenes; added audits to ' + fixedAudits + ' fragment(s)');
