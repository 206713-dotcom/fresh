/* Blueprint search ranking, kept apart from the page so it can be tested on its own.
   rank(index, words, max) → the best entries of index (see searchIndex() in revise.js for their fields).
   A word must appear somewhere; then the title counts most (the exact title, a whole word, the start of a word),
   then the lesson's key words, its headings and how often its text uses the word; lessons come before key terms,
   notes, the workshop, films and questions when the match is as good. */
// how much each kind of result is worth before its words are counted, and how much its title and body count
const KIND = { Pages: [40, 1, 1], Lessons: [34, 1, 1], 'Key terms': [24, 1, 0.5], 'Quick notes': [16, 0.8, 0.7], Figures: [14, 0.9, 0.4], Workshop: [14, 0.9, 0.4], Me: [8, 0.9, 0.4], 'Mock papers': [8, 0.8, 0.3], Films: [10, 0.8, 0.35], 'Memory hooks': [8, 0.8, 0.35], 'Written questions': [2, 0.5, 0.3], 'Quick questions': [0, 0.5, 0.3] };
const reEsc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
export function rank(index, q, max = 14) {
  const raw = String(q || '').toLowerCase().replace(/[“”"‘’]/g, ' ').replace(/\s+/g, ' ').trim(), toks = raw.split(' ').filter(Boolean); if (!toks.length) return [];
  // each word and its singular, so "joints" finds "joint" and "properties" finds "property"
  const forms = toks.map(t => [...new Set([t, t.length > 4 && /ies$/.test(t) ? t.slice(0, -3) + 'y' : '', t.length > 4 && /(ches|shes|xes|sses)$/.test(t) ? t.slice(0, -2) : '', t.length > 3 && /[^su]s$/.test(t) ? t.slice(0, -1) : ''].filter(Boolean))]);
  const R = forms.map(fs => { const alt = '(?:' + fs.map(reEsc).join('|') + ')'; return { start: new RegExp('(?:^|[^a-z0-9])' + alt), whole: new RegExp('(?:^|[^a-z0-9])' + alt + '(?![a-z0-9])'), all: new RegExp('(?:^|[^a-z0-9])' + alt, 'g') }; });
  const has = (s, i) => forms[i].some(f => s.includes(f)), count = (s, r) => { r.lastIndex = 0; let n = 0; while (n < 40 && r.exec(s)) n++; return n; };
  const out = [];
  for (const x of index) {
    if (!forms.every((_, i) => has(x.hay, i))) continue;
    const [base, tw, bw] = KIND[x.k] || [0, 0.5, 0.3], tl = x.t.toLowerCase(); let s = base;
    // only inside a longer word ("lever" in "clever", "ldr" in "children"): kept, but last
    R.forEach(r => { if (!r.start.test(x.hay)) s -= 80; });
    // the title first: the exact title, then a whole word, the start of a word, anywhere in it
    if (tl === raw || tl.replace(/\s*\(.*\)$/, '') === raw) s += 140;
    R.forEach((r, i) => {
      s += tw * (r.whole.test(tl) ? 60 : r.start.test(tl) ? 42 : has(tl, i) ? 20 : 0);
      if (x.kw && r.whole.test(x.kw)) s += 26;                                    // a key word of the lesson
      if (x.h && r.start.test(x.h)) s += 16;                                       // a heading on the sheet
      const n = x.b ? count(x.b, r.all) : 0; if (n) s += bw * Math.min(34, 10 * Math.log2(1 + n));   // how often the text uses it
    });
    if (toks.length > 1) s += tl.includes(raw) ? 40 : x.hay.includes(raw) ? 16 : 0;   // the words together, in order
    out.push({ x, s: s - Math.min(10, tl.length / 30) });                         // short, specific titles before long ones
  }
  return out.sort((a, b) => b.s - a.s).slice(0, max).map(r => r.x);
}
