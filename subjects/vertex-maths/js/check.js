// Answer checking for every AnswerSpec type (spec §5, §8), slip diagnosis, and display/typeable
// text for answers. Pure module (no DOM): shared by practice, review, the level test and the validator.
//
//   check(spec, input)    → {correct, feedback?, normalized?, invalid?}
//                           invalid: the input could not be read (empty, unparseable, wrong kind). The UI does not
//                           count it as an attempt; `feedback` then says kindly what format is expected.
//   answerText(spec)      → plain display text with real minus signs: '3x + 12', '7/2', '(3, −2)', 'x = 2 or x = −3'
//   answerTex(spec)       → TeX for the same ('\frac{7}{2}', '14\text{ cm}'); mcq → the choice text unchanged
//   answerInput(spec)     → a string check() accepts as correct, for every valid spec
//   diagnose(v, e, spec?) → one short sentence about a likely slip, or null
//   parseNumber(str)      → {value, kind, dp, sf, …} | null
//   kindHint(spec)        → placeholder text for the answer box
//
// Number specs also take these optional keys (additive to spec §5):
//   form: 'standard' | 'fraction' | 'decimal'  — the answer must be written that way
//         ('fraction' means a fraction or mixed number in lowest terms; a whole number is fine when the value is whole).
// Set specs also take dp / sf (applied to every value) and var (the letter shown in answerText; default 'x',
// null for a plain list like '2, 3').

import {parse, evaluate, equivalent, toTex, variables} from './expr.js';
import {roundTo, sigfig, gcd} from './gen.js';

const MINUS = '\u2212';
const NNBSP = '\u202F'; // narrow no-break space, for grouping digits in display text

// ================================================================ 1. Cleaning typed input

const SUPERSCRIPT = {'⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁻': '-', '⁺': '+'};

/** Unicode → ASCII clean-up shared by all answer types: minus signs, odd spaces, superscripts, fraction slashes. */
function clean(input) {
  if (input === null || input === undefined || typeof input === 'object') return '';
  return String(input)
    .replace(/[\u200B-\u200D\u2060\uFEFF]/g, '')
    .replace(/[\u00A0\u1680\u2000-\u200A\u202F\u205F\u3000]/g, ' ')
    .replace(/[\u2212\u2012\u2013\u2014\uFE63\uFF0D]/g, '-')
    .replace(/[\u2044\u2215]/g, '/')
    .replace(/[\u00BA\u02DA]/g, '°')                       // º (ordinal) and ˚ (ring) typed for the degree sign
    .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]+/g, m => '^' + [...m].map(c => SUPERSCRIPT[c]).join(''))
    .replace(/\s+/g, ' ')
    .trim();
}

/** "answer: 14", "The answer is 14", "Ans = 14" → "14". */
function stripAnswerWord(s) {
  return s.replace(/^(?:the\s+)?(?:final\s+)?(?:answer|ans)\b\s*(?:is\b|:|=)?\s*/i, '');
}

/** One trailing full stop: "14." → "14", "3x + 1." → "3x + 1". */
function stripStop(s) {
  return s.replace(/\s*\.$/, '').trim();
}

