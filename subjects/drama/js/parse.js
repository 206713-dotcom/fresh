/* Fresh Drama (copied from Quilio, by way of IELTS): reads lesson text files into records.
   A file holds many lessons. Each starts with "== id" ("==+ id" adds to a lesson begun in another file) and has:
   S: first look; <<< notes >>>; T: On your feet, five minutes of doing (title | step | step … | question to ask yourself); F: key terms or formulas (pattern :: meaning); W: watch-outs; M: quick questions (question :: answer);
   C: multiple choice; N: numeric; Q: written (+ mark points :: key words, A: model answer). A 6-mark question also has
   answers at each level: "L1: a Level 1 answer || why it is Level 1", "L2: … || …" and "L3: why the model answer is Level 3".
   Inside the notes: ## and ### headings, "- " lists, | tables |, $$ … $$, "> example | comment", "!def term | meaning",
   "!key/!warn/!exam/!note/!analogy text" boxes, "{1:61}" (a line of extract 1),
   "!ans <question>" (a full answer with a marker's note beside each paragraph, "paragraph || note", ended by "!end"),
   "!fig <id>" (a diagram or simulation from js/figs/, drawn by js/fig.js).
   Used by the page and by the build check, so both read the text the same way. */
(function (root) {
  'use strict';
  function parseNotes(lines, id, warn) {
    const B = []; let i = 0;
    while (i < lines.length) {
      const L = lines[i];
      if (!L.trim()) { i++; continue; }
      if (L.startsWith('### ')) { B.push(['h3', L.slice(4).trim()]); i++; continue; }
      if (L.startsWith('## ')) { B.push(['h2', L.slice(3).trim()]); i++; continue; }
      if (L.startsWith('- ')) { const items = []; while (i < lines.length && lines[i].startsWith('- ')) { items.push(lines[i].slice(2).trim()); i++; } B.push(['ul', items]); continue; }
      if (L.startsWith('|')) {
        const rows = [];
        while (i < lines.length && lines[i].startsWith('|')) { const s = lines[i].trim().replace(/^\|/, '').replace(/\|$/, ''); rows.push(s.split('|').map(c => c.trim())); i++; }
        if (warn && rows.some(r => r.length !== rows[0].length)) warn.push(id + ': ragged table "' + rows[0].join(' / ') + '"');
        B.push(['tb', rows]); continue;
      }
      if (/^\$\$.*\$\$\s*$/.test(L)) { B.push(['eq', L.trim().slice(2, -2).trim()]); i++; continue; }
      if (L.startsWith('!mol')) { const cap = L.slice(4).trim(), body = []; i++; while (i < lines.length && lines[i].trim() !== '!end') { body.push(lines[i].replace(/\s+$/, '')); i++; } i++; B.push(['mol', cap, body.join('\n')]); continue; }
      if (L.startsWith('> ')) { const p = L.slice(2).split(' |'); B.push(['ex', p[0].trim(), (p[1] || '').trim(), (p[2] || '').trim()]); i++; continue; }   // an example: sentence | comment
      if (L.startsWith('!fig ')) { B.push(['fig', L.slice(5).trim()]); i++; continue; }
      if (L.startsWith('!ans ')) {   // a full answer, marked up: the question, then "paragraph || the marker's note" on each line, until !end
        const q = L.slice(5).trim(), ps = []; i++;
        while (i < lines.length && lines[i].trim() !== '!end') { if (lines[i].trim()) { const p = lines[i].split(' || '); if (warn && p.length !== 2) warn.push(id + ': !ans needs "paragraph || note": ' + lines[i].slice(0, 40)); ps.push([p[0].trim(), (p[1] || '').trim()]); } i++; }
        if (warn && i >= lines.length) warn.push(id + ': !ans without !end'); i++; B.push(['ans', q, ps]); continue;
      }
      if (L.startsWith('!def ')) { const s = L.slice(5), k = s.indexOf('|'); B.push(['def', s.slice(0, k).trim(), s.slice(k + 1).trim()]); i++; continue; }
      const m = /^!(key|warn|exam|note|analogy)\s+(.*)$/.exec(L);
      if (m) { B.push([m[1], m[2].trim()]); i++; continue; }
      if (warn && L.startsWith('!')) warn.push(id + ': unknown block ' + L.slice(0, 30));
      B.push(['p', L.trim()]); i++;
    }
    return B;
  }
  function parseGuides(text, G, warn) {
    const lines = String(text).replace(/\r\n?/g, '\n').split('\n'); let cur = null, i = 0, lastQ = null, m;
    while (i < lines.length) {
      const L = lines[i];
      if ((m = /^==\+?\s+(\S+)/.exec(L))) { cur = G[m[1]] || (G[m[1]] = { id: m[1], s: '', b: [], f: [], w: [], m: [], c: [], n: [], q: [] }); if (L[2] === '+' && !cur.base) cur.base = { c: cur.c.length, n: cur.n.length, q: cur.q.length }; lastQ = null; i++; continue; }
      if (!cur || L.startsWith('#')) { i++; continue; }
      if (L.trim() === '<<<') { const body = []; i++; while (i < lines.length && lines[i].trim() !== '>>>') { body.push(lines[i]); i++; } i++; cur.b = cur.b.concat(parseNotes(body, cur.id, warn)); continue; }
      if (L.startsWith('S: ')) cur.s = L.slice(3).trim();
      else if (L.startsWith('F: ')) { const p = L.slice(3).split(' :: '); cur.f.push([p[0].trim().replace(/^\$/, '').replace(/\$$/, ''), (p[1] || '').trim()]); }
      else if (L.startsWith('T: ')) { const p = L.slice(3).split(' | ').map(s => s.trim()); if (warn && p.length < 4) warn.push(cur.id + ': T needs a title, steps and a last question'); cur.t = { t: p[0], s: p.slice(1, -1), ask: p[p.length - 1] }; }   // On your feet
      else if (L.startsWith('W: ')) cur.w.push(L.slice(3).trim());
      else if (L.startsWith('M: ')) { const k = L.indexOf(' :: '); if (k < 0) { if (warn) warn.push(cur.id + ': M without ::'); } else cur.m.push([L.slice(3, k).trim(), L.slice(k + 4).trim()]); }
      else if (L.startsWith('C: ')) {
        const mm = /^C:\s*\[(\d+)\]\s*(.*)$/.exec(L);
        if (mm) { const parts = mm[2].split(' | ').map(s => s.trim()), opts = parts.slice(1, 5), ans = opts.findIndex(o => o.startsWith('*'));
          if (opts.length !== 4 || ans < 0 || opts.filter(o => o.startsWith('*')).length !== 1) { if (warn) warn.push(cur.id + ': bad multiple choice "' + parts[0].slice(0, 50) + '"'); }
          else cur.c.push({ q: parts[0], o: opts.map(o => o.replace(/^\*/, '')), a: ans, y: parts.slice(5).join(' | ') }); }
      } else if (L.startsWith('N: ')) {
        const mm = /^N:\s*\[(\d+)\]\s*(.*?)\s*=>\s*(.*)$/.exec(L);
        if (mm) { const parts = mm[3].split(' | ').map(s => s.trim()), forms = parts[0].replace(/\{[^}]*\}/g, '').trim().split(' ~ ').map(s => s.trim()).filter(Boolean); cur.n.push({ k: +mm[1], q: mm[2], a: forms, st: parts.slice(1) }); }
        else if (warn) warn.push(cur.id + ': bad N');
      } else if (L.startsWith('Q: ')) { const mm = /^Q:\s*\[(\d+)\]\s*(.*)$/.exec(L); if (mm) { lastQ = { k: +mm[1], q: mm[2], p: [], a: '' }; cur.q.push(lastQ); } }
      else if (L.startsWith('+ ') && lastQ) { const k = L.indexOf(' :: '); lastQ.p.push(k < 0 ? [L.slice(2).trim(), ''] : [L.slice(2, k).trim(), L.slice(k + 4).trim()]); }
      else if (L.startsWith('A: ') && lastQ) lastQ.a = L.slice(3).trim();
      else if ((m = /^L([12]): (.*)$/.exec(L)) && lastQ) { const p = m[2].split(' || '); if (p.length !== 2 && warn) warn.push(cur.id + ': L' + m[1] + ' needs "answer || why"'); (lastQ.lv || (lastQ.lv = []))[+m[1] - 1] = [p[0].trim(), (p[1] || '').trim()]; }
      else if (L.startsWith('L3: ') && lastQ) lastQ.l3 = L.slice(4).trim();
      i++;
    }
    return G;
  }
  function patch(G) { return G; }
  const api = { parseGuides, parseNotes, patch };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Guide = api;
})(typeof window !== 'undefined' ? window : globalThis);
