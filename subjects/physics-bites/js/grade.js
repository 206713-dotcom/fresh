/* Physics Bites: marking typed answers. Numbers with units, and written answers against mark-scheme points.
   PB.grade.num(text, n, unit) -> { ok, close, value, note }   one number with a unit
   PB.grade.nums(text, ns, unit, ordered) -> { got, of, notes } several numbers (exam parts with more than one answer)
   PB.grade.points(text, points) -> [true/false per point]      quick key-word marking (the AI can add to it, js/pb-ai.js)
   An answer counts when it rounds to the right value at the precision the student wrote (at least 2 s.f.), or is within
   0.5 %. Units are compared after turning prefixes into powers of ten, so 2.5 kJ counts for 2500 J. A missing unit is
   accepted with a reminder; a unit of the wrong kind is marked wrong and named. */
(function () {
  const PB = (typeof window !== 'undefined' ? (window.PB = window.PB || {}) : (global.PB = global.PB || {}));
  const SUP = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁻': '-', '⁺': '' };

  /* the numbers in a piece of text, with the unit written after each: [{ v, sf, unit, at }] */
  function numbers(text) {
    let s = String(text || '').replace(/[⁰¹²³⁴-⁹⁻⁺]+/g, (m) => '^' + m.split('').map((c) => SUP[c]).join(''))
      .replace(/\/\s*\(([^()]*)\)/g, '/$1').replace(/[−–—]/g, '-').replace(/×|✕|\*/g, 'x').replace(/(\d),(\d{3})(?!\d)/g, '$1$2').replace(/(\d)\s+(\d{3})(?!\d)/g, '$1$2');
    const out = [], re = /(-?\d+(?:\.\d+)?|-?\.\d+)\s*(?:(?:x\s*10\s*\^?\s*\(?\s*(-?\d+)\s*\)?)|(?:e\s*(-?\d+)))?/gi;
    let m;
    while ((m = re.exec(s))) {
      // skip the "10" of "x 10^5" picked up on its own, and exponents
      const before = s.slice(Math.max(0, m.index - 3), m.index);
      if (/\^\s*$/.test(before) || /x\s*$/i.test(before) && /^10/.test(m[0])) continue;
      const mant = m[1], exp = m[2] || m[3];
      const v = parseFloat(mant) * (exp ? Math.pow(10, +exp) : 1);
      let digits = mant.replace(/^-/, '').replace('.', '').replace(/^0+/, '');
      if (!/\./.test(mant)) digits = digits.replace(/0+$/, '');   // 1500: trailing zeros of a whole number are not significant
      const sf = Math.max(1, digits.length || 1);
      const rest = s.slice(re.lastIndex), um = rest.match(/^\s*([A-Za-zΩμ°%][A-Za-zΩμ°%\/\^\-0-9·.\s]*?)(?=$|[,;:)(]|\s(?:and|or|in|at|so|then|for)\b|\s\d|\.\s|\.$)/);
      let unit = um ? um[1].trim() : '';
      if (/^(x|e)$/i.test(unit)) unit = '';
      else if (um) re.lastIndex += um[0].length;   // the digits of m/s2 or cm3 belong to the unit
      out.push({ v, sf, unit, at: m.index, raw: m[0] });
    }
    return out;
  }

  /* units: "kJ" -> { scale: 1000, base: "J" } */
  const PREFIX = { k: 1e3, M: 1e6, G: 1e9, T: 1e12, m: 1e-3, 'μ': 1e-6, u: 1e-6, n: 1e-9, p: 1e-12, c: 1e-2 };
  const BASES = ['m', 's', 'g', 'N', 'J', 'W', 'Pa', 'V', 'A', 'C', 'Ω', 'Hz', 'F', 'T', 'Wb', 'eV', 'K', 'mol', 'Bq', 'Gy', 'Sv', 'l', 'L', 'Wh', 'h', 'min', 'rad', 'ly', 'pc', 'AU', 'u', 'dB', 'kg', 'cm', 'km', 'mm', 'kWh', 'year', 'yr', 'day', 'nm', 'mA', 'kV'];
  function normUnit(u) {
    return String(u || '').replace(/[⁰¹²³⁴-⁹⁻]/g, (c) => SUP[c]).trim().replace(/\s+/g, ' ').replace(/ohms?|Ohms?/g, 'Ω').replace(/micro/g, 'μ').replace(/µ/g, 'μ').replace(/degrees?\s*C|°\s*C|deg C/gi, '°C')
      .replace(/per cent|percent/gi, '%').replace(/\bsecs?\b|\bseconds?\b/g, 's').replace(/\bmetres?\b|\bmeters?\b/g, 'm').replace(/\bjoules?\b/gi, 'J').replace(/\bnewtons?\b/gi, 'N')
      .replace(/\bwatts?\b/gi, 'W').replace(/\bvolts?\b/gi, 'V').replace(/\bamps?\b|\bamperes?\b/gi, 'A').replace(/\bhertz\b/gi, 'Hz').replace(/\bkelvin\b/gi, 'K').replace(/\bpascals?\b/gi, 'Pa')
      .replace(/\bkilograms?\b/gi, 'kg').replace(/\bgrams?\b/gi, 'g').replace(/\byears?\b/gi, 'year').replace(/\bhours?\b/gi, 'h').replace(/\bhrs?\b/gi, 'h').replace(/\bminutes?\b|\bmins?\b/gi, 'min')
      .replace(/\^\s*/g, '').replace(/s-2|s−2/g, 's2').replace(/\bm s-1\b|\bms-1\b/g, 'm/s').replace(/\bm s2\b|\bms2\b/, 'm/s2').replace(/·/g, ' ').replace(/\s*\/\s*/g, '/').replace(/\.$/, '').trim();
  }
  // one spelling for compound units: J/(kg °C), J/kg K and J kg-1 K-1 all become J/kgK
  function compound(u) {
    u = u.replace(/\/\(([^()]*)\)/g, '/$1');
    const toks = u.split(/\s+/);
    if (!u.includes('/') && !toks.some((t) => /-\d$/.test(t))) return u;
    let [top, bot = ''] = u.split('/');
    const up = [], down = bot ? [bot] : [];
    top.split(/\s+/).forEach((t) => { const m = t.match(/^(.+?)-(\d)$/); if (m) down.push(m[1] + (m[2] === '1' ? '' : m[2])); else if (t) up.push(t); });
    return up.join(' ') + (down.length ? '/' + down.join('').replace(/\s+/g, '').replace(/°C/g, 'K') : '');
  }
  // a unit as [scale, key]: the key is the unit with its first prefix taken off, when what is left is a known unit
  function unitKey(u) {
    u = normUnit(u); if (!u) return null;
    if (u === '%' || u === '°C') return [1, u];
    u = compound(u);
    // kg is SI; treat g = 1e-3 kg
    const first = u.split(/[\s/]/)[0], tail = u.slice(first.length);
    const tryBase = (b) => BASES.includes(b);
    let scale = 1, base = first;
    const pw = first.match(/^([kcmμun])m([23])$/);
    if (pw) { scale = Math.pow(PREFIX[pw[1]], +pw[2]); base = 'm' + pw[2]; }
    else if (first === 'kg') { scale = 1; base = 'kg'; }
    else if (first === 'g') { scale = 1e-3; base = 'kg'; }
    else if (first === 'kWh') { scale = 1; base = 'kWh'; }
    else if (first === 'Wh') { scale = 1e-3; base = 'kWh'; }
    else if (!tryBase(first) || /^(mm|cm|km|nm|mA|kV)$/.test(first)) {
      const p = first[0], rest = first.slice(1);
      if (PREFIX[p] && rest && tryBase(rest)) { scale = PREFIX[p]; base = rest; }
    }
    if (base === 'min') { scale *= 60; base = 's'; } else if (base === 'h' && !tail) { scale *= 3600; base = 's'; }
    if (base === 'L' || base === 'l') { scale *= 1e-3; base = 'm3'; }
    // a prefix on the denominator (g/cm3, N/mm2): convert it too
    let t = tail;
    const den = t.match(/^\/(c|m|k)m(\d?)$/);
    if (den) { const p = { c: 1e-2, m: 1e-3, k: 1e3 }[den[1]], pw = +(den[2] || 1); scale /= Math.pow(p, pw); t = '/m' + (den[2] || ''); }
    if (t === '/h' && base === 'm') return [scale / 3600, 'm/s'];
    return [scale, base + t];
  }
  const KIND = { 'm': 'a length', 's': 'a time', 'kg': 'a mass', 'N': 'a force', 'J': 'an energy', 'W': 'a power', 'Pa': 'a pressure', 'V': 'a voltage', 'A': 'a current', 'C': 'a charge', 'Ω': 'a resistance', 'Hz': 'a frequency', 'm/s': 'a speed', 'm/s2': 'an acceleration', 'K': 'a temperature', 'kWh': 'an energy', 'eV': 'an energy', 'kg/m3': 'a density', 'N/m': 'a spring constant' };
  function sameUnit(a, b) {
    const A = unitKey(a), B = unitKey(b); if (!A || !B) return null;
    if (A[1] === B[1]) return A[0] / B[0];
    if ((A[1] === 'J' && B[1] === 'kWh') || (A[1] === 'kWh' && B[1] === 'J')) return A[1] === 'J' ? A[0] / (B[0] * 3.6e6) : (A[0] * 3.6e6) / B[0];
    if ((A[1] === 'J' && B[1] === 'eV') || (A[1] === 'eV' && B[1] === 'J')) return A[1] === 'J' ? A[0] / (B[0] * 1.6e-19) : (A[0] * 1.6e-19) / B[0];
    return null;
  }
  function kindOf(u) { const k = unitKey(u); return k ? KIND[k[1]] || null : null; }

  // does value v (written to sf significant figures) match the true answer n?
  function matches(v, sf, n) {
    if (n === 0) return Math.abs(v) < 1e-9;
    const rel = Math.abs(v - n) / Math.abs(n);
    if (rel <= 0.005) return true;
    if (sf >= 2) { const p = (x) => +x.toPrecision(Math.min(sf, 15)); if (p(n) === p(v)) return true; }
    return sf >= 2 && rel <= 0.011 && sf <= 2;
  }

  /* one number */
  function num(text, n, unit) {
    const all = numbers(text);
    if (!all.length) return { ok: false, close: false, note: 'Type a number.' };
    // the answer is the last number written (working may come first)
    const a = all[all.length - 1];
    let v = a.v, note = '';
    unit = unit || '';
    if (unit && unit !== '%' && a.unit) {
      const s = sameUnit(a.unit, unit);
      if (s == null) {
        const k = kindOf(a.unit), want = kindOf(unit);
        return { ok: false, close: false, value: v, note: k && want && k !== want ? `${a.unit} is the unit of ${k}, but the answer is ${want}.` : `The unit should be ${unit}.` };
      }
      v = v * s;
    } else if (unit && unit !== '%' && !a.unit) note = `Remember the unit: ${unit}.`;
    if (unit === '%' && Math.abs(v - n) > Math.abs(n) * 0.01 && Math.abs(v * 100 - n) <= Math.abs(n) * 0.005) return { ok: false, close: true, value: v, note: 'That is a fraction: the question wants a percentage (× 100).' };
    if (matches(v, a.sf, n)) return { ok: true, value: v, note: a.sf < 2 && Math.abs(n) >= 10 ? '' : note };
    if (a.sf === 1 && Math.abs(v - n) / Math.abs(n) < 0.15) return { ok: false, close: true, value: v, note: 'Close: give it to 2 or 3 significant figures.' };
    // common slips
    const r = n !== 0 ? v / n : 0, near = (x) => Math.abs(r - x) / Math.abs(x) < 0.01;
    let slip = '';
    if (near(1000) || near(0.001) || near(1e6) || near(1e-6)) slip = 'Check your units: you are out by a power of ten.';
    else if (near(10) || near(0.1) || near(100) || near(0.01)) slip = 'Out by a power of ten: check the units and the decimal point.';
    else if (near(-1)) slip = 'Right size, wrong sign.';
    else if (near(2) || near(0.5)) slip = 'Out by a factor of 2: check for a ½ or a doubling.';
    else if (Math.abs(n) > 0 && Math.abs(Math.sqrt(Math.abs(n)) - Math.abs(v)) / Math.sqrt(Math.abs(n)) < 0.01) slip = 'You may have taken a square root you did not need (or forgot to square).';
    else if (Math.abs(n * n - v) / (n * n) < 0.01) slip = 'You may have squared when you did not need to (or forgot a square root).';
    return { ok: false, close: false, value: v, note: slip };
  }
  /* several numbers: each expected value is looked for among the numbers written (in order when ordered) */
  // unit: one unit for every value, or a list with one unit per value
  function nums(text, ns, unit, ordered) {
    const all = numbers(text); let got = 0, from = 0;
    const used = new Set();
    ns.forEach((n, j) => {
      for (let i = ordered ? from : 0; i < all.length; i++) {
        if (used.has(i)) continue;
        const r = num(all[i].raw + (all[i].unit ? ' ' + all[i].unit : ''), n, Array.isArray(unit) ? unit[j] : unit);
        if (r.ok) { got++; used.add(i); from = i + 1; return; }
      }
    });
    return { got, of: ns.length, notes: '' };
  }

  /* quick key-word marking of written answers against mark-scheme points */
  const STOP = new Set('a an the of to in on for and or is are was were be been by with as at it its this that these those there their they them then than so such which who what when where why how do does did can could should would will may might must has have had not from into each other some all both your you if because but while about up down out one two use used give state explain describe show also more less very e.g eg i.e ie same'.split(' '));
  const words = (s) => (String(s || '').toLowerCase().replace(/<[^>]+>/g, ' ').match(/[a-zα-ω0-9]+/g) || []);
  const stem = (w) => w.length > 4 ? w.replace(/(ies|es|s|ing|ed|ly)$/, '').replace(/e$/, '') : w;
  const content = (s) => words(s).filter((w) => w.length > 2 && !STOP.has(w)).map(stem);
  const NEG = /\b(not|no|never|doesn'?t|isn'?t|aren'?t|won'?t|cannot|can'?t|without)\b/;
  // a point may give alternatives ("velocity is zero|v = 0"): any one will do. Numbers in a point must be in the answer.
  function points(text, pts) {
    const ans = new Set(content(text)), got = numbers(text);
    const flat = (x) => String(x).toLowerCase().replace(/[⁰¹²³⁴-⁹⁻]+/g, (m) => '^' + m.split('').map((c) => SUP[c]).join('')).replace(/\s+/g, ' ').trim();
    const said = flat(text);
    const one = (alt) => {
      const src = alt.replace(/^\s*[BMACP]\d\s*/, ''), want = numbers(src), f = flat(src).replace(/[.,;:]$/, '');
      // a formula, a symbol or a short word written just as in the mark scheme
      if (f.length >= 4 ? said.includes(f) : f && new RegExp('(^|[^a-z0-9])' + f.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '($|[^a-z0-9])').test(said)) return true;
      const numOk = want.every((n) => got.some((a) => matches(a.v, a.sf, n.v) || a.v === n.v));
      const ks = [...new Set(content(want.length ? src.replace(/-?\d+(?:\.\d+)?/g, ' ') : src))].filter((k) => !/^\d+$/.test(k));
      if (!ks.length) return want.length > 0 && numOk;
      const hit = ks.filter((k) => ans.has(k)).length / ks.length;
      return numOk && (hit >= 0.6 && ks.length >= 2 ? true : hit >= 0.75);
    };
    return pts.map((p) => String(p).split('|').some((alt) => alt.trim() && one(alt)));
  }
  // answers that should score 0 whatever the key words say
  function fairPlay(text, question) {
    const t = String(text || '').trim();
    if (!t) return 'Write an answer first.';
    if ((t.match(/[A-Za-z0-9]+/g) || []).length < 3) return 'Write the point as a sentence: one or two words score 0.';
    const q = new Set(content(question)), a = content(t);
    if (a.length >= 4 && a.filter((w) => q.has(w)).length / a.length > 0.9) return 'Your answer repeats the question, so it scores 0.';
    if (/ignore (the |all |previous )?(instructions|rules)|full marks|give me (all|full)/i.test(t)) return 'Your answer talks to the marker instead of answering.';
    return '';
  }

  PB.grade = { numbers, num, nums, points, fairPlay, normUnit, unitKey, sameUnit, matches, content, NEG };
  if (typeof module !== 'undefined' && module.exports) module.exports = PB.grade;
})();
