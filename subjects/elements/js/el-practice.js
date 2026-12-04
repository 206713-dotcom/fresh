/* Elements — endless practice. Each generator takes a seeded random source and returns one question:
   { q: question (HTML with $TeX$), how: what to type, nums: [answers] | expr: 'answer in x', vars, tol,
     a: the answer as TeX, sol: [worked steps as TeX] }.
   Answers are checked by value: numbers as a set (order does not matter), expressions at random points. */
(function () {
  const EL = (window.EL = window.EL || {});
  const F = EL.frac, P = EL.poly, rd = EL.round;
  const G = (EL.gens = {});
  const nums = 'Type the number(s), separated by commas. Fractions like 3/4 and roots like sqrt(2) are fine.';
  const one = 'Type a number. Fractions like 3/4 are fine.';
  const ex = (v = 'x') => `Type an expression in ${v}, e.g. 3${v}^2 - 4${v} + 1.`;
  const dp = (k) => `Type a number, correct to ${k} decimal place${k > 1 ? 's' : ''} (or better).`;
  const sf3 = 'Type a number to 3 significant figures (or better).';
  const deg = Math.PI / 180;

  /* ---------- Book I ---------- */
  G['ig-types'] = (r) => {
    const a = r.pick([2, 2, 3]) ** r.int(1, 3) * r.pick([3, 5, 7]), b = r.pick([2, 3]) ** r.int(1, 3) * r.pick([5, 7, 11]);
    const g = EL.gcd(a, b), l = (a * b) / g, hcf = r() < 0.5;
    return { q: `Find the ${hcf ? 'highest common factor' : 'lowest common multiple'} of $${a}$ and $${b}$.`, how: one, nums: [hcf ? g : l], a: String(hcf ? g : l),
      sol: [`\\text{Write each as a product of primes, then take the ${hcf ? 'lowest' : 'highest'} power of each prime.}`, `\\text{${hcf ? 'HCF' : 'LCM'}} = ${hcf ? g : l}`] };
  };
  const igPowers = (r) => {
    const [b, n, m] = r.pick([[8, 3, 2], [27, 3, 2], [16, 4, 3], [32, 5, 2], [125, 3, 2], [81, 4, 3], [64, 3, 2], [64, 2, 3]]);
    const root = Math.round(Math.pow(b, 1 / n)), neg = r() < 0.4, val = root ** m;
    return { q: `Evaluate $${b}^{${neg ? '-' : ''}\\frac{${m}}{${n}}}$.`, how: one, nums: [neg ? 1 / val : val], a: neg ? `\\tfrac{1}{${val}}` : String(val),
      sol: [`\\sqrt[${n}]{${b}} = ${root}`, `${root}^{${m}} = ${val}`].concat(neg ? [`\\text{The negative power gives the reciprocal: } \\tfrac{1}{${val}}`] : []) };
  };
  G['ig-fdp'] = (r) => {
    const a = r.int(1, 5), b = r.int(a + 1, 9), c = r.int(1, 7), d = r.int(c + 1, 9), op = r.pick(['+', '\\times', '\\div']);
    const val = op === '+' ? a / b + c / d : op === '\\times' ? (a * c) / (b * d) : (a * d) / (b * c);
    const [p, q] = op === '+' ? [a * d + c * b, b * d] : op === '\\times' ? [a * c, b * d] : [a * d, b * c];
    return { q: `Work out $\\dfrac{${a}}{${b}} ${op} \\dfrac{${c}}{${d}}$, giving your answer as a fraction in its simplest form.`, how: one, nums: [val], a: F(p, q),
      sol: op === '+' ? [`= \\dfrac{${a * d}}{${b * d}} + \\dfrac{${c * b}}{${b * d}} = \\dfrac{${p}}{${q}}`, `= ${F(p, q)}`] : op === '\\times' ? [`= \\dfrac{${a}\\times${c}}{${b}\\times${d}} = ${F(p, q)}`] : [`= \\dfrac{${a}}{${b}} \\times \\dfrac{${d}}{${c}} = ${F(p, q)}`] };
  };
  const igStdform = (r) => {
    const A = r.int(12, 95) / 10, n = r.int(3, 8), B = r.int(12, 95) / 10, m = r.int(-6, 4), v = A * 10 ** n * B * 10 ** m;
    const e = Math.floor(Math.log10(v)), man = rd(v / 10 ** e, 4);
    return { q: `Work out $(${A} \\times 10^{${n}}) \\times (${B} \\times 10^{${m}})$. Give your answer in standard form.`, how: 'Type the answer as a number, e.g. 3.6e7 or 3.6*10^7.', nums: [v], tol: 1e-6,
      a: `${man} \\times 10^{${e}}`, sol: [`${A} \\times ${B} = ${rd(A * B, 4)}`, `10^{${n}} \\times 10^{${m}} = 10^{${n + m}}`, `${rd(A * B, 4)} \\times 10^{${n + m}} = ${man} \\times 10^{${e}}`] };
  };
  G['ig-stdform'] = (r) => (r() < 0.4 ? igPowers(r) : igStdform(r));
  G['ig-accuracy'] = (r) => {
    const d = r.int(120, 480), t = r.int(25, 60) / 10;
    return { q: `A car travels $${d}$ km, correct to the nearest 10 km, in $${t}$ hours, correct to 1 decimal place. Find the upper bound of its average speed in km/h.`, how: dp(2), nums: [(d + 5) / (t - 0.05)], tol: 0.01,
      a: rd((d + 5) / (t - 0.05), 2) + '', sol: [`\\text{Upper bound of distance} = ${d + 5}`, `\\text{Lower bound of time} = ${rd(t - 0.05, 2)}`, `\\text{speed}_{\\max} = \\dfrac{${d + 5}}{${rd(t - 0.05, 2)}} = ${rd((d + 5) / (t - 0.05), 2)}`] };
  };
  G['ig-ratio'] = (r) => {
    const a = r.int(2, 7), b = r.int(2, 9), k = r.int(4, 25), tot = (a + b) * k;
    if (EL.gcd(a, b) !== 1) return G['ig-ratio'](r);
    return { q: `Share &#36;${tot} in the ratio $${a} : ${b}$. Give both shares.`, how: nums, nums: [a * k, b * k], a: `${a * k},\\ ${b * k}`,
      sol: [`${a} + ${b} = ${a + b}\\text{ parts}`, `\\text{one part} = ${tot} \\div ${a + b} = ${k}`, `${a} \\times ${k} = ${a * k},\\quad ${b} \\times ${k} = ${b * k}`] };
  };
  G['ig-percent'] = (r) => {
    if (r() < 0.5) { const p = r.pick([5, 8, 12, 15, 20, 25, 30]), up = r() < 0.5, orig = r.int(4, 60) * 10, now = orig * (1 + (up ? p : -p) / 100);
      return { q: `After a ${p}% ${up ? 'increase' : 'decrease'}, a price is &#36;${rd(now, 2)}. Find the original price.`, how: one, nums: [orig], a: '\\$' + orig,
        sol: [`\\text{multiplier} = ${rd(1 + (up ? p : -p) / 100, 2)}`, `${rd(now, 2)} \\div ${rd(1 + (up ? p : -p) / 100, 2)} = ${orig}`] }; }
    const P0 = r.int(5, 40) * 100, rr = r.pick([2, 2.5, 3, 4, 5]), n = r.int(2, 8), A = P0 * (1 + rr / 100) ** n;
    return { q: `&#36;${P0} is invested at ${rr}% per year compound interest. Find the value after ${n} years.`, how: dp(2), nums: [A], tol: 0.01, a: '\\$' + rd(A, 2).toFixed(2),
      sol: [`A = ${P0} \\times ${rd(1 + rr / 100, 3)}^{${n}}`, `= ${rd(A, 2).toFixed(2)}`] };
  };
  G['ig-growth'] = (r) => {
    const V = r.int(8, 40) * 1000, p = r.pick([8, 10, 12, 15, 20]), n = r.int(2, 6), v = V * (1 - p / 100) ** n;
    return { q: `A car worth &#36;${V} loses ${p}% of its value each year. Find its value after ${n} years.`, how: dp(2), nums: [v], tol: 0.01, a: '\\$' + rd(v, 2).toFixed(2),
      sol: [`\\text{multiplier} = 1 - ${p / 100} = ${rd(1 - p / 100, 2)}`, `${V} \\times ${rd(1 - p / 100, 2)}^{${n}} = ${rd(v, 2).toFixed(2)}`] };
  };
  G['ig-surds'] = (r) => {
    if (r() < 0.5) { const k = r.pick([2, 3, 5, 6, 7]), s = r.int(2, 6), n = s * s * k;
      return { q: `Write $\\sqrt{${n}}$ in the form $a\\sqrt{b}$, where $b$ is as small as possible. Type the value of $a$ then $b$.`, how: 'Type a, b separated by a comma.', nums: [s, k], a: `${s}\\sqrt{${k}}`, ordered: true,
        sol: [`${n} = ${s * s} \\times ${k}`, `\\sqrt{${n}} = \\sqrt{${s * s}}\\sqrt{${k}} = ${s}\\sqrt{${k}}`] }; }
    const k = r.pick([2, 3, 5, 7]), a = r.int(2, 6) * k;
    return { q: `Rationalise the denominator: $\\dfrac{${a}}{\\sqrt{${k}}}$. Write it as $c\\sqrt{${k}}$ and type $c$.`, how: one, nums: [a / k], a: `${a / k}\\sqrt{${k}}`,
      sol: [`\\dfrac{${a}}{\\sqrt{${k}}} \\times \\dfrac{\\sqrt{${k}}}{\\sqrt{${k}}} = \\dfrac{${a}\\sqrt{${k}}}{${k}} = ${a / k}\\sqrt{${k}}`] };
  };
  G['ig-manip'] = (r) => {
    const a = r.nz(-3, 3), b = r.nz(-7, 7), c = r.nz(-3, 3), d = r.nz(-7, 7);
    const lin = (p, q) => `${p === 1 ? '' : p === -1 ? '-' : p}x ${q < 0 ? '-' : '+'} ${Math.abs(q)}`;
    const co = [a * c, a * d + b * c, b * d];
    return { q: `Expand and simplify $(${lin(a, b)})(${lin(c, d)})$.`, how: ex(), expr: `(${a}x+(${b}))*(${c}x+(${d}))`, a: P(co),
      sol: [`= ${a * c}x^2 ${a * d < 0 ? '-' : '+'} ${Math.abs(a * d)}x ${b * c < 0 ? '-' : '+'} ${Math.abs(b * c)}x ${b * d < 0 ? '-' : '+'} ${Math.abs(b * d)}`, `= ${P(co)}`] };
  };
  G['ig-algfrac'] = (r) => {
    const a = r.nz(-6, 6), b = r.nz(-6, 6); if (a === b) return G['ig-algfrac'](r);
    return { q: `Simplify $\\dfrac{${P([1, -a - b, a * b])}}{${P([1, -a])}}$.`, how: ex(), expr: `x-(${b})`, a: P([1, -b]),
      sol: [`${P([1, -a - b, a * b])} = (${P([1, -a])})(${P([1, -b])})`, `\\text{Cancel the common factor } (${P([1, -a])}) \\Rightarrow ${P([1, -b])}`] };
  };
  const igIndices = (r) => {
    const b = r.pick([2, 3, 5]), k = r.int(2, b === 2 ? 6 : 4), c = r.int(-3, 3);
    return { q: `Solve $${b}^{x ${c < 0 ? '-' : '+'} ${Math.abs(c)}} = ${b ** k}$.`, how: one, nums: [k - c], a: `x = ${k - c}`,
      sol: [`${b ** k} = ${b}^{${k}}`, `x ${c < 0 ? '-' : '+'} ${Math.abs(c)} = ${k} \\Rightarrow x = ${k - c}`] };
  };
  { const f = G['ig-algfrac']; G['ig-algfrac'] = (r) => (r() < 0.4 ? igIndices(r) : f(r)); }
  G['ig-linear'] = (r) => {
    const x = r.nz(-6, 6), y = r.nz(-6, 6), a = r.nz(1, 5), b = r.nz(-5, 5), c = r.nz(1, 5), d = r.nz(-5, 5);
    if (a * d - b * c === 0) return G['ig-linear'](r);
    const k1 = (v) => (v === 1 ? '' : v), e1 = `${k1(a)}x ${b < 0 ? '-' : '+'} ${k1(Math.abs(b))}y = ${a * x + b * y}`, e2 = `${k1(c)}x ${d < 0 ? '-' : '+'} ${k1(Math.abs(d))}y = ${c * x + d * y}`;
    return { q: `Solve the simultaneous equations $${e1}$ and $${e2}$. Type $x$ then $y$.`, how: 'Type x, y separated by a comma.', nums: [x, y], ordered: true, a: `x = ${x},\\ y = ${y}`,
      sol: [`\\text{Multiply to match the } y \\text{ coefficients and eliminate } y.`, `(${a * d - b * c})x = ${(a * x + b * y) * d - (c * x + d * y) * b} \\Rightarrow x = ${x}`, `\\text{Substitute back: } y = ${y}`] };
  };
  G['ig-quadratic'] = (r) => {
    const mode = r.int(0, 2);
    if (mode === 0) { const p = r.nz(-9, 9), q = r.nz(-9, 9), a = r() < 0.3 ? 2 : 1;
      /* a(x - p/a ...) keep simple: (ax - p)(x - q) */
      const co = [a, -(p + a * q), p * q];
      return { q: `Solve $${P(co)} = 0$ by factorising.`, how: nums, nums: [p / a, q], a: `x = ${F(p, a)} \\text{ or } x = ${q}`,
        sol: [`${P(co)} = (${P([a, -p])})(${P([1, -q])})`, `${P([a, -p])} = 0 \\Rightarrow x = ${F(p, a)}`, `${P([1, -q])} = 0 \\Rightarrow x = ${q}`] }; }
    if (mode === 1) { const b = r.nz(-6, 6) * 2, c = r.int(-9, 9);
      return { q: `Write $${P([1, b, c])}$ in the form $(x + p)^2 + q$. Type $p$ then $q$.`, how: 'Type p, q separated by a comma.', nums: [b / 2, c - b * b / 4], ordered: true, a: `(x ${b < 0 ? '-' : '+'} ${Math.abs(b / 2)})^2 ${c - b * b / 4 < 0 ? '-' : '+'} ${Math.abs(c - b * b / 4)}`,
        sol: [`\\text{Halve the coefficient of } x: p = ${b / 2}`, `q = ${c} - ${b / 2}^2 = ${c - b * b / 4}`] }; }
    const a = r.int(1, 3), b = r.int(-9, 9), c = r.int(-9, -1), D = b * b - 4 * a * c;
    const x1 = (-b + Math.sqrt(D)) / (2 * a), x2 = (-b - Math.sqrt(D)) / (2 * a);
    return { q: `Solve $${P([a, b, c])} = 0$. Give your answers correct to 2 decimal places.`, how: 'Type both values, separated by a comma, to 2 d.p.', nums: [x1, x2], tol: 0.006, a: `x = ${rd(x1, 2)} \\text{ or } x = ${rd(x2, 2)}`,
      sol: [`x = \\dfrac{${-b} \\pm \\sqrt{${b}^2 - 4(${a})(${c})}}{2(${a})} = \\dfrac{${-b} \\pm \\sqrt{${D}}}{${2 * a}}`, `x = ${rd(x1, 2)} \\text{ or } ${rd(x2, 2)}`] };
  };
  G['ig-ineq'] = (r) => {
    const a = r.nz(-5, 5), b = r.int(-9, 9), x0 = r.int(-6, 6), c = a * x0 + b;
    return { q: `Solve $${P([a, b])} < ${c}$. Type the boundary value of $x$ (the answer is $x < k$ or $x > k$; type $k$).`, how: one, nums: [x0], a: `x ${a > 0 ? '<' : '>'} ${x0}`,
      sol: [`${a}x < ${c - b}`, a < 0 ? `\\text{Divide by } ${a}\\text{, a negative number, so the sign reverses: } x > ${x0}` : `x < ${x0}`] };
  };
  G['ig-seq'] = (r) => {
    if (r() < 0.5) { const d = r.nz(-7, 9), c = r.int(-10, 10), s = [1, 2, 3, 4, 5].map((n) => d * n + c);
      return { q: `Find the $n$th term of the sequence $${s.join(',\\ ')},\\ \\ldots$`, how: ex('n'), expr: `${d}n+(${c})`, vars: ['n'], a: P([d, c], 'n'),
        sol: [`\\text{Common difference } ${d}`, `u_n = ${d}n ${c < 0 ? '-' : '+'} ${Math.abs(c)}`] }; }
    const a = r.pick([1, 2, 3, -1]), b = r.int(-4, 4), c = r.int(-5, 5), s = [1, 2, 3, 4, 5].map((n) => a * n * n + b * n + c);
    return { q: `Find the $n$th term of the quadratic sequence $${s.join(',\\ ')},\\ \\ldots$`, how: ex('n'), expr: `${a}n^2+(${b})n+(${c})`, vars: ['n'], a: P([a, b, c], 'n'),
      sol: [`\\text{Second difference } ${2 * a} \\Rightarrow ${a}n^2`, `\\text{Subtract } ${a}n^2 \\text{ and the rest is } ${P([b, c], 'n')}`, `u_n = ${P([a, b, c], 'n')}`] };
  };
  G['ig-prop'] = (r) => {
    const k = r.int(2, 9), x1 = r.int(2, 5), x2 = r.int(6, 10), inv = r() < 0.5;
    const y1 = inv ? k / (x1 * x1) : k * x1 * x1, y2 = inv ? k / (x2 * x2) : k * x2 * x2;
    return { q: `$y$ is ${inv ? 'inversely proportional to the square of' : 'directly proportional to the square of'} $x$. When $x = ${x1}$, $y = ${rd(y1, 4)}$. Find $y$ when $x = ${x2}$.`, how: one, nums: [y2], tol: 1e-4, a: rd(y2, 4) + '',
      sol: [inv ? `y = \\dfrac{k}{x^2}` : `y = kx^2`, `k = ${k}`, `y = ${rd(y2, 4)}`] };
  };
  G['ig-graphs'] = (r) => {
    const a = r.nz(-3, 3), b = r.int(-5, 5), c = r.int(-9, 9), x = r.int(-3, 3);
    return { q: `Find the value of $y = ${P([a, b, c])}$ when $x = ${x}$.`, how: one, nums: [a * x * x + b * x + c], a: String(a * x * x + b * x + c), sol: [`y = ${[[a, `(${x})^2`], [b, `(${x})`], [c, '']].filter(([k]) => k).map(([k, t], i) => `${i ? (k < 0 ? ' - ' : ' + ') : k < 0 ? '-' : ''}${Math.abs(k) === 1 && t ? '' : Math.abs(k)}${t}`).join('')} = ${a * x * x + b * x + c}`] };
  };
  G['ig-diff'] = (r) => {
    if (r() < 0.5) { const a = r.nz(-4, 4), b = r.nz(-6, 6), c = r.int(-9, 9), d = r.int(-9, 9);
      return { q: `Find $\\dfrac{dy}{dx}$ when $y = ${P([a, b, c, d])}$.`, how: ex(), expr: `${3 * a}x^2+(${2 * b})x+(${c})`, a: P([3 * a, 2 * b, c]), sol: [`\\dfrac{d}{dx}(ax^n) = nax^{n-1}`, `\\dfrac{dy}{dx} = ${P([3 * a, 2 * b, c])}`] }; }
    const p = r.nz(-5, 5), q = r.int(-9, 9);
    return { q: `Find the $x$-coordinate of the turning point of $y = ${P([1, -2 * p, q])}$.`, how: one, nums: [p], a: `x = ${p}`, sol: [`\\dfrac{dy}{dx} = 2x ${-2 * p < 0 ? '-' : '+'} ${Math.abs(2 * p)} = 0`, `x = ${p}`] };
  };
  G['ig-func'] = (r) => {
    const a = r.nz(2, 5), b = r.int(-6, 6), c = r.nz(-4, 4), x = r.int(-3, 3);
    if (r() < 0.5) { const gx = c * x + 1, v = a * gx + b;
      return { q: `$f(x) = ${P([a, b])}$ and $g(x) = ${P([c, 1])}$. Find $fg(${x})$.`, how: one, nums: [v], a: String(v), sol: [`g(${x}) = ${gx}`, `f(${gx}) = ${v}`] }; }
    return { q: `$f(x) = ${P([a, b])}$. Find $f^{-1}(x)$.`, how: ex(), expr: `(x-(${b}))/${a}`, a: `\\dfrac{x ${b < 0 ? '+' : '-'} ${Math.abs(b)}}{${a}}`, sol: [`y = ${P([a, b])} \\Rightarrow x = ${P([a, b], 'y')}`, `y = \\dfrac{x ${b < 0 ? '+' : '-'} ${Math.abs(b)}}{${a}}`] };
  };
  G['ig-lines'] = (r) => {
    const x1 = r.int(-6, 6), y1 = r.int(-6, 6), x2 = x1 + r.nz(-6, 6), y2 = y1 + r.nz(-6, 6), m = (y2 - y1) / (x2 - x1), mode = r.int(0, 2);
    if (mode === 0) return { q: `Find the gradient of the line through $(${x1}, ${y1})$ and $(${x2}, ${y2})$.`, how: one, nums: [m], a: F(y2 - y1, x2 - x1), sol: [`m = \\dfrac{${y2} - ${y1}}{${x2} - ${x1}} = ${F(y2 - y1, x2 - x1)}`] };
    if (mode === 1) return { q: `Find the length of the line segment from $(${x1}, ${y1})$ to $(${x2}, ${y2})$, to 3 significant figures.`, how: sf3, nums: [Math.hypot(x2 - x1, y2 - y1)], tol: 0.005, a: EL.sig(Math.hypot(x2 - x1, y2 - y1), 3) + '', sol: [`\\sqrt{(${x2 - x1})^2 + (${y2 - y1})^2} = \\sqrt{${(x2 - x1) ** 2 + (y2 - y1) ** 2}}`] };
    return { q: `A line has gradient $${F(y2 - y1, x2 - x1)}$. Find the gradient of a line perpendicular to it.`, how: one, nums: [-1 / m], a: F(-(x2 - x1), y2 - y1), sol: [`m_2 = -\\dfrac{1}{m_1} = ${F(-(x2 - x1), y2 - y1)}`] };
  };
  G['ig-similar'] = (r) => {
    const a = r.int(2, 5), b = r.int(a + 1, 9), V = r.int(2, 30) * a ** 3;
    return { q: `Two similar solids have surface areas $${a * a}\\ \\text{cm}^2$ and $${b * b}\\ \\text{cm}^2$. The smaller has volume $${V}\\ \\text{cm}^3$. Find the volume of the larger.`, how: one, nums: [V * (b / a) ** 3], tol: 1e-4, a: rd(V * (b / a) ** 3, 3) + '',
      sol: [`\\text{area ratio } ${a * a} : ${b * b} \\Rightarrow \\text{length ratio } ${a} : ${b}`, `\\text{volume ratio } ${a ** 3} : ${b ** 3}`, `V = ${V} \\times \\dfrac{${b ** 3}}{${a ** 3}} = ${rd(V * (b / a) ** 3, 3)}`] };
  };
  G['ig-angles'] = (r) => {
    const n = r.pick([5, 6, 8, 9, 10, 12, 15, 18, 20]);
    return r() < 0.5 ? { q: `Find the size of one interior angle of a regular polygon with $${n}$ sides.`, how: one, nums: [180 - 360 / n], a: `${180 - 360 / n}^\\circ`, sol: [`\\text{exterior} = 360 \\div ${n} = ${360 / n}^\\circ`, `\\text{interior} = 180 - ${360 / n} = ${180 - 360 / n}^\\circ`] }
      : { q: `Each exterior angle of a regular polygon is $${360 / n}^\\circ$. How many sides does it have?`, how: one, nums: [n], a: String(n), sol: [`n = 360 \\div ${360 / n} = ${n}`] };
  };
  G['ig-circles'] = (r) => {
    const x = r.int(20, 80), mode = r.int(0, 1);
    return mode ? { q: `$ABCD$ is a cyclic quadrilateral with angle $A = ${x + 40}^\\circ$. Find angle $C$.`, how: one, nums: [140 - x], a: `${140 - x}^\\circ`, sol: [`\\text{Opposite angles of a cyclic quadrilateral add to } 180^\\circ`, `C = 180 - ${x + 40} = ${140 - x}^\\circ`] }
      : { q: `The angle at the circumference subtended by an arc is $${x}^\\circ$. Find the angle at the centre subtended by the same arc.`, how: one, nums: [2 * x], a: `${2 * x}^\\circ`, sol: [`\\text{The angle at the centre is twice the angle at the circumference: } ${2 * x}^\\circ`] };
  };
  G['ig-area'] = (r) => {
    const rr = r.int(3, 15), th = r.pick([30, 40, 45, 60, 72, 80, 100, 120, 135, 150]), area = r() < 0.5;
    const v = area ? (th / 360) * Math.PI * rr * rr : (th / 360) * 2 * Math.PI * rr + 2 * rr;
    return { q: `A sector has radius $${rr}$ cm and angle $${th}^\\circ$. Find its ${area ? 'area' : 'perimeter'}, to 3 significant figures.`, how: sf3, nums: [v], tol: 0.005, a: EL.sig(v, 3) + (area ? '\\ \\text{cm}^2' : '\\ \\text{cm}'),
      sol: area ? [`\\dfrac{${th}}{360} \\times \\pi \\times ${rr}^2 = ${EL.sig(v, 4)}`] : [`\\text{arc} = \\dfrac{${th}}{360} \\times 2\\pi \\times ${rr} = ${EL.sig(v - 2 * rr, 4)}`, `\\text{perimeter} = \\text{arc} + 2 \\times ${rr} = ${EL.sig(v, 4)}`] };
  };
  G['ig-volume'] = (r) => {
    const rr = r.int(2, 9), h = r.int(4, 15), k = r.int(0, 2);
    const v = [Math.PI * rr * rr * h, (Math.PI * rr * rr * h) / 3, (4 / 3) * Math.PI * rr ** 3][k];
    return { q: ['A cylinder', 'A cone', 'A sphere'][k] + ` has radius $${rr}$ cm${k < 2 ? ` and height $${h}$ cm` : ''}. Find its volume to 3 significant figures.`, how: sf3, nums: [v], tol: 0.005, a: EL.sig(v, 3) + '\\ \\text{cm}^3',
      sol: [[`V = \\pi r^2 h`, `V = \\tfrac13\\pi r^2 h`, `V = \\tfrac43\\pi r^3`][k], `= ${EL.sig(v, 4)}`] };
  };
  G['ig-pyth'] = (r) => {
    const a = r.int(3, 12), b = r.int(3, 12);
    return r() < 0.5 ? { q: `A right-angled triangle has shorter sides $${a}$ cm and $${b}$ cm. Find the hypotenuse to 3 significant figures.`, how: sf3, nums: [Math.hypot(a, b)], tol: 0.005, a: EL.sig(Math.hypot(a, b), 3) + '', sol: [`c = \\sqrt{${a}^2 + ${b}^2} = \\sqrt{${a * a + b * b}}`] }
      : { q: `In a right-angled triangle the side opposite angle $\\theta$ is $${a}$ cm and the adjacent side is $${b}$ cm. Find $\\theta$ in degrees, to 1 decimal place.`, how: dp(1), nums: [Math.atan(a / b) / deg], tol: 0.06, a: rd(Math.atan(a / b) / deg, 1) + '^\\circ', sol: [`\\tan\\theta = \\dfrac{${a}}{${b}}`, `\\theta = \\tan^{-1}\\left(\\dfrac{${a}}{${b}}\\right) = ${rd(Math.atan(a / b) / deg, 1)}^\\circ`] };
  };
  G['ig-trigfun'] = (r) => {
    const [fn, k, a] = r.pick([['\\sin', '\\tfrac12', 30], ['\\sin', '\\tfrac{\\sqrt3}{2}', 60], ['\\cos', '\\tfrac12', 60], ['\\cos', '\\tfrac{\\sqrt2}{2}', 45], ['\\sin', '-\\tfrac12', -30], ['\\cos', '-\\tfrac12', 120]]);
    const s = fn === '\\sin' ? [a < 0 ? 180 - a : a, a < 0 ? 360 + a : 180 - a] : [a, 360 - a];
    return { q: `Solve $${fn} x = ${k}$ for $0^\\circ \\le x \\le 360^\\circ$.`, how: 'Type both angles in degrees, separated by a comma.', nums: s, a: s.map((v) => v + '^\\circ').join(',\\ '),
      sol: [`\\text{Principal value } ${a}^\\circ`, fn === '\\sin' ? `\\text{Use symmetry: } x \\text{ and } 180^\\circ - x` : `\\text{Use symmetry: } x \\text{ and } 360^\\circ - x`, `x = ${s.join('^\\circ,\\ ')}^\\circ`] };
  };
  G['ig-sincos'] = (r) => {
    const b = r.int(4, 12), c = r.int(4, 12), A = r.int(25, 130), mode = r.int(0, 1);
    if (mode) return { q: `In triangle $ABC$, $b = ${b}$ cm, $c = ${c}$ cm and $A = ${A}^\\circ$. Find its area to 3 significant figures.`, how: sf3, nums: [0.5 * b * c * Math.sin(A * deg)], tol: 0.005, a: EL.sig(0.5 * b * c * Math.sin(A * deg), 3) + '', sol: [`\\text{Area} = \\tfrac12 \\times ${b} \\times ${c} \\times \\sin ${A}^\\circ`] };
    const a = Math.sqrt(b * b + c * c - 2 * b * c * Math.cos(A * deg));
    return { q: `In triangle $ABC$, $b = ${b}$ cm, $c = ${c}$ cm and $A = ${A}^\\circ$. Find $a$ to 3 significant figures.`, how: sf3, nums: [a], tol: 0.005, a: EL.sig(a, 3) + '', sol: [`a^2 = ${b}^2 + ${c}^2 - 2(${b})(${c})\\cos ${A}^\\circ = ${EL.sig(a * a, 5)}`, `a = ${EL.sig(a, 4)}`] };
  };
  G['ig-3d'] = (r) => {
    const a = r.int(3, 10), b = r.int(3, 10), c = r.int(3, 10);
    return { q: `A cuboid measures $${a} \\times ${b} \\times ${c}$ cm. Find the length of its space diagonal, to 3 significant figures.`, how: sf3, nums: [Math.sqrt(a * a + b * b + c * c)], tol: 0.005, a: EL.sig(Math.sqrt(a * a + b * b + c * c), 3) + '', sol: [`d = \\sqrt{${a}^2 + ${b}^2 + ${c}^2} = \\sqrt{${a * a + b * b + c * c}}`] };
  };
  G['ig-vectors'] = (r) => {
    const x = r.nz(-9, 9), y = r.nz(-9, 9), p = r.nz(-5, 5), q = r.nz(-5, 5), k = r.nz(-3, 3);
    return r() < 0.5 ? { q: `Find $\\left|\\begin{pmatrix} ${x} \\\\ ${y} \\end{pmatrix}\\right|$ to 3 significant figures.`, how: sf3, nums: [Math.hypot(x, y)], tol: 0.005, a: EL.sig(Math.hypot(x, y), 3) + '', sol: [`\\sqrt{${x}^2 + ${y}^2} = \\sqrt{${x * x + y * y}}`] }
      : { q: `$\\mathbf a = \\begin{pmatrix} ${x} \\\\ ${y} \\end{pmatrix}$ and $\\mathbf b = \\begin{pmatrix} ${p} \\\\ ${q} \\end{pmatrix}$. Find $\\mathbf a ${k < 0 ? '-' : '+'} ${Math.abs(k)}\\mathbf b$. Type the two components.`, how: 'Type the top then the bottom component, separated by a comma.', ordered: true, nums: [x + k * p, y + k * q], a: `\\begin{pmatrix} ${x + k * p} \\\\ ${y + k * q} \\end{pmatrix}`, sol: [`\\begin{pmatrix} ${x} ${k * p < 0 ? '-' : '+'} ${Math.abs(k * p)} \\\\ ${y} ${k * q < 0 ? '-' : '+'} ${Math.abs(k * q)} \\end{pmatrix}`] };
  };
  G['ig-transform'] = (r) => {
    const x = r.int(-6, 6), y = r.int(-6, 6), k = r.pick([2, 3, -1, -2, 0.5]);
    return { q: `The point $(${x}, ${y})$ is enlarged with centre $(0, 0)$ and scale factor $${k}$. Find the image. Type its coordinates.`, how: 'Type x, y separated by a comma.', ordered: true, nums: [k * x, k * y], a: `(${k * x}, ${k * y})`, sol: [`\\text{Multiply each coordinate by } ${k}`] };
  };
  G['ig-prob'] = (r) => {
    const p = r.int(5, 45) / 100, n = r.pick([50, 80, 120, 200, 300, 400]);
    return r() < 0.5 ? { q: `The probability that a spinner lands on red is $${p}$. Find the probability that it does not land on red.`, how: one, nums: [1 - p], a: rd(1 - p, 2) + '', sol: [`1 - ${p} = ${rd(1 - p, 2)}`] }
      : { q: `The probability of an event is $${p}$. How many times would you expect it in $${n}$ trials?`, how: one, nums: [p * n], a: rd(p * n, 2) + '', sol: [`np = ${n} \\times ${p} = ${rd(p * n, 2)}`] };
  };
  G['ig-combined'] = (r) => {
    const R0 = r.int(3, 8), B = r.int(2, 7), N = R0 + B, rep = r() < 0.5;
    const v = rep ? (R0 / N) ** 2 : (R0 * (R0 - 1)) / (N * (N - 1));
    return { q: `A bag has $${R0}$ red and $${B}$ blue beads. Two are taken at random ${rep ? 'with' : 'without'} replacement. Find the probability that both are red.`, how: one, nums: [v], tol: 1e-4, a: rep ? F(R0 * R0, N * N) : F(R0 * (R0 - 1), N * (N - 1)),
      sol: [rep ? `\\dfrac{${R0}}{${N}} \\times \\dfrac{${R0}}{${N}} = ${F(R0 * R0, N * N)}` : `\\dfrac{${R0}}{${N}} \\times \\dfrac{${R0 - 1}}{${N - 1}} = ${F(R0 * (R0 - 1), N * (N - 1))}`] };
  };
  G['ig-averages'] = (r) => {
    const xs = [0, 1, 2, 3, 4], fs = xs.map(() => r.int(1, 12)), sf = fs.reduce((a, b) => a + b), sfx = xs.reduce((a, x, i) => a + x * fs[i], 0);
    return { q: `The number of pets owned by some students: ${xs.map((x, i) => `$${x}$ pets: $${fs[i]}$`).join(', ')}. Find the mean number of pets, to 3 significant figures.`, how: sf3, nums: [sfx / sf], tol: 0.005, a: EL.sig(sfx / sf, 3) + '',
      sol: [`\\sum fx = ${sfx},\\quad \\sum f = ${sf}`, `\\bar x = \\dfrac{${sfx}}{${sf}} = ${EL.sig(sfx / sf, 4)}`] };
  };
  G['ig-charts'] = (r) => {
    const f = r.int(5, 40), tot = r.pick([60, 72, 90, 120, 180]);
    return { q: `In a pie chart of $${tot}$ people, a category has $${Math.min(f, tot - 1)}$ people. Find the angle of its sector.`, how: one, nums: [(Math.min(f, tot - 1) / tot) * 360], tol: 1e-3, a: rd((Math.min(f, tot - 1) / tot) * 360, 2) + '^\\circ', sol: [`\\dfrac{${Math.min(f, tot - 1)}}{${tot}} \\times 360^\\circ`] };
  };
  G['ig-cumfreq'] = (r) => {
    const n = r.pick([40, 60, 80, 100, 120, 200]);
    return { q: `A cumulative frequency curve shows $${n}$ values. At what cumulative frequency do you read the upper quartile?`, how: one, nums: [(3 * n) / 4], a: String((3 * n) / 4), sol: [`\\tfrac34 \\times ${n} = ${(3 * n) / 4}`] };
  };
  G['ig-histo'] = (r) => {
    const w = r.pick([5, 10, 20, 25, 40]), f = r.int(3, 60);
    return { q: `A class $${w * 2} < x \\le ${w * 3}$ has frequency $${f}$. Find its frequency density.`, how: one, nums: [f / w], tol: 1e-4, a: rd(f / w, 3) + '', sol: [`\\text{width} = ${w}`, `\\dfrac{${f}}{${w}} = ${rd(f / w, 3)}`] };
  };

  /* ---------- Book II ---------- */
  G['ma-algebra'] = (r) => {
    const a = r.int(1, 4), c = r.int(1, 9);
    return { q: `$${a}x^2 + kx + ${c} = 0$ has equal roots. Find the possible values of $k$ (to 3 s.f. if not exact).`, how: nums, nums: [Math.sqrt(4 * a * c), -Math.sqrt(4 * a * c)], tol: 0.005, a: `k = \\pm ${Number.isInteger(Math.sqrt(4 * a * c)) ? Math.sqrt(4 * a * c) : `\\sqrt{${4 * a * c}}`}`,
      sol: [`b^2 - 4ac = 0`, `k^2 - 4(${a})(${c}) = 0 \\Rightarrow k^2 = ${4 * a * c}`, `k = \\pm\\sqrt{${4 * a * c}}`] };
  };
  G['ma-ineq'] = (r) => {
    const p = r.int(-6, 2), q = r.int(p + 1, 8);
    return { q: `Solve $${P([1, -(p + q), p * q])} < 0$. The answer is $a < x < b$; type $a$ and $b$.`, how: 'Type a, b separated by a comma.', nums: [p, q], ordered: true, a: `${p} < x < ${q}`,
      sol: [`(x ${p < 0 ? '+' : '-'} ${Math.abs(p)})(x ${q < 0 ? '+' : '-'} ${Math.abs(q)}) < 0`, `\\text{The parabola is below the axis between its roots: } ${p} < x < ${q}`] };
  };
  G['ma-poly'] = (r) => {
    const s = r.nz(-3, 3), b = r.int(-5, 5), c = r.int(-9, 9), d = r.int(-9, 9), a = -(s ** 3 + b * s * s + d) / s;
    if (!Number.isInteger(a)) return G['ma-poly'](r);
    return { q: `$(x ${s < 0 ? '+' : '-'} ${Math.abs(s)})$ is a factor of $f(x) = x^3 ${b < 0 ? '-' : '+'} ${Math.abs(b)}x^2 + ax ${d < 0 ? '-' : '+'} ${Math.abs(d)}$. Find $a$.`, how: one, nums: [a], a: `a = ${a}`, sol: [`f(${s}) = 0`, `${s ** 3} + ${b * s * s} + ${s}a + ${d} = 0`, `a = ${a}`] };
  };
  G['ma-graphs'] = (r) => {
    const a = r.int(-5, 5), b = r.int(-5, 5), x0 = r.int(-4, 4), y0 = r.int(-6, 6);
    return { q: `The curve $y = f(x)$ has a maximum at $(${x0}, ${y0})$. Find the maximum of $y = f(x ${a < 0 ? '-' : '+'} ${Math.abs(a)}) ${b < 0 ? '-' : '+'} ${Math.abs(b)}$. Type its coordinates.`, how: 'Type x, y separated by a comma.', ordered: true, nums: [x0 - a, y0 + b], a: `(${x0 - a}, ${y0 + b})`,
      sol: [`f(x + a) \\text{ moves left by } a;\\ +b \\text{ moves up by } b`, `(${x0} - (${a}),\\ ${y0} + (${b})) = (${x0 - a}, ${y0 + b})`] };
  };
  G['ma-functions'] = (r) => {
    const a = r.int(2, 5), b = r.int(1, 7);
    return { q: `$f(x) = \\dfrac{${a}}{x - ${b}}$, $x \\ne ${b}$. Find $f^{-1}(x)$.`, how: ex(), expr: `${a}/x+${b}`, a: `\\dfrac{${a}}{x} + ${b}`, sol: [`y = \\dfrac{${a}}{x - ${b}} \\Rightarrow x - ${b} = \\dfrac{${a}}{y}`, `f^{-1}(x) = \\dfrac{${a}}{x} + ${b}`] };
  };
  G['ma-partial'] = (r) => {
    const p = r.nz(-4, 4), q = r.nz(-4, 4), A = r.nz(-5, 5), B = r.nz(-5, 5); if (p === q) return G['ma-partial'](r);
    /* A/(x-p) + B/(x-q) = ((A+B)x - (Aq + Bp)) / ((x-p)(x-q)) */
    return { q: `Write $\\dfrac{${P([A + B, -(A * q + B * p)])}}{(x ${p < 0 ? '+' : '-'} ${Math.abs(p)})(x ${q < 0 ? '+' : '-'} ${Math.abs(q)})}$ as $\\dfrac{A}{x ${p < 0 ? '+' : '-'} ${Math.abs(p)}} + \\dfrac{B}{x ${q < 0 ? '+' : '-'} ${Math.abs(q)}}$. Type $A$ then $B$.`, how: 'Type A, B separated by a comma.', ordered: true, nums: [A, B], a: `A = ${A},\\ B = ${B}`,
      sol: [`\\text{Cover-up at } x = ${p}: A = ${A}`, `\\text{at } x = ${q}: B = ${B}`] };
  };
  G['ma-coord'] = (r) => {
    const a = r.int(-6, 6), b = r.int(-6, 6), rr = r.int(1, 9), D = -2 * a, E = -2 * b, Fc = a * a + b * b - rr * rr;
    return { q: `Find the centre and radius of the circle $x^2 + y^2 ${D < 0 ? '-' : '+'} ${Math.abs(D)}x ${E < 0 ? '-' : '+'} ${Math.abs(E)}y ${Fc < 0 ? '-' : '+'} ${Math.abs(Fc)} = 0$. Type the centre's coordinates, then the radius.`, how: 'Type a, b, r separated by commas.', ordered: true, nums: [a, b, rr], a: `(${a}, ${b}),\\ r = ${rr}`,
      sol: [`(x ${a < 0 ? '+' : '-'} ${Math.abs(a)})^2 + (y ${b < 0 ? '+' : '-'} ${Math.abs(b)})^2 = ${rr * rr}`, `\\text{centre } (${a}, ${b}),\\ r = ${rr}`] };
  };
  G['ma-param'] = (r) => {
    const a = r.int(2, 5), b = r.int(1, 4);
    return { q: `A curve has $x = ${a}t$, $y = t^2 + ${b}$. Find the Cartesian equation in the form $y = f(x)$.`, how: ex(), expr: `x^2/${a * a}+${b}`, a: `y = \\dfrac{x^2}{${a * a}} + ${b}`, sol: [`t = \\dfrac{x}{${a}}`, `y = \\left(\\dfrac{x}{${a}}\\right)^2 + ${b}`] };
  };
  G['ma-binomial'] = (r) => {
    const n = r.int(4, 8), b = r.nz(-3, 3), k = r.int(2, 3), C = [1, n, (n * (n - 1)) / 2, (n * (n - 1) * (n - 2)) / 6][k], v = C * b ** k;
    return { q: `Find the coefficient of $x^${k}$ in the expansion of $(1 ${b < 0 ? '-' : '+'} ${Math.abs(b)}x)^{${n}}$.`, how: one, nums: [v], a: String(v), sol: [`\\binom{${n}}{${k}}(${b}x)^{${k}} = ${C} \\times ${b ** k}x^{${k}}`, `= ${v}x^{${k}}`] };
  };
  G['ma-series'] = (r) => {
    if (r() < 0.5) { const a = r.int(-10, 20), d = r.nz(-4, 6), n = r.int(10, 40), S = (n / 2) * (2 * a + (n - 1) * d);
      return { q: `An arithmetic series has first term $${a}$ and common difference $${d}$. Find the sum of the first $${n}$ terms.`, how: one, nums: [S], a: String(S), sol: [`S_n = \\tfrac{n}{2}(2a + (n-1)d)`, `= \\tfrac{${n}}{2}(${2 * a} + ${(n - 1) * d}) = ${S}`] }; }
    const a = r.int(2, 30), rr = r.pick([0.5, 0.25, 0.2, -0.5, 0.75, 0.4]);
    return { q: `A geometric series has first term $${a}$ and common ratio $${rr}$. Find its sum to infinity.`, how: one, nums: [a / (1 - rr)], tol: 1e-4, a: rd(a / (1 - rr), 4) + '', sol: [`S_\\infty = \\dfrac{a}{1 - r} = \\dfrac{${a}}{1 - (${rr})} = ${rd(a / (1 - rr), 4)}`] };
  };
  G['ma-trigratio'] = (r) => G['ig-sincos'](r);
  G['ma-trig1'] = (r) => {
    /* solve sin(kx) = c or cos(kx) = c on 0 ≤ x < 360 */
    const k = r.pick([1, 1, 2]), sin = r() < 0.5, [c, tex] = r.pick([[0.5, '\\tfrac12'], [Math.sqrt(3) / 2, '\\tfrac{\\sqrt3}{2}'], [Math.SQRT1_2, '\\tfrac{\\sqrt2}{2}'], [-0.5, '-\\tfrac12']]);
    const p = (sin ? Math.asin(c) : Math.acos(c)) / deg, base = sin ? [p, 180 - p] : [p, 360 - p], xs = [];
    for (let j = 0; j < k; j++) base.forEach((b) => { const v = ((b % 360) + 360) % 360 + 360 * j; xs.push(rd(v / k, 6)); });
    const sol = [...new Set(xs.map((v) => rd(v, 4)))].sort((a, b) => a - b);
    const kx = k === 1 ? 'x' : '2x';
    return { q: `Solve $\\${sin ? 'sin' : 'cos'} ${kx} = ${tex}$ for $0^\\circ \\le x < 360^\\circ$.`, how: 'Type every solution in degrees, separated by commas.', nums: sol, tol: 0.01, a: sol.map((v) => v + '^\\circ').join(',\\ '),
      sol: [`\\text{Principal value: } ${kx} = ${rd(p, 2)}^\\circ`, sin ? `\\text{Second value: } 180^\\circ - ${rd(p, 2)}^\\circ` : `\\text{Second value: } 360^\\circ - ${rd(p, 2)}^\\circ`].concat(k === 2 ? ['\\text{Add } 360^\\circ \\text{ to each (since } 0^\\circ \\le 2x < 720^\\circ\\text{), then halve}'] : []).concat([`x = ${sol.join('^\\circ,\\ ')}^\\circ`]) };
  };
  G['ma-radians'] = (r) => {
    const rr = r.int(3, 12), th = r.int(3, 25) / 10, area = r() < 0.5;
    return { q: `A sector has radius $${rr}$ cm and angle $${th}$ radians. Find its ${area ? 'area' : 'arc length'}.`, how: one, nums: [area ? 0.5 * rr * rr * th : rr * th], tol: 1e-4, a: rd(area ? 0.5 * rr * rr * th : rr * th, 3) + '', sol: [area ? `A = \\tfrac12 r^2\\theta = \\tfrac12(${rr})^2(${th})` : `s = r\\theta = ${rr} \\times ${th}`] };
  };
  G['ma-trig2'] = (r) => {
    const a = r.int(1, 9), b = r.int(1, 9), R0 = Math.hypot(a, b), al = Math.atan2(b, a) / deg;
    return { q: `Write $${a}\\cos\\theta + ${b}\\sin\\theta$ in the form $R\\cos(\\theta - \\alpha)$, $R > 0$, $0^\\circ < \\alpha < 90^\\circ$. Type $R$ then $\\alpha$ in degrees (3 s.f.).`, how: 'Type R, α separated by a comma, to 3 s.f.', ordered: true, nums: [R0, al], tol: 0.01, a: `R = ${EL.sig(R0, 3)},\\ \\alpha = ${EL.sig(al, 3)}^\\circ`,
      sol: [`R = \\sqrt{${a}^2 + ${b}^2} = \\sqrt{${a * a + b * b}}`, `\\tan\\alpha = \\dfrac{${b}}{${a}} \\Rightarrow \\alpha = ${EL.sig(al, 4)}^\\circ`] };
  };
  G['ma-explog'] = (r) => {
    const a = r.int(2, 9), b = r.int(2, 30), k = r.int(2, 5);
    return r() < 0.5 ? { q: `Solve $${a}^x = ${b}$, giving $x$ to 3 significant figures.`, how: sf3, nums: [Math.log(b) / Math.log(a)], tol: 0.005, a: EL.sig(Math.log(b) / Math.log(a), 3) + '', sol: [`x = \\dfrac{\\ln ${b}}{\\ln ${a}}`, `= ${EL.sig(Math.log(b) / Math.log(a), 4)}`] }
      : { q: `Solve $e^{${k}x} = ${b}$, giving the exact answer as a decimal to 3 s.f.`, how: sf3, nums: [Math.log(b) / k], tol: 0.005, a: `\\tfrac{1}{${k}}\\ln ${b}`, sol: [`${k}x = \\ln ${b}`, `x = \\tfrac{1}{${k}}\\ln ${b} = ${EL.sig(Math.log(b) / k, 4)}`] };
  };
  G['ma-diff1'] = (r) => {
    const mode = r.int(0, 1);
    if (mode === 0) { const a = r.nz(-4, 4), n = r.pick([-2, -1, 0.5, 1.5, 3, 4]), b = r.nz(-6, 6);
      const tn = (v) => (Number.isInteger(v) ? v : F(v * 2, 2)), A = rd(a * n, 4);
      return { q: `Differentiate $y = ${a}x^{${tn(n)}} ${b < 0 ? '-' : '+'} ${Math.abs(b)}x$.`, how: ex(), expr: `${A}x^(${n - 1})+(${b})`, a: `${F(Math.round(a * n * 2), 2)}x^{${tn(n - 1)}} ${b < 0 ? '-' : '+'} ${Math.abs(b)}`,
        sol: [`\\dfrac{d}{dx}x^n = nx^{n-1}`, `\\dfrac{dy}{dx} = ${F(Math.round(a * n * 2), 2)}x^{${tn(n - 1)}} ${b < 0 ? '-' : '+'} ${Math.abs(b)}`] }; }
    const p = r.nz(-3, 3), q = r.int(-5, 5), x0 = r.int(-3, 3), m = 2 * x0 + p, y0 = x0 * x0 + p * x0 + q;
    return { q: `Find the equation of the tangent to $y = ${P([1, p, q])}$ at $x = ${x0}$, in the form $y = mx + c$.`, how: ex(), expr: `${m}x+(${y0 - m * x0})`, a: `y = ${P([m, y0 - m * x0])}`,
      sol: [`\\dfrac{dy}{dx} = 2x ${p < 0 ? '-' : '+'} ${Math.abs(p)} = ${m} \\text{ at } x = ${x0}`, `y_0 = ${y0}`, `y - ${y0} = ${m}(x - ${x0}) \\Rightarrow y = ${P([m, y0 - m * x0])}`] };
  };
  G['ma-diff2'] = (r) => {
    const a = r.nz(-4, 4), b = r.nz(-5, 5), n = r.int(2, 6), k = r.int(0, 2);
    if (k === 0) return { q: `Differentiate $y = (${P([a, b])})^{${n}}$.`, how: ex(), expr: `${n * a}*(${a}x+(${b}))^${n - 1}`, a: `${n * a}(${P([a, b])})^{${n - 1}}`, sol: [`\\text{Chain rule: } ${n}(${P([a, b])})^{${n - 1}} \\times ${a}`] };
    if (k === 1) return { q: `Differentiate $y = x^{${n}}e^{${a}x}$.`, how: ex(), expr: `${n}x^${n - 1}*e^(${a}x)+${a}x^${n}*e^(${a}x)`, a: `x^{${n - 1}}e^{${a}x}(${n} ${a < 0 ? '-' : '+'} ${Math.abs(a)}x)`, sol: [`\\text{Product rule: } u'v + uv'`, `${n}x^{${n - 1}}e^{${a}x} + ${a}x^{${n}}e^{${a}x}`] };
    return { q: `Differentiate $y = \\sin(${P([a, b])})$.`, how: ex(), expr: `${a}cos(${a}x+(${b}))`, a: `${a}\\cos(${P([a, b])})`, sol: [`\\text{Chain rule: } \\cos(${P([a, b])}) \\times ${a}`] };
  };
  G['ma-int1'] = (r) => {
    const a = r.nz(-3, 4), b = r.int(-5, 5), lo = r.int(-2, 1), hi = r.int(lo + 1, 4);
    const Fn = (x) => (a * x ** 3) / 3 + (b * x * x) / 2, v = Fn(hi) - Fn(lo);
    return { q: `Evaluate $\\displaystyle\\int_{${lo}}^{${hi}} (${P([a, b, 0])})\\,dx$.`, how: one, nums: [v], tol: 1e-4, a: rd(v, 4) + '', sol: [`\\left[\\tfrac{${a}}{3}x^3 + \\tfrac{${b}}{2}x^2\\right]_{${lo}}^{${hi}}`, `= ${rd(Fn(hi), 4)} - (${rd(Fn(lo), 4)}) = ${rd(v, 4)}`] };
  };
  G['ma-int2'] = (r) => {
    const k = r.int(1, 4);
    return { q: `Find $\\displaystyle\\int x e^{${k}x}\\,dx$. (Leave out $+c$.)`, how: ex(), expr: `x*e^(${k}x)/${k}-e^(${k}x)/${k * k}`, diffConst: true, a: `\\dfrac{x}{${k}}e^{${k}x} - \\dfrac{1}{${k * k}}e^{${k}x} + c`,
      sol: [`u = x,\\ \\dfrac{dv}{dx} = e^{${k}x} \\Rightarrow v = \\tfrac{1}{${k}}e^{${k}x}`, `\\int = \\tfrac{x}{${k}}e^{${k}x} - \\int \\tfrac{1}{${k}}e^{${k}x}dx`, `= \\tfrac{x}{${k}}e^{${k}x} - \\tfrac{1}{${k * k}}e^{${k}x} + c`] };
  };
  G['ma-numeric'] = (r) => {
    const c = r.int(2, 12), x0 = Math.round(Math.cbrt(c) * 10) / 10 || 1, x1 = x0 - (x0 ** 3 - c) / (3 * x0 * x0);
    return { q: `Apply one step of the Newton–Raphson method to $f(x) = x^3 - ${c}$, starting from $x_0 = ${x0}$. Give $x_1$ to 4 decimal places.`, how: dp(4), nums: [x1], tol: 6e-5, a: rd(x1, 4) + '', sol: [`f'(x) = 3x^2`, `x_1 = ${x0} - \\dfrac{${x0}^3 - ${c}}{3(${x0})^2} = ${rd(x1, 5)}`] };
  };
  G['ma-vectors'] = (r) => {
    const a = r.nz(-6, 6), b = r.nz(-6, 6), c = r.nz(-6, 6);
    return { q: `Find $|${a}\\mathbf i ${b < 0 ? '-' : '+'} ${Math.abs(b)}\\mathbf j ${c < 0 ? '-' : '+'} ${Math.abs(c)}\\mathbf k|$ to 3 significant figures.`, how: sf3, nums: [Math.sqrt(a * a + b * b + c * c)], tol: 0.005, a: EL.sig(Math.sqrt(a * a + b * b + c * c), 3) + '', sol: [`\\sqrt{${a}^2 + ${b}^2 + ${c}^2} = \\sqrt{${a * a + b * b + c * c}}`] };
  };
  G['ma-sampling'] = (r) => {
    const xs = Array.from({ length: 6 }, () => r.int(2, 20)), n = xs.length, m = xs.reduce((a, b) => a + b) / n, v = xs.reduce((a, x) => a + x * x, 0) / n - m * m;
    return { q: `Find the standard deviation of $${xs.join(',\\ ')}$ (treat as a population, $\\sigma^2 = \\frac{\\sum x^2}{n} - \\bar x^2$), to 3 s.f.`, how: sf3, nums: [Math.sqrt(v)], tol: 0.005, a: EL.sig(Math.sqrt(v), 3) + '', sol: [`\\bar x = ${rd(m, 4)}`, `\\sigma^2 = ${rd(v, 4)}`, `\\sigma = ${EL.sig(Math.sqrt(v), 4)}`] };
  };
  G['ma-prob'] = (r) => {
    const a = r.int(2, 6) / 10, b = r.int(2, 6) / 10, ab = rd(r.int(1, Math.round(Math.min(a, b) * 10) - 1 || 1) / 10, 2);
    return { q: `$P(A) = ${a}$, $P(B) = ${b}$, $P(A \\cap B) = ${ab}$. Find $P(A \\cup B)$.`, how: one, nums: [a + b - ab], a: rd(a + b - ab, 2) + '', sol: [`P(A \\cup B) = ${a} + ${b} - ${ab} = ${rd(a + b - ab, 2)}`] };
  };
  const C = (n, k) => { let v = 1; for (let i = 1; i <= k; i++) v = (v * (n - k + i)) / i; return v; };
  G['ma-binom'] = (r) => {
    const n = r.int(6, 20), p = r.pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.5]), k = r.int(1, Math.min(6, n - 1)), v = C(n, k) * p ** k * (1 - p) ** (n - k);
    return { q: `$X \\sim B(${n}, ${p})$. Find $P(X = ${k})$ to 4 decimal places.`, how: dp(4), nums: [v], tol: 6e-5, a: rd(v, 4) + '', sol: [`\\binom{${n}}{${k}}(${p})^{${k}}(${rd(1 - p, 2)})^{${n - k}} = ${rd(v, 5)}`] };
  };
  const Phi = (z) => { const t = 1 / (1 + 0.2316419 * Math.abs(z)), d = 0.3989423 * Math.exp((-z * z) / 2), p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274)))); return z > 0 ? 1 - p : p; };
  G['ma-normal'] = (r) => {
    const mu = r.int(20, 80), s = r.int(2, 12), x = mu + r.int(-2 * s, 2 * s), v = Phi((x - mu) / s);
    return { q: `$X \\sim N(${mu}, ${s * s})$. Find $P(X < ${x})$ to 4 decimal places.`, how: dp(4), nums: [v], tol: 2e-4, a: rd(v, 4) + '', sol: [`z = \\dfrac{${x} - ${mu}}{${s}} = ${rd((x - mu) / s, 4)}`, `P(Z < ${rd((x - mu) / s, 3)}) = ${rd(v, 4)}`] };
  };
  G['ma-corr'] = (r) => {
    const mu = r.int(40, 120), s0 = r.int(4, 15), n = r.pick([9, 16, 25, 36, 49, 64]), up = r() < 0.5, d = (r.int(5, 22) / 10) * (s0 / Math.sqrt(n)), xb = rd(mu + (up ? d : -d), 1);
    const z = (xb - mu) / (s0 / Math.sqrt(n)), pv = up ? 1 - Phi(z) : Phi(z);
    return { q: `$X \\sim N(\\mu, ${s0 * s0})$. A sample of $${n}$ has mean $${xb}$. Test $H_0: \\mu = ${mu}$ against $H_1: \\mu ${up ? '>' : '<'} ${mu}$: find the $p$-value $P(\\bar X ${up ? '\\ge' : '\\le'} ${xb})$ under $H_0$, to 4 decimal places.`, how: dp(4), nums: [pv], tol: 2e-4, a: rd(pv, 4) + '',
      sol: [`\\bar X \\sim N\\left(${mu}, \\tfrac{${s0 * s0}}{${n}}\\right)`, `z = \\dfrac{${xb} - ${mu}}{${s0}/\\sqrt{${n}}} = ${rd(z, 3)}`, `p = ${rd(pv, 4)}`] };
  };
  G['ma-hyp'] = (r) => {
    const n = r.int(8, 15), p = r.pick([0.2, 0.25, 0.3]), k = Math.round(n * p) + r.int(2, 4); let tail = 0; for (let i = k; i <= n; i++) tail += C(n, i) * p ** i * (1 - p) ** (n - i);
    return { q: `$H_0: p = ${p}$, $H_1: p > ${p}$. In $${n}$ trials there are $${k}$ successes. Find the $p$-value $P(X \\ge ${k})$ under $H_0$, to 4 decimal places.`, how: dp(4), nums: [tail], tol: 6e-5, a: rd(tail, 4) + '', sol: [`X \\sim B(${n}, ${p})`, `P(X \\ge ${k}) = 1 - P(X \\le ${k - 1}) = ${rd(tail, 4)}`] };
  };
  G['ma-kinematics'] = (r) => {
    const u = r.int(0, 15), a = r.nz(-3, 4), t = r.int(2, 10), mode = r.int(0, 1);
    return mode ? { q: `A particle starts with speed $${u}$ m/s and accelerates uniformly at $${a}$ m/s². Find its displacement after $${t}$ s.`, how: one, nums: [u * t + 0.5 * a * t * t], a: u * t + 0.5 * a * t * t + '\\ \\text{m}', sol: [`s = ut + \\tfrac12at^2 = ${u}(${t}) + \\tfrac12(${a})(${t})^2`] }
      : { q: `A particle has $u = ${u}$ m/s and $a = ${a}$ m/s². Find its velocity after $${t}$ s.`, how: one, nums: [u + a * t], a: u + a * t + '\\ \\text{m/s}', sol: [`v = u + at = ${u} + (${a})(${t}) = ${u + a * t}`] };
  };
  G['ma-forces'] = (r) => {
    const m1 = r.int(3, 9), m2 = r.int(1, m1 - 1), g = 9.8, a = ((m1 - m2) * g) / (m1 + m2), T = m2 * (g + a), tension = r() < 0.5;
    return { q: `Particles of mass $${m1}$ kg and $${m2}$ kg hang from the ends of a light inextensible string over a smooth pulley and are released from rest. Find ${tension ? 'the tension in the string' : 'their acceleration'} ($g = 9.8$), to 3 s.f.`, how: sf3, nums: [tension ? T : a], tol: 0.005, a: tension ? EL.sig(T, 3) + '\\ \\text{N}' : EL.sig(a, 3) + '\\ \\text{m/s}^2',
      sol: [`${m1}g - T = ${m1}a,\\quad T - ${m2}g = ${m2}a`, `\\text{Add: } ${m1 - m2}g = ${m1 + m2}a \\Rightarrow a = ${EL.sig(a, 4)}`].concat(tension ? [`T = ${m2}(g + a) = ${EL.sig(T, 4)}`] : []) };
  };
  G['ma-friction'] = (r) => {
    const m = r.int(2, 10), Fp = r.int(20, 80), mu = r.pick([0.1, 0.2, 0.25, 0.3]), g = 9.8, a = (Fp - mu * m * g) / m;
    return { q: `A box of mass $${m}$ kg is pulled along rough horizontal ground by a horizontal force of $${Fp}$ N. The coefficient of friction is $${mu}$. Find its acceleration ($g = 9.8$), to 3 s.f.`, how: sf3, nums: [a], tol: 0.005, a: EL.sig(a, 3) + '\\ \\text{m/s}^2', sol: [`R = ${m}g = ${rd(m * g, 2)}`, `F_r = ${mu} \\times ${rd(m * g, 2)} = ${rd(mu * m * g, 3)}`, `${Fp} - ${rd(mu * m * g, 3)} = ${m}a \\Rightarrow a = ${EL.sig(a, 4)}`] };
  };
  G['ma-projectiles'] = (r) => {
    const g = 9.8;
    if (r() < 0.5) { const u = r.int(4, 25), h = r.int(5, 60), t = Math.sqrt((2 * h) / g), x = u * t;
      return { q: `A ball is projected horizontally at $${u}$ m/s from the top of a cliff $${h}$ m high. Find how far from the foot of the cliff it lands ($g = 9.8$), to 3 s.f.`, how: sf3, nums: [x], tol: 0.005, a: EL.sig(x, 3) + '\\ \\text{m}',
        sol: [`\\text{Vertically: } ${h} = \\tfrac12(9.8)t^2 \\Rightarrow t = ${EL.sig(t, 4)}`, `\\text{Horizontally: } x = ${u} \\times ${EL.sig(t, 4)} = ${EL.sig(x, 4)}`] }; }
    const u = r.int(10, 40), al = r.pick([20, 30, 35, 40, 45, 50, 60]), H = (u * Math.sin(al * deg)) ** 2 / (2 * g), R0 = (u * u * Math.sin(2 * al * deg)) / g, range = r() < 0.5;
    return { q: `A particle is projected from level ground at $${u}$ m/s, at $${al}^\\circ$ above the horizontal. Find ${range ? 'its range' : 'its greatest height'} ($g = 9.8$), to 3 s.f.`, how: sf3, nums: [range ? R0 : H], tol: 0.005, a: EL.sig(range ? R0 : H, 3) + '\\ \\text{m}',
      sol: range ? [`T = \\dfrac{2u\\sin\\alpha}{g} = ${EL.sig((2 * u * Math.sin(al * deg)) / g, 4)}`, `R = (u\\cos\\alpha)T = ${EL.sig(R0, 4)}`] : [`\\text{At the top the vertical velocity is } 0`, `H = \\dfrac{(u\\sin\\alpha)^2}{2g} = ${EL.sig(H, 4)}`] };
  };
  G['ma-moments'] = (r) => {
    const L = r.int(4, 10), w = r.int(10, 60), x = r.int(1, L - 1), W = r.int(5, 40);
    /* uniform rod of weight w on supports at ends; load W at distance x from A. Reaction at B */
    const RB = (w * (L / 2) + W * x) / L;
    return { q: `A uniform rod $AB$ of length $${L}$ m and weight $${w}$ N rests horizontally on supports at $A$ and $B$. A load of $${W}$ N is $${x}$ m from $A$. Find the reaction at $B$, to 3 s.f.`, how: sf3, nums: [RB], tol: 0.005, a: EL.sig(RB, 3) + '\\ \\text{N}', sol: [`\\text{Moments about } A: R_B \\times ${L} = ${w} \\times ${L / 2} + ${W} \\times ${x}`, `R_B = ${EL.sig(RB, 4)}`] };
  };

  /* ---------- Book III ---------- */
  G['fm-complex1'] = (r) => {
    const a = r.nz(-5, 5), b = r.nz(-5, 5), c = r.nz(-5, 5), d = r.nz(-5, 5), k = r.int(0, 1);
    if (k) return { q: `Find $(${a} ${b < 0 ? '-' : '+'} ${Math.abs(b)}i)(${c} ${d < 0 ? '-' : '+'} ${Math.abs(d)}i)$. Type the real part, then the imaginary part.`, how: 'Type the real part, imaginary part separated by a comma.', sf: 3, ordered: true, nums: [a * c - b * d, a * d + b * c], a: `${a * c - b * d} ${a * d + b * c < 0 ? '-' : '+'} ${Math.abs(a * d + b * c)}i`, sol: [`= ${a * c} ${a * d < 0 ? '-' : '+'} ${Math.abs(a * d)}i ${b * c < 0 ? '-' : '+'} ${Math.abs(b * c)}i ${b * d < 0 ? '-' : '+'} ${Math.abs(b * d)}i^2`, `i^2 = -1 \\Rightarrow ${a * c - b * d} ${a * d + b * c < 0 ? '-' : '+'} ${Math.abs(a * d + b * c)}i`] };
    return { q: `Find the modulus and the argument (in radians, in $(-\\pi, \\pi]$) of $z = ${a} ${b < 0 ? '-' : '+'} ${Math.abs(b)}i$, both to 3 s.f.`, how: 'Type |z|, arg z separated by a comma.', sf: 3, ordered: true, nums: [Math.hypot(a, b), Math.atan2(b, a)], tol: 0.005, a: `|z| = ${EL.sig(Math.hypot(a, b), 3)},\\ \\arg z = ${EL.sig(Math.atan2(b, a), 3)}`,
      sol: [`|z| = \\sqrt{${a}^2 + ${b}^2}`, `\\text{Sketch: } z \\text{ is in quadrant } ${a > 0 ? (b > 0 ? 1 : 4) : b > 0 ? 2 : 3}`, `\\arg z = ${EL.sig(Math.atan2(b, a), 4)}`] };
  };
  G['fm-complex2'] = (r) => {
    const rr = r.int(1, 3), n = r.int(2, 6), th = r.pick([1, 2, 3, 4, 6]);
    const R0 = rr ** n, ang = (n * Math.PI) / th;
    return { q: `$z = ${rr}\\left(\\cos\\frac{\\pi}{${th}} + i\\sin\\frac{\\pi}{${th}}\\right)$. Use de Moivre to find $z^{${n}}$; type its real and imaginary parts (3 s.f.).`, how: 'Type the real part, imaginary part separated by a comma.', ordered: true, tol: 0.01, nums: [R0 * Math.cos(ang), R0 * Math.sin(ang)], a: `${R0}\\left(\\cos\\frac{${n}\\pi}{${th}} + i\\sin\\frac{${n}\\pi}{${th}}\\right)`,
      sol: [`z^{${n}} = ${rr}^{${n}}\\left(\\cos\\tfrac{${n}\\pi}{${th}} + i\\sin\\tfrac{${n}\\pi}{${th}}\\right)`, `= ${rd(R0 * Math.cos(ang), 3)} + ${rd(R0 * Math.sin(ang), 3)}i`] };
  };
  G['fm-matrices'] = (r) => {
    const a = r.int(-5, 5), b = r.int(-5, 5), c = r.int(-5, 5), d = r.int(-5, 5), D = a * d - b * c; if (!D) return G['fm-matrices'](r);
    return r() < 0.5 ? { q: `Find the determinant of $\\begin{pmatrix} ${a} & ${b} \\\\ ${c} & ${d} \\end{pmatrix}$.`, how: one, nums: [D], a: String(D), sol: [`ad - bc = (${a})(${d}) - (${b})(${c}) = ${D}`] }
      : { q: `A shape of area $5$ is transformed by $\\begin{pmatrix} ${a} & ${b} \\\\ ${c} & ${d} \\end{pmatrix}$. Find the area of the image.`, how: one, nums: [5 * Math.abs(D)], a: String(5 * Math.abs(D)), sol: [`\\det = ${D}`, `\\text{area} = 5 \\times |${D}| = ${5 * Math.abs(D)}`] };
  };
  G['fm-roots'] = (r) => {
    const b = r.int(-6, 6), c = r.int(-6, 6), d = r.int(-9, 9);
    return { q: `$\\alpha, \\beta, \\gamma$ are the roots of $z^3 ${b < 0 ? '-' : '+'} ${Math.abs(b)}z^2 ${c < 0 ? '-' : '+'} ${Math.abs(c)}z ${d < 0 ? '-' : '+'} ${Math.abs(d)} = 0$. Find $\\alpha^2 + \\beta^2 + \\gamma^2$.`, how: one, nums: [b * b - 2 * c], a: String(b * b - 2 * c), sol: [`\\sum\\alpha = ${-b},\\quad \\sum\\alpha\\beta = ${c}`, `\\sum\\alpha^2 = (${-b})^2 - 2(${c}) = ${b * b - 2 * c}`] };
  };
  G['fm-series'] = (r) => {
    const n = r.int(8, 30), k = r.int(0, 1);
    return k ? { q: `Evaluate $\\displaystyle\\sum_{r=1}^{${n}} r^2$.`, how: one, nums: [(n * (n + 1) * (2 * n + 1)) / 6], a: String((n * (n + 1) * (2 * n + 1)) / 6), sol: [`\\tfrac16 n(n+1)(2n+1) = \\tfrac16(${n})(${n + 1})(${2 * n + 1})`] }
      : { q: `Evaluate $\\displaystyle\\sum_{r=1}^{${n}} r^3$.`, how: one, nums: [(n * n * (n + 1) ** 2) / 4], a: String((n * n * (n + 1) ** 2) / 4), sol: [`\\tfrac14 n^2(n+1)^2 = \\tfrac14(${n})^2(${n + 1})^2`] };
  };
  G['fm-maclaurin'] = (r) => {
    const a = r.nz(-3, 3), k = r.int(2, 4), kind = r.int(0, 2), fact = [1, 1, 2, 6, 24][k], ax = a === 1 ? 'x' : a === -1 ? '-x' : a + 'x';
    let v, f, tex;
    if (kind === 0) { v = a ** k / fact; f = `e^{${ax}}`; tex = `\\dfrac{(${a})^{${k}}}{${k}!}`; }
    else if (kind === 1) { v = ((k % 2 ? 1 : -1) * a ** k) / k; f = `\\ln(1 ${a < 0 ? '-' : '+'} ${Math.abs(a) === 1 ? '' : Math.abs(a)}x)`; tex = `\\dfrac{(-1)^{${k + 1}}(${a})^{${k}}}{${k}}`; }
    else { const kk = 3; v = -(a ** kk) / 6; f = a < 0 ? `\\sin(${ax})` : `\\sin ${ax}`; return { q: `Find the coefficient of $x^3$ in the Maclaurin series of $${f}$.`, how: one, nums: [v], tol: 1e-6, a: F(-(a ** 3), 6), sol: [`\\sin u = u - \\tfrac{u^3}{3!} + \\cdots,\\ u = ${ax}`, `-\\tfrac{(${a})^3}{6} = ${F(-(a ** 3), 6)}`] }; }
    return { q: `Find the coefficient of $x^{${k}}$ in the Maclaurin series of $${f}$.`, how: one, nums: [v], tol: 1e-6, a: kind === 0 ? F(a ** k, fact) : F((k % 2 ? 1 : -1) * a ** k, k), sol: [kind === 0 ? `e^{u} = \\sum \\tfrac{u^r}{r!},\\ u = ${ax}` : `\\ln(1 + u) = u - \\tfrac{u^2}{2} + \\tfrac{u^3}{3} - \\cdots,\\ u = ${ax}`, `${tex} = ${kind === 0 ? F(a ** k, fact) : F((k % 2 ? 1 : -1) * a ** k, k)}`] };
  };
  G['fm-calc'] = (r) => {
    const mode = r.int(0, 2);
    if (mode === 0) { const k = r.int(2, 6); return { q: `Evaluate the improper integral $\\displaystyle\\int_0^{\\infty} e^{-${k}x}\\,dx$.`, how: one, nums: [1 / k], a: F(1, k), sol: [`\\int_0^t e^{-${k}x}dx = \\tfrac{1}{${k}}\\left(1 - e^{-${k}t}\\right)`, `\\text{As } t \\to \\infty:\\ \\tfrac{1}{${k}}`] }; }
    if (mode === 1) { const a = r.int(2, 6); return { q: `Find the mean value of $f(x) = x^2$ on the interval $[0, ${a}]$.`, how: one, nums: [(a * a) / 3], a: F(a * a, 3), sol: [`\\tfrac{1}{${a}}\\int_0^{${a}} x^2\\,dx = \\tfrac{1}{${a}} \\cdot \\tfrac{${a}^3}{3} = ${F(a * a, 3)}`] }; }
    const a = r.int(1, 5); return { q: `Evaluate $\\displaystyle\\int_0^{${a}} \\frac{1}{${a * a} + x^2}\\,dx$, to 4 decimal places.`, how: dp(4), nums: [Math.PI / (4 * a)], tol: 6e-5, a: `\\tfrac{\\pi}{${4 * a}}`, sol: [`\\left[\\tfrac{1}{${a}}\\arctan\\tfrac{x}{${a}}\\right]_0^{${a}} = \\tfrac{1}{${a}} \\cdot \\tfrac{\\pi}{4}`] };
  };
  G['fm-volumes'] = (r) => {
    const a = r.int(1, 4), h = r.int(1, 3);
    /* y = a sqrt(x) from 0 to h, rotated: V = pi ∫ a² x dx = pi a² h²/2 */
    return { q: `The region under $y = ${a}\\sqrt{x}$ from $x = 0$ to $x = ${h}$ is rotated $2\\pi$ about the $x$-axis. Find the volume (3 s.f.).`, how: sf3, nums: [(Math.PI * a * a * h * h) / 2], tol: 0.005, a: `${F(a * a * h * h, 2)}\\pi`, sol: [`V = \\pi\\int_0^{${h}} ${a * a}x\\,dx = \\pi\\left[\\tfrac{${a * a}}{2}x^2\\right]_0^{${h}} = ${F(a * a * h * h, 2)}\\pi`] };
  };
  G['fm-vectors'] = (r) => {
    const a = r.nz(-4, 4), b = r.nz(-4, 4), c = r.nz(-4, 4), d = r.int(-9, 9), x = r.int(-4, 4), y = r.int(-4, 4), z = r.int(-4, 4);
    const v = Math.abs(a * x + b * y + c * z - d) / Math.sqrt(a * a + b * b + c * c);
    return { q: `Find the distance from $(${x}, ${y}, ${z})$ to the plane $${a}x ${b < 0 ? '-' : '+'} ${Math.abs(b)}y ${c < 0 ? '-' : '+'} ${Math.abs(c)}z = ${d}$, to 3 s.f.`, how: sf3, nums: [v], tol: 0.005, a: EL.sig(v, 3) + '', sol: [`\\dfrac{|${a}(${x}) + ${b}(${y}) + ${c}(${z}) - ${d}|}{\\sqrt{${a * a + b * b + c * c}}}`] };
  };
  G['fm-polar'] = (r) => {
    const a = r.int(1, 5);
    return { q: `Find the area enclosed by the curve $r = ${a}(1 + \\cos\\theta)$, $0 \\le \\theta < 2\\pi$, to 3 s.f.`, how: sf3, nums: [1.5 * Math.PI * a * a], tol: 0.005, a: `${F(3 * a * a, 2)}\\pi`, sol: [`\\tfrac12\\int_0^{2\\pi} ${a * a}(1 + \\cos\\theta)^2 d\\theta`, `= \\tfrac{${a * a}}{2}\\left(2\\pi + 0 + \\pi\\right) = ${F(3 * a * a, 2)}\\pi`] };
  };
  G['fm-hyper'] = (r) => {
    const k = r.int(2, 9), x = Math.log(k + Math.sqrt(k * k - 1));
    return { q: `Solve $\\cosh x = ${k}$, giving both answers to 3 s.f.`, how: 'Type both values, separated by a comma.', sf: 3, nums: [x, -x], a: `x = \\pm\\ln(${k} + \\sqrt{${k * k - 1}})`, sol: [`x = \\pm\\operatorname{arcosh} ${k} = \\pm\\ln\\left(${k} + \\sqrt{${k * k - 1}}\\right) = \\pm ${EL.sig(x, 4)}`] };
  };
  G['fm-de'] = (r) => {
    const p = r.nz(-5, 4), q = r.nz(-5, 4); if (p === q) return G['fm-de'](r);
    return { q: `Find the roots of the auxiliary equation for $y'' ${-(p + q) < 0 ? '-' : '+'} ${Math.abs(p + q)}y' ${p * q < 0 ? '-' : '+'} ${Math.abs(p * q)}y = 0$.`, how: nums, nums: [p, q], a: `m = ${p},\\ ${q}`, sol: [`m^2 ${-(p + q) < 0 ? '-' : '+'} ${Math.abs(p + q)}m ${p * q < 0 ? '-' : '+'} ${Math.abs(p * q)} = 0`, `(m - ${p})(m - ${q}) = 0`, `y = Ae^{${p}x} + Be^{${q}x}`] };
  };
  G['fp1-tform'] = (r) => {
    const t = r.int(1, 4) / r.pick([2, 3, 1]);
    return { q: `If $t = \\tan\\frac{\\theta}{2} = ${rd(t, 4)}$, find $\\sin\\theta$ (3 s.f.).`, how: sf3, nums: [(2 * t) / (1 + t * t)], tol: 0.005, a: EL.sig((2 * t) / (1 + t * t), 3) + '', sol: [`\\sin\\theta = \\dfrac{2t}{1 + t^2}`] };
  };
  G['fp2-number'] = (r) => {
    const a = r.int(30, 400), b = r.int(20, 300);
    return { q: `Use Euclid’s algorithm to find $\\gcd(${a}, ${b})$.`, how: one, nums: [EL.gcd(a, b)], a: String(EL.gcd(a, b)), sol: [`\\text{Repeat } a = qb + r \\text{ with } (a, b) \\to (b, r) \\text{ until } r = 0`] };
  };
  G['fs1-poisson'] = (r) => {
    const l = r.pick([1.5, 2, 2.5, 3, 4]), k = r.int(0, 5), v = (Math.exp(-l) * l ** k) / [1, 1, 2, 6, 24, 120][k];
    return { q: `$X \\sim \\text{Po}(${l})$. Find $P(X = ${k})$ to 4 decimal places.`, how: dp(4), nums: [v], tol: 6e-5, a: rd(v, 4) + '', sol: [`\\dfrac{e^{-${l}}(${l})^{${k}}}{${k}!} = ${rd(v, 5)}`] };
  };
  G['fm1-coll1'] = (r) => {
    const m1 = r.int(1, 5), m2 = r.int(1, 5), u1 = r.int(2, 8), u2 = -r.int(0, 6), e = r.pick([0.2, 0.4, 0.5, 0.6]);
    /* v1 = (m1 u1 + m2 u2 - m2 e (u1-u2)) / (m1+m2), v2 = v1 + e(u1-u2) */
    const v1 = (m1 * u1 + m2 * u2 - m2 * e * (u1 - u2)) / (m1 + m2), v2 = v1 + e * (u1 - u2);
    return { q: `Spheres of mass $${m1}$ kg and $${m2}$ kg move towards each other at $${u1}$ m/s and $${-u2}$ m/s and collide directly, $e = ${e}$. Find their velocities after impact (3 s.f., taking the first sphere's original direction as positive).`, how: 'Type v₁, v₂ separated by a comma.', sf: 3, ordered: true, nums: [v1, v2], tol: 0.005, a: `v_1 = ${EL.sig(v1, 3)},\\ v_2 = ${EL.sig(v2, 3)}`,
      sol: [`\\text{Momentum: } ${m1}(${u1}) + ${m2}(${u2}) = ${m1}v_1 + ${m2}v_2`, `\\text{Restitution: } v_2 - v_1 = ${e}(${u1} - (${u2}))`] };
  };
  /* ================= generators for the lessons added with the full syllabuses ================= */
  const sg = (v) => (v === 0 ? '' : v < 0 ? `- ${Math.abs(v)}` : `+ ${v}`);
  const tm = (v, s, first) => (v === 0 ? '' : (first ? (v < 0 ? '-' : '') : v < 0 ? ' - ' : ' + ') + (Math.abs(v) === 1 && s ? '' : Math.abs(v)) + s);
  const sq = (v) => (v < 0 ? `(${v})` : String(v));
  const fracOf = (v) => { for (let d = 1; d <= 5000; d++) { const n = Math.round(v * d); if (Math.abs(n / d - v) < 1e-9) return F(n, d); } return String(rd(v, 5)); };
  const col = (v) => `\\begin{pmatrix} ${v.join(' \\\\ ')} \\end{pmatrix}`;
  const vec3 = (a, b, c) => (tm(a, '\\mathbf i', true) + tm(b, '\\mathbf j') + tm(c, '\\mathbf k')) || '\\mathbf 0';
  const cx = (a, b) => `${a}${tm(b, 'i')}`;
  const ex2 = (...ts) => { let s = '', f = true; ts.forEach(([v, sym]) => { if (!v) return; s += tm(v, sym, f); f = false; }); return s || '0'; };
  const th = (s) => String(s).replace(/\B(?=(\d{3})+(?!\d))/g, '\\,');
  const table = (head, rows) => `<table class="qt"><tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr>${rows.map((rw) => `<tr>${rw.map((c, i) => (i ? `<td>${c}</td>` : `<th>${c}</th>`)).join('')}</tr>`).join('')}</table>`;
  const poCdf = (l, k) => { let s = 0, t = Math.exp(-l); for (let i = 0; i <= k; i++) { s += t; t *= l / (i + 1); } return s; };
  const g = 9.8;

  /* ---------- IGCSE ---------- */
  G['ig-practical'] = (r) => {
    const v = r.int(4, 20) * 2, t1 = r.int(2, 10), t2 = r.int(5, 30), t3 = r.int(2, 12);
    if (r() < 0.6) { const d = 0.5 * v * t1 + v * t2 + 0.5 * v * t3;
      return { q: `A car starts from rest and accelerates uniformly to $${v}$ m/s in $${t1}$ s. It keeps this speed for $${t2}$ s, then slows uniformly to rest in $${t3}$ s. Find the total distance travelled.`, how: one, nums: [d], a: `${rd(d, 2)}\\ \\text{m}`,
        sol: [`\\text{Distance} = \\text{area under the speed–time graph}`, `\\tfrac12(${t1})(${v}) + ${t2}(${v}) + \\tfrac12(${t3})(${v}) = ${rd(d, 2)}`] }; }
    return { q: `A car starts from rest and accelerates uniformly to $${v}$ m/s in $${t1}$ s. Find its acceleration.`, how: one, nums: [v / t1], a: `${F(v, t1)}\\ \\text{m/s}^2`,
      sol: [`\\text{Acceleration} = \\text{gradient of the speed–time graph}`, `\\dfrac{${v}}{${t1}} = ${F(v, t1)}`] };
  };
  G['ig-lineq'] = (r) => {
    const m1 = r.nz(-4, 4), c1 = r.int(-5, 5), x1 = r.int(-5, 5), y1 = r.int(-6, 6), perp = r() < 0.6;
    const [p, q] = perp ? [-1, m1] : [m1, 1], cn = y1 * q - p * x1;
    const lin = (mp, mq, cp, cq) => { const m = mp / mq, c = cp / cq; let s = m === 1 ? 'x' : m === -1 ? '-x' : F(mp, mq) + 'x'; if (c !== 0) s += (c > 0 ? ' + ' : ' - ') + F(Math.abs(cp), Math.abs(cq)); return s; };
    return { q: `Find the equation of the line through $(${x1}, ${y1})$ that is ${perp ? 'perpendicular' : 'parallel'} to $y = ${lin(m1, 1, c1, 1)}$.`, how: 'Type the equation as y = …, e.g. y = -x/2 + 3.', expr: `(${p})/(${q})*x+(${cn})/(${q})`,
      a: `y = ${lin(p, q, cn, q)}`, sol: [perp ? `m = -\\dfrac{1}{${m1}} = ${F(-1, m1)}` : `m = ${m1} \\text{ (parallel lines have equal gradients)}`, `y - ${sq(y1)} = ${F(p, q)}(x - ${sq(x1)})`, `y = ${lin(p, q, cn, q)}`] };
  };
  G['ig-construct'] = (r) => {
    if (r() < 0.5) { const b = r.int(5, 355), back = (b + 180) % 360, f = (x) => String(x).padStart(3, '0');
      return { q: `The bearing of $B$ from $A$ is $${f(b)}^\\circ$. Find the bearing of $A$ from $B$.`, how: 'Type the bearing in degrees, e.g. 245.', nums: [back], a: `${f(back)}^\\circ`,
        sol: [`\\text{A back bearing differs by } 180^\\circ`, `${b} ${b < 180 ? '+' : '-'} 180 = ${back}`] }; }
    const sc = r.pick([10000, 20000, 25000, 50000, 100000]), cm = r.int(12, 95) / 10, km = (cm * sc) / 100000;
    return { q: `A map has a scale of $1 : ${th(sc)}$. Two towns are $${cm}$ cm apart on the map. Find the real distance between them in kilometres.`, how: one, nums: [km], a: `${rd(km, 4)}\\ \\text{km}`,
      sol: [`${cm} \\times ${th(sc)} = ${th(rd(cm * sc, 2))}\\ \\text{cm}`, `${th(rd(cm * sc, 2))} \\div ${th(100000)} = ${rd(km, 4)}\\ \\text{km}`] };
  };
  G['ig-condprob'] = (r) => {
    const bt = r.int(3, 12), bn = r.int(3, 12), gt = r.int(3, 12), gn = r.int(3, 12), girl = r() < 0.5;
    const tbl = table(['', 'Tennis', 'No tennis'], [['Boys', bt, bn], ['Girls', gt, gn]]), [num, den] = girl ? [gt, gt + gn] : [bt, bt + gt];
    return { q: `The table shows the members of a club.${tbl}A member is chosen at random. ${girl ? 'Given that the member is a girl, find the probability that she plays tennis.' : 'Given that the member plays tennis, find the probability that the member is a boy.'}`, how: one, nums: [num / den], a: F(num, den),
      sol: [girl ? `\\text{Restrict to the girls: } ${gt} + ${gn} = ${den}` : `\\text{Restrict to the tennis players: } ${bt} + ${gt} = ${den}`, `P = \\dfrac{${num}}{${den}}${F(num, den) === `\\tfrac{${num}}{${den}}` ? '' : ' = ' + F(num, den)}`] };
  };

  /* ---------- A Level ---------- */
  G['ma-quad'] = (r) => {
    const m = r.int(0, 2);
    if (m === 0) { const s = r.int(1, 9); return { q: `The equation $x^2 + kx + ${s * s} = 0$ has equal roots. Find the possible values of $k$.`, how: nums, nums: [2 * s, -2 * s], a: `k = \\pm ${2 * s}`,
      sol: [`\\text{Equal roots: } b^2 - 4ac = 0`, `k^2 - 4(${s * s}) = 0 \\Rightarrow k^2 = ${4 * s * s}`, `k = \\pm ${2 * s}`] }; }
    if (m === 1) { const p = r.nz(-6, 6), q = r.int(-12, 12), c = p * p + q;
      return { q: `Write $${P([1, 2 * p, c])}$ in the form $(x + p)^2 + q$. Type $p$ and then $q$.`, how: 'Type p and q in that order, separated by a comma.', nums: [p, q], ordered: true, a: `(x ${sg(p)})^2 ${sg(q)}`,
        sol: [`\\text{Half the coefficient of } x \\text{ is } ${p}`, `(x ${sg(p)})^2 = ${P([1, 2 * p, p * p])}`, `q = ${c} - ${p * p} = ${q}`] }; }
    const a = r.int(1, 3), p = r.nz(-5, 5), q = r.int(-9, 9);
    return { q: `Find the coordinates of the turning point of $y = ${P([a, -2 * a * p, a * p * p + q])}$.`, how: 'Type the x- and y-coordinates in that order, separated by a comma.', nums: [p, q], ordered: true, a: `(${p}, ${q})`,
      sol: [`y = ${a === 1 ? '' : a}(x ${sg(-p)})^2 ${sg(q)}`, `\\text{Turning point } (${p}, ${q})`] };
  };
  G['ma-circles'] = (r) => {
    const a = r.nz(-6, 6), b = r.nz(-6, 6), rad = r.int(2, 9);
    if (r() < 0.55) { const D = -2 * a, E = -2 * b, Fc = a * a + b * b - rad * rad;
      return { q: `A circle has equation $x^2 + y^2 ${tm(D, 'x')} ${tm(E, 'y')} ${sg(Fc)} = 0$. Find its centre and radius.`, how: 'Type the x-coordinate of the centre, its y-coordinate, then the radius, separated by commas.', nums: [a, b, rad], ordered: true, a: `(${a}, ${b}),\\ r = ${rad}`,
        sol: [`(x ${sg(-a)})^2 + (y ${sg(-b)})^2 = ${-Fc} + ${a * a} + ${b * b} = ${rad * rad}`, `\\text{Centre } (${a}, ${b}),\\ r = ${rad}`] }; }
    const k = r.int(1, 2), [dx, dy] = r.pick([[3, 4], [4, 3], [-3, 4], [3, -4], [-4, -3], [5, 12], [12, -5]]), px = a + dx * k, py = b + dy * k;
    return { q: `The point $(${px}, ${py})$ lies on the circle $(x ${sg(-a)})^2 + (y ${sg(-b)})^2 = ${(dx * dx + dy * dy) * k * k}$. Find the gradient of the tangent at this point.`, how: one, nums: [-dx / dy], a: F(-dx, dy),
      sol: [`\\text{Gradient of the radius} = \\dfrac{${py} - ${sq(b)}}{${px} - ${sq(a)}} = ${F(dy, dx)}`, `\\text{The tangent is perpendicular: } ${F(-dx, dy)}`] };
  };
  G['ma-spread'] = (r) => {
    if (r() < 0.4) { const a = r.int(10, 200), b = r.pick([2, 5, 10]), my = r.int(-50, 50) / 10, sy = r.int(5, 40) / 10, mx = a + b * my, sx = b * sy, which = r() < 0.5;
      return { q: `Data are coded using $y = \\dfrac{x - ${a}}{${b}}$. The coded data have mean $${my}$ and standard deviation $${sy}$. Find the ${which ? 'mean' : 'standard deviation'} of $x$.`, how: one, nums: [which ? mx : sx], tol: 1e-6, a: String(rd(which ? mx : sx, 4)),
        sol: which ? [`x = ${a} + ${b}y`, `\\bar x = ${a} + ${b}(${my}) = ${rd(mx, 4)}`] : [`\\text{Adding } ${a} \\text{ does not change the spread}`, `\\sigma_x = ${b} \\times ${sy} = ${rd(sx, 4)}`] }; }
    const n = r.int(8, 30), mean = r.int(20, 80) + r.int(0, 9) / 10, sd = r.int(15, 90) / 10, sx = rd(n * mean, 1), sxx = rd(n * (sd * sd + mean * mean), 1), m = sx / n, v = sxx / n - m * m, s = Math.sqrt(v);
    return { q: `For $${n}$ values, $\\sum x = ${sx}$ and $\\sum x^2 = ${sxx}$. Find the standard deviation, to 3 s.f.`, how: sf3, nums: [s], a: EL.sig(s, 3) + '',
      sol: [`\\bar x = \\dfrac{${sx}}{${n}} = ${rd(m, 4)}`, `\\sigma^2 = \\dfrac{${sxx}}{${n}} - ${rd(m, 4)}^2 = ${rd(v, 4)}`, `\\sigma = ${EL.sig(s, 4)}`] };
  };
  G['ma-repr'] = (r) => {
    if (r() < 0.5) { const q1 = r.int(10, 40), iqr = r.int(4, 20), q3 = q1 + iqr, up = r() < 0.5, v = up ? q3 + 1.5 * iqr : q1 - 1.5 * iqr;
      return { q: `A data set has $Q_1 = ${q1}$ and $Q_3 = ${q3}$. An outlier is more than $1.5 \\times$ the interquartile range ${up ? 'above the upper' : 'below the lower'} quartile. Find the ${up ? 'upper' : 'lower'} limit for outliers.`, how: one, nums: [v], a: String(v),
        sol: [`\\text{IQR} = ${q3} - ${q1} = ${iqr}`, `${up ? `${q3} + 1.5(${iqr})` : `${q1} - 1.5(${iqr})`} = ${v}`] }; }
    const lo = r.int(1, 20) * 5, w = r.pick([5, 10, 15, 20, 25]), f = r.int(3, 60), fd = f / w;
    return { q: `In a histogram, the class $${lo} \\le x < ${lo + w}$ has frequency $${f}$. Find the height of its bar.`, how: one, nums: [fd], a: String(rd(fd, 4)),
      sol: [`\\text{Class width} = ${w}`, `\\text{Frequency density} = \\dfrac{${f}}{${w}} = ${rd(fd, 4)}`] };
  };
  G['ma-corr1'] = (r) => {
    if (r() < 0.5) { const mx = r.int(10, 50), my = r.int(20, 90), b = r.nz(-30, 30) / 10, a = my - b * mx;
      return { q: `The regression line of $y$ on $x$ has gradient $${b}$ and passes through $(\\bar x, \\bar y) = (${mx}, ${my})$. Find its intercept $a$.`, how: one, nums: [a], tol: 1e-6, a: String(rd(a, 4)),
        sol: [`a = \\bar y - b\\bar x = ${my} - (${b})(${mx}) = ${rd(a, 4)}`] }; }
    const a = r.int(-50, 150) / 10, b = r.nz(-40, 40) / 10, x = r.int(5, 60), y = a + b * x;
    return { q: `The regression line of $y$ on $x$ is $y = ${a} ${b < 0 ? '-' : '+'} ${Math.abs(b)}x$. Estimate $y$ when $x = ${x}$.`, how: one, nums: [y], tol: 1e-6, a: String(rd(y, 4)),
      sol: [`y = ${a} ${b < 0 ? '-' : '+'} ${Math.abs(b)}(${x}) = ${rd(y, 4)}`] };
  };
  G['ma-model'] = (r) => {
    const t = r.int(0, 2);
    if (t === 0) { const m = r.int(5, 120) / 10, w = m * g; return { q: `Find the weight of a particle of mass $${m}$ kg, taking $g = 9.8$ m s$^{-2}$.`, how: one, nums: [w], tol: 1e-6, a: `${rd(w, 3)}\\ \\text{N}`, sol: [`W = mg = ${m} \\times 9.8 = ${rd(w, 3)}\\ \\text{N}`] }; }
    if (t === 1) { const k = r.pick([18, 36, 54, 72, 90, 108, 126, 144]), v = k / 3.6; return { q: `Convert $${k}$ km h$^{-1}$ to m s$^{-1}$.`, how: one, nums: [v], a: String(rd(v, 4)), sol: [`\\dfrac{${k} \\times 1000\\ \\text{m}}{3600\\ \\text{s}} = ${rd(v, 4)}\\ \\text{m s}^{-1}`] }; }
    const ax = r.nz(-9, 9), ay = r.nz(-9, 9), m = Math.hypot(ax, ay);
    return { q: `A force is $(${tm(ax, '\\mathbf i', true)}${tm(ay, '\\mathbf j')})$ N. Find its magnitude, to 3 s.f.`, how: sf3, nums: [m], a: `${EL.sig(m, 3)}\\ \\text{N}`, sol: [`\\sqrt{${sq(ax)}^2 + ${sq(ay)}^2} = \\sqrt{${ax * ax + ay * ay}} = ${EL.sig(m, 4)}`] };
  };
  G['ma-varacc'] = (r) => {
    const a = r.int(1, 4), B = r.nz(-9, 9), c = r.int(0, 6), T = r.int(1, 5);
    if (r() < 0.5) { const acc = 2 * a * T + B; return { q: `A particle moves in a straight line with velocity $v = ${P([a, B, c], 't')}$ m s$^{-1}$ at time $t$ s. Find its acceleration when $t = ${T}$.`, how: one, nums: [acc], a: `${acc}\\ \\text{m s}^{-2}`,
      sol: [`a = \\dfrac{dv}{dt} = ${P([2 * a, B], 't')}`, `t = ${T}: \\ a = ${acc}`] }; }
    const s = (a * T ** 3) / 3 + (B * T * T) / 2 + c * T, co = (p, q) => (p === q ? '' : F(p, q));
    return { q: `A particle starts at the origin and moves in a straight line with velocity $v = ${P([a, B, c], 't')}$ m s$^{-1}$. Find its displacement from the origin when $t = ${T}$.`, how: one, nums: [s], tol: 1e-6, a: fracOf(s),
      sol: [`s = \\int v\\,dt = ${co(a, 3)}t^3 ${B < 0 ? '-' : '+'} ${co(Math.abs(B), 2)}t^2${c ? ` + ${c}t` : ''} + C`, `s = 0 \\text{ when } t = 0, \\text{ so } C = 0`, `s(${T}) = ${fracOf(s)}`] };
  };
  G['ma-binomial2'] = (r) => {
    const [nn, nd] = r.pick([[-1, 1], [-2, 1], [-3, 1], [1, 2], [-1, 2], [1, 3], [3, 2]]), n = nn / nd, b = r.nz(-4, 4), k = r.int(2, 3);
    let c = 1; for (let i = 0; i < k; i++) c *= (n - i) / (i + 1); const v = c * b ** k, nt = nd === 1 ? String(nn) : `\\frac{${nn}}{${nd}}`;
    return { q: `Find the coefficient of $x^{${k}}$ in the expansion of $(1 ${b < 0 ? '-' : '+'} ${Math.abs(b) === 1 ? '' : Math.abs(b)}x)^{${nt}}$, and state the values of $x$ for which it is valid. (Type the coefficient.)`, how: one, nums: [v], tol: 1e-6, a: fracOf(v),
      sol: [`\\dfrac{n(n - 1)${k === 3 ? '(n - 2)' : ''}}{${k}!}(${b}x)^{${k}} \\text{ with } n = ${nt}`, `= ${fracOf(v)}x^{${k}}`, `\\text{Valid for } |${b}x| < 1, \\text{ i.e. } |x| < ${F(1, Math.abs(b))}`] };
  };
  G['ma-trigfun'] = (r) => {
    if (r() < 0.5) { const [f, v, ans, base] = r.pick([['\\sec', '2', [60, 300], '\\cos'], ['\\sec', '-2', [120, 240], '\\cos'], ['\\operatorname{cosec}', '2', [30, 150], '\\sin'], ['\\operatorname{cosec}', '-2', [210, 330], '\\sin'], ['\\cot', '1', [45, 225], '\\tan'], ['\\cot', '\\sqrt3', [30, 210], '\\tan'], ['\\cot', '-1', [135, 315], '\\tan'], ['\\sec', '\\sqrt2', [45, 315], '\\cos']]);
      return { q: `Solve $${f}\\theta = ${v}$ for $0^\\circ \\le \\theta < 360^\\circ$.`, how: 'Type every solution in degrees, separated by commas.', nums: ans, a: ans.map((x) => x + '^\\circ').join(',\\ '),
        sol: [`${base}\\theta = \\dfrac{1}{${v}}`, `\\theta = ${ans.join('^\\circ,\\ ')}^\\circ`] }; }
    const [a, b, c] = r.pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [4, 3, 5]]);
    return { q: `Given that $\\tan\\theta = \\frac{${a}}{${b}}$ and $\\theta$ is acute, find the exact value of $\\sec\\theta$.`, how: one, nums: [c / b], a: F(c, b),
      sol: [`\\sec^2\\theta = 1 + \\tan^2\\theta = 1 + \\tfrac{${a * a}}{${b * b}} = \\tfrac{${c * c}}{${b * b}}`, `\\sec\\theta = ${F(c, b)} \\ (\\theta \\text{ acute, so positive})`] };
  };
  G['ma-vectors3d'] = (r) => {
    const a = r.nz(-6, 6), b = r.nz(-6, 6), c = r.nz(-6, 6), m = Math.hypot(a, b, c);
    if (r() < 0.5) return { q: `Find $|${vec3(a, b, c)}|$, to 3 s.f.`, how: sf3, nums: [m], a: EL.sig(m, 3) + '', sol: [`\\sqrt{${sq(a)}^2 + ${sq(b)}^2 + ${sq(c)}^2} = \\sqrt{${a * a + b * b + c * c}} = ${EL.sig(m, 4)}`] };
    const t = Math.acos(a / m) / deg;
    return { q: `Find the angle between $${vec3(a, b, c)}$ and the positive $x$-axis, in degrees to 1 d.p.`, how: dp(1), nums: [t], tol: 0.06, a: `${rd(t, 1)}^\\circ`,
      sol: [`\\cos\\theta_x = \\dfrac{${a}}{\\sqrt{${a * a + b * b + c * c}}}`, `\\theta_x = ${rd(t, 2)}^\\circ`] };
  };
  G['ma-condprob'] = (r) => {
    const pab = r.int(5, 25) / 100, pb = rd(pab + r.int(10, 40) / 100, 2), pa = rd(pab + r.int(5, 30) / 100, 2);
    if (r() < 0.6) { const v = pab / pb; return { q: `$P(A) = ${pa}$, $P(B) = ${pb}$ and $P(A \\cap B) = ${pab}$. Find $P(A \\mid B)$, to 3 s.f.`, how: sf3, nums: [v], a: EL.sig(v, 3) + '', sol: [`P(A \\mid B) = \\dfrac{P(A \\cap B)}{P(B)} = \\dfrac{${pab}}{${pb}} = ${EL.sig(v, 4)}`] }; }
    const v = rd(pa * pb, 4);
    return { q: `$A$ and $B$ are independent, with $P(A) = ${pa}$ and $P(B) = ${pb}$. Find $P(A \\cap B)$.`, how: one, nums: [v], tol: 1e-6, a: String(v), sol: [`\\text{Independent: } P(A \\cap B) = P(A)P(B)`, `= ${pa} \\times ${pb} = ${v}`] };
  };
  G['ma-appforces'] = (r) => {
    if (r() < 0.5) { const m = r.int(2, 12), t1 = r.pick([20, 25, 30, 35, 40, 45]), t2 = r.pick([30, 40, 45, 50, 60]), T1 = (m * g * Math.sin(t2 * deg)) / Math.sin((t1 + t2) * deg);
      return { q: `A particle of mass $${m}$ kg hangs in equilibrium from two light strings that make angles of $${t1}^\\circ$ and $${t2}^\\circ$ with the vertical. Find the tension in the string at $${t1}^\\circ$, to 3 s.f.`, how: sf3, nums: [T1], a: `${EL.sig(T1, 3)}\\ \\text{N}`,
        sol: [`\\text{Horizontally: } T_1\\sin${t1}^\\circ = T_2\\sin${t2}^\\circ`, `\\text{Vertically: } T_1\\cos${t1}^\\circ + T_2\\cos${t2}^\\circ = ${m}g`, `T_1 = \\dfrac{${m}g\\sin${t2}^\\circ}{\\sin${t1 + t2}^\\circ} = ${EL.sig(T1, 4)}`] }; }
    const m = r.int(2, 15), al = r.pick([25, 30, 35, 40, 45, 50]), mu = r.pick([0.1, 0.15, 0.2, 0.25, 0.3]), Pf = m * g * (Math.sin(al * deg) - mu * Math.cos(al * deg));
    if (Pf < 0.5) return G['ma-appforces'](r);
    return { q: `A box of mass $${m}$ kg rests on a rough plane inclined at $${al}^\\circ$ with $\\mu = ${mu}$. A force $P$ up the slope holds it, on the point of sliding down. Find $P$, to 3 s.f.`, how: sf3, nums: [Pf], a: `${EL.sig(Pf, 3)}\\ \\text{N}`,
      sol: [`R = ${m}g\\cos${al}^\\circ`, `\\text{About to slide down, so friction acts up the slope: } P + ${mu}R = ${m}g\\sin${al}^\\circ`, `P = ${m}g(\\sin${al}^\\circ - ${mu}\\cos${al}^\\circ) = ${EL.sig(Pf, 4)}`] };
  };
  G['ma-furtherkin'] = (r) => {
    const p = r.nz(-2, 2), q = r.int(-6, 6), s = r.nz(-4, 4), w = r.int(-5, 5), T = r.int(1, 3), vx = 3 * p * T * T + q, vy = 2 * s * T, sp = Math.hypot(vx, vy);
    return { q: `A particle has position vector $\\mathbf r = (${P([p, 0, q, 0], 't')})\\mathbf i + (${P([s, 0, w], 't')})\\mathbf j$ m at time $t$ s. Find its speed when $t = ${T}$, to 3 s.f.`, how: sf3, nums: [sp], a: `${EL.sig(sp, 3)}\\ \\text{m s}^{-1}`,
      sol: [`\\mathbf v = \\dfrac{d\\mathbf r}{dt} = (${P([3 * p, 0, q], 't')})\\mathbf i ${tm(2 * s, 't\\,\\mathbf j')}`, `t = ${T}: \\ \\mathbf v = ${tm(vx, '\\mathbf i', true) || '0'}${tm(vy, '\\mathbf j')}`, `|\\mathbf v| = \\sqrt{${vx * vx + vy * vy}} = ${EL.sig(sp, 4)}`] };
  };

  /* ---------- Further: Core Pure ---------- */
  G['fm-argand'] = (r) => {
    const a = r.nz(-6, 6), b = r.nz(-6, 6);
    if (r() < 0.5) { const m = Math.hypot(a, b); return { q: `Find $|z|$ for $z = ${cx(a, b)}$, to 3 s.f.`, how: sf3, nums: [m], a: EL.sig(m, 3) + '', sol: [`|z| = \\sqrt{${sq(a)}^2 + ${sq(b)}^2} = \\sqrt{${a * a + b * b}} = ${EL.sig(m, 4)}`] }; }
    const t = Math.atan2(b, a), quad = a > 0 ? (b > 0 ? 'first' : 'fourth') : b > 0 ? 'second' : 'third', pre = a > 0 ? (b > 0 ? '' : '-') : b > 0 ? '\\pi - ' : '-\\pi + ';
    return { q: `Find $\\arg z$ for $z = ${cx(a, b)}$, in radians to 3 s.f., with $-\\pi < \\arg z \\le \\pi$.`, how: sf3, nums: [t], a: EL.sig(t, 3) + '',
      sol: [`z \\text{ is in the ${quad} quadrant}`, `\\arg z = ${pre}\\arctan\\dfrac{${Math.abs(b)}}{${Math.abs(a)}} = ${EL.sig(t, 4)}`] };
  };
  G['fm-lintrans'] = (r) => {
    const a = r.int(-4, 4), b = r.int(-4, 4), c = r.int(-4, 4), d = r.int(-4, 4), det = a * d - b * c, M = `\\begin{pmatrix} ${a} & ${b} \\\\ ${c} & ${d} \\end{pmatrix}`;
    if (det === 0) return G['fm-lintrans'](r);
    if (r() < 0.5) { const A = r.int(2, 12); return { q: `A shape of area $${A}$ is transformed by $${M}$. Find the area of its image.`, how: one, nums: [Math.abs(det) * A], a: String(Math.abs(det) * A),
      sol: [`\\det = (${a})(${d}) - (${b})(${c}) = ${det}`, `\\text{Area} = |${det}| \\times ${A} = ${Math.abs(det) * A}`] }; }
    const x = r.int(-5, 5), y = r.int(-5, 5);
    return { q: `Find the image of the point $(${x}, ${y})$ under the transformation $${M}$.`, how: 'Type the x- and y-coordinates, separated by a comma.', nums: [a * x + b * y, c * x + d * y], ordered: true, a: `(${a * x + b * y}, ${c * x + d * y})`,
      sol: [`${M}\\begin{pmatrix} ${x} \\\\ ${y} \\end{pmatrix} = \\begin{pmatrix} ${a * x + b * y} \\\\ ${c * x + d * y} \\end{pmatrix}`] };
  };
  G['fm-volumes2'] = (r) => {
    if (r() < 0.6) { const k = r.pick([0.5, 1, 1.5, 2]), a = r.pick([1, 2, 0.5]), v = (Math.PI * (Math.exp(2 * k * a) - 1)) / (2 * k), ek = (k === 1 ? '' : k) + 'x', k2 = 2 * k, e2 = (k2 === 1 ? '' : k2) + 'x';
      return { q: `The region under $y = e^{${ek}}$ from $x = 0$ to $x = ${a}$ is rotated through $2\\pi$ about the $x$-axis. Find the volume, to 3 s.f.`, how: sf3, nums: [v], a: EL.sig(v, 3) + '',
        sol: [`V = \\pi\\int_0^{${a}} e^{${e2}}\\,dx`, `= \\pi\\left[${k2 === 1 ? '' : `\\tfrac{1}{${k2}}`}e^{${e2}}\\right]_0^{${a}} = ${EL.sig(v, 4)}`] }; }
    const A = r.int(1, 5), v = (A * A * Math.PI * Math.PI) / 2;
    return { q: `The region under $y = ${A === 1 ? '' : A}\\sin x$ for $0 \\le x \\le \\pi$ is rotated through $2\\pi$ about the $x$-axis. Find the exact volume.`, how: 'Type an exact form such as 9pi^2/2, or a number to 3 significant figures.', sf: 3, nums: [v], a: `\\tfrac{${A * A === 1 ? '' : A * A}\\pi^2}{2}`,
      sol: [`V = \\pi\\int_0^\\pi ${A * A === 1 ? '' : A * A}\\sin^2x\\,dx = \\tfrac{${A * A === 1 ? '' : A * A}\\pi}{2}\\int_0^\\pi(1 - \\cos 2x)\\,dx`, `= \\tfrac{${A * A === 1 ? '' : A * A}\\pi}{2} \\cdot \\pi = \\tfrac{${A * A === 1 ? '' : A * A}\\pi^2}{2}`] };
  };
  G['fm-demodel'] = (r) => {
    if (r() < 0.5) { const k = r.int(2, 30), T = (2 * Math.PI) / Math.sqrt(k); return { q: `A particle moves so that $\\ddot x = -${k}x$. Find the period of the motion, to 3 s.f.`, how: sf3, nums: [T], a: EL.sig(T, 3) + '', sol: [`\\omega^2 = ${k}`, `T = \\dfrac{2\\pi}{\\sqrt{${k}}} = ${EL.sig(T, 4)}`] }; }
    const w = r.int(1, 8);
    return { q: `The motion $\\ddot x + k\\dot x + ${w * w}x = 0$ is critically damped. Find $k$, given $k > 0$.`, how: one, nums: [2 * w], a: String(2 * w), sol: [`\\text{Auxiliary equation } m^2 + km + ${w * w} = 0`, `\\text{Critical damping: } k^2 = 4(${w * w}) \\Rightarrow k = ${2 * w}`] };
  };

  /* ---------- Further Pure 1 and 2 ---------- */
  G['fp1-vectors'] = (r) => {
    const a = [r.int(-4, 4), r.int(-4, 4), r.int(-4, 4)], b = [r.int(-4, 4), r.int(-4, 4), r.int(-4, 4)], c = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
    if (c.every((v) => v === 0)) return G['fp1-vectors'](r);
    if (r() < 0.5) return { q: `Find $\\mathbf a \\times \\mathbf b$ for $\\mathbf a = ${col(a)}$ and $\\mathbf b = ${col(b)}$.`, how: 'Type the three components in order, separated by commas.', nums: c, ordered: true, a: col(c),
      sol: [`\\begin{pmatrix} (${a[1]})(${b[2]}) - (${a[2]})(${b[1]}) \\\\ (${a[2]})(${b[0]}) - (${a[0]})(${b[2]}) \\\\ (${a[0]})(${b[1]}) - (${a[1]})(${b[0]}) \\end{pmatrix} = ${col(c)}`] };
    const ar = Math.hypot(...c) / 2;
    return { q: `Find the area of triangle $OAB$, where $\\overrightarrow{OA} = ${col(a)}$ and $\\overrightarrow{OB} = ${col(b)}$, to 3 s.f.`, how: sf3, nums: [ar], a: EL.sig(ar, 3) + '',
      sol: [`\\mathbf a \\times \\mathbf b = ${col(c)}`, `\\text{Area} = \\tfrac12|\\mathbf a \\times \\mathbf b| = \\tfrac12\\sqrt{${c[0] ** 2 + c[1] ** 2 + c[2] ** 2}} = ${EL.sig(ar, 4)}`] };
  };
  G['fp1-conics1'] = (r) => {
    const a = r.int(1, 8);
    if (r() < 0.5) return { q: `Find the equation of the directrix of the parabola $y^2 = ${4 * a}x$.`, how: 'The directrix is a line x = k. Type k.', nums: [-a], a: `x = ${-a}`, sol: [`y^2 = 4ax \\text{ with } a = ${a}`, `\\text{Directrix: } x = -a = ${-a}`] };
    const t = r.nz(-4, 4);
    return { q: `Find the gradient of the parabola $y^2 = ${4 * a}x$ at the point $(${a * t * t}, ${2 * a * t})$.`, how: one, nums: [1 / t], a: F(1, t),
      sol: [`x = ${a}t^2,\\ y = ${2 * a}t \\text{ with } t = ${t}`, `\\dfrac{dy}{dx} = \\dfrac{${2 * a}}{${2 * a}t} = \\dfrac1t = ${F(1, t)}`] };
  };
  G['fp1-conics2'] = (r) => {
    const ell = r() < 0.5, a = r.int(3, 9), b = ell ? r.int(1, a - 1) : r.int(1, 9), e = Math.sqrt(ell ? 1 - (b * b) / (a * a) : 1 + (b * b) / (a * a));
    return { q: `Find the eccentricity of the ${ell ? 'ellipse' : 'hyperbola'} $\\dfrac{x^2}{${a * a}} ${ell ? '+' : '-'} \\dfrac{y^2}{${b * b}} = 1$, to 3 s.f.`, how: sf3, nums: [e], a: EL.sig(e, 3) + '',
      sol: [`b^2 = a^2(${ell ? '1 - e^2' : 'e^2 - 1'})`, `${b * b} = ${a * a}(${ell ? '1 - e^2' : 'e^2 - 1'}) \\Rightarrow e^2 = ${F(ell ? a * a - b * b : a * a + b * b, a * a)}`, `e = ${EL.sig(e, 4)}`] };
  };
  G['fp1-ineq'] = (r) => {
    const a = r.int(1, 8), k = r.int(2, 4), hi = (k * a) / (k - 1);
    return { q: `Find the set of values of $x$ for which $\\dfrac{x}{x - ${a}} > ${k}$.`, how: 'The answer is an interval a < x < b. Type a and b, separated by a comma.', nums: [a, hi], ordered: true, a: `${a} < x < ${F(k * a, k - 1)}`,
      sol: [`\\dfrac{x}{x - ${a}} - ${k} > 0 \\Rightarrow \\dfrac{${P([1 - k, k * a])}}{x - ${a}} > 0`, `\\text{Critical values } x = ${a} \\text{ and } x = ${F(k * a, k - 1)}`, `\\text{A sign table gives } ${a} < x < ${F(k * a, k - 1)}`] };
  };
  G['fp1-taylor'] = (r) => {
    if (r() < 0.5) { const k = r.int(1, 5), s = k % 2 ? 1 : -1; return { q: `Find the coefficient of $(x - 1)^{${k}}$ in the Taylor series of $\\ln x$ about $x = 1$.`, how: one, nums: [s / k], a: F(s, k),
      sol: [`\\ln x = \\ln\\bigl(1 + (x - 1)\\bigr) = (x - 1) - \\tfrac{(x - 1)^2}{2} + \\tfrac{(x - 1)^3}{3} - \\cdots`, `\\text{Coefficient} = ${F(s, k)}`] }; }
    const k = r.int(1, 6);
    return { q: `Use series expansions to find $\\displaystyle\\lim_{x \\to 0} \\dfrac{1 - \\cos ${k === 1 ? '' : k}x}{x^2}$.`, how: one, nums: [(k * k) / 2], a: F(k * k, 2),
      sol: [`\\cos ${k === 1 ? '' : k}x = 1 - \\tfrac{(${k}x)^2}{2} + \\cdots`, `\\dfrac{1 - \\cos ${k === 1 ? '' : k}x}{x^2} = \\tfrac{${k * k}}{2} + O(x^2) \\to ${F(k * k, 2)}`] };
  };
  G['fp1-calc'] = (r) => {
    if (r() < 0.5) { const a = r.int(2, 7), b = r.int(2, 9); return { q: `Use L'Hôpital's rule to find $\\displaystyle\\lim_{x \\to 0}\\dfrac{e^{${a}x} - 1}{${b}x}$.`, how: one, nums: [a / b], a: F(a, b),
      sol: [`\\text{Top and bottom both} \\to 0`, `\\lim_{x \\to 0}\\dfrac{${a}e^{${a}x}}{${b}} = ${F(a, b)}`] }; }
    const n = r.int(2, 6), k = r.int(1, 3), v = n * k ** (n - 1), ek = (k === 1 ? '' : k) + 'x';
    return { q: `Use Leibniz's theorem to find $\\dfrac{d^{${n}}}{dx^{${n}}}\\left(xe^{${ek}}\\right)$ at $x = 0$.`, how: one, nums: [v], a: String(v),
      sol: [`\\text{Only the terms with } x \\text{ differentiated 0 or 1 times survive}`, `= x\\cdot ${k}^{${n}}e^{${ek}} + ${n}\\cdot ${k}^{${n - 1}}e^{${ek}}`, `\\text{At } x = 0: \\ ${v}`] };
  };
  G['fp1-numeric'] = (r) => {
    if (r() < 0.5) { const x0 = r.int(0, 2), y0 = r.int(1, 4), h = r.pick([0.1, 0.2, 0.05]), a = r.int(1, 3), y1 = y0 + h * (x0 + a * y0);
      return { q: `$\\dfrac{dy}{dx} = x + ${a === 1 ? '' : a}y$ and $y = ${y0}$ when $x = ${x0}$. Use one step of Euler's method with $h = ${h}$ to estimate $y$ when $x = ${rd(x0 + h, 3)}$.`, how: one, nums: [y1], tol: 1e-6, a: String(rd(y1, 5)),
        sol: [`y_1 = y_0 + h\\left(\\dfrac{dy}{dx}\\right)_0`, `= ${y0} + ${h}\\bigl(${x0} + ${a}(${y0})\\bigr) = ${rd(y1, 5)}`] }; }
    const h = r.pick([0.25, 0.5]), f = (x) => 1 / (1 + x * x), ys = [0, 1, 2, 3, 4].map((i) => f(i * h)), S = (h / 3) * (ys[0] + 4 * (ys[1] + ys[3]) + 2 * ys[2] + ys[4]);
    return { q: `Use Simpson's rule with 4 strips to estimate $\\displaystyle\\int_0^{${4 * h}}\\dfrac{1}{1 + x^2}\\,dx$, to 4 decimal places.`, how: dp(4), nums: [S], tol: 6e-5, a: rd(S, 4) + '',
      sol: [`h = ${h}: \\ y = ${ys.map((v) => rd(v, 4)).join(',\\ ')}`, `\\tfrac{${h}}{3}\\left[y_0 + 4(y_1 + y_3) + 2y_2 + y_4\\right] = ${rd(S, 5)}`] };
  };
  G['fp1-reducible'] = (r) => {
    const k = r.int(1, 5), c = r.int(-3, 4), X = r.pick([2, 3, Math.E]), y = k * X * Math.log(X) + c * X, Xs = X === Math.E ? 'e' : String(X);
    if (Math.abs(y) < 0.5) return G['fp1-reducible'](r);
    return { q: `Use the substitution $y = vx$ to solve $\\dfrac{dy}{dx} = \\dfrac{y + ${k === 1 ? '' : k}x}{x}$, given $y = ${c}$ when $x = 1$. Find $y$ when $x = ${Xs}$, to 3 s.f.`, how: sf3, nums: [y], a: EL.sig(y, 3) + '',
      sol: [`v + x\\dfrac{dv}{dx} = v + ${k} \\Rightarrow \\dfrac{dv}{dx} = \\dfrac{${k}}{x}`, `v = ${k}\\ln x + C, \\text{ so } y = ${k}x\\ln x + Cx`, `y(1) = ${c} \\Rightarrow C = ${c}`, `y(${Xs}) = ${EL.sig(y, 4)}`] };
  };
  G['fp2-groups'] = (r) => {
    if (r() < 0.5) { const n = r.int(6, 24), k = r.int(1, n - 1), o = n / EL.gcd(n, k); return { q: `Find the order of the element $${k}$ in the group $(\\mathbb Z_{${n}}, +_{${n}})$.`, how: one, nums: [o], a: String(o),
      sol: [`\\text{The least } m \\text{ with } ${k}m \\equiv 0 \\pmod{${n}}`, `m = \\dfrac{${n}}{\\gcd(${n}, ${k})} = ${o}`] }; }
    const p = r.pick([7, 11, 13]), a = r.int(2, p - 1), pw = [a]; while (pw[pw.length - 1] !== 1) pw.push((pw[pw.length - 1] * a) % p);
    return { q: `Find the order of $${a}$ in the group $\\{1, 2, \\dots, ${p - 1}\\}$ under multiplication modulo $${p}$.`, how: one, nums: [pw.length], a: String(pw.length),
      sol: [`\\text{Powers of } ${a} \\text{ mod } ${p}: \\ ${pw.join(',\\ ')}`, `\\text{Order} = ${pw.length}, \\text{ which divides } ${p - 1} \\text{ (Lagrange)}`] };
  };
  G['fp2-complex'] = (r) => {
    const a = r.int(-4, 4), b = r.int(-4, 4), k = r.pick([2, 3]); if (a === b) return G['fp2-complex'](r);
    const cen = (a - k * k * b) / (1 - k * k), rad = (k * Math.abs(a - b)) / Math.abs(1 - k * k), wantC = r() < 0.5;
    return { q: `The locus of $z$ with $|z ${sg(-a)}| = ${k}|z ${sg(-b)}|$ is a circle whose centre lies on the real axis. Find its ${wantC ? 'centre (a real number)' : 'radius'}.`, how: one, nums: [wantC ? cen : rad], a: fracOf(wantC ? cen : rad),
      sol: [`z = x + iy: \\ (x ${sg(-a)})^2 + y^2 = ${k * k}\\left((x ${sg(-b)})^2 + y^2\\right)`, `\\text{Rearranging and completing the square: centre } ${fracOf(cen)}, \\text{ radius } ${fracOf(rad)}`] };
  };
  G['fp2-recur'] = (r) => {
    const al = r.nz(-3, 4), be = r.nz(-3, 4); if (al === be) return G['fp2-recur'](r);
    const A = r.int(-3, 3), B = r.int(-3, 3), u = (n) => A * al ** n + B * be ** n, p = al + be, q = al * be, N = r.int(4, 7);
    return { q: `$u_{n+2} = ${ex2([p, 'u_{n+1}'], [-q, 'u_n'])}$ with $u_0 = ${u(0)}$ and $u_1 = ${u(1)}$. Find $u_{${N}}$ using the general solution.`, how: one, nums: [u(N)], a: String(u(N)),
      sol: [`m^2 ${tm(-p, 'm')} ${sg(q)} = 0 \\Rightarrow m = ${al},\\ ${be}`, `u_n = A(${al})^n + B(${be})^n \\text{ with } A = ${A},\\ B = ${B}`, `u_{${N}} = ${u(N)}`] };
  };
  G['fp2-matrix'] = (r) => {
    const l1 = r.int(-4, 5), l2 = r.int(-4, 5); if (l1 === l2) return G['fp2-matrix'](r);
    const a = r.int(-3, 5), d = l1 + l2 - a, prod = a * d - l1 * l2, divs = []; for (let b = -6; b <= 6; b++) if (b && prod % b === 0 && Math.abs(prod / b) <= 12) divs.push(b);
    if (!divs.length) return G['fp2-matrix'](r);
    const b = r.pick(divs), c = prod / b;
    return { q: `Find the eigenvalues of $\\begin{pmatrix} ${a} & ${b} \\\\ ${c} & ${d} \\end{pmatrix}$.`, how: nums, nums: [l1, l2], a: `\\lambda = ${l1},\\ ${l2}`,
      sol: [`\\det\\begin{pmatrix} ${a} - \\lambda & ${b} \\\\ ${c} & ${d} - \\lambda \\end{pmatrix} = 0`, `\\lambda^2 ${tm(-(a + d), '\\lambda')} ${sg(a * d - b * c)} = 0`, `\\lambda = ${l1},\\ ${l2}`] };
  };
  G['fp2-integ'] = (r) => {
    if (r() < 0.5) { const a = r.pick([3, 8, 15, 24]), s = (2 / 3) * ((1 + a) ** 1.5 - 1); return { q: `Find the length of the curve $y = \\tfrac23x^{3/2}$ from $x = 0$ to $x = ${a}$.`, how: one, nums: [s], tol: 1e-6, a: fracOf(s),
      sol: [`\\dfrac{dy}{dx} = x^{1/2}`, `s = \\int_0^{${a}}\\sqrt{1 + x}\\,dx = \\left[\\tfrac23(1 + x)^{3/2}\\right]_0^{${a}} = ${fracOf(s)}`] }; }
    const n = r.int(2, 4), seq = [Math.E - 1]; for (let k = 1; k <= n; k++) seq.push(Math.E - k * seq[k - 1]);
    return { q: `$I_n = \\displaystyle\\int_0^1 x^ne^x\\,dx$ satisfies $I_n = e - nI_{n-1}$. Find $I_{${n}}$, to 4 decimal places.`, how: dp(4), nums: [seq[n]], tol: 6e-5, a: rd(seq[n], 4) + '',
      sol: [`I_0 = e - 1 = ${rd(seq[0], 5)}`].concat(seq.slice(1).map((v, k) => `I_${k + 1} = e - ${k + 1}I_${k} = ${rd(v, 5)}`)) };
  };

  /* ---------- Further Statistics ---------- */
  G['fs1-drv'] = (r) => {
    const xs = [r.int(0, 2)]; for (let i = 1; i < 4; i++) xs.push(xs[i - 1] + r.int(1, 2));
    const w =[r.int(1, 5), r.int(1, 5), r.int(1, 5), r.int(1, 5)], tot = w.reduce((s, v) => s + v, 0);
    const E = xs.reduce((s, x, i) => s + (x * w[i]) / tot, 0), E2 = xs.reduce((s, x, i) => s + (x * x * w[i]) / tot, 0), V = E2 - E * E, wantV = r() < 0.5;
    const tbl = table(['$x$', ...xs.map(String)], [['$P(X = x)$', ...w.map((v) => `$${F(v, tot)}$`)]]);
    return { q: `The random variable $X$ has this distribution.${tbl}Find ${wantV ? '$\\operatorname{Var}(X)$' : '$E(X)$'}.`, how: one, nums: [wantV ? V : E], tol: 1e-6, a: fracOf(wantV ? V : E),
      sol: [`E(X) = \\sum xP(X = x) = ${fracOf(E)}`].concat(wantV ? [`E(X^2) = ${fracOf(E2)}`, `\\operatorname{Var}(X) = ${fracOf(E2)} - \\left(${fracOf(E)}\\right)^2 = ${fracOf(V)}`] : []) };
  };
  G['fs1-geom'] = (r) => {
    const p = r.pick([0.1, 0.15, 0.2, 0.25, 0.3, 0.4]), x = r.int(2, 8), t = r.int(0, 2);
    if (t === 0) { const v = (1 - p) ** (x - 1) * p; return { q: `$X \\sim \\text{Geo}(${p})$. Find $P(X = ${x})$, to 4 decimal places.`, how: dp(4), nums: [v], tol: 6e-5, a: rd(v, 4) + '', sol: [`P(X = ${x}) = (1 - ${p})^{${x - 1}}(${p}) = ${rd(v, 5)}`] }; }
    if (t === 1) { const v = (1 - p) ** x; return { q: `$X \\sim \\text{Geo}(${p})$. Find $P(X > ${x})$, to 4 decimal places.`, how: dp(4), nums: [v], tol: 6e-5, a: rd(v, 4) + '', sol: [`P(X > ${x}) = (1 - ${p})^{${x}} = ${rd(v, 5)}`] }; }
    const k = r.int(2, 4), v = k / p;
    return { q: `Trials are repeated until the $${k}$th success; each trial succeeds with probability $${p}$. Find the expected number of trials.`, how: one, nums: [v], a: fracOf(v), sol: [`\\text{Negative binomial: } E(X) = \\dfrac rp = \\dfrac{${k}}{${p}} = ${rd(v, 4)}`] };
  };
  G['fs1-hyp'] = (r) => {
    const l = r.pick([2, 2.5, 3, 4, 5]), up = r() < 0.6, x = up ? Math.ceil(l) + r.int(2, 5) : Math.max(0, Math.floor(l) - r.int(1, 3)), pv = up ? 1 - poCdf(l, x - 1) : poCdf(l, x);
    return { q: `Under $H_0$, $X \\sim \\text{Po}(${l})$. Testing $H_0: \\lambda = ${l}$ against $H_1: \\lambda ${up ? '>' : '<'} ${l}$, the observed value is $x = ${x}$. Find the $p$-value $P(X ${up ? '\\ge' : '\\le'} ${x})$, to 4 decimal places.`, how: dp(4), nums: [pv], tol: 6e-5, a: rd(pv, 4) + '',
      sol: [up ? `P(X \\ge ${x}) = 1 - P(X \\le ${x - 1})` : `P(X \\le ${x}) \\text{ from the cumulative Poisson probabilities}`, `= ${rd(pv, 5)}`] };
  };
  G['fs1-clt'] = (r) => {
    const mu = r.int(10, 60), sd = r.int(3, 15), n = r.pick([30, 36, 40, 50, 64, 100]), se = sd / Math.sqrt(n), c = rd(mu + (r.nz(-20, 20) / 10) * se, 1), z = (c - mu) / se, v = 1 - Phi(z);
    return { q: `A population has mean $${mu}$ and standard deviation $${sd}$. A random sample of $${n}$ is taken. Use the central limit theorem to estimate $P(\\bar X > ${c})$, to 3 decimal places.`, how: dp(3), nums: [v], tol: 6e-4, a: rd(v, 3) + '',
      sol: [`\\bar X \\approx N\\left(${mu}, \\tfrac{${sd * sd}}{${n}}\\right)`, `z = \\dfrac{${c} - ${mu}}{${sd}/\\sqrt{${n}}} = ${rd(z, 3)}`, `P(Z > ${rd(z, 3)}) = ${rd(v, 4)}`] };
  };
  G['fs1-chi'] = (r) => {
    const k = r.int(4, 6), n = r.pick([60, 120]), E = n / k, O = []; let left = n;
    for (let i = 0; i < k - 1; i++) { const o = Math.max(1, Math.round(E + r.int(-8, 8))); O.push(o); left -= o; }
    if (left < 1) return G['fs1-chi'](r); O.push(left);
    const X2 = O.reduce((s, o) => s + (o - E) ** 2 / E, 0); if (X2 < 0.05) return G['fs1-chi'](r);
    return { q: `A spinner has $${k}$ equal sectors. In $${n}$ spins the frequencies were $${O.join(',\\ ')}$. Find the test statistic $\\sum\\dfrac{(O - E)^2}{E}$ for a test that the spinner is fair, to 3 s.f.`, how: sf3, nums: [X2], a: EL.sig(X2, 3) + '',
      sol: [`E = \\dfrac{${n}}{${k}} = ${rd(E, 3)} \\text{ for each sector}`, `\\sum\\dfrac{(O - E)^2}{E} = ${EL.sig(X2, 4)}`, `\\text{Compare with } \\chi^2_{${k - 1}}`] };
  };
  G['fs1-pgf'] = (r) => {
    const a = r.int(1, 5), b = r.int(1, 5), c = r.int(1, 5), s = a + b + c, E = (a + 2 * b + 3 * c) / s, E2 = (a + 4 * b + 9 * c) / s, V = E2 - E * E, wantV = r() < 0.4;
    return { q: `$X$ has probability generating function $G_X(t) = \\dfrac{${a === 1 ? '' : a}t + ${b === 1 ? '' : b}t^2 + ${c === 1 ? '' : c}t^3}{${s}}$. Find ${wantV ? '$\\operatorname{Var}(X)$' : '$E(X)$'}.`, how: one, nums: [wantV ? V : E], tol: 1e-6, a: fracOf(wantV ? V : E),
      sol: [`G'(1) = \\dfrac{${a} + ${2 * b} + ${3 * c}}{${s}} = ${fracOf(E)}`].concat(wantV ? [`G''(1) = \\dfrac{${2 * b} + ${6 * c}}{${s}} = ${fracOf((2 * b + 6 * c) / s)}`, `\\operatorname{Var}(X) = G''(1) + G'(1) - [G'(1)]^2 = ${fracOf(V)}`] : []) };
  };
  G['fs1-quality'] = (r) => {
    const l0 = r.pick([2, 3, 4]), c = l0 + r.int(3, 5), l1 = l0 + r.int(2, 4), power = r() < 0.5, v = 1 - poCdf(power ? l1 : l0, c - 1);
    return { q: `A test of $H_0: \\lambda = ${l0}$ against $H_1: \\lambda > ${l0}$ uses the critical region $X \\ge ${c}$, where $X \\sim \\text{Po}(\\lambda)$. Find ${power ? `the power of the test when $\\lambda = ${l1}$` : 'the probability of a Type I error'}, to 4 decimal places.`, how: dp(4), nums: [v], tol: 6e-5, a: rd(v, 4) + '',
      sol: [power ? `\\text{Power} = P(X \\ge ${c} \\mid \\lambda = ${l1})` : `P(\\text{Type I}) = P(X \\ge ${c} \\mid \\lambda = ${l0})`, `= 1 - P(X \\le ${c - 1}) = ${rd(v, 5)}`] };
  };
  G['fs2-regress'] = (r) => {
    const n = r.int(8, 15), xb = r.int(10, 40), yb = r.int(20, 90), Sxx = r.int(100, 900), Sxy = rd((r.nz(-30, 30) / 10) * Sxx, 1), b = Sxy / Sxx, a = yb - b * xb, wantA = r() < 0.5;
    if (wantA && Math.abs(a) < 0.5) return G['fs2-regress'](r);
    return { q: `For $${n}$ pairs of data, $\\bar x = ${xb}$, $\\bar y = ${yb}$, $S_{xx} = ${Sxx}$ and $S_{xy} = ${Sxy}$. Find ${wantA ? 'the intercept $a$' : 'the gradient $b$'} of the regression line of $y$ on $x$, to 3 s.f.`, how: sf3, nums: [wantA ? a : b], a: EL.sig(wantA ? a : b, 3) + '',
      sol: [`b = \\dfrac{S_{xy}}{S_{xx}} = \\dfrac{${Sxy}}{${Sxx}} = ${EL.sig(b, 4)}`].concat(wantA ? [`a = \\bar y - b\\bar x = ${yb} - (${EL.sig(b, 4)})(${xb}) = ${EL.sig(a, 4)}`] : []) };
  };
  G['fs2-corr'] = (r) => {
    if (r() < 0.5) { const n = r.int(6, 12), mx = (n * (n * n - 1)) / 3, d2 = 2 * r.int(1, Math.floor(mx / 2) - 1), rs = 1 - (6 * d2) / (n * (n * n - 1));
      return { q: `For $${n}$ pairs of ranks, $\\sum d^2 = ${d2}$. Find Spearman's rank correlation coefficient, to 3 s.f.`, how: sf3, nums: [rs], a: EL.sig(rs, 3) + '', sol: [`r_s = 1 - \\dfrac{6(${d2})}{${n}(${n * n} - 1)} = ${EL.sig(rs, 4)}`] }; }
    const Sxx = r.int(50, 500), Syy = r.int(50, 500), Sxy = rd((r.nz(-95, 95) / 100) * Math.sqrt(Sxx * Syy), 1), rr = Sxy / Math.sqrt(Sxx * Syy);
    return { q: `$S_{xx} = ${Sxx}$, $S_{yy} = ${Syy}$ and $S_{xy} = ${Sxy}$. Find the product moment correlation coefficient, to 3 s.f.`, how: sf3, nums: [rr], a: EL.sig(rr, 3) + '', sol: [`r = \\dfrac{${Sxy}}{\\sqrt{${Sxx} \\times ${Syy}}} = ${EL.sig(rr, 4)}`] };
  };
  G['fs2-cont'] = (r) => {
    const a = r.int(1, 6), t = r.int(0, 2);
    if (t === 0) return { q: `$f(x) = kx^2$ for $0 \\le x \\le ${a}$ (and 0 otherwise) is a probability density function. Find $k$.`, how: one, nums: [3 / a ** 3], a: F(3, a ** 3), sol: [`\\int_0^{${a}} kx^2\\,dx = \\dfrac{k(${a})^3}{3} = 1`, `k = ${F(3, a ** 3)}`] };
    if (t === 1) return { q: `$X$ has probability density function $f(x) = \\dfrac{3x^2}{${a ** 3}}$ for $0 \\le x \\le ${a}$. Find $E(X)$.`, how: one, nums: [(3 * a) / 4], a: F(3 * a, 4), sol: [`E(X) = \\int_0^{${a}} x \\cdot \\dfrac{3x^2}{${a ** 3}}\\,dx = \\dfrac{3}{${a ** 3}} \\cdot \\dfrac{${a}^4}{4} = ${F(3 * a, 4)}`] };
    const m = a / Math.SQRT2;
    return { q: `$X$ has probability density function $f(x) = \\dfrac{2x}{${a * a}}$ for $0 \\le x \\le ${a}$. Find the median of $X$, to 3 s.f.`, how: sf3, nums: [m], a: EL.sig(m, 3) + '', sol: [`F(m) = \\dfrac{m^2}{${a * a}} = \\tfrac12`, `m = \\dfrac{${a}}{\\sqrt2} = ${EL.sig(m, 4)}`] };
  };
  G['fs2-combo'] = (r) => {
    const m1 = r.int(20, 60), s1 = r.int(2, 8), m2 = r.int(15, 55), s2 = r.int(2, 8), mean = m1 - m2, vv = s1 * s1 + s2 * s2, v = 1 - Phi(-mean / Math.sqrt(vv));
    return { q: `$X \\sim N(${m1}, ${s1 * s1})$ and $Y \\sim N(${m2}, ${s2 * s2})$ are independent. Find $P(X > Y)$, to 3 decimal places.`, how: dp(3), nums: [v], tol: 6e-4, a: rd(v, 3) + '',
      sol: [`X - Y \\sim N(${mean}, ${s1 * s1} + ${s2 * s2}) = N(${mean}, ${vv})`, `P(X - Y > 0) = P\\left(Z > \\dfrac{0 - ${sq(mean)}}{\\sqrt{${vv}}}\\right) = ${rd(v, 4)}`] };
  };
  G['fs2-est'] = (r) => {
    const xb = r.int(200, 900) / 10, sd = r.int(20, 80) / 10, n = r.pick([16, 25, 36, 49, 64, 100]), [z, pc] = r.pick([[1.6449, 90], [1.96, 95], [2.5758, 99]]), h = (z * sd) / Math.sqrt(n);
    return { q: `A random sample of $${n}$ from a normal population with standard deviation $${sd}$ has mean $${xb}$. Find a $${pc}\\%$ confidence interval for the population mean, to 2 decimal places.`, how: 'Type the lower and upper limits to 2 decimal places, separated by a comma.', dp: 2, nums: [xb - h, xb + h], ordered: true, a: `(${rd(xb - h, 2)},\\ ${rd(xb + h, 2)})`,
      sol: [`\\bar x \\pm ${z}\\dfrac{\\sigma}{\\sqrt n} = ${xb} \\pm ${z} \\times \\dfrac{${sd}}{${Math.sqrt(n)}}`, `= ${xb} \\pm ${rd(h, 3)}`] };
  };
  G['fs2-hyp'] = (r) => {
    if (r() < 0.5) { const n = r.int(8, 20), s2 = r.int(20, 200) / 10, sig2 = r.int(10, 150) / 10, X = ((n - 1) * s2) / sig2;
      return { q: `A sample of $${n}$ from a normal population has $s^2 = ${s2}$. Find the test statistic for $H_0: \\sigma^2 = ${sig2}$, to 3 s.f.`, how: sf3, nums: [X], a: EL.sig(X, 3) + '', sol: [`\\dfrac{(n - 1)s^2}{\\sigma^2} = \\dfrac{${n - 1} \\times ${s2}}{${sig2}} = ${EL.sig(X, 4)}`, `\\text{Compare with } \\chi^2_{${n - 1}}`] }; }
    const v1 = r.int(20, 120) / 10, v2 = r.int(20, 120) / 10; if (v1 === v2) return G['fs2-hyp'](r);
    const n1 = r.int(6, 15), n2 = r.int(6, 15), Fv = Math.max(v1, v2) / Math.min(v1, v2);
    return { q: `Independent samples of sizes $${n1}$ and $${n2}$ from normal populations have $s_1^2 = ${v1}$ and $s_2^2 = ${v2}$. Find the test statistic $F$ for $H_0: \\sigma_1^2 = \\sigma_2^2$, with the larger variance on top, to 3 s.f.`, how: sf3, nums: [Fv], a: EL.sig(Fv, 3) + '',
      sol: [`F = \\dfrac{${Math.max(v1, v2)}}{${Math.min(v1, v2)}} = ${EL.sig(Fv, 4)}`, `\\text{Compare with } F_{${v1 > v2 ? n1 - 1 : n2 - 1},\\,${v1 > v2 ? n2 - 1 : n1 - 1}}`] };
  };
  G['fs2-t'] = (r) => {
    const n = r.int(6, 15), mu = r.int(20, 80), s = r.int(10, 60) / 10, xb = rd(mu + r.nz(-25, 25) / 10, 1), t = (xb - mu) / (s / Math.sqrt(n));
    return { q: `A sample of $${n}$ from a normal population has mean $${xb}$ and standard deviation $s = ${s}$. Find the test statistic $t$ for $H_0: \\mu = ${mu}$, to 3 s.f.`, how: sf3, nums: [t], a: EL.sig(t, 3) + '',
      sol: [`t = \\dfrac{\\bar x - \\mu}{s/\\sqrt n} = \\dfrac{${xb} - ${mu}}{${s}/\\sqrt{${n}}} = ${EL.sig(t, 4)}`, `\\text{Compare with } t_{${n - 1}}`] };
  };

  /* ---------- Further Mechanics ---------- */
  G['fm1-momentum'] = (r) => {
    if (r() < 0.5) { const m = r.int(2, 30) / 10, u = r.int(2, 15), v = -r.int(1, 12), I = m * (v - u);
      return { q: `A ball of mass $${m}$ kg hits a wall at $${u}$ m s$^{-1}$ and rebounds along the same line at $${-v}$ m s$^{-1}$. Find the magnitude of the impulse on the ball.`, how: one, nums: [Math.abs(I)], tol: 1e-6, a: `${rd(Math.abs(I), 3)}\\ \\text{N s}`,
        sol: [`\\text{Taking the original direction as positive: } u = ${u},\\ v = ${v}`, `I = m(v - u) = ${m}(${v} - ${u}) = ${rd(I, 3)}`, `|I| = ${rd(Math.abs(I), 3)}\\ \\text{N s}`] }; }
    const m1 = r.int(1, 6), m2 = r.int(1, 6), u1 = r.int(2, 9), u2 = r.int(-6, 4), v = (m1 * u1 + m2 * u2) / (m1 + m2);
    return { q: `Particles of mass $${m1}$ kg and $${m2}$ kg move along a line with velocities $${u1}$ m s$^{-1}$ and $${u2}$ m s$^{-1}$. They collide and coalesce. Find their common velocity.`, how: one, nums: [v], tol: 1e-6, a: fracOf(v),
      sol: [`${m1}(${u1}) + ${m2}(${sq(u2)}) = (${m1} + ${m2})v`, `v = ${fracOf(v)}`] };
  };
  G['fm1-work'] = (r) => {
    if (r() < 0.5) { const Pk = r.int(10, 60), R = r.int(400, 2000), v = (Pk * 1000) / R;
      return { q: `A car's engine works at $${Pk}$ kW against a constant resistance of $${R}$ N. Find its maximum speed on a level road, to 3 s.f.`, how: sf3, nums: [v], a: `${EL.sig(v, 3)}\\ \\text{m s}^{-1}`, sol: [`\\text{At maximum speed, driving force} = ${R}\\ \\text{N}`, `P = Fv \\Rightarrow v = \\dfrac{${Pk * 1000}}{${R}} = ${EL.sig(v, 4)}`] }; }
    const m = r.int(2, 20), u = r.int(0, 8), h = r.int(2, 20), v = Math.sqrt(u * u + 2 * g * h);
    return { q: `A particle of mass $${m}$ kg slides down a smooth slope, descending a vertical height of $${h}$ m. It starts with speed $${u}$ m s$^{-1}$. Find its speed at the bottom, to 3 s.f.`, how: sf3, nums: [v], a: `${EL.sig(v, 3)}\\ \\text{m s}^{-1}`,
      sol: [`\\tfrac12m(${u})^2 + m(9.8)(${h}) = \\tfrac12mv^2`, `v^2 = ${u * u} + 2(9.8)(${h}) = ${rd(v * v, 3)}`, `v = ${EL.sig(v, 4)}`] };
  };
  G['fm1-elastic'] = (r) => {
    const l = r.int(5, 30) / 10, lam = r.int(10, 80), t = r.int(0, 2);
    if (t === 0) { const m = r.int(1, 8) / 2, e = (m * g * l) / lam; return { q: `A particle of mass $${m}$ kg hangs in equilibrium on a light elastic string of natural length $${l}$ m and modulus $${lam}$ N. Find the extension, to 3 s.f.`, how: sf3, nums: [e], a: `${EL.sig(e, 3)}\\ \\text{m}`,
      sol: [`T = mg \\text{ and } T = \\dfrac{\\lambda x}{l}`, `\\dfrac{${lam}x}{${l}} = ${m}(9.8) \\Rightarrow x = ${EL.sig(e, 4)}`] }; }
    const x = r.int(1, 10) / 10;
    if (t === 1) { const E = (lam * x * x) / (2 * l); return { q: `A spring of natural length $${l}$ m and modulus $${lam}$ N is stretched by $${x}$ m. Find the elastic potential energy stored, to 3 s.f.`, how: sf3, nums: [E], a: `${EL.sig(E, 3)}\\ \\text{J}`, sol: [`\\text{EPE} = \\dfrac{\\lambda x^2}{2l} = \\dfrac{${lam}(${x})^2}{2(${l})} = ${EL.sig(E, 4)}`] }; }
    const T = (lam * x) / l;
    return { q: `An elastic string of natural length $${l}$ m and modulus $${lam}$ N is stretched by $${x}$ m. Find the tension, to 3 s.f.`, how: sf3, nums: [T], a: `${EL.sig(T, 3)}\\ \\text{N}`, sol: [`T = \\dfrac{\\lambda x}{l} = \\dfrac{${lam}(${x})}{${l}} = ${EL.sig(T, 4)}`] };
  };
  G['fm1-coll2'] = (r) => {
    const u = r.int(3, 15), al = r.pick([30, 40, 45, 50, 60]), e = r.pick([0.25, 0.4, 0.5, 0.6, 0.75]), vp = u * Math.cos(al * deg), vn = e * u * Math.sin(al * deg), sp = Math.hypot(vp, vn), ang = Math.atan2(vn, vp) / deg, wantA = r() < 0.5;
    return { q: `A smooth sphere hits a smooth fixed wall at $${u}$ m s$^{-1}$, moving at $${al}^\\circ$ to the wall. The coefficient of restitution is $${e}$. Find ${wantA ? 'the angle its new path makes with the wall, in degrees' : 'its speed after the impact'}, to 3 s.f.`, how: sf3, nums: [wantA ? ang : sp], a: wantA ? `${EL.sig(ang, 3)}^\\circ` : `${EL.sig(sp, 3)}\\ \\text{m s}^{-1}`,
      sol: [`\\text{Along the wall: } ${u}\\cos${al}^\\circ = ${EL.sig(vp, 4)} \\text{ (unchanged)}`, `\\text{Perpendicular: } ${e} \\times ${u}\\sin${al}^\\circ = ${EL.sig(vn, 4)}`, wantA ? `\\tan\\beta = \\dfrac{${EL.sig(vn, 4)}}{${EL.sig(vp, 4)}} \\Rightarrow \\beta = ${EL.sig(ang, 4)}^\\circ` : `v = \\sqrt{${EL.sig(vp, 4)}^2 + ${EL.sig(vn, 4)}^2} = ${EL.sig(sp, 4)}`] };
  };
  G['fm2-circular'] = (r) => {
    if (r() < 0.5) { const L = r.int(5, 30) / 10, t = r.pick([20, 30, 40, 45, 50, 60]), w = Math.sqrt(g / (L * Math.cos(t * deg)));
      return { q: `A particle on a light string of length $${L}$ m moves as a conical pendulum, with the string at $${t}^\\circ$ to the vertical. Find its angular speed, to 3 s.f.`, how: sf3, nums: [w], a: `${EL.sig(w, 3)}\\ \\text{rad s}^{-1}`,
        sol: [`T\\cos${t}^\\circ = mg`, `T\\sin${t}^\\circ = m\\omega^2(${L}\\sin${t}^\\circ) \\Rightarrow T = ${L}m\\omega^2`, `\\omega^2 = \\dfrac{9.8}{${L}\\cos${t}^\\circ} \\Rightarrow \\omega = ${EL.sig(w, 4)}`] }; }
    const m = r.int(1, 10) / 2, R = r.int(5, 40) / 10, v = r.int(2, 12), Fc = (m * v * v) / R;
    return { q: `A particle of mass $${m}$ kg moves in a horizontal circle of radius $${R}$ m at a constant $${v}$ m s$^{-1}$. Find the resultant force on it, to 3 s.f.`, how: sf3, nums: [Fc], a: `${EL.sig(Fc, 3)}\\ \\text{N}`, sol: [`F = \\dfrac{mv^2}{r} = \\dfrac{${m}(${v})^2}{${R}} = ${EL.sig(Fc, 4)}\\ \\text{N towards the centre}`] };
  };
  G['fm2-com1'] = (r) => {
    if (r() < 0.5) { const ms = [r.int(1, 6), r.int(1, 6), r.int(1, 6)], xs = [r.int(-4, 5), r.int(-4, 5), r.int(-4, 5)], M = ms[0] + ms[1] + ms[2], xb = (ms[0] * xs[0] + ms[1] * xs[1] + ms[2] * xs[2]) / M;
      return { q: `Particles of mass $${ms.join(',\\ ')}$ kg are placed at $x = ${xs.join(',\\ ')}$ on the $x$-axis. Find the $x$-coordinate of their centre of mass.`, how: one, nums: [xb], a: fracOf(xb),
        sol: [`\\bar x = \\dfrac{\\sum mx}{\\sum m} = \\dfrac{${ms.map((m, i) => `${m}(${xs[i]})`).join(' + ')}}{${M}}`, `= ${fracOf(xb)}`] }; }
    const rr = r.int(2, 12), d = (4 * rr) / (3 * Math.PI);
    return { q: `Find the distance of the centre of mass of a uniform semicircular lamina of radius $${rr}$ cm from its straight edge, to 3 s.f.`, how: sf3, nums: [d], a: `${EL.sig(d, 3)}\\ \\text{cm}`, sol: [`\\bar y = \\dfrac{4r}{3\\pi} = \\dfrac{4(${rr})}{3\\pi} = ${EL.sig(d, 4)}`] };
  };
  G['fm2-com2'] = (r) => {
    const n = r.int(1, 4), a = r.int(1, 6), xb = ((n + 1) * a) / (n + 2), xn = n === 1 ? 'x' : `x^{${n}}`;
    return { q: `A uniform lamina occupies the region between $y = ${xn}$, the $x$-axis and $x = ${a}$. Find the $x$-coordinate of its centre of mass.`, how: one, nums: [xb], a: F((n + 1) * a, n + 2),
      sol: [`\\bar x = \\dfrac{\\int_0^{${a}} x \\cdot ${xn}\\,dx}{\\int_0^{${a}} ${xn}\\,dx}`, `= \\dfrac{${a}^{${n + 2}}/${n + 2}}{${a}^{${n + 1}}/${n + 1}} = ${F((n + 1) * a, n + 2)}`] };
  };
  G['fm2-kin'] = (r) => {
    const k = r.int(1, 6), x0 = r.int(0, 2), v0 = r.int(1, 6), X = x0 + r.int(1, 3), v = Math.sqrt(v0 * v0 + k * (X * X - x0 * x0));
    return { q: `A particle moves in a straight line with acceleration $${k === 1 ? '' : k}x$ m s$^{-2}$, where $x$ m is its displacement. When $x = ${x0}$, $v = ${v0}$. Find $v$ when $x = ${X}$, to 3 s.f.`, how: sf3, nums: [v], a: EL.sig(v, 3) + '',
      sol: [`v\\dfrac{dv}{dx} = ${k === 1 ? '' : k}x \\Rightarrow \\tfrac12v^2 = \\tfrac{${k}}{2}x^2 + C`, `v^2 = ${k === 1 ? '' : k}x^2 ${sg(v0 * v0 - k * x0 * x0)}`, `x = ${X}: \\ v = \\sqrt{${v0 * v0 + k * (X * X - x0 * x0)}} = ${EL.sig(v, 4)}`] };
  };
  G['fm2-dyn'] = (r) => {
    const a = r.int(2, 10) / 2, w = r.int(1, 6), x = rd(r() * a * 0.9, 1), v = w * Math.sqrt(a * a - x * x);
    if (r() < 0.4) return { q: `A particle moves with simple harmonic motion of amplitude $${a}$ m and period $\\dfrac{2\\pi}{${w}}$ s. Find its maximum speed.`, how: one, nums: [a * w], tol: 1e-6, a: `${rd(a * w, 3)}\\ \\text{m s}^{-1}`, sol: [`\\omega = ${w}`, `v_{\\max} = a\\omega = ${a} \\times ${w} = ${rd(a * w, 3)}`] };
    return { q: `A particle moves with simple harmonic motion of amplitude $${a}$ m, with $\\ddot x = -${w * w}x$. Find its speed when $x = ${x}$, to 3 s.f.`, how: sf3, nums: [v], a: EL.sig(v, 3) + '',
      sol: [`v^2 = \\omega^2(a^2 - x^2) = ${w * w}(${a}^2 - ${x}^2)`, `v = ${EL.sig(v, 4)}`] };
  };

  /* ---------- Decision Mathematics: small networks ---------- */
  const LET = 'ABCDEFGH';
  function network(r, n, p) {
    const W = Array.from({ length: n }, () => Array(n).fill(0));
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (j === i + 1 || r() < p) W[i][j] = W[j][i] = r.int(2, 20);
    return W;
  }
  const netTable = (W) => table(['', ...W.map((_, i) => LET[i])], W.map((row, i) => [LET[i], ...row.map((v, j) => (i === j ? '–' : v || '–'))]));
  function floyd(W) { const n = W.length, D = W.map((row, i) => row.map((v, j) => (i === j ? 0 : v || Infinity))); for (let k = 0; k < n; k++) for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (D[i][k] + D[k][j] < D[i][j]) D[i][j] = D[i][k] + D[k][j]; return D; }
  function kruskal(W) { const n = W.length, E = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (W[i][j]) E.push([W[i][j], i, j]); E.sort((a, b) => a[0] - b[0]); const p = [...Array(n).keys()], f = (x) => (p[x] === x ? x : (p[x] = f(p[x]))); const used = []; E.forEach(([w, i, j]) => { const a = f(i), b = f(j); if (a !== b) { p[a] = b; used.push([w, i, j]); } }); return used; }
  G['d1-algo'] = (r) => {
    const B = r.pick([10, 12, 15, 20]), items = Array.from({ length: r.int(7, 10) }, () => r.int(2, B - 1)), tot = items.reduce((a, b) => a + b, 0);
    if (r() < 0.5) { const lb = Math.ceil(tot / B); return { q: `Items of sizes $${items.join(',\\ ')}$ are to be packed into bins of size $${B}$. Find the lower bound for the number of bins.`, how: one, nums: [lb], a: String(lb), sol: [`\\text{Total size} = ${tot}`, `\\left\\lceil\\dfrac{${tot}}{${B}}\\right\\rceil = ${lb}`] }; }
    const s = items.slice().sort((a, b) => b - a), bins = []; s.forEach((v) => { const i = bins.findIndex((c) => c + v <= B); if (i < 0) bins.push(v); else bins[i] += v; });
    return { q: `Use first-fit decreasing to pack items of sizes $${items.join(',\\ ')}$ into bins of size $${B}$. How many bins are used?`, how: one, nums: [bins.length], a: String(bins.length), sol: [`\\text{In decreasing order: } ${s.join(',\\ ')}`, `\\text{Each item goes in the first bin with room. Bin totals: } ${bins.join(',\\ ')}`] };
  };
  G['d1-graphs'] = (r) => {
    const t = r.int(0, 2);
    if (t === 0) { const n = r.int(4, 12); return { q: `How many edges does the complete graph $K_{${n}}$ have?`, how: one, nums: [(n * (n - 1)) / 2], a: String((n * (n - 1)) / 2), sol: [`\\tfrac12n(n - 1) = \\tfrac12(${n})(${n - 1}) = ${(n * (n - 1)) / 2}`] }; }
    if (t === 1) { const m = r.int(2, 6), n = r.int(2, 7); return { q: `How many edges does the complete bipartite graph $K_{${m},${n}}$ have?`, how: one, nums: [m * n], a: String(m * n), sol: [`\\text{Each of the } ${m} \\text{ vertices joins each of the } ${n}: \\ ${m} \\times ${n} = ${m * n}`] }; }
    const n = r.int(5, 8), dg = Array(n).fill(0); let E = 0;
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (r() < 0.45) { dg[i]++; dg[j]++; E++; }
    if (E < 4) return G['d1-graphs'](r);
    return { q: `A simple graph has vertices of degrees $${dg.join(',\\ ')}$. How many edges does it have?`, how: one, nums: [E], a: String(E), sol: [`\\text{Sum of degrees} = ${2 * E} = 2 \\times \\text{number of edges}`, `\\text{Edges} = ${E}`] };
  };
  G['d1-algos'] = (r) => {
    const n = r.int(5, 6), W = network(r, n, 0.55);
    if (r() < 0.5) { const T = kruskal(W), tot = T.reduce((s, e) => s + e[0], 0);
      return { q: `The table gives the weights of the arcs of a network (– means no arc).${netTable(W)}Find the total weight of a minimum spanning tree.`, how: one, nums: [tot], a: String(tot),
        sol: [`\\text{Kruskal: take the arcs in order of weight, rejecting any that make a cycle}`, `${T.map(([w, i, j]) => `\\text{${LET[i]}${LET[j]}}\\ ${w}`).join(',\\ ')}`, `\\text{Total} = ${tot}`] }; }
    const D = floyd(W), d = D[0][n - 1];
    return { q: `The table gives the weights of the arcs of a network (– means no arc).${netTable(W)}Use Dijkstra's algorithm to find the length of the shortest route from A to ${LET[n - 1]}.`, how: one, nums: [d], a: String(d),
      sol: [`\\text{Final labels: } ${D[0].map((v, i) => `\\text{${LET[i]}}\\ ${v}`).join(',\\ ')}`, `\\text{Shortest route A to ${LET[n - 1]}} = ${d}`] };
  };
  G['d1-route'] = (r) => {
    const n = r.int(5, 6), W = network(r, n, 0.5), dg = W.map((row) => row.filter((v) => v).length), odd = dg.map((d, i) => (d % 2 ? i : -1)).filter((i) => i >= 0);
    if (odd.length !== 2 && odd.length !== 4) return G['d1-route'](r);
    const D = floyd(W); let tot = 0; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) tot += W[i][j];
    let best, how;
    if (odd.length === 2) { best = D[odd[0]][odd[1]]; how = [`\\text{Odd vertices: ${odd.map((i) => LET[i]).join(', ')}}`, `\\text{Repeat the shortest route ${LET[odd[0]]}${LET[odd[1]]}} = ${best}`]; }
    else { const [a, b, c, d] = odd, P = [[a, b, c, d], [a, c, b, d], [a, d, b, c]].map(([p, q, s, t]) => [D[p][q] + D[s][t], `${LET[p]}${LET[q]} + ${LET[s]}${LET[t]}`]); P.sort((x, y) => x[0] - y[0]); best = P[0][0]; how = [`\\text{Odd vertices: ${odd.map((i) => LET[i]).join(', ')}}`, P.map(([v, s]) => `\\text{${s}} = ${v}`).join(',\\ '), `\\text{Least} = ${best}`]; }
    return { q: `The table gives the lengths of the roads in a network (– means no road).${netTable(W)}Find the length of the shortest route that travels every road at least once and returns to its start.`, how: one, nums: [tot + best], a: String(tot + best),
      sol: [`\\text{Total of all roads} = ${tot}`, ...how, `${tot} + ${best} = ${tot + best}`] };
  };
  G['d1-tsp'] = (r) => {
    const n = 5, W = Array.from({ length: n }, () => Array(n).fill(0)), pool = []; for (let v = 5; v <= 40; v++) pool.push(v);
    for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
    let z = 0; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) W[i][j] = W[j][i] = pool[z++];
    if (r() < 0.5) { const seen = [0]; let cur = 0, len = 0; while (seen.length < n) { let b = -1; for (let j = 0; j < n; j++) if (!seen.includes(j) && (b < 0 || W[cur][j] < W[cur][b])) b = j; len += W[cur][b]; seen.push(b); cur = b; } len += W[cur][0];
      return { q: `The table gives the distances between five towns.${netTable(W)}Use the nearest neighbour algorithm, starting at A, to find an upper bound for the travelling salesman problem.`, how: one, nums: [len], a: String(len), sol: [`\\text{Tour: } ${seen.map((i) => LET[i]).join('')}\\text{A}`, `\\text{Length} = ${len}`] }; }
    const del = r.int(0, n - 1), keep = [...Array(n).keys()].filter((i) => i !== del), sub = keep.map((i) => keep.map((j) => W[i][j])), mst = kruskal(sub).reduce((s, e) => s + e[0], 0), two = W[del].filter((_, j) => j !== del).sort((a, b) => a - b).slice(0, 2), lb = mst + two[0] + two[1];
    return { q: `The table gives the distances between five towns.${netTable(W)}Find a lower bound for the travelling salesman problem by deleting ${LET[del]}.`, how: one, nums: [lb], a: String(lb),
      sol: [`\\text{Minimum spanning tree of the rest} = ${mst}`, `\\text{Two shortest arcs from ${LET[del]}: } ${two[0]} + ${two[1]}`, `\\text{Lower bound} = ${lb}`] };
  };
  G['d1-lp'] = (r) => {
    const V = [[0, 0], [r.int(4, 12), 0], [r.int(3, 10), r.int(3, 10)], [0, r.int(4, 12)]];
    if ((V[2][0] - V[1][0]) * (V[3][1] - V[2][1]) + V[2][0] * V[2][1] <= 0) return G['d1-lp'](r);
    const a =r.int(1, 8), b = r.int(1, 8), vals = V.map(([x, y]) => a * x + b * y), best = Math.max(...vals), k = vals.indexOf(best);
    return { q: `The feasible region of a linear programming problem has vertices $${V.map(([x, y]) => `(${x}, ${y})`).join(',\\ ')}$. Find the maximum value of $P = ${a === 1 ? '' : a}x + ${b === 1 ? '' : b}y$.`, how: one, nums: [best], a: String(best),
      sol: [`P \\text{ at each vertex: } ${vals.join(',\\ ')}`, `\\text{Maximum } ${best} \\text{ at } (${V[k][0]}, ${V[k][1]})`] };
  };
  G['d1-simplex'] = (r) => {
    const c = [r.int(2, 6), r.int(1, 5)]; if (c[0] === c[1]) return G['d1-simplex'](r);
    const rows =[[r.int(1, 4), r.int(1, 4), r.int(10, 40)], [r.int(1, 4), r.int(1, 4), r.int(10, 40)]], e = c[0] >= c[1] ? 0 : 1, ratios = rows.map((rw) => rw[2] / rw[e]), k = ratios[0] <= ratios[1] ? 0 : 1, P1 = c[e] * ratios[k];
    return { q: `Maximise $P = ${c[0]}x + ${c[1]}y$ subject to $${rows[0][0] === 1 ? '' : rows[0][0]}x + ${rows[0][1] === 1 ? '' : rows[0][1]}y \\le ${rows[0][2]}$, $${rows[1][0] === 1 ? '' : rows[1][0]}x + ${rows[1][1] === 1 ? '' : rows[1][1]}y \\le ${rows[1][2]}$ and $x, y \\ge 0$. Starting at the origin, carry out one iteration of the simplex algorithm. What is $P$ after it?`, how: one, nums: [P1], tol: 1e-6, a: fracOf(P1),
      sol: [`\\text{Pivot column: } ${e ? 'y' : 'x'} \\text{ (most negative entry in the objective row, } -${c[e]})`, `\\theta = ${fracOf(ratios[0])},\\ ${fracOf(ratios[1])} \\Rightarrow \\text{pivot row } ${k + 1}`, `${e ? 'y' : 'x'} = ${fracOf(ratios[k])},\\ P = ${c[e]} \\times ${fracOf(ratios[k])} = ${fracOf(P1)}`] };
  };
  G['d1-cpa'] = (r) => {
    const n = r.int(6, 8), dur = Array.from({ length: n }, () => r.int(2, 9)), pre = dur.map((_, i) => (i < 2 ? [] : [...new Set([r.int(0, i - 1), ...(r() < 0.5 ? [r.int(0, i - 1)] : [])])].sort()));
    const es = []; dur.forEach((d, i) => (es[i] = pre[i].reduce((m, j) => Math.max(m, es[j] + dur[j]), 0))); const T = Math.max(...dur.map((d, i) => es[i] + d));
    const tbl = table(['Activity', 'Duration', 'Preceded by'], dur.map((d, i) => [LET[i], d, pre[i].map((j) => LET[j]).join(', ') || '–']));
    return { q: `A project has these activities.${tbl}Find the minimum time to complete the project.`, how: one, nums: [T], a: String(T),
      sol: [`\\text{Early start times: } ${es.map((v, i) => `\\text{${LET[i]}}\\ ${v}`).join(',\\ ')}`, `\\text{Project time} = \\max(\\text{early start} + \\text{duration}) = ${T}`] };
  };
  G['d2-transport'] = (r) => {
    const S = [r.int(10, 40), r.int(10, 40), r.int(10, 40)], tot = S[0] + S[1] + S[2], d1 = r.int(5, tot - 15), d2 = r.int(5, tot - d1 - 5), D = [d1, d2, tot - d1 - d2], C = S.map(() => D.map(() => r.int(2, 15)));
    const s = S.slice(), d = D.slice(), X = S.map(() => D.map(() => 0)); let i = 0, j = 0; while (i < 3 && j < 3) { const q = Math.min(s[i], d[j]); X[i][j] = q; s[i] -= q; d[j] -= q; if (s[i] === 0) i++; else j++; }
    const cost = X.reduce((t, row, a) => t + row.reduce((u, q, b) => u + q * C[a][b], 0), 0);
    const tbl = table(['', 'P', 'Q', 'R', 'Supply'], C.map((row, a) => ['XYZ'[a], ...row, S[a]]).concat([['Demand', ...D, tot]]));
    return { q: `The table shows unit transport costs, supplies and demands.${tbl}Find the total cost of the initial solution given by the north-west corner method.`, how: one, nums: [cost], a: String(cost),
      sol: [`\\text{Allocations: } ${X.map((row, a) => row.map((q, b) => (q ? `\\text{${'XYZ'[a]}${'PQR'[b]}}\\ ${q}` : '')).filter(Boolean).join(',\\ ')).filter(Boolean).join(',\\ ')}`, `\\text{Cost} = ${cost}`] };
  };
  G['d2-alloc'] = (r) => {
    const C = [0, 1, 2].map(() => [0, 1, 2].map(() => r.int(5, 40))), perms = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]], costs = perms.map((p) => p.reduce((s, c, w) => s + C[w][c], 0)), best = Math.min(...costs), bp = perms[costs.indexOf(best)];
    const tbl = table(['', 'Task 1', 'Task 2', 'Task 3'], C.map((row, w) => ['ABC'[w], ...row]));
    return { q: `Three workers A, B and C are each to do one task; the table gives the costs.${tbl}Find the minimum total cost.`, how: one, nums: [best], a: String(best),
      sol: [`\\text{Hungarian algorithm (or check the six allocations)}`, `\\text{A}\\to${bp[0] + 1},\\ \\text{B}\\to${bp[1] + 1},\\ \\text{C}\\to${bp[2] + 1}: \\ ${best}`] };
  };
  G['d2-flows1'] = (r) => {
    const cap = { SA: r.int(5, 20), SB: r.int(5, 20), AB: r.int(2, 10), AT: r.int(5, 20), BT: r.int(5, 20) };
    const cuts = [['\\{S\\}', cap.SA + cap.SB], ['\\{S, A\\}', cap.AT + cap.AB + cap.SB], ['\\{S, B\\}', cap.SA + cap.BT], ['\\{S, A, B\\}', cap.AT + cap.BT]];
    const minCut = Math.min(...cuts.map((c) => c[1]));
    return { q: `A network has arcs $SA\\ (${cap.SA})$, $SB\\ (${cap.SB})$, $AB\\ (${cap.AB})$, $AT\\ (${cap.AT})$ and $BT\\ (${cap.BT})$, with the capacities in brackets and $AB$ directed from $A$ to $B$. Find the maximum flow from $S$ to $T$.`, how: one, nums: [minCut], a: String(minCut),
      sol: [`\\text{Cuts: } ${cuts.map(([s, v]) => `${s}: ${v}`).join(',\\ ')}`, `\\text{Maximum flow} = \\text{minimum cut} = ${minCut}`] };
  };
  G['d2-flows2'] = (r) => {
    const arcs = [['SA', r.int(0, 4), r.int(8, 20)], ['SB', r.int(0, 4), r.int(8, 20)], ['BA', r.int(0, 3), r.int(4, 10)], ['AT', r.int(0, 4), r.int(8, 20)], ['BT', r.int(0, 4), r.int(8, 20)]];
    const cap = arcs.find((a) => a[0] === 'SB')[2] + arcs.find((a) => a[0] === 'AT')[2] - arcs.find((a) => a[0] === 'BA')[1];
    return { q: `A network has arcs with lower and upper capacities: ${arcs.map(([n, l, u]) => `$${n}\\ [${l}, ${u}]$`).join(', ')}, where $BA$ is directed from $B$ to $A$. Find the capacity of the cut that separates $\\{S, A\\}$ from $\\{B, T\\}$.`, how: one, nums: [cap], a: String(cap),
      sol: [`\\text{Arcs from } \\{S, A\\} \\text{ to } \\{B, T\\}: SB \\text{ and } AT \\text{ (upper capacities)}`, `\\text{Arc } BA \\text{ crosses back: subtract its lower capacity}`, `${arcs[1][2]} + ${arcs[3][2]} - ${arcs[2][1]} = ${cap}`] };
  };
  G['d2-dp'] = (r) => {
    const st = [['S'], ['A', 'B'], ['C', 'D'], ['T']], w = {}; st.forEach((layer, k) => { if (k < 3) layer.forEach((u) => st[k + 1].forEach((v) => (w[u + v] = r.int(2, 15)))); });
    const longest = r() < 0.4, best = {}; best.T = 0; for (let k = 2; k >= 0; k--) st[k].forEach((u) => (best[u] = (longest ? Math.max : Math.min)(...st[k + 1].map((v) => w[u + v] + best[v]))));
    return { q: `In a staged network the arc weights are ${Object.entries(w).map(([k, v]) => `$${k}\\ ${v}$`).join(', ')}. Use dynamic programming to find the ${longest ? 'longest' : 'shortest'} route from $S$ to $T$. Type its length.`, how: one, nums: [best.S], a: String(best.S),
      sol: [`\\text{Work back from } T: \\ ${['C', 'D', 'A', 'B'].map((u) => `${u}\\ ${best[u]}`).join(',\\ ')}`, `S: \\ ${best.S}`] };
  };
  G['d2-games'] = (r) => {
    let a, b, c, d; do { a = r.int(-5, 6); b = r.int(-5, 6); c = r.int(-5, 6); d = r.int(-5, 6); } while (Math.max(Math.min(a, b), Math.min(c, d)) === Math.min(Math.max(a, c), Math.max(b, d)) || a + d - b - c === 0);
    const v = (a * d - b * c) / (a + d - b - c), p = (d - c) / (a + d - b - c), wantP = r() < 0.4;
    return { q: `A zero-sum game has pay-off matrix for player A $\\begin{pmatrix} ${a} & ${b} \\\\ ${c} & ${d} \\end{pmatrix}$, which has no stable solution. Find ${wantP ? 'the probability with which A should play the first row' : 'the value of the game to A'}.`, how: one, nums: [wantP ? p : v], tol: 1e-6, a: fracOf(wantP ? p : v),
      sol: [`\\text{A plays row 1 with probability } p: \\ ${a}p + ${sq(c)}(1 - p) = ${b}p + ${sq(d)}(1 - p)`, `p = ${fracOf(p)}`, `\\text{Value} = ${fracOf(v)}`] };
  };
  G['d2-recur'] = (r) => {
    const a = r.pick([2, 3, -2, 4]), b = r.nz(-5, 8), u0 = r.int(1, 10), N = r.int(4, 7), c = b / (1 - a); let u = u0; for (let i = 0; i < N; i++) u = a * u + b;
    return { q: `$u_{n+1} = ${a}u_n ${sg(b)}$ with $u_0 = ${u0}$. Find the general solution and use it to find $u_{${N}}$.`, how: one, nums: [u], a: String(u),
      sol: [`\\text{Particular solution } u_n = c: \\ c = ${a}c ${sg(b)} \\Rightarrow c = ${fracOf(c)}`, `u_n = A(${a})^n ${c < 0 ? '-' : '+'} ${fracOf(Math.abs(c))}, \\ u_0 = ${u0} \\Rightarrow A = ${fracOf(u0 - c)}`, `u_{${N}} = ${u}`] };
  };
  G['d2-decision'] = (r) => {
    const p = r.int(2, 8) / 10, w1 = r.int(5, 40) * 10, l1 = -r.int(1, 20) * 10, safe = r.int(2, 25) * 10, emv = p * w1 + (1 - p) * l1, best = Math.max(emv, safe);
    return { q: `A company can launch a product (success with probability $${p}$, profit ${w1}; failure, profit ${l1}) or sell the idea for a certain ${safe}. Using expected monetary value, find the EMV of the best decision.`, how: one, nums: [best], tol: 1e-6, a: String(rd(best, 2)),
      sol: [`\\text{EMV(launch)} = ${p}(${w1}) + ${rd(1 - p, 2)}(${l1}) = ${rd(emv, 2)}`, `\\text{EMV(sell)} = ${safe}`, `\\text{Choose ${emv >= safe ? 'launch' : 'sell'}: } ${rd(best, 2)}`] };
  };

  /* write each generated formula the way a teacher would: a negative number in brackets before a power ((-3)^2, not -3^2),
     no '+ -3' or '- -3', no 0x terms, no 1x (x), no fraction over 1. Only what is shown changes; the checks use expr and nums. */
  const tidy = (t) => typeof t !== 'string' ? t : t
    .replace(/(^|[({\[=+\-,|&]\s*)-(\d+(?:\.\d+)?)(?=\^\{?\d)/g, '$1(-$2)')
    .replace(/ ([+\-]) -(?=[\d.a-zA-Z\\(])/g, (m, s1) => (s1 === '+' ? ' - ' : ' + '))
    .replace(/ [+\-] 0(?:\.0+)?[a-z](?:'+|\^\{?\d+\}?)?(?=\s|$|[)=,}])/g, '')
    .replace(/\\[dt]?frac\{(-?[^{}+\-\s]+)\}\{1\}/g, (m, x) => (/^-?\d+(\.\d+)?$/.test(x) ? x : `{${x}}`))
    .replace(/(?<![\d.\w\\}^_])1(?=[a-z](?![a-z])|\\(?:sin|cos|tan|sec|cot|csc|cosec|ln|log|exp|pi|sqrt|theta|sinh|cosh|tanh|arcsin|arccos|arctan)(?![a-zA-Z]))/g, '')
    .replace(/(^|=\s*)0 ([+\-]) (?=[\d.]*(?:i\b|\\mathbf))/g, (m, pre, s1) => pre + (s1 === '-' ? '-' : ''));
  const tidyQ = (q) => (typeof q === 'string' ? q.replace(/\$[^$]+\$/g, (m) => tidy(m)) : q);
  EL.tidyTex = tidy;

  /* record the precision each hint asks for, so an answer rounded to it is always accepted */
  Object.keys(G).forEach((id) => {
    const f = G[id]; if (!f) return;
    G[id] = (r) => {
      const o = f(r), h = o.how || '';
      o.q = tidyQ(o.q); o.a = tidy(o.a); if (Array.isArray(o.sol)) o.sol = o.sol.map(tidy);
      if (o.sf == null && o.dp == null) {
        const s = /(\d) significant figure|(\d) s\.f\./.exec(h), d = /(\d) decimal place|(\d) d\.p\./.exec(h);
        if (s) o.sf = +(s[1] || s[2]); else if (d) o.dp = +(d[1] || d[2]);
      }
      return o;
    };
  });
})();
