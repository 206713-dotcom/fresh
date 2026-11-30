// Seeded randomness and formatting helpers for question generators (spec §5, §8).
// Pure module: no DOM, runs in Node and the browser.
//
// Topic modules import it as
//   import {R, tex, plain, gcd, simplify} from '../../js/gen.js';
// and write generators like
//   make(r) {
//     const a = r.int(2, 9), b = r.nonzero(-9, 9);
//     return {prompt: `Expand $${a}(x${tex.signed(b)})$.`,
//             answer: {type: 'expr', value: plain.poly([a, a * b]), form: 'expanded'}, ...};
//   }
//
// Conventions: `tex.*` returns TeX for prompts and solutions (no surrounding $…$);
// `plain.*` returns plain strings that the expression parser reads (answer values).

// ---------------------------------------------------------------- seeding

/** 32-bit hash of a string (FNV-1a with a murmur3 finaliser), used for string seeds. */
function hashSeed(str) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  h ^= h >>> 16; h = Math.imul(h, 0x85ebca6b);
  h ^= h >>> 13; h = Math.imul(h, 0xc2b2ae35);
  h ^= h >>> 16;
  return h >>> 0;
}

/** Integers 0…2³²−1 are used directly; anything else (strings, decimals, negatives) is hashed. */
function seedState(seed) {
  if (typeof seed === 'number' && Number.isInteger(seed) && seed >= 0 && seed < 2 ** 32) return seed >>> 0;
  return hashSeed(String(seed));
}

/**
 * Seeded pseudo-random number generator (mulberry32). The same seed always gives the same sequence,
 * so a generator called with `new R(seed)` reproduces the same question.
 * @example const r = new R(42); r.int(1, 6); // same value on every run
 * @example const r = R.from('pythagoras:g-hyp:2026-11-28');
 */
export class R {
  /** @param {number|string} [seed=0] */
  constructor(seed = 0) {
    this.state = seedState(seed);
  }

  /** Make a generator from a string seed (hashed). @example R.from('topic:q3:7').int(1, 9) */
  static from(str) {
    return new R(String(str));
  }

  /** Next float in [0, 1). @example r.next() // 0.7224… */
  next() {
    let t = (this.state = (this.state + 0x6D2B79F5) >>> 0);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }

  /** Integer in [a, b], both ends included (the bounds may be given in either order). @example r.int(1, 6) // 4 */
  int(a, b) {
    if (a > b) [a, b] = [b, a];
    const lo = Math.ceil(a), hi = Math.floor(b);
    if (hi < lo) throw new RangeError(`R.int: no integer between ${a} and ${b}`);
    return lo + Math.floor(this.next() * (hi - lo + 1));
  }

  /**
   * Decimal in [a, b] with `dp` decimal places, uniform over that grid (default 1 d.p.).
   * @example r.float(1, 10, 1) // 7.3
   * @example r.float(0, 1, 2)  // 0.46
   */
  float(a, b, dp = 1) {
    if (a > b) [a, b] = [b, a];
    const lo = Math.ceil(roundTo(a * 10 ** dp, 6)), hi = Math.floor(roundTo(b * 10 ** dp, 6));
    if (hi < lo) throw new RangeError(`R.float: no ${dp} d.p. value between ${a} and ${b}`);
    return roundTo(this.int(lo, hi) / 10 ** dp, dp);
  }

  /** One element of a non-empty array. @example r.pick(['cm', 'm', 'km']) // 'm' */
  pick(arr) {
    if (!arr || !arr.length) throw new RangeError('R.pick: empty array');
    return arr[this.int(0, arr.length - 1)];
  }

  /** `n` elements from distinct positions, in random order. @example r.pickN([2, 3, 5, 7, 11], 2) // [7, 2] */
  pickN(arr, n) {
    if (!arr || n > arr.length) throw new RangeError(`R.pickN: cannot pick ${n} from ${arr ? arr.length : 0}`);
    return this.shuffle(arr).slice(0, n);
  }

