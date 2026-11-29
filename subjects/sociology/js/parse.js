/* Fresh Sociology: reads lecture text files into records.
   A file holds many lectures. Each starts with "== id" and has: S: first look; <<< notes >>>; W: watch-outs;
   M: mark-scheme wording; C: multiple choice; Q: short written answer (+ marking points, A: model answer);
   E: extended answer (+ plan points, A: model opening).
   Used by the page and by the build check, so both read the text the same way. */
(function (root) {
  'use strict';
  const CALLS = ['key', 'warn', 'exam', 'note', 'analogy', 'eg', 'think'];
  const split = s => s.split(' | ').map(x => x.trim());
  function parseNotes(lines, id, warn) {
    const B = []; let i = 0;
    while (i < lines.length) {
      const L = lines[i];
      if (!L.trim()) { i++; continue; }
      if (L.startsWith('### ')) { B.push(['h3', L.slice(4).trim()]); i++; continue; }
      if (L.startsWith('## ')) { B.push(['h2', L.slice(3).trim()]); i++; continue; }
      if (L.startsWith('- ')) { const items = []; while (i < lines.length && lines[i].startsWith('- ')) { items.push(lines[i].slice(2).trim()); i++; } B.push(['ul', items]); continue; }
      if (/^\d+\. /.test(L)) { const items = []; while (i < lines.length && /^\d+\. /.test(lines[i])) { items.push(lines[i].replace(/^\d+\. /, '').trim()); i++; } B.push(['ol', items]); continue; }
      if (L.startsWith('|')) {
        const rows = [];
        while (i < lines.length && lines[i].startsWith('|')) { const s = lines[i].trim().replace(/^\|/, '').replace(/\|$/, ''); rows.push(s.split('|').map(c => c.trim())); i++; }
        if (warn && rows.some(r => r.length !== rows[0].length)) warn.push(id + ': ragged table "' + rows[0].join(' / ') + '"');
        if (warn && rows.length < 2) warn.push(id + ': table with one row');
        B.push(['tb', rows]); continue;
      }
      if (L.startsWith('!def ')) { const s = L.slice(5), k = s.indexOf('|'); if (k < 0) { if (warn) warn.push(id + ': !def without |'); i++; continue; } B.push(['def', s.slice(0, k).trim(), s.slice(k + 1).trim()]); i++; continue; }
      if (L.startsWith('!study ')) { const p = split(L.slice(7)); if (p.length < 3) { if (warn) warn.push(id + ': !study needs name | title | findings'); i++; continue; } B.push(['study', p[0], p[1], p[2], p[3] || '']); i++; continue; }
      if (L.startsWith('!quote ')) { const p = split(L.slice(7)); B.push(['quote', p[0], p[1] || '']); i++; continue; }
      if (/^!(flow|cycle|pyramid) /.test(L)) { const kind = L.slice(1, L.indexOf(' ')), p = split(L.slice(kind.length + 2)); if (p.length < 3 && warn) warn.push(id + ': !' + kind + ' needs a title and at least two steps'); B.push([kind, p[0], p.slice(1)]); i++; continue; }
      if (L.startsWith('!scale ')) {
        const p = split(L.slice(7)), pts = p.slice(3).map(x => { const m = /^(.*?)\s*@\s*(\d+)$/.exec(x); return m ? [m[1], Math.max(0, Math.min(100, +m[2]))] : null; });
        if (warn && (p.length < 4 || pts.some(x => !x))) warn.push(id + ': !scale needs title | left | right | item @ 0-100 ...');
        B.push(['scale', p[0], p[1] || '', p[2] || '', pts.filter(Boolean)]); i++; continue;
      }
      if (L.startsWith('!bar ')) {
        const p = split(L.slice(5)), bars = p.slice(2).map(x => { const m = /^(.*?):\s*(-?[\d.]+)$/.exec(x); return m ? [m[1].trim(), +m[2]] : null; });
        if (warn && (p.length < 4 || bars.some(x => !x))) warn.push(id + ': !bar needs title | unit | label: number ...');
        B.push(['bar', p[0], p[1] || '', bars.filter(Boolean)]); i++; continue;
      }
      const m = /^!([a-z]+)\s+(.*)$/.exec(L);
      if (m && CALLS.includes(m[1])) { B.push([m[1], m[2].trim()]); i++; continue; }
      if (warn && L.startsWith('!')) warn.push(id + ': unknown block ' + L.slice(0, 30));
      B.push(['p', L.trim()]); i++;
    }
    return B;
  }
  function parseGuides(text, G, warn) {
    const lines = String(text).replace(/\r\n?/g, '\n').split('\n'); let cur = null, i = 0, lastQ = null, m;
    while (i < lines.length) {
      const L = lines[i];
      if ((m = /^==\s+(\S+)/.exec(L))) { if (G[m[1]] && warn) warn.push(m[1] + ': defined twice'); cur = G[m[1]] = { id: m[1], s: '', b: [], w: [], m: [], c: [], q: [], e: [] }; lastQ = null; i++; continue; }
      if (!cur) { i++; continue; }
      if (L.trim() === '<<<') { const body = []; i++; while (i < lines.length && lines[i].trim() !== '>>>') { body.push(lines[i]); i++; } i++; cur.b = cur.b.concat(parseNotes(body, cur.id, warn)); continue; }
      if (L.startsWith('S: ')) cur.s = L.slice(3).trim();
      else if (L.startsWith('W: ')) cur.w.push(L.slice(3).trim());
      else if (L.startsWith('M: ')) { const k = L.indexOf(' :: '); if (k < 0) { if (warn) warn.push(cur.id + ': M without ::'); } else cur.m.push([L.slice(3, k).trim(), L.slice(k + 4).trim()]); }
      else if (L.startsWith('C: ')) {
        const mm = /^C:\s*\[(\d+)\]\s*(.*)$/.exec(L);
        if (mm) { const parts = mm[2].split(' | ').map(s => s.trim()), opts = parts.slice(1, 5), ans = opts.findIndex(o => o.startsWith('*'));
          if (opts.length !== 4 || ans < 0 || opts.filter(o => o.startsWith('*')).length !== 1 || parts.length < 6) { if (warn) warn.push(cur.id + ': bad multiple choice "' + parts[0].slice(0, 50) + '"'); }
          else cur.c.push({ q: parts[0], o: opts.map(o => o.replace(/^\*/, '')), a: ans, y: parts.slice(5).join(' | ') }); }
        else if (warn) warn.push(cur.id + ': bad C line');
        lastQ = null;
      } else if (L.startsWith('Q: ') || L.startsWith('E: ')) {
        const essay = L[0] === 'E', mm = /^[QE]:\s*\[(\d+)\]\s*(.*)$/.exec(L);
        if (mm) { lastQ = { k: +mm[1], q: mm[2], p: [], a: '', essay }; (essay ? cur.e : cur.q).push(lastQ); } else if (warn) warn.push(cur.id + ': bad ' + L[0] + ' line');
      }
      else if (L.startsWith('+ ') && lastQ) { const k = L.indexOf(' :: '); lastQ.p.push(k < 0 ? [L.slice(2).trim(), ''] : [L.slice(2, k).trim(), L.slice(k + 4).trim()]); }
      else if (L.startsWith('A: ') && lastQ) lastQ.a = L.slice(3).trim();
      else if (L.trim() && !L.startsWith('#') && warn) warn.push(cur.id + ': stray line "' + L.slice(0, 40) + '"');
      i++;
    }
    return G;
  }
  /* ---------- keyword marking, shared by the page and the check ----------
     Keys: groups joined by " & " must all match; inside a group, "|" separates alternatives;
     "=word" matches a whole word only; a leading "!" means the group must NOT match. */
  const norm = s => ' ' + String(s).toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9%]+/g, ' ').trim() + ' ';
  function hit(text, keys) {
    if (!keys) return false;
    return keys.split(' & ').every(grp => { grp = grp.trim(); const neg = grp[0] === '!'; if (neg) grp = grp.slice(1);
      const any = grp.split('|').some(k => { k = k.trim(); const whole = k[0] === '='; if (whole) k = k.slice(1); const kn = norm(k).trim(); return kn && (whole ? text.includes(' ' + kn + ' ') : text.includes(kn)); });
      return neg ? !any : any; });
  }
  function mark(q, answer) { const t = norm(answer), hits = q.p.map(p => hit(t, p[1])); return { hits, score: Math.min(q.k, hits.filter(Boolean).length) }; }
  const plainText = s => String(s || '').replace(/\*\*/g, '').replace(/(^|\s)\*([^*]+)\*/g, '$1$2');

  // Checks one record the way the build check does. Returns a list of problems.
  function lint(g) {
    const out = [], id = g.id;
    if (!g.s) out.push(id + ': no first look (S:)');
    if (!g.b.some(b => b[0] === 'h2')) out.push(id + ': notes have no ## sections');
    if (g.c.length < 3) out.push(id + ': fewer than 3 multiple-choice questions');
    g.q.forEach((q, i) => {
      const n = 'written question ' + (i + 1);
      if (!q.p.length) out.push(id + ': ' + n + ' has no marking points'); if (!q.a) out.push(id + ': ' + n + ' has no model answer');
      if (q.p.some(p => !p[1])) out.push(id + ': ' + n + ' has a marking point with no keywords');
      if (q.p.length < q.k) out.push(id + ': ' + n + ' has fewer marking points than marks');
      if (q.a && q.p.length) { const r = mark(q, plainText(q.a)); if (r.score < q.k) out.push(id + ': ' + n + ' model answer only scores ' + r.score + '/' + q.k + ' (missed: ' + q.p.filter((p, k) => !r.hits[k]).map(p => p[1]).join(' ; ') + ')'); }
      const junk = mark(q, 'I do not know. ' + q.q); if (junk.score > 0) out.push(id + ': ' + n + ' gives marks for just copying the question (' + q.p.filter((p, k) => junk.hits[k]).map(p => p[1]).join(' ; ') + ')');
    });
    g.e.forEach((q, i) => { if (q.p.length < 3) out.push(id + ': extended question ' + (i + 1) + ' needs at least 3 plan points'); if (!q.a) out.push(id + ': extended question ' + (i + 1) + ' has no model opening'); });
    return out;
  }
  const api = { parseGuides, parseNotes, lint, norm, hit, mark };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Guide = api;
})(typeof window !== 'undefined' ? window : globalThis);
