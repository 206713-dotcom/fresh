/* Fresh Beyond: a small, safe maths expression engine. No eval, no Function: text is tokenised, parsed into a tree and
   the tree is walked. Used by the lecture questions (X: and N:), the films, the labs and scripts/check-beyond.mjs.

   What a student may type (shown in the "How to type maths" help next to every answer box):
     + - * /  ^ (or **)   brackets ( ) [ ] { }   |x| for absolute value   n! for factorials
     2x, 3(x+1), x sin x  implicit multiplication       sin x, ln x, sqrt x   a function without brackets takes the next term
     sin^2(x) = (sin x)^2  sin^-1(x) = arcsin x          e^x, exp(x)   pi, π, e   sqrt, cbrt, √
     sin cos tan sec csc cosec cot · asin acos atan (arcsin …) · sinh cosh tanh (asinh …) · ln, log (= ln), log10, log2
     abs, sign, floor, ceil.  "y =" or "f(x) =" in front is ignored; so is a trailing "+ C".
   Equivalence is decided numerically: both expressions are evaluated at many random points where the model answer is
   defined; with "+C" the difference must be constant on each interval of the domain instead of zero. */
(function (root) {
  'use strict';
  const PI = Math.PI;
  /* ---------- real powers: (-8)^(1/3) = -2, as a student expects ---------- */
  function rpow(b, e) {
    if (b >= 0 || Number.isInteger(e)) return Math.pow(b, e);
    for (let q = 3; q <= 15; q += 2) { const p = Math.round(e * q); if (Math.abs(p / q - e) < 1e-12) return (p % 2 ? -1 : 1) * Math.pow(-b, e); }
    return NaN;
  }
  function fact(n) {
    if (!(n >= 0) || !Number.isInteger(Math.round(n * 1e9) / 1e9)) return gamma(n + 1);
    n = Math.round(n); if (n > 170) return Infinity; let r = 1; for (let k = 2; k <= n; k++) r *= k; return r;
  }
  function gamma(z) {   // Lanczos approximation
    if (z < 0.5) return PI / (Math.sin(PI * z) * gamma(1 - z));
    const g = 7, C = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];
    z -= 1; let x = C[0]; for (let i = 1; i < g + 2; i++) x += C[i] / (z + i); const t = z + g + 0.5;
    return Math.sqrt(2 * PI) * Math.pow(t, z + 0.5) * Math.exp(-t) * x;
  }
  const F = {
    sin: Math.sin, cos: Math.cos, tan: Math.tan, sec: x => 1 / Math.cos(x), csc: x => 1 / Math.sin(x), cot: x => Math.cos(x) / Math.sin(x),
    asin: Math.asin, acos: Math.acos, atan: Math.atan, acot: x => PI / 2 - Math.atan(x), asec: x => Math.acos(1 / x), acsc: x => Math.asin(1 / x),
    sinh: Math.sinh, cosh: Math.cosh, tanh: Math.tanh, sech: x => 1 / Math.cosh(x), csch: x => 1 / Math.sinh(x), coth: x => Math.cosh(x) / Math.sinh(x),
    asinh: Math.asinh, acosh: Math.acosh, atanh: Math.atanh,
    ln: Math.log, log10: Math.log10, log2: Math.log2, exp: Math.exp, sqrt: Math.sqrt, cbrt: Math.cbrt, abs: Math.abs,
    sign: Math.sign, floor: Math.floor, ceil: Math.ceil, fact,
  };
  // other spellings of the same functions
  const ALIAS = { cosec: 'csc', arcsin: 'asin', arccos: 'acos', arctan: 'atan', arccot: 'acot', arcsec: 'asec', arccsc: 'acsc', arsinh: 'asinh', arcsinh: 'asinh', arcosh: 'acosh', arccosh: 'acosh', artanh: 'atanh', arctanh: 'atanh', log: 'ln', lg: 'log10', sgn: 'sign', root: 'sqrt' };
  const INV = { sin: 'asin', cos: 'acos', tan: 'atan', cot: 'acot', sec: 'asec', csc: 'acsc', sinh: 'asinh', cosh: 'acosh', tanh: 'atanh' };
  const CONST = { pi: PI, e: Math.E };
  const NAMES = Object.keys(F).concat(Object.keys(ALIAS), Object.keys(CONST)).filter(n => n !== 'fact').sort((a, b) => b.length - a.length);

  class MathError extends Error { constructor(msg, pos) { super(msg); this.pos = pos; } }

  /* ---------- tokens ---------- */
  function clean(src, o) {
    let s = String(src == null ? '' : src).trim();
    s = s.replace(/[−–—]/g, '-').replace(/[×·⋅∙]/g, '*').replace(/÷/g, '/').replace(/π/g, 'pi').replace(/√/g, 'sqrt').replace(/\*\*/g, '^')
      .replace(/[⁻⁺]?[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, m => '^(' + [...m].map(c => c === '⁻' ? '-' : c === '⁺' ? '' : '⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c)).join('') + ')').replace(/\s+/g, ' ');
    if (o && o.lhs !== false) { const k = s.lastIndexOf('='); if (k >= 0) s = s.slice(k + 1).trim(); }   // "y = …", "f(x) = …"
    if (o && o.plusC) s = s.replace(/\+\s*[cCkK]\s*$/, '').trim();
    if (o && o.sci) s = s.replace(/(\d),(?=\d{3}\b)/g, '$1').replace(/(\d)\s*[xX]\s*10\s*\^/g, '$1*10^');   // 1,000 and 6.63 x 10^-34
    return s;
  }
  function tokens(s, o) {
    const out = []; let i = 0;
    while (i < s.length) {
      const c = s[i];
      if (c === ' ') { i++; continue; }
      const num = (o && o.sci ? /^(\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?/ : /^(\d+\.?\d*|\.\d+)/).exec(s.slice(i));
      if (num) { out.push({ t: 'num', v: parseFloat(num[0]), p: i, s: num[0] }); i += num[0].length; continue; }
      if (/[A-Za-zθ]/.test(c)) {
        let j = i; while (j < s.length && /[A-Za-zθ0-9_]/.test(s[j]) && !(/\d/.test(s[j]) && !/^(log10|log2)/.test(s.slice(i)))) j++;
        // log10 and log2 keep their digits; any other digits end the word
        const run = s.slice(i, j); let p = 0;
        while (p < run.length) {
          if (run[p] === '_') { p++; continue; }
          const name = NAMES.find(n => run.startsWith(n, p));
          if (name && name.length > 1) { out.push({ t: 'id', v: name, p: i + p }); p += name.length; }
          else { out.push({ t: 'id', v: run[p], p: i + p }); p++; }
        }
        i = j; continue;
      }
      if ('+-*/^(),|!'.includes(c)) { out.push({ t: 'op', v: c, p: i }); i++; continue; }
      if ('[{'.includes(c)) { out.push({ t: 'op', v: '(', p: i }); i++; continue; }
      if (']}'.includes(c)) { out.push({ t: 'op', v: ')', p: i }); i++; continue; }
      throw new MathError(`“${c}” is not something this box understands`, i);
    }
    return out;
  }

  /* ---------- parser ---------- */
  // nodes: ['n', v] ['c', name] ['v', name] ['neg', a] ['+'|'-'|'*'|'/'|'^', a, b] ['f', name, a] ['!', a]
  function parse(src, o) {
    o = o || {}; const vars = o.vars || ['x'], s = clean(src, o), T = tokens(s, o); let i = 0, absDepth = 0;
    if (!T.length) throw new MathError('Type an answer first', 0);
    const peek = () => T[i], isOp = (t, v) => t && t.t === 'op' && t.v === v;
    const isFn = t => t && t.t === 'id' && (F[t.v] || ALIAS[t.v]) && t.v !== 'e';
    const startsPrimary = t => t && (t.t === 'num' || t.t === 'id' || isOp(t, '(') || (isOp(t, '|') && absDepth === 0));
    function expr() {
      let a = term();
      while (isOp(peek(), '+') || isOp(peek(), '-')) { const op = T[i++].v; a = [op, a, term()]; }
      return a;
    }
    function term() {
      let a = unary();
      for (;;) {
        const t = peek();
        if (isOp(t, '*') || isOp(t, '/')) { i++; a = [t.v, a, unary()]; }
        else if (startsPrimary(t)) a = ['*', a, power(), 1];   // implicit multiplication
        else return a;
      }
    }
    function unary() {
      if (isOp(peek(), '-')) { i++; return ['neg', unary()]; }
      if (isOp(peek(), '+')) { i++; return unary(); }
      return power();
    }
    function power() {
      const b = postfix();
      if (isOp(peek(), '^')) { i++; return ['^', b, unary()]; }
      return b;
    }
    function postfix() { let a = primary(); while (isOp(peek(), '!')) { i++; a = ['!', a]; } return a; }
    function fnArg() {   // sin x, ln x^2, sin 2x: the next term, without crossing an operator or another function
      if (isOp(peek(), '-')) { i++; return ['neg', fnArg()]; }
      let a = power();
      while (peek() && (peek().t === 'num' || (peek().t === 'id' && !isFn(peek())))) a = ['*', a, power(), 1];
      return a;
    }
    function primary() {
      const t = T[i];
      if (!t) throw new MathError('The expression stops too early', s.length);
      if (t.t === 'num') { i++; return ['n', t.v]; }
      if (isOp(t, '(')) { i++; const a = expr(); if (!isOp(peek(), ')')) throw new MathError('A bracket is not closed', t.p); i++; return a; }
      if (isOp(t, '|')) { i++; absDepth++; const a = expr(); if (!isOp(peek(), '|')) throw new MathError('An absolute value bar | is not closed', t.p); i++; absDepth--; return ['f', 'abs', a]; }
      if (t.t === 'id') {
        i++;
        if (isFn(t)) {
          let name = ALIAS[t.v] || t.v, ex = null;
          if (isOp(peek(), '^')) { i++; ex = unary(); if (ex[0] === 'neg' && ex[1][0] === 'n' && ex[1][1] === 1 && INV[name]) { name = INV[name]; ex = null; } }
          let arg;
          if (isOp(peek(), '(')) { const p0 = peek().p; i++; arg = expr(); if (isOp(peek(), ',')) throw new MathError(`${t.v} takes one input`, peek().p); if (!isOp(peek(), ')')) throw new MathError('A bracket is not closed', p0); i++; }
          else if (peek() && !isOp(peek(), ')') && !isOp(peek(), '+') && !isOp(peek(), '*') && !isOp(peek(), '/') && !isOp(peek(), '^')) arg = fnArg();
          else throw new MathError(`${t.v} needs an input, for example ${t.v}(x)`, t.p);
          const call = ['f', name, arg];
          return ex ? ['^', call, ex] : call;
        }
        if (vars.includes(t.v)) return ['v', t.v];
        if (CONST[t.v] !== undefined) return ['c', t.v];
        if (t.v.length === 1) throw new MathError(`“${t.v}” is not used here: write the answer in ${vars.join(', ')}`, t.p);
        throw new MathError(`Unknown word “${t.v}”`, t.p);
      }
      if (isOp(t, ')')) throw new MathError('There is a ) without a (', t.p);
      throw new MathError(`Something is missing before “${t.v}”`, t.p);
    }
    const tree = expr();
    if (i < T.length) { const t = T[i]; throw new MathError(isOp(t, ')') ? 'There is a ) without a (' : isOp(t, '|') ? 'An absolute value bar | is not opened' : `Unexpected “${t.v}”`, t.p); }
    return tree;
  }

  /* ---------- evaluation ---------- */
  function compile(tree) {
    const c = n => {
      switch (n[0]) {
        case 'n': { const v = n[1]; return () => v; }
        case 'c': { const v = CONST[n[1]]; return () => v; }
        case 'v': { const k = n[1]; return e => e[k]; }
        case 'neg': { const a = c(n[1]); return e => -a(e); }
        case '+': { const a = c(n[1]), b = c(n[2]); return e => a(e) + b(e); }
        case '-': { const a = c(n[1]), b = c(n[2]); return e => a(e) - b(e); }
        case '*': { const a = c(n[1]), b = c(n[2]); return e => a(e) * b(e); }
        case '/': { const a = c(n[1]), b = c(n[2]); return e => a(e) / b(e); }
        case '^': { const a = c(n[1]), b = c(n[2]); return e => rpow(a(e), b(e)); }
        case '!': { const a = c(n[1]); return e => fact(a(e)); }
        case 'f': { const f = F[n[1]], a = c(n[2]); return e => f(a(e)); }
      }
      throw new MathError('bad tree');
    };
    return c(tree);
  }

  /* ---------- Taylor arithmetic (automatic differentiation): a value is the list of its Taylor coefficients ---------- */
  const J = {
    con: (v, N) => { const r = new Array(N + 1).fill(0); r[0] = v; return r; },
    add: (a, b) => a.map((x, k) => x + b[k]), sub: (a, b) => a.map((x, k) => x - b[k]), neg: a => a.map(x => -x), scale: (a, s) => a.map(x => x * s),
    mul(a, b) { const N = a.length - 1, r = new Array(N + 1).fill(0); for (let k = 0; k <= N; k++) { let s = 0; for (let j = 0; j <= k; j++) s += a[j] * b[k - j]; r[k] = s; } return r; },
    div(a, b) { const N = a.length - 1, r = new Array(N + 1).fill(0); for (let k = 0; k <= N; k++) { let s = a[k]; for (let j = 1; j <= k; j++) s -= b[j] * r[k - j]; r[k] = s / b[0]; } return r; },
    exp(a) { const N = a.length - 1, r = new Array(N + 1).fill(0); r[0] = Math.exp(a[0]); for (let k = 1; k <= N; k++) { let s = 0; for (let j = 1; j <= k; j++) s += j * a[j] * r[k - j]; r[k] = s / k; } return r; },
    ln(a) { const N = a.length - 1, r = new Array(N + 1).fill(0); r[0] = Math.log(a[0]); for (let k = 1; k <= N; k++) { let s = a[k]; for (let j = 1; j < k; j++) s -= (j / k) * r[j] * a[k - j]; r[k] = s / a[0]; } return r; },
    sincos(a, hyp) { const N = a.length - 1, s = new Array(N + 1).fill(0), c = new Array(N + 1).fill(0); s[0] = hyp ? Math.sinh(a[0]) : Math.sin(a[0]); c[0] = hyp ? Math.cosh(a[0]) : Math.cos(a[0]);
      for (let k = 1; k <= N; k++) { let ss = 0, cc = 0; for (let j = 1; j <= k; j++) { ss += j * a[j] * c[k - j]; cc += j * a[j] * s[k - j]; } s[k] = ss / k; c[k] = (hyp ? cc : -cc) / k; } return [s, c]; },
    powc(a, r) {   // a^r for a constant r
      const N = a.length - 1, p = new Array(N + 1).fill(0);
      if (a[0] === 0) { if (Number.isInteger(r) && r >= 0) { let q = J.con(1, N); for (let k = 0; k < r; k++) q = J.mul(q, a); return q; } p[0] = rpow(0, r); for (let k = 1; k <= N; k++) p[k] = NaN; return p; }
      p[0] = rpow(a[0], r); for (let k = 1; k <= N; k++) { let s = 0; for (let j = 1; j <= k; j++) s += ((r + 1) * j - k) * a[j] * p[k - j]; p[k] = s / (k * a[0]); } return p;
    },
    // f with f' = a' * g(a): integrate the derivative series
    integ(f0, a, g) { const N = a.length - 1, d = a.slice(1).map((x, k) => (k + 1) * x); if (!N) return [f0]; const ga = g(a.slice(0, N)), q = J.mul(d, ga), r = [f0]; for (let k = 1; k <= N; k++) r[k] = q[k - 1] / k; return r; },
  };
  const one = n => J.con(1, n.length - 1);
  const JF = {
    sin: a => J.sincos(a)[0], cos: a => J.sincos(a)[1], tan: a => { const [s, c] = J.sincos(a); return J.div(s, c); },
    sec: a => J.div(one(a), J.sincos(a)[1]), csc: a => J.div(one(a), J.sincos(a)[0]), cot: a => { const [s, c] = J.sincos(a); return J.div(c, s); },
    sinh: a => J.sincos(a, 1)[0], cosh: a => J.sincos(a, 1)[1], tanh: a => { const [s, c] = J.sincos(a, 1); return J.div(s, c); },
    sech: a => J.div(one(a), J.sincos(a, 1)[1]), csch: a => J.div(one(a), J.sincos(a, 1)[0]), coth: a => { const [s, c] = J.sincos(a, 1); return J.div(c, s); },
    exp: J.exp, ln: J.ln, log10: a => J.scale(J.ln(a), 1 / Math.LN10), log2: a => J.scale(J.ln(a), 1 / Math.LN2),
    sqrt: a => J.powc(a, 0.5), cbrt: a => J.powc(a, 1 / 3),
    atan: a => J.integ(Math.atan(a[0]), a, b => J.div(one(b), J.add(one(b), J.mul(b, b)))),
    acot: a => J.sub(J.con(PI / 2, a.length - 1), JF.atan(a)),
    asin: a => J.integ(Math.asin(a[0]), a, b => J.powc(J.sub(one(b), J.mul(b, b)), -0.5)),
    acos: a => J.integ(Math.acos(a[0]), a, b => J.neg(J.powc(J.sub(one(b), J.mul(b, b)), -0.5))),
    asinh: a => J.integ(Math.asinh(a[0]), a, b => J.powc(J.add(one(b), J.mul(b, b)), -0.5)),
    acosh: a => J.integ(Math.acosh(a[0]), a, b => J.powc(J.sub(J.mul(b, b), one(b)), -0.5)),
    atanh: a => J.integ(Math.atanh(a[0]), a, b => J.div(one(b), J.sub(one(b), J.mul(b, b)))),
    asec: a => JF.acos(J.div(one(a), a)), acsc: a => JF.asin(J.div(one(a), a)),
    abs: a => a[0] > 0 ? a.slice() : a[0] < 0 ? J.neg(a) : a.map((x, k) => k ? NaN : 0),
    sign: a => a.map((x, k) => k ? (a[0] ? 0 : NaN) : Math.sign(a[0])), floor: a => a.map((x, k) => k ? 0 : Math.floor(a[0])), ceil: a => a.map((x, k) => k ? 0 : Math.ceil(a[0])),
    fact: a => a.map((x, k) => k ? (a.slice(1).every(v => v === 0) ? 0 : NaN) : fact(a[0])),
  };
  function jet(tree, env, N) {   // env: { x: [a, 1, 0, …] } or plain numbers
    const val = n => {
      switch (n[0]) {
        case 'n': return J.con(n[1], N);
        case 'c': return J.con(CONST[n[1]], N);
        case 'v': { const v = env[n[1]]; return Array.isArray(v) ? v : J.con(v, N); }
        case 'neg': return J.neg(val(n[1]));
        case '+': return J.add(val(n[1]), val(n[2]));
        case '-': return J.sub(val(n[1]), val(n[2]));
        case '*': return J.mul(val(n[1]), val(n[2]));
        case '/': return J.div(val(n[1]), val(n[2]));
        case '^': { const a = val(n[1]), b = val(n[2]); if (b.slice(1).every(x => x === 0)) return J.powc(a, b[0]); return J.exp(J.mul(b, J.ln(a))); }
        case '!': return JF.fact(val(n[1]));
        case 'f': return JF[n[1]](val(n[2]));
      }
    };
    return val(tree);
  }

  /* ---------- LaTeX, for the live preview ---------- */
  const TEXF = { sin: '\\sin', cos: '\\cos', tan: '\\tan', sec: '\\sec', csc: '\\csc', cot: '\\cot', asin: '\\arcsin', acos: '\\arccos', atan: '\\arctan', acot: '\\operatorname{arccot}', asec: '\\operatorname{arcsec}', acsc: '\\operatorname{arccsc}',
    sinh: '\\sinh', cosh: '\\cosh', tanh: '\\tanh', sech: '\\operatorname{sech}', csch: '\\operatorname{csch}', coth: '\\coth', asinh: '\\operatorname{arsinh}', acosh: '\\operatorname{arcosh}', atanh: '\\operatorname{artanh}',
    ln: '\\ln', log10: '\\log_{10}', log2: '\\log_{2}', sign: '\\operatorname{sgn}' };
  const PREC = { '+': 1, '-': 1, '*': 2, '/': 2, neg: 3, '^': 4 };
  const prec = n => PREC[n[0]] || 5;
  function fmt(v) { if (Number.isInteger(v)) return String(v); const s = String(+v.toPrecision(10)); return s.includes('e') ? s.replace(/e\+?(-?\d+)/, '\\times 10^{$1}') : s; }
  function tex(n) {
    const wrap = (m, p) => prec(m) < p ? `\\left(${tex(m)}\\right)` : tex(m);
    switch (n[0]) {
      case 'n': return fmt(n[1]);
      case 'c': return n[1] === 'pi' ? '\\pi' : 'e';
      case 'v': return n[1] === 'θ' ? '\\theta' : n[1];
      case 'neg': return '-' + wrap(n[1], 3);
      case '+': return tex(n[1]) + ' + ' + (n[2][0] === 'neg' ? `\\left(${tex(n[2])}\\right)` : tex(n[2]));
      case '-': return tex(n[1]) + ' - ' + wrap(n[2], 2);
      case '*': { const a = wrap(n[1], 2), b = n[2][0] === 'neg' ? `\\left(${tex(n[2])}\\right)` : wrap(n[2], 2); const dot = /^[\d.]/.test(b) || (n[2][0] === '^' && n[2][1][0] === 'n'); return a + (dot ? ' \\cdot ' : ' ') + b; }
      case '/': return `\\frac{${tex(n[1])}}{${tex(n[2])}}`;
      case '^': { const b = n[1]; if (b[0] === 'f' && TEXF[b[1]] && b[1] !== 'sign' && !b[1].startsWith('log')) { const a = b[2], simple = a[0] === 'v' || a[0] === 'n' || a[0] === 'c'; return `${TEXF[b[1]]}^{${tex(n[2])}}` + (simple ? ' ' + tex(a) : '\\left(' + tex(a) + '\\right)'); } const base = b[0] === 'f' && !['abs', 'sqrt', 'cbrt'].includes(b[1]) ? `\\left(${tex(b)}\\right)` : wrap(b, 5); return (b[0] === 'c' && b[1] === 'e' ? 'e' : base) + `^{${tex(n[2])}}`; }
      case '!': return wrap(n[1], 5) + '!';
      case 'f': {
        const a = n[2], name = n[1], inner = tex(a);
        if (name === 'sqrt') return `\\sqrt{${inner}}`;
        if (name === 'cbrt') return `\\sqrt[3]{${inner}}`;
        if (name === 'abs') return `\\left|${inner}\\right|`;
        if (name === 'exp') return `e^{${inner}}`;
        if (name === 'floor') return `\\lfloor ${inner} \\rfloor`;
        if (name === 'ceil') return `\\lceil ${inner} \\rceil`;
        if (name === 'fact') return `\\left(${inner}\\right)!`;
        const simple = (a[0] === 'v' || a[0] === 'n' || a[0] === 'c') || (a[0] === '*' && a[3] && a[1][0] === 'n' && a[2][0] === 'v');
        return (TEXF[name] || `\\operatorname{${name}}`) + (simple ? ' ' + inner : `\\left(${inner}\\right)`);
      }
    }
    return '';
  }

  /* ---------- checking an answer ---------- */
  function rng(seed) { let h = 2166136261; for (const ch of String(seed)) h = Math.imul(h ^ ch.charCodeAt(0), 16777619); return () => { h += 0x6D2B79F5; let t = h; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  const RANGES = [[-1, 1], [-3, 3], [0.05, 4], [-6, 6], [1, 12], [-12, -1], [0.001, 0.999], [-0.999, -0.001], [2, 40], [-40, -2]];
  // physics quantities (lengths, masses, g, magnitudes...) are positive: { positive: true } samples only these
  const POSITIVE = [[0.05, 4], [1, 12], [0.001, 0.999], [2, 40], [0.2, 2.5]];
  const ok = v => typeof v === 'number' && isFinite(v) && Math.abs(v) < 1e9;
  // points where the model answer is defined, sorted
  function points(fa, v, seed, want, positive) {
    const r = rng(seed), out = [], RG = positive ? POSITIVE : RANGES;
    for (let k = 0; k < 900 && out.length < want; k++) { const R = RG[k % RG.length], x = R[0] + (R[1] - R[0]) * r(), e = {}; e[v] = x; const a = fa(e); if (ok(a)) out.push([x, a]); }
    return out.sort((p, q) => p[0] - q[0]);
  }
  const close = (s, a, scale) => Math.abs(s - a) <= 1e-7 * Math.max(1, scale);
  /* equivalent(student, answer, { v: 'x', plusC }) → { ok, why, at } */
  // several variables (in x,y) or (in x,y,z): random points in every variable, where the model answer is defined
  function equivalentN(student, answer, vars, positive) {
    let S, A;
    try { A = compile(parse(answer, { vars, plusC: true })); } catch (e) { return { ok: false, why: 'model', msg: e.message }; }
    try { S = compile(parse(student, { vars, plusC: true })); } catch (e) { return { ok: false, why: 'syntax', msg: e.message, pos: e.pos }; }
    const r = rng(String(answer) + vars.join()), P = [];
    for (let k = 0; k < 1500 && P.length < 60; k++) { const e = {}; const RG = positive ? POSITIVE : RANGES; vars.forEach((v, j) => { const R = RG[(k + j * 3) % RG.length]; e[v] = R[0] + (R[1] - R[0]) * r(); }); const a = A(e); if (ok(a)) P.push([e, a]); }
    if (P.length < 8) return { ok: false, why: 'nodomain' };
    const rows = P.map(([e, a]) => [e, a, S(e)]), live = rows.filter(q => ok(q[2]));
    const at = e => vars.map(v => `${v} = ${+e[v].toPrecision(3)}`).join(', ');
    if (live.length < rows.length * 0.8) { const q = rows.find(x => !ok(x[2])); return { ok: false, why: 'domain', at: at(q[0]) }; }
    const bad = live.find(q => !close(q[2], q[1], Math.max(Math.abs(q[1]), Math.abs(q[2]))));
    return bad ? { ok: false, why: 'value', at: at(bad[0]), want: bad[1], got: bad[2] } : { ok: true };
  }
  function equivalent(student, answer, o) {
    o = o || {}; if (o.vars && o.vars.length > 1) return equivalentN(student, answer, o.vars, !!o.positive);
    const v = (o.vars && o.vars[0]) || o.v || 'x', vars = [v];
    let S, A;
    try { A = compile(parse(answer, { vars, plusC: true })); } catch (e) { return { ok: false, why: 'model', msg: e.message }; }
    try { S = compile(parse(student, { vars, plusC: o.plusC !== false })); } catch (e) { return { ok: false, why: 'syntax', msg: e.message, pos: e.pos }; }
    const P = points(A, v, String(answer), 48, !!o.positive); if (P.length < 6) return { ok: false, why: 'nodomain' };
    const env = x => { const e = {}; e[v] = x; return e; };
    const rows = P.map(([x, a]) => [x, a, S(env(x))]), live = rows.filter(r => ok(r[2]));
    if (live.length < rows.length * 0.8) { const r = rows.find(q => !ok(q[2])); return { ok: false, why: 'domain', at: r[0] }; }
    if (!o.plusC) { const bad = live.find(r => !close(r[2], r[1], Math.max(Math.abs(r[1]), Math.abs(r[2])))); return bad ? { ok: false, why: 'value', at: bad[0], want: bad[1], got: bad[2] } : { ok: true }; }
    // +C: the difference must be constant on each interval where both are defined
    const groups = []; let g = [live[0]];
    for (let k = 1; k < live.length; k++) {
      const p = live[k - 1], q = live[k]; let clean = true;
      for (let m = 1; m <= 4 && clean; m++) { const x = p[0] + (q[0] - p[0]) * m / 5, e = env(x); if (!ok(A(e)) || !ok(S(e))) clean = false; }
      if (clean) g.push(q); else { groups.push(g); g = [q]; }
    }
    groups.push(g);
    if (!groups.some(x => x.length >= 3)) return { ok: false, why: 'nodomain' };
    for (const G of groups) {
      if (G.length < 2) continue; const d = G.map(r => r[2] - r[1]).sort((p, q) => p - q), med = d[d.length >> 1], scale = Math.max(...G.map(r => Math.max(Math.abs(r[1]), Math.abs(r[2]))));
      const bad = G.find(r => !close(r[2] - r[1], med, scale)); if (bad) return { ok: false, why: 'value', at: bad[0] };
    }
    return { ok: true };
  }
  /* a number typed by a student (or written in an N: answer): 0.25, -3/4, 2.4 × 10^3, 1.2e-3, pi/4, sqrt(2), e^2 */
  function number(s) {
    const read = x => { try { const v = compile(parse(x, { vars: [], sci: true, lhs: false }))({}); return isFinite(v) ? v : NaN; } catch (e) { return NaN; } };
    const v = read(s); if (isFinite(v)) return v;
    // a number followed by its units ("12.5 m s^-1", "3.0e8 m/s", "6.63 × 10⁻³⁴ J s"): read the number in front
    const m = /^\s*[-+−]?(\d+\.?\d*|\.\d+)(?:[eE][-+−]?\d+)?(?:\s*[×xX*·]\s*10\s*(?:\^\s*\(?[-+−]?\d+\)?|[⁻⁺]?[⁰¹²³⁴⁵⁶⁷⁸⁹]+))?/.exec(String(s == null ? '' : s));
    return m && m[0].trim() !== String(s).trim() ? read(m[0]) : NaN;
  }
  // a function of one or more variables, for plots. Throws MathError on bad input.
  function fn(src, vars) {
    const tree = parse(src, { vars: vars || ['x'], lhs: false }), f = compile(tree), names = vars || ['x'];
    const call = names.length === 1 ? (k => x => { const e = {}; e[k] = x; return f(e); })(names[0]) : (...a) => { const e = {}; names.forEach((k, i) => { e[k] = a[i]; }); return f(e); };
    call.tree = tree; call.tex = () => tex(tree);
    call.taylor = (a, N) => { const e = {}; e[names[0]] = [a, 1].concat(new Array(Math.max(0, N - 1)).fill(0)); return N === 0 ? [f({ [names[0]]: a })] : jet(tree, e, N); };
    call.d = x => { const c = call.taylor(x, 1); return c[1]; };
    return call;
  }
  function toTex(src, o) { return tex(parse(src, Object.assign({ plusC: true }, o || {}))); }
  const api = { parse, compile, tex, toTex, equivalent, number, fn, jet, rpow, fact, MathError, clean, HELP: [
    ['x^2, x^(1/3), 2^-x', 'powers: ^ (or **)'], ['3x, 2(x+1), x sin x', 'multiplying: * or nothing'], ['sqrt(x), cbrt(x), √x', 'roots'], ['|x|, abs(x)', 'absolute value'],
    ['e^x, exp(x), ln(x), log(x)', 'exponentials and logs (log means ln)'], ['sin x, cos(2x), tan^2 x', 'trig; sin^2 x means (sin x)^2'], ['arcsin x, sin^-1 x, atan(x)', 'inverse trig'], ['sinh x, cosh x', 'hyperbolic'], ['pi, π, e', 'constants'], ['n!', 'factorial'], ['+ C', 'optional: a constant is allowed when the question says (+C)'] ] };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.BMath = api;
})(typeof window !== 'undefined' ? window : globalThis);
