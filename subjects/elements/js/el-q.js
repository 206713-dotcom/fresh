/* Elements — exam-style questions, and the one question card used everywhere (Practise, Study, Tests and sets).
   The question bank holds original questions written in the style of past papers: several parts, marks in
   brackets, and a mark scheme with method and accuracy marks. They are sorted Easy, Medium and Hard, as on
   Save My Exams. Parts with a number or expression for an answer are checked as you type them; the rest you
   mark yourself against the mark scheme. Generated questions (el-practice.js) also run in the same card.
   A bank file is js/bank/<lesson>.js: EL.bank.add(lesson, [question]), and js/bank/index.js lists the counts.
   Generated exam questions never run out: a template writes a fresh question in the same form from a seed, and the
   question's id, <lesson>:x<template>.<seed>, is made the first time it is asked for, so it works everywhere a bank
   question does (tests, sets, mistakes). Every lesson with a practice generator has three templates built from it
   (x1 Easy, x2 Medium, x3 Hard); js/xq/<course>.js adds templates written as past-paper questions.
   Challenge (d: 4) questions go beyond the syllabus in thinking, not in content: only what the lesson teaches, used in
   ways an exam never asks. They sit after the others in a bank file, have a hint (h), and are left out of tests.
   question: { d: 1 | 2 | 3 | 4, h: a hint, c: 0 for non-calculator, q: stem, f: svg figure, p: [part] } or a single part inline.
   part: { q, m: marks, n: [numbers] | e: 'expression in x', sf, dp, ord, a: answer (TeX), ms: [mark-scheme lines] }. */
