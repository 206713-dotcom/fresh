/* Fresh Mathematics: a small, safe reader for typed maths.
   MX.compile('2x^2 - 3(x+1)') gives a function of {x: …}. No eval: the text is turned into tokens and worked out here.
   Understands + − × ÷ * / ^, brackets, 2x and 3(x+1) written without a times sign, √, π, ² ³, and sin cos tan sqrt ln log abs exp.
   MX.num('3/4'), MX.num('1 1/2'), MX.num('2.4 × 10^3') give numbers. MX.same(a, b) tests two expressions at random values. */
(function (root) {
  'use strict';
  const FN = { sin: Math.sin, cos: Math.cos, tan: Math.tan, asin: Math.asin, acos: Math.acos, atan: Math.atan, sqrt: Math.sqrt, ln: Math.log, log: Math.log10, exp: Math.exp, abs: Math.abs };
  const NAMES = Object.keys(FN).sort((a, b) => b.length - a.length);
  const SUP = { '⁰': 0, '¹': 1, '²': 2, '³': 3, '⁴': 4, '⁵': 5, '⁶': 6, '⁷': 7, '⁸': 8, '⁹': 9 };
  function clean(s) {
    return String(s).replace(/[−–—]/g, '-').replace(/[×·]/g, '*').replace(/÷/g, '/').replace(/π/g, ' pi ').replace(/√/g, ' sqrt ')
      .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, m => '^' + [...m].map(c => SUP[c]).join('')).replace(/\*\*/g, '^').replace(/,(?=\d{3}\b)/g, '').replace(/[°%]/g, '').trim();
  }
  function tokens(s) {
    const T = []; let i = 0; s = clean(s);
    while (i < s.length) {
      const c = s[i];
      if (c === ' ') { i++; continue; }
      if (/[0-9.]/.test(c)) { let j = i; while (j < s.length && /[0-9.]/.test(s[j])) j++; if (/[eE]/.test(s[j] || '') && /[-+0-9]/.test(s[j + 1] || '') && /[0-9]/.test(s.slice(j + 1, j + 3))) { j++; if (/[-+]/.test(s[j])) j++; while (j < s.length && /[0-9]/.test(s[j])) j++; } const v = parseFloat(s.slice(i, j)); if (isNaN(v)) return null; T.push({ t: 'n', v }); i = j; continue; }
      if (/[a-zA-Z]/.test(c)) {
        const rest = s.slice(i).toLowerCase(), f = NAMES.find(n => rest.startsWith(n));
        if (f) { T.push({ t: 'f', v: f }); i += f.length; continue; }
        if (rest.startsWith('pi')) { T.push({ t: 'n', v: Math.PI }); i += 2; continue; }
        T.push({ t: 'v', v: c }); i++; continue;
      }
      if ('+-*/^()'.includes(c)) { T.push({ t: c }); i++; continue; }
      return null;
    }
    // put in the times signs that people leave out: 2x, 3(x+1), (x+1)(x-2), x y
    const out = [];
    T.forEach((k, n) => { const p = T[n - 1]; if (p && (p.t === 'n' || p.t === 'v' || p.t === ')') && (k.t === 'v' || k.t === 'f' || k.t === '(' || (k.t === 'n' && p.t !== 'n'))) out.push({ t: '*', imp: 1 }); out.push(k); });
    return out;
  }
  // grammar: expr = term (± term)*; term = unary ((*|/) unary)*; unary = -unary | power; power = atom (^ unary)?; atom = n | v | f atom | ( expr )
  function parse(T) {
    let p = 0; const peek = () => T[p], eat = t => { if (T[p] && T[p].t === t) { p++; return true; } return false; };
    function expr() { let a = term(); for (;;) { if (eat('+')) { const b = term(); a = ['+', a, b]; } else if (eat('-')) { const b = term(); a = ['-', a, b]; } else return a; } }
    function term() { let a = unary(); for (;;) { if (eat('*')) { const b = unary(); a = ['*', a, b]; } else if (eat('/')) { const b = unary(); a = ['/', a, b]; } else return a; } }
    function unary() { if (eat('-')) return ['neg', unary()]; if (eat('+')) return unary(); return power(); }
    function power() { const a = atom(); if (eat('^')) return ['^', a, unary()]; return a; }
    function atom() {
      const k = peek(); if (!k) throw new Error('end');
      if (k.t === 'n') { p++; return ['n', k.v]; }
      if (k.t === 'v') { p++; return ['v', k.v]; }
      if (k.t === 'f') { p++; const a = power(); return ['f', k.v, a]; }
      if (eat('(')) { const a = expr(); if (!eat(')')) throw new Error(')'); return a; }
      throw new Error('token');
    }
    const tree = expr(); if (p !== T.length) throw new Error('left over'); return tree;
  }
  function ev(n, V) {
    switch (n[0]) {
      case 'n': return n[1];
      case 'v': { const v = V[n[1]]; if (v === undefined) { if (n[1] === 'e') return Math.E; throw new Error('var ' + n[1]); } return v; }
      case 'neg': return -ev(n[1], V);
      case 'f': return FN[n[1]](ev(n[2], V));
      case '+': return ev(n[1], V) + ev(n[2], V);
      case '-': return ev(n[1], V) - ev(n[2], V);
      case '*': return ev(n[1], V) * ev(n[2], V);
      case '/': return ev(n[1], V) / ev(n[2], V);
      case '^': { const a = ev(n[1], V), b = ev(n[2], V); if (a < 0 && Math.abs(b - Math.round(b)) > 1e-12) { const q = Math.round(1 / b); if (Math.abs(1 / b - q) < 1e-9 && q % 2) return -Math.pow(-a, b); } return Math.pow(a, b); }
    }
    throw new Error('node');
  }
  function vars(n, set) { if (n[0] === 'v') set.add(n[1]); else for (let i = 1; i < n.length; i++) if (Array.isArray(n[i])) vars(n[i], set); return set; }
  function compile(s) {
    try { const T = tokens(s); if (!T || !T.length) return null; const tree = parse(T); const f = V => ev(tree, V || {}); f.vars = [...vars(tree, new Set())]; f.tree = tree; return f; } catch (e) { return null; }
  }
  /* a typed number: 12, -3.5, 3/4, 1 1/2 (mixed number), 2.4 × 10^3, 50%, 2√3 … NaN when it is not a number */
  function num(s) {
    s = String(s == null ? '' : s).trim(); if (!s) return NaN;
    s = s.replace(/^[a-zA-Z]\s*=\s*/, '').replace(/[£$€]/g, '').replace(/\s*(cm|mm|km|m|kg|g|s|°|degrees?|units?)\s*(\^?[23]|²|³)?\s*$/i, '');
    const mixed = /^(-?)\s*(\d+)\s+(\d+)\s*\/\s*(\d+)$/.exec(clean(s)); if (mixed) { const v = +mixed[2] + (+mixed[3]) / (+mixed[4]); return mixed[1] ? -v : v; }
    s = s.replace(/(\d)\s+(?=\d{3}(?!\d))/g, '$1');                                  // 38 000 is 38000
    const f = compile(s); if (!f) { const m = /-?\d*\.?\d+(e-?\d+)?/i.exec(clean(s)); return m ? parseFloat(m[0]) : NaN; }
    try { const v = f({}); return typeof v === 'number' && isFinite(v) ? v : NaN; } catch (e) { return NaN; }
  }
  /* is the typed number u one of the accepted answers? Whole numbers and fractions must be exact. An answer written with
     decimals, such as 3.46, accepts anything that rounds to it (and more exact values such as 3.4641). */
  function numOk(u, answers) {
    if (typeof u !== 'number' || isNaN(u)) return false;
    return answers.some(a => {
      const str = clean(String(a)), v = num(a); if (isNaN(v)) return false;
      const m = /^-?\d*\.(\d+)$/.exec(str.replace(/\s/g, ''));
      if (m) return Math.abs(u - v) <= 0.6 * Math.pow(10, -m[1].length) + 1e-12;
      return Math.abs(u - v) <= 1e-9 * Math.max(1, Math.abs(v));
    });
  }
  /* do two expressions always give the same value? Tried at several values of each letter. */
  function same(a, b, letters) {
    const f = typeof a === 'function' ? a : compile(a), g = typeof b === 'function' ? b : compile(b); if (!f || !g) return false;
    const L = letters || [...new Set([...f.vars, ...g.vars])]; let good = 0;
    for (let k = 0; k < 14; k++) {
      const V = {}; L.forEach((c, i) => { V[c] = [1.37, -2.11, 0.73, 3.29, -0.58, 2.05, 4.61, -1.43, 0.31, 5.17, -3.3, 1.9, 2.6, -0.9][(k + i * 5) % 14] + i * 0.217; });
      let x, y; try { x = f(V); y = g(V); } catch (e) { return false; }
      if (!isFinite(x) || !isFinite(y)) continue;
      if (Math.abs(x - y) > 1e-7 * Math.max(1, Math.abs(x), Math.abs(y))) return false; good++;
    }
    return good >= 5;
  }
  const api = { compile, num, numOk, same, clean };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.MX = api;
})(typeof window !== 'undefined' ? window : globalThis);
