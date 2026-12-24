/* Elements — quick checks in the videos: a lesson's practice question with four answers to tap (as in Physics Bites).
   The wrong answers are the usual slips (the sign, a factor of 2, the reciprocal, a power of ten, out by one, the
   complementary probability, cut off instead of rounded), so a wrong tap says which slip it was.
   EL.mc.make(id, seed) → {q, a, sol, opts: [{x: TeX, ok, why}]} or null (a question that does not suit, e.g. an
   expression or several numbers); EL.mc.card(host, m, {onPick(right)}) draws it. Only numbers, in the answer's own form. */
(function () {
  const EL = (window.EL = window.EL || {});
  const near = (a, b) => Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(a), Math.abs(b));
  const ratio = (x, max) => { for (let q = 1; q <= max; q++) { const p = Math.round(x * q); if (near(p / q, x)) return [p, q]; } return null; };
  const neg0 = (s) => s.replace(/^-(0(\.0+)?)$/, '$1').replace(/^-/, '-');

  /* the form the answer is written in: whole number, fraction, multiple of π, standard form, or decimals */
  function formOf(q) {
    const a = String(q.a).trim(), h = String(q.how || '');
    let m;
    if ((m = /(\d+) decimal place/.exec(h))) return { k: 'dp', n: +m[1] };
    if ((m = /(\d+) significant/.exec(h))) return { k: 'sf', n: +m[1] };
    if ((m = /^(-?\d+(?:\.(\d+))?)\s*\\times\s*10\^\{?(-?\d+)\}?$/.exec(a))) return { k: 'std', n: (m[2] || '').length };
    if (/\\pi/.test(a)) return /\\sqrt|\\ln|\\log|e\^/.test(a) ? null : { k: 'pi' };
    if (/[a-z\\]/i.test(a.replace(/\\[dt]?frac/g, ''))) return null;
    if (/^-?\\[dt]?frac\{\d+\}\{\d+\}$|^-?\d+\/\d+$/.test(a)) return { k: 'frac' };
    if (/^-?\d+$/.test(a)) return { k: 'int' };
    if ((m = /^-?\d+\.(\d+)$/.exec(a))) return { k: 'dp', n: m[1].length };
    return null;
  }
  /* x written in that form, or null */
  function fmt(x, F) {
    if (!Number.isFinite(x) || Math.abs(x) > 1e12) return null;
    switch (F.k) {
      case 'int': return Number.isInteger(Math.round(x * 1e9) / 1e9) ? String(Math.round(x)) : null;
      case 'dp': return F.n > 8 ? null : neg0(x.toFixed(F.n));
      case 'sf': { if (x === 0) return null; const e = Math.floor(Math.log10(Math.abs(x))), d = F.n - 1 - e; return d > 8 ? null : neg0(d >= 0 ? x.toFixed(d) : String(Math.round(x / 10 ** -d) * 10 ** -d)); }
      case 'std': { if (x === 0) return null; let e = Math.floor(Math.log10(Math.abs(x))), m = +(x / 10 ** e).toFixed(Math.max(F.n, 2)); if (Math.abs(m) >= 10) { m /= 10; e++; } return `${m} \\times 10^{${e}}`; }
      case 'frac': { const r = ratio(x, 400); return r ? EL.frac(r[0], r[1]) : null; }
      case 'pi': {
        if (near(x, 0)) return '0';
        const r = ratio(x / Math.PI, 36); if (!r) return null;
        const [p, q] = r, s = p < 0 ? '-' : '', P = Math.abs(p) === 1 ? '' : Math.abs(p);
        return q === 1 ? `${s}${P}\\pi` : `${s}\\frac{${P}\\pi}{${q}}`;
      }
    }
    return null;
  }
  /* the usual slips, as values with what went wrong */
  function slips(v, F, id) {
    const out = [
      [-v, 'That has the wrong sign.'],
      [2 * v, 'That is twice the answer: a factor of 2 has gone wrong.'],
      [v / 2, 'That is half the answer: a factor of 2 has gone wrong.'],
      [Math.abs(v) > 0.05 && Math.abs(v) < 20 ? 1 / v : NaN, 'That is one over the answer: something has been turned upside down.'],
      [Math.abs(v) <= 20 ? v * v : NaN, 'That is the answer squared.'],
      [v > 0 ? Math.sqrt(v) : NaN, 'That is the square root of the answer: a square has been missed.'],
      [10 * v, 'That is ten times too big: a power of ten is out.'],
      [v / 10, 'That is ten times too small: a power of ten is out.']
    ];
    if (F.k === 'int') out.push([v + 1, 'That is out by one: check which ends are counted.'], [v - 1, 'That is out by one: check which ends are counted.']);
    if (v > 0 && v < 1 && /prob|cond|bin|norm|s1-|s2-|fs/.test(id)) out.push([1 - v, 'That is one minus the answer: the probability that it does not happen.']);
    if (F.k === 'dp' || F.k === 'sf') {
      const n = F.k === 'dp' ? F.n : F.n - 1 - Math.floor(Math.log10(Math.abs(v) || 1));
      if (n >= 0 && n <= 8) out.push([Math.trunc(v * 10 ** n) / 10 ** n, 'That is cut off, not rounded: look at the next digit.']);
    }
    return out;
  }

  const mc = (EL.mc = {});
  const memo = new Map();
  mc.make = function (id, seed) {
    const key = id + ':' + seed;
    if (memo.has(key)) return memo.get(key);
    let m = null;
    try { m = build(id, seed); } catch (e) { m = null; }
    memo.set(key, m);
    return m;
  };
  const shuffle = (a, r) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  /* up to three wrong answers from the candidates [TeX, why], none the same as the right one or each other */
  function pickWrong(cand, right, r) {
    const seen = new Set([norm(right)]), out = [];
    for (const [x, why] of cand) {
      if (out.length === 3) break;
      if (x == null || seen.has(norm(x))) continue;
      seen.add(norm(x)); out.push({ x, ok: false, why });
    }
    return out;
  }
  const norm = (x) => String(x).replace(/\s+/g, '');

  /* a single number in its own form (fraction, π, standard form, decimals) */
  function single(q, id, r) {
    const v = +q.nums[0], F = formOf(q);
    if (!F || !Number.isFinite(v)) return null;
    const right = fmt(v, F);
    if (right == null) return null;
    const cand = shuffle(slips(v, F, id).filter(([x]) => Number.isFinite(x) && !near(x, v)), r);
    /* the commonest slip first: the sign when the answer is negative; a sign slip last when nothing in it is negative */
    const sgn = (c) => (c[0] === -v ? (v < 0 ? -1 : /-|−/.test(q.q) ? 0 : 1) : 0);
    cand.sort((a, b) => sgn(a) - sgn(b));
    return { right, cand: cand.map(([x, why]) => [fmt(x, F), why]) };
  }

  /* the numbers of the answer as they stand in its TeX (x = −5 or x = −6, (3, −2), 74°, 232 m, −4 < x < −1):
     slips are put in their places, each number keeping its own decimals */
  function slotsOf(a, nums, sf) {
    const toks = [], re = /-?\d+(?:\.\d+)?/g;
    let m;
    while ((m = re.exec(a))) {
      const before = a.slice(0, m.index);
      if (/[\^_]\{?$|\\sqrt\{$|\\[dt]?frac\{$|\}\{$|[a-zA-Z]$/.test(before)) continue;
      toks.push({ i: m.index, s: m[0] });
    }
    const fits = (s, v) => { const d = (s.split('.')[1] || '').length; return Math.abs(+s - v) <= Math.max(0.5 * 10 ** -d, sf ? 0.0051 * Math.abs(v) : 0) + 1e-9; };
    const out = [];
    let j = 0;
    for (const v of nums) { while (j < toks.length && !fits(toks[j].s, v)) j++; if (j >= toks.length) return null; out.push({ ...toks[j], v: +v }); j++; }
    return out;
  }
  function put(a, slots, vals, sf) {
    let s = a;
    for (let k = slots.length - 1; k >= 0; k--) {
      const t = slots[k], d = (t.s.split('.')[1] || '').length, x = vals[k];
      if (!Number.isFinite(x)) return null;
      let w;
      if (sf && x) { const e = Math.floor(Math.log10(Math.abs(x))), dd = sf - 1 - e; w = dd > 0 ? x.toFixed(dd) : String(Math.round(x / 10 ** -dd) * 10 ** -dd); }
      else if (!d && !Number.isInteger(Math.round(x * 1e9) / 1e9)) return null;
      else w = d ? x.toFixed(d) : String(Math.round(x));
      s = s.slice(0, t.i) + neg0(w) + s.slice(t.i + t.s.length);
    }
    return s;
  }
  function several(q, id, r) {
    const a = String(q.a), nums = q.nums.map(Number), H = String(q.how || '') + ' ' + String(q.q);
    const sfm = /(\d+)\s*(?:significant|s\.\s?f\.)/i.exec(H), sf = sfm ? +sfm[1] : 0, sl = slotsOf(a, nums, sf);
    if (!sl || !nums.every(Number.isFinite)) return null;
    const v = sl.map((t) => t.v), k = v.length, int = sl.every((t) => !t.s.includes('.')), deg = /\\circ|°/.test(a);
    const all = (f) => v.map(f), one = k === 1;
    /* the range of angles the question asks for (0° to 360° unless it says) */
    const rg = /x\s*(?:\\le|<|≤)\s*(\d+)/.exec(String(q.q)), top = rg ? +rg[1] : 360;
    /* the order is part of the answer only for a point (x, y) or values with their own names (A = …, B = …) */
    const names = (a.match(/([A-Za-z]|\\[a-z]+)(_\{?\d\}?)?\s*=/g) || []).map((x) => x.replace(/\s|=/g, ''));
    const ordered = /x, ?y/.test(q.how || '') || /\bratio\b/i.test(q.q) || (names.length === k && new Set(names).size === k);
    /* no sign slips for angles or for amounts that cannot be negative (nothing in the question is) */
    const pos = v.every((x) => x >= 0) && (deg || !/-|−/.test(String(q.q).replace(/<[^>]*>/g, '')));
    /* a modulus, radius or length is never flipped */
    const keep = sl.map((t) => /(\|z\||\br|\bR|\|[^|]*\|)\s*=\s*$/.test(a.slice(Math.max(0, t.i - 12), t.i)));
    const flip = (i) => !keep[i] && v[i];
    const cand = pos || !v.some((x, i) => flip(i)) ? [] : [[v.map((x, i) => (flip(i) ? -x : x)), one ? 'That has the wrong sign.' : 'The signs are wrong.']];
    if (deg && one) cand.unshift([[180 - v[0]], 'That is 180° take away the answer: check which angle the question asks for.'], [[360 - v[0]], 'That is 360° take away the answer: check the direction you measure in.']);
    if (deg && k === 2) cand.unshift([[v[0], 180 - v[0]], 'The second angle is in the wrong quadrant: use the graph or the CAST diagram.'], [[v[0], v[0] + 180], 'The second angle is in the wrong quadrant: use the graph or the CAST diagram.'], [[v[0], 360 - v[0]], 'The second angle is in the wrong quadrant: use the graph or the CAST diagram.']);
    /* a confidence interval: the wrong width, or the 90% value of z */
    const ci = k === 2 && v[0] < v[1] && /confidence|interval/i.test(q.q) && !/<|\\le/.test(a);
    if (ci) { const m = (v[0] + v[1]) / 2, h = (v[1] - v[0]) / 2; cand.unshift([[m - h * 1.645 / 1.96, m + h * 1.645 / 1.96], 'That uses 1.645, the value of z for 90%, not 1.96 for 95%.'], [[m - 2 * h, m + 2 * h], 'That interval is twice as wide as it should be: check the standard error.'], [[m - h / 2, m + h / 2], 'That interval is half as wide as it should be: check the standard error.']); }
    if (k === 2 && ordered && !near(v[0], v[1])) cand.push([[v[1], v[0]], 'The two values are the wrong way round.']);
    if (k >= 2 && !pos) v.forEach((x, i) => { if (flip(i)) cand.push([v.map((y, j) => (j === i ? -y : y)), 'One of the values has the wrong sign.']); });
    if ((!deg || one) && !ci) cand.push([all((x) => 2 * x), 'That is twice the answer: a factor of 2 has gone wrong.'], [all((x) => x / 2), 'That is half the answer: a factor of 2 has gone wrong.'],
      [all((x) => 10 * x), 'That is ten times too big: a power of ten is out.']);
    /* one number: the other usual slips too (one over it, squared, its square root, ten times too small, 1 − p, cut off) */
    if (one && !deg) {
      const d = (sl[0].s.split('.')[1] || '').length, F = sf ? { k: 'sf', n: sf } : int ? { k: 'int' } : { k: 'dp', n: d };
      slips(v[0], F, id).forEach(([x, why]) => { if (x !== -v[0] && x !== 2 * v[0] && x !== v[0] / 2 && x !== 10 * v[0] && !(x === v[0] * v[0] && Math.abs(v[0]) > 20)) cand.push([[x], why]); });
    }
    /* a probability stays between 0 and 1 */
    const prob = v.every((x) => x >= 0 && x <= 1) && /probabilit|P\(|p-value|significance/i.test(q.q);
    if (prob) for (let i = cand.length - 1; i >= 0; i--) if (cand[i][0].some((x) => x < 0 || x > 1)) cand.splice(i, 1);
    const head = cand.slice(0, deg || ci ? 3 : 1), rest = shuffle(cand.slice(head.length), r);
    return { right: a, cand: head.concat(rest).filter(([w]) => !w.every((x, i) => near(x, v[i])) && !(deg && w.some((x) => x < 0 || x > top))).map(([w, why]) => [put(a, sl, w, sf), why]) };
  }

  /* an expression: one term's sign flipped, one number doubled, a power out by one, a term left out */
  function expr(q, r) {
    const a = String(q.a), eq = a.lastIndexOf('= '), pre = eq >= 0 ? a.slice(0, eq + 2) : '', body = eq >= 0 ? a.slice(eq + 2) : a;
    const terms = [];
    let d = 0, cur = '';
    for (let i = 0; i < body.length; i++) {
      const c = body[i];
      if ('({['.includes(c)) d++; else if (')}]'.includes(c)) d--;
      if (!d && (body.startsWith(' + ', i) || body.startsWith(' - ', i)) && cur.trim()) { terms.push(cur); cur = body[i + 1]; i += 2; continue; }
      cur += c;
    }
    terms.push(cur);
    const T = terms.map((t) => { t = t.trim(); const s = t[0] === '-' ? '-' : '+'; return { s, b: t.replace(/^[-+]\s*/, '') }; });
    if (T.some((t) => !t.b)) return null;
    const show = (L) => pre + L.map((t, i) => (i ? ` ${t.s} ` : t.s === '-' ? '-' : '') + t.b).join('');
    const right = show(T), cand = [];
    T.forEach((t, i) => { if (t.b !== 'c' && t.b !== '0') cand.push([show(T.map((u, j) => (j === i ? { ...u, s: u.s === '-' ? '+' : '-' } : u))), 'One term has the wrong sign.']); });
    T.forEach((t, i) => { const m = /^(\d+)(?!\.)/.exec(t.b); if (m && t.b !== 'c') cand.push([show(T.map((u, j) => (j === i ? { ...u, b: 2 * m[1] + u.b.slice(m[1].length) } : u))), 'One number is out by a factor of 2.']); });
    T.forEach((t, i) => { const m = /\^\{(-?\d+)\}/.exec(t.b); if (m) cand.push([show(T.map((u, j) => (j === i ? { ...u, b: u.b.replace(m[0], `^{${+m[1] + 1}}`) } : u))), 'A power is out by one.']); });
    if (T.length >= 3) T.forEach((t, i) => { if (i && t.b !== 'c') cand.push([show(T.filter((u, j) => j !== i)), 'A term has been left out.']); });
    return { right, cand: shuffle(cand, r) };
  }

  function build(id, seed) {
    const gen = EL.gens && EL.gens[id];
    if (!gen) return null;
    const q = gen(EL.rng(seed)), r = EL.rng(seed * 7 + 3);
    if (!q || !q.a) return null;
    let got = null;
    if (q.expr) got = expr(q, r);
    else if (Array.isArray(q.nums) && q.nums.length) got = several(q, id, r) || (q.nums.length === 1 && single(q, id, r));
    if (!got) return null;
    const wrong = pickWrong(got.cand, got.right, r);
    if (wrong.length < 2) return null;
    const opts = shuffle(wrong.concat([{ x: got.right, ok: true }]), r);
    const clean = String(q.q).replace(/\s*\(Type[^)]*\)\.?\s*$/, '').trim();
    return { q: clean, a: String(q.a), sol: q.sol || [], opts };
  }

  /* the card: tap one answer; it shows right or wrong at once, which slip a wrong one is, and the working */
  mc.card = function (host, m, o = {}) {
    const L = 'ABCD';
    host.innerHTML = `<div class="mcq" role="group" aria-label="Quick check">
      <p class="mcq-h">Quick check <span>tap an answer</span></p>
      <div class="mcq-q">${EL.mtext(m.q)}</div>
      <div class="mcq-opts">${m.opts.map((x, i) => `<button type="button" class="mcq-o" data-i="${i}"><span class="mcq-l">${L[i]}</span><span class="mcq-x">${EL.tex(x.x, false)}</span></button>`).join('')}</div>
      <div class="mcq-fb" aria-live="polite" hidden></div>
    </div>`;
    const btns = [...host.querySelectorAll('.mcq-o')], fb = host.querySelector('.mcq-fb');
    btns.forEach((b) => (b.onclick = () => {
      const pick = m.opts[+b.dataset.i];
      btns.forEach((x, i) => { x.disabled = true; if (m.opts[i].ok) x.classList.add('is-right'); });
      if (!pick.ok) b.classList.add('is-wrong');
      const work = m.sol.length ? `<details class="mcq-w"><summary>See the working</summary>${m.sol.map((s) => `<div class="mcq-s">${EL.tex(String(s), true)}</div>`).join('')}</details>` : '';
      const R = m.opts.find((x) => x.ok).x, ans = EL.tex(R, false) + (norm(R) !== norm(m.a) ? ` (${EL.tex(m.a, false)})` : '');
      fb.innerHTML = pick.ok ? `<p class="mcq-ok"><b>Right.</b> The answer is ${ans}.</p>${work}`
        : `<p class="mcq-no"><b>Not quite.</b> ${pick.why} The answer is ${ans}.</p>${work}`;
      fb.hidden = false;
      if (o.onPick) o.onPick(pick.ok);
    }));
    return { destroy() { host.innerHTML = ''; } };
  };
})();
