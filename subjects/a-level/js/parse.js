/* Fresh A Level: reads a course's lesson text into records. Used by the page, build.mjs and the tests, so all three
   read it the same way. The format is described in FORMAT.md. */
(function (root) {
  'use strict';
  const CALLS = ['key', 'warn', 'exam', 'note', 'analogy', 'eg', 'think'];
  const split = s => s.split(' | ').map(x => x.trim());
  const POINT = /^(-?[\d.]+),(-?[\d.]+)$/;
  const items = (lines, i, re) => { const out = []; while (i < lines.length && re.test(lines[i])) out.push(lines[i++].replace(re, '').trim()); return [out, i]; };

  function parseNotes(lines, id, warn) {
    const B = [], bad = s => warn && warn.push(id + ': ' + s);
    let i = 0;
    while (i < lines.length) {
      const L = lines[i].trim();
      if (!L) { i++; continue; }
      if (L.startsWith('## ')) { B.push(['h2', L.slice(3).trim()]); i++; continue; }
      if (L.startsWith('### ')) { B.push(['h3', L.slice(4).trim()]); i++; continue; }
      if (L.startsWith('- ')) { const [a, j] = items(lines, i, /^\s*- /); B.push(['ul', a]); i = j; continue; }
      if (/^\d+\. /.test(L)) { const [a, j] = items(lines, i, /^\s*\d+\. /); B.push(['ol', a]); i = j; continue; }
      if (L.startsWith('|')) {
        const rows = [];
        while (i < lines.length && lines[i].trim().startsWith('|')) rows.push(lines[i++].trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map(c => c.trim()));
        if (rows.length < 2 || rows.some(r => r.length !== rows[0].length)) bad('uneven table "' + rows[0].join(' / ') + '"');
        B.push(['tb', rows]); continue;
      }
      if (L.startsWith('```')) { const body = []; i++; while (i < lines.length && !lines[i].trim().startsWith('```')) body.push(lines[i++]); i++; B.push(['code', body.join('\n')]); continue; }
      i++;
      const m = /^!([a-z]+)\s+(.*)$/.exec(L);
      if (!m) { if (L[0] === '!') bad('unknown block ' + L.slice(0, 30)); B.push(['p', L]); continue; }
      const kind = m[1], p = split(m[2]);
      if (CALLS.includes(kind)) B.push([kind, m[2]]);
      else if (kind === 'eq') B.push(['eq', p[0], p[1] || '']);
      else if (kind === 'def') { if (p.length !== 2) bad('!def needs term | meaning'); B.push(['def', p[0], p[1] || '']); }
      else if (kind === 'study') { if (p.length < 3) bad('!study needs name | title | findings'); B.push(['study', p[0], p[1], p[2] || '', p[3] || '']); }
      else if (kind === 'quote') B.push(['quote', p[0], p[1] || '']);
      else if (kind === 'fig') B.push(['fig', p[0], p[1] || '']);
      else if (kind === 'flow' || kind === 'cycle') { if (p.length < 4) bad('!' + kind + ' needs a title and three steps'); B.push([kind, p[0], p.slice(1)]); }
      else if (kind === 'scale') {
        const pts = p.slice(3).map(x => { const k = /^(.*?)\s*@\s*(\d+)$/.exec(x); return k && [k[1], Math.min(100, +k[2])]; });
        if (p.length < 5 || pts.some(x => !x)) bad('!scale needs title | left | right | item @ 0-100 ...');
        B.push(['scale', p[0], p[1], p[2], pts.filter(Boolean)]);
      } else if (kind === 'plot') {
        // title | x axis | y axis | name: 0,0 5,8 10,9 | @label: 5,8
        const S = p.slice(3).map(x => { const k = /^(@?)(.*?):\s*(.+)$/.exec(x); if (!k) return null; const pts = k[3].split(/\s+/).map(q => { const c = POINT.exec(q); return c && [+c[1], +c[2]]; }); return pts.every(Boolean) ? { dot: !!k[1], name: k[2].trim(), pts } : null; });
        if (p.length < 4 || S.some(x => !x)) bad('!plot "' + p[0] + '" has a line it cannot read');
        B.push(['plot', p[0], p[1] || '', p[2] || '', S.filter(Boolean)]);
      } else bad('unknown block !' + kind);
    }
    return B;
  }

  // -> { topics: [{ n, level, title, lessons: [record] }] }
  // the right answer goes to a place fixed by the question's own words, so the four places are used evenly and never change
  // between visits; lists of numbers keep their order
  function place(q, o, a) {
    if (o.filter(x => /^[−–-]?[\d$£.]/.test(x)).length > 2) return { o, a };
    let h = 7; for (const ch of q) h = (h * 31 + ch.codePointAt(0)) >>> 0;
    const to = ((h ^ (h >>> 9)) >>> 0) % 4, out = o.slice(); [out[a], out[to]] = [out[to], out[a]];
    return { o: out, a: to };
  }
  function parse(text, warn) {
    const lines = String(text).replace(/\r\n?/g, '\n').split('\n'), topics = [];
    let T = null, cur = null, q = null, i = 0, m;
    const bad = s => warn && warn.push((cur ? cur.id : 'top') + ': ' + s);
    while (i < lines.length) {
      const L = lines[i].trim(); i++;
      if (!L || L.startsWith('//')) continue;
      if ((m = /^# (\S+) \| (AS|A2) \| (.+)$/.exec(L))) { T = { n: m[1], level: m[2], title: m[3].trim(), lessons: [] }; topics.push(T); cur = q = null; continue; }
      if ((m = /^== (\S+) \| (.+?) \| (.+)$/.exec(L))) { cur = { id: m[1], title: m[2].trim(), blurb: m[3].trim(), s: '', b: [], w: [], m: [], c: [], q: [], e: [] }; q = null; if (T) T.lessons.push(cur); else bad('lesson before its topic'); continue; }
      if (!cur) { bad('stray line "' + L.slice(0, 40) + '"'); continue; }
      if (L === '<<<') { const body = []; while (i < lines.length && lines[i].trim() !== '>>>') body.push(lines[i++]); i++; cur.b = parseNotes(body, cur.id, warn); continue; }
      const rest = L.slice(3).trim();
      if (L.startsWith('S: ')) cur.s = rest;
      else if (L.startsWith('W: ')) cur.w.push(rest);
      else if (L.startsWith('M: ')) { const k = rest.indexOf(' :: '); if (k < 0) bad('M without ::'); else cur.m.push([rest.slice(0, k), rest.slice(k + 4)]); }
      else if (L.startsWith('C: ')) {
        const p = split(rest), o = p.slice(1, 5), a = o.findIndex(x => x[0] === '*');
        if (p.length !== 6 || o.filter(x => x[0] === '*').length !== 1) bad('multiple choice "' + p[0].slice(0, 50) + '" needs four options, one starred, and a reason');
        else cur.c.push({ q: p[0], ...place(p[0], o.map(x => x.replace(/^\*/, '')), a), y: p[5] });
        q = null;
      } else if ((m = /^([QE]): \[(\d+)\] (.+)$/.exec(L))) { q = { k: +m[2], q: m[3], p: [], a: '', essay: m[1] === 'E' }; (q.essay ? cur.e : cur.q).push(q); }
      else if (L.startsWith('+ ') && q) { const t = L.slice(2), k = t.indexOf(' :: '); q.p.push(k < 0 ? [t, ''] : [t.slice(0, k).trim(), t.slice(k + 4).trim()]); }
      else if (L.startsWith('A: ') && q) q.a += (q.a ? '\n' : '') + rest;
      else bad('stray line "' + L.slice(0, 40) + '"');
    }
    return { topics };
  }

  /* ---------- marking by key words ----------
     "a|b" either · "a & b" both · "=word" the whole word only · "!word" must not be there ·
     "~x<=4" program code, compared with its signs, whatever the spaces and capitals */
  const SUBS = '₀₁₂₃₄₅₆₇₈₉₊₋⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻', PLAIN = '0123456789+-0123456789+-';
  const norm = s => ' ' + [...String(s)].map(c => { const k = SUBS.indexOf(c); return k < 0 ? c : PLAIN[k]; }).join('').toLowerCase()
    .replace(/[*_^{}]/g, '').replace(/[’']/g, '').replace(/(\d),(?=\d{3})/g, '$1').replace(/[^\p{L}\p{N}%.+]+/gu, ' ').replace(/\.(?!\d)/g, ' ').replace(/\s+/g, ' ').trim() + ' ';
  const code = s => String(s).toLowerCase().replace(/[`\s]/g, '').replace(/<-|:=/g, '←').replace(/≤/g, '<=').replace(/≥/g, '>=').replace(/[“”']/g, '"');
  const read = s => norm(s) + '\u0001' + code(s);
  function hit(both, keys) {
    const [t, c = ''] = both.split('\u0001');
    return !!keys && keys.split(' & ').every(g => {
      g = g.trim(); const no = g[0] === '!'; if (no) g = g.slice(1);
      const any = g.split('|').some(k => { k = k.trim(); if (k[0] === '~') return c.includes(code(k.slice(1))); const whole = k[0] === '='; const w = norm(whole ? k.slice(1) : k).trim(); return w && t.includes(whole ? ' ' + w + ' ' : w); });
      return no ? !any : any;
    });
  }
  const mark = (q, answer) => { const t = read(answer), hits = q.p.map(p => hit(t, p[1])); return { hits, score: Math.min(q.k, hits.filter(Boolean).length) }; };

  function lint(g) {
    const out = [], say = s => out.push(g.id + ': ' + s);
    if (!g.s) say('no first look (S:)');
    if (g.b.filter(b => b[0] === 'h2').length < 2) say('needs at least two ## sections');
    if (g.c.length < 4) say('fewer than 4 multiple-choice questions');
    if (g.q.length + g.e.length < 1) say('no written question');
    if (!g.w.length) say('no watch-out (W:)');
    if (!g.m.length) say('no mark wording (M:)');
    g.q.forEach((q, i) => {
      const n = 'written question ' + (i + 1);
      if (!q.a) return say(n + ' has no model answer');
      if (q.p.length < q.k) say(n + ' has fewer points than marks');
      if (q.p.some(p => !p[1])) say(n + ' has a point with no key words');
      const r = mark(q, q.a); if (r.score < q.k) say(n + ' model scores ' + r.score + '/' + q.k + ', missed ' + q.p.filter((p, k) => !r.hits[k]).map(p => p[1]).join(' ; '));
      const c = mark(q, q.q); if (c.score) say(n + ' gives marks for copying the question: ' + q.p.filter((p, k) => c.hits[k]).map(p => p[1]).join(' ; '));
    });
    g.e.forEach((q, i) => { if (q.p.length < 4 || !q.a) say('essay ' + (i + 1) + ' needs four plan points and a model paragraph'); });
    return out;
  }
  const api = { parse, parseNotes, norm, hit, mark, lint };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.ALParse = api;
})(typeof window !== 'undefined' ? window : globalThis);
