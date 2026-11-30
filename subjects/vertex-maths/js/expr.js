// Expression engine: tokenizer + Pratt parser + evaluator + TeX printer.
// Shared by the answer checker, question generators and video figures. Pure, no DOM.
//
// Supported: numbers (3, 3.5, .5, 2.1e3), variables (single letters, Greek letters), constants pi, e,
// + − × ÷ * / ^, unary minus, implicit multiplication (2x, 3(x+1), (x+1)(x−1), 2pi, x y), postfix !,
// |abs|, functions sqrt cbrt abs sin cos tan asin acos atan sind cosd tand sec csc cot ln log exp,
// log(x, b), nCr / C(n, r) and nPr / P(n, r) (also the infix forms 5C2, 5P2), unicode ² ³ √ π − × ÷ · and ½ ⅓ ¾ ….
// A bare root of a number covers only that number (√3i = √3·i); other bare functions take the product (sin 2x).

const FUNCS = {
  sqrt: Math.sqrt, cbrt: Math.cbrt, abs: Math.abs,
  sin: Math.sin, cos: Math.cos, tan: Math.tan, asin: Math.asin, acos: Math.acos, atan: Math.atan,
  arcsin: Math.asin, arccos: Math.acos, arctan: Math.atan,
  sec: x => 1 / Math.cos(x), csc: x => 1 / Math.sin(x), cosec: x => 1 / Math.sin(x), cot: x => 1 / Math.tan(x),
  sind: x => Math.sin(x * Math.PI / 180), cosd: x => Math.cos(x * Math.PI / 180), tand: x => Math.tan(x * Math.PI / 180),
  asind: x => Math.asin(x) * 180 / Math.PI, acosd: x => Math.acos(x) * 180 / Math.PI, atand: x => Math.atan(x) * 180 / Math.PI,
  ln: Math.log, exp: Math.exp, floor: Math.floor, ceil: Math.ceil, round: Math.round,
  log: (x, b) => b === undefined ? Math.log10(x) : Math.log(x) / Math.log(b),
  nCr: (n, r) => choose(n, r), C: (n, r) => choose(n, r), nPr: (n, r) => perm(n, r), P: (n, r) => perm(n, r),
  min: Math.min, max: Math.max
};
// Longest names first so 'asind' wins over 'asin' and 'sin'.
const FUNC_NAMES = Object.keys(FUNCS).filter(n => n !== 'C' && n !== 'P').sort((a, b) => b.length - a.length);
// Names only treated as functions when written with a bracket, so 'max' typed as a product stays m·a·x.
const SOFT = new Set(['min', 'max', 'floor', 'ceil', 'round']);
const CONSTS = {pi: Math.PI, e: Math.E};
const INVERSE = {sin: 'asin', cos: 'acos', tan: 'atan', sind: 'asind', cosd: 'acosd', tand: 'atand'};
const GREEK = {α: 'alpha', β: 'beta', γ: 'gamma', θ: 'theta', λ: 'lambda', μ: 'mu', σ: 'sigma', φ: 'phi', ω: 'omega'};

export function factorial(n) {
  if (!Number.isInteger(n) || n < 0 || n > 170) return NaN;
  let r = 1;
  for (let i = 2; i <= n; i++) r *= i;
  return r;
}
function choose(n, r) {
  if (!Number.isInteger(n) || !Number.isInteger(r) || r < 0 || n < 0 || r > n) return NaN;
  r = Math.min(r, n - r);
  let v = 1;
  for (let i = 1; i <= r; i++) v = v * (n - r + i) / i;
  return Math.round(v);
}
function perm(n, r) {
  if (!Number.isInteger(n) || !Number.isInteger(r) || r < 0 || n < 0 || r > n) return NaN;
  let v = 1;
  for (let i = 0; i < r; i++) v *= n - i;
  return v;
}

const VULGAR = {'½': '1/2', '⅓': '1/3', '⅔': '2/3', '¼': '1/4', '¾': '3/4', '⅕': '1/5', '⅖': '2/5', '⅗': '3/5', '⅘': '4/5',
  '⅙': '1/6', '⅚': '5/6', '⅐': '1/7', '⅛': '1/8', '⅜': '3/8', '⅝': '5/8', '⅞': '7/8', '⅑': '1/9', '⅒': '1/10'};
const VULGAR_RE = new RegExp(`(\\d+\\s*)?([${Object.keys(VULGAR).join('')}])`, 'g');

