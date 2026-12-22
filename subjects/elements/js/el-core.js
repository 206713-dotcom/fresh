/* Elements — core: small helpers, a seeded random generator, an expression evaluator for checking answers,
   KaTeX rendering and the progress store. Everything else hangs off window.EL. */
(function () {
  const EL = (window.EL = window.EL || {});

  /* ---------- helpers ---------- */
  EL.$ = (s, r) => (r || document).querySelector(s);
  EL.$$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  EL.esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  EL.clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  EL.lerp = (a, b, t) => a + (b - a) * t;
  EL.ease = (t) => { t = EL.clamp(t, 0, 1); return t * t * (3 - 2 * t); };
  EL.easeOut = (t) => { t = EL.clamp(t, 0, 1); return 1 - Math.pow(1 - t, 3); };
  EL.reduced = () => window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- the screen: dark (the default) or white, chosen by the student and kept in this browser.
     The page head sets it before anything is drawn; changing it tells the drawings and the film (event 'el-theme'). ---------- */
  EL.theme = {
    get: () => (document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'),
    set(t) {
      const root = document.documentElement, meta = document.querySelector('meta[name="theme-color"]');
      if (t === 'light') root.dataset.theme = 'light'; else delete root.dataset.theme;
      try { localStorage.setItem('el-theme', t === 'light' ? 'light' : 'dark'); } catch (e) {}
      if (meta) meta.content = t === 'light' ? '#ffffff' : '#051634';
      document.dispatchEvent(new CustomEvent('el-theme', { detail: EL.theme.get() }));
    },
    toggle() { EL.theme.set(EL.theme.get() === 'light' ? 'dark' : 'light'); }
  };

  /* ---------- seeded random numbers (mulberry32) ---------- */
  EL.rng = function (seed) {
    let a = (seed >>> 0) || 1;
    const r = () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    r.int = (lo, hi) => lo + Math.floor(r() * (hi - lo + 1));
    r.nz = (lo, hi) => { let v = 0; while (v === 0) v = r.int(lo, hi); return v; };
    r.pick = (arr) => arr[Math.floor(r() * arr.length)];
    r.sign = () => (r() < 0.5 ? -1 : 1);
    return r;
  };

  /* ---------- numbers to TeX ---------- */
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
  EL.gcd = gcd;
  EL.frac = (p, q) => { if (q < 0) { p = -p; q = -q; } const g = gcd(p, q); p /= g; q /= g; return q === 1 ? String(p) : (p < 0 ? '-' : '') + `\\tfrac{${Math.abs(p)}}{${q}}`; };
  EL.round = (x, dp) => { const m = Math.pow(10, dp); return Math.round(x * m) / m; };
  EL.sig = (x, s) => (x === 0 ? 0 : Number(x.toPrecision(s)));
  /* a·x term with sign handling, e.g. term(-1,'x',true) → "- x" */
  EL.term = (c, v, first) => {
    if (c === 0) return '';
    const s = c < 0 ? '-' : first ? '' : '+';
    const a = Math.abs(c);
    const body = v ? (a === 1 ? v : a + v) : String(a);
    return (first ? s : ` ${s} `) + body;
  };
  EL.poly = (cs, v = 'x') => { /* cs from highest power down */
    const n = cs.length - 1; let out = '', first = true;
    cs.forEach((c, i) => { const p = n - i; if (!c) return; const vv = p === 0 ? '' : p === 1 ? v : `${v}^{${p}}`; out += EL.term(c, vv, first); first = false; });
    return out || '0';
  };

  /* ---------- expression evaluator (for typed answers) ----------
     Understands + − × ÷ ^, brackets, implicit multiplication (2x, 3(x+1), (x+1)(x-1)), the constants pi and e,
     and sin cos tan ln log sqrt exp abs. Returns a function of a variable map, or null if it cannot parse. */
  const FN = (EL.FN = { sin: Math.sin, cos: Math.cos, tan: Math.tan, ln: Math.log, log: Math.log10, sqrt: Math.sqrt, cbrt: Math.cbrt, exp: Math.exp, abs: Math.abs, sec: (x) => 1 / Math.cos(x), cosec: (x) => 1 / Math.sin(x), csc: (x) => 1 / Math.sin(x), cot: (x) => 1 / Math.tan(x), arcsin: Math.asin, arccos: Math.acos, arctan: Math.atan, sinh: Math.sinh, cosh: Math.cosh, tanh: Math.tanh });
  const fact = (x) => { if (x < 0 || x !== Math.floor(x) || x > 170) return NaN; let r = 1; for (let i = 2; i <= x; i++) r *= i; return r; };
  /* what a phone or a tidy typist writes, as the plain signs the reader knows: x², 2⁻¹, ½, 1½, {2x}, [x + 1], |x| */
  const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹', VULGAR = { '½': '1/2', '⅓': '1/3', '⅔': '2/3', '¼': '1/4', '¾': '3/4', '⅕': '1/5', '⅖': '2/5', '⅗': '3/5', '⅘': '4/5', '⅙': '1/6', '⅚': '5/6', '⅛': '1/8', '⅜': '3/8', '⅝': '5/8', '⅞': '7/8' };
  EL.norm = (src) => String(src).replace(/[×·⋅]/g, '*').replace(/÷/g, '/').replace(/[−–]/g, '-').replace(/π/g, 'pi').replace(/∛/g, 'cbrt').replace(/√/g, 'sqrt').replace(/\*\*/g, '^')
    .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+/g, (m) => { const t = [...m].map((c) => (c === '⁻' ? '-' : SUP.indexOf(c))).join(''); return t.length > 1 ? `^(${t})` : `^${t} `; })
    .replace(/(\d+)\s*([½⅓⅔¼¾⅕⅖⅗⅘⅙⅚⅛⅜⅝⅞])/g, (m, w, f) => `(${w}+${VULGAR[f]})`).replace(/[½⅓⅔¼¾⅕⅖⅗⅘⅙⅚⅛⅜⅝⅞]/g, (f) => `(${VULGAR[f]})`)
    .replace(/[{[]/g, '(').replace(/[}\]]/g, ')').replace(/\|([^|]+)\|/g, 'abs($1)');
  const INV = { sin: 'arcsin', cos: 'arccos', tan: 'arctan' }, WHOLE = /^(sqrt|cbrt|abs)$/;
  /* fns: another table of functions (the calculator passes one that works in degrees) */
  EL.parse = function (src, fns) {
    const FT = fns || FN, names = Object.keys(FT).sort((a, b) => b.length - a.length);
    /* spaces only separate (sec^2 4x), except between thousands (10 080) */
    const s = EL.norm(src).toLowerCase().trim().replace(/(\d)\s+(?=\d{3}(?!\d))/g, '$1');
    const tk = []; let i = 0, n0 = 0, gap = false;
    while (i < s.length) {
      if (tk.length > n0) { tk[n0].sp = gap; n0 = tk.length; gap = false; }
      const c = s[i];
      if (/\s/.test(c)) { gap = true; i++; continue; }
      if (/[0-9.]/.test(c)) { const m = /^(\d+\.?\d*|\.\d+)(e[+-]?\d+)?/.exec(s.slice(i)); if (!m) return null; tk.push({ t: 'n', v: parseFloat(m[0]) }); i += m[0].length; continue; }
      if (/[a-z]/.test(c)) {
        let j = i; while (j < s.length && /[a-z]/.test(s[j])) j++; let w = s.slice(i, j);
        /* split runs like "xy" or "2pix" into known names */
        while (w.length) {
          const f = names.find((k) => w.startsWith(k));
          if (f) { tk.push({ t: 'f', v: f }); w = w.slice(f.length); continue; }
          if (w.startsWith('pi')) { tk.push({ t: 'n', v: Math.PI, k: 'pi' }); w = w.slice(2); continue; }
          if (w[0] === 'e') { tk.push({ t: 'n', v: Math.E, k: 'e' }); w = w.slice(1); continue; }
          tk.push({ t: 'v', v: w[0] }); w = w.slice(1);
        }
        i = j; continue;
      }
      if ('+-*/^()!'.includes(c)) { tk.push({ t: c }); i++; continue; }
      return null;
    }
    if (tk.length > n0) tk[n0].sp = gap;
    /* insert implicit multiplication, but not after a function's power: sin^2 x, cos^-1(0.5) */
    const T = []; let bad = false;
    tk.forEach((k) => {
      const n = T.length, p = T[n - 1], fp = p && p.t === 'n' && n > 2 && ((T[n - 2].t === '^' && T[n - 3].t === 'f') || (n > 3 && T[n - 2].t === '-' && T[n - 3].t === '^' && T[n - 4].t === 'f'));
      if (!fp && p && (p.t === 'n' || p.t === 'v' || p.t === ')' || p.t === '!') && (k.t === 'n' || k.t === 'v' || k.t === 'f' || k.t === '(')) {
        if (p.t === 'n' && k.t === 'n' && !p.k && !k.k) bad = true;   /* two numbers with only a space between */
        T.push({ t: '*', imp: true });
      }
      T.push(k);
    });
    if (bad) return null;
    let p = 0;
    const peek = () => T[p], eat = (t) => (T[p] && T[p].t === t ? T[p++] : null);
    function expr() { let a = termP(); for (;;) { if (eat('+')) { const l = a, r = termP(); a = (v) => l(v) + r(v); } else if (eat('-')) { const l = a, r = termP(); a = (v) => l(v) - r(v); } else return a; } }
    function termP() { let a = unary(); for (;;) { if (eat('*')) { const l = a, r = unary(); a = (v) => l(v) * r(v); } else if (eat('/')) { const l = a, r = unary(); a = (v) => l(v) / r(v); } else return a; } }
    function unary() { if (eat('-')) { const a = unary(); return (v) => -a(v); } if (eat('+')) return unary(); return power(); }
    function power() { const b = post(); if (eat('^')) { const e = unary(); return (v) => Math.pow(b(v), e(v)); } return b; }
    function post() { let a = atom(); while (eat('!')) { const x = a; a = (v) => fact(x(v)); } return a; }
    /* a function without brackets takes a number with the letters written against it: cos 4x is cos(4x), sin 2πx is sin(2πx) */
    function arg(run) {
      const k = peek(); let a = power();
      if (run && k && k.t === 'n' && k.k !== 'e') while (T[p] && T[p].imp && T[p + 1] && !T[p + 1].sp && (T[p + 1].t === 'v' || T[p + 1].k === 'pi')) { p++; const l = a, r = power(); a = (v) => l(v) * r(v); }
      return a;
    }
    function atom() {
      const k = peek(); if (!k) throw 0;
      if (k.t === 'n') { p++; const c = k.v; return () => c; }
      if (k.t === 'v') { p++; const n = k.v; return (v) => { if (!(n in v)) throw 0; return v[n]; }; }
      if (k.t === 'f') {
        p++; let f = FT[k.v], pw = null;
        if (eat('^')) { if (eat('-')) { const one = eat('n'); if (!one || one.v !== 1 || !FT[INV[k.v]]) throw 0; f = FT[INV[k.v]]; } else pw = atom(); }
        const a = eat('(') ? (() => { const x = expr(); if (!eat(')')) throw 0; return x; })() : arg(!WHOLE.test(k.v));
        return pw ? (v) => Math.pow(f(a(v)), pw(v)) : (v) => f(a(v));
      }
      if (eat('(')) { const a = expr(); if (!eat(')')) throw 0; return a; }
      throw 0;
    }
    try { const f = expr(); if (p !== T.length) return null; return f; } catch (e) { return null; }
  };
  /* a typed list of values: "x = 2 or x = -3", "2, -3", "3/4", "sqrt(2)" */
  EL.values = function (src) {
    return String(src).split(/,|;|\bor\b|\band\b/i).map((piece) => piece.replace(/^[^=]*=/, '').trim()).filter(Boolean).map((piece) => {
      const f = EL.parse(piece); if (!f) return NaN; try { return f({}); } catch (e) { return NaN; }
    });
  };
  /* compare numbers as a set; tol is absolute, or relative for big numbers */
  EL.sameNums = function (got, want, tol = 1e-3) {
    if (got.length !== want.length || got.some((x) => !isFinite(x))) return false;
    const used = new Array(want.length).fill(false);
    return got.every((g) => { const j = want.findIndex((w, k) => !used[k] && Math.abs(g - w) <= Math.max(tol, Math.abs(w) * tol * 0.5)); if (j < 0) return false; used[j] = true; return true; });
  };
  /* two expressions agree at several random points (in the variables named). Every other point has its variables'
     signs chosen at random, so x and sqrt(x^2) (which is |x|) are told apart; a point where either side is undefined
     (ln of a negative number, say) is skipped, so 2ln x still matches ln(x^2) where both make sense. */
  EL.sameExpr = function (src, want, vars = ['x'], domain = [0.3, 2.7]) {
    const f = EL.parse(src), g = EL.parse(want); if (!f || !g) return false;
    const r = EL.rng(9157); let ok = 0;
    for (let k = 0; k < 16; k++) {
      const v = {}; vars.forEach((n) => { const m = domain[0] + r() * (domain[1] - domain[0]); v[n] = k % 2 && r() < 0.7 ? -m : m; });
      let a, b; try { a = f(v); b = g(v); } catch (e) { return false; }
      if (!isFinite(b) || !isFinite(a)) continue;
      if (Math.abs(a - b) > 1e-6 * Math.max(1, Math.abs(b))) return false; ok++;
    }
    return ok >= 6;
  };
  /* the numbers in a typed answer: "x = 2 or x = -3", "(1.5, -2)", "3.2 x 10^6", "45°". ps keeps each piece as typed */
  const UNIT = '(?:cm|mm|km|m|kg|mg|g|ml|cl|litres?|l|seconds?|secs?|s|minutes?|mins?|hours?|hrs?|h|days?|weeks?|months?|years?|yrs?|degrees?|deg|radians?|rads?|rad|dollars?|cents?|units?|people|students|ways|sides|terms|per)', UP = '(?:\\s*\\^?\\s*\\(?-?[1-3]\\)?)?';
  const UNITS = new RegExp(`([\\d)]|pi)\\s*(?:${UNIT}${UP}(?:\\s*/\\s*|\\s+|$))+$`, 'i');
  /* a unit typed after a number (30 cm^2, 4 m/s) or a dollar sign in front is left out: the paper prints it */
  const bare = (s) => s.replace(/^(\s*(?:[a-z]\s*=)?\s*-?)\s*(?:\$|£|€)\s*/i, '$1').replace(UNITS, '$1');
  EL.readNums = function (src, p) {
    const unwrap = (p) => {
      p = p.trim(); const n = (c) => p.split(c).length - 1;
      while (p[0] === '(' && n('(') > n(')')) p = p.slice(1).trim();
      while (p.slice(-1) === ')' && n(')') > n('(')) p = p.slice(0, -1).trim();
      return p;
    };
    /* standard form typed as 3.2 × 10^6, 3.2x10^-4 or 3.2*10^(6) reads as 3.2e6, so its figures can be counted */
    const std = (s) => s.replace(/\u2212/g, '-').replace(/(\d)\s*(?:[x\u00d7*]|\\times)\s*10\s*\^\s*\(?\s*([-+]?\d+)\s*\)?/gi, '$1e$2');
    /* 71.5% is 71.5 where the question works in percentages, otherwise 0.715 */
    const pct = (s) => { const m = /^(.*\d)\s*%$/.exec(s); if (!m) return s; if (!p || /%|per ?cent/i.test(`${p.q || ''} ${p.a || ''}`)) return m[1]; const v = Number(m[1]); return isFinite(v) ? String(+(v / 100).toPrecision(12)) : `(${m[1]})/100`; };
    /* 1 1/2 is one and a half; ±4 is 4 and -4 */
    const mixed = (s) => s.replace(/^(-?)\s*(\d+)\s+(\d+)\s*\/\s*(\d+)$/, '$1($2+$3/$4)');
    const PM = /±|\+\s*\/\s*-|^\s*\+\s*-/, pm = (s) => (PM.test(s) ? [s.replace(PM, '+').replace(/^\s*\+/, ''), s.replace(PM, '-')] : [s]);
    const ps = std(EL.norm(String(src).replace(/°/g, ''))).split(/,|;|\bor\b|\band\b/i).map((x) => unwrap(x.replace(/^[^=]*=/, '').replace(/^\s*[a-z]\s*[<>≤≥]=?|[<>≤≥]=?\s*[a-z]\s*$/i, ''))).flatMap(pm).map((x) => mixed(pct(bare(x).trim()))).filter(Boolean);
    const got = ps.map((p) => { const f = EL.parse(p); if (!f) return NaN; try { return f({}); } catch (e) { return NaN; } });
    return { ps, got };
  };
  /* the same, helped by how many answers there are. If the count is wrong, the usual other ways of writing them are tried:
     10,080 for one number, a product of primes for its factors, and values with only spaces, words or a colon between
     (3 10, x = 3 y = 10, 2 h 35 min, 07:45). The values typed are never changed. */
  EL.reading = function (p, src) {
    const want = (p.n || p.nums || []).length, base = EL.readNums(src, p), fine = (r) => r && r.got.length === want && r.got.every(isFinite);
    if (!want || fine(base)) return base;
    const s = EL.norm(src), alts = [() => EL.readNums(s.replace(/(\d),(?=\d{3}(?!\d))/g, '$1'), p)];
    if (/product of (?:its |their )?prime|prime factors/i.test(p.q || '')) alts.unshift(() => {
      const out = [];
      for (const f of s.replace(/^[^=]*=/, '').split(/[*x.,]/i)) { const m = /^\s*(\d+)\s*(?:\^\s*\(?\s*(\d+)\s*\)?)?\s*$/.exec(f); if (!m || +(m[2] || 1) > 20) return null; for (let k = 0; k < +(m[2] || 1); k++) out.push(m[1]); }
      return { ps: out, got: out.map(Number) };
    });
    if (want > 1) alts.push(() => {
      const t = s.replace(/(\d)[:.](?=\d\d\s*(?:$|[a-z]))/gi, /clock|time/i.test(p.q || '') ? '$1 ' : '$&');
      if (/[*/^+]|sqrt|pi|\d\s*-/i.test(t)) return null;
      const out = t.match(/-?\d+(?:\.\d+)?/g) || []; return { ps: out, got: out.map(Number) };
    });
    for (const f of alts) { const r = f(); if (fine(r)) return r; }
    return base;
  };
  /* is a typed numerical answer right? Every typed number must match one answer (in order when q.ordered).
     When the hint asks for significant figures or decimal places (q.sf, q.dp), a number counts if it was typed to
     at least that precision and rounds to the answer there; exact forms such as 3/4 or sqrt(2) must agree closely.
     Otherwise a number counts within q.tol (absolute, or relative for big numbers), an answer that ends (5040, 367.2)
     must be that number, and one that does not end may be given to 3 or more significant figures, as on the front of a
     Cambridge paper (0.357 for 5/14). Brackets round coordinates, "x =", units and degree signs are ignored. */
  EL.checkNums = function (q, src) {
    const { ps, got } = EL.reading(q, src), text = String(q.q || '');
    /* a repeated root may be typed once: x = -4 for (x + 4)^2 = 0 */
    const once = [...new Set(q.nums)], nums = !q.ordered && got.length === once.length ? once : q.nums;
    if (got.length !== nums.length || got.some((x) => !isFinite(x))) return false;
    const t = q.tol || 1e-3;
    const near = (p, g, w) => {
      const m = /^[-+]?(\d*)(?:\.(\d*))?(?:e[-+]?\d+)?$/i.exec(p.replace(/[\s()]/g, '')), digits = m ? m[1] + (m[2] || '') : '';
      const same = (a, b) => Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(b));
      /* an exact form (3/4, sqrt(2), 2pi) that agrees closely is right whatever precision is asked */
      if (!m) return Math.abs(g - w) <= 1e-9 + Math.abs(w) * 1e-6;
      /* q.pm: within plus or minus this much, for answers read from a graph or worked from rounded values */
      if (q.pm != null) return Math.abs(g - w) <= q.pm + 1e-9;
      /* to decimal places: exactly that many, as a mark scheme wants (3.10, not 3.1 or 3.097); an answer that is
         exactly a shorter number (x = -3, or 2.5) may be typed as it is */
      if (q.dp != null) { const want = EL.round(w, q.dp); if (same(w, want) && same(g, w)) return true; return (m[2] || '').length === q.dp && same(g, want); }
      /* to significant figures: at least that many, rounding to the answer (more accurate is fine) */
      if (q.sf) { const want = Number(w.toPrecision(q.sf)); if (same(w, want) && same(g, w)) return true; return digits.replace(/^0+/, '').length >= q.sf && same(Number(g.toPrecision(q.sf)), want); }
      if (Math.abs(g - w) <= 1e-9 + Math.abs(w) * 1e-9) return true;
      const ends = Math.abs(w * 1e4 - Math.round(w * 1e4)) < 1e-6;
      if (ends && t <= 1e-3) return Math.abs(g - w) <= t;
      if (Math.abs(g - w) <= Math.max(t, Math.abs(w) * t * 0.5)) return true;
      const sf = digits.replace(/^0+/, '').length;
      return t >= 1e-4 && sf >= 3 && !/irrational|all the (?:figures|digits)/i.test(text) && same(Number(w.toPrecision(Math.min(sf, 15))), g);
    };
    if (q.ordered) { if (!got.every((g, k) => near(ps[k], g, nums[k]))) return false; }
    else {
      const used = nums.map(() => false);
      if (!got.every((g, k) => { const j = nums.findIndex((w, i) => !used[i] && near(ps[k], g, w)); if (j < 0) return false; used[j] = true; return true; })) return false;
    }
    return !EL.numIssue(q, ps, got);
  };
  /* ---------- the form a number must take ----------
     The right value can still miss what was asked: a decimal for an exact answer, a fraction not cancelled, 20.9 × 10^6
     as standard form, or a copy of the surd the question wants simplified. Says what to change, or returns ''. */
  EL.numIssue = function (p, ps, got) {
    const q = String(p.q || ''), a = String(p.a || ''), dec = (s) => /^[-+]?\d*\.?\d+$/.test(s.replace(/[\s()]/g, '')), ends = (v) => Math.abs(v * 1e4 - Math.round(v * 1e4)) < 1e-6;
    const near = (g) => (p.n || p.nums || []).reduce((a, w) => (Math.abs(w - g) < Math.abs(a - g) ? w : a), Infinity);   /* the true value this one stands for */
    if (p.sf || p.dp != null || p.pm != null || /significant|decimal place/i.test(q)) return '';
    if (/\bexact|surd form|as a surd|as a square root|(?:multiple|terms) of \$?\\pi|in the form [^.]*\\(?:sqrt|pi)/i.test(q) && ps.some((s, k) => dec(s) && !ends(near(got[k])))) return EXACT;
    if (/\\[dt]?frac/.test(a) && !/\\sqrt|\\pi/.test(a) && /as a (?:single |simplified )?fraction|as a mixed number|fraction in its|lowest terms/i.test(q)) {
      if (ps.some((s, k) => dec(s) && !Number.isInteger(got[k]))) return 'The value is right, but the question asks for a fraction, not a decimal.';
      if (/simplest|lowest|simplif/i.test(q) && ps.some((s) => { const m = /(\d+)\)?\/\(?(\d+)/.exec(s.replace(/\s/g, '')); return m && gcd(+m[1], +m[2]) > 1; })) return 'The value is right, but the fraction can still be cancelled: divide the top and bottom by their highest common factor.';
    }
    if (p && (p.n || p.nums || []).length === 1 && /standard form/i.test(q) && !/ordinary number/i.test(q) && /\\times\s*10\^/.test(a) && !/^-?[1-9](?:\.\d+)?e[-+]?\d+$/i.test(ps[0].replace(/[\s()]/g, ''))) return 'The value is right, but it is not in standard form: write a number from 1 up to (not including) 10, then × 10 to a power, for example <b>3.6 x 10^7</b>.';
    if (/\\sqrt/.test(a) && /simplif|rationalis|simplest|in the form|as small as possible/i.test(q)) for (const s of ps.map((x) => normX(x))) {
      if (/\/(?:sqrt|\([^()]*(?:\([^()]*\))?[^()]*sqrt)/.test(s)) return 'The value is right, but there is still a root on the bottom: rationalise the denominator.';
      if (/\)\^|\)\*?\(/.test(s.replace(/sqrt\(?\d+\)?/g, 'R'))) return 'The value is right, but the brackets still need to be multiplied out and simplified.';
      const rads = [...s.matchAll(/sqrt\(?(\d+)/g)].map((m) => +m[1]);
      if (rads.some((n) => { for (let k = 2; k * k <= n; k++) if (n % (k * k) === 0) return true; return false; })) return 'The value is right, but the surd can still be simplified: take out the largest square factor.';
      if (rads.length !== new Set(rads).size) return 'The value is right, but there are like surds to collect.';
    }
    return '';
  };
  const EXACT = 'The value is right, but the question asks for an exact answer: leave it as a surd, a fraction or in terms of π, for example <b>sqrt(14) - 3</b> or <b>3/4</b>, not a decimal.';

  /* ---------- the form an answer must take ----------
     An expression can equal the answer and still not answer the question: (x + 2)(x + 3) equals x² + 5x + 6 but is not
     expanded, and a copy of the question is always "equal". formIssue reads what the question asks for (factorise,
     expand, simplify) and says why the typed form does not do it, or returns ''. Brackets of a function (sqrt(x)), of
     a power (x^(-1/2)) and around a lone number are not counted as brackets to expand. */
  const normX = (s) => EL.norm(s).toLowerCase().replace(/\s+/g, '');
  const FNAMES = /(?:arcsin|arccos|arctan|cosec|sinh|cosh|tanh|sqrt|cbrt|sin|cos|tan|sec|cot|csc|log|exp|abs|ln)(?=\()/g;
  /* the top-level pieces of s, split at + and - that are not signs (not first, not after ^ * / or an opening bracket) */
  function topSplit(s) {
    const out = []; let d = 0, cur = '';
    for (let i = 0; i < s.length; i++) {
      const c = s[i];
      if (c === '(' || c === '[') d++; else if (c === ')' || c === ']') d--;
      if (d === 0 && (c === '+' || c === '-') && i > 0 && !'^*/(['.includes(s[i - 1])) { out.push(cur); cur = c === '-' ? '-' : ''; continue; }
      cur += c;
    }
    out.push(cur); return out.filter((x) => x !== '' && x !== '+');
  }
  /* hide the brackets that are not there to be expanded: a function's, a power's, and one round a lone number */
  const hideBr = (s) => { let t = s; for (let k = 0; k < 4; k++) t = t.replace(FNAMES, '§').replace(/§\(([^()]*)\)/g, '§[$1]').replace(/\^\(([^()]*)\)/g, '^[$1]').replace(/\((-?[\d.]+(?:\/[\d.]+)?)\)/g, '[$1]'); return t; };
  /* a monomial: sign, a whole-number coefficient, then letters with powers (2x^2y, -x, 7) */
  const MONO = /^([+-]?)(\d*)((?:[a-z](?:\^\d+)?)*)$/;
  const monoOf = (t) => { const m = MONO.exec(t.replace(/\*/g, '')); if (!m) return null; const v = {}; (m[3].match(/[a-z](?:\^\d+)?/g) || []).forEach((x) => { v[x[0]] = (v[x[0]] || 0) + (x.length > 1 ? +x.slice(2) : 1); }); return { c: m[2] === '' ? 1 : +m[2], v }; };
  /* how many non-constant factors a product shows: x and each bracket with a letter in it count once, a power n times */
  function nFactors(s, vars) {
    let n = 0, d = 0, i = 0; const t = hideBr(s);
    while (i < t.length) {
      const c = t[i];
      if (c === '(' && d === 0) {
        let j = i, k = 0; for (; j < t.length; j++) { if (t[j] === '(') k++; else if (t[j] === ')') { k--; if (!k) break; } }
        const inner = t.slice(i + 1, j), pw = /^\^(\d+)/.exec(t.slice(j + 1));
        if (vars.some((v) => inner.includes(v))) n += pw ? +pw[1] : 1;
        i = j + 1 + (pw ? pw[0].length : 0); continue;
      }
      if (vars.includes(c)) { const pw = /^\^(\d+)/.exec(t.slice(i + 1)); n += pw ? +pw[1] : 1; i += 1 + (pw ? pw[0].length : 0); continue; }
      i++;
    }
    return n;
  }
  /* TeX of a written answer as typed: \dfrac{a}{b} → (a)/(b), x^{2} → x^(2) */
  EL.texToTyped = (t) => { let x = String(t || ''); for (let k = 0; k < 4; k++) x = x.replace(/\\[dt]?frac\{([^{}]*)\}\{([^{}]*)\}/g, '($1)/($2)').replace(/\\sqrt\{([^{}]*)\}/g, 'sqrt($1)').replace(/\^\{([^{}]*)\}/g, '^($1)').replace(/_\{[^{}]*\}/g, ''); return x.replace(/\\left|\\right/g, '').replace(/\\(?:text|mathrm|operatorname)\{([^{}]*)\}/g, '$1').replace(/\\(?:times|cdot)/g, '*').replace(/\\pi/g, 'pi').replace(/\\(ln|sin|cos|tan|sec|cot|log|exp)/g, '$1').replace(/\\[,;:! ]/g, '').replace(/[{}]/g, '').replace(/\s+/g, ''); };
  EL.formIssue = function (p, src) {
    const q = String(p.q || ''), vars = p.vars || ['x'];
    const t = normX(src).replace(/^[a-z](\([a-z]\))?=/, '');
    const asks = /\bfactori[sz]/i.test(q) ? 'factorise' : /\b(expand|multiply out)\b/i.test(q) ? 'expand' : /\bsimplify\b/i.test(q) ? 'simplify' : '';
    if (!asks || !t) return '';
    const want = p.a ? normX(EL.texToTyped(p.a)).replace(/^[a-z](\([a-z]\))?=/, '') : '';
    if (asks === 'factorise') {
      const body = t.replace(/^-/, '');
      if (topSplit(hideBr(body)).length > 1) return 'Factorise it: write it as a product, such as (x + a)(x + b), not as a sum of terms.';
      if (!/\(/.test(hideBr(body))) return want && /\(/.test(want) ? 'Write it as a product of brackets.' : '';
      /* a bracket that can still be divided by a number or a letter */
      const H = hideBr(body); let d = 0, st = -1;
      for (let i = 0; i < H.length; i++) {
        if (H[i] === '(') { if (!d) st = i; d++; } else if (H[i] === ')') { d--; if (!d) {
          const inner = H.slice(st + 1, i), terms = topSplit(inner); if (terms.length < 2) continue;
          const ms = terms.map(monoOf); if (ms.some((m) => !m)) continue;
          const g = ms.reduce((a, m) => EL.gcd(a, m.c), 0);
          if (g > 1) return `Not fully factorised: take the common factor ${g} out of (${inner.replace(/\[/g, '(').replace(/\]/g, ')')}).`;
          const common = vars.filter((v) => ms.every((m) => m.v[v]));
          if (common.length) return `Not fully factorised: take the common factor ${common.join('')} out of (${inner.replace(/\[/g, '(').replace(/\]/g, ')')}).`;
        } }
      }
      if (want && /\(/.test(want) && nFactors(body, vars) < nFactors(want.replace(/^-/, ''), vars)) return 'Not fully factorised: one of your factors can be factorised again.';
      return '';
    }
    const polyWant = !want || !/[()]/.test(hideBr(want).replace(/\[[^\]]*\]/g, ''));
    if (asks === 'expand' || polyWant) {
      const H = hideBr(t);
      if (/[()]/.test(H.replace(/\[[^\]]*\]/g, ''))) return asks === 'expand' ? 'Expand it: multiply out every bracket and collect like terms.' : 'Simplify it fully: there should be no brackets left.';
      const terms = topSplit(H), sigs = terms.map((x) => { const m = monoOf(x.replace(/\[[^\]]*\]/g, '')); return m ? Object.keys(m.v).sort().map((k) => k + m.v[k]).join('') : null; });
      if (terms.some((x) => vars.some((v) => (x.replace(/\[[^\]]*\]|§/g, '').match(new RegExp(v, 'g')) || []).length > 1))) return 'Simplify fully: each term should have each letter once, with its powers combined.';
      const seen = new Set(); for (const g of sigs) { if (g == null) continue; if (seen.has(g)) return 'Collect like terms: two of your terms are the same kind.'; seen.add(g); }
      return '';
    }
    /* a fraction or a function: no bracket left raised to a power, and no more letters than the simplest form needs */
    if (/\)\^/.test(hideBr(t)) && !(want && /\)\^/.test(hideBr(want)))) return 'Simplify it fully: work out the power of the bracket.';
    const count = (x) => { const y = x.replace(FNAMES, '').replace(/pi|e(?![a-z])/g, ''); return vars.reduce((n, v) => n + (y.match(new RegExp(v, 'g')) || []).length, 0); };
    return want && count(t) > count(want) ? 'Simplify it fully: it can still be cancelled or combined further.' : '';
  };

  /* ---------- why an answer is wrong ----------
     When a typed answer is marked wrong, look for the slip that most often explains it and name it in a sentence, as a
     teacher would: a missing answer, a decimal where an exact form is asked, the order, rounding or precision, a sign,
     a power of ten, degrees for radians, a reciprocal, a factor of 2, a square or a square root, the complementary
     probability, a count out by one. It names the cause without giving the answer away. Returns '' when no single
     slip explains it. p: { n (numbers) or e (an expression), vars, sf, dp, tol, ord, q (the question) } */
  const WORDS = ['no', 'one', 'two', 'three', 'four', 'five', 'six'];
  const nw = (n) => WORDS[n] || String(n);
  const decs = (s) => { const m = /\.(\d+)/.exec(String(s).replace(/e[-+]?\d+$/i, '')); return m ? m[1].length : 0; };
  const sigs = (s) => String(s).replace(/^[-+]/, '').replace(/e[-+]?\d+$/i, '').replace('.', '').replace(/^0+/, '').length;
  /* can every typed value be paired with a different wanted value so that ok(g, w) holds? */
  const pairUp = (got, want, ok) => { const used = want.map(() => false); return got.every((g) => { const j = want.findIndex((w, i) => !used[i] && ok(g, w)); if (j < 0) return false; used[j] = true; return true; }); };
  const niceK = (k) => {
    if (Math.abs(k - Math.round(k)) < 1e-6) return String(Math.round(k));
    for (const d of [2, 3, 4, 5, 6, 8, 9, 10, 12]) { const n = k * d; if (Math.abs(n - Math.round(n)) < 1e-6) return `${Math.round(n)}/${d}`; }
    return k.toPrecision(3);
  };
  function diagExpr(p, src) {
    const s = EL.bareExpr(src, p).replace(/\+\s*c\s*$/i, '');
    const f = EL.parse(s), g = EL.parse(p.e);
    if (!f) return 'I could not read that expression. Use ^ for powers and brackets where needed, for example <b>3x^2 - 2x + 1</b> or <b>sqrt(x + 1)</b>.';
    if (!g) return '';
    const vars = p.vars || ['x'], r = EL.rng(4421), pts = [];
    for (let k = 0; k < 16; k++) {
      const v = {}; vars.forEach((n) => { const m = 0.3 + r() * 2.4; v[n] = k % 2 ? -m : m; });
      let a, b; try { a = f(v); b = g(v); } catch (e) { continue; }
      if (isFinite(a) && isFinite(b)) pts.push([a, b, k % 2]);
    }
    if (pts.length < 4) return '';
    const eq = (a, b) => Math.abs(a - b) <= 1e-6 * Math.max(1, Math.abs(b)), all = (fn) => pts.every(([a, b]) => fn(a, b));
    if (all((a, b) => eq(a, -b))) return 'Check the signs: your expression is the negative of the answer.';
    const pos = pts.filter((t) => !t[2]);
    if (pos.length >= 3 && pos.every(([a, b]) => eq(a, b))) return 'This only agrees for positive values. Check the signs inside roots and squares: for example, √(x²) is |x|, not x.';
    const k0 = pts.find(([a, b]) => Math.abs(b) > 1e-6);
    if (k0) { const k = k0[0] / k0[1]; if (isFinite(k) && Math.abs(k - 1) > 1e-6 && all((a, b) => eq(a, k * b))) return `Your expression is ${niceK(k)} times the answer. Check the number in front: a missing ½, or forgetting to divide by the new power?`; }
    const d0 = pts[0][0] - pts[0][1];
    if (Math.abs(d0) > 1e-6 && all((a, b) => eq(a - b, d0))) return 'It differs from the answer only by a constant: check the constant term.';
    return '';
  }
  /* an answer that could not be read is a slip of typing, not a wrong answer: this says how to type it, and it does not
     use up a try. Returns '' when the answer was read. */
  EL.unread = function (p, src) {
    src = String(src || '').trim(); if (!src || !p) return '';
    if (p.e) {
      const s = EL.bareExpr(src, p), f = EL.parse(s), v = {}; (p.vars || ['x']).forEach((n) => { v[n] = 1.7; });
      const t = s.replace(/(e|exp|\d)\s*\^\s*(-?\s*\d*\.?\d+\s*[a-z])(?![a-z])/gi, '$1^($2)');
      if (t !== s && EL.sameExpr(t, p.e, p.vars || ['x'])) return 'Put the whole power in brackets, for example <b>e^(2x)</b>: without them only the number is in the power.';
      if (!f) return diagExpr(p, src);
      try { f(v); } catch (e) { return `Use only the letter${(p.vars || ['x']).length > 1 ? 's' : ''} <b>${(p.vars || ['x']).join(', ')}</b> in your answer.`; }
      return '';
    }
    if (!(p.n || []).length) return '';
    const { got } = EL.reading(p, src);
    return !got.length || got.some((g) => Number.isNaN(g)) ? UNREAD : '';
  };
  const UNREAD = 'I could not read that answer. Type numbers such as <b>2.5</b>, <b>-3</b>, <b>3/4</b> or <b>sqrt(2)</b>, separated by commas.';
  /* the expression after a name for it: y =, f(x) =, f^-1(x) =, f'(x) =, y' =, dy/dx =, T_n =, nth term = */
  EL.bareExpr = (src, p) => { const s = String(src).replace(/^\s*(?:d\s*y\s*\/\s*d\s*x|n\s*\^?\s*(?:th|\(th\))\s*term|[a-z](?:_?[({]?[a-z0-9][)}]?)?'{0,2}(?:\s*\^?\s*[({]?\s*(?:-|⁻)\s*(?:1|¹)\s*[)}]?)?\s*(?:\(\s*[a-z]\s*\))?)\s*=/i, ''); return p && p.diffConst ? s.replace(/\+\s*[ck]\s*$/i, '') : s; };
  EL.diagnose = function (p, src) {
    src = String(src || '').trim(); if (!src || !p) return '';
    if (p.e) {
      const s0 = EL.bareExpr(src, p);
      if (EL.sameExpr(s0, p.e, p.vars || ['x'])) { const f = EL.formIssue(p, s0); if (f) return f; }
      return diagExpr(p, src);
    }
    const want = (p.n || []).filter(Number.isFinite); if (!want.length) return '';
    if (EL.relWrong && EL.relWrong(p, src) && EL.checkNums({ nums: p.n, sf: p.sf, dp: p.dp, tol: p.tol, pm: p.pm }, src)) return 'Right number, wrong sign: check which way it points. Multiplying or dividing by a negative number turns the sign round, and ≤ or ≥ includes the end value.';
    const { ps, got } = EL.reading(p, src), q = String(p.q || '');
    if (!got.length || got.some((g) => !isFinite(g))) return UNREAD;
    if (got.length < want.length) return `There are ${nw(want.length)} answers to find, and you gave ${nw(got.length)}.` + (want.length === 2 && /=\s*0\s*\$/.test(q) ? ' An equation like this usually has two solutions.' : '');
    if (got.length > want.length) return `Only ${nw(want.length)} answer${want.length > 1 ? 's are' : ' is'} wanted, and you gave ${nw(got.length)}.`;
    const near = (a, b, t = 6e-3) => Math.abs(a - b) <= Math.max(t * Math.abs(b), 1e-9) || (p.dp != null && Math.abs(a - b) <= 0.51 * Math.pow(10, -p.dp)) || (p.sf && Math.abs(a - b) <= 0.51 * Math.pow(10, Math.floor(Math.log10(Math.abs(b) || 1)) - p.sf + 1));
    /* the right value rounded too soon: 3.2 when 3.18 (2 d.p.) is asked */
    const coarse = (k, w) => { const s = ps[k], g = got[k]; if (p.dp != null && decs(s) < p.dp) return Math.abs(EL.round(w, decs(s)) - g) < 1e-9 * Math.max(1, Math.abs(w)); if (p.sf && sigs(s) < p.sf) return Math.abs(EL.sig(w, sigs(s)) - g) < 1e-9 * Math.max(1, Math.abs(w)); return false; };
    const idx = got.map((g, k) => k);
    if (idx.some((k) => want.some((w) => coarse(k, w))) && pairUp(idx, want, (k, w) => near(got[k], w) || coarse(k, w))) return `Nearly: give your answer to ${p.dp != null ? `${p.dp} decimal place${p.dp === 1 ? '' : 's'}` : `${p.sf} significant figures`}.`;
    /* the right values, written differently */
    if (pairUp(got, want, (g, w) => near(g, w))) {
      const form = pairUp(got, want, (g, w) => near(g, w, 1e-9)) ? EL.numIssue(p, ps, got) : '', exact = (p.tol != null && p.tol < 1e-4) || /exact|surd|simplest form|in the form|in terms of|fraction/i.test(q);
      if (form) return form;
      if (exact && ps.every((s) => /^[-+]?\d*\.\d+$/.test(s.replace(/\s/g, '')))) return EXACT;
      if (p.ord && !got.every((g, k) => near(g, want[k]))) return 'Right values, wrong order: type them in the order the question asks for.';
      if (p.dp != null && ps.some((s) => decs(s) < p.dp)) return `Nearly: give your answer to ${p.dp} decimal place${p.dp === 1 ? '' : 's'}.`;
      if (p.dp != null && ps.some((s) => decs(s) > p.dp)) return `Right value, but round it to ${p.dp} decimal place${p.dp === 1 ? '' : 's'}: the question asks for exactly that many.`;
      if (p.sf && ps.some((s) => sigs(s) < p.sf)) return `Nearly: give your answer to ${p.sf} significant figures.`;
      const trunc = got.some((g) => want.some((w) => { const k = p.dp != null ? p.dp : p.sf ? p.sf - 1 - Math.floor(Math.log10(Math.abs(w) || 1)) : null; if (k == null) return false; const m = Math.pow(10, k), t = Math.trunc(w * m) / m; return Math.abs(g - t) < 1e-9 * Math.max(1, Math.abs(t)) && Math.abs(EL.round(w, k) - t) > 1e-12; }));
      if (trunc) return 'That is cut off, not rounded: look at the next digit, and round up if it is 5 or more.';
      return 'Very close, but the last figure is out. Keep full accuracy in your working and round only at the very end.';
    }
    if (pairUp(got, want, (g, w) => near(Math.abs(g), Math.abs(w)))) {
      const n = got.filter((g) => !want.some((w) => near(g, w))).length, L = got.length;
      const who = n === L ? (L === 1 ? 'it has' : L === 2 ? 'both have' : 'they all have') : n === 1 ? 'one value has' : `${nw(n)} values have`;
      const fx = /=\s*0\s*\$/.test(q) && want.length > 1 ? ' Remember that a factor (x + a) gives the solution x = −a.' : '';
      return `Check the signs: the sizes are right, but ${who} the wrong sign.${fx}`;
    }
    const test = (fn) => pairUp(got, want, (g, w) => near(g, w) || fn(g, w));
    const tenK = (() => { for (let k = -6; k <= 6; k++) if (k && test((g, w) => near(g, w * Math.pow(10, k)))) return k; return 0; })();
    if (tenK) return Math.abs(tenK) === 2 && /%|per ?cent/i.test(q) ? 'Out by a factor of 100: check whether the answer should be a percentage or a decimal.' : `The digits look right, but the size is out by a factor of ${Math.pow(10, Math.abs(tenK)).toLocaleString('en-GB')}. Check the units (cm or m? g or kg?) and the place value.`;
    if (test((g, w) => near(g, (w * 180) / Math.PI))) return 'That looks like an answer in degrees, but this one is in radians.';
    if (test((g, w) => near(g, (w * Math.PI) / 180))) return 'That looks like an answer in radians, but this one is in degrees. Check your calculator is in degree mode.';
    if (test((g, w) => Math.abs(w) !== 1 && w !== 0 && near(g, 1 / w))) return 'That is the reciprocal of the answer: check which quantity goes on top of the fraction.';
    if (test((g, w) => w !== 0 && (near(g, 2 * w) || near(g, w / 2)))) return 'Out by a factor of 2: look for a missing ½ or 2, as in ½bh, ½mv² or the 2a in the quadratic formula.';
    if (test((g, w) => w > 0 && w !== 1 && near(g, w * w))) return 'That is the square of the answer: did you forget the square root?';
    if (test((g, w) => w > 0 && w !== 1 && near(g, Math.sqrt(w)))) return 'That is the square root of the answer: did you forget to square?';
    if (test((g, w) => w > 0 && w < 1 && Math.abs(w - 0.5) > 1e-9 && near(g, 1 - w))) return 'That is the probability of the opposite event: you need 1 minus it.';
    if (test((g, w) => Number.isInteger(w) && Number.isInteger(g) && Math.abs(w) >= 2 && Math.abs(g - w) === 1)) return 'Out by one: check whether the first and last values should be counted.';
    const right = got.filter((g) => want.some((w) => near(g, w))).length;
    if (right && got.length > 1) return `${right === 1 ? 'One' : nw(right)[0].toUpperCase() + nw(right).slice(1)} of your values ${right === 1 ? 'is' : 'are'} right; check the other${got.length - right > 1 ? 's' : ''}.`;
    return '';
  };
  /* a right answer that could be written better: zeros the precision asks for (3.10, not 3.1), or more figures than asked */
  EL.ansNote = function (p, src) {
    if (p && p.diffConst && !/\+\s*[ck]\s*$/i.test(src)) return ' On paper, finish it with <b>+ c</b>: the mark for the answer needs it.';
    if (!p || !p.n || (p.dp == null && !p.sf)) return '';
    const { ps, got } = EL.reading(p, src), out = [];
    ps.forEach((s, k) => {
      const g = got[k]; if (!isFinite(g)) return;
      const w = p.n.find((x) => (p.dp != null ? Math.abs(EL.round(x, p.dp) - EL.round(g, p.dp)) < 1e-9 : Math.abs(EL.sig(x, p.sf) - EL.sig(g, p.sf)) < 1e-9 * Math.max(1, Math.abs(x)))); if (w == null) return;
      const exact = Math.abs(w - g) < 1e-9 * Math.max(1, Math.abs(w));
      if (p.dp != null && decs(s) < p.dp && !exact) out.push(EL.round(g, p.dp).toFixed(p.dp));
      else if (p.dp != null && decs(s) > p.dp) out.push(EL.round(g, p.dp).toFixed(p.dp));
      else if (p.sf && sigs(s) < p.sf && !exact) { const t = Math.abs(g).toPrecision(p.sf); if (!/e/.test(t)) out.push((g < 0 ? '-' : '') + t); }
    });
    if (!out.length) return '';
    return ` To ${p.dp != null ? `${p.dp} decimal place${p.dp === 1 ? '' : 's'}` : `${p.sf} significant figures`}, write it as <b>${out.map(EL.esc).join(', ')}</b>.`;
  };

  /* ---------- maths rendering ---------- */
  EL.tex = (t, display) => { try { return katex.renderToString(t, { displayMode: !!display, throwOnError: false, strict: false }); } catch (e) { return EL.esc(t); } };
  /* render $…$ and $$…$$ inside a string of HTML */
  EL.mtext = (s) => String(s).replace(/\\\$/g, '\u0001').replace(/\$\$([^$]+)\$\$/g, (m, t) => EL.tex(t.replace(/\u0001/g, '\\$'), true)).replace(/\$([^$]+)\$/g, (m, t) => EL.tex(t.replace(/\u0001/g, '\\$'), false)).replace(/\u0001/g, '$');

  /* ---------- progress, kept in this browser only ----------
     el-learn = { w: {topic: seconds watched}, r: {topic: 1}, p: {topic: [right, tried]}, last: topic, days: [yyyy-mm-dd] } */
  const KEY = 'el-learn';
  let P;
  try { P = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { P = {}; }
  P.w = P.w || {}; P.r = P.r || {}; P.p = P.p || {}; P.days = P.days || [];
  EL.P = P;
  EL.save = () => {
    const d = new Date().toISOString().slice(0, 10);
    if (P.days[P.days.length - 1] !== d) { P.days.push(d); if (P.days.length > 60) P.days.shift(); }
    try { localStorage.setItem(KEY, JSON.stringify(P)); } catch (e) {}
  };
  /* a topic is "proved" (∎) once its lecture or notes are done and at least 8 practice answers are 80 % right */
  EL.state = (id) => {
    const [ok, tried] = P.p[id] || [0, 0];
    const studied = !!P.r[id] || (P.w[id] || 0) > 300;
    if (studied && tried >= 8 && ok / tried >= 0.8) return 'qed';
    if (studied || tried) return 'begun';
    return 'new';
  };
})();
