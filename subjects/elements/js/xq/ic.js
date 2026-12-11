/* Elements: exam questions written fresh each time in the style of Cambridge IGCSE Mathematics 0580 (Core),
   Paper 1 (no calculator, c: 0) and Paper 3 (calculator, c: 1). Each template builds its numbers so the answers come
   out as they would on a real paper, then writes the parts, marks and mark scheme. Core content only (C1.1–C9.5).
   Original questions: nothing is copied from past papers. Helpers: X.H in js/el-q.js. */
(function () {
  const X = EL.xq, { F, fr, sg, sq, tm, lin, th, rd, sig, gcd, big, bigT, p3, f1, f2 } = X.H;
  const xy = 'Type the x- and y-coordinates, separated by a comma.', s3 = 'Give your answer correct to 3 significant figures.', one = 'Give your answer correct to 1 decimal place.';
  const usd = (v) => { const c = Math.round(v * 100) / 100; return `\\$${Number.isInteger(c) ? c : c.toFixed(2)}`; };
  const col = (a, b) => `\\begin{pmatrix} ${fr(a)} \\\\ ${fr(b)} \\end{pmatrix}`;
  const table = (rows) => `$$\\begin{array}{|${rows[0].map(() => 'c').join('|')}|}\\hline ${rows.map((x) => x.join(' & ')).join(' \\\\ \\hline ')} \\\\ \\hline\\end{array}$$`;
  const lineT = (m, c) => `${m === 1 ? '' : m === -1 ? '-' : fr(m)}x${c ? ` ${c < 0 ? '-' : '+'} ${fr(Math.abs(c))}` : ''}`;
  const sum = (a) => a.reduce((s, v) => s + v, 0);

  /* ---------- Number (C1.1–C1.16) ---------- */
  {
    const PRA = [2, 3, 5, 7], pvalA = (e) => e.reduce((s, k, i) => s * PRA[i] ** k, 1);
    const pfacA = (e) => e.map((k, i) => (k ? (k === 1 ? `${PRA[i]}` : `${PRA[i]}^{${k}}`) : '')).filter(Boolean).join(' \\times ');
    const shufA = (r, a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
    const pad2A = (n) => String(n).padStart(2, '0');
    const c24 = (t) => { t = ((t % 1440) + 1440) % 1440; return `${pad2A(Math.floor(t / 60))} ${pad2A(t % 60)}`; };
    const c12 = (t) => { t = ((t % 1440) + 1440) % 1440; const h = Math.floor(t / 60), m = t % 60; return `${h % 12 === 0 ? 12 : h % 12}.${pad2A(m)} ${h < 12 ? 'a.m.' : 'p.m.'}`; };
    const hmT = (mins) => { const h = Math.floor(mins / 60), m = mins % 60; return [h ? `${h} h` : '', m || !h ? `${m} min` : ''].filter(Boolean).join(' '); };
    const hmX = (mins) => `\\text{${hmT(mins)}}`;
    const clockHowA = 'Type the hour and the minutes of the 24-hour time, separated by a comma (for example 15, 05).';
    const hmHowA = 'Type the hours and the minutes, separated by a comma (for example 3, 25).';
    const ratioHowA = 'Type the numbers of the ratio in order, separated by commas.';
    const sfHowA = 'Type standard form like 2.4 x 10^4.';
    const mA = (v) => { const c = Math.round(v * 100) / 100; return Number.isInteger(c) ? String(c) : c.toFixed(2); };
    const bT = (n) => (n < 10000 ? String(n) : bigT(n)), bX = (n) => (n < 10000 ? String(n) : big(n));
    const cA = (v) => (Math.round(v * 100) / 100).toFixed(2);
    const stdA = (v, s) => { let e = Math.floor(Math.log10(Math.abs(v)) + 1e-12), m = v / 10 ** e; m = s ? Number(m.toPrecision(s)) : rd(m, 8); if (m >= 10) { m /= 10; e++; } return `${s ? m.toPrecision(s) : m} \\times 10^{${e}}`; };

    /* C1.1–C1.2 */
    X.add('ic-types', [
      { k: 'c', d: 1, c: 0, g: (r) => {
        const p = r.pick([13, 17, 19, 23, 29, 31, 37, 41]), s = r.pick([16, 25, 36, 49, 81, 100, 121, 144]), cu = r.pick([8, 27, 125, 1000]), ir = r.pick([2, 3, 5, 6, 7, 10]), ng = -r.int(2, 9);
        const [fa, fb] = r.pick([[2, 3], [3, 4], [2, 5], [4, 5], [3, 7], [5, 8]]);
        const list = shufA(r, [String(p), String(s), String(cu), `\\sqrt{${ir}}`, String(ng), `\\tfrac{${fa}}{${fb}}`]);
        return { q: `Here is a list of numbers: $${list.join(',\\quad ')}$. From the list, write down`, p: [
          { q: 'a prime number,', m: 1, n: [p], a: String(p), ms: [`$${p}$ [B1]`] },
          { q: 'a square number,', m: 1, n: [s], a: String(s), ms: [`$${s}$ [B1]`] },
          { q: 'a cube number,', m: 1, n: [cu], a: String(cu), ms: [`$${cu}$ [B1]`] },
          { q: 'an irrational number,', m: 1, n: [Math.sqrt(ir)], how: `Type it as sqrt(${ir}), for example.`, a: `\\sqrt{${ir}}`, ms: [`$\\sqrt{${ir}}$ [B1]`] },
          { q: 'an integer that is not a natural number.', m: 1, n: [ng], a: String(ng), ms: [`$${ng}$ [B1]`] },
          { q: `Write down the reciprocal of $\\tfrac{${fa}}{${fb}}$.`, m: 1, n: [fb / fa], a: `\\tfrac{${fb}}{${fa}}`, ms: [`$\\tfrac{${fb}}{${fa}}$ or $${fb % fa ? `${Math.floor(fb / fa)}\\tfrac{${fb % fa}}{${fa}}` : fb / fa}$ [B1]`] }] };
      } },
      { k: 'a', d: 2, c: 0, g: (r) => {
        const ea = [r.int(1, 3), r.int(0, 2), r.int(0, 1), r.int(0, 1)], eb = [r.int(1, 3), r.int(0, 2), r.int(0, 1), r.int(0, 1)], A = pvalA(ea), B = pvalA(eb);
        if (A % B === 0 || B % A === 0 || A < 20 || B < 20 || A > 360 || B > 360) return null;
        const hcf = pvalA(ea.map((k, i) => Math.min(k, eb[i]))), lcm = pvalA(ea.map((k, i) => Math.max(k, eb[i]))), list = ea.flatMap((k, i) => Array(k).fill(PRA[i]));
        if (lcm > 2000 || hcf === 1) return null;
        return { q: '', p: [
          { q: `Write ${A} as a product of its prime factors.`, m: 2, n: list, how: 'Type the prime factors separated by commas, repeating any that repeat (for example 2, 2, 3).', a: pfacA(ea), ms: [`$${pfacA(ea)}$ [B2]`, `B1 for a correct factor tree or ladder, or the primes listed with one slip`] },
          { q: `Find the highest common factor (HCF) of ${A} and ${B}.`, m: 2, n: [hcf], a: String(hcf), ms: [`$${B} = ${pfacA(eb)}$, or lists of factors of both [M1]`, `$${hcf}$ [A1]`] },
          { q: `Find the lowest common multiple (LCM) of ${A} and ${B}.`, m: 2, n: [lcm], a: String(lcm), ms: [`$${pfacA(ea.map((k, i) => Math.max(k, eb[i])))}$, or lists of multiples of both [M1]`, `$${lcm}$ [A1]`] }] };
      } },
      { k: 'b', d: 3, c: 0, g: (r) => {
        const both = r.int(3, 12), oF = r.int(4, 15), oS = r.int(4, 15), nei = r.int(2, 9), N = both + oF + oS + nei, nF = oF + both, nS = oS + both;
        return { q: `There are ${N} students in a class. ${nF} study French ($F$), ${nS} study Spanish ($S$) and ${nei} study neither language.`, p: [
          { q: 'Find the number of students who study both languages.', m: 2, n: [both], a: String(both), ms: [`$${nF} + ${nS} - (${N} - ${nei})$ [M1]`, `$${both}$ [A1]`] },
          { q: 'Find $n(F \\cap S\')$.', m: 1, n: [oF], a: String(oF), ms: [`$${oF}$ [B1] FT their (a)`] },
          { q: 'Find $n(F \\cup S)$.', m: 1, n: [N - nei], a: String(N - nei), ms: [`$${N - nei}$ [B1]`] },
          { q: 'Find $n(F\')$.', m: 1, n: [oS + nei], a: String(oS + nei), ms: [`$${oS + nei}$ [B1] FT their (a)`] },
          { q: 'Use set notation to describe the set of students who study neither language.', m: 1, a: "(F \\cup S)'", ms: [`$(F \\cup S)'$, or $F' \\cap S'$ [B1]`] }] };
      } }
    ]);

    /* C1.3–C1.6 */
    X.add('ic-fdp', [
      { k: 'a', d: 2, c: 0, g: (r) => {
        const n = r.int(11, 15), a = r.int(3, 9), cc = r.pick([2, 3, 4, 5]);
        const [p, q] = r.pick([[3, 8], [5, 8], [7, 20], [9, 25], [3, 40], [7, 8], [11, 20]]), v = p / q, pc = rd(v * 100, 4);
        const pool = [[0.3, '0.3'], [0.32, '\\tfrac{8}{25}'], [0.325, '32.5\\%'], [0.33, '0.33'], [0.35, '\\tfrac{7}{20}'], [0.36, '36\\%'], [0.375, '\\tfrac38'], [0.38, '0.38'], [0.4, '\\tfrac25'], [0.42, '42\\%']];
        const s0 = r.int(0, pool.length - 5), pick = shufA(r, pool.slice(s0, s0 + 5)).slice(0, 4), sorted = pick.slice().sort((x, y) => x[0] - y[0]);
        return { q: '', p: [
          { q: `Write down the value of $\\sqrt{${n * n}}$.`, m: 1, n: [n], a: String(n), ms: [`$${n}$ [B1]`] },
          { q: `Work out $${a}^2 \\times \\sqrt[3]{${cc ** 3}}$.`, m: 2, n: [a * a * cc], a: String(a * a * cc), ms: [`$${a * a}$ and $${cc}$ seen [M1]`, `$${a * a * cc}$ [A1]`] },
          { q: `Write $\\dfrac{${p}}{${q}}$ as a decimal.`, m: 1, n: [v], a: String(v), ms: [`$${v}$ [B1]`] },
          { q: `Write $\\dfrac{${p}}{${q}}$ as a percentage.`, m: 1, n: [pc], how: 'Type the percentage without the % sign.', a: `${pc}\\%`, ms: [`$${pc}\\%$ [B1] FT their decimal $\\times 100$`] },
          { q: `Write these numbers in order of size, starting with the smallest: $${pick.map((x) => x[1]).join(',\\quad ')}$.`, m: 2, n: sorted.map((x) => x[0]), ord: true, how: 'Type the numbers as decimals, smallest first, separated by commas.', a: sorted.map((x) => x[1]).join(',\\ '), ms: [`All written as decimals, e.g. ${pick.map((x) => `$${x[1]} = ${x[0]}$`).join(', ')} [M1]`, `$${sorted.map((x) => x[1]).join(',\\ ')}$ [A1]`] }] };
      } },
      { k: 'b', d: 3, c: 0, g: (r) => {
        const w1 = r.int(1, 3), d1 = r.pick([3, 4, 5]), n1 = r.int(1, d1 - 1), w2 = r.int(1, 2), d2 = r.pick([2, 3, 4, 6]), n2 = r.int(1, d2 - 1);
        if (gcd(n1, d1) !== 1 || gcd(n2, d2) !== 1) return null;
        const t1 = w1 * d1 + n1, t2 = w2 * d2 + n2, N = t1 * d2, D = d1 * t2, g = gcd(N, D), nn = N / g, dd = D / g;
        if (dd === 1 || nn < dd) return null;
        const mixed = `${Math.floor(nn / dd)}\\tfrac{${nn % dd}}{${dd}}`;
        const [fa, fb] = r.pick([[1, 4], [2, 5], [1, 3], [3, 10], [1, 6]]), [ga, gb] = r.pick([[1, 3], [1, 5], [1, 4], [2, 9], [1, 8]]);
        if (fb === gb) return null;
        const L = (fb * gb) / gcd(fb, gb), used = fa * (L / fb) + ga * (L / gb), left = L - used, T = L * r.int(2, 12);
        if (left <= 0) return null;
        const a = r.int(2, 9), b = r.int(2, 6), c = r.int(2, 6), d = r.int(1, 9), val = (a + b) * c - d;
        if (a + b * (c - d) === val || a + b * c - d === val) return null;
        return { q: '', p: [
          { q: `Without using a calculator, work out $${w1}\\tfrac{${n1}}{${d1}} \\div ${w2}\\tfrac{${n2}}{${d2}}$. Show all your working and give your answer as a mixed number in its simplest form.`, m: 3, n: [N / D], tol: 1e-7, how: 'Type an improper fraction such as 17/6, or a mixed number as 2+5/6.', a: mixed, ms: [`$\\tfrac{${t1}}{${d1}}$ and $\\tfrac{${t2}}{${d2}}$ [B1]`, `$\\tfrac{${t1}}{${d1}} \\times \\tfrac{${d2}}{${t2}}$ [M1]`, `$${mixed}$ [A1]`] },
          { q: `A student spends $\\tfrac{${fa}}{${fb}}$ of her money on a bus pass and $\\tfrac{${ga}}{${gb}}$ of her money on food. What fraction of her money is left?`, m: 2, n: [left / L], tol: 1e-7, how: 'Type a fraction such as 7/15.', a: F(left, L), ms: [`$\\tfrac{${fa * (L / fb)}}{${L}} + \\tfrac{${ga * (L / gb)}}{${L}} = \\tfrac{${used}}{${L}}$ [M1]`, `$${F(left, L)}$ [A1]`] },
          { q: `She started with &#36;${T}. How much money does she have left?`, m: 1, n: [(T * left) / L], a: `\\$${mA((T * left) / L)}`, ms: [`$${mA((T * left) / L)}$ [B1] FT their fraction $\\times ${T}$`] },
          { q: `Insert one pair of brackets to make this statement correct: $${a} + ${b} \\times ${c} - ${d} = ${val}$.`, m: 1, a: `(${a} + ${b}) \\times ${c} - ${d} = ${val}`, ms: [`$(${a} + ${b}) \\times ${c} - ${d}$ [B1]`] }] };
      } }
    ]);

    /* C1.7–C1.8 */
    X.add('ic-stdform', [
      { k: 'a', d: 2, c: 0, g: (r) => {
        const m1 = r.int(11, 99) / 10, e1 = r.int(4, 7), v1 = rd(m1 * 10 ** e1, 6), m2 = r.int(11, 99) / 10, e2 = -r.int(2, 4), v2 = rd(m2 * 10 ** e2, 10);
        const b = r.pick([2, 3, 5]), p = r.int(4, 8), q = r.int(2, 5), s = r.int(2, p + q - 2), k = p + q - s, mm = r.int(2, 4), nn = r.int(mm + 1, mm + 3), bb = r.int(3, 9);
        const L = [[r.int(11, 99) / 10, 4], [r.int(11, 99) / 10, 3], [r.int(11, 99) / 10, 4], [r.int(11, 99) / 10, -2]];
        if (L[0][0] === L[2][0]) return null;
        const vals = L.map(([a, e]) => rd(a * 10 ** e, 6)), srt = vals.slice().sort((x, y) => x - y), name = (v) => { const j = vals.indexOf(v); return `${L[j][0]} \\times 10^{${L[j][1]}}`; };
        return { q: '', p: [
          { q: `Write $${big(v1)}$ in standard form.`, m: 1, n: [v1], tol: 1e-9, how: sfHowA, a: `${m1} \\times 10^{${e1}}`, ms: [`$${m1} \\times 10^{${e1}}$ [B1]`] },
          { q: `Write $${m2} \\times 10^{${e2}}$ as an ordinary number.`, m: 1, n: [v2], tol: 1e-9, a: String(v2), ms: [`$${v2}$ [B1]`] },
          { q: `$${b}^{${p}} \\times ${b}^{${q}} \\div ${b}^{${s}} = ${b}^{k}$. Find the value of $k$.`, m: 1, n: [k], a: `k = ${k}`, ms: [`$${k}$ [B1]`] },
          { q: `Find the value of $2^{-${mm}} \\times 2^{${nn}}$.`, m: 2, n: [2 ** (nn - mm)], a: String(2 ** (nn - mm)), ms: [`$2^{${nn - mm}}$ [M1]`, `$${2 ** (nn - mm)}$ [A1]`] },
          { q: `Find the value of $${bb}^{-2}$.`, m: 1, n: [1 / (bb * bb)], tol: 1e-9, how: 'Type a fraction such as 1/49.', a: `\\tfrac{1}{${bb * bb}}`, ms: [`$\\tfrac{1}{${bb * bb}}$ [B1]`] },
          { q: `Write these numbers in order of size, starting with the smallest: $${L.map(([a, e]) => `${a} \\times 10^{${e}}`).join(',\\quad ')}$.`, m: 2, n: srt, ord: true, tol: 1e-9, how: 'Type the numbers in full, smallest first, separated by commas (for example 0.052, 4100, 23000, 31000).', a: srt.map(name).join(',\\ '), ms: [`Correct order [B2]`, `B1 for three in the correct order, or all written as ordinary numbers`] }] };
      } },
      { k: 'b', d: 3, c: 1, g: (r) => {
        const [bigN, smN, unit] = ['a planet', 'its moon', 'kg'];
        const mb = r.int(110, 990) / 100, eb = r.int(22, 25), ms_ = r.int(110, 990) / 100, es = eb - r.int(1, 2), ratio = (mb * 10 ** eb) / (ms_ * 10 ** es), tot = mb * 10 ** eb + ms_ * 10 ** es;
        const sp = r.pick([1.1, 1.2, 1.5, 2.4, 3.6, 7.5]), ee = r.int(3, 4), day = sp * 10 ** ee * 86400;
        return { q: `The mass of ${bigN} is $${mb} \\times 10^{${eb}}$ ${unit}. The mass of ${smN} is $${ms_} \\times 10^{${es}}$ ${unit}.`, p: [
          { q: `How many times heavier is the planet than the moon? ${s3}`, m: 2, n: [ratio], sf: 3, a: p3(ratio), ms: [`$(${mb} \\times 10^{${eb}}) \\div (${ms_} \\times 10^{${es}})$ [M1]`, `$${p3(ratio)}$ [A1]`] },
          { q: `Work out the total mass of the planet and the moon. Give your answer in standard form.`, m: 2, n: [tot], sf: 3, how: sfHowA, a: stdA(tot), ms: [`$${mb} \\times 10^{${eb}} + ${ms_} \\times 10^{${es}}$, or both written in full [M1]`, `$${stdA(tot)}$ [A1]`] },
          { q: `A spacecraft travels at $${sp} \\times 10^{${ee}}$ metres per second. Calculate how far it travels in one day. Give your answer in metres, in standard form.`, m: 3, n: [day], sf: 3, how: sfHowA, a: `${stdA(day)} \\text{ m}`, ms: [`$24 \\times 60 \\times 60 = 86\\,400$ seconds [M1]`, `$${sp} \\times 10^{${ee}} \\times 86\\,400$ [M1]`, `$${stdA(day)}$ [A1]`] }] };
      } }
    ]);

    /* C1.9–C1.10 */
    X.add('ic-accuracy', [
      { k: 'a', d: 2, c: 0, g: (r) => {
        const X1 = r.int(10001, 99999), x1 = X1 / 1000, v1 = Math.round(X1 / 100) / 10;
        if (X1 % 100 === 50 || X1 % 10 === 0) return null;
        const D = r.int(101, 999), x2 = D / 100000, v2 = Math.round(D / 10) / 10000;
        if (D % 10 === 5 || D % 10 === 0 || Math.round(D / 10) === 100) return null;
        const N = r.int(10001, 99999), v3 = Math.round(N / 1000) * 1000; if (N % 1000 === 500) return null;
        const b1 = r.pick([20, 30, 40, 50, 60, 70, 80, 90]), b2 = r.int(2, 9), b3 = r.pick([0.2, 0.4, 0.5]);
        const y1 = rd(b1 + r.int(-49, 49) / 10, 1), y2 = rd(b2 + r.int(-40, 40) / 100, 2), y3 = rd(b3 + r.int(-40, 40) / 1000, 3), est = rd((b1 * b2) / b3, 6);
        if (!Number.isInteger(est) || y1 === b1 || y2 === b2 || y3 === b3 || sig(y1, 1) !== b1 || sig(y2, 1) !== b2 || sig(y3, 1) !== b3) return null;
        const u = r.pick([1, 5, 10, 0.5]), Lh = u * r.int(4, 40), lo = rd(Lh - u / 2, 3), hi = rd(Lh + u / 2, 3);
        const un = u === 1 ? 'the nearest centimetre' : u === 0.5 ? 'the nearest half centimetre' : `the nearest ${u} centimetres`;
        return { q: '', p: [
          { q: `Write $${x1}$ correct to 1 decimal place.`, m: 1, n: [v1], dp: 1, a: v1.toFixed(1), ms: [`$${v1.toFixed(1)}$ [B1]`] },
          { q: `Write $${x2}$ correct to 2 significant figures.`, m: 1, n: [v2], sf: 2, a: String(v2), ms: [`$${v2}$ [B1]`] },
          { q: `Write $${big(N)}$ correct to the nearest thousand.`, m: 1, n: [v3], a: big(v3), ms: [`$${big(v3)}$ [B1]`] },
          { q: `By rounding each number correct to 1 significant figure, estimate the value of $\\dfrac{${y1} \\times ${y2}}{${y3}}$. Show all your working.`, m: 2, n: [est], a: String(est), ms: [`$\\dfrac{${b1} \\times ${b2}}{${b3}}$ [M1]`, `$${est}$ [A1]`] },
          { q: `The length of a plank is ${Lh} cm, correct to ${un}. Write down the lower bound and the upper bound of the length.`, m: 2, n: [lo, hi], ord: true, tol: 1e-6, how: 'Type the lower bound, then the upper bound, separated by a comma.', a: `${lo} \\le l < ${hi}`, ms: [`$${lo}$ [B1]`, `$${hi}$ [B1]`] }] };
      } },
      { k: 'b', d: 3, c: 1, g: (r) => {
        const a = r.int(21, 89) / 10, b = r.int(10, 99), c = r.int(12, 49) / 10, d = r.int(2, 11) / 10, val = (a * a + Math.sqrt(b)) / (c - d);
        if (Number.isInteger(Math.sqrt(b))) return null;
        const disp = String(rd(val, 9)), N = r.int(150, 480), cap = r.pick([32, 40, 45, 49, 52, 57]); if (N % cap === 0) return null;
        const per = r.pick([12, 15, 18, 24]), rem = r.int(3, 19), M = per * r.int(4, 9) + (rem % per || 1);
        const Lh = r.int(15, 60), ul = Lh + 0.5;
        return { q: '', p: [
          { q: `Use your calculator to work out $\\dfrac{${a}^2 + \\sqrt{${b}}}{${c} - ${d}}$. Write down all the figures on your calculator display.`, m: 2, n: [val], tol: 1e-5, a: `${disp}\\ldots`, ms: [`$${rd(a * a + Math.sqrt(b), 4)}\\ldots$ or $${rd(c - d, 2)}$ seen [M1]`, `$${disp}\\ldots$ [A1]`] },
          { q: 'Write your answer to part (a) correct to 3 significant figures.', m: 1, n: [val], sf: 3, a: p3(val), ms: [`$${p3(val)}$ [B1] FT their (a)`] },
          { q: `${N} people are going to a concert by coach. Each coach can carry ${cap} people. Work out the smallest number of coaches needed.`, m: 2, n: [Math.ceil(N / cap)], a: String(Math.ceil(N / cap)), ms: [`$${N} \\div ${cap} = ${rd(N / cap, 2)}\\ldots$ [M1]`, `$${Math.ceil(N / cap)}$ [A1]`] },
          { q: `A shop packs ${M} eggs into boxes of ${per}. How many boxes can be completely filled?`, m: 1, n: [Math.floor(M / per)], a: String(Math.floor(M / per)), ms: [`$${Math.floor(M / per)}$ [B1]`] },
          { q: `The length of a piece of wood is ${Lh} cm, correct to the nearest centimetre. A student says the upper bound of the length is ${Lh}.49 cm. Write down the correct upper bound.`, m: 1, n: [ul], a: `${ul} \\text{ cm}`, ms: [`$${ul}$ [B1]`] }] };
      } }
    ]);

    /* C1.11–C1.12 */
    X.add('ic-ratio', [
      { k: 'a', d: 2, c: 0, g: (r) => {
        const pr = [r.int(1, 6), r.int(1, 6), r.int(1, 6)], g = r.pick([4, 5, 6, 8, 10]);
        if (pr.reduce(gcd) !== 1 || pr.every((x) => x === pr[0])) return null;
        const a = r.int(2, 7), b = r.int(2, 7), k = r.pick([5, 6, 8, 10, 12, 15]); if (gcd(a, b) !== 1) return null;
        const n = r.pick([4, 6, 8]), m = r.pick([2, 3, 5, 10, 12]), fl = r.pick([30, 40, 50, 60]) * n, eg = r.pick([1, 2]) * n; if (m === n || (eg * m) % n) return null;
        const v = r.pick([40, 48, 60, 64, 72, 80]), hh = r.int(1, 3), mm = r.pick([15, 30, 45]), D = v * (hh + mm / 60); if (!Number.isInteger(D)) return null;
        return { q: '', p: [
          { q: `Write the ratio $${pr.map((x) => x * g).join(' : ')}$ in its simplest form.`, m: 1, n: pr, ord: true, how: ratioHowA, a: pr.join(' : '), ms: [`$${pr.join(' : ')}$ [B1]`] },
          { q: `Two friends share &#36;${(a + b) * k} in the ratio $${a} : ${b}$. Work out the larger share.`, m: 2, n: [Math.max(a, b) * k], a: `\\$${Math.max(a, b) * k}`, ms: [`$${(a + b) * k} \\div ${a + b} = ${k}$ [M1]`, `$${Math.max(a, b) * k}$ [A1]`] },
          { q: `A recipe for ${n} pancakes uses ${fl} g of flour and ${eg} eggs. Work out how much flour and how many eggs are needed for ${m} pancakes.`, m: 2, n: [(fl * m) / n, (eg * m) / n], ord: true, how: 'Type the flour in grams, then the number of eggs, separated by a comma.', a: `${(fl * m) / n} \\text{ g flour, } ${(eg * m) / n} \\text{ eggs}`, ms: [`$${fl} \\div ${n} \\times ${m}$, or a scale factor of $${fr(m / n)}$ [M1]`, `$${(fl * m) / n}$ g and $${(eg * m) / n}$ eggs [A1]`] },
          { q: `A train travels ${D} km in ${hh} ${hh === 1 ? 'hour' : 'hours'} ${mm} minutes. Work out its average speed in km/h.`, m: 2, n: [v], a: `${v} \\text{ km/h}`, ms: [`$${D} \\div ${rd(hh + mm / 60, 4)}$ [M1]`, `$${v}$ [A1]`] }] };
      } },
      { k: 'b', d: 3, c: 1, g: (r) => {
        const a = r.int(2, 5), b = a + r.int(1, 4), k = r.pick([6, 8, 12, 15, 20, 25]); if (gcd(a, b) !== 1) return null;
        const diff = (b - a) * k, tot = (a + b) * k;
        const S = r.pick([25000, 50000, 200000]), dm = r.int(14, 96) / 10, km = rd((dm * S) / 100000, 6);
        const ma = r.pick([300, 400, 500]), mb = r.pick([750, 1000, 1200]), ua = r.pick([0.4, 0.45, 0.5, 0.55, 0.6]), ub = rd(ua + r.pick([-0.05, 0.05, -0.1]), 2), pa = rd(ua * (ma / 100), 2), pb = rd(ub * (mb / 100), 2);
        const best = ua < ub ? ma : mb;
        const rate = r.pick([0.8, 0.85, 0.9, 0.92]), Pe = r.int(40, 90) * 5, Pd = rd(Pe / rate + r.pick([-15, -10, 10, 15]), 2); const cheapEU = Pe / rate < Pd, dd = Math.abs(Pe / rate - Pd);
        return { q: '', p: [
          { q: `Two brothers share some money in the ratio $${a} : ${b}$. The younger brother receives the smaller share. The older brother receives &#36;${diff} more than the younger brother. Work out the total amount of money they share.`, m: 3, n: [tot], a: `\\$${tot}`, ms: [`$${b} - ${a} = ${b - a}$ parts are worth $${diff}$ [M1]`, `one part $= ${k}$ [M1]`, `$${tot}$ [A1]`] },
          { q: `The scale of a map is $1 : ${big(S)}$. The distance between two villages on the map is ${dm} cm. Work out the real distance in kilometres.`, m: 2, n: [km], tol: 1e-6, a: `${km} \\text{ km}`, ms: [`$${dm} \\times ${big(S)}$ [M1]`, `$${km}$ [A1]`] },
          { q: `A small bottle holds ${ma} ml of juice and costs &#36;${cA(pa)}. A large bottle holds ${mb} ml and costs &#36;${cA(pb)}. Which bottle is better value? Show your working. Type the volume of the better value bottle.`, m: 3, n: [best], a: `\\text{the ${best === ma ? 'small' : 'large'} bottle}`, ms: [`$${cA(pa)} \\div ${ma / 100}$ or $${ma} \\div ${cA(pa)}$ [M1]`, `$${cA(pb)} \\div ${mb / 100}$ or $${mb} \\div ${cA(pb)}$ [M1]`, `${best === ma ? 'Small' : 'Large'} with correct comparable values ($${cA(ua)}$ and $${cA(ub)}$ per 100 ml) [A1]`] },
          { q: `A camera costs €${Pe} in France and &#36;${cA(Pd)} in the USA. The exchange rate is &#36;1 = €${rate}. In which country is the camera cheaper, and by how many dollars? Give the difference correct to the nearest cent.`, m: 3, n: [rd(dd, 2)], dp: 2, a: `\\text{${cheapEU ? 'France' : 'the USA'}, by } \\$${cA(dd)}`, ms: [`$${Pe} \\div ${rate} = ${cA(Pe / rate)}$ [M1]`, `${cheapEU ? 'France' : 'USA'} [A1]`, `$${cA(dd)}$ [A1]`] }] };
      } },
      { k: 'r', d: 3, c: 1, g: (r) => {
        const V = r.pick([600, 750, 900, 1200, 1500]), L = r.pick([8, 12, 15, 20, 25]), t = V / L; if (!Number.isInteger(t) || t < 61) return null;
        const per100 = r.pick([5.5, 6, 6.5, 7.2, 8]), dist = r.pick([250, 320, 450, 480, 600]), fuel = (per100 * dist) / 100, price = r.pick([1.2, 1.25, 1.4, 1.5, 1.65]), cost = fuel * price;
        const dens = r.pick([2.7, 7.8, 8.9, 11.3]), vol = r.int(12, 60), mass = rd(dens * vol, 2);
        const rate = r.pick([9.5, 11, 12.5, 14, 15.5]), h = r.int(30, 40), ot = r.int(3, 9), pay = rate * h + rate * 1.5 * ot;
        return { q: '', p: [
          { q: `A tank holds ${V} litres of water. Water flows into the empty tank at ${L} litres per minute. Work out the time taken to fill the tank. Give your answer in hours and minutes.`, m: 2, n: [Math.floor(t / 60), t % 60], ord: true, how: hmHowA, a: hmX(t), ms: [`$${V} \\div ${L} = ${t}$ minutes [M1]`, `${hmT(t)} [A1]`] },
          { q: `A car uses ${per100} litres of fuel for every 100 km. Fuel costs &#36;${cA(price)} per litre. Work out the cost of the fuel for a journey of ${dist} km.`, m: 3, n: [rd(cost, 2)], dp: 2, a: `\\$${cA(cost)}`, ms: [`$${per100} \\times ${dist / 100}$ [M1]`, `$${rd(fuel, 3)} \\times ${cA(price)}$ [M1]`, `$${cA(cost)}$ [A1]`] },
          { q: `A metal block has volume ${vol} cm$^3$ and density ${dens} g/cm$^3$. Using $\\text{density} = \\dfrac{\\text{mass}}{\\text{volume}}$, work out the mass of the block.`, m: 2, n: [mass], a: `${mass} \\text{ g}`, ms: [`$${dens} \\times ${vol}$ [M1]`, `$${mass}$ [A1]`] },
          { q: `A worker is paid &#36;${cA(rate)} per hour for a basic week of ${h} hours. Overtime is paid at $1.5$ times the basic rate. One week the worker works ${h + ot} hours. Work out the total pay for this week.`, m: 3, n: [rd(pay, 2)], dp: 2, a: `\\$${cA(pay)}`, ms: [`$${cA(rate)} \\times ${h} = ${cA(rate * h)}$ [M1]`, `$${cA(rate)} \\times 1.5 \\times ${ot} = ${cA(rate * 1.5 * ot)}$ [M1]`, `$${cA(pay)}$ [A1]`] }] };
      } }
    ]);

    /* C1.13–C1.16 */
    X.add('ic-percent', [
      { k: 'a', d: 2, c: 1, g: (r) => {
        const p1 = r.pick([12, 15, 18, 35, 65, 120, 135]), Q = r.int(12, 80) * 10, v1 = rd((p1 * Q) / 100, 2);
        const b = r.pick([40, 50, 80, 120, 160, 250]), pc = r.pick([15, 25, 35, 45, 55, 65, 85]), a = rd((pc * b) / 100, 4); if (!Number.isInteger(a)) return null;
        const old = r.int(20, 90) * 10, inc = r.pick([4, 6, 8, 12, 15]), nw = rd(old * (1 + inc / 100), 2);
        const B = r.int(20, 150) * 2, prof = r() < 0.6, S = prof ? B + r.int(5, 60) : B - r.int(5, 30), pp = (Math.abs(S - B) / B) * 100;
        return { q: '', p: [
          { q: `Work out ${p1}% of ${Q}.`, m: 1, n: [v1], a: String(v1), ms: [`$${v1}$ [B1]`] },
          { q: `In a test a student scores ${a} marks out of ${b}. Write this as a percentage.`, m: 2, n: [pc], a: `${pc}\\%`, ms: [`$\\dfrac{${a}}{${b}} \\times 100$ [M1]`, `$${pc}$ [A1]`] },
          { q: `The rent of a flat is &#36;${old} per month. The rent increases by ${inc}%. Work out the new rent.`, m: 2, n: [nw], a: `\\$${mA(nw)}`, ms: [`$${old} \\times ${rd(1 + inc / 100, 2)}$, or $${old} + ${rd((old * inc) / 100, 2)}$ [M1]`, `$${mA(nw)}$ [A1]`] },
          { q: `A shop buys a lamp for &#36;${B} and sells it for &#36;${S}. Calculate the percentage ${prof ? 'profit' : 'loss'}. ${s3}`, m: 2, n: [pp], sf: 3, a: `${p3(pp)}\\%`, ms: [`$\\dfrac{${Math.abs(S - B)}}{${B}} \\times 100$ [M1]`, `$${p3(pp)}$ [A1]`] }] };
      } },
      { k: 'b', d: 3, c: 1, g: (r) => {
        const P = r.int(10, 60) * 100, rs = r.pick([3, 3.5, 4, 4.5, 5]), rc = rd(rs - r.pick([0.5, 1]), 1), n = r.int(3, 8), SI = (P * rs * n) / 100, CV = P * (1 + rc / 100) ** n, CI = CV - P, simpleWins = SI > CI;
        const C = r.int(30, 90) * 100, dep = r.pick([10, 15, 20, 25]), k = r.pick([12, 18, 24, 36]), mo = rd(((C * (1 - dep / 100)) * r.pick([1.05, 1.08, 1.1, 1.12])) / k, 0), paid = (C * dep) / 100 + k * mo;
        if (paid <= C || Math.abs(SI - CI) < 1) return null;
        return { q: `A student has &#36;${P} to invest for ${n} years.`, p: [
          { q: `Bank A pays ${rs}% per year simple interest. Calculate the total interest from Bank A.`, m: 2, n: [SI], a: `\\$${mA(SI)}`, ms: [`$\\dfrac{${P} \\times ${rs} \\times ${n}}{100}$ [M1]`, `$${mA(SI)}$ [A1]`] },
          { q: `Bank B pays ${rc}% per year compound interest. Calculate the value of the investment in Bank B at the end of ${n} years. Give your answer correct to the nearest cent.`, m: 2, n: [rd(CV, 2)], dp: 2, a: `\\$${cA(CV)}`, ms: [`$${P} \\times ${rd(1 + rc / 100, 4)}^{${n}}$ [M1]`, `$${cA(CV)}$ [A1]`] },
          { q: 'Which bank gives more interest, and by how much? Give your answer correct to the nearest cent.', m: 2, n: [rd(Math.abs(SI - CI), 2)], dp: 2, a: `\\text{Bank ${simpleWins ? 'A' : 'B'}, by } \\$${cA(Math.abs(SI - CI))}`, ms: [`Interest from B $= ${cA(CI)}$ [M1]`, `Bank ${simpleWins ? 'A' : 'B'} by $${cA(Math.abs(SI - CI))}$ [A1]`] },
          { q: `A car costs &#36;${C} cash. Instead, a customer pays a deposit of ${dep}% of the cash price and then ${k} monthly payments of &#36;${mo}. How much more than the cash price does the customer pay?`, m: 3, n: [paid - C], a: `\\$${mA(paid - C)}`, ms: [`Deposit $= ${mA((C * dep) / 100)}$ [M1]`, `$${mA((C * dep) / 100)} + ${k} \\times ${mo} = ${mA(paid)}$ [M1]`, `$${mA(paid - C)}$ [A1]`] }] };
      } },
      { k: 't', d: 2, c: 0, g: (r) => {
        const t12 = r.int(13, 23) * 60 + r.pick([5, 10, 20, 25, 35, 40, 50, 55]);
        const st = r.int(6, 8) * 60 + r.pick([0, 10, 15, 20, 30]), gaps = [r.pick([12, 15, 18, 20]), r.pick([25, 30, 35, 40]), r.pick([14, 16, 22, 26])], dt = r.pick([40, 45, 50, 60]);
        const rows = [0, 1].map((j) => { let t = st + j * dt; return [t].concat(gaps.map((g) => (t += g))); });
        const names = ['\\text{Bus station}', '\\text{Market}', '\\text{School}', '\\text{Airport}'];
        const tab = table([['', '\\text{Bus 1}', '\\text{Bus 2}']].concat(names.map((nm, i) => [nm, `\\text{${c24(rows[0][i])}}`, `\\text{${c24(rows[1][i])}}`])));
        const jr = rows[0][3] - rows[0][0], arrive = rows[0][1] + r.int(3, 20), wait = rows[1][1] - arrive;
        const rate = r.pick([4, 5, 8, 10, 20]), D = r.int(3, 20) * 10;
        return { q: `Two buses travel from the bus station to the airport. Part of the timetable is shown. ${tab}`, p: [
          { q: `Write ${c12(t12)} using the 24-hour clock.`, m: 1, n: [Math.floor(t12 / 60), t12 % 60], ord: true, how: clockHowA, a: `\\text{${c24(t12)}}`, ms: [`${c24(t12)} [B1]`] },
          { q: 'How long does Bus 1 take to travel from the bus station to the airport?', m: 1, n: [Math.floor(jr / 60), jr % 60], ord: true, how: hmHowA, a: hmX(jr), ms: [`${hmT(jr)} [B1]`] },
          { q: `A student arrives at the market at ${c24(arrive)}, just after Bus 1 has left. How long must the student wait for Bus 2?`, m: 1, n: [wait], how: 'Type the number of minutes.', a: `${wait} \\text{ minutes}`, ms: [`${wait} minutes [B1]`] },
          { q: `At the airport the student changes &#36;${D} into a currency called dinar. The exchange rate is &#36;1 = ${rate} dinar. How many dinar does the student receive?`, m: 1, n: [D * rate], a: `${D * rate} \\text{ dinar}`, ms: [`$${D * rate}$ [B1]`] }] };
      } },
      { k: 'u', d: 3, c: 1, g: (r) => {
        const diff = r.pick([3, 5, 7, 8]), dep = r.int(19, 23) * 60 + r.pick([0, 15, 25, 40, 50]), fl = r.int(6, 13) * 60 + r.pick([10, 20, 35, 45, 55]), land = dep + fl + diff * 60, nextDay = land >= 1440;
        const km = r.int(40, 120) * 100, sp = km / (fl / 60);
        const h = rd(r.int(2, 9) + r.pick([0.25, 0.75, 0.15, 0.35, 0.45, 0.85]), 2), hm = Math.round(h * 60);
        const lastY = r.int(20, 90) * 100, pc = r.pick([105, 112, 115, 120, 125, 130, 140]), thisY = (lastY * pc) / 100;
        return { q: '', p: [
          { q: `A plane leaves city A at ${c24(dep)} local time. The flight takes ${Math.floor(fl / 60)} hours ${fl % 60} minutes. The local time in city B is ${diff} hours ahead of the local time in city A. Work out the local time in city B when the plane lands${nextDay ? ' (the next day)' : ''}.`, m: 2, n: [Math.floor((land % 1440) / 60), land % 60], ord: true, how: clockHowA, a: `\\text{${c24(land)}}`, ms: [`${c24(dep + fl)} in city A time, or ${c24(dep + diff * 60)} seen [M1]`, `${c24(land)} [A1]`] },
          { q: `The flight is ${bT(km)} km. Calculate the average speed of the plane in km/h. ${s3}`, m: 2, n: [sp], sf: 3, a: `${p3(sp)} \\text{ km/h}`, ms: [`$${km} \\div ${rd(fl / 60, 4)}\\ldots$ [M1]`, `$${p3(sp)}$ [A1]`] },
          { q: `A calculator gives the time for a different journey as ${h} hours. Write this time in hours and minutes.`, m: 1, n: [Math.floor(h), hm % 60], ord: true, how: hmHowA, a: hmX(hm), ms: [`${hmT(hm)} [B1]`] },
          { q: `An airline carried ${bT(lastY)} passengers on this route last year. This year the number of passengers is ${pc}% of last year's number. Work out the number of passengers this year.`, m: 2, n: [thisY], a: bX(thisY), ms: [`$${lastY} \\times ${pc / 100}$ [M1]`, `$${bX(thisY)}$ [A1]`] }] };
      } }
    ]);
  }
  /* ---------- Algebra and graphs (C2.1–C2.11) ---------- */
  {
    const P = X.H.P, T = (c, s, first) => EL.term(c, s, first), two = (A, a, B, b) => (T(A, a, true) + T(B, b, !A)) || '0';
    const pw = (s, n) => (n === 1 ? s : `${s}^{${n}}`), sgn = (v) => (v < 0 ? `- ${-v}` : `+ ${v}`);
    const ints = (lo, hi, inLo, inHi) => { const o = []; for (let n = Math.ceil(lo); n <= Math.floor(hi); n++) { if ((n === lo && !inLo) || (n === hi && !inHi)) continue; o.push(n); } return o; };
    const clock = (h, m) => `${String(h + Math.floor(m / 60)).padStart(2, '0')}\\ ${String(m % 60).padStart(2, '0')}`;
    const svgOpen = (w, h, label) => `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${label}" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" font-size="13" font-family="inherit">`;
    const txt = (x, y, s, anchor = 'middle') => `<text x="${x}" y="${y}" text-anchor="${anchor}" fill="currentColor" stroke="none">${s}</text>`;
    const minus = (v) => (v < 0 ? '−' + -v : String(v));
    /* a number line from lo to hi with an inequality drawn above it: a or b null means an arrow to that end */
    const nline = (lo, hi, a, b, ca, cb) => {
      const X0 = (t) => +(20 + ((t - lo) * 300) / (hi - lo)).toFixed(1); let s = svgOpen(340, 74, 'An inequality on a number line') + '<line x1="8" y1="50" x2="332" y2="50"/>';
      for (let t = lo; t <= hi; t++) s += `<line x1="${X0(t)}" y1="45" x2="${X0(t)}" y2="55"/>` + txt(X0(t), 70, minus(t));
      const xa = a == null ? 6 : X0(a), xb = b == null ? 334 : X0(b);
      s += `<line x1="${a == null ? xa : xa + 6}" y1="24" x2="${b == null ? xb : xb - 6}" y2="24" stroke-width="3"/>`;
      if (a == null) s += `<polyline points="${xa + 9},18 ${xa},24 ${xa + 9},30" stroke-width="2.5"/>`;
      if (b == null) s += `<polyline points="${xb - 9},18 ${xb},24 ${xb - 9},30" stroke-width="2.5"/>`;
      [[a, ca], [b, cb]].forEach(([v, c]) => { if (v != null) s += `<line x1="${X0(v)}" y1="30" x2="${X0(v)}" y2="45" stroke-dasharray="2 3" opacity=".6"/><circle cx="${X0(v)}" cy="24" r="6" fill="${c ? 'currentColor' : 'none'}"/>`; });
      return s + '</svg>';
    };
    /* a graph on a grid: xs/ys = [max, grid step, label step], lines = list of point lists, axis titles */
    const grid = (xs, ys, lines, xt, yt, xlab) => {
      const L = 46, B = 214, W = 280, H = 190, X0 = (t) => +(L + (t * W) / xs[0]).toFixed(1), Y0 = (t) => +(B - (t * H) / ys[0]).toFixed(1);
      let s = svgOpen(350, 262, 'A graph on a grid') + '<g stroke-width=".6" opacity=".35">';
      for (let t = 0; t <= xs[0] + 1e-9; t += xs[1]) s += `<line x1="${X0(t)}" y1="${Y0(0)}" x2="${X0(t)}" y2="${Y0(ys[0])}"/>`;
      for (let t = 0; t <= ys[0] + 1e-9; t += ys[1]) s += `<line x1="${X0(0)}" y1="${Y0(t)}" x2="${X0(xs[0])}" y2="${Y0(t)}"/>`;
      s += `</g><line x1="${L}" y1="${B}" x2="${X0(xs[0])}" y2="${B}"/><line x1="${L}" y1="${B}" x2="${L}" y2="${Y0(ys[0])}"/>`;
      for (let t = 0; t <= xs[0] + 1e-9; t += xs[2]) s += txt(X0(t), B + 16, xlab ? xlab(t) : rd(t, 2));
      for (let t = 0; t <= ys[0] + 1e-9; t += ys[2]) s += txt(L - 6, Y0(t) + 4, rd(t, 2), 'end');
      lines.forEach((pts) => { s += `<polyline points="${pts.map(([x, y]) => X0(x) + ',' + Y0(y)).join(' ')}" stroke-width="2.4"/>`; });
      return s + txt(L + W / 2, B + 40, xt) + `<text x="14" y="${B - H / 2}" text-anchor="middle" fill="currentColor" stroke="none" transform="rotate(-90 14 ${B - H / 2})">${yt}</text></svg>`;
    };

    X.add('ic-manip', [
      { k: 'a', d: 2, c: 0, g: (r) => {
        const p = r.int(2, 6), q = r.int(2, 6), x = r.nz(-4, 6), y = r.nz(-5, 5), v = p * x - q * y;
        const a1 = r.int(2, 9), b1 = r.nz(-8, 8), a2 = r.nz(-6, 6), b2 = r.nz(-8, 8), A = a1 + a2, B = b1 + b2; if (!A || !B) return null;
        const m = r.int(2, 5), u = r.int(1, 9), n = r.int(2, 4), w = r.int(1, 9), X1 = m - n, C1 = m * u + n * w; if (!X1) return null;
        const h = r.int(2, 9), s1 = r.int(2, 7), t1 = r.int(1, 9); if (gcd(s1, t1) !== 1) return null;
        return { q: '', p: [
          { q: `Find the value of $ ${p}x - ${q}y$ when $x = ${x}$ and $y = ${y}$.`, m: 2, n: [v], a: String(v), ms: [`$ ${p} \\times ${sq(x)} - ${q} \\times ${sq(y)}$ [M1]`, `$ ${v}$ [A1]`] },
          { q: `Simplify $ ${two(a1, 'a', b1, 'b')}${T(a2, 'a')}${T(b2, 'b')}$.`, m: 2, e: `${A}*a+(${B})*b`, vars: ['a', 'b'], a: two(A, 'a', B, 'b'), ms: [`$ ${two(A, 'a', B, 'b')}$ [B2]`, `One correct term in an expression of two terms [B1]`] },
          { q: `Expand and simplify $ ${m}(x + ${u}) - ${n}(x - ${w})$.`, m: 2, e: `${X1}*x+(${C1})`, a: P([X1, C1]), ms: [`$ ${m}x + ${m * u} - ${n}x + ${n * w}$ [M1]`, `$ ${P([X1, C1])}$ [A1]`] },
          { q: `Factorise $ ${P([h * s1, h * t1])}$.`, m: 1, e: `${h}*(${s1}*x+${t1})`, a: `${h}(${P([s1, t1])})`, ms: [`$ ${h}(${P([s1, t1])})$ [B1]`] }] };
      } },
      { k: 'b', d: 3, c: 0, g: (r) => {
        const a = r.int(1, 9), b = r.int(1, 6), k = b + r.int(1, 6), per = [6, 2 * a - 2 * b], ar = [2, a - 2 * b, -a * b], area = (2 * k + a) * (k - b);
        const h = r.int(2, 6), p = r.int(1, 5), q = r.int(1, 7); if (gcd(p, q) !== 1 || p === q) return null;
        return { q: `A rectangle has length $(2x + ${a})$ cm and width $(x - ${b})$ cm.`, p: [
          { q: `Write an expression, in terms of $x$, for the perimeter of the rectangle. Simplify your answer.`, m: 2, e: `6*x+(${per[1]})`, a: P(per), ms: [`$2(2x + ${a}) + 2(x - ${b})$ or better [M1]`, `$ ${P(per)}$ [A1]`] },
          { q: `Expand and simplify $(2x + ${a})(x - ${b})$ to find an expression for the area of the rectangle.`, m: 2, e: `2*x^2+(${ar[1]})*x+(${ar[2]})`, a: P(ar), ms: [`Three of $2x^2$, $ ${T(-2 * b, 'x', true)}$, $ ${T(a, 'x', true)}$, $ ${-a * b}$ [M1]`, `$ ${P(ar)}$ [A1]`] },
          { q: `Find the area of the rectangle when $x = ${k}$.`, m: 1, n: [area], a: `${area} \\text{ cm}^2`, ms: [`$ ${2 * k + a} \\times ${k - b} = ${area}$ [B1]`] },
          { q: `Factorise completely $ ${h * p}x^2y + ${h * q}xy^2$.`, m: 2, e: `${h}*x*y*(${p}*x+${q}*y)`, vars: ['x', 'y'], a: `${h}xy(${two(p, 'x', q, 'y')})`, ms: [`$ ${h}xy(${two(p, 'x', q, 'y')})$ [B2]`, `A correct partial factorisation, e.g. $ ${h}x(${two(p, 'xy', q, 'y^2')})$ or $xy(${two(h * p, 'x', h * q, 'y')})$ [B1]`] }] };
      } }
    ]);

    X.add('ic-indices', [
      { k: 'a', d: 2, c: 0, g: (r) => {
        const z = r.int(2, 99), b = r.pick([2, 3, 4, 5]), n = r.int(1, b === 2 ? 5 : 3), p = r.int(2, 5), m = r.int(2, 6), e = p > 3 ? 2 : r.pick([2, 3]);
        const B = r.pick([2, 3]), X2 = r.int(2, B === 2 ? 7 : 4), c1 = r.int(2, 8), c2 = r.int(2, 6), m1 = r.int(2, 9), m2 = r.int(2, 9);
        return { q: '', p: [
          { q: `Write down the value of $ ${z}^0$.`, m: 1, n: [1], a: '1', ms: [`$1$ [B1]`] },
          { q: `Find the value of $ ${b}^{-${n}}$. Give your answer as a fraction.`, m: 1, n: [1 / b ** n], a: `\\tfrac{1}{${b ** n}}`, ms: [`$\\dfrac{1}{${b ** n}}$ [B1]`] },
          { q: `Simplify $ ${c1}x^{${m1}} \\times ${c2}x^{${m2}}$.`, m: 2, e: `${c1 * c2}*x^${m1 + m2}`, a: `${c1 * c2}x^{${m1 + m2}}`, ms: [`$ ${c1 * c2}x^{${m1 + m2}}$ [B2]`, `$ ${c1 * c2}x^k$ or $kx^{${m1 + m2}}$ [B1]`] },
          { q: `Simplify $(${p}x^{${m}})^{${e}}$.`, m: 2, e: `${p ** e}*x^${m * e}`, a: `${p ** e}x^{${m * e}}`, ms: [`$ ${p ** e}x^{${m * e}}$ [B2]`, `$ ${p ** e}x^k$ or $kx^{${m * e}}$ [B1]`] },
          { q: `Find the value of $x$ when $ ${B}^x = ${B ** X2}$.`, m: 1, n: [X2], a: `x = ${X2}`, ms: [`$ ${X2}$ [B1]`] }] };
      } },
      { k: 'b', d: 3, c: 0, g: (r) => {
        const p = r.int(2, 7), q = r.int(2, 6), m1 = r.int(4, 9), m2 = -r.int(1, m1 - 1), n1 = r.int(2, 6), n2 = r.int(1, 4);
        const d = r.int(2, 6), kk = r.int(2, 5), a1 = r.int(2, 9), a2 = r.int(1, 4);
        const B = r.pick([2, 3, 4, 5, 10]), N = r.int(1, B === 2 ? 5 : B === 10 ? 3 : 3), k = r.int(2, 5), pp = r.int(2, 4), c = r.int(1, 6), TT = pp * k + c;
        return { q: '', p: [
          { q: `Simplify $ ${p}x^{${m1}}${pw('y', n1)} \\times ${q}x^{${m2}}${pw('y', n2)}$.`, m: 2, e: `${p * q}*x^${m1 + m2}*y^${n1 + n2}`, vars: ['x', 'y'], a: `${p * q}${pw('x', m1 + m2)}y^{${n1 + n2}}`, ms: [`$ ${p * q}${pw('x', m1 + m2)}y^{${n1 + n2}}$ [B2]`, `Two of the three parts correct in a single term [B1]`] },
          { q: `Simplify $ ${d * kk}a^{${a1}} \\div ${d}a^{-${a2}}$.`, m: 2, e: `${kk}*a^${a1 + a2}`, vars: ['a'], a: `${kk}a^{${a1 + a2}}`, ms: [`$ ${kk}a^{${a1 + a2}}$ [B2]`, `$ ${kk}a^k$ or $ka^{${a1 + a2}}$ [B1]`] },
          { q: `Find the value of $x$ when $ ${B}^x = \\dfrac{1}{${B ** N}}$.`, m: 1, n: [-N], a: `x = -${N}`, ms: [`$-${N}$ [B1]`] },
          { q: `Find the value of $k$ when $(x^k)^{${pp}} \\times ${pw('x', c)} = x^{${TT}}$.`, m: 2, n: [k], a: `k = ${k}`, ms: [`$ ${pp}k + ${c} = ${TT}$ [M1]`, `$k = ${k}$ [A1]`] }] };
      } }
    ]);

    X.add('ic-linear', [
      { k: 'a', d: 2, c: 0, g: (r) => {
        const a = r.int(2, 9), x1 = r.nz(-6, 12), b = r.nz(-15, 15), c = a * x1 + b;
        const p = r.int(3, 7), rr = r.int(1, p - 1), x2 = r.int(-4, 9), q = r.nz(-6, 6), s = p * (x2 - q) - rr * x2; if (!s) return null;
        const k = r.int(2, 6), m = r.nz(-9, 9);
        return { q: '', p: [
          { q: `Solve $ ${a}x ${sgn(b)} = ${c}$.`, m: 2, n: [x1], a: `x = ${x1}`, ms: [`$ ${a}x = ${c - b}$ [M1]`, `$x = ${x1}$ [A1]`] },
          { q: `Solve $ ${p}(x ${sgn(-q)}) = ${rr === 1 ? '' : rr}x ${sgn(s)}$.`, m: 3, n: [x2], a: `x = ${x2}`, ms: [`$ ${p}x ${sgn(-p * q)}$ [B1]`, `$ ${p - rr}x = ${s + p * q}$, or better [M1]`, `$x = ${x2}$ [A1]`] },
          { q: `Make $x$ the subject of the formula $y = \\dfrac{x}{${k}} ${sgn(m)}$.`, m: 2, e: `${k}*(y-(${m}))`, vars: ['y'], a: `x = ${k}(y ${sgn(-m)})`, ms: [`$y ${sgn(-m)} = \\dfrac{x}{${k}}$, or $ ${k}y = x ${sgn(k * m)}$ [M1]`, `$x = ${k}(y ${sgn(-m)})$ or $x = ${k}y ${sgn(-k * m)}$ [A1]`] }] };
      } },
      { k: 'b', d: 3, c: 0, g: (r) => {
        const x0 = r.int(15, 30), a = r.int(5, 40), c = 180 - 6 * x0 - a; if (!c || 3 * x0 + c <= 0 || 2 * x0 + a === 3 * x0 + c) return null;
        const big = Math.max(x0, 2 * x0 + a, 3 * x0 + c);
        const t = r.int(2, 6), kk = r.int(2, 9), p = r.int(1, 5), q = r.int(1, 5), s = r.int(1, 5), u = r.int(1, 5); if (t === kk || p * u === q * s) return null;
        const T1 = p * t + q * kk, T2 = s * t + u * kk, n1 = (v) => (v === 1 ? '' : v);
        return { q: '', p: [
          { q: `The angles of a triangle are $x^\\circ$, $(2x + ${a})^\\circ$ and $(${P([3, c])})^\\circ$. Write down an equation in $x$ and solve it.`, m: 3, n: [x0], a: `x = ${x0}`, ms: [`$x + 2x + ${a} + ${P([3, c])} = 180$ [M1]`, `$6x ${sgn(a + c)} = 180$, or better [M1]`.replace(' + 0 = 180', ' = 180'), `$x = ${x0}$ [A1]`] },
          { q: `Find the size of the largest angle of the triangle.`, m: 1, n: [big], a: `${big}^\\circ`, ms: [`$ ${big}^\\circ$ [B1] FT their value of $x$ `] },
          { q: `At a café, ${p} ${p === 1 ? 'cup' : 'cups'} of tea and ${q} ${q === 1 ? 'cake' : 'cakes'} cost &#36;${usd(T1).slice(2)}. ${s} ${s === 1 ? 'cup' : 'cups'} of tea and ${u} ${u === 1 ? 'cake' : 'cakes'} cost &#36;${usd(T2).slice(2)}. A cup of tea costs $t$ dollars and a cake costs $k$ dollars. Write down two equations and solve them to find $t$ and $k$. You must show all your working.`, m: 4, n: [t, kk], ord: true, how: 'Type t, then k, separated by a comma.', a: `t = ${t}, \\ k = ${kk}`,
            ms: [`$ ${n1(p)}t + ${n1(q)}k = ${T1}$ and $ ${n1(s)}t + ${n1(u)}k = ${T2}$ [B1]`, `Correct method to eliminate one letter [M1]`, `$t = ${t}$ [A1]`, `$k = ${kk}$ [A1]`] }] };
      } }
    ]);

    X.add('ic-ineq', [
      { k: 'a', d: 2, c: 0, g: (r) => {
        const a = r.int(-4, 1), b = a + r.int(3, 5), ca = r() < 0.5, cb = r() < 0.5, ns = ints(a, b, ca, cb), c = r.int(-9, 9) + 0.5, m = r.int(10, 18), M = m + r.int(4, 12);
        return { q: 'The number line shows an inequality.', f: nline(-5, 7, a, b, ca, cb), p: [
          { q: `Write down the inequality shown on the number line, using $x$.`, m: 2, a: `${a} ${ca ? '\\le' : '<'} x ${cb ? '\\le' : '<'} ${b}`, ms: [`$ ${a} ${ca ? '\\le' : '<'} x ${cb ? '\\le' : '<'} ${b}$ [B2]`, `One end correct, e.g. $x ${ca ? '\\ge' : '>'} ${a}$ or $x ${cb ? '\\le' : '<'} ${b}$, or both numbers correct with the wrong signs [B1]`] },
          { q: `List the integers that satisfy this inequality.`, m: 2, n: ns, how: 'Type the integers, separated by commas.', a: ns.join(',\\ '), ms: [`$ ${ns.join(',\\ ')}$ [B2]`, `One error or omission [B1]`] },
          { q: `Write down the smallest integer that satisfies $x > ${c}$.`, m: 1, n: [Math.ceil(c)], a: String(Math.ceil(c)), ms: [`$ ${Math.ceil(c)}$ [B1]`] },
          { q: `A club is for people aged at least ${m} and under ${M}. Write this as an inequality for the age, $A$ years, of a member.`, m: 1, a: `${m} \\le A < ${M}`, ms: [`$ ${m} \\le A < ${M}$ [B1]`] }] };
      } },
      { k: 'b', d: 3, c: 0, g: (r) => {
        const a = r.int(-6, -1), b = r.int(2, 6), c = r.int(a, b - 2), ns = ints(Math.max(a, c + 1), b, true, false);
        const lo = r.int(2, 8), hi = r.int(5, 20), K = r.pick([10, 20, 30, 40, 50, 60, 70, 80, 90]), N = Math.floor(Math.sqrt(K - 1e-9));
        if (Number.isInteger(Math.sqrt(K))) return null;
        return { q: '', p: [
          { q: `$x$ is an integer with $ ${a} \\le x < ${b}$ and $x > ${c}$. List all the possible values of $x$.`, m: 2, n: ns, how: 'Type the integers, separated by commas.', a: ns.join(',\\ '), ms: [`$ ${ns.join(',\\ ')}$ [B2]`, `One error or omission, or the values for $ ${a} \\le x < ${b}$ only [B1]`] },
          { q: `The temperature, $T$ °C, in a town one winter was always above $-${lo}$ °C and never more than ${hi} °C. Write this as an inequality in $T$.`, m: 2, a: `-${lo} < T \\le ${hi}`, ms: [`$-${lo} < T \\le ${hi}$ [B2]`, `$T > -${lo}$ or $T \\le ${hi}$, or both numbers correct with the wrong signs [B1]`] },
          { q: `Show your inequality for $T$ on a number line.`, m: 2, a: `\\text{Open circle at } -${lo}\\text{, closed circle at } ${hi}\\text{, joined by a line}`, ms: [`Open circle at $-${lo}$ and closed (filled) circle at $ ${hi}$ [B1]`, `A line joining them [B1]`] },
          { q: `$n$ is an integer and $n^2 < ${K}$. Write down the largest possible value of $n$ and the smallest possible value of $n$.`, m: 2, n: [N, -N], ord: true, how: 'Type the largest value, then the smallest, separated by a comma.', a: `${N} \\text{ and } -${N}`, ms: [`$ ${N}$ [B1]`, `$-${N}$ [B1]`] }] };
      } }
    ]);

    X.add('ic-seq', [
      { k: 'a', d: 2, c: 0, g: (r) => {
        const a = r.int(-8, 20), d = r.nz(-7, 9), t = [0, 1, 2, 3].map((i) => a + i * d), c = a - d, n = r.int(15, 40), N = r.pick([50, 100]);
        return { q: `The first four terms of a sequence are $ ${t.join(',\\ \\ ')}$.`, p: [
          { q: `Write down the next term.`, m: 1, n: [a + 4 * d], a: String(a + 4 * d), ms: [`$ ${a + 4 * d}$ [B1]`] },
          { q: `Write down the term-to-term rule.`, m: 1, a: `\\text{${d > 0 ? 'Add' : 'Subtract'} } ${Math.abs(d)}`, ms: [`${d > 0 ? 'Add' : 'Subtract'} $ ${Math.abs(d)}$ [B1]`] },
          { q: `Find an expression for the $n$th term of the sequence.`, m: 2, e: `${d}*n+(${c})`, vars: ['n'], a: P([d, c], 'n'), ms: [`$ ${P([d, c], 'n')}$ [B2]`, `$ ${T(d, 'n', true)} + k$ for any $k$ [B1]`] },
          { q: `Find the ${N}th term of the sequence.`, m: 1, n: [d * N + c], a: String(d * N + c), ms: [`$ ${d * N + c}$ [B1] FT their $n$th term`] },
          { q: `Which term of the sequence is equal to $ ${d * n + c}$?`, m: 2, n: [n], a: `\\text{the } ${n}\\text{th term}`, ms: [`$ ${P([d, c], 'n')} = ${d * n + c}$ [M1]`, `$ ${n}$ [A1]`] }] };
      } },
      { k: 'b', d: 3, c: 0, g: (r) => {
        const k = r.pick([1, 2, 3]), c = r.int(-4, 9), s = [1, 2, 3, 4, 5].map((n) => k * n * n + c), j = r.pick([1, 2]), e = r.int(-5, 9), u = [1, 2, 3, 4].map((n) => j * n ** 3 + e);
        if ((k === 1 && c === 0) || (j === 1 && e === 0)) return null;
        const N = r.int(7, 14), V = k * N * N + c;
        return { q: '', p: [
          { q: `The first five terms of a sequence are $ ${s.join(',\\ \\ ')}$. Find an expression for the $n$th term.`, m: 2, e: `${k}*n^2+(${c})`, vars: ['n'], a: P([k, 0, c], 'n'), ms: [`$ ${P([k, 0, c], 'n')}$ [B2]`, `$ ${k === 1 ? '' : k}n^2 + a$ for any $a$, or a correct comparison with the square numbers [B1]`] },
          { q: `Find the 10th term of this sequence.`, m: 1, n: [100 * k + c], a: String(100 * k + c), ms: [`$ ${100 * k + c}$ [B1] FT their $n$th term`] },
          { q: `Which term of this sequence is equal to $ ${V}$?`, m: 2, n: [N], a: `\\text{the } ${N}\\text{th term}`, ms: [`$ ${P([k, 0, c], 'n')} = ${V}$, or $n^2 = ${N * N}$ [M1]`, `$ ${N}$ [A1]`] },
          { q: `The first four terms of another sequence are $ ${u.join(',\\ \\ ')}$. Find an expression for the $n$th term of this sequence.`, m: 2, e: `${j}*n^3+(${e})`, vars: ['n'], a: P([j, 0, 0, e], 'n'), ms: [`$ ${P([j, 0, 0, e], 'n')}$ [B2]`, `$ ${j === 1 ? '' : j}n^3 + a$ for any $a$, or a correct comparison with the cube numbers [B1]`] }] };
      } }
    ]);

    X.add('ic-practical', [
      { k: 'a', d: 2, c: 0, g: (r) => {
        const D = r.pick([4, 6, 8, 10, 12]), t1 = r.pick([20, 30, 40, 60]), s = r.pick([10, 20, 30, 40]), t2 = r.pick([20, 30, 40]), T0 = t1 + s + t2, h = r.int(8, 15);
        const v1 = (D * 60) / t1, v2 = (D * 60) / t2, av = (2 * D * 60) / T0;
        if (!Number.isInteger(v1) || !Number.isInteger(v2) || !Number.isInteger(av * 10) || T0 > 150 || v1 === v2) return null;
        const top = Math.ceil(T0 / 30) * 30, f = grid([top, 10, 30], [D <= 6 ? 6 : 12, D <= 6 ? 1 : 2, D <= 6 ? 1 : 2], [[[0, 0], [t1, D], [t1 + s, D], [T0, 0]]], 'Time', 'Distance from home (km)', (m) => clock(h, m).replace('\\ ', ' '));
        return { q: `A student cycles from home to a park, stays there, and then cycles home. The travel graph shows the journey.`, f, c: 0, p: [
          { q: `How many minutes did the student stay at the park?`, m: 1, n: [s], a: `${s} \\text{ minutes}`, ms: [`$ ${s}$ [B1]`] },
          { q: `Find the speed of the student on the way to the park, in kilometres per hour.`, m: 2, n: [v1], a: `${v1} \\text{ km/h}`, ms: [`$ ${D} \\div \\dfrac{${t1}}{60}$ [M1]`, `$ ${v1}$ [A1]`] },
          { q: `Was the student faster on the way to the park or on the way home? Give a reason.`, m: 1, a: `\\text{On the way ${v2 > v1 ? 'home' : 'to the park'}: that line is steeper}`, ms: [`On the way ${v2 > v1 ? 'home' : 'to the park'}, because the line is steeper (or because of correct speeds) [B1]`] },
          { q: `At what time did the student arrive home?`, m: 1, a: clock(h, T0), ms: [`$ ${clock(h, T0)}$ [B1]`] },
          { q: `Find the average speed for the whole time the student was away from home, in kilometres per hour.`, m: 2, n: [av], a: `${av} \\text{ km/h}`, ms: [`$ ${2 * D} \\div \\dfrac{${T0}}{60}$ [M1]`, `$ ${av}$ [A1]`] }] };
      } },
      { k: 'b', d: 3, c: 1, g: (r) => {
        const X1 = r.pick([16, 24, 32, 40, 48, 56, 64, 72]), M = r.pick([100, 150, 200, 250, 300]), V = r.pick([40, 48, 56, 64, 72, 80, 88, 96, 104, 112]);
        return { q: `The conversion graph changes kilometres into miles. It is a straight line through $(0, 0)$ and $(80, 50)$.`, f: grid([80, 8, 16], [50, 5, 10], [[[0, 0], [80, 50]]], 'Kilometres', 'Miles'), c: 1, p: [
          { q: `Use the graph to change ${X1} km into miles.`, m: 1, n: [(X1 * 5) / 8], a: `${(X1 * 5) / 8} \\text{ miles}`, ms: [`$ ${(X1 * 5) / 8}$ [B1]`] },
          { q: `Change ${M} miles into kilometres.`, m: 2, n: [(M * 8) / 5], a: `${(M * 8) / 5} \\text{ km}`, ms: [`$ ${M} \\div 50 \\times 80$, or a correct reading scaled up [M1]`, `$ ${(M * 8) / 5}$ [A1]`] },
          { q: `Find the gradient of the line.`, m: 1, n: [0.625], a: `0.625`, ms: [`$\\dfrac{50}{80} = 0.625$ (or $\\frac58$) [B1]`] },
          { q: `Write down what the gradient of the line represents.`, m: 1, a: `\\text{The number of miles in one kilometre}`, ms: [`The number of miles in $1$ km (miles per kilometre) [B1]`] },
          { q: `A car travels at ${V} km/h. Change this speed into miles per hour.`, m: 1, n: [(V * 5) / 8], a: `${(V * 5) / 8} \\text{ mph}`, ms: [`$ ${V} \\times 0.625 = ${(V * 5) / 8}$ [B1]`] }] };
      } },
      { k: 'c', d: 3, c: 1, g: (r) => {
        const F0 = r.pick([2, 2.5, 3, 3.5, 4, 5]), rt = r.pick([1.2, 1.25, 1.5, 1.6, 1.75, 1.8, 2, 2.4]), d1 = r.int(4, 15), C = r.int(10, 30) * rt + F0, d2 = rd((C - F0) / rt, 6);
        if (!Number.isInteger(d2)) return null;
        return { q: `A taxi company charges a fixed amount plus an amount for each kilometre travelled. The graph of the cost, $C$ dollars, against the distance, $d$ km, is a straight line through $(0, ${F0})$ and $(10, ${rd(F0 + 10 * rt, 2)})$.`, c: 1, p: [
          { q: `Write down the fixed amount.`, m: 1, n: [F0], a: usd(F0), ms: [`${usd(F0)} [B1]`] },
          { q: `Find the gradient of the line and write down what it represents.`, m: 2, n: [rt], a: `${rt} \\text{: the cost in dollars for each kilometre}`, ms: [`$\\dfrac{${rd(F0 + 10 * rt, 2)} - ${F0}}{10} = ${rt}$ [B1]`, `The cost (in dollars) per kilometre [B1]`] },
          { q: `Find the cost of a journey of ${d1} km.`, m: 1, n: [rd(F0 + d1 * rt, 2)], a: usd(F0 + d1 * rt), ms: [`$ ${F0} + ${d1} \\times ${rt} = ${rd(F0 + d1 * rt, 2)}$ [B1]`] },
          { q: `A journey costs ${usd(C)}. Find the distance travelled.`, m: 2, n: [d2], a: `${d2} \\text{ km}`, ms: [`$(${rd(C, 2)} - ${F0}) \\div ${rt}$ [M1]`, `$ ${d2}$ [A1]`] }] };
      } }
    ]);

    X.add('ic-graphs', [
      { k: 'a', d: 2, c: 0, g: (r) => {
        const p = r.int(-3, 1), q = p + r.int(2, 5), b = -(p + q), c = p * q, f = (x) => x * x + b * x + c, xs = []; for (let x = p - 1; x <= q + 1; x++) xs.push(x);
        const h = (p + q) / 2, miss = [1, Math.floor(xs.length / 2), xs.length - 2].filter((v, i, s) => s.indexOf(v) === i), tt = xs.find((x) => x < h - 0.6 && x !== p) ?? null; if (tt == null) return null;
        const K = f(tt), row = xs.map((x, i) => (miss.includes(i) ? '' : String(f(x))));
        return { q: `This is a table of values for $y = ${P([1, b, c])}$.` + table([['x', ...xs.map(String)], ['y', ...row]]), p: [
          { q: `Complete the table. Type the missing values of $y$ in order, from left to right.`, m: 2, n: miss.map((i) => f(xs[i])), ord: true, how: 'Type the missing values in order, separated by commas.', a: miss.map((i) => f(xs[i])).join(',\\ '), ms: [`$ ${miss.map((i) => f(xs[i])).join(',\\ ')}$ [B2]`, `One or two correct [B1]`] },
          { q: `The graph of $y = ${P([1, b, c])}$ is drawn from the completed table. Use it to solve $ ${P([1, b, c])} = 0$.`, m: 2, n: [p, q], how: 'Type both solutions, separated by a comma.', a: `x = ${p} \\text{ or } x = ${q}`, ms: [`$ ${p}$ [B1]`, `$ ${q}$ [B1]`] },
          { q: `Write down the equation of the line of symmetry of the graph. It is $x = k$: type $k$.`, m: 1, n: [h], a: `x = ${h}`, ms: [`$x = ${h}$ [B1]`] },
          { q: `Use the graph to solve $ ${P([1, b, c])} = ${K}$.`, m: 2, n: [tt, p + q - tt], how: 'Type both solutions, separated by a comma.', a: `x = ${tt} \\text{ or } x = ${p + q - tt}`, ms: [`Draws the line $y = ${K}$, or one solution [M1]`, `$ ${tt}$ and $ ${p + q - tt}$ [A1]`] }] };
      } },
      { k: 'b', d: 3, c: 1, g: (r) => {
        const a = r.pick([1, 2, 3]), b = r.int(2, 6), f = (x) => -x * x + a * x + b, D = a * a + 4 * b, s = Math.sqrt(D); if (Number.isInteger(s)) return null;
        const r1 = (a - s) / 2, r2 = (a + s) / 2, lo = Math.floor(r1), hi = Math.ceil(r2), xs = []; for (let x = lo; x <= hi; x++) xs.push(x);
        const miss = [1, xs.length - 2], h = a / 2, tt = lo + 1, K = f(tt);
        return { q: `This is a table of values for $y = ${P([-1, a, b])}$.` + table([['x', ...xs.map(String)], ['y', ...xs.map((x, i) => (miss.includes(i) ? '' : String(f(x))))]]), p: [
          { q: `Complete the table. Type the missing values of $y$ in order, from left to right.`, m: 2, n: miss.map((i) => f(xs[i])), ord: true, how: 'Type the missing values in order, separated by commas.', a: miss.map((i) => f(xs[i])).join(',\\ '), ms: [`$ ${f(xs[miss[0]])}$ [B1]`, `$ ${f(xs[miss[1]])}$ [B1]`] },
          { q: `The graph is drawn from the completed table. Use it to solve $ ${P([-1, a, b])} = 0$. ${one.replace('answer', 'answers')}`, m: 2, n: [r1, r2], dp: 1, pm: 0.15, how: 'Type both solutions to 1 decimal place, separated by a comma.', a: `x = ${f1(r1)} \\text{ or } x = ${f1(r2)}`, ms: [`$ ${f1(r1)}$ (accept $ ${f1(r1 - 0.1)}$ to $ ${f1(r1 + 0.1)}$) [B1]`, `$ ${f1(r2)}$ (accept $ ${f1(r2 - 0.1)}$ to $ ${f1(r2 + 0.1)}$) [B1]`] },
          { q: `Write down the equation of the line of symmetry of the graph. It is $x = k$: type $k$.`, m: 1, n: [h], a: `x = ${h}`, ms: [`$x = ${h}$ [B1]`] },
          { q: `Write down the coordinates of the point where the graph crosses the $y$-axis.`, m: 1, n: [0, b], ord: true, how: xy, a: `(0, ${b})`, ms: [`$(0, ${b})$ [B1]`] },
          { q: `Use the graph to solve $ ${P([-1, a, b])} = ${K}$.`, m: 2, n: [tt, a - tt], how: 'Type both solutions, separated by a comma.', a: `x = ${tt} \\text{ or } x = ${a - tt}`, ms: [`Draws the line $y = ${K}$, or one solution [M1]`, `$ ${tt}$ and $ ${a - tt}$ [A1]`] }] };
      } },
      { k: 'c', d: 3, c: 1, g: (r) => {
        const [A, m, s] = r.pick([[4, 1, 2], [8, 2, 2], [12, 3, 2], [9, 1, 3], [18, 2, 3], [16, 4, 2], [16, 1, 4]]), xs = [-4, -2, -1, -0.5, 0.5, 1, 2, 4], miss = [0, 3, 6], k = r.pick([-8, -4, -2, 2, 4, 8].filter((v) => xs.includes(A / v)));
        if (k == null) return null;
        return { q: `This is a table of values for $y = \\dfrac{${A}}{x}$, $x \\ne 0$.` + table([['x', ...xs.map(String)], ['y', ...xs.map((x, i) => (miss.includes(i) ? '' : String(A / x)))]]), p: [
          { q: `Complete the table. Type the missing values of $y$ in order, from left to right.`, m: 3, n: miss.map((i) => A / xs[i]), ord: true, how: 'Type the missing values in order, separated by commas.', a: miss.map((i) => A / xs[i]).join(',\\ '), ms: miss.map((i) => `$ ${A / xs[i]}$ [B1]`) },
          { q: `Explain why there is no value of $y$ when $x = 0$.`, m: 1, a: `\\dfrac{${A}}{0} \\text{ cannot be worked out}`, ms: [`Cannot divide by $0$ [B1]`] },
          { q: `The graph of $y = \\dfrac{${A}}{x}$ is drawn. Use it to solve $\\dfrac{${A}}{x} = ${k}$.`, m: 1, n: [A / k], a: `x = ${A / k}`, ms: [`$ ${A / k}$ [B1]`] },
          { q: `The line $y = ${m === 1 ? '' : m}x$ is drawn on the same grid. Find the $x$-coordinates of the points where the line meets the curve.`, m: 2, n: [s, -s], how: 'Type both values, separated by a comma.', a: `x = ${s} \\text{ or } x = -${s}`, ms: [`One correct value, or $ ${m === 1 ? '' : m}x^2 = ${A}$ [M1]`, `$ ${s}$ and $-${s}$ [A1]`] }] };
      } }
    ]);

    /* a draw with awkward numbers is tried again here with fresh numbers, so the next seed's question is not repeated */
    ['ic-manip', 'ic-indices', 'ic-linear', 'ic-ineq', 'ic-seq', 'ic-practical', 'ic-graphs'].forEach((id) => X.T[id].forEach((t) => {
      const g = t.g; t.g = (r, H) => { for (let i = 0; i < 60; i++) { const x = g(r, H); if (x) return x; } return null; };
    }));
  }
  {
    /* ---------- group C: coordinate geometry and geometry (C3, C4) ---------- */
    const r1 = (v) => Math.round(v * 10) / 10;
    const b3 = (v) => { const t = r1(v); return (t < 10 ? '00' : t < 100 ? '0' : '') + t; };
    /* a bearing to 1 decimal place, keeping three figures before the point: 047.5 */
    const b3f = (v) => { const t = rd(v, 1); return (t < 10 ? '00' : t < 100 ? '0' : '') + t.toFixed(1); };
    const yxC = (m, c) => lineT(m, c);
    /* small line drawings in the house style: 1.5 px strokes in the text colour, and NOT TO SCALE where it matters */
    const svgO = (w, h, label) => `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${label}" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" font-size="14" font-family="inherit">`;
    const tx = (x, y, s, extra) => `<text x="${r1(x)}" y="${r1(y)}" text-anchor="middle" dominant-baseline="middle" fill="currentColor" stroke="none"${extra || ''}>${s}</text>`;
    const nts = (w, h) => `<text x="${w - 4}" y="${h - 4}" text-anchor="end" font-size="10" fill="currentColor" stroke="none" opacity=".55" letter-spacing=".5">NOT TO SCALE</text>`;
    const ln = (a, b, extra) => `<line x1="${r1(a[0])}" y1="${r1(a[1])}" x2="${r1(b[0])}" y2="${r1(b[1])}"${extra || ''}/>`;
    const dot = (p) => `<circle cx="${r1(p[0])}" cy="${r1(p[1])}" r="2.6" fill="currentColor" stroke="none"/>`;
    const neg = (v) => String(v).replace('-', '−');
    /* a coordinate grid, one square per unit, with lines y = mx + c drawn across it and labelled points */
    const gridFig = (lines, pts, label, X0 = -5, X1 = 5, Y0 = -6, Y1 = 6) => {
      const u = 20, pad = 22, W = (X1 - X0) * u + 2 * pad, H = (Y1 - Y0) * u + 2 * pad, X = (x) => pad + (x - X0) * u, Y = (y) => pad + (Y1 - y) * u;
      let s = svgO(W, H, label);
      for (let x = X0; x <= X1; x++) s += ln([X(x), Y(Y0)], [X(x), Y(Y1)], ' stroke-width=".5" opacity=".4"');
      for (let y = Y0; y <= Y1; y++) s += ln([X(X0), Y(y)], [X(X1), Y(y)], ' stroke-width=".5" opacity=".4"');
      s += ln([X(X0), Y(0)], [X(X1), Y(0)]) + ln([X(0), Y(Y0)], [X(0), Y(Y1)]);
      s += tx(X(X1) + 12, Y(0), 'x', ' font-style="italic"') + tx(X(0), Y(Y1) - 12, 'y', ' font-style="italic"');
      for (let x = X0; x <= X1; x++) if (x) s += tx(X(x), Y(0) + 9, neg(x), ' font-size="9"');
      for (let y = Y0; y <= Y1; y++) if (y) s += tx(X(0) - 8, Y(y), neg(y), ' font-size="9"');
      s += tx(X(0) - 7, Y(0) + 9, '0', ' font-size="9"');
      lines.forEach(([m, c, name]) => {
        const P = []; [[X0, m * X0 + c], [X1, m * X1 + c]].forEach((p) => P.push(p));
        if (m) { [Y0, Y1].forEach((y) => { const x = (y - c) / m; if (x > X0 && x < X1) P.push([x, y]); }); }
        const In = P.filter(([x, y]) => x >= X0 - 1e-9 && x <= X1 + 1e-9 && y >= Y0 - 1e-9 && y <= Y1 + 1e-9).sort((a, b) => a[0] - b[0]);
        if (In.length < 2) return;
        const A = In[0], B = In[In.length - 1];
        s += ln([X(A[0]), Y(A[1])], [X(B[0]), Y(B[1])], ' stroke-width="2"');
        if (name) { const t = 0.85, L = [A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t]; s += tx(X(L[0]) + 12, Y(L[1]) - (m > 0 ? -10 : 10), name, ' font-style="italic" font-weight="600"'); }
      });
      pts.forEach(([x, y, l]) => { s += dot([X(x), Y(y)]) + tx(X(x) + 10, Y(y) - 10, l, ' font-weight="600"'); });
      return s + '</svg>';
    };

    /* ---------- Coordinate geometry ---------- */
    X.add('ic-lines', [
      { k: 'a', d: 2, c: 0, g: (r) => {
        const m = r.pick([-3, -2, -1, 1, 2, 3, 0.5, -0.5]), run = m % 1 ? r.pick([2, 4]) : r.pick([1, 2, 3]);
        /* A and B: grid points on the line, off the axes and inside the grid */
        let c = 0, ok = [];
        for (let i = 0; i < 12 && !ok.length; i++) { c = r.int(-4, 4); ok = [-4, -3, -2, -1, 1, 2, 3].filter((x) => { const y = m * x + c, xb = x + run, yb = y + m * run; return Number.isInteger(y) && y && Math.abs(y) <= 5 && xb <= 5 && xb && yb && Math.abs(yb) <= 5; }); }
        if (!ok.length) return null;
        const xa = r.pick(ok), A = [xa, m * xa + c], B = [xa + run, m * (xa + run) + c];
        return { q: 'The diagram shows a straight line drawn on a grid. The points $A$ and $B$ lie on the line.', f: gridFig([[m, c]], [[A[0], A[1], 'A'], [B[0], B[1], 'B']], 'A straight line through the points A and B on a coordinate grid'), p: [
          { q: 'Write down the coordinates of the point $A$.', m: 1, n: A, ord: true, how: xy, a: `(${A})`, ms: [`$(${A[0]}, ${A[1]})$ [B1]`] },
          { q: 'Write down the coordinates of the point $B$.', m: 1, n: B, ord: true, how: xy, a: `(${B})`, ms: [`$(${B[0]}, ${B[1]})$ [B1]`] },
          { q: 'Find the gradient of the line.', m: 2, n: [m], a: fr(m), ms: [`Rise and run counted on the grid, e.g. $\\dfrac{${m * run}}{${run}}$ [M1]`, `$${fr(m)}$ [A1]`] },
          { q: 'Write down the coordinates of the point where the line crosses the $y$-axis.', m: 1, n: [0, c], ord: true, how: xy, a: `(0, ${c})`, ms: [`$(0, ${c})$ [B1]`] }] };
      } },
      { k: 'b', d: 3, c: 0, g: (r) => {
        const m = r.nz(-3, 3), c = r.int(-3, 3), xs = [-2, -1, 0, 1, 2, 3], ys = xs.map((x) => m * x + c), gap = [1, 3, 5].map((i) => (i + r.int(0, 1)) % 6).sort((a, b) => a - b);
        if (new Set(gap).size < 3) return null;
        const row = ys.map((y, i) => (gap.includes(i) ? '' : String(y))), even = m % 2 === 0, xh = r.pick([-1.5, -0.5, 0.5, 1.5, 2.5]), vh = m * xh + c;
        return { q: `A table of values for $y = ${yxC(m, c)}$.${table([['x'].concat(xs), ['y'].concat(row)])}`, p: [
          { q: 'Complete the table.', m: 2, n: gap.map((i) => ys[i]), ord: true, how: 'Type the missing values of y in order, separated by commas.', a: gap.map((i) => ys[i]).join(',\\ '), ms: [`$${gap.map((i) => ys[i]).join(',\\ ')}$ [B2]`, `B1 for two correct`] },
          { q: `On a grid, draw the graph of $y = ${yxC(m, c)}$ for $-2 \\le x \\le 3$.`, m: 2, a: `\\text{a ruled straight line from } (-2, ${ys[0]}) \\text{ to } (3, ${ys[5]})`, ms: ['All six points plotted correctly [B1] FT their table', 'One ruled straight line through all the points [B1]'] },
          even ? { q: `Use your graph to find the value of $x$ when $y = ${vh}$.`, m: 1, n: [xh], tol: 0.1, a: `x = ${xh}`, ms: [`$${xh}$ [B1] FT their graph`] }
            : { q: `Use your graph to find the value of $y$ when $x = ${xh}$.`, m: 1, n: [vh], tol: 0.1, a: `y = ${vh}`, ms: [`$${vh}$ [B1] FT their graph`] },
          { q: 'Find the gradient of the line, using two points on your graph.', m: 2, n: [m], a: String(m), ms: [`Rise $\\div$ run from two points on the line, e.g. $\\dfrac{${ys[5] - ys[0]}}{5}$ [M1]`, `$${m}$ [A1]`] }] };
      } }
    ]);

    X.add('ic-lineq', [
      { k: 'a', d: 2, c: 0, g: (r) => {
        const m = r.nz(-5, 5), c0 = r.nz(-8, 8), p = r.nz(-4, 4);
        let q = r.int(-8, 8); if (q - m * p === c0) q += 1;
        const c = q - m * p;
        return { q: `The equation of a straight line is $y = ${yxC(m, c0)}$.`, p: [
          { q: 'Write down the gradient of the line.', m: 1, n: [m], a: String(m), ms: [`$${m}$ [B1]`] },
          { q: 'Write down the coordinates of the point where the line crosses the $y$-axis.', m: 1, n: [0, c0], ord: true, how: xy, a: `(0, ${c0})`, ms: [`$(0, ${c0})$ [B1]`] },
          { q: `Find the equation of the line that is parallel to $y = ${yxC(m, c0)}$ and passes through the point $(${p}, ${q})$. Give your answer in the form $y = mx + c$.`, m: 2, e: `${m}*x+(${c})`, how: 'Type the equation as y = …, e.g. y = 3x - 2.', a: `y = ${yxC(m, c)}`,
            ms: [`$y = ${yxC(m, c)}$ [B2]`, `B1 for $y = ${yxC(m, 0)} + c$ with $c \\ne ${c}$, or for $${q} = ${m} \\times ${sq(p)} + c$ seen`] },
          { q: `Write down the equation of the line through $(${p}, ${q})$ that is parallel to the $${q ? 'x' : 'y'}$-axis.`, m: 1, n: [q ? q : p], how: `Type the number k, where the line is ${q ? 'y' : 'x'} = k.`, a: q ? `y = ${q}` : `x = ${p}`, ms: [`$${q ? 'y = ' + q : 'x = ' + p}$ [B1]`] }] };
      } },
      { k: 'b', d: 3, c: 0, g: (r) => {
        const m = r.pick([-3, -2, -1, 1, 2, 3, 0.5, -0.5]), half = m % 1 !== 0, c = r.int(-4, 4), p = half ? 2 * r.int(-1, 2) : r.int(-3, 4);
        let q = r.int(-6, 8); if (q - m * p === c) q += 1;
        const cM = q - m * p, ks = (half ? [-6, -4, -2, 0, 2, 4, 6, 8] : [-3, -2, -1, 0, 1, 2, 3, 4, 5]).filter((x) => x !== p), k = r.pick(ks), v = m * k + cM, run = half ? 2 : 1;
        return { q: 'The diagram shows the straight line $L$ drawn on a grid.', f: gridFig([[m, c, 'L']], [], 'A straight line L drawn on a coordinate grid'), p: [
          { q: 'Find the gradient of the line $L$.', m: 2, n: [m], a: fr(m), ms: [`Rise $\\div$ run counted from the grid, e.g. $\\dfrac{${m * run}}{${run}}$ [M1]`, `$${fr(m)}$ [A1]`] },
          { q: 'Find the equation of the line $L$ in the form $y = mx + c$.', m: 2, e: `${m}*x+(${c})`, how: 'Type the equation as y = …, e.g. y = 3x - 2.', a: `y = ${yxC(m, c)}`, ms: [`$y = ${yxC(m, c)}$ [B2] FT their gradient`, `B1 for $y = kx ${sg(c)}$ with $k \\ne 0$, or $y = ${yxC(m, 0)} + c$ seen`] },
          { q: `The line $M$ is parallel to $L$ and passes through the point $(${p}, ${q})$. Find the equation of $M$.`, m: 2, e: `${m}*x+(${cM})`, how: 'Type the equation as y = …, e.g. y = 3x - 2.', a: `y = ${yxC(m, cM)}`, ms: [`$${q} = ${fr(m)} \\times ${sq(p)} + c$, or a correct line with gradient $${fr(m)}$ [M1]`, `$y = ${yxC(m, cM)}$ [A1]`] },
          { q: `The point $(k, ${v})$ lies on the line $M$. Find the value of $k$.`, m: 2, n: [k], a: `k = ${k}`, ms: [`$${v} = ${fr(m)}k ${sg(cM)}$ [M1]`, `$k = ${k}$ [A1]`] }] };
      } }
    ]);

    /* ---------- Geometry ---------- */
    const DIR = [['north-east', 45], ['south-east', 135], ['south-west', 225], ['north-west', 315], ['east', 90], ['south', 180], ['west', 270]];
    X.add('ic-construct', [
      { k: 'a', d: 2, c: 0, g: (r) => {
        const S = r.pick([20000, 25000, 50000]), d = r.int(4, 24) / 2, km = (d * S) / 100000, b0 = r.int(10, 340), back = (b0 + 180) % 360, [w, bw] = r.pick(DIR);
        const [s1, s2, s3] = r.pick([[7, 5, 6], [8, 6, 5], [9, 7, 6], [8, 7, 5], [10, 8, 7], [9, 6, 8], [7, 7, 5]]), ang = r.pick([[r.int(15, 85), 'acute'], [r.int(95, 175), 'obtuse'], [r.int(190, 350), 'reflex']]);
        if (b0 === 180) return null;
        return { q: '', p: [
          { q: `A map is drawn to a scale of $1 : ${big(S)}$. Two villages are ${d} cm apart on the map. Find the actual distance between the villages in kilometres.`, m: 2, n: [km], a: `${rd(km, 4)} \\text{ km}`, ms: [`$${d} \\times ${big(S)}$ $= ${big(rd(d * S, 2))}$ cm [M1]`, `$${rd(km, 4)}$ km [A1]`] },
          { q: `The bearing of village $B$ from village $A$ is $${b3(b0)}^\\circ$. Find the bearing of $A$ from $B$.`, m: 1, n: [back], how: 'Type the bearing in degrees, e.g. 245.', a: `${b3(back)}^\\circ`, ms: [`$${b3(back)}^\\circ$ [B1]`] },
          { q: `A farm $F$ is due ${w} of village $A$. Write down the bearing of $F$ from $A$.`, m: 1, n: [bw], how: 'Type the bearing in degrees, e.g. 245.', a: `${b3(bw)}^\\circ`, ms: [`$${b3(bw)}^\\circ$ [B1]`] },
          { q: `Write down the mathematical name for an angle of $${ang[0]}^\\circ$.`, m: 1, a: `\\text{${ang[1]}}`, ms: [`${ang[1]} [B1]`] },
          { q: `Using a ruler and compasses only, construct a triangle with sides ${s1} cm, ${s2} cm and ${s3} cm. Leave in your construction arcs.`, m: 2, a: `\\text{a triangle with sides } ${s1}, ${s2}, ${s3} \\text{ cm, arcs shown}`,
            ms: [`One side of ${s1} cm drawn with a ruler, and two arcs of radius ${s2} cm and ${s3} cm from its ends [B1]`, `Triangle completed to within 2 mm, with the arcs showing [B1]`] }] };
      } },
      { k: 'b', d: 3, c: 1, g: (r) => {
        const d1 = r.int(5, 30), d2 = r.int(5, 30), sc = r.pick([2, 4, 5]), D = Math.hypot(d1, d2), ang = (Math.atan2(d2, d1) * 180) / Math.PI, back = ang + 180;
        if (d1 === d2 || Number.isInteger(D)) return null;
        return { q: `A ship sails ${d1} km due north from a port $P$ to a point $Q$. It then sails ${d2} km due east from $Q$ to a point $R$.`, p: [
          { q: `Write down the size of angle $PQR$.`, m: 1, n: [90], a: '90^\\circ', ms: ['$90^\\circ$ [B1]'] },
          { q: `Calculate the distance $PR$. ${s3}`, m: 2, n: [D], sf: 3, a: `${p3(D)} \\text{ km}`, ms: [`$${d1}^2 + ${d2}^2$ [M1]`, `$${p3(D)}$ km [A1]`] },
          { q: `Calculate the bearing of $R$ from $P$. ${one}`, m: 3, n: [ang], dp: 1, how: 'Type the bearing in degrees, e.g. 245.', a: `${b3f(ang)}^\\circ`, ms: [`$\\tan(\\text{angle } QPR) = \\dfrac{${d2}}{${d1}}$ [M1]`, `$\\tan^{-1}\\dfrac{${d2}}{${d1}}$ [M1]`, `$${b3f(ang)}^\\circ$ [A1]`] },
          { q: `Find the bearing of $P$ from $R$. ${one}`, m: 1, n: [back], dp: 1, how: 'Type the bearing in degrees, e.g. 245.', a: `${b3f(back)}^\\circ`, ms: [`$${b3f(back)}^\\circ$ [B1] FT $180 +$ their (c)`] },
          { q: `A scale drawing of the journey uses 1 cm to represent ${sc} km. Find the length of $PR$ on the scale drawing. ${one}`, m: 1, n: [D / sc], dp: 1, a: `${f1(D / sc)} \\text{ cm}`, ms: [`$${f1(D / sc)}$ cm [B1] FT their $PR$ divided by ${sc}`] }] };
      } }
    ]);

    X.add('ic-similar', [
      { k: 'a', d: 2, c: 0, g: (r) => {
        const k = r.pick([1.5, 2, 2.5, 3]), [a, b, c] = r.pick([[4, 6, 7], [4, 5, 8], [6, 8, 9], [2, 4, 5], [6, 7, 10], [4, 7, 8]]), B = r.int(30, 80), A = r.int(35, 140 - B);
        return { q: `Triangle $PQR$ is similar to triangle $ABC$, with $A$ matching $P$, $B$ matching $Q$ and $C$ matching $R$. $AB = ${a}$ cm, $BC = ${b}$ cm, $AC = ${c}$ cm and $PQ = ${rd(a * k, 2)}$ cm.`, p: [
          { q: 'Find the scale factor of the enlargement from triangle $ABC$ to triangle $PQR$.', m: 1, n: [k], a: String(k), ms: [`$${rd(a * k, 2)} \\div ${a} = ${k}$ [B1]`] },
          { q: 'Find $QR$.', m: 1, n: [b * k], a: `${rd(b * k, 2)} \\text{ cm}`, ms: [`$${rd(b * k, 2)}$ cm [B1] FT their scale factor`] },
          { q: 'Find $PR$.', m: 1, n: [c * k], a: `${rd(c * k, 2)} \\text{ cm}`, ms: [`$${rd(c * k, 2)}$ cm [B1] FT their scale factor`] },
          { q: `Angle $ABC = ${B}^\\circ$ and angle $BAC = ${A}^\\circ$. Find angle $PRQ$.`, m: 2, n: [180 - A - B], a: `${180 - A - B}^\\circ`, ms: [`Angle $ACB = 180 - ${A} - ${B}$ [M1]`, `$${180 - A - B}^\\circ$: similar triangles have equal angles [A1]`] }] };
      } },
      { k: 'b', d: 3, c: 1, g: (r) => {
        const ad = r.int(30, 90) / 10, db = r.int(15, 60) / 10, de = r.int(25, 80) / 10, k = (ad + db) / ad, bc = de * k;
        let ae = rd(ad + r.sign() * r.int(6, 20) / 10, 1); if (ae < 2.5) ae = rd(ad + r.int(6, 20) / 10, 1);
        const ec = ae * k - ae;
        return { q: `In triangle $ABC$, $D$ lies on $AB$ and $E$ lies on $AC$, with $DE$ parallel to $BC$. $AD = ${ad}$ cm, $DB = ${db}$ cm, $DE = ${de}$ cm and $AE = ${ae}$ cm.`, p: [
          { q: 'Explain why triangle $ADE$ is similar to triangle $ABC$.', m: 1, a: '\\text{equal angles}', ms: ['Angle $A$ is common, and angle $ADE =$ angle $ABC$ (corresponding angles, as $DE$ is parallel to $BC$) [B1]'] },
          { q: `Calculate $BC$. ${s3}`, m: 2, n: [bc], sf: 3, a: `${p3(bc)} \\text{ cm}`, ms: [`$${de} \\times \\dfrac{${rd(ad + db, 1)}}{${ad}}$ [M1]`, `$${p3(bc)}$ cm [A1]`] },
          { q: `Calculate $EC$. ${s3}`, m: 2, n: [ec], sf: 3, a: `${p3(ec)} \\text{ cm}`, ms: [`$AC = ${ae} \\times \\dfrac{${rd(ad + db, 1)}}{${ad}}$ $= ${p3(ae * k)}$ [M1]`, `$${p3(ec)}$ cm [A1]`] }] };
      } }
    ]);

    const SYM = { 3: 'equilateral triangle', 4: 'square', 5: 'regular pentagon', 6: 'regular hexagon', 8: 'regular octagon', 10: 'regular decagon' };
    X.add('ic-angles', [
      { k: 'a', d: 2, c: 0, g: (r) => {
        const n = r.pick([5, 6, 8, 9, 10, 12, 15, 18, 20]), e = 360 / n, nm = SYM[n] || 'regular polygon', rot = r() < 0.5;
        return { q: `A ${nm} has ${n} sides.`, p: [
          { q: 'Find the size of one exterior angle.', m: 1, n: [e], a: `${e}^\\circ`, ms: [`$360 \\div ${n} = ${e}$ [B1]`] },
          { q: 'Find the size of one interior angle.', m: 1, n: [180 - e], a: `${180 - e}^\\circ`, ms: [`$${180 - e}$ [B1] FT $180 -$ their (a)`] },
          { q: 'Find the sum of the interior angles.', m: 2, n: [(n - 2) * 180], a: `${(n - 2) * 180}^\\circ`, ms: [`$(${n} - 2) \\times 180$ or $${n} \\times ${180 - e}$ [M1]`, `$${(n - 2) * 180}$ [A1]`] },
          { q: rot ? 'Write down the order of rotational symmetry of the shape.' : 'Write down the number of lines of symmetry of the shape.', m: 1, n: [n], a: String(n), ms: [`$${n}$ [B1]`] }] };
      } },
      { k: 'b', d: 3, c: 0, g: (r) => {
        const th = r.int(10, 15) * 5, be = r.int(5, Math.floor((155 - th) / 5)) * 5, x = 180 - th - be;
        /* AB and CD are parallel; the line PQ crosses them going down to the right; R is on CD to the left of Q */
        const W = 340, Hh = 210, yT = 50, rad = (a) => (a * Math.PI) / 180, spread = 1 / Math.tan(rad(th)) + Math.max(0, 1 / Math.tan(rad(x)));
        const h = Math.min(110, (W - 90) / spread), yB = yT + h, qOff = h / Math.tan(rad(th)), rOff = -h / Math.tan(rad(x)), lo = Math.min(0, rOff), hi = qOff;
        const px = 45 + (W - 90 - (hi - lo)) / 2 - lo, P = [px, yT], Q = [px + qOff, yB], Rp = [px + rOff, yB];
        const unit = (A, B) => { const d = [B[0] - A[0], B[1] - A[1]], l = Math.hypot(d[0], d[1]); return [d[0] / l, d[1] / l]; };
        const uQ = unit(P, Q), uR = unit(P, Rp), E = [P[0] - uQ[0] * 35, P[1] - uQ[1] * 35], Fp = [Q[0] + uQ[0] * 35, Q[1] + uQ[1] * 35];
        const arc = (C, u1, u2, k) => `<path d="M${r1(C[0] + u1[0] * k)},${r1(C[1] + u1[1] * k)} A${k},${k} 0 0 1 ${r1(C[0] + u2[0] * k)},${r1(C[1] + u2[1] * k)}"/>`;
        const mid = (u1, u2, k) => { const m = unit([0, 0], [u1[0] + u2[0], u1[1] + u2[1]]); return [P[0] + m[0] * k, P[1] + m[1] * k]; };
        const arrow = (x0, y) => `<polyline points="${x0 - 6},${y - 4.5} ${x0},${y} ${x0 - 6},${y + 4.5}"/>`;
        const L1 = mid([1, 0], uQ, 40), L2 = mid(uQ, uR, 48), ax = [75, W / 2, W - 45].map((a) => [Math.min(...[P[0], Q[0], Rp[0]].map((b) => Math.abs(a - b))), a]).sort((a, b) => b[0] - a[0])[0][1];
        const f = svgO(W, Hh, 'Two parallel lines AB and CD crossed by the line PQ, with a triangle PQR') + ln([15, yT], [W - 15, yT]) + ln([15, yB], [W - 15, yB]) + arrow(ax, yT) + arrow(ax, yB) + ln(E, Fp) + ln(P, Rp)
          + arc(P, [1, 0], uQ, 20) + arc(P, uQ, uR, 28)
          + tx(12, yT - 12, 'A') + tx(W - 12, yT - 12, 'B') + tx(12, yB + 14, 'C') + tx(W - 12, yB + 14, 'D') + tx(P[0] - 14, P[1] - 12, 'P') + tx(Q[0] + 12, Q[1] + 14, 'Q') + tx(Rp[0] - 4, Rp[1] + 15, 'R')
          + tx(L1[0], L1[1], `${th}°`) + tx(L2[0], L2[1], `${be}°`) + nts(W, Hh) + '</svg>';
        return { q: `In the diagram, $AB$ is parallel to $CD$. The line $PQ$ crosses $AB$ at $P$ and $CD$ at $Q$, and $R$ is a point on $CD$. Angle $BPQ = ${th}^\\circ$ and angle $QPR = ${be}^\\circ$.`, f, p: [
          { q: 'Find angle $APQ$. Give a reason for your answer.', m: 2, n: [180 - th], a: `${180 - th}^\\circ`, ms: [`$${180 - th}$ [B1]`, 'Angles on a straight line add up to $180^\\circ$ [B1]'] },
          { q: 'Find angle $PQR$. Give a reason for your answer.', m: 2, n: [th], a: `${th}^\\circ`, ms: [`$${th}$ [B1]`, 'Alternate angles are equal [B1]'] },
          { q: 'Find angle $PRQ$. Give a reason for your answer.', m: 2, n: [x], a: `${x}^\\circ`, ms: [`$180 - ${th} - ${be} = ${x}$ [B1] FT their (b)`, 'Angles in a triangle add up to $180^\\circ$ [B1]'] }] };
      } }
    ]);

    X.add('ic-circles', [
      { k: 'a', d: 2, c: 0, g: (r) => {
        const x = r.int(20, 38), W = 330, R = 80, O = [130, 0], A = [O[0] - R, 0], B = [O[0] + R, 0], t = (x * Math.PI) / 180, top = 2 * R * Math.tan(t);
        const Hh = Math.ceil(top + R + 60), oy = top + 30, sh = (p) => [p[0], p[1] + oy];
        const Cp = sh([O[0] + R * Math.cos(2 * t), -R * Math.sin(2 * t)]), T = sh([B[0], -top]), Ap = sh(A), Bp = sh(B), Op = sh(O);
        const f = svgO(W, Hh, 'A circle with diameter AB, a point C on the circle, and a tangent at B meeting AC extended at T')
          + `<circle cx="${r1(Op[0])}" cy="${r1(Op[1])}" r="${R}"/>` + ln(Ap, Bp) + ln(Ap, T) + ln(Cp, Bp) + ln([Bp[0], Bp[1] + 45], [Bp[0], T[1] - 15]) + dot(Op)
          + tx(Ap[0] - 12, Ap[1], 'A') + tx(Bp[0] + 12, Bp[1] + 10, 'B') + tx(Op[0], Op[1] + 13, 'O') + tx(Cp[0] - 6, Cp[1] - 13, 'C') + tx(T[0] + 13, T[1], 'T')
          + tx(Ap[0] + 38, Ap[1] - 9, `${x}°`) + nts(W, Hh) + '</svg>';
        return { q: `$A$, $B$ and $C$ are points on a circle with centre $O$, and $AB$ is a diameter. The tangent to the circle at $B$ meets the line $AC$ extended at $T$. Angle $CAB = ${x}^\\circ$.`, f, p: [
          { q: 'Find angle $ACB$. Give a reason for your answer.', m: 2, n: [90], a: '90^\\circ', ms: ['$90$ [B1]', 'The angle in a semicircle is $90^\\circ$ [B1]'] },
          { q: 'Find angle $ABC$.', m: 1, n: [90 - x], a: `${90 - x}^\\circ`, ms: [`$${90 - x}$ [B1] FT $180 - ${x} -$ their (a)`] },
          { q: 'Find angle $ATB$. Give a reason for your answer.', m: 2, n: [90 - x], a: `${90 - x}^\\circ`, ms: [`$${90 - x}$ [B1]`, 'Angle $ABT = 90^\\circ$ because the tangent is perpendicular to the radius [B1]'] }] };
      } },
      { k: 'b', d: 3, c: 0, g: (r) => {
        const ga = r.int(8, 30) * 2, [u, v, w] = r.pick([[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17], [9, 12, 15], [7, 24, 25]]), aob = 180 - ga, oab = ga / 2;
        return { q: `$PA$ and $PB$ are tangents to a circle with centre $O$, touching the circle at $A$ and $B$. Angle $APB = ${ga}^\\circ$.`, p: [
          { q: 'Write down the size of angle $OAP$. Give a reason for your answer.', m: 2, n: [90], a: '90^\\circ', ms: ['$90$ [B1]', 'The tangent is perpendicular to the radius [B1]'] },
          { q: 'Find angle $AOB$.', m: 2, n: [aob], a: `${aob}^\\circ`, ms: [`$360 - 90 - 90 - ${ga}$ (angles in the quadrilateral $OAPB$) [M1]`, `$${aob}$ [A1]`] },
          { q: 'Find angle $OAB$. Give a reason for your answer.', m: 2, n: [oab], a: `${fr(oab)}^\\circ`, ms: [`$(180 - ${aob}) \\div 2 = ${fr(oab)}$ [B1] FT their (b)`, 'Triangle $OAB$ is isosceles because $OA = OB$ (radii) [B1]'] },
          { q: `The radius of the circle is ${u} cm and $OP = ${w}$ cm. Find the length of $PA$.`, m: 2, n: [v], a: `${v} \\text{ cm}`, ms: [`$PA^2 = ${w}^2 - ${u}^2$ [M1]`, `$${v}$ cm [A1]`] }] };
      } }
    ]);
  }
  {
    /* ---------- Mensuration, trigonometry and transformations (IGCSE Core, group D) ---------- */
    const piHow = 'Type your answer in terms of pi, e.g. 25pi.', six = 'Type the six coordinates in order (A, then B, then C), separated by commas.';
    const rad = (x) => (x * Math.PI) / 180, dg = (x) => (x * 180) / Math.PI;
    const P2 = (p) => `(${p[0]}, ${p[1]})`;

    X.add('ic-area', [
      { k: 'a', d: 2, c: 0, g: (r) => {
        const L = r.int(6, 15), W = r.int(3, 9), b = r.int(2, 5), h = r.int(2, 4); if (L === W || b >= L || h >= W) return null;
        const P = 2 * (L + W), A = L * W, T = (b * h) / 2, rest = A - T;
        return { q: `A rectangular garden is ${L} m long and ${W} m wide.`, p: [
          { q: `Work out the perimeter of the garden.`, m: 2, n: [P], a: `${P} \\text{ m}`, ms: [`\x24${L} + ${W} + ${L} + ${W}$ or $2 \\times (${L} + ${W})$ [M1]`, `\x24${P}$ [A1]`] },
          { q: `Work out the area of the garden.`, m: 1, n: [A], a: `${A} \\text{ m}^2`, ms: [`\x24${A}$ [B1]`] },
          { q: `Change your answer to part (b) into cm$^2$.`, m: 1, n: [A * 10000], a: `${big(A * 10000)} \\text{ cm}^2`, ms: [`\x24${big(A * 10000)}$ [B1] FT their (b) $\\times 10\\,000\x24`] },
          { q: `A flower bed in the garden is a triangle with base ${b} m and perpendicular height ${h} m. The rest of the garden is grass. Work out the area of the grass.`, m: 2, n: [rest], a: `${rest} \\text{ m}^2`, ms: [`$\\tfrac12 \\times ${b} \\times ${h} = ${T}$ [M1]`, `\x24${A} - ${T} = ${rest}$ [A1]`] }] };
      } },
      { k: 'b', d: 3, c: 1, g: (r) => {
        const th = r.pick([30, 40, 45, 60, 72, 90, 120]), n = 360 / th, q0 = { 12: 6, 9: 3, 8: 4, 6: 6, 5: 5, 4: 2, 3: 3 }[n], R = q0 * r.int(Math.ceil(3 / q0), Math.floor(15 / q0));
        const A = (R * R) / n, arc = (2 * Math.PI * R) / n, per = arc + 2 * R, C = r.int(20, 90), rr = C / (2 * Math.PI), Ac = Math.PI * rr * rr;
        return { q: `A sector of a circle has radius ${R} cm and angle \x24${th}^\\circ$.`, p: [
          { q: `What fraction of the whole circle is the sector?`, m: 1, n: [1 / n], a: `\\tfrac{1}{${n}}`, ms: [`$\\dfrac{${th}}{360} = \\dfrac{1}{${n}}$ [B1]`] },
          { q: `Find the area of the sector. Give your answer in terms of $\\pi$.`, m: 2, n: [A * Math.PI], tol: 1e-9, how: piHow, a: `${A}\\pi \\text{ cm}^2`, ms: [`$\\tfrac{1}{${n}} \\times \\pi \\times ${R}^2$ [M1]`, `\x24${A}\\pi$ [A1]`] },
          { q: `Calculate the perimeter of the sector. ${s3}`, m: 3, n: [per], sf: 3, a: `${p3(per)} \\text{ cm}`, ms: [`Arc $\\tfrac{1}{${n}} \\times 2 \\times \\pi \\times ${R}$ [M1]`, `Arc $+ ${R} + ${R}$ [M1]`, `\x24${p3(per)}$ [A1]`] },
          { q: `A different circle has a circumference of ${C} cm. Calculate the area of this circle. ${s3}`, m: 3, n: [Ac], sf: 3, a: `${p3(Ac)} \\text{ cm}^2`, ms: [`$2 \\times \\pi \\times r = ${C}$ [M1]`, `$r = ${sig(rr, 4)}$, then $\\pi r^2$ [M1]`, `\x24${p3(Ac)}$ [A1]`] }] };
      } }
    ]);

    X.add('ic-volume', [
      { k: 'a', d: 2, c: 1, g: (r) => {
        const l = r.int(20, 60), w = r.int(15, 40), h = r.int(10, 40), V = l * w * h, S = l * w + 2 * l * h + 2 * w * h, R = r.int(4, 8), H = r.int(12, 25), J = Math.PI * R * R * H, N = Math.ceil(V / J);
        if (Math.abs(V / J - Math.round(V / J)) < 0.02) return null;
        return { q: `A fish tank is a cuboid ${l} cm long, ${w} cm wide and ${h} cm high. It has no lid.`, p: [
          { q: `Calculate the volume of the tank.`, m: 2, n: [V], a: `${big(V)} \\text{ cm}^3`, ms: [`\x24${l} \\times ${w} \\times ${h}$ [M1]`, `\x24${big(V)}$ [A1]`] },
          { q: `How many litres of water does the tank hold when it is full?`, m: 1, n: [V / 1000], a: `${V / 1000} \\text{ litres}`, ms: [`\x24${V / 1000}$ [B1] FT their (a) $\\div 1000\x24`] },
          { q: `The base and the four sides of the tank are glass. Calculate the total area of glass.`, m: 3, n: [S], a: `${big(S)} \\text{ cm}^2`, ms: [`Base \x24${l} \\times ${w} = ${l * w}$ [B1]`, `Sides $2 \\times ${l} \\times ${h} + 2 \\times ${w} \\times ${h}$ [M1]`, `\x24${big(S)}$ [A1]`] },
          { q: `The tank is filled using a jug in the shape of a cylinder with radius ${R} cm and height ${H} cm. Find the least number of full jugs of water needed to fill the tank.`, m: 3, n: [N], a: String(N), ms: [`Jug $\\pi \\times ${R}^2 \\times ${H} = ${sig(J, 5)}$ [M1]`, `\x24${big(V)} \\div ${sig(J, 5)} = ${sig(V / J, 4)}$ [M1]`, `\x24${N}$ [A1]`] }] };
      } },
      { k: 'b', d: 3, c: 1, g: (r) => {
        const R = r.int(2, 9), H = r.int(R + 2, 25), Vc = Math.PI * R * R * H, Vh = (2 / 3) * Math.PI * R ** 3, S = Math.PI * R * R + 2 * Math.PI * R * H + 2 * Math.PI * R * R;
        return { q: `A solid is made from a cylinder of radius ${R} cm and height ${H} cm, with half of a sphere of radius ${R} cm fixed on top. [The volume of a sphere is $\\tfrac43\\pi r^3$ and its surface area is $4\\pi r^2$.]`, p: [
          { q: `Calculate the volume of the cylinder. ${s3}`, m: 2, n: [Vc], sf: 3, a: `${p3(Vc)} \\text{ cm}^3`, ms: [`$\\pi \\times ${R}^2 \\times ${H}$ [M1]`, `\x24${p3(Vc)}$ [A1]`] },
          { q: `Calculate the volume of the half sphere. ${s3}`, m: 2, n: [Vh], sf: 3, a: `${p3(Vh)} \\text{ cm}^3`, ms: [`$\\tfrac12 \\times \\tfrac43 \\times \\pi \\times ${R}^3$ [M1]`, `\x24${p3(Vh)}$ [A1]`] },
          { q: `Calculate the total volume of the solid. ${s3}`, m: 1, n: [Vc + Vh], sf: 3, a: `${p3(Vc + Vh)} \\text{ cm}^3`, ms: [`\x24${p3(Vc + Vh)}$ [B1] FT their (a) + their (b)`] },
          { q: `Calculate the total surface area of the solid. ${s3}`, m: 4, n: [S], sf: 3, a: `${p3(S)} \\text{ cm}^2`, ms: [`Flat base $\\pi \\times ${R}^2$ [B1]`, `Curved surface of the cylinder $2 \\times \\pi \\times ${R} \\times ${H}$ [B1]`, `Half of the sphere's surface $\\tfrac12 \\times 4 \\times \\pi \\times ${R}^2$ [B1]`, `\x24${p3(S)}$ [B1]`] }] };
      } },
      { k: 'c', d: 2, c: 0, g: (r) => {
        const l = r.int(3, 10), w = r.int(2, 8), h = r.int(2, 6), R = r.int(2, 6), H = r.int(2, 10); if (l === w) return null;
        const V = l * w * h, S = 2 * (l * w + l * h + w * h);
        return { q: '', p: [
          { q: `A cuboid measures ${l} cm by ${w} cm by ${h} cm. Work out its volume.`, m: 2, n: [V], a: `${V} \\text{ cm}^3`, ms: [`\x24${l} \\times ${w} \\times ${h}$ [M1]`, `\x24${V}$ [A1]`] },
          { q: `Work out the total surface area of the cuboid.`, m: 3, n: [S], a: `${S} \\text{ cm}^2`, ms: [`Two of \x24${l * w}$, \x24${l * h}$, \x24${w * h}$ [M1]`, `$2 \\times (${l * w} + ${l * h} + ${w * h})$ [M1]`, `\x24${S}$ [A1]`] },
          { q: `A cylinder has radius ${R} cm and height ${H} cm. Find its volume. Give your answer in terms of $\\pi$.`, m: 2, n: [Math.PI * R * R * H], tol: 1e-9, how: piHow, a: `${R * R * H}\\pi \\text{ cm}^3`, ms: [`$\\pi \\times ${R}^2 \\times ${H}$ [M1]`, `\x24${R * R * H}\\pi$ [A1]`] }] };
      } }
    ]);

    const TRIP = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [6, 8, 10], [9, 12, 15], [12, 16, 20], [7, 24, 25], [15, 20, 25], [10, 24, 26], [20, 21, 29]];
    X.add('ic-pyth', [
      { k: 'a', d: 2, c: 0, g: (r) => {
        const t1 = r.pick(TRIP), t2 = r.pick(TRIP), t3 = r.pick(TRIP); if (t1 === t2 || t2 === t3 || t1 === t3) return null;
        const [a, b, c] = t1, [p, q, s] = t2, [w, L, D] = t3;
        return { q: '', p: [
          { q: `Triangle $ABC$ has a right angle at $B$. $AB = ${a}$ cm and $BC = ${b}$ cm. Work out the length of $AC$.`, m: 2, n: [c], a: `${c} \\text{ cm}`, ms: [`\x24${a}^2 + ${b}^2 = ${c * c}$ [M1]`, `\x24${c}$ [A1]`] },
          { q: `Triangle $PQR$ has a right angle at $Q$. $PR = ${s}$ cm and $PQ = ${q}$ cm. Work out the length of $QR$.`, m: 2, n: [p], a: `${p} \\text{ cm}`, ms: [`\x24${s}^2 - ${q}^2 = ${p * p}$ [M1]`, `\x24${p}$ [A1]`] },
          { q: `A rectangle is ${L} cm long and its diagonals are ${D} cm long. Work out the perimeter of the rectangle.`, m: 3, n: [2 * (L + w)], a: `${2 * (L + w)} \\text{ cm}`, ms: [`\x24${D}^2 - ${L}^2 = ${w * w}$ [M1]`, `Width $= ${w}$ [A1]`, `\x24${2 * (L + w)}$ [B1] FT their width`] }] };
      } },
      { k: 'b', d: 3, c: 1, g: (r) => {
        const AB = r.int(3, 12), BC = r.int(3, 12), CD = r.int(3, 12), s1 = AB * AB + BC * BC, AC = Math.sqrt(s1), AD = Math.sqrt(s1 + CD * CD), P = AB + BC + CD + AD, area = (AB * BC) / 2 + (AC * CD) / 2;
        if (Number.isInteger(AC) || Number.isInteger(AD)) return null;
        return { q: `The quadrilateral $ABCD$ is made from two right-angled triangles, $ABC$ and $ACD$. Angle $ABC = 90^\\circ$ and angle $ACD = 90^\\circ$. $AB = ${AB}$ cm, $BC = ${BC}$ cm and $CD = ${CD}$ cm.`, p: [
          { q: `Calculate the length of $AC$. ${s3}`, m: 2, n: [AC], sf: 3, a: `${p3(AC)} \\text{ cm}`, ms: [`\x24${AB}^2 + ${BC}^2 = ${s1}$ [M1]`, `\x24${p3(AC)}$ [A1]`] },
          { q: `Calculate the length of $AD$. ${s3}`, m: 2, n: [AD], sf: 3, a: `${p3(AD)} \\text{ cm}`, ms: [`\x24${s1} + ${CD}^2$, or their $AC^2 + ${CD}^2$ [M1]`, `\x24${p3(AD)}$ [A1]`] },
          { q: `Calculate the perimeter of $ABCD$. ${s3}`, m: 1, n: [P], sf: 3, a: `${p3(P)} \\text{ cm}`, ms: [`\x24${p3(P)}$ [B1] FT their (b)`] },
          { q: `Calculate the area of $ABCD$. ${s3}`, m: 3, n: [area], sf: 3, a: `${p3(area)} \\text{ cm}^2`, ms: [`$\\tfrac12 \\times ${AB} \\times ${BC}$ [M1]`, `$\\tfrac12 \\times ${sig(AC, 4)} \\times ${CD}$ [M1]`, `\x24${p3(area)}$ [A1]`] }] };
      } },
      { k: 'c', d: 2, c: 1, g: (r) => {
        const L = r.int(4, 9), d = r.int(8, (L - 1) * 5) / 10, hh = Math.sqrt(L * L - d * d), n = r.int(3, 15), e = r.int(3, 15), dist = Math.hypot(n, e);
        if (Number.isInteger(dist)) return null;
        return { q: '', p: [
          { q: `A ladder ${L} m long leans against a vertical wall. The foot of the ladder is on horizontal ground, ${d} m from the wall. Calculate how far up the wall the ladder reaches. ${s3}`, m: 2, n: [hh], sf: 3, a: `${p3(hh)} \\text{ m}`, ms: [`\x24${L}^2 - ${d}^2$ [M1]`, `\x24${p3(hh)}$ [A1]`] },
          { q: `A cyclist rides ${n} km due north and then ${e} km due east. Calculate the distance of the cyclist from the starting point. ${s3}`, m: 2, n: [dist], sf: 3, a: `${p3(dist)} \\text{ km}`, ms: [`\x24${n}^2 + ${e}^2$ [M1]`, `\x24${p3(dist)}$ [A1]`] }] };
      } }
    ]);

    X.add('ic-trig', [
      { k: 'a', d: 2, c: 1, g: (r) => {
        const h = r.int(6, 25), t = r.int(20, 70), BC = h * Math.sin(rad(t)), AB = h * Math.cos(rad(t)), p = r.int(4, 15), q = r.int(4, 15), ang = dg(Math.atan(q / p)), o = r.int(4, 15), u = r.int(20, 70), XZ = o / Math.sin(rad(u));
        if (p === q) return null;
        return { q: `Triangle $ABC$ has a right angle at $B$. $AC = ${h}$ cm and angle $BAC = ${t}^\\circ$.`, p: [
          { q: `Calculate the length of $BC$. ${s3}`, m: 2, n: [BC], sf: 3, a: `${p3(BC)} \\text{ cm}`, ms: [`$\\sin ${t}^\\circ = \\dfrac{BC}{${h}}$ [M1]`, `\x24${p3(BC)}$ [A1]`] },
          { q: `Calculate the length of $AB$. ${s3}`, m: 2, n: [AB], sf: 3, a: `${p3(AB)} \\text{ cm}`, ms: [`\x24${h}\\cos ${t}^\\circ$, or Pythagoras with their $BC$ [M1]`, `\x24${p3(AB)}$ [A1]`] },
          { q: `Triangle $PQR$ has a right angle at $Q$. $PQ = ${p}$ cm and $QR = ${q}$ cm. Calculate angle $QPR$. ${one}`, m: 2, n: [ang], dp: 1, a: `${f1(ang)}^\\circ`, ms: [`$\\tan QPR = \\dfrac{${q}}{${p}}$ [M1]`, `\x24${f1(ang)}$ [A1]`] },
          { q: `Triangle $XYZ$ has a right angle at $Y$. $YZ = ${o}$ cm and angle $YXZ = ${u}^\\circ$. Calculate the length of $XZ$. ${s3}`, m: 2, n: [XZ], sf: 3, a: `${p3(XZ)} \\text{ cm}`, ms: [`$\\sin ${u}^\\circ = \\dfrac{${o}}{XZ}$ [M1]`, `\x24${p3(XZ)}$ [A1]`] }] };
      } },
      { k: 'b', d: 3, c: 1, g: (r) => {
        const d1 = r.int(15, 60), d2 = r.int(10, 50), dir = r.pick(['south', 'north']), PR = Math.hypot(d1, d2), ang = dg(Math.atan(d2 / d1));
        const bR = dir === 'south' ? 90 + ang : 90 - ang, bP = bR + 180;
        if (d1 === d2) return null;
        const pad = (v) => (v < 10 ? '00' : v < 100 ? '0' : '') + f1(v);
        return { q: `A ship sails ${d1} km due east from a port $P$ to a point $Q$. It then sails ${d2} km due ${dir} from $Q$ to a point $R$.`, p: [
          { q: `Calculate the distance $PR$. ${s3}`, m: 2, n: [PR], sf: 3, a: `${p3(PR)} \\text{ km}`, ms: [`\x24${d1}^2 + ${d2}^2$ [M1]`, `\x24${p3(PR)}$ [A1]`] },
          { q: `Calculate angle $QPR$. ${one}`, m: 2, n: [ang], dp: 1, a: `${f1(ang)}^\\circ`, ms: [`$\\tan QPR = \\dfrac{${d2}}{${d1}}$ [M1]`, `\x24${f1(ang)}$ [A1]`] },
          { q: `Find the bearing of $R$ from $P$. ${one}`, m: 2, n: [bR], dp: 1, a: `${pad(bR)}^\\circ`, ms: [`$90 ${dir === 'south' ? '+' : '-'} ${f1(ang)}$ [M1] FT their (b)`, `\x24${pad(bR)}$ [A1]`] },
          { q: `Find the bearing of $P$ from $R$. ${one}`, m: 1, n: [bP], dp: 1, a: `${f1(bP)}^\\circ`, ms: [`\x24${f1(bP)}$, their (c) $+ 180$ [B1] FT`] }] };
      } }
    ]);

    X.add('ic-transform', [
      { k: 'a', d: 2, c: 0, g: (r) => {
        const A = [r.int(1, 4), r.int(1, 4)], B = [A[0] + r.int(2, 3), A[1]], C = [A[0], A[1] + r.int(1, 3)], T = [A, B, C];
        const vert = r() < 0.5, m = vert ? r.int(-1, 0) : r.int(-2, 0), refl = T.map(([x, y]) => (vert ? [2 * m - x, y] : [x, 2 * m - y]));
        const w = r.int(0, 2), rot = T.map(([x, y]) => (w === 0 ? [y, -x] : w === 1 ? [-y, x] : [-x, -y])), turn = ['$90^\\circ$ clockwise', '$90^\\circ$ anticlockwise', 'through $180^\\circ\x24'][w];
        const p = r.nz(-5, 5), q = r.nz(-5, 5), tr = T.map(([x, y]) => [x + p, y + q]);
        const line = vert ? (m === 0 ? 'the $y$-axis' : `the line $x = ${m}\x24`) : (m === 0 ? 'the $x$-axis' : `the line $y = ${m}\x24`);
        const part = (q0, pts) => ({ q: q0, m: 2, n: pts.flat(), ord: true, how: six, a: pts.map(P2).join(',\\ '), ms: [`\x24${pts.map(P2).join(',\\ ')}$ [B2]`, `Two vertices correct [B1]`] });
        return { q: `Triangle $T$ has vertices $A${P2(A)}$, $B${P2(B)}$ and $C${P2(C)}$.`, p: [
          part(`$T$ is reflected in ${line}. Find the coordinates of the images of $A$, $B$ and $C$.`, refl),
          part(`$T$ is rotated ${turn} about the origin. Find the coordinates of the images of $A$, $B$ and $C$.`, rot),
          part(`$T$ is translated by the vector \x24${col(p, q)}$. Find the coordinates of the images of $A$, $B$ and $C$.`, tr)] };
      } },
      { k: 'b', d: 3, c: 0, g: (r) => {
        const c0 = [r.int(-2, 2), r.int(-2, 2)], a0 = [2 * r.int(1, 2), 2 * r.int(1, 2)], o = [a0, [a0[0] + 2 * r.int(1, 2), a0[1]], [a0[0], a0[1] + 2 * r.int(1, 2)]];
        const Pp = o.map(([x, y]) => [c0[0] + x, c0[1] + y]), s = r.pick([2, 0.5]), Rr = o.map(([x, y]) => [c0[0] + s * x, c0[1] + s * y]);
        if (Pp.concat(Rr).some(([x, y]) => Math.abs(x) > 12 || Math.abs(y) > 12)) return null;
        const w = r.int(0, 2), Q = Pp.map(([x, y]) => (w === 0 ? [y, -x] : w === 1 ? [-y, x] : [-x, -y])), turn = ['$90^\\circ$ clockwise', '$90^\\circ$ anticlockwise', '$180^\\circ\x24'][w];
        const p = r.nz(-6, 6), q = r.nz(-6, 6), S = Pp.map(([x, y]) => [x + p, y + q]), L = (pts) => pts.map(P2).join(', ');
        return { q: `Triangle $P$ has vertices \x24${L(Pp)}$.`, p: [
          { q: `Triangle $Q$ has vertices \x24${L(Q)}$. Describe fully the single transformation that maps triangle $P$ onto triangle $Q$.`, m: 3, a: `\\text{Rotation, } ${['90^\\circ \\text{ clockwise}', '90^\\circ \\text{ anticlockwise}', '180^\\circ'][w]}, \\text{ centre } (0, 0)`, ms: [`Rotation [B1]`, `${turn}${w === 0 ? ' (or $270^\\circ$ anticlockwise)' : w === 1 ? ' (or $270^\\circ$ clockwise)' : ''} [B1]`, `centre $(0, 0)$ [B1]`] },
          { q: `Triangle $R$ has vertices \x24${L(Rr)}$. Triangle $R$ is an enlargement of triangle $P$. Find the scale factor and the centre of the enlargement. Type the scale factor, then the $x$- and $y$-coordinates of the centre.`, m: 3, n: [s, c0[0], c0[1]], ord: true, how: 'Type the scale factor, then x, then y, separated by commas.', a: `\\text{scale factor } ${fr(s)},\\ \\text{centre } ${P2(c0)}`, ms: [`Scale factor \x24${fr(s)}$ [B1]`, `Lines through matching vertices drawn to meet [M1]`, `Centre \x24${P2(c0)}$ [A1]`] },
          { q: `Triangle $S$ has vertices \x24${L(S)}$. Describe fully the single transformation that maps triangle $P$ onto triangle $S$.`, m: 2, a: `\\text{Translation by } ${col(p, q)}`, ms: [`Translation [B1]`, `\x24${col(p, q)}$ [B1]`] }] };
      } }
    ]);
  }
  {
    /* ---------- Probability (C8.1–C8.3): single events, relative and expected frequency, combined events with replacement ---------- */
    const hund = (v) => rd(v / 100, 2);
    X.add('ic-prob', [
      { k: 'a', d: 2, c: 0, g: (r) => {
        const two = r() < 0.5, x = r.int(1, two ? 6 : 8) * 5, a1 = r.int(2, 8) * 5, a2 = 100 - a1 - (two ? 2 : 1) * x - (two ? 0 : r.int(1, 6) * 5);
        const a3 = two ? null : 100 - a1 - a2 - x;
        if (a2 < 5 || (!two && a3 < 5)) return null;
        const pr = two ? [a1, a2, x, x] : [a1, a2, a3, x];
        if (pr.every((v) => v === 25)) return null;
        const N = r.pick([40, 60, 80, 100, 200]), exp = (N * a1) / 100;
        if (!Number.isInteger(exp)) return null;
        const row = two ? [hund(a1), hund(a2), 'x', 'x'] : [hund(a1), hund(a2), hund(a3), 'x'];
        return { q: `A spinner can land on red, blue, green or yellow.${two ? ' It is equally likely to land on green or yellow.' : ''} The table shows the probabilities. ${table([['\\text{Colour}', '\\text{Red}', '\\text{Blue}', '\\text{Green}', '\\text{Yellow}'], ['\\text{Probability}', ...row]])}`, p: [
          { q: `Find the value of $x$.`, m: 2, n: [x / 100], a: `x = ${hund(x)}`, ms: [two ? `$${hund(a1)} + ${hund(a2)} + 2x = 1$ [M1]` : `$1 - (${hund(a1)} + ${hund(a2)} + ${hund(a3)})$ [M1]`, `$${hund(x)}$ [A1]`] },
          { q: `Find the probability that the spinner does not land on blue.`, m: 1, n: [(100 - a2) / 100], a: String(hund(100 - a2)), ms: [`$1 - ${hund(a2)} = ${hund(100 - a2)}$ [B1]`] },
          { q: `The spinner is spun ${N} times. Find the number of times it is expected to land on red.`, m: 1, n: [exp], a: String(exp), ms: [`$${N} \\times ${hund(a1)} = ${exp}$ [B1]`] },
          { q: `Is the spinner fair? Give a reason for your answer.`, m: 1, a: '\\text{No}', ms: [`No, because the four colours are not equally likely (the probabilities are not all $0.25$) [B1]`] }] };
      } },
      { k: 'b', d: 3, c: 0, g: (r) => {
        const R = r.int(2, 9), B = r.int(2, 9), W = r.int(1, 8), N = R + B + W, T = r.pick([50, 80, 100, 200]), S = r.pick([20, 25, 30, 40, 50]), f = r.int(Math.ceil(T / 6), Math.floor(T / 2)), est = (f * S) / T;
        if (!Number.isInteger(est)) return null;
        return { q: `A bag contains ${R} red counters, ${B} blue counters and ${W} white counters only. A counter is taken from the bag at random.`, p: [
          { q: `Find the probability that the counter is blue.`, m: 1, n: [B / N], a: F(B, N), ms: [`$${F(B, N)}$ [B1]`] },
          { q: `Find the probability that the counter is not white.`, m: 1, n: [(R + B) / N], a: F(R + B, N), ms: [`$${F(R + B, N)}$ [B1]`] },
          { q: `A different bag contains ${S} counters, some of which are red. A student takes a counter at random from this bag, records its colour and puts it back. The student does this ${T} times and gets a red counter ${f} times. Write down the relative frequency of getting a red counter.`, m: 1, n: [f / T], a: F(f, T), ms: [`$${F(f, T)}$ [B1]`] },
          { q: `Use your answer to the previous part to estimate the number of red counters in this bag.`, m: 2, n: [est], a: String(est), ms: [`$${F(f, T)} \\times ${S}$ [M1]`, `$${est}$ [A1] FT their relative frequency`] },
          { q: `Explain how the student could get a more reliable estimate.`, m: 1, a: '\\text{more trials}', ms: [`Take (and replace) a counter more times: more trials give a better estimate [B1]`] }] };
      } }
    ]);

    X.add('ic-combined', [
      { k: 'a', d: 2, c: 0, g: (r) => {
        const A = r.int(3, 5), B = r.int(3, 6), s = r.int(4, A + B - 1), t = r.int(Math.ceil((A + B) / 2), A + B - 1); let cs = 0, ct = 0, cd = 0;
        for (let i = 1; i <= A; i++) for (let j = 1; j <= B; j++) { if (i + j === s) cs++; if (i + j > t) ct++; if (i === j) cd++; }
        return { q: `Spinner $P$ is numbered 1 to ${A} and spinner $Q$ is numbered 1 to ${B}. Both spinners are fair. Both spinners are spun and the two numbers are added to give a total.`, p: [
          { q: `How many outcomes are there in the sample space diagram?`, m: 1, n: [A * B], a: String(A * B), ms: [`$${A} \\times ${B} = ${A * B}$ [B1]`] },
          { q: `Find the probability that the total is ${s}.`, m: 2, n: [cs / (A * B)], a: F(cs, A * B), ms: [`$${cs}$ outcome${cs > 1 ? 's' : ''} with a total of ${s}, from a sample space diagram or a list [M1]`, `$${F(cs, A * B)}$ [A1]`] },
          { q: `Find the probability that the total is more than ${t}.`, m: 2, n: [ct / (A * B)], a: F(ct, A * B), ms: [`$${ct}$ outcome${ct > 1 ? 's' : ''} with a total of more than ${t} [M1]`, `$${F(ct, A * B)}$ [A1]`] },
          { q: `Find the probability that the two numbers are the same.`, m: 1, n: [cd / (A * B)], a: F(cd, A * B), ms: [`$${F(cd, A * B)}$ [B1]`] }] };
      } },
      { k: 'b', d: 3, c: 0, g: (r) => {
        const R = r.int(2, 7), G = r.int(2, 7), N = R + G, NN = N * N;
        if (R === G) return null;
        return { q: `A bag contains ${R} red balls and ${G} green balls. A ball is taken at random, its colour is recorded and it is put back in the bag. A second ball is then taken at random. A tree diagram shows the outcomes, with the probabilities by the side of the branches.`, p: [
          { q: `Write down the probability that the second ball is green.`, m: 1, n: [G / N], a: F(G, N), ms: [`$${F(G, N)}$ [B1] (the same as for the first ball, because the ball is replaced)`] },
          { q: `Find the probability that both balls are green.`, m: 2, n: [(G * G) / NN], a: F(G * G, NN), ms: [`$\\frac{${G}}{${N}} \\times \\frac{${G}}{${N}}$ [M1]`, `$${F(G * G, NN)}$ [A1]`] },
          { q: `Find the probability that the two balls are different colours.`, m: 3, n: [(2 * R * G) / NN], a: F(2 * R * G, NN), ms: [`$\\frac{${R}}{${N}} \\times \\frac{${G}}{${N}}$ or $\\frac{${G}}{${N}} \\times \\frac{${R}}{${N}}$ [M1]`, `Adds the two outcomes: $\\frac{${R * G}}{${NN}} + \\frac{${R * G}}{${NN}}$ [M1]`, `$${F(2 * R * G, NN)}$ [A1]`] },
          { q: `Find the probability that at least one of the balls is red.`, m: 2, n: [1 - (G * G) / NN], a: F(NN - G * G, NN), ms: [`$1 - ${F(G * G, NN)}$, or adds the three outcomes with a red ball [M1]`, `$${F(NN - G * G, NN)}$ [A1] FT their answer for both green`] }] };
      } },
      { k: 'c', d: 2, c: 0, g: (r) => {
        const both = r.int(2, 9), oA = r.int(3, 12), oM = r.int(3, 12), nei = r.int(2, 9), N = both + oA + oM + nei, nA = oA + both, nM = oM + both;
        return { q: `There are ${N} students in a class. ${nA} students study art, ${nM} study music and ${both} study both art and music. The information is to be shown in a Venn diagram.`, p: [
          { q: `Find the number of students who study art but not music.`, m: 1, n: [oA], a: String(oA), ms: [`$${nA} - ${both} = ${oA}$ [B1]`] },
          { q: `Find the number of students who study neither art nor music.`, m: 2, n: [nei], a: String(nei), ms: [`$${N} - (${oA} + ${both} + ${oM})$ [M1]`, `$${nei}$ [A1]`] },
          { q: `A student is chosen at random. Find the probability that this student studies exactly one of the two subjects.`, m: 2, n: [(oA + oM) / N], a: F(oA + oM, N), ms: [`$${oA} + ${oM} = ${oA + oM}$ [M1]`, `$${F(oA + oM, N)}$ [A1] FT their Venn diagram`] }] };
      } }
    ]);

    /* ---------- Statistics (C9.1–C9.5): averages from lists and ungrouped tables, charts, scatter diagrams ---------- */
    X.add('ic-averages', [
      { k: 'a', d: 2, c: 0, g: (r) => {
        const n = r.pick([9, 11]), L = Array.from({ length: n - 2 }, () => r.int(3, 25)), md = r.int(3, 25); L.push(md, md);
        const cnt = {}; L.forEach((v) => (cnt[v] = (cnt[v] || 0) + 1)); const top = Math.max(...Object.values(cnt));
        if (Object.values(cnt).filter((c) => c === top).length > 1) return null;
        const mode = +Object.keys(cnt).find((k) => cnt[k] === top), S = sum(L), O = [...L].sort((a, b) => a - b);
        if (S % n) return null;
        for (let i = L.length - 1; i > 0; i--) { const j = r.int(0, i); [L[i], L[j]] = [L[j], L[i]]; }
        return { q: `Here are the numbers of emails a student received on ${n} days. $$${L.join(', \\quad ')}$$`, p: [
          { q: `Write down the mode.`, m: 1, n: [mode], a: String(mode), ms: [`$${mode}$ [B1]`] },
          { q: `Find the median.`, m: 2, n: [O[(n - 1) / 2]], a: String(O[(n - 1) / 2]), ms: [`Puts the numbers in order [M1]`, `$${O[(n - 1) / 2]}$ [A1]`] },
          { q: `Find the range.`, m: 1, n: [O[n - 1] - O[0]], a: String(O[n - 1] - O[0]), ms: [`$${O[n - 1]} - ${O[0]} = ${O[n - 1] - O[0]}$ [B1]`] },
          { q: `Calculate the mean.`, m: 2, n: [S / n], a: String(S / n), ms: [`$${S} \\div ${n}$ [M1]`, `$${S / n}$ [A1]`] }] };
      } },
      { k: 'b', d: 3, c: 1, g: (r) => {
        const xs = [1, 2, 3, 4, 5, 6], fs = xs.map(() => r.int(2, 16)), N = sum(fs), S = sum(xs.map((x, i) => x * fs[i])), mean = S / N, top = Math.max(...fs);
        if (fs.filter((f) => f === top).length > 1 || N % 2 === 0) return null;
        const cf = []; fs.reduce((s, f, i) => (cf[i] = s + f), 0); const med = xs[cf.findIndex((c) => c >= (N + 1) / 2)], mode = xs[fs.indexOf(top)];
        const exact = Math.abs(mean * 100 - Math.round(mean * 100)) < 1e-9, mOut = exact ? String(rd(mean, 2)) : f1(mean);
        const m2 = rd(mean + r.pick([-1, 1]) * r.int(3, 9) / 10, 1), rg2 = r.pick([2, 3, 4, 7, 8]);
        return { q: `The table shows the number of people living in each of ${N} houses in a street. ${table([['\\text{Number of people}', ...xs], ['\\text{Frequency}', ...fs]])}`, p: [
          { q: `Write down the mode.`, m: 1, n: [mode], a: String(mode), ms: [`$${mode}$ [B1]`] },
          { q: `Find the median.`, m: 2, n: [med], a: String(med), ms: [`The ${th((N + 1) / 2)} value, or running totals $${cf.join(', ')}$ [M1]`, `$${med}$ [A1]`] },
          { q: `Calculate the mean.${exact ? '' : ` ${one}`}`, m: 3, n: [mean], dp: exact ? undefined : 1, a: mOut, ms: [`$${xs.map((x, i) => `${x} \\times ${fs[i]}`).join(' + ')} = ${S}$ [M1]`, `$${S} \\div ${N}$ [M1]`, `$${mOut}$ [A1]`] },
          { q: `In a second street, the mean number of people in each house is ${m2} and the range is ${rg2}. Make one comparison between the numbers of people in the houses in the two streets.`, m: 1, a: '\\text{comparison in context}', ms: [`A correct comparison in context, e.g. "On average, the houses in the ${m2 > mean ? 'second' : 'first'} street have more people living in them" (comparing the means, $${mOut}$ and $${m2}$), or "The numbers of people in the houses in the second street are ${rg2 < 5 ? 'less' : 'more'} spread out" (comparing the ranges, $5$ and $${rg2}$) [B1]`] }] };
      } }
    ]);

    X.add('ic-charts', [
      { k: 'a', d: 2, c: 0, g: (r) => {
        const N = r.pick([24, 30, 36, 40, 45, 60, 72, 90]), u = 360 / N, f = [r.int(2, N / 3), r.int(2, N / 3), r.int(2, N / 4)]; f.push(N - sum(f));
        if (f[3] < 2 || new Set(f).size < 4) return null;
        const lab = ['Football', 'Swimming', 'Tennis', 'Hockey'], A0 = r.pick([20, 24, 30, 36, 40, 45, 60, 72]), P0 = r.int(2, 9) * (A0 / gcd(A0, 360)), tot = (P0 * 360) / A0;
        return { q: `${N} students were asked to choose their favourite sport. The table shows the results. ${table([['\\text{Sport}', ...lab.map((l) => `\\text{${l}}`)], ['\\text{Frequency}', ...f]])} The information is to be shown in a pie chart.`, p: [
          { q: `Show that the sector angle for football is ${f[0] * u}°.`, m: 1, n: [f[0] * u], a: `${f[0] * u}^\\circ`, ms: [`$\\frac{${f[0]}}{${N}} \\times 360 = ${f[0] * u}$ [B1]`] },
          { q: `Find the sector angle for hockey.`, m: 2, n: [f[3] * u], a: `${f[3] * u}^\\circ`, ms: [`$\\frac{${f[3]}}{${N}} \\times 360$ [M1]`, `$${f[3] * u}^\\circ$ [A1]`] },
          { q: `What fraction of the students chose tennis? Give your answer in its simplest form.`, m: 1, n: [f[2] / N], a: F(f[2], N), ms: [`$${F(f[2], N)}$ [B1]`] },
          { q: `In another pie chart, a sector of angle ${A0}° represents ${P0} people. Find the total number of people shown in this pie chart.`, m: 2, n: [tot], a: String(tot), ms: [`$${P0} \\times \\frac{360}{${A0}}$ [M1]`, `$${tot}$ [A1]`] }] };
      } },
      { k: 'b', d: 3, c: 0, g: (r) => {
        const n = r.pick([15, 17, 20]), lo = r.int(2, 5) * 10, V = Array.from({ length: n - 2 }, () => r.int(lo, lo + 39)), md = r.int(lo + 3, lo + 36); V.push(md, md); V.sort((a, b) => a - b);
        const cnt = {}; V.forEach((v) => (cnt[v] = (cnt[v] || 0) + 1)); const top = Math.max(...Object.values(cnt));
        if (Object.values(cnt).filter((c) => c === top).length > 1) return null;
        const mode = +Object.keys(cnt).find((k) => cnt[k] === top), med = n % 2 ? V[(n - 1) / 2] : (V[n / 2 - 1] + V[n / 2]) / 2, cut = lo + r.int(1, 2) * 10, over = V.filter((v) => v >= cut).length;
        const st = {}; V.forEach((v) => (st[Math.floor(v / 10)] = st[Math.floor(v / 10)] || []).push(v % 10));
        const rows = []; for (let s = lo / 10; s <= Math.floor(V[n - 1] / 10); s++) rows.push(`${s} & ${(st[s] || []).join('\\ ')}`);
        const k0 = V[2];
        return { q: `The stem-and-leaf diagram shows the times, in seconds, that ${n} students took to solve a puzzle. $$\\begin{array}{r|l} ${rows.join(' \\\\ ')} \\end{array}$$ Key: $${Math.floor(k0 / 10)} \\mid ${k0 % 10}$ means ${k0} seconds`, p: [
          { q: `Find the median time.`, m: 1, n: [med], a: `${med}`, ms: [n % 2 ? `$${med}$, the ${th((n + 1) / 2)} time [B1]` : `$\\frac{${V[n / 2 - 1]} + ${V[n / 2]}}{2} = ${med}$ [B1]`] },
          { q: `Find the range.`, m: 1, n: [V[n - 1] - V[0]], a: String(V[n - 1] - V[0]), ms: [`$${V[n - 1]} - ${V[0]} = ${V[n - 1] - V[0]}$ [B1]`] },
          { q: `Write down the mode.`, m: 1, n: [mode], a: String(mode), ms: [`$${mode}$ [B1]`] },
          { q: `A student is chosen at random. Find the probability that this student took ${cut} seconds or more.`, m: 2, n: [over / n], a: F(over, n), ms: [`$${over}$ students took ${cut} seconds or more [M1]`, `$${F(over, n)}$ [A1]`] }] };
      } },
      { k: 'c', d: 2, c: 0, g: (r) => {
        const k = r.pick([4, 6, 8, 10]), w = [r.int(1, 5), r.int(1, 5), r.int(2, 6)], h = [r() < 0.5, r() < 0.5, false], v = w.map((x, i) => x * k + (h[i] ? k / 2 : 0)), tue = r.int(2, 6) * k + k / 2, tot = sum(v) + tue;
        const dsc = (i) => `${w[i]} whole symbol${w[i] > 1 ? 's' : ''}${h[i] ? ' and a half symbol' : ''}`;
        return { q: `A pictogram shows the numbers of books borrowed from a library on four days. One whole symbol represents ${k} books. Monday has ${dsc(0)}, Wednesday has ${dsc(1)} and Thursday has ${dsc(2)}. The row for Tuesday is not finished yet.`, p: [
          { q: `How many books were borrowed on Monday?`, m: 1, n: [v[0]], a: String(v[0]), ms: [`$${v[0]}$ [B1]`] },
          { q: `${tue} books were borrowed on Tuesday. How many symbols are needed to show this?`, m: 1, n: [tue / k], a: String(tue / k), ms: [`$${tue} \\div ${k} = ${tue / k}$, that is ${Math.floor(tue / k)} whole symbols and a half symbol [B1]`] },
          { q: `Find the total number of books borrowed on the four days.`, m: 2, n: [tot], a: String(tot), ms: [`$${v[0]} + ${tue} + ${v[1]} + ${v[2]}$ [M1]`, `$${tot}$ [A1]`] }] };
      } }
    ]);

    X.add('ic-scatter', [
      { k: 'a', d: 2, c: 0, g: (r) => {
        const up = r() < 0.5, m = up ? r.pick([2, 3, 4, 5]) : -r.pick([2, 3, 4]), c = up ? r.int(10, 30) : r.int(60, 90), xs = [2, 3, 4, 5, 6, 7, 8, 9, 10].filter(() => r() < 0.85).slice(0, 8);
        if (xs.length < 7) return null;
        const ys = xs.map((x) => m * x + c + r.int(-3, 3)), x1 = r.int(xs[1], xs[xs.length - 2]), y1 = m * x1 + c, y2 = m * r.int(xs[1], xs[xs.length - 2]) + c, x2 = (y2 - c) / m, far = 25;
        const [what, xl, yl] = up ? ['the number of hours, $x$, that some students spent revising and their test marks, $y$', 'hours', 'mark'] : ['the age, $x$ years, of some children and the time, $y$ seconds, each child took to complete a puzzle', 'age', 'time'];
        return { q: `The table shows ${what}. ${table([['x', ...xs], ['y', ...ys]])}`, p: [
          { q: `What type of correlation would a scatter diagram of these data show?`, m: 1, a: up ? '\\text{positive}' : '\\text{negative}', ms: [`${up ? 'Positive' : 'Negative'} [B1]`] },
          { q: `A student draws a line of best fit. Its equation is $y = ${m}x + ${c}$. Use it to estimate $y$ when $x = ${x1}$.`, m: 1, n: [y1], a: String(y1), ms: [`$${y1}$ [B1]`] },
          { q: `Use the line of best fit to estimate $x$ when $y = ${y2}$.`, m: 2, n: [x2], a: String(x2), ms: [`$${m}x + ${c} = ${y2}$ [M1]`, `$${x2}$ [A1]`] },
          { q: `Explain why the line of best fit should not be used to estimate $y$ when $x = ${far}$.`, m: 1, a: `x = ${far} \\text{ is outside the data}`, ms: [`$${far}$ is far outside the range of the data, so the trend may not continue [B1]`] }] };
      } },
      { k: 'b', d: 3, c: 1, g: (r) => {
        const up = r() < 0.5, xs = [12, 15, 18, 20, 23, 25, 28, 30, 33], ys = xs.map((x) => Math.round(up ? 1.5 * x + 10 : 80 - 2 * x) + r.int(-2, 2)), k = r.int(2, 6);
        ys[k] += up ? -r.int(24, 30) : r.int(24, 30);
        const c = up ? 10 : 80, m = up ? 1.5 : -2, xe = r.pick([16, 22, 26]), ye = m * xe + c, xfar = r.pick([0, 2, 45]);
        const ctx = up ? 'the midday temperature, $x$ °C, and the number of cold drinks sold at a kiosk, $y$, on 9 days' : 'the midday temperature, $x$ °C, and the number of hot drinks sold at a kiosk, $y$, on 9 days';
        return { q: `The table shows ${ctx}. ${table([['x', ...xs], ['y', ...ys]])}`, p: [
          { q: `On one of the days the result does not follow the trend. Write down the temperature on this day.`, m: 1, n: [xs[k]], a: `${xs[k]}`, ms: [`$${xs[k]}$ [B1]`] },
          { q: `Describe the correlation shown by the other points.`, m: 1, a: up ? '\\text{positive}' : '\\text{negative}', ms: [`${up ? 'Positive' : 'Negative'} [B1]`] },
          { q: `Describe, in words, the relationship between the temperature and the number of drinks sold.`, m: 1, a: up ? '\\text{as } x \\text{ increases, } y \\text{ increases}' : '\\text{as } x \\text{ increases, } y \\text{ decreases}', ms: [`${up ? 'The higher the temperature, the more cold drinks are sold' : 'The higher the temperature, the fewer hot drinks are sold'} [B1]`] },
          { q: `The equation of the line of best fit is $y = ${m}x + ${c}$. Use it to estimate the number of drinks sold on a day when the temperature is ${xe} °C.`, m: 1, n: [ye], a: String(ye), ms: [`$${ye}$ [B1]`] },
          { q: `Explain why the line of best fit should not be used to estimate the number of drinks sold on a day when the temperature is ${xfar} °C.`, m: 1, a: `${xfar} \\text{ is outside the data}`, ms: [`${xfar} °C is outside the range of the temperatures in the data, so the trend may not continue [B1]`] }] };
      } }
    ]);

    /* a template that turns down its numbers draws again from the same source, so each seed gives its own question */
    ['ic-prob', 'ic-combined', 'ic-averages', 'ic-charts', 'ic-scatter'].forEach((id) => (X.T[id] || []).forEach((t) => {
      if (t.once) return; const g0 = t.g; t.once = true;
      t.g = (r, H) => { for (let i = 0; i < 400; i++) { const x = g0(r, H); if (x) return x; } return null; };
    }));
  }
})();