/** Normalise unicode maths symbols to ASCII the tokenizer understands. */
export function normalize(src) {
  return String(src)
    .replace(VULGAR_RE, (m, whole, f) => (whole ? `(${whole.trim()}+${VULGAR[f]})` : `(${VULGAR[f]})`))   // ½(x−1), ⅓π, 2½
    .replace(/[−‒–—﹣－]/g, '-')
    .replace(/[×·⋅∙✕]/g, '*').replace(/÷/g, '/')
    .replace(/⁻¹/g, '^-1').replace(/²/g, '^2').replace(/³/g, '^3').replace(/¹/g, '^1').replace(/⁰/g, '^0')
    .replace(/√/g, 'sqrt').replace(/∛/g, 'cbrt').replace(/π/g, 'pi')
    .replace(/[αβγθλμσφω]/g, ch => ` ${GREEK[ch]} `)
    .replace(/\*\*/g, '^')
    .replace(/[   ]/g, ' ');
}

const GREEK_NAMES = new Set(Object.values(GREEK));

function tokenize(input) {
  const s = normalize(input);
  const out = [];
  let i = 0;
  while (i < s.length) {
    const ch = s[i];
    if (/\s/.test(ch)) { i++; continue; }
    if (/[0-9.]/.test(ch)) {
      const m = /^(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?/.exec(s.slice(i));
      if (!m || m[0] === '.') throw new SyntaxError(`I couldn't read the number near "${s.slice(i, i + 4)}".`);
      out.push({t: 'num', v: Number(m[0]), src: m[0]});
      i += m[0].length;
      continue;
    }
    if (/[a-zA-Z]/.test(ch)) {
      const rest = s.slice(i);
      const word = /^[a-zA-Z]+/.exec(rest)[0];
      if (GREEK_NAMES.has(word)) { out.push({t: 'id', v: word}); i += word.length; continue; }
      // Split a letter run into known names and single-letter variables.
      let j = 0;
      while (j < word.length) {
        const part = word.slice(j);
        let fn = FUNC_NAMES.find(n => part.startsWith(n));
        if (fn && SOFT.has(fn) && rest[j + fn.length] !== '(') fn = null;
        if (fn) { out.push({t: 'fn', v: fn}); j += fn.length; continue; }
        if (part.startsWith('pi')) { out.push({t: 'id', v: 'pi'}); j += 2; continue; }
        out.push({t: 'id', v: part[0]});
        j += 1;
      }
      i += word.length;
      continue;
    }
    if ('+-*/^(),!|[]{}'.includes(ch)) {
      const v = ch === '[' || ch === '{' ? '(' : ch === ']' || ch === '}' ? ')' : ch;
      out.push({t: 'op', v});
      i++;
      continue;
    }
    throw new SyntaxError(`"${ch}" isn't something I can read in maths input.`);
  }
  // Infix nCr / nPr: number C number → call
  for (let k = 1; k < out.length - 1; k++) {
    const t = out[k];
    if (t.t === 'id' && (t.v === 'C' || t.v === 'P') && out[k - 1].t === 'num' && out[k + 1].t === 'num') {
      out.splice(k - 1, 3, {t: 'ncr', v: t.v, a: out[k - 1].v, b: out[k + 1].v});
      k--;
    }
  }
  return out;
}

const startsOperand = tok => tok && (tok.t === 'num' || tok.t === 'id' || tok.t === 'fn' || tok.t === 'ncr' ||
  (tok.t === 'op' && (tok.v === '(')));

/**
 * Parse an expression into an AST.
 * Nodes: {type:'num',v} {type:'var',name} {type:'const',name} {type:'neg',a} {type:'bin',op,a,b}
 *        {type:'call',fn,args} {type:'fact',a} {type:'abs',a}
 */
export function parse(src) {
  if (typeof src !== 'string' && typeof src !== 'number') throw new SyntaxError('Type an expression.');
  const toks = tokenize(String(src));
  if (!toks.length) throw new SyntaxError('Type an expression.');
  let p = 0;
  let absDepth = 0;
  const peek = () => toks[p];
  const next = () => toks[p++];
  const expectClose = () => {
    const t = next();
    if (!t || t.t !== 'op' || t.v !== ')') throw new SyntaxError('A bracket is missing its closing ")".');
  };

  function parseExpr() { return parseAdd(); }
  function parseAdd() {
    let a = parseMul();
    for (;;) {
      const t = peek();
      if (t && t.t === 'op' && (t.v === '+' || t.v === '-')) { next(); a = {type: 'bin', op: t.v, a, b: parseMul()}; }
      else return a;
    }
  }
  function parseMul() {
    let a = parseUnary();
    for (;;) {
      const t = peek();
      if (t && t.t === 'op' && (t.v === '*' || t.v === '/')) { next(); a = {type: 'bin', op: t.v, a, b: parseUnary()}; }
      else if (startsImplicit(t)) a = {type: 'bin', op: '*', a, b: parsePow(), implicit: true};
      else return a;
    }
  }
  function startsImplicit(t) {
    if (!t) return false;
    if (t.t === 'op' && t.v === '|') return absDepth === 0; // |x| after a factor opens a new abs only at top level
    return startsOperand(t);
  }
  function parseUnary() {
    const t = peek();
    if (t && t.t === 'op' && (t.v === '-' || t.v === '+')) {
      next();
      const a = parseUnary();
      return t.v === '-' ? {type: 'neg', a} : a;
    }
    return parsePow();
  }
  function parsePow() {
    const base = parsePostfix();
    const t = peek();
    if (t && t.t === 'op' && t.v === '^') {
      next();
      return {type: 'bin', op: '^', a: base, b: parseUnary()}; // right-assoc, allows 2^-1
    }
    return base;
  }
  function parsePostfix() {
    let a = parseAtom();
    while (peek() && peek().t === 'op' && peek().v === '!') { next(); a = {type: 'fact', a}; }
    return a;
  }
  function parseAtom() {
    const t = next();
    if (!t) throw new SyntaxError('The expression stops too early.');
    if (t.t === 'num') return {type: 'num', v: t.v};
    if (t.t === 'ncr') return {type: 'call', fn: t.v, args: [{type: 'num', v: t.a}, {type: 'num', v: t.b}]};
    if (t.t === 'id') {
      if (t.v in CONSTS) return {type: 'const', name: t.v};
      if ((t.v === 'C' || t.v === 'P') && peek() && peek().t === 'op' && peek().v === '(') {
        next();
        const args = parseArgs();
        return {type: 'call', fn: t.v, args};
      }
      return {type: 'var', name: t.v};
    }
    if (t.t === 'fn') {
      const n = peek();
      if (n && n.t === 'op' && n.v === '(') {
        next();
        const args = parseArgs();
        let call = {type: 'call', fn: t.v, args};
        // sin(x)^2 means (sin x)^2 — handled by parsePow on return
        return call;
      }
      // Function without brackets: sin x, sin 2x, sqrt 9, sin^2 x
      if (n && n.t === 'op' && n.v === '^') {
        next();
        // sin^-1 x / sin^-1(x) means the inverse function
        const m1 = peek(), one = toks[p + 1];
        if (m1 && m1.t === 'op' && m1.v === '-' && one && one.t === 'num' && one.v === 1 && INVERSE[t.v]) {
          p += 2;
          const nn = peek();
          if (nn && nn.t === 'op' && nn.v === '(') { next(); return {type: 'call', fn: INVERSE[t.v], args: parseArgs()}; }
          return {type: 'call', fn: INVERSE[t.v], args: [parseBareArg()]};
        }
        const power = parsePostfix();
        const arg = parseBareArg();
        return {type: 'bin', op: '^', a: {type: 'call', fn: t.v, args: [arg]}, b: power};
      }
      // √3i, 2√3x, √2(x + 1): a bare root of a number covers just that number, as in textbooks (√3·i).
      // Trig keeps the whole product: sin 2x = sin(2x).
      if ((t.v === 'sqrt' || t.v === 'cbrt') && n && n.t === 'num') return {type: 'call', fn: t.v, args: [parsePow()]};
      return {type: 'call', fn: t.v, args: [parseBareArg()]};
    }
    if (t.t === 'op' && t.v === '(') {
      const e = parseExpr();
      expectClose();
      return e;
    }
    if (t.t === 'op' && t.v === '|') {
      absDepth++;
      const e = parseExpr();
      absDepth--;
      const c = next();
      if (!c || c.t !== 'op' || c.v !== '|') throw new SyntaxError('An absolute value bar "|" is not closed.');
      return {type: 'abs', a: e};
    }
    throw new SyntaxError(`I didn't expect "${t.v}" there.`);
  }
  // Argument of a bracket-less function: a product of factors that stops at + − and at another function.
  function parseBareArg() {
    let a = parseUnaryNoFn();
    for (;;) {
      const t = peek();
      if (t && t.t !== 'fn' && startsOperand(t) && !(t.t === 'op')) a = {type: 'bin', op: '*', a, b: parsePow(), implicit: true};
      else if (t && t.t === 'op' && t.v === '(') a = {type: 'bin', op: '*', a, b: parsePow(), implicit: true};
      else return a;
    }
  }
  function parseUnaryNoFn() {
    const t = peek();
    if (t && t.t === 'op' && t.v === '-') { next(); return {type: 'neg', a: parseUnaryNoFn()}; }
    return parsePow();
  }
  function parseArgs() {
    const args = [];
    if (peek() && peek().t === 'op' && peek().v === ')') { next(); return args; }
    for (;;) {
      args.push(parseExpr());
      const t = next();
      if (!t) throw new SyntaxError('A bracket is missing its closing ")".');
      if (t.t === 'op' && t.v === ')') return args;
      if (!(t.t === 'op' && t.v === ',')) throw new SyntaxError(`I didn't expect "${t.v}" there.`);
    }
  }

  const ast = parseExpr();
  if (p < toks.length) {
    const t = toks[p];
    throw new SyntaxError(t.t === 'op' && t.v === ')' ? 'There is an extra ")".' : `I didn't expect "${t.v}" there.`);
  }
  return ast;
}

/** Evaluate an AST. Unknown variables evaluate to NaN. */
export function evaluate(ast, scope = {}) {
  switch (ast.type) {
    case 'num': return ast.v;
    case 'const': return CONSTS[ast.name];
    case 'var': return Object.prototype.hasOwnProperty.call(scope, ast.name) ? Number(scope[ast.name]) : NaN;
    case 'neg': return -evaluate(ast.a, scope);
    case 'abs': return Math.abs(evaluate(ast.a, scope));
    case 'fact': return factorial(evaluate(ast.a, scope));
    case 'call': {
      const f = FUNCS[ast.fn];
      return f ? f(...ast.args.map(x => evaluate(x, scope))) : NaN;
    }
    case 'bin': {
      const a = evaluate(ast.a, scope), b = evaluate(ast.b, scope);
      switch (ast.op) {
        case '+': return a + b;
        case '-': return a - b;
        case '*': return a * b;
        case '/': return a / b;
        case '^': return powReal(a, b);
      }
    }
  }
  return NaN;
}

// Real power: allows odd roots of negatives, e.g. (−8)^(1/3) = −2.
function powReal(a, b) {
  if (a < 0 && !Number.isInteger(b)) {
    const inv = 1 / b;
    if (Math.abs(inv - Math.round(inv)) < 1e-9 && Math.round(inv) % 2 !== 0) return -Math.pow(-a, b);
  }
  return Math.pow(a, b);
}

const cache = new Map();
/** Compile a source string to a function of a scope object. Cached. */
export function compile(src) {
  const key = String(src);
  if (cache.has(key)) return cache.get(key);
  const ast = parse(key);
  const fn = scope => evaluate(ast, scope || {});
  if (cache.size > 500) cache.clear();
  cache.set(key, fn);
  return fn;
}

/** Set of variable names used in an AST. */
export function variables(ast, out = new Set()) {
  if (ast.type === 'var') out.add(ast.name);
  for (const k of ['a', 'b']) if (ast[k]) variables(ast[k], out);
  if (ast.args) ast.args.forEach(x => variables(x, out));
  return out;
}

// Deterministic sample values (avoid integers and small symmetric values that hide errors).
const SAMPLES = [0.731, -1.274, 1.913, 2.617, -0.418, 3.142, -2.381, 0.259, 1.487, -3.05];

/**
 * Numerical equivalence of two expressions over the given variables.
 * Points where either side is not finite are skipped; at least 3 valid points are required.
 */
export function equivalent(a, b, vars = ['x'], {samples = 6, tol = 1e-6} = {}) {
  let fa, fb;
  try { fa = typeof a === 'function' ? a : compile(a); fb = typeof b === 'function' ? b : compile(b); } catch { return false; }
  let valid = 0;
  for (let k = 0; k < SAMPLES.length && valid < samples; k++) {
    const scope = {};
    vars.forEach((v, i) => { scope[v] = SAMPLES[(k + 3 * i) % SAMPLES.length] * (1 + 0.37 * i); });
    const x = fa(scope), y = fb(scope);
    if (!Number.isFinite(x) || !Number.isFinite(y)) continue;
    if (Math.abs(x - y) > tol * Math.max(1, Math.abs(x), Math.abs(y))) return false;
    valid++;
  }
  return valid >= 3;
}

// ---------- TeX printing (used for the live preview of typed answers) ----------
const PREC = {'+': 1, '-': 1, '*': 2, '/': 2, '^': 4};
const TEX_FN = {sin: '\\sin', cos: '\\cos', tan: '\\tan', ln: '\\ln', log: '\\log', exp: '\\exp', sec: '\\sec', csc: '\\csc', cot: '\\cot',
  asin: '\\sin^{-1}', acos: '\\cos^{-1}', atan: '\\tan^{-1}', arcsin: '\\sin^{-1}', arccos: '\\cos^{-1}', arctan: '\\tan^{-1}', cosec: '\\operatorname{cosec}'};
const GREEK_TEX = {alpha: '\\alpha', beta: '\\beta', gamma: '\\gamma', theta: '\\theta', lambda: '\\lambda', mu: '\\mu', sigma: '\\sigma', phi: '\\phi', omega: '\\omega'};

function prec(n) {
  if (n.type === 'bin') return PREC[n.op];
  if (n.type === 'neg') return 1.5;
  return 5;
}
const numTex = v => {
  if (!Number.isFinite(v)) return '?';
  const s = String(Math.abs(v) < 1e-4 && v !== 0 || Math.abs(v) >= 1e12 ? v.toExponential() : +v.toPrecision(12));
  return s.includes('e') ? s.replace(/e\+?(-?\d+)/, '\\times10^{$1}') : s;
};

/** Render an AST as TeX. */
export function toTex(n) {
  const wrap = (c, p) => prec(c) < p ? `\\left(${toTex(c)}\\right)` : toTex(c);
  switch (n.type) {
    case 'num': return numTex(n.v);
    case 'const': return n.name === 'pi' ? '\\pi' : 'e';
    case 'var': return GREEK_TEX[n.name] || n.name;
    case 'neg': return '-' + wrap(n.a, 2);
    case 'abs': return `\\left|${toTex(n.a)}\\right|`;
    case 'fact': return wrap(n.a, 5) + '!';
    case 'call': {
      if (n.fn === 'sqrt') return `\\sqrt{${toTex(n.args[0])}}`;
      if (n.fn === 'cbrt') return `\\sqrt[3]{${toTex(n.args[0])}}`;
      if (n.fn === 'abs') return `\\left|${toTex(n.args[0])}\\right|`;
      if ((n.fn === 'nCr' || n.fn === 'C') && n.args.length === 2) return `{}^{${toTex(n.args[0])}}C_{${toTex(n.args[1])}}`;
      if ((n.fn === 'nPr' || n.fn === 'P') && n.args.length === 2) return `{}^{${toTex(n.args[0])}}P_{${toTex(n.args[1])}}`;
      if (n.fn === 'log' && n.args.length === 2) return `\\log_{${toTex(n.args[1])}}\\left(${toTex(n.args[0])}\\right)`;
      if (/^(sin|cos|tan)d$/.test(n.fn)) return `${TEX_FN[n.fn.slice(0, 3)]}\\left(${toTex(n.args[0])}^{\\circ}\\right)`;
      const name = TEX_FN[n.fn] || `\\operatorname{${n.fn}}`;
      return `${name}\\left(${n.args.map(toTex).join(', ')}\\right)`;
    }
    case 'bin': {
      if (n.op === '/') return `\\frac{${toTex(n.a)}}{${toTex(n.b)}}`;
      if (n.op === '^') return `${wrap(n.a, 5)}^{${toTex(n.b)}}`;
      if (n.op === '*') {
        if (n.a.type === 'neg') return '-' + toTex({...n, a: n.a.a});
        const left = wrap(n.a, 2), right = wrap(n.b, 2.1);
        if (n.implicit && /\\[a-zA-Z]+$/.test(left) && /^[a-zA-Z]/.test(right)) return left + ' ' + right;
        const needDot = /\d$/.test(left) && /^[\d.]/.test(right) || n.b.type === 'neg';
        return left + (needDot ? ' \\times ' : n.implicit ? '' : ' \\times ') + right;
      }
      const right = n.op === '-' ? wrap(n.b, 1.6) : wrap(n.b, 1);
      return `${toTex(n.a)} ${n.op} ${right}`;
    }
  }
  return '';
}

/** Convenience: TeX for a source string, or null when it does not parse. */
export function sourceToTex(src) {
  try { return toTex(parse(src)); } catch { return null; }
}
