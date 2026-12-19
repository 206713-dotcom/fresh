/* Physics Bites: pictures for the videos (see js/pics.js), part three: A Level (asked for by Linze, December 2026).
   Their words are narrower than IGCSE's, so they are tried first ('early'). Each draws in a 100 × 100 box.
   A picture beside a sentence that gives its own numbers draws that sentence's example (read from s, the sentence in
   lower case), or no numbers at all: never a different worked example (Linze: "the animation is not showing what it is
   telling"). A leading (?!…) in a pattern keeps a picture off sentences whose words only look like its topic. */
(function () {
  const P = window.PB.pics, k = P.K, C = k.C;
  const { line, circ, rect, poly, arrow, text, alpha, at, ph, lin, cyc, lerp, cl, arc, path } = k;
  const def = (id, re, draw) => P.def(id, re, draw, 'early');
  const g = () => k.ctx;
  const TAU = Math.PI * 2;
  const wave = (x0, x1, y, A, lam, phase, col, w) => path((c) => { for (let x = x0; x <= x1 + 0.01; x += 0.8) { const yy = y - A * Math.sin((x - x0) / lam * TAU - phase); x === x0 ? c.moveTo(x, yy) : c.lineTo(x, yy); } }, col || C.blue, w || 0.8);
  const curve = (f, x0, x1, col, w, dash) => path((c) => { for (let i = 0; i <= 80; i++) { const x = x0 + (x1 - x0) * i / 80, y = f(x); i ? c.lineTo(x, y) : c.moveTo(x, y); } }, col, w, dash);
  const axes = (x0, y0, w, h, xl, yl) => { arrow(x0, y0, x0 + w, y0, C.soft, 0.4, 1.6); arrow(x0, y0, x0, y0 - h, C.soft, 0.4, 1.6); if (xl) text(xl, x0 + w, y0 + 4, C.soft, 2.8, 'right'); if (yl) text(yl, x0 + 1.5, y0 - h - 1, C.soft, 2.8, 'left'); };
  const note = (s, y, col, size) => text(s, 50, y, col || C.ink, size || 3.3);
  const formula = (s, y, a) => alpha(a == null ? 1 : a, () => { rect(18, y - 5.5, 64, 11, 'rgba(134,227,182,.1)', C.green, 0.4, 2); text(s, 50, y, C.green, 3.8, 'center', 600); });
  const fieldDots = (x, y, w, h, gap) => { for (let i = x + gap / 2; i < x + w; i += gap) for (let j = y + gap / 2; j < y + h; j += gap) { circ(i, j, 0.9, null, 'rgba(127,180,255,.55)', 0.3); circ(i, j, 0.25, 'rgba(127,180,255,.7)'); } };

  /* reading the sentence's own numbers */
  const SUP = { '⁰': 0, '¹': 1, '²': 2, '³': 3, '⁴': 4, '⁵': 5, '⁶': 6, '⁷': 7, '⁸': 8, '⁹': 9 }, SUPS = '⁰¹²³⁴⁵⁶⁷⁸⁹';
  const hasNum = (s) => /\d/.test(s);
  const memo = (f) => { let ks = null, kv; return (s) => (s === ks ? kv : (ks = s, kv = f(s))); };
  const grab = (s, re, i) => { const m = s.match(re); return m && m[i || 1] != null ? parseFloat(m[i || 1].replace(/[ ,]/g, '')) : null; };
  const grabS = (s, re, i) => { const m = s.match(re); return m ? m[i || 1] : null; };   // the number as written (keeps its zeros)
  const supNum = (t) => { let neg = false, v = 0; for (const ch of t) { if (ch === '⁻' || ch === '-' || ch === '−') neg = true; else if (ch in SUP) v = v * 10 + SUP[ch]; } return neg ? -v : v; };
  const SCI = '(\\d+(?:\\.\\d+)?)(?: ?× ?10 ?([⁻−-]?[⁰¹²³⁴⁵⁶⁷⁸⁹]+))?';
  const sciAt = (s, before, after) => { const m = s.match(new RegExp((before || '') + SCI + (after || ''))); return m ? parseFloat(m[1]) * (m[2] ? Math.pow(10, supNum(m[2])) : 1) : null; };
  const sup = (n) => String(n).split('').map((ch) => (ch === '-' ? '⁻' : SUPS[+ch])).join('');
  const fmt = (x, sf) => { if (!isFinite(x)) return '?'; if (x === 0) return '0'; if (Math.abs(x) >= Math.pow(10, sf)) return String(Math.round(x)); const t = x.toPrecision(sf); return /e/.test(t) ? String(+t) : t; };
  const sci = (x, sf) => { const e = Math.floor(Math.log10(Math.abs(x))); let m = x / Math.pow(10, e), ee = e; if (+Math.abs(m).toFixed(sf - 1) >= 10) { m /= 10; ee++; } return m.toFixed(sf - 1) + ' × 10' + sup(ee); };
  const dps = (t) => { const m = String(t || '').match(/\.(\d+)/); return m ? m[1].length : 0; };

  /* ================= measurement ================= */
  def('homog', /homogene|base units|si base|check(ing)? (an|the) equation .{0,20}units|every term (has|comes out)/, (t, s) => {
    if (/seven base units|kilogram \(kg\)/.test(s)) {
      const U = [['kg', 'kilogram', 'mass'], ['m', 'metre', 'length'], ['s', 'second', 'time'], ['A', 'ampere', 'current'], ['K', 'kelvin', 'temperature'], ['mol', 'mole', 'amount'], ['cd', 'candela', 'light']];
      note('the seven SI base units', 8, C.ink, 3.6);
      U.forEach(([u, n, q], i) => alpha(ph(t, 0.3 + i * 0.35, 0.8 + i * 0.35), () => { const y = 18 + i * 10; rect(14, y - 4, 72, 8, 'rgba(255,255,255,.03)', C.faint, 0.3, 1.5); text(u, 24, y, C.blue, 4, 'center', 700); text(n, 34, y, C.ink, 3.4, 'left'); text(q, 82, y, C.soft, 3.2, 'right'); }));
      alpha(ph(t, 3.2, 4), () => note('every other unit is built from these', 92, C.green, 3.3)); return;
    }
    if (/pascal/.test(s)) {
      [['Pa = N ÷ m²', C.ink], ['N = kg m s⁻²', C.ink], ['Pa = kg m s⁻² ÷ m²', C.ink], ['= kg m⁻¹ s⁻²', C.green]].forEach(([w, col], i) => alpha(ph(t, 0.4 + i * 0.9, 1 + i * 0.9), () => text(w, 50, 22 + i * 14, col, i === 3 ? 5 : 4.4, 'center', 600)));
      alpha(ph(t, 4, 4.8), () => note('go back to the equation that defines the unit', 86, C.soft, 3.2)); return;
    }
    text('v²  =  u²  +  2as', 50, 18, C.ink, 6, 'center', 600);
    [[25, 'm² s⁻²'], [51, 'm² s⁻²'], [77, '(m s⁻²)(m)']].forEach(([x, u], i) => alpha(ph(t, 0.5 + i * 0.8, 1.1 + i * 0.8), () => { arrow(x, 25, x, 36, C.soft, 0.4, 1.4); text(u, x, 42, C.blue, 3.6, 'center', 600); }));
    alpha(ph(t, 3, 3.6), () => text('= m² s⁻²', 77, 49, C.blue, 3.6, 'center', 600));
    alpha(ph(t, 3.8, 4.6), () => { text('every term: m² s⁻²  ✓', 50, 64, C.green, 4.2, 'center', 600); note('a wrong equation shows a mismatch at once', 74, C.soft, 3); note('(but units cannot catch a missing ½ or 2π)', 81, C.soft, 3); });
  });
  // only sentences about prefixes and converting them (a μ or an nm in passing belongs to its own topic's picture)
  const PREF = [['nm', /\bnm\b|nanomet/, -9, 'm'], ['μm', /μm\b|micrometre/, -6, 'm'], ['mm', /\bmm\b|mm[²³23]|millimetre/, -3, 'm'], ['cm', /\bcm\b|cm[²³23]|centimetre/, -2, 'm'], ['dm', /\bdm[³3]|litre/, -1, 'm'], ['mT', /\bmt\b/, -3, 'T'], ['μT', /μt\b/, -6, 'T'], ['μF', /μf\b/, -6, 'F']];
  const prefixUnits = memo((s) => {
    const out = [];
    PREF.forEach(([u, re, e, b]) => {
      if (!re.test(s)) return;
      const esc = u.toLowerCase();
      let p = 1;
      if (u === 'mm') p = /mm[²2]|square millimetre/.test(s) ? 2 : /mm[³3]|cubic millimetre/.test(s) ? 3 : 1;
      if (u === 'cm') p = /cm[²2]|square centimetre/.test(s) ? 2 : /cm[³3]|cubic centimetre/.test(s) ? 3 : 1;
      if (u === 'dm') p = 3;
      const v = grabS(s, new RegExp('(\\d+(?:\\.\\d+)?) ?' + esc + (p === 2 ? '(?:²|2)' : p === 3 ? '(?:³|3)' : '\\b'))) || (u === 'mm' && p === 2 ? grabS(s, /(\d+(?:\.\d+)?) square millimetres?/) : null);
      out.push({ u, e, b, p, v });
    });
    return out.slice(0, 2);
  });
  def('prefix', /^(?!.*1240).*(\bprefix|pico p 10|square millimetres?|cubic centimetres?|\d ?(mm|cm|dm)(²|³|2|3) ?(=|is) ?\(?(10|ten)|one (square|cubic) (millimetre|centimetre)|one millimetre is|1 litre is|in nanometres|nm \(?10⁻⁹|mt and μt)/, (t, s) => {
    const rows = [['T', 'tera', '10¹²'], ['G', 'giga', '10⁹'], ['M', 'mega', '10⁶'], ['k', 'kilo', '10³'], ['', '', '10⁰'], ['m', 'milli', '10⁻³'], ['μ', 'micro', '10⁻⁶'], ['n', 'nano', '10⁻⁹'], ['p', 'pico', '10⁻¹²']];
    const U = prefixUnits(s);
    const want = U.length ? rows.findIndex((r) => r[0] && r[0] === U[0].u[0] && U[0].u.length > 1 && U[0].u[0] !== 'c' && U[0].u[0] !== 'd') : -1;
    const hi = want >= 0 ? want : Math.floor(t * 1.2) % rows.length;
    rows.forEach(([sym, n, v], i) => { const y = 10 + i * 8.4, on = i === hi; rect(6, y - 3.4, 40, 6.8, on ? 'rgba(127,180,255,.2)' : 'rgba(255,255,255,.03)', on ? C.blue : C.faint, 0.4, 1.5); text(sym, 11, y, on ? C.blue : C.ink, 3.6, 'center', 700); text(n, 16, y, C.soft, 3, 'left'); text(v, 44, y, on ? C.blue : C.ink, 3.4, 'right', 600); });
    if (U.length) {
      let y = 16, sq = 0;
      U.forEach((q, j) => alpha(ph(t, 0.8 + j * 1.6, 1.6 + j * 1.6), () => {
        const P2 = q.p > 1 ? sup(q.p) : '';
        if (q.p === 1) { const v = q.v && q.v !== '1' ? q.v : '1'; text(v + ' ' + q.u + ' = ' + (v === '1' ? '' : v + ' × ') + '10' + sup(q.e) + ' ' + q.b, 74, y, C.ink, 3.6, 'center', 600); y += 12; return; }
        sq = q.p;
        text('1 ' + q.u + ' = 10' + sup(q.e) + ' ' + q.b, 74, y, C.ink, 3.5); y += 7.5;
        text('1 ' + q.u + P2 + ' = (10' + sup(q.e) + ' ' + q.b + ')' + P2, 74, y, C.ink, 3.5); y += 7.5;
        text('= 10' + sup(q.e * q.p) + ' ' + q.b + P2, 74, y, C.green, 4, 'center', 600); y += 8;
        if (q.v && +q.v !== 1) { text(q.v + ' ' + q.u + P2 + ' = ' + sci(+q.v * Math.pow(10, q.e * q.p), 2) + ' ' + q.b + P2, 74, y, C.green, 3.3); y += 8; }
        y += 4;
      }));
      if (U.some((q) => q.p > 1)) alpha(ph(t, 2.4, 3.2), () => text(U.some((q) => q.p === 3) && !U.some((q) => q.p === 2) ? 'cube the prefix too' : U.some((q) => q.p === 3) ? 'square or cube the prefix too' : 'square the prefix too', 74, 90, C.orange, 3.2));
      return;
    }
    if (/mm²|square|squared|cubic|cm³/.test(s)) { alpha(ph(t, 1, 2), () => { text('1 mm = 10⁻³ m', 74, 30, C.ink, 3.6); text('1 mm² = (10⁻³ m)²', 74, 42, C.ink, 3.6); text('= 10⁻⁶ m²', 74, 50, C.green, 4, 'center', 600); text('square the prefix too', 74, 64, C.orange, 3.2); }); }
    else if (hasNum(s)) alpha(ph(t, 1, 2), () => { text('each step: × 1000', 74, 40, C.ink, 3.6); text('a prefix is just', 74, 52, C.soft, 3.2); text('a power of ten', 74, 59, C.green, 4, 'center', 600); });
    else alpha(ph(t, 1, 2), () => { text('each step: × 1000', 74, 40, C.ink, 3.6); text('write 0.000 002 m', 74, 52, C.soft, 3.2); text('as 2 μm', 74, 59, C.green, 4, 'center', 600); });
  });
  const PM = '(\\d+(?:\\.\\d+)?) ?± ?(\\d+(?:\\.\\d+)?) ?(mm|cm|m|s|kg|g|v|a|°c|k)?\\b';
  def('uncert', /^(?!.*(highest order|grating)).*(uncertaint|± ?\d|percentage error|fractional uncertainty|error bars?|absolute uncertainty)/, (t, s) => {
    const bars = (rowsIn, total) => {   // multiply or divide: the percentages add
      note('multiply or divide: add the percentages', 10, C.ink, 3.4);
      const mx = Math.max(...rowsIn.map((r) => r[1] || 1)), sc = 48 / Math.max(mx, 1e-9);
      rowsIn.forEach(([n, pc, col, lbl], i) => alpha(ph(t, 0.4 + i * 0.9, 1 + i * 0.9), () => { const y = 26 + i * 18, w = (pc == null ? 16 + i * 14 : pc * sc) * ph(t, 0.4 + i * 0.9, 1.4 + i * 0.9); text(n, 22, y, C.ink, 3.4, 'right'); rect(26, y - 3, Math.max(0.5, w), 6, col, null, 0, 1); text(lbl, 28 + Math.max(0.5, w), y, col, 3.6, 'left', 600); if (i === rowsIn.length - 2) line(24, y + 8, 84, y + 8, C.soft, 0.4); }));
      if (total) alpha(ph(t, 3.4, 4), () => note(total, 88, C.soft, 3));
    };
    const ke = s.match(/(\d+(?:\.\d+)?) ?% ?\+ ?(\d) ?× ?(\d+(?:\.\d+)?) ?% ?= ?(\d+(?:\.\d+)?) ?%/);
    if (ke) {
      const a = +ke[1], n = +ke[2], b = +ke[3], n1 = grabS(s, /with (\w+) known to/) || 'a', n2 = grabS(s, /and (\w+) to \d/) || 'b';
      bars([[n1, a, C.blue, a + '%'], [n2 + sup(n), n * b, C.orange, n + ' × ' + b + '% = ' + n * b + '%'], ['total', a + n * b, C.green, (a + n * b) + '%']], 'a power n: multiply its percentage by n'); return;
    }
    if (/subtract/.test(s)) {
      const re = new RegExp(PM, 'g'), m = [...s.matchAll(re)];
      const two = m.length >= 2, A = two ? m[0] : ['', '50.0', '0.1', 'cm'], B = two ? m[1] : ['', '48.0', '0.1', 'cm'];
      if (!two && hasNum(s)) { note('subtracting: the absolute uncertainties add', 12, C.ink, 3.4); note('a small difference keeps the whole uncertainty', 84, C.orange, 3.2); return; }
      const u = A[3] || B[3] || '', dp = Math.max(dps(A[1]), dps(B[1])), du = Math.max(dps(A[2]), dps(B[2]));
      const d = +A[1] - +B[1], e = +A[2] + +B[2], pc = (x, y) => fmt(y / x * 100, 2) + '%';
      const L = (v) => 6 + v / +A[1] * 80;
      [[A[1], A[2], 20, C.blue], [B[1], B[2], 40, C.blue]].forEach(([v, err, y, col], i) => alpha(ph(t, 0.3 + i * 0.8, 0.9 + i * 0.8), () => { rect(6, y - 2.5, L(+v) - 6, 5, col, null, 0, 1); line(L(+v), y - 4, L(+v), y + 4, C.ink, 0.5); text(v + ' ± ' + err + ' ' + u + '  (' + pc(+v, +err) + ')', 50, y - 7, C.ink, 3.3); }));
      alpha(ph(t, 2, 2.8), () => { rect(6, 61, Math.max(1, L(Math.abs(d)) - 6), 5, C.orange, null, 0, 1); line(6, 70, 30, 70, C.orange, 0.5); text('difference ' + Math.abs(d).toFixed(dp) + ' ± ' + e.toFixed(du) + ' ' + u, 50, 54, C.orange, 3.6, 'center', 600); text('uncertain by ' + pc(Math.abs(d), e), 50, 76, C.orange, 3.6, 'center', 600); });
      alpha(ph(t, 3.4, 4.2), () => note('subtracting: the absolute uncertainties add', 90, C.soft, 3.1)); return;
    }
    if (/multiplying|dividing|multiply or divide|raising|to a power|power n|add the (fractional|percentage)|adds its percentage|bottom of a fraction|δy ?\/ ?y|delta y over y/.test(s)) {
      if (/ab ?squared over c|ab²\/c|δy ?\/ ?y|delta y over y/.test(s)) { bars([['Δa/a', null, C.blue, ''], ['2 Δb/b', null, C.orange, ''], ['Δc/c', null, C.purple, ''], ['Δy/y', null, C.green, 'the sum']], 'b is squared, so its share counts twice'); return; }
      if (hasNum(s)) { bars([['a', null, C.blue, ''], ['b', null, C.orange, ''], ['a × b', null, C.green, 'the sum']], 'a power n: multiply the percentage by n'); return; }
      bars([['length', 1, C.blue, '1%'], ['width', 2, C.orange, '2%'], ['area', 3, C.green, '3%']], 'a power n: multiply the percentage by n'); return;
    }
    axes(10, 70, 84, 50, 'reading', '');
    const pm = s.match(new RegExp(PM));
    const v = 50, e = 8 * ph(t, 0.6, 1.6);
    line(10 + v, 70, 10 + v, 40, C.faint, 0.3, [1, 1]); circ(10 + v, 46, 1.6, C.blue);
    line(10 + v - e, 46, 10 + v + e, 46, C.blue, 0.6); line(10 + v - e, 43, 10 + v - e, 49, C.blue, 0.6); line(10 + v + e, 43, 10 + v + e, 49, C.blue, 0.6);
    if (pm) {
      const u = pm[3] || '', pc = +pm[2] / +pm[1] * 100;
      alpha(ph(t, 1.6, 2.4), () => { text(pm[1] + ' ± ' + pm[2] + ' ' + u, 60, 34, C.ink, 4, 'center', 600); text('absolute: ' + pm[2] + ' ' + u, 60, 80, C.soft, 3.2); text('percentage: ' + pm[2] + ' ÷ ' + pm[1] + ' = ' + fmt(pc, 2) + '%', 60, 87, C.green, 3.4); });
      if (/diameter/.test(s) && /area/.test(s)) alpha(ph(t, 3, 3.8), () => text('area ∝ d²: 2 × ' + fmt(pc, 2) + '% = ' + fmt(2 * pc, 2) + '%', 60, 94, C.orange, 3.3));
      return;
    }
    if (hasNum(s)) { alpha(ph(t, 1.6, 2.4), () => { text('value ± absolute uncertainty', 60, 34, C.ink, 3.6, 'center', 600); text('absolute: in the units of the value', 60, 80, C.soft, 3.2); text('fractional = absolute ÷ value', 60, 87, C.green, 3.4); }); return; }
    alpha(ph(t, 1.6, 2.4), () => { text('2.00 ± 0.02 m', 60, 34, C.ink, 4, 'center', 600); text('absolute: 0.02 m', 60, 80, C.soft, 3.2); text('percentage: 0.02 ÷ 2.00 = 1%', 60, 87, C.green, 3.4); });
  });

  /* ================= motion ================= */
  def('tangent', /tangent (to|at|on) the (curve|graph|line)|draw the tangent|instantaneous (velocity|speed|rate|gradient)|large triangle/, (t) => {
    axes(10, 82, 84, 70, 'time', 'displacement');
    const f = (x) => 82 - 0.011 * (x - 10) * (x - 10) - 2;
    curve(f, 10, 86, C.blue, 0.9);
    const px = 30 + 40 * (0.5 - 0.5 * Math.cos(t * 0.8)), py = f(px), m = -0.022 * (px - 10);
    line(px - 22, py - 22 * m, px + 22, py + 22 * m, C.orange, 0.6); circ(px, py, 1.4, C.orange);
    line(px - 14, py - 14 * m, px + 14, py - 14 * m, C.green, 0.4, [1, 1]); line(px + 14, py - 14 * m, px + 14, py + 14 * m, C.green, 0.4, [1, 1]);
    note('gradient of the tangent = velocity at that instant', 92, C.ink, 3.2);
  });
  def('projectile', /^(?!.*(charged particle|an electron|snooker|backspin|mirror)).*(projectile|horizontal (component|velocity|motion|distance|speed)|horizontal part(?! of the (lift|tension|normal))|vertical (component|velocity|part|motion)|launch(ed)? (at|velocity|speed)|time of flight|maximum height|horizontal range|range of the (ball|projectile|stone)|range is greatest|complementary angles|parabola\b|above the horizontal|thrown horizontally|rolls? off)/, (t, s) => {
    line(4, 80, 96, 80, C.dim, 0.5);
    if (/complementary|range is greatest/.test(s)) {   // R ∝ sin 2θ, H ∝ sin²θ: 30° and 60° land together, 45° goes furthest
      const q = ph(cyc(t, 6), 0, 0.6);
      [[30, C.blue], [45, C.green], [60, C.orange]].forEach(([a, col]) => { const r = Math.PI * a / 180, R = 76 * Math.sin(2 * r), H = 38 * Math.sin(r) ** 2 * 2;
        path((c) => { for (let i = 0; i <= 40 * q; i++) { const u = i / 40; const x = 10 + R * u, y = 80 - H * 4 * u * (1 - u) / 2; i ? c.lineTo(x, y) : c.moveTo(x, y); } }, col, 0.8);
        if (q > 0.98) { circ(10 + R, 80, 1.2, col); text(a + '°', 10 + R * 0.5, 80 - H - 3, col, 3.2, 'center', 600); } });
      note('45° goes furthest; 30° and 60° land together', 92, C.ink, 3.2); return;
    }
    const sp = grab(s, /(\d+(?:\.\d+)?) ?m\/s at (\d+) ?°/), an = grab(s, /(\d+(?:\.\d+)?) ?m\/s at (\d+) ?°/, 2);
    const th = an != null ? Math.PI * an / 180 : null;
    const R = 76, H = th != null ? Math.min(44, R * Math.tan(th) / 4) : 40, p = cyc(t, 4.6) * 1.08, q = Math.min(p, 1);
    const pos = (u) => [10 + R * u, 80 - H * 4 * u * (1 - u)];
    for (let i = 1; i <= 9; i++) { const u = i / 10; if (u <= q) { const [x, y] = pos(u); circ(x, y, 1, 'rgba(255,184,107,.4)'); line(x, y, x, 80, C.faint, 0.25, [0.8, 1]); } }
    const [x, y] = pos(q); circ(x, y, 2.4, C.orange);
    if (p < 1) { const vy = (1 - 2 * q) * 1.6 * H / 40; arrow(x, y, x + 10, y, C.green, 0.8, 2); arrow(x, y, x, y - vy * 10, C.blue, 0.8, 2); }
    if (th != null) {
      const vx = sp * Math.cos(th), vy = sp * Math.sin(th);
      text(sp + ' m/s at ' + an + '° above the horizontal', 50, 6, C.ink, 3.2, 'center', 600);
      text('across: ' + fmt(vx, 3) + ' m/s all the way', 50, 12, C.green, 3.1); text('up: ' + fmt(vy, 3) + ' m/s at the start, changed by g', 50, 18, C.blue, 3.1);
    } else { text('across: the same speed all the way', 70, 8, C.green, 3.1); text('up and down: changed by g', 70, 14, C.blue, 3.1); }
    alpha(q > 0.45 && q < 0.6 ? 1 : 0, () => text('at the top: vertical velocity zero', pos(0.5)[0], pos(0.5)[1] - 6, C.blue, 3));
    note('the path is a parabola', 92, C.soft, 3.2);
  });

  /* ================= forces and materials ================= */
  def('equilib', /^(?!.*(cosmolog|telescope|pupil|headlights)).*(triangle of forces|closed triangle|three (coplanar )?forces|resolv\w* (\w+ ){0,3}into|resolv\w* (the |each |a )?(force|weight|tension|velocity|momentum|vector)|components? of (a|the) (force|weight|tension)|tension in (the|each) (string|rope|cable|line)|washing line|\bcouple\b(?! of)|couple of (two|equal)|torque of a couple|(?<!distance )ladders?\b)/, (t, s) => {
    if (/couple/.test(s)) {
      const a = t * 0.8; circ(50, 46, 24, null, C.ink, 1.2); circ(50, 46, 3, C.soft); at(50, 46, a, () => { line(-24, 0, 24, 0, C.ink, 0.8); });
      const x1 = 50 + Math.cos(a) * 24, y1 = 46 + Math.sin(a) * 24, x2 = 50 - Math.cos(a) * 24, y2 = 46 - Math.sin(a) * 24;
      arrow(x1, y1, x1 - Math.sin(a) * 14, y1 + Math.cos(a) * 14, C.orange, 1, 2.4); arrow(x2, y2, x2 + Math.sin(a) * 14, y2 - Math.cos(a) * 14, C.orange, 1, 2.4);
      const F = grab(s, /two (\d+(?:\.\d+)?) ?n forces/), d = grabS(s, /(\d+(?:\.\d+)?) ?m apart/);
      if (F != null && d != null) { text('torque = F d = ' + F + ' × ' + d + ' = ' + fmt(F * +d, 2) + ' N m', 50, 8, C.green, 3.4, 'center', 600); note('the same about every point', 82, C.ink, 3.2); note('equal, opposite forces not in line', 89, C.soft, 3); return; }
      note('a couple: equal, opposite forces not in line', 82, C.ink, 3.2); note('it turns the wheel without moving it along', 89, C.soft, 3); return;
    }
    if (/ladder/.test(s)) {   // three forces meet at one point
      line(80, 10, 80, 86, C.soft, 1); line(10, 86, 92, 86, C.soft, 1);
      line(36, 86, 80, 26, C.wood, 1.6); for (let i = 1; i < 7; i++) { const x = lerp(36, 80, i / 7), y = lerp(86, 26, i / 7); line(x - 1.6, y - 1.2, x + 1.6, y + 1.2, C.wood, 0.5); }
      const M = [58, 56], X = [58, 26], p = ph(t, 0.6, 2);
      arrow(M[0], M[1], M[0], M[1] + 16, C.green, 0.9, 2); text('weight', M[0] - 2, M[1] + 14, C.green, 3, 'right');
      arrow(80, 26, 66, 26, C.blue, 0.9, 2); text('wall (smooth)', 82, 20, C.blue, 3, 'left');
      arrow(36, 86, lerp(36, X[0], 0.42), lerp(86, X[1], 0.42), C.orange, 0.9, 2); text('ground', 30, 80, C.orange, 3, 'right');
      alpha(p, () => { line(M[0], M[1], X[0], X[1], C.green, 0.3, [1, 1]); line(66, 26, X[0], X[1], C.blue, 0.3, [1, 1]); line(36, 86, X[0], X[1], C.orange, 0.3, [1, 1]); circ(X[0], X[1], 1.4, C.yellow); });
      alpha(ph(t, 2.2, 3), () => { note('the three lines of action meet at one point', 6, C.ink, 3.2); note('so the ground’s push slopes inwards', 95, C.soft, 3); }); return;
    }
    if (/slope|incline|ramp/.test(s)) {   // a block held on a smooth slope by a rope along it
      const deg = grab(s, /(\d+(?:\.\d+)?) ?° slope/) ?? grab(s, /(\d+(?:\.\d+)?) ?°/), W = grab(s, /(\d+(?:\.\d+)?) ?n (crate|block|box|load|weight)/);
      const th = Math.PI * (deg != null ? deg : 30) / 180, tw = Math.min(th, 0.7), tn = Math.tan(tw);
      poly([[8, 80], [70, 80], [70, 80 - 62 * tn]], 'rgba(255,255,255,.04)', C.soft, 0.5);
      const bx = 42, by = 80 - 34 * tn; at(bx, by, -tw, () => rect(-6, -8, 12, 8, C.wood, null, 0, 1));
      const cx = bx + Math.sin(tw) * 4, cy = by - Math.cos(tw) * 4, sc = 0.13 * (W ? 200 / W : 1) * (W || 160) / 160 * 1.6;
      const Wl = 22, Nl = Wl * Math.cos(th), Rl = Wl * Math.sin(th);
      arrow(cx, cy, cx, cy + Wl, C.green, 0.9, 2); arrow(cx, cy, cx - Math.sin(tw) * Nl, cy - Math.cos(tw) * Nl, C.blue, 0.9, 2); arrow(cx, cy, cx + Math.cos(tw) * Rl, cy - Math.sin(tw) * Rl, C.orange, 0.9, 2);
      text('W', cx + 2, cy + Wl, C.green, 3.2, 'left', 600); text('N', cx - Math.sin(tw) * Nl - 2, cy - Math.cos(tw) * Nl, C.blue, 3.2, 'right', 600); text('rope', cx + Math.cos(tw) * Rl + 1, cy - Math.sin(tw) * Rl - 3, C.orange, 3, 'left');
      if (sc && deg != null) text('θ = ' + deg + '°', 62, 76, C.soft, 3, 'right');
      alpha(ph(t, 1.2, 2), () => {
        if (W != null && deg != null) { text('rope = W sin θ = ' + W + ' sin ' + deg + '° = ' + fmt(W * Math.sin(th), 3) + ' N', 50, 8, C.orange, 3.3, 'center', 600); text('normal = W cos θ = ' + fmt(W * Math.cos(th), 3) + ' N', 50, 15, C.blue, 3.3, 'center', 600); }
        else { text('rope = W sin θ', 50, 8, C.orange, 3.4, 'center', 600); text('normal = W cos θ', 50, 15, C.blue, 3.4, 'center', 600); }
        note('three forces, a right-angled triangle', 92, C.soft, 3.1);
      }); return;
    }
    if (/resolv|components?/.test(s) && !/three|triangle|tension/.test(s)) {   // one vector split into two at right angles
      const a = 0.62, L = 58, O = [16, 76], E = [O[0] + Math.cos(a) * L, O[1] - Math.sin(a) * L], p = ph(t, 0.8, 2);
      arrow(O[0], O[1], E[0], E[1], C.ink, 1, 2.4); text(/momentum/.test(s) ? 'p' : /velocity/.test(s) ? 'v' : 'F', (O[0] + E[0]) / 2 - 3, (O[1] + E[1]) / 2 - 3, C.ink, 4, 'center', 600);
      arc(O[0], O[1], 10, -a, 0, C.soft, 0.4); text('θ', O[0] + 13, O[1] - 3, C.soft, 3.4);
      alpha(p, () => { arrow(O[0], O[1], O[0] + (E[0] - O[0]) * p, O[1], C.green, 0.9, 2); arrow(E[0], O[1], E[0], O[1] - (O[1] - E[1]) * p, C.blue, 0.9, 2); line(O[0], O[1], E[0], O[1], C.green, 0.3, [1, 1]); });
      alpha(ph(t, 2, 2.8), () => { text('F cos θ', (O[0] + E[0]) / 2, O[1] + 5, C.green, 3.4, 'center', 600); text('F sin θ', E[0] + 2, (O[1] + E[1]) / 2, C.blue, 3.4, 'left', 600); note('two parts at right angles, handled separately', 92, C.soft, 3.1); });
      return;
    }
    const p = ph(t, 1.4, 3), O = [50, 44];
    line(14, 12, 86, 12, C.soft, 1); line(26, 12, O[0], O[1], C.ink, 0.5); line(74, 12, O[0], O[1], C.ink, 0.5); rect(44, 46, 12, 10, C.metal, null, 0, 1); line(50, 44, 50, 46, C.ink, 0.5);
    const T1 = [-12, -16], T2 = [12, -16], W = [0, 32];
    arrow(O[0], O[1], O[0] + W[0] * 0.7, O[1] + W[1] * 0.7, C.green, 0.9, 2);
    const a1 = [lerp(O[0], O[0] + W[0] * 0.7, p), lerp(O[1], O[1] + W[1] * 0.7, p)];
    arrow(a1[0], a1[1], a1[0] + T2[0] * 0.7, a1[1] + T2[1] * 0.7, C.blue, 0.9, 2);
    const a2 = [lerp(O[0], O[0] + W[0] * 0.7 + T2[0] * 0.7, p), lerp(O[1], O[1] + W[1] * 0.7 + T2[1] * 0.7, p)];
    arrow(a2[0], a2[1], a2[0] + T1[0] * 0.7, a2[1] + T1[1] * 0.7, C.orange, 0.9, 2);
    text('weight', 54, 66, C.green, 3, 'left');
    alpha(ph(t, 3.2, 4), () => { note('in equilibrium the forces join nose to tail', 86, C.ink, 3.2); note('into a closed triangle: no resultant', 92, C.soft, 3); });
  });
  def('upthrust', /upthrust|archimedes|(weight|mass) of (the )?(fluid|liquid|water) displaced|displaced (fluid|liquid|water)|load lines?|plimsoll|δp ?= ?ρ ?g ?δh|delta p equals rho g delta h/, (t, s) => {
    if (/spring balance|hung|newtonmeter|reads/.test(s)) {   // a block hung under water from a spring balance
      const m = s.match(/(\d+(?:\.\d+)?) ?[−-] ?(\d+(?:\.\d+)?) ?= ?(\d+(?:\.\d+)?) ?n/);
      rect(12, 44, 76, 46, 'rgba(90,160,255,.22)', C.blue, 0.4, 1);
      line(50, 4, 50, 8, C.ink, 0.6); rect(45, 8, 10, 18, '#0d0d0f', C.ink, 0.5, 1.5); for (let i = 0; i < 4; i++) line(46.5, 12 + i * 3.4, 53.5, 13.7 + i * 3.4, C.soft, 0.4); line(50, 26, 50, 58, C.ink, 0.4);
      const y = 58; rect(42, y, 16, 16, C.metal, null, 0, 1);
      arrow(46, y + 8, 46, y + 8 + 18 * ph(t, 0.4, 1.2), C.green, 1, 2.2); arrow(54, y + 8, 54, y + 8 - 18 * ph(t, 1.2, 2), C.orange, 1, 2.2);
      alpha(ph(t, 0.4, 1.2), () => text(m ? 'weight ' + m[1] + ' N' : 'weight W', 44, y + 30, C.green, 3.2, 'right', 600));
      alpha(ph(t, 1.2, 2), () => text(m ? 'upthrust ' + m[2] + ' N' : 'upthrust U', 60, y - 6, C.orange, 3.2, 'left', 600));
      alpha(ph(t, 2.2, 3), () => text(m ? 'reads ' + m[1] + ' − ' + m[2] + ' = ' + m[3] + ' N' : 'reads W − U', 58, 16, C.ink, 3.4, 'left', 600));
      alpha(ph(t, 3, 3.8), () => note('upthrust = weight of the water pushed aside', 96, C.soft, 3)); return;
    }
    rect(14, 22, 72, 66, 'rgba(90,160,255,.22)', C.blue, 0.4, 1);
    const y = 40 + Math.sin(t) * 1.5; rect(38, y, 24, 22, C.wood, null, 0, 1);
    for (let i = 0; i < 4; i++) { arrow(41 + i * 6, y - 6, 41 + i * 6, y - 0.5, C.orange, 0.5, 1.4); arrow(41 + i * 6, y + 30, 41 + i * 6, y + 22.5, C.orange, 0.8, 1.8); }
    text('less pressure on top', 72, y - 3, C.orange, 2.8, 'left'); text('more pressure below', 72, y + 26, C.orange, 2.8, 'left');
    arrow(50, y + 11, 50, y + 11 - 14 * ph(t, 1, 2), C.green, 1.2, 2.6);
    alpha(ph(t, 2, 3), () => { note('upthrust = weight of the fluid pushed aside', 8, C.green, 3.4); note('Δp = ρ g Δh between top and bottom', 15, C.soft, 3); });
  });
  def('stress', /^(?!.*(polari|zero error|jaws)).*(young.?s? modulus|\bstress\b|\bstrain\b|tensile|plastic deformation|elastic deformation|brittle|ductile|searle|micrometer|breaking (stress|point)|necking)/, (t, s) => {
    const p = cyc(t, 8), load = ph(p, 0, 0.8);
    const squash = /compress|squash|pillar|concrete/.test(s);
    if (squash) {   // a pillar under a load, a little shorter
      line(4, 84, 30, 84, C.soft, 1); const h = 50 - 3 * load; rect(10, 84 - h, 12, h, 'rgba(200,200,210,.35)', C.metal, 0.6);
      for (let i = 0; i < 3; i++) arrow(12 + i * 4, 84 - h - 12, 12 + i * 4, 84 - h - 1, C.orange, 0.7, 1.6); text('load', 16, 84 - h - 15, C.orange, 3);
    } else { line(4, 8, 30, 8, C.soft, 1); line(16, 8, 16, 60 + load * 6, C.ink, 0.4); rect(11, 60 + load * 6, 10, 8 + load * 6, C.metal, null, 0, 1); text('load', 16, 84, C.soft, 2.8); }
    const x0 = 40, y0 = 82, gw = 54, gh = 66; axes(x0, y0, gw, gh, 'strain', squash ? 'compressive stress' : 'stress');
    const brittle = /brittle|glass/.test(s) && !/ductile|copper/.test(s);
    const lineOnly = squash;
    const f = lineOnly ? (u) => u * 3.2 : brittle ? (u) => Math.min(u, 0.55) * 1.5 : (u) => (u < 0.25 ? u * 3.2 : 0.8 + 0.18 * Math.sin(Math.min(1, (u - 0.25) / 0.6) * Math.PI * 0.62));
    const end = lineOnly ? 0.22 : brittle ? 0.37 : 0.85, q = load * end;
    path((c) => { for (let i = 0; i <= 60; i++) { const u = q * i / 60; const px = x0 + u * gw, py = y0 - f(u) * gh * 0.9; i ? c.lineTo(px, py) : c.moveTo(px, py); } }, C.orange, 0.9);
    if (lineOnly) { alpha(load > 0.5 ? 1 : 0, () => text('straight: gradient = E', x0 + 18, y0 - 30, C.green, 3, 'left')); note('stress = F/A   strain = x/L   E = stress ÷ strain', 94, C.ink, 3); return; }
    if (!brittle) { alpha(load > 0.3 ? 1 : 0, () => text('elastic: gradient = E', x0 + 6, y0 - 50, C.green, 2.8, 'left')); alpha(load > 0.6 ? 1 : 0, () => text('plastic', x0 + 34, y0 - 60, C.purple, 2.8)); alpha(load > 0.8 ? 1 : 0, () => text('UTS', x0 + 30, y0 - 70, C.yellow, 2.8)); }
    if (load > 0.98) text('✕ breaks', x0 + end * gw + 1, y0 - f(end) * gh * 0.9, C.red, 3, 'left', 600);
    note('stress = F/A   strain = x/L   E = stress ÷ strain', 94, C.ink, 3);
  });

  /* ================= waves ================= */
  const filt = (x, y, a, h) => at(x, y, a, () => { rect(-2.5, -h / 2, 5, h, 'rgba(255,255,255,.06)', C.ink, 0.5); for (let yy = -h / 2 + 3; yy < h / 2 - 1; yy += 3) line(0, yy, 0, yy + 1.6, C.ink, 0.5); });
  def('polar', /polari[sz]|analyser|malus|\bi ?(0|₀) ?cos ?²|i ?= ?i ?(0|₀) ?cos|i equals i 0 ?cos|crossed (filters|polaroids)|brewster/, (t, s) => {
    if (/reflect|glare|brewster|sunglasses|wet road|lake/.test(s)) {   // light reflected off water comes off mostly polarised horizontally
      rect(4, 66, 92, 26, 'rgba(90,160,255,.22)'); line(4, 66, 96, 66, C.blue, 0.6); text('water', 90, 80, C.blue, 3, 'right');
      const q = cyc(t, 3); line(10, 20, 46, 66, C.yellow, 0.8); line(46, 66, 82, 20, C.yellow, 0.8); line(46, 66, 46, 30, C.faint, 0.3, [1, 1]);
      for (let i = 0; i < 4; i++) { const u = (i / 4 + q / 4), x = lerp(10, 46, u), y = lerp(20, 66, u); line(x - 2.2, y - 1.4, x + 2.2, y + 1.4, C.yellow, 0.5); line(x - 1.4, y + 2.2, x + 1.4, y - 2.2, C.yellow, 0.5); }
      for (let i = 0; i < 4; i++) { const u = (i / 4 + q / 4), x = lerp(46, 82, u), y = lerp(66, 20, u); circ(x, y, 0.9, C.yellow); }
      const deg = grab(s, /about (\d+) ?°/); if (deg != null) { arc(46, 66, 10, -Math.PI / 2 - 0.66, -Math.PI / 2, C.soft, 0.4); text(deg + '°', 40, 50, C.soft, 3.2); }
      filt(86, 14, 0, 14); text('filter axis vertical', 86, 26, C.soft, 3); text('✕', 92, 6, C.red, 3.6, 'center', 700);
      note('reflected light: mostly polarised horizontally', 8, C.ink, 3.2); note('vertical sunglasses block most of the glare', 97, C.soft, 3); return;
    }
    if (/third|middle filter|between them/.test(s)) {   // crossed polarisers with one between
      const m = grab(s, /at (\d+) ?°/) ?? 45, r = Math.PI * m / 180, f = 0.5 * Math.cos(r) ** 2 * Math.cos(Math.PI / 2 - r) ** 2;
      const q = ph(t, 0.4, 1.4);
      [[24, 0, '0°'], [50, r * q, Math.round(m * q) + '°'], [76, Math.PI / 2, '90°']].forEach(([x, a, l]) => { filt(x, 40, a, 26); text(l, x, 60, C.soft, 3.2); });
      wave(4, 21, 40, 6, 8, t * 5, C.yellow, 0.6); wave(27, 47, 40, 4.2, 8, t * 5, C.yellow, 0.6); wave(53, 73, 40, 4.2 * Math.cos(r), 8, t * 5, C.yellow, 0.6); wave(79, 96, 40, 4.2 * Math.cos(r) * Math.sin(r) * 1.4, 8, t * 5, C.yellow, 0.6);
      alpha(ph(t, 1.6, 2.4), () => { text('½ × cos² ' + m + '° × cos² ' + (90 - m) + '°', 50, 74, C.ink, 3.6, 'center', 600); text('= ' + fmt(f * 100, 3) + '% of the original' + (Math.abs(f - 0.125) < 1e-6 ? ': an eighth' : ''), 50, 82, C.green, 3.6, 'center', 600); });
      note('each filter keeps only the part along its axis', 94, C.soft, 3); return;
    }
    if (/nine more|each turned/.test(s)) {
      const n = 10, step = 10, f = Math.pow(Math.cos(Math.PI * step / 180) ** 2, n - 1);
      for (let i = 0; i < n; i++) filt(10 + i * 8.6, 40, Math.PI * step * i / 180 * ph(t, 0.3, 1.5), 20);
      alpha(ph(t, 1.6, 2.4), () => { text('(cos² ' + step + '°)⁹ = ' + fmt(f * 100, 2) + '%', 50, 66, C.green, 4, 'center', 600); note('small turns lose little each time', 78, C.ink, 3.2); });
      return;
    }
    const R = k.seeded(3);
    for (let i = 0; i < 5; i++) { const x = 10 + i * 5, a = R() * Math.PI; at(x, 40, a + t * 0.6 * (i % 2 ? 1 : -1), () => arrow(0, -6, 0, 6, C.yellow, 0.5, 1.4)); }
    text('unpolarised', 20, 26, C.soft, 3);
    rect(36, 24, 5, 32, 'rgba(255,255,255,.06)', C.ink, 0.5); for (let y = 27; y < 55; y += 3) line(38.5, y, 38.5, y + 1.6, C.ink, 0.5);
    wave(42, 62, 40, 6, 10, t * 5, C.yellow, 0.7); text('polarised', 52, 26, C.soft, 3);
    if (/leak|real ones/.test(s)) { at(66, 40, Math.PI / 2, () => { rect(-2.5, -16, 5, 32, 'rgba(255,255,255,.06)', C.ink, 0.5); for (let y = -13; y < 15; y += 3) line(0, y, 0, y + 1.6, C.ink, 0.5); }); wave(70, 94, 40, 0.8, 10, t * 5, C.yellow, 0.5); text('crossed at 90°', 66, 62, C.ink, 3.2, 'center', 600); text('a real filter leaks a little', 76, 79, C.yellow, 3); note('and passes less than half of unpolarised light', 90, C.soft, 3); return; }
    const deg = grab(s, /(\d+(?:\.\d+)?) ?°/);
    const th = deg != null ? Math.PI * deg / 180 * ph(t, 0.3, 1.6) : (Math.PI / 2) * (0.5 - 0.5 * Math.cos(t * 0.7)), c2 = Math.cos(th) ** 2;
    at(66, 40, th, () => { rect(-2.5, -16, 5, 32, 'rgba(255,255,255,.06)', C.ink, 0.5); for (let y = -13; y < 15; y += 3) line(0, y, 0, y + 1.6, C.ink, 0.5); });
    wave(70, 94, 40, 6 * Math.cos(th), 10, t * 5, C.yellow, 0.7);
    text('analyser at ' + Math.round(th * 180 / Math.PI) + '°', 66, 62, C.ink, 3.2, 'center', 600);
    rect(70, 70, 24, 4, 'rgba(255,255,255,.05)', C.faint, 0.3); rect(70, 70, 24 * c2, 4, C.yellow);
    const I0 = grab(s, /(\d+(?:\.\d+)?) ?w\/m/);
    if (I0 != null && /unpolarised/.test(s) && deg != null) { text(I0 + ' W/m²', 20, 18, C.ink, 3.2, 'center', 600); text(fmt(I0 / 2, 2) + ' W/m²', 52, 18, C.ink, 3.2, 'center', 600); alpha(ph(t, 1.6, 2.2), () => text(fmt(I0 / 2 * Math.cos(Math.PI * deg / 180) ** 2, 2) + ' W/m²', 82, 79, C.yellow, 3.2, 'center', 600)); }
    else if (deg != null) alpha(ph(t, 1.6, 2.2), () => text('cos² ' + deg + '° = ' + fmt(Math.cos(Math.PI * deg / 180) ** 2 * 100, 2) + '% through', 82, 79, C.yellow, 3));
    else text(Math.round(c2 * 100) + '% through', 82, 79, C.yellow, 3);
    formula('I = I₀ cos² θ', 90);
  });
  const HARM = { first: 1, '1st': 1, fundamental: 1, second: 2, '2nd': 2, two: 2, third: 3, '3rd': 3, three: 3, fourth: 4, '4th': 4, four: 4 };
  def('stationary', /^(?!.*(resistor|junction|current|circuit|grid|simple harmonic)).*(stationary wave|standing wave|\bnodes?\b|antinodes?|(?<!simple )harmonics?\b(?! (oscillat|motion))|fundamental (frequency|mode)|resonance tube|resonance lengths|closed (at one end|pipe)|open (at both ends|pipe)|\bfrets?\b|octave|f ?= ?nv ?\/ ?2l|v ?= ?√ ?\(?t ?\/ ?μ|mass per unit length|√ ?t ?\/ ?μ|root of t over micro)/, (t, s) => {
    if (/pipe|tube|closed|bottle|air column/.test(s)) {
      const open = /open (at )?both ends|open both ends/.test(s) && !/closed/.test(s);
      rect(14, 30, 72, 24, 'rgba(255,255,255,.03)', C.ink, 0.6); if (!open) line(14, 30, 14, 54, C.ink, 1.6);
      const A = 10 * Math.cos(t * 4);
      if (open) {
        curve((x) => 42 - A * Math.cos((x - 14) / 72 * Math.PI), 14, 86, C.blue, 0.7); curve((x) => 42 + A * Math.cos((x - 14) / 72 * Math.PI), 14, 86, C.blue, 0.7);
        text('open', 14, 60, C.soft, 2.8); text('open', 86, 60, C.soft, 2.8); text('A', 18, 42, C.green, 3.4, 'center', 700); text('N', 50, 42, C.orange, 3.4, 'center', 700); text('A', 82, 42, C.green, 3.4, 'center', 700);
        note('open ends: antinodes', 74, C.ink, 3.1); note('L = λ/2, λ, 3λ/2 …: every harmonic', 81, C.soft, 3); return;
      }
      text('closed', 14, 60, C.soft, 2.8); text('open', 86, 60, C.soft, 2.8);
      curve((x) => 42 - A * Math.sin((x - 14) / 72 * Math.PI / 2), 14, 86, C.blue, 0.7); curve((x) => 42 + A * Math.sin((x - 14) / 72 * Math.PI / 2), 14, 86, C.blue, 0.7);
      text('N', 18, 42, C.orange, 3.4, 'center', 700); text('A', 82, 42, C.green, 3.4, 'center', 700);
      note('closed end: a node (the air cannot move)', 74, C.ink, 3.1); note('open end: an antinode. L = λ/4, 3λ/4 …', 81, C.soft, 3); return;
    }
    const hm = s.match(/\b(first|1st|second|2nd|third|3rd|fourth|4th)\b harmonic|\b(two|three|four) loops/), fixedN = hm ? HARM[hm[1] || hm[2]] : /\bits fundamental\b|fundamental (is|frequency is)/.test(s) ? 1 : null;
    const Ls = grabS(s, /(\d+(?:\.\d+)?) ?m long/);
    const n = fixedN || 1 + Math.floor(t / 3.2) % 3, L = 80, x0 = 10, y = 42, A = 12 * Math.cos(t * 5);
    line(x0, y - 16, x0, y + 16, C.soft, 1); line(x0 + L, y - 16, x0 + L, y + 16, C.soft, 1);
    curve((x) => y - A * Math.sin(n * Math.PI * (x - x0) / L), x0, x0 + L, C.blue, 0.9);
    alpha(0.25, () => { curve((x) => y - 12 * Math.sin(n * Math.PI * (x - x0) / L), x0, x0 + L, C.blue, 0.4, [1, 1]); curve((x) => y + 12 * Math.sin(n * Math.PI * (x - x0) / L), x0, x0 + L, C.blue, 0.4, [1, 1]); });
    for (let i = 0; i <= n; i++) { circ(x0 + i * L / n, y, 1.3, C.orange); text('N', x0 + i * L / n, y + 6, C.orange, 3, 'center', 600); }
    for (let i = 0; i < n; i++) text('A', x0 + (i + 0.5) * L / n, y - 18, C.green, 3, 'center', 600);
    text(['1st harmonic (fundamental)', '2nd harmonic', '3rd harmonic', '4th harmonic'][n - 1] + (fixedN ? ': ' + n + (n === 1 ? ' loop' : ' loops') : ''), 50, 70, C.ink, 3.6, 'center', 600);
    if (Ls && fixedN) { const Lv = +Ls; note('L = ' + Ls + ' m: nodes ' + fmt(Lv / n, 2) + ' m apart', 80, C.soft, 3.2); note('λ = 2L ÷ ' + n + ' = ' + fmt(2 * Lv / n, 2) + ' m', 88, C.green, 3.6); return; }
    note('node to node = λ/2', 80, C.soft, 3.2); note('fₙ = n v ÷ 2L', 88, C.green, 3.6);
  });
  const gratingNums = memo((s) => { const N = grab(s, /(\d+) lines per (mm|millimetre)/), lam = grab(s, /(\d+(?:\.\d+)?) ?(nm|nanomet)/); if (N == null || lam == null) return null; const d = 1e-3 / N, l = lam * 1e-9; const out = []; for (let n = 1; n <= 4 && n * l / d <= 1; n++) out.push([n, Math.asin(n * l / d)]); return out; });
  def('grating', /diffraction grating|lines per (mm|millimetre|metre|cm)|(first|second|third|zeroth|higher|nth).order (maximum|maxima|spectrum|spectra|line|lines|beam|image|spot)|in (the )?(first|second|third) order|highest order|orders? of (the )?(spectrum|diffraction)|d ?sin ?θ ?= ?n ?λ|d sin theta equals n lambda|no third order/, (t, s) => {
    rect(30, 14, 3, 72, 'rgba(255,255,255,.12)', C.ink, 0.4); for (let y = 16; y < 86; y += 2) line(30, y, 33, y, C.ink, 0.2);
    line(4, 50, 30, 50, C.yellow, 1); text('laser', 10, 45, C.soft, 2.8);
    const q = ph(cyc(t, 5), 0, 0.5), G = gratingNums(s);
    if (G) {
      const rays = [[0, 0]].concat(...G.map(([n, a]) => [[n, a], [n, -a]]));
      rays.forEach(([n, a]) => { const L = 44 * q, x = 33 + Math.cos(a) * L, y = 50 - Math.sin(a) * L; line(33, 50, x, y, C.yellow, 0.6); if (q > 0.95) { circ(x, y, 1.4, C.yellow); if (a >= 0) text(n ? 'n = ' + n + ': ' + (a * 180 / Math.PI).toFixed(1) + '°' : 'n = 0', x + 2, y - 3, C.ink, 3, 'left'); } });
      alpha(ph(t, 2.6, 3.4), () => { note('highest order: n = ' + G.length + ' (sin θ ≤ 1)', 92, C.soft, 3.2); });
      formula('d sin θ = n λ', 6); return;
    }
    [[0, 'n = 0'], [0.35, 'n = 1'], [-0.35, 'n = 1'], [0.78, 'n = 2'], [-0.78, 'n = 2']].forEach(([a, n], i) => { const L = 56 * q, x = 33 + Math.cos(a) * L, y = 50 - Math.sin(a) * L; line(33, 50, x, y, C.yellow, 0.6); if (q > 0.95) { circ(x, y, 1.4, C.yellow); text(n, x + 2, y + (a >= 0 ? -3 : 3), C.soft, 2.8, 'left'); } });
    alpha(ph(t, 2.6, 3.4), () => formula('d sin θ = n λ', 92));
  });
  def('interfere', /^(?!.*(resistor|acceleration|velocity–time)).*(interference|young.s (double|slits?|experiment|fringes)|double.slit|two slits|fringes?|path difference|coherent|superposition|constructive|destructive|antiphase|phase difference|w ?= ?λ ?d ?\/ ?d|noise.cancell|beats\b)/, (t, s) => {
    if (/beats\b|swell and fade/.test(s)) {   // two notes a little apart: the sum swells and fades
      const f1 = grab(s, /(\d+) ?hz and the other (\d+) ?hz/), f2 = grab(s, /(\d+) ?hz and the other (\d+) ?hz/, 2);
      const sh = t * 3, w1 = (x) => Math.sin(x * 1.0 - sh * 1.0), w2 = (x) => Math.sin(x * 1.1 - sh * 1.1);
      curve((x) => 18 - 5 * w1((x - 6) * 0.9), 6, 94, C.blue, 0.6); curve((x) => 38 - 5 * w2((x - 6) * 0.9), 6, 94, C.orange, 0.6);
      curve((x) => 66 - 5 * (w1((x - 6) * 0.9) + w2((x - 6) * 0.9)), 6, 94, C.green, 0.7);
      text(f1 ? f1 + ' Hz' : 'f₁', 6, 10, C.blue, 3.2, 'left'); text(f2 ? f2 + ' Hz' : 'f₂', 6, 30, C.orange, 3.2, 'left'); text('together: loud, quiet, loud', 6, 52, C.green, 3.2, 'left');
      note(f1 && f2 ? Math.abs(f2 - f1) + ' beats a second (' + f2 + ' − ' + f1 + ')' : 'beats per second = f₁ − f₂', 88, C.ink, 3.4); return;
    }
    if (/phase difference|in phase|antiphase|in step/.test(s) && !/slit|sources?|speaker|violin|microwave|coherent|interference/.test(s)) {   // two points along one wave
      const lamS = grabS(s, /wavelength (\d+(?:\.\d+)?) ?m\b/), dxS = grabS(s, /(\d+(?:\.\d+)?) ?m apart/), lam = lamS && +lamS, dx = dxS && +dxS;
      const both = /in phase/.test(s) && /antiphase/.test(s), half = /antiphase|half a wavelength|half a period/.test(s);
      const fr = lam && dx ? dx / lam : half ? 0.5 : 0.25, LU = 34, x0 = 8, y = 40, sh = t * 4;
      const yw = (x) => y - 12 * Math.sin((x - x0) / LU * TAU - sh);
      curve(yw, x0, 94, C.blue, 0.8);
      const pts = both ? [[0, 'P'], [0.5, 'Q'], [1, 'R']] : [[0, 'P'], [fr, 'Q']];
      pts.forEach(([f, n], i) => { const x = x0 + 8 + f * LU; circ(x, yw(x), 1.8, i === 0 ? C.orange : C.green); text(n, x, y + 20, i === 0 ? C.orange : C.green, 3.4, 'center', 700); line(x, y + 16, x, y - 16, C.faint, 0.3, [1, 1]); });
      if (both) { note('P and Q: half a wavelength apart, antiphase (180°)', 74, C.ink, 3.1); note('P and R: one wavelength apart, in phase', 81, C.soft, 3.1); }
      else if (lam && dx) { note(dxS + ' m ÷ ' + lamS + ' m = ' + fmt(fr, 2) + ' of a wavelength', 74, C.ink, 3.3); note('phase difference = ' + fmt(fr * 360, 3) + '°', 82, C.green, 3.8); }
      else if (half) note('half a wavelength apart: antiphase, 180°', 76, C.ink, 3.3);
      else if (!hasNum(s)) note('a quarter of a wavelength apart: 90°', 76, C.ink, 3.3);
      formula('Δφ = Δx ÷ λ × 360°', 92); return;
    }
    const lamCm = grab(s, /wavelength (\d+(?:\.\d+)?) ?cm/), r1 = grab(s, /(\d+(?:\.\d+)?) ?cm from one and (\d+(?:\.\d+)?) ?cm from the other/), r2 = grab(s, /(\d+(?:\.\d+)?) ?cm from one and (\d+(?:\.\d+)?) ?cm from the other/, 2);
    const fixed = lamCm && r1 != null && r2 != null ? (r2 - r1) / lamCm : null;
    const S1 = [16, 40], S2 = [16, 60], lam = fixed != null ? 6 : 8, ph0 = (t * 10) % lam;
    rect(12, 10, 3, 80, '#222'); rect(12, 38, 3, 4, '#000'); rect(12, 58, 3, 4, '#000');
    k.clip(15, 4, 70, 92, () => { for (let r = ph0; r < 90; r += lam) { arc(S1[0], S1[1], r, -1.4, 1.4, 'rgba(127,180,255,.35)', 0.5); arc(S2[0], S2[1], r, -1.4, 1.4, 'rgba(255,184,107,.35)', 0.5); } });
    line(86, 6, 86, 94, C.ink, 0.6);
    const pd = (y) => Math.hypot(86 - S2[0], y - S2[1]) - Math.hypot(86 - S1[0], y - S1[1]);
    for (let y = 6; y < 94; y += 1) { const I = Math.cos(Math.PI * pd(y) / lam) ** 2; line(87, y, 87 + I * 6, y, `rgba(255,211,107,${0.25 + 0.7 * I})`, 1); }
    let py = 50 + 30 * Math.sin(t * 0.5);
    if (fixed != null) { let best = 50, bd = 1e9; for (let y = 6; y < 50; y += 0.25) { const e = Math.abs(pd(y) / lam - fixed); if (e < bd) { bd = e; best = y; } } py = best; }
    const nl = pd(py) / lam;
    line(S1[0], S1[1], 86, py, C.blue, 0.4); line(S2[0], S2[1], 86, py, C.orange, 0.4); circ(86, py, 1.2, C.ink);
    const near = Math.abs(nl - Math.round(nl)), bright = near < 0.12, dark = Math.abs(near - 0.5) < 0.12;
    if (fixed != null) { text('path difference ' + fmt(r2 - r1, 2) + ' cm = ' + fmt(fixed, 2) + ' λ: ' + (Math.abs(fixed - Math.round(fixed)) < 0.05 ? 'bright' : Math.abs(Math.abs(fixed - Math.round(fixed)) - 0.5) < 0.05 ? 'dark (a minimum)' : 'in between'), 50, 97, C.ink, 3.2); return; }
    const yl = s.match(/(\d+) ?nm[^.]*?slits? (\d+(?:\.\d+)?) ?mm apart[^.]*?(\d+(?:\.\d+)?) ?m away/);
    if (yl) { const w = +yl[1] * 1e-9 * +yl[3] / (+yl[2] * 1e-3) * 1000; text('w = λD ÷ d = ' + fmt(w, 2) + ' mm apart', 50, 97, C.green, 3.4, 'center', 600); return; }
    if (hasNum(s)) { text(bright ? 'paths differ by whole wavelengths: bright' : dark ? 'by an odd half wavelength: dark' : 'path difference decides bright or dark', 50, 97, bright ? C.yellow : dark ? C.soft : C.ink, 3.1); return; }
    text('path difference ' + Math.abs(nl).toFixed(1) + ' λ' + (bright ? ': bright' : dark ? ': dark' : ''), 50, 97, bright ? C.yellow : dark ? C.soft : C.ink, 3.2);
  });
  const SPEC = [[434, C.purple], [486, '#7fd6ff'], [656, '#ff6b6b']];
  def('doppler', /^(?!.*(\braisin|loaf|expanding uniformly|every galaxy sees|hubble|momentum|separate at|each other at)).*(doppler|siren|ambulance|sonic boom|shock wave|supersonic|moving source|source (is )?moving|source moving|pitch (rises|drops|falls)|red.?shift|blue.?shift|shifted to (longer|shorter)|shift of (the )?(spectral )?lines|approaching|receding|towards us at|echoes? shifted|shift of (the )?echoes|for a reflection|double shift|reflector|moving (target|observer))/, (t, s) => {
    if (/reflect|echo|blood|bats|radar|moving target/.test(s)) {   // a moving reflector: shifted on the way in and again on the way out
      rect(4, 40, 8, 16, C.metal, null, 0, 1.5); text('probe', 8, 62, C.soft, 3);
      const bx = 84 - 26 * cyc(t, 6);
      for (let i = 0; i < 8; i++) { const x = 12 + ((t * 12 + i * 9) % 72); if (x < bx - 2) arc(x - 6, 48, 6, -0.6, 0.6, 'rgba(127,180,255,.6)', 0.5); }
      for (let i = 0; i < 10; i++) { const x = bx - ((t * 12 + i * 6.5) % 72); if (x > 12) arc(x + 6, 48, 6, Math.PI - 0.6, Math.PI + 0.6, 'rgba(134,227,182,.7)', 0.5); }
      circ(bx, 48, 3.4, 'rgba(255,107,107,.75)'); arrow(bx, 40, bx - 8, 40, C.red, 0.6, 1.6); text('moving towards the probe', bx, 33, C.red, 3);
      const f0 = grabS(s, /(\d+(?:\.\d+)?) ?mhz/), df = grabS(s, /by about (\d+(?:\.\d+)?) ?khz/);
      text(f0 ? f0 + ' MHz sent' : 'sent', 30, 22, C.blue, 3.2); text(df ? 'echo shifted by ' + df + ' kHz' : 'echo: crests closer together', 50, 74, C.green, 3.2, 'center', 600);
      note('shifted twice: received by a moving target, then re-sent by it', 90, C.ink, 3); return;
    }
    const shock = /sonic boom|shock wave|supersonic|faster than its waves/.test(s), atSound = /at the speed of sound/.test(s);
    if (!shock && !atSound && (/spectral|lines?\b|wavelength|galax|stars?\b|andromeda|\bnm\b|red.?shift|blue.?shift|wobble/.test(s)) && !/siren|ambulance|sound|pitch/.test(s)) {   // spectral lines shifted
      const blue = /blue|approach|towards us|coming towards/.test(s) && !/reced/.test(s);
      const m = s.match(/(\d+(?:\.\d+)?) ?nm[^.]*?arrives at (?:about )?(\d+(?:\.\d+)?) ?nm/), sh = grabS(s, /(\d+(?:\.\d+)?) ?nm towards the blue/);
      const X = (l) => 8 + (l - 400) / 300 * 84, z = m ? (+m[2] - +m[1]) / +m[1] : null, zs = z != null ? z : blue ? -0.035 : 0.06;
      const q = ph(t, 0.6, 2);
      [[22, 'in the laboratory', 0], [52, blue ? 'from the star: shifted to the blue' : 'from the galaxy: shifted to the red', zs * q]].forEach(([y, l, zz]) => { rect(8, y, 84, 10, '#0b0b0e', C.faint, 0.4); SPEC.forEach(([lam, col]) => { const x = X(lam * (1 + zz)); if (x < 92) line(x, y, x, y + 10, col, 1); }); text(l, 8, y - 3.4, C.soft, 3, 'left'); });
      alpha(q, () => SPEC.forEach(([lam]) => { const x2 = X(lam * (1 + zs)); if (x2 < 92) arrow(X(lam), 33, x2, 51, C.faint, 0.3, 1.2); }));
      text('violet', 8, 70, C.soft, 3, 'left'); text('red', 92, 70, C.soft, 3, 'right');
      if (m) { text(m[1] + ' nm → ' + m[2] + ' nm', 50, 80, C.ink, 3.6, 'center', 600); text(z < 0.03 ? 'z = Δλ ÷ λ = ' + fmt(z, 2) : 'every wavelength × ' + fmt(1 + z, 4), 50, 88, C.green, 3.6, 'center', 600); return; }
      if (sh) { text('shifted ' + sh + ' nm towards the blue', 50, 82, C.ink, 3.5, 'center', 600); return; }
      formula('Δλ ÷ λ ≈ v ÷ c', 86); return;
    }
    const v = shock ? 1.5 : atSound ? 1 : 0.55, Pd = 0.5, sx = 12 + ((t * 10 * v) % 64);
    for (let i = 0; i < 7; i++) { const age = (t % Pd) + i * Pd, ex = sx - age * 10 * v; if (ex < 8) continue; const r = age * 10; circ(ex, 48, r, null, `rgba(127,180,255,${0.7 - i * 0.08})`, 0.5); }
    car(sx);
    if (shock || atSound) { text(shock ? 'faster than its own waves:' : 'at the speed of sound:', 50, 12, C.green, 3.2); text(shock ? 'the crests pile into a cone, a shock wave' : 'every crest piles up at the front', 50, 18, C.green, 3.2); note('heard on the ground as a sonic boom', 94, C.ink, 3.2); return; }
    const fs = grab(s, /(\d+) ?hz siren/), vs = grab(s, /siren drives at (\d+(?:\.\d+)?) ?m\/s|at (\d+(?:\.\d+)?) ?m\/s/);
    if (fs != null && vs != null) { const c = 343; text('ahead: ' + Math.round(fs * c / (c - vs)) + ' Hz, higher', 72, 14, C.green, 3); text('behind: ' + Math.round(fs * c / (c + vs)) + ' Hz, lower', 28, 84, C.orange, 3); note(fs + ' Hz siren at ' + vs + ' m/s, sound at 343 m/s', 94, C.ink, 3.2); }
    else { text('ahead: waves bunched, higher pitch', 72, 14, C.green, 3); text('behind: spread out, lower pitch', 28, 84, C.orange, 3); note('f = fₛ v ÷ (v ∓ vₛ)', 94, C.ink, 3.4); }
    function car(x) { if (shock || atSound) { poly([[x + 5, 48], [x - 5, 45], [x - 5, 51]], C.metal); return; } rect(x - 5, 45, 10, 5, C.red, null, 0, 1.2); circ(x - 3, 51, 1.2, '#111', C.ink, 0.3); circ(x + 3, 51, 1.2, '#111', C.ink, 0.3); circ(x, 44, 1, (Math.floor(t * 4) % 2) ? C.blue : C.red); }
  });

  /* ================= electricity ================= */
  def('drift', /^(?!.*(photocurrent|fields of e|hall|\bvh\b)).*(drift (speed|velocity)|charge carriers?|(free )?(electrons|carriers) per (unit volume|cubic metre)|carrier density|number density|i ?= ?n ?a ?v ?q|anvq|navq)/, (t) => {
    rect(6, 32, 88, 30, 'rgba(255,255,255,.03)', C.metal, 0.7, 6);
    const R = k.seeded(4); for (let i = 0; i < 60; i++) { const x0 = R() * 88, y = 35 + R() * 24, x = 6 + ((x0 + t * 3) % 88); circ(x + Math.sin(t * 9 + i) * 0.7, y + Math.cos(t * 7 + i) * 0.7, 0.8, C.blue); }
    const s = 30 + ((t * 3) % 30); rect(s, 32, 12, 30, 'rgba(255,211,107,.12)', C.yellow, 0.4); text('v t', s + 6, 68, C.yellow, 3); text('area A', 98, 47, C.soft, 2.8, 'right');
    arrow(36, 24, 60, 24, C.blue, 0.6, 1.8); text('electrons drift slowly: mm per second', 50, 18, C.blue, 3);
    formula('I = n A v q', 82);
  });
  def('resistivity', /resistivity|cross.sectional area|r ?= ?ρ ?l ?\/ ?a|r equals rho l over a|longer wire|thicker wire/, (t) => {
    [[16, 30, 1, 'L, A', 'R'], [40, 60, 1, '2L, A', '2R'], [64, 30, 2, 'L, 2A', 'R ÷ 2']].forEach(([y, len, w, lbl, r], i) => alpha(ph(t, i * 0.9, 0.6 + i * 0.9), () => { rect(10, y - w, len, w * 2, C.orange, null, 0, 1); circ(10, y, 1.2, C.ink); circ(10 + len, y, 1.2, C.ink); text(lbl, 10, y - 6, C.soft, 3, 'left'); text(r, 92, y, C.green, 4, 'right', 600); }));
    alpha(ph(t, 3, 3.8), () => formula('R = ρ L ÷ A', 88));
  });
  const resistor = (x, y, w, lbl, vert) => { if (vert) { rect(x - 2, y - w / 2, 4, w, '#0d0d0f', C.ink, 0.5); if (lbl) text(lbl, x + 4, y, C.soft, 3, 'left'); } else { rect(x - w / 2, y - 2, w, 4, '#0d0d0f', C.ink, 0.5); if (lbl) text(lbl, x, y - 5, C.soft, 3); } };
  def('kirchhoff', /kirchhoff|junction rule|loop rule|sum of (the )?(currents|e\.?m\.?f)|currents? (into|entering) a junction|conservation of charge/, (t, s) => {
    if (/second law|loop|no junction|same current/.test(s) && !/first law at the junction|junction law is/.test(s)) {   // round a loop
      const series3 = /v ?= ?v1 ?\+ ?v2 ?\+ ?v3|v1 \+ v2 \+ v3/.test(s);
      line(14, 20, 86, 20, C.ink, 0.6); line(86, 20, 86, 76, C.ink, 0.6); line(86, 76, 14, 76, C.ink, 0.6); line(14, 76, 14, 20, C.ink, 0.6);
      rect(10, 42, 8, 12, '#000'); k.at(14, 48, Math.PI / 2, () => k.cell(0, 0, 10)); text('e.m.f.', 9, 48, C.green, 3, 'right');
      const labs = series3 ? ['V1', 'V2', 'V3'] : ['V1', 'V2'];
      labs.forEach((l, i) => { const x = 30 + i * (52 / (labs.length - 1 || 1)); resistor(x, 20, 10, l); });
      const q = cyc(t, 4); for (let i = 0; i < 10; i++) { const u = (q + i / 10) % 1, per = 2 * (72 + 56), d = u * per; let x, y; if (d < 72) { x = 14 + d; y = 20; } else if (d < 128) { x = 86; y = 20 + d - 72; } else if (d < 200) { x = 86 - (d - 128); y = 76; } else { x = 14; y = 76 - (d - 200); } circ(x, y, 0.9, C.yellow); }
      if (/same current|no junction|series/.test(s)) text('the same current I all the way round', 50, 86, C.yellow, 3.2);
      note(series3 ? 'V = V1 + V2 + V3' : 'round any loop: sum of e.m.f.s = sum of p.d.s', 94, C.ink, 3.2); text('(energy is conserved)', 50, 32, C.soft, 3); return;
    }
    const n = (x0, y0, x1, y1, off) => { for (let i = 0; i < 4; i++) { const f = ((t * 0.5 + i / 4 + off) % 1); circ(lerp(x0, x1, f), lerp(y0, y1, f), 0.9, C.yellow); } };
    const three = /i3|i₃/.test(s);
    const outs = three ? [[88, 18], [90, 50], [88, 82]] : [[88, 24], [88, 76]];
    line(10, 50, 50, 50, C.ink, 0.7); outs.forEach(([x, y], i) => { line(50, 50, x, y, C.ink, 0.7); n(50, 50, x, y, 0.1 + i * 0.2); }); circ(50, 50, 1.6, C.ink); n(10, 50, 50, 50, 0);
    const m = s.match(/(\d+(?:\.\d+)?) ?a flows into a junction and (\d+(?:\.\d+)?) ?a leaves/);
    let lin2;
    if (m) { const dp = Math.max(dps(m[1]), dps(m[2])); lin2 = [m[1] + ' A in', m[2] + ' A', (+m[1] - +m[2]).toFixed(dp) + ' A']; }
    else if (three || hasNum(s)) lin2 = three ? ['I in', 'I₁', 'I₂', 'I₃'] : ['I in', 'I₁', 'I₂'];
    else lin2 = ['3.0 A in', '1.0 A', '2.0 A'];
    text(lin2[0], 26, 44, C.blue, 3.4, 'center', 600); outs.forEach(([x, y], i) => text(lin2[i + 1], 74, y + (y < 50 ? 2 : -2) + (three && i === 1 ? -5 : 0), C.blue, 3.4, 'center', 600));
    alpha(ph(t, 1.2, 2), () => { note(m || !hasNum(s) ? 'current in = current out (charge is conserved)' : three ? 'I = I₁ + I₂ + I₃' : 'I = I₁ + I₂: charge is conserved', 92, C.ink, 3.1); });
  });
  const internalNums = memo((s) => {
    const E = grabS(s, /e\.?m\.?f\.? (?:of )?(\d+(?:\.\d+)?) ?v/) || grabS(s, /(\d+(?:\.\d+)?) ?v source/) || grabS(s, /from (\d+(?:\.\d+)?) ?v with no current/);
    if (!E) return null;
    const r = grab(s, /internal resistance of (\d+(?:\.\d+)?)/) ?? grab(s, /(\d+(?:\.\d+)?) ?ω internal resistance/), I = grab(s, /draws (\d+(?:\.\d+)?) ?a|at (\d+(?:\.\d+)?) ?a\b/) ?? grab(s, /at (\d+(?:\.\d+)?) ?a\b/), R = grab(s, /(\d+(?:\.\d+)?) ?ω load/), V2 = grabS(s, /to (\d+(?:\.\d+)?) ?v at/);
    const e = +E, dp = Math.max(1, dps(E));
    if (V2 && I) { const rr = (e - +V2) / I; return { E, e, I, V: +V2, Vs: V2, r: rr, rs: fmt(rr, 2), dp }; }
    if (r != null && I != null) return { E, e, I, V: e - I * r, r, rs: String(r), dp };
    if (r != null && R != null) { const ii = e / (R + r); return { E, e, I: ii, V: ii * R, r, rs: String(r), dp }; }
    return null;
  });
  def('internal', /internal resistance|terminal (p\.?d\.?|voltage|potential)|lost volts|e ?= ?i ?\( ?r ?\+ ?r ?\)|e ?= ?v ?\+ ?ir/, (t, s) => {
    const N = internalNums(s), Imax = N ? N.e / N.r : 1;
    const I = N ? cl(N.I / Imax, 0, 0.95) : 0.5 - 0.5 * Math.cos(t * 0.8), r = 0.4, V = N ? N.V / N.e : 1 - I * r;
    rect(6, 18, 34, 22, 'rgba(255,255,255,.03)', C.soft, 0.4, 2, [1, 1]); k.cell(16, 29, 8); rect(25, 27, 8, 4, '#0d0d0f', C.ink, 0.5); text('r', 29, 24, C.soft, 2.8); text('the cell', 23, 14, C.soft, 2.8);
    line(6, 29, 6, 50, C.ink, 0.5); line(40, 29, 44, 29, C.ink, 0.5); line(44, 29, 44, 50, C.ink, 0.5); line(6, 50, 44, 50, C.ink, 0.5); text('R', 25, 47, C.soft, 2.8); rect(20, 48, 10, 4, '#0d0d0f', C.ink, 0.5);
    const x0 = 56, y0 = 56, w = 38, h = 40; axes(x0, y0, w, h, 'I', 'V');
    if (N) { line(x0, y0 - h * 0.9, x0 + w * 0.95, y0, C.orange, 0.8); const px = x0 + I * w * 0.95; circ(px, y0 - h * 0.9 * V, 1.4, C.orange); line(px, y0, px, y0 - h * 0.9 * V, C.faint, 0.3, [1, 1]); }
    else { line(x0, y0 - h * 0.9, x0 + w * 0.95, y0 - h * 0.9 * (1 - 0.95 * r), C.orange, 0.8); circ(x0 + I * w * 0.95, y0 - h * 0.9 * V, 1.4, C.orange); }
    text('E', x0 - 2, y0 - h * 0.9, C.orange, 3, 'right'); text('gradient −r', x0 + 26, y0 - 26, C.soft, 2.8);
    if (N) { text('terminal p.d. ' + N.V.toFixed(N.dp) + ' V of ' + N.E + ' V', 50, 68, C.ink, 3.4, 'center', 600); text('lost inside: I r = ' + (N.e - N.V).toFixed(N.dp) + ' V' + (N.Vs ? ', so r = ' + N.rs + ' Ω' : ''), 50, 75, C.soft, 3.1); }
    else if (hasNum(s)) text('terminal p.d. = E − I r', 50, 72, C.ink, 3.4, 'center', 600);
    else text('terminal p.d. ' + (V * 6).toFixed(1) + ' V of 6.0 V', 50, 72, C.ink, 3.4, 'center', 600);
    note('more current: more volts lost inside the cell', 83, C.soft, 3); formula('E = V + I r', 93);
  });
  def('efield', /^(?!.*(capacit|epsilon r a over d|ε_?r ?ε₀ ?a|ε₀ ?ε_?r|c equals 4 pi|c ?= ?4 ?π)).*(electric field|coulomb.s law|\bε₀|epsilon 0|parallel plates|point charge|equipotential|electric potential|e ?= ?v ?\/ ?d|between (the )?plates|1 ?\/ ?\(?4 ?π|(towards|to) the (positive|negative) plate|charged particle there)/, (t, s) => {
    if (/point charge|coulomb|radial|4 ?π|4 pi|r ?squared|r²|1\/r/.test(s) && !/plates/.test(s)) {
      circ(30, 50, 5, 'rgba(255,143,138,.4)', C.red, 0.6); text('+', 30, 50, C.red, 5, 'center', 700);
      for (let i = 0; i < 12; i++) { const a = i * TAU / 12; arrow(30 + Math.cos(a) * 7, 50 + Math.sin(a) * 7, 30 + Math.cos(a) * 22, 50 + Math.sin(a) * 22, 'rgba(255,143,138,.5)', 0.4, 1.4); }
      const a1 = grab(s, /from (\d+(?:\.\d+)?) ?cm to (\d+(?:\.\d+)?) ?cm/), a2 = grab(s, /from (\d+(?:\.\d+)?) ?cm to (\d+(?:\.\d+)?) ?cm/, 2);
      const k2 = a1 && a2 ? a2 / a1 : 2, far = Math.floor(t / 2.4) % 2 === 1, r0 = 16, r = far ? Math.min(62, r0 * k2) : r0;
      circ(30 + r, 50, 2, C.red); text('+', 30 + r, 50, '#000', 2.6, 'center', 700); arrow(32 + r, 50, 32 + r + (far ? 26 / (k2 * k2) : 26), 50, C.green, 0.8, 1.8);
      line(30, 60, 30 + r, 60, C.soft, 0.3); text(a1 && a2 ? (far ? a2 : a1) + ' cm' : far ? (k2 === 2 ? '2r' : k2 + 'r') : 'r', 30 + r / 2, 64, C.soft, 3.2);
      text(far ? 'F ÷ ' + fmt(k2 * k2, 2) : 'F', 34 + r + (far ? 26 / (k2 * k2) : 26), 45, C.green, 3.4, 'left', 600);
      note(a1 && a2 ? fmt(k2, 2) + ' times as far: 1/' + fmt(k2 * k2, 2) + ' of the field' : 'twice as far: a quarter of the force', 84, C.ink, 3.2); formula('F = Qq ÷ 4πε₀r²', 94, 0.95); return;
    }
    rect(16, 18, 68, 3, C.red); rect(16, 72, 68, 3, C.blue); for (let x = 20; x <= 80; x += 6) text('+', x, 14, C.red, 3.4, 'center', 700); for (let x = 20; x <= 80; x += 6) text('−', x, 80, C.blue, 3.4, 'center', 700);
    for (let x = 22; x <= 78; x += 8) arrow(x, 23, x, 69, 'rgba(255,255,255,.25)', 0.35, 1.4);
    const q = cyc(t, 3.4), x = 6 + q * 90, y = 30 + 0.006 * Math.max(0, x - 16) ** 2;
    if (y < 70) { circ(x, y, 1.6, C.orange); text('+', x, y, '#000', 2.4, 'center', 700); }
    path((c) => { c.moveTo(6, 30); for (let xx = 6; xx <= x; xx += 1) { const yy = 30 + 0.006 * Math.max(0, xx - 16) ** 2; if (yy < 70) c.lineTo(xx, yy); } }, 'rgba(255,184,107,.4)', 0.4, [1, 1]);
    note('uniform field: E = V ÷ d; the path bends like a thrown ball', 90, C.ink, 3);
  });
  const capVal = (str) => { const m = str.match(/^(\d+(?:\.\d+)?)/); return m ? m[1] : null; };
  def('capacitor', /^(?!.*(amplitude|oscillation|oscillates|oscillating|temperature|\btea\b|cools?\b|swing|ripple|rectif|diodes|between pulses)).*(capacitors?|capacitance|farads?\b|microfarad|picofarad|time constant|\brc\b|τ ?= ?rc|discharging|discharge (curve|graph|time)|q ?= ?cv|c ?= ?q ?\/ ?v|c equals q over v|e ?= ?½ ?qv|epsilon r a over d|ε_?r ?ε₀|c equals 4 pi|c ?= ?4 ?π|two (metal )?plates)/, (t, s) => {
    const plate = (x, y, h, col) => line(x, y - h / 2, x, y + h / 2, col || C.ink, 1);
    const capSym = (x, y, lbl) => { plate(x - 1.4, y, 8); plate(x + 1.4, y, 8); if (lbl) text(lbl, x, y - 7, C.blue, 3.2, 'center', 600); };
    if (/sphere|the whole earth|4 ?π ?ε|4 pi epsilon/.test(s) && !/series|parallel/.test(s)) {
      circ(44, 48, 22, 'rgba(185,194,207,.15)', C.metal, 0.8); for (let i = 0; i < 14; i++) { const a = i * TAU / 14; text('+', 44 + Math.cos(a) * 25, 48 + Math.sin(a) * 25, C.red, 3, 'center', 700); }
      arrow(44, 48, 44 + 22 * ph(t, 0.5, 1.4), 48, C.ink, 0.6, 1.6); text('r', 55, 44, C.ink, 3.4);
      text('V = Q ÷ 4πε₀r', 82, 30, C.soft, 3.2); text('so', 82, 40, C.soft, 3); text('C = 4πε₀ r', 82, 50, C.green, 4, 'center', 600);
      note('a bigger sphere holds more charge per volt', 88, C.ink, 3.2); return;
    }
    if (/plates?\b|dielectric|permittivity|epsilon r|ε_?r|separation/.test(s) && !/series|in parallel/.test(s)) {   // the parallel plates themselves
      const d = 14 + 3 * Math.sin(t * 0.8), x1 = 40 - d / 2, x2 = 40 + d / 2;
      poly([[x1 - 6, 24], [x1 + 6, 16], [x1 + 6, 66], [x1 - 6, 74]], 'rgba(255,143,138,.25)', C.red, 0.6); poly([[x2 - 6, 24], [x2 + 6, 16], [x2 + 6, 66], [x2 - 6, 74]], 'rgba(127,180,255,.25)', C.blue, 0.6);
      for (let i = 0; i < 5; i++) { text('+', x1, 26 + i * 10, C.red, 3, 'center', 700); text('−', x2, 26 + i * 10, C.blue, 3.4, 'center', 700); }
      if (/dielectric|ε_?r|epsilon r|permittivity/.test(s)) rect(x1 + 1.5, 22, d - 3, 48, 'rgba(255,211,107,.12)');
      line(x1, 80, x2, 80, C.ink, 0.4); line(x1, 78, x1, 82, C.ink, 0.4); line(x2, 78, x2, 82, C.ink, 0.4); text('d', 40, 86, C.ink, 3.4, 'center', 600); text('area A', x1 - 8, 12, C.soft, 3.2, 'left');
      text('bigger area A:', 80, 30, C.ink, 3.2); text('more C', 80, 37, C.green, 3.2); text('smaller gap d:', 80, 50, C.ink, 3.2); text('more C', 80, 57, C.green, 3.2);
      formula('C = ε₀ ε_r A ÷ d', 94); return;
    }
    if (/series|in parallel|parallel with|parallel across|parallel,/.test(s) && !/load/.test(s)) {   // combining capacitors
      const caps = [...s.matchAll(/(\d+(?:\.\d+)?) ?(?:μf|microfarads?|micro f)\b/g)].map((m) => m[1]).filter((v, i, a) => a.indexOf(v) === i).slice(0, 2);
      const par = /parallel/.test(s), ser = /series/.test(s), both = par && ser;
      const V = grab(s, /(\d+(?:\.\d+)?) ?(?:v|volts?)\b(?: supply)?/);
      const two = caps.length === 2, c1 = two ? +caps[0] : 0, c2 = two ? +caps[1] : 0, dp = two ? Math.max(dps(caps[0]), dps(caps[1])) : 0;
      const show = (x) => (dp ? x.toFixed(dp) : fmt(x, 2));
      const drawPar = (cx, y) => { line(cx - 16, y, cx - 10, y, C.ink, 0.5); line(cx + 10, y, cx + 16, y, C.ink, 0.5); line(cx - 10, y - 8, cx - 10, y + 8, C.ink, 0.5); line(cx + 10, y - 8, cx + 10, y + 8, C.ink, 0.5); [-8, 8].forEach((dy, i) => { line(cx - 10, y + dy, cx - 1.4, y + dy, C.ink, 0.5); line(cx + 1.4, y + dy, cx + 10, y + dy, C.ink, 0.5); capSym(cx, y + dy, two ? caps[i] + ' μF' : i ? 'C₂' : 'C₁'); }); };
      const drawSer = (cx, y) => { line(cx - 18, y, cx - 9.4, y, C.ink, 0.5); line(cx - 6.6, y, cx + 6.6, y, C.ink, 0.5); line(cx + 9.4, y, cx + 18, y, C.ink, 0.5); capSym(cx - 8, y, two ? caps[0] + ' μF' : 'C₁'); capSym(cx + 8, y, two ? caps[1] + ' μF' : 'C₂'); };
      if (par || both) { drawPar(both ? 26 : 50, 32); text('parallel', both ? 26 : 50, 14, C.soft, 3); text(two ? 'C = ' + show(c1 + c2) + ' μF' : 'C = C₁ + C₂', both ? 26 : 50, 52, C.green, 3.6, 'center', 600); }
      if (ser || both) { drawSer(both ? 74 : 50, 32); text('series', both ? 74 : 50, 14, C.soft, 3); text(two ? 'C = ' + show(c1 * c2 / (c1 + c2)) + ' μF' : '1/C = 1/C₁ + 1/C₂', both ? 74 : 50, 52, C.green, 3.6, 'center', 600); }
      if (two && V != null && !both) {
        if (par) { text(fmt(c1 * V, 2) + ' μC and ' + fmt(c2 * V, 2) + ' μC: ' + fmt((c1 + c2) * V, 2) + ' μC in all', 50, 66, C.ink, 3.3); note('the same p.d. across each', 76, C.soft, 3.1); }
        else { const Q = c1 * c2 / (c1 + c2) * V * 1e-6; text('the same charge ' + sci(Q, 2) + ' C on each', 50, 66, C.ink, 3.3); text(fmt(Q / (c1 * 1e-6), 2) + ' V across ' + caps[0] + ' μF, ' + fmt(Q / (c2 * 1e-6), 2) + ' V across ' + caps[1] + ' μF', 50, 74, C.soft, 3.1); }
      } else note(par && !ser ? 'parallel: capacitances add' : ser && !par ? 'series: the same charge on each; reciprocals add' : 'the opposite of resistors', 72, C.ink, 3.2);
      note(ser ? 'the smaller capacitor takes the larger p.d.' : 'more plate area', 88, C.soft, 3); return;
    }
    if (/energy|stores?\b|stored|a half|½|joules?\b|\bmj\b|\bkj\b|supplies/.test(s)) {   // the area under Q against V
      const x0 = 12, y0 = 76, w = 50, h = 58; axes(x0, y0, w + 6, h + 4, 'V', 'Q');
      const Cv = grab(s, /(\d+(?:\.\d+)?) ?(?:μf|microfarads?)/), Cf = grab(s, /(\d+(?:\.\d+)?) ?f supercap|(\d+(?:\.\d+)?) ?f\b(?= supercapacitor| capacitor)/), Vv = grab(s, /(?:to|at) (\d+(?:\.\d+)?) ?v\b/);
      const C0 = Cv != null ? Cv * 1e-6 : Cf, has = C0 != null && Vv != null && !/joined|identical|ten steps/.test(s);
      const two = !has && !hasNum(s), q = ph(t, 0.5, 1.8);
      if (two) { poly([[x0, y0], [x0 + w, y0 - h], [x0 + w, y0]], 'rgba(255,211,107,.18)', C.yellow, 0.4); alpha(q, () => poly([[x0, y0], [x0 + w / 2, y0 - h / 2], [x0 + w / 2, y0]], 'rgba(134,227,182,.3)', C.green, 0.4)); text('V', x0 + w / 2, y0 + 4, C.green, 3.2); text('2V', x0 + w, y0 + 4, C.yellow, 3.2); note('twice the voltage: four times the area, four times the energy', 90, C.ink, 3); }
      else poly([[x0, y0], [x0 + w * q, y0 - h * q], [x0 + w * q, y0]], 'rgba(255,211,107,.22)', C.yellow, 0.4);
      line(x0, y0, x0 + w, y0 - h, C.blue, 0.9);
      text('energy stored', x0 + w * 0.62, y0 - 10, C.yellow, 3.2, 'center', 600); text('= area = ½ Q V', x0 + w * 0.62, y0 - 4, C.yellow, 3.2);
      if (has) {
        const Q = C0 * Vv, E = 0.5 * C0 * Vv * Vv, Es = E >= 1000 ? fmt(E / 1000, 2) + ' kJ' : E < 0.01 ? fmt(E * 1000, 2) + ' mJ' : fmt(E, 2) + ' J';
        alpha(ph(t, 1.8, 2.6), () => { text('Q = C V = ' + (Q < 0.01 ? sci(Q, 2) : fmt(Q, 2)) + ' C', 79, 24, C.ink, 3.2); text('E = ½ C V² ≈ ' + Es, 79, 34, C.green, 3.3, 'center', 600); if (/battery/.test(s)) { text('battery gives Q V = ' + fmt(Q * Vv, 3) + ' J', 79, 46, C.soft, 3); text('half of it is lost as heat', 79, 53, C.soft, 3); } });
      }
      formula('E = ½ Q V = ½ C V²', 92); if (two) return;
      return;
    }
    const dis = /discharg|falls? to|leak|decay|halves?|halve|37 ?%|left|refreshed/.test(s), chg = /charging|charges? (up|to|from)|rises towards|63 ?%|charge an empty/.test(s) && !dis;
    const p = cyc(t, 10), charging = chg ? true : dis ? false : p < 0.5, u = chg || dis ? Math.min(1, t / 6) : charging ? p * 2 : (p - 0.5) * 2, V = charging ? 1 - Math.exp(-u * 5) : Math.exp(-u * 5);
    line(10, 20, 10, 44, C.ink, 0.5); line(10, 20, 44, 20, C.ink, 0.5); line(10, 44, 44, 44, C.ink, 0.5); rect(22, 18, 10, 4, '#0d0d0f', C.ink, 0.5); text('R', 27, 14, C.soft, 2.8);
    line(44, 20, 44, 29, C.ink, 0.5); line(44, 35, 44, 44, C.ink, 0.5); line(38, 29, 50, 29, C.ink, 0.9); line(38, 35, 50, 35, C.ink, 0.9);
    const n = Math.round(V * 5); for (let i = 0; i < n; i++) { text('+', 39 + i * 2.6, 26.5, C.red, 2.4, 'center', 700); text('−', 39 + i * 2.6, 37.8, C.blue, 2.6, 'center', 700); }
    if (charging) { k.cell(10, 32, 8); } else line(10, 28, 10, 36, C.ink, 0.5);
    text(charging ? 'charging' : 'discharging', 27, 52, charging ? C.green : C.orange, 3.4, 'center', 600);
    const x0 = 56, y0 = 50, w = 38, h = 36; axes(x0, y0, w, h, 'time', 'V');
    path((c) => { for (let i = 0; i <= 50; i++) { const uu = u * i / 50, vv = charging ? 1 - Math.exp(-uu * 5) : Math.exp(-uu * 5); const px = x0 + uu * w, py = y0 - vv * h * 0.9; i ? c.lineTo(px, py) : c.moveTo(px, py); } }, charging ? C.green : C.orange, 0.8);
    const Cv = grab(s, /(\d+(?:\.\d+)?) ?(?:μf|microfarads?)/), Rk = grab(s, /(\d+(?:\.\d+)?) ?kω/), Ro = grab(s, /(\d+(?:\.\d+)?) ?ω\b/);
    const RC = Cv != null && (Rk != null || Ro != null) ? Cv * 1e-6 * (Rk != null ? Rk * 1e3 : Ro) : null;
    line(x0 + w / 5, y0, x0 + w / 5, y0 - h, C.faint, 0.3, [1, 1]); text(RC != null ? 'RC = ' + fmt(RC, 2) + ' s' : 'RC', x0 + w / 5, y0 + 4, C.soft, 2.8);
    text(charging ? 'after RC: 63% full' : 'after RC: 37% left', 75, 60, C.soft, 3);
    formula(charging ? 'V = V₀ (1 − e^(−t/RC))' : 'V = V₀ e^(−t/RC)', 80); note(charging ? 'each RC, the gap to full falls by the same fraction' : 'each RC, it falls by the same fraction', 93, C.soft, 3);
  });
  def('bqv', /^(?!.*(free electrons, drifting|copper has so many)).*(bqv|b ?q ?v|bev|qvb|moving charges?(?! are free)|charged particles? (in|moving|enters?|travel)|circular path|hall (effect|voltage|probe)|\bvh\b|v_h|velocity selector|crossed electric and magnetic|mass spectrometer|cyclotron|fleming.{0,30}charge|ions? of the same)/, (t, s) => {
    if (/hall|\bvh\b|v_h/.test(s)) {
      rect(18, 30, 64, 30, 'rgba(255,255,255,.04)', C.metal, 0.6); fieldDots(18, 30, 64, 30, 8); text('B out of the page', 50, 70, C.blue, 3);
      const n = Math.min(10, Math.floor(t * 2)); for (let i = 0; i < n; i++) text('−', 24 + i * 6, 57.5, C.blue, 3.4, 'center', 700); for (let i = 0; i < n; i++) text('+', 24 + i * 6, 33, C.red, 3, 'center', 700);
      const R = k.seeded(2); for (let i = 0; i < 6; i++) { const x = 82 - ((R() * 64 + t * 12) % 64), y = 36 + Math.min(18, ((82 - x) / 64) * 22); circ(x, y, 0.9, C.blue); }   // electrons move against I and are pushed down
      arrow(8, 45, 18, 45, C.orange, 0.7, 1.8); text('I', 8, 40, C.orange, 3); k.meter(50, 18, 'V', null, C.green); line(50, 22.6, 50, 30, C.ink, 0.4);
      note('carriers pushed to one side: the Hall voltage', 82, C.ink, 3.1); note('V_H = B I ÷ n t q', 89, C.soft, 3); return;
    }
    if (/velocity selector|crossed|undeflected|v ?= ?e ?\/ ?b|e over b/.test(s)) {   // E and B forces cancel at one speed
      rect(14, 18, 78, 3, C.blue); rect(14, 72, 78, 3, C.red); text('−', 10, 19.5, C.blue, 3.6, 'center', 700); text('+', 10, 73.5, C.red, 3.6, 'center', 700);
      fieldDots(14, 22, 78, 50, 9); text('B out of the page', 92, 80, C.blue, 3, 'right');
      path((c) => { c.moveTo(4, 46); c.lineTo(30, 46); c.quadraticCurveTo(60, 46, 90, 28); }, 'rgba(255,255,255,.25)', 0.4, [1, 1]); text('slower', 90, 24, C.soft, 3, 'right');
      path((c) => { c.moveTo(4, 46); c.lineTo(30, 46); c.quadraticCurveTo(60, 46, 90, 64); }, 'rgba(255,255,255,.25)', 0.4, [1, 1]); text('faster', 90, 68, C.soft, 3, 'right');
      const x = 4 + 86 * cyc(t, 3.4); line(4, 46, 94, 46, 'rgba(255,184,107,.4)', 0.4); circ(x, 46, 1.8, C.orange); text('+', x, 46, '#000', 2.4, 'center', 700);
      arrow(x, 44, x, 34, C.green, 0.8, 1.8); arrow(x, 48, x, 58, C.purple, 0.8, 1.8); text('E Q', x + 2, 36, C.green, 3.2, 'left', 600); text('B Q v', x + 2, 57, C.purple, 3.2, 'left', 600);
      const E = sciAt(s, 'e ?= ?', ' ?v\\/m'), B = grab(s, /b ?= ?(\d+(?:\.\d+)?) ?t\b/);
      if (E != null && B != null) note('v = E ÷ B = ' + sci(E / B, 2) + ' m/s goes straight', 90, C.ink, 3.3); else note('only v = E ÷ B goes straight through', 90, C.ink, 3.3);
      return;
    }
    if (/mass spectrometer|isotopes|carbon-1|ions of the same/.test(s)) {   // radius in proportion to mass
      rect(10, 8, 84, 62, 'rgba(127,180,255,.05)', C.faint, 0.3); fieldDots(10, 8, 84, 62, 9); line(20, 70, 94, 70, C.ink, 1); text('detector', 92, 76, C.soft, 3, 'right');
      const carbon = /carbon-12/.test(s), ms = carbon ? [[12, C.blue, 'carbon-12'], [14, C.orange, 'carbon-14']] : [[1, C.blue, 'lighter'], [1.25, C.orange, 'heavier']];
      const q = cyc(t, 5);
      ms.forEach(([m, col, lab], i) => { const r = 24 * m / ms[0][0], cx = 22 + r, a = Math.min(Math.PI, q * 1.3 * Math.PI);
        path((c) => { c.moveTo(22, 90); c.lineTo(22, 70); for (let b = 0; b <= a; b += 0.05) c.lineTo(cx - Math.cos(b) * r, 70 - Math.sin(b) * r); }, col, 0.6);
        if (a >= Math.PI) { circ(cx + r, 70, 1.4, col); text(lab, cx + r, 84 + i * 6, col, 3.2); } });
      note('r = m v ÷ B Q: heavier ions, wider circles', 6, C.ink, 3.2); return;
    }
    rect(30, 10, 64, 80, 'rgba(127,180,255,.05)', C.faint, 0.3); fieldDots(30, 10, 64, 80, 8); text('B out of the page', 62, 96, C.blue, 3);
    const p = cyc(t, 5), r = 22, cx = 30, cy = 50 + r;   // a positive charge moving right, B out of the page: pushed down
    let x, y, a;
    if (p < 0.2) { x = 6 + p / 0.2 * 24; y = 50; a = 0; } else { a = Math.min(Math.PI, (p - 0.2) / 0.6 * Math.PI); x = cx + Math.sin(a) * r; y = cy - Math.cos(a) * r; }
    path((c) => { c.moveTo(6, 50); c.lineTo(30, 50); if (p >= 0.2) for (let b = 0; b <= a; b += 0.05) c.lineTo(cx + Math.sin(b) * r, cy - Math.cos(b) * r); }, 'rgba(255,184,107,.45)', 0.5, [1, 1]);
    circ(x, y, 1.8, C.orange); text('+', x, y, '#000', 2.4, 'center', 700);
    if (p >= 0.2 && a < Math.PI) { arrow(x, y, x + (cx - x) * 0.5, y + (cy - y) * 0.5, C.green, 0.8, 1.8); arrow(x, y, x + Math.cos(a) * 10, y + Math.sin(a) * 10, C.blue, 0.7, 1.8); }
    formula('F = B Q v   so   r = m v ÷ B Q', 6);
  });
  def('flux', /magnetic flux(?! density)|flux linkage|\bweber|φ ?= ?ba|bacos|ba ?cos|nφ|faraday.?s law|lenz.?s law|ε ?= ?blv|emf ?= ?blv|epsilon equals blv|rate of change of flux|north pole goes in|magnet (in|into|out of) (the|a) coil|speed of the magnet|deflection doubles|wingspan|wingtips|rod of length/, (t, s) => {
    if (/spinning/.test(s) && /rod/.test(s)) {
      fieldDots(8, 8, 84, 76, 9); const a = t * 1.2, L = 30;
      k.ctx.beginPath(); k.ctx.moveTo(50, 46); k.ctx.arc(50, 46, L, a - 1, a); k.ctx.closePath(); k.ctx.fillStyle = 'rgba(255,184,107,.18)'; k.ctx.fill();
      line(50, 46, 50 + Math.cos(a) * L, 46 + Math.sin(a) * L, C.metal, 1.4); circ(50, 46, 1.4, C.ink); text('B out of the page', 50, 90, C.blue, 3);
      formula('ε = ½ B ω l²', 6); return;
    }
    if (/blv|wingspan|wingtips|rod\b|moving wire/.test(s)) {   // a rod sliding on rails sweeps out area
      fieldDots(8, 26, 86, 44, 8); line(8, 30, 94, 30, C.ink, 0.8); line(8, 66, 94, 66, C.ink, 0.8); line(8, 30, 8, 66, C.ink, 0.8); rect(6, 44, 4, 8, '#0d0d0f', C.ink, 0.5);
      const x = 30 + 54 * cyc(t, 4); rect(8, 30, x - 8, 36, 'rgba(255,184,107,.12)'); line(x, 26, x, 70, C.metal, 1.4); arrow(x, 48, x + 10, 48, C.orange, 0.8, 2); text('v', x + 12, 44, C.orange, 3.4);
      text('L', x - 3, 48, C.ink, 3.4, 'right'); text('B out of the page, across the rails', 50, 78, C.blue, 3);
      const B = grab(s, /(\d+(?:\.\d+)?) ?μt/), L = grab(s, /(\d+(?:\.\d+)?) ?m wingspan/), v = grab(s, /at (\d+(?:\.\d+)?) ?m\/s/);
      if (B != null && L != null && v != null) { text(L + ' m × ' + v + ' m/s × ' + B + ' μT', 50, 12, C.ink, 3.3); formula('ε = B L v = ' + fmt(B * 1e-6 * L * v, 2) + ' V', 92); }
      else formula('ε = B L v', 92);
      text('area swept each second: L v', 50, 20, C.soft, 3.1); return;
    }
    if (/north pole|magnet|deflection/.test(s)) {   // a magnet pushed into a coil
      const q = cyc(t, 4), mv = q < 0.5 ? ph(q, 0, 0.5) : 1 - ph(q, 0.5, 1), vel = q < 0.5 ? 1 : -1;
      for (let i = 0; i < 8; i++) path((c) => c.ellipse(52 + i * 4, 42, 2.2, 11, 0, 0, TAU), C.orange, 0.8);
      const mx = 8 + 24 * mv; rect(mx, 38, 10, 8, C.red, null, 0, 1); rect(mx + 10, 38, 10, 8, C.blue, null, 0, 1); text('S', mx + 5, 42, '#000', 3.4, 'center', 700); text('N', mx + 15, 42, '#000', 3.4, 'center', 700);
      text(vel > 0 ? 'N' : 'S', 50, 28, vel > 0 ? C.red : C.blue, 4, 'center', 700); text(vel > 0 ? 'repels the magnet coming in' : 'pulls on the magnet leaving', 50, 22, C.soft, 3);
      line(52, 53, 52, 76, C.ink, 0.5); line(80, 53, 80, 76, C.ink, 0.5); line(52, 76, 60, 76, C.ink, 0.5); line(72, 76, 80, 76, C.ink, 0.5);
      circ(66, 76, 6, '#0d0d0f', C.ink, 0.5); const nd = vel * Math.sin(Math.PI * (q < 0.5 ? q * 2 : (q - 0.5) * 2)) * 0.9; line(66, 79, 66 + Math.sin(nd) * 5, 79 - Math.cos(nd) * 5, C.yellow, 0.6);
      note('the induced current opposes the change (Lenz)', 92, C.ink, 3.1); return;
    }
    for (let y = 14; y <= 62; y += 8) arrow(6, y, 94, y, 'rgba(127,180,255,.3)', 0.4, 1.4);
    const a = t * 1.2, w = 20 * Math.abs(Math.cos(a));
    rect(50 - w, 16, 2 * w, 44, 'rgba(255,184,107,.12)', C.orange, 0.9);
    text('B', 92, 10, C.blue, 3.4);
    const x0 = 10, y0 = 84, gw = 80;
    line(x0, y0, x0 + gw, y0, C.faint, 0.3);
    path((c) => { for (let i = 0; i <= 80; i++) { const tt = t - 4 + i / 20; const px = x0 + i, py = y0 - 9 * Math.cos(tt * 1.2); i ? c.lineTo(px, py) : c.moveTo(px, py); } }, C.blue, 0.6);
    path((c) => { for (let i = 0; i <= 80; i++) { const tt = t - 4 + i / 20; const px = x0 + i, py = y0 - 9 * Math.sin(tt * 1.2); i ? c.lineTo(px, py) : c.moveTo(px, py); } }, C.green, 0.7);
    text('flux NΦ', 4, 72, C.blue, 2.8, 'left'); text('emf = rate of change', 96, 72, C.green, 2.8, 'right');
    note('Φ = B A cos θ', 66, C.ink, 3.6);
  });
  def('rms', /^(?!.*(speed|molecul|\bgas\b|kinetic|mean square|millennium|c ?rms|c_rms|\bkt\b)).*(\br\.?m\.?s\.?\b|root mean square|peak (value|current|voltage)|rectif|smoothing|ripple(?=.*(smooth|capacitor|rectif|voltage|d\.?c\b))|bridge rectifier|bridge of four|in a bridge|of a bridge|i₀ ?\/ ?√2|0\.707|peak.to.peak|divisions? (below|above))/, (t, s) => {
    const x0 = 8, y0 = 48, w = 84, A = 26;
    if (/divisions?|peak.to.peak/.test(s)) {   // reading an oscilloscope trace
      for (let i = 0; i <= 8; i++) line(x0, y0 - A + i * A / 4, x0 + w, y0 - A + i * A / 4, i === 4 ? C.soft : C.faint, 0.25);
      curve((x) => y0 - A * 0.75 * Math.sin((x - x0) / 28 * TAU - t * 2), x0, x0 + w, C.orange, 0.8);
      arrow(x0 + 10, y0, x0 + 10, y0 - A * 0.75, C.green, 0.6, 1.6); line(x0 + 70, y0 - A * 0.75, x0 + 70, y0 + A * 0.75, C.blue, 0.5); line(x0 + 67, y0 - A * 0.75, x0 + 73, y0 - A * 0.75, C.blue, 0.5); line(x0 + 67, y0 + A * 0.75, x0 + 73, y0 + A * 0.75, C.blue, 0.5);
      const amp = grabS(s, /= (\d+(?:\.\d+)?) ?v;/);
      text(amp ? 'amplitude ' + amp + ' V' : 'amplitude', x0 + 12, y0 - A * 0.4, C.green, 3.2, 'left', 600); text('peak-to-peak = 2 × amplitude', x0 + w, y0 + A + 6, C.blue, 3.2, 'right');
      note('count divisions × volts per division', 92, C.ink, 3.2); return;
    }
    line(x0, y0, x0 + w, y0, C.faint, 0.4);
    const kind = /smooth|ripple|capacitor/.test(s) ? 'smooth' : /half.wave|single diode/.test(s) ? 'half' : /full.wave|bridge/.test(s) ? 'full' : 'rms';
    const f = (x) => { const v = Math.sin((x - x0) / 28 * TAU - t * 2); return kind === 'half' ? Math.max(0, v) : kind === 'full' || kind === 'smooth' ? Math.abs(v) : v; };
    curve((x) => y0 - A * f(x), x0, x0 + w, C.orange, 0.8);
    if (kind === 'smooth') { let held = 0; path((c) => { for (let x = x0; x <= x0 + w; x += 0.5) { held = Math.max(f(x), held * 0.985); const py = y0 - A * held; x === x0 ? c.moveTo(x, py) : c.lineTo(x, py); } }, C.green, 0.8); note('a capacitor tops up and holds: a small ripple', 88, C.ink, 3.1); return; }
    const Irms = grabS(s, /r\.?m\.?s\.? current of (\d+(?:\.\d+)?) ?a/), Vrms = grabS(s, /(\d+(?:\.\d+)?) ?v\W{0,3}(?:is an )?r\.?m\.?s/);
    const val = Irms || Vrms, unit = Irms ? 'A' : 'V', pk = val ? +val * Math.SQRT2 : null, pks = pk != null ? (pk >= 100 ? String(Math.round(pk)) : fmt(pk, Irms ? 2 : 3)) : null;
    if (kind !== 'rms') {
      note(kind === 'half' ? 'one diode: only one half of each cycle' : 'four diodes: both halves, one way', 88, C.ink, 3.1);
      if (pks) { const drop = grab(s, /(\d+(?:\.\d+)?) ?v drop/); text('peak ' + pks + ' ' + unit + (drop != null ? ', after the diodes ' + fmt(pk - drop, 3) + ' ' + unit : ''), x0 + w, y0 - A - 3, C.soft, 3, 'right'); }
      return;
    }
    line(x0, y0 - A, x0 + w, y0 - A, C.soft, 0.3, [1, 1]); text(pks ? 'peak ' + pks + ' ' + unit : 'peak I₀', x0 + w, y0 - A - 3, C.soft, 3, 'right');
    alpha(ph(t, 1, 2), () => { line(x0, y0 - A * 0.707, x0 + w, y0 - A * 0.707, C.green, 0.6); text(pks ? 'r.m.s. ' + val + ' ' + unit + ' = peak ÷ √2' : 'r.m.s. = 0.707 I₀', x0 + w, y0 - A * 0.707 + 4, C.green, 3, 'right'); });
    note('the steady current that heats the same', 82, C.ink, 3.2); formula(Vrms && !Irms ? 'V_rms = V₀ ÷ √2' : 'I_rms = I₀ ÷ √2', 92);
  });

  /* ================= fields, motion in circles, oscillations ================= */
  def('radian', /radians?\b|angular (speed|velocity|displacement|frequency)|ω ?= ?2π|omega equals|v ?= ?r ?ω|v equals r omega/, (t, s) => {
    const a = (t * 0.9) % TAU, r = 28, cx = 40, cy = 50;
    circ(cx, cy, r, null, C.faint, 0.5); line(cx, cy, cx + r, cy, C.soft, 0.5);
    k.ctx.beginPath(); k.ctx.moveTo(cx, cy); k.ctx.arc(cx, cy, r, 0, -a, true); k.ctx.closePath(); k.ctx.fillStyle = 'rgba(127,180,255,.14)'; k.ctx.fill();
    arc(cx, cy, r, -a, 0, C.blue, 1.2); line(cx, cy, cx + Math.cos(a) * r, cy - Math.sin(a) * r, C.ink, 0.6); circ(cx + Math.cos(a) * r, cy - Math.sin(a) * r, 2, C.orange);
    text(hasNum(s) ? 'θ in radians' : 'θ = ' + a.toFixed(2) + ' rad', 82, 30, C.blue, 3.6, 'center', 600); text('= arc ÷ radius', 82, 37, C.soft, 3);
    text('full turn: 2π rad', 82, 56, C.ink, 3.2); text('ω = 2π ÷ T', 82, 66, C.green, 3.6, 'center', 600); text('v = r ω', 82, 74, C.green, 3.6, 'center', 600);
  });
  def('geostat', /geostationary|geosynchronous|same point (above|on)|orbits? .{0,20}24 hours|above the equator/, (t, s) => {
    const a = t * 0.6; circ(50, 50, 12, 'rgba(90,160,255,.75)'); circ(50, 50, 36, null, C.faint, 0.4);
    const px = 50 + Math.cos(a) * 12, py = 50 + Math.sin(a) * 12; circ(px, py, 1.4, C.orange);
    const sx = 50 + Math.cos(a) * 36, sy = 50 + Math.sin(a) * 36; line(px, py, sx, sy, C.orange, 0.3, [1, 1]); rect(sx - 2, sy - 1.4, 4, 2.8, C.metal); line(sx - 5, sy, sx + 5, sy, C.blue, 0.8);
    if (/86 ?164/.test(s)) text('T = 86 164 s, one sidereal day', 50, 8, C.ink, 3.3, 'center', 600);
    if (/4\.22/.test(s)) text('r = 4.22 × 10⁷ m', 50, 14, C.green, 3.3);
    note('one orbit each time the Earth turns once', 92, C.ink, 3.1); note('so it stays over the same place', 98, C.soft, 3);
  });
  def('gravfield', /^(?!.*(intensity|sound|light|waves?\b)).*(gravitational field|pair of masses|masses attract|attract each other with|potential (to be |is )?(zero|about −)|law of gravitation|gmm|g ?= ?gm|gm ?\/ ?r|gravitational potential(?! energy)|escape (speed|velocity)|inverse.square(?=.*(mass|grav))|potential well|6\.67)/, (t, s) => {
    if (/potential|escape/.test(s)) {
      const x0 = 8, w = 86; line(x0, 20, x0 + w, 20, C.faint, 0.4); text('zero, far away', x0 + w, 16, C.soft, 2.8, 'right');
      const f = (x) => 20 + 360 / (x - x0 + 6); curve(f, x0 + 6, x0 + w, C.blue, 0.8);
      const q = cyc(t, 5), x = x0 + 8 + q * 70; circ(x, f(x) - 2, 2, C.orange);
      note('potential is negative, rising to zero far away', 82, C.ink, 3.1); note('escape: enough kinetic energy to reach zero', 89, C.soft, 3); formula('φ = −G M ÷ r', 64); return;
    }
    circ(30, 50, 12, 'rgba(90,160,255,.75)');
    for (let i = 0; i < 12; i++) { const a = i * TAU / 12; arrow(30 + Math.cos(a) * 30, 50 + Math.sin(a) * 30, 30 + Math.cos(a) * 14, 50 + Math.sin(a) * 14, 'rgba(255,255,255,.3)', 0.4, 1.4); }
    const x0 = 56, y0 = 80, w = 38, h = 50; axes(x0, y0, w, h, 'r', 'g');
    curve((x) => y0 - h * 0.9 * Math.min(1, 25 / ((x - x0 + 5) ** 2) * 1.0), x0 + 5, x0 + w, C.green, 0.8);
    const q = 0.5 - 0.5 * Math.cos(t), r = 16 + q * 30; const sx = 30 + r; circ(sx, 50, 1.6, C.orange); arrow(sx, 50, sx - 160 / (r * r) * 10, 50, C.green, 0.7, 1.6);
    formula('g = G M ÷ r²', 92);
  });
  def('shm', /simple harmonic|\bshm\b|a ?= ?−ω²x|a = -ω²x|minus omega squared x|restoring force|proportional to (the )?displacement|x ?= ?a ?cos|x = a cos|shadow of (a|the) (ball|peg|bob)|maximum speed ωa|ωa\b/, (t) => {
    const w = 1.6, A = 14, a = t * w, cx = 22, cy = 30;
    circ(cx, cy, A, null, C.faint, 0.4); const px = cx + A * Math.cos(a), py = cy - A * Math.sin(a); circ(px, py, 1.6, C.orange); line(cx, cy, px, py, C.soft, 0.4);
    line(px, py, px, 56, C.orange, 0.3, [1, 1]); line(4, 60, 40, 60, C.faint, 0.4); rect(px - 3, 56, 6, 6, C.metal, null, 0, 1);
    text('the shadow moves in SHM', 22, 70, C.soft, 2.8);
    const x0 = 48, y0 = 30, gw = 46; axes(x0, y0 + 18, gw, 36, 'time', 'x');
    path((c) => { for (let i = 0; i <= 60; i++) { const tt = t - 3 + i / 20, px2 = x0 + i * gw / 60, py2 = y0 - A * 0.9 * Math.cos(tt * w); i ? c.lineTo(px2, py2) : c.moveTo(px2, py2); } }, C.orange, 0.7);
    formula('a = −ω² x', 84); note('pulled back harder the further it goes', 94, C.soft, 3);
  });
  def('damping', /^(?!.*(ultrasound|crystal)).*(damp(ing|ed)|resonan|natural frequency|driving frequency|forced oscillation|shock absorbers?|critically damped)/, (t, s) => {
    if (/resonan|driving|forced/.test(s)) {
      const x0 = 10, y0 = 80, w = 82, h = 64; axes(x0, y0, w, h, 'driving frequency', 'amplitude');
      const R = (f, b) => 1 / Math.sqrt((1 - f * f) ** 2 + (b * f) ** 2);
      curve((x) => y0 - Math.min(h, R((x - x0) / w * 2, 0.25) * 14), x0, x0 + w, C.orange, 0.8); curve((x) => y0 - Math.min(h, R((x - x0) / w * 2, 0.8) * 14), x0, x0 + w, C.blue, 0.7);
      const f = 0.5 - 0.5 * Math.cos(t * 0.6), fx = x0 + f * w; line(fx, y0, fx, y0 - Math.min(h, R(f * 2, 0.25) * 14), C.faint, 0.3, [1, 1]); circ(fx, y0 - Math.min(h, R(f * 2, 0.25) * 14), 1.4, C.orange);
      text('light damping: tall, sharp', 64, 20, C.orange, 3); text('heavier: lower, broader', 74, 52, C.blue, 3);
      note('biggest at the natural frequency: resonance', 92, C.ink, 3.1); return;
    }
    const x0 = 8, y0 = 46, w = 86;
    line(x0, y0, x0 + w, y0, C.faint, 0.3);
    const tt = Math.min(1, t / 6);
    path((c) => { for (let i = 0; i <= 200 * tt; i++) { const u = i / 200, py = y0 - 26 * Math.exp(-u * 3) * Math.cos(u * 40); i ? c.lineTo(x0 + u * w, py) : c.moveTo(x0 + u * w, py); } }, C.orange, 0.7);
    alpha(0.5, () => { curve((x) => y0 - 26 * Math.exp(-((x - x0) / w) * 3), x0, x0 + w, C.soft, 0.4, [1, 1]); curve((x) => y0 + 26 * Math.exp(-((x - x0) / w) * 3), x0, x0 + w, C.soft, 0.4, [1, 1]); });
    note('light damping: each swing a fixed fraction smaller', 82, C.ink, 3.1); note('critical damping: back to rest fastest, no overshoot', 89, C.soft, 3);
  });

  /* ================= thermal physics ================= */
  // thermometers: a liquid thread in a tube, and two kinds calibrated at the same fixed points that differ in between
  def('thermometer', /^(?!.*(clinical|equilibrium|under the tongue|cold thermometer)).*(thermometric|fixed points?|calibrated at (two )?fixed|thermocouple|resistance thermometer|gas thermometer|liquid.in.glass|mercury thermometer|thermometer bulb|platinum resistance|thermodynamic scale|makes? a thermometer|properties are not exactly linear)/, (t) => {
    const q = 0.5 - 0.5 * Math.cos(t * 0.7);
    rect(12, 12, 6, 64, 'rgba(255,255,255,.04)', C.ink, 0.5, 3); circ(15, 80, 5, 'rgba(255,107,107,.8)', C.ink, 0.5); rect(13.6, 74 - 52 * q, 2.8, 52 * q + 4, 'rgba(255,107,107,.8)');
    [[74, '0 °C'], [22, '100 °C']].forEach(([y, l]) => { line(18, y, 22, y, C.soft, 0.4); text(l, 23, y, C.soft, 3, 'left'); });
    text('liquid thread', 21, 60, C.soft, 2.8, 'left');
    const x0 = 44, y0 = 78, w = 50, h = 60; axes(x0, y0, w, h, 'true temperature', 'reading');
    line(x0, y0, x0 + w, y0 - h, C.green, 0.7); curve((x) => { const u = (x - x0) / w; return y0 - h * (u + 0.5 * u * (1 - u) * 0.3); }, x0, x0 + w, C.orange, 0.8);
    circ(x0, y0, 1.3, C.yellow); circ(x0 + w, y0 - h, 1.3, C.yellow); text('fixed points: both agree', x0 + w, y0 - h - 4, C.yellow, 3, 'right');
    alpha(ph(t, 1.2, 2), () => { const xm = x0 + w / 2; line(xm, y0, xm, y0 - h * 0.6, C.faint, 0.3, [1, 1]); text('in between: they differ', xm + 4, y0 - h * 0.5 - 8, C.orange, 3, 'center'); });
    note('each property changes with temperature in its own way', 94, C.ink, 3.1);
  });
  def('thermeq', /thermal equilibrium|thermometers?|from a region of higher temperature|fixed points|thermocouple|zeroth law/, (t, s) => {
    const temps = [...s.matchAll(/(\d+(?:\.\d+)?) ?°c/g)].map((m) => +m[1]);
    const same = temps.length === 1 && /same temperature/.test(s);
    const plain = !same && hasNum(s);
    const p = same ? 1 : ph(t, 0.3, 6), Th = same ? temps[0] : lerp(80, 50, p), Tc = same ? temps[0] : lerp(20, 50, p);
    const hot = plain ? lerp(80, 50, p) : Th, cold = plain ? lerp(20, 50, p) : Tc;
    rect(14, 34, 34, 30, `rgb(${120 + hot},${90},${90})`, null, 0, 1); rect(52, 34, 34, 30, `rgb(${90},${100},${120 + cold * 1.6})`, null, 0, 1);
    if (plain) { text(p < 0.97 ? 'hotter' : 'same', 31, 49, '#fff', 4.2, 'center', 600); text(p < 0.97 ? 'colder' : 'same', 69, 49, '#fff', 4.2, 'center', 600); }
    else { text(Math.round(Th) + ' °C', 31, 49, '#fff', 4.4, 'center', 600); text(Math.round(Tc) + ' °C', 69, 49, '#fff', 4.4, 'center', 600); }
    if (p < 0.97) for (let i = 0; i < 3; i++) { const q = cyc(t + i * 0.3, 1); arrow(42 + q * 8, 40 + i * 9, 46 + q * 8, 40 + i * 9, C.yellow, 0.6, 1.6); }
    note(p < 0.97 ? 'energy flows from hotter to colder' : 'same temperature: no net flow — thermal equilibrium', 80, p < 0.97 ? C.yellow : C.green, 3.2);
  });
  def('idealgas', /^(?!.*(\bwork\b|\bheat\b)).*(ideal gas|pv ?= ?nrt|pv equals nrt|\bnrt\b|\bnkt\b|kinetic theory|boltzmann|avogadro|\bmoles?\b|r\.?m\.?s\.? speed|c rms|mean (square )?(speed|kinetic energy)|3 ?\/ ?2 ?kt|3 over 2 kt|molar gas constant)/, (t) => {
    rect(10, 8, 46, 40, 'rgba(255,255,255,.03)', C.ink, 0.6, 1);
    const R = k.seeded(5); for (let i = 0; i < 26; i++) { const sx = R() * 200, sy = R() * 200, sp = 0.5 + R(), vx = (R() - 0.5) * 50 * sp, vy = (R() - 0.5) * 50 * sp; circ(k.bounce(sx + vx * t, 12, 54), k.bounce(sy + vy * t, 10, 46), 1, sp > 1.2 ? C.orange : C.blue); }
    text('pV = nRT', 78, 20, C.ink, 4.6, 'center', 600); text('T in kelvin', 78, 30, C.soft, 3);
    const x0 = 12, y0 = 84, w = 80, h = 26; axes(x0, y0, w, h, 'speed', 'number');
    const T = 1 + 0.4 * Math.sin(t * 0.5), f = (x) => { const v = (x - x0) / w * 4; return v * v * Math.exp(-v * v / T) / (T * 0.7); };
    for (let x = x0 + 1; x < x0 + w; x += 2) rect(x, y0 - f(x) * h * 0.8, 1.6, f(x) * h * 0.8, 'rgba(127,180,255,.5)');
    const vr = Math.sqrt(1.5 * T) * w / 4 + x0; line(vr, y0, vr, y0 - h, C.green, 0.5, [1, 1]); text('c_rms', vr, y0 - h - 3, C.green, 3);
    text('½ m ⟨c²⟩ = 3/2 kT', 78, 40, C.green, 3.4, 'center', 600);
  });
  // what internal energy is: the random kinetic and potential energy of all the particles
  def('intenergy', /^(?!.*(\bwork\b|\bheat|δu|delta u|first law)).*internal energ/, (t, s) => {
    if (/helium|argon|ideal gas|single atoms|monatomic/.test(s) && !/nitrogen/.test(s)) {   // an ideal monatomic gas: no pulls between the atoms, kinetic energy only
      rect(10, 10, 50, 44, 'rgba(255,255,255,.03)', C.ink, 0.6, 1);
      const R2 = k.seeded(12); for (let i = 0; i < 18; i++) { const sx = R2() * 200, sy = R2() * 200, vx = (R2() - 0.5) * 40, vy = (R2() - 0.5) * 40; circ(k.bounce(sx + vx * t, 13, 57), k.bounce(sy + vy * t, 13, 51), 1.3, C.orange); }
      text('no pulls between atoms:', 80, 22, C.blue, 3.1); text('potential energy zero', 80, 28, C.blue, 3.1);
      const n = grab(s, /(\d+(?:\.\d+)?) ?mol\b/), T = grab(s, /(\d+(?:\.\d+)?) ?k\b/);
      formula('U = 3/2 n R T', 66);
      if (n != null && T != null && /internal energy of about/.test(s)) note('3/2 × ' + n + ' × 8.31 × ' + T + ' ≈ ' + fmt(1.5 * n * 8.31 * T / 1000, 2) + ' kJ', 80, C.ink, 3.3);
      else note('depends on n and T only, not on the volume', 80, C.ink, 3.2);
      note('all of it the random kinetic energy of the atoms', 90, C.soft, 3.1); return;
    }
    const whole = /as a whole|ball flying|cricket/.test(s), dx = whole ? ((t * 14) % 40) - 10 : 0;
    const R = k.seeded(11), pts = [];
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) pts.push([24 + i * 10 + dx + Math.sin(t * 9 + R() * 9) * 1.2, 22 + j * 10 + Math.cos(t * 8 + R() * 9) * 1.2]);
    pts.forEach(([x, y], i) => { if (i % 4 < 3) line(x, y, pts[i + 1][0], pts[i + 1][1], 'rgba(127,180,255,.45)', 0.4); if (i < 12) line(x, y, pts[i + 4][0], pts[i + 4][1], 'rgba(127,180,255,.45)', 0.4); });
    pts.forEach(([x, y]) => circ(x, y, 2, C.orange));
    if (whole) { arrow(60 + dx, 36, 72 + dx, 36, C.green, 1, 2.2); text('moving as a whole: not internal energy', 50, 74, C.green, 3.2); }
    else { text('random jiggling: kinetic', 76, 22, C.orange, 3.2); text('the pulls between them:', 76, 46, C.blue, 3.2); text('potential', 76, 52, C.blue, 3.2); }
    note('internal energy = random kinetic + potential', 84, C.ink, 3.3); note('energy of all the particles', 91, C.soft, 3.1);
  });
  // ΔU = Q + W (work done on the gas); a sentence's own joules are read when it gives both Q and W
  const firstNums = memo((s) => {
    let W = null, Q = null;
    const won = s.match(/(?:do|does|done) (\d[\d,]*(?:\.\d+)?) ?j of work (?:is done )?(?:on|compressing)|(\d[\d,]*(?:\.\d+)?) ?j of work is done (?:on|compressing)/);
    const wby = s.match(/(?:gas )?(?:does|do) (\d[\d,]*(?:\.\d+)?) ?j of work(?! on)/);
    if (won) W = +(won[1] || won[2]).replace(/,/g, ''); else if (wby) W = -(+wby[1].replace(/,/g, ''));
    const qout = s.match(/(\d[\d,]*(?:\.\d+)?) ?j (?:of heat )?(?:leaks? out|is lost|escapes)/), qin = s.match(/take in (?:exactly )?(\d[\d,]*(?:\.\d+)?) ?j of heat|(\d[\d,]*(?:\.\d+)?) ?j of heat (?:in|is supplied)/);
    if (qout) Q = -(+qout[1].replace(/,/g, '')); else if (qin) Q = +(qin[1] || qin[2]).replace(/,/g, ''); else if (/no heat (flow|exchange)|q ?= ?0/.test(s)) Q = 0;
    return W != null && Q != null ? { W, Q } : null;
  });
  def('firstlaw', /first law of thermodynamics|internal energy|δu|delta u|w ?= ?p ?δv|p delta v|work done (on|by) (the |a )?gas|isothermal|adiabatic|constant volume|constant pressure|constant temperature(?=.*(heat|work|internal|δu))|isobaric|isochoric/, (t, s) => {
    const N = firstNums(s), byConv = /q ?[−-] ?w|q minus w/.test(s) && !N;
    const fixedV = /constant volume|isochoric|w ?= ?0/.test(s) && !N, noQ = /adiabatic|no heat|q ?= ?0/.test(s);
    const p = N ? Math.min(1, t / 5) : cyc(t, 7), out = N ? N.W < 0 : !/compress|pump|push/.test(s), q = fixedV ? 0 : ph(p, 0.1, 0.6);
    rect(24, 20, 30, 56, 'rgba(255,255,255,.03)', C.ink, 0.7); const py = (out ? 44 - q * 14 : 30 + q * 14); rect(24, py, 30, 4, C.metal); line(39, py, 39, 8, C.metal, 1.4);
    if (fixedV) { line(22, py - 1, 56, py - 1, C.red, 0.6); text('piston fixed: W = 0', 58, py - 2, C.red, 3, 'left'); }
    rect(24.4, py + 4, 29.2, 76 - py - 4, `rgba(255,143,138,${0.15 + q * 0.2})`);
    const heatIn = N ? N.Q > 0 : !noQ, heatOut = N && N.Q < 0;
    if (heatIn || !N && !noQ) for (let i = 0; i < 3; i++) poly([[30 + i * 7, 88], [32 + i * 7, 80 - 3 * Math.sin(t * 7 + i)], [34 + i * 7, 88]], i % 2 ? C.orange : C.red);
    if (N) {
      const U = N.Q + N.W, sg = (x) => (x > 0 ? '+' : x < 0 ? '−' : '') + Math.abs(x);
      if (N.Q > 0) { arrow(14, 84, 22, 76, C.red, 0.8, 2); text('Q = +' + N.Q + ' J in', 12, 92, C.red, 3, 'left'); }
      else if (N.Q < 0) { arrow(22, 76, 12, 70, C.red, 0.8, 2); text(Math.abs(N.Q) + ' J of heat out: Q = −' + Math.abs(N.Q) + ' J', 4, 94, C.red, 3, 'left'); }
      else text('no heat flow: Q = 0', 12, 92, C.red, 3, 'left');
      alpha(q, () => { if (N.W > 0) { arrow(46, py - 14, 46, py - 3, C.blue, 0.8, 2); text(N.W + ' J of work done on the gas', 58, py - 10, C.blue, 3, 'left'); text('W = +' + N.W + ' J', 58, py - 4, C.blue, 3, 'left'); } else { arrow(46, py - 2, 46, py - 12, C.blue, 0.8, 2); text('gas does ' + (-N.W) + ' J of work', 58, py - 8, C.blue, 3, 'left'); text('W = −' + (-N.W) + ' J', 58, py - 2, C.blue, 3, 'left'); } });
      alpha(ph(p, 0.65, 0.8), () => { rect(58, 44, 40, 20, 'rgba(134,227,182,.1)', C.green, 0.4, 2); text('ΔU = Q + W', 78, 50, C.green, 3.6, 'center', 600); text('= ' + sg(N.Q) + ' ' + (N.W >= 0 ? '+ ' : '− ') + Math.abs(N.W) + ' = ' + sg(U) + ' J', 78, 58, C.green, 3); });
      return;
    }
    if (hasNum(s) || fixedV || noQ) {
      if (!noQ) { arrow(14, 84, 22, 76, C.red, 0.8, 2); text('heat Q in', 12, 92, C.red, 3, 'left'); } else text('no heat flow: Q = 0', 12, 92, C.red, 3, 'left');
      if (!fixedV) alpha(q, () => { arrow(46, py - 2, 46, py - 12, C.blue, 0.8, 2); text(byConv ? 'W: work done by the gas' : 'work W', 58, py - 6, C.blue, 3, 'left'); });
      alpha(ph(p, 0.65, 0.8), () => { rect(58, 44, 40, 20, 'rgba(134,227,182,.1)', C.green, 0.4, 2); text(byConv ? 'ΔU = Q − W' : 'ΔU = Q + W', 78, 50, C.green, 3.6, 'center', 600); text(byConv ? 'W done by the gas' : 'W done on the gas', 78, 58, C.green, 3); });
      return;
    }
    arrow(14, 84, 22, 76, C.red, 0.8, 2); text('Q = +500 J in', 12, 90, C.red, 3, 'left');
    alpha(q, () => { arrow(46, py - 2, 46, py - 12, C.blue, 0.8, 2); text('gas does 200 J of work', 58, py - 8, C.blue, 3, 'left'); text(byConv ? 'W = +200 J (by the gas)' : 'W = −200 J', 58, py - 2, C.blue, 3, 'left'); });
    alpha(ph(p, 0.65, 0.8), () => { rect(60, 44, 36, 20, 'rgba(134,227,182,.1)', C.green, 0.4, 2); text(byConv ? 'ΔU = Q − W' : 'ΔU = Q + W', 78, 50, C.green, 3.6, 'center', 600); text('= 500 − 200 = +300 J', 78, 58, C.green, 3); });
  });

  /* ================= quantum and nuclear ================= */
  def('photoelec', /photoelectric|work function|threshold (frequency|wavelength)|photoelectrons?|stopping (potential|voltage)|electrons (are )?(emitted|released|ejected)|hf ?= ?φ|hf equals phi|hf ?[−-] ?φ|hf minus phi|one photon gives|below f ?(₀|0)|f ?₀ ?= ?φ|(will|to|can|cannot|not) free electrons|frees (no )?electrons|free electrons from it|λ ?&gt; ?λ ?0|lambda 0 equals hc|maximum kinetic energy depends/, (t) => {
    const p = cyc(t, 8), uv = p >= 0.5, col = uv ? C.purple : C.red;
    rect(14, 70, 72, 8, C.metal, null, 0, 1); text('metal (work function φ)', 50, 84, C.soft, 3);
    const n = uv ? 3 : 8; for (let i = 0; i < n; i++) { const q = cyc(t + i * 0.37, 1.2), x = 20 + (i * 47 % 60), y = lerp(6, 70, q); wave(x - 4, x + 4, y, 1.2, uv ? 2.2 : 4.6, t * 9, col, 0.6); }
    if (uv) { const R = k.seeded(Math.floor(t * 2)); for (let i = 0; i < 3; i++) { const q = cyc(t + i * 0.4, 1.2), x = 22 + i * 22 + q * 14 * (R() - 0.3), y = 68 - q * 40; circ(x, y, 1.3, C.blue); text('e⁻', x + 3, y, C.blue, 2.6, 'left'); } }
    text(uv ? 'ultraviolet, dim: electrons fly out at once' : 'red light, very bright: no electrons at all', 50, 6, uv ? C.green : C.red, 3.2);
    formula('h f = φ + ½ m v²max', 94);
  });
  def('debroglie', /de broglie|electron diffraction|wave.particle|matter waves?|λ ?= ?h ?\/ ?p|lambda equals h over p|graphite(?=.*(electron|diffract|ring))|rings? (pattern|on the screen)|davisson|electron microscope|√ ?\(?2 ?m ?e ?v|root of 2mev|λ falls as/, (t) => {
    rect(4, 44, 12, 12, '#222', C.soft, 0.4); text('electrons', 10, 62, C.soft, 2.8);
    line(16, 50, 40, 50, 'rgba(127,180,255,.5)', 1.4); rect(40, 40, 2, 20, C.soft); text('graphite', 41, 36, C.soft, 2.8);
    line(84, 10, 84, 90, C.ink, 0.4);
    circ(68, 50, 26, 'rgba(255,255,255,.03)', C.faint, 0.4);
    const R = k.seeded(7), n = Math.min(400, Math.floor(t * 70));
    for (let i = 0; i < n; i++) { const ring = R() < 0.55 ? 9 : 18, rr = ring + (R() - 0.5) * 3, a = R() * TAU; circ(68 + Math.cos(a) * rr, 50 + Math.sin(a) * rr, 0.45, C.green); }
    note('one dot at a time, the rings build up: electrons act as waves', 86, C.ink, 3); formula('λ = h ÷ p', 95, 0.95);
  });
  const LV = [[1, -13.6], [2, -3.4], [3, -1.51], [4, -0.85]], JUMPS = [];
  for (let a = 2; a <= 4; a++) for (let b = 1; b < a; b++) JUMPS.push([a, b, LV[a - 1][1] - LV[b - 1][1]]);
  const jumpCol = (E) => (E > 3.1 ? C.purple : E > 2.3 ? '#7fd6ff' : E > 1.7 ? '#ff6b6b' : '#c9a0a0');
  const levelPick = memo((s) => {
    const sel = [];
    [...s.matchAll(/(\d+(?:\.\d+)?) ?(?:ev|electronvolts)/g)].forEach((m) => { const v = +m[1]; const j = JUMPS.find((J) => Math.abs(J[2] - v) < 0.06); if (j && !sel.some((x) => x.j === j)) sel.push({ j, lab: m[1] }); });
    [...s.matchAll(/level (\d) to level (\d)/g)].forEach((m) => { const a = Math.max(+m[1], +m[2]), b = Math.min(+m[1], +m[2]); const j = JUMPS.find((J) => J[0] === a && J[1] === b); if (j && !sel.some((x) => x.j === j)) sel.push({ j, lab: j[2].toFixed(2) }); });
    return sel;
  });
  def('levels', /^(?!.*(shift|doppler|moving|nucle|\bkt\b|\bmodes?\b|vibrat|rotat)).*(energy levels?|ground.state|excited state|emission spectr|absorption spectr|spectral lines?|line spectr|ionisation energy|hf ?= ?e ?1|electron (drops|falls|jumps)|−13\.6|minus 13\.6|13\.6 ?(ev|electronvolts)|from level \d|to level \d|in level \d|level e ?₁|lower level|between levels|level energies|series limit|can ionise|levels crowd)/, (t, s) => {
    const y = (E) => 22 - E * 4.4;
    line(12, y(0), 56, y(0), C.faint, 0.4, [1, 1]); text('free', 10, y(0), C.soft, 2.8, 'right');
    LV.forEach(([n, E]) => { line(12, y(E), 56, y(E), C.soft, 0.5); text('n=' + n, 10, y(E), C.soft, 2.8, 'right'); text(String(E).replace('-', '−') + ' eV', 58, y(E), C.soft, 2.8, 'left'); });
    if (/ionis|escape|lose its electron|remove an electron/.test(s) && !/(\d+(?:\.\d+)?) ?ev photon/.test(s)) {
      const n = /level 2/.test(s) ? 2 : 1, E = -LV[n - 1][1], q = ph(cyc(t, 3), 0.2, 0.7);
      arrow(34, y(-E), 34, lerp(y(-E), y(0) - 6, q), C.green, 0.8, 2); circ(34, lerp(y(-E), y(0) - 6, q), 1.8, C.blue);
      text('needs ' + (n === 2 && /3\.40/.test(s) ? '3.40' : E) + ' eV to escape', 50, 8, C.green, 3.6, 'center', 600); return;
    }
    const sel = levelPick(s), absorb = /absorb|lift|fired at|matches|passes straight|give/.test(s);
    const list = sel.length ? sel.map((x) => [x.j[0], x.j[1], jumpCol(x.j[2]), x.lab]) : [[3, 2, '#ff6b6b'], [4, 2, '#7fd6ff'], [2, 1, C.purple]];
    const j = list[Math.floor(t / 2.4) % list.length], q = (t % 2.4) / 2.4;
    const a = LV[j[0] - 1][1], b = LV[j[1] - 1][1], from = absorb ? b : a, to = absorb ? a : b, ey = q < 0.4 ? y(from) : lerp(y(from), y(to), ph(q, 0.4, 0.6));
    circ(34, ey, 1.8, C.blue);
    if (absorb ? q < 0.45 : q > 0.55) wave(absorb ? 8 + q * 50 : 36, absorb ? 18 + q * 50 : 36 + (q - 0.55) * 70, (y(a) + y(b)) / 2, 1.4, 3, t * 9, j[2], 0.6);
    text('photon: hf = ' + (j[3] || (a - b).toFixed(2)) + ' eV', 50, 8, j[2], 3.4, 'center', 600);
    const other = grabS(s, /an? (\d+(?:\.\d+)?) ?ev photon/);
    if (other && !sel.some((x) => x.lab === other)) text(other + ' eV matches no gap: it passes through', 50, 94, C.ink, 3.1);
    else { rect(66, 84, 30, 6, '#050505', C.faint, 0.3); [['#ff6b6b', 0.9], ['#7fd6ff', 0.55], ['#9b8cff', 0.35]].forEach(([c2, f]) => line(66 + f * 30, 84, 66 + f * 30, 90, c2, 0.8)); text('line spectrum', 81, 95, C.soft, 2.6); }
  });
  // an electron accelerated through a p.d. V gains V electronvolts
  def('ev', /^(?!.*(wavelength|λ|de broglie|davisson|h ?\/ ?√)).*(accelerated through (a potential difference of )?(\d|one)|gains? \d[\d ]* ?ev|(one|1) electronvolts? (is|equals)|1 ev ?(=|is)|energy an electron gains)/, (t, s) => {
    const V = grab(s, /through (\d[\d,]*(?:\.\d+)?) ?v\b/) ?? (/one volt|1 v\b/.test(s) ? 1 : null) ?? 1;
    rect(14, 24, 3, 46, C.blue); rect(80, 24, 3, 46, C.red); text('−', 15.5, 18, C.blue, 4, 'center', 700); text('+', 81.5, 18, C.red, 4, 'center', 700);
    line(15.5, 70, 15.5, 82, C.ink, 0.5); line(81.5, 70, 81.5, 82, C.ink, 0.5); line(15.5, 82, 44, 82, C.ink, 0.5); line(53, 82, 81.5, 82, C.ink, 0.5); k.cell(48.5, 82, 9);
    text(V.toLocaleString('en-GB').replace(/,/g, ' ') + ' V', 48.5, 90, C.ink, 3.4, 'center', 600);
    const q = cyc(t, 2.2), x = 18 + 60 * q * q; circ(x, 47, 1.8, C.blue); text('e⁻', x, 41, C.blue, 3);
    const J = V * 1.6e-19;
    text('gains ' + V.toLocaleString('en-GB').replace(/,/g, ' ') + ' eV', 50, 8, C.green, 3.8, 'center', 600);
    alpha(ph(t, 1, 1.8), () => text('= ' + V + ' × 1.60 × 10⁻¹⁹ = ' + sci(J, V === 1 ? 3 : 2) + ' J', 50, 14, C.soft, 3.2));
  });
  def('photon', /^(?!.*(annihilat|positron|\bpet\b|nucle|mass defect|beam hardening|ct number|planck (length|time|mass)|levels?\b|ground.state|davisson)).*(photons?|quanta\b|planck('s)? constant|e ?= ?hf|e equals hf|hc ?\/ ?λ|hc over lambda|1240|electronvolts? (in)?to joules|joules and electronvolts)/, (t) => {
    k.lamp(10, 50, 1, 4);
    const cols = [C.red, C.yellow, C.green, C.blue, C.purple];
    for (let i = 0; i < 6; i++) { const q = cyc(t * 0.5 + i / 6, 1), x = 16 + q * 74, col = cols[i % 5], lam = 5 - (i % 5) * 0.7; path((c) => { for (let s = -6; s <= 6; s += 0.3) { const yy = 50 + (i - 2.5) * 7 - Math.exp(-(s * s) / 10) * 2.2 * Math.sin(s / lam * TAU * 1.4); s === -6 ? c.moveTo(x + s, yy) : c.lineTo(x + s, yy); } }, col, 0.6); }
    note('light comes in packets: photons', 14, C.ink, 3.4); note('bluer: higher frequency, more energy each', 22, C.soft, 3);
    formula('E = h f = h c ÷ λ', 88);
  });
  def('binding', /binding energy|mass defect|e ?= ?m ?c²|e equals mc squared|δe ?= ?δm|atomic mass units?|1 u ?=|931\.5|per nucleon|iron.?56|most stable/, (t, s) => {
    if (/mass defect|mc|δm|atomic mass unit|1 u\b/.test(s) && !/per nucleon/.test(s)) {
      const tilt = 0.12 * ph(t, 0.6, 1.6);
      poly([[46, 80], [54, 80], [50, 52]], 'rgba(255,255,255,.06)', C.ink, 0.5);
      at(50, 52, -tilt, () => { line(-34, 0, 34, 0, C.ink, 0.8); line(-30, 0, -30, 8, C.soft, 0.4); line(30, 0, 30, 8, C.soft, 0.4); line(-38, 8, -22, 8, C.ink, 0.8); line(22, 8, 38, 8, C.ink, 0.8);
        at(-30, 8, tilt, () => { circ(-2, -3, 2, C.red); circ(2, -3, 2, C.metal); circ(0, -6, 2, C.red); circ(0, -1.5, 2, C.metal); });
        at(30, 8, tilt, () => { [[-6, C.red], [-2, C.metal], [2, C.red], [6, C.metal]].forEach(([x, c2]) => circ(x, -2.2, 1.8, c2)); }); });
      text('nucleus', 20, 36, C.ink, 3); text('separate nucleons', 80, 36, C.ink, 3);
      alpha(ph(t, 1.8, 2.6), () => { note('the separate nucleons have more mass', 88, C.ink, 3.2); note('the difference, Δm, became energy: E = Δm c²', 95, C.green, 3.1); }); return;
    }
    const x0 = 10, y0 = 80, w = 84, h = 64; axes(x0, y0, w, h, 'nucleon number', 'binding energy per nucleon');
    const f = (x) => { const A = (x - x0) / w * 240 + 1; return 8.8 * (1 - Math.exp(-A / 9)) - 0.008 * Math.max(0, A - 56); };
    curve((x) => y0 - f(x) / 9.5 * h, x0 + 1, x0 + w, C.orange, 0.9);
    const fe = x0 + 58 / 240 * w; circ(fe, y0 - f(fe) / 9.5 * h, 1.6, C.yellow); text('peak near iron and nickel', fe + 3, y0 - f(fe) / 9.5 * h + 6, C.yellow, 3, 'left');
    alpha(ph(t, 1, 2), () => { arrow(x0 + 4, y0 - 20, x0 + 14, y0 - 46, C.green, 0.7, 2); text('fusion', x0 + 6, y0 - 12, C.green, 3, 'left'); arrow(x0 + w - 4, y0 - 52, x0 + w - 24, y0 - 56, C.blue, 0.7, 2); text('fission', x0 + w - 2, y0 - 46, C.blue, 3, 'right'); });
  });
  def('expdecay', /decay constant|λ ?n|lambda n|a ?= ?λn|dn ?\/ ?dt|n ?= ?n ?0 ?e|n equals n 0e|e to the power ?−? ?lambda|ln ?2 ?\/ ?λ|exponential(ly)? (decay|falls?)|falls exponentially/, (t) => {
    const x0 = 8, y0 = 44, w = 40, h = 34; axes(x0, y0, w, h, 't', 'N');
    const q = Math.min(1, t / 4); path((c) => { for (let i = 0; i <= 60 * q; i++) { const u = i / 60; const px = x0 + u * w, py = y0 - h * 0.9 * Math.exp(-u * 3); i ? c.lineTo(px, py) : c.moveTo(px, py); } }, C.orange, 0.8);
    const X0 = 56, Y0 = 44; axes(X0, Y0, w, h, 't', 'ln N');
    path((c) => { for (let i = 0; i <= 60 * q; i++) { const u = i / 60; const px = X0 + u * w, py = Y0 - h * 0.9 * (1 - u * 0.8); i ? c.lineTo(px, py) : c.moveTo(px, py); } }, C.green, 0.8);
    alpha(q > 0.95 ? 1 : 0, () => text('straight: gradient −λ', X0 + w / 2 + 6, Y0 - h * 0.5, C.green, 3, 'left'));
    formula('N = N₀ e^(−λt)', 62); formula('t½ = ln 2 ÷ λ', 78); note('the rate of decay is proportional to what is left', 92, C.soft, 3);
  });
  def('quarks', /^(?!.*(detector|scanner|\bpet\b|hospital)).*(quarks?|hadrons?|baryons?|mesons?|leptons?|neutrinos?|antiparticles?|antimatter|annihilat|positrons?|strong nuclear force|strong interaction|weak (interaction|force)|w (boson|particle)|feynman|baryon number|lepton number|up quark|down quark|pions?\b|π⁺)/, (t, s) => {
    const plus = /β⁺|beta.plus|β\+|proton becomes a neutron|up quark becom(es|ing) a down/.test(s) && !/β⁻ decay a (neutron|down)/.test(s);
    if (!plus && /annihilat|antiparticle|antimatter|positron|turn into an electron/.test(s)) {
      const rev = /reverse|turn into|pair production/.test(s), p0 = cyc(t, 4), p = rev ? 1 - p0 : p0, q = ph(p, 0, 0.45);
      if (p < 0.5) { circ(lerp(10, 47, q), 50, 3, C.blue); text('e⁻', lerp(10, 47, q), 43, C.blue, 3.2); circ(lerp(90, 53, q), 50, 3, C.red); text('e⁺', lerp(90, 53, q), 43, C.red, 3.2); }
      else { const d = (p - 0.5) * 90; if (rev) wave(10, 50, 50, 1.4, 3, t * 9, C.yellow, 0.6); else { wave(50, 50 + d, 50 - d * 0.6, 1.4, 3, t * 9, C.yellow, 0.6); wave(50 - d, 50, 50 + d * 0.6, 1.4, 3, t * 9, C.yellow, 0.6); } text(rev ? 'a γ photon near a nucleus' : 'two γ photons', 50, 80, C.yellow, 3.4); }
      note(rev ? 'energy becomes a particle and its antiparticle' : 'a particle and its antiparticle become pure energy', 92, C.ink, 3.1); return;
    }
    if (/meson|pion|π⁺/.test(s) && !/baryons are/.test(s)) {
      circ(40, 44, 16, 'rgba(255,255,255,.04)', C.soft, 0.5); text('π⁺ meson', 40, 66, C.ink, 3.4, 'center', 600);
      const a = t * 0.8; [[a, 'u', C.red], [a + Math.PI, 'd̄', C.teal]].forEach(([b, n, col]) => { circ(40 + Math.cos(b) * 7, 44 + Math.sin(b) * 7, 4, col); text(n, 40 + Math.cos(b) * 7, 44 + Math.sin(b) * 7, '#000', 3.6, 'center', 700); });
      text('u: +⅔ e', 80, 36, C.red, 3.4); text('anti-d: +⅓ e', 80, 44, C.teal, 3.4); text('total: +e', 80, 54, C.green, 3.6, 'center', 600);
      note('a meson: one quark and one antiquark', 86, C.soft, 3.1); return;
    }
    const p = cyc(t, 6), beta = p > 0.5;
    const before = plus ? 'proton' : 'neutron', after = plus ? 'neutron' : 'proton';
    circ(32, 42, 16, 'rgba(255,255,255,.04)', C.soft, 0.5); text(beta ? after : before, 32, 64, C.ink, 3.4, 'center', 600);
    const uud = [['u', C.red], ['u', C.red], ['d', C.blue]], udd = [['u', C.red], ['d', C.blue], ['d', C.blue]];
    const qs = plus ? (beta ? udd : uud) : (beta ? uud : udd);
    qs.forEach(([n, col], i) => { const a = i * TAU / 3 + t * 0.6; circ(32 + Math.cos(a) * 7, 42 + Math.sin(a) * 7, 4, col); text(n, 32 + Math.cos(a) * 7, 42 + Math.sin(a) * 7, '#000', 3.6, 'center', 700); });
    if (beta) { const d = (p - 0.5) * 60; circ(52 + d, 32 - d * 0.3, 1.6, plus ? C.red : C.blue); text(plus ? 'e⁺' : 'e⁻', 56 + d, 30 - d * 0.3, plus ? C.red : C.blue, 3); circ(52 + d, 52 + d * 0.3, 1, C.green); text(plus ? 'ν' : 'ν̄', 56 + d, 54 + d * 0.3, C.green, 3); }
    text(beta ? (plus ? 'β⁺ decay: a u quark becomes a d' : 'β⁻ decay: a d quark becomes a u') : (plus ? 'proton: u u d' : 'neutron: u d d'), 72, 12, C.ink, 3.2);
    note('charge, baryon number and lepton number are conserved', 86, C.soft, 3);
  });
  def('medical', /^(?!.*(echoes? shifted|blood moving|double shift)).*(acoustic impedance|\bz ?= ?ρ ?c|attenuat|x.ray (image|tube|beam|imaging)|ct scan|computed tomography|ct numbers|beam hardening|\bpet\b|tracer|gamma camera|piezo|coupling gel|\bgel\b|ultrasound|detectors? (around|rotate)|between two detectors|pairs that arrive)/, (t, s) => {
    if (/pet\b|positron|annihilat|fluor|β⁺|detectors? around|between two detectors|pairs/.test(s)) {
      circ(50, 48, 32, null, C.soft, 2); for (let i = 0; i < 24; i++) { const a = i * TAU / 24; rect(50 + Math.cos(a) * 32 - 1.4, 48 + Math.sin(a) * 32 - 1.4, 2.8, 2.8, C.metal); }
      const a = (Math.floor(t / 1.5) * 1.3) % Math.PI, q = (t % 1.5) / 1.5; circ(50, 48, 8, 'rgba(255,143,138,.2)', C.red, 0.4);
      const d = q * 32; line(50, 48, 50 + Math.cos(a) * d, 48 + Math.sin(a) * d, C.yellow, 0.7); line(50, 48, 50 - Math.cos(a) * d, 48 - Math.sin(a) * d, C.yellow, 0.7);
      note('two gamma photons fly apart; the ring catches both', 90, C.ink, 3); return;
    }
    if (/tracer|gamma camera|technetium|contaminated/.test(s)) {   // a tracer inside the body, a gamma camera outside
      path((c) => c.ellipse(50, 62, 34, 14, 0, 0, TAU), C.soft, 0.6); text('patient', 50, 82, C.soft, 3);
      circ(56, 62, 3, 'rgba(255,107,107,.8)'); rect(20, 12, 60, 8, C.metal, null, 0, 1.5); text('gamma camera', 50, 8, C.ink, 3);
      for (let i = 0; i < 4; i++) { const q = cyc(t + i * 0.35, 1.4), x = 56 + (i - 1.5) * 6 * q, y = lerp(60, 21, q); wave(x - 0.1, x + 0.1, y, 0, 3, 0, C.yellow, 0.6); line(56, 60, x, y, `rgba(255,211,107,${0.8 - q * 0.5})`, 0.5); }
      note('the tracer inside gives out gamma rays', 92, C.ink, 3.1); note('that a camera outside the body detects', 98, C.soft, 3); return;
    }
    if (/ultrasound|impedance|gel|piezo|crystal|z ?=/.test(s) && !/attenuat|e to the power|e−μx/.test(s)) {
      rect(10, 10, 14, 10, C.metal, null, 0, 2); rect(8, 20, 18, 2, 'rgba(127,180,255,.5)'); text('gel', 30, 21, C.blue, 2.8, 'left');
      rect(4, 22, 92, 30, 'rgba(255,184,107,.14)'); rect(4, 52, 92, 34, 'rgba(255,255,255,.12)'); text('soft tissue', 92, 30, C.orange, 2.8, 'right'); text('bone', 92, 70, C.ink, 2.8, 'right');
      const q = cyc(t, 2.4), y = q < 0.5 ? lerp(22, 52, q * 2) : lerp(52, 22, (q - 0.5) * 2); arc(17, y, 5, 0.3, Math.PI - 0.3, q < 0.5 ? C.yellow : C.green, 0.7);
      note('the bigger the change in Z = ρc, the stronger the echo', 94, C.ink, 3); return;
    }
    const us = /ultrasound/.test(s);
    rect(4, 40, 10, 20, '#333', C.soft, 0.4); text(us ? 'ultrasound' : 'X-rays', 9, 36, C.soft, 2.8);
    rect(30, 26, 22, 48, 'rgba(255,184,107,.18)'); rect(52, 26, 14, 48, 'rgba(255,255,255,.3)'); text('tissue', 41, 22, C.orange, 2.8); text('bone', 59, 22, C.ink, 2.8);
    const I = (x) => x < 30 ? 1 : x < 52 ? Math.exp(-(x - 30) * 0.03) : x < 66 ? Math.exp(-22 * 0.03) * Math.exp(-(x - 52) * 0.11) : Math.exp(-22 * 0.03 - 14 * 0.11);
    curve((x) => 90 - 30 * I(x), 14, 94, C.yellow, 0.8); text('intensity', 96, 64, C.yellow, 2.6, 'right');
    for (let i = 0; i < 5; i++) { const q = cyc(t + i * 0.2, 1), x = 14 + q * 80; circ(x, 32 + i * 9, 0.9, `rgba(255,211,107,${I(x)})`); }
    formula('I = I₀ e^(−μx)', 8);
  });

  /* ================= stars and the universe ================= */
  def('hrdiag', /red giants|supergiants|giants sit|white dwarfs?|hertzsprung|h.?r diagram|luminosity against temperature|main sequence/, (t) => {
    const x0 = 14, y0 = 82, w = 80, h = 70; axes(x0, y0, w, h, 'temperature (hotter ←)', 'luminosity');
    const R = k.seeded(21), n = Math.min(40, Math.floor(t * 16));
    for (let i = 0; i < 40; i++) { if (i >= n) break; const u = R(), x = x0 + 6 + u * (w - 12), y = y0 - 8 - (1 - u) * (h - 18) + (R() - 0.5) * 8; circ(x, y, 1, u < 0.3 ? C.blue : u < 0.7 ? C.yellow : C.orange); }
    alpha(ph(t, 2, 2.8), () => { for (let i = 0; i < 8; i++) circ(x0 + w - 18 + R() * 12, y0 - h + 12 + R() * 10, 1.8, C.orange); text('giants: cool but huge', x0 + w - 4, y0 - h + 6, C.orange, 3.2, 'right'); });
    alpha(ph(t, 2.8, 3.6), () => { for (let i = 0; i < 6; i++) circ(x0 + 10 + R() * 12, y0 - 10 - R() * 6, 0.8, C.ink); text('white dwarfs: hot but tiny', x0 + 4, y0 - 22, C.ink, 3.2, 'left'); });
    note('L = 4πr²σT⁴: size and temperature together', 96, C.soft, 3);
  });
  const wienNums = memo((s) => { const T = grab(s, /(\d[\d,]*) ?k\b/); if (T == null || !/radiates most strongly|peak|λ ?_?max|lambda max|wien/.test(s)) return null; const l = 2.9e-3 / T; return { T, l: l < 1e-6 ? fmt(l * 1e9, 2) + ' nm' : fmt(l * 1e6, 2) + ' μm' }; });
  def('blackbody', /black.?body|wien|λ ?_?max|lambda max|peak wavelength|stefan|σ ?t⁴|sigma t⁴|4πr²σ|surface temperature(?!.*(venus|planet|falls with distance))|radiates most strongly|fourth power|t to the power 4/, (t, s) => {
    const x0 = 10, y0 = 78, w = 84, h = 62; axes(x0, y0, w, h, 'wavelength', 'intensity');
    const T = 0.7 + 0.5 * (0.5 - 0.5 * Math.cos(t * 0.6)), B = (x, TT) => { const l = (x - x0) / w * 3 + 0.05; return (1 / l ** 5) / (Math.exp(1.4 / (l * TT)) - 1); };
    const norm = B(x0 + (0.29 / 1.2 - 0.05) / 3 * w, 1.2) * 1.05;
    [[0.7, C.red], [1.2, C.blue]].forEach(([TT, col]) => alpha(0.35, () => curve((x) => y0 - Math.min(h, B(x, TT) / norm * h), x0 + 1, x0 + w, col, 0.5)));
    curve((x) => y0 - Math.min(h, B(x, T) / norm * h), x0 + 1, x0 + w, C.yellow, 0.9);
    const lm = x0 + (0.29 / T - 0.05) / 3 * w; line(lm, y0, lm, y0 - Math.min(h, B(lm, T) / norm * h), C.green, 0.4, [1, 1]); text('λmax', lm, y0 + 4, C.green, 2.8);
    const W = wienNums(s);
    if (W) text(W.T + ' K: λmax = 2.9 × 10⁻³ ÷ ' + W.T + ' ≈ ' + W.l, 52, 10, C.ink, 3.1);
    else text('hotter: peak moves to shorter λ, much brighter', 52, 10, C.ink, 3.1);
    formula(/stefan|σ|sigma|4πr²|fourth power|t to the power 4|luminosity/.test(s) ? 'L = 4πr² σ T⁴' : 'λmax T = 2.9 × 10⁻³ m K', 92);
  });
  def('lum', /^(?!.*(recession|hubble|h₀|\bh0\b|magnetic|wire|tesla)).*(luminosity|radiant flux|standard candles?|cepheids?|apparent brightness|w m⁻²|f ?= ?l ?\/ ?4π|i ?= ?p ?\/ ?4π|intensity (falls|drops|is)|spreads? (the same )?power|over a sphere|times fainter)/, (t, s) => {
    circ(10, 46, 5, 'rgba(255,211,107,.9)');
    const s1 = 3 / 26;   // the cone's slope: 3 units out at distance d (26), 6 at 2d (52)
    line(10, 46, 90, 46 - s1 * 80, 'rgba(255,211,107,.3)', 0.4); line(10, 46, 90, 46 + s1 * 80, 'rgba(255,211,107,.3)', 0.4);
    const fa = grab(s, /(\d+) times fainter/);
    if (fa != null) { text('the same luminosity, ' + fa + ' times fainter', 50, 70, C.ink, 3.3); text('flux ∝ 1 ÷ d², so √' + fa + ' = ' + fmt(Math.sqrt(fa), 2) + ' times further', 50, 78, C.green, 3.3, 'center', 600); formula('F = L ÷ 4πd²', 90); return; }
    const q = 0.6 + 0.4 * Math.sin(t * 2);
    rect(34, 43, 6, 6, `rgba(255,211,107,${0.8 * q})`, C.yellow, 0.3); text('d', 37, 36, C.ink, 3.4, 'center', 600); text('1 square', 37, 56, C.soft, 2.8);
    for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) rect(60 + i * 6, 40 + j * 6, 6, 6, `rgba(255,211,107,${0.2 * q})`, C.yellow, 0.3); text('2d', 66, 33, C.ink, 3.4, 'center', 600); text('4 squares', 66, 58, C.soft, 2.8);
    text('the same light over 4× the area: ¼ the flux', 50, 72, C.ink, 3.2);
    formula('F = L ÷ 4πd²', 86);
  });
  def('hubbleplot', /hubble.?s? (law|constant|graph)|v ?= ?h ?0 ?d|v equals h 0d|age of the universe|1 ?\/ ?h ?0|1 over h 0|recession (speed|velocity)|recession speeds|\braisins?\b|rising loaf|every galaxy sees|expanding uniformly|\bh ?₀|h0\b/, (t, s) => {
    if (/raisin|loaf/.test(s)) {   // every gap doubles: the further raisin moves further in the same time
      const g = 1 + ph(cyc(t, 6), 0.1, 0.7), xs = [0, 1, 2, 3];
      rect(6, 30, 88 * (g / 2) + 2, 26, 'rgba(200,149,90,.18)', C.wood, 0.5, 6);
      xs.forEach((d) => circ(12 + d * 13 * g, 43, 2, d ? C.purple : C.yellow));
      const nums = /1 cm/.test(s) && /3 cm/.test(s);
      text(nums ? '1 cm → ' + (g >= 1.99 ? '2 cm' : '…') : 'near: moves a little', 50, 66, C.ink, 3.3); text(nums ? '3 cm → ' + (g >= 1.99 ? '6 cm' : '…') : 'far: moves further', 50, 73, C.ink, 3.3);
      note('speed proportional to distance, from every raisin', 88, C.green, 3.2); return;
    }
    const x0 = 12, y0 = 82, w = 80, h = 66; axes(x0, y0, w, h, 'distance', 'recession speed');
    const R = k.seeded(9), n = Math.min(14, Math.floor(t * 4));
    for (let i = 0; i < 14; i++) { const d = 0.08 + R() * 0.85, v = d * (1 + (R() - 0.5) * 0.25); if (i < n) circ(x0 + d * w, y0 - v * h * 0.9, 1.3, C.purple); }
    alpha(ph(t, 3.8, 4.6), () => { line(x0, y0, x0 + w, y0 - h * 0.9, C.green, 0.6); text('gradient = H₀', x0 + w * 0.55, y0 - h * 0.62, C.green, 3.2, 'right'); });
    formula('v = H₀ d    age ≈ 1 ÷ H₀', 94);
  });
})();
