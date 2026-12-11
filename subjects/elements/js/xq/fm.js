/* Elements: exam questions written fresh each time for the Further Maths lessons, in the style of Cambridge
   International A Level Further Mathematics 9231 (Papers 1 to 4). Lessons that the 9709 papers also use (complex
   numbers, momentum, power, discrete distributions, the Poisson distribution, continuous random variables, estimation
   and hypothesis tests) are written in the 9709 style of Papers 3 to 6. Cambridge uses g = 10 m s^-2. Original
   questions: nothing is copied from past papers. */
(function () {
  const X = EL.xq, { P, F, fr, sg, sq, tm, rd, sig, C, fact, gcd, p3, f1, f2 } = X.H;
  const s3 = 'Give your answer correct to 3 significant figures.', s3s = 'Give your answers correct to 3 significant figures.', g = 10;
  const deg = (x) => (x * 180) / Math.PI, rad = (x) => (x * Math.PI) / 180, cf1 = (v) => (v === 1 ? '' : v === -1 ? '-' : v);
  const cx = (a, b) => `${a ? fr(a) : ''}${b ? `${a ? (b < 0 ? ' - ' : ' + ') : b < 0 ? '-' : ''}${Math.abs(b) === 1 ? '' : fr(Math.abs(b))}\\mathrm{i}` : a ? '' : '0'}`;
  const v3 = (x, y, z) => { let s = ''; [[x, '\\mathbf i'], [y, '\\mathbf j'], [z, '\\mathbf k']].forEach(([c, u]) => { if (!c) return; s += (s ? (c < 0 ? ' - ' : ' + ') : c < 0 ? '-' : '') + (Math.abs(c) === 1 ? '' : fr(Math.abs(c))) + u; }); return s || '\\mathbf 0'; };
  const mat = (a, b, c, d) => `\\begin{pmatrix} ${fr(a)} & ${fr(b)} \\\\ ${fr(c)} & ${fr(d)} \\end{pmatrix}`;
  /* an exact-looking number: integers, multiples of √2 or √3, otherwise 4 s.f. */
  const ex = (v) => { for (const [k, s] of [[1, ''], [Math.SQRT2, '\\sqrt2'], [Math.sqrt(3), '\\sqrt3']]) { const m = v / k; if (Math.abs(m - Math.round(m)) < 1e-9) { const n = Math.round(m); return s ? (n === 1 ? s : n === -1 ? '-' + s : n + s) : String(n); } } return String(sig(v, 4)); };
  const Phi = (z) => { const t = 1 / (1 + 0.2316419 * Math.abs(z)), d = 0.3989422804014327 * Math.exp((-z * z) / 2), p = d * t * (0.31938153 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429)))); return z > 0 ? 1 - p : p; };
  const po = (l, k) => (Math.exp(-l) * l ** k) / fact(k);
  const Z = { 0.1: 1.282, 0.05: 1.645, 0.025: 1.96, 0.01: 2.326 };
  /* a multiple of pi/12 written as a fraction of pi */
  const piF = (t) => { const k = Math.round((t * 12) / Math.PI), d = gcd(Math.abs(k), 12) || 1, nu = k / d, de = 12 / d; return de === 1 ? `${nu === 1 ? '' : nu === -1 ? '-' : nu}\\pi` : `${nu < 0 ? '-' : ''}\\tfrac{${Math.abs(nu) === 1 ? '' : Math.abs(nu)}\\pi}{${de}}`; };
  /* coefficients in ascending powers: 1 - 4x + 12x^2 */
  const asc = (cs, v = 'x') => { let o = ''; cs.forEach((c, i) => { if (!c) return; const u = i === 0 ? '' : i === 1 ? v : `${v}^${i}`, m = Math.abs(c) === 1 && u ? '' : fr(Math.abs(c)); o += (o ? (c < 0 ? ' - ' : ' + ') : c < 0 ? '-' : '') + m + u; }); return o || '0'; };
  const xyz = (a, b, c) => { let o = ''; [[a, 'x'], [b, 'y'], [c, 'z']].forEach(([k, u]) => { if (!k) return; o += (o ? (k < 0 ? ' - ' : ' + ') : k < 0 ? '-' : '') + (Math.abs(k) === 1 ? '' : Math.abs(k)) + u; }); return o; };
  const ek = (m) => (m === 1 ? 'x' : m === -1 ? '-x' : `${m}x`), xp = (n) => (n === 1 ? 'x' : `x^{${n}}`);

  /* ================= 9709 Paper 3: complex numbers and differential equations ================= */
  X.add('fm-complex1', [{ k: 'a', d: 2, c: 1, g: (r) => {
    const a = r.nz(-5, 5), b = r.nz(-5, 5), c = r.nz(-4, 4), d = r.nz(-4, 4), den = c * c + d * d, qr = (a * c + b * d) / den, qi = (b * c - a * d) / den, p = r.int(-5, 5), q = r.int(1, 6);
    return { q: `The complex numbers $u$ and $w$ are given by $u = ${cx(a, b)}$ and $w = ${cx(c, d)}$.`, p: [
      { q: `Find $\\dfrac{u}{w}$ in the form $x + \\mathrm{i}y$, where $x$ and $y$ are real. Type $x$, then $y$.`, m: 3, n: [qr, qi], ord: true, how: 'Type x, then y, separated by a comma.', a: cx(qr, qi), ms: [`Multiplies the numerator and denominator by $${cx(c, -d)}$ [M1]`, `Denominator $${den}$ [A1]`, `$${cx(qr, qi)}$ [A1]`] },
      { q: `Find the modulus and the argument of $u$, giving the argument in radians with $-\\pi < \\arg u \\le \\pi$. Type the modulus, then the argument. ${s3s}`, m: 3, n: [Math.hypot(a, b), Math.atan2(b, a)], ord: true, sf: 3, how: 'Type the modulus, then the argument, separated by a comma.', a: `${p3(Math.hypot(a, b))}, \\ ${p3(Math.atan2(b, a))}`, ms: [`$|u| = \\sqrt{${a * a + b * b}} = ${p3(Math.hypot(a, b))}$ [B1]`, `Uses $\\tan^{-1}\\dfrac{${Math.abs(b)}}{${Math.abs(a)}}$ in the correct quadrant [M1]`, `$${p3(Math.atan2(b, a))}$ [A1]`] },
      { q: `Solve the equation $z^2 ${tm(-2 * p, 'z')} + ${p * p + q * q} = 0$. Type the real part, then the imaginary part, of the root with positive imaginary part.`, m: 2, n: [p, q], ord: true, how: 'Type the real part, then the imaginary part, separated by a comma.', a: `z = ${cx(p, q)}, \\ ${cx(p, -q)}`, ms: [`Uses the quadratic formula or completes the square [M1]`, `$z = ${cx(p, q)}$ and $${cx(p, -q)}$ [A1]`] }] };
  } }]);

  X.add('fm-argand', [{ k: 'a', d: 3, c: 1, g: (r) => {
    const a = r.int(-6, 6), R = r.int(1, 3), b = R + r.int(1, 5), W = Math.hypot(a, b), th = Math.atan2(b, a), mx = th + Math.asin(R / W);
    return { q: `The complex number $z$ satisfies $|z - (${cx(a, b)})| = ${R}$.`, p: [
      { q: `Describe the locus of $z$ on an Argand diagram.`, m: 1, a: `\\text{circle, centre } (${a}, ${b}), \\text{ radius } ${R}`, ms: [`A circle with centre $(${a}, ${b})$ and radius ${R} [B1]`] },
      { q: `Find the greatest and least values of $|z|$. Type the greatest, then the least. ${s3s}`, m: 3, n: [W + R, W - R], ord: true, sf: 3, how: 'Type the greatest value, then the least, separated by a comma.', a: `${p3(W + R)}, \\ ${p3(W - R)}`, ms: [`Distance from the origin to the centre $\\sqrt{${a * a + b * b}}$ [B1]`, `$${p3(W + R)}$ [A1]`, `$${p3(W - R)}$ [A1]`] },
      { q: `Find the greatest value of $\\arg z$, in radians. ${s3}`, m: 3, n: [mx], sf: 3, a: p3(mx), ms: [`$\\arg(${cx(a, b)}) = ${p3(th)}$ [B1]`, `Adds $\\sin^{-1}\\dfrac{${R}}{\\sqrt{${a * a + b * b}}}$ for the tangent from the origin [M1]`, `$${p3(mx)}$ [A1]`] }] };
  } }]);

  X.add('fm-de', [
    { k: 'a', d: 2, c: 1, g: (r) => {
      const k = r.pick([1, 2, 4, 6]), x1 = r.pick([1, 2, 3]), Y = r.int(1, 3), y1 = Math.log(1 + (k / 2) * x1 * x1), xY = Math.sqrt((2 * (Math.exp(Y) - 1)) / k);
      return { q: `The variables $x$ and $y$ satisfy the differential equation $\\dfrac{dy}{dx} = ${cf1(k)}xe^{-y}$, and $y = 0$ when $x = 0$.`, p: [
        { q: `Solve the differential equation, obtaining an expression for $y$ in terms of $x$.`, m: 4, e: `ln(1+${k / 2}*x^2)`, a: `y = \\ln\\left(1 + ${fr(k / 2) === '1' ? '' : fr(k / 2)}x^2\\right)`, ms: [`Separates: $\\displaystyle\\int e^y\\,dy = \\int ${cf1(k)}x\\,dx$ [B1]`, `$e^y = ${fr(k / 2) === '1' ? '' : fr(k / 2)}x^2 + c$ [B1]`, `Uses $x = 0$, $y = 0$ to find $c = 1$ [M1]`, `$y = \\ln\\left(1 + ${fr(k / 2) === '1' ? '' : fr(k / 2)}x^2\\right)$ [A1]`] },
        { q: `Find the value of $y$ when $x = ${x1}$. ${s3}`, m: 1, n: [y1], sf: 3, a: p3(y1), ms: [`$${p3(y1)}$ [B1] FT`] },
        { q: `Find the positive value of $x$ when $y = ${Y}$. ${s3}`, m: 2, n: [xY], sf: 3, a: p3(xY), ms: [`$${fr(k / 2) === '1' ? '' : fr(k / 2)}x^2 = e^{${Y}} - 1$ [M1]`, `$${p3(xY)}$ [A1]`] }] };
    } },
    { k: 'b', d: 3, c: 1, g: (r) => {
      const m1 = r.int(-4, -1), m2 = r.int(1, 4), A = r.nz(-3, 3), B = r.nz(-3, 3), K = r.nz(-4, 4), pp = -(m1 + m2), qq = m1 * m2, y0 = A + B + K, y1 = m1 * A + m2 * B, rhs = qq * K;
      return { q: `Find the solution of the differential equation $\\dfrac{d^2y}{dx^2} ${tm(pp, '\\dfrac{dy}{dx}')} ${tm(qq, 'y')} = ${rhs}$ for which $y = ${y0}$ and $\\dfrac{dy}{dx} = ${y1}$ when $x = 0$.`, p: [
        { q: `Find the particular solution.`, m: 7, e: `(${A})*exp(${m1}*x)+(${B})*exp(${m2}*x)+(${K})`, a: `y = ${cf1(A)}e^{${ek(m1)}} ${B < 0 ? '-' : '+'} ${Math.abs(B) === 1 ? '' : Math.abs(B)}e^{${ek(m2)}}${K ? ` ${sg(K)}` : ''}`, ms: [`Auxiliary equation $m^2 ${tm(pp, 'm')} ${tm(qq, '')} = 0$ [M1]`, `$m = ${m1}, \\ ${m2}$ [A1]`, `Complementary function $Ae^{${ek(m1)}} + Be^{${ek(m2)}}$ [A1]`, `Particular integral $y = ${K}$ [B1]`, `Uses $y(0) = ${y0}$ and $y'(0) = ${y1}$ [M1]`, `$A = ${A}$, $B = ${B}$ [A1]`, `$y = ${cf1(A)}e^{${ek(m1)}} ${B < 0 ? '-' : '+'} ${Math.abs(B) === 1 ? '' : Math.abs(B)}e^{${ek(m2)}}${K ? ` ${sg(K)}` : ''}$ [A1]`] }] };
    } }
  ]);

  X.add('fm-demodel', [{ k: 'a', d: 3, c: 1, g: (r) => {
    const k = r.int(1, 3), m = r.int(0, 3), y1 = r.int(-3, 5), D = m + k + 1, Cc = y1 - 1 / D, Nn = y1 * D - 1, gg = gcd(Math.abs(Nn), D) || 1, cT = Nn ? `${Nn < 0 ? '-' : '+'} \\dfrac{${Math.abs(Nn) / gg}}{${D / gg === 1 ? '' : D / gg}${xp(k)}}` : '', x2 = 2, y2 = x2 ** (m + 1) / D + Cc * x2 ** -k;
    return { q: `The variables $x$ and $y$ satisfy the differential equation $\\dfrac{dy}{dx} + \\dfrac{${k}y}{x} = ${m === 0 ? '1' : m === 1 ? 'x' : `x^{${m}}`}$ for $x > 0$, and $y = ${y1}$ when $x = 1$.`, p: [
      { q: `Find $y$ in terms of $x$.`, m: 5, e: `x^${m + 1}/${D}+(${Cc})*x^(-${k})`, a: `y = \\dfrac{${xp(m + 1)}}{${D}} ${cT}`, ms: [`Integrating factor $${xp(k)}$ [B1]`, `$\\dfrac{d}{dx}(${xp(k)}y) = ${xp(m + k)}$ [M1]`, `$${xp(k)}y = \\dfrac{${xp(m + k + 1)}}{${D}} + c$ [A1]`, `Uses $y(1) = ${y1}$ [M1]`, `$y = \\dfrac{${xp(m + 1)}}{${D}} ${cT}$ [A1]`] },
      { q: `Find the value of $y$ when $x = 2$.`, m: 1, n: [y2], a: fr(y2), ms: [`$${fr(y2)}$ [B1] FT`] }] };
  } }]);

  /* ================= 9709 Paper 4: momentum and power ================= */
  X.add('fm1-momentum', [{ k: 'a', d: 2, c: 1, g: (r) => {
    const mA = rd(r.int(2, 12) / 10, 1), mB = rd(r.int(2, 12) / 10, 1), uA = r.int(2, 8), uB = -r.int(0, 6), vA = rd(r.int(-20, 10) / 10, 1), vB = (mA * uA + mB * uB - mA * vA) / mB;
    const K0 = 0.5 * mA * uA * uA + 0.5 * mB * uB * uB, K1 = 0.5 * mA * vA * vA + 0.5 * mB * vB * vB, V = (mA * uA + mB * uB) / (mA + mB);
    if (vB <= vA || K1 > K0 - 0.01) return null;
    return { q: `Two particles $A$ and $B$, of masses ${mA} kg and ${mB} kg, move in the same straight line on a smooth horizontal surface. $A$ moves with speed ${uA} m s$^{-1}$ towards $B$, ${uB ? `and $B$ moves towards $A$ with speed ${-uB} m s$^{-1}$` : 'and $B$ is at rest'}. ${vA === 0 ? 'After they collide, $A$ is at rest.' : vA > 0 ? `After they collide, $A$ moves with speed ${vA} m s$^{-1}$ in its original direction of motion.` : `After they collide, $A$ moves with speed ${-vA} m s$^{-1}$ in the opposite direction.`}`, p: [
      { q: `Find the velocity of $B$ after the collision, in the original direction of motion of $A$. ${s3}`, m: 2, n: [vB], sf: 3, a: `${p3(vB)} \\text{ m s}^{-1}`, ms: [`$${mA} \\times ${uA} ${uB ? `- ${mB} \\times ${-uB}` : ''} = ${mA} \\times ${sq(vA)} + ${mB}v$ [M1]`, `$${p3(vB)}$ [A1]`] },
      { q: `Find the loss of kinetic energy in the collision. ${s3}`, m: 2, n: [K0 - K1], sf: 3, a: `${p3(K0 - K1)} \\text{ J}`, ms: [`Kinetic energy before $${rd(K0, 4)}$ and after $${rd(K1, 4)}$ [M1]`, `$${p3(K0 - K1)}$ [A1]`] },
      { q: `If instead the particles coalesce in the collision, find their common speed. ${s3}`, m: 2, n: [Math.abs(V)], sf: 3, a: `${p3(Math.abs(V))} \\text{ m s}^{-1}`, ms: [`$(${mA} + ${mB})v = ${rd(mA * uA + mB * uB, 4)}$ [M1]`, `$${p3(Math.abs(V))}$ [A1]`] }] };
  } }]);

  X.add('fm1-work', [{ k: 'a', d: 2, c: 1, g: (r) => {
    const m = r.int(8, 20) * 100, Pk = r.int(15, 60), R = r.int(4, 12) * 100, v1 = r.int(8, 20), kk = r.pick([10, 20, 25]), Pw = Pk * 1000, vmax = Pw / R, a1 = (Pw / v1 - R) / m, vs = Pw / (R + (m * g) / kk);
    if (a1 <= 0.05) return null;
    return { q: `A car of mass ${m} kg has an engine with a constant power of ${Pk} kW. The resistance to motion is constant and equal to ${R} N.`, p: [
      { q: `Find the greatest speed of the car on a straight horizontal road. ${s3}`, m: 2, n: [vmax], sf: 3, a: `${p3(vmax)} \\text{ m s}^{-1}`, ms: [`$\\dfrac{${Pw}}{v} = ${R}$ [M1]`, `$${p3(vmax)}$ [A1]`] },
      { q: `Find the acceleration of the car on this road when its speed is ${v1} m s$^{-1}$. ${s3}`, m: 3, n: [a1], sf: 3, a: `${p3(a1)} \\text{ m s}^{-2}`, ms: [`Driving force $\\dfrac{${Pw}}{${v1}}$ [B1]`, `$\\dfrac{${Pw}}{${v1}} - ${R} = ${m}a$ [M1]`, `$${p3(a1)}$ [A1]`] },
      { q: `The car now moves up a straight hill inclined at an angle $\\theta$ to the horizontal, where $\\sin\\theta = \\tfrac{1}{${kk}}$. Find the greatest speed of the car up the hill. ${s3}`, m: 3, n: [vs], sf: 3, a: `${p3(vs)} \\text{ m s}^{-1}`, ms: [`Weight component $${m * g} \\times \\tfrac{1}{${kk}} = ${(m * g) / kk}$ N [B1]`, `$\\dfrac{${Pw}}{v} = ${R} + ${(m * g) / kk}$ [M1]`, `$${p3(vs)}$ [A1]`] }] };
  } }]);

  /* ================= 9709 Paper 5: discrete and geometric distributions ================= */
  X.add('fs1-drv', [{ k: 'a', d: 2, c: 1, g: (r) => {
    const pr = [r.int(1, 6), r.int(1, 6), r.int(1, 6), r.int(1, 6)]; if (pr.reduce((s, v) => s + v, 0) > 20 || pr.reduce((s, v) => s + v, 0) < 8) return null;
    const ps = pr.map((v) => v * 0.05), rest = rd(1 - ps.reduce((s, v) => s + v, 0), 2); if (rest <= 0.04) return null;
    const pp = [ps[0], ps[1], ps[2], rd(ps[3] + rest, 2)], E = pp.reduce((s, v, i) => s + v * (i + 1), 0), V = pp.reduce((s, v, i) => s + v * (i + 1) ** 2, 0) - E * E, S = rd(pp[0] + pp[1], 2);
    return { q: `The discrete random variable $X$ takes the values 1, 2, 3 and 4 only, with $P(X = 1) = p$, $P(X = 2) = q$, $P(X = 3) = ${rd(pp[2], 2)}$ and $P(X = 4) = ${rd(pp[3], 2)}$. It is given that $E(X) = ${rd(E, 4)}$.`, p: [
      { q: `Find the values of $p$ and $q$. Type $p$, then $q$.`, m: 3, n: [pp[0], pp[1]], ord: true, how: 'Type p, then q, separated by a comma.', a: `p = ${rd(pp[0], 2)}, \\ q = ${rd(pp[1], 2)}`, ms: [`$p + q = ${S}$ [B1]`, `$p + 2q + ${rd(3 * pp[2] + 4 * pp[3], 4)} = ${rd(E, 4)}$ [M1]`, `$p = ${rd(pp[0], 2)}$, $q = ${rd(pp[1], 2)}$ [A1]`] },
      { q: `Find $\\operatorname{Var}(X)$. ${s3}`, m: 2, n: [V], sf: 3, a: p3(V), ms: [`$\\sum x^2 p - (${rd(E, 4)})^2$ [M1]`, `$${p3(V)}$ [A1]`] }] };
  } }]);

  X.add('fs1-geom', [{ k: 'a', d: 2, c: 1, g: (r) => {
    const p = r.pick([0.1, 0.15, 0.2, 0.25, 0.3, 0.4]), k = r.int(3, 5), j = r.int(3, 6), tg = r.pick([0.8, 0.9, 0.95]), N = Math.floor(Math.log(1 - tg) / Math.log(1 - p)) + 1;
    return { q: `Each time Ama throws a ball at a target, the probability that she hits it is ${p}, independently of all other throws. $X$ is the number of throws up to and including her first hit.`, p: [
      { q: `Find $P(X = ${k})$. ${s3}`, m: 2, n: [(1 - p) ** (k - 1) * p], sf: 3, a: p3((1 - p) ** (k - 1) * p), ms: [`$${rd(1 - p, 2)}^{${k - 1}} \\times ${p}$ [M1]`, `$${p3((1 - p) ** (k - 1) * p)}$ [A1]`] },
      { q: `Find $P(X > ${j})$. ${s3}`, m: 2, n: [(1 - p) ** j], sf: 3, a: p3((1 - p) ** j), ms: [`$${rd(1 - p, 2)}^{${j}}$ [M1]`, `$${p3((1 - p) ** j)}$ [A1]`] },
      { q: `Find the least number of throws $n$ for which $P(X \\le n) > ${tg}$.`, m: 2, n: [N], a: String(N), ms: [`$1 - ${rd(1 - p, 2)}^n > ${tg}$ [M1]`, `$${N}$ [A1]`] }] };
  } }]);

  /* ================= 9709 Paper 6: Probability and Statistics 2 ================= */
  X.add('fs1-poisson', [{ k: 'a', d: 2, c: 1, g: (r) => {
    const l = rd(r.int(15, 60) / 10, 1), k = r.int(1, 5), P1 = po(l, k), lh = l / 2, P2 = 1 - po(lh, 0) - po(lh, 1), n = r.pick([200, 250, 400, 500]), pp = r.pick([0.004, 0.005, 0.008, 0.01]), mu = n * pp, P3 = po(mu, 0) + po(mu, 1);
    return { q: '', p: [
      { q: `Calls arrive at a help desk at random, at an average rate of ${l} per hour. Find the probability that exactly ${k} calls arrive in a given hour. ${s3}`, m: 2, n: [P1], sf: 3, a: p3(P1), ms: [`$e^{-${l}}\\dfrac{${l}^{${k}}}{${k}!}$ [M1]`, `$${p3(P1)}$ [A1]`] },
      { q: `Find the probability that at least 2 calls arrive in a given 30-minute period. ${s3}`, m: 3, n: [P2], sf: 3, a: p3(P2), ms: [`Uses $\\lambda = ${rd(lh, 2)}$ [B1]`, `$1 - e^{-${rd(lh, 2)}}(1 + ${rd(lh, 2)})$ [M1]`, `$${p3(P2)}$ [A1]`] },
      { q: `The probability that a light bulb is faulty is ${pp}. Use a suitable approximation to find the probability that a box of ${n} bulbs contains at most 1 faulty bulb. ${s3}`, m: 3, n: [P3], sf: 3, a: p3(P3), ms: [`Poisson approximation with $\\lambda = ${rd(mu, 2)}$ [B1]`, `$e^{-${rd(mu, 2)}}(1 + ${rd(mu, 2)})$ [M1]`, `$${p3(P3)}$ [A1]`] }] };
  } }]);

  X.add('fs2-combo', [{ k: 'a', d: 3, c: 1, g: (r) => {
    const m1 = r.int(140, 220), s1 = r.int(6, 20), m2 = r.int(300, 500), s2 = r.int(10, 30), n = r.pick([4, 5, 6]), Mu = n * m1 + m2, Sd = Math.sqrt(n * s1 * s1 + s2 * s2), c = Math.round(Mu + Sd * r.int(-12, 15) / 10), Pt = 1 - Phi((c - Mu) / Sd), d = r.int(5, 40), Pd = 1 - Phi(d / (s1 * Math.SQRT2));
    return { q: `The masses of apples are normally distributed with mean ${m1} g and standard deviation ${s1} g. The masses of empty boxes are normally distributed with mean ${m2} g and standard deviation ${s2} g. All masses are independent.`, p: [
      { q: `${n} apples are packed in a box. Find the probability that the total mass of the box and the apples is more than ${c} g.`, m: 4, n: [Pt], pm: 0.002, a: String(rd(Pt, 4)), ms: [`Mean $${Mu}$ [B1]`, `Variance $${n} \\times ${s1 * s1} + ${s2 * s2} = ${n * s1 * s1 + s2 * s2}$ [B1]`, `Standardises: $\\dfrac{${c} - ${Mu}}{\\sqrt{${n * s1 * s1 + s2 * s2}}}$ [M1]`, `$${rd(Pt, 4)}$ [A1]`] },
      { q: `Two apples are chosen at random. Find the probability that their masses differ by more than ${d} g.`, m: 4, n: [2 * Pd], pm: 0.002, a: String(rd(2 * Pd, 4)), ms: [`$X_1 - X_2 \\sim N(0, ${2 * s1 * s1})$ [B1]`, `$P(|X_1 - X_2| > ${d}) = 2P(X_1 - X_2 > ${d})$ [M1]`, `Standardises with $\\sqrt{${2 * s1 * s1}}$ [M1]`, `$${rd(2 * Pd, 4)}$ [A1]`] }] };
  } }]);

  X.add('fs2-cont', [{ k: 'a', d: 3, c: 1, g: (r) => {
    const a = r.int(2, 6), b = rd((a * r.int(2, 8)) / 10, 2), k = 12 / a ** 4, E = (3 * a) / 5, V = (a * a) / 25, Pb = (4 * b ** 3) / a ** 3 - (3 * b ** 4) / a ** 4;
    return { q: `The continuous random variable $X$ has probability density function $f(x) = kx^2(${a} - x)$ for $0 \\le x \\le ${a}$, and $f(x) = 0$ otherwise.`, p: [
      { q: `Find the value of $k$.`, m: 2, n: [k], tol: 1e-9, how: 'Type an exact fraction, for example 3/4.', a: `k = ${F(12, a ** 4)}`, ms: [`$k\\displaystyle\\int_0^{${a}} (${a}x^2 - x^3)\\,dx = 1$ [M1]`, `$k = ${F(12, a ** 4)}$ [A1]`] },
      { q: `Find $E(X)$ and $\\operatorname{Var}(X)$. Type $E(X)$, then $\\operatorname{Var}(X)$.`, m: 4, n: [E, V], ord: true, how: 'Type E(X), then Var(X), separated by a comma.', a: `${fr(E)}, \\ ${fr(V)}`, ms: [`$E(X) = k\\displaystyle\\int_0^{${a}} (${a}x^3 - x^4)\\,dx$ [M1]`, `$E(X) = ${fr(E)}$ [A1]`, `$E(X^2) - [E(X)]^2$ [M1]`, `$\\operatorname{Var}(X) = ${fr(V)}$ [A1]`] },
      { q: `Find $P(X < ${b})$. ${s3}`, m: 2, n: [Pb], sf: 3, a: p3(Pb), ms: [`$k\\left[\\dfrac{${a}x^3}{3} - \\dfrac{x^4}{4}\\right]_0^{${b}}$ [M1]`, `$${p3(Pb)}$ [A1]`] }] };
  } }]);

  X.add('fs2-est', [{ k: 'a', d: 2, c: 1, g: (r) => {
    const n = r.int(40, 90), xb0 = rd(r.int(200, 900) / 10, 1), s0 = rd(r.int(20, 120) / 10, 1), Sx = rd(n * xb0, 1), Sxx = rd((n - 1) * s0 * s0 + n * xb0 * xb0, 1), xb = Sx / n, s2 = (Sxx - (Sx * Sx) / n) / (n - 1), z = r.pick([1.645, 1.96, 2.576]), cl = { 1.645: 90, 1.96: 95, 2.576: 99 }[z], h = z * Math.sqrt(s2 / n);
    return { q: `The lengths, $x$ cm, of a random sample of ${n} leaves are summarised by $\\sum x = ${Sx}$ and $\\sum x^2 = ${Sxx}$.`, p: [
      { q: `Calculate unbiased estimates of the population mean and variance. Type the mean, then the variance. ${s3s}`, m: 3, n: [xb, s2], ord: true, sf: 3, how: 'Type the mean, then the variance, separated by a comma.', a: `${p3(xb)}, \\ ${p3(s2)}`, ms: [`Mean $${p3(xb)}$ [B1]`, `$\\dfrac{${n}}{${n - 1}}\\left(\\dfrac{${Sxx}}{${n}} - ${p3(xb)}^2\\right)$ [M1]`, `$${p3(s2)}$ [A1]`] },
      { q: `Calculate a ${cl}% confidence interval for the population mean. Type the lower limit, then the upper limit. ${s3s}`, m: 3, n: [xb - h, xb + h], ord: true, pm: 0.01 * Math.max(1, h), how: 'Type the lower limit, then the upper limit, separated by a comma.', a: `${p3(xb - h)} < \\mu < ${p3(xb + h)}`, ms: [`$z = ${z}$ [B1]`, `$${p3(xb)} \\pm ${z}\\sqrt{\\dfrac{${p3(s2)}}{${n}}}$ [M1]`, `$${p3(xb - h)}$ to $${p3(xb + h)}$ [A1]`] }] };
  } }]);

  X.add('fs1-clt', [{ k: 'a', d: 2, c: 1, g: (r) => {
    const mu = r.int(20, 80), sd = r.int(5, 25), n = r.int(35, 100), se = sd / Math.sqrt(n), c = rd(mu + se * r.int(3, 20) / 10, 1), Pv = 1 - Phi((c - mu) / se);
    return { q: `The time, in minutes, that a customer spends in a shop has mean ${mu} and standard deviation ${sd}. The distribution of the times is not known.`, p: [
      { q: `A random sample of ${n} customers is taken. Find the probability that the mean time spent by these customers is more than ${c} minutes.`, m: 4, n: [Pv], pm: 0.002, a: String(rd(Pv, 4)), ms: [`$\\bar X \\sim N\\left(${mu}, \\dfrac{${sd * sd}}{${n}}\\right)$ [B1]`, `Standardises: $\\dfrac{${c} - ${mu}}{${sd}/\\sqrt{${n}}}$ [M1]`, `Correct tail [M1]`, `$${rd(Pv, 4)}$ [A1]`] },
      { q: `Explain why the central limit theorem is needed in your answer.`, m: 1, a: `\\text{the population distribution is unknown}`, ms: [`The distribution of times is not known (not normal), so the sample mean is only approximately normal, as $n$ is large [B1]`] }] };
  } }]);

  X.add('fs1-hyp', [{ k: 'a', d: 3, c: 1, g: (r) => {
    const l0 = rd(r.int(10, 40) / 10, 1), w = r.pick([2, 3, 4]), L = l0 * w, up = r() < 0.5, x = up ? Math.round(L) + r.int(3, 7) : Math.max(0, Math.round(L) - r.int(2, 4)), al = r.pick([0.05, 0.1]);
    let pv = 0; for (let k = 0; k <= 60; k++) if (up ? k >= x : k <= x) pv += po(L, k);
    if (!up && Math.round(L) < 3) return null;
    const rej = pv < al;
    return { q: `In the past, accidents at a junction happened at random at an average rate of ${l0} per week. After a change to the road layout, there were ${x} accidents in ${w} weeks. A test is carried out at the ${al * 100}% significance level to decide whether the average rate has ${up ? 'increased' : 'decreased'}.`, p: [
      { q: `Find the probability of ${x} or ${up ? 'more' : 'fewer'} accidents in ${w} weeks, assuming the rate has not changed. Give your answer correct to 4 decimal places.`, m: 3, n: [pv], pm: 0.0006, a: rd(pv, 4).toFixed(4), ms: [`$H_0: \\lambda = ${rd(L, 2)}$, $H_1: \\lambda ${up ? '>' : '<'} ${rd(L, 2)}$ [B1]`, `$P(X ${up ? '\\ge' : '\\le'} ${x})$ for $X \\sim \\text{Po}(${rd(L, 2)})$ [M1]`, `$${rd(pv, 4).toFixed(4)}$ [A1]`] },
      { q: `State the conclusion of the test in context.`, m: 2, a: rej ? '\\text{reject } H_0' : '\\text{do not reject } H_0', ms: [`Compares $${rd(pv, 4).toFixed(4)}$ with $${al}$ [M1]`, `${rej ? `Reject $H_0$: there is evidence that the rate has ${up ? 'increased' : 'decreased'}` : `Do not reject $H_0$: there is not enough evidence that the rate has ${up ? 'increased' : 'decreased'}`} [A1]`] }] };
  } }]);

  X.add('fs2-hyp', [{ k: 'a', d: 3, c: 1, g: (r) => {
    const mu = r.int(100, 500), sd = r.int(5, 30), n = r.int(20, 60), up = r() < 0.5, al = r.pick([0.1, 0.05, 0.025, 0.01]), zc = Z[al], z0 = (up ? 1 : -1) * rd(r.int(5, 30) / 10, 2), xb = rd(mu + (z0 * sd) / Math.sqrt(n), 2), z = ((xb - mu) / sd) * Math.sqrt(n), rej = up ? z > zc : z < -zc;
    return { q: `The masses of bags of rice filled by a machine are normally distributed with standard deviation ${sd} g. The mean is supposed to be ${mu} g. A random sample of ${n} bags has mean mass ${xb} g. A test is carried out at the ${al * 100}% significance level to decide whether the mean mass is ${up ? 'more' : 'less'} than ${mu} g.`, p: [
      { q: `Calculate the value of the test statistic $z$. Give your answer correct to 2 decimal places.`, m: 2, n: [z], pm: 0.006, a: f2(z), ms: [`$\\dfrac{${xb} - ${mu}}{${sd}/\\sqrt{${n}}}$ [M1]`, `$${f2(z)}$ [A1]`] },
      { q: `State the critical value and the conclusion of the test. Type the critical value of $z$.`, m: 2, n: [up ? zc : -zc], pm: 0.002, a: `${up ? zc : -zc}; \\ ${rej ? '\\text{reject } H_0' : '\\text{do not reject } H_0'}`, ms: [`$${up ? '' : '-'}${zc}$ [B1]`, `${rej ? 'Reject $H_0$: there is evidence that the mean mass is ' + (up ? 'more' : 'less') + ' than ' + mu + ' g' : 'Do not reject $H_0$: there is not enough evidence that the mean has changed'} [B1]`] },
      { q: `State the probability of a Type I error in this test.`, m: 1, n: [al], a: String(al), ms: [`$${al}$ [B1]`] }] };
  } }]);

  /* ================= 9231 Paper 1: Further Pure Mathematics 1 ================= */
  X.add('fm-roots', [{ k: 'a', d: 2, c: 1, g: (r) => {
    const b = r.int(-6, 6), c = r.int(-8, 8), d = r.nz(-9, 9);
    return { q: `The cubic equation $x^3 ${tm(b, 'x^2')} ${tm(c, 'x')} ${sg(d)} = 0$ has roots $\\alpha$, $\\beta$ and $\\gamma$.`, p: [
      { q: `Find the value of $\\alpha^2 + \\beta^2 + \\gamma^2$.`, m: 2, n: [b * b - 2 * c], a: String(b * b - 2 * c), ms: [`$(\\alpha + \\beta + \\gamma)^2 - 2(\\alpha\\beta + \\beta\\gamma + \\gamma\\alpha)$ [M1]`, `$${b * b - 2 * c}$ [A1]`] },
      { q: `Find the value of $\\dfrac{1}{\\alpha} + \\dfrac{1}{\\beta} + \\dfrac{1}{\\gamma}$.`, m: 2, n: [-c / d], a: fr(-c / d), ms: [`$\\dfrac{\\alpha\\beta + \\beta\\gamma + \\gamma\\alpha}{\\alpha\\beta\\gamma}$ [M1]`, `$${fr(-c / d)}$ [A1]`] },
      { q: `Find the cubic equation whose roots are $2\\alpha$, $2\\beta$ and $2\\gamma$, in the form $x^3 + px^2 + qx + r = 0$. Type $p$, $q$ and $r$.`, m: 3, n: [2 * b, 4 * c, 8 * d], ord: true, how: 'Type p, q and r, separated by commas.', a: `x^3 ${tm(2 * b, 'x^2')} ${tm(4 * c, 'x')} ${sg(8 * d)} = 0`, ms: [`Substitutes $x = \\tfrac{y}{2}$ [M1]`, `Two coefficients correct [A1]`, `All correct [A1]`] }] };
  } }]);

  X.add('fm-series', [{ k: 'a', d: 3, c: 1, g: (r) => {
    const k = r.int(1, 5), j = r.int(0, 3), N = r.int(10, 30), S = (n) => (n * (n + 1) * (2 * n + 1)) / 6 + (k * n * (n + 1)) / 2, T = 1 / (j + 1) - 1 / (N + j + 1);
    return { q: '', p: [
      { q: `Find $\\displaystyle\\sum_{r=1}^{n} r(r + ${k})$ in terms of $n$, simplifying your answer.`, m: 3, e: `n*(n+1)*(2*n+1)/6+${k}*n*(n+1)/2`, vars: ['n'], a: (3 * k + 1) % 2 ? `\\tfrac16 n(n + 1)(2n + ${3 * k + 1})` : `\\tfrac13 n(n + 1)(n + ${(3 * k + 1) / 2})`, ms: [`$\\sum r^2 + ${k}\\sum r$ [M1]`, `$\\tfrac16 n(n + 1)(2n + 1) + \\tfrac{${k}}{2}n(n + 1)$ [A1]`, `$${(3 * k + 1) % 2 ? `\\tfrac16 n(n + 1)(2n + ${3 * k + 1})` : `\\tfrac13 n(n + 1)(n + ${(3 * k + 1) / 2})`}$ [A1]`] },
      { q: `Use the method of differences to find $\\displaystyle\\sum_{r=1}^{${N}} \\dfrac{1}{(r + ${j})(r + ${j + 1})}$.`, m: 3, n: [T], tol: 1e-9, how: 'Type an exact fraction.', a: F(N, (j + 1) * (N + j + 1)), ms: [`$\\dfrac{1}{r + ${j}} - \\dfrac{1}{r + ${j + 1}}$ [M1]`, `$\\dfrac{1}{${j + 1}} - \\dfrac{1}{${N + j + 1}}$ [A1]`, `$${F(N, (j + 1) * (N + j + 1))}$ [A1]`] },
      { q: `Deduce the sum to infinity of the series in the previous part.`, m: 1, n: [1 / (j + 1)], a: F(1, j + 1), ms: [`$${F(1, j + 1)}$ [B1]`] }] };
  } }]);

  X.add('fm-matrices', [{ k: 'a', d: 2, c: 1, g: (r) => {
    const a = r.int(-4, 5), b = r.int(-4, 4), c = r.int(-4, 4), d = r.int(-4, 5), D = a * d - b * c; if (!D || Math.abs(D) > 6) return null;
    const inv = [d / D, -b / D, -c / D, a / D], img = [r.int(-6, 6), r.int(-6, 6)], pt = [inv[0] * img[0] + inv[1] * img[1], inv[2] * img[0] + inv[3] * img[1]];
    return { q: `$\\mathbf M = ${mat(a, b, c, d)}$.`, p: [
      { q: `Find the determinant of $\\mathbf M$.`, m: 1, n: [D], a: String(D), ms: [`$${D}$ [B1]`] },
      { q: `Find $\\mathbf M^{-1}$. Type its entries by rows: top left, top right, bottom left, bottom right.`, m: 2, n: inv, ord: true, how: 'Type the four entries, separated by commas.', a: `\\dfrac{1}{${D}}${mat(d, -b, -c, a)}`, ms: [`$\\dfrac{1}{${D}}$ seen [B1]`, `$${mat(d, -b, -c, a)}$ [B1]`] },
      { q: `The transformation represented by $\\mathbf M$ maps the point $P$ onto the point $(${img})$. Find the coordinates of $P$.`, m: 2, n: pt, ord: true, how: 'Type the x- and y-coordinates, separated by a comma.', a: `\\left(${pt.map(fr).join(', ')}\\right)`, ms: [`$\\mathbf M^{-1}\\begin{pmatrix} ${img[0]} \\\\ ${img[1]} \\end{pmatrix}$ [M1]`, `$\\left(${pt.map(fr).join(', ')}\\right)$ [A1]`] }] };
  } }]);

  X.add('fm-lintrans', [{ k: 'a', d: 3, c: 1, g: (r) => {
    const m1 = r.int(-3, 2), m2 = m1 + r.pick([1, -1]), l1 = r.nz(-3, 4), l2 = r.nz(-3, 4); if (l1 === l2) return null;
    const dt = m2 - m1, a = (l1 * m2 - l2 * m1) / dt, b = (l2 - l1) / dt, c = (m1 * m2 * (l1 - l2)) / dt, d = (l2 * m2 - l1 * m1) / dt, ms = [m1, m2].sort((x, y) => x - y);
    return { q: `The matrix $\\mathbf M = ${mat(a, b, c, d)}$ represents a transformation $T$ of the plane.`, p: [
      { q: `Find the area of the image of a square of side 2 units under $T$.`, m: 2, n: [4 * Math.abs(a * d - b * c)], a: String(4 * Math.abs(a * d - b * c)), ms: [`$|\\det \\mathbf M| = ${Math.abs(a * d - b * c)}$ [B1]`, `$${4 * Math.abs(a * d - b * c)}$ [B1]`] },
      { q: `Find the gradients of the two invariant lines of $T$ that pass through the origin. Type the smaller gradient first.`, m: 4, n: ms, ord: true, how: 'Type both gradients, smaller first, separated by a comma.', a: `y = ${ms[0] === 0 ? '0' : `${cf1(ms[0])}x`}, \\ y = ${ms[1] === 0 ? '0' : `${cf1(ms[1])}x`}`, ms: [`$${mat(a, b, c, d)}\\begin{pmatrix} x \\\\ mx \\end{pmatrix} = \\lambda\\begin{pmatrix} x \\\\ mx \\end{pmatrix}$, or $${c} + ${sq(d)}m = m(${a} + ${sq(b)}m)$ [M1]`, `$${P([b, a - d, -c], 'm')} = 0$ [A1]`, `$m = ${ms[0]}$ [A1]`, `$m = ${ms[1]}$ [A1]`] }] };
  } }]);

  X.add('fm-polar', [{ k: 'a', d: 3, c: 1, g: (r) => {
    const b = r.int(1, 4), a = b + r.int(1, 4), A = Math.PI * (a * a + (b * b) / 2), A2 = 0.5 * ((a * a * Math.PI) / 2 + 2 * a * b + (b * b * Math.PI) / 4);
    return { q: `A curve has polar equation $r = ${a} + ${cf1(b)}\\cos\\theta$ for $0 \\le \\theta < 2\\pi$.`, p: [
      { q: `Find the exact area of the region enclosed by the curve.`, m: 4, n: [A], how: 'Type it in terms of pi, for example 33pi/2.', a: `${fr(a * a + (b * b) / 2)}\\pi`, ms: [`$\\tfrac12\\displaystyle\\int_0^{2\\pi} (${a} + ${cf1(b)}\\cos\\theta)^2\\,d\\theta$ [M1]`, `Uses $\\cos^2\\theta = \\tfrac12(1 + \\cos 2\\theta)$ [M1]`, `$\\tfrac12\\left[${a * a}\\theta + ${2 * a * b}\\sin\\theta + ${fr((b * b) / 2)}\\theta + ${fr((b * b) / 4)}\\sin 2\\theta\\right]$ [A1]`, `$${fr(a * a + (b * b) / 2)}\\pi$ [A1]`] },
      { q: `Find the area of the region bounded by the curve and the half-lines $\\theta = 0$ and $\\theta = \\tfrac{\\pi}{2}$. ${s3}`, m: 2, n: [A2], sf: 3, a: p3(A2), ms: [`Uses the limits $0$ and $\\tfrac{\\pi}{2}$ in their integral [M1]`, `$${p3(A2)}$ [A1]`] }] };
  } }]);

  X.add('fm-vectors', [{ k: 'a', d: 3, c: 1, g: (r) => {
    const nv = [r.int(-3, 3), r.int(-3, 3), r.nz(-3, 3)], Pt = [r.int(-4, 4), r.int(-4, 4), r.int(-4, 4)], D = nv[0] * Pt[0] + nv[1] * Pt[1] + nv[2] * Pt[2], b = [r.int(-3, 3), r.nz(-3, 3), r.int(-3, 3)], t0 = r.nz(-3, 3);
    const dot = nv[0] * b[0] + nv[1] * b[1] + nv[2] * b[2]; if (!dot || !D) return null;
    const A = Pt.map((v, i) => v - t0 * b[i]), N = Math.hypot(...nv), ang = deg(Math.asin(Math.abs(dot) / (N * Math.hypot(...b)))), dist = Math.abs(D) / N;
    return { q: `The plane $\\Pi$ has equation $${xyz(...nv)} = ${D}$. The line $l$ has equation $\\mathbf r = ${v3(...A)} + t(${v3(...b)})$.`, p: [
      { q: `Find the position vector of the point where $l$ meets $\\Pi$. Type its $\\mathbf i$, $\\mathbf j$ and $\\mathbf k$ components.`, m: 3, n: Pt, ord: true, how: 'Type the three components, separated by commas.', a: v3(...Pt), ms: [`Substitutes the line into the plane [M1]`, `$t = ${t0}$ [A1]`, `$${v3(...Pt)}$ [A1]`] },
      { q: `Find the acute angle between $l$ and $\\Pi$. Give your answer in degrees, correct to 1 decimal place.`, m: 3, n: [ang], dp: 1, a: `${f1(ang)}^\\circ`, ms: [`Uses the normal $${v3(...nv)}$ and the direction of $l$ [M1]`, `$\\sin\\phi = \\dfrac{${Math.abs(dot)}}{\\sqrt{${nv[0] ** 2 + nv[1] ** 2 + nv[2] ** 2}}\\sqrt{${b[0] ** 2 + b[1] ** 2 + b[2] ** 2}}}$ [M1]`, `$${f1(ang)}^\\circ$ [A1]`] },
      { q: `Find the perpendicular distance from the origin to $\\Pi$. ${s3}`, m: 2, n: [dist], sf: 3, a: p3(dist), ms: [`$\\dfrac{${Math.abs(D)}}{\\sqrt{${nv[0] ** 2 + nv[1] ** 2 + nv[2] ** 2}}}$ [M1]`, `$${p3(dist)}$ [A1]`] }] };
  } }]);

  X.add('fp1-ineq', [{ k: 'a', d: 3, c: 1, g: (r) => {
    const c = r.int(-4, 4), s = r.int(1, 4), a = r.int(-5, 5), b = s * s - c * c + a * c, lo = a - 2 * c - 2 * s, hi = a - 2 * c + 2 * s;
    return { q: `The curve $C$ has equation $y = \\dfrac{${P([1, a, b])}}{${c ? `x ${sg(c)}` : 'x'}}$.`, p: [
      { q: `Find the equations of the asymptotes of $C$. The vertical asymptote is $x = p$ and the oblique asymptote is $y = x + q$: type $p$, then $q$.`, m: 3, n: [-c, a - c], ord: true, how: 'Type p, then q, separated by a comma.', a: `x = ${-c}, \\ y = x ${sg(a - c)}`, ms: [`$x = ${-c}$ [B1]`, `Divides: $y = x ${sg(a - c)} + \\dfrac{${s * s}}{${c ? `x ${sg(c)}` : 'x'}}$ [M1]`, `$y = x ${sg(a - c)}$ [A1]`] },
      { q: `Find the set of values of $k$ for which the line $y = k$ does not meet $C$. The answer has the form $p < k < q$: type $p$, then $q$.`, m: 4, n: [lo, hi], ord: true, how: 'Type p, then q, separated by a comma.', a: `${lo} < k < ${hi}`, ms: [`$x^2 + (${a} - k)x + ${b}${c ? ` - ${sq(c)}k` : ''} = 0$ [M1]`, `Discriminant $< 0$: $${P([1, -(2 * a - 4 * c), a * a - 4 * b], 'k')} < 0$ [A1]`, `Critical values $${lo}$ and $${hi}$ [A1]`, `$${lo} < k < ${hi}$ [A1]`] }] };
  } }]);

  X.add('fm-volumes', [{ k: 'a', d: 2, c: 1, g: (r) => {
    const k = r.int(1, 4), Vx = (2 * k ** 5) / 15, Vy = k ** 4 / 6;
    return { q: `The region $R$ is bounded by the curve $y = x^2$ and the line $y = ${cf1(k)}x$.`, p: [
      { q: `Find the exact volume of the solid formed when $R$ is rotated through $2\\pi$ radians about the $x$-axis.`, m: 4, n: [Math.PI * Vx], how: 'Type it in terms of pi.', a: `${fr(Vx)}\\pi`, ms: [`Limits $0$ and $${k}$ [B1]`, `$\\pi\\displaystyle\\int_0^{${k}} (${k * k}x^2 - x^4)\\,dx$ [M1]`, `$\\pi\\left[\\dfrac{${k * k}x^3}{3} - \\dfrac{x^5}{5}\\right]_0^{${k}}$ [A1]`, `$${fr(Vx)}\\pi$ [A1]`] },
      { q: `Find the exact volume of the solid formed when $R$ is rotated through $2\\pi$ radians about the $y$-axis.`, m: 3, n: [Math.PI * Vy], how: 'Type it in terms of pi.', a: `${fr(Vy)}\\pi`, ms: [`$\\pi\\displaystyle\\int_0^{${k * k}} \\left(y - \\dfrac{y^2}{${k * k}}\\right)dy$ [M1]`, `Correct integration [A1]`, `$${fr(Vy)}\\pi$ [A1]`] }] };
  } }]);

  /* ================= 9231 Paper 2: Further Pure Mathematics 2 ================= */
  X.add('fm-hyper', [{ k: 'a', d: 2, c: 1, g: (r) => {
    const u1 = r.pick([1, 4, 8, 0.5, 0.25]), u2 = 2 / u1, k = u1 + u2, xs = [Math.log(u1), Math.log(u2)].sort((x, y) => x - y), A = r.int(2, 6), th = (A * A - 1) / (A * A + 1);
    return { q: '', p: [
      { q: `Solve the equation $3\\cosh x - \\sinh x = ${fr(k)}$, giving your answers correct to 3 significant figures where necessary.`, m: 5, n: xs, sf: 3, how: 'Type both solutions, separated by a comma.', a: xs.map((x) => (Math.abs(x) < 1e-12 ? '0' : p3(x))).join(', \\ '), ms: [`Uses the exponential definitions [M1]`, `$e^x + 2e^{-x} = ${fr(k)}$ [A1]`, `$e^{2x} - ${fr(k)}e^x + 2 = 0$ [M1]`, `$e^x = ${fr(u1)}$ or $${fr(u2)}$ [A1]`, `$${xs.map((x) => (Math.abs(x) < 1e-12 ? '0' : p3(x))).join('$, $')}$ [A1]`] },
      { q: `Find the exact value of $\\tanh(\\ln ${A})$.`, m: 2, n: [th], tol: 1e-9, how: 'Type an exact fraction.', a: F(A * A - 1, A * A + 1), ms: [`$\\dfrac{${A} - \\frac{1}{${A}}}{${A} + \\frac{1}{${A}}}$ [M1]`, `$${F(A * A - 1, A * A + 1)}$ [A1]`] }] };
  } }]);

  X.add('fp2-matrix', [{ k: 'a', d: 3, c: 1, g: (r) => {
    const m1 = r.int(-3, 2), m2 = m1 + r.pick([1, -1]), l1 = r.nz(-4, 5), l2 = r.nz(-4, 5); if (l1 === l2) return null;
    const dt = m2 - m1, a = (l1 * m2 - l2 * m1) / dt, b = (l2 - l1) / dt, c = (m1 * m2 * (l1 - l2)) / dt, d = (l2 * m2 - l1 * m1) / dt, ls = [l1, l2].sort((x, y) => x - y), mm = ls[0] === l1 ? m1 : m2, n = r.int(3, 6);
    return { q: `$\\mathbf A = ${mat(a, b, c, d)}$.`, p: [
      { q: `Find the eigenvalues of $\\mathbf A$. Type the smaller first.`, m: 3, n: ls, ord: true, how: 'Type both eigenvalues, smaller first, separated by a comma.', a: `${ls[0]}, \\ ${ls[1]}`, ms: [`Characteristic equation $${P([1, -(a + d), a * d - b * c], '\\lambda')} = 0$ [M1]`, `$\\lambda = ${ls[0]}$ [A1]`, `$\\lambda = ${ls[1]}$ [A1]`] },
      { q: `Find an eigenvector for the smaller eigenvalue, in the form $\\begin{pmatrix} 1 \\\\ m \\end{pmatrix}$. Type $m$.`, m: 2, n: [mm], a: `\\begin{pmatrix} 1 \\\\ ${mm} \\end{pmatrix}`, ms: [`$(\\mathbf A - ${sq(ls[0])}\\mathbf I)\\mathbf x = \\mathbf 0$ [M1]`, `$\\begin{pmatrix} 1 \\\\ ${mm} \\end{pmatrix}$ [A1]`] },
      { q: `Find $\\det(\\mathbf A^{${n}})$.`, m: 1, n: [(l1 * l2) ** n], a: String((l1 * l2) ** n), ms: [`$(${l1 * l2})^{${n}} = ${(l1 * l2) ** n}$ [B1]`] }] };
  } }]);

  X.add('fm-maclaurin', [{ k: 'a', d: 2, c: 1, g: (r) => {
    const a = r.nz(-3, 3), b = r.nz(-3, 3), cs = [1, a + b, (a * a) / 2 + a * b, a ** 3 / 6 + (a * a * b) / 2];
    return { q: `Let $f(x) = e^{${cf1(a)}x}(1 ${b < 0 ? '-' : '+'} ${cf1(Math.abs(b))}x)$.`, p: [
      { q: `Find the Maclaurin series for $f(x)$ up to and including the term in $x^3$. Type the coefficients of $1$, $x$, $x^2$ and $x^3$.`, m: 5, n: cs, ord: true, how: 'Type the four coefficients in order, separated by commas.', a: asc(cs), ms: [`Uses $e^{${cf1(a)}x} = 1 + ${a}x + \\tfrac{${a * a}}{2}x^2 + \\tfrac{${a ** 3}}{6}x^3$, or differentiates three times [M1]`, `$${fr(cs[1])}x$ [A1]`, `$${fr(cs[2])}x^2$ [A1]`, `Multiplies out correctly [M1]`, `$${fr(cs[3])}x^3$ [A1]`] }] };
  } }]);

  X.add('fp1-taylor', [{ k: 'a', d: 2, c: 1, g: (r) => {
    const c = r.int(2, 6), h = rd(r.int(1, 5) / 10, 1), cs = [c, 1 / (2 * c), -1 / (8 * c ** 3)], est = c + cs[1] * h + cs[2] * h * h;
    return { q: `Let $f(x) = \\sqrt{x}$.`, p: [
      { q: `Find the Taylor series for $f(x)$ about $x = ${c * c}$, up to and including the term in $(x - ${c * c})^2$. Type the three coefficients.`, m: 4, n: cs, ord: true, how: 'Type the three coefficients in order, separated by commas.', a: `${c} + \\tfrac{1}{${2 * c}}(x - ${c * c}) - \\tfrac{1}{${8 * c ** 3}}(x - ${c * c})^2`, ms: [`$f'(x) = \\tfrac12 x^{-\\frac12}$ and $f''(x) = -\\tfrac14 x^{-\\frac32}$ [M1]`, `$f(${c * c}) = ${c}$ [B1]`, `$\\tfrac{1}{${2 * c}}$ [A1]`, `$-\\tfrac{1}{${8 * c ** 3}}$ [A1]`] },
      { q: `Use your series to estimate $\\sqrt{${rd(c * c + h, 1)}}$, giving your answer to 5 decimal places.`, m: 2, n: [est], pm: 0.00002, a: est.toFixed(5), ms: [`Substitutes $x - ${c * c} = ${h}$ [M1]`, `$${est.toFixed(5)}$ [A1]`] }] };
  } }]);

  const PYT = [[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17], [7, 24, 25], [24, 7, 25]];
  X.add('fm-calc', [{ k: 'a', d: 2, c: 1, g: (r) => {
    const [a, b, h] = r.pick(PYT), v = Math.log((b + h) / a), k = r.pick([2, 3, 4, 1.5]);
    return { q: '', p: [
      { q: `Find the exact value of $\\displaystyle\\int_0^{${b}} \\dfrac{1}{\\sqrt{x^2 + ${a * a}}}\\,dx$, giving your answer as a single logarithm, then give it correct to 3 significant figures. Type the 3 significant figure value.`, m: 3, n: [v], sf: 3, a: `\\ln ${fr((b + h) / a)} = ${p3(v)}`, ms: [`$\\sinh^{-1}\\dfrac{x}{${a}}$ or $\\ln\\left(x + \\sqrt{x^2 + ${a * a}}\\right)$ [B1]`, `Substitutes the limits [M1]`, `$\\ln ${fr((b + h) / a)}$ [A1]`] },
      { q: `Find the value of the improper integral $\\displaystyle\\int_1^{\\infty} x^{-${fr(k)}}\\,dx$.`, m: 2, n: [1 / (k - 1)], a: fr(1 / (k - 1)), ms: [`$\\left[\\dfrac{x^{${fr(1 - k)}}}{${fr(1 - k)}}\\right]_1^{\\infty}$, with the limit considered [M1]`, `$${fr(1 / (k - 1))}$ [A1]`] }] };
  } }]);

  X.add('fp2-integ', [{ k: 'a', d: 3, c: 1, g: (r) => {
    const n = r.int(2, 4); let A = -1, B = 1; for (let i = 1; i <= n; i++) { const A2 = -i * A, B2 = 1 - i * B; A = A2; B = B2; }
    const val = A + B * Math.E;
    return { q: `$I_n = \\displaystyle\\int_0^1 x^ne^x\\,dx$ for $n \\ge 0$.`, p: [
      { q: `Show that $I_n = e - nI_{n-1}$ for $n \\ge 1$.`, m: 3, a: `I_n = e - nI_{n-1}`, ms: [`Integrates by parts with $u = x^n$ [M1]`, `$\\left[x^ne^x\\right]_0^1 - n\\displaystyle\\int_0^1 x^{n-1}e^x\\,dx$ [A1]`, `$= e - nI_{n-1}$, fully shown [A1]`] },
      { q: `Find the exact value of $I_{${n}}$ in the form $a + be$. Type $a$, then $b$.`, m: 4, n: [A, B], ord: true, how: 'Type a, then b, separated by a comma.', a: `${A} ${B < 0 ? '-' : '+'} ${Math.abs(B) === 1 ? '' : Math.abs(B)}e`, ms: [`$I_0 = e - 1$ [B1]`, `Uses the reduction formula repeatedly [M1]`, `$a = ${A}$ [A1]`, `$b = ${B}$ [A1]`] },
      { q: `Hence find $I_{${n}}$ correct to 3 significant figures.`, m: 1, n: [val], sf: 3, a: p3(val), ms: [`$${p3(val)}$ [B1]`] }] };
  } }]);

  const ZB = [[2, Math.PI / 3, '1 + \\sqrt3\\,\\mathrm{i}', 3], [Math.SQRT2, Math.PI / 4, '1 + \\mathrm{i}', 4], [2, Math.PI / 6, '\\sqrt3 + \\mathrm{i}', 6], [Math.SQRT2, (3 * Math.PI) / 4, '-1 + \\mathrm{i}', 4], [2, (2 * Math.PI) / 3, '-1 + \\sqrt3\\,\\mathrm{i}', 3]];
  X.add('fm-complex2', [{ k: 'a', d: 3, c: 1, g: (r) => {
    const [R, th, zt, nr] = r.pick(ZB), n = r.int(3, 9), re = R ** n * Math.cos(n * th), im = R ** n * Math.sin(n * th);
    const fix = (v) => (Math.abs(v) < 1e-9 ? 0 : v);
    return { q: `$z = ${zt}$.`, p: [
      { q: `Express $z$ in the form $r(\\cos\\theta + \\mathrm{i}\\sin\\theta)$, with $-\\pi < \\theta \\le \\pi$. Type $r$, then $\\theta$ in radians.`, m: 2, n: [R, th], ord: true, how: 'Type r, then theta, separated by a comma. You may use sqrt and pi.', a: `${ex(R)}\\left(\\cos ${piF(th)} + \\mathrm{i}\\sin ${piF(th)}\\right)`, ms: [`$r = ${ex(R)}$ [B1]`, `$\\theta = ${piF(th)}$ [B1]`] },
      { q: `Use de Moivre's theorem to find $z^{${n}}$ in the form $a + b\\mathrm{i}$. Type $a$, then $b$.`, m: 3, n: [fix(re), fix(im)], ord: true, how: 'Type a, then b, separated by a comma. You may use sqrt.', a: `${ex(fix(re))} ${fix(im) < 0 ? '-' : '+'} ${ex(Math.abs(fix(im)))}\\mathrm{i}`, ms: [`$${ex(R)}^{${n}}\\left(\\cos ${n}\\theta + \\mathrm{i}\\sin ${n}\\theta\\right)$ [M1]`, `$a = ${ex(fix(re))}$ [A1]`, `$b = ${ex(fix(im))}$ [A1]`] },
      { q: `Find the smallest positive integer $n$ for which $z^n$ is real.`, m: 1, n: [nr], a: String(nr), ms: [`$${nr}$ [B1]`] }] };
  } }]);

  const WS = [[8, Math.PI / 2, '8\\mathrm{i}'], [8, Math.PI, '-8'], [16, 0, '16'], [16, -Math.PI / 2, '-16\\mathrm{i}'], [27, Math.PI / 2, '27\\mathrm{i}'], [2, Math.PI / 3, '1 + \\sqrt3\\,\\mathrm{i}']];
  X.add('fp2-complex', [{ k: 'a', d: 3, c: 1, g: (r) => {
    const [Rw, ph, wt] = r.pick(WS), n = r.pick([3, 4]), mod = Rw ** (1 / n), args = [];
    for (let k = 0; k < n; k++) { let t = (ph + 2 * Math.PI * k) / n; while (t > Math.PI + 1e-12) t -= 2 * Math.PI; while (t <= -Math.PI + 1e-12) t += 2 * Math.PI; args.push(t); }
    args.sort((x, y) => x - y);
    return { q: `Solve the equation $z^{${n}} = ${wt}$, giving your answers in the form $re^{\\mathrm{i}\\theta}$ with $r > 0$ and $-\\pi < \\theta \\le \\pi$.`, p: [
      { q: `Find $r$. ${s3}`, m: 1, n: [mod], sf: 3, a: p3(mod), ms: [`$r = ${Rw}^{\\frac{1}{${n}}} = ${p3(mod)}$ [B1]`] },
      { q: `Find the ${n} values of $\\theta$, in radians. ${s3s}`, m: 4, n: args, sf: 3, how: 'Type all the values, separated by commas. You may use pi.', a: args.map((t) => p3(t)).join(', \\ '), ms: [`$${wt} = ${Rw}e^{\\mathrm{i}(${p3(ph)} + 2k\\pi)}$ [M1]`, `Divides the argument by ${n} [M1]`, `Two correct values [A1]`, `All ${n} correct, in the range [A1]`] }] };
  } }]);

  X.add('fm-volumes2', [{ k: 'a', d: 2, c: 1, g: (r) => {
    const s = r.int(2, 4), b = s * s - 1, L1 = ((s ** 3 - 1) * 2) / 3, a = r.int(2, 5), L2 = (a - 1 / a) / 2;
    return { q: '', p: [
      { q: `Find the length of the arc of the curve $y = \\tfrac23 x^{\\frac32}$ from $x = 0$ to $x = ${b}$.`, m: 4, n: [L1], tol: 1e-9, how: 'Type an exact fraction.', a: fr(L1), ms: [`$\\dfrac{dy}{dx} = x^{\\frac12}$ [B1]`, `$\\displaystyle\\int_0^{${b}} \\sqrt{1 + x}\\,dx$ [M1]`, `$\\left[\\tfrac23(1 + x)^{\\frac32}\\right]_0^{${b}}$ [A1]`, `$${fr(L1)}$ [A1]`] },
      { q: `Find the exact length of the arc of the curve $y = \\cosh x$ from $x = 0$ to $x = \\ln ${a}$.`, m: 3, n: [L2], tol: 1e-9, how: 'Type an exact fraction.', a: fr(L2), ms: [`$\\displaystyle\\int_0^{\\ln ${a}} \\sqrt{1 + \\sinh^2 x}\\,dx = \\int \\cosh x\\,dx$ [M1]`, `$\\sinh(\\ln ${a})$ [A1]`, `$${fr(L2)}$ [A1]`] }] };
  } }]);

  /* ================= 9231 Paper 3: Further Mechanics (g = 10) ================= */
  X.add('fm2-circular', [{ k: 'a', d: 2, c: 1, g: (r) => {
    const m = rd(r.int(2, 20) / 10, 1), L = rd(r.int(4, 20) / 10, 1), [cs, sn] = r.pick([[0.6, 0.8], [0.8, 0.6]]), T = (m * g) / cs, w = Math.sqrt(g / (L * cs)), v = w * L * sn;
    return { q: `A particle of mass ${m} kg is attached to one end of a light inextensible string of length ${L} m. The other end is fixed at a point $O$. The particle moves in a horizontal circle with the string taut and making an angle $\\theta$ with the downward vertical, where $\\cos\\theta = ${cs}$.`, p: [
      { q: `Find the tension in the string.`, m: 2, n: [T], a: `${fr(T)} \\text{ N}`, ms: [`$T\\cos\\theta = ${m} \\times 10$ [M1]`, `$${fr(T)}$ [A1]`] },
      { q: `Find the angular speed of the particle. ${s3}`, m: 3, n: [w], sf: 3, a: `${p3(w)} \\text{ rad s}^{-1}`, ms: [`Radius $${L} \\times ${sn} = ${rd(L * sn, 3)}$ m [B1]`, `$T\\sin\\theta = ${m}\\omega^2 \\times ${rd(L * sn, 3)}$ [M1]`, `$${p3(w)}$ [A1]`] },
      { q: `Find the speed of the particle. ${s3}`, m: 1, n: [v], sf: 3, a: `${p3(v)} \\text{ m s}^{-1}`, ms: [`$${p3(v)}$ [B1] FT`] }] };
  } }]);

  X.add('fm2-com1', [{ k: 'a', d: 3, c: 1, g: (r) => {
    const a = r.int(6, 14), b = r.int(5, 12), p = r.int(2, a - 3), q = r.int(2, b - 3), Ab = a * b, Ar = p * q, M = Ab - Ar, xb = (Ab * (a / 2) - Ar * (a - p / 2)) / M, yb = (Ab * (b / 2) - Ar * (b - q / 2)) / M, ang = deg(Math.atan(yb / xb));
    return { q: `A uniform lamina is made by removing a rectangle of width ${p} cm and height ${q} cm from one corner of a rectangle $OABC$, where $OA = ${a}$ cm lies along the $x$-axis and $OC = ${b}$ cm lies along the $y$-axis. The corner removed is the one at $B(${a}, ${b})$.`, p: [
      { q: `Find the coordinates of the centre of mass of the lamina. ${s3s}`, m: 4, n: [xb, yb], ord: true, sf: 3, how: 'Type the x- and y-coordinates, separated by a comma.', a: `(${p3(xb)}, ${p3(yb)})`, ms: [`Areas $${Ab}$, $${Ar}$ and $${M}$ [B1]`, `Moments about $OC$: $${Ab} \\times ${a / 2} - ${Ar} \\times ${a - p / 2} = ${M}\\bar x$ [M1]`, `$\\bar x = ${p3(xb)}$ [A1]`, `$\\bar y = ${p3(yb)}$ [A1]`] },
      { q: `The lamina is freely suspended from $O$ and hangs in equilibrium. Find the angle between $OA$ and the vertical. Give your answer in degrees, correct to 1 decimal place.`, m: 2, n: [ang], dp: 1, a: `${f1(ang)}^\\circ`, ms: [`$\\tan^{-1}\\dfrac{${p3(yb)}}{${p3(xb)}}$ [M1]`, `$${f1(ang)}^\\circ$ [A1]`] }] };
  } }]);

  X.add('fm2-com2', [{ k: 'a', d: 3, c: 1, g: (r) => {
    const R = r.int(3, 10), h = rd(R * r.int(3, 14) / 10, 1), xb = ((h * h) / 2 - (R * R) / 4) / (h + (2 * R) / 3), fromO = R + xb, hmax = R / Math.SQRT2;
    return { q: `A toy is made from a uniform solid hemisphere of radius ${R} cm and a uniform solid cylinder of radius ${R} cm and height ${h} cm, made of the same material. The plane face of the hemisphere is joined to one end of the cylinder. [The centre of mass of a uniform solid hemisphere of radius $r$ is $\\tfrac38 r$ from its plane face.]`, p: [
      { q: `Find the distance of the centre of mass of the toy from the lowest point $O$ of the hemisphere, when the toy stands with its curved surface on a horizontal table. ${s3}`, m: 4, n: [fromO], sf: 3, a: `${p3(fromO)} \\text{ cm}`, ms: [`Masses in the ratio $\\tfrac23\\pi(${R})^3 : \\pi(${R})^2(${h})$ [B1]`, `Moments about the common plane face [M1]`, `$\\bar x = ${p3(xb)}$ cm ${xb >= 0 ? 'above' : 'below'} the common face [A1]`, `$${p3(fromO)}$ [A1]`] },
      { q: `A toy of this shape returns to the upright position when tilted only if its centre of mass is below the common plane face. Find the greatest height of the cylinder for which this happens, for a hemisphere of radius ${R} cm. ${s3}`, m: 2, n: [hmax], sf: 3, a: `${p3(hmax)} \\text{ cm}`, ms: [`$\\tfrac12 h^2 < \\tfrac14(${R})^2$ [M1]`, `$${p3(hmax)}$ [A1]`] }] };
  } }]);

  X.add('fm1-elastic', [{ k: 'a', d: 2, c: 1, g: (r) => {
    const m = rd(r.int(2, 10) / 10, 1), l = rd(r.int(5, 20) / 10, 1), lam = r.int(10, 40), e = (m * g * l) / lam, d = rd(Math.max(0.1, Math.min(e, r.int(1, 6) / 10)), 2), v = d * Math.sqrt(lam / (m * l));
    return { q: `A particle of mass ${m} kg is attached to one end of a light elastic string of natural length ${l} m and modulus of elasticity ${lam} N. The other end of the string is attached to a fixed point $O$, and the particle hangs in equilibrium vertically below $O$.`, p: [
      { q: `Find the extension of the string in the equilibrium position. ${s3}`, m: 2, n: [e], sf: 3, a: `${p3(e)} \\text{ m}`, ms: [`$\\dfrac{${lam}e}{${l}} = ${m} \\times 10$ [M1]`, `$${p3(e)}$ [A1]`] },
      { q: `The particle is pulled down a further ${d} m and released from rest. Find its speed as it passes through the equilibrium position. ${s3}`, m: 4, n: [v], sf: 3, a: `${p3(v)} \\text{ m s}^{-1}`, ms: [`Elastic energy $\\dfrac{${lam}x^2}{2 \\times ${l}}$ at both positions [M1]`, `Energy equation including the gain in potential energy $${m} \\times 10 \\times ${d}$ [M1]`, `Correct equation [A1]`, `$${p3(v)}$ [A1]`] }] };
  } }]);

  X.add('fm2-dyn', [{ k: 'a', d: 3, c: 1, g: (r) => {
    const m = r.int(2, 10), k = rd(r.int(1, 8) / 10, 1), u = r.int(5, 30), d = r.int(2, 20), vd = u * Math.exp((-k * d) / m), xh = (m / k) * Math.log(2), th = m / (k * u);
    return { q: `A particle of mass ${m} kg moves in a straight line on a smooth horizontal surface. The only horizontal force on it is a resistance of magnitude $${k}v^2$ N, where $v$ m s$^{-1}$ is its speed. Its initial speed is ${u} m s$^{-1}$.`, p: [
      { q: `Find the speed of the particle when it has travelled ${d} m. ${s3}`, m: 4, n: [vd], sf: 3, a: `${p3(vd)} \\text{ m s}^{-1}`, ms: [`$${m}v\\dfrac{dv}{dx} = -${k}v^2$ [M1]`, `Separates and integrates: $\\ln v = -${fr(k / m)}x + c$ [A1]`, `Uses $v = ${u}$ when $x = 0$ [M1]`, `$${p3(vd)}$ [A1]`] },
      { q: `Find the distance travelled when the speed has halved. ${s3}`, m: 1, n: [xh], sf: 3, a: `${p3(xh)} \\text{ m}`, ms: [`$${p3(xh)}$ [B1]`] },
      { q: `Find the time taken for the speed to halve. ${s3}`, m: 3, n: [th], sf: 3, a: `${p3(th)} \\text{ s}`, ms: [`$${m}\\dfrac{dv}{dt} = -${k}v^2$ [M1]`, `$\\dfrac{1}{v} = \\dfrac{1}{${u}} + ${fr(k / m)}t$ [A1]`, `$${p3(th)}$ [A1]`] }] };
  } }]);

  X.add('fm1-coll1', [{ k: 'a', d: 2, c: 1, g: (r) => {
    const m1 = r.int(1, 6), m2 = r.int(1, 6), u1 = r.int(3, 10), u2 = r.int(-5, 2), e = r.pick([0.2, 0.25, 0.4, 0.5, 0.6, 0.75, 0.8]), M = m1 * u1 + m2 * u2, v1 = (M - m2 * e * (u1 - u2)) / (m1 + m2), v2 = (M + m1 * e * (u1 - u2)) / (m1 + m2);
    if (u1 <= u2) return null;
    const lost = 0.5 * m1 * u1 * u1 + 0.5 * m2 * u2 * u2 - 0.5 * m1 * v1 * v1 - 0.5 * m2 * v2 * v2;
    return { q: `Two smooth spheres $A$ and $B$, of equal radius and masses ${m1} kg and ${m2} kg, move along the same straight line on a smooth horizontal surface. $A$ has velocity ${u1} m s$^{-1}$ ${u2 ? `and $B$ has velocity ${u2} m s$^{-1}$, both measured in the same direction` : 'and $B$ is at rest'}, and they collide directly. The coefficient of restitution between them is ${e}.`, p: [
      { q: `Find the velocities of $A$ and $B$ after the collision. Type the velocity of $A$, then of $B$. ${s3s}`, m: 4, n: [v1, v2], ord: true, sf: 3, how: 'Type the velocity of A, then of B, separated by a comma.', a: `${p3(v1)}, \\ ${p3(v2)}`, ms: [`Momentum: $${m1}v_A + ${m2}v_B = ${M}$ [M1]`, `Restitution: $v_B - v_A = ${e}(${u1} - ${sq(u2)})$ [M1]`, `$v_A = ${p3(v1)}$ [A1]`, `$v_B = ${p3(v2)}$ [A1]`] },
      { q: `Find the loss of kinetic energy in the collision. ${s3}`, m: 2, n: [lost], sf: 3, a: `${p3(lost)} \\text{ J}`, ms: [`Kinetic energy before minus after [M1]`, `$${p3(lost)}$ [A1]`] }] };
  } }]);

  X.add('fm1-coll2', [{ k: 'a', d: 3, c: 1, g: (r) => {
    const u = r.int(4, 15), al = r.int(20, 70), e = r.pick([0.3, 0.4, 0.5, 0.6, 0.75]), cs = Math.cos(rad(al)), sn = Math.sin(rad(al)), v = u * Math.sqrt(cs * cs + e * e * sn * sn), be = deg(Math.atan(e * Math.tan(rad(al)))), fr2 = 1 - (cs * cs + e * e * sn * sn);
    return { q: `A smooth sphere moving on a smooth horizontal floor with speed ${u} m s$^{-1}$ strikes a smooth vertical wall. Before the impact its direction of motion makes an angle of $${al}^\\circ$ with the wall. The coefficient of restitution between the sphere and the wall is ${e}.`, p: [
      { q: `Find the speed of the sphere after the impact. ${s3}`, m: 3, n: [v], sf: 3, a: `${p3(v)} \\text{ m s}^{-1}`, ms: [`Component along the wall $${u}\\cos ${al}^\\circ$ unchanged [B1]`, `Component perpendicular to the wall $${e} \\times ${u}\\sin ${al}^\\circ$ [B1]`, `$${p3(v)}$ [B1]`] },
      { q: `Find the angle between the direction of motion and the wall after the impact. Give your answer in degrees, correct to 1 decimal place.`, m: 2, n: [be], dp: 1, a: `${f1(be)}^\\circ`, ms: [`$\\tan^{-1}(${e}\\tan ${al}^\\circ)$ [M1]`, `$${f1(be)}^\\circ$ [A1]`] },
      { q: `Find the fraction of the kinetic energy of the sphere that is lost in the impact. ${s3}`, m: 2, n: [fr2], sf: 3, a: p3(fr2), ms: [`$1 - \\dfrac{v^2}{${u * u}}$ [M1]`, `$${p3(fr2)}$ [A1]`] }] };
  } }]);

  /* ================= 9231 Paper 4: Further Probability and Statistics ================= */
  const T975 = { 4: 2.776, 5: 2.571, 6: 2.447, 7: 2.365, 8: 2.306, 9: 2.262, 10: 2.228, 11: 2.201, 12: 2.179, 13: 2.16, 14: 2.145 };
  X.add('fs2-t', [{ k: 'a', d: 3, c: 1, g: (r) => {
    const n = r.int(5, 15), xb = rd(r.int(100, 900) / 10, 1), s = rd(r.int(10, 80) / 10, 1), t = T975[n - 1], h = (t * s) / Math.sqrt(n);
    return { q: `A random sample of ${n} measurements of the mass, in grams, of a type of mineral sample gives a sample mean of ${xb} and an unbiased estimate of the population variance of ${rd(s * s, 4)}. The masses are assumed to be normally distributed.`, p: [
      { q: `Find a 95% confidence interval for the population mean mass. Type the lower limit, then the upper limit. ${s3s}`, m: 4, n: [xb - h, xb + h], ord: true, pm: 0.006 * Math.max(1, xb / 100), how: 'Type the lower limit, then the upper limit, separated by a comma.', a: `${p3(xb - h)} < \\mu < ${p3(xb + h)}`, ms: [`Uses a $t$-distribution with ${n - 1} degrees of freedom [B1]`, `$t = ${t}$ [B1]`, `$${xb} \\pm ${t}\\sqrt{\\dfrac{${rd(s * s, 4)}}{${n}}}$ [M1]`, `$${p3(xb - h)}$ to $${p3(xb + h)}$ [A1]`] },
      { q: `State why a $t$-distribution is used rather than a normal distribution.`, m: 1, a: `\\text{small sample, variance unknown}`, ms: [`The sample is small and the population variance is estimated from the sample [B1]`] }] };
  } }]);

  const CHI = { 0.05: { 3: 7.815, 4: 9.488, 5: 11.07 }, 0.1: { 3: 6.251, 4: 7.779, 5: 9.236 } };
  X.add('fs1-chi', [{ k: 'a', d: 3, c: 1, g: (r) => {
    const k = r.pick([4, 5, 6]), E = r.int(15, 40), al = r.pick([0.05, 0.1]), dev = Array.from({ length: k - 1 }, () => r.int(-9, 9)); dev.push(-dev.reduce((s, v) => s + v, 0));
    const O = dev.map((d) => E + d); if (O.some((o) => o < 3)) return null;
    const N = E * k, chi = O.reduce((s, o) => s + (o - E) ** 2 / E, 0), cv = CHI[al][k - 1], rej = chi > cv, ctx = k === 6 ? `A die is thrown ${N} times. The numbers of times it shows 1, 2, 3, 4, 5 and 6 are` : k === 5 ? `${N} sweets are chosen at random from a large jar of sweets in five colours. The numbers of each colour are` : `${N} seeds are chosen at random from a large mixed bag of four types of seed. The numbers of each type are`, what = k === 6 ? 'the die is fair' : k === 5 ? 'the five colours are equally common' : 'the four types are equally common';
    return { q: `${ctx} $${O.join(', \\ ')}$. A $\\chi^2$ test at the ${al * 100}% significance level is carried out to decide whether ${what}.`, p: [
      { q: `Calculate the value of the $\\chi^2$ test statistic. Give your answer correct to 3 significant figures.`, m: 3, n: [chi], pm: 0.006 * Math.max(1, chi), a: p3(chi), ms: [`Expected frequencies all $${E}$ [B1]`, `$\\sum\\dfrac{(O - E)^2}{E}$ [M1]`, `$${p3(chi)}$ [A1]`] },
      { q: `State the number of degrees of freedom and the critical value. Type the number of degrees of freedom, then the critical value.`, m: 2, n: [k - 1, cv], ord: true, pm: 0.002, how: 'Type the degrees of freedom, then the critical value, separated by a comma.', a: `${k - 1}, \\ ${cv}`, ms: [`$\\nu = ${k - 1}$ [B1]`, `$${cv}$ [B1]`] },
      { q: `State the conclusion of the test.`, m: 1, a: rej ? '\\text{reject } H_0' : '\\text{do not reject } H_0', ms: [`${rej ? `$${p3(chi)} > ${cv}$: reject $H_0$; there is evidence that it is not true that ${what}` : `$${p3(chi)} < ${cv}$: do not reject $H_0$; there is no evidence against the claim that ${what}`} [B1]`] }] };
  } }]);

  X.add('fs1-pgf', [{ k: 'a', d: 2, c: 1, g: (r) => {
    const a = r.int(1, 4), n = r.int(2, 6), kk = 1 / (a + 1) ** n, E = n / (a + 1), V = (n * a) / (a + 1) ** 2, P1 = kk * n * a ** (n - 1);
    return { q: `The discrete random variable $X$ has probability generating function $G_X(t) = k(${a} + t)^{${n}}$.`, p: [
      { q: `Find the value of $k$.`, m: 1, n: [kk], tol: 1e-12, how: 'Type an exact fraction.', a: `k = ${F(1, (a + 1) ** n)}`, ms: [`$G_X(1) = 1$, so $k = ${F(1, (a + 1) ** n)}$ [B1]`] },
      { q: `Find $E(X)$ and $\\operatorname{Var}(X)$. Type $E(X)$, then $\\operatorname{Var}(X)$.`, m: 4, n: [E, V], ord: true, how: 'Type E(X), then Var(X), separated by a comma.', a: `${fr(E)}, \\ ${fr(V)}`, ms: [`$G'(1) = ${fr(E)}$ [M1, A1]`, `$\\operatorname{Var}(X) = G''(1) + G'(1) - [G'(1)]^2$ [M1]`, `$${fr(V)}$ [A1]`] },
      { q: `Find $P(X = 1)$.`, m: 1, n: [P1], tol: 1e-12, how: 'Type an exact fraction.', a: F(n * a ** (n - 1), (a + 1) ** n), ms: [`$${F(n * a ** (n - 1), (a + 1) ** n)}$ [B1]`] }] };
  } }]);
})();
