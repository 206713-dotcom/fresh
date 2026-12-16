/* Physics Bites: checks the video explanations in data/ex/<id>.js against the lessons in data/l/<id>.js.
   node tools/explain/check.js [id ...]     (no ids: every lesson; PB_OUT=<dir> reads the lessons built there) */
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..', '..');
global.window = {};
const LD = path.join(process.env.PB_OUT || path.join(ROOT, 'data'), 'l');
const ids = process.argv.slice(2).length ? process.argv.slice(2) : fs.readdirSync(LD).map((f) => f.replace(/\.js$/, ''));
const errs = [], missing = [];
const E = (id, m) => errs.push(id + ': ' + m);
const plain = (s) => String(s).replace(/<[^>]+>/g, '');
const tags = (id, at, s) => {
  if (s.includes('${')) E(id, at + ' contains ${');
  for (const t of ['b', 'i', 'sub', 'sup', 'span']) { const o = (s.match(new RegExp('<' + t + '[ >]', 'g')) || []).length, c = (s.match(new RegExp('</' + t + '>', 'g')) || []).length; if (o !== c) E(id, `${at}: unbalanced <${t}>`); }
};
for (const id of ids) {
  const lf = path.join(LD, id + '.js'), xf = path.join(ROOT, 'data', 'ex', id + '.js');
  if (!fs.existsSync(lf)) { E(id, 'no lesson'); continue; }
  if (!fs.existsSync(xf)) { missing.push(id); continue; }
  eval(fs.readFileSync(lf, 'utf8'));
  try { eval(fs.readFileSync(xf, 'utf8')); } catch (e) { E(id, 'does not load: ' + e.message); continue; }
  const L = window.PB_L[id], X = (window.PB_EX || {})[id];
  if (!X || !Array.isArray(X.sec)) { E(id, `sets no PB_EX['${id}'].sec`); continue; }
  // sections added for the syllabus (add) carry their own ex and leg (tools/syllabus); data/ex covers the others, in order
  const nOwn = L.sec.filter((s) => !s.add).length; let k = 0;
  if (X.sec.length !== nOwn) E(id, `${X.sec.length} entries for ${nOwn} sections`);
  L.sec.forEach((s, i) => {
    const x = s.add ? s : X.sec[k++] || {}, at = `sec[${i}] "${plain(s.h)}"`;
    if (!Array.isArray(x.ex) || x.ex.length < 2 || x.ex.length > 4) E(id, at + ': ex needs 2 to 4 sentences');
    (x.ex || []).forEach((t, j) => {
      if (typeof t !== 'string' || !/[.!?]["”’)]?$/.test(plain(t).trim())) E(id, `${at}.ex[${j}] must be a sentence ending in a full stop`);
      else { tags(id, `${at}.ex[${j}]`, t); if (/\b(e\.g|i\.e|etc)\b\.?/.test(t)) E(id, `${at}.ex[${j}]: write out e.g./i.e./etc.`); if (plain(t).length > 330) E(id, `${at}.ex[${j}] is too long to read on screen (keep under 330 characters)`); }
    });
    if (s.eq) {
      if (!Array.isArray(x.leg) || !x.leg.length || x.leg.length > 7) E(id, at + ': has a formula, so leg needs 1 to 7 symbols');
      (x.leg || []).forEach((g, j) => {
        if (!g || typeof g.s !== 'string' || !g.s || typeof g.m !== 'string' || !g.m || typeof g.u !== 'string' || typeof g.us !== 'string') E(id, `${at}.leg[${j}] needs s, m, u and us (u and us may be '')`);
        else { tags(id, `${at}.leg[${j}]`, g.s + g.m); if (!!g.u !== !!g.us) E(id, `${at}.leg[${j}]: give both u and us, or neither`); if (/^(is|are)\b/i.test(g.m)) E(id, `${at}.leg[${j}].m should not start with "is"`); }
      });
    } else if (x.leg && x.leg.length) E(id, at + ': no formula in this section, so no leg');
  });
}
if (missing.length) console.log('Not written yet (' + missing.length + '): ' + missing.join(' '));
console.log(errs.length ? 'ERRORS (' + errs.length + '):\n  ' + errs.join('\n  ') : 'All checks passed.');
process.exitCode = errs.length ? 1 : 0;
