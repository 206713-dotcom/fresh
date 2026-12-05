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
  /* fns: another table of functions (the calculator passes one that works in degrees) */
  EL.parse = function (src, fns) {
    const FT = fns || FN, names = Object.keys(FT).sort((a, b) => b.length - a.length);
    const s = String(src).toLowerCase().replace(/\s+/g, '').replace(/[×·]/g, '*').replace(/÷/g, '/').replace(/[−–]/g, '-').replace(/π/g, 'pi').replace(/∛/g, 'cbrt').replace(/√/g, 'sqrt').replace(/\*\*/g, '^');
    const tk = []; let i = 0;
    while (i < s.length) {
      const c = s[i];
      if (/[0-9.]/.test(c)) { const m = /^(\d+\.?\d*|\.\d+)(e[+-]?\d+)?/.exec(s.slice(i)); tk.push({ t: 'n', v: parseFloat(m[0]) }); i += m[0].length; continue; }
      if (/[a-z]/.test(c)) {
        let j = i; while (j < s.length && /[a-z]/.test(s[j])) j++; let w = s.slice(i, j);
        /* split runs like "xy" or "2pix" into known names */
        while (w.length) {
          const f = names.find((k) => w.startsWith(k));
          if (f) { tk.push({ t: 'f', v: f }); w = w.slice(f.length); continue; }
          if (w.startsWith('pi')) { tk.push({ t: 'n', v: Math.PI }); w = w.slice(2); continue; }
          if (w[0] === 'e') { tk.push({ t: 'n', v: Math.E }); w = w.slice(1); continue; }
          tk.push({ t: 'v', v: w[0] }); w = w.slice(1);
        }
        i = j; continue;
      }
      if ('+-*/^()!'.includes(c)) { tk.push({ t: c }); i++; continue; }
      return null;
    }
    /* insert implicit multiplication */
    const T = [];
    tk.forEach((k, j) => {
      const p = T[T.length - 1];
      if (p && (p.t === 'n' || p.t === 'v' || p.t === ')' || p.t === '!') && (k.t === 'n' || k.t === 'v' || k.t === 'f' || k.t === '(')) T.push({ t: '*' });
      T.push(k);
    });
    let p = 0;
    const peek = () => T[p], eat = (t) => (T[p] && T[p].t === t ? T[p++] : null);
    function expr() { let a = termP(); for (;;) { if (eat('+')) { const l = a, r = termP(); a = (v) => l(v) + r(v); } else if (eat('-')) { const l = a, r = termP(); a = (v) => l(v) - r(v); } else return a; } }
    function termP() { let a = unary(); for (;;) { if (eat('*')) { const l = a, r = unary(); a = (v) => l(v) * r(v); } else if (eat('/')) { const l = a, r = unary(); a = (v) => l(v) / r(v); } else return a; } }
    function unary() { if (eat('-')) { const a = unary(); return (v) => -a(v); } if (eat('+')) return unary(); return power(); }
    function power() { const b = post(); if (eat('^')) { const e = unary(); return (v) => Math.pow(b(v), e(v)); } return b; }
    function post() { let a = atom(); while (eat('!')) { const x = a; a = (v) => fact(x(v)); } return a; }
    function atom() {
      const k = peek(); if (!k) throw 0;
      if (k.t === 'n') { p++; const c = k.v; return () => c; }
      if (k.t === 'v') { p++; const n = k.v; return (v) => { if (!(n in v)) throw 0; return v[n]; }; }
      if (k.t === 'f') { p++; const f = FT[k.v]; let pw = null; if (eat('^')) pw = atom(); const a = eat('(') ? (() => { const x = expr(); if (!eat(')')) throw 0; return x; })() : power(); return pw ? (v) => Math.pow(f(a(v)), pw(v)) : (v) => f(a(v)); }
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
  /* two expressions agree at several random points (in the variables named) */
  EL.sameExpr = function (src, want, vars = ['x'], domain = [0.3, 2.7]) {
    const f = EL.parse(src), g = EL.parse(want); if (!f || !g) return false;
    const r = EL.rng(9157); let ok = 0;
    for (let k = 0; k < 12; k++) {
      const v = {}; vars.forEach((n) => (v[n] = domain[0] + r() * (domain[1] - domain[0])));
      let a, b; try { a = f(v); b = g(v); } catch (e) { return false; }
      if (!isFinite(b)) continue;
      if (!isFinite(a) || Math.abs(a - b) > 1e-6 * Math.max(1, Math.abs(b))) return false; ok++;
    }
    return ok >= 6;
  };
  /* is a typed numerical answer right? Every typed number must match one answer (in order when q.ordered).
     When the hint asks for significant figures or decimal places (q.sf, q.dp), a number counts if it was typed to
     at least that precision and rounds to the answer there; exact forms such as 3/4 or sqrt(2) must agree closely.
     Otherwise a number counts within q.tol (absolute, or relative for big numbers). Brackets round coordinates,
     "x =" and degree signs are ignored. */
  EL.checkNums = function (q, src) {
    const unwrap = (p) => {
      p = p.trim(); const n = (c) => p.split(c).length - 1;
      while (p[0] === '(' && n('(') > n(')')) p = p.slice(1).trim();
      while (p.slice(-1) === ')' && n(')') > n('(')) p = p.slice(0, -1).trim();
      return p;
    };
    /* standard form typed as 3.2 × 10^6, 3.2x10^-4 or 3.2*10^(6) reads as 3.2e6, so its figures can be counted */
    const std = (s) => s.replace(/\u2212/g, '-').replace(/(\d)\s*(?:[x\u00d7*]|\\times)\s*10\s*\^\s*\(?\s*([-+]?\d+)\s*\)?/gi, '$1e$2');
    const ps = std(String(src).replace(/°/g, '')).split(/,|;|\bor\b|\band\b/i).map((p) => unwrap(p.replace(/^[^=]*=/, ''))).filter(Boolean);
    const got = ps.map((p) => { const f = EL.parse(p); if (!f) return NaN; try { return f({}); } catch (e) { return NaN; } });
    if (got.length !== q.nums.length || got.some((x) => !isFinite(x))) return false;
    const t = q.tol || 1e-3;
    const near = (p, g, w) => {
      if (Math.abs(g - w) <= 1e-9 + Math.abs(w) * 1e-6) return true;
      const m = /^[-+]?(\d*)(?:\.(\d*))?(?:e[-+]?\d+)?$/i.exec(p.replace(/[\s()]/g, '')), digits = m ? m[1] + (m[2] || '') : '';
      const same = (a, b) => Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(b));
      /* q.pm: within plus or minus this much, for answers read from a graph or worked from rounded values */
      if (q.pm != null) return Math.abs(g - w) <= q.pm + 1e-9;
      /* the rounded answer itself (trailing zeros optional), or any longer answer that rounds to it */
      if (q.sf) { const want = Number(w.toPrecision(q.sf)); return !!digits && (same(g, want) || (digits.replace(/^0+/, '').length >= q.sf && same(Number(g.toPrecision(q.sf)), want))); }
      if (q.dp != null) { const want = EL.round(w, q.dp); return !!digits && (same(g, want) || ((m[2] || '').length >= q.dp && same(EL.round(g, q.dp), want))); }
      return Math.abs(g - w) <= Math.max(t, Math.abs(w) * t * 0.5);
    };
    if (q.ordered) return got.every((g, k) => near(ps[k], g, q.nums[k]));
    const used = q.nums.map(() => false);
    return got.every((g, k) => { const j = q.nums.findIndex((w, i) => !used[i] && near(ps[k], g, w)); if (j < 0) return false; used[j] = true; return true; });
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
