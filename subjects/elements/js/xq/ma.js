/* Elements: exam questions written fresh each time in the style of Cambridge International AS & A Level Mathematics
   9709 (Papers 1, 3, 4, 5 and 6), and two Further Mechanics topics in the style of 9231 Paper 3, for the A Level lessons.
   Cambridge uses g = 10 m s^-2. Each template builds its numbers so the answers come out as on a real paper, then writes
   the parts, marks and mark scheme. Original questions: nothing is copied from past papers. */
(function () {
  const X = EL.xq, { P, F, fr, sg, sq, tm, lin, th, rd, sig, C, gcd, p3, f1, f2 } = X.H;
  /* √n in simplest form: 3\sqrt{5} */
  const surd = (n) => { let k = 1; for (let i = 2; i * i <= n; i++) while (n % (i * i) === 0) { n /= i * i; k *= i; } return n === 1 ? String(k) : `${k === 1 ? '' : k}\\sqrt{${n}}`; };
  const xy = 'Type the x- and y-coordinates, separated by a comma.', s3 = 'Give your answer correct to 3 significant figures.', ones = 'Give your answers correct to 1 decimal place.';
  const deg = (x) => (x * 180) / Math.PI, rad = (x) => (x * Math.PI) / 180, g = 10;
  const lineT = (m, c) => `${m === 1 ? '' : m === -1 ? '-' : fr(m)}x${c ? ` ${c < 0 ? '-' : '+'} ${fr(Math.abs(c))}` : ''}`;
  const cf1 = (v) => (v === 1 ? '' : v === -1 ? '-' : v);
  const mul = (A, B) => { const o = Array(A.length + B.length - 1).fill(0); A.forEach((a, i) => B.forEach((b, j) => (o[i + j] += a * b))); return o; };
  const at = (cs, x) => cs.reduce((s, c) => s * x + c, 0);
  const v3 = (x, y, z) => { let s = ''; [[x, '\\mathbf i'], [y, '\\mathbf j'], [z, '\\mathbf k']].forEach(([c, u]) => { if (!c) return; s += (s ? (c < 0 ? ' - ' : ' + ') : c < 0 ? '-' : '') + (Math.abs(c) === 1 ? '' : fr(Math.abs(c))) + u; }); return s || '\\mathbf 0'; };
  const Phi = (z) => { const t = 1 / (1 + 0.2316419 * Math.abs(z)), d = 0.3989422804014327 * Math.exp((-z * z) / 2), p = d * t * (0.31938153 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429)))); return z > 0 ? 1 - p : p; };
  const invPhi = (p) => { let lo = -8, hi = 8; for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if (Phi(m) < p) lo = m; else hi = m; } return (lo + hi) / 2; };
  const bp = (n, k, p) => C(n, k) * p ** k * (1 - p) ** (n - k);

  /* ================= Paper 1: Pure Mathematics 1 ================= */
  X.add('ma-quad', [{ k: 'a', d: 2, c: 1, g: (r) => {
    const p = r.int(-4, 2), q = p + r.int(2, 7), k0 = r.int(q + 1, q + 4), xm = -k0, ym = (p + q) * k0 - p * q - k0 * k0;
    return { q: `A curve has equation $y = x^2 + 2kx + ${P([p + q, -p * q], 'k')}$, where $k$ is a constant.`, p: [
      { q: `Find the set of values of $k$ for which the curve lies entirely above the $x$-axis.`, m: 4, n: [p, q], ord: true, how: 'The answer has the form p < k < q. Type p, then q, separated by a comma.', a: `${p} < k < ${q}`, ms: [`$(2k)^2 - 4(${P([p + q, -p * q], 'k')}) < 0$ [M1]`, `$${P([1, -(p + q), p * q], 'k')} < 0$ [A1]`, `Critical values $${p}$ and $${q}$ [A1]`, `$${p} < k < ${q}$ [A1]`] },
      { q: `For the case $k = ${k0}$, find the coordinates of the minimum point of the curve.`, m: 2, n: [xm, ym], ord: true, how: xy, a: `(${xm}, ${ym})`, ms: [`Completes the square, or $\\frac{dy}{dx} = 2x + ${2 * k0} = 0$ [M1]`, `$(${xm}, ${ym})$ [A1]`] }] };
  } }]);

  X.add('ma-functions', [{ k: 'a', d: 3, c: 1, g: (r) => {
    const a = r.int(-3, 4), b = -r.int(1, 6), c = r.int(-5, 5), s = r.int(1, 4), K = 2 * (s * s + b) + c;
    return { q: `The function $f$ is defined by $f(x) = ${a ? `(x ${sg(-a)})^2` : 'x^2'} ${sg(b)}$ for $x \\ge ${a}$, and the function $g$ is defined by $g(x) = ${P([2, c])}$ for $x \\in \\mathbb{R}$.`, p: [
      { q: `State the range of $f$. It is $f(x) \\ge m$: type $m$.`, m: 1, n: [b], a: `f(x) \\ge ${b}`, ms: [`$f(x) \\ge ${b}$ [B1]`] },
      { q: `Find an expression for $f^{-1}(x)$.`, m: 2, e: `${a}+sqrt(x-(${b}))`, a: `f^{-1}(x) = ${a ? `${a} + ` : ''}\\sqrt{x ${sg(-b)}}`, ms: [`$y ${sg(-b)} = ${a ? `(x ${sg(-a)})^2` : 'x^2'}$, with $x$ and $y$ swapped at some stage [M1]`, `$${a ? `${a} + ` : ''}\\sqrt{x ${sg(-b)}}$ [A1]`] },
      { q: `Solve the equation $gf(x) = ${K}$.`, m: 3, n: [a + s], a: `x = ${a + s}`, ms: [`$2(${a ? `(x ${sg(-a)})^2` : 'x^2'} ${sg(b)}) ${sg(c)} = ${K}$ [M1]`, `$${a ? `(x ${sg(-a)})^2` : 'x^2'} = ${s * s}$ [A1]`, `$x = ${a + s}$ only, since $x \\ge ${a}$ [A1]`] }] };
  } }]);

  X.add('ma-coord', [{ k: 'a', d: 2, c: 1, g: (r) => {
    const A = [r.int(-5, 3), r.int(-4, 4)], d = [r.nz(-3, 3), r.nz(-4, 4)], B = [A[0] + 2 * d[0], A[1] + 2 * d[1]], m = -d[0] / d[1], c = A[1] - m * A[0], Px = -c / m;
    if (!m || A[1] === 0) return null;
    const area = Math.abs((B[0] - A[0]) * (0 - A[1]) - (Px - A[0]) * (B[1] - A[1])) / 2;
    return { q: `The points $A$ and $B$ have coordinates $(${A})$ and $(${B})$. The line $l$ passes through $A$ and is perpendicular to $AB$.`, p: [
      { q: `Find the equation of $l$, in the form $y = mx + c$.`, m: 3, e: `${m}*x+(${c})`, a: `y = ${lineT(m, c)}`, ms: [`Gradient of $AB$ is $${F(d[1], d[0])}$ [B1]`, `Uses $m_1 m_2 = -1$ with $A$ [M1]`, `$y = ${lineT(m, c)}$ [A1]`] },
      { q: `The line $l$ meets the $x$-axis at $P$. Find the $x$-coordinate of $P$.`, m: 1, n: [Px], a: fr(Px), ms: [`$${fr(Px)}$ [B1] FT`] },
      { q: `Find the area of triangle $ABP$.`, m: 2, n: [area], a: fr(area), ms: [`$\\tfrac12 \\times AB \\times AP$, as angle $BAP = 90^\\circ$, or the shoelace method [M1]`, `$${fr(area)}$ [A1]`] }] };
  } }]);

  X.add('ma-circles', [{ k: 'a', d: 3, c: 1, g: (r) => {
    const h = r.int(-4, 4), k = r.int(-4, 4), d = [r.nz(-5, 5), r.nz(-5, 5)], A = [h - d[0], k - d[1]], B = [h + d[0], k + d[1]], R2 = d[0] * d[0] + d[1] * d[1], m = -d[0] / d[1], c = A[1] - m * A[0], Tx = -c / m;
    if (Math.abs(d[0]) === Math.abs(d[1])) return null;
    return { q: `The points $A(${A})$ and $B(${B})$ are the ends of a diameter of a circle.`, p: [
      { q: `Find the equation of the circle in the form $(x - a)^2 + (y - b)^2 = c$. Type $a$, $b$ and $c$.`, m: 3, n: [h, k, R2], ord: true, how: 'Type a, b and c, separated by commas.', a: `${h ? `(x ${sg(-h)})^2` : 'x^2'} + ${k ? `(y ${sg(-k)})^2` : 'y^2'} = ${R2}`, ms: [`Centre $(${h}, ${k})$ [B1]`, `Uses the radius, or radius squared, from the centre to $A$ [M1]`, `$c = ${R2}$ [A1]`] },
      { q: `Find the equation of the tangent to the circle at $A$, in the form $y = mx + c$.`, m: 3, e: `${m}*x+(${c})`, a: `y = ${lineT(m, c)}`, ms: [`Gradient of the radius to $A$ is $${F(d[1], d[0])}$ [B1]`, `Tangent gradient $${F(-d[0], d[1])}$ through $A$ [M1]`, `$y = ${lineT(m, c)}$ [A1]`] },
      { q: `The tangent at $A$ meets the $x$-axis at $T$. Find the $x$-coordinate of $T$.`, m: 1, n: [Tx], a: fr(Tx), ms: [`$${fr(Tx)}$ [B1] FT`] }] };
  } }]);

  X.add('ma-radians', [{ k: 'a', d: 3, c: 1, g: (r) => {
    const R = r.int(5, 15), th = r.pick([0.6, 0.7, 0.8, 0.9, 1, 1.1, 1.2]), AC = R * Math.tan(th), OC = R / Math.cos(th), area = 0.5 * R * AC - 0.5 * R * R * th, per = AC + (OC - R) + R * th;
    return { q: `$OAB$ is a sector of a circle with centre $O$ and radius ${R} cm, with angle $AOB = ${th}$ radians. The tangent to the circle at $A$ meets the line $OB$ extended at $C$. The region $R$ is bounded by the arc $AB$ and the lines $AC$ and $BC$.`, p: [
      { q: `Find the area of $R$. ${s3}`, m: 3, n: [area], sf: 3, a: `${p3(area)} \\text{ cm}^2`, ms: [`$AC = ${R}\\tan ${th}$ [B1]`, `$\\tfrac12 \\times ${R} \\times ${R}\\tan ${th} - \\tfrac12 \\times ${R}^2 \\times ${th}$ [M1]`, `$${p3(area)}$ [A1]`] },
      { q: `Find the perimeter of $R$. ${s3}`, m: 3, n: [per], sf: 3, a: `${p3(per)} \\text{ cm}`, ms: [`$OC = \\dfrac{${R}}{\\cos ${th}}$, so $BC = OC - ${R}$ [M1]`, `Adds $AC$, $BC$ and the arc $${R} \\times ${th}$ [M1]`, `$${p3(per)}$ [A1]`] }] };
  } }]);

  X.add('ma-trig1', [{ k: 'a', d: 3, c: 1, g: (r) => {
    const k = r.pick([1, 3, -2, 4, -1, 5, 0.5, -3]), t = deg(Math.atan(2 / k)), s1 = ((t % 180) + 180) % 180, sols = [s1, s1 + 180];
    return { q: '', p: [
      { q: `Show that $\\dfrac{\\sin\\theta}{1 - \\cos\\theta} - \\dfrac{\\sin\\theta}{1 + \\cos\\theta} \\equiv \\dfrac{2}{\\tan\\theta}$.`, m: 3, a: `\\dfrac{2}{\\tan\\theta}`, ms: [`Common denominator: $\\dfrac{\\sin\\theta(1 + \\cos\\theta) - \\sin\\theta(1 - \\cos\\theta)}{1 - \\cos^2\\theta}$ [M1]`, `Uses $1 - \\cos^2\\theta = \\sin^2\\theta$ [M1]`, `$\\dfrac{2\\cos\\theta}{\\sin\\theta} = \\dfrac{2}{\\tan\\theta}$, with no errors [A1]`] },
      { q: `Hence solve the equation $\\dfrac{\\sin\\theta}{1 - \\cos\\theta} - \\dfrac{\\sin\\theta}{1 + \\cos\\theta} = ${fr(k)}$ for $0^\\circ < \\theta < 360^\\circ$. ${ones}`, m: 3, n: sols, dp: 1, how: 'Type both angles, separated by a comma.', a: sols.map((x) => f1(x) + '^\\circ').join(', \\ '), ms: [`$\\tan\\theta = ${fr(2 / k)}$ [M1]`, `$${f1(sols[0])}^\\circ$ [A1]`, `$${f1(sols[1])}^\\circ$ [A1] FT their first angle $+ 180^\\circ$`] }] };
  } }]);

  X.add('ma-graphs', [{ k: 'a', d: 2, c: 1, g: (r) => {
    const p = r.int(-5, 5), q = r.int(-6, 6), a = r.int(2, 4), h = r.nz(-4, 4), c = r.nz(-5, 5), t = [r.nz(-3, 3), r.nz(-4, 4)], kk = r.int(2, 4);
    return { q: `The graph of $y = f(x)$ has a minimum point at $(${p}, ${q})$ and no other stationary points.`, p: [
      { q: `Find the coordinates of the minimum point of the graph of $y = ${a}f(x ${sg(-h)}) ${sg(c)}$.`, m: 2, n: [p + h, a * q + c], ord: true, how: xy, a: `(${p + h}, ${a * q + c})`, ms: [`$x = ${p + h}$ [B1]`, `$y = ${a * q + c}$ [B1]`] },
      { q: `Find the coordinates of the maximum point of the graph of $y = -f(2x)$.`, m: 2, n: [p / 2, -q], ord: true, how: xy, a: `\\left(${fr(p / 2)}, ${-q}\\right)`, ms: [`$x = ${fr(p / 2)}$ [B1]`, `$y = ${-q}$ [B1]`] },
      { q: `The curve $y = x^2$ is translated by $\\begin{pmatrix} ${t[0]} \\\\ ${t[1]} \\end{pmatrix}$ and then stretched by a factor of ${kk} parallel to the $y$-axis. Find the equation of the resulting curve, in the form $y = ax^2 + bx + c$.`, m: 3, e: `${kk}*((x-(${t[0]}))^2+(${t[1]}))`, a: `y = ${P([kk, -2 * kk * t[0], kk * (t[0] * t[0] + t[1])])}`, ms: [`$y = (x ${sg(-t[0])})^2 ${sg(t[1])}$ [B1]`, `Multiplies by ${kk} after the translation [M1]`, `$y = ${P([kk, -2 * kk * t[0], kk * (t[0] * t[0] + t[1])])}$ [A1]`] }] };
  } }]);

  X.add('ma-binomial', [{ k: 'a', d: 2, c: 1, g: (r) => {
    const n = r.int(4, 10), a = r.pick([2, 3, -2, 4, -3]), A = n * a, B = C(n, 2) * a * a, c3 = C(n, 3) * a ** 3;
    return { q: `In the expansion of $(1 + ax)^n$, where $n$ is a positive integer, the coefficient of $x$ is $${A}$ and the coefficient of $x^2$ is $${B}$.`, p: [
      { q: `Find the values of $n$ and $a$. Type $n$, then $a$.`, m: 4, n: [n, a], ord: true, how: 'Type n, then a, separated by a comma.', a: `n = ${n}, \\ a = ${a}`, ms: [`$na = ${A}$ [B1]`, `$\\dfrac{n(n - 1)}{2}a^2 = ${B}$ [B1]`, `Eliminates $a$ or $n$ correctly [M1]`, `$n = ${n}$, $a = ${a}$ [A1]`] },
      { q: `Find the coefficient of $x^3$.`, m: 2, n: [c3], a: String(c3), ms: [`$\\binom{${n}}{3}(${a})^3$ [M1]`, `$${c3}$ [A1]`] }] };
  } }]);

  X.add('ma-series', [{ k: 'a', d: 3, c: 1, g: (r) => {
    const [k, m] = r.pick([[2, 4], [2, 5], [3, 7], [3, 9], [4, 10], [4, 13], [3, 11], [5, 13]]), d = r.nz(-3, 4), a = ((k - 1) ** 2 * d) / (m - 2 * k + 1), rr = (m - k) / (k - 1), S20 = 10 * (2 * a + 19 * d);
    if (!Number.isInteger(a) || !a) return null;
    return { q: `The first, second and third terms of a geometric progression are the 1st, ${th(k)} and ${th(m)} terms, respectively, of an arithmetic progression. The first term of both progressions is $${a}$, and the common difference of the arithmetic progression is not zero.`, p: [
      { q: `Find the common difference of the arithmetic progression.`, m: 4, n: [d], a: `d = ${d}`, ms: [`$(${a} + ${k - 1}d)^2 = ${a}(${a} + ${m - 1}d)$ [M1]`, `Expands and simplifies to a linear equation in $d$ [M1]`, `$d = ${d}$ [A1]`, `Rejects $d = 0$ [A1]`] },
      { q: `Find the common ratio of the geometric progression.`, m: 1, n: [rr], a: fr(rr), ms: [`$${fr(rr)}$ [B1]`] },
      { q: `Find the sum of the first 20 terms of the arithmetic progression.`, m: 2, n: [S20], a: String(S20), ms: [`$10(2 \\times ${a} + 19 \\times ${d})$ [M1]`, `$${S20}$ [A1]`] }] };
  } }]);

  X.add('ma-diff1', [{ k: 'a', d: 2, c: 1, g: (r) => {
    const A = r.pick([6, 8, 12, 4]), a = r.int(1, 3), b = r.int(1, 4), c = r.int(1, 4), x0 = r.int(1, 3), u = a * x0 + b, y0 = A / u + c * x0, m = (-A * a) / (u * u) + c, h = r.pick([0.02, 0.05, 0.1, 0.03]);
    if (!m) return null;
    return { q: `A curve has equation $y = \\dfrac{${A}}{${P([a, b])}} + ${cf1(c)}x$.`, p: [
      { q: `Find $\\dfrac{dy}{dx}$.`, m: 2, e: `-${A * a}/(${a}*x+${b})^2+${c}`, a: `-\\dfrac{${A * a}}{(${P([a, b])})^2} + ${c}`, ms: [`$-${A}(${P([a, b])})^{-2} \\times ${a}$ [B1]`, `$+ ${c}$ [B1]`] },
      { q: `Find the equation of the normal to the curve at the point where $x = ${x0}$, in the form $y = mx + c$.`, m: 3, e: `${-1 / m}*(x-${x0})+(${y0})`, a: `y = ${lineT(-1 / m, y0 + x0 / m)}`, ms: [`Gradient of the tangent $${fr(m)}$ [B1]`, `Normal gradient $${fr(-1 / m)}$ through $(${x0}, ${fr(y0)})$ [M1]`, `$y = ${lineT(-1 / m, y0 + x0 / m)}$ [A1]`] },
      { q: `A point moves along the curve so that its $x$-coordinate increases at a constant rate of ${h} units per second. Find the rate of change of its $y$-coordinate when $x = ${x0}$.`, m: 2, n: [m * h], sf: 3, a: String(p3(m * h)), ms: [`$\\dfrac{dy}{dt} = ${fr(m)} \\times ${h}$ [M1]`, `$${p3(m * h)}$ [A1]`] }] };
  } }]);

  X.add('ma-int1', [{ k: 'a', d: 3, c: 1, g: (r) => {
    const k = r.int(1, 6), x0 = r.pick([1, 4, 9]), y0 = r.int(-6, 10), c = y0 - 2 * x0 ** 1.5 + k * x0, K = r.int(2, 6), a = r.int(1, 2), b = a + r.int(1, 3), V = Math.PI * K * K * (1 / a - 1 / b);
    return { q: '', p: [
      { q: `A curve is such that $\\dfrac{dy}{dx} = 3\\sqrt{x} - ${k}$. The curve passes through the point $(${x0}, ${y0})$. Find the equation of the curve.`, m: 4, e: `2*x^1.5-${k}*x+(${c})`, a: `y = 2x^{\\frac32} - ${cf1(k)}x ${sg(c)}`, ms: [`$2x^{\\frac32}$ [B1]`, `$- ${cf1(k)}x$ [B1]`, `Substitutes $(${x0}, ${y0})$ to find $c$ [M1]`, `$y = 2x^{\\frac32} - ${cf1(k)}x ${sg(c)}$ [A1]`] },
      { q: `The region bounded by the curve $y = \\dfrac{${K}}{x}$, the $x$-axis and the lines $x = ${a}$ and $x = ${b}$ is rotated through $360^\\circ$ about the $x$-axis. Find the exact volume of the solid formed.`, m: 3, n: [V], how: 'Type it in terms of pi, for example 8pi.', a: `${fr(K * K * (1 / a - 1 / b))}\\pi`, ms: [`$\\pi\\displaystyle\\int ${K * K}x^{-2}\\,dx$ [M1]`, `$\\pi\\left[-${K * K}x^{-1}\\right]_{${a}}^{${b}}$ [A1]`, `$${fr(K * K * (1 / a - 1 / b))}\\pi$ [A1]`] }] };
  } }]);

  X.add('ma-ineq', [{ k: 'a', d: 2, c: 1, g: (r) => {
    const u = r.pick([-5, -3, -1, 1, 3, 5, 7]), v = r.int(-4, 4), al = r.int(-3, 3), be = r.int(-3, 3), ga = 2 * be + al + u + 2 * v, de = al * be - u * v, lo = Math.min(u / 2, v), hi = Math.max(u / 2, v);
    if (u / 2 === v) return null;
    return { q: '', p: [
      { q: `Find the set of values of $x$ for which $${be ? `(${P([2, al])})(${lin('x', -be)})` : `x(${P([2, al])})`} > ${P([ga, de])}$.`, m: 4, n: [lo, hi], ord: true, how: 'The answer has the form x < p or x > q. Type p, then q, separated by a comma.', a: `x < ${fr(lo)} \\text{ or } x > ${fr(hi)}`, ms: [`$${P([2, -(u + 2 * v), u * v])} > 0$ [B1]`, `$(${P([2, -u])})(${lin('x', v)})$ or the formula [M1]`, `Critical values $${fr(u / 2)}$ and $${v}$ [A1]`, `$x < ${fr(lo)}$, $x > ${fr(hi)}$ [A1]`] }] };
  } }]);

  /* ================= Paper 3: Pure Mathematics 3 ================= */
  X.add('ma-poly', [{ k: 'a', d: 3, c: 1, g: (r) => {
    const m = r.pick([1, 2, 4, 5, 7]), n = r.pick([2, 3, 5, 6, 7]); if (m / 3 === n || [m / 3, n].every((x) => Math.log2(x) % 1 === 0)) return null;
    const cs = mul(mul([2, 1], [3, -m]), [1, -n]), R = at(cs, -2), pos = [m / 3, n].filter((x) => x > 0), ys = pos.map((x) => Math.log2(x));
    return { q: `The polynomial $p(x) = 6x^3 + ax^2 + bx ${sg(cs[3])}$, where $a$ and $b$ are constants, has a factor $(2x + 1)$. When $p(x)$ is divided by $(x + 2)$ the remainder is $${R}$.`, p: [
      { q: `Find the values of $a$ and $b$. Type $a$, then $b$.`, m: 4, n: [cs[1], cs[2]], ord: true, how: 'Type a, then b, separated by a comma.', a: `a = ${cs[1]}, \\ b = ${cs[2]}`, ms: [`$p(-\\tfrac12) = 0$: $-\\tfrac34 + \\tfrac14 a - \\tfrac12 b ${sg(cs[3])} = 0$ [M1]`, `$p(-2) = ${R}$: $-48 + 4a - 2b ${sg(cs[3])} = ${R}$ [M1]`, `Solves the two equations [M1]`, `$a = ${cs[1]}$, $b = ${cs[2]}$ [A1]`] },
      { q: `Hence solve the equation $p(2^y) = 0$, giving your answers correct to 3 significant figures where necessary.`, m: 4, n: ys, sf: 3, how: 'Type the values of y, separated by commas.', a: ys.map((y) => `y = ${Number.isInteger(y) ? y : p3(y)}`).join(', \\ '), ms: [`$(2x + 1)(3x - ${m})(x - ${n})$ [M1, A1]`, `Rejects $2^y = -\\tfrac12$ and uses logarithms [M1]`, `$${ys.map((y) => (Number.isInteger(y) ? y : p3(y))).join('$, $')}$ [A1]`] }] };
  } }]);

  X.add('ma-partial', [{ k: 'a', d: 3, c: 1, g: (r) => {
    const A = r.nz(-4, 4), B = r.nz(-4, 4), Cc = r.nz(-5, 5), p = r.int(1, 4), q = r.int(1, 3);
    const a2 = A + B, a1 = -2 * A * q + B * (p - q) + Cc, a0 = A * q * q - B * p * q + Cc * p; if (!a2) return null;
    const x1 = q + 1, x2 = q + 2, I = A * Math.log((x2 + p) / (x1 + p)) + B * Math.log((x2 - q) / (x1 - q)) - Cc * (1 / (x2 - q) - 1 / (x1 - q));
    return { q: `Let $f(x) = \\dfrac{${P([a2, a1, a0])}}{(x + ${p})(x - ${q})^2}$.`, p: [
      { q: `Express $f(x)$ in partial fractions, in the form $\\dfrac{A}{x + ${p}} + \\dfrac{B}{x - ${q}} + \\dfrac{C}{(x - ${q})^2}$. Type $A$, $B$ and $C$.`, m: 5, n: [A, B, Cc], ord: true, how: 'Type A, B and C, separated by commas.', a: `\\dfrac{${A}}{x + ${p}} ${B < 0 ? '-' : '+'} \\dfrac{${Math.abs(B)}}{x - ${q}} ${Cc < 0 ? '-' : '+'} \\dfrac{${Math.abs(Cc)}}{(x - ${q})^2}`, ms: [`Correct form of partial fractions [B1]`, `A correct method to find a constant [M1]`, `$A = ${A}$ [A1]`, `$B = ${B}$ [A1]`, `$C = ${Cc}$ [A1]`] },
      { q: `Hence find the value of $\\displaystyle\\int_{${x1}}^{${x2}} f(x)\\,dx$. ${s3}`, m: 4, n: [I], sf: 3, a: p3(I), ms: [`$${A}\\ln(x + ${p}) ${B < 0 ? '-' : '+'} ${Math.abs(B)}\\ln(x - ${q})$ [B1] FT`, `$- \\dfrac{${Cc}}{x - ${q}}$ [B1] FT`, `Substitutes the limits correctly [M1]`, `$${p3(I)}$ [A1]`] }] };
  } }]);

  X.add('ma-explog', [{ k: 'a', d: 2, c: 1, g: (r) => {
    const s = r.int(1, 3), t = s + r.int(1, 3), u1 = r.int(1, 5), u2 = r.int(1, 6); if (u1 === u2) return null;
    const xs = [Math.log(u1), Math.log(u2)].sort((a, b) => a - b);
    return { q: '', p: [
      { q: `Solve the equation $2\\ln(x + ${s * t}) - \\ln x = \\ln ${(s + t) ** 2}$.`, m: 4, n: [s * s, t * t], how: 'Type both solutions, separated by a comma.', a: `x = ${s * s}, \\ x = ${t * t}`, ms: [`$\\ln\\dfrac{(x + ${s * t})^2}{x}$ [M1]`, `$(x + ${s * t})^2 = ${(s + t) ** 2}x$ [A1]`, `Solves the quadratic $${P([1, 2 * s * t - (s + t) ** 2, s * s * t * t])} = 0$ [M1]`, `$${s * s}$ and $${t * t}$ [A1]`] },
      { q: `Using the substitution $u = e^x$, solve the equation $e^x + ${u1 * u2}e^{-x} = ${u1 + u2}$. Give your answers correct to 3 significant figures where necessary.`, m: 4, n: xs, sf: 3, how: 'Type both solutions, separated by a comma.', a: xs.map((x) => `x = ${x === 0 ? 0 : p3(x)}`).join(', \\ '), ms: [`$u^2 - ${u1 + u2}u + ${u1 * u2} = 0$ [B1]`, `$u = ${Math.min(u1, u2)}$ or $u = ${Math.max(u1, u2)}$ [M1]`, `Uses $x = \\ln u$ [M1]`, `$${xs.map((x) => (x === 0 ? 0 : p3(x))).join('$, $')}$ [A1]`] }] };
  } }]);

  X.add('ma-trigfun', [{ k: 'a', d: 3, c: 1, g: (r) => {
    const c1 = r.pick([2, 3, 4, 5, -2, -3, -4, -5]), c2 = (r.pick([3, 5, 7]) * r.sign()) / 2, b = -2 * (c1 + c2), d = 2 * c1 * c2 + 2;
    const sols = []; [1 / c1, 1 / c2].forEach((s) => { const t = deg(Math.asin(s)); [t, 180 - t].forEach((x) => sols.push(((x % 360) + 360) % 360)); }); sols.sort((x, y) => x - y);
    return { q: '', p: [
      { q: `Solve the equation $2\\cot^2\\theta ${tm(b, '\\operatorname{cosec}\\theta')} ${sg(d)} = 0$ for $0^\\circ < \\theta < 360^\\circ$. ${ones}`, m: 6, n: sols, dp: 1, how: 'Type all the angles, separated by commas.', a: sols.map((x) => f1(x) + '^\\circ').join(', \\ '), ms: [`Uses $\\cot^2\\theta = \\operatorname{cosec}^2\\theta - 1$ [M1]`, `$2\\operatorname{cosec}^2\\theta ${tm(b, '\\operatorname{cosec}\\theta')} ${sg(d - 2)} = 0$ [A1]`, `$\\operatorname{cosec}\\theta = ${fr(c1)}$ or $${fr(c2)}$ [M1]`, `$\\sin\\theta = ${fr(1 / c1)}$ or $${fr(1 / c2)}$ [A1]`, `Two correct angles [A1]`, `All four correct, and no others in the range [A1]`] }] };
  } }]);

  X.add('ma-trig2', [{ k: 'a', d: 3, c: 1, g: (r) => {
    const a = r.int(1, 7), b = r.int(1, 7), R = Math.hypot(a, b), al = deg(Math.atan2(b, a)), k = r.int(1, Math.floor(R)) * r.sign() * (r() < 0.5 ? 1 : 0.5), m = Math.ceil(R) + r.int(1, 4);
    if (Math.abs(k) >= R) return null;
    const t = deg(Math.acos(k / R)), sols = [al + t, al - t].map((x) => ((x % 360) + 360) % 360).sort((x, y) => x - y);
    const Rt = surd(a * a + b * b);
    return { q: '', p: [
      { q: `Express $${cf1(a)}\\cos\\theta + ${cf1(b)}\\sin\\theta$ in the form $R\\cos(\\theta - \\alpha)$, where $R > 0$ and $0^\\circ < \\alpha < 90^\\circ$. Type $R$, then $\\alpha$ correct to 2 decimal places.`, m: 3, n: [R, al], ord: true, pm: 0.006, how: 'Type R, then alpha in degrees, separated by a comma.', a: `${Rt}\\cos(\\theta - ${f2(al)}^\\circ)`, ms: [`$R = ${Rt}$ [B1]`, `$\\tan\\alpha = \\dfrac{${b}}{${a}}$ [M1]`, `$\\alpha = ${f2(al)}^\\circ$ [A1]`] },
      { q: `Hence solve the equation $${cf1(a)}\\cos\\theta + ${cf1(b)}\\sin\\theta = ${fr(k)}$ for $0^\\circ < \\theta < 360^\\circ$. ${ones}`, m: 4, n: sols, dp: 1, how: 'Type both angles, separated by a comma.', a: sols.map((x) => f1(x) + '^\\circ').join(', \\ '), ms: [`$\\cos(\\theta - ${f2(al)}^\\circ) = \\dfrac{${fr(k)}}{${Rt}}$ [M1]`, `$\\theta - ${f2(al)}^\\circ = ${f1(t)}^\\circ$ [A1]`, `$${f1(sols[0])}^\\circ$ [A1]`, `$${f1(sols[1])}^\\circ$ [A1]`] },
      { q: `State the greatest value of $\\dfrac{1}{${m} - ${cf1(a)}\\cos\\theta - ${cf1(b)}\\sin\\theta}$. ${s3}`, m: 1, n: [1 / (m - R)], sf: 3, a: p3(1 / (m - R)), ms: [`$\\dfrac{1}{${m} - ${Rt}} = ${p3(1 / (m - R))}$ [B1]`] }] };
  } }]);

  X.add('ma-diff2', [{ k: 'a', d: 3, c: 1, g: (r) => {
    const a = r.nz(-3, 3), b = r.int(1, 3), p = r.nz(-3, 3), q = r.nz(-3, 3), K = p * p + a * p * q + b * q * q, den = a * p + 2 * b * q; if (!den || !K) return null;
    const m = -(2 * p + a * q) / den, k0 = r.pick([1, 2, 3]), x1 = 1 / k0 - 1;
    return { q: '', p: [
      { q: `The equation of a curve is $x^2 ${tm(a, 'xy')} ${tm(b, 'y^2')} = ${K}$. Find the gradient of the curve at the point $(${p}, ${q})$.`, m: 4, n: [m], a: fr(m), ms: [`$2x ${tm(a, 'y')} ${tm(a, 'x\\dfrac{dy}{dx}')}$ [B1]`, `$${tm(2 * b, 'y\\dfrac{dy}{dx}', true)}$ [B1]`, `Substitutes $(${p}, ${q})$ and solves for $\\dfrac{dy}{dx}$ [M1]`, `$${fr(m)}$ [A1]`] },
      { q: `Hence find the equation of the tangent to the curve at $(${p}, ${q})$, in the form $y = mx + c$.`, m: 2, e: `${m}*(x-(${p}))+(${q})`, a: `y = ${lineT(m, q - m * p)}`, ms: [`$y - ${sq(q)} = ${fr(m)}(x - ${sq(p)})$ [M1]`, `$y = ${lineT(m, q - m * p)}$ [A1]`] },
      { q: `A different curve has equation $y = \\dfrac{\\ln(x + 1)}{${k0 === 1 ? '' : k0}(x + 1)}$ for $x > -1$. Find the exact $x$-coordinate of its stationary point.`, m: 3, n: [Math.E - 1], a: `x = e - 1`, ms: [`Quotient rule [M1]`, `$\\dfrac{1 - \\ln(x + 1)}{${k0 === 1 ? '' : k0}(x + 1)^2} = 0$ [A1]`, `$x = e - 1$ [A1]`] }] };
  } }]);

  X.add('ma-param', [{ k: 'a', d: 2, c: 1, g: (r) => {
    const a = r.int(1, 4), s = r.int(1, 3), b = 3 * s * s, t0 = r.pick([-2, -1, 1, 2, 3].filter((t) => 2 * t + a !== 0 && Math.abs(t) !== s)), x0 = t0 * t0 + a * t0, y0 = t0 ** 3 - b * t0, m = (3 * t0 * t0 - b) / (2 * t0 + a);
    if (2 * s === a) return null;
    return { q: `A curve has parametric equations $x = t^2 + ${cf1(a)}t$, $y = t^3 - ${b}t$.`, p: [
      { q: `Find $\\dfrac{dy}{dx}$ in terms of $t$.`, m: 2, e: `(3*t^2-${b})/(2*t+${a})`, vars: ['t'], a: `\\dfrac{3t^2 - ${b}}{2t + ${a}}`, ms: [`$\\dfrac{dx}{dt} = 2t + ${a}$ and $\\dfrac{dy}{dt} = 3t^2 - ${b}$ [B1]`, `$\\dfrac{dy}{dx} = \\dfrac{3t^2 - ${b}}{2t + ${a}}$ [B1]`] },
      { q: `Find the equation of the tangent to the curve at the point where $t = ${t0}$, in the form $y = mx + c$.`, m: 3, e: `${m}*(x-(${x0}))+(${y0})`, a: `y = ${lineT(m, y0 - m * x0)}`, ms: [`Point $(${x0}, ${y0})$ [B1]`, `Gradient $${fr(m)}$ and a line through the point [M1]`, `$y = ${lineT(m, y0 - m * x0)}$ [A1]`] },
      { q: `Find the coordinates of the points on the curve at which the tangent is parallel to the $x$-axis. Type the point with the smaller $x$-coordinate first.`, m: 3, n: [s * s - a * s, 2 * s ** 3, s * s + a * s, -2 * s ** 3], ord: true, how: 'Type x1, y1, x2, y2, separated by commas.', a: `(${s * s - a * s}, ${2 * s ** 3}), \\ (${s * s + a * s}, ${-2 * s ** 3})`, ms: [`$3t^2 - ${b} = 0$ [M1]`, `$t = \\pm ${s}$ [A1]`, `Both points correct [A1]`] }] };
  } }]);

  X.add('ma-int2', [{ k: 'a', d: 3, c: 1, g: (r) => {
    const k = r.pick([1, 2, 3, 0.5]), a = r.pick([1, 2]), I1 = (a * Math.exp(k * a)) / k - Math.exp(k * a) / (k * k) + 1 / (k * k), s = r.pick([3, 5, 7]), b = (s * s - 1) / 2, I2 = ((2 / 3) * s ** 3 - 2 * s + 4 / 3) / 4;
    const kt = k === 1 ? '' : k === 0.5 ? '\\frac{1}{2}' : k;
    return { q: '', p: [
      { q: `Use integration by parts to find the exact value of $\\displaystyle\\int_0^{${a}} xe^{${kt}x}\\,dx$, then give it correct to 3 significant figures. Type the 3 significant figure value.`, m: 5, n: [I1], sf: 3, a: p3(I1), ms: [`$\\dfrac{x}{${fr(k)}}e^{${kt}x} - \\displaystyle\\int \\dfrac{1}{${fr(k)}}e^{${kt}x}\\,dx$ [M1, A1]`, `$\\dfrac{x}{${fr(k)}}e^{${kt}x} - \\dfrac{1}{${fr(k * k)}}e^{${kt}x}$ [A1]`, `Substitutes the limits correctly [M1]`, `$${p3(I1)}$ [A1]`] },
      { q: `Use the substitution $u = 2x + 1$ to find the exact value of $\\displaystyle\\int_0^{${b}} \\dfrac{x}{\\sqrt{2x + 1}}\\,dx$.`, m: 5, n: [I2], how: 'Type an exact fraction, for example 10/3.', a: fr(I2), ms: [`$x = \\tfrac12(u - 1)$ and $dx = \\tfrac12\\,du$ [B1]`, `$\\tfrac14\\displaystyle\\int (u^{\\frac12} - u^{-\\frac12})\\,du$ [M1, A1]`, `$\\tfrac14\\left[\\tfrac23u^{\\frac32} - 2u^{\\frac12}\\right]_1^{${s * s}}$ [M1]`, `$${fr(I2)}$ [A1]`] }] };
  } }]);

  X.add('ma-numeric', [{ k: 'a', d: 2, c: 1, g: (r) => {
    const k = r.int(2, 6), c = r.int(2, 12), f = (x) => x ** 3 - k * x - c; let x = 3; for (let i = 0; i < 60; i++) x -= f(x) / (3 * x * x - k);
    const p = Math.floor(x); if (f(p) >= 0 || f(p + 1) <= 0 || 3 * x * x <= k) return null;
    let it = p; for (let i = 0; i < 100; i++) it = Math.cbrt(k * it + c); if (Math.abs(it - x) > 1e-9) return null;
    return { q: `The equation $x^3 - ${k}x - ${c} = 0$ has exactly one positive root, $\\alpha$.`, p: [
      { q: `Show by calculation that $\\alpha$ lies between ${p} and ${p + 1}.`, m: 2, a: `f(${p}) = ${f(p)} < 0, \\ f(${p + 1}) = ${f(p + 1)} > 0`, ms: [`Evaluates $f(${p}) = ${f(p)}$ and $f(${p + 1}) = ${f(p + 1)}$ [M1]`, `Change of sign, so the root lies between them [A1]`] },
      { q: `Use the iterative formula $x_{n+1} = \\sqrt[3]{${k}x_n + ${c}}$ with $x_1 = ${p}$ to find $\\alpha$ correct to 2 decimal places. Give the result of each iteration to 4 decimal places.`, m: 3, n: [x], dp: 2, a: `\\alpha = ${f2(x)}`, ms: [`Uses the iteration correctly at least once [M1]`, `$${f2(x)}$ [A1]`, `Shows enough iterations to justify 2 decimal places, or a sign change in $(${rd(+f2(x) - 0.005, 3)}, ${rd(+f2(x) + 0.005, 3)})$ [B1]`] }] };
  } }]);

  X.add('ma-vectors3d', [{ k: 'a', d: 3, c: 1, g: (r) => {
    const Pt = [r.int(-4, 4), r.int(-4, 4), r.int(-4, 4)], b = [r.int(-3, 3), r.int(-3, 3), r.nz(-3, 3)], d = [r.nz(-3, 3), r.int(-3, 3), r.int(-3, 3)], s0 = r.nz(-3, 3), t0 = r.nz(-3, 3);
    const cr = [b[1] * d[2] - b[2] * d[1], b[2] * d[0] - b[0] * d[2], b[0] * d[1] - b[1] * d[0]]; if (cr.every((v) => !v)) return null;
    const A = Pt.map((v, i) => v - s0 * b[i]), Cp = Pt.map((v, i) => v - t0 * d[i]), dot = b[0] * d[0] + b[1] * d[1] + b[2] * d[2], ang = deg(Math.acos(Math.abs(dot) / (Math.hypot(...b) * Math.hypot(...d))));
    return { q: `The lines $l$ and $m$ have equations $\\mathbf r = ${v3(...A)} + s(${v3(...b)})$ and $\\mathbf r = ${v3(...Cp)} + t(${v3(...d)})$.`, p: [
      { q: `Show that $l$ and $m$ intersect, and find the position vector of the point of intersection. Type its $\\mathbf i$, $\\mathbf j$ and $\\mathbf k$ components.`, m: 5, n: Pt, ord: true, how: 'Type the three components, separated by commas.', a: v3(...Pt), ms: [`Equates two components [M1]`, `Solves to get $s = ${s0}$ and $t = ${t0}$ [A1]`, `Checks the third component [A1]`, `Substitutes into either line [M1]`, `$${v3(...Pt)}$ [A1]`] },
      { q: `Find the acute angle between $l$ and $m$. ${ones.replace('answers', 'answer')}`, m: 3, n: [ang], dp: 1, a: `${f1(ang)}^\\circ`, ms: [`Uses the direction vectors in a scalar product [M1]`, `$\\cos\\theta = \\dfrac{${Math.abs(dot)}}{\\sqrt{${b[0] ** 2 + b[1] ** 2 + b[2] ** 2}}\\sqrt{${d[0] ** 2 + d[1] ** 2 + d[2] ** 2}}}$ [M1]`, `$${f1(ang)}^\\circ$ [A1]`] }] };
  } }]);

  X.add('ma-binomial2', [{ k: 'a', d: 2, c: 1, g: (r) => {
    const [n, c] = r.pick([[-1, 1], [-1, 2], [-1, 3], [-2, 1], [-2, 2], [0.5, 1], [0.5, 4], [-0.5, 1], [-0.5, 4]]), a = r.nz(-3, 3), A = c ** n, B = A * n * (a / c), Cc = A * ((n * (n - 1)) / 2) * (a / c) ** 2;
    const nt = Number.isInteger(n) ? n : n > 0 ? '\\frac12' : '-\\frac12';
    return { q: '', p: [
      { q: `Expand $(${c} ${a < 0 ? '-' : '+'} ${cf1(Math.abs(a))}x)^{${nt}}$ in ascending powers of $x$, up to and including the term in $x^2$, simplifying the coefficients. Type the three coefficients.`, m: 4, n: [A, B, Cc], ord: true, how: 'Type the constant term, then the coefficients of x and x^2, separated by commas.', a: `${fr(A)} ${B < 0 ? '-' : '+'} ${fr(Math.abs(B))}x ${Cc < 0 ? '-' : '+'} ${fr(Math.abs(Cc))}x^2`, ms: [`$${fr(A)}$ [B1]`, `Correct use of the binomial series for $(1 + kx)^{${nt}}$ [M1]`, `$${fr(B)}x$ [A1]`, `$${fr(Cc)}x^2$ [A1]`] },
      { q: `State the set of values of $x$ for which the expansion is valid. It is $|x| < k$: type $k$.`, m: 1, n: [c / Math.abs(a)], a: `|x| < ${fr(c / Math.abs(a))}`, ms: [`$|x| < ${fr(c / Math.abs(a))}$ [B1]`] }] };
  } }]);

  /* ================= Paper 4: Mechanics (g = 10) ================= */
  X.add('ma-kinematics', [{ k: 'a', d: 2, c: 1, g: (r) => {
    const u = r.int(2, 10), a = rd(r.int(2, 12) / 4, 2), t1 = r.int(4, 12), v = u + a * t1, AB = ((u + v) / 2) * t1, dcl = rd(r.int(4, 20) / 4, 2), BC = (v * v) / (2 * dcl), T = v / dcl;
    return { q: `A car passes a point $A$ with speed ${u} m s$^{-1}$ and accelerates uniformly at ${a} m s$^{-2}$ for ${t1} s until it reaches a point $B$. It then decelerates uniformly at ${dcl} m s$^{-2}$ until it comes to rest at a point $C$.`, p: [
      { q: `Find the speed of the car at $B$.`, m: 1, n: [v], a: `${fr(v)} \\text{ m s}^{-1}`, ms: [`$${fr(v)}$ [B1]`] },
      { q: `Find the distance $AB$.`, m: 2, n: [AB], a: `${rd(AB, 3)} \\text{ m}`, ms: [`$s = ${u} \\times ${t1} + \\tfrac12 \\times ${a} \\times ${t1}^2$ [M1]`, `$${rd(AB, 3)}$ [A1]`] },
      { q: `Find the distance $BC$ and the time taken to travel from $B$ to $C$. ${s3.replace('answer', 'answers')} Type the distance, then the time.`, m: 3, n: [BC, T], ord: true, sf: 3, how: 'Type the distance, then the time, separated by a comma.', a: `${p3(BC)} \\text{ m}, \\ ${p3(T)} \\text{ s}`, ms: [`$0 = ${fr(v)}^2 - 2 \\times ${dcl} \\times s$ [M1]`, `$${p3(BC)}$ m [A1]`, `$${p3(T)}$ s [B1]`] }] };
  } }]);

  X.add('ma-varacc', [{ k: 'a', d: 3, c: 1, g: (r) => {
    const p = r.int(1, 3), q = p + r.int(2, 4), k = r.pick([0.3, 0.6, 1.5, 3]), v = (t) => k * (t - p) * (t - q), D = (k * (q - p) ** 3) / 6, ts = (p + q) / 2, s = (t) => k * (t ** 3 / 3 - ((p + q) * t * t) / 2 + p * q * t);
    const dist = Math.abs(s(p)) + Math.abs(s(q) - s(p));
    return { q: `A particle $P$ moves in a straight line. Its velocity $t$ s after leaving a fixed point $O$ is $v$ m s$^{-1}$, where $v = ${rd(k, 2)}t^2 ${sg(rd(-k * (p + q), 2))}t ${sg(rd(k * p * q, 2))}$.`, p: [
      { q: `Find the two values of $t$ at which $P$ is instantaneously at rest.`, m: 2, n: [p, q], how: 'Type both values, separated by a comma.', a: `t = ${p}, \\ t = ${q}`, ms: [`$${rd(k, 2)}(t - ${p})(t - ${q}) = 0$ [M1]`, `$${p}$ and $${q}$ [A1]`] },
      { q: `Find the minimum velocity of $P$.`, m: 2, n: [v(ts)], a: `${rd(v(ts), 4)} \\text{ m s}^{-1}`, ms: [`$a = ${rd(2 * k, 2)}t ${sg(rd(-k * (p + q), 2))} = 0$, so $t = ${ts}$ [M1]`, `$${rd(v(ts), 4)}$ [A1]`] },
      { q: `Find the total distance travelled by $P$ in the first ${q} seconds.`, m: 4, n: [dist], a: `${rd(dist, 4)} \\text{ m}`, ms: [`$s = ${rd(k / 3, 4)}t^3 ${sg(rd(-k * (p + q) / 2, 4))}t^2 ${sg(rd(k * p * q, 2))}t$ [M1, A1]`, `Uses $s(${p})$ and $s(${q}) - s(${p})$ separately [M1]`, `$${rd(dist, 4)}$ [A1]`] }] };
  } }]);

  X.add('ma-forces', [{ k: 'a', d: 3, c: 1, g: (r) => {
    const m1 = rd(r.int(4, 16) / 10, 1), m2 = rd(r.int(3, 12) / 10, 1), mu = r.pick([0, 0.1, 0.2, 0.25, 0.3, 0.4]), a = (m2 * g - mu * m1 * g) / (m1 + m2), T = m2 * (g - a), h = rd(r.int(5, 20) / 10, 1), v = Math.sqrt(2 * a * h);
    if (a <= 0.2) return null;
    return { q: `A particle $A$ of mass ${m1} kg lies on a ${mu ? 'rough' : 'smooth'} horizontal table${mu ? `, and the coefficient of friction between $A$ and the table is ${mu}` : ''}. It is attached to one end of a light inextensible string that passes over a small smooth pulley at the edge of the table. The other end of the string is attached to a particle $B$ of mass ${m2} kg, which hangs freely. The system is released from rest with the string taut.`, p: [
      { q: `Find the acceleration of the particles and the tension in the string. ${s3.replace('answer', 'answers')} Type the acceleration, then the tension.`, m: 5, n: [a, T], ord: true, sf: 3, how: 'Type the acceleration, then the tension, separated by a comma.', a: `${p3(a)} \\text{ m s}^{-2}, \\ ${p3(T)} \\text{ N}`, ms: [`For $B$: $${m2 * g} - T = ${m2}a$ [M1]`, `For $A$: $T ${mu ? `- ${rd(mu * m1 * g, 3)} ` : ''}= ${m1}a$ [M1]`, `Solves the two equations [M1]`, `$a = ${p3(a)}$ [A1]`, `$T = ${p3(T)}$ [A1]`] },
      { q: `$B$ hits the floor after falling ${h} m. Find the speed of $B$ just before it hits the floor. ${s3}`, m: 2, n: [v], sf: 3, a: `${p3(v)} \\text{ m s}^{-1}`, ms: [`$v^2 = 2 \\times ${p3(a)} \\times ${h}$ [M1]`, `$${p3(v)}$ [A1]`] }] };
  } }]);

  const SLOPE = [[3, 4, 5], [4, 3, 5], [7, 24, 25], [5, 12, 13], [8, 15, 17]];
  X.add('ma-appforces', [{ k: 'a', d: 2, c: 1, g: (r) => {
    const [o, h, hy] = r.pick(SLOPE), sn = o / hy, cs = h / hy, m = r.int(2, 12), mu = r.pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.5]), W = m * g, Pup = W * sn + mu * W * cs, Pdn = W * sn - mu * W * cs;
    if (Pdn <= 0) return null;
    return { q: `A particle of mass ${m} kg rests on a rough plane inclined at angle $\\alpha$ to the horizontal, where $\\sin\\alpha = ${F(o, hy)}$. The coefficient of friction between the particle and the plane is ${mu}. A force of magnitude $P$ N, acting up the plane along a line of greatest slope, keeps the particle in equilibrium.`, p: [
      { q: `Find the value of $P$ when the particle is about to move up the plane. ${s3}`, m: 4, n: [Pup], sf: 3, a: p3(Pup), ms: [`$R = ${W}\\cos\\alpha = ${rd(W * cs, 3)}$ [B1]`, `$F = ${mu} \\times ${rd(W * cs, 3)}$ [M1]`, `$P = ${W}\\sin\\alpha + F$ [M1]`, `$${p3(Pup)}$ [A1]`] },
      { q: `Find the value of $P$ when the particle is about to move down the plane. ${s3}`, m: 2, n: [Pdn], sf: 3, a: p3(Pdn), ms: [`$P = ${W}\\sin\\alpha - F$ [M1]`, `$${p3(Pdn)}$ [A1]`] }] };
  } }]);

  X.add('ma-friction', [{ k: 'a', d: 3, c: 1, g: (r) => {
    const m = r.int(2, 10), Fm = r.int(10, 60), al = r.pick([20, 25, 30, 35, 40]), mu = r.pick([0.1, 0.15, 0.2, 0.25, 0.3]), R = m * g - Fm * Math.sin(rad(al)), a = (Fm * Math.cos(rad(al)) - mu * R) / m, T = r.int(2, 6), v = a * T, s2 = (v * v) / (2 * mu * g);
    if (R <= 0 || a <= 0.3) return null;
    return { q: `A box of mass ${m} kg is on a rough horizontal floor. The coefficient of friction between the box and the floor is ${mu}. The box is pulled from rest by a force of magnitude ${Fm} N acting at $${al}^\\circ$ above the horizontal.`, p: [
      { q: `Find the acceleration of the box. ${s3}`, m: 4, n: [a], sf: 3, a: `${p3(a)} \\text{ m s}^{-2}`, ms: [`$R = ${m * g} - ${Fm}\\sin ${al}^\\circ$ [M1]`, `$F = ${mu}R$ [M1]`, `$${Fm}\\cos ${al}^\\circ - F = ${m}a$ [M1]`, `$${p3(a)}$ [A1]`] },
      { q: `The force is removed after ${T} s. Find the further distance travelled by the box before it comes to rest. ${s3}`, m: 3, n: [s2], sf: 3, a: `${p3(s2)} \\text{ m}`, ms: [`Speed $${p3(v)}$ m s$^{-1}$ when the force is removed [B1]`, `Deceleration $${mu * g}$ m s$^{-2}$ [M1]`, `$${p3(s2)}$ [A1]`] }] };
  } }]);

  X.add('ma-furtherkin', [{ k: 'a', d: 2, c: 1, g: (r) => {
    const A = r.int(4, 12), b = r.pick([1, 2, 0.5]), tm2 = A / (2 * b), vmax = A * tm2 - b * tm2 * tm2, T = r.int(1, 4), s = (t) => (A * t * t) / 2 - (b * t ** 3) / 3;
    const bt = (v) => (v === 1 ? '' : fr(v));
    return { q: `A particle starts from rest at a point $O$ and moves in a straight line. Its acceleration $t$ s after leaving $O$ is $(${A} - ${bt(2 * b)}t)$ m s$^{-2}$.`, p: [
      { q: `Find an expression for the velocity of the particle in terms of $t$.`, m: 2, e: `${A}*t-${b}*t^2`, vars: ['t'], a: `v = ${A}t - ${bt(b)}t^2`, ms: [`Integrates the acceleration [M1]`, `$v = ${A}t - ${bt(b)}t^2$, using $v = 0$ when $t = 0$ [A1]`] },
      { q: `Find the maximum velocity of the particle.`, m: 2, n: [vmax], a: `${fr(vmax)} \\text{ m s}^{-1}`, ms: [`$a = 0$ when $t = ${fr(tm2)}$ [M1]`, `$${fr(vmax)}$ [A1]`] },
      { q: `Find the displacement of the particle from $O$ when $t = ${T}$. ${s3}`, m: 2, n: [s(T)], sf: 3, a: `${p3(s(T))} \\text{ m}`, ms: [`$s = ${fr(A / 2)}t^2 - ${fr(b / 3)}t^3$ [M1]`, `$${p3(s(T))}$ [A1]`] }] };
  } }]);

  /* ================= Paper 5: Probability and Statistics 1 ================= */
  X.add('ma-repr', [{ k: 'a', d: 2, c: 1, g: (r) => {
    const L = Array.from({ length: 11 }, () => r.int(12, 60)).sort((a, b) => a - b), Q1 = L[2], M = L[5], Q3 = L[8], iqr = Q3 - Q1, out = Q3 + 1.5 * iqr, w = r.pick([5, 10, 20]), f = r.int(6, 40), h = f / w;
    return { q: `The times, in minutes, that 11 students took to finish a puzzle were: $${L.join(', \\ ')}$.`, p: [
      { q: `Find the median and the quartiles. Type the lower quartile, the median and the upper quartile.`, m: 3, n: [Q1, M, Q3], ord: true, how: 'Type the lower quartile, the median and the upper quartile, separated by commas.', a: `${Q1}, \\ ${M}, \\ ${Q3}`, ms: [`Median $${M}$ [B1]`, `Lower quartile $${Q1}$ [B1]`, `Upper quartile $${Q3}$ [B1]`] },
      { q: `An outlier is a value more than $1.5 \\times$ the interquartile range above the upper quartile. Find the time above which a time would be an outlier.`, m: 2, n: [out], a: `\\text{more than } ${fr(out)}`, ms: [`$${Q3} + 1.5 \\times ${iqr}$ [M1]`, `$${fr(out)}$ [A1]`] },
      { q: `In a histogram of other data, a class of width ${w} minutes has frequency ${f}. Find the height of its bar (the frequency density).`, m: 1, n: [h], a: fr(h), ms: [`$${fr(h)}$ [B1]`] }] };
  } }]);

  X.add('ma-spread', [{ k: 'a', d: 3, c: 1, g: (r) => {
    const n = r.int(8, 20), m = rd(r.int(200, 600) / 10, 1), sd = rd(r.int(15, 60) / 10, 1), cc = 10 * Math.round(m / 10), Sx = rd(n * (m - cc), 6), Sxx = rd(n * (sd * sd + (m - cc) ** 2), 6);
    const n2 = r.int(6, 15), m2 = rd(r.int(200, 600) / 10, 1), sd2 = rd(r.int(15, 60) / 10, 1), N = n + n2, M = (n * m + n2 * m2) / N, V = (n * (sd * sd + m * m) + n2 * (sd2 * sd2 + m2 * m2)) / N - M * M;
    return { q: `The lengths, $x$ mm, of ${n} leaves from one tree are summarised by $\\sum(x - ${cc}) = ${rd(Sx, 4)}$ and $\\sum(x - ${cc})^2 = ${rd(Sxx, 4)}$.`, p: [
      { q: `Find the mean and the standard deviation of the lengths. Type the mean, then the standard deviation.`, m: 3, n: [m, sd], ord: true, sf: 3, how: 'Type the mean, then the standard deviation, separated by a comma.', a: `${p3(m)}, \\ ${p3(sd)}`, ms: [`Mean $${cc} + \\dfrac{${rd(Sx, 4)}}{${n}} = ${p3(m)}$ [B1]`, `$\\sqrt{\\dfrac{${rd(Sxx, 4)}}{${n}} - \\left(\\dfrac{${rd(Sx, 4)}}{${n}}\\right)^2}$ [M1]`, `$${p3(sd)}$ [A1]`] },
      { q: `The lengths of ${n2} leaves from a second tree have mean ${m2} mm and standard deviation ${sd2} mm. Find the mean and the standard deviation of the lengths of all ${N} leaves. Type the mean, then the standard deviation.`, m: 4, n: [M, Math.sqrt(V)], ord: true, sf: 3, how: 'Type the mean, then the standard deviation, separated by a comma.', a: `${p3(M)}, \\ ${p3(Math.sqrt(V))}`, ms: [`Mean $\\dfrac{${n} \\times ${m} + ${n2} \\times ${m2}}{${N}} = ${p3(M)}$ [B1]`, `$\\sum x^2$ for each group: $n(s^2 + \\bar x^2)$ [M1]`, `$\\sqrt{\\dfrac{\\sum x^2}{${N}} - ${p3(M)}^2}$ [M1]`, `$${p3(Math.sqrt(V))}$ [A1]`] }] };
  } }]);

  X.add('ma-prob', [{ k: 'a', d: 2, c: 1, g: (r) => {
    const s = r.int(4, 10), k = r.int(1, 6); let nA = 0, nB = 0, nAB = 0;
    for (let i = 1; i <= 6; i++) for (let j = 1; j <= 6; j++) { const A = i + j === s, B = i === k || j === k; nA += A; nB += B; nAB += A && B; }
    const ind = nAB * 36 === nA * nB;
    return { q: `Two fair six-sided dice are thrown. Event $A$ is "the total is ${s}" and event $B$ is "at least one of the dice shows a ${k}".`, p: [
      { q: `Find $P(A)$ and $P(B)$. Type $P(A)$, then $P(B)$.`, m: 2, n: [nA / 36, nB / 36], ord: true, how: 'Type P(A), then P(B), separated by a comma.', a: `${F(nA, 36)}, \\ ${F(nB, 36)}`, ms: [`$P(A) = ${F(nA, 36)}$ [B1]`, `$P(B) = ${F(nB, 36)}$ [B1]`] },
      { q: `Find $P(A \\cap B)$.`, m: 1, n: [nAB / 36], a: F(nAB, 36), ms: [`$${F(nAB, 36)}$ [B1]`] },
      { q: `Are $A$ and $B$ independent? Justify your answer.`, m: 2, a: ind ? '\\text{independent}' : '\\text{not independent}', ms: [`Compares $P(A) \\times P(B) = ${F(nA * nB, 1296)}$ with $P(A \\cap B) = ${F(nAB, 36)}$ [M1]`, `${ind ? 'Equal, so independent' : 'Not equal, so not independent'} [A1]`] }] };
  } }]);

  X.add('ma-condprob', [{ k: 'a', d: 3, c: 1, g: (r) => {
    const p = rd(r.int(1, 8) / 10, 1), q1 = rd(r.int(3, 9) / 10, 1), q2 = rd(r.int(1, 4) / 20, 2), L = p * q1 + (1 - p) * q2, post = (p * q1) / L, notL2 = ((1 - p) * (1 - q2)) / (1 - L);
    return { q: `On any day, the probability that it rains is ${p}. If it rains, the probability that Kofi is late for school is ${q1}. If it does not rain, the probability that he is late is ${q2}.`, p: [
      { q: `Find the probability that Kofi is late on a randomly chosen day.`, m: 2, n: [L], pm: 0.0005, a: String(rd(L, 4)), ms: [`$${p} \\times ${q1} + ${rd(1 - p, 1)} \\times ${q2}$ [M1]`, `$${rd(L, 4)}$ [A1]`] },
      { q: `Given that Kofi is late, find the probability that it rained. ${s3}`, m: 3, n: [post], sf: 3, a: p3(post), ms: [`$P(\\text{rain} \\cap \\text{late}) = ${rd(p * q1, 4)}$ [B1]`, `$\\div ${rd(L, 4)}$ [M1]`, `$${p3(post)}$ [A1]`] },
      { q: `Given that Kofi is not late, find the probability that it did not rain. ${s3}`, m: 2, n: [notL2], sf: 3, a: p3(notL2), ms: [`$\\dfrac{${rd(1 - p, 1)} \\times ${rd(1 - q2, 2)}}{1 - ${rd(L, 4)}}$ [M1]`, `$${p3(notL2)}$ [A1]`] }] };
  } }]);

  X.add('ma-binom', [{ k: 'a', d: 2, c: 1, g: (r) => {
    const n = r.int(8, 15), p = r.pick([0.1, 0.15, 0.2, 0.25, 0.3, 0.35, 0.4]), k = r.int(1, Math.min(4, n)), P1 = bp(n, k, p), Pge2 = 1 - bp(n, 0, p) - bp(n, 1, p), tg = r.pick([0.9, 0.95, 0.99]), N = Math.floor(Math.log(1 - tg) / Math.log(1 - p)) + 1;
    return { q: `On any day, the probability that a bus is late is ${p}, independently of other days.`, p: [
      { q: `Find the probability that the bus is late on exactly ${k} of the next ${n} days. ${s3}`, m: 2, n: [P1], sf: 3, a: p3(P1), ms: [`$\\binom{${n}}{${k}}(${p})^{${k}}(${rd(1 - p, 2)})^{${n - k}}$ [M1]`, `$${p3(P1)}$ [A1]`] },
      { q: `Find the probability that the bus is late on at least 2 of the next ${n} days. ${s3}`, m: 3, n: [Pge2], sf: 3, a: p3(Pge2), ms: [`$1 - P(0) - P(1)$ [M1]`, `$1 - ${rd(1 - p, 2)}^{${n}} - ${n}(${p})(${rd(1 - p, 2)})^{${n - 1}}$ [A1]`, `$${p3(Pge2)}$ [A1]`] },
      { q: `Find the least number of days for which the probability that the bus is late at least once is greater than ${tg}.`, m: 3, n: [N], a: String(N), ms: [`$1 - ${rd(1 - p, 2)}^n > ${tg}$ [M1]`, `Logarithms or trials either side [M1]`, `$${N}$ [A1]`] }] };
  } }]);

  X.add('ma-normal', [{ k: 'a', d: 3, c: 1, g: (r) => {
    const mu = r.int(40, 90), sd = rd(r.int(30, 120) / 10, 1), a = rd(mu - sd * r.int(5, 15) / 10, 1), b = rd(mu + sd * r.int(3, 18) / 10, 1), Pab = Phi((b - mu) / sd) - Phi((a - mu) / sd);
    const m2 = r.int(100, 300), al = r.pick([0.05, 0.1, 0.15, 0.2, 0.25]), c2 = rd(m2 + r.int(10, 40), 0), s2 = (c2 - m2) / invPhi(1 - al), N = r.pick([200, 300, 500, 800]), d = rd(mu + sd * r.int(2, 15) / 10, 1), E = N * (1 - Phi((d - mu) / sd));
    return { q: '', p: [
      { q: `The lengths of leaves on a type of tree are normally distributed with mean ${mu} mm and standard deviation ${sd} mm. Find the probability that a randomly chosen leaf has length between ${a} mm and ${b} mm.`, m: 3, n: [Pab], pm: 0.002, a: String(rd(Pab, 4)), ms: [`Standardises one limit, e.g. $\\dfrac{${b} - ${mu}}{${sd}}$ [M1]`, `$\\Phi(${rd((b - mu) / sd, 3)}) - \\Phi(${rd((a - mu) / sd, 3)})$ [M1]`, `$${rd(Pab, 4)}$ [A1]`] },
      { q: `Out of ${N} leaves, find the expected number with length more than ${d} mm.`, m: 2, n: [E], pm: Math.max(0.6, E * 0.01), a: String(rd(E, 1)), ms: [`$${N} \\times P(X > ${d})$ [M1]`, `$${rd(E, 1)}$ [A1]`] },
      { q: `The masses of apples are normally distributed with mean ${m2} g and standard deviation $\\sigma$ g. ${al * 100}% of the apples have a mass greater than ${c2} g. Find $\\sigma$. ${s3}`, m: 3, n: [s2], pm: s2 * 0.004, a: p3(s2), ms: [`$z = ${rd(invPhi(1 - al), 3)}$ [B1]`, `$\\dfrac{${c2} - ${m2}}{\\sigma} = ${rd(invPhi(1 - al), 3)}$ [M1]`, `$${p3(s2)}$ [A1]`] }] };
  } }]);

  /* ================= Paper 6: hypothesis test with a binomial distribution ================= */
  X.add('ma-hyp', [{ k: 'a', d: 3, c: 1, g: (r) => {
    const n = r.int(10, 20), p0 = r.pick([0.2, 0.25, 0.3, 0.4, 0.5]), al = r.pick([0.05, 0.1]), up = r() < 0.5, x = up ? Math.min(n, Math.round(n * p0) + r.int(2, 6)) : Math.max(0, Math.round(n * p0) - r.int(2, 4));
    let pv = 0; for (let k = 0; k <= n; k++) if (up ? k >= x : k <= x) pv += bp(n, k, p0);
    let cr = up ? n + 1 : -1; if (up) { let t = 0; for (let k = n; k >= 0; k--) { t += bp(n, k, p0); if (t > al) break; cr = k; } } else { let t = 0; for (let k = 0; k <= n; k++) { t += bp(n, k, p0); if (t > al) break; cr = k; } }
    if (up ? cr > n : cr < 0) return null;
    const rej = pv < al;
    return { q: `In the past, the proportion of customers who bought a newspaper at a shop was ${p0}. The manager thinks this proportion has ${up ? 'increased' : 'decreased'}. In a random sample of ${n} customers, ${x} bought a newspaper. The manager tests the claim at the ${al * 100}% significance level.`, p: [
      { q: `Find the probability of the observed result or a more extreme one, assuming the proportion is still ${p0}. Give your answer correct to 4 decimal places.`, m: 3, n: [pv], pm: 0.0006, a: rd(pv, 4).toFixed(4), ms: [`$H_0: p = ${p0}$, $H_1: p ${up ? '>' : '<'} ${p0}$ [B1]`, `$P(X ${up ? '\\ge' : '\\le'} ${x})$ for $X \\sim B(${n}, ${p0})$ [M1]`, `$${rd(pv, 4).toFixed(4)}$ [A1]`] },
      { q: `State the conclusion of the test in context.`, m: 2, a: rej ? '\\text{reject } H_0' : '\\text{do not reject } H_0', ms: [`Compares $${rd(pv, 4).toFixed(4)}$ with $${al}$ [M1]`, `${rej ? `Reject $H_0$: there is evidence at the ${al * 100}% level that the proportion has ${up ? 'increased' : 'decreased'}` : `Do not reject $H_0$: there is not enough evidence that the proportion has ${up ? 'increased' : 'decreased'}`} [A1]`] },
      { q: `Find the critical region for the test.`, m: 2, n: [cr], how: up ? 'The region has the form X ≥ c. Type c.' : 'The region has the form X ≤ c. Type c.', a: `X ${up ? '\\ge' : '\\le'} ${cr}`, ms: [`Finds the boundary where the tail probability first exceeds $${al}$ [M1]`, `$X ${up ? '\\ge' : '\\le'} ${cr}$ [A1]`] }] };
  } }]);

  /* ================= 9231 Paper 3 topics taught in the A Level course ================= */
  X.add('ma-projectiles', [{ k: 'a', d: 3, c: 1, g: (r) => {
    const u = r.int(10, 40), th = r.int(20, 70), ux = u * Math.cos(rad(th)), uy = u * Math.sin(rad(th)), T = (2 * uy) / g, H = (uy * uy) / (2 * g), Rg = ux * T, t45 = (uy + ux) / g;
    return { q: `A particle is projected from a point $O$ on horizontal ground with speed ${u} m s$^{-1}$ at an angle of $${th}^\\circ$ above the horizontal. ($g = 10$ m s$^{-2}$.)`, p: [
      { q: `Find the greatest height reached by the particle. ${s3}`, m: 2, n: [H], sf: 3, a: `${p3(H)} \\text{ m}`, ms: [`$0 = (${u}\\sin ${th}^\\circ)^2 - 2 \\times 10 \\times h$ [M1]`, `$${p3(H)}$ [A1]`] },
      { q: `Find the horizontal distance from $O$ to the point where the particle lands. ${s3}`, m: 3, n: [Rg], sf: 3, a: `${p3(Rg)} \\text{ m}`, ms: [`Time of flight $\\dfrac{2 \\times ${u}\\sin ${th}^\\circ}{10}$ [M1]`, `$\\times ${u}\\cos ${th}^\\circ$ [M1]`, `$${p3(Rg)}$ [A1]`] },
      { q: `Find the time after projection at which the particle is moving at $45^\\circ$ below the horizontal. ${s3}`, m: 3, n: [t45], sf: 3, a: `${p3(t45)} \\text{ s}`, ms: [`Vertical velocity $= -$ horizontal velocity [M1]`, `$${u}\\sin ${th}^\\circ - 10t = -${u}\\cos ${th}^\\circ$ [M1]`, `$${p3(t45)}$ [A1]`] }] };
  } }]);

  X.add('ma-moments', [{ k: 'a', d: 3, c: 1, g: (r) => {
    const L = r.int(4, 8), W = r.int(10, 30) * 10, th = r.int(50, 75), k = r.pick([1, 2, 3]), dd = rd((r.int(6, 9) / 10) * L, 1), tn = Math.tan(rad(th)), mu1 = 1 / (2 * tn), Fr = (W * (L / 2) + k * W * dd) / (L * tn), mu2 = Fr / ((1 + k) * W);
    return { q: `A uniform ladder $AB$ of length ${L} m and weight ${W} N rests with $A$ on rough horizontal ground and $B$ against a smooth vertical wall. The ladder makes an angle of $${th}^\\circ$ with the ground and is in a vertical plane perpendicular to the wall.`, p: [
      { q: `Find the least possible value of the coefficient of friction between the ladder and the ground. ${s3}`, m: 4, n: [mu1], sf: 3, a: p3(mu1), ms: [`$R = ${W}$ and $F = S$, where $S$ is the reaction at the wall [B1]`, `Moments about $A$: $S \\times ${L}\\sin ${th}^\\circ = ${W} \\times ${L / 2}\\cos ${th}^\\circ$ [M1]`, `$F \\le \\mu R$ [M1]`, `$${p3(mu1)}$ [A1]`] },
      { q: `A man of weight ${k * W} N stands on the ladder ${dd} m from $A$, and the ladder is about to slip. Find the coefficient of friction. ${s3}`, m: 4, n: [mu2], sf: 3, a: p3(mu2), ms: [`$R = ${(1 + k) * W}$ [B1]`, `$S \\times ${L}\\sin ${th}^\\circ = (${W} \\times ${L / 2} + ${k * W} \\times ${dd})\\cos ${th}^\\circ$ [M1]`, `$\\mu = \\dfrac{S}{${(1 + k) * W}}$ [M1]`, `$${p3(mu2)}$ [A1]`] }] };
  } }]);
})();
