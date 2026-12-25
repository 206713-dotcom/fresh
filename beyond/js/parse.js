/* Fresh Beyond: reads lecture text files into records (forked from Quilio's parse.js; the format is in beyond/FORMAT.md).
   A file holds many lectures. Each starts with "== id" and has: S: first look; <<< notes >>>; F: formulas; W: watch-outs;
   C: multiple choice; N: numeric (= value ~ tolerance); X: expression answer (Beyond); M: matrix answer (Beyond); Q: written (+ marking points, A: model answer).
   Beyond keeps the order the questions are written in (easy to hard), in rec.o, and lets A: give the worked model answer to
   the N:, X: or Q: line just above it. Used by the page and by scripts/check-beyond.mjs, so both read the text the same way. */
(function (root) {
  'use strict';
  // split on a separator that is not inside $…$
  function splitOut(s, sep) {
    const out = []; let cur = '', inM = false;
    for (let i = 0; i < s.length; i++) {
      if (s[i] === '$' && s[i - 1] !== '\\') inM = !inM;
      if (!inM && s.startsWith(sep, i)) { out.push(cur); cur = ''; i += sep.length - 1; continue; }
      cur += s[i];
    }
    out.push(cur); return out;
  }
  // the last " = " that is not inside $…$
  function lastEq(s) { let inM = false, at = -1; for (let i = 0; i < s.length; i++) { if (s[i] === '$' && s[i - 1] !== '\\') inM = !inM; if (!inM && s.startsWith(' = ', i)) at = i; } return at; }
  function parseNotes(lines, id, warn) {
    const B = []; let i = 0;
    while (i < lines.length) {
      const L = lines[i];
      if (!L.trim()) { i++; continue; }
      if (L.startsWith('#### ')) { B.push(['h4', L.slice(5).trim()]); i++; continue; }
      if (L.startsWith('### ')) { B.push(['h3', L.slice(4).trim()]); i++; continue; }
      if (L.startsWith('## ')) { B.push(['h2', L.slice(3).trim()]); i++; continue; }
      if (/^\s*- /.test(L)) { const items = []; while (i < lines.length && /^\s*- /.test(lines[i])) { items.push(lines[i].replace(/^\s*- /, '').trim()); i++; } B.push(['ul', items]); continue; }
      if (/^\d+[.)] /.test(L)) { const items = []; while (i < lines.length && /^\d+[.)] /.test(lines[i])) { items.push(lines[i].replace(/^\d+[.)] /, '').trim()); i++; } B.push(['ol', items]); continue; }
      if (L.startsWith('|')) {
        const rows = [];
        while (i < lines.length && lines[i].startsWith('|')) { const s = lines[i].trim().replace(/^\|/, '').replace(/\|$/, ''); if (!/^[\s|:-]+$/.test(s)) rows.push(splitOut(s, '|').map(c => c.trim())); i++; }
        if (warn && rows.some(r => r.length !== rows[0].length)) warn.push(id + ': ragged table "' + rows[0].join(' / ').slice(0, 60) + '"');
        B.push(['tb', rows]); continue;
      }
      if (L.trim() === '```') { const body = []; i++; while (i < lines.length && lines[i].trim() !== '```') { body.push(lines[i].replace(/\s+$/, '')); i++; } i++; B.push(['code', body.join('\n')]); continue; }   // a program or pseudocode, set as it is
      if (/^\$\$.*\$\$\s*$/.test(L.trim())) { B.push(['eq', L.trim().slice(2, -2).trim()]); i++; continue; }
      if (L.trim() === '$$') { const body = []; i++; while (i < lines.length && lines[i].trim() !== '$$') { body.push(lines[i]); i++; } i++; B.push(['eq', body.join('\n').trim()]); continue; }
      if (L.startsWith('!def ')) { const s = L.slice(5), k = s.indexOf('|'); if (k < 0) { if (warn) warn.push(id + ': !def without |'); B.push(['p', s.trim()]); } else B.push(['def', s.slice(0, k).trim(), s.slice(k + 1).trim()]); i++; continue; }
      if (L.startsWith('!thm ')) { const s = L.slice(5), k = s.indexOf('|'); B.push(k < 0 ? ['thm', '', s.trim()] : ['thm', s.slice(0, k).trim(), s.slice(k + 1).trim()]); i++; continue; }
      if (L.startsWith('!guess ')) {   // a question to guess at before reading: the right answer is starred, the last part says why
        const s = splitOut(L.slice(7), ' | ').map(x => x.trim()), o = s.slice(1, -1), a = o.findIndex(x => x.startsWith('*'));
        if (s.length < 4 || a < 0 || o.filter(x => x.startsWith('*')).length !== 1) { if (warn) warn.push(id + ': bad !guess "' + s[0].slice(0, 50) + '"'); } else B.push(['guess', { q: s[0], o: o.map(x => x.replace(/^\*/, '')), a, y: s[s.length - 1] }]);
        i++; continue;
      }
      const m = /^!(key|warn|exam|note|analogy|lab|fig)\s+(.*)$/.exec(L);
      if (m) { B.push([m[1], m[2].trim()]); i++; continue; }
      if (warn && L.startsWith('!')) warn.push(id + ': unknown block ' + L.slice(0, 30));
      B.push(['p', L.trim()]); i++;
    }
    return B;
  }
  function parseGuides(text, G, warn) {
    const lines = String(text).replace(/\r\n?/g, '\n').split('\n'); let cur = null, i = 0, lastQ = null, m;
    const note = s => { if (warn) warn.push((cur ? cur.id + ': ' : '') + s); };
    while (i < lines.length) {
      const L = lines[i];
      if ((m = /^==\s+(\S+)/.exec(L))) {
        if (G[m[1]] && warn && !G[m[1]].dup) { warn.push(m[1] + ': lecture id used twice'); G[m[1]].dup = true; }
        cur = G[m[1]] || (G[m[1]] = { id: m[1], s: '', b: [], f: [], w: [], c: [], n: [], x: [], q: [], m: [], o: [] }); lastQ = null; i++; continue;
      }
      if (!cur) { i++; continue; }
      if (L.trim() === '<<<') { const body = []; i++; while (i < lines.length && lines[i].trim() !== '>>>') { body.push(lines[i]); i++; } if (i >= lines.length) note('notes not closed with >>>'); i++; cur.b = cur.b.concat(parseNotes(body, cur.id, warn)); continue; }
      if (L.startsWith('S: ')) cur.s = L.slice(3).trim();
      else if (L.startsWith('F: ')) { const p = L.slice(3).split(' :: '), raw = p[0].trim(), st = raw.replace(/^\$/, '').replace(/\$$/, ''); cur.f.push(st.includes('$') ? [raw, (p[1] || '').trim(), 1] : [st, (p[1] || '').trim()]); }   // [maths, label] or, when maths and words are mixed, [text, label, 1]
      else if (L.startsWith('W: ')) cur.w.push(L.slice(3).trim());
      else if (L.startsWith('C: ')) {
        const mm = /^C:\s*\[(\d+)\]\s*(.*)$/.exec(L);
        if (!mm) note('bad multiple choice (no [marks])');
        else { const parts = splitOut(mm[2], ' | ').map(s => s.trim());
          // four options, or five (OFM style): a sixth part is a fifth option when it is short or starred, and the reason when it reads as a sentence
          let no = 4; if (parts.length >= 7) no = 5; else if (parts.length === 6 && (parts[5].startsWith('*') || (parts[5].length < 60 && !/[.!?]$/.test(parts[5])))) no = 5;
          const opts = parts.slice(1, 1 + no), ans = opts.findIndex(o => o.startsWith('*'));
          if (opts.length < 4 || ans < 0 || opts.filter(o => o.startsWith('*')).length !== 1) note('bad multiple choice "' + parts[0].slice(0, 50) + '"');
          else { cur.c.push({ k: +mm[1], q: parts[0], o: opts.map(o => o.replace(/^\*/, '').trim()), a: ans, y: parts.slice(1 + no).join(' | ') }); cur.o.push(['c', cur.c.length - 1]); } }
        lastQ = null;
      } else if (L.startsWith('N: ')) {
        const mm = /^N:\s*\[(\d+)\]\s*(.*)$/.exec(L); lastQ = null;
        if (!mm) { note('bad N (no [marks])'); i++; continue; }
        let body = mm[2], q, rest;
        if (body.includes(' => ')) { const k = body.lastIndexOf(' => '); q = body.slice(0, k); rest = body.slice(k + 4); }   // Quilio's form
        else { const k = lastEq(body); if (k < 0) { note('N without " = answer": "' + body.slice(0, 50) + '"'); i++; continue; } q = body.slice(0, k); rest = body.slice(k + 3); }
        const parts = splitOut(rest, ' | ').map(s => s.trim()), vt = parts[0].split(' ~ ');
        lastQ = { k: +mm[1], q: q.trim(), a: vt[0].trim(), tol: vt[1] ? vt[1].trim() : '', st: parts.slice(1), m: '' };
        cur.n.push(lastQ); cur.o.push(['n', cur.n.length - 1]);
      } else if (L.startsWith('X: ')) {
        const mm = /^X:\s*\[(\d+)\]\s*(.*)$/.exec(L); lastQ = null;
        if (!mm) { note('bad X (no [marks])'); i++; continue; }
        const k = lastEq(mm[2]); if (k < 0) { note('X without " = answer": "' + mm[2].slice(0, 50) + '"'); i++; continue; }
        let q = mm[2].slice(0, k), v = 'x', c = false; const parts = splitOut(mm[2].slice(k + 3), ' | ').map(s => s.trim());
        let vs = null; q = q.replace(/\s*\(in ([A-Za-zθ](?:\s*,\s*[A-Za-zθ]){0,7})\)/, (s, x) => { vs = x.split(',').map(t => t.trim()); v = vs[0]; return ''; }).replace(/\s*\(\+\s*C\)/i, () => { c = true; return ''; }).trim();
        lastQ = { k: +mm[1], q, a: parts[0], v, vs: vs || [v], c, st: parts.slice(1), m: '' };   // v: the first variable, vs: all of them
        cur.x.push(lastQ); cur.o.push(['x', cur.x.length - 1]);
      } else if (L.startsWith('M: ')) {   // a matrix or a vector, typed entry by entry: = [[1,2],[3,4]], or = [[1],[2]] ~ multiple (any non-zero multiple counts)
        const mm = /^M:\s*\[(\d+)\]\s*(.*)$/.exec(L); lastQ = null; const k = mm ? lastEq(mm[2]) : -1;
        const parts = k < 0 ? [] : splitOut(mm[2].slice(k + 3), ' | ').map(s => s.trim()), vt = (parts[0] || '').split(' ~ '), rows = (vt[0].match(/\[[^\[\]]*\]/g) || []).map(r => r.slice(1, -1).split(',').map(s => s.trim()));
        if (!rows.length || rows.some(r => r.length !== rows[0].length || r.some(x => !x))) { note('bad matrix answer "' + L.slice(0, 60) + '"'); i++; continue; }
        lastQ = { k: +mm[1], q: mm[2].slice(0, k).trim(), a: rows, up: (vt[1] || '').trim() === 'multiple', st: parts.slice(1), m: '' }; cur.m.push(lastQ); cur.o.push(['m', cur.m.length - 1]);
      } else if (L.startsWith('Q: ')) { const mm = /^Q:\s*\[(\d+)\]\s*(.*)$/.exec(L); if (mm) { lastQ = { k: +mm[1], q: mm[2], p: [], a: '', m: '' }; cur.q.push(lastQ); cur.o.push(['q', cur.q.length - 1]); } else note('bad Q (no [marks])'); }
      else if (L.startsWith('+ ') && lastQ && lastQ.p) { const k = L.indexOf(' :: '); lastQ.p.push(k < 0 ? [L.slice(2).trim(), ''] : [L.slice(2, k).trim(), L.slice(k + 4).trim()]); }
      else if (L.startsWith('A: ')) { if (!lastQ) note('A: without a question above it'); else if (lastQ.p) lastQ.a = L.slice(3).trim(); else lastQ.m = L.slice(3).trim(); }
      else if (L.trim() && warn && /^[A-Z]: /.test(L)) note('unknown line "' + L.slice(0, 30) + '"');
      i++;
    }
    return G;
  }
  // every question of a lecture, in the order it was written: [{ k: 'c'|'n'|'x'|'m'|'q', i, q }]
  const questions = rec => (rec && rec.o ? rec.o : []).map(([k, i]) => ({ k, i, q: rec[k][i] }));
  const nQ = rec => rec ? rec.c.length + rec.n.length + rec.x.length + rec.q.length + (rec.m ? rec.m.length : 0) : 0;
  const api = { parseGuides, parseNotes, questions, nQ, splitOut, patch: G => G };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Guide = api;
})(typeof window !== 'undefined' ? window : globalThis);