(function () {
  const EL = window.EL, esc = EL.esc, chev = '<span class="chev" aria-hidden="true">›</span>';
  const B = (EL.bank = EL.bank || {});
  const X = (EL.xq = EL.xq || {});
  X.T = X.T || {};
  /* a generated question is made from its id the first time it is looked up */
  B.idx = B.idx || {}; B.q = new Proxy({}, { get: (o, k) => { if (typeof k !== 'string' || k in o) return o[k]; const x = make(k); if (x) o[k] = x; return x || undefined; } }); B.by = {};
  const total = (x) => (x.p ? x.p.reduce((s, p) => s + (p.m || 1), 0) : x.m || 1);
  B.add = (id, list) => { B.by[id] = list.map((x, k) => { const qid = id + ':' + (k + 1); x.qid = qid; x.t = id; x.tm = total(x); B.q[qid] = x; return qid; }); };
  B.count = (id, d) => { const c = B.idx[id]; return c ? (d ? c[d - 1] || 0 : c.reduce((a, b) => a + b, 0)) : 0; };
  EL.script = (src) => new Promise((res, rej) => { const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = rej; document.head.appendChild(s); });
  const loading = {};
  const bankLoad = (ids) => Promise.all([].concat(ids).filter((id) => B.idx[id] && !B.by[id]).map((id) => loading[id] || (loading[id] = EL.script(`js/bank/${id}.js?v=${EL.V || 1}`).catch(() => { delete loading[id]; }))));
  B.load = (ids) => Promise.all([bankLoad(ids), X.load(ids)]);

  /* ---------- generated exam questions ---------- */
  /* the courses with templates written as past-paper questions, one file each, loaded with the first question */
  X.files = ['am', 'ig', 'ic', 'ma', 'fm'];
  /* small helpers for writing templates */
  const sgn = (v) => (v === 0 ? '' : v < 0 ? `- ${Math.abs(v)}` : `+ ${v}`);
  const fr = (v) => { if (Number.isInteger(v)) return String(v); for (let d = 2; d <= 1000; d++) { const n = Math.round(v * d); if (Math.abs(n / d - v) < 1e-9) return EL.frac(n, d); } return String(EL.round(v, 4)); };
  X.H = {
    P: EL.poly, F: EL.frac, rd: EL.round, sig: EL.sig, gcd: EL.gcd, fr,
    sg: sgn, sq: (v) => (v < 0 ? `(${v})` : String(v)),
    /* a coefficient and symbol: tm(-1, 'x') → ' - x', tm(3, 'x', true) → '3x' */
    tm: (v, s, first) => (v === 0 ? '' : (first ? (v < 0 ? '-' : '') : v < 0 ? ' - ' : ' + ') + (Math.abs(v) === 1 && s ? '' : fr(Math.abs(v))) + s),
    /* (x - a)^2, or x^2 when a is 0 */
    sqr: (v, a) => (a === 0 ? `${v}^2` : `(${v} ${sgn(-a)})^2`),
    /* x - a as a factor, x when a is 0 */
    lin: (v, a) => (a === 0 ? v : `${v} ${sgn(-a)}`),
    th: (n) => n + (n % 10 === 1 && n % 100 !== 11 ? 'st' : n % 10 === 2 && n % 100 !== 12 ? 'nd' : n % 10 === 3 && n % 100 !== 13 ? 'rd' : 'th'),
    C: (n, k) => { if (k < 0 || k > n) return 0; let v = 1; for (let i = 1; i <= k; i++) v = (v * (n - k + i)) / i; return Math.round(v); },
    fact: (n) => { let v = 1; for (let i = 2; i <= n; i++) v *= i; return v; },
    /* written with a thin space between thousands */
    big: (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\\,'),
    /* in running text, outside TeX: a narrow no-break space between thousands */
    bigT: (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\u202f'),
    /* 3 significant figures as written on a paper, keeping zeros: 10.0, 7.90, 1520 */
    p3: (v) => (Math.abs(v) >= 100 ? String(EL.sig(v, 3)) : Number(v).toPrecision(3)),
    /* 1 or 2 decimal places, keeping zeros: 25.0 */
    f1: (v) => EL.round(v, 1).toFixed(1), f2: (v) => EL.round(v, 2).toFixed(2),
    vec: (x, y) => { let s = ''; if (x) s += (x < 0 ? '-' : '') + (Math.abs(x) === 1 ? '' : fr(Math.abs(x))) + '\\mathbf i'; if (y) s += (s ? (y < 0 ? ' - ' : ' + ') : y < 0 ? '-' : '') + (Math.abs(y) === 1 ? '' : fr(Math.abs(y))) + '\\mathbf j'; return s || '\\mathbf 0'; }
  };
  const xLoading = {};
  X.load = (ids) => Promise.all([...new Set([].concat(ids).map((id) => EL.byId[id] && EL.byId[id].b).filter((b) => b && X.files.includes(b)))]
    .map((b) => xLoading[b] || (xLoading[b] = EL.script(`js/xq/${b}.js?v=${EL.V || 1}`).catch(() => { delete xLoading[b]; }))));
  /* a template: { k: key, d: level, c: 0 when it belongs on a non-calculator paper, g: (r, H) => question } */
  X.add = (id, list) => { X.T[id] = (X.T[id] || []).filter((t) => !list.some((u) => u.k === t.k)).concat(list); };
  X.of = (id, d) => (X.T[id] || []).filter((t) => !d || t.d === d);
  const XID = /^(.+):x([a-z0-9]+)\.(\d+)$/;
  function make(qid) {
    const m = XID.exec(qid); if (!m) return null;
    const id = m[1], k = m[2], tp = (X.T[id] || []).find((t) => t.k === k) || (/^x[123]$/.test('x' + k) ? comp(id, +k) : null);
    if (!tp) return null;
    /* a template may turn down a draw (return null) when the numbers come out badly: it is asked again with a
       seed made from this one, so the same id always gives the same question */
    let x = null;
    for (let i = 0; i < 40 && !x; i++) { try { x = tp.g(EL.rng(+m[3] + i * 7919), X.H); } catch (e) { x = null; } }
    if (!x) return null;
    x = Object.assign({}, x); if (x.p) x.p = x.p.map((p) => tidyPart(p)); else x = tidyPart(x);
    x.q = tidyQ(x.q); x.d = x.d || tp.d; if (x.c == null && tp.c != null) x.c = tp.c;
    x.qid = qid; x.t = id; x.tm = total(x); x.xk = k;
    return x;
  }
  const tidyQ = (q) => (typeof q === 'string' && EL.tidyTex ? q.replace(/\$[^$]+\$/g, (t) => EL.tidyTex(t)) : q);
  /* a rounded answer keeps the zeros its precision asks for (3.10, not 3.1), in the answer and the mark scheme */
  const padPart = (p) => {
    if (!EL.padAns || !p.n || (p.dp == null && !p.sf)) return p;
    const o = { nums: p.n, dp: p.dp, sf: p.sf };
    return Object.assign(p, { a: EL.padAns(p.a, o), ms: p.ms && p.ms.map((l) => String(l).replace(/\$([^$]+)\$/g, (m, t) => '$' + EL.padAns(t, o, true) + '$')) });
  };
  const tidyPart = (p) => padPart(Object.assign({}, p, { q: tidyQ(p.q), a: EL.tidyTex && typeof p.a === 'string' ? EL.tidyTex(p.a) : p.a, ms: p.ms ? p.ms.map(tidyQ) : p.ms }));
  /* a generated question at a level, in a lesson: a past-paper template when there is one, otherwise one built from the
     practice generator */
  X.at = (id, d, seed) => {
    seed = seed == null ? (Math.random() * 1e9) | 0 : seed;
    const own = X.of(id, d), keys = own.map((t) => t.k).concat(EL.gens[id] ? ['' + (d || 2)] : []);
    if (!keys.length) return null;
    return { k: 'bank', q: `${id}:x${keys[seed % keys.length]}.${seed}` };
  };
  /* another question like this one: the same template, or for a written bank question one at its level */
  X.like = (x) => {
    if (!x || !x.t || x.d > 3) return null;
    if (x.xk) return { k: 'bank', q: `${x.t}:x${x.xk}.${(Math.random() * 1e9) | 0}` };
    return X.at(x.t, x.d);
  };

  /* templates built from a lesson's practice generator: one, two or three of its questions as the parts of an exam
     question. Each worked step becomes a line of the mark scheme: method marks for the working, accuracy for the answer. */
  const COMP = {};
  function comp(id, d) {
    if (!EL.gens[id]) return null;
    const key = id + d; if (COMP[key]) return COMP[key];
    const g = EL.gens[id];
    const draw = (r, want, seen) => {
      for (let i = 0; i < 24; i++) { const q = g(EL.rng(r.int(1, 1e9))); if ((!want || EL.genLevel(q) === want || i > 16) && !seen.includes(q.q)) { seen.push(q.q); return q; } }
      return g(EL.rng(r.int(1, 1e9)));
    };
    return (COMP[key] = { k: '' + d, d, g: (r) => {
      const seen = [], want = d === 1 ? [1] : d === 2 ? [1, 2] : [1, 2, 2];
      const ps = want.map((w) => partOf(draw(r, w, seen)));
      return ps.length === 1 ? Object.assign({ c: ps[0].c }, ps[0]) : { q: '', c: ps.every((p) => p.c === 0) ? 0 : 1, p: ps };
    } });
  }
  /* exact answers belong on a non-calculator paper; rounded ones need a calculator */
  const exact = (q) => q.sf == null && q.dp == null && (!q.nums || q.nums.every((v) => Number.isInteger(v * 360)));
  function partOf(q) {
    const steps = (q.sol || []).filter(Boolean), m = Math.max(1, Math.min(4, steps.length || 1));
    const groups = []; steps.forEach((s, i) => { const k = Math.floor((i * m) / steps.length); (groups[k] = groups[k] || []).push(s); });
    const ms = groups.map((gs, i) => gs.map((s) => '$' + s + '$').join(', ') + (m === 1 ? ' [B1]' : i === groups.length - 1 ? ' [A1]' : ' [M1]'));
    return { q: q.q, m, n: q.nums, e: q.expr, vars: q.vars, tol: q.tol, sf: q.sf, dp: q.dp, ord: q.ordered, diffConst: q.diffConst, a: q.a, ms: ms.length ? ms : [`$${q.a}$ [B1]`], how: q.how, c: exact(q) ? 0 : 1 };
  }
  B.of = (id, d) => (B.by[id] || []).map((k) => B.q[k]).filter((x) => !d || x.d === d);
  EL.LEVEL = ['', 'Easy', 'Medium', 'Hard', 'Challenge'];

  /* generated questions: one or two worked steps count as Easy, three or more as Medium */
  EL.genLevel = (q) => q.d || (q.sol.length >= 3 ? 2 : 1);
  EL.genAt = (id, seed, d) => {
    const g = EL.gens[id]; if (!g) return null;
    for (let s = seed; s < seed + 60; s++) { const q = g(EL.rng(s)); if (!d || EL.genLevel(q) === d) return { k: 'gen', t: id, s }; }
    return null;
  };
  EL.itemLesson = (it) => (it.k === 'bank' ? (B.q[it.q] ? B.q[it.q].t : it.q.split(':')[0]) : it.t);
  EL.itemReady = (it) => (it.k === 'bank' ? B.load(it.q.split(':')[0]) : Promise.resolve());

  /* ---------- the card ---------- */
  const MARKS = /\[((?:d?M|A|B|E|SC)\d(?:ft)?(?:[ ,]+(?:d?M|A|B|E|SC)\d(?:ft)?)*)\]/g;
  /* a line of a mark scheme: what earns the mark, with its marks set to the right */
  const msLine = (s) => { const tags = []; const body = String(s).replace(MARKS, (m, c) => { tags.push(...c.split(/[ ,]+/)); return ''; }).trim(); return (tags.length ? `<span class="ms-m">${tags.map((t) => `<span class="mk">${esc(t)}</span>`).join('')}</span>` : '') + EL.mtext(body); };
  const MS_KEY = '<p class="ms-key"><span class="mk">M</span> a method mark <span class="mk">A</span> an accuracy mark, which needs the M mark before it <span class="mk">B</span> a mark on its own</p>';
  /* A Level is worked on paper and marked against the mark scheme; every other course types its answers */
  EL.selfOnly = (b) => b === 'ma' || b === 'fm';
  /* the hint under answer boxes: the accuracy asked for, never how to type a list */
  EL.boxHow = (p) => (p.sf ? `Give your answer to ${p.sf} significant figures.` : p.dp != null ? `Give your answer to ${p.dp} decimal place${p.dp === 1 ? '' : 's'}.` : p.how && !/comma|separated|\btype\b/i.test(p.how) ? p.how : '');
  const hintOf = (p) => (p.e ? 'Type an expression, e.g. 3x^2 - 2x + 1.' : p.sf ? `Give your answer to ${p.sf} significant figures.` : p.dp != null ? `Give your answer to ${p.dp} decimal place${p.dp === 1 ? '' : 's'}.` : p.n && p.n.length > 1 ? 'Type each value, separated by commas.' : 'Fractions like 3/4 and roots like sqrt(2) are fine.');
  /* ---------- method marks from the working ----------
     A Cambridge examiner gives M1 and B1 for a right step even when the answer is wrong, and A1 for a right value that
     follows its method mark. A part can be answered with its working, one step per line. Each point of the mark scheme
     is looked for in the working by its numbers: the value a step arrives at (12 − 7 = 5 arrives at 5) and the other
     values it writes, leaving out numbers the question gives. A point found earns its marks; an A1 needs the method
     mark before it. A point with nothing to look for (words, or only the question's numbers) is left for the student
     to judge. Every line with = in the working is checked as well: a line whose sides do not agree is named.
     A generated question has no mark scheme: each step of its worked solution found in the working is worth a method
     mark, up to one less than the part is worth. */
  const near = (a, b) => isFinite(a) && isFinite(b) && Math.abs(a - b) <= 1e-9 + 0.006 * Math.abs(b);
  const numsIn = (t) => (String(t).replace(/(\d)[\s,](?=\d{3}\b)/g, '$1').match(/-?\d+(?:\.\d+)?/g) || []).map(Number);
  const val = (typed) => { const f = EL.parse(typed); if (!f) return NaN; try { return f({}); } catch (e) { return NaN; } };
  /* the numbers a line of a mark scheme or worked solution writes, and the value it arrives at */
  function texVals(body) {
    const all = [], segs = String(body).split('$'); let key = null;
    segs.forEach((seg, i) => {
      if (i % 2 === 0) { numsIn(seg).forEach((n) => all.push(n)); if (seg.trim()) { const L = numsIn(seg); if (L.length) key = L[L.length - 1]; } return; }
      const sides = seg.split(/=|\\approx|\\Rightarrow|\\implies|\\therefore/);
      sides.forEach((sd) => { const t = EL.texToTyped(sd); numsIn(t).forEach((n) => all.push(n)); const v = val(t); if (isFinite(v)) all.push(v); });
      const last = EL.texToTyped(sides[sides.length - 1]), v = val(last); key = isFinite(v) ? v : (numsIn(last).pop() ?? key);
    });
    return { all, key };
  }
  /* the values in the student's working: the numbers it states, and, for method marks only, the value of every sum it
     writes (5 for 12 − 7): a sum written without its value shows the method, not the answer */
  function workVals(work) {
    const said = [], sums = [];
    String(work || '').split(/\n|;/).forEach((ln) => {
      const t = ln.replace(/[×·]/g, '*').replace(/÷/g, '/').replace(/[−–]/g, '-').replace(/√/g, 'sqrt');
      t.split(/=|≈|→|=>|,|\bor\b|\band\b/i).forEach((piece) => {
        numsIn(piece).forEach((n) => said.push(n));
        const v = val(piece.replace(/^[^0-9(.-]*?(?=[0-9(.-])/, '')); if (isFinite(v)) sums.push(v);
      });
    });
    return { said, all: said.concat(sums) };
  }
  /* a line whose sides are numbers that do not agree */
  function lineNotes(work) {
    const out = [];
    String(work || '').split('\n').forEach((ln, k) => {
      if (!/=/.test(ln)) return;
      const sides = ln.replace(/[×·]/g, '*').replace(/÷/g, '/').replace(/[−–]/g, '-').replace(/√/g, 'sqrt').split('=').map((x) => x.trim()).filter(Boolean);
      const v = sides.map((x) => (/[a-df-oq-z]/i.test(x.replace(/sqrt|pi|ln|log|sin|cos|tan/gi, '')) ? NaN : val(x)));
      for (let j = 1; j < v.length; j++) if (isFinite(v[j - 1]) && isFinite(v[j]) && !near(v[j], v[j - 1]) && !near(v[j - 1], v[j])) { out.push(`Line ${k + 1}: ${sides[j - 1]} is ${+v[j - 1].toPrecision(6)}, not ${sides[j]}.`); break; }
    });
    return out;
  }
  EL.methodMarks = function (p, work, qText) {
    const W = workVals(work), G = numsIn(qText), given = (v) => G.some((g) => near(g, v)), pts = [];
    const found = (ev, L = W.all) => ev.some((v) => L.some((w) => near(w, v)));
    if (p.ms && p.ms.length) {
      let mOK = true;
      p.ms.forEach((line) => {
        const tags = []; String(line).replace(MARKS, (m, c) => { c.split(/[ ,]+/).forEach((t) => tags.push(t)); return ''; });
        if (!tags.length) return;
        const body = String(line).replace(MARKS, '').trim(), V = texVals(body), key = V.key != null && !given(V.key) ? V.key : null, ev = V.all.filter((v) => !given(v));
        tags.forEach((tag) => {
          const kind = tag.replace(/^d/, '').replace(/\d.*$/, ''), n = +(/\d+/.exec(tag) || [1])[0];
          let st = 'self';
          if (kind === 'M' || kind === 'B') { const E = key != null ? [key, ...ev] : ev; if (E.length) st = found(E) ? 'got' : 'miss'; }
          else if (kind === 'A') { if (key != null) st = found([key], W.said) && mOK ? 'got' : 'miss'; }
          if (kind === 'M') mOK = st !== 'miss';
          pts.push({ tag, body, st, n });
        });
      });
    } else if (p.steps && p.steps.length > 1) {
      p.steps.slice(0, -1).forEach((stp) => { const V = texVals('$' + stp + '$'); if (V.key != null && !given(V.key)) pts.push({ tag: 'M1', body: '$' + stp + '$', st: found([V.key], W.said) ? 'got' : 'miss', n: 1 }); });
      const cap = Math.max(0, (p.m || 1) - 1); let k = 0; pts.forEach((x) => { if (x.st === 'got' && k++ >= cap) x.st = 'miss'; });
    }
    return { pts, got: pts.filter((x) => x.st === 'got').reduce((s2, x) => s2 + x.n, 0), lines: lineNotes(work), any: !!String(work || '').trim() };
  };
  const mmHtml = (mm) => !mm.any ? '' : `<div class="mm"><p class="mm-h">From your working</p>${mm.pts.length ? `<ul>${mm.pts.map((x) => `<li class="mm-${x.st}"><span class="mk">${esc(x.tag)}</span><span class="mm-s" aria-label="${x.st === 'got' ? 'earned' : x.st === 'miss' ? 'not found' : 'judge it yourself'}">${x.st === 'got' ? '✓' : x.st === 'miss' ? '✗' : '?'}</span><span class="mm-b">${EL.mtext(x.body)}</span></li>`).join('')}</ul>` : ''}${mm.lines.map((l) => `<p class="mm-l">${esc(l)}</p>`).join('')}</div>`;

  /* a generated question, dressed as a one-part question */
  function fromGen(it) {
    const g = EL.gens[it.t]; if (!g) return null;
    const q = g(EL.rng(it.s)), d = EL.genLevel(q);
    return { d, t: it.t, gen: q, q: '', tm: d, p: [{ q: q.q, m: d, n: q.nums, e: q.expr, vars: q.vars, tol: q.tol, sf: q.sf, dp: q.dp, ord: q.ordered, diffConst: q.diffConst, a: q.a, steps: q.sol, how: q.how }] };
  }
  /* a one-part question keeps its part's fields at the top level */
  const one = (x) => ({ q: '', m: x.m, n: x.n, e: x.e, vars: x.vars, tol: x.tol, pm: x.pm, sf: x.sf, dp: x.dp, ord: x.ord, diffConst: x.diffConst, a: x.a, ms: x.ms, how: x.how });
  /* any item as { d, t, tm, q (stem), f, c, p: [parts] } */
  EL.qOf = (it) => {
    const x = it.k === 'bank' ? B.q[it.q] : fromGen(it); if (!x) return null;
    return x.p ? x : Object.assign({}, x, { p: [one(x)] });
  };
  /* one finished question: lesson progress, today's count, and the "My mistakes" set */
  EL.record = (it, s) => {
    const id = EL.itemLesson(it), ok = s.got === s.of || (s.of >= 4 && s.got / s.of >= 0.75);
    if (EL.byId[id]) {
      const [a, n] = EL.P.p[id] || [0, 0]; EL.P.p[id] = [a + (ok ? 1 : 0), n + 1];
      EL.P.h = EL.P.h || {}; (EL.P.h[id] = EL.P.h[id] || []).push(ok ? 1 : 0); if (EL.P.h[id].length > 12) EL.P.h[id].shift();
      EL.save(); EL.rev.add(id);
    }
    EL.act.answer(ok);
    const key = it.k === 'bank' ? { k: 'bank', q: it.q } : { k: 'gen', t: it.t, s: it.s };
    if (s.got < s.of) EL.sets.mistake(key); else EL.sets.fixed(key);
    return ok;
  };
  /* a typed inequality (x > 4, or 4 < x) must point the right way; a number on its own is read as the end value */
  const FLIP = { '<': '>', '>': '<', '≤': '≥', '≥': '≤' };
  const relWrong = EL.relWrong = (p, src) => {
    const want = EL.relOf && EL.relOf(p), m = want && /^(.*?)(<=|>=|=<|=>|≤|≥|<|>)/.exec(String(src)); if (!m) return false;
    let r = { '<=': '≤', '=<': '≤', '>=': '≥', '=>': '≥' }[m[2]] || m[2]; if (/\d/.test(m[1])) r = FLIP[r];
    return r !== want.r;
  };
  function checkPart(p, src) {
    src = String(src).trim(); if (!src) return false;
    if (p.e) {
      const s = EL.bareExpr(src, p);
      if (EL.sameExpr(s, p.e, p.vars || ['x'])) return !EL.formIssue(p, s);
      if (p.diffConst) { const f = EL.parse(s), g = EL.parse(p.e); if (!f || !g) return false; const d = []; for (const x of [0.4, 0.9, 1.3, 1.8]) { try { d.push(f({ x }) - g({ x })); } catch (e) { return false; } } return d.every((v) => isFinite(v) && Math.abs(v - d[0]) < 1e-6); }
      return false;
    }
    if (p.n && relWrong(p, src)) return false;
    if (p.n) return EL.checkNums({ nums: p.n, sf: p.sf, dp: p.dp, tol: p.tol, pm: p.pm, ordered: p.ord, q: p.q, a: p.a }, src);
    return false;
  }
  EL.checkPart = checkPart;
  const label = (i, n) => (n > 1 ? `(${String.fromCharCode(97 + i)})` : '');

  /* where the row has a sign to choose, the question need not say to type the end value */
  EL.askText = (p, boxed, t) => (boxed && EL.relOf(p) ? String(t).replace(/\s*Type the (?:boundary|end) value of \$[a-z]\$[^)]*\)\./, '') : t);

  /* mode: 'practise' (check as you go), 'test' (answers kept until the end), 'review' (marked, with mark schemes) */
  EL.qcard = function (host, it, o = {}) {
    const x = it.k === 'bank' ? B.q[it.q] : fromGen(it);
    if (!x) { host.innerHTML = '<p class="qc-miss">This question could not be found.</p>'; return null; }
    const lesson = EL.byId[x.t], parts = x.p || [one(x)], stem = x.q;
    const mode = o.mode || 'practise', st = o.state || { ans: parts.map(() => ''), got: parts.map(() => null), auto: parts.map(() => false), tries: parts.map(() => 0) };
    st.work = st.work || parts.map(() => '');
    const single = parts.length === 1;
    /* typed: answers typed and checked (o.typed, else every course but A Level); boxed: answer boxes (IGCSE) */
    const typed = o.typed != null ? !!o.typed : !(lesson && EL.selfOnly(lesson.b)), boxed = !!(lesson && EL.boxed(lesson.b));
    const autoP = (p) => typed && !!(p.n || p.e);
    /* the part with its question in full, so the feedback can read what was asked */
    const asked = (i) => Object.assign({}, parts[i], { q: [single ? stem : '', parts[i].q].filter(Boolean).join(' ') });
    st.box = st.box || parts.map(() => null);
    const rows = parts.map((p, i) => (autoP(p) ? EL.ansRow(asked(i), { id: `qi-${o.uid || ''}${i}`, boxed }) : null));
    const howOf = (p, i) => (rows[i].kind === 'boxes' ? EL.boxHow(p) : rows[i].kind === 'line' && p.e ? p.how || 'Use the keys for powers, roots and π. The line under the box shows how your answer reads.' : p.how || hintOf(p));
    const tidy = (s) => (boxed ? String(s || '').replace(/,? separated by commas/g, '') : s);
    /* worked on paper: "Type a, then b" is not needed */
    const say = (s) => (typed ? s : String(s || '').replace(/\s*\bType (?:[^.$]|\$[^$]*\$)*\.(?=\s|$)/g, ''));
    host.innerHTML = `
      <article class="qc lv${x.d}" aria-label="${esc(o.num || 'Question')}">
        <header class="qc-h">
          <span class="lv lv${x.d}">${EL.LEVEL[x.d]}</span>
          ${o.num ? `<span class="qc-n">${esc(o.num)}</span>` : ''}
          ${o.link !== false && lesson ? `<a class="qc-t" href="#t/${lesson.id}/learn">${esc(EL.num(lesson.id))} ${esc(lesson.title)}</a>` : ''}
          <span class="qc-mk">${x.tm} mark${x.tm > 1 ? 's' : ''}</span>
          ${x.c === 0 && lesson && (lesson.b === 'ig' || lesson.b === 'ic' || lesson.b === 'am') ? '<span class="qc-nc" title="In the exam, this would be on the non-calculator paper">Non-calculator</span>' : ''}
          <span class="qc-tools">${EL.tools ? EL.tools.buttons() : ''}${window.FreshReport ? '<button type="button" class="tb-b qc-rep" title="Report a mistake in this question"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 21V4.5M6 4.5h10.5l-1.8 3.75 1.8 3.75H6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/></svg><span>Report</span></button>' : ''}${o.save !== false ? `<button type="button" class="tb-b qc-save" aria-haspopup="true" title="Save to a question set"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 3.5h11v17l-5.5-4-5.5 4z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg><span>Save</span></button>` : ''}</span>
        </header>
        ${stem && !single ? `<div class="qc-stem">${EL.mtext(say(stem))}</div>` : ''}
        ${x.f ? `<figure class="qc-fig">${x.f}</figure>` : ''}
        ${x.h && mode !== 'test' ? `<details class="qc-hint"><summary>A hint</summary><div>${EL.mtext(x.h)}</div></details>` : ''}
        <ol class="qc-parts${single ? ' one' : ''}">${parts.map((p, i) => `
          <li class="qp" data-i="${i}">
            <div class="qp-q">${label(i, parts.length) ? `<span class="qp-l">${label(i, parts.length)}</span>` : ''}<div class="qp-t">${EL.mtext(EL.askText(asked(i), typed && boxed, say(single ? [stem, p.q].filter(Boolean).join(' ') : p.q)))}</div><span class="qp-m">[${p.m || 1}]</span></div>
            ${autoP(p) ? `<form class="qp-f${rows[i].kind === 'plain' ? '' : ' qa-f'}" autocomplete="off"><label class="sr" for="qi-${o.uid || ''}${i}">Answer${label(i, parts.length) ? ' to part ' + label(i, parts.length) : ''}</label>${rows[i].html}${mode === 'practise' ? '<button class="pill" type="submit">Check</button>' : ''}</form><label class="sr" for="qw-${o.uid || ''}${i}">Working</label><textarea class="q-work" id="qw-${o.uid || ''}${i}" rows="2" spellcheck="false" placeholder="Working, one step per line (optional: it can earn method marks)">${esc((st.work || [])[i] || '')}</textarea>${howOf(p, i) ? `<p class="qp-how">${esc(howOf(p, i))}</p>` : ''}` : mode === 'test' ? '<p class="qp-how">Work this part on paper. You will mark it yourself against the mark scheme at the end.</p>' : ''}
            <div class="qp-fb" aria-live="polite"></div>
            <div class="qp-ms" hidden></div>
            <div class="qp-self" hidden></div>
          </li>`).join('')}</ol>
        ${!typed && mode === 'practise' ? '<p class="qc-paper">Work it out on paper, then open the mark scheme and give yourself the marks you earned.</p>' : ''}
        ${mode === 'practise' ? `<footer class="qc-f"><button type="button" class="ax-link dark qc-show">${single && autoP(parts[0]) ? 'Show the answer' : 'Show the mark scheme'} ${chev}</button>${o.more !== false && X.like(x) ? `<button type="button" class="ax-link dark qc-more">More like this ${chev}</button>` : ''}${o.next ? `<button type="button" class="pill qc-next" hidden>${esc(o.next)}</button>` : ''}<p class="qc-score" aria-live="polite"></p></footer>` : ''}
        <span class="stamp" aria-hidden="true">∎</span>
      </article>`;
    const card = host.querySelector('.qc'), P = [...host.querySelectorAll('.qp')];
    const C = P.map((el, i) => (rows[i] ? rows[i].mount(el.querySelector('.qp-f'), st.box[i], st.ans[i]) : null));
    const msHtml = (p) => p.ms ? `<p class="ms-h">Mark scheme</p><ol class="ms">${p.ms.map((s) => `<li>${msLine(s)}</li>`).join('')}</ol>${p.a ? `<p class="ms-a">Answer: ${EL.tex(p.a)}</p>` : ''}${p.ms.some((s) => /\[d?[MAB]\d/.test(s)) ? MS_KEY : ''}`
      : `<p class="ms-h">Worked solution</p>${(p.steps || []).map((s) => `<div class="sol-l">${EL.tex(s, true)}</div>`).join('')}${p.a ? `<p class="ms-a">Answer: ${EL.tex(p.a)}</p>` : ''}`;
    const done = () => st.got.every((g) => g != null);
    const score = () => ({ got: st.got.reduce((s, g) => s + (g || 0), 0), of: x.tm, pending: st.got.filter((g) => g == null).length });
    let reported = false;
    function finish() {
      if (!done()) return;
      const s = score();
      if (mode === 'practise') {
        const sc = card.querySelector('.qc-score'); if (sc) sc.innerHTML = `<b>${s.got}</b> of ${s.of} mark${s.of > 1 ? 's' : ''}`;
        const nx = card.querySelector('.qc-next'); if (nx) { nx.hidden = false; nx.focus({ preventScroll: true }); }
        const sh = card.querySelector('.qc-show'); if (sh) sh.hidden = true;
        if (s.got === s.of) { card.classList.remove('won'); void card.offsetWidth; card.classList.add('won'); }
      }
      if (!reported) { reported = true; if (o.onDone) o.onDone(s, it); }
    }
    /* self-marking: 0 … m marks for a part */
    function selfMark(i) {
      const p = parts[i], box = P[i].querySelector('.qp-self'), m = p.m || 1;
      if (st.got[i] != null && st.auto[i]) return;
      box.hidden = false;
      box.innerHTML = `<span class="sm-k">Your marks for ${label(i, parts.length) ? 'part ' + label(i, parts.length) : 'this question'}</span><span class="sm-b" role="group">${Array.from({ length: m + 1 }, (_, k) => `<button type="button" data-k="${k}" aria-pressed="${st.got[i] === k}">${k}</button>`).join('')}</span>`;
      box.onclick = (e) => { const b = e.target.closest('button'); if (!b) return; st.got[i] = +b.dataset.k; box.querySelectorAll('button').forEach((z) => z.setAttribute('aria-pressed', z === b)); if (o.onChange) o.onChange(); finish(); };
    }
    /* the method marks the working earns when the answer is not right (never every mark: the answer is part of it) */
    function method(i) {
      const p = parts[i], el = P[i], w = el.querySelector('.q-work'); if (w) st.work[i] = w.value;
      const mm = EL.methodMarks(p, st.work[i], [stem, p.q].filter(Boolean).join(' '));
      if (mm.any && st.got[i] == null) st.got[i] = Math.min(mm.got, Math.max(0, (p.m || 1) - 1));
      return mmHtml(mm);
    }
    function reveal(i, why) {
      const p = parts[i], el = P[i];
      const ms = el.querySelector('.qp-ms'); ms.innerHTML = msHtml(p); ms.hidden = false;
      if (C[i]) C[i].lock();
      const btn = el.querySelector('.qp-f .pill'); if (btn) btn.disabled = true;
      const mh = autoP(p) ? method(i) : '';
      if (why || mh) el.querySelector('.qp-fb').innerHTML = (why || '') + mh;
      selfMark(i);
      if (st.got[i] != null) finish();
    }
    /* right first time earns every mark; right on the second try loses one */
    const right = (i, v) => {
      const p = parts[i], m = p.m || 1, second = st.tries[i] > 1, el = P[i], note = v ? EL.ansNote(p, v) : '';
      st.got[i] = second ? Math.max(0, m - 1) : m; st.auto[i] = true; el.classList.add('ok');
      el.querySelector('.qp-fb').innerHTML = `<p class="fb ok">${second ? `Right on the second try: ${st.got[i]} of ${m} mark${m > 1 ? 's' : ''}, because a second try costs one mark (an exam gives no second chance).` : `Right: ${m} mark${m > 1 ? 's' : ''}.`}${note}</p>`;
      if (C[i]) C[i].lock(); const b = el.querySelector('.qp-f .pill'); if (b) b.disabled = true;
      const ms = el.querySelector('.qp-ms'); ms.innerHTML = msHtml(p); ms.hidden = false;
    };
    if (mode === 'practise') {
      P.forEach((el, i) => {
        const f = el.querySelector('.qp-f'); if (!f) return;
        f.onsubmit = (e) => {
          e.preventDefault(); if (C[i].locked()) return; const v = C[i].value();
          if (!v) { if (C[i].partial()) el.querySelector('.qp-fb').innerHTML = '<p class="fb try">Fill in every box first.</p>'; return; }
          const un = tidy(EL.unread(asked(i), v));   /* a slip of typing does not use up a try */
          if (un) { el.querySelector('.qp-fb').innerHTML = `<p class="fb try">${un}</p>`; return; }
          st.ans[i] = v; st.box[i] = C[i].raw(); st.tries[i]++;
          if (checkPart(asked(i), v)) { right(i, v); finish(); return; }
          const why = tidy(EL.diagnose(asked(i), v));
          if (st.tries[i] >= 2) { reveal(i, `<p class="fb no">Not this time.${why ? ' ' + why : ''} Any method marks your working earned are counted below; check them against the mark scheme and change them if you need to.</p>`); if (o.onMiss) o.onMiss(i); }
          else el.querySelector('.qp-fb').innerHTML = `<p class="fb try">Not quite. ${why || 'Check your working.'} Try once more.</p>`;
        };
      });
      const sh = card.querySelector('.qc-show');
      sh.onclick = () => { P.forEach((el, i) => { if (st.got[i] == null || !st.auto[i]) reveal(i); }); sh.hidden = true; const pp = card.querySelector('.qc-paper'); if (pp) pp.hidden = true; if (o.onMiss && typed) o.onMiss(-1); };
      const nx = card.querySelector('.qc-next'); if (nx && o.onNext) nx.onclick = o.onNext;
      const mo = card.querySelector('.qc-more');
      if (mo) mo.onclick = async () => { const it2 = X.like(x); if (!it2) return; await EL.itemReady(it2); EL.qcard(host, it2, Object.assign({}, o, { state: undefined, focus: true })); host.scrollIntoView({ block: 'nearest', behavior: EL.reduced() ? 'auto' : 'smooth' }); };
    }
    if (mode === 'test') P.forEach((el, i) => { if (C[i]) { C[i].onInput(() => { st.ans[i] = C[i].value(); st.box[i] = C[i].raw(); if (o.onChange) o.onChange(); }); el.querySelector('.qp-f').onsubmit = (e) => e.preventDefault(); } const w = el.querySelector('.q-work'); if (w) w.addEventListener('input', () => { st.work[i] = w.value; if (o.onChange) o.onChange(); }); });
    /* after a test: answers checked, mark schemes out, the rest marked by hand */
    function mark() {
      P.forEach((el, i) => {
        const p = parts[i], a = autoP(p), m = p.m || 1;
        let mh = '';
        if (a && st.got[i] == null && checkPart(asked(i), st.ans[i])) { st.got[i] = m; st.auto[i] = true; }
        if (a && !st.auto[i]) { mh = method(i); if (st.got[i] == null) st.got[i] = 0; }
        if (a) { const why = !st.auto[i] && st.ans[i] ? tidy(EL.diagnose(asked(i), st.ans[i])) : ''; el.querySelector('.qp-fb').innerHTML = (st.auto[i] ? `<p class="fb ok">Right: ${m} mark${m > 1 ? 's' : ''}.</p>` : st.ans[i] ? `<p class="fb no">${C[i] && C[i].kind === 'boxes' ? 'Your answer is not right.' : `Your answer, ${esc(st.ans[i])}, is not right.`}${why ? ' ' + why : ''} Method marks your working earned are counted below; change them if you need to.</p>` : '<p class="fb no">No answer given.</p>') + mh; }
        const w = el.querySelector('.q-work'); if (w) w.disabled = true;
        if (st.auto[i]) el.classList.add('ok');
        const ms = el.querySelector('.qp-ms'); ms.innerHTML = msHtml(p); ms.hidden = false;
        if (C[i]) C[i].lock();
        if (!st.auto[i]) selfMark(i);
      });
      if (done()) finish();
    }
    if (mode === 'review') mark();
    /* reporting a mistake: the question's reference goes to the Mathematics contact form (../../fresh-tools.js) */
    const rp = card.querySelector('.qc-rep');
    if (rp) rp.onclick = () => FreshReport.open('mathematics', `Elements · ${lesson ? EL.num(lesson.id) + ' ' + lesson.title : x.t} · question ${it.k === 'bank' ? it.q : `${it.t}:${it.s}`}`);
    /* saving to a set */
    const sv = card.querySelector('.qc-save');
    if (sv) sv.onclick = (e) => { e.stopPropagation(); EL.saveMenu(sv, it.k === 'bank' ? { k: 'bank', q: it.q } : { k: 'gen', t: it.t, s: it.s }); };
    const first = card.querySelector('.q-in:not([disabled])');
    if (first && o.focus) first.focus({ preventScroll: true });
    return { card, state: st, score, done, mark, x, parts };
  };

  /* ---------- the "Save to a set" menu ---------- */
  let menu = null;
  EL.saveMenu = function (anchor, item) {
    if (menu) { menu.remove(); menu = null; }
    menu = document.createElement('div'); menu.className = 'svm'; menu.setAttribute('role', 'dialog'); menu.setAttribute('aria-label', 'Save to a set');
    const draw = () => {
      menu.innerHTML = `<p class="svm-h">Save to a set</p><ul>${EL.sets.all().map((s) => `<li><label><input type="checkbox" data-id="${s.id}"${EL.sets.holds(s.id, item) ? ' checked' : ''}> ${esc(s.name)} <small>${s.items.length}</small></label></li>`).join('')}</ul>
        <form class="svm-new"><label class="sr" for="svm-n">New set</label><input id="svm-n" placeholder="New set name" maxlength="60"><button class="pill small" type="submit">Add</button></form><a class="svm-all" href="#plan/sets">All my sets ${chev}</a>`;
      menu.querySelectorAll('input[type=checkbox]').forEach((c) => (c.onchange = () => { if (c.checked) EL.sets.add(c.dataset.id, item); else EL.sets.drop(c.dataset.id, item); EL.toast(c.checked ? 'Saved' : 'Removed'); }));
      menu.querySelector('.svm-new').onsubmit = (e) => { e.preventDefault(); const n = menu.querySelector('#svm-n').value.trim(); if (!n) return; const id = EL.sets.create(n); EL.sets.add(id, item); EL.toast('Saved to ' + n); draw(); };
    };
    draw(); document.body.appendChild(menu);
    const r = anchor.getBoundingClientRect(), w = 260;
    menu.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.right - w)) + 'px'; menu.style.top = (r.bottom + scrollY + 6) + 'px';
    const off = (e) => { if (menu && !menu.contains(e.target) && e.target !== anchor) { menu.remove(); menu = null; document.removeEventListener('pointerdown', off); } };
    setTimeout(() => document.addEventListener('pointerdown', off), 0);
    const first = menu.querySelector('input'); if (first) first.focus({ preventScroll: true });
  };
  /* a short message at the bottom of the screen */
  let toastT = 0;
  EL.toast = (msg) => {
    let t = document.getElementById('toast'); if (!t) { t = document.createElement('div'); t.id = 'toast'; t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
    t.textContent = msg; t.classList.add('in'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('in'), 1800);
  };
})();
