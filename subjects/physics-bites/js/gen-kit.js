/* Physics Bites: question generators. Every topic registers templates with PB.gen(topicId, [template, ...]).
   A template is { d: 1 | 2 | 3 (easy, medium, hard), make(R) } and make returns one fresh question:
     numeric:  { q: 'question text', n: answer (number), u: 'unit as written, e.g. m/s²' or '', steps: ['line', ...], w: 'one-line why' }
     choice:   { q, o: ['option', ...] (4), k: index of the right one, w }
   R is a random helper (see below). Use R.f(x) to write numbers in the text so 0.1 + 0.2 never shows 0.30000000000000004.
   PB.makeQ(topicId, d?, seed?) picks a template and returns a question with an id that rebuilds it: '<topic>~<i>~<seed>'. */
(function () {
  const PB = (window.PB = window.PB || {});
  const T = (PB.gens = PB.gens || {});
  PB.gen = (id, list) => { T[id] = (T[id] || []).concat(list); };

  // mulberry32: the same seed always gives the same question
  function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  // x to n significant figures, as a tidy string (keeps trailing zeros: 3.10)
  function sf(x, n = 3) {
    if (!isFinite(x)) return String(x); if (x === 0) return '0';
    const r = +x.toPrecision(n), e = Math.floor(Math.log10(Math.abs(r)));
    if (e >= 6 || e <= -4) { const m = r / Math.pow(10, e); return m.toFixed(n - 1) + ' × 10' + sup(e); }
    const dp = Math.max(0, n - 1 - e); return r.toFixed(dp);
  }
  const SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
  const sup = e => String(e).split('').map(c => SUP[c]).join('');
  // a number as it would be printed in a question: no float noise, standard form when very big or small
  function f(x) {
    if (!isFinite(x)) return String(x);
    const a = Math.abs(x); if (a !== 0 && (a >= 1e6 || a < 1e-3)) { const e = Math.floor(Math.log10(a)), m = +(x / Math.pow(10, e)).toPrecision(3); return m + ' × 10' + sup(e); }
    return String(+x.toPrecision(6));
  }
  function helper(seed) {
    const r = rng(seed);
    const R = {
      r,
      int: (a, b) => a + Math.floor(r() * (b - a + 1)),
      pick: a => a[Math.floor(r() * a.length)],
      // a value from a to b in steps of s (R.step(1.5, 6, 0.5))
      step: (a, b, s) => +(a + s * Math.floor(r() * (Math.round((b - a) / s) + 1))).toFixed(10),
      shuffle: a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; },
      f, sf,
      // a multiple-choice question from the right answer and three wrong ones: returns { o, k }
      mc(right, wrong) { const o = R.shuffle([right].concat(wrong.slice(0, 3))); return { o, k: o.indexOf(right) }; }
    };
    return R;
  }
  PB.R = helper; PB.sf = sf; PB.fnum = f;

  PB.genTopics = () => Object.keys(T);
  PB.genLevels = (id) => (T[id] || []).map(t => t.d); // the level of each template, by index (for PB.buildQ)
  PB.makeQ = function (id, d, seed) {
    const list = T[id]; if (!list || !list.length) return null;
    if (seed == null) seed = Math.floor(Math.random() * 2147483647);
    const R = helper(seed);
    let pool = list.map((t, i) => i); if (d) { const p = pool.filter(i => list[i].d === d); if (p.length) pool = p; }
    const i = pool[Math.floor(R.r() * pool.length)];
    return PB.buildQ(id, i, seed);
  };
  PB.buildQ = function (id, i, seed) {
    const t = T[id] && T[id][i]; if (!t) return null;
    let q; try { q = t.make(helper(seed * 7 + i)); } catch (e) { return null; }
    if (!q) return null;
    q.id = id + '~' + i + '~' + seed; q.topic = id; q.d = t.d; q.kind = q.o ? 'mc' : 'num';
    return q;
  };
  PB.qFromId = function (qid) { const [id, i, s] = String(qid).split('~'); return PB.buildQ(id, +i, +s); };
})();