// A label a student may write before a number: x, y, a, AB, P(A), f(2), area, ∠ABC …
const NUMBER_LABEL = /^[A-Za-zα-ωΑ-Ω∠][\w\s'′()|,^∠α-ω-]{0,40}$/;

/** "x = 3", "P(A) = 0.3", "≈ 3.14", "x ≈ 3.14" → the value. Only one '=' / '≈' is allowed. */
function stripNumberLabel(s) {
  const m = /^([^=≈~≃]*)[=≈~≃]\s*(.*)$/.exec(s);
  if (!m || /[=≈~≃]/.test(m[2])) return s;
  const left = m[1].trim();
  return left === '' || NUMBER_LABEL.test(left) ? m[2] : s;
}

// "y =", "f(x) =", "f'(x) =", "f^-1(x) =", "fg(x) =", "dy/dx =", "d^2y/dx^2 =", "LHS =" before an expression.
const EXPR_LABEL = /^(?:lhs|rhs|d(?:\^?2)?\s*[a-z]\s*\/\s*d\s*[a-z](?:\^?2)?|[a-z]{1,2}'*(?:\^-1)?\s*\(\s*[a-z0-9]*\s*\)|[a-z]'*)\s*=\s*/i;

// ================================================================ 2. Numbers

const VULGAR = {
  '½': [1, 2], '⅓': [1, 3], '⅔': [2, 3], '¼': [1, 4], '¾': [3, 4], '⅕': [1, 5], '⅖': [2, 5], '⅗': [3, 5], '⅘': [4, 5],
  '⅙': [1, 6], '⅚': [5, 6], '⅐': [1, 7], '⅛': [1, 8], '⅜': [3, 8], '⅝': [5, 8], '⅞': [7, 8], '⅑': [1, 9], '⅒': [1, 10]
};
const VULGAR_RE = new RegExp(`^(\\d+)?\\s*([${Object.keys(VULGAR).join('')}])$`);

const safe = (...xs) => xs.every(Number.isSafeInteger);

/** Significant figures typed: trailing zeros of a whole number are ambiguous, hence the [sf, sfMax] range. */
function sigInfo(intD, fracD, point) {
  const all = (intD + fracD).replace(/^0+/, '');
  if (!all) return {sf: null, sfMax: null}; // zero: any number of s.f.
  if (point) return {sf: all.length, sfMax: all.length};
  return {sf: all.replace(/0+$/, '').length, sfMax: all.length};
}

/** Unsigned integer or decimal, with thousands separators ("1,000", "1 000") or a decimal comma ("3,5"). */
function readDecimal(b) {
  let m, intD, fracD = '', point = false;
  if ((m = /^(\d+)(?:\.(\d*))?$/.exec(b))) {
    intD = m[1];
    if (m[2] !== undefined) { point = true; fracD = m[2]; }
  } else if ((m = /^\.(\d+)$/.exec(b))) {
    intD = ''; fracD = m[1]; point = true;
  } else if ((m = /^([1-9]\d{0,2}(?:,\d{3})+)(?:\.(\d*))?$/.exec(b)) || (m = /^([1-9]\d{0,2}(?: \d{3})+)(?:\.(\d*))?$/.exec(b))) {
    intD = m[1].replace(/[, ]/g, '');
    if (m[2] !== undefined) { point = true; fracD = m[2]; }
  } else if ((m = /^(\d+),(\d+)$/.exec(b))) {
    // Only reached when the comma cannot be a thousands separator ("3,5", "12,50", "0,500").
    intD = m[1]; fracD = m[2]; point = true;
  } else return null;
  const intText = intD.replace(/^0+(?=\d)/, '') || '0';
  const mag = Number(intText + (fracD ? '.' + fracD : ''));
  const num = Number((intD + fracD).replace(/^0+(?=\d)/, '') || '0'), den = 10 ** fracD.length;
  return {
    mag, kind: point ? 'decimal' : 'int', dp: fracD.length, ...sigInfo(intD, fracD, point),
    ...(safe(num, den) ? {num, den} : {}),
    text: intText + (fracD ? '.' + fracD : '')
  };
}

/** a/b with optional decimals and a sign on the denominator ("3/−4"). */
function readFraction(b) {
  const m = /^(\d+(?:\.\d+)?)\s*\/\s*([+-])?\s*(\d+(?:\.\d+)?)$/.exec(b);
  if (!m) return null;
  const n = readDecimal(m[1]), d = readDecimal(m[3]);
  if (!n || !d || d.mag === 0) return null;
  const num = n.num * d.den, den = n.den * d.num;
  const whole = n.kind === 'int' && d.kind === 'int';
  return {
    mag: n.mag / d.mag, kind: 'fraction', dp: null, sf: null, sfMax: null, neg: m[2] === '-',
    ...(safe(num, den) ? {num, den} : {}),
    simplest: whole && d.mag !== 1 && gcd(n.mag, d.mag) === 1,
    text: `${n.text}/${d.text}`
  };
}

/** Mixed number "3 1/2" (proper fractional part only). */
function readMixed(b) {
  const m = /^(\d+)\s+(\d+)\s*\/\s*(\d+)$/.exec(b);
  if (!m) return null;
  const w = Number(m[1]), n = Number(m[2]), d = Number(m[3]);
  if (!d || n >= d || !safe(w * d + n)) return null;
  return {mag: w + n / d, kind: 'mixed', dp: null, sf: null, sfMax: null, num: w * d + n, den: d,
    simplest: n > 0 && gcd(n, d) === 1, text: `${w} ${n}/${d}`};
}

/** Unicode vulgar fractions: "½", "2½", "2 ¾". */
function readVulgar(b) {
  const m = VULGAR_RE.exec(b);
  if (!m) return null;
  const [n, d] = VULGAR[m[2]];
  const w = m[1] ? Number(m[1]) : 0;
  return {mag: w + n / d, kind: m[1] ? 'mixed' : 'fraction', dp: null, sf: null, sfMax: null, num: w * d + n, den: d,
    simplest: true, text: m[1] ? `${w} ${n}/${d}` : `${n}/${d}`};
}

/** Standard form: 3.2×10^4, 3.2x10^4, 3.2*10^4, 3.2e4, 3.2 × 10⁴ (superscripts already turned into ^), or 10^4. */
function readStandard(b) {
  let m, mant, exp;
  if ((m = /^(\d+(?:\.\d*)?|\.\d+)\s*(?:[*xX]\s*10\s*\^\s*\(?\s*([+-]?\d+)\s*\)?|[eE]\s*([+-]?\d+))$/.exec(b))) {
    mant = m[1]; exp = Number(m[2] ?? m[3]);
  } else if ((m = /^10\s*\^\s*\(?\s*([+-]?\d+)\s*\)?$/.exec(b))) {
    mant = '1'; exp = Number(m[1]);
  } else return null;
  const md = readDecimal(mant);
  if (!md) return null;
  const mag = Number(`${md.text}e${exp}`);
  if (!Number.isFinite(mag)) return null;
  const k = exp - md.dp;
  const num = k >= 0 ? md.num * 10 ** k : md.num, den = k >= 0 ? 1 : 10 ** -k;
  return {
    mag, kind: 'standard', dp: Math.max(0, -k), sf: md.sf, sfMax: md.sfMax,
    ...(safe(num, den) ? {num, den} : {}),
    mantissa: md.mag, exponent: exp,
    text: `${md.text} × 10^${exp < 0 ? MINUS + -exp : exp}`
  };
}

function readSigned(s) {
  let sign = 1;
  const m = /^([+-])\s*/.exec(s);
  if (m) { sign = m[1] === '-' ? -1 : 1; s = s.slice(m[0].length); }
  if (!s || /^[+-]/.test(s)) return null;
  const r = readDecimal(s) || readFraction(s) || readMixed(s) || readVulgar(s) || readStandard(s);
  if (!r) return null;
  const neg = (sign < 0) !== Boolean(r.neg);
  const out = {
    value: neg ? -r.mag : r.mag, kind: r.kind, dp: r.dp, sf: r.sf, sfMax: r.sfMax,
    text: (neg && r.mag !== 0 ? MINUS : '') + r.text
  };
  if (r.num !== undefined) { out.num = neg ? -r.num : r.num; out.den = r.den; }
  if (r.simplest !== undefined) out.simplest = r.simplest;
  if (r.mantissa !== undefined) { out.mantissa = neg ? -r.mantissa : r.mantissa; out.exponent = r.exponent; }
  return out;
}

/**
 * Read a typed number. Accepts integers, decimals, thousands separators ("1,000", "1 000"), a decimal comma
 * where it cannot be a thousands separator ("3,5"), fractions ("7/2", "3/−4"), mixed numbers ("3 1/2", "2½"),
 * percentages ("45%") and standard form ("3.2×10^4", "3.2e4", "3.2 × 10⁴").
 *
 * Returns null when the text is not a single number, otherwise
 *   {value, kind:'int'|'decimal'|'fraction'|'mixed'|'percent'|'standard', dp, sf, sfMax, text,
 *    num?, den?, simplest?, mantissa?, exponent?}
 * - dp / sf are counted from the typed digits (null for fractions; sf null for zero). For whole numbers with
 *   trailing zeros the s.f. are ambiguous: "1400" has sf 2 and sfMax 4.
 * - For kind 'percent', value is the number before the % sign ("45%" → 45) and `base` is how that number
 *   was written ('int', 'decimal', 'fraction' …).
 * - num/den: the exact rational as typed (unsimplified), when it fits in safe integers.
 * - simplest: for fractions and mixed numbers, whether the fraction is in lowest terms.
 * - text: a tidy display form ("3/−4" → "−3/4", "1,000" → "1000").
 * @example parseNumber('3 1/2') // {value: 3.5, kind: 'mixed', …}
 */
export function parseNumber(str) {
  let s = clean(str);
  if (!s) return null;
  s = /^\d+·\d+$/.test(s) ? s.replace('·', '.') : s.replace(/[×·⋅∙✕]/g, '*'); // "3·5" is a Cambridge decimal point
  const br = /^\((.*)\)$/.exec(s);
  if (br) return parseNumber(br[1]);
  const pc = /^(.*?)\s*%$/.exec(s);
  if (pc) {
    const inner = readSigned(pc[1]);
    return inner ? {...inner, kind: 'percent', base: inner.kind, text: inner.text + '%'} : null;
  }
  return readSigned(s);
}

// ================================================================ 3. Units

const UNIT_ALIASES = {
  mm: 'mm millimetre millimetres millimeter millimeters', cm: 'cm centimetre centimetres centimeter centimeters',
  m: 'm metre metres meter meters', km: 'km kilometre kilometres kilometer kilometers',
  in: 'in inch inches', ft: 'ft foot feet', mi: 'mi mile miles', unit: 'unit units',
  mm2: 'mm2', cm2: 'cm2', m2: 'm2', km2: 'km2', ha: 'ha hectare hectares',
  mm3: 'mm3', cm3: 'cm3 cc', m3: 'm3',
  ml: 'ml millilitre millilitres milliliter milliliters', cl: 'cl', l: 'l litre litres liter liters',
  mg: 'mg milligram milligrams', g: 'g gram grams', kg: 'kg kilogram kilograms kilo kilos', t: 't tonne tonnes',
  s: 's sec secs second seconds', min: 'min mins minute minutes', h: 'h hr hrs hour hours',
  day: 'day days', week: 'week weeks', month: 'month months', year: 'year years yr yrs',
  'm/s': 'm/s ms-1 mps m/sec', 'km/h': 'km/h kmh kph kmh-1 kmph km/hr kmhr km/hour', mph: 'mph', 'cm/s': 'cm/s cms-1 cm/sec', 'm/s2': 'm/s2 ms-2',
  deg: '° deg degs degree degrees', rad: 'rad rads radian radians', degc: '°c degc celsius degreesc degreescelsius',
  '%': '% percent percentage',
  $: '$ usd dollar dollars', '£': '£ gbp', '€': '€ eur euro euros', rm: 'rm myr ringgit',
  n: 'n newton newtons', j: 'j joule joules', w: 'w watt watts', pa: 'pa pascal pascals',
  'g/cm3': 'g/cm3', 'kg/m3': 'kg/m3'
};
const UNIT_OF = new Map();
for (const [key, names] of Object.entries(UNIT_ALIASES)) for (const n of names.split(' ')) UNIT_OF.set(n, key);
const UNIT_KEYS = new Set(UNIT_OF.values());
const LENGTH_UNITS = new Set(['mm', 'cm', 'm', 'km', 'in', 'ft', 'mi', 'unit']);
const CURRENCY = {$: '$', '£': '£', '€': '€', rm: 'RM'};

/** Canonical unit key: 'cm²', 'cm^2', 'sq cm', 'square centimetres' → 'cm2'; '°', 'degrees' → 'deg'. */
function unitKey(u) {
  if (u === null || u === undefined || u === '') return null;
  let k = clean(u).toLowerCase().replace(/\^/g, '').replace(/\s+/g, '').replace(/\.$/, '');
  let pow = '';
  if (/^(square|sq\.?)/.test(k)) { k = k.replace(/^(square|sq\.?)/, ''); pow = '2'; }
  else if (/^cubic/.test(k)) { k = k.slice(5); pow = '3'; }
  else if (/squared$/.test(k)) { k = k.slice(0, -7); pow = '2'; }
  else if (/cubed$/.test(k)) { k = k.slice(0, -5); pow = '3'; }
  const base = UNIT_OF.get(k);
  if (pow) return base && LENGTH_UNITS.has(base) ? base + pow : k + pow;
  if (base !== undefined) return base;
  const m = /^(.+?)([23])$/.exec(k);                     // 'units²' → 'units2' → 'unit2', 'metres^3' → 'm3'
  const b = m && UNIT_OF.get(m[1]);
  return b && LENGTH_UNITS.has(b) ? b + m[2] : k;
}

/** unitKey for what a student typed, read against the spec's unit: a bare "C" means °C on a temperature. */
function typedUnitKey(u, want) {
  const k = unitKey(u);
  return k === 'c' && want === 'degc' ? 'degc' : k;
}

/** Unit name for feedback sentences. */
function unitName(u) {
  const k = unitKey(u);
  if (k === 'deg') return 'degrees';
  if (k === 'rad') return 'radians';
  return clean(u);
}

/**
 * Split "14 cm" / "$7.50" / "30°" into the number text and the typed unit (null when none).
 * A trailing word is only taken as a unit when it is a recognised unit or the spec's own unit.
 */
function splitUnit(s, spec) {
  let unit = null;
  const cur = /^([+-]?)\s*(rm|myr|usd|us\$|gbp|eur|\$|£|€)\s*(?=[\d.])/i.exec(s);
  if (cur) { unit = cur[2]; s = cur[1] + s.slice(cur[0].length); }
  if (parseNumber(s)) return {num: s, unit};
  const want = unitKey(spec && spec.unit);
  for (let i = 1; i < s.length; i++) {
    if (!/[A-Za-z°%$£€µμ]/.test(s[i])) continue;
    const head = s.slice(0, i).trim(), tail = s.slice(i).trim();
    if (!head || !parseNumber(head)) continue;
    const key = typedUnitKey(tail, want);
    if (UNIT_KEYS.has(key) || (want && key === want)) return {num: head, unit: tail};
  }
  return {num: s, unit};
}

// ================================================================ 4. Comparing numbers

/**
 * Absolute tolerance for a value: max(tol, rel·|v|, floor), where floor is the spec's 1e-9, except that for
 * |v| < 0.001 it becomes 1e-6·|v| (so 0 is not accepted for 1.6×10⁻¹⁹), and 1e-12·|v| is always allowed so
 * float noise never fails huge values.
 */
function tolFor(spec, v) {
  const a = Math.abs(v);
  const floor = a === 0 || a >= 1e-3 ? 1e-9 : 1e-6 * a;
  return Math.max(Number(spec.tol) || 0, (Number(spec.rel) || 0) * a, floor, 1e-12 * a);
}
const closeTo = (a, b, tol) => Math.abs(a - b) <= tol;
/** Float-noise tolerance for "the same value": 1e-9 absolute for |v| ≥ 1, relative below that. */
const tiny = v => Math.max(1e-12 * Math.abs(v), Math.min(1e-9, 1e-9 * Math.abs(v))) || 1e-12;
const exponentOf = x => Number(Math.abs(x).toExponential().split('e')[1]);

/** The rational [n, d] (lowest terms, d > 0) of a spec's `exact` field, or null. */
function exactRational(spec) {
  if (spec.exact === undefined || spec.exact === null || spec.exact === false) return null;
  if (spec.exact === true) return toFraction(Number(spec.value));
  const p = parseNumber(String(spec.exact));
  if (!p || p.num === undefined || p.kind === 'percent') return null;
  const g = gcd(p.num, p.den) || 1;
  return [p.num / g + 0, p.den / g];
}

/** The expected numeric value: spec.value, or the value of spec.exact when value is missing. */
function expectedNumber(spec) {
  const v = toNumber(spec.value);
  if (Number.isFinite(v)) return v;
  const e = exactRational(spec);
  return e ? e[0] / e[1] : NaN;
}

/** A spec value as a number: 3, '3', '7/2', '2 1/2' (NaN when unreadable). */
function toNumber(v) {
  if (typeof v === 'number') return v;
  const p = v === null || v === undefined ? null : parseNumber(String(v));
  return p && p.kind !== 'percent' ? p.value : NaN;
}

/** x is the expected value itself (to 1e-12·max(1, |value|)) and so is its rounding `target`: nothing to round. */
function exactShort(x, expected, target) {
  const eps = 1e-12 * Math.max(1, Math.abs(expected));
  return Math.abs(x - expected) <= eps && Math.abs(target - expected) <= eps;
}

function ratEqual(a, b) {
  const x = a[0] * b[1], y = b[0] * a[1];
  return safe(x, y) ? x === y : Math.abs(a[0] / a[1] - b[0] / b[1]) <= tiny(b[0] / b[1]);
}

/**
 * Compare a parsed number with an expected value under a spec's tol/rel/dp/sf/exact rules.
 * status: 'correct' | 'precision' (right value, wrong rounding) | 'exact' (a rounded decimal for an exact answer)
 *       | 'lastDigit' (rounded to the right precision but the last digit is off by one) | 'wrong'.
 * `target` is the value the student should have typed (rounded when dp/sf apply).
 * When the exact value already has fewer digits than dp/sf ask for (4.8 with sf 3, 12 with dp 1), typing it
 * without the trailing zeros ("4.8", "12") is accepted as well as "4.80" / "12.0"; more digits than asked are not.
 */
function compareNumber(p, spec, expected) {
  const x = p.value;
  const E = exactRational(spec);
  if (E) {
    const ev = E[0] / E[1];
    const eq = p.num !== undefined ? ratEqual([p.num, p.den], E) : closeTo(x, ev, tiny(ev));
    if (eq) return {status: 'correct', target: ev};
    const rounded = (p.kind === 'decimal' || p.kind === 'standard') &&
      (Math.abs(x - ev) <= 0.5 * 10 ** -p.dp * (1 + 1e-9) || Math.abs(x - ev) <= 0.01 * Math.abs(ev));
    return {status: rounded ? 'exact' : 'wrong', target: ev};
  }
  if (spec.dp !== undefined && spec.dp !== null) {
    const dp = Number(spec.dp); // negative: round to tens (−1), hundreds (−2) …
    const target = roundTo(expected, dp);
    const unit = 10 ** -dp;
    const dpOK = p.dp === Math.max(0, dp);
    if (closeTo(x, target, tolFor(spec, target))) {
      const short = p.dp !== null && p.dp < Math.max(0, dp) && exactShort(x, expected, target);
      return {status: dpOK || short ? 'correct' : 'precision', target};
    }
    const own = p.dp !== null && p.kind !== 'standard' && closeTo(x, roundTo(expected, p.dp), tiny(x));
    if (own || closeTo(x, expected, tiny(expected)) || Math.abs(x - expected) <= 0.5 * unit) return {status: 'precision', target};
    // Rounded to the right place but the last digit is out by one, as when truncating or rounding the wrong way.
    if (dpOK && Math.abs(x - target) <= 1.01 * unit && Math.abs(x - expected) < unit) return {status: 'lastDigit', target};
    return {status: 'wrong', target};
  }
  if (spec.sf !== undefined && spec.sf !== null) {
    const sf = Number(spec.sf);
    const target = sigfig(expected, sf);
    const sfOK = p.sf === null ? x === 0 && p.dp !== null : p.sf <= sf && sf <= (p.sfMax ?? p.sf);
    if (closeTo(x, target, tolFor(spec, target))) {
      const short = p.sf !== null && (p.sfMax ?? p.sf) < sf && exactShort(x, expected, target);
      return {status: sfOK || short ? 'correct' : 'precision', target};
    }
    const unit = expected === 0 ? 0 : 10 ** (exponentOf(expected) - sf + 1);
    const own = p.sf !== null && [p.sf, p.sfMax].some(k => closeTo(x, sigfig(expected, k), tiny(x)));
    if (own || closeTo(x, expected, tiny(expected)) || Math.abs(x - expected) <= 0.5 * unit) return {status: 'precision', target};
    if (sfOK && Math.abs(x - target) <= 1.01 * unit && Math.abs(x - expected) < unit) return {status: 'lastDigit', target};
    return {status: 'wrong', target};
  }
  return {status: closeTo(x, expected, tolFor(spec, expected)) ? 'correct' : 'wrong', target: expected};
}

/** Feedback for an answer with the right value but the wrong rounding. */
function precisionMessage(spec, plural = false) {
  const your = plural ? 'your answers' : 'your answer';
  if (spec.dp !== undefined && spec.dp !== null) {
    const dp = Number(spec.dp);
    if (dp === 0) return `Nearly — round ${your} to the nearest whole number.`;
    if (dp < 0) return `Nearly — round ${your} to the nearest ${10 ** -dp}.`;
    return `Nearly — give ${your} to ${dp} decimal place${dp === 1 ? '' : 's'}.`;
  }
  const sf = Number(spec.sf);
  return `Nearly — give ${your} to ${sf} significant figure${sf === 1 ? '' : 's'}.`;
}

/** A problem with how a correct value is written (number `form`), or null. */
function formProblem(spec, p, expected) {
  const kind = p.kind === 'percent' ? p.base : p.kind; // 33 1/3% is a fraction of a per cent
  switch (spec.form) {
    case 'standard': {
      if (p.value === 0 && expected === 0) return null;
      const m = Math.abs(p.mantissa);
      return kind === 'standard' && m >= 1 && m < 10 ? null
        : 'Nearly — write it in standard form: A × 10^n with 1 ≤ A < 10.';
    }
    case 'fraction':
      if (kind === 'fraction' || kind === 'mixed') return p.simplest ? null : 'Nearly — simplify the fraction fully.';
      if (kind === 'int' && Number.isInteger(expected)) return null;
      return 'Give your answer as a fraction.';
    case 'decimal':
      return kind === 'int' || kind === 'decimal' ? null : 'Give your answer as a decimal.';
  }
  return null;
}

// ================================================================ 5. Slip diagnosis

const POWER_WORDS = {1: '10', 2: '100', 3: '1000', 4: '10 000', 5: '100 000', 6: '1 000 000'};

/**
 * Short, student-friendly feedback for a wrong number that looks like a common slip, or null.
 * Checks, in order: sign; rounding too early (within 2%); percentage ↔ decimal; out by a power of ten;
 * reciprocal (and negative reciprocal); half / double; squared ↔ square-rooted; degrees ↔ radians.
 * The optional spec selects the percentage wording when spec.unit is '%'.
 * @example diagnose(140, 14) // 'Check the place value / units: your answer is 10 times too big.'
 */
export function diagnose(value, expected, spec) {
  const v = Number(value), e = Number(expected);
  if (!Number.isFinite(v) || !Number.isFinite(e) || e === 0) return null;
  const near = (a, b, r = 0.01) => Math.abs(a - b) <= r * Math.max(Math.abs(a), Math.abs(b));
  if (near(v, e, 1e-9)) return null;
  const percentSpec = unitKey(spec && spec.unit) === '%';

  if (near(v, -e, 0.02)) return `Check the sign: the size is right, but the answer should be ${e < 0 ? 'negative' : 'positive'}.`;
  if (near(v, e, 0.02)) {
    // Two whole numbers a little apart are more likely an arithmetic slip than early rounding.
    if (Number.isInteger(v) && Number.isInteger(e) && Math.abs(e) < 100) return null;
    return "Very close: don't round until the final step.";
  }
  if (percentSpec && near(v, e / 100)) return "That's a decimal — the answer is a percentage, so multiply by 100.";
  if (!percentSpec && e > 0 && e <= 1 && near(v, e * 100)) return 'That looks like a percentage — give your answer as a decimal or a fraction.';
  if (v * e > 0) {
    const k = Math.round(Math.log10(v / e));
    if (k !== 0 && Math.abs(k) <= 6 && near(v, e * 10 ** k)) {
      return `Check the place value / units: your answer is ${POWER_WORDS[Math.abs(k)]} times too ${k > 0 ? 'big' : 'small'}.`;
    }
  }
  if (Math.abs(e) !== 1 && near(v, 1 / e)) return "That's the reciprocal of the answer — check which number you divided by which.";
  if (near(v, -1 / e)) return "That's the negative reciprocal of the answer — check the reciprocal and the sign.";
  if (near(v, e / 2)) return 'Your answer is half the right value — have you missed a factor of 2?';
  if (near(v, 2 * e)) return 'Your answer is double the right value — did you forget to halve (like the ½ in ½ × base × height)?';
  if (Math.abs(e) !== 1 && near(v, e * e)) return 'Your answer is the square of the right value — did you forget to take the square root?';
  if (e > 0 && v > 0 && e !== 1 && near(v, Math.sqrt(e))) return 'Your answer is the square root of the right value — did you forget to square?';
  if (near(v, e * Math.PI / 180)) return 'That looks like radians — the answer is in degrees. Check your calculator mode.';
  if (near(v, e * 180 / Math.PI)) return 'That looks like degrees — the answer is in radians.';
  return null;
}

// ================================================================ 6. Checkers per type

const invalid = feedback => ({correct: false, invalid: true, feedback});
function wrong(feedback, normalized) {
  const r = {correct: false};
  if (feedback) r.feedback = feedback;
  if (normalized !== undefined) r.normalized = normalized;
  return r;
}

function numberHelp(spec) {
  if (spec.form === 'standard') return 'Type a number in standard form, like 3.2×10^4.';
  if (unitKey(spec.unit) === '%') return 'Type a number, like 45 or 45%.';
  return 'Type a number, like 12 or 3.5 or 7/2.';
}

/** Why a string is not a number: several numbers, an unworked calculation, or something else. */
function whyNotNumber(s, help) {
  const parts = s.split(/\s*(?:[,;]|\bor\b|\band\b)\s*|\s+/i).filter(Boolean);
  if (parts.length > 1 && parts.every(t => parseNumber(t))) return 'Type just one number.';
  try {
    if (variables(parse(s)).size === 0) return 'Work it out and type just the number.';
  } catch { /* not an expression either */ }
  return help;
}

function checkNumber(spec, raw) {
  const help = numberHelp(spec);
  const s = stripStop(stripNumberLabel(stripAnswerWord(clean(raw))));
  if (!s) return invalid(help);
  const {num, unit} = splitUnit(s, spec);
  let p = parseNumber(num);
  if (!p) return invalid(whyNotNumber(num, help));

  const want = unitKey(spec.unit), got = typedUnitKey(unit, want);
  if (got === '%') {
    if (p.kind !== 'percent') p = {...p, kind: 'percent', base: p.kind, text: p.text + '%'};
  } else if (got && want && got !== want) {
    return wrong(want === '%' ? 'Check the units — the answer is a percentage.' : `Check the units — the answer is in ${unitName(spec.unit)}.`, p.text);
  }

  const expected = expectedNumber(spec);
  if (!Number.isFinite(expected)) return invalid('Sorry — this question has no answer to check against.');
  if (p.kind === 'percent' && want !== '%' && !(want === null && closeTo(p.value, expected, tolFor(spec, expected)))) {
    return invalid('Give your answer as a decimal or a fraction, not a percentage.');
  }

  const {status, target} = compareNumber(p, spec, expected);
  switch (status) {
    case 'correct': {
      const problem = formProblem(spec, p, expected);
      return problem ? wrong(problem, p.text) : {correct: true, normalized: p.text};
    }
    case 'precision': return wrong(precisionMessage(spec), p.text);
    case 'exact': return wrong('Give the exact value (a fraction), not a rounded decimal.', p.text);
    case 'lastDigit': return wrong('So close — check how you rounded the last digit.', p.text);
    default: return wrong(diagnose(p.value, target, spec), p.text);
  }
}

// ---------------------------------------------------------------- expressions

/** Variables an expr spec allows: spec.vars, or the letters of the expected value. */
function exprVars(spec) {
  if (Array.isArray(spec.vars)) return spec.vars;
  try { return [...variables(parse(String(spec.value)))]; } catch { return []; }
}

function renameVars(n, map) {
  if (!n || typeof n !== 'object') return n;
  if (n.type === 'var') return map[n.name] ? {...n, name: map[n.name]} : n;
  const out = {...n};
  if (n.a) out.a = renameVars(n.a, map);
  if (n.b) out.b = renameVars(n.b, map);
  if (n.args) out.args = n.args.map(a => renameVars(a, map));
  return out;
}

// Extra sample points for expressions defined only far from the default points (e.g. ln(x − 30)).
// The first ten mirror expr.js so a mismatch there is always seen here too.
const SAMPLES = [0.731, -1.274, 1.913, 2.617, -0.418, 3.142, -2.381, 0.259, 1.487, -3.05];
const WIDE = [4.37, 5.83, 7.19, 9.61, 12.7, 16.3, 23.9, 31.7, 37.1, 44.4, 58.4, 101.3, 0.0371, 0.113, 0.618,
  -5.21, -8.77, -13.6, -27.4, -41.3, 2.0013, 6.66];

/** Relative tolerance for "exactly equal" (float rounding only), used when the answer contains a decimal. */
const EXACT_TOL = 1e-12;

/** Numerical equivalence (relative tolerance tol), falling back to a wider sweep when the default points are outside a domain. */
function sameValue(fa, fb, vars, tol = 1e-6) {
  if (equivalent(fa, fb, vars, {tol})) return true;
  let valid = 0;
  const points = [];
  for (let k = 0; k < SAMPLES.length; k++) points.push(i => SAMPLES[(k + 3 * i) % SAMPLES.length] * (1 + 0.37 * i));
  for (let k = 0; k < WIDE.length; k++) points.push(i => WIDE[(k + 5 * i) % WIDE.length] * (1 + 0.29 * i));
  for (const at of points) {
    const scope = {};
    vars.forEach((v, i) => { scope[v] = at(i); });
    const x = fa(scope), y = fb(scope);
    if (!Number.isFinite(x) || !Number.isFinite(y)) continue;
    if (Math.abs(x - y) > tol * Math.max(1, Math.abs(x), Math.abs(y))) return false;
    valid++;
  }
  return valid >= 4;
}

/** True when an AST holds a non-integer number literal (2.5, 0.866, 28.27…). */
function hasDecimal(n) {
  if (!n || typeof n !== 'object') return false;
  if (n.type === 'num') return !Number.isInteger(n.v);
  return hasDecimal(n.a) || hasDecimal(n.b) || (n.args || []).some(hasDecimal);
}

/** True when some node of an AST passes test(node). */
function someNode(n, test) {
  if (!n || typeof n !== 'object') return false;
  if (test(n)) return true;
  return someNode(n.a, test) || someNode(n.b, test) || (n.args || []).some(a => someNode(a, test));
}

/** Feedback for a rounded decimal where an exact expression is wanted. */
function exactMessage(expected) {
  if (someNode(expected, n => n.type === 'const' && n.name === 'pi')) return 'Give the exact value in terms of π, not a decimal.';
  if (someNode(expected, n => n.type === 'call' && (n.fn === 'sqrt' || n.fn === 'cbrt'))) return 'Give the exact value as a surd, not a decimal.';
  if (someNode(expected, n => n.type === 'const' || n.type === 'call')) return 'Give the exact value, not a rounded decimal.';
  return 'Give the exact value (a fraction), not a rounded decimal.';
}

const isSum = n => (n.type === 'bin' && (n.op === '+' || n.op === '-')) || (n.type === 'neg' && isSum(n.a));
const isConstant = n => variables(n).size === 0;

/** True when a product (or power, or quotient) still multiplies out a bracketed sum. */
function hasBracketProduct(n) {
  if (n.type === 'neg') return isSum(n.a) || hasBracketProduct(n.a);
  if (n.type !== 'bin') return false;
  if (n.op === '*' && (isSum(n.a) || isSum(n.b))) return true;
  if (n.op === '/' && isSum(n.a)) return true;
  if (n.op === '^' && isSum(n.a) && n.b.type === 'num' && Number.isInteger(n.b.v) && n.b.v >= 2) return true;
  return hasBracketProduct(n.a) || hasBracketProduct(n.b);
}

/** Factors of a product, looking through unary minus and division by a constant. */
function productFactors(n) {
  if (n.type === 'neg') return productFactors(n.a);
  if (n.type === 'bin' && n.op === '*') return [...productFactors(n.a), ...productFactors(n.b)];
  if (n.type === 'bin' && n.op === '/' && isConstant(n.b)) return productFactors(n.a);
  return [n];
}
const bracketBase = f => (isSum(f) ? f : f.type === 'bin' && f.op === '^' && isSum(f.a) ? f.a : null);

/** Factorised: the top level is a product (or power) with at least one bracketed sum as a factor. */
function isFactorised(n) {
  let t = n;
  while (t.type === 'neg') t = t.a;
  if (t.type === 'bin' && t.op === '/' && isConstant(t.b)) t = t.a;
  while (t.type === 'neg') t = t.a;
  if (!(t.type === 'bin' && (t.op === '*' || t.op === '^'))) return false;
  return productFactors(t).some(f => bracketBase(f));
}

/** A term as a monomial {c, pw:{x:2}}, or null when it is not one (functions, sums, π …). */
function monomial(n) {
  switch (n.type) {
    case 'num': return {c: n.v, pw: {}};
    case 'var': return {c: 1, pw: {[n.name]: 1}};
    case 'neg': { const m = monomial(n.a); return m && {c: -m.c, pw: m.pw}; }
    case 'bin': {
      if (n.op === '*') {
        const a = monomial(n.a), b = monomial(n.b);
        if (!a || !b) return null;
        const pw = {...a.pw};
        for (const [k, v] of Object.entries(b.pw)) pw[k] = (pw[k] || 0) + v;
        return {c: a.c * b.c, pw};
      }
      if (n.op === '/' && n.b.type === 'num') { const a = monomial(n.a); return a && {c: a.c / n.b.v, pw: a.pw}; }
      if (n.op === '^' && n.b.type === 'num' && Number.isInteger(n.b.v) && n.b.v >= 0) {
        const a = monomial(n.a);
        if (!a) return null;
        const pw = {};
        for (const [k, v] of Object.entries(a.pw)) pw[k] = v * n.b.v;
        return {c: a.c ** n.b.v, pw};
      }
    }
  }
  return null;
}
function sumTerms(n, sign = 1, out = []) {
  if (n.type === 'bin' && (n.op === '+' || n.op === '-')) {
    sumTerms(n.a, sign, out);
    sumTerms(n.b, n.op === '-' ? -sign : sign, out);
  } else if (n.type === 'neg' && isSum(n.a)) sumTerms(n.a, -sign, out);
  else out.push({sign, node: n});
  return out;
}

/** False when a bracket can clearly be factorised further: a common factor, or a quadratic with rational roots. */
function bracketIrreducible(sum) {
  const terms = sumTerms(sum).map(({sign, node}) => { const m = monomial(node); return m && {c: sign * m.c, pw: m.pw}; });
  if (terms.some(t => !t || !Number.isInteger(t.c))) return true; // can't tell: give the benefit of the doubt
  const live = terms.filter(t => t.c !== 0);
  if (live.length < 2) return true;
  if (live.reduce((g, t) => gcd(g, t.c), 0) > 1) return false;
  const letters = new Set(live.flatMap(t => Object.keys(t.pw).filter(k => t.pw[k] > 0)));
  for (const v of letters) if (live.every(t => (t.pw[v] || 0) >= 1)) return false;
  if (letters.size === 1) {
    const [v] = letters;
    const coef = [0, 0, 0];
    for (const t of live) {
      const k = t.pw[v] || 0;
      if (k > 2) return true;
      coef[k] += t.c;
    }
    const [c, b, a] = coef;
    if (a !== 0) {
      const disc = b * b - 4 * a * c;
      if (disc >= 0 && Number.isInteger(Math.sqrt(disc))) return false;
    }
  }
  return true;
}
const fullyFactorised = n => isFactorised(n) && productFactors(n).every(f => { const b = bracketBase(f); return !b || bracketIrreducible(b); });

function checkExpr(spec, raw) {
  let s = stripStop(stripAnswerWord(clean(raw)));
  if (!s) return invalid('Type an expression, like 3x + 2.');
  s = s.replace(EXPR_LABEL, '');
  if (/[=<>≤≥≠]/.test(s)) return invalid("Type just the expression, without '='.");
  let ast;
  try { ast = parse(s); } catch (err) {
    return invalid(err instanceof SyntaxError && err.message ? err.message : "I couldn't read that expression.");
  }
  let expected;
  try { expected = parse(String(spec.value)); } catch { return invalid('Sorry — this question has no answer to check against.'); }

  const vars = exprVars(spec);
  // A letter in the wrong case is read as the question's letter, one letter at a time and both ways:
  // 3X + 12 for 3x + 12, and "+ c" for "+ C" (vars ['x', 'C']), as long as the question does not use both cases.
  const map = {};
  for (const v of variables(ast)) {
    if (vars.includes(v) || v.length !== 1) continue;
    const other = v === v.toLowerCase() ? v.toUpperCase() : v.toLowerCase();
    if (other !== v && vars.includes(other)) map[v] = other;
  }
  if (Object.keys(map).length) ast = renameVars(ast, map);
  const normalized = exprText(canon(ast));
  if ([...variables(ast)].some(v => !vars.includes(v))) return wrong("Your answer uses a letter that isn't in the question.", normalized);

  const f = sc => evaluate(ast, sc), g = sc => evaluate(expected, sc);
  if (!sameValue(f, g, vars)) {
    if (hasDecimal(ast) && sameValue(f, g, vars, 1e-3)) return wrong(exactMessage(expected), normalized);   // 6.28r for 2πr
    return wrong(sameValue(f, sc => -g(sc), vars) ? 'Check the signs.' : undefined, normalized);
  }
  // A decimal in the answer must be exact, not a calculator reading of π or a surd: 28.274 is not 9π.
  // An exact answer agrees to rounding error (1e-12); a 10-digit calculator value does not.
  if (hasDecimal(ast) && !sameValue(f, g, vars, EXACT_TOL)) return wrong(exactMessage(expected), normalized);
  if (spec.form === 'expanded' && hasBracketProduct(ast)) {
    return wrong("That's equal, but the question asks for it fully expanded.", normalized);
  }
  if (spec.form === 'factorised' && (!isFactorised(ast) || (fullyFactorised(expected) && !fullyFactorised(ast)))) {
    return wrong("That's equal, but the question asks for it fully factorised.", normalized);
  }
  return {correct: true, normalized};
}

// ---------------------------------------------------------------- sets

/**
 * Read a list of numbers: "x = 2 or x = −3", "2, −3", "−3 and 2", "x = ±3", "θ = 30° or θ = 150°".
 * Units on items are ignored. Returns null if any item is not a number.
 */
function readList(s, spec) {
  const out = [];
  for (let item of s.split(/\s*(?:[,;&]|\bor\b|\band\b)\s*/i)) {
    // Labels: x =, θ =, theta =, x1 =, x_1 =, x₁ =
    item = item.replace(/^(?:[A-Za-zα-ω]|theta|alpha|beta|gamma|phi|lambda|mu|sigma|omega)(?:_?\d|[₀-₉])?\s*=\s*/i, '').trim();
    if (!item) continue;
    const split = splitUnit(item, spec);
    if (split.unit && unitKey(split.unit) !== '%') item = split.num;
    const pm = /^(?:±|\+\/-|\+-)\s*(.+)$/.exec(item);
    if (pm) {
      const p = parseNumber(pm[1]);
      if (!p || p.kind === 'percent') return null;
      out.push(p, negated(p));
      continue;
    }
    const p = parseNumber(item);
    if (p && p.kind !== 'percent') { out.push(p); continue; }
    // "2 −3": space-separated values
    const parts = item.split(' ').map(parseNumber);
    if (parts.length > 1 && parts.every(q => q && q.kind !== 'percent')) { out.push(...parts); continue; }
    return null;
  }
  return out;
}

/** A parsed number with its sign flipped (for "±3" and for spotting sign slips). */
function negated(p) {
  const text = p.text.startsWith(MINUS) ? p.text.slice(1) : p.value ? MINUS + p.text : p.text;
  const out = {...p, value: -p.value, text};
  if (p.num !== undefined) out.num = -p.num;
  if (p.mantissa !== undefined) out.mantissa = -p.mantissa;
  return out;
}

function dedupe(values, same) {
  const out = [];
  for (const v of values) if (!out.some(u => same(u, v))) out.push(v);
  return out;
}

function checkSet(spec, raw) {
  const help = 'Type the values separated by commas, like 2, −3.';
  let s = stripStop(stripAnswerWord(clean(raw)));
  if (!s) return invalid(help);
  s = s.replace(/^\{\s*(.*?)\s*\}$/, '$1').replace(/^\[\s*(.*?)\s*\]$/, '$1');
  const expected = dedupe((spec.values || []).map(toNumber), (a, b) => closeTo(a, b, tolFor(spec, b)));
  const N = expected.length;
  let given;
  if (!s || /^(?:none|no(?:\s+real)?\s+(?:solutions?|roots?|values?)|∅)$/i.test(s)) given = [];
  else {
    given = readList(s, spec);
    if (!given || !given.length) return invalid(help);
  }
  given = dedupe(given, (a, b) => closeTo(a.value, b.value, tiny(b.value)));
  const normalized = given.length ? given.map(p => p.text).join(', ') : 'none';

  const used = new Set();
  let matched = 0, nearly = false;
  for (const g of given) {
    for (let i = 0; i < N; i++) {
      if (used.has(i)) continue;
      const st = compareNumber(g, spec, expected[i]).status;
      if (st === 'correct') { used.add(i); matched++; break; }
      if (st === 'precision') nearly = true;
    }
  }
  if (matched === N && given.length === N) return {correct: true, normalized};

  const values = n => (n === 1 ? 'just one value' : `${n} values`);
  if (nearly) return wrong(precisionMessage(spec, true), normalized);
  if (N && matched === given.length && given.length < N) return wrong(`There should be ${values(N)}.`, normalized);
  if (matched === N && given.length > N) return wrong(N ? `Too many values — there should be ${values(N)}.` : undefined, normalized);
  if (N && given.length === N) {
    const left = new Set(expected.keys());
    const allFlip = given.map(negated).every(g => {
      const i = [...left].find(k => compareNumber(g, spec, expected[k]).status === 'correct');
      if (i === undefined) return false;
      left.delete(i);
      return true;
    });
    if (allFlip) return wrong('Check the signs of your values.', normalized);
    if (N === 1) return wrong(diagnose(given[0].value, expected[0], spec), normalized);
  }
  if (matched > 0) {
    const rest = Math.max(N, given.length) - matched;
    return wrong(`${matched} of your values ${matched === 1 ? 'is' : 'are'} right — check the other${rest === 1 ? '' : 's'}.`, normalized);
  }
  return wrong(undefined, normalized);
}

// ---------------------------------------------------------------- points

function checkPoint(spec, raw) {
  const help = 'Type a coordinate like (2, 3).';
  const target = (spec.value || []).map(toNumber);
  const dim = target.length || 2;
  let s = stripStop(stripAnswerWord(clean(raw)));
  if (!s) return invalid(help);
  s = s.replace(/^[A-Za-z]'?\s*=?\s*(?=[([])/, '');       // "A(3, 2)", "P = (3, 2)"
  s = s.replace(/^[([]\s*(.*?)\s*[)\]]$/, '$1');         // outer brackets
  let parts;
  if (/=/.test(s)) {
    const names = ['x', 'y', 'z'].slice(0, dim);
    const found = {};
    for (const m of s.matchAll(/([a-z])\s*=\s*([^,;=]+?)\s*(?=$|[,;]|\band\b)/gi)) found[m[1].toLowerCase()] = m[2];
    if (Object.keys(found).length !== dim || !names.every(n => n in found)) return invalid(help);
    parts = names.map(n => found[n]);
  } else {
    parts = s.split(/\s*,\s*/);
    if (parts.length !== dim) parts = s.split(/\s*;\s*/);
  }
  if (parts.length !== dim) {
    return invalid(parts.length === 1 && parseNumber(parts[0]) ? `A coordinate needs ${dim === 3 ? 'three' : 'two'} numbers, like (2, 3).` : help);
  }
  const ps = parts.map(t => parseNumber(t));
  if (ps.some(p => !p || p.kind === 'percent')) return invalid(help);
  const normalized = `(${ps.map(p => p.text).join(', ')})`;
  const st = ps.map((p, i) => compareNumber(p, spec, target[i]).status);
  if (st.every(x => x === 'correct')) return {correct: true, normalized};
  if (st.some(x => x === 'precision')) return wrong(precisionMessage(spec), normalized);
  if (dim === 2 && compareNumber(ps[0], spec, target[1]).status === 'correct' && compareNumber(ps[1], spec, target[0]).status === 'correct') {
    return wrong('Check the order: the x-coordinate comes first.', normalized);
  }
  const flipOK = ps.every((p, i) => st[i] === 'correct' || compareNumber(negated(p), spec, target[i]).status === 'correct');
  if (flipOK) return wrong('Check the signs.', normalized);
  if (dim === 2 && st[0] === 'correct') return wrong('Your x-coordinate is right — check the y-coordinate.', normalized);
  if (dim === 2 && st[1] === 'correct') return wrong('Your y-coordinate is right — check the x-coordinate.', normalized);
  return wrong(undefined, normalized);
}

// ---------------------------------------------------------------- text and multiple choice

function normText(s) {
  return clean(s).toLowerCase()
    .replace(/^(?:the\s+)?(?:answer|ans)\s*(?::|=|is\b)\s*/, '')
    .replace(/[‘’`´]/g, "'").replace(/[“”]/g, '"')
    // "x-axis" = "x axis" and "h_0" = "h 0", but a minus sign is kept: "y = -4" is not "y = 4".
    .replace(/_+/g, ' ')
    .replace(/([a-z])-+(?=[a-z])/g, '$1 ')          // no lookbehind: Safari before 16.4 cannot parse one
    .replace(/[.!?]+$/, '')
    .replace(/\s+/g, ' ').trim()
    .replace(/^(?:a|an|the)\s+/, '');
}

function checkText(spec, raw) {
  const accept = [].concat(spec.accept ?? spec.value ?? []).map(String);
  const t = normText(raw);
  if (!t) return invalid('Type your answer.');
  const squash = x => x.replace(/ /g, '');
  const correct = accept.some(a => { const n = normText(a); return n === t || squash(n) === squash(t); });
  return correct ? {correct: true, normalized: t} : wrong(undefined, t);
}

function checkMcq(spec, raw) {
  const s = typeof raw === 'number' ? String(raw) : clean(raw);
  const n = (spec.choices || []).length;
  if (!/^\d+$/.test(s) || Number(s) >= n) return invalid('Choose one of the options.');
  const i = Number(s);
  if (i === Number(spec.correct)) return {correct: true, normalized: String(i)};
  const why = spec.why && spec.why[i];
  return wrong(why || undefined, String(i));
}

/**
 * Check a typed (or chosen) answer against an AnswerSpec (spec §5).
 * Returns {correct, feedback?, normalized?, invalid?}; never throws.
 * - invalid: true means the input could not be read and should not count as an attempt.
 * - normalized: a tidy version of what was read (e.g. "3,5" → "3.5"), for display.
 * - mcq input is the ORIGINAL choice index (number or numeric string).
 * @example check({type: 'number', value: 3.5}, '7/2') // {correct: true, normalized: '7/2'}
 */
export function check(spec, input) {
  if (!spec || typeof spec !== 'object') return invalid('Sorry — this question has no answer to check against.');
  try {
    switch (spec.type) {
      case 'number': return checkNumber(spec, input);
      case 'expr': return checkExpr(spec, input);
      case 'set': return checkSet(spec, input);
      case 'point': return checkPoint(spec, input);
      case 'text': return checkText(spec, input);
      case 'mcq': return checkMcq(spec, input);
    }
  } catch {
    return invalid("Sorry — I couldn't check that answer.");
  }
  return invalid('Sorry — this question has no answer to check against.');
}

// ================================================================ 7. Showing answers

/** Simplest fraction [n, d] for x with d ≤ maxDen (continued fractions), or null. Only for 1e-6 ≤ |x| < 1e15. */
function toFraction(x, maxDen = 10000) {
  if (!Number.isFinite(x)) return null;
  if (x === 0) return [0, 1];
  if (Math.abs(x) < 1e-6 || Math.abs(x) >= 1e15) return null;
  const sign = x < 0 ? -1 : 1;
  const a0 = Math.abs(x);
  let h0 = 0, h1 = 1, k0 = 1, k1 = 0, b = a0;
  for (let i = 0; i < 40; i++) {
    const a = Math.floor(b);
    const h2 = a * h1 + h0, k2 = a * k1 + k0;
    if (k2 > maxDen) break;
    [h0, h1, k0, k1] = [h1, h2, k1, k2];
    if (Math.abs(a0 - h1 / k1) <= 1e-12 * a0) return [sign * h1, k1];
    const frac = b - a;
    if (frac < 1e-15) break;
    b = 1 / frac;
  }
  return k1 && Math.abs(a0 - h1 / k1) <= 1e-12 * a0 ? [sign * h1, k1] : null;
}

const groupDigits = (s, sep) => s.replace(/^(\d+)/, i => (i.length >= 5 ? i.replace(/\B(?=(\d{3})+$)/g, sep) : i));

/** Display forms of a plain ASCII decimal string such as '-1234.50'. */
function decimalForms(str) {
  const neg = str.startsWith('-') && /[1-9]/.test(str);
  const body = str.replace(/^-/, '');
  return {
    text: (neg ? MINUS : '') + groupDigits(body, NNBSP),
    tex: (neg ? '-' : '') + groupDigits(body, '\\,'),
    input: (neg ? '-' : '') + body
  };
}
function fractionForms(n, d) {
  if (d === 1) return decimalForms(String(n));
  const neg = n < 0, a = Math.abs(n);
  return {text: `${neg ? MINUS : ''}${a}/${d}`, tex: `${neg ? '-' : ''}\\frac{${a}}{${d}}`, input: `${neg ? '-' : ''}${a}/${d}`};
}
function standardForms(v, sf) {
  if (v === 0) return decimalForms('0');
  const r = sf ? sigfig(v, sf) : v;
  const [m, e] = (sf ? Math.abs(r).toExponential(sf - 1) : Math.abs(r).toExponential()).split('e');
  const k = Number(e), neg = r < 0;
  return {
    text: `${neg ? MINUS : ''}${m} × 10^${k < 0 ? MINUS + -k : k}`,
    tex: `${neg ? '-' : ''}${m} \\times 10^{${k}}`,
    input: `${neg ? '-' : ''}${m}x10^${k}`
  };
}
/** A value with no rounding rule: a short decimal, else a simple fraction (1/3), else the full value. */
function plainForms(v) {
  if (v === 0) return decimalForms('0');
  let tidy = Number(v.toPrecision(12));
  if (!closeTo(tidy, v, tiny(v))) tidy = v; // show every digit rather than a value the checker would reject
  const s = String(tidy);
  if (s.includes('e')) return {...standardForms(tidy), input: String(v)};
  if ((s.split('.')[1] || '').length <= 6) return decimalForms(s);
  const fr = toFraction(v);
  if (fr && fr[1] > 1 && closeTo(fr[0] / fr[1], v, tiny(v))) return fractionForms(...fr);
  return {...decimalForms(s), input: String(v)};
}
function sigfigForms(v, sf) {
  const r = sigfig(v, sf);
  if (r === 0) return decimalForms('0');
  if (Math.abs(r) >= 1e15 || Math.abs(r) < 1e-6) return standardForms(r, sf);
  return decimalForms(r.toFixed(Math.max(0, sf - 1 - exponentOf(r))));
}

/** {text, tex, input} for a number under a spec's rounding / form rules (no unit). */
function numberForms(spec, v = expectedNumber(spec)) {
  const E = exactRational(spec);
  if (E) return fractionForms(...E);
  if (!Number.isFinite(v)) return {text: '?', tex: '?', input: ''};
  if (spec.form === 'fraction') { const fr = toFraction(v); if (fr) return fractionForms(...fr); }
  if (spec.form === 'standard') return standardForms(v, spec.sf);
  if (spec.dp !== undefined && spec.dp !== null) {
    const s = roundTo(v, spec.dp).toFixed(Math.max(0, spec.dp));
    return s.includes('e') ? standardForms(v) : decimalForms(s);
  }
  if (spec.sf !== undefined && spec.sf !== null) return sigfigForms(v, spec.sf);
  return plainForms(v);
}

const escapeText = s => s.replace(/[\\{}$%#&_^~]/g, c => (c === '\\' ? '\\textbackslash{}' : c === '^' ? '\\^{}' : c === '~' ? '\\~{}' : '\\' + c));
const prettyUnit = u => u.replace(/\^2\b/g, '²').replace(/\^3\b/g, '³').replace(/\^-1\b/g, '⁻¹');

/** Attach a spec unit to number forms: 14 cm, 45%, 30°, $7.50, RM 7.50. The typeable form only keeps %. */
function withUnit(f, unit) {
  const key = unitKey(unit);
  if (!key) return f;
  if (key === '%') return {text: f.text + '%', tex: f.tex + '\\%', input: f.input + '%'};
  if (key === 'deg') return {text: f.text + '°', tex: (f.tex.includes('^') ? `{${f.tex}}` : f.tex) + '^{\\circ}', input: f.input};
  if (CURRENCY[key]) {
    const sym = CURRENCY[key];
    const neg = f.text.startsWith(MINUS);
    const tAbs = neg ? f.text.slice(1) : f.text, xAbs = neg ? f.tex.slice(1) : f.tex;
    const texSym = sym === '$' ? '\\$' : sym === 'RM' ? '\\text{RM }' : `\\text{${sym}}`;
    return {text: (neg ? MINUS : '') + (sym === 'RM' ? 'RM ' : sym) + tAbs, tex: (neg ? '-' : '') + texSym + xAbs, input: f.input};
  }
  const u = clean(unit);
  const m = /^(.*?)\^(-?\d+)$/.exec(u);
  const tex = m ? `\\text{ ${escapeText(m[1])}}^{${m[2]}}` : `\\text{ ${escapeText(u)}}`;
  return {text: `${f.text} ${prettyUnit(u)}`, tex: f.tex + tex, input: f.input};
}

// ---- expression printing

const GREEK_CHAR = {alpha: 'α', beta: 'β', gamma: 'γ', theta: 'θ', lambda: 'λ', mu: 'μ', sigma: 'σ', phi: 'φ', omega: 'ω'};
const PREC = {'+': 1, '-': 1, '*': 2, '/': 2, '^': 4};
const prec = n => (n.type === 'bin' ? PREC[n.op] : n.type === 'neg' ? 1.5 : 5);
const leftmostNum = n => n.type === 'num' || ((n.type === 'fact' || (n.type === 'bin' && n.op === '^')) && leftmostNum(n.a));

/**
 * Tidy an AST for printing: pull a leading minus out of products (−3x, not (−3)x), turn "+ −" into "−"
 * and "− −" into "+", and mark products that can be written by juxtaposition (3x, 2(x + 1)).
 */
function canon(n) {
  if (!n || typeof n !== 'object') return n;
  const a = n.a && canon(n.a), b = n.b && canon(n.b);
  switch (n.type) {
    case 'neg': return a.type === 'neg' ? a.a : {type: 'neg', a};
    case 'call': return {...n, args: n.args.map(canon)};
    case 'bin': {
      if (n.op === '+' && b.type === 'neg') return {type: 'bin', op: '-', a, b: b.a};
      if (n.op === '-' && b.type === 'neg') return {type: 'bin', op: '+', a, b: b.a};
      if ((n.op === '*' || n.op === '/') && a.type === 'neg') return {type: 'neg', a: canon({...n, a: a.a, b})};
      if (n.op === '*') return {type: 'bin', op: '*', a, b, implicit: prec(b) < 2.1 || !leftmostNum(b)};
      return {...n, a, b};
    }
    default: return a ? {...n, a} : {...n};
  }
}

function numText(v) {
  const t = Number(v.toPrecision(12));
  const s = String(t);
  if (!s.includes('e')) return s;
  const [m, e] = s.split('e');
  return `${m} × 10^${Number(e) < 0 ? MINUS + -Number(e) : Number(e)}`;
}

const INV_TRIG = {asin: 'sin', acos: 'cos', atan: 'tan', arcsin: 'sin', arccos: 'cos', arctan: 'tan'};

/**
 * expr.toTex juxtaposes implicit products, so π·r prints as '\\pir' and θx as '\\thetax' (unknown commands).
 * The only control words it emits as atoms are π and the Greek letters, so space those off from a following letter.
 */
const texSafe = t => t.replace(/\\(pi|alpha|beta|gamma|theta|lambda|mu|sigma|phi|omega)(?=[A-Za-z])/g, '\\$1 ');

/** Plain display text for an AST: spaces around + and −, implicit multiplication, ^ for powers. */
function exprText(n) {
  const wrap = (c, p) => (prec(c) < p ? `(${exprText(c)})` : exprText(c));
  const atom = c => c.type === 'num' || c.type === 'var' || c.type === 'const';
  switch (n.type) {
    case 'num': return numText(n.v);
    case 'const': return n.name === 'pi' ? 'π' : 'e';
    case 'var': return GREEK_CHAR[n.name] || n.name;
    case 'neg': return MINUS + wrap(n.a, 2);
    case 'abs': return `|${exprText(n.a)}|`;
    case 'fact': return wrap(n.a, 5) + '!';
    case 'call': {
      const args = n.args.map(exprText);
      const one = n.args[0];
      if (n.fn === 'sqrt' || n.fn === 'cbrt') return (n.fn === 'sqrt' ? '√' : '∛') + (atom(one) ? args[0] : `(${args[0]})`);
      if (n.fn === 'abs') return `|${args[0]}|`;
      if (/^(sin|cos|tan)d$/.test(n.fn)) return `${n.fn.slice(0, 3)}(${args[0]}°)`;
      if (INV_TRIG[n.fn]) return `${INV_TRIG[n.fn]}⁻¹(${args[0]})`;
      if (n.fn === 'log' && args.length === 2) return `log_${args[1]}(${args[0]})`;
      if (/^(nCr|C|nPr|P)$/.test(n.fn) && args.length === 2) return `${args[0]}${n.fn.endsWith('r') ? n.fn[1] : n.fn}${args[1]}`;
      return `${n.fn}(${args.join(', ')})`;
    }
    case 'bin':
      switch (n.op) {
        case '+': return `${exprText(n.a)} + ${exprText(n.b)}`;
        case '-': return `${exprText(n.a)} ${MINUS} ${wrap(n.b, 1.6)}`;
        case '*': {
          let left = n.a.type === 'bin' && n.a.op === '/' ? `(${exprText(n.a)})` : wrap(n.a, 2);
          const right = wrap(n.b, 2.1);
          const times = /^[\d.]/.test(right) || right.startsWith(MINUS);
          // √x·y must not print as √xy (read back as √(xy)); √3·i prints as √3i, which reads back as √3·i.
          if (!times) left = left.replace(/([√∛])([^\s()√∛\d.][^\s()√∛]*)$/, '$1($2)');
          return left + (times ? ' × ' : '') + right;
        }
        case '/': return `${wrap(n.a, 2)}/${wrap(n.b, 4)}`;
        case '^': return `${wrap(n.a, 5)}^${atom(n.b) ? exprText(n.b) : `(${exprText(n.b)})`}`;
      }
  }
  return '';
}

// ---- sets and points

function setVar(spec) {
  const v = spec.var === undefined ? 'x' : spec.var;
  return v ? String(v) : '';
}
function setItems(spec) {
  const vals = dedupe((spec.values || []).map(toNumber), (a, b) => closeTo(a, b, tolFor(spec, b)));
  return vals.map(v => numberForms({dp: spec.dp, sf: spec.sf}, v));
}

/**
 * Canonical display text of the answer, with real minus signs.
 * @example answerText({type: 'expr', value: '3x+12'})          // '3x + 12'
 * @example answerText({type: 'number', value: 3.5, exact: '7/2'}) // '7/2'
 * @example answerText({type: 'set', values: [2, -3]})           // 'x = 2 or x = −3'
 */
export function answerText(spec) {
  if (!spec) return '';
  try {
    switch (spec.type) {
      case 'number': return withUnit(numberForms(spec), spec.unit).text;
      case 'expr': return exprText(canon(parse(String(spec.value))));
      case 'set': {
        const items = setItems(spec).map(f => f.text);
        if (!items.length) return 'no solutions';
        const v = setVar(spec);
        const varText = GREEK_CHAR[v] || v;
        return v ? items.map(t => `${varText} = ${t}`).join(' or ') : items.join(', ');
      }
      case 'point': return `(${(spec.value || []).map(v => numberForms(spec, toNumber(v)).text).join(', ')})`;
      case 'text': return String([].concat(spec.accept ?? spec.value ?? [''])[0]);
      case 'mcq': return String((spec.choices || [])[spec.correct] ?? '');
    }
  } catch { /* fall through */ }
  return spec.value !== undefined ? String(spec.value) : '';
}

/**
 * TeX for the answer (no surrounding $…$). For mcq this is the choice text unchanged, since choices may
 * themselves contain $…$.
 * @example answerTex({type: 'number', value: 3.5, exact: '7/2'}) // '\\frac{7}{2}'
 * @example answerTex({type: 'number', value: 14, unit: 'cm'})    // '14\\text{ cm}'
 */
export function answerTex(spec) {
  if (!spec) return '';
  try {
    switch (spec.type) {
      case 'number': return withUnit(numberForms(spec), spec.unit).tex;
      case 'expr': return texSafe(toTex(canon(parse(String(spec.value)))));
      case 'set': {
        const items = setItems(spec).map(f => f.tex);
        if (!items.length) return '\\text{no solutions}';
        const v = setVar(spec);
        const varTex = GREEK_CHAR[v] ? `\\${v}` : v;
        return v ? items.map(t => `${varTex} = ${t}`).join(' \\text{ or } ') : items.join(',\\ ');
      }
      case 'point': return `\\left(${(spec.value || []).map(v => numberForms(spec, toNumber(v)).tex).join(', ')}\\right)`;
      case 'text': return `\\text{${escapeText(answerText(spec))}}`;
      case 'mcq': return answerText(spec);
    }
  } catch { /* fall through */ }
  return `\\text{${escapeText(answerText(spec))}}`;
}

/**
 * A typeable answer that check() accepts: correctly rounded for dp/sf, the fraction for `exact`,
 * the original choice index for mcq.
 * @example answerInput({type: 'number', value: 3.14159, dp: 2}) // '3.14'
 */
export function answerInput(spec) {
  if (!spec) return '';
  switch (spec.type) {
    case 'number': return withUnit(numberForms(spec), spec.unit).input;
    case 'expr': return String(spec.value);
    case 'set': {
      const items = setItems(spec).map(f => f.input);
      return items.length ? items.join(', ') : 'none';
    }
    case 'point': return `(${(spec.value || []).map(v => numberForms(spec, toNumber(v)).input).join(', ')})`;
    case 'text': return String([].concat(spec.accept ?? spec.value ?? [''])[0]);
    case 'mcq': return String(spec.correct);
  }
  return '';
}

// ================================================================ 8. Input hints

const listWords = xs => (xs.length <= 1 ? xs.join('') : `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`);

/**
 * Short placeholder text for the answer box.
 * @example kindHint({type: 'number', value: 3})       // 'Type a number'
 * @example kindHint({type: 'expr', value: '3x + 1'})  // 'Type an expression in x'
 */
export function kindHint(spec) {
  if (!spec) return 'Type your answer';
  switch (spec.type) {
    case 'number': {
      if (spec.form === 'standard') return 'Type it in standard form, like 3.2×10^4';
      const exact = exactRational(spec);
      if (spec.form === 'fraction' || (exact && exact[1] !== 1)) return 'Type a fraction, like 7/2';
      const unit = unitKey(spec.unit);
      if (unit === '%') return 'Type a percentage';
      let hint = 'Type a number';
      if (spec.dp !== undefined && spec.dp !== null) {
        const dp = Number(spec.dp);
        hint += dp === 0 ? ' to the nearest whole number' : dp < 0 ? ` to the nearest ${10 ** -dp}` : ` to ${dp} decimal place${dp === 1 ? '' : 's'}`;
      } else if (spec.sf !== undefined && spec.sf !== null) {
        hint += ` to ${spec.sf} significant figure${Number(spec.sf) === 1 ? '' : 's'}`;
      }
      if (unit && unit !== 'deg' && !CURRENCY[unit]) hint += ` (in ${unitName(spec.unit)})`;
      return hint;
    }
    case 'expr': {
      const vars = exprVars(spec).map(v => GREEK_CHAR[v] || v);
      return vars.length ? `Type an expression in ${listWords(vars)}` : 'Type the exact value';
    }
    case 'set': return 'Type the values separated by commas';
    case 'point': return 'Type a coordinate like (2, 3)';
    case 'text': return 'Type your answer';
    case 'mcq': return 'Choose one answer';
  }
  return 'Type your answer';
}
