/* Elements: exam questions written fresh each time in the style of Cambridge IGCSE Additional Mathematics 0606
   papers. Each template builds its numbers so the answers come out as they would on a real paper, then writes the
   parts, marks and mark scheme. Original questions: nothing is copied from past papers. */
(function () {
  const X = EL.xq, { P, F, fr, sg, sq, tm, sqr, lin, C, fact, rd, sig, vec } = X.H;
  const pq = 'Type p, then q, separated by a comma.', two = 'Type both values, separated by a comma.', s3 = 'Give your answer to 3 significant figures.';
  const co = (cf) => (cf === 1 ? '' : cf === -1 ? '-' : fr(cf));
  /* y = mx + c, with no '+ 0' */
  const yl = (mT, c) => `y = ${mT}x${c ? ` ${c < 0 ? '-' : '+'} ${fr(Math.abs(c))}` : ''}`;

  X.add('am-func', [
    { k: 'a', d: 2, c: 0, g: (r) => {
      const a = r.pick([1, 2, 3]), b = r.nz(-5, 5), c = r.nz(-6, 6), s = r.int(1, 4), K = s * s + c;
      const x1 = (s - b) / a, x2 = (-s - b) / a;
      return { q: `The functions $f$ and $g$ are defined for $x \\in \\mathbb{R}$ by $f(x) = ${P([a, b])}$ and $g(x) = ${P([1, 0, c])}$.`, p: [
        { q: `Find $gf(x)$.`, m: 2, e: `(${a}x+(${b}))^2+(${c})`, a: `gf(x) = (${P([a, b])})^2 ${sg(c)}`, ms: [`$g(${P([a, b])})$ [M1]`, `$(${P([a, b])})^2 ${sg(c)}$ [A1]`] },
        { q: `Solve the equation $gf(x) = ${K}$.`, m: 3, n: [x1, x2], a: `x = ${fr(x1)}, \\ x = ${fr(x2)}`, ms: [`$(${P([a, b])})^2 = ${s * s}$ [M1]`, `$${P([a, b])} = \\pm ${s}$ [M1]`, `$x = ${fr(x1)}$, $x = ${fr(x2)}$ [A1]`] },
        { q: `Find $f^{-1}(x)$.`, m: 2, e: `(x-(${b}))/${a}`, a: `f^{-1}(x) = ${a === 1 ? P([1, -b]) : `\\dfrac{${P([1, -b])}}{${a}}`}`, ms: [`$x = ${P([a, b])}$ with $x$ and $y$ swapped, or $y ${sg(-b)}$ seen [M1]`, `$f^{-1}(x) = ${a === 1 ? P([1, -b]) : `\\dfrac{${P([1, -b])}}{${a}}`}$ [A1]`] }] };
    } },
    { k: 'b', d: 3, c: 1, g: (r) => {
      const k = r.int(1, 3), c = -r.int(1, 5), m = r.int(2, 12), x0 = Math.log(m - c) / k;
      return { q: `The function $f$ is defined by $f(x) = e^{${co(k)}x} ${sg(c)}$ for $x \\in \\mathbb{R}$.`, p: [
        { q: `The range of $f$ is $f(x) > p$. Write down $p$.`, m: 1, n: [c], a: `f(x) > ${c}`, ms: [`$f(x) > ${c}$ [B1]`] },
        { q: `Find $f^{-1}(x)$.`, m: 2, e: `ln(x+${-c})/${k}`, a: `f^{-1}(x) = ${k === 1 ? '' : `\\frac{1}{${k}}`}\\ln(x + ${-c})`, ms: [`$${co(k)}x = \\ln(y + ${-c})$ or equivalent, after swapping [M1]`, `$f^{-1}(x) = ${k === 1 ? '' : `\\frac{1}{${k}}`}\\ln(x + ${-c})$ [A1]`] },
        { q: `State the domain of $f^{-1}$. It is $x > q$: type $q$.`, m: 1, n: [c], a: `x > ${c}`, ms: [`$x > ${c}$ [B1]`] },
        { q: `Solve $f(x) = ${m}$. ${s3}`, m: 2, n: [x0], sf: 3, a: `x = ${sig(x0, 3)}`, ms: [`$e^{${co(k)}x} = ${m - c}$ [M1]`, `$x = ${k === 1 ? '' : `\\frac{1}{${k}}`}\\ln ${m - c} = ${sig(x0, 3)}$ [A1]`] }] };
    } }
  ]);

  X.add('am-quad', [
    { k: 'a', d: 2, c: 0, g: (r) => {
      const a = r.pick([2, 3]), p = r.nz(-4, 4), q = r.int(-9, 9), b = 2 * a * p, c = a * p * p + q;
      return { q: `$f(x) = ${P([a, b, c])}$.`, p: [
        { q: `Write $f(x)$ in the form $${a}(x + p)^2 + q$. Type $p$ then $q$.`, m: 3, n: [p, q], ord: true, how: pq, a: `${a}(x ${sg(p)})^2 ${sg(q)}`, ms: [`$${a}(${P([1, 2 * p, 0])}) ${sg(c)}$ [M1]`, `$p = ${p}$ [A1]`, `$q = ${q}$ [A1]`] },
        { q: `Write down the coordinates of the stationary point on the curve $y = f(x)$.`, m: 1, n: [-p, q], ord: true, how: 'Type the x- and y-coordinates, separated by a comma.', a: `(${-p}, ${q})`, ms: [`$(${-p}, ${q})$ [B1] FT their $p$ and $q$`] },
        { q: `Find the set of values of $k$ for which the equation $f(x) = k$ has two distinct real roots. The answer is $k > m$: type $m$.`, m: 1, n: [q], a: `k > ${q}`, ms: [`$k > ${q}$ [B1] FT their $q$`] }] };
    } },
    { k: 'b', d: 3, c: 0, g: (r) => {
      const u = r.pick([-5, -3, -1, 1, 3, 5]), n = r.int(-3, 4), lo = Math.min(u / 2, n), hi = Math.max(u / 2, n);
      if (lo === hi) return null;
      const A = 2, B = -(u + 2 * n), Cc = u * n, k = Math.floor(lo) + r.int(0, 1), ints = [];
      for (let x = Math.ceil(lo); x <= Math.floor(hi); x++) if (x > k) ints.push(x);
      if (!ints.length) return null;
      return { q: '', p: [
        { q: `Solve $${P([A, B, Cc])} \\le 0$. The answer is $p \\le x \\le q$: type $p$ then $q$.`, m: 3, n: [lo, hi], ord: true, how: pq, a: `${fr(lo)} \\le x \\le ${fr(hi)}`, ms: [`$(${P([2, -u])})(${lin('x', n)})$ or critical values $${fr(u / 2)}$ and $${n}$ [M1]`, `$${fr(lo)}$ and $${fr(hi)}$ [A1]`, `$${fr(lo)} \\le x \\le ${fr(hi)}$ [A1]`] },
        { q: `Hence find the integer values of $x$ for which $${P([A, B, Cc])} \\le 0$ and $x > ${k}$.`, m: 2, n: ints, a: ints.join(', '), ms: [`Uses their interval with $x > ${k}$ [M1]`, `$${ints.join(', ')}$ [A1]`] }] };
    } }
  ]);

  X.add('am-disc', [
    { k: 'a', d: 2, c: 0, g: (r) => {
      const b = r.int(-6, 6), m = b + 2 * r.nz(-3, 3), c = r.int(-4, 9), h = (m - b) / 2, k = c - h * h, x0 = h, y0 = m * x0 + k;
      return { q: `The line $y = ${m === 0 ? '' : tm(m, 'x', true) + ' + '}k$ is a tangent to the curve $y = ${P([1, b, c])}$.`, p: [
        { q: `Find the value of $k$.`, m: 3, n: [k], a: `k = ${k}`, ms: [`$x^2${tm(b - m, 'x')} + ${sq(c)} - k = 0$ [M1]`, `$(${b - m})^2 - 4(${c} - k) = 0$ [M1]`, `$k = ${k}$ [A1]`] },
        { q: `Find the coordinates of the point where the line touches the curve.`, m: 2, n: [x0, y0], ord: true, how: 'Type the x- and y-coordinates, separated by a comma.', a: `(${x0}, ${y0})`, ms: [`$x = ${x0}$ from the repeated root [M1]`, `$(${x0}, ${y0})$ [A1]`] }] };
    } },
    { k: 'b', d: 3, c: 0, g: (r) => {
      const b = r.int(-5, 5), s = r.int(1, 4), c1 = r.int(-5, 3), c2 = c1 + s * s, lo = b - 2 * s, hi = b + 2 * s;
      return { q: `A line has equation $y = kx ${sg(c1)}$ and a curve has equation $y = ${P([1, b, c2])}$, where $k$ is a constant.`, p: [
        { q: `Find the set of values of $k$ for which the line meets the curve at two distinct points. The answer is $k < p$ or $k > q$: type $p$ then $q$.`, m: 4, n: [lo, hi], ord: true, how: pq, a: `k < ${lo} \\text{ or } k > ${hi}`, ms: [`$x^2 + (${b} - k)x + ${s * s} = 0$ [M1]`, `$(${b} - k)^2 - ${4 * s * s} > 0$ [M1]`, `Critical values $${lo}$ and $${hi}$ [A1]`, `$k < ${lo}$, $k > ${hi}$ [A1]`] },
        { q: `Write down the values of $k$ for which the line is a tangent to the curve.`, m: 1, n: [lo, hi], a: `k = ${lo}, \\ k = ${hi}`, ms: [`$k = ${lo}$ and $k = ${hi}$ [B1]`] }] };
    } }
  ]);

  const cub = (rs, lead = 1) => { let cs = [lead]; rs.forEach(([a, b]) => { const n = Array(cs.length + 1).fill(0); cs.forEach((c, i) => { n[i] += c * a; n[i + 1] -= c * b; }); cs = n; }); return cs; };
  const at = (cs, x) => cs.reduce((s, c) => s * x + c, 0);
  X.add('am-poly', [
    { k: 'a', d: 2, c: 0, g: (r) => {
      const u = r.pick([-3, -1, 1, 3, 5]), r1 = r.nz(-3, 3), r2 = r.int(-4, 4);
      if (r1 === r2 || r1 === -1 || 2 * r1 === u || 2 * r2 === u) return null;
      const cs = cub([[2, u], [1, r1], [1, r2]], 1), R = at(cs, -1);
      return { q: `The polynomial $p(x) = 2x^3 + ax^2 + bx ${sg(cs[3])}$, where $a$ and $b$ are constants, has a factor $x ${sg(-r1)}$. When $p(x)$ is divided by $x + 1$ the remainder is $${R}$.`, p: [
        { q: `Find the values of $a$ and $b$. Type $a$ then $b$.`, m: 4, n: [cs[1], cs[2]], ord: true, how: 'Type a, then b, separated by a comma.', a: `a = ${cs[1]}, \\ b = ${cs[2]}`, ms: [`$p(${r1}) = 0$: $${2 * r1 ** 3} + ${r1 * r1}a ${r1 < 0 ? '-' : '+'} ${Math.abs(r1)}b ${sg(cs[3])} = 0$ [M1]`, `$p(-1) = ${R}$: $-2 + a - b ${sg(cs[3])} = ${R}$ [M1]`, `Solves simultaneously [M1]`, `$a = ${cs[1]}$, $b = ${cs[2]}$ [A1]`] },
        { q: `Solve $p(x) = 0$.`, m: 3, n: [r1, r2, u / 2], a: `x = ${r1}, \\ ${r2}, \\ ${fr(u / 2)}`, ms: [`Divides by $x ${sg(-r1)}$ to get $${P([2, -(u + 2 * r2), u * r2])}$ [M1]`, `$(${lin('x', r1)})(${lin('x', r2)})(${P([2, -u])})$ [A1]`, `$x = ${r1}, ${r2}, ${fr(u / 2)}$ [A1]`] }] };
    } },
    { k: 'b', d: 3, c: 0, g: (r) => {
      const rs = new Set(); while (rs.size < 3) rs.add(r.int(-4, 5));
      const [p1, p2, p3] = [...rs], cs = cub([[1, p1], [1, p2], [1, p3]]), R1 = at(cs, 1), R2 = at(cs, -2), h = at(cs, 0.5);
      return { q: `$p(x) = x^3 + ax^2 + bx ${sg(cs[3])}$. When $p(x)$ is divided by $x - 1$ the remainder is $${R1}$, and when it is divided by $x + 2$ the remainder is $${R2}$.`, p: [
        { q: `Find the values of $a$ and $b$. Type $a$ then $b$.`, m: 4, n: [cs[1], cs[2]], ord: true, how: 'Type a, then b, separated by a comma.', a: `a = ${cs[1]}, \\ b = ${cs[2]}`, ms: [`$1 + a + b ${sg(cs[3])} = ${R1}$ [M1]`, `$-8 + 4a - 2b ${sg(cs[3])} = ${R2}$ [M1]`, `Solves [M1]`, `$a = ${cs[1]}$, $b = ${cs[2]}$ [A1]`] },
        { q: `Find the remainder when $p(x)$ is divided by $2x - 1$.`, m: 2, n: [h], a: fr(h), ms: [`$p\\left(\\frac12\\right)$ [M1]`, `$${fr(h)}$ [A1]`] },
        { q: `Solve $p(x) = 0$.`, m: 2, n: [p1, p2, p3], a: `x = ${p1}, \\ ${p2}, \\ ${p3}`, ms: [`Finds one root by the factor theorem and factorises [M1]`, `$x = ${p1}, ${p2}, ${p3}$ [A1]`] }] };
    } }
  ]);

  X.add('am-modulus', [
    { k: 'a', d: 2, c: 0, g: (r) => {
      const b = r.int(-4, 4), a = b + 3 * r.nz(-3, 3), x1 = a + b, x2 = (a - b) / 3, lo = Math.min(x1, x2), hi = Math.max(x1, x2);
      if (x1 === x2) return null;
      return { q: '', p: [
        { q: `Solve $|${P([2, -a])}| = |${P([1, b])}|$.`, m: 3, n: [x1, x2], a: `x = ${fr(x1)}, \\ x = ${fr(x2)}`, ms: [`$${P([2, -a])} = ${P([1, b])}$ or $${P([2, -a])} = -(${P([1, b])})$, or squares both sides [M1]`, `$x = ${fr(x1)}$ [A1]`, `$x = ${fr(x2)}$ [A1]`] },
        { q: `Hence solve $|${P([2, -a])}| < |${P([1, b])}|$. The answer is $p < x < q$: type $p$ then $q$.`, m: 2, n: [lo, hi], ord: true, how: pq, a: `${fr(lo)} < x < ${fr(hi)}`, ms: [`Uses the critical values from part (a) [M1]`, `$${fr(lo)} < x < ${fr(hi)}$ [A1]`] }] };
    } },
    { k: 'b', d: 3, c: 0, g: (r) => {
      let s = r.int(2, 5), t = r.int(1, s - 1); if ((s + t) % 2) t = t > 1 ? t - 1 : t + 1; if (t <= 0 || t >= s) return null;
      const k = (s * s + t * t) / 2, m = (s * s - t * t) / 2, j = r.pick([k + r.int(1, 3), k, r.int(1, k - 1)]), cnt = j > k ? 2 : j === k ? 3 : 4;
      return { q: `The curve $y = |x^2 - ${k}|$ is drawn for all values of $x$.`, p: [
        { q: `Solve $|x^2 - ${k}| = ${m}$.`, m: 4, n: [s, -s, t, -t], a: `x = \\pm ${s}, \\ \\pm ${t}`, ms: [`$x^2 - ${k} = ${m}$ [M1]`, `$x = \\pm ${s}$ [A1]`, `$x^2 - ${k} = -${m}$ [M1]`, `$x = \\pm ${t}$ [A1]`] },
        { q: `State the number of solutions of $|x^2 - ${k}| = ${j}$.`, m: 1, n: [cnt], a: String(cnt), ms: [`$${cnt}$: the line $y = ${j}$ meets the graph ${cnt} times (the reflected part has maximum $${k}$ at $x = 0$) [B1]`] }] };
    } }
  ]);

  const LAT = [25, 50, 65, 85, 100].map((R2) => { const pts = []; for (let x = -10; x <= 10; x++) for (let y = -10; y <= 10; y++) if (x * x + y * y === R2) pts.push([x, y]); return [R2, pts]; });
  X.add('am-simul', [
    { k: 'a', d: 2, c: 0, g: (r) => {
      const p = r.nz(-5, 5), q = r.nz(-5, 5); if (p === q) return null;
      const c = -2 * (p + q), K = -2 * p * q, L = Math.abs(p - q);
      if (K === 0) return null;
      return { q: `The line $y = ${P([1, c])}$ meets the curve $x^2 + xy = ${K}$ at the points $A$ and $B$.`, p: [
        { q: `Find the $x$-coordinates of $A$ and $B$.`, m: 4, n: [p, q], a: `x = ${p}, \\ x = ${q}`, ms: [`$x^2 + x(${P([1, c])}) = ${K}$ [M1]`, `$${P([2, c, -K])} = 0$ [A1]`, `Solves their quadratic [M1]`, `$x = ${p}$, $x = ${q}$ [A1]`] },
        { q: `Find the length of $AB$, in the form $k\\sqrt{2}$.`, m: 2, n: [L * Math.SQRT2], a: `${L}\\sqrt{2}`, ms: [`$\\sqrt{(${p} - ${sq(q)})^2 + (${p + c} - ${sq(q + c)})^2}$ [M1]`, `$${L}\\sqrt{2}$ [A1]`] }] };
    } },
    { k: 'b', d: 3, c: 1, g: (r) => {
      for (let i = 0; i < 200; i++) {
        const [R2, pts] = r.pick(LAT), A = r.pick(pts), B = r.pick(pts);
        if (A[0] === B[0]) continue; const m = (B[1] - A[1]) / (B[0] - A[0]); if (!Number.isInteger(m) || !m || Math.abs(m) > 4) continue;
        const c = A[1] - m * A[0], M = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], len = Math.hypot(A[0] - B[0], A[1] - B[1]);
        return { q: `The line $y = ${P([m, c])}$ meets the circle $x^2 + y^2 = ${R2}$ at the points $A$ and $B$.`, p: [
          { q: `Find the $x$-coordinates of $A$ and $B$.`, m: 4, n: [A[0], B[0]], a: `x = ${A[0]}, \\ x = ${B[0]}`, ms: [`$x^2 + (${P([m, c])})^2 = ${R2}$ [M1]`, `$${P([1 + m * m, 2 * m * c, c * c - R2])} = 0$ [A1]`, `Solves [M1]`, `$x = ${A[0]}$, $x = ${B[0]}$ [A1]`] },
          { q: `Find the coordinates of the midpoint of $AB$.`, m: 2, n: M, ord: true, how: 'Type the x- and y-coordinates, separated by a comma.', a: `(${fr(M[0])}, ${fr(M[1])})`, ms: [`Finds both $y$-coordinates, $${A[1]}$ and $${B[1]}$ [M1]`, `$(${fr(M[0])}, ${fr(M[1])})$ [A1]`] },
          { q: `Find the length of $AB$. ${s3}`, m: 2, n: [len], sf: 3, a: String(sig(len, 3)), ms: [`$\\sqrt{${(A[0] - B[0]) ** 2} + ${(A[1] - B[1]) ** 2}}$ [M1]`, `$${sig(len, 3)}$ [A1]`] }] };
      }
      return null;
    } }
  ]);

  X.add('am-logs', [
    { k: 'a', d: 2, c: 0, g: (r) => {
      const k = r.int(1, 3), b = r.int(1, 4), x0 = b + r.int(1, 4), a = (2 ** k - 1) * x0 - 2 ** k * b;
      const u = r.int(1, 4), v = u + r.int(1, 3);
      if (x0 + a <= 0) return null;
      return { q: '', p: [
        { q: `Solve $\\log_2(x ${sg(a)}) - \\log_2(x - ${b}) = ${k}$.`, m: 4, n: [x0], a: `x = ${x0}`, ms: [`$\\log_2 \\dfrac{x ${sg(a)}}{x - ${b}} = ${k}$ [M1]`, `$\\dfrac{x ${sg(a)}}{x - ${b}} = ${2 ** k}$ [M1]`, `$x ${sg(a)} = ${2 ** k}x - ${2 ** k * b}$ [M1]`, `$x = ${x0}$ [A1]`] },
        { q: `Solve $2\\lg x = \\lg(${P([u + v, -u * v])})$.`, m: 3, n: [u, v], a: `x = ${u}, \\ x = ${v}`, ms: [`$x^2 = ${P([u + v, -u * v])}$ [M1]`, `$(x - ${u})(x - ${v}) = 0$ [M1]`, `$x = ${u}$, $x = ${v}$, both valid [A1]`] }] };
    } },
    { k: 'b', d: 3, c: 0, g: (r) => {
      const B = r.pick([2, 3, 5]), i = r.int(1, 2), j = r.int(0, 1), S = B ** (i + 1) + B ** (1 - j), T = B ** (i + 1 - j), t = r.int(3, 6), cc = t * t - t;
      return { q: '', p: [
        { q: `Use the substitution $u = ${B}^x$ to solve $${B}^{2x + 1} - ${S}(${B}^x) + ${T} = 0$.`, m: 5, n: [i, -j], a: `x = ${i}, \\ x = ${-j}`, ms: [`$${B}u^2 - ${S}u + ${T} = 0$ [B1]`, `Solves their quadratic in $u$ [M1]`, `$u = ${B ** i}$, $u = ${fr(B ** -j)}$ [A1]`, `Uses logarithms or powers to find $x$ [M1]`, `$x = ${i}$, $x = ${-j}$ [A1]`] },
        { q: `Solve $\\log_9 y = \\log_3(y - ${cc})$.`, m: 4, n: [t * t], a: `y = ${t * t}`, ms: [`$\\log_9 y = \\dfrac{\\log_3 y}{2}$ [B1]`, `$\\sqrt{y} = y - ${cc}$ [M1]`, `$(\\sqrt{y} - ${t})(\\sqrt{y} + ${t - 1}) = 0$ [M1]`, `$y = ${t * t}$ only [A1]`] }] };
    } }
  ]);

  X.add('am-expgraph', [
    { k: 'a', d: 2, c: 1, g: (r) => {
      const N0 = r.pick([200, 300, 500, 800]), k = r.pick([0.1, 0.2, 0.25, 0.4]), t1 = r.int(2, 6), N1 = N0 * Math.exp(k * t1), M = N0 * r.int(3, 8), tM = Math.log(M / N0) / k, t2 = r.int(2, 8), rate = k * N0 * Math.exp(k * t2);
      return { q: `The number of bacteria, $N$, after $t$ hours is given by $N = ${N0}e^{${k}t}$.`, p: [
        { q: `Find $N$ when $t = ${t1}$. Give your answer to the nearest whole number.`, m: 1, n: [Math.round(N1)], tol: 0.6, a: String(Math.round(N1)), ms: [`$${Math.round(N1)}$ [B1]`] },
        { q: `Find the time taken for $N$ to reach $${M}$. ${s3}`, m: 3, n: [tM], sf: 3, a: `${sig(tM, 3)} \\text{ hours}`, ms: [`$e^{${k}t} = ${M / N0}$ [M1]`, `$t = \\dfrac{\\ln ${M / N0}}{${k}}$ [M1]`, `$${sig(tM, 3)}$ [A1]`] },
        { q: `Find the rate at which $N$ is increasing when $t = ${t2}$. ${s3}`, m: 2, n: [rate], sf: 3, a: `${sig(rate, 3)} \\text{ per hour}`, ms: [`$\\frac{dN}{dt} = ${rd(k * N0, 2)}e^{${k}t}$ [M1]`, `$${sig(rate, 3)}$ [A1]`] }] };
    } },
    { k: 'b', d: 3, c: 1, g: (r) => {
      const A = r.int(2, 6), k = r.pick([1, 2, 0.5, 3]), c = -r.int(3, 12), x0 = Math.log(-c / A) / k, kt = k === 0.5 ? '\\frac{x}{2}' : `${co(k)}x`;
      if (-c === A) return null;
      return { q: `A curve has equation $y = ${A}e^{${kt}} ${sg(c)}$.`, p: [
        { q: `Find the $y$-coordinate of the point where the curve meets the $y$-axis.`, m: 1, n: [A + c], a: String(A + c), ms: [`$${A + c}$ [B1]`] },
        { q: `Find the exact $x$-coordinate of the point where the curve meets the $x$-axis, then give it to 3 significant figures. Type the 3 significant figure value.`, m: 3, n: [x0], sf: 3, a: `x = ${k === 1 ? '' : k === 0.5 ? '2' : `\\frac{1}{${k}}`}\\ln ${fr(-c / A)} = ${sig(x0, 3)}`, ms: [`$e^{${kt}} = ${fr(-c / A)}$ [M1]`, `$x = ${k === 1 ? '' : k === 0.5 ? '2' : `\\frac{1}{${k}}`}\\ln ${fr(-c / A)}$ [A1]`, `$${sig(x0, 3)}$ [A1]`] },
        { q: `Write down the equation of the asymptote. It is $y = c$: type $c$.`, m: 1, n: [c], a: `y = ${c}`, ms: [`$y = ${c}$ [B1]`] }] };
    } }
  ]);

  X.add('am-coord', [
    { k: 'a', d: 2, c: 0, g: (r) => {
      const [q, p] = r.pick([[1, 2], [2, 1], [1, 3], [3, 1], [2, 3], [3, 2], [1, -2], [2, -1], [1, -3], [3, -2]]), F0 = [r.int(-3, 3), r.int(-3, 3)], u = r.int(1, 3), v = r.int(1, 3), w = r.nz(-2, 2);
      const A = [F0[0] - u * q, F0[1] - u * p], B = [F0[0] + v * q, F0[1] + v * p], Cp = [F0[0] - w * p, F0[1] + w * q], m = p / q, mp = -q / p, c = Cp[1] - mp * Cp[0];
      return { q: `The points $A(${A})$, $B(${B})$ and $C(${Cp})$ are given.`, p: [
        { q: `Find the gradient of $AB$.`, m: 1, n: [m], a: F(p, q), ms: [`$${F(p, q)}$ [B1]`] },
        { q: `Find the equation of the line through $C$ that is perpendicular to $AB$, in the form $y = mx + c$.`, m: 3, e: `(${mp})*x+(${c})`, a: `${yl(F(-q, p), c)}`, ms: [`Gradient $${F(-q, p)}$ [M1]`, `$y - ${sq(Cp[1])} = ${F(-q, p)}(x - ${sq(Cp[0])})$ [M1]`, `$${yl(F(-q, p), c)}$ [A1]`] },
        { q: `This line meets $AB$ at $D$. Find the coordinates of $D$.`, m: 3, n: F0, ord: true, how: 'Type the x- and y-coordinates, separated by a comma.', a: `(${F0})`, ms: [`Equation of $AB$ [M1]`, `Solves the two equations together [M1]`, `$(${F0})$ [A1]`] }] };
    } },
    { k: 'b', d: 3, c: 0, g: (r) => {
      const A = [r.int(-6, 2), r.int(-6, 2)], B = [A[0] + 2 * r.int(1, 4), A[1] + 2 * r.nz(-3, 4)], M = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], p = B[1] - A[1], q = B[0] - A[0];
      const mp = -q / p, c = M[1] - mp * M[0], xi = -c / mp, yi = c, area = Math.abs(xi * yi) / 2;
      if (!c || !area) return null;
      return { q: `The points $A(${A})$ and $B(${B})$ are given.`, p: [
        { q: `Find the equation of the perpendicular bisector of $AB$, in the form $y = mx + c$.`, m: 3, e: `(${mp})*x+(${c})`, a: `${yl(F(-q, p), c)}`, ms: [`Midpoint $(${M})$ [B1]`, `Gradient $${F(-q, p)}$ [M1]`, `$${yl(F(-q, p), c)}$ [A1]`] },
        { q: `The perpendicular bisector meets the $x$-axis at $P$ and the $y$-axis at $Q$. Find the area of triangle $OPQ$, where $O$ is the origin.`, m: 3, n: [area], a: fr(area), ms: [`$P = (${fr(xi)}, 0)$ [B1]`, `$Q = (0, ${fr(yi)})$ [B1]`, `Area $= ${fr(area)}$ [B1]`] }] };
    } }
  ]);

  X.add('am-linearise', [
    { k: 'a', d: 2, c: 1, g: (r) => {
      const n = r.pick([2, 3, 1.5, -1, 0.5, 2.5]), c = r.pick([0.2, 0.4, 0.6, 0.8, 1.1]), X1 = r.int(1, 3) / 10, X2 = X1 + r.int(4, 6) / 10, Y1 = rd(n * X1 + c, 2), Y2 = rd(n * X2 + c, 2), A = 10 ** c, x5 = r.int(2, 9), y5 = A * x5 ** n;
      return { q: `Variables $x$ and $y$ are such that $y = Ax^n$, where $A$ and $n$ are constants. When $\\lg y$ is plotted against $\\lg x$, a straight line is obtained passing through the points $(${X1}, ${Y1})$ and $(${rd(X2, 1)}, ${Y2})$.`, p: [
        { q: `Find the value of $n$ and the value of $A$. Type $n$ then $A$, giving $A$ to 3 significant figures.`, m: 4, n: [n, A], ord: true, sf: 3, how: 'Type n, then A, separated by a comma.', a: `n = ${n}, \\ A = ${sig(A, 3)}`, ms: [`$\\lg y = n\\lg x + \\lg A$ [B1]`, `$n = \\dfrac{${Y2} - ${sq(Y1)}}{${rd(X2, 1)} - ${X1}} = ${n}$ [M1, A1]`, `$\\lg A = ${c}$, so $A = ${sig(A, 3)}$ [A1]`] },
        { q: `Find the value of $y$ when $x = ${x5}$. ${s3}`, m: 2, n: [y5], sf: 3, a: String(sig(y5, 3)), ms: [`$y = ${sig(A, 3)} \\times ${x5}^{${n}}$ [M1]`, `$${sig(y5, 3)}$ [A1]`] }] };
    } },
    { k: 'b', d: 3, c: 1, g: (r) => {
      const k = r.pick([0.3, 0.5, -0.4, 0.8, -0.2]), A = r.pick([2, 3, 4, 5, 8]), x1 = r.int(1, 3), x2 = x1 + r.int(2, 4), Y1 = rd(k * x1 + Math.log(A), 2), Y2 = rd(k * x2 + Math.log(A), 2);
      const kk = (Y2 - Y1) / (x2 - x1), lnA = Y1 - kk * x1, AA = Math.exp(lnA), yv = r.int(10, 40), xv = (Math.log(yv) - lnA) / kk;
      return { q: `Variables $x$ and $y$ are such that $y = Ae^{kx}$. The graph of $\\ln y$ against $x$ is a straight line through $(${x1}, ${Y1})$ and $(${x2}, ${Y2})$.`, p: [
        { q: `Find the value of $k$ and the value of $A$. Type $k$ then $A$, to 2 significant figures.`, m: 4, n: [kk, AA], ord: true, sf: 2, tol: 0.03, how: 'Type k, then A, separated by a comma.', a: `k = ${sig(kk, 2)}, \\ A = ${sig(AA, 2)}`, ms: [`$\\ln y = kx + \\ln A$ [B1]`, `$k = \\dfrac{${Y2} - ${sq(Y1)}}{${x2} - ${x1}}$ [M1]`, `$\\ln A = ${rd(lnA, 3)}$ [M1]`, `$k = ${sig(kk, 2)}$, $A = ${sig(AA, 2)}$ [A1]`] },
        { q: `Find the value of $x$ when $y = ${yv}$. ${s3}`, m: 2, n: [xv], sf: 3, tol: 0.02, a: String(sig(xv, 3)), ms: [`$\\ln ${yv} = ${sig(kk, 3)}x + ${rd(lnA, 3)}$ [M1]`, `$x = ${sig(xv, 3)}$ [A1]`] }] };
    } }
  ]);

  const PY = [[3, 4], [4, 3], [5, 12], [12, 5], [0, 5], [5, 0], [6, 8], [8, 6]];
  X.add('am-circle', [
    { k: 'a', d: 2, c: 0, g: (r) => {
      const a = r.int(-5, 5), b = r.int(-5, 5), [dx0, dy0] = r.pick(PY), dx = dx0 * r.sign(), dy = dy0 * r.sign();
      if (!dy) return null;
      const R = Math.hypot(dx, dy), cc = a * a + b * b - R * R, Px = a + dx, Py = b + dy, m = -dx / dy, c = Py - m * Px;
      return { q: `A circle has equation $x^2 + y^2${tm(-2 * a, 'x')}${tm(-2 * b, 'y')} ${sg(cc)} = 0$.`, p: [
        { q: `Find the coordinates of the centre and the radius of the circle. Type the two coordinates, then the radius.`, m: 3, n: [a, b, R], ord: true, how: 'Type the x- and y-coordinates of the centre, then the radius.', a: `(${a}, ${b}), \\ r = ${R}`, ms: [`Completes the square in $x$ and $y$ [M1]`, `Centre $(${a}, ${b})$ [A1]`, `Radius $${R}$ [A1]`] },
        { q: `Show that the point $P(${Px}, ${Py})$ lies on the circle.`, m: 1, a: `${Px * Px + Py * Py - 2 * a * Px - 2 * b * Py + cc} = 0`, ms: [`Substitutes $(${Px}, ${Py})$ and shows the equation is satisfied [B1]`] },
        { q: `Find the equation of the tangent to the circle at $P$, in the form $y = mx + c$.`, m: 3, e: `(${m})*x+(${c})`, a: `${yl(F(-dx, dy), c)}`, ms: [`Gradient of the radius $${F(dy, dx)}$ [M1]`, `Tangent gradient $${F(-dx, dy)}$ [M1]`, `$${yl(F(-dx, dy), c)}$ [A1]`] }] };
    } },
    { k: 'b', d: 3, c: 1, g: (r) => {
      for (let i = 0; i < 200; i++) {
        const [R2, pts] = r.pick(LAT), A0 = r.pick(pts), B0 = r.pick(pts); if (A0[0] === B0[0]) continue;
        const m = (B0[1] - A0[1]) / (B0[0] - A0[0]); if (!Number.isInteger(m) || !m || Math.abs(m) > 3) continue;
        const a = r.int(-3, 3), b = r.int(-3, 3), A = [A0[0] + a, A0[1] + b], B = [B0[0] + a, B0[1] + b], c = A[1] - m * A[0], len = Math.hypot(A[0] - B[0], A[1] - B[1]);
        return { q: `The line $y = ${P([m, c])}$ meets the circle $${sqr('x', a)} + ${sqr('y', b)} = ${R2}$ at the points $A$ and $B$.`, p: [
          { q: `Find the $x$-coordinates of $A$ and $B$.`, m: 4, n: [A[0], B[0]], a: `x = ${A[0]}, \\ x = ${B[0]}`, ms: [`Substitutes $y = ${P([m, c])}$ into the circle [M1]`, `Correct three-term quadratic [A1]`, `Solves [M1]`, `$x = ${A[0]}$, $x = ${B[0]}$ [A1]`] },
          { q: `Find the length of the chord $AB$. ${s3}`, m: 2, n: [len], sf: 3, a: String(sig(len, 3)), ms: [`Uses both points in the distance formula [M1]`, `$${sig(len, 3)}$ [A1]`] }] };
      }
      return null;
    } }
  ]);

  X.add('am-radians', [
    { k: 'a', d: 2, c: 1, g: (r) => {
      const R = r.int(5, 14), th = r.pick([0.8, 1.2, 1.4, 1.6, 2, 2.2]), arc = R * th, seg = 0.5 * R * R * (th - Math.sin(th)), chord = 2 * R * Math.sin(th / 2), per = arc + chord;
      return { q: `The points $A$ and $B$ lie on a circle with centre $O$ and radius $${R}$ cm. Angle $AOB = ${th}$ radians. The minor segment is the region between the chord $AB$ and the minor arc $AB$.`, p: [
        { q: `Find the length of the minor arc $AB$.`, m: 1, n: [arc], tol: 0.01, a: `${rd(arc, 3)} \\text{ cm}`, ms: [`$${R} \\times ${th} = ${rd(arc, 3)}$ [B1]`] },
        { q: `Find the area of the minor segment. ${s3}`, m: 3, n: [seg], sf: 3, a: `${sig(seg, 3)} \\text{ cm}^2`, ms: [`Sector $\\frac12(${R})^2(${th})$ [M1]`, `Triangle $\\frac12(${R})^2\\sin ${th}$ [M1]`, `$${sig(seg, 3)}$ [A1]`] },
        { q: `Find the perimeter of the minor segment. ${s3}`, m: 3, n: [per], sf: 3, a: `${sig(per, 3)} \\text{ cm}`, ms: [`Chord $2(${R})\\sin ${rd(th / 2, 2)}$, or the cosine rule [M1]`, `Adds the arc [M1]`, `$${sig(per, 3)}$ [A1]`] }] };
    } },
    { k: 'b', d: 3, c: 1, g: (r) => {
      const R = r.int(8, 15), rr = r.int(3, R - 3), th = r.pick([0.6, 0.9, 1.2, 1.5, 1.8]), area = 0.5 * (R * R - rr * rr) * th, per = (R + rr) * th + 2 * (R - rr);
      return { q: `$OAB$ is a sector of a circle with centre $O$ and radius $${R}$ cm. $OCD$ is a sector of a circle with centre $O$ and radius $${rr}$ cm, where $C$ lies on $OA$ and $D$ lies on $OB$. The region $ABDC$ between the two arcs has area $${rd(area, 2)}$ cm$^2$.`, p: [
        { q: `Find angle $AOB$ in radians.`, m: 2, n: [th], tol: 0.002, a: `${th}`, ms: [`$\\frac12(${R}^2 - ${rr}^2)\\theta = ${rd(area, 2)}$ [M1]`, `$\\theta = ${th}$ [A1]`] },
        { q: `Find the perimeter of the region $ABDC$.`, m: 3, n: [per], tol: 0.02, a: `${rd(per, 2)} \\text{ cm}`, ms: [`Both arcs: $${R}\\theta$ and $${rr}\\theta$ [M1]`, `Adds $2 \\times ${R - rr}$ [M1]`, `$${rd(per, 2)}$ [A1]`] }] };
    } }
  ]);

  const SQ = { sec: { 30: 4 / 3, 45: 2, 60: 4 }, cosec: { 30: 4, 45: 2, 60: 4 / 3 }, cot: { 30: 3, 45: 1, 60: 1 / 3 }, tan: { 30: 1 / 3, 45: 1, 60: 3 } };
  const TN = { sec: '\\sec', cosec: '\\operatorname{cosec}', cot: '\\cot', tan: '\\tan' };
  X.add('am-trigfn', [
    { k: 'a', d: 2, c: 0, g: (r) => {
      const a = r.nz(-4, 5), b = r.pick([2, 3, 4]), c = r.int(-3, 3), fn = r.pick(['sin', 'cos']);
      return { q: `The function $f$ is defined by $f(x) = ${co(a)}\\${fn} ${b}x ${sg(c)}$ for $0° \\le x \\le 360°$.`, p: [
        { q: `Write down the amplitude of $f$.`, m: 1, n: [Math.abs(a)], a: String(Math.abs(a)), ms: [`$${Math.abs(a)}$ [B1]`] },
        { q: `Write down the period of $f$, in degrees.`, m: 1, n: [360 / b], a: `${360 / b}°`, ms: [`$${360 / b}°$ [B1]`] },
        { q: `Write down the greatest and least values of $f(x)$. Type the greatest, then the least.`, m: 2, n: [Math.abs(a) + c, c - Math.abs(a)], ord: true, how: 'Type the greatest, then the least, separated by a comma.', a: `${Math.abs(a) + c}, \\ ${c - Math.abs(a)}`, ms: [`$${Math.abs(a) + c}$ [B1]`, `$${c - Math.abs(a)}$ [B1]`] }] };
    } },
    { k: 'b', d: 3, c: 0, g: (r) => {
      const ts = [0, 1, 2].map(() => [r.pick(['sec', 'cosec', 'cot', 'tan']), r.pick([30, 45, 60]), r.sign()]), v = ts.reduce((s, [f, d, sgn]) => s + sgn * SQ[f][d], 0);
      const [pp, hh, qq] = r.pick([[3, 5, 4], [5, 13, 12], [8, 17, 15], [7, 25, 24]]), quad = r.pick([1, 3]), tanv = pp / qq, cosec = quad === 1 ? hh / pp : -hh / pp;
      const expr = ts.map(([f, d, sgn], i) => `${i === 0 ? (sgn < 0 ? '-' : '') : sgn < 0 ? ' - ' : ' + '}${TN[f]}^2 ${d}°`).join('');
      return { q: '', p: [
        { q: `Without using a calculator, find the exact value of $${expr}$.`, m: 3, n: [v], a: fr(v), ms: [`At least two of $${ts.map(([f, d]) => `${TN[f]}^2 ${d}° = ${fr(SQ[f][d])}`).join('$, $')}$ [M1]`, `All three correct [A1]`, `$${fr(v)}$ [A1]`] },
        { q: `Given that $\\tan x = ${F(pp, qq)}$ and $${quad === 1 ? '0° < x < 90°' : '180° < x < 270°'}$, find the exact value of $\\operatorname{cosec} x$.`, m: 3, n: [cosec], a: fr(cosec), ms: [`Hypotenuse $${hh}$ from $${pp}^2 + ${qq}^2$ [M1]`, `$\\sin x = ${F(quad === 1 ? pp : -pp, hh)}$ [A1]`, `$\\operatorname{cosec} x = ${fr(cosec)}$ [A1]`] }] };
    } }
  ]);

  X.add('am-trigeq', [
    { k: 'a', d: 2, c: 1, g: (r) => {
      const [Cn, D] = r.pick([[3, 1], [4, 1], [5, 2], [3, 2], [4, 3], [5, 1]]), A = 2, B = 1, Pq = A * Cn, Q = -(A * D - B * Cn), R = B * D - A * Cn, al = (Math.asin(D / Cn) * 180) / Math.PI;
      const sols = [30, 150, 180 + al, 360 - al].sort((x, y) => x - y);
      return { q: `Solve $${Pq}\\cos^2 x ${Q < 0 ? '-' : '+'} ${Math.abs(Q) === 1 ? '' : Math.abs(Q)}\\sin x ${sg(R)} = 0$ for $0° \\le x \\le 360°$. Give your answers to 1 decimal place where necessary.`, m: 6, n: sols, dp: 1, a: sols.map((x) => rd(x, 1) + '°').join(', '), ms: [
        `$${Pq}(1 - \\sin^2 x) ${Q < 0 ? '-' : '+'} ${Math.abs(Q) === 1 ? '' : Math.abs(Q)}\\sin x ${sg(R)} = 0$ [M1]`, `$${P([Pq, -Q, -(Pq + R)]).replace(/x/g, 's')} = 0$, with $s = \\sin x$ [A1]`, `$(2s - 1)(${Cn}s + ${D}) = 0$ [M1]`,
        `$\\sin x = \\frac12$: $30°$, $150°$ [A1]`, `$\\sin x = -${F(D, Cn)}$: $${rd(180 + al, 1)}°$ [A1]`, `$${rd(360 - al, 1)}°$ [A1]`] };
    } },
    { k: 'b', d: 3, c: 1, g: (r) => {
      const k = r.pick([2, 3, 0.5, 1.5, -2, -0.5]), a0 = (Math.atan(k) * 180) / Math.PI, t1 = ((a0 % 180) + 180) % 180, sols = [t1, t1 + 180, 180].sort((x, y) => x - y);
      return { q: '', p: [
        { q: `Show that $(1 - \\cos x)(1 + \\sec x) \\equiv \\sin x\\tan x$.`, m: 3, a: `\\sin x\\tan x`, ms: [`Expands: $1 + \\sec x - \\cos x - 1$ [M1]`, `$\\dfrac{1 - \\cos^2 x}{\\cos x} = \\dfrac{\\sin^2 x}{\\cos x}$ [M1]`, `$= \\sin x\\tan x$, fully shown [A1]`] },
        { q: `Hence solve $(1 - \\cos x)(1 + \\sec x) = ${k}\\sin x$ for $0° < x < 360°$. Give your answers to 1 decimal place.`, m: 4, n: sols, dp: 1, a: sols.map((x) => rd(x, 1) + '°').join(', '), ms: [`$\\sin x(\\tan x - ${sq(k)}) = 0$ [M1]`, `$\\sin x = 0$: $180°$ [A1]`, `$\\tan x = ${k}$ [M1]`, `$${rd(sols.filter((x) => x !== 180)[0], 1)}°$, $${rd(sols.filter((x) => x !== 180)[1], 1)}°$ [A1]`] }] };
    } }
  ]);

  const P_ = (n, k) => fact(n) / fact(n - k);
  X.add('am-perm', [
    { k: 'a', d: 2, c: 0, g: (r) => {
      const n = r.int(6, 9), k = r.int(3, 4), E = Math.floor(n / 2), D = r.int(4, n - 1), all = P_(n, k), ev = E * P_(n - 1, k - 1), big = (n - D + 1) * P_(n - 1, k - 1);
      return { q: `${k}-digit numbers are formed using the digits $1, 2, 3, \\dots, ${n}$. No digit may be used more than once.`, p: [
        { q: `How many different ${k}-digit numbers can be formed?`, m: 1, n: [all], a: String(all), ms: [`$${n}P${k} = ${all}$ [B1]`] },
        { q: `How many of these numbers are even?`, m: 2, n: [ev], a: String(ev), ms: [`$${E}$ choices for the last digit [M1]`, `$${E} \\times ${n - 1}P${k - 1} = ${ev}$ [A1]`] },
        { q: `How many of these numbers are greater than $${D}${'0'.repeat(k - 1)}$?`, m: 2, n: [big], a: String(big), ms: [`$${n - D + 1}$ choices for the first digit [M1]`, `$${n - D + 1} \\times ${n - 1}P${k - 1} = ${big}$ [A1]`] }] };
    } },
    { k: 'b', d: 3, c: 0, g: (r) => {
      const M = r.int(5, 8), W = r.int(4, 6), k = r.int(4, 5), tot = C(M + W, k);
      let atl = 0; for (let w = 2; w <= Math.min(W, k); w++) atl += C(W, w) * C(M, k - w);
      const apart = tot - C(M + W - 2, k - 2);
      return { q: `A committee of ${k} people is to be chosen from ${M} men and ${W} women.`, p: [
        { q: `How many different committees can be chosen?`, m: 1, n: [tot], a: String(tot), ms: [`$${M + W}C${k} = ${tot}$ [B1]`] },
        { q: `How many committees contain at least 2 women?`, m: 3, n: [atl], a: String(atl), ms: [`Considers the cases of 2, 3, … women [M1]`, `Products such as $${W}C2 \\times ${M}C${k - 2}$ [M1]`, `$${atl}$ [A1]`] },
        { q: `One particular man and one particular woman refuse to serve together. How many committees are possible now?`, m: 3, n: [apart], a: String(apart), ms: [`Committees with both: $${M + W - 2}C${k - 2} = ${C(M + W - 2, k - 2)}$ [M1]`, `Subtracts from $${tot}$ [M1]`, `$${apart}$ [A1]`] }] };
    } }
  ]);

  X.add('am-binom', [
    { k: 'a', d: 2, c: 0, g: (r) => {
      const a = r.pick([1, 2, 3]), b = r.pick([2, 3, 4]), n = r.int(4, 7), kk = r.nz(-3, 3), t0 = a ** n, t1 = n * a ** (n - 1) * (-1 / b), t2 = C(n, 2) * a ** (n - 2) / (b * b), c2 = t2 + kk * t1;
      return { q: '', p: [
        { q: `Find the first three terms in the expansion of $\\left(${a} - \\frac{x}{${b}}\\right)^{${n}}$ in ascending powers of $x$. Type the three coefficients in order.`, m: 3, n: [t0, t1, t2], ord: true, how: 'Type the three coefficients, separated by commas.', a: `${fr(t0)} ${t1 < 0 ? '-' : '+'} ${fr(Math.abs(t1))}x + ${fr(t2)}x^2`, ms: [`$${fr(t0)}$ [B1]`, `$${fr(t1)}x$ [B1]`, `$${fr(t2)}x^2$ [B1]`] },
        { q: `Hence find the coefficient of $x^2$ in the expansion of $(1 ${kk < 0 ? '-' : '+'} ${Math.abs(kk) === 1 ? '' : Math.abs(kk)}x)\\left(${a} - \\frac{x}{${b}}\\right)^{${n}}$.`, m: 2, n: [c2], a: fr(c2), ms: [`$${fr(t2)} + (${kk})(${fr(t1)})$ [M1]`, `$${fr(c2)}$ [A1]`] }] };
    } },
    { k: 'b', d: 3, c: 0, g: (r) => {
      const [p, q, n] = r.pick([[1, 2, 6], [1, 2, 9], [2, 1, 6], [1, 1, 8], [1, 1, 6], [2, 1, 9], [1, 3, 8]]), rr = (n * p) / (p + q), a = r.pick([2, 3, 1]), b = r.nz(-2, 2), v = C(n, rr) * a ** (n - rr) * b ** rr;
      if (!Number.isInteger(rr)) return null;
      return { q: `Find the term independent of $x$ in the expansion of $\\left(${a === 1 ? '' : a}x${p === 1 ? '' : `^{${p}}`} ${b < 0 ? '-' : '+'} \\dfrac{${Math.abs(b)}}{x${q === 1 ? '' : `^{${q}}`}}\\right)^{${n}}$.`, m: 3, n: [v], a: String(v), ms: [`General term $${n}C_r(${a === 1 ? '' : a}x${p === 1 ? '' : `^{${p}}`})^{${n} - r}\\left(\\frac{${b}}{x${q === 1 ? '' : `^{${q}}`}}\\right)^r$ [M1]`, `$${p}(${n} - r) - ${q}r = 0$, so $r = ${rr}$ [A1]`, `$${v}$ [A1]`] };
    } }
  ]);

  X.add('am-apgp', [
    { k: 'a', d: 2, c: 0, g: (r) => {
      const a = r.int(-6, 12), d = r.nz(-4, 6), u5 = a + 4 * d, S10 = 5 * (2 * a + 9 * d), S20 = 10 * (2 * a + 19 * d);
      return { q: `The ${'5th'} term of an arithmetic progression is $${u5}$ and the sum of the first $10$ terms is $${S10}$.`, p: [
        { q: `Find the first term and the common difference. Type the first term, then the common difference.`, m: 4, n: [a, d], ord: true, how: 'Type a, then d, separated by a comma.', a: `a = ${a}, \\ d = ${d}`, ms: [`$a + 4d = ${u5}$ [B1]`, `$5(2a + 9d) = ${S10}$ [B1]`, `Solves [M1]`, `$a = ${a}$, $d = ${d}$ [A1]`] },
        { q: `Find the sum of the first $20$ terms.`, m: 2, n: [S20], a: String(S20), ms: [`$10(2(${a}) + 19(${d}))$ [M1]`, `$${S20}$ [A1]`] }] };
    } },
    { k: 'b', d: 3, c: 1, g: (r) => {
      const rr = r.pick([0.6, 0.7, 0.75, 0.8, 0.9]), a = r.pick([20, 40, 60, 80, 100]), T = a * rr, S = a / (1 - rr), n = Math.floor(Math.log(0.01) / Math.log(rr)) + 1;
      return { q: `A geometric progression has a positive common ratio greater than $\\tfrac12$. Its second term is $${rd(T, 4)}$ and its sum to infinity is $${rd(S, 4)}$.`, p: [
        { q: `Find the common ratio.`, m: 4, n: [rr], a: String(rr), ms: [`$ar = ${rd(T, 4)}$ and $\\dfrac{a}{1 - r} = ${rd(S, 4)}$ [B1]`, `$${rd(S, 4)}r(1 - r) = ${rd(T, 4)}$ [M1]`, `Solves the quadratic [M1]`, `$r = ${rr}$ [A1]`] },
        { q: `Find the least number of terms for which the sum is greater than $99\\%$ of the sum to infinity.`, m: 3, n: [n], a: String(n), ms: [`$1 - ${rr}^n > 0.99$ [M1]`, `$n > \\dfrac{\\lg 0.01}{\\lg ${rr}}$ [M1]`, `$n = ${n}$ [A1]`] }] };
    } }
  ]);

  X.add('am-vectors', [
    { k: 'a', d: 2, c: 0, g: (r) => {
      const [dx0, dy0] = r.pick([[3, 4], [4, 3], [5, 12], [6, 8], [8, 6], [12, 5]]), dx = dx0 * r.sign(), dy = dy0 * r.sign(), A = [r.int(-5, 5), r.int(-5, 5)], B = [A[0] + dx, A[1] + dy], m = Math.hypot(dx, dy);
      const k = r.pick([[1, 3], [3, 1], [1, 1], [2, 3], [3, 2]]), t = k[0] / (k[0] + k[1]), Cp = [A[0] + t * dx, A[1] + t * dy];
      return { q: `Relative to an origin $O$, the position vectors of $A$ and $B$ are $${vec(...A)}$ and $${vec(...B)}$.`, p: [
        { q: `Find the unit vector in the direction of $\\overrightarrow{AB}$. Type its $\\mathbf i$ and $\\mathbf j$ components.`, m: 3, n: [dx / m, dy / m], ord: true, how: 'Type the i and j components, separated by a comma.', a: `\\frac{1}{${m}}(${vec(dx, dy)})`, ms: [`$\\overrightarrow{AB} = ${vec(dx, dy)}$ [B1]`, `$|\\overrightarrow{AB}| = ${m}$ [M1]`, `$\\frac{1}{${m}}(${vec(dx, dy)})$ [A1]`] },
        { q: `The point $C$ lies on $AB$ with $${k[1] === 1 ? '' : k[1]}\\overrightarrow{AC} = ${k[0] === 1 ? '' : k[0]}\\overrightarrow{CB}$. Find the position vector of $C$. Type its components.`, m: 2, n: Cp, ord: true, how: 'Type the i and j components, separated by a comma.', a: vec(...Cp), ms: [`$\\overrightarrow{OA} + ${F(k[0], k[0] + k[1])}\\overrightarrow{AB}$ [M1]`, `$${vec(...Cp)}$ [A1]`] }] };
    } },
    { k: 'b', d: 3, c: 1, g: (r) => {
      const vA = [r.nz(-6, 6), r.nz(-6, 6)], vB = [r.nz(-6, 6), r.nz(-6, 6)], T0 = r.int(2, 5), rA = [r.int(-10, 10), r.int(-10, 10)], rB = [rA[0] + T0 * (vA[0] - vB[0]), rA[1] + T0 * (vA[1] - vB[1])], sp = Math.hypot(...vA), T1 = r.int(1, 4), pA = [rA[0] + T1 * vA[0], rA[1] + T1 * vA[1]];
      if (vA[0] === vB[0] && vA[1] === vB[1]) return null;
      return { q: `At time $t = 0$ particle $A$ is at the point with position vector $(${vec(...rA)})$ m and particle $B$ is at $(${vec(...rB)})$ m. $A$ moves with constant velocity $(${vec(...vA)})$ m s$^{-1}$ and $B$ with constant velocity $(${vec(...vB)})$ m s$^{-1}$.`, p: [
        { q: `Find the speed of $A$. ${s3}`, m: 1, n: [sp], sf: 3, a: `${sig(sp, 3)} \\text{ m s}^{-1}`, ms: [`$\\sqrt{${vA[0] ** 2} + ${vA[1] ** 2}} = ${sig(sp, 3)}$ [B1]`] },
        { q: `Find the position vector of $A$ when $t = ${T1}$. Type its components.`, m: 2, n: pA, ord: true, how: 'Type the i and j components, separated by a comma.', a: vec(...pA), ms: [`$(${vec(...rA)}) + ${T1}(${vec(...vA)})$ [M1]`, `$${vec(...pA)}$ [A1]`] },
        { q: `Show that $A$ and $B$ collide, and find the time at which they do.`, m: 3, n: [T0], a: `t = ${T0}`, ms: [`Position vectors at time $t$ for both [M1]`, `Equates both components and finds the same $t$ [M1]`, `$t = ${T0}$ [A1]`] }] };
    } }
  ]);

  X.add('am-diff', [
    { k: 'a', d: 2, c: 0, g: (r) => {
      const a = r.int(1, 3), k = r.nz(-3, 3), x0 = r.nz(-3, 3), b = (-k * a * x0 - a) / k;
      if (!Number.isInteger(b) || !b) return null;
      const kt = co(k);
      return { q: `A curve has equation $y = (${P([a, b])})e^{${kt}x}$.`, p: [
        { q: `Find $\\frac{dy}{dx}$.`, m: 3, e: `${a}*exp(${k}x)+${k}*(${a}x+(${b}))*exp(${k}x)`, a: `e^{${kt}x}(${P([a * k, a + k * b])})`, ms: [`Product rule: $${a}e^{${kt}x} + (${P([a, b])}) \\times ${k}e^{${kt}x}$ [M1, A1]`, `$e^{${kt}x}(${P([a * k, a + k * b])})$ [A1]`] },
        { q: `Find the $x$-coordinate of the stationary point on the curve.`, m: 2, n: [x0], a: `x = ${x0}`, ms: [`$${P([a * k, a + k * b])} = 0$, as $e^{${kt}x} \\ne 0$ [M1]`, `$x = ${x0}$ [A1]`] }] };
    } },
    { k: 'b', d: 3, c: 0, g: (r) => {
      const n = r.int(1, 3), xs = Math.exp(1 / n), ys = 1 / (n * Math.E);
      return { q: `A curve has equation $y = \\dfrac{\\ln x}{x${n === 1 ? '' : `^{${n}}`}}$ for $x > 0$.`, p: [
        { q: `Find $\\frac{dy}{dx}$.`, m: 3, e: `(1-${n}*ln(x))/x^${n + 1}`, a: `\\dfrac{1 - ${n === 1 ? '' : n}\\ln x}{x^{${n + 1}}}`, ms: [`Quotient rule: $\\dfrac{x${n === 1 ? '' : `^{${n}}`} \\cdot \\frac1x - \\ln x \\cdot ${n === 1 ? '1' : `${n}x^{${n - 1}}`}}{x^{${2 * n}}}$ [M1, A1]`, `$\\dfrac{1 - ${n === 1 ? '' : n}\\ln x}{x^{${n + 1}}}$ [A1]`] },
        { q: `Find the exact coordinates of the stationary point. Type the $x$-coordinate, then the $y$-coordinate.`, m: 3, n: [xs, ys], ord: true, how: 'Type the x- and y-coordinates, separated by a comma. You may use e, e.g. e^(1/2).', a: `\\left(${n === 1 ? 'e' : `e^{\\frac{1}{${n}}}`}, \\frac{1}{${n === 1 ? '' : n}e}\\right)`, ms: [`$\\ln x = ${n === 1 ? '1' : `\\frac{1}{${n}}`}$ [M1]`, `$x = e^{${n === 1 ? '1' : `\\frac{1}{${n}}`}}$ [A1]`, `$y = \\frac{1}{${n === 1 ? '' : n}e}$ [A1]`] }] };
    } }
  ]);

  X.add('am-diffapp', [
    { k: 'a', d: 2, c: 0, g: (r) => {
      const p = r.int(-3, 1), q = p + 2 * r.int(1, 3), b = (-3 * (p + q)) / 2, c = 3 * p * q, d = r.int(-6, 6), y = (x) => x ** 3 + b * x * x + c * x + d, s2 = (x) => 6 * x + 2 * b;
      return { q: `A curve has equation $y = ${P([1, b, c, d])}$.`, p: [
        { q: `Find the coordinates of the two stationary points. Type the coordinates of the point with the smaller $x$-coordinate first.`, m: 4, n: [p, y(p), q, y(q)], ord: true, how: 'Type x1, y1, x2, y2, separated by commas.', a: `(${p}, ${y(p)}), \\ (${q}, ${y(q)})`, ms: [`$\\frac{dy}{dx} = ${P([3, 2 * b, c])}$ [B1]`, `Sets it to $0$ and solves [M1]`, `$x = ${p}$, $x = ${q}$ [A1]`, `$y = ${y(p)}$, $y = ${y(q)}$ [A1]`] },
        { q: `Find $\\frac{d^2y}{dx^2}$ at each stationary point, and hence state their nature. Type the two values of $\\frac{d^2y}{dx^2}$, in the same order.`, m: 2, n: [s2(p), s2(q)], ord: true, how: 'Type the two values, separated by a comma.', a: `${s2(p)} \\text{ (maximum)}, \\ ${s2(q)} \\text{ (minimum)}`, ms: [`$${P([6, 2 * b])}$ at both points [M1]`, `$(${p}, ${y(p)})$ maximum, $(${q}, ${y(q)})$ minimum [A1]`] }] };
    } },
    { k: 'b', d: 3, c: 1, g: (r) => {
      const dr = r.pick([0.1, 0.2, 0.05, 0.3]), R = r.int(3, 10), dV = 4 * Math.PI * R * R * dr, h = r.pick([0.01, 0.02, 0.05]), dVs = 4 * Math.PI * R * R * h;
      return { q: `The radius, $r$ cm, of a sphere is increasing at a constant rate of $${dr}$ cm s$^{-1}$. The volume of a sphere is $V = \\frac43\\pi r^3$.`, p: [
        { q: `Find the rate at which the volume is increasing when $r = ${R}$. ${s3}`, m: 3, n: [dV], sf: 3, a: `${sig(dV, 3)} \\text{ cm}^3\\text{ s}^{-1}`, ms: [`$\\frac{dV}{dr} = 4\\pi r^2$ [B1]`, `$\\frac{dV}{dt} = 4\\pi(${R})^2 \\times ${dr}$ [M1]`, `$${sig(dV, 3)}$ [A1]`] },
        { q: `Use differentiation to find the approximate increase in $V$ when $r$ increases from $${R}$ to $${rd(R + h, 2)}$. ${s3}`, m: 2, n: [dVs], sf: 3, a: String(sig(dVs, 3)), ms: [`$\\delta V \\approx 4\\pi(${R})^2 \\times ${h}$ [M1]`, `$${sig(dVs, 3)}$ [A1]`] }] };
    } }
  ]);

  X.add('am-int', [
    { k: 'a', d: 2, c: 0, g: (r) => {
      const a = r.int(-3, 2), b = a + r.int(2, 5), area = (b - a) ** 3 / 6;
      return { q: `The curve $y = ${P([-1, a + b, -a * b])}$ meets the $x$-axis at the points $A$ and $B$.`, p: [
        { q: `Find the $x$-coordinates of $A$ and $B$.`, m: 2, n: [a, b], a: `x = ${a}, \\ x = ${b}`, ms: [`$(${lin('x', a)})(${b} - x) = 0$ [M1]`, `$x = ${a}$, $x = ${b}$ [A1]`] },
        { q: `Find the area of the region enclosed by the curve and the $x$-axis.`, m: 4, n: [area], a: fr(area), ms: [`$\\int_{${a}}^{${b}} (${P([-1, a + b, -a * b])})\\,dx$ [M1]`, `$\\left[-\\frac{x^3}{3} ${(a + b) ? `${(a + b) < 0 ? '-' : '+'} ${fr(Math.abs(a + b) / 2)}x^2` : ''} ${-a * b ? `${-a * b < 0 ? '-' : '+'} ${Math.abs(a * b)}x` : ''}\\right]$ [A1]`, `Uses the limits correctly [M1]`, `$${fr(area)}$ [A1]`] }] };
    } },
    { k: 'b', d: 3, c: 0, g: (r) => {
      const sq2 = r() < 0.5;
      return sq2 ? { q: '', p: [
        { q: `Find $\\frac{d}{dx}(x^2\\ln x)$.`, m: 2, e: `2x*ln(x)+x`, a: `2x\\ln x + x`, ms: [`Product rule [M1]`, `$2x\\ln x + x$ [A1]`] },
        { q: `Hence find $\\int x\\ln x\\,dx$.`, m: 3, e: `0.5*x^2*ln(x)-0.25*x^2`, diffConst: true, a: `\\frac12x^2\\ln x - \\frac14x^2 + c`, ms: [`$\\int (2x\\ln x + x)\\,dx = x^2\\ln x$ [M1]`, `$2\\int x\\ln x\\,dx = x^2\\ln x - \\frac{x^2}{2}$ [M1]`, `$\\frac12x^2\\ln x - \\frac14x^2 + c$ [A1]`] },
        { q: `Hence evaluate $\\int_1^{e} x\\ln x\\,dx$, giving your answer in terms of $e$, then to 3 significant figures. Type the 3 significant figure value.`, m: 2, n: [(Math.E ** 2 + 1) / 4], sf: 3, a: `\\frac{e^2 + 1}{4} = ${sig((Math.E ** 2 + 1) / 4, 3)}`, ms: [`Substitutes both limits [M1]`, `$\\frac{e^2 + 1}{4}$ [A1]`] }] }
        : { q: '', p: [
        { q: `Find $\\frac{d}{dx}(x\\ln x)$.`, m: 2, e: `ln(x)+1`, a: `\\ln x + 1`, ms: [`Product rule [M1]`, `$\\ln x + 1$ [A1]`] },
        { q: `Hence find $\\int \\ln x\\,dx$.`, m: 2, e: `x*ln(x)-x`, diffConst: true, a: `x\\ln x - x + c`, ms: [`$\\int (\\ln x + 1)\\,dx = x\\ln x$ [M1]`, `$x\\ln x - x + c$ [A1]`] },
        { q: `Hence evaluate $\\int_1^{e} \\ln x\\,dx$.`, m: 2, n: [1], a: '1', ms: [`$(e\\ln e - e) - (1\\ln 1 - 1)$ [M1]`, `$1$ [A1]`] }] };
    } }
  ]);

  X.add('am-kinem', [
    { k: 'a', d: 2, c: 0, g: (r) => {
      const p = r.int(1, 3), q = p + 2 * r.int(1, 2), b = -1.5 * (p + q), c = 3 * p * q, s = (t) => t ** 3 + b * t * t + c * t, T = q + r.int(1, 2), acc = 6 * T + 2 * b, dist = Math.abs(s(p)) + Math.abs(s(q) - s(p));
      return { q: `A particle moves in a straight line so that, $t$ seconds after passing through a fixed point $O$, its velocity is $v = ${P([3, 2 * b, c]).replace(/x/g, 't')}$ m s$^{-1}$.`, p: [
        { q: `Find the times when the particle is instantaneously at rest.`, m: 2, n: [p, q], a: `t = ${p}, \\ t = ${q}`, ms: [`$3(t - ${p})(t - ${q}) = 0$ [M1]`, `$t = ${p}$, $t = ${q}$ [A1]`] },
        { q: `Find the acceleration when $t = ${T}$.`, m: 2, n: [acc], a: `${acc} \\text{ m s}^{-2}`, ms: [`$a = ${P([6, 2 * b]).replace(/x/g, 't')}$ [M1]`, `$${acc}$ [A1]`] },
        { q: `Find the total distance travelled in the first $${q}$ seconds.`, m: 4, n: [dist], a: `${fr(dist)} \\text{ m}`, ms: [`$s = ${P([1, b, c, 0]).replace(/x/g, 't')}$ [B1]`, `$s(${p}) = ${fr(s(p))}$ [M1]`, `$s(${q}) = ${fr(s(q))}$ [M1]`, `$${fr(Math.abs(s(p)))} + ${fr(Math.abs(s(q) - s(p)))} = ${fr(dist)}$ [A1]`] }] };
    } },
    { k: 'b', d: 3, c: 1, g: (r) => {
      const A = r.int(4, 12), k = r.pick([0.5, 1, 2]), T = r.int(1, 3), a0 = -A * k, disp = (A / k) * (1 - Math.exp(-k * T)), vT = r.int(1, A - 1), tv = Math.log(A / vT) / k, kt = k === 1 ? '-t' : k === 0.5 ? '-\\frac{t}{2}' : `-${k}t`;
      return { q: `A particle starts from $O$ and moves in a straight line with velocity $v = ${A}e^{${kt}}$ m s$^{-1}$ at time $t$ seconds.`, p: [
        { q: `Find the acceleration of the particle when $t = 0$.`, m: 2, n: [a0], a: `${a0} \\text{ m s}^{-2}`, ms: [`$a = ${rd(-A * k, 3)}e^{${kt}}$ [M1]`, `$${a0}$ [A1]`] },
        { q: `Find the displacement of the particle from $O$ when $t = ${T}$. ${s3}`, m: 3, n: [disp], sf: 3, a: `${sig(disp, 3)} \\text{ m}`, ms: [`$s = -${rd(A / k, 3)}e^{${kt}} + c$ [M1]`, `$c = ${rd(A / k, 3)}$ from $s = 0$ at $t = 0$ [M1]`, `$${sig(disp, 3)}$ [A1]`] },
        { q: `Find the time when the velocity is $${vT}$ m s$^{-1}$. ${s3}`, m: 2, n: [tv], sf: 3, a: `${sig(tv, 3)} \\text{ s}`, ms: [`$e^{${kt}} = ${fr(vT / A)}$ [M1]`, `$${sig(tv, 3)}$ [A1]`] }] };
    } }
  ]);
})();
