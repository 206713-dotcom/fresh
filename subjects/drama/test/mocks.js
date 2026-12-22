/* Checks the Drama mock papers: marks add up as in the real exam, every line number exists and quoted words are on the lines given,
   model answers to short questions score full marks, and every lesson named exists. Run: node subjects/drama/test/mocks.js */
'use strict';
const fs = require('fs'), path = require('path'), root = path.join(__dirname, '..');
const M = globalThis.DramaMock = require('../js/mock.js'), KW = require('../js/kw.js'), E = require('../js/extract.js');
const X = [1, 2].map(n => E.parse(fs.readFileSync(path.join(root, `src/extract${n}.txt`), 'utf8'))), tree = fs.readFileSync(path.join(root, 'data/tree.json'), 'utf8');
const errs = [], bad = (w, m) => errs.push(`${w}: ${m}`), norm = s => s.toLowerCase().replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/…/g, '...').replace(/\s+/g, ' ');
const lines = X.map(x => { const o = []; x.blocks.forEach(b => b.lines.forEach(l => { o[l[0]] = l[1]; })); return o; });
let quotes = 0;
for (const id of ['1', '2']) {
  require(`../js/mocks/${id}.js`); const P = M.PAPERS[id], sum = s => P.qs.filter(q => q.sec === s && q.or !== 1 || q.sec === s && q.n === 8).reduce((a, q) => a + q.k, 0);
  if (sum('A') !== 30 || sum('B') !== 25 || sum('C') !== 25) bad(id, `sections are ${sum('A')}, ${sum('B')}, ${sum('C')}`);
  P.qs.forEach((Q, i) => {
    const w = `Paper ${id} Q${Q.n}`, T = lines[Q.sec === 'A' ? 0 : 1], text = [Q.q, Q.m, Q.a, ...(Q.ind || [])].filter(Boolean).join('\n');
    if (Q.n !== i + 1) bad(w, 'out of order'); if (!tree.includes(`"${Q.les}"`)) bad(w, `no lesson ${Q.les}`); if (/—/.test(JSON.stringify(Q))) bad(w, 'long dash');
    if (Q.p) { if (Q.p.length !== Q.k) bad(w, 'points and marks differ'); if (M.mark(Q, Q.a, null, KW).got !== Q.k) bad(w, 'the model does not score full marks'); if (M.mark(Q, Q.q, null, KW).got === Q.k) bad(w, 'copying the question scores full marks'); }
    else { const B = M.bandsOf(Q); if (!Q.ind || !Q.m || !Q.y) bad(w, 'needs ind, m and y'); if (B[0][1] !== Q.k || B[B.length - 1][0] !== 1 || B.some((b, j) => j && b[1] !== B[j - 1][0] - 1)) bad(w, 'bands have a gap'); if (Q.sec !== 'C' && M.counts(Q, Q.m).lines < (Q.k === 5 ? 3 : 4)) bad(w, 'the model names few lines'); }
    if (Q.sec === 'C') return;
    for (const m of text.matchAll(/\b[Ll]ines? (\d+)|\((\d+)(?:[–-](\d+))?(?:, (\d+)(?:[–-](\d+))?)*\)/g)) for (const n of m[0].match(/\d+/g)) { if (!T[n]) bad(w, `no line ${n}`); else if (Q.from && (n < Q.from || n > Q.to)) bad(w, `line ${n} is outside the lines asked`); }
    for (const m of text.matchAll(/“([^”]{4,})”[^“”().]{0,30}\((?:line )?(\d+)(?:[–-](\d+))?/g)) { quotes++; const a = +m[2], raw = norm(T.slice(a, (+m[3] || a) + 3).join(' ')), hay = raw.replace(/[[\]]/g, '') + ' | ' + raw.replace(/ ?\[[^\]]*\]/g, ''); const q = norm(m[1]).replace(/[.,?!]+$/, ''); if (!hay.includes(q)) bad(w, `“${m[1]}” is not on line ${a}`); }
  });
}
errs.forEach(e => console.log(e)); console.log(errs.length ? `${errs.length} to fix` : `Mock papers: 2 papers, 22 questions, ${quotes} quotations checked, all right.`); process.exit(errs.length ? 1 : 0);