  /** Shuffled copy (Fisher–Yates); the input array is not changed. @example r.shuffle([1, 2, 3]) // [3, 1, 2] */
  shuffle(arr) {
    const out = [...arr];
    for (let i = out.length - 1; i > 0; i--) {
      const j = this.int(0, i);
      [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
  }

  /** Integer in [a, b] that is not 0. @example r.nonzero(-5, 5) // -3 */
  nonzero(a, b) {
    if (a > b) [a, b] = [b, a];
    const lo = Math.ceil(a), hi = Math.floor(b);
    const hasZero = lo <= 0 && hi >= 0;
    const count = hi - lo + 1 - (hasZero ? 1 : 0);
    if (count <= 0) throw new RangeError(`R.nonzero: no non-zero integer between ${a} and ${b}`);
    const k = lo + this.int(0, count - 1);
    return hasZero && k >= 0 ? k + 1 : k;
  }

  /** −1 or +1 with equal chance. @example a * r.sign() */
  sign() {
    return this.next() < 0.5 ? -1 : 1;
  }

  /** true with probability p. @example if (r.chance(0.3)) … */
  chance(p) {
    return this.next() < p;
  }
}

// ---------------------------------------------------------------- number theory and rounding

/** Greatest common divisor of two integers, always ≥ 0. @example gcd(12, 18) // 6; gcd(0, 5) // 5 */
export function gcd(a, b) {
  a = Math.abs(Math.round(a)); b = Math.abs(Math.round(b));
  while (b) [a, b] = [b, a % b];
  return a;
}

/** Lowest common multiple of two integers, ≥ 0. @example lcm(4, 6) // 12 */
export function lcm(a, b) {
  if (!a || !b) return 0;
  return Math.abs(Math.round(a) / gcd(a, b) * Math.round(b));
}

/**
 * Fraction p/q in lowest terms, sign on the numerator, denominator > 0.
 * Terminating decimals are scaled to integers first.
 * @example simplify(6, -8) // [-3, 4]
 * @example simplify(1.5, 2) // [3, 4]
 */
export function simplify(p, q) {
  if (!q) throw new RangeError('simplify: the denominator is 0');
  let k = 0;
  while ((!Number.isInteger(p) || !Number.isInteger(q)) && k++ < 12) {
    p = roundTo(p * 10, 12); q = roundTo(q * 10, 12);
  }
  const g = gcd(p, q) || 1;
  let a = Math.round(p) / g, b = Math.round(q) / g;
  if (b < 0) { a = -a; b = -b; }
  return [a + 0, b]; // + 0 turns −0 into 0
}

/** x · 10^k computed on the decimal representation, so 1.005 shifts to exactly 100.5. */
function shift(x, k) {
  const [m, e] = x.toExponential().split('e');
  return Number(`${m}e${Number(e) + k}`);
}

/**
 * Round to `dp` decimal places, halves away from zero, using the number as it is written
 * (so 2.675 → 2.68 and 1.005 → 1.01, as a person would round). Negative dp rounds to tens, hundreds…
 * @example roundTo(3.14159, 2) // 3.14
 * @example roundTo(1234, -2)   // 1200
 */
export function roundTo(x, dp = 0) {
  if (!Number.isFinite(x) || x === 0) return x === 0 ? 0 : x;
  const r = shift(Math.round(shift(Math.abs(x), dp)), -dp);
  return x < 0 ? -r || 0 : r;
}

/** Decimal exponent of x: 1234 → 3, 0.05 → −2. */
function exponentOf(x) {
  return Number(Math.abs(x).toExponential().split('e')[1]);
}

/**
 * Round to `sf` significant figures.
 * @example sigfig(1234.5, 3)    // 1230
 * @example sigfig(0.0004567, 2) // 0.00046
 */
export function sigfig(x, sf) {
  if (!Number.isFinite(x) || x === 0) return x === 0 ? 0 : x;
  return roundTo(x, sf - 1 - exponentOf(x));
}

/** Primes ≤ n (sieve). @example primes(20) // [2, 3, 5, 7, 11, 13, 17, 19] */
export function primes(n) {
  n = Math.floor(n);
  if (n < 2) return [];
  const sieve = new Uint8Array(n + 1);
  const out = [];
  for (let i = 2; i <= n; i++) {
    if (sieve[i]) continue;
    out.push(i);
    for (let j = i * i; j <= n; j += i) sieve[j] = 1;
  }
  return out;
}

/** Positive factors (divisors) of a positive integer, ascending. @example factors(12) // [1, 2, 3, 4, 6, 12] */
export function factors(n) {
  n = Math.abs(Math.round(n));
  const low = [], high = [];
  for (let i = 1; i * i <= n; i++) {
    if (n % i) continue;
    low.push(i);
    if (i * i !== n) high.unshift(n / i);
  }
  return [...low, ...high];
}

/** Prime factors with repeats, ascending (for prime factorisation). @example primeFactors(60) // [2, 2, 3, 5] */
export function primeFactors(n) {
  n = Math.abs(Math.round(n));
  const out = [];
  for (let p = 2; p * p <= n; p++) while (n % p === 0) { out.push(p); n /= p; }
  if (n > 1) out.push(n);
  return out;
}

// ---------------------------------------------------------------- formatting

/** Strip binary float noise: 0.1 + 0.2 → 0.3 (12 significant figures). */
function tidy(x) {
  return Number.isInteger(x) ? x : Number(x.toPrecision(12));
}

function finite(n, who) {
  if (typeof n !== 'number' || !Number.isFinite(n)) throw new RangeError(`${who}: ${n} is not a finite number`);
  return n;
}

/** Group the integer part of a plain decimal string in threes when it has 5+ digits. */
function group(s, sep) {
  const [i, f] = s.split('.');
  const g = i.length >= 5 ? i.replace(/\B(?=(\d{3})+$)/g, sep) : i;
  return f === undefined ? g : `${g}.${f}`;
}

/** Decimal string without exponent where possible, or null for huge/tiny values that need standard form. */
function decimalString(x) {
  const s = String(Math.abs(tidy(x)));
  return s.includes('e') ? null : s;
}

function texNum(n) {
  finite(n, 'tex.num');
  const v = tidy(n);
  if (v === 0) return '0';
  const s = decimalString(v);
  const body = s !== null ? group(s, '\\,') : (() => {
    const [m, e] = Math.abs(v).toExponential().split('e');
    return `${m} \\times 10^{${Number(e)}}`;
  })();
  return (v < 0 ? '-' : '') + body;
}

function plainNum(n) {
  finite(n, 'plain.num');
  const v = tidy(n);
  return String(v === 0 ? 0 : v);
}

/** Shared builder: `num` formats a magnitude, `pow(v, k)` writes v to the power k. */
function coefWith(num, c, v, first) {
  finite(c, 'coef');
  const t = tidy(c);
  if (t === 0) return '';
  const sign = t < 0 ? '-' : first ? '' : '+';
  const a = Math.abs(t);
  return sign + (a === 1 && v ? v : num(a) + v);
}
function powerWith(fmt, v, power) {
  if (power === 0) return '';
  if (power === 1) return v;
  return fmt(v, power);
}

/**
 * TeX helpers for prompts and solutions. All return TeX without surrounding $…$.
 */
export const tex = {
  /**
   * A coefficient attached to a variable, with its sign: '+' is written unless `first`; 1 and −1 are hidden.
   * Returns '' when c is 0, so terms can be concatenated.
   * @example tex.coef(-1, 'x', true) // '-x'
   * @example tex.coef(3, 'x')        // '+3x'
   * @example tex.coef(5, '')         // '+5'  (constant term)
   */
  coef(c, v = '', first = false) {
    return coefWith(texNum, c, v, first);
  },

  /**
   * One term c·v^power (power 0 → constant). `first` (default true) omits a leading '+'.
   * @example tex.term(3, 'x', 2)        // '3x^{2}'
   * @example tex.term(-1, 'x', 1)       // '-x'
   * @example tex.term(2, 'x', 1, false) // '+2x'
   */
  term(c, v = 'x', power = 1, first = true) {
    return coefWith(texNum, c, powerWith((b, k) => `${b}^{${k}}`, v, power), first);
  },

  /**
   * Polynomial from coefficients, highest power first; zero terms are skipped.
   * @example tex.poly([1, -5, 6], 'x') // 'x^{2}-5x+6'
   * @example tex.poly([2, 0, -1])      // '2x^{2}-1'
   */
  poly(coeffs, v = 'x') {
    const n = coeffs.length - 1;
    let out = '';
    coeffs.forEach((c, i) => { if (c) out += tex.term(c, v, n - i, out === ''); });
    return out || '0';
  },

  /**
   * Fraction p/q in lowest terms (pass raw = true to keep it unsimplified); whole numbers print plainly.
   * @example tex.frac(6, 8)       // '\\frac{3}{4}'
   * @example tex.frac(-6, 8)      // '-\\frac{3}{4}'
   * @example tex.frac(4, 2)       // '2'
   * @example tex.frac(6, 8, true) // '\\frac{6}{8}'
   */
  frac(p, q, raw = false) {
    if (!q) throw new RangeError('tex.frac: the denominator is 0');
    const [a, b] = raw ? (q < 0 ? [-p, -q] : [p, q]) : simplify(p, q);
    if (b === 1) return texNum(a);
    return `${a < 0 ? '-' : ''}\\frac{${texNum(Math.abs(a))}}{${texNum(b)}}`;
  },

  /**
   * A number for TeX: float noise removed, 5+ digit whole parts grouped with thin spaces,
   * very large or small values in standard form. Throws on NaN/Infinity so generator bugs surface.
   * @example tex.num(0.1 + 0.2) // '0.3'
   * @example tex.num(12345)     // '12\\,345'
   * @example tex.num(3.2e-7)    // '3.2 \\times 10^{-7}'
   */
  num: texNum,

  /**
   * A number with an explicit sign, for building expressions like `x${tex.signed(b)}`.
   * @example tex.signed(3)  // '+3'
   * @example tex.signed(-3) // '-3'
   */
  signed(n) {
    finite(n, 'tex.signed');
    return n < 0 ? texNum(n) : '+' + texNum(n);
  }
};

/**
 * Plain-text helpers that produce strings the expression parser reads — use them for answer values,
 * e.g. {type: 'expr', value: plain.poly([3, -5, 6])}.
 */
export const plain = {
  /** Number without float noise. @example plain.num(0.1 + 0.2) // '0.3' */
  num: plainNum,

  /** Signed coefficient, like tex.coef. @example plain.coef(-1, 'x', true) // '-x' */
  coef(c, v = '', first = false) {
    return coefWith(plainNum, c, v, first);
  },

  /** One term, like tex.term. @example plain.term(4, 'x', 3) // '4x^3' */
  term(c, v = 'x', power = 1, first = true) {
    return coefWith(plainNum, c, powerWith((b, k) => `${b}^${k}`, v, power), first);
  },

  /** Polynomial, highest power first. @example plain.poly([3, -5, 6]) // '3x^2-5x+6' */
  poly(coeffs, v = 'x') {
    const n = coeffs.length - 1;
    let out = '';
    coeffs.forEach((c, i) => { if (c) out += plain.term(c, v, n - i, out === ''); });
    return out || '0';
  },

  /** Fraction in lowest terms as 'p/q' (whole numbers print plainly). @example plain.frac(6, 8) // '3/4' */
  frac(p, q) {
    const [a, b] = simplify(p, q);
    return b === 1 ? plainNum(a) : `${plainNum(a)}/${plainNum(b)}`;
  }
};
