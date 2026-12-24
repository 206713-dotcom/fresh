/* Elements: exam questions written fresh each time in the style of Cambridge IGCSE Mathematics 0580 (Extended),
   Paper 2 (no calculator, c: 0) and Paper 4 (calculator, c: 1). Each template builds its numbers so the answers come
   out as they would on a real paper, then writes the parts, marks and mark scheme. Original questions: nothing is
   copied from past papers. */
(function () {
  const X = EL.xq, { P, F, fr, sg, sq, tm, lin, th, rd, sig, gcd, big, bigT, p3, f1, f2 } = X.H;
  const xy = 'Type the x- and y-coordinates, separated by a comma.', s3 = 'Give your answer correct to 3 significant figures.', one = 'Give your answer correct to 1 decimal place.', ones = 'Give your answers correct to 1 decimal place.';
  const usd = (v) => { const c = Math.round(v * 100) / 100; return `\\$${Number.isInteger(c) ? c : c.toFixed(2)}`; };
  const mix = (n, d) => { const g = gcd(n, d); n /= g; d /= g; const w = Math.floor(n / d), m = n - w * d; return m === 0 ? String(w) : (w || '') + `\\tfrac{${m}}{${d}}`; };
  const col = (a, b) => `\\begin{pmatrix} ${fr(a)} \\\\ ${fr(b)} \\end{pmatrix}`;
  const table = (rows) => `$$\\begin{array}{|${rows[0].map(() => 'c').join('|')}|}\\hline ${rows.map((x) => x.join(' & ')).join(' \\\\ \\hline ')} \\\\ \\hline\\end{array}$$`;
  /* y = mx + c written out, with no "+ 0" and no "1x" */
  const lineT = (m, c) => `${m === 1 ? '' : m === -1 ? '-' : fr(m)}x${c ? ` ${c < 0 ? '-' : '+'} ${fr(Math.abs(c))}` : ''}`;
  const pad = (v) => { const t = rd(v, 1); return (t < 10 ? '00' : t < 100 ? '0' : '') + t; };
  const mul = (A, B) => { const o = Array(A.length + B.length - 1).fill(0); A.forEach((a, i) => B.forEach((b, j) => (o[i + j] += a * b))); return o; };
  const pe = (cs, v = 'x') => cs.map((c, i) => `(${c})*${v}^${cs.length - 1 - i}`).join('+');
  const sum = (a) => a.reduce((s, v) => s + v, 0);
  const cf1 = (v) => (v === 1 ? '' : v === -1 ? '-' : v);

  /* ---------- Number ---------- */
  const PR = [2, 3, 5, 7], pval = (e) => e.reduce((s, k, i) => s * PR[i] ** k, 1);
  const pfac = (e) => e.map((k, i) => (k ? (k === 1 ? `${PR[i]}` : `${PR[i]}^{${k}}`) : '')).filter(Boolean).join(' \\times ');
  X.add('ig-types', [
    { k: 'a', d: 2, c: 0, g: (r) => {
      const ea = [r.int(1, 3), r.int(0, 2), r.int(0, 1), r.int(0, 1)], eb = [r.int(1, 3), r.int(0, 2), r.int(0, 1), r.int(0, 1)], A = pval(ea), B = pval(eb);
      if (A % B === 0 || B % A === 0 || A < 24 || B < 24 || A > 600 || B > 600) return null;
      const hcf = pval(ea.map((k, i) => Math.min(k, eb[i]))), lcm = pval(ea.map((k, i) => Math.max(k, eb[i]))), list = ea.flatMap((k, i) => Array(k).fill(PR[i]));
      return { q: '', p: [
        { q: `Write ${A} as a product of its prime factors.`, m: 2, n: list, how: 'Type the prime factors separated by commas, repeating any that repeat (for example 2, 2, 3).', a: pfac(ea), ms: [`$${pfac(ea)}$ [B2] (B1 for a correct factor tree or ladder with one slip)`] },
        { q: `Find the highest common factor (HCF) of ${A} and ${B}.`, m: 1, n: [hcf], a: String(hcf), ms: [`$${hcf}$ [B1]`] },
        { q: `Find the lowest common multiple (LCM) of ${A} and ${B}.`, m: 2, n: [lcm], a: String(lcm), ms: [`$${B} = ${pfac(eb)}$, or lists of multiples [M1]`, `$${lcm}$ [A1]`] }] };
    } },
    { k: 'b', d: 3, c: 0, g: (r) => {
      const both = r.int(3, 12), oF = r.int(4, 15), oS = r.int(4, 15), nei = r.int(2, 9), N = both + oF + oS + nei, nF = oF + both, nS = oS + both;
      return { q: `There are ${N} students in a class. ${nF} study French ($F$), ${nS} study Spanish ($S$) and ${nei} study neither language.`, p: [
        { q: `Find the number of students who study both languages.`, m: 2, n: [both], a: String(both), ms: [`$${nF} + ${nS} - (${N} - ${nei})$ [M1]`, `$${both}$ [A1]`] },
        { q: `Find $n(F \\cap S')$.`, m: 1, n: [oF], a: String(oF), ms: [`$${oF}$ [B1] FT their (a)`] },
        { q: `Find $n(F' \\cup S)$.`, m: 1, n: [N - oF], a: String(N - oF), ms: [`$${N - oF}$ [B1] FT their (a)`] },
        { q: `A student who studies Spanish is chosen at random. Find the probability that this student also studies French.`, m: 2, n: [both / nS], a: F(both, nS), ms: [`Denominator $${nS}$ [M1]`, `$${F(both, nS)}$ [A1]`] }] };
    } }
  ]);

  X.add('ig-fdp', [
    { k: 'a', d: 2, c: 0, g: (r) => {
      const w1 = r.int(1, 4), d1 = r.pick([3, 4, 5, 6, 8]), n1 = r.int(1, d1 - 1), w2 = r.int(1, 2), d2 = r.pick([3, 4, 5, 6, 7]), n2 = r.int(1, d2 - 1);
      if (gcd(n1, d1) !== 1 || gcd(n2, d2) !== 1) return null;
      const t1 = w1 * d1 + n1, t2 = w2 * d2 + n2, num = t1 * d2, den = d1 * t2, a = r.int(1, 9), b = r.int(1, 9);
      if (num % den === 0 || a === b || b === 9) return null;
      return { q: '', p: [
        { q: `Without using a calculator, work out $${w1}\\tfrac{${n1}}{${d1}} \\div ${w2}\\tfrac{${n2}}{${d2}}$. Give your answer as a mixed number in its simplest form.`, m: 3, n: [num / den], tol: 1e-7, how: 'Type it as an improper fraction such as 17/6, or as 2+5/6.', a: mix(num, den), ms: [`$\\tfrac{${t1}}{${d1}}$ and $\\tfrac{${t2}}{${d2}}$ [B1]`, `$\\tfrac{${t1}}{${d1}} \\times \\tfrac{${d2}}{${t2}}$ [M1]`, `$${mix(num, den)}$ [A1]`] },
        { q: `Write the recurring decimal $0.${a}\\dot{${b}}$ as a fraction in its simplest form.`, m: 2, n: [(9 * a + b) / 90], tol: 1e-7, how: 'Type a fraction such as 7/18.', a: F(9 * a + b, 90), ms: [`$100x - 10x = ${10 * a + b}.\\dot{${b}} - ${a}.\\dot{${b}}$, or equivalent [M1]`, `$${F(9 * a + b, 90)}$ [A1]`] }] };
    } },
    { k: 'b', d: 3, c: 0, g: (r) => {
      const a = r.int(0, 9), b = r.int(0, 9), c = r.int(1, 9), num = 99 * a + 10 * b + c;
      const p1 = r.int(1, 4), q1 = r.pick([3, 5, 7]), p2 = r.int(1, 3), q2 = r.pick([4, 6, 8]), p3 = r.int(1, 5), q3 = r.pick([6, 8, 9, 10]);
      if (b === c || gcd(p1, q1) !== 1 || gcd(p2, q2) !== 1 || gcd(p3, q3) !== 1 || p1 >= q1 || p2 >= q2 || p3 >= q3) return null;
      const s1 = p1 * q2 + p2 * q1, vn = s1 * q3, vd = q1 * q2 * p3;
      return { q: '', p: [
        { q: `Write $0.${a}\\dot{${b}}\\dot{${c}}$ as a fraction in its simplest form.`, m: 3, n: [num / 990], tol: 1e-7, how: 'Type a fraction such as 61/495.', a: F(num, 990), ms: [`$1000x - 10x = ${100 * a + 10 * b + c}.\\dot{${b}}\\dot{${c}} - ${a}.\\dot{${b}}\\dot{${c}}$, or equivalent [M1]`, `$\\dfrac{${num}}{990}$ [A1]`, `$${F(num, 990)}$ [A1]`] },
        { q: `Without using a calculator, work out $\\left(\\dfrac{${p1}}{${q1}} + \\dfrac{${p2}}{${q2}}\\right) \\div \\dfrac{${p3}}{${q3}}$. Give your answer as a fraction in its simplest form.`, m: 3, n: [vn / vd], tol: 1e-7, how: 'Type a fraction such as 25/12.', a: F(vn, vd), ms: [`$\\dfrac{${s1}}{${q1 * q2}}$ [B1]`, `$\\dfrac{${s1}}{${q1 * q2}} \\times \\dfrac{${q3}}{${p3}}$ [M1]`, `$${F(vn, vd)}$ [A1]`] }] };
    } }
  ]);

  // standard form; pad keeps the zeros of an answer rounded to s significant figures (4.60, not 4.6)
  const stdf = (v, s = 3, pad) => { let e = Math.floor(Math.log10(Math.abs(v))), m = Number((v / 10 ** e).toPrecision(s)); if (Math.abs(m) >= 10) { m = Number((m / 10).toPrecision(s)); e++; } return `${pad ? m.toPrecision(s) : m} \\times 10^{${e}}`; };
  X.add('ig-stdform', [
    { k: 'a', d: 2, c: 0, g: (r) => {
      const b = r.pick([2, 3, 5, 7]), p = r.int(4, 9), q = r.nz(-5, 5), s = r.int(2, 6), k = p + q - s;
      const R = r.pick([2, 3, 4, 5]), nn = r.pick([2, 3]), mm = r.int(1, 3), base = R ** nn;
      if (base > 200 || mm % nn === 0) return null;
      const m1 = r.pick([1.5, 2, 2.5, 3, 4, 5, 6, 8]), m2 = r.pick([1.5, 2, 3, 4, 5, 6, 7]), e1 = r.int(3, 8), e2 = -r.int(2, 9), val = m1 * m2 * 10 ** (e1 + e2);
      return { q: '', p: [
        { q: `$${b}^{${p}} \\times ${b}^{${q}} \\div ${b}^{${s}} = ${b}^{k}$. Find the value of $k$.`, m: 1, n: [k], a: `k = ${k}`, ms: [`$${k}$ [B1]`] },
        { q: `Find the value of $${base}^{-\\frac{${mm}}{${nn}}}$.`, m: 2, n: [1 / R ** mm], tol: 1e-9, how: 'Type a fraction such as 1/16.', a: F(1, R ** mm), ms: [`$\\sqrt${nn === 3 ? '[3]' : ''}{${base}} = ${R}$, or $${base}^{\\frac{${mm}}{${nn}}} = ${R ** mm}$ [M1]`, `$${F(1, R ** mm)}$ [A1]`] },
        { q: `Work out $(${m1} \\times 10^{${e1}}) \\times (${m2} \\times 10^{${e2}})$. Give your answer in standard form.`, m: 2, n: [val], tol: 1e-9, how: 'Type standard form like 2.4 x 10^4.', a: stdf(val, 6), ms: [`$${rd(m1 * m2, 4)} \\times 10^{${e1 + e2}}$ [M1]`, `$${stdf(val, 6)}$ [A1]`] }] };
    } },
    { k: 'b', d: 3, c: 1, g: (r) => {
      const m = rd(r.int(110, 990) / 100, 2), e = -r.int(22, 26), M = r.pick([2, 5, 12, 25, 60, 150]), n = M / (m * 10 ** e);
      const d = rd(r.int(15, 60) / 10, 1), de = r.int(8, 9), t = (d * 10 ** de) / (3 * 10 ** 5) / 60;
      return { q: '', p: [
        { q: `The mass of one atom of an element is $${m} \\times 10^{${e}}$ grams. Calculate the number of atoms in ${M} grams of the element. Give your answer in standard form, correct to 3 significant figures.`, m: 2, n: [n], sf: 3, how: 'Type standard form like 4.81 x 10^23.', a: stdf(n, 3, true), ms: [`$${M} \\div (${m} \\times 10^{${e}})$ [M1]`, `$${stdf(n, 3, true)}$ [A1]`] },
        { q: `Light travels at $3 \\times 10^5$ km per second. The distance from a planet to its star is $${d} \\times 10^{${de}}$ km. Calculate the time, in minutes, that light takes to travel this distance. ${s3}`, m: 3, n: [t], sf: 3, a: `${p3(t)} \\text{ minutes}`, ms: [`$${d} \\times 10^{${de}} \\div (3 \\times 10^5)$ [M1]`, `$\\div 60$ [M1]`, `$${p3(t)}$ [A1]`] }] };
    } }
  ]);

  X.add('ig-accuracy', [
    { k: 'a', d: 2, c: 0, g: (r) => {
      const b1 = r.pick([20, 30, 40, 50, 60, 70, 80, 90]), b2 = r.int(2, 9), b3 = r.pick([0.2, 0.4, 0.5]);
      const x1 = rd(b1 + r.int(-49, 49) / 10, 1), x2 = rd(b2 + r.int(-49, 49) / 100, 2), x3 = rd(b3 + r.int(-49, 49) / 1000, 3), est = rd((b1 * b2) / b3, 6);
      if (!Number.isInteger(est) || x1 === b1 || x2 === b2 || x3 === b3) return null;
      const u = r.pick([1, 5, 10, 0.5]), L = u * r.int(4, 40), lo = rd(L - u / 2, 3), hi = rd(L + u / 2, 3);
      const un = u === 1 ? 'the nearest centimetre' : u === 0.5 ? 'the nearest half centimetre' : `the nearest ${u} centimetres`;
      return { q: '', p: [
        { q: `By rounding each number correct to 1 significant figure, estimate the value of $\\dfrac{${x1} \\times ${x2}}{${x3}}$. Show all your working.`, m: 2, n: [est], tol: 1e-6, a: String(est), ms: [`$\\dfrac{${b1} \\times ${b2}}{${b3}}$ [M1]`, `$${est}$ [A1]`] },
        { q: `The length of a plank is ${L} cm, correct to ${un}. Write down the lower bound and the upper bound of the length.`, m: 2, n: [lo, hi], ord: true, tol: 1e-6, how: 'Type the lower bound, then the upper bound, separated by a comma.', a: `${lo} \\le l < ${hi}`, ms: [`$${lo}$ [B1]`, `$${hi}$ [B1]`] }] };
    } },
    { k: 'b', d: 3, c: 1, g: (r) => {
      const a = r.int(5, 15), b = r.int(3, a - 1), D = 5 * r.int(16, 80), T = Math.round(D / r.int(4, 8));
      if (T < 10) return null;
      const Pmax = 2 * (a + b + 1), Amin = (a - 0.5) * (b - 0.5), vmax = (D + 2.5) / (T - 0.5);
      return { q: '', p: [
        { q: `A rectangle has length ${a} cm and width ${b} cm, both correct to the nearest centimetre. Calculate the upper bound of the perimeter.`, m: 2, n: [Pmax], tol: 1e-6, a: `${Pmax} \\text{ cm}`, ms: [`Uses $${a + 0.5}$ and $${b + 0.5}$ [M1]`, `$${Pmax}$ [A1]`] },
        { q: `Calculate the lower bound of the area of the rectangle.`, m: 2, n: [Amin], tol: 1e-6, a: `${rd(Amin, 4)} \\text{ cm}^2`, ms: [`$${a - 0.5} \\times ${b - 0.5}$ [M1]`, `$${rd(Amin, 4)}$ [A1]`] },
        { q: `A runner runs ${D} m, correct to the nearest 5 metres, in ${T} seconds, correct to the nearest second. Calculate the upper bound of the runner's average speed. ${s3}`, m: 3, n: [vmax], sf: 3, a: `${p3(vmax)} \\text{ m/s}`, ms: [`Uses $${D + 2.5}$ [B1]`, `Uses $${T - 0.5}$ [B1]`, `$\\dfrac{${D + 2.5}}{${T - 0.5}} = ${p3(vmax)}$ [B1]`] }] };
    } }
  ]);

  X.add('ig-ratio', [
    { k: 'a', d: 2, c: 0, g: (r) => {
      const a = r.int(1, 6), b = r.int(1, 6), c = r.int(1, 6); if (gcd(gcd(a, b), c) !== 1 || (a === b && b === c)) return null;
      const k = r.pick([5, 6, 8, 10, 12, 15, 20, 25]), T = k * (a + b + c), top = k * Math.max(a, b, c);
      const v = r.pick([40, 48, 56, 60, 64, 72, 80]), hh = r.int(1, 3), mm = r.pick([15, 30, 45]), D = v * (hh + mm / 60);
      const p = r.int(3, 5), q = p + r.int(1, 3), X0 = p * r.int(2, 9);
      return { q: '', p: [
        { q: `Ana, Ben and Cara share \\$${T} in the ratio ${a} : ${b} : ${c}. Find the largest share.`, m: 2, n: [top], a: `\\$${top}`, ms: [`$${T} \\div ${a + b + c} = ${k}$ [M1]`, `$${top}$ [A1]`] },
        { q: `A train travels ${D} km in ${hh} ${hh === 1 ? 'hour' : 'hours'} ${mm} minutes. Find its average speed in km/h.`, m: 2, n: [v], a: `${v} \\text{ km/h}`, ms: [`$${D} \\div ${rd(hh + mm / 60, 4)}$ [M1]`, `$${v}$ [A1]`] },
        { q: `Increase ${X0} kg in the ratio ${p} : ${q}.`, m: 1, n: [(X0 * q) / p], a: `${fr((X0 * q) / p)} \\text{ kg}`, ms: [`$${X0} \\times \\tfrac{${q}}{${p}} = ${fr((X0 * q) / p)}$ [B1]`] }] };
    } },
    { k: 'b', d: 3, c: 0, g: (r) => {
      const a = r.int(2, 7), b = r.int(2, 7), m = r.int(3, 9), k = r.int(2, 12); if (gcd(a, b) !== 1) return null;
      const G = b * m, g2 = gcd(a * m + k, G), c = (a * m + k) / g2, d = G / g2;
      const L = r.pick([24, 30, 36, 40, 45, 48, 60]), V = rd(r.int(9, 36) / 10, 1), t = rd((V * 1000) / L, 6); if (!Number.isInteger(t)) return null;
      return { q: '', p: [
        { q: `The ratio of boys to girls in a club is ${a} : ${b}. After ${k} more boys join, the ratio becomes ${c} : ${d}. No girls join or leave. Find the number of girls in the club.`, m: 3, n: [G], a: String(G), ms: [`$\\dfrac{${a}x + ${k}}{${b}x} = \\dfrac{${c}}{${d}}$, or equivalent [M1]`, `$${d}(${a}x + ${k}) = ${c * b}x$ [M1]`, `$${G}$ girls [A1]`] },
        { q: `A tank holds ${V} m$^3$ of water. Water drains out at a constant rate of ${L} litres per minute. Find the time, in minutes, taken to empty the full tank. ($1$ m$^3$ = $1000$ litres.)`, m: 2, n: [t], a: `${t} \\text{ minutes}`, ms: [`$${V} \\times 1000 \\div ${L}$ [M1]`, `$${t}$ [A1]`] }] };
    } }
  ]);

  const hm = (t) => `${String(Math.floor(t / 60)).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`;
  X.add('ig-percent', [
    { k: 'a', d: 2, c: 1, g: (r) => {
      const O = r.int(12, 90) * 5, p = r.pick([10, 15, 20, 25, 30, 35, 40]), S = (O * (100 - p)) / 100;
      const P0 = r.int(4, 40) * 100, ir = r.pick([1.5, 2, 2.5, 3, 3.5, 4, 4.5]), yrs = r.int(2, 8), I = (P0 * ir * yrs) / 100;
      const B = r.int(20, 150) * 2, Sp = B + r.int(3, 60) * 2, prof = ((Sp - B) / B) * 100;
      return { q: '', p: [
        { q: `In a sale, all prices are reduced by ${p}%. A coat costs ${usd(S)} in the sale. Find the original price of the coat.`, m: 3, n: [O], dp: 2, a: usd(O), ms: [`$${100 - p}\\%$ of the price is ${usd(S)}, or $${rd(S, 2)} \\div ${(100 - p) / 100}$ [M2]`, `$${O}$ [A1]`] },
        { q: `Ravi invests ${usd(P0)} at a rate of ${ir}% per year simple interest. Find the total interest he receives after ${yrs} years.`, m: 2, n: [I], dp: 2, a: usd(I), ms: [`$\\dfrac{${P0} \\times ${ir} \\times ${yrs}}{100}$ [M1]`, `$${I}$ [A1]`] },
        { q: `A shop buys a phone for ${usd(B)} and sells it for ${usd(Sp)}. Calculate the percentage profit. ${s3}`, m: 2, n: [prof], sf: 3, a: `${p3(prof)}\\%`, ms: [`$\\dfrac{${Sp} - ${B}}{${B}} \\times 100$ [M1]`, `$${p3(prof)}$ [A1]`] }] };
    } },
    { k: 'b', d: 3, c: 1, g: (r) => {
      const P0 = r.int(10, 80) * 100, ir = r.pick([1.8, 2.2, 2.5, 3, 3.5, 4.2, 5]), n = r.int(3, 10), V = P0 * (1 + ir / 100) ** n, T = r.pick([1.5, 2]) * P0;
      let yrs = 0; while (P0 * (1 + ir / 100) ** yrs <= T) yrs++;
      const st = r.int(19 * 60, 23 * 60 + 50), dur = 1440 - st + r.int(15, 300), arr = st + dur - 1440;
      return { q: '', p: [
        { q: `Mia invests ${usd(P0)} at a rate of ${ir}% per year compound interest. Calculate the value of her investment at the end of ${n} years. Give your answer correct to the nearest cent.`, m: 2, n: [rd(V, 2)], dp: 2, a: usd(V), ms: [`$${P0} \\times ${rd(1 + ir / 100, 4)}^{${n}}$ [M1]`, `$${rd(V, 2).toFixed(2)}$ [A1]`] },
        { q: `Find the number of complete years it takes for the value of Mia's investment to first be more than ${usd(T)}.`, m: 2, n: [yrs], a: String(yrs), ms: [`$${P0} \\times ${rd(1 + ir / 100, 4)}^{n} > ${T}$, or trials [M1]`, `$${yrs}$ [A1]`] },
        { q: `A train leaves at ${hm(st)} and arrives at ${hm(arr)} the next day. Find the journey time, in minutes.`, m: 1, n: [dur], a: `${dur} \\text{ minutes}`, ms: [`$${dur}$ [B1]`] }] };
    } }
  ]);

  X.add('ig-growth', [
    { k: 'a', d: 2, c: 1, g: (r) => {
      const C0 = r.int(12, 60) * 500, p = r.pick([8, 10, 12, 15, 18, 20]), n = r.int(2, 6), V = C0 * (1 - p / 100) ** n, pc = (1 - (1 - p / 100) ** n) * 100;
      return { q: `A car cost \\$${bigT(C0)}. Its value decreases by ${p}% each year.`, p: [
        { q: `Calculate the value of the car after ${n} years. Give your answer correct to the nearest dollar.`, m: 2, n: [Math.round(V)], dp: 0, a: `\\$${big(Math.round(V))}`, ms: [`$${C0} \\times ${rd(1 - p / 100, 2)}^{${n}}$ [M1]`, `$${Math.round(V)}$ [A1]`] },
        { q: `Calculate the overall percentage decrease in the value of the car after ${n} years. ${s3}`, m: 2, n: [pc], sf: 3, a: `${p3(pc)}\\%`, ms: [`$1 - ${rd(1 - p / 100, 2)}^{${n}}$, or $\\dfrac{${C0} - ${rd(V, 2)}}{${C0}}$ [M1]`, `$${p3(pc)}$ [A1]`] }] };
    } },
    { k: 'b', d: 3, c: 1, g: (r) => {
      const P0 = r.int(20, 90) * 1000, p = r.pick([1.5, 2, 2.5, 3, 3.5, 4]), Tg = r.pick([1.2, 1.25, 1.5]) * P0;
      let y = 0; while (P0 * (1 + p / 100) ** y <= Tg) y++;
      const V = r.int(20, 95) * 100, g = r.pick([4, 5, 6, 8]), n = r.int(3, 6), O = V / (1 + g / 100) ** n;
      return { q: '', p: [
        { q: `The population of a town is ${bigT(P0)} and increases by ${p}% each year. Find the number of complete years after which the population first becomes greater than ${bigT(Tg)}.`, m: 3, n: [y], a: `${y} \\text{ years}`, ms: [`$${P0} \\times ${rd(1 + p / 100, 4)}^{n}$ [M1]`, `Trial values either side, or logarithms [M1]`, `$${y}$ [A1]`] },
        { q: `The value of a painting increased by ${g}% each year for ${n} years. It is now worth \\$${bigT(V)}. Find its value ${n} years ago. Give your answer correct to the nearest dollar.`, m: 3, n: [Math.round(O)], dp: 0, a: `\\$${big(Math.round(O))}`, ms: [`$${rd(1 + g / 100, 2)}^{${n}}$ seen [M1]`, `$${V} \\div ${rd(1 + g / 100, 2)}^{${n}}$ [M1]`, `$${Math.round(O)}$ [A1]`] }] };
    } }
  ]);

  X.add('ig-surds', [
    { k: 'a', d: 2, c: 0, g: (r) => {
      const b = r.pick([2, 3, 5, 6, 7]), a = r.int(2, 5), c = r.int(2, 6), m = b * r.int(2, 6), p = m / b, s = r.pick([2, 3, 5, 7]), t = r.int(1, 5);
      if (a === c) return null;
      return { q: '', p: [
        { q: `Write $\\sqrt{${a * a * b}} + \\sqrt{${c * c * b}}$ in the form $k\\sqrt{${b}}$.`, m: 2, n: [a + c], a: `${a + c}\\sqrt{${b}}`, ms: [`$${a}\\sqrt{${b}}$ or $${c}\\sqrt{${b}}$ [M1]`, `$${a + c}\\sqrt{${b}}$ [A1]`] },
        { q: `Rationalise the denominator of $\\dfrac{${m}}{\\sqrt{${b}}}$. Give your answer in the form $p\\sqrt{${b}}$. Type $p$.`, m: 2, n: [p], a: `${cf1(p)}\\sqrt{${b}}`, ms: [`$\\dfrac{${m}\\sqrt{${b}}}{${b}}$ [M1]`, `$${cf1(p)}\\sqrt{${b}}$ [A1]`] },
        { q: `Expand and simplify $(\\sqrt{${s}} + ${t})(\\sqrt{${s}} - ${t})$.`, m: 2, n: [s - t * t], a: String(s - t * t), ms: [`$${s} - ${t}\\sqrt{${s}} + ${t}\\sqrt{${s}} - ${t * t}$ [M1]`, `$${s - t * t}$ [A1]`] }] };
    } },
    { k: 'b', d: 3, c: 0, g: (r) => {
      const b = r.pick([2, 3, 5, 6, 7]), a = r.int(1, 6), c = r.int(1, 6), e = r.int(1, 3), P0 = a * c - e * b, Q = c - e * a;
      const [m, n] = r.pick([[2, 1], [3, 1], [5, 1], [5, 2], [6, 1], [6, 2], [7, 1], [7, 2], [10, 1], [10, 3], [11, 3]]), d = m - n * n, t = r.int(1, 4), K = d * t;
      if (Q === 0) return null;
      const qs = `${Q < 0 ? '-' : '+'} ${Math.abs(Q) === 1 ? '' : Math.abs(Q)}\\sqrt{${b}}`;
      return { q: '', p: [
        { q: `Expand and simplify $(${a} + \\sqrt{${b}})(${c} - ${cf1(e)}\\sqrt{${b}})$. Give your answer in the form $p + q\\sqrt{${b}}$.`, m: 3, n: [P0, Q], ord: true, how: 'Type p, then q, separated by a comma.', a: `${P0} ${qs}`, ms: [`Four terms with at least three correct: $${a * c} - ${a * e}\\sqrt{${b}} + ${c}\\sqrt{${b}} - ${e * b}$ [M2]`, `$${P0} ${qs}$ [A1]`] },
        { q: `Rationalise the denominator and simplify $\\dfrac{${K}}{\\sqrt{${m}} + ${n}}$. Give your answer in the form $p + q\\sqrt{${m}}$.`, m: 3, n: [-n * t, t], ord: true, how: 'Type p, then q, separated by a comma.', a: `${cf1(t)}\\sqrt{${m}} - ${n * t}`, ms: [`Multiplies the numerator and denominator by $\\sqrt{${m}} - ${n}$ [M1]`, `Denominator $${m} - ${n * n} = ${d}$ [M1]`, `$${cf1(t)}\\sqrt{${m}} - ${n * t}$ [A1]`] }] };
    } }
  ]);

  /* ---------- Algebra ---------- */
  X.add('ig-manip', [
    { k: 'a', d: 2, c: 0, g: (r) => {
      const p = r.nz(-5, 5), q = r.nz(-5, 5), s = r.nz(-4, 4), cs = mul(mul([1, p], [1, q]), [2, s]), k = r.pick([2, 3, 5]), m = r.int(2, 6), N1 = r.int(51, 89), N2 = 100 - N1;
      return { q: '', p: [
        { q: `Expand and simplify $(x ${sg(p)})(x ${sg(q)})(${P([2, s])})$.`, m: 3, e: pe(cs), a: P(cs), ms: [`Two brackets multiplied correctly, e.g. $${P(mul([1, p], [1, q]))}$ [B1]`, `Correct method for the third bracket [M1]`, `$${P(cs)}$ [A1]`] },
        { q: `Factorise completely $${k}x^2 - ${k * m * m}y^2$.`, m: 2, a: `${k}(x - ${m}y)(x + ${m}y)`, ms: [`$${k}(x^2 - ${m * m}y^2)$ [B1]`, `$${k}(x - ${m}y)(x + ${m}y)$ [B1]`] },
        { q: `Use the difference of two squares to work out $${N1}^2 - ${N2}^2$ without a calculator.`, m: 2, n: [N1 * N1 - N2 * N2], a: String(N1 * N1 - N2 * N2), ms: [`$(${N1} - ${N2})(${N1} + ${N2})$ [M1]`, `$${N1 * N1 - N2 * N2}$ [A1]`] }] };
    } },
    { k: 'b', d: 3, c: 0, g: (r) => {
      const a = r.int(2, 5), b = r.nz(-6, 6), c = r.nz(-4, 4), k = r.int(1, 6), u = r.nz(-7, 7);
      if (b === -a * c || u === 2 * k || u === -2 * k) return null;
      const den = mul([2, u], [1, -k]);
      return { q: '', p: [
        { q: `Make $x$ the subject of the formula $y = \\dfrac{${P([a, b])}}{x ${sg(-c)}}$.`, m: 4, e: `(${c}*y+(${b}))/(y-${a})`, vars: ['y'], a: `x = \\dfrac{${P([c, b], 'y')}}{y - ${a}}`, ms: [`$y(x ${sg(-c)}) = ${P([a, b])}$ [M1]`, `$xy ${sg(-c)}y = ${P([a, b])}$ [M1]`, `$x(y - ${a}) = ${P([c, b], 'y')}$ [M1]`, `$x = \\dfrac{${P([c, b], 'y')}}{y - ${a}}$ [A1]`] },
        { q: `Simplify $\\dfrac{x^2 - ${k * k}}{${P(den)}}$.`, m: 3, e: `(x+${k})/(2*x+(${u}))`, a: `\\dfrac{x + ${k}}{${P([2, u])}}`, ms: [`$(x - ${k})(x + ${k})$ [B1]`, `$(${P([2, u])})(x - ${k})$ [B1]`, `$\\dfrac{x + ${k}}{${P([2, u])}}$ [B1]`] }] };
    } }
  ]);

  X.add('ig-algfrac', [
    { k: 'a', d: 2, c: 0, g: (r) => {
      const a = r.int(1, 5), b = r.nz(-5, 5), c = r.int(1, 5), d = r.nz(-5, 5), k = r.pick([2, 3, 5]), p = r.int(2, 4), q = r.int(2, 3), R = r.int(2, 4), j = r.int(1, 3);
      if (b === d) return null;
      const den = `(${lin('x', -b)})(${lin('x', -d)})`, num = P([a - c, a * d - c * b]);
      return { q: '', p: [
        { q: `Write $\\dfrac{${a}}{${lin('x', -b)}} - \\dfrac{${c}}{${lin('x', -d)}}$ as a single fraction in its simplest form.`, m: 3, e: `${a}/(x+(${b}))-${c}/(x+(${d}))`, a: `\\dfrac{${num}}{${den}}`, ms: [`Common denominator $${den}$ [M1]`, `$${a}(${lin('x', -d)}) - ${c}(${lin('x', -b)})$ [M1]`, `$\\dfrac{${num}}{${den}}$ [A1]`] },
        { q: `Simplify $(${k}x^{${p}})^{${q}}$.`, m: 2, e: `${k ** q}*x^${p * q}`, a: `${k ** q}x^{${p * q}}`, ms: [`$${k ** q}$ [B1]`, `$x^{${p * q}}$ [B1]`] },
        { q: `Simplify $(${R ** 3}x^{${3 * j}})^{\\frac{2}{3}}$.`, m: 2, e: `${R * R}*x^${2 * j}`, a: `${R * R}x^{${2 * j}}`, ms: [`$${R * R}$ [B1]`, `$x^{${2 * j}}$ [B1]`] }] };
    } },
    { k: 'b', d: 3, c: 0, g: (r) => {
      for (let i = 0; i < 300; i++) {
        const a = r.int(1, 6), b = r.int(1, 6), p = r.int(-4, 4), q = r.int(-4, 4); if (p === -q) continue;
        /* a(x + q) + b(x - p) = (x - p)(x + q) */
        const B1 = q - p - a - b, C1 = -p * q - a * q + b * p, D = B1 * B1 - 4 * C1; if (D <= 0) continue;
        const s = Math.round(Math.sqrt(D)); if (s * s !== D || (B1 + s) % 2) continue;
        const x1 = (-B1 - s) / 2, x2 = (-B1 + s) / 2; if ([x1, x2].some((x) => x === p || x === -q)) continue;
        const k = r.int(1, 5), u = r.nz(-6, 6); if (u === k) continue;
        return { q: '', p: [
          { q: `Solve $\\dfrac{${a}}{${lin('x', p)}} + \\dfrac{${b}}{${lin('x', -q)}} = 1$.`, m: 4, n: [x1, x2], how: 'Type both solutions, separated by a comma.', a: `x = ${x1}, \\ x = ${x2}`, ms: [`$${a}(${lin('x', -q)}) + ${b}(${lin('x', p)}) = (${lin('x', p)})(${lin('x', -q)})$ [M1]`, `$${P([1, B1, C1])} = 0$ [A1]`, `Factorises or uses the formula [M1]`, `$${x1}$ and $${x2}$ [A1]`] },
          { q: `Simplify $\\dfrac{${P([1, u - k, -u * k])}}{x^2 - ${k * k}}$.`, m: 3, e: `(x+(${u}))/(x+${k})`, a: `\\dfrac{${lin('x', -u)}}{x + ${k}}`, ms: [`$(${lin('x', -u)})(x - ${k})$ [B1]`, `$(x - ${k})(x + ${k})$ [B1]`, `$\\dfrac{${lin('x', -u)}}{x + ${k}}$ [B1]`] }] };
      }
      return null;
    } }
  ]);

  X.add('ig-linear', [
    { k: 'a', d: 2, c: 0, g: (r) => {
      const x0 = r.int(-6, 9), a = r.int(2, 6), b = r.nz(-5, 5), c = r.int(1, 5); if (a === c) return null;
      const d = a * (x0 - b) - c * x0, X0 = r.int(-4, 6), Y0 = r.int(-4, 6), a1 = r.int(2, 5), b1 = r.int(1, 5), a2 = r.int(2, 6), b2 = r.int(1, 5), c1 = a1 * X0 + b1 * Y0, c2 = a2 * X0 - b2 * Y0;
      return { q: '', p: [
        { q: `Solve $${a}(${lin('x', b)}) = ${cf1(c)}x ${sg(d)}$.`, m: 3, n: [x0], a: `x = ${x0}`, ms: [`$${a}x ${sg(-a * b)}$ [B1]`, `$${a - c}x = ${d + a * b}$ [M1]`, `$x = ${x0}$ [A1]`] },
        { q: `Solve the simultaneous equations. You must show all your working. $$${a1}x + ${cf1(b1)}y = ${c1}$$ $$${a2}x - ${cf1(b2)}y = ${c2}$$`, m: 3, n: [X0, Y0], ord: true, how: 'Type x, then y, separated by a comma.', a: `x = ${X0}, \\ y = ${Y0}`, ms: [`Correct method to eliminate one variable [M1]`, `$x = ${X0}$ [A1]`, `$y = ${Y0}$ [A1]`] }] };
    } },
    { k: 'b', d: 3, c: 0, g: (r) => {
      const A = r.int(6, 15), C0 = r.int(3, A - 1), p = r.int(2, 5), q = r.int(2, 6), s = r.int(1, 4), t = r.int(2, 6); if (p * t === q * s) return null;
      const T1 = p * A + q * C0, T2 = s * A + t * C0, x0 = r.int(-5, 12), b = r.pick([2, 3, 4, 5]), d = r.pick([2, 3, 4, 6]); if (b === d) return null;
      const u = r.int(-2, 4), v = r.int(-2, 4), a = b * u - x0, c = x0 - d * v, e = u - v;
      return { q: '', p: [
        { q: `At a cinema, adult tickets cost \\$$a$ and child tickets cost \\$$c$. ${p} adult tickets and ${q} child tickets cost \\$${T1}. ${s} adult ${s === 1 ? 'ticket' : 'tickets'} and ${t} child tickets cost \\$${T2}. Write down two equations and solve them to find $a$ and $c$.`, m: 4, n: [A, C0], ord: true, how: 'Type a, then c, separated by a comma.', a: `a = ${A}, \\ c = ${C0}`, ms: [`$${p}a + ${q}c = ${T1}$ and $${cf1(s)}a + ${t}c = ${T2}$ [B1]`, `Correct method to eliminate one variable [M1]`, `$a = ${A}$ [A1]`, `$c = ${C0}$ [A1]`] },
        { q: `Solve $\\dfrac{${lin('x', -a)}}{${b}} - \\dfrac{${lin('x', c)}}{${d}} = ${e}$.`, m: 3, n: [x0], a: `x = ${x0}`, ms: [`$${d}(${lin('x', -a)}) - ${b}(${lin('x', c)}) = ${b * d * e}$ [M1]`, `$${d - b}x = ${b * d * e - d * a - b * c}$ [M1]`, `$x = ${x0}$ [A1]`] }] };
    } }
  ]);

  X.add('ig-quadratic', [
    { k: 'a', d: 2, c: 0, g: (r) => {
      const u = r.nz(-7, 7), v = r.nz(-6, 6); if (u % 2 === 0) return null;
      const cs = mul([2, u], [1, v]), b = 2 * r.nz(-5, 5), c = r.int(-12, 12), p = b / 2, q = c - p * p;
      return { q: '', p: [
        { q: `Factorise $${P(cs)}$.`, m: 2, a: `(${P([2, u])})(${lin('x', -v)})`, ms: [`$(${P([2, u])})(${lin('x', -v)})$ [B2] (B1 for two brackets giving two of the three terms)`] },
        { q: `Hence solve $${P(cs)} = 0$.`, m: 1, n: [-u / 2, -v], how: 'Type both solutions, separated by a comma.', a: `x = ${fr(-u / 2)}, \\ x = ${-v}`, ms: [`$${fr(-u / 2)}$ and $${-v}$ [B1] FT their factors`] },
        { q: `Write $${P([1, b, c])}$ in the form $(x + p)^2 + q$.`, m: 2, n: [p, q], ord: true, how: 'Type p, then q, separated by a comma.', a: `(x ${sg(p)})^2 ${sg(q)}`, ms: [`$p = ${p}$ [B1]`, `$q = ${q}$ [B1]`] }] };
    } },
    { k: 'b', d: 3, c: 1, g: (r) => {
      for (let i = 0; i < 200; i++) {
        const a = r.int(1, 6), b = r.int(1, 5), A = r.int(20, 90), B = 2 * a - b, C0 = -(a * b + A), D = B * B - 8 * C0, x1 = (-B - Math.sqrt(D)) / 4, x2 = (-B + Math.sqrt(D)) / 4;
        if (Number.isInteger(x2) || !(2 * x2 - b > 0)) continue;
        const per = 2 * (x2 + a + 2 * x2 - b);
        return { q: `A rectangle has length $(x + ${a})$ cm and width $(2x - ${b})$ cm. Its area is ${A} cm$^2$.`, p: [
          { q: `Show that $${P([2, B, C0])} = 0$.`, m: 2, a: `${P([2, B, C0])} = 0`, ms: [`$(x + ${a})(2x - ${b}) = ${A}$ [M1]`, `$2x^2${tm(B, 'x')} - ${a * b} = ${A}$, leading to the given equation with no errors [A1]`] },
          { q: `Solve the equation $${P([2, B, C0])} = 0$. Show all your working and give your answers correct to 2 decimal places.`, m: 4, n: [x1, x2], dp: 2, how: 'Type both solutions, separated by a comma.', a: `x = ${f2(x1)}, \\ x = ${f2(x2)}`, ms: [`$\\dfrac{-${sq(B)} \\pm \\sqrt{${sq(B)}^2 - 4(2)(${C0})}}{2(2)}$ [M2] (M1 for $\\sqrt{${D}}$)`, `$${f2(x1)}$ [A1]`, `$${f2(x2)}$ [A1]`] },
          { q: `Find the perimeter of the rectangle. ${s3}`, m: 2, n: [per], sf: 3, a: `${p3(per)} \\text{ cm}`, ms: [`$2(${rd(x2 + a, 3)} + ${rd(2 * x2 - b, 3)})$, using the positive solution [M1]`, `$${p3(per)}$ [A1]`] }] };
      }
      return null;
    } }
  ]);

  X.add('ig-ineq', [
    { k: 'a', d: 2, c: 0, g: (r) => {
      const a = r.int(1, 6), c = r.int(1, 6), b = r.int(-9, 9), d = r.int(-9, 9); if (a === c || b === d) return null;
      /* b - ax < d - cx  ⟺  (c - a)x < d - b */
      const k = (d - b) / (c - a), lt = c > a, ans = lt ? Math.ceil(k) - 1 : Math.floor(k) + 1;
      const lo = r.int(-8, 0), hi = lo + r.int(4, 12), m = r.pick([2, 3]), s = r.int(-3, 3), ns = [];
      for (let n = -20; n <= 20; n++) { const v = m * n + s; if (v > lo && v <= hi) ns.push(n); }
      if (!ns.length || ns.length > 7) return null;
      return { q: '', p: [
        { q: `Find the ${lt ? 'largest' : 'smallest'} integer value of $x$ that satisfies $${b} - ${cf1(a)}x < ${d} - ${cf1(c)}x$.`, m: 3, n: [ans], a: String(ans), ms: [`$${c - a}x < ${d - b}$, or equivalent [M1]`, `$x ${lt ? '<' : '>'} ${fr(k)}$ [A1]`, `$${ans}$ [A1]`] },
        { q: `List all the integer values of $n$ that satisfy $${lo} < ${m}n ${sg(s)} \\le ${hi}$.`, m: 2, n: ns, how: 'Type the integers separated by commas.', a: ns.join(', '), ms: [`$${fr((lo - s) / m)} < n \\le ${fr((hi - s) / m)}$ [M1]`, `$${ns.join(', ')}$ [A1]`] }] };
    } },
    { k: 'b', d: 3, c: 0, g: (r) => {
      const p = r.int(-6, 2), q = p + r.int(2, 9), B = -(p + q), C0 = p * q, K = r.int(6, 10), m2 = r.pick([1, 2, 3]), oa = r.int(1, 3), ob = r.int(1, 4);
      let best = -Infinity, bp = null;
      for (let x = 1; x <= K; x++) for (let y = 1; y <= K; y++) if (x + y <= K && y <= m2 * x && oa * x + ob * y > best) { best = oa * x + ob * y; bp = [x, y]; }
      return { q: '', p: [
        { q: `Solve the inequality $${P([1, B, C0])} < 0$.`, m: 3, n: [p, q], ord: true, how: 'The answer has the form p < x < q. Type p, then q, separated by a comma.', a: `${p} < x < ${q}`, ms: [`$(${lin('x', p)})(${lin('x', q)})$ [M1]`, `Critical values $${p}$ and $${q}$ [A1]`, `$${p} < x < ${q}$ [A1]`] },
        { q: `A region $R$ is defined by the inequalities $x \\ge 1$, $y \\ge 1$, $x + y \\le ${K}$ and $y \\le ${cf1(m2)}x$. Find the greatest value of $${cf1(oa)}x + ${cf1(ob)}y$ for points in $R$ with integer coordinates.`, m: 3, n: [best], a: String(best), ms: [`Draws the region, or lists its points with integer coordinates [M1]`, `Tests the point $(${bp})$ [M1]`, `$${best}$ [A1]`] }] };
    } }
  ]);

  X.add('ig-seq', [
    { k: 'a', d: 2, c: 0, g: (r) => {
      const a = r.int(-10, 20), d = r.nz(-7, 9), terms = [0, 1, 2, 3].map((i) => a + i * d), k = r.int(15, 60), T = a + (k - 1) * d;
      return { q: `The first four terms of a sequence are $${terms.join(', \\ ')}$.`, p: [
        { q: `Write down the next term.`, m: 1, n: [a + 4 * d], a: String(a + 4 * d), ms: [`$${a + 4 * d}$ [B1]`] },
        { q: `Find an expression for the $n$th term.`, m: 2, e: `${d}*n+(${a - d})`, vars: ['n'], a: P([d, a - d], 'n'), ms: [`$${cf1(d)}n + k$ for any $k$ [B1]`, `$${P([d, a - d], 'n')}$ [B1]`] },
        { q: `Which term of the sequence is equal to $${T}$?`, m: 2, n: [k], a: `\\text{the ${th(k)} term}`, ms: [`$${P([d, a - d], 'n')} = ${T}$ [M1]`, `$${k}$ [A1]`] }] };
    } },
    { k: 'b', d: 3, c: 0, g: (r) => {
      const A = r.pick([1, 2, 3, -1]), B = r.int(-5, 5), C0 = r.int(-6, 8), u = (n) => A * n * n + B * n + C0, terms = [1, 2, 3, 4, 5].map(u), g0 = r.int(2, 5), rr = r.pick([2, 3]), gt = [0, 1, 2, 3].map((i) => g0 * rr ** i);
      return { q: '', p: [
        { q: `The first five terms of a sequence are $${terms.join(', \\ ')}$. Find an expression for the $n$th term.`, m: 3, e: `${A}*n^2+(${B})*n+(${C0})`, vars: ['n'], a: P([A, B, C0], 'n'), ms: [`Second differences $${2 * A}$ [M1]`, `$${cf1(A)}n^2$ [A1]`, `$${P([A, B, C0], 'n')}$ [A1]`] },
        { q: `Find the 20th term of this sequence.`, m: 1, n: [u(20)], a: String(u(20)), ms: [`$${u(20)}$ [B1] FT their expression`] },
        { q: `The first four terms of another sequence are $${gt.join(', \\ ')}$. Find an expression for the $n$th term.`, m: 2, e: `${g0}*${rr}^(n-1)`, vars: ['n'], a: `${g0} \\times ${rr}^{n-1}`, ms: [`$${rr}^{n-1}$ or $${rr}^{n}$ seen [M1]`, `$${g0} \\times ${rr}^{n-1}$ [A1]`] }] };
    } }
  ]);

  X.add('ig-prop', [
    { k: 'a', d: 2, c: 0, g: (r) => {
      const k = r.pick([2, 3, 4, 5, 0.5]), x1 = r.int(2, 6), y1 = k * x1 * x1, x2 = r.int(2, 10), x3 = r.int(2, 9); if (x2 === x1 || x3 === x1) return null;
      return { q: `$y$ is directly proportional to the square of $x$. When $x = ${x1}$, $y = ${fr(y1)}$.`, p: [
        { q: `Find a formula for $y$ in terms of $x$.`, m: 2, e: `${k}*x^2`, a: `y = ${fr(k)}x^2`, ms: [`$y = kx^2$ [M1]`, `$y = ${fr(k)}x^2$ [A1]`] },
        { q: `Find $y$ when $x = ${x2}$.`, m: 1, n: [k * x2 * x2], a: fr(k * x2 * x2), ms: [`$${fr(k * x2 * x2)}$ [B1] FT their $k$`] },
        { q: `Find the positive value of $x$ when $y = ${fr(k * x3 * x3)}$.`, m: 1, n: [x3], a: String(x3), ms: [`$${x3}$ [B1]`] }] };
    } },
    { k: 'b', d: 3, c: 1, g: (r) => {
      const x1 = r.pick([4, 9, 16, 25, 36]), y1 = r.int(2, 12), k = y1 * Math.sqrt(x1), x2 = r.pick([2.25, 6.25, 12.25, 0.64, 1.44, 20, 50]), y2 = k / Math.sqrt(x2), y3 = r.int(1, 30) / 2, x3 = (k / y3) ** 2, f = r.pick([4, 9, 16, 25]);
      return { q: `$y$ is inversely proportional to the square root of $x$. When $x = ${x1}$, $y = ${y1}$.`, p: [
        { q: `Find $y$ when $x = ${x2}$. Give your answer correct to 3 significant figures if it is not exact.`, m: 3, n: [y2], sf: 3, a: p3(y2), ms: [`$y = \\dfrac{k}{\\sqrt{x}}$ [M1]`, `$k = ${k}$ [A1]`, `$${p3(y2)}$ [A1]`] },
        { q: `Find $x$ when $y = ${y3}$. Give your answer correct to 3 significant figures if it is not exact.`, m: 2, n: [x3], sf: 3, a: p3(x3), ms: [`$\\sqrt{x} = \\dfrac{${k}}{${y3}}$ [M1]`, `$${p3(x3)}$ [A1]`] },
        { q: `$x$ is multiplied by ${f}. Find the number that $y$ is multiplied by.`, m: 1, n: [1 / Math.sqrt(f)], how: 'Type a number or a fraction such as 1/3.', a: F(1, Math.sqrt(f)), ms: [`$${F(1, Math.sqrt(f))}$ [B1]`] }] };
    } }
  ]);

  X.add('ig-practical', [
    { k: 'a', d: 2, c: 0, g: (r) => {
      const V = r.pick([8, 10, 12, 15, 16, 18, 20, 24]), t1 = r.int(2, 8) * 2, t2 = r.int(3, 12) * 5, t3 = r.int(2, 6) * 2, D = V * (t1 / 2 + t2 + t3 / 2);
      return { q: `A car starts from rest and accelerates at a constant rate for ${t1} seconds until its speed is ${V} m/s. It then travels at this speed for ${t2} seconds, and then decelerates at a constant rate, coming to rest after a further ${t3} seconds.`, p: [
        { q: `Find the acceleration during the first ${t1} seconds.`, m: 1, n: [V / t1], sf: 3, a: `${fr(V / t1)} \\text{ m/s}^2`, ms: [`$\\dfrac{${V}}{${t1}} = ${fr(V / t1)}$ [B1]`] },
        { q: `Find the deceleration during the last ${t3} seconds.`, m: 1, n: [V / t3], sf: 3, a: `${fr(V / t3)} \\text{ m/s}^2`, ms: [`$${fr(V / t3)}$ [B1]`] },
        { q: `Find the total distance travelled.`, m: 3, n: [D], a: `${fr(D)} \\text{ m}`, ms: [`Area of one triangle or of the rectangle [M1]`, `Adds three correct areas [M1]`, `$${fr(D)}$ [A1]`] }] };
    } },
    { k: 'b', d: 3, c: 1, g: (r) => {
      const V = r.int(12, 30), t1 = r.int(4, 15), t2 = r.int(10, 40), t3 = r.int(5, 20), D = V * (t1 / 2 + t2 + t3 / 2), T = t1 + t2 + t3, h = r.pick([0.5, 0.25, 0.75]), tt = t1 + t2 + (1 - h) * t3;
      return { q: `A cyclist starts from rest and accelerates uniformly for ${t1} s to a speed of $V$ m/s. She travels at this speed for ${t2} s, then decelerates uniformly to rest in ${t3} s. She travels a total distance of ${D} m.`, p: [
        { q: `Find the value of $V$.`, m: 3, n: [V], a: `V = ${V}`, ms: [`$\\tfrac12(${t1})V + ${t2}V + \\tfrac12(${t3})V$ [M1]`, `$${rd(t1 / 2 + t2 + t3 / 2, 2)}V = ${D}$ [M1]`, `$${V}$ [A1]`] },
        { q: `Find the average speed for the whole journey. ${s3}`, m: 2, n: [D / T], sf: 3, a: `${p3(D / T)} \\text{ m/s}`, ms: [`$${D} \\div ${T}$ [M1]`, `$${p3(D / T)}$ [A1]`] },
        { q: `Find the time after the start at which her speed is ${h * V} m/s while she is slowing down. ${s3}`, m: 2, n: [tt], sf: 3, a: `${p3(tt)} \\text{ s}`, ms: [`Deceleration $\\dfrac{${V}}{${t3}}$, or similar triangles [M1]`, `$${p3(tt)}$ [A1]`] }] };
    } }
  ]);

  X.add('ig-graphs', [
    { k: 'a', d: 2, c: 0, g: (r) => {
      const p = r.int(-4, 1), q = p + 2 * r.int(1, 3), b = -(p + q), c = p * q, f = (x) => x * x + b * x + c, h = (p + q) / 2, xk = r.int(p - 1, q + 1);
      return { q: `The graph of $y = ${P([1, b, c])}$ is drawn for $${p - 1} \\le x \\le ${q + 1}$.`, p: [
        { q: `Find the value of $y$ when $x = ${xk}$.`, m: 1, n: [f(xk)], a: String(f(xk)), ms: [`$${f(xk)}$ [B1]`] },
        { q: `Use the graph to solve $${P([1, b, c])} = 0$.`, m: 2, n: [p, q], how: 'Type both solutions, separated by a comma.', a: `x = ${p}, \\ x = ${q}`, ms: [`$${p}$ [B1]`, `$${q}$ [B1]`] },
        { q: `Write down the equation of the line of symmetry of the graph. It is $x = k$: type $k$.`, m: 1, n: [h], a: `x = ${h}`, ms: [`$x = ${h}$ [B1]`] },
        { q: `Write down the coordinates of the lowest point of the graph.`, m: 1, n: [h, f(h)], ord: true, how: xy, a: `(${h}, ${f(h)})`, ms: [`$(${h}, ${f(h)})$ [B1]`] }] };
    } },
    { k: 'b', d: 3, c: 1, g: (r) => {
      const b = r.int(-4, 2), c = r.int(-4, 3), pp = r.int(-6, 2), qq = r.int(-5, 4), D = pp * pp - 4 * qq; if (D <= 4 || pp === b) return null;
      const m = b - pp, k = c - qq, x1 = (-pp - Math.sqrt(D)) / 2, x2 = (-pp + Math.sqrt(D)) / 2; if (x1 < -5 || x2 > 6 || Number.isInteger(x2)) return null;
      return { q: `The graph of $y = ${P([1, b, c])}$ is drawn for $-5 \\le x \\le 6$.`, p: [
        { q: `By drawing a suitable straight line on the graph, you can solve the equation $${P([1, pp, qq])} = 0$. Find the equation of this line in the form $y = mx + c$.`, m: 2, n: [m, k], ord: true, how: 'Type m, then c, separated by a comma.', a: `y = ${P([m, k])}`, ms: [`$${P([1, b, c])} - (${P([1, pp, qq])})$ [M1]`, `$y = ${P([m, k])}$ [A1]`] },
        { q: `Solve $${P([1, pp, qq])} = 0$, giving your answers correct to 1 decimal place.`, m: 2, n: [x1, x2], dp: 1, how: 'Type both solutions, separated by a comma.', a: `x = ${f1(x1)}, \\ x = ${f1(x2)}`, ms: [`$${f1(x1)}$ [B1]`, `$${f1(x2)}$ [B1]`] }] };
    } }
  ]);

  X.add('ig-diff', [
    { k: 'a', d: 2, c: 0, g: (r) => {
      const p = r.int(-3, 2), q = p + 2 * r.int(1, 3), b = (-3 * (p + q)) / 2, c = 3 * p * q, d = r.int(-8, 8), xk = r.int(-2, 3), y = (x) => x ** 3 + b * x * x + c * x + d, g = (x) => 3 * x * x + 2 * b * x + c;
      return { q: `A curve has equation $y = ${P([1, b, c, d])}$.`, p: [
        { q: `Find $\\dfrac{dy}{dx}$.`, m: 2, e: `3*x^2+(${2 * b})*x+(${c})`, a: P([3, 2 * b, c]), ms: [`Two terms correct [B1]`, `$${P([3, 2 * b, c])}$ [B1]`] },
        { q: `Find the gradient of the curve at the point where $x = ${xk}$.`, m: 1, n: [g(xk)], a: String(g(xk)), ms: [`$${g(xk)}$ [B1] FT their derivative`] },
        { q: `Find the coordinates of the two turning points of the curve. Type the point with the smaller $x$-coordinate first.`, m: 4, n: [p, y(p), q, y(q)], ord: true, how: 'Type x1, y1, x2, y2, separated by commas.', a: `(${p}, ${y(p)}), \\ (${q}, ${y(q)})`, ms: [`$${P([3, 2 * b, c])} = 0$ [M1]`, `$3(${lin('x', p)})(${lin('x', q)}) = 0$ [M1]`, `$x = ${p}$ and $x = ${q}$ [A1]`, `$y = ${y(p)}$ and $y = ${y(q)}$ [A1]`] }] };
    } },
    { k: 'b', d: 3, c: 0, g: (r) => {
      const a = r.nz(-3, 3), b = r.int(-6, 6), c = r.int(-6, 6), x0 = r.nz(-3, 3), m = 2 * a * x0 + b, y0 = a * x0 * x0 + b * x0 + c, k = y0 - m * x0, xt = -b / (2 * a), yt = a * xt * xt + b * xt + c;
      if (x0 === xt) return null;
      return { q: `A curve has equation $y = ${P([a, b, c])}$.`, p: [
        { q: `Find the equation of the tangent to the curve at the point where $x = ${x0}$. Give your answer in the form $y = mx + c$.`, m: 4, e: `${m}*x+(${k})`, a: `y = ${P([m, k])}`, ms: [`$\\dfrac{dy}{dx} = ${P([2 * a, b])}$ [B1]`, `Gradient $${m}$ at $(${x0}, ${y0})$ [B1]`, `$y - ${sq(y0)} = ${m}(x - ${sq(x0)})$ [M1]`, `$y = ${P([m, k])}$ [A1]`] },
        { q: `Find the coordinates of the turning point of the curve.`, m: 2, n: [xt, yt], ord: true, how: xy, a: `\\left(${fr(xt)}, ${fr(yt)}\\right)`, ms: [`$${P([2 * a, b])} = 0$ [M1]`, `$\\left(${fr(xt)}, ${fr(yt)}\\right)$ [A1]`] },
        { q: `Is the turning point a maximum or a minimum? Give a reason.`, m: 1, a: a > 0 ? '\\text{minimum}' : '\\text{maximum}', ms: [`${a > 0 ? 'Minimum' : 'Maximum'}, because $\\dfrac{d^2y}{dx^2} = ${2 * a}$ is ${a > 0 ? 'positive' : 'negative'}, or the gradient changes from ${a > 0 ? 'negative to positive' : 'positive to negative'} [B1]`] }] };
    } }
  ]);

  X.add('ig-func', [
    { k: 'a', d: 2, c: 0, g: (r) => {
      const a = r.int(2, 5), b = r.nz(-7, 7), c = r.nz(-5, 5), base = r.pick([2, 3, 5]), m = r.int(2, 4), xk = r.int(-3, 4);
      return { q: `$f(x) = ${P([a, b])}$, $\\quad g(x) = ${P([1, 0, c])}$, $\\quad h(x) = ${base}^x$`, p: [
        { q: `Find $f(${xk})$.`, m: 1, n: [a * xk + b], a: String(a * xk + b), ms: [`$${a * xk + b}$ [B1]`] },
        { q: `Find $gf(x)$, giving your answer in its simplest form.`, m: 2, e: `(${a}*x+(${b}))^2+(${c})`, a: P([a * a, 2 * a * b, b * b + c]), ms: [`$(${P([a, b])})^2 ${sg(c)}$ [M1]`, `$${P([a * a, 2 * a * b, b * b + c])}$ [A1]`] },
        { q: `Find $f^{-1}(x)$.`, m: 2, e: `(x-(${b}))/${a}`, a: `\\dfrac{${P([1, -b])}}{${a}}`, ms: [`$x = ${a}y ${sg(b)}$, or a correct first step [M1]`, `$\\dfrac{${P([1, -b])}}{${a}}$ [A1]`] },
        { q: `Find $h^{-1}(${base ** m})$.`, m: 1, n: [m], a: String(m), ms: [`$${m}$ [B1]`] }] };
    } },
    { k: 'b', d: 3, c: 0, g: (r) => {
      const a = r.nz(-4, 5), b = r.int(1, 6), k = r.int(-4, 6); if (k + b === 0) return null;
      const xs = 2 / (k + b) - a;
      return { q: `$f(x) = \\dfrac{1}{${lin('x', -a)}}, \\ x \\ne ${-a}$, $\\quad g(x) = ${P([2, -b])}$`, p: [
        { q: `Find $fg(x)$, giving your answer as a single fraction.`, m: 2, e: `1/(2*x+(${a - b}))`, a: `\\dfrac{1}{${P([2, a - b])}}`, ms: [`$\\dfrac{1}{${P([2, -b])} ${sg(a)}}$ [M1]`, `$\\dfrac{1}{${P([2, a - b])}}$ [A1]`] },
        { q: `Find $f^{-1}(x)$.`, m: 2, e: `1/x-(${a})`, a: `\\dfrac{1}{x} ${sg(-a)}`, ms: [`$x = \\dfrac{1}{y ${sg(a)}}$ [M1]`, `$\\dfrac{1}{x} ${sg(-a)}$, or $\\dfrac{${P([-a, 1])}}{x}$ [A1]`] },
        { q: `Solve $gf(x) = ${k}$.`, m: 3, n: [xs], a: `x = ${fr(xs)}`, ms: [`$\\dfrac{2}{${lin('x', -a)}} - ${b} = ${k}$ [M1]`, `$${lin('x', -a)} = ${fr(2 / (k + b))}$ [M1]`, `$x = ${fr(xs)}$ [A1]`] }] };
    } }
  ]);

  /* ---------- Coordinate geometry ---------- */
  const TRI = [[3, 4], [4, 3], [6, 8], [8, 6], [5, 12], [12, 5], [8, 15], [15, 8], [9, 12], [12, 9]];
  X.add('ig-lines', [
    { k: 'a', d: 2, c: 0, g: (r) => {
      const [u, v] = r.pick(TRI), dx = u * r.sign(), dy = v * r.sign(), A = [r.int(-8, 6), r.int(-8, 6)], B = [A[0] + dx, A[1] + dy], M = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2];
      return { q: `$A$ is the point $(${A})$ and $B$ is the point $(${B})$.`, p: [
        { q: `Find the coordinates of the midpoint of $AB$.`, m: 2, n: M, ord: true, how: xy, a: `\\left(${fr(M[0])}, ${fr(M[1])}\\right)`, ms: [`One coordinate correct [B1]`, `$\\left(${fr(M[0])}, ${fr(M[1])}\\right)$ [B1]`] },
        { q: `Find the gradient of $AB$.`, m: 2, n: [dy / dx], a: F(dy, dx), ms: [`$\\dfrac{${B[1]} - ${sq(A[1])}}{${B[0]} - ${sq(A[0])}}$ [M1]`, `$${F(dy, dx)}$ [A1]`] },
        { q: `Find the length of $AB$.`, m: 3, n: [Math.hypot(dx, dy)], a: String(Math.hypot(dx, dy)), ms: [`$${sq(dx)}^2 + ${sq(dy)}^2$ [M1]`, `$\\sqrt{${dx * dx + dy * dy}}$ [M1]`, `$${Math.hypot(dx, dy)}$ [A1]`] }] };
    } },
    { k: 'b', d: 3, c: 1, g: (r) => {
      const A = [r.int(-7, 7), r.int(-7, 7)], B = [r.int(-9, 9), r.int(-9, 9)], dx = B[0] - A[0], dy = B[1] - A[1]; if (!dx || !dy) return null;
      const M = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], L = Math.hypot(dx, dy), m = dy / dx, c = A[1] - m * A[0]; if (Number.isInteger(L)) return null;
      return { q: `$A$ is the point $(${A})$ and $M$ is the point $\\left(${fr(M[0])}, ${fr(M[1])}\\right)$. $M$ is the midpoint of the line $AB$.`, p: [
        { q: `Find the coordinates of $B$.`, m: 2, n: B, ord: true, how: xy, a: `(${B})`, ms: [`One coordinate correct [B1]`, `$(${B})$ [B1]`] },
        { q: `Find the length of $AB$. ${s3}`, m: 3, n: [L], sf: 3, a: p3(L), ms: [`$${sq(dx)}^2 + ${sq(dy)}^2$ [M1]`, `$\\sqrt{${dx * dx + dy * dy}}$ [M1]`, `$${p3(L)}$ [A1]`] },
        { q: `Find the equation of the line $AB$, in the form $y = mx + c$.`, m: 3, e: `${m}*x+(${c})`, a: `y = ${lineT(m, c)}`, ms: [`Gradient $${F(dy, dx)}$ [B1]`, `Substitutes a point into $y = ${fr(m)}x + c$ [M1]`, `$y = ${lineT(m, c)}$ [A1]`] }] };
    } }
  ]);

  X.add('ig-lineq', [
    { k: 'a', d: 2, c: 0, g: (r) => {
      const m = r.nz(-4, 4), c0 = r.int(-8, 8), p = r.int(-5, 5), q = r.int(-9, 9), c = q - m * p, xi = -c / m, A2 = r.int(1, 5), B2 = r.pick([2, 3, 4, 5, 6]), C2 = r.int(1, 12);
      if (c === c0) return null;
      return { q: '', p: [
        { q: `Find the equation of the line that is parallel to $y = ${lineT(m, c0)}$ and passes through the point $(${p}, ${q})$. Give your answer in the form $y = mx + c$.`, m: 2, e: `${m}*x+(${c})`, a: `y = ${lineT(m, c)}`, ms: [`Gradient $${m}$ [B1]`, `$y = ${lineT(m, c)}$ [B1]`] },
        { q: `Find the $x$-coordinate of the point where this line crosses the $x$-axis.`, m: 1, n: [xi], a: fr(xi), ms: [`$${fr(xi)}$ [B1] FT`] },
        { q: `Find the gradient of the line $${cf1(A2)}x + ${B2}y = ${C2}$.`, m: 1, n: [-A2 / B2], a: F(-A2, B2), ms: [`$${F(-A2, B2)}$ [B1]`] }] };
    } },
    { k: 'b', d: 3, c: 0, g: (r) => {
      const A = [r.int(-6, 4), r.int(-6, 4)], B = [A[0] + 2 * r.nz(-4, 4), A[1] + 2 * r.nz(-4, 4)], M = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], dx = B[0] - A[0], dy = B[1] - A[1], mp = -dx / dy, c = M[1] - mp * M[0];
      return { q: `$A$ is the point $(${A})$ and $B$ is the point $(${B})$.`, p: [
        { q: `Find the equation of the perpendicular bisector of $AB$. Give your answer in the form $y = mx + c$.`, m: 4, e: `${mp}*x+(${c})`, a: `y = ${lineT(mp, c)}`, ms: [`Midpoint $(${M})$ [B1]`, `Gradient of $AB$ is $${F(dy, dx)}$ [B1]`, `Perpendicular gradient $${F(-dx, dy)}$ [M1]`, `$y = ${lineT(mp, c)}$ [A1]`] },
        { q: `The perpendicular bisector crosses the $y$-axis at $P$. Find the $y$-coordinate of $P$.`, m: 1, n: [c], a: fr(c), ms: [`$${fr(c)}$ [B1] FT`] }] };
    } }
  ]);

  /* ---------- Geometry and mensuration ---------- */
  X.add('ig-construct', [
    { k: 'a', d: 2, c: 0, g: (r) => {
      const S = r.pick([20000, 25000, 50000, 100000, 200000]), d = rd(r.int(4, 30) / 2, 1), km = (d * S) / 100000, Acm = r.int(2, 12), Akm = Acm * (S / 100000) ** 2, b0 = r.int(1, 35) * 10 + r.int(0, 9), back = (b0 + 180) % 360;
      return { q: `A map is drawn to a scale of $1 : ${big(S)}$.`, p: [
        { q: `The distance between two villages on the map is ${d} cm. Find the actual distance in kilometres.`, m: 2, n: [km], a: `${rd(km, 4)} \\text{ km}`, ms: [`$${d} \\times ${big(S)}$ cm [M1]`, `$${rd(km, 4)}$ [A1]`] },
        { q: `A lake has an area of ${Acm} cm$^2$ on the map. Find the actual area of the lake in km$^2$.`, m: 2, n: [Akm], tol: 1e-6, a: `${rd(Akm, 6)} \\text{ km}^2`, ms: [`$(${S / 100000})^2$ seen, or $${big(S)}^2$ [M1]`, `$${rd(Akm, 6)}$ [A1]`] },
        { q: `The bearing of village $B$ from village $A$ is $${pad(b0)}^\\circ$. Find the bearing of $A$ from $B$.`, m: 1, n: [back], a: `${pad(back)}^\\circ`, ms: [`$${pad(back)}^\\circ$ [B1]`] }] };
    } },
    { k: 'b', d: 3, c: 1, g: (r) => {
      const b0 = r.int(1, 26) * 10, d1 = r.int(5, 40), d2 = r.int(5, 40), turn = r.pick([90, -90]), b2 = (b0 + turn + 360) % 360;
      const D = Math.hypot(d1, d2), ang = (Math.atan2(d2, d1) * 180) / Math.PI, bear = (b0 + (turn > 0 ? ang : -ang) + 360) % 360, back = (bear + 180) % 360;
      return { q: `A ship sails ${d1} km from a port $P$ on a bearing of $${pad(b0)}^\\circ$ to a point $Q$. It then sails ${d2} km on a bearing of $${pad(b2)}^\\circ$ to a point $R$.`, p: [
        { q: `Calculate the distance $PR$. ${s3}`, m: 2, n: [D], sf: 3, a: `${p3(D)} \\text{ km}`, ms: [`Angle $PQR = 90^\\circ$, so $${d1}^2 + ${d2}^2$ [M1]`, `$${p3(D)}$ [A1]`] },
        { q: `Calculate the bearing of $R$ from $P$. ${one}`, m: 3, n: [bear], dp: 1, a: `${pad(bear)}^\\circ`, ms: [`$\\tan^{-1}\\dfrac{${d2}}{${d1}}$ [M1]`, `$${f1(ang)}^\\circ$ [A1]`, `$${pad(bear)}^\\circ$ [A1]`] },
        { q: `Calculate the bearing of $P$ from $R$. ${one}`, m: 1, n: [back], dp: 1, a: `${pad(back)}^\\circ`, ms: [`$${pad(back)}^\\circ$ [B1] FT their bearing`] }] };
    } }
  ]);

  X.add('ig-similar', [
    { k: 'a', d: 2, c: 0, g: (r) => {
      const [aa, bb] = r.pick([[2, 1], [4, 2], [3, 3], [2, 2], [4, 6], [6, 3], [3, 6], [5, 5], [8, 4]]), k = (aa + bb) / aa, DE = r.int(2, 8) * 2, A1 = aa * aa * r.int(1, 4), BC = DE * k, Abig = A1 * k * k, trap = Abig - A1;
      return { q: `In triangle $ABC$, $D$ lies on $AB$ and $E$ lies on $AC$ so that $DE$ is parallel to $BC$. $AD = ${aa}$ cm, $DB = ${bb}$ cm and $DE = ${DE}$ cm.`, p: [
        { q: `Find the length of $BC$.`, m: 2, n: [BC], a: `${fr(BC)} \\text{ cm}`, ms: [`Scale factor $\\dfrac{${aa + bb}}{${aa}}$ [M1]`, `$${fr(BC)}$ [A1]`] },
        { q: `The area of triangle $ADE$ is ${A1} cm$^2$. Find the area of the trapezium $DBCE$.`, m: 3, n: [trap], a: `${fr(trap)} \\text{ cm}^2`, ms: [`$\\left(\\dfrac{${aa + bb}}{${aa}}\\right)^2$ [M1]`, `Area of triangle $ABC = ${fr(Abig)}$ [A1]`, `$${fr(trap)}$ [A1]`] }] };
    } },
    { k: 'b', d: 3, c: 1, g: (r) => {
      const h1 = r.int(6, 15), h2 = h1 + r.int(3, 12), V1 = r.int(20, 900), S2 = r.int(200, 1500), f = r.pick([2, 3]), k = h2 / h1, V2 = V1 * k ** 3, S1 = S2 / k ** 2;
      return { q: `Two bottles are mathematically similar. The smaller bottle has height ${h1} cm and the larger bottle has height ${h2} cm.`, p: [
        { q: `The volume of the smaller bottle is ${V1} cm$^3$. Calculate the volume of the larger bottle. ${s3}`, m: 2, n: [V2], sf: 3, a: `${p3(V2)} \\text{ cm}^3`, ms: [`$${V1} \\times \\left(\\dfrac{${h2}}{${h1}}\\right)^3$ [M1]`, `$${p3(V2)}$ [A1]`] },
        { q: `The surface area of the larger bottle is ${S2} cm$^2$. Calculate the surface area of the smaller bottle. ${s3}`, m: 2, n: [S1], sf: 3, a: `${p3(S1)} \\text{ cm}^2`, ms: [`$${S2} \\div \\left(\\dfrac{${h2}}{${h1}}\\right)^2$ [M1]`, `$${p3(S1)}$ [A1]`] },
        { q: `A third bottle, also similar, has ${f ** 3} times the volume of the smaller bottle. Find its height.`, m: 2, n: [f * h1], a: `${f * h1} \\text{ cm}`, ms: [`$\\sqrt[3]{${f ** 3}} = ${f}$ [M1]`, `$${f * h1}$ [A1]`] }] };
    } }
  ]);

  X.add('ig-angles', [
    { k: 'a', d: 2, c: 0, g: (r) => {
      const n = r.pick([5, 6, 8, 9, 10, 12, 15, 18, 20, 24, 30, 36]), I = 180 - 360 / n, k = r.int(2, 8), m = r.int(5, 12);
      return { q: '', p: [
        { q: `Each interior angle of a regular polygon is $${I}^\\circ$. Find the number of sides of the polygon.`, m: 2, n: [n], a: String(n), ms: [`Exterior angle $${360 / n}^\\circ$ [M1]`, `$${n}$ [A1]`] },
        { q: `Find the sum of the interior angles of a polygon with ${m} sides.`, m: 2, n: [(m - 2) * 180], a: `${(m - 2) * 180}^\\circ`, ms: [`$(${m} - 2) \\times 180$ [M1]`, `$${(m - 2) * 180}$ [A1]`] },
        { q: `Each interior angle of another regular polygon is ${k} times its exterior angle. Find the number of sides of this polygon.`, m: 3, n: [2 * (k + 1)], a: String(2 * (k + 1)), ms: [`$${k}e + e = 180$ [M1]`, `$e = ${fr(180 / (k + 1))}$ [A1]`, `$${2 * (k + 1)}$ [A1]`] }] };
    } },
    { k: 'b', d: 3, c: 0, g: (r) => {
      const x = r.int(14, 19) * 5, p = r.int(1, 8) * 5, q = r.int(1, 8) * 5, s = r.int(1, 8) * 5, t = 540 - 5 * x - p + q - s, ang = [x, x + p, 2 * x - q, x + s, t];
      if (ang.some((a) => a <= 20 || a >= 180)) return null;
      return { q: `The interior angles of a pentagon are $x^\\circ$, $(x + ${p})^\\circ$, $(2x - ${q})^\\circ$, $(x + ${s})^\\circ$ and $${t}^\\circ$.`, p: [
        { q: `Find the value of $x$.`, m: 3, n: [x], a: `x = ${x}`, ms: [`The angles add up to $540^\\circ$ [B1]`, `$5x ${sg(p - q + s + t)} = 540$ [M1]`, `$x = ${x}$ [A1]`] },
        { q: `Find the size of the largest angle of the pentagon.`, m: 1, n: [Math.max(...ang)], a: `${Math.max(...ang)}^\\circ`, ms: [`$${Math.max(...ang)}^\\circ$ [B1] FT their $x$`] }] };
    } }
  ]);

  X.add('ig-circles', [
    { k: 'a', d: 2, c: 0, g: (r) => {
      const t0 = r.int(20, 80), al = r.int(50, 130), be = r.int(25, 80);
      return { q: '', p: [
        { q: `$A$, $B$ and $C$ are points on a circle with centre $O$. Angle $AOB = ${2 * t0}^\\circ$ and $C$ lies on the major arc $AB$. Find angle $ACB$, giving a reason.`, m: 2, n: [t0], a: `${t0}^\\circ`, ms: [`$${t0}$ [B1]`, `The angle at the centre is twice the angle at the circumference [B1]`] },
        { q: `$PQRS$ is a cyclic quadrilateral. Angle $PQR = ${al}^\\circ$. Find angle $PSR$, giving a reason.`, m: 2, n: [180 - al], a: `${180 - al}^\\circ`, ms: [`$${180 - al}$ [B1]`, `Opposite angles of a cyclic quadrilateral add up to $180^\\circ$ [B1]`] },
        { q: `$TA$ is a tangent to a circle at $A$, and $AB$ is a chord. $C$ is a point on the circle on the other side of $AB$ from $T$. Angle $TAB = ${be}^\\circ$. Find angle $ACB$, giving a reason.`, m: 2, n: [be], a: `${be}^\\circ`, ms: [`$${be}$ [B1]`, `Alternate segment theorem [B1]`] }] };
    } },
    { k: 'b', d: 3, c: 0, g: (r) => {
      const ga = r.int(20, 80) * 2, [u, v, w] = r.pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [6, 8, 10], [9, 12, 15]]);
      return { q: `$PA$ and $PB$ are tangents to a circle with centre $O$, touching it at $A$ and $B$. Angle $APB = ${ga}^\\circ$.`, p: [
        { q: `Find angle $AOB$.`, m: 2, n: [180 - ga], a: `${180 - ga}^\\circ`, ms: [`Angle $OAP = 90^\\circ$: the tangent is perpendicular to the radius [B1]`, `$${180 - ga}$ [B1]`] },
        { q: `$C$ is a point on the major arc $AB$. Find angle $ACB$.`, m: 1, n: [(180 - ga) / 2], a: `${(180 - ga) / 2}^\\circ`, ms: [`$${(180 - ga) / 2}$ [B1] FT their (a)`] },
        { q: `A different circle, with centre $O$, has radius ${u} cm. The tangent from a point $T$ touches this circle at $D$, and $OT = ${w}$ cm. Find the length of $TD$.`, m: 2, n: [v], a: `${v} \\text{ cm}`, ms: [`$${w}^2 - ${u}^2$ [M1]`, `$${v}$ [A1]`] },
        { q: `Find the area of triangle $ODT$.`, m: 1, n: [(u * v) / 2], a: `${fr((u * v) / 2)} \\text{ cm}^2`, ms: [`$\\tfrac12 \\times ${u} \\times ${v} = ${fr((u * v) / 2)}$ [B1]`] }] };
    } }
  ]);

  X.add('ig-area', [
    { k: 'a', d: 2, c: 1, g: (r) => {
      const R = r.int(4, 15), t0 = r.int(3, 30) * 10, arc = (2 * Math.PI * R * t0) / 360, A = (Math.PI * R * R * t0) / 360, per = arc + 2 * R, m2 = rd(r.int(12, 95) / 10, 1);
      if (t0 === 180) return null;
      return { q: `A sector of a circle has radius ${R} cm and angle $${t0}^\\circ$.`, p: [
        { q: `Calculate the length of the arc. ${s3}`, m: 2, n: [arc], sf: 3, a: `${p3(arc)} \\text{ cm}`, ms: [`$\\dfrac{${t0}}{360} \\times 2\\pi \\times ${R}$ [M1]`, `$${p3(arc)}$ [A1]`] },
        { q: `Calculate the area of the sector. ${s3}`, m: 2, n: [A], sf: 3, a: `${p3(A)} \\text{ cm}^2`, ms: [`$\\dfrac{${t0}}{360} \\times \\pi \\times ${R}^2$ [M1]`, `$${p3(A)}$ [A1]`] },
        { q: `Calculate the perimeter of the sector. ${s3}`, m: 1, n: [per], sf: 3, a: `${p3(per)} \\text{ cm}`, ms: [`$${p3(per)}$ [B1] FT their arc`] },
        { q: `Change ${m2} m$^2$ into cm$^2$.`, m: 1, n: [m2 * 10000], a: `${big(rd(m2 * 10000, 2))} \\text{ cm}^2`, ms: [`$${big(rd(m2 * 10000, 2))}$ [B1]`] }] };
    } },
    { k: 'b', d: 3, c: 1, g: (r) => {
      const R = r.int(5, 20), t0 = r.int(4, 32) * 5, A = rd((Math.PI * R * R * t0) / 360, 1), L = r.int(8, 40), t2 = r.int(30, 150), R2 = (L * 360) / (2 * Math.PI * t2), s = r.int(5, 20), rc = s / Math.sqrt(Math.PI);
      return { q: '', p: [
        { q: `A sector has area ${A} cm$^2$ and radius ${R} cm. Calculate the angle of the sector, correct to the nearest degree.`, m: 3, n: [t0], dp: 0, a: `${t0}^\\circ`, ms: [`$\\dfrac{\\theta}{360} \\times \\pi \\times ${R}^2 = ${A}$ [M1]`, `$\\theta = \\dfrac{${A} \\times 360}{\\pi \\times ${R * R}}$ [M1]`, `$${t0}$ [A1]`] },
        { q: `A sector has arc length ${L} cm and angle $${t2}^\\circ$. Calculate the radius. ${s3}`, m: 3, n: [R2], sf: 3, a: `${p3(R2)} \\text{ cm}`, ms: [`$\\dfrac{${t2}}{360} \\times 2\\pi r = ${L}$ [M1]`, `$r = \\dfrac{${L} \\times 360}{2\\pi \\times ${t2}}$ [M1]`, `$${p3(R2)}$ [A1]`] },
        { q: `A circle has the same area as a square of side ${s} cm. Calculate the radius of the circle. ${s3}`, m: 2, n: [rc], sf: 3, a: `${p3(rc)} \\text{ cm}`, ms: [`$\\pi r^2 = ${s * s}$ [M1]`, `$${p3(rc)}$ [A1]`] }] };
    } }
  ]);

  X.add('ig-volume', [
    { k: 'a', d: 2, c: 1, g: (r) => {
      const R = r.int(3, 12), h = r.int(5, 25), V = Math.PI * R * R * h, S = 2 * Math.PI * R * R + 2 * Math.PI * R * h, a = r.int(10, 30), b = r.int(10, 30), dep = V / (a * b);
      return { q: `A cylinder has radius ${R} cm and height ${h} cm.`, p: [
        { q: `Calculate the volume of the cylinder. ${s3}`, m: 2, n: [V], sf: 3, a: `${p3(V)} \\text{ cm}^3`, ms: [`$\\pi \\times ${R}^2 \\times ${h}$ [M1]`, `$${p3(V)}$ [A1]`] },
        { q: `Calculate the total surface area of the cylinder. ${s3}`, m: 3, n: [S], sf: 3, a: `${p3(S)} \\text{ cm}^2`, ms: [`$2 \\times \\pi \\times ${R}^2$ [M1]`, `$2 \\times \\pi \\times ${R} \\times ${h}$ [M1]`, `$${p3(S)}$ [A1]`] },
        { q: `The cylinder is full of water. All the water is poured into an empty cuboid tank with a horizontal base ${a} cm by ${b} cm. Calculate the depth of the water in the tank. ${s3}`, m: 2, n: [dep], sf: 3, a: `${p3(dep)} \\text{ cm}`, ms: [`$${sig(V, 4)} \\div (${a} \\times ${b})$ [M1]`, `$${p3(dep)}$ [A1]`] }] };
    } },
    { k: 'b', d: 3, c: 1, g: (r) => {
      const R = r.int(3, 9), h = r.int(R + 2, 20), l = Math.hypot(R, h), V = (Math.PI * R * R * h) / 3 + (2 / 3) * Math.PI * R ** 3, S = Math.PI * R * l + 2 * Math.PI * R * R;
      const Rs = r.int(6, 15), rc = r.int(2, 4), hc = r.int(3, 9), nC = Math.floor((4 * Rs ** 3) / (rc * rc * hc) + 1e-9);
      return { q: `A solid is made from a cone of radius ${R} cm and height ${h} cm on top of a hemisphere of radius ${R} cm. [The volume of a cone is $\\tfrac13\\pi r^2h$ and its curved surface area is $\\pi rl$. The volume of a sphere is $\\tfrac43\\pi r^3$ and its surface area is $4\\pi r^2$.]`, p: [
        { q: `Calculate the total volume of the solid. ${s3}`, m: 3, n: [V], sf: 3, a: `${p3(V)} \\text{ cm}^3`, ms: [`Cone $\\tfrac13\\pi(${R})^2(${h})$ [M1]`, `Hemisphere $\\tfrac23\\pi(${R})^3$ [M1]`, `$${p3(V)}$ [A1]`] },
        { q: `Calculate the slant height of the cone. ${s3}`, m: 2, n: [l], sf: 3, a: `${p3(l)} \\text{ cm}`, ms: [`$\\sqrt{${R}^2 + ${h}^2}$ [M1]`, `$${p3(l)}$ [A1]`] },
        { q: `Calculate the total surface area of the solid. ${s3}`, m: 3, n: [S], sf: 3, a: `${p3(S)} \\text{ cm}^2`, ms: [`$\\pi \\times ${R} \\times ${sig(l, 4)}$ [M1]`, `$2\\pi \\times ${R}^2$ [M1]`, `$${p3(S)}$ [A1]`] },
        { q: `A solid metal sphere of radius ${Rs} cm is melted down and made into cones of radius ${rc} cm and height ${hc} cm. Find the greatest number of complete cones that can be made.`, m: 3, n: [nC], a: String(nC), ms: [`$\\tfrac43\\pi(${Rs})^3$ [M1]`, `$\\div \\tfrac13\\pi(${rc})^2(${hc})$ [M1]`, `$${nC}$ [A1]`] }] };
    } }
  ]);

  /* ---------- Trigonometry ---------- */
  const deg = (x) => (x * 180) / Math.PI, rad = (x) => (x * Math.PI) / 180;
  X.add('ig-pyth', [
    { k: 'a', d: 2, c: 1, g: (r) => {
      const a = r.int(4, 20), b = r.int(4, 20), c = Math.hypot(a, b), ang = deg(Math.atan(b / a)), L = r.int(5, 12), d = rd(r.int(10, (L - 1) * 10) / 10, 1), hh = Math.sqrt(L * L - d * d);
      if (Number.isInteger(c)) return null;
      return { q: '', p: [
        { q: `Triangle $ABC$ has a right angle at $B$. $AB = ${a}$ cm and $BC = ${b}$ cm. Calculate the length of $AC$. ${s3}`, m: 2, n: [c], sf: 3, a: `${p3(c)} \\text{ cm}`, ms: [`$${a}^2 + ${b}^2$ [M1]`, `$${p3(c)}$ [A1]`] },
        { q: `Calculate angle $BAC$. ${one}`, m: 2, n: [ang], dp: 1, a: `${f1(ang)}^\\circ`, ms: [`$\\tan BAC = \\dfrac{${b}}{${a}}$ [M1]`, `$${f1(ang)}$ [A1]`] },
        { q: `A ladder of length ${L} m leans against a vertical wall. The foot of the ladder is on horizontal ground, ${d} m from the wall. Calculate how far up the wall the ladder reaches. ${s3}`, m: 2, n: [hh], sf: 3, a: `${p3(hh)} \\text{ m}`, ms: [`$${L}^2 - ${d}^2$ [M1]`, `$${p3(hh)}$ [A1]`] }] };
    } },
    { k: 'b', d: 3, c: 1, g: (r) => {
      const al = r.int(15, 40), be = al + r.int(8, 30), dd = r.int(20, 120); if (be >= 80) return null;
      const ta = Math.tan(rad(al)), tb = Math.tan(rad(be)), hgt = (dd * ta * tb) / (tb - ta), xb = hgt / tb;
      return { q: `From a point $A$ on horizontal ground, the angle of elevation of the top $T$ of a vertical tower is $${al}^\\circ$. From a point $B$, ${dd} m closer to the foot of the tower along the same straight line, the angle of elevation of $T$ is $${be}^\\circ$.`, p: [
        { q: `Calculate the height of the tower. ${s3}`, m: 4, n: [hgt], sf: 3, a: `${p3(hgt)} \\text{ m}`, ms: [`$h = x\\tan ${be}^\\circ$ [M1]`, `$h = (x + ${dd})\\tan ${al}^\\circ$, or the sine rule in triangle $ABT$ [M1]`, `Eliminates to find $x$ or $h$ [M1]`, `$${p3(hgt)}$ [A1]`] },
        { q: `Calculate the distance from $B$ to the foot of the tower. ${s3}`, m: 1, n: [xb], sf: 3, a: `${p3(xb)} \\text{ m}`, ms: [`$${p3(xb)}$ [B1]`] }] };
    } }
  ]);

  const EXV = [['\\sin 30^\\circ', 0.5], ['\\cos 60^\\circ', 0.5], ['\\tan 45^\\circ', 1], ['\\sin^2 45^\\circ', 0.5], ['\\cos^2 30^\\circ', 0.75], ['\\tan^2 60^\\circ', 3], ['\\tan^2 30^\\circ', 1 / 3], ['\\sin^2 60^\\circ', 0.75], ['\\cos 0^\\circ', 1], ['\\sin 90^\\circ', 1]];
  const EQS = [['\\sin x = \\tfrac12', [30, 150]], ['\\sin x = -\\tfrac12', [210, 330]], ['\\cos x = \\tfrac12', [60, 300]], ['\\cos x = -\\tfrac12', [120, 240]], ['\\tan x = 1', [45, 225]], ['\\tan x = -1', [135, 315]], ['\\tan x = \\sqrt3', [60, 240]], ['2\\sin x = \\sqrt3', [60, 120]], ['2\\cos x = \\sqrt3', [30, 330]], ['\\cos x = -1', [180]]];
  X.add('ig-trigfun', [
    { k: 'a', d: 2, c: 0, g: (r) => {
      const t1 = r.pick(EXV), t2 = r.pick(EXV), t3 = r.pick(EXV), s = r.sign(); if (t1 === t2 || t2 === t3 || t1 === t3) return null;
      const v = t1[1] + s * t2[1] * t3[1], [eq, sols] = r.pick(EQS);
      return { q: '', p: [
        { q: `Without using a calculator, find the exact value of $${t1[0]} ${s < 0 ? '-' : '+'} ${t2[0]} \\times ${t3[0]}$.`, m: 2, n: [v], tol: 1e-7, how: 'Type a number or a fraction such as 5/4.', a: fr(v), ms: [`Two of the values correct [M1]`, `$${fr(v)}$ [A1]`] },
        { q: `Solve $${eq}$ for $0^\\circ \\le x \\le 360^\\circ$.`, m: 2, n: sols, how: 'Type the angles in degrees, separated by commas.', a: sols.map((x) => x + '^\\circ').join(', \\ '), ms: sols.length > 1 ? [`$${sols[0]}^\\circ$ [B1]`, `$${sols[1]}^\\circ$ [B1]`] : [`$${sols[0]}^\\circ$ only [B2]`] }] };
    } },
    { k: 'b', d: 3, c: 1, g: (r) => {
      const fn = r.pick(['sin', 'cos', 'tan']), a = r.int(2, 5), b = r.nz(-4, 4); if (fn !== 'tan' && Math.abs(b) >= a) return null;
      const v = -b / a, d0 = deg(fn === 'sin' ? Math.asin(v) : fn === 'cos' ? Math.acos(v) : Math.atan(v));
      const s = (fn === 'sin' ? [d0, 180 - d0] : fn === 'cos' ? [d0, 360 - d0] : [d0, d0 + 180]).map((x) => ((x % 360) + 360) % 360).sort((x, y) => x - y);
      const A = r.int(2, 6), B = r.pick([2, 3, 4]), K = r.int(1, A - 1) * r.sign();
      return { q: '', p: [
        { q: `Solve the equation $${a}\\${fn} x ${sg(b)} = 0$ for $0^\\circ \\le x \\le 360^\\circ$. ${ones}`, m: 3, n: s, dp: 1, how: 'Type both angles, separated by a comma.', a: s.map((x) => rd(x, 1) + '^\\circ').join(', \\ '), ms: [`$\\${fn} x = ${F(-b, a)}$ [M1]`, `$${f1(s[0])}$ [A1]`, `$${f1(s[1])}$ [A1]`] },
        { q: `For the graph of $y = ${A}\\sin ${B}x$, write down the amplitude and the period, in degrees.`, m: 2, n: [A, 360 / B], ord: true, how: 'Type the amplitude, then the period, separated by a comma.', a: `${A}, \\ ${360 / B}^\\circ`, ms: [`$${A}$ [B1]`, `$${360 / B}^\\circ$ [B1]`] },
        { q: `Write down the number of solutions of $${A}\\sin ${B}x = ${K}$ for $0^\\circ \\le x \\le 360^\\circ$.`, m: 1, n: [2 * B], a: String(2 * B), ms: [`$${2 * B}$ [B1]`] }] };
    } }
  ]);

  X.add('ig-sincos', [
    { k: 'a', d: 2, c: 1, g: (r) => {
      const b = r.int(5, 20), c = r.int(5, 20), A = r.int(25, 140), a = Math.sqrt(b * b + c * c - 2 * b * c * Math.cos(rad(A))), area = 0.5 * b * c * Math.sin(rad(A)), B = deg(Math.acos((a * a + c * c - b * b) / (2 * a * c)));
      return { q: `In triangle $ABC$, $AB = ${c}$ cm, $AC = ${b}$ cm and angle $BAC = ${A}^\\circ$.`, p: [
        { q: `Calculate the length of $BC$. ${s3}`, m: 3, n: [a], sf: 3, a: `${p3(a)} \\text{ cm}`, ms: [`$${b}^2 + ${c}^2 - 2 \\times ${b} \\times ${c} \\cos ${A}^\\circ$ [M2]`, `$${p3(a)}$ [A1]`] },
        { q: `Calculate the area of triangle $ABC$. ${s3}`, m: 2, n: [area], sf: 3, a: `${p3(area)} \\text{ cm}^2`, ms: [`$\\tfrac12 \\times ${b} \\times ${c} \\sin ${A}^\\circ$ [M1]`, `$${p3(area)}$ [A1]`] },
        { q: `Calculate angle $ABC$. ${one}`, m: 3, n: [B], dp: 1, a: `${f1(B)}^\\circ`, ms: [`$\\dfrac{\\sin B}{${b}} = \\dfrac{\\sin ${A}^\\circ}{${sig(a, 4)}}$, or the cosine rule [M2]`, `$${f1(B)}$ [A1]`] }] };
    } },
    { k: 'b', d: 3, c: 1, g: (r) => {
      const a = r.int(4, 15), b = r.int(4, 15), c = r.int(4, 15), s = [a, b, c].sort((x, y) => x - y); if (s[2] >= s[0] + s[1] || (a === b && b === c)) return null;
      const top = deg(Math.acos((s[0] ** 2 + s[1] ** 2 - s[2] ** 2) / (2 * s[0] * s[1]))), area = 0.5 * s[0] * s[1] * Math.sin(rad(top)), hgt = (2 * area) / s[2];
      return { q: `The sides of a triangle are ${a} cm, ${b} cm and ${c} cm.`, p: [
        { q: `Calculate the largest angle of the triangle. ${one}`, m: 4, n: [top], dp: 1, a: `${f1(top)}^\\circ`, ms: [`Uses the angle opposite the longest side, ${s[2]} cm [B1]`, `$\\cos\\theta = \\dfrac{${s[0]}^2 + ${s[1]}^2 - ${s[2]}^2}{2 \\times ${s[0]} \\times ${s[1]}}$ [M2]`, `$${f1(top)}$ [A1]`] },
        { q: `Calculate the area of the triangle. ${s3}`, m: 2, n: [area], sf: 3, a: `${p3(area)} \\text{ cm}^2`, ms: [`$\\tfrac12 \\times ${s[0]} \\times ${s[1]} \\sin ${f1(top)}^\\circ$ [M1]`, `$${p3(area)}$ [A1]`] },
        { q: `Calculate the shortest distance from the longest side to the opposite vertex. ${s3}`, m: 2, n: [hgt], sf: 3, a: `${p3(hgt)} \\text{ cm}`, ms: [`$\\tfrac12 \\times ${s[2]} \\times h = ${sig(area, 4)}$ [M1]`, `$${p3(hgt)}$ [A1]`] }] };
    } }
  ]);

  X.add('ig-3d', [
    { k: 'a', d: 2, c: 1, g: (r) => {
      const l = r.int(4, 15), w = r.int(3, 12), h = r.int(3, 12), ac = Math.hypot(l, w), ag = Math.hypot(l, w, h), ang = deg(Math.atan(h / ac));
      return { q: `$ABCDEFGH$ is a cuboid. The base $ABCD$ is horizontal, and $E$, $F$, $G$ and $H$ are vertically above $A$, $B$, $C$ and $D$. $AB = ${l}$ cm, $BC = ${w}$ cm and $CG = ${h}$ cm.`, p: [
        { q: `Calculate the length of $AC$. ${s3}`, m: 2, n: [ac], sf: 3, a: `${p3(ac)} \\text{ cm}`, ms: [`$${l}^2 + ${w}^2$ [M1]`, `$${p3(ac)}$ [A1]`] },
        { q: `Calculate the length of the diagonal $AG$. ${s3}`, m: 2, n: [ag], sf: 3, a: `${p3(ag)} \\text{ cm}`, ms: [`$${l}^2 + ${w}^2 + ${h}^2$ [M1]`, `$${p3(ag)}$ [A1]`] },
        { q: `Calculate the angle between $AG$ and the base $ABCD$. ${one}`, m: 3, n: [ang], dp: 1, a: `${f1(ang)}^\\circ`, ms: [`Identifies angle $GAC$ [B1]`, `$\\tan GAC = \\dfrac{${h}}{${sig(ac, 4)}}$ [M1]`, `$${f1(ang)}$ [A1]`] }] };
    } },
    { k: 'b', d: 3, c: 1, g: (r) => {
      const s = r.int(4, 14), h = r.int(5, 20), half = (s * Math.SQRT2) / 2, va = Math.hypot(h, half), ea = deg(Math.atan(h / half)), fa = deg(Math.atan(h / (s / 2)));
      return { q: `$VABCD$ is a pyramid with a horizontal square base $ABCD$ of side ${s} cm. The vertex $V$ is vertically above the centre $M$ of the base, and $VM = ${h}$ cm.`, p: [
        { q: `Calculate the length of $AC$. ${s3}`, m: 2, n: [s * Math.SQRT2], sf: 3, a: `${p3(s * Math.SQRT2)} \\text{ cm}`, ms: [`$${s}^2 + ${s}^2$ [M1]`, `$${p3(s * Math.SQRT2)}$ [A1]`] },
        { q: `Calculate the length of the edge $VA$. ${s3}`, m: 2, n: [va], sf: 3, a: `${p3(va)} \\text{ cm}`, ms: [`$${h}^2 + ${sig(half, 4)}^2$ [M1]`, `$${p3(va)}$ [A1]`] },
        { q: `Calculate the angle between the edge $VA$ and the base. ${one}`, m: 2, n: [ea], dp: 1, a: `${f1(ea)}^\\circ`, ms: [`$\\tan VAM = \\dfrac{${h}}{${sig(half, 4)}}$ [M1]`, `$${f1(ea)}$ [A1]`] },
        { q: `Calculate the angle between the face $VBC$ and the base. ${one}`, m: 3, n: [fa], dp: 1, a: `${f1(fa)}^\\circ`, ms: [`Uses the midpoint $N$ of $BC$, with $MN = ${fr(s / 2)}$ [B1]`, `$\\tan VNM = \\dfrac{${h}}{${fr(s / 2)}}$ [M1]`, `$${f1(fa)}$ [A1]`] }] };
    } }
  ]);

  /* ---------- Transformations and vectors ---------- */
  X.add('ig-transform', [
    { k: 'a', d: 2, c: 0, g: (r) => {
      const a = r.int(-6, 6), b = r.int(-6, 6), k = r.int(-3, 4), s = r.pick([2, 3, -2, 0.5]), p = r.int(-3, 3), q = r.int(-3, 3);
      const R = [2 * k - a, b], Ro = [-b, a], E = [p + s * (a - p), q + s * (b - q)];
      return { q: `$P$ is the point $(${a}, ${b})$.`, p: [
        { q: `$P$ is reflected in the line $x = ${k}$. Find the coordinates of its image.`, m: 1, n: R, ord: true, how: xy, a: `(${R.join(', ')})`, ms: [`$(${R.join(', ')})$ [B1]`] },
        { q: `$P$ is rotated $90^\\circ$ anticlockwise about the origin. Find the coordinates of its image.`, m: 1, n: Ro, ord: true, how: xy, a: `(${Ro.join(', ')})`, ms: [`$(${Ro.join(', ')})$ [B1]`] },
        { q: `$P$ is enlarged with scale factor $${fr(s)}$ and centre $(${p}, ${q})$. Find the coordinates of its image.`, m: 2, n: E, ord: true, how: xy, a: `\\left(${E.map(fr).join(', ')}\\right)`, ms: [`The vector from the centre, $\\begin{pmatrix} ${a - p} \\\\ ${b - q} \\end{pmatrix}$, multiplied by $${fr(s)}$ [M1]`, `$\\left(${E.map(fr).join(', ')}\\right)$ [A1]`] }] };
    } },
    { k: 'b', d: 3, c: 0, g: (r) => {
      const A = [r.int(1, 4), r.int(1, 4)], B = [A[0] + r.int(1, 3), A[1]], Cv = [A[0], A[1] + r.int(1, 3)], cx = r.int(-1, 1), cy = r.int(-1, 1), img = [cx - 2 * (A[0] - cx), cy - 2 * (A[1] - cy)], area = ((B[0] - A[0]) * (Cv[1] - A[1])) / 2;
      const [m1, m2, ang] = r.pick([['the $y$-axis', 'the line $y = x$', 90], ['the $x$-axis', 'the line $y = x$', 270], ['the line $y = x$', 'the $y$-axis', 270], ['the line $y = x$', 'the $x$-axis', 90]]);
      return { q: `Triangle $T$ has vertices $A(${A})$, $B(${B})$ and $C(${Cv})$.`, p: [
        { q: `$T$ is enlarged with scale factor $-2$ and centre $(${cx}, ${cy})$. Find the coordinates of the image of $A$.`, m: 2, n: img, ord: true, how: xy, a: `(${img.join(', ')})`, ms: [`The vector from the centre to $A$ multiplied by $-2$ [M1]`, `$(${img.join(', ')})$ [A1]`] },
        { q: `Find the area of the image of $T$ under this enlargement.`, m: 2, n: [area * 4], a: fr(area * 4), ms: [`Area of $T$ is $${fr(area)}$ [B1]`, `$${fr(area)} \\times 4 = ${fr(area * 4)}$ [B1]`] },
        { q: `$T$ is reflected in ${m1}, and the image is then reflected in ${m2}. The result is a single rotation about the origin. Find the angle of this rotation, measured clockwise.`, m: 2, n: [ang], a: `${ang}^\\circ \\text{ clockwise}`, ms: [`Correct image of one vertex after both reflections [M1]`, `$${ang}^\\circ$ clockwise, which is $${360 - ang}^\\circ$ anticlockwise [A1]`] }] };
    } }
  ]);

  const vx = (x, y) => { let s = ''; if (x) s += (x === 1 ? '' : x === -1 ? '-' : fr(x)) + '\\mathbf a'; if (y) s += (s ? (y < 0 ? ' - ' : ' + ') : y < 0 ? '-' : '') + (Math.abs(y) === 1 ? '' : fr(Math.abs(y))) + '\\mathbf c'; return s || '\\mathbf 0'; };
  const coef = 'Type the number of a, then the number of c, separated by a comma.';
  X.add('ig-vectors', [
    { k: 'a', d: 2, c: 0, g: (r) => {
      const [u, v] = r.pick(TRI), sx = u * r.sign(), sy = v * r.sign(), a = [r.int(-6, 6), r.int(-6, 6)], b = [sx - a[0], sy - a[1]], p = r.int(2, 4), q = r.int(2, 4), w = [p * a[0] - q * b[0], p * a[1] - q * b[1]];
      return { q: `$\\mathbf a = ${col(...a)}$ and $\\mathbf b = ${col(...b)}$.`, p: [
        { q: `Find $${p}\\mathbf a - ${q}\\mathbf b$.`, m: 2, n: w, ord: true, how: 'Type the top number, then the bottom number, separated by a comma.', a: col(...w), ms: [`One component correct [B1]`, `$${col(...w)}$ [B1]`] },
        { q: `Find $|\\mathbf a + \\mathbf b|$.`, m: 2, n: [Math.hypot(sx, sy)], a: String(Math.hypot(sx, sy)), ms: [`$\\mathbf a + \\mathbf b = ${col(sx, sy)}$, and Pythagoras [M1]`, `$${Math.hypot(sx, sy)}$ [A1]`] }] };
    } },
    { k: 'b', d: 3, c: 0, g: (r) => {
      const [m, n] = r.pick([[1, 2], [2, 1], [1, 3], [3, 1], [2, 3], [3, 2], [1, 1]]), t = m / (m + n), [p, q] = r.pick([[1, 2], [2, 1], [1, 3], [3, 1], [1, 1], [3, 2]]), s = p / (p + q);
      return { q: `$OABC$ is a parallelogram with $\\overrightarrow{OA} = \\mathbf a$ and $\\overrightarrow{OC} = \\mathbf c$. $M$ is the midpoint of $AB$, and $P$ lies on the diagonal $OB$ with $OP : PB = ${m} : ${n}$.`, p: [
        { q: `Find $\\overrightarrow{OP}$ in terms of $\\mathbf a$ and $\\mathbf c$, in its simplest form.`, m: 2, n: [t, t], ord: true, how: coef, a: vx(t, t), ms: [`$\\overrightarrow{OB} = \\mathbf a + \\mathbf c$ [B1]`, `$${vx(t, t)}$ [B1]`] },
        { q: `Find $\\overrightarrow{PM}$ in terms of $\\mathbf a$ and $\\mathbf c$, in its simplest form.`, m: 2, n: [1 - t, 0.5 - t], ord: true, how: coef, a: vx(1 - t, 0.5 - t), ms: [`$\\overrightarrow{OM} = \\mathbf a + \\tfrac12\\mathbf c$ [B1]`, `$${vx(1 - t, 0.5 - t)}$ [B1]`] },
        { q: `$X$ lies on $CM$ with $CX : XM = ${p} : ${q}$. Find $\\overrightarrow{OX}$ in terms of $\\mathbf a$ and $\\mathbf c$.`, m: 3, n: [s, 1 - s / 2], ord: true, how: coef, a: vx(s, 1 - s / 2), ms: [`$\\overrightarrow{CM} = \\mathbf a - \\tfrac12\\mathbf c$ [B1]`, `$\\mathbf c + ${fr(s)}(\\mathbf a - \\tfrac12\\mathbf c)$ [M1]`, `$${vx(s, 1 - s / 2)}$ [A1]`] }] };
    } }
  ]);

  /* ---------- Probability ---------- */
  X.add('ig-prob', [
    { k: 'a', d: 2, c: 0, g: (r) => {
      const k = r.pick([2, 3]), x = rd(0.05 * r.int(1, 4), 2), rest = rd(1 - (1 + k) * x, 2); if (rest < 0.15) return null;
      const p1 = rd(0.05 * r.int(1, Math.round(rest / 0.05) - 1), 2), p2 = rd(rest - p1, 2), N = r.pick([200, 300, 400, 500, 600]);
      return { q: `A spinner can land on red, blue, green or yellow. The table shows the probabilities. ${table([['\\text{Colour}', '\\text{Probability}'], ['\\text{Red}', p1], ['\\text{Blue}', p2], ['\\text{Green}', 'x'], ['\\text{Yellow}', `${k}x`]])}`, p: [
        { q: `Find the value of $x$.`, m: 2, n: [x], a: String(x), ms: [`$${p1} + ${p2} + x + ${k}x = 1$ [M1]`, `$${x}$ [A1]`] },
        { q: `The spinner is spun ${N} times. Find the expected number of times it lands on yellow.`, m: 1, n: [N * k * x], a: String(rd(N * k * x, 2)), ms: [`$${rd(N * k * x, 2)}$ [B1] FT their $x$`] },
        { q: `Find the probability that the spinner does not land on red.`, m: 1, n: [1 - p1], a: String(rd(1 - p1, 2)), ms: [`$${rd(1 - p1, 2)}$ [B1]`] }] };
    } },
    { k: 'b', d: 3, c: 0, g: (r) => {
      const R = r.int(2, 9), B = r.int(2, 9), K = r.int(1, 12), T = R + B + K, N = r.pick([50, 60, 80, 100, 120, 150, 200]), f = r.int(5, Math.floor(N * 0.6));
      return { q: `A bag contains ${R} red counters and ${B} blue counters only.`, p: [
        { q: `A counter is taken at random. Find the probability that it is red.`, m: 1, n: [R / (R + B)], a: F(R, R + B), ms: [`$${F(R, R + B)}$ [B1]`] },
        { q: `Some green counters are added to the bag. The probability of taking a green counter is now $${F(K, T)}$. Find the number of green counters added.`, m: 3, n: [K], a: String(K), ms: [`$\\dfrac{g}{${R + B} + g} = ${F(K, T)}$ [M1]`, `Rearranges to find $g$ [M1]`, `$${K}$ [A1]`] },
        { q: `In a different bag, a counter is taken and replaced ${N} times, and ${f} of these counters are red. Write down the relative frequency of taking a red counter.`, m: 1, n: [f / N], a: F(f, N), ms: [`$${F(f, N)}$ [B1]`] }] };
    } }
  ]);

  X.add('ig-combined', [
    { k: 'a', d: 2, c: 0, g: (r) => {
      const m = r.int(4, 6), n = r.int(3, 6), s = r.int(4, m + n - 1); let cnt = 0, ev = 0;
      for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) { if (i + j === s) cnt++; if ((i * j) % 2 === 0) ev++; }
      return { q: `Spinner $A$ is numbered 1 to ${m} and spinner $B$ is numbered 1 to ${n}. Both spinners are fair. Both are spun.`, p: [
        { q: `The two numbers are added. Find the probability that the total is ${s}.`, m: 2, n: [cnt / (m * n)], a: F(cnt, m * n), ms: [`$${m * n}$ equally likely outcomes, or a sample space diagram [M1]`, `$${F(cnt, m * n)}$ [A1]`] },
        { q: `The two numbers are multiplied instead. Find the probability that the product is even.`, m: 2, n: [ev / (m * n)], a: F(ev, m * n), ms: [`$1 - P(\\text{both odd})$, or counts the even products [M1]`, `$${F(ev, m * n)}$ [A1]`] }] };
    } },
    { k: 'b', d: 3, c: 0, g: (r) => {
      const R = r.int(3, 9), G = r.int(2, 8), N = R + G, tot = N * (N - 1), rr = R * (R - 1), ex1 = 2 * R * G;
      return { q: `A box contains ${R} red pens and ${G} green pens. Two pens are taken at random, without replacement.`, p: [
        { q: `Find the probability that both pens are red.`, m: 2, n: [rr / tot], a: F(rr, tot), ms: [`$\\dfrac{${R}}{${N}} \\times \\dfrac{${R - 1}}{${N - 1}}$ [M1]`, `$${F(rr, tot)}$ [A1]`] },
        { q: `Find the probability that exactly one of the pens is red.`, m: 3, n: [ex1 / tot], a: F(ex1, tot), ms: [`$\\dfrac{${R}}{${N}} \\times \\dfrac{${G}}{${N - 1}}$ or $\\dfrac{${G}}{${N}} \\times \\dfrac{${R}}{${N - 1}}$ [M1]`, `Adds both orders [M1]`, `$${F(ex1, tot)}$ [A1]`] },
        { q: `Find the probability that at least one of the pens is green.`, m: 2, n: [1 - rr / tot], a: F(tot - rr, tot), ms: [`$1 - ${F(rr, tot)}$ [M1]`, `$${F(tot - rr, tot)}$ [A1]`] }] };
    } }
  ]);

  X.add('ig-condprob', [
    { k: 'a', d: 2, c: 0, g: (r) => {
      const both = r.int(2, 10), oF = r.int(3, 14), oT = r.int(3, 14), nei = r.int(2, 10), N = both + oF + oT + nei, nF = both + oF, nT = both + oT;
      return { q: `In a class of ${N} students, ${nF} play football ($F$), ${nT} play tennis ($T$) and ${both} play both.`, p: [
        { q: `Find the number of students who play neither sport.`, m: 1, n: [nei], a: String(nei), ms: [`$${nei}$ [B1]`] },
        { q: `A student who plays football is chosen at random. Find the probability that this student also plays tennis.`, m: 1, n: [both / nF], a: F(both, nF), ms: [`$${F(both, nF)}$ [B1]`] },
        { q: `A student who does not play tennis is chosen at random. Find the probability that this student plays football.`, m: 2, n: [oF / (N - nT)], a: F(oF, N - nT), ms: [`Denominator $${N - nT}$ [M1]`, `$${F(oF, N - nT)}$ [A1]`] }] };
    } },
    { k: 'b', d: 3, c: 0, g: (r) => {
      const R = r.int(3, 8), G = r.int(3, 8), N = R + G, rr = R * (R - 1), gg = G * (G - 1), tot = N * (N - 1);
      return { q: `A bag contains ${R} red sweets and ${G} green sweets. Ali takes two sweets at random, without replacement.`, p: [
        { q: `Given that the two sweets are the same colour, find the probability that they are both red.`, m: 3, n: [rr / (rr + gg)], a: F(rr, rr + gg), ms: [`$P(\\text{same colour}) = \\dfrac{${rr} + ${gg}}{${tot}}$ [M1]`, `$\\dfrac{P(\\text{both red})}{P(\\text{same colour})}$ [M1]`, `$${F(rr, rr + gg)}$ [A1]`] },
        { q: `Given that at least one of the sweets is red, find the probability that both are red.`, m: 3, n: [rr / (tot - gg)], a: F(rr, tot - gg), ms: [`$P(\\text{at least one red}) = 1 - \\dfrac{${gg}}{${tot}}$ [M1]`, `$\\dfrac{${rr}}{${tot - gg}}$ [M1]`, `$${F(rr, tot - gg)}$ [A1]`] }] };
    } }
  ]);

  /* ---------- Statistics ---------- */
  X.add('ig-averages', [
    { k: 'a', d: 2, c: 1, g: (r) => {
      const w = r.pick([5, 10, 20]), k = r.int(4, 6), f = Array.from({ length: k }, () => r.int(2, 30)), N = sum(f), mids = f.map((_, i) => w * i + w / 2), tot = sum(f.map((x, i) => x * mids[i])), mean = tot / N, cut = r.int(1, k - 1), more = sum(f.slice(cut));
      const rows = [['\\text{Time } (t \\text{ minutes})', '\\text{Frequency}']].concat(f.map((x, i) => [`${w * i} < t \\le ${w * (i + 1)}`, String(x)]));
      return { q: `The table shows the times, $t$ minutes, that ${N} people spent in a shop. ${table(rows)}`, p: [
        { q: `Calculate an estimate of the mean time. ${s3}`, m: 4, n: [mean], sf: 3, a: `${p3(mean)} \\text{ minutes}`, ms: [`Uses the mid-values $${mids.slice(0, 3).join(', ')}, \\ldots$ [M1]`, `$\\sum fx = ${rd(tot, 2)}$ [M1]`, `Divides by $${N}$ [M1]`, `$${p3(mean)}$ [A1]`] },
        { q: `One of these people is chosen at random. Find the probability that they spent more than ${w * cut} minutes in the shop.`, m: 1, n: [more / N], a: F(more, N), ms: [`$${F(more, N)}$ [B1]`] }] };
    } },
    { k: 'b', d: 3, c: 0, g: (r) => {
      for (let i = 0; i < 100; i++) {
        const L0 = Array.from({ length: 7 }, () => r.int(2, 30)), L = [...L0].sort((a, b) => a - b), S = sum(L), x = r.int(2, 15), M = (S + 3 * x) / 9;
        if (!Number.isInteger(M)) continue;
        return { q: `Here is a list of seven numbers: $${L0.join(', \\ ')}$.`, p: [
          { q: `Find the median.`, m: 1, n: [L[3]], a: String(L[3]), ms: [`$${L[3]}$ [B1]`] },
          { q: `Find the range.`, m: 1, n: [L[6] - L[0]], a: String(L[6] - L[0]), ms: [`$${L[6] - L[0]}$ [B1]`] },
          { q: `Two more numbers, $x$ and $2x$, are added to the list. The mean of the nine numbers is ${M}. Find the value of $x$.`, m: 3, n: [x], a: `x = ${x}`, ms: [`The seven numbers add up to $${S}$ [B1]`, `$${S} + 3x = 9 \\times ${M}$ [M1]`, `$x = ${x}$ [A1]`] }] };
      }
      return null;
    } }
  ]);

  const TRAVEL = [['bus', 'by bus'], ['car', 'by car'], ['walk', 'on foot'], ['bike', 'by bicycle'], ['train', 'by train']];
  X.add('ig-charts', [
    { k: 'a', d: 2, c: 0, g: (r) => {
      const N = r.pick([24, 30, 36, 40, 45, 60, 72, 90, 120]), c1 = r.int(1, Math.floor(N / 3)), ang = (c1 * 360) / N, P0 = r.int(6, 30), A0 = r.pick([20, 24, 30, 36, 40, 45, 60, 72, 90]), tot = (P0 * 360) / A0, [, how] = r.pick(TRAVEL);
      if (!Number.isInteger(ang) || !Number.isInteger(tot)) return null;
      return { q: '', p: [
        { q: `${N} students were asked how they travel to school. ${c1} of them travel ${how}. This information is shown in a pie chart. Find the sector angle for the students who travel ${how}.`, m: 2, n: [ang], a: `${ang}^\\circ`, ms: [`$\\dfrac{${c1}}{${N}} \\times 360$ [M1]`, `$${ang}$ [A1]`] },
        { q: `In another pie chart, a sector of angle $${A0}^\\circ$ represents ${P0} people. Find the total number of people shown in this pie chart.`, m: 2, n: [tot], a: String(tot), ms: [`$${P0} \\times \\dfrac{360}{${A0}}$ [M1]`, `$${tot}$ [A1]`] }] };
    } },
    { k: 'b', d: 3, c: 0, g: (r) => {
      const x1 = r.int(1, 4) * 10, x2 = x1 + r.int(2, 5) * 10, m = r.pick([0.5, 1, 1.5, 2, -0.5, -1]), y1 = r.int(25, 70), y2 = y1 + m * (x2 - x1); if (y2 <= 5) return null;
      const c = y1 - m * x1, x3 = r.int(x1 / 10, x2 / 10 - 1) * 10 + 5, y3 = m * x3 + c;
      return { q: `A scatter diagram shows the values of $x$ and $y$ for a group of students. A line of best fit is drawn through the points $(${x1}, ${y1})$ and $(${x2}, ${y2})$.`, p: [
        { q: `What type of correlation does the scatter diagram show?`, m: 1, a: m > 0 ? '\\text{positive}' : '\\text{negative}', ms: [`${m > 0 ? 'Positive' : 'Negative'} [B1]`] },
        { q: `Find the equation of the line of best fit, in the form $y = mx + c$.`, m: 3, e: `${m}*x+(${c})`, a: `y = ${lineT(m, c)}`, ms: [`Gradient $\\dfrac{${y2} - ${y1}}{${x2} - ${x1}}$ [M1]`, `$${fr(m)}$ [A1]`, `$y = ${lineT(m, c)}$ [A1]`] },
        { q: `Use your equation to estimate $y$ when $x = ${x3}$.`, m: 1, n: [y3], a: fr(y3), ms: [`$${fr(y3)}$ [B1] FT their equation`] }] };
    } }
  ]);

  X.add('ig-cumfreq', [
    { k: 'a', d: 2, c: 0, g: (r) => {
      const w = r.pick([10, 20]), s0 = r.pick([0, 20, 40]), f = Array.from({ length: 5 }, () => r.int(3, 40)), cf = f.map((_, i) => sum(f.slice(0, i + 1))), N = cf[4], j = r.int(1, 4), over = N - cf[j - 1];
      const rows = [['\\text{Mass } (m \\text{ grams})', '\\text{Frequency}']].concat(f.map((x, i) => [`${s0 + w * i} < m \\le ${s0 + w * (i + 1)}`, String(x)]));
      return { q: `The masses of ${N} apples are shown in the table. ${table(rows)}`, p: [
        { q: `Find the cumulative frequencies for $m \\le ${s0 + w}$, $m \\le ${s0 + 2 * w}$, and so on up to $m \\le ${s0 + 5 * w}$.`, m: 2, n: cf, ord: true, how: 'Type the five cumulative frequencies in order, separated by commas.', a: cf.join(', '), ms: [`At least three correct [B1]`, `$${cf.join(', ')}$ [B1]`] },
        { q: `How many apples have a mass of more than ${s0 + w * j} grams?`, m: 1, n: [over], a: String(over), ms: [`$${N} - ${cf[j - 1]} = ${over}$ [B1]`] },
        { q: `An apple is chosen at random. Find the probability that its mass is ${s0 + w * j} grams or less.`, m: 1, n: [cf[j - 1] / N], a: F(cf[j - 1], N), ms: [`$${F(cf[j - 1], N)}$ [B1]`] }] };
    } },
    { k: 'b', d: 3, c: 0, g: (r) => {
      const w = 10, s0 = r.pick([0, 10, 20, 30]), k = 6, f = Array.from({ length: k }, () => r.int(4, 30)), cf = f.map((_, i) => sum(f.slice(0, i + 1))), N = cf[k - 1];
      const at = (c) => { let prev = 0; for (let i = 0; i < k; i++) { if (cf[i] >= c) return s0 + w * i + (w * (c - prev)) / f[i]; prev = cf[i]; } return s0 + k * w; };
      const med = at(N / 2), q1 = at(N / 4), q3 = at((3 * N) / 4);
      const rows = [['\\text{Height } (h \\text{ cm})', '\\text{Cumulative frequency}']].concat(cf.map((x, i) => [`h \\le ${s0 + w * (i + 1)}`, String(x)]));
      return { q: `The cumulative frequency table shows the heights of ${N} plants. All the heights are more than ${s0} cm. A cumulative frequency curve is drawn from the table. ${table(rows)}`, p: [
        { q: `Use the curve to estimate the median height.`, m: 2, n: [med], pm: 1, a: `${f1(med)} \\text{ cm}`, ms: [`Reads the curve at a cumulative frequency of $${N / 2}$ [M1]`, `$${f1(med)}$, allowing $\\pm 1$ [A1]`] },
        { q: `Use the curve to estimate the interquartile range.`, m: 2, n: [q3 - q1], pm: 1.5, a: `${f1(q3 - q1)} \\text{ cm}`, ms: [`Reads at $${N / 4}$ and $${(3 * N) / 4}$, giving about $${f1(q1)}$ and $${f1(q3)}$ [M1]`, `$${f1(q3 - q1)}$, allowing $\\pm 1.5$ [A1]`] }] };
    } }
  ]);

  X.add('ig-histo', [
    { k: 'a', d: 2, c: 0, g: (r) => {
      const ws = r.pick([[10, 10, 20, 30, 30], [5, 5, 10, 20, 40], [10, 20, 20, 40, 10], [20, 10, 10, 20, 40]]), s0 = r.pick([0, 10, 20]), fd = ws.map(() => r.int(1, 12) / 2), f = ws.map((w, i) => w * fd[i]);
      if (f.some((x) => !Number.isInteger(x) || x < 2)) return null;
      const ed = [s0]; ws.forEach((w) => ed.push(ed[ed.length - 1] + w));
      const rows = [['\\text{Time } (t \\text{ seconds})', '\\text{Frequency}']].concat(ws.map((w, i) => [`${ed[i]} < t \\le ${ed[i + 1]}`, String(f[i])]));
      return { q: `The table shows the times taken by some students to solve a puzzle. ${table(rows)}`, p: [
        { q: `A histogram is drawn to show this information. Find the frequency density of each class, in order.`, m: 3, n: fd, ord: true, how: 'Type the five frequency densities in order, separated by commas.', a: fd.map(fr).join(', '), ms: [`Frequency $\\div$ class width [M1]`, `At least three correct [A1]`, `$${fd.map(fr).join(', ')}$ [A1]`] },
        { q: `Find the number of students who took more than ${ed[2]} seconds.`, m: 1, n: [sum(f.slice(2))], a: String(sum(f.slice(2))), ms: [`$${sum(f.slice(2))}$ [B1]`] }] };
    } },
    { k: 'b', d: 3, c: 1, g: (r) => {
      const ws = r.pick([[10, 10, 20, 20, 40], [20, 20, 10, 30, 40], [5, 15, 20, 20, 40]]), fd = ws.map(() => r.int(2, 30) / 10), f = ws.map((w, i) => rd(w * fd[i], 6)), j = r.int(2, 4);
      if (f.some((x) => !Number.isInteger(x) || x < 1) || f[j - 1] % 2) return null;
      const ed = [0]; ws.forEach((w) => ed.push(ed[ed.length - 1] + w));
      const N = sum(f), mids = ws.map((w, i) => ed[i] + w / 2), tot = sum(f.map((x, i) => x * mids[i])), mean = tot / N, X0 = ed[j] - ws[j - 1] / 2, est = sum(f.slice(j)) + f[j - 1] / 2;
      const rows = [['\\text{Length } (l \\text{ cm})', '\\text{Frequency density}']].concat(ws.map((w, i) => [`${ed[i]} < l \\le ${ed[i + 1]}`, String(fd[i])]));
      return { q: `The lengths of some fish are shown in a histogram. The table gives the height (frequency density) of each bar. ${table(rows)}`, p: [
        { q: `Find the number of fish in each class, in order.`, m: 2, n: f, ord: true, how: 'Type the five frequencies in order, separated by commas.', a: f.join(', '), ms: [`Frequency density $\\times$ class width [M1]`, `$${f.join(', ')}$ [A1]`] },
        { q: `Calculate an estimate of the mean length. ${s3}`, m: 3, n: [mean], sf: 3, a: `${p3(mean)} \\text{ cm}`, ms: [`Uses the mid-values [M1]`, `$\\dfrac{${rd(tot, 2)}}{${N}}$ [M1]`, `$${p3(mean)}$ [A1]`] },
        { q: `Estimate the number of fish longer than ${X0} cm.`, m: 2, n: [est], a: String(est), ms: [`Half of the class $${ed[j - 1]} < l \\le ${ed[j]}$, which is $${f[j - 1] / 2}$ [M1]`, `$${est}$ [A1]`] }] };
    } }
  ]);
})();
