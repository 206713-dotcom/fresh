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
  const dp = (k) => `Type a number, correct to ${k} decimal place${k > 1 ? 's' : ''}.`;
  const sf3 = 'Type a number to 3 significant figures (or better).';
  const deg = Math.PI / 180;

  /* ---------- Book I ---------- */
  G['ig-types'] = (r) => {
    const a = r.pick([2, 2, 3]) ** r.int(1, 3) * r.pick([3, 5, 7]), b = r.pick([2, 3]) ** r.int(1, 3) * r.pick([5, 7, 11]);
    if (a === b) return G['ig-types'](r);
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
    const d = r.int(12, 48) * 10, t = r.int(25, 60) / 10;
    return { q: `A car travels $${d}$ km, correct to the nearest 10 km, in $${t.toFixed(1)}$ hours, correct to 1 decimal place. Find the upper bound of its average speed in km/h.`, how: dp(2), nums: [(d + 5) / (t - 0.05)], tol: 0.01,
      a: rd((d + 5) / (t - 0.05), 2) + '', sol: [`\\text{Upper bound of distance} = ${d + 5}`, `\\text{Lower bound of time} = ${rd(t - 0.05, 2)}`, `\\text{speed}_{\\max} = \\dfrac{${d + 5}}{${rd(t - 0.05, 2)}} = ${rd((d + 5) / (t - 0.05), 2)}`] };
  };
  G['ig-ratio'] = (r) => {
    const a = r.int(2, 7), b = r.int(2, 9), k = r.int(4, 25), tot = (a + b) * k;
    if (EL.gcd(a, b) !== 1) return G['ig-ratio'](r);
    return { q: `Share &#36;${tot} in the ratio $${a} : ${b}$. Give both shares.`, how: nums, nums: [a * k, b * k], a: `${a * k},\\ ${b * k}`,
      sol: [`${a} + ${b} = ${a + b}\\text{ parts}`, `\\text{one part} = ${tot} \\div ${a + b} = ${k}`, `${a} \\times ${k} = ${a * k},\\quad ${b} \\times ${k} = ${b * k}`] };
  };
  const money = (v) => (Number.isInteger(rd(v, 2)) ? String(rd(v, 2)) : v.toFixed(2));
  G['ig-percent'] = (r) => {
    if (r() < 0.5) { const p = r.pick([5, 8, 12, 15, 20, 25, 30]), up = r() < 0.5, orig = r.int(4, 60) * 10, now = orig * (1 + (up ? p : -p) / 100);
      return { q: `After ${p === 8 ? 'an' : 'a'} ${p}% ${up ? 'increase' : 'decrease'}, a price is &#36;${money(now)}. Find the original price.`, how: one, nums: [orig], a: '\\$' + orig,
        sol: [`\\text{multiplier} = ${rd(1 + (up ? p : -p) / 100, 2)}`, `${money(now)} \\div ${rd(1 + (up ? p : -p) / 100, 2)} = ${orig}`] }; }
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
      /* factorised completely: 2x^2 + 10x + 8 = 2(x + 4)(x + 1), never (2x + 8)(x + 1) */
      const co = [a, -(p + a * q), p * q], g = EL.gcd(a, p), f1 = P([a / g, -p / g]);
      return { q: `Solve $${P(co)} = 0$ by factorising.`, how: nums, nums: [p / a, q], a: p / a === q ? `x = ${q}` : `x = ${F(p, a)} \\text{ or } x = ${q}`,
        sol: [`${P(co)} = ${g > 1 ? g : ''}(${f1})(${P([1, -q])})`, `${f1} = 0 \\Rightarrow x = ${F(p, a)}`, `${P([1, -q])} = 0 \\Rightarrow x = ${q}`] }; }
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
    const k = r.int(2, 9), x0 = r.int(2, 5), x2 = r.int(6, 10), inv = r() < 0.5, x1 = inv && x0 === 3 ? 4 : x0;   /* never a rounded y in the question */
    const y1 = inv ? k / (x1 * x1) : k * x1 * x1, y2 = inv ? k / (x2 * x2) : k * x2 * x2, ans = inv ? F(k, x2 * x2) : String(y2);
    return { q: `$y$ is ${inv ? 'inversely proportional to the square of' : 'directly proportional to the square of'} $x$. When $x = ${x1}$, $y = ${rd(y1, 4)}$. Find $y$ when $x = ${x2}$.`, how: one, nums: [y2], tol: 1e-4, a: ans,
      sol: [inv ? `y = \\dfrac{k}{x^2}` : `y = kx^2`, `k = ${k}`, `y = ${ans}`] };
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
    const inv = `\\dfrac{${P([1, -b])}}{${a}}`;
    return { q: `$f(x) = ${P([a, b])}$. Find $f^{-1}(x)$.`, how: ex(), expr: `(x-(${b}))/${a}`, a: inv, sol: [`y = ${P([a, b])} \\Rightarrow x = ${P([a, b], 'y')}`, `y = ${inv}`] };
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
  /* ig-angles: angle facts, parallel lines, polygons and symmetry */
  const igAngList = (a) => a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1];
  const igAngName = { 4: 'quadrilateral', 5: 'pentagon', 6: 'hexagon', 7: 'heptagon', 8: 'octagon' };
  const igAngSym = [['an isosceles triangle', 1, 1, 'the line through the vertex and the middle of the base', 'only a full turn'], ['an equilateral triangle', 3, 3, 'one line through each vertex', 'every third of a turn'],
    ['a rectangle', 2, 2, 'the two lines through the middles of opposite sides', 'every half turn'], ['a rhombus', 2, 2, 'the two diagonals', 'every half turn'], ['a square', 4, 4, 'the two diagonals and the two lines through the middles of opposite sides', 'every quarter turn'],
    ['a kite', 1, 1, 'the long diagonal only', 'only a full turn'], ['a parallelogram', 0, 2, 'none: folding never matches the halves', 'every half turn'], ['an isosceles trapezium', 1, 1, 'the line through the middles of the parallel sides', 'only a full turn'],
    ['a regular pentagon', 5, 5, 'one line through each vertex', 'every fifth of a turn'], ['a regular hexagon', 6, 6, 'three through opposite vertices and three through the middles of opposite sides', 'every sixth of a turn'], ['a regular octagon', 8, 8, 'four through opposite vertices and four through the middles of opposite sides', 'every eighth of a turn']];
  const igAngSolid = [['a cuboid whose edges are three different lengths', 3, 'one plane parallel to each pair of opposite faces'], ['a cube', 9, '3 planes parallel to the faces and 6 through opposite edges'],
    ['a square-based pyramid with its vertex directly above the centre of the base', 4, '2 planes through opposite edges of the base and 2 through the middles of opposite base edges'],
    ['a prism whose cross-section is an equilateral triangle', 4, '3 planes along the length, one through each edge, and 1 across the middle'], ['a prism whose cross-section is a regular hexagon', 7, '6 planes along the length and 1 across the middle'],
    ['a cuboid with two square faces and four longer rectangular faces', 5, '4 planes along the length, as for a square, and 1 across the middle']];
  G['ig-angles'] = (r) => {
    const m = r.int(0, 8);
    if (m === 1) {
      const n = r.int(5, 20), S = (n - 2) * 180;
      if (r() < 0.5) return { q: `Find the sum of the interior angles of a polygon with $${n}$ sides.`, how: one, nums: [S], a: `${S}^\\circ`, sol: [`\\text{sum} = (n - 2) \\times 180^\\circ`, `= (${n} - 2) \\times 180^\\circ = ${n - 2} \\times 180^\\circ = ${S}^\\circ`] };
      return { q: `The interior angles of a polygon add up to $${S}^\\circ$. How many sides does the polygon have?`, how: one, nums: [n], a: String(n), sol: [`(n - 2) \\times 180 = ${S}`, `n - 2 = ${S} \\div 180 = ${n - 2}`, `n = ${n}`] };
    }
    if (m === 2) {
      const n = r.int(4, 8), S = (n - 2) * 180, mean = Math.round(S / n);
      let as = [], x = 0;
      for (let t = 0; t < 60; t++) { as = Array.from({ length: n - 1 }, () => mean + r.int(-25, 25)); x = S - as.reduce((p, v) => p + v, 0); if (x > 40 && x < 178 && !as.includes(x)) break; }
      if (!(x > 40 && x < 178)) return G['ig-angles'](r);
      const sum = S - x;
      return { q: `The interior angles of ${n === 8 ? 'an' : 'a'} ${igAngName[n]} are ${igAngList(as.map((v) => `$${v}^\\circ$`).concat('$x^\\circ$'))}. Find $x$.`, how: one, nums: [x], a: `x = ${x}`,
        sol: [`\\text{${n === 8 ? 'An' : 'A'} ${igAngName[n]} has ${n} sides, so the angles add up to } (${n} - 2) \\times 180^\\circ = ${S}^\\circ`, `${as.join(' + ')} = ${sum}`, `x = ${S} - ${sum} = ${x}`] };
    }
    if (m === 3) {
      const k = r.int(0, 2);
      if (k === 1) { const as = [r.int(40, 130), r.int(40, 130), r.int(30, 100)], sum = as[0] + as[1] + as[2];
        if (sum > 320) return G['ig-angles'](r);
        return { q: `Four angles meet at a point. Three of them are ${igAngList(as.map((v) => `$${v}^\\circ$`))}. Find the fourth angle, $x$.`, how: one, nums: [360 - sum], a: `x = ${360 - sum}`,
          sol: [`\\text{Angles around a point add up to } 360^\\circ`, `x = 360 - (${as.join(' + ')}) = 360 - ${sum} = ${360 - sum}`] }; }
      const a = r.int(25, 95), b = r.int(20, 150 - a), x = 180 - a - b;
      return k ? { q: `Two angles of a triangle are $${a}^\\circ$ and $${b}^\\circ$. Find the third angle.`, how: one, nums: [x], a: `${x}^\\circ`, sol: [`\\text{The angles in a triangle add up to } 180^\\circ`, `180 - ${a} - ${b} = ${x}^\\circ`] }
        : { q: `Three angles lie together on a straight line. Two of them are $${a}^\\circ$ and $${b}^\\circ$. Find the third angle, $x$.`, how: one, nums: [x], a: `x = ${x}`, sol: [`\\text{Angles on a straight line add up to } 180^\\circ`, `x = 180 - ${a} - ${b} = ${x}`] };
    }
    if (m === 4) {
      const p = r.int(2, 4), x = r.int(12, 35), c = 180 - (p + 2) * x;
      if (c === 0) return G['ig-angles'](r);
      const tri = r() < 0.5, last = `(x ${c < 0 ? '-' : '+'} ${Math.abs(c)})^\\circ`;
      return { q: `${tri ? 'The three angles of a triangle are' : 'Three angles lie together on a straight line. They are'} $x^\\circ$, $${p}x^\\circ$ and $${last}$. Find $x$.`, how: one, nums: [x], a: `x = ${x}`,
        sol: [`\\text{${tri ? 'The angles in a triangle' : 'Angles on a straight line'} add up to } 180^\\circ`, `x + ${p}x + x ${c < 0 ? '-' : '+'} ${Math.abs(c)} = 180`, `${p + 2}x = 180 ${c < 0 ? '+' : '-'} ${Math.abs(c)} = ${(p + 2) * x}`, `x = ${(p + 2) * x} \\div ${p + 2} = ${x}`] };
    }
    if (m === 5) {
      let a = r.int(35, 145); if (a === 90) a = 72;
      const kind = r.pick(['alternate', 'corresponding', 'co-interior', 'vertically opposite', 'next to it on the straight line']);
      if (kind === 'vertically opposite' || kind === 'next to it on the straight line') { const v = kind === 'vertically opposite' ? a : 180 - a;
        return { q: `Two straight lines cross. One of the four angles they make is $${a}^\\circ$. Find the angle ${kind === 'vertically opposite' ? 'vertically opposite to it' : 'next to it, on the same straight line'}.`, how: one, nums: [v], a: `${v}^\\circ`,
          sol: kind === 'vertically opposite' ? [`\\text{Vertically opposite angles are equal}`, `\\text{angle} = ${a}^\\circ`] : [`\\text{Angles on a straight line add up to } 180^\\circ`, `180 - ${a} = ${v}^\\circ`] }; }
      const v = kind === 'co-interior' ? 180 - a : a;
      return { q: `Two parallel lines are crossed by a transversal. One of the angles it makes is $${a}^\\circ$. Find ${kind === 'corresponding' ? 'the corresponding angle' : `the angle ${kind} to it`}.`, how: one, nums: [v], a: `${v}^\\circ`,
        sol: kind === 'co-interior' ? [`\\text{Co-interior angles add up to } 180^\\circ`, `180 - ${a} = ${v}^\\circ`] : [`\\text{${kind === 'alternate' ? 'Alternate' : 'Corresponding'} angles are equal}`, `\\text{angle} = ${a}^\\circ`] };
    }
    if (m === 6) {
      if (r() < 0.5) { const A = 2 * r.int(10, 70), B = (180 - A) / 2;
        return { q: `Triangle $ABC$ is isosceles, with $AB = AC$ and angle $BAC = ${A}^\\circ$. Find angle $ABC$.`, how: one, nums: [B], a: `${B}^\\circ`,
          sol: [`AB = AC, \\text{ so the base angles } ABC \\text{ and } ACB \\text{ are equal}`, `ABC + ACB = 180 - ${A} = ${180 - A}`, `ABC = ${180 - A} \\div 2 = ${B}^\\circ`] }; }
      const B = r.int(25, 85), A = 180 - 2 * B;
      return { q: `Triangle $PQR$ is isosceles, with $PQ = PR$ and angle $PQR = ${B}^\\circ$. Find angle $QPR$.`, how: one, nums: [A], a: `${A}^\\circ`,
        sol: [`PQ = PR, \\text{ so angle } PRQ = PQR = ${B}^\\circ`, `QPR = 180 - 2 \\times ${B} = ${A}^\\circ`] };
    }
    if (m === 7) {
      if (r() < 0.6) { const [s, l, o, why, turn] = r.pick(igAngSym);
        return { q: `Write down the number of lines of symmetry and the order of rotational symmetry of ${s}.`, how: 'Type the number of lines, then the order, separated by a comma.', ordered: true, nums: [l, o], a: `${l} \\text{ lines},\\ \\text{order } ${o}`,
          sol: [`\\text{Lines of symmetry: ${why}, so } ${l}`, `\\text{It looks the same after ${turn}, so the order is } ${o}`] }; }
      const [s, p, why] = r.pick(igAngSolid);
      return { q: `How many planes of symmetry does ${s} have?`, how: one, nums: [p], a: String(p), sol: [`\\text{${why}}`, `\\text{planes of symmetry} = ${p}`] };
    }
    if (m === 8) {
      const n = r.pick([8, 9, 10, 12, 15, 18, 20, 24, 30, 36, 40, 45]), E = 360 / n, I = 180 - E;
      if (r() < 0.5) return { q: `Each interior angle of a regular polygon is $${I}^\\circ$. How many sides does it have?`, how: one, nums: [n], a: String(n), sol: [`\\text{exterior} = 180 - ${I} = ${E}^\\circ`, `n = 360 \\div ${E} = ${n}`] };
      return { q: `Find the size of one exterior angle of a regular polygon with $${n}$ sides.`, how: one, nums: [E], a: `${E}^\\circ`, sol: [`\\text{The exterior angles add up to } 360^\\circ`, `360 \\div ${n} = ${E}^\\circ`] };
    }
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
  /* ig-trigfun: exact values, the graphs of sine, cosine and tangent, and equations from 0° to 360° */
  /* every x from 0° to 360° with sin x, cos x or tan x equal to v */
  const igTfSolve = (fn, v) => { const a = fn === 'sin' ? Math.asin(v) / deg : fn === 'cos' ? Math.acos(v) / deg : Math.atan(v) / deg;
    const b = fn === 'sin' ? [a, 180 - a] : fn === 'cos' ? [a, 360 - a] : [a, a + 180, a + 360];
    return [...new Set(b.map((x) => rd(((x % 360) + 360) % 360, 6)))].filter((x) => x >= 0 && x <= 360).sort((p, q) => p - q); };
  const igTfDeg = (xs) => xs.map((x) => (Math.abs(x - Math.round(x)) < 1e-6 ? String(Math.round(x)) : rd(x, 1).toFixed(1)) + '^\\circ').join(',\\ ');
  const igTfSym = { sin: 'x \\text{ and } 180^\\circ - x', cos: 'x \\text{ and } 360^\\circ - x', tan: 'x \\text{ and } x + 180^\\circ' };
  /* exact values with rational products: [term, its value written out, p, q] */
  const igTfTerms = [['\\sin 30^\\circ', '\\tfrac12', 1, 2], ['\\cos 60^\\circ', '\\tfrac12', 1, 2], ['\\tan 45^\\circ', '1', 1, 1], ['\\sin 90^\\circ', '1', 1, 1], ['\\cos 0^\\circ', '1', 1, 1], ['\\cos 90^\\circ', '0', 0, 1],
    ['\\sin 60^\\circ \\cos 30^\\circ', '\\tfrac{\\sqrt3}{2} \\times \\tfrac{\\sqrt3}{2}', 3, 4], ['\\sin 45^\\circ \\cos 45^\\circ', '\\tfrac{\\sqrt2}{2} \\times \\tfrac{\\sqrt2}{2}', 1, 2], ['\\tan 60^\\circ \\tan 30^\\circ', '\\sqrt3 \\times \\tfrac{\\sqrt3}{3}', 1, 1],
    ['\\sin 60^\\circ \\tan 60^\\circ', '\\tfrac{\\sqrt3}{2} \\times \\sqrt3', 3, 2], ['\\cos 30^\\circ \\tan 30^\\circ', '\\tfrac{\\sqrt3}{2} \\times \\tfrac{\\sqrt3}{3}', 1, 2], ['\\tan 30^\\circ \\sin 60^\\circ', '\\tfrac{\\sqrt3}{3} \\times \\tfrac{\\sqrt3}{2}', 1, 2]];
  G['ig-trigfun'] = (r) => {
    const m = r.int(0, 5);
    if (m === 1) {
      const i = r.int(0, igTfTerms.length - 1); let j = r.int(0, igTfTerms.length - 2); if (j >= i) j++;
      const [t1, w1, p1, q1] = igTfTerms[i], [t2, w2, p2, q2] = igTfTerms[j], c1 = r.pick([1, 2, 3, 4, 6]), c2 = r.pick([1, 2, 3, 4]), s = r() < 0.6 ? 1 : -1;
      const cf = (c, t) => (c === 1 ? t : `${c}${t}`), num = c1 * p1 * q2 + s * c2 * p2 * q1, den = q1 * q2;
      return { q: `Without using a calculator, find the exact value of $${cf(c1, t1)} ${s < 0 ? '-' : '+'} ${cf(c2, t2)}$.`, how: one, nums: [num / den], a: F(num, den),
        sol: [`= ${c1 === 1 ? w1 : `${c1}\\left(${w1}\\right)`} ${s < 0 ? '-' : '+'} ${c2 === 1 ? w2 : `${c2}\\left(${w2}\\right)`}`, `= ${F(c1 * p1, q1)} ${s < 0 ? '-' : '+'} ${F(c2 * p2, q2)}`, `= ${F(num, den)}`] };
    }
    if (m === 2) {
      const [k, a] = r.pick([['1', 45], ['\\sqrt3', 60], ['\\tfrac{\\sqrt3}{3}', 30], ['-1', -45], ['-\\sqrt3', -60], ['-\\tfrac{\\sqrt3}{3}', -30]]), s = igTfSolve('tan', Math.tan(a * deg));
      return { q: `Solve $\\tan x = ${k}$ for $0^\\circ \\le x \\le 360^\\circ$.`, how: 'Type both angles in degrees, separated by a comma.', nums: s, a: igTfDeg(s),
        sol: [`\\text{Principal value } x = ${a}^\\circ`, `\\tan x \\text{ repeats every } 180^\\circ \\text{ (asymptotes at } 90^\\circ \\text{ and } 270^\\circ\\text{)}`, `x = ${igTfDeg(s)}`] };
    }
    if (m === 3) {
      if (r() < 0.6) {
        const fn = r.pick(['sin', 'cos']), a = r.pick([2, 4, 6]), v = r.pick([0.5, -0.5]), b = r.nz(-5, 5), c = b + a * v, s = igTfSolve(fn, v);
        return { q: `Solve $${a}\\${fn} x ${b < 0 ? '-' : '+'} ${Math.abs(b)} = ${c}$ for $0^\\circ \\le x \\le 360^\\circ$.`, how: 'Type both angles in degrees, separated by a comma.', nums: s, a: igTfDeg(s),
          sol: [`${a}\\${fn} x = ${c} ${b < 0 ? '+' : '-'} ${Math.abs(b)} = ${a * v}`, `\\${fn} x = ${v < 0 ? '-' : ''}\\tfrac12`, `\\text{Principal value } ${(fn === 'sin' ? Math.asin(v) : Math.acos(v)) / deg}^\\circ, \\text{ then use } ${igTfSym[fn]}`, `x = ${igTfDeg(s)}`] };
      }
      const [eq, fn, k, v] = r.pick([['2\\sin x = \\sqrt3', 'sin', '\\tfrac{\\sqrt3}{2}', Math.sqrt(3) / 2], ['2\\cos x + \\sqrt3 = 0', 'cos', '-\\tfrac{\\sqrt3}{2}', -Math.sqrt(3) / 2], ['\\sqrt2\\sin x = 1', 'sin', '\\tfrac{1}{\\sqrt2} = \\tfrac{\\sqrt2}{2}', Math.SQRT1_2],
        ['\\sqrt2\\cos x + 1 = 0', 'cos', '-\\tfrac{\\sqrt2}{2}', -Math.SQRT1_2], ['\\sqrt3\\tan x = 1', 'tan', '\\tfrac{1}{\\sqrt3} = \\tfrac{\\sqrt3}{3}', 1 / Math.sqrt(3)], ['\\tan x + 1 = 0', 'tan', '-1', -1], ['2\\sin x + \\sqrt3 = 0', 'sin', '-\\tfrac{\\sqrt3}{2}', -Math.sqrt(3) / 2], ['2\\cos x = \\sqrt2', 'cos', '\\tfrac{\\sqrt2}{2}', Math.SQRT1_2]]);
      const s = igTfSolve(fn, v), p = rd((fn === 'sin' ? Math.asin(v) : fn === 'cos' ? Math.acos(v) : Math.atan(v)) / deg, 6);
      return { q: `Solve $${eq}$ for $0^\\circ \\le x \\le 360^\\circ$.`, how: 'Type both angles in degrees, separated by a comma.', nums: s, a: igTfDeg(s),
        sol: [`\\${fn} x = ${k}`, `\\text{Principal value } ${p}^\\circ, \\text{ then use } ${igTfSym[fn]}`, `x = ${igTfDeg(s)}`] };
    }
    if (m === 4) {
      const fn = r.pick(['sin', 'cos', 'tan']), sg = r() < 0.6 ? 1 : -1;
      const v = sg * (fn === 'tan' ? r.pick([1.2, 1.5, 1.8, 2.2, 2.4, 2.5, 2.8, 3, 3.5, 4, 4.5, 0.5, 0.6, 0.7, 0.8, 0.9]) : r.pick([0.1, 0.2, 0.3, 0.4, 0.6, 0.7, 0.8, 0.9, 0.15, 0.25, 0.35, 0.45, 0.65, 0.75, 0.85]));
      const s = igTfSolve(fn, v), p = (fn === 'sin' ? Math.asin(v) : fn === 'cos' ? Math.acos(v) : Math.atan(v)) / deg, P2 = rd(p, 2).toFixed(2), o = (x) => rd(x, 2).toFixed(2) + '^\\circ';
      const more = fn === 'cos' ? [`\\text{The graph is symmetrical about } 180^\\circ\\text{: } 360^\\circ - ${P2}^\\circ = ${o(360 - p)}`]
        : fn === 'sin' ? (p >= 0 ? [`\\text{The graph is symmetrical about } 90^\\circ\\text{: } 180^\\circ - ${P2}^\\circ = ${o(180 - p)}`] : [`${P2}^\\circ \\text{ is outside the range: use } 180^\\circ - x \\text{ and } 360^\\circ + x`, `180^\\circ + ${rd(-p, 2).toFixed(2)}^\\circ = ${o(180 - p)},\\quad 360^\\circ - ${rd(-p, 2).toFixed(2)}^\\circ = ${o(360 + p)}`])
        : (p >= 0 ? [`\\tan x \\text{ repeats every } 180^\\circ\\text{: } ${P2}^\\circ + 180^\\circ = ${o(p + 180)}`] : [`${P2}^\\circ \\text{ is outside the range; } \\tan x \\text{ repeats every } 180^\\circ`, `${P2}^\\circ + 180^\\circ = ${o(p + 180)},\\quad ${P2}^\\circ + 360^\\circ = ${o(p + 360)}`]);
      return { q: `Solve $\\${fn} x = ${v}$ for $0^\\circ \\le x \\le 360^\\circ$, giving your answers correct to 1 decimal place.`, how: 'Type both angles in degrees, separated by a comma, to 1 decimal place.', nums: s, dp: 1, a: igTfDeg(s),
        sol: [`\\text{Calculator: } \\${fn}^{-1}(${v}) = ${P2}^\\circ`].concat(more, [`x = ${igTfDeg(s)}`]) };
    }
    if (m === 5) {
      const k = r.int(0, 3);
      if (k === 0) { const a = r.int(5, 85); return { q: `Find the angle $x$, where $90^\\circ < x < 180^\\circ$, such that $\\sin x = \\sin ${a}^\\circ$.`, how: one, nums: [180 - a], a: `${180 - a}^\\circ`, sol: [`\\sin x = \\sin(180^\\circ - x)`, `x = 180 - ${a} = ${180 - a}^\\circ`] }; }
      if (k === 1) { const a = r.int(95, 175); return { q: `Find the angle $x$, where $0^\\circ < x < 90^\\circ$, such that $\\sin x = \\sin ${a}^\\circ$.`, how: one, nums: [180 - a], a: `${180 - a}^\\circ`, sol: [`\\sin x = \\sin(180^\\circ - x)`, `x = 180 - ${a} = ${180 - a}^\\circ`] }; }
      let a = r.int(5, 175); if (a === 90) a = 80;
      if (k === 2) return { q: `Find the angle $x$, where $180^\\circ < x < 360^\\circ$, such that $\\cos x = \\cos ${a}^\\circ$.`, how: one, nums: [360 - a], a: `${360 - a}^\\circ`, sol: [`\\cos x = \\cos(360^\\circ - x)`, `x = 360 - ${a} = ${360 - a}^\\circ`] };
      return { q: `Find the angle $x$, where $180^\\circ < x < 360^\\circ$, such that $\\tan x = \\tan ${a}^\\circ$.`, how: one, nums: [a + 180], a: `${a + 180}^\\circ`, sol: [`\\tan x \\text{ repeats every } 180^\\circ`, `x = ${a} + 180 = ${a + 180}^\\circ`] };
    }
    const [fn, k, a] = r.pick([['\\sin', '\\tfrac12', 30], ['\\sin', '\\tfrac{\\sqrt3}{2}', 60], ['\\cos', '\\tfrac12', 60], ['\\cos', '\\tfrac{\\sqrt2}{2}', 45], ['\\sin', '-\\tfrac12', -30], ['\\cos', '-\\tfrac12', 120], ['\\sin', '\\tfrac{\\sqrt2}{2}', 45], ['\\cos', '\\tfrac{\\sqrt3}{2}', 30], ['\\cos', '-\\tfrac{\\sqrt2}{2}', 135], ['\\sin', '-\\tfrac{\\sqrt3}{2}', -60]]);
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
    if (!x && !y) return G['ig-transform'](r);
    return { q: `The point $(${x}, ${y})$ is enlarged with centre $(0, 0)$ and scale factor $${k}$. Find the image. Type its coordinates.`, how: 'Type x, y separated by a comma.', ordered: true, nums: [k * x, k * y], a: `(${k * x}, ${k * y})`, sol: [`\\text{Multiply each coordinate by } ${k}`] };
  };
  G['ig-prob'] = (r) => {
    const n = r.pick([50, 80, 120, 200, 300, 400]), st = 100 / EL.gcd(100, n), p = (st * r.int(Math.ceil(5 / st), Math.floor(45 / st))) / 100;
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
  /* ig-cumfreq: cumulative frequency tables and reading the median, quartiles, percentiles and IQR */
  const igCfCtx = [{ v: 't', s0: 0, w: 10, what: 'the times, $t$ minutes, taken by', who: 'runners' }, { v: 'm', s0: 100, w: 20, what: 'the masses, $m$ grams, of', who: 'apples' },
    { v: 'h', s0: 0, w: 5, what: 'the heights, $h$ cm, of', who: 'seedlings' }, { v: 'x', s0: 0, w: 20, what: 'the marks, $x$, of', who: 'students' }, { v: 'l', s0: 20, w: 5, what: 'the lengths, $l$ cm, of', who: 'fish' }, { v: 'd', s0: 0, w: 4, what: 'the distances, $d$ km, travelled to school by', who: 'students' }];
  const igCfStats = [['median', 1, 2, '\\tfrac12'], ['lower quartile', 1, 4, '\\tfrac14'], ['upper quartile', 3, 4, '\\tfrac34'], ['90th percentile', 9, 10, '0.9'], ['10th percentile', 1, 10, '0.1'], ['80th percentile', 8, 10, '0.8'], ['20th percentile', 2, 10, '0.2'], ['60th percentile', 6, 10, '0.6'], ['40th percentile', 4, 10, '0.4']];
  /* tot split into k classes, more in the middle classes than at the ends, each at least 1 */
  const igCfParts = (r, tot, k) => { if (k === 0) return []; const wt = Array.from({ length: k }, (_, i) => (1 + Math.min(i, k - 1 - i)) * (0.5 + r())), W = wt.reduce((a, b) => a + b);
    const f = wt.map((x) => 1 + Math.floor(((tot - k) * x) / W)); f[Math.floor((k - 1) / 2)] += tot - f.reduce((a, b) => a + b); return f; };
  const igCfCum = (f) => { let s = 0; return f.map((x) => (s += x)); };
  const igCfTable = (c, n, cf) => `The cumulative frequency table shows ${c.what} $${n}$ ${c.who}: ${cf.map((y, i) => `$${c.v} \\le ${c.s0 + (i + 1) * c.w}$: $${y}$`).join('; ')}.`;
  G['ig-cumfreq'] = (r) => {
    const m = r.int(0, 6), c = r.pick(igCfCtx), up = (i) => c.s0 + (i + 1) * c.w;
    if (m === 1) {
      const k = 5, f = igCfParts(r, r.int(30, 70), k), n = f.reduce((a, b) => a + b), cf = igCfCum(f);
      const tab = `The table shows ${c.what} $${n}$ ${c.who}: ${f.map((y, i) => `$${up(i - 1)} < ${c.v} \\le ${up(i)}$: $${y}$`).join('; ')}.`;
      if (r() < 0.5) return { q: `${tab} Find the cumulative frequencies, in order.`, how: 'Type the cumulative frequencies in order, separated by commas.', ordered: true, nums: cf, a: cf.join(',\\ '),
        sol: [`\\text{Keep a running total: } ${f[0]},\\quad ${cf[0]} + ${f[1]} = ${cf[1]},\\quad ${cf[1]} + ${f[2]} = ${cf[2]}`, `${cf[2]} + ${f[3]} = ${cf[3]},\\quad ${cf[3]} + ${f[4]} = ${cf[4]}`, `\\text{Check: the last one is the total, } ${n}`] };
      const i = r.int(1, k - 1);
      return { q: `${tab} A cumulative frequency diagram is drawn. Write down the coordinates of the point plotted for the class $${up(i - 1)} < ${c.v} \\le ${up(i)}$.`, how: 'Type x, y separated by a comma.', ordered: true, nums: [up(i), cf[i]], a: `(${up(i)}, ${cf[i]})`,
        sol: [`\\text{cumulative frequency} = ${f.slice(0, i + 1).join(' + ')} = ${cf[i]}`, `\\text{Plot it at the upper class boundary, } ${up(i)}`, `(${up(i)}, ${cf[i]})`] };
    }
    if (m === 2 || m === 3) {
      const n = m === 3 ? r.pick([40, 50, 80, 100, 200]) : r.int(4, 15) * 10, k = 5, cf = igCfCum(igCfParts(r, n, k)), b = r.int(0, k - 2);
      if (m === 3) { const over = r() < 0.5, cnt = over ? n - cf[b] : cf[b], pc = rd((cnt / n) * 100, 4);
        return { q: `${igCfTable(c, n, cf)} What percentage of the ${c.who} have $${c.v} ${over ? '>' : '\\le'} ${up(b)}$?`, how: 'Type the percentage as a number.', nums: [pc], a: `${pc}\\%`,
          sol: (over ? [`${c.v} \\le ${up(b)}\\text{: } ${cf[b]}, \\text{ so } ${c.v} > ${up(b)}\\text{: } ${n} - ${cf[b]} = ${cnt}`] : [`\\text{Read the table at } ${c.v} = ${up(b)}\\text{: } ${cf[b]}`]).concat([`\\dfrac{${cnt}}{${n}} \\times 100 = ${pc}\\%`]) }; }
      if (r() < 0.5) return { q: `${igCfTable(c, n, cf)} How many of the ${c.who} have $${c.v} > ${up(b)}$?`, how: one, nums: [n - cf[b]], a: String(n - cf[b]),
        sol: [`\\text{The table counts the values up to } ${up(b)}\\text{: } ${cf[b]}`, `\\text{more than } ${up(b)}\\text{: } ${n} - ${cf[b]} = ${n - cf[b]}`] };
      const e = r.int(b + 1, k - 1);
      return { q: `${igCfTable(c, n, cf)} How many of the ${c.who} have $${up(b)} < ${c.v} \\le ${up(e)}$?`, how: one, nums: [cf[e] - cf[b]], a: String(cf[e] - cf[b]),
        sol: [`${c.v} \\le ${up(e)}\\text{: } ${cf[e]},\\quad ${c.v} \\le ${up(b)}\\text{: } ${cf[b]}`, `${cf[e]} - ${cf[b]} = ${cf[e] - cf[b]}`] };
    }
    if (m === 4) {
      const n = r.pick([40, 60, 80, 100, 120, 200]), [lab, p, q, mul] = r.pick(igCfStats), T = (n * p) / q, k = 5;
      let bs = []; for (let b = 0; b <= k - 2; b++) if (T >= b + 1 && n - T >= k - 1 - b) bs.push(b);
      const pref = Math.round((T / n) * k) - 1, near = bs.filter((b) => b > 0 && Math.abs(b - pref) <= 1);
      const b = r.pick(near.length ? near : bs), cf = igCfCum(igCfParts(r, T, b + 1).concat(igCfParts(r, n - T, k - 1 - b)));
      return { q: `${igCfTable(c, n, cf)} A cumulative frequency curve is drawn through these points. Use it to find the ${lab}.`, how: one, nums: [up(b)], a: String(up(b)),
        sol: [`\\text{${lab} at } ${mul} \\times ${n} = ${T}`, `\\text{The cumulative frequency is } ${T} \\text{ at } ${c.v} = ${up(b)}, \\text{ a plotted point}`, `\\text{${lab}} = ${up(b)}`] };
    }
    if (m === 5) {
      const n = r.pick([40, 60, 80, 100, 120, 200]), k = 6, bL = r.int(0, 2), bU = r.int(bL + 1, 4);
      const cf = igCfCum(igCfParts(r, n / 4, bL + 1).concat(igCfParts(r, n / 2, bU - bL), igCfParts(r, n / 4, k - 1 - bU)));
      return { q: `${igCfTable(c, n, cf)} A cumulative frequency curve is drawn through these points. Use it to find the interquartile range.`, how: one, nums: [up(bU) - up(bL)], a: String(up(bU) - up(bL)),
        sol: [`Q_1 \\text{ at } \\tfrac14 \\times ${n} = ${n / 4}\\text{, so } Q_1 = ${up(bL)}`, `Q_3 \\text{ at } \\tfrac34 \\times ${n} = ${(3 * n) / 4}\\text{, so } Q_3 = ${up(bU)}`, `\\text{IQR} = ${up(bU)} - ${up(bL)} = ${up(bU) - up(bL)}`] };
    }
    if (m === 6) {
      const n = r.pick([40, 60, 80, 100, 120, 200]), [lab, p, q, mul] = r.pick(igCfStats.slice(0, 4)), T = (n * p) / q, k = 5;
      for (let t = 0; t < 40; t++) {
        const j = Math.min(k - 2, Math.max(1, Math.floor((T / n) * k))), f = r.int(4, Math.max(5, Math.round(n / 3))), d = r.int(1, f - 1), c0 = T - d;
        if ((d * c.w * 10) % f || c0 < 2 * j || n - c0 - f < 2 * (k - 1 - j)) continue;
        const cf = igCfCum(igCfParts(r, c0, j).concat([f], igCfParts(r, n - c0 - f, k - 1 - j))), L = up(j - 1), x = rd(L + (d * c.w) / f, 4);
        return { q: `${igCfTable(c, n, cf)} A cumulative frequency graph is drawn by joining these points with straight lines. Use it to estimate the ${lab}.`, how: one, nums: [x], a: String(x),
          sol: [`\\text{${lab} at } ${mul} \\times ${n} = ${T}`, `${T} \\text{ lies between } (${L}, ${c0}) \\text{ and } (${L + c.w}, ${c0 + f})`, `${c.v} = ${L} + \\dfrac{${T} - ${c0}}{${c0 + f} - ${c0}} \\times ${c.w} = ${L} + \\dfrac{${d}}{${f}} \\times ${c.w}`, `= ${x}`] };
      }
      return G['ig-cumfreq'](r);
    }
    if (m === 0 && r() < 0.6) {
      const n = r.pick([40, 60, 80, 100, 120, 200]), [lab, p, q, mul] = r.pick(igCfStats.filter((s) => s[0] !== 'upper quartile')), T = (n * p) / q;
      return { q: `A cumulative frequency curve shows $${n}$ values. At what cumulative frequency do you read the ${lab}?`, how: one, nums: [T], a: String(T), sol: [`${mul} \\times ${n} = ${T}`] };
    }
    const n = r.pick([40, 60, 80, 100, 120, 200]);
    return { q: `A cumulative frequency curve shows $${n}$ values. At what cumulative frequency do you read the upper quartile?`, how: one, nums: [(3 * n) / 4], a: String((3 * n) / 4), sol: [`\\tfrac34 \\times ${n} = ${(3 * n) / 4}`] };
  };
  G['ig-histo'] = (r) => {
    const w = r.pick([5, 10, 20, 25, 40]), f = r.int(3, 60);
    return { q: `A class $${w * 2} < x \\le ${w * 3}$ has frequency $${f}$. Find its frequency density.`, how: one, nums: [f / w], tol: 1e-4, a: rd(f / w, 3) + '', sol: [`\\text{width} = ${w}`, `\\dfrac{${f}}{${w}} = ${rd(f / w, 3)}`] };
  };

  /* ---------- Additional Maths · Cambridge 0606 ---------- */
  const amC = (n, k) => { let v = 1; for (let i = 1; i <= k; i++) v = (v * (n - k + i)) / i; return Math.round(v); };
  const amFact = (n) => (n <= 1 ? 1 : n * amFact(n - 1));
  const amAt = (v, pw) => `(${v})${pw > 1 ? '^' + pw : ''}`;
  /* a polynomial evaluated at k, written out: (k)^3 + 2(k)^2 - ... */
  const amSub = (cs, k) => cs.map((c, i) => { const pw = cs.length - 1 - i; if (!c) return ''; const body = pw === 0 ? String(Math.abs(c)) : (Math.abs(c) === 1 ? '' : Math.abs(c)) + amAt(k, pw); return (i === 0 ? (c < 0 ? '-' : '') : c < 0 ? ' - ' : ' + ') + body; }).join('') || '0';
  const amVal = (cs, k) => cs.reduce((s, c) => s * k + c, 0);
  const amSqr = (v, a) => (a === 0 ? `${v}^2` : `(${v} ${sg(-a)})^2`);
  /* exact trigonometric values */
  const AMX = [[0, '0'], [0.5, '\\frac{1}{2}'], [Math.SQRT2 / 2, '\\frac{\\sqrt{2}}{2}'], [Math.sqrt(3) / 2, '\\frac{\\sqrt{3}}{2}'], [1, '1'], [Math.sqrt(3) / 3, '\\frac{\\sqrt{3}}{3}'], [Math.sqrt(3), '\\sqrt{3}'], [2, '2'], [Math.SQRT2, '\\sqrt{2}'], [2 / Math.sqrt(3), '\\frac{2\\sqrt{3}}{3}']];
  const amExact = (v) => { const m = AMX.find(([x]) => Math.abs(Math.abs(v) - x) < 1e-9); return m ? (v < -1e-12 && m[1] !== '0' ? '-' : '') + m[1] : String(rd(v, 4)); };
  const amTrig = (fn, d) => { const x = (d * Math.PI) / 180, v = fn === 'sin' ? Math.sin(x) : fn === 'cos' ? Math.cos(x) : fn === 'tan' ? Math.tan(x) : fn === 'sec' ? 1 / Math.cos(x) : fn === 'cosec' ? 1 / Math.sin(x) : 1 / Math.tan(x); return Math.abs(v) < 1e-12 ? 0 : v; };

  G['am-func'] = (r) => {
    const t = r.int(0, 3);
    if (t === 0) {
      const a = r.nz(-4, 5), b = r.nz(-6, 6), c = r.nz(-5, 5), k = r.nz(-3, 3), gk = k * k + c, v = a * gk + b;
      return { q: `$f(x) = ${P([a, b])}$ and $g(x) = ${P([1, 0, c])}$. Find $fg(${k})$.`, how: one, nums: [v], a: String(v),
        sol: [`g(${k}) = ${sq(k)}^2 ${sg(c)} = ${gk}`, `fg(${k}) = f(${gk}) = ${a}(${gk}) ${sg(b)} = ${v}`] };
    }
    if (t === 1) {
      const a = r.int(2, 5), b = r.nz(-7, 7), c = r.int(2, 5);
      return { q: `$f(x) = \\dfrac{${P([a, b])}}{${c}}$. Find $f^{-1}(x)$.`, how: ex(), expr: `(${c}x-(${b}))/${a}`, a: `f^{-1}(x) = \\dfrac{${P([c, -b])}}{${a}}`,
        sol: [`y = \\dfrac{${P([a, b])}}{${c}}`, `${c}y = ${P([a, b])}`, `x = \\dfrac{${c}y ${sg(-b)}}{${a}}`, `f^{-1}(x) = \\dfrac{${P([c, -b])}}{${a}}`] };
    }
    if (t === 2) {
      const a = r.nz(-5, 6), b = r.nz(-9, 9), x0 = r.nz(-6, 6), k = a * x0 + b;
      return { q: `$f(x) = ${P([a, b])}$. Find $f^{-1}(${k})$.`, how: one, nums: [x0], a: String(x0),
        sol: [`f^{-1}(${k}) \\text{ is the value of } x \\text{ with } f(x) = ${k}`, `${P([a, b])} = ${k}`, `x = ${x0}`] };
    }
    const h = r.nz(-5, 5), q = r.int(-9, 9);
    return { q: `$f(x) = ${P([1, 2 * h, h * h + q])}$ for $x \\in \\mathbb{R}$. The range of $f$ is $f(x) \\ge k$. Find $k$.`, how: one, nums: [q], a: `k = ${q}`,
      sol: [`${P([1, 2 * h, h * h + q])} = (x ${sg(h)})^2 ${sg(q)}`, `(x ${sg(h)})^2 \\ge 0, \\text{ so } f(x) \\ge ${q}`] };
  };
  G['am-quad'] = (r) => {
    const t = r.int(0, 2);
    if (t === 0) {
      const p = r.nz(-6, 6), q = r.nz(-12, 12), b = 2 * p, c = p * p + q;
      return { q: `Write $${P([1, b, c])}$ in the form $(x + p)^2 + q$. Type $p$ then $q$.`, how: 'Type p, then q, separated by a comma.', nums: [p, q], ordered: true, a: `(x ${sg(p)})^2 ${sg(q)}`,
        sol: [`\\text{Half of } ${b} \\text{ is } ${p}`, `(x ${sg(p)})^2 = ${P([1, b, p * p])}`, `${P([1, b, c])} = (x ${sg(p)})^2 ${sg(q)}`] };
    }
    if (t === 1) {
      const a = r.pick([2, 3, -1, -2]), h = r.nz(-4, 4), k = r.int(-10, 10), b = -2 * a * h, c = a * h * h + k, fa = a === -1 ? '-' : String(a);
      return { q: `Find the coordinates of the ${a > 0 ? 'minimum' : 'maximum'} point of $y = ${P([a, b, c])}$.`, how: 'Type the x- and y-coordinates, separated by a comma.', nums: [h, k], ordered: true, a: `(${h}, ${k})`,
        sol: [`y = ${fa}(${P([1, -2 * h, 0])}) ${sg(c)}`, `= ${fa}(x ${sg(-h)})^2 ${sg(-a * h * h)} ${sg(c)}`, `= ${fa}(x ${sg(-h)})^2 ${sg(k)}`, `\\text{${a > 0 ? 'Minimum' : 'Maximum'} point } (${h}, ${k})`] };
    }
    const r1 = r.int(-7, 4), r2 = r1 + r.int(1, 8), b = -(r1 + r2), c = r1 * r2, gt = r() < 0.5, st = r() < 0.5, lt = st ? '<' : '\\le', gtS = st ? '>' : '\\ge';
    return { q: `Solve $${P([1, b, c])} ${gt ? gtS : lt} 0$. The answer is ${gt ? `$x ${lt} p$ or $x ${gtS} q$` : `$p ${lt} x ${lt} q$`}: type $p$ then $q$.`, how: 'Type p, then q, separated by a comma.', nums: [r1, r2], ordered: true,
      a: gt ? `x ${lt} ${r1} \\text{ or } x ${gtS} ${r2}` : `${r1} ${lt} x ${lt} ${r2}`,
      sol: [`${P([1, b, c])} = (x ${sg(-r1)})(x ${sg(-r2)})`, `\\text{Roots: } x = ${r1}, \\ x = ${r2}`, `\\text{The curve is ${gt ? 'above' : 'below'} the axis ${gt ? 'outside' : 'between'} the roots}`] };
  };
  G['am-disc'] = (r) => {
    const t = r.int(0, 3);
    if (t === 0) {
      const a = r.nz(-4, 5), b = r.int(-9, 9), c = r.nz(-8, 8), D = b * b - 4 * a * c, w = D > 0 ? 'two distinct real roots' : D === 0 ? 'one repeated root' : 'no real roots';
      return { q: `Find the discriminant of $${P([a, b, c])} = 0$, and say how many real roots the equation has. Type the discriminant.`, how: one, nums: [D], a: `${D}\\text{, so ${w}}`,
        sol: [`b^2 - 4ac = ${sq(b)}^2 - 4(${a})(${c})`, `= ${D}`, `\\text{${D > 0 ? 'Positive' : D === 0 ? 'Zero' : 'Negative'}: ${w}}`] };
    }
    if (t === 1) {
      const m = r.int(1, 6), c = m * m;
      return { q: `Find the values of $k$ for which $x^2 + kx + ${c} = 0$ has equal roots.`, how: nums, nums: [2 * m, -2 * m], a: `k = \\pm ${2 * m}`,
        sol: [`\\text{Equal roots: } b^2 - 4ac = 0`, `k^2 - 4(1)(${c}) = 0`, `k^2 = ${4 * c}`, `k = \\pm ${2 * m}`] };
    }
    if (t === 2) {
      const b = r.int(-6, 6), m = b - 2 * r.nz(-3, 3), c = r.int(-6, 9), h = (b - m) / 2, k = c - h * h, L = m === 0 ? 'k' : `${P([m, 0])} + k`;
      return { q: `The line $y = ${L}$ is a tangent to the curve $y = ${P([1, b, c])}$. Find $k$.`, how: one, nums: [k], a: `k = ${k}`,
        sol: [`${P([1, b, c])} = ${L}`, `x^2${tm(b - m, 'x')} + (${c} - k) = 0`, `\\text{Tangent, so one repeated root: } (${b - m})^2 - 4(${c} - k) = 0`, `k = ${k}`] };
    }
    const m = r.int(2, 7), c = m * m;
    return { q: `Find the set of values of $k$ for which $x^2 + kx + ${c} = 0$ has no real roots. The answer is $p < k < q$: type $p$ then $q$.`, how: 'Type p, then q, separated by a comma.', nums: [-2 * m, 2 * m], ordered: true, a: `${-2 * m} < k < ${2 * m}`,
      sol: [`\\text{No real roots: } k^2 - 4(1)(${c}) < 0`, `k^2 < ${4 * c}`, `${-2 * m} < k < ${2 * m}`] };
  };
  G['am-poly'] = (r) => {
    const t = r.int(0, 3);
    const roots = () => { const s = new Set(); while (s.size < 3) s.add(r.int(-5, 5)); return [...s]; };
    const cub = ([p, q, w]) => [1, -(p + q + w), p * q + p * w + q * w, -p * q * w];
    if (t === 0) {
      const cs = [1, r.int(-5, 5), r.int(-9, 9), r.int(-9, 9)], k = r.nz(-3, 3), v = amVal(cs, k);
      return { q: `Find the remainder when $${P(cs)}$ is divided by $x ${sg(-k)}$.`, how: one, nums: [v], a: String(v),
        sol: [`\\text{Remainder} = p(${k})`, `= ${amSub(cs, k)}`, `= ${v}`] };
    }
    if (t === 1) {
      let rs = roots(); if (rs[0] === 0) rs = [rs[1], rs[0], rs[2]];
      const cs = cub(rs), k = rs[0];
      if (!cs[1]) return G['am-poly'](r);
      return { q: `$x ${sg(-k)}$ is a factor of $x^3 + ax^2${tm(cs[2], 'x')} ${sg(cs[3])}$. Find the value of $a$.`, how: one, nums: [cs[1]], a: `a = ${cs[1]}`,
        sol: [`p(${k}) = 0`, `${amAt(k, 3)} + a${amAt(k, 2)}${cs[2] ? ` ${cs[2] < 0 ? '-' : '+'} ${Math.abs(cs[2])}(${k})` : ''} ${sg(cs[3])} = 0`, `${k * k}a ${sg(k ** 3 + cs[2] * k + cs[3])} = 0`, `a = ${cs[1]}`] };
    }
    if (t === 2) {
      const rs = roots(), cs = cub(rs), [p, q, w] = rs;
      return { q: `Solve $${P(cs)} = 0$.`, how: nums, nums: rs, a: `x = ${p}, \\ ${q} \\text{ or } ${w}`,
        sol: [`p(${p}) = 0, \\text{ so } (x ${sg(-p)}) \\text{ is a factor}`, `${P(cs)} = (x ${sg(-p)})(${P([1, -(q + w), q * w])})`, `= (x ${sg(-p)})(x ${sg(-q)})(x ${sg(-w)})`, `x = ${p}, \\ ${q}, \\ ${w}`] };
    }
    const cs = [r.nz(1, 3), r.int(-5, 5), r.int(-6, 6), r.int(-9, 9)], a = 2, b = r.pick([1, -1, 3, -3]);
    const num = cs[0] * b ** 3 + cs[1] * b * b * a + cs[2] * b * a * a + cs[3] * a ** 3;
    return { q: `Find the remainder when $${P(cs)}$ is divided by $${P([a, -b])}$.`, how: one, nums: [num / a ** 3], a: F(num, a ** 3),
      sol: [`\\text{Remainder} = p\\left(${F(b, a)}\\right)`, `= ${amSub(cs, F(b, a))}`, `= ${F(num, a ** 3)}`] };
  };
  G['am-modulus'] = (r) => {
    const t = r.int(0, 3);
    if (t === 0) {
      const a = r.int(1, 3), x2 = r.int(-6, 3), x1 = x2 + 2 * r.int(1, 4), b = (-a * (x1 + x2)) / 2, c = (a * (x1 - x2)) / 2;
      return { q: `Solve $|${P([a, b])}| = ${c}$.`, how: nums, nums: [x1, x2], a: `x = ${x1} \\text{ or } x = ${x2}`,
        sol: [`${P([a, b])} = ${c} \\text{ or } ${P([a, b])} = -${c}`, `x = ${x1} \\text{ or } x = ${x2}`] };
    }
    if (t === 1 || t === 2) {
      const h = r.int(-5, 5), k = r.int(1, 6), lt = t === 1;
      return { q: `Solve $|x ${sg(-h)}| ${lt ? '<' : '>'} ${k}$. The answer is ${lt ? '$p < x < q$' : '$x < p$ or $x > q$'}: type $p$ then $q$.`, how: 'Type p, then q, separated by a comma.', nums: [h - k, h + k], ordered: true,
        a: lt ? `${h - k} < x < ${h + k}` : `x < ${h - k} \\text{ or } x > ${h + k}`,
        sol: [lt ? `-${k} < x ${sg(-h)} < ${k}` : `x ${sg(-h)} < -${k} \\text{ or } x ${sg(-h)} > ${k}`, lt ? `${h - k} < x < ${h + k}` : `x < ${h - k} \\text{ or } x > ${h + k}`] };
    }
    const b = r.int(-5, 5), a = b + 3 * r.nz(-3, 3), x1 = a + b, x2 = (a - b) / 3;
    return { q: `Solve $|${P([2, -a])}| = |x ${sg(b)}|$.`, how: nums, nums: x1 === x2 ? [x1] : [x1, x2], a: x1 === x2 ? `x = ${x1}` : `x = ${x1} \\text{ or } x = ${x2}`,
      sol: [`${P([2, -a])} = x ${sg(b)} \\text{ gives } x = ${x1}`, `${P([2, -a])} = -(x ${sg(b)}) \\text{ gives } 3x = ${a - b}, \\ x = ${x2}`] };
  };
  /* lattice points on circles, for lines that meet them at whole-number points */
  const AMCIRC = [25, 50, 65, 85, 100, 169].map((R2) => { const pts = []; for (let x = -13; x <= 13; x++) for (let y = -13; y <= 13; y++) if (x * x + y * y === R2) pts.push([x, y]); return [R2, pts]; });
  G['am-simul'] = (r) => {
    const t = r.int(0, 2);
    if (t === 0) {
      for (let k = 0; k < 200; k++) {
        const [R2, pts] = r.pick(AMCIRC), A = r.pick(pts), B = r.pick(pts);
        if (A[0] === B[0]) continue; const m = (B[1] - A[1]) / (B[0] - A[0]); if (!Number.isInteger(m) || Math.abs(m) > 4 || m === 0) continue;
        const c = A[1] - m * A[0], line = `${P([m, c])}`;
        return { q: `Find the $x$-coordinates of the points where the line $y = ${line}$ meets the curve $x^2 + y^2 = ${R2}$.`, how: nums, nums: [A[0], B[0]], a: `x = ${A[0]} \\text{ and } x = ${B[0]}`,
          sol: [`x^2 + (${line})^2 = ${R2}`, `${P([1 + m * m, 2 * m * c, c * c - R2])} = 0`, `x = ${A[0]} \\text{ or } x = ${B[0]}`, `\\text{Points } (${A[0]}, ${A[1]}) \\text{ and } (${B[0]}, ${B[1]})`] };
      }
    }
    const p = r.nz(-6, 6); let q = r.nz(-6, 6); if (q === p) q = -p === p ? p + 1 : -p;
    if (t === 1) {
      const c = -(p + q), k = -p * q;
      return { q: `Solve the simultaneous equations $xy = ${k}$ and $y = ${P([1, c])}$. Type the values of $x$.`, how: nums, nums: [p, q], a: `x = ${p} \\text{ or } x = ${q}`,
        sol: [`x(${P([1, c])}) = ${k}`, `${P([1, c, -k])} = 0`, `(x ${sg(-p)})(x ${sg(-q)}) = 0`, `x = ${p} \\text{ or } ${q}`] };
    }
    const c = r.int(-6, 6), b = 2 - (p + q), d = c + p * q;
    return { q: `Find the $x$-coordinates of the points where the line $y = ${P([2, c])}$ meets the curve $y = ${P([1, b, d])}$.`, how: nums, nums: [p, q], a: `x = ${p} \\text{ and } x = ${q}`,
      sol: [`${P([1, b, d])} = ${P([2, c])}`, `${P([1, b - 2, d - c])} = 0`, `(x ${sg(-p)})(x ${sg(-q)}) = 0`, `x = ${p} \\text{ or } ${q}`] };
  };
  G['am-logs'] = (r) => {
    const t = r.int(0, 4);
    if (t === 0) {
      const b = r.pick([2, 3, 5, 10]), n = r.pick([2, 3, 4, -1, -2, 0.5]), v = n === 0.5 ? `\\sqrt{${b}}` : n < 0 ? `\\frac{1}{${b ** -n}}` : String(b ** n);
      return { q: `Find the value of $\\log_{${b}} ${v}$.`, how: one, nums: [n], a: n === 0.5 ? '\\frac{1}{2}' : String(n),
        sol: [`${v} = ${b}^{${n === 0.5 ? '\\frac12' : n}}`, `\\log_{${b}} ${v} = ${n === 0.5 ? '\\frac12' : n}`] };
    }
    if (t === 1) {
      const b = r.pick([2, 3]), w = b === 2 ? r.pick([3, 5, 7]) : r.pick([2, 4, 5]), j = r.int(1, 2), m = b ** j * w;
      return { q: `Without a calculator, find the value of $2\\log_{${b}} ${m} - \\log_{${b}} ${w * w}$.`, how: one, nums: [2 * j], a: String(2 * j),
        sol: [`2\\log_{${b}} ${m} = \\log_{${b}} ${m * m}`, `\\log_{${b}} ${m * m} - \\log_{${b}} ${w * w} = \\log_{${b}} \\frac{${m * m}}{${w * w}} = \\log_{${b}} ${b ** (2 * j)}`, `= ${2 * j}`] };
    }
    if (t === 2) {
      const a = r.pick([2, 3, 5, 7]), c = r.int(4, 90), x = Math.log(c) / Math.log(a);
      if (Number.isInteger(rd(x, 9))) return G['am-logs'](r);
      return { q: `Solve $${a}^x = ${c}$, giving your answer correct to 3 significant figures.`, how: sf3, nums: [x], sf: 3, a: String(EL.sig(x, 3)),
        sol: [`x\\lg ${a} = \\lg ${c}`, `x = \\frac{\\lg ${c}}{\\lg ${a}}`, `x = ${EL.sig(x, 3)}`] };
    }
    if (t === 3) {
      const b = r.pick([2, 3, 5]), n = r.int(1, 3), p = r.int(-5, 6), x = b ** n - p;
      return { q: `Solve $\\log_{${b}}(x ${sg(p)}) = ${n}$.`, how: one, nums: [x], a: `x = ${x}`, sol: [`x ${sg(p)} = ${b}^{${n}} = ${b ** n}`, `x = ${x}`] };
    }
    const i = r.int(1, 3), u = 2 ** i, w = r.int(1, 5), B = w - u, Cc = -w * u;
    return { q: `Solve $4^x ${tm(B, '(2^x)')} ${sg(Cc)} = 0$.`, how: one, nums: [i], a: `x = ${i}`,
      sol: [`\\text{Let } u = 2^x \\text{, so } 4^x = u^2`, `${P([1, B, Cc]).replace(/x/g, 'u')} = 0`, `(u - ${u})(u + ${w}) = 0`, `2^x = ${u} \\text{ (}2^x = -${w}\\text{ is impossible)}`, `x = ${i}`] };
  };
  G['am-expgraph'] = (r) => {
    const t = r.int(0, 4);
    if (t === 0) {
      const a = r.pick([2, 3, 4, 0.5]), c = r.int(2, 30), x = Math.log(c) / a, aT = a === 0.5 ? '\\frac{x}{2}' : `${a}x`;
      return { q: `Solve $e^{${aT}} = ${c}$, giving your answer correct to 3 significant figures.`, how: sf3, nums: [x], sf: 3, a: `x = ${EL.sig(x, 3)}`,
        sol: [`${aT} = \\ln ${c}`, `x = ${a === 0.5 ? `2\\ln ${c}` : `\\frac{\\ln ${c}}{${a}}`}`, `x = ${EL.sig(x, 3)}`] };
    }
    if (t === 1) {
      const a = r.int(1, 4), b = r.int(-3, 5), c = r.pick([1, 2, 0.5, 3]), x = (Math.exp(c) - b) / a;
      return { q: `Solve $\\ln(${P([a, b])}) = ${c}$, giving your answer correct to 3 significant figures.`, how: sf3, nums: [x], sf: 3, a: `x = ${EL.sig(x, 3)}`,
        sol: [`${P([a, b])} = e^{${c}}`, `x = \\frac{e^{${c}} ${sg(-b)}}{${a}}`, `x = ${EL.sig(x, 3)}`] };
    }
    if (t === 2) {
      const A = r.nz(-4, 5), k = r.nz(-3, 3), c = r.nz(-6, 6), asy = r() < 0.5;
      return { q: asy ? `Write down the equation of the asymptote of $y = ${A === 1 ? '' : A === -1 ? '-' : A}e^{${k === 1 ? '' : k === -1 ? '-' : k}x} ${sg(c)}$. Type the number $c$ in $y = c$.` : `Find the $y$-coordinate of the point where $y = ${A === 1 ? '' : A === -1 ? '-' : A}e^{${k === 1 ? '' : k === -1 ? '-' : k}x} ${sg(c)}$ meets the $y$-axis.`,
        how: one, nums: [asy ? c : A + c], a: asy ? `y = ${c}` : String(A + c),
        sol: asy ? [`e^{${k}x} \\to 0 \\text{ as } x \\to ${k > 0 ? '-' : ''}\\infty`, `y \\to ${c}`] : [`x = 0: \\ y = ${A}e^0 ${sg(c)}`, `= ${A + c}`] };
    }
    if (t === 3) {
      const p = r.int(2, 6); let q = r.int(2, 7); if (q === p) q = p + 1;
      return { q: `Solve $e^{2x} - ${p + q}e^x + ${p * q} = 0$, giving your answers correct to 3 significant figures.`, how: 'Type both values, separated by a comma, to 3 significant figures.', nums: [Math.log(p), Math.log(q)], sf: 3, a: `x = \\ln ${p} = ${EL.sig(Math.log(p), 3)} \\text{ or } x = \\ln ${q} = ${EL.sig(Math.log(q), 3)}`,
        sol: [`(e^x - ${p})(e^x - ${q}) = 0`, `e^x = ${p} \\text{ or } e^x = ${q}`, `x = \\ln ${p} \\text{ or } \\ln ${q}`] };
    }
    const N0 = r.pick([200, 500, 800, 1000]), k = r.pick([0.05, 0.1, 0.2, 0.3, 0.04]), T = Math.log(2) / k;
    return { q: `The mass of a substance is $m = ${N0}e^{-${k}t}$ grams after $t$ days. Find the time for the mass to halve, correct to 3 significant figures.`, how: sf3, nums: [T], sf: 3, a: `${EL.sig(T, 3)} \\text{ days}`,
      sol: [`${N0 / 2} = ${N0}e^{-${k}t}`, `e^{-${k}t} = \\frac12`, `-${k}t = \\ln \\frac12`, `t = \\frac{\\ln 2}{${k}} = ${EL.sig(T, 3)}`] };
  };
  G['am-coord'] = (r) => {
    const t = r.int(0, 3);
    if (t === 0) {
      const x1 = r.int(-6, 4), y1 = r.int(-6, 6), x2 = x1 + 2 * r.nz(-3, 4), y2 = y1 + 2 * r.nz(-3, 4), mx = (x1 + x2) / 2, my = (y1 + y2) / 2, p = y2 - y1, q = x2 - x1;
      const c = my + (q / p) * mx, cT = fracOf(c), mT = F(-q, p);
      return { q: `$A$ is $(${x1}, ${y1})$ and $B$ is $(${x2}, ${y2})$. Find the equation of the perpendicular bisector of $AB$, in the form $y = mx + c$.`, how: ex(), expr: `(${-q})/(${p})*x+(${c})`, a: `y = ${mT}x${c ? ` ${c < 0 ? '-' : '+'} ${fracOf(Math.abs(c))}` : ''}`,
        sol: [`\\text{Midpoint } (${mx}, ${my})`, `m_{AB} = ${F(p, q)}, \\text{ so the perpendicular gradient is } ${mT}`, `y - ${sq(my)} = ${mT}(x - ${sq(mx)})`, `y = ${mT}x${c ? ` ${c < 0 ? '-' : '+'} ${fracOf(Math.abs(c))}` : ''}`] };
    }
    if (t === 1) {
      const [dx, dy] = r.pick([[3, 4], [5, 12], [6, 8], [8, 15], [2, 3], [1, 4], [4, 7]]), x1 = r.int(-5, 5), y1 = r.int(-5, 5), x2 = x1 + dx * r.sign(), y2 = y1 + dy * r.sign(), L = Math.sqrt(dx * dx + dy * dy), ok = Number.isInteger(L);
      return { q: `Find the length of the line from $(${x1}, ${y1})$ to $(${x2}, ${y2})$${ok ? '' : ', correct to 3 significant figures'}.`, how: ok ? one : sf3, nums: [L], sf: ok ? undefined : 3, a: ok ? String(L) : `\\sqrt{${dx * dx + dy * dy}} = ${EL.sig(L, 3)}`,
        sol: [`\\sqrt{(${x2} - ${sq(x1)})^2 + (${y2} - ${sq(y1)})^2}`, `= \\sqrt{${dx * dx + dy * dy}}`, ok ? `= ${L}` : `= ${EL.sig(L, 3)}`] };
    }
    if (t === 2) {
      const m = r.nz(-4, 4), c0 = r.int(-6, 6), a = r.int(-5, 5), b = r.int(-6, 6), perp = r() < 0.6, M = perp ? -1 / m : m, c = b - M * a;
      return { q: `Find the equation of the line through $(${a}, ${b})$ that is ${perp ? 'perpendicular' : 'parallel'} to $y = ${P([m, c0])}$, in the form $y = mx + c$.`, how: ex(), expr: `(${M})*x+(${c})`, a: `y = ${perp ? F(-1, m) : m}x${c ? ` ${c < 0 ? '-' : '+'} ${fracOf(Math.abs(c))}` : ''}`,
        sol: [`\\text{Gradient } ${perp ? `-\\frac{1}{${m}} = ${F(-1, m)}` : m}`, `y - ${sq(b)} = ${perp ? F(-1, m) : m}(x - ${sq(a)})`, `y = ${perp ? F(-1, m) : m}x${c ? ` ${c < 0 ? '-' : '+'} ${fracOf(Math.abs(c))}` : ''}`] };
    }
    const A = [r.int(-5, 0), r.int(-5, 0)], B = [r.int(1, 6), r.int(-5, 1)], C = [r.int(-3, 4), r.int(2, 7)];
    const s2 = A[0] * B[1] - B[0] * A[1] + B[0] * C[1] - C[0] * B[1] + C[0] * A[1] - A[0] * C[1], area = Math.abs(s2) / 2;
    if (!area) return G['am-coord'](r);
    return { q: `Find the area of the triangle with vertices $(${A})$, $(${B})$ and $(${C})$.`, how: one, nums: [area], a: String(area),
      sol: [`\\frac12\\left|x_1y_2 - x_2y_1 + x_2y_3 - x_3y_2 + x_3y_1 - x_1y_3\\right|`, `= \\frac12|${s2}|`, `= ${area}`] };
  };
  G['am-linearise'] = (r) => {
    const t = r.int(0, 2), X1 = r.int(1, 4) / 10, X2 = X1 + r.int(3, 6) / 10;
    if (t === 0) {
      const n = r.pick([2, 3, 1.5, -1, 0.5, -2]), c = r.pick([0.3, 0.5, 0.7, 0.9, 1.2]), Y1 = rd(n * X1 + c, 2), Y2 = rd(n * X2 + c, 2), a = 10 ** c;
      return { q: `Variables $x$ and $y$ satisfy $y = ax^n$. The graph of $\\lg y$ against $\\lg x$ is a straight line through $(${X1}, ${Y1})$ and $(${rd(X2, 1)}, ${Y2})$. Find $n$ and $a$, giving $a$ correct to 3 significant figures.`, how: 'Type n, then a, separated by a comma.', nums: [n, a], ordered: true, sf: 3,
        a: `n = ${n}, \\ a = ${EL.sig(a, 3)}`, sol: [`\\lg y = n\\lg x + \\lg a`, `n = \\frac{${Y2} - ${sq(Y1)}}{${rd(X2, 1)} - ${X1}} = ${n}`, `\\lg a = ${Y1} - ${n}(${X1}) = ${c}`, `a = 10^{${c}} = ${EL.sig(a, 3)}`] };
    }
    if (t === 1) {
      const B = r.pick([2, 3, 1.5, 0.5, 4]), A = r.pick([2, 3, 5, 8, 12]), g = Math.log10(B), c = Math.log10(A), x1 = r.int(1, 3), x2 = x1 + r.int(2, 4), Y1 = rd(g * x1 + c, 3), Y2 = rd(g * x2 + c, 3);
      return { q: `Variables $x$ and $y$ satisfy $y = Ab^x$. The graph of $\\lg y$ against $x$ is a straight line through $(${x1}, ${Y1})$ and $(${x2}, ${Y2})$. Find $A$ and $b$, correct to 2 significant figures.`, how: 'Type A, then b, separated by a comma, to 2 significant figures.', nums: [A, B], ordered: true, sf: 2, tol: 0.02,
        a: `A = ${A}, \\ b = ${B}`, sol: [`\\lg y = x\\lg b + \\lg A`, `\\lg b = \\frac{${Y2} - ${Y1}}{${x2} - ${x1}} = ${rd((Y2 - Y1) / (x2 - x1), 3)}`, `b = ${B}`, `\\lg A = ${Y1} - ${x1}\\lg b = ${rd(c, 3)}, \\ A = ${A}`] };
    }
    const k = r.pick([0.2, 0.5, -0.3, 0.8, -0.5]), A = r.pick([2, 4, 5, 10]), x1 = r.int(1, 3), x2 = x1 + r.int(2, 4), Y1 = rd(k * x1 + Math.log(A), 3), Y2 = rd(k * x2 + Math.log(A), 3);
    return { q: `Variables $x$ and $y$ satisfy $y = Ae^{kx}$. The graph of $\\ln y$ against $x$ is a straight line through $(${x1}, ${Y1})$ and $(${x2}, ${Y2})$. Find $k$ and $A$, correct to 2 significant figures.`, how: 'Type k, then A, separated by a comma, to 2 significant figures.', nums: [k, A], ordered: true, sf: 2, tol: 0.02,
      a: `k = ${k}, \\ A = ${A}`, sol: [`\\ln y = kx + \\ln A`, `k = \\frac{${Y2} - ${sq(Y1)}}{${x2} - ${x1}} = ${k}`, `\\ln A = ${Y1} - ${k}(${x1}) = ${rd(Math.log(A), 3)}`, `A = ${A}`] };
  };
  G['am-circle'] = (r) => {
    const t = r.int(0, 3);
    if (t === 0) {
      const a = r.int(-6, 6), b = r.int(-6, 6), R = r.int(2, 9), c = a * a + b * b - R * R;
      return { q: `Find the centre and radius of the circle $x^2 + y^2${tm(-2 * a, 'x')}${tm(-2 * b, 'y')} ${sg(c)} = 0$. Type the coordinates of the centre, then the radius.`, how: 'Type the x- and y-coordinates of the centre, then the radius, separated by commas.', nums: [a, b, R], ordered: true, a: `\\text{Centre } (${a}, ${b}), \\text{ radius } ${R}`,
        sol: [`${amSqr('x', a)} + ${amSqr('y', b)} = ${a * a} + ${b * b} ${sg(-c)}`, `${amSqr('x', a)} + ${amSqr('y', b)} = ${R * R}`, `\\text{Centre } (${a}, ${b}), \\text{ radius } ${R}`] };
    }
    if (t === 1) {
      const a = r.int(-5, 5), b = r.int(-5, 5), px = a + r.nz(-5, 5), py = b + r.nz(-5, 5), k = (px - a) ** 2 + (py - b) ** 2;
      return { q: `A circle has centre $(${a}, ${b})$ and passes through $(${px}, ${py})$. Its equation is $${amSqr('x', a)} + ${amSqr('y', b)} = k$. Find $k$.`, how: one, nums: [k], a: `k = ${k}`,
        sol: [`k = r^2 = (${px} - ${sq(a)})^2 + (${py} - ${sq(b)})^2`, `= ${k}`] };
    }
    if (t === 2) {
      const a = r.int(-4, 4), b = r.int(-4, 4), dx = r.nz(-4, 4), dy = r.nz(-4, 4), x1 = a + dx, y1 = b + dy, m = -dx / dy, c = y1 - m * x1;
      return { q: `The point $(${x1}, ${y1})$ lies on the circle $${amSqr('x', a)} + ${amSqr('y', b)} = ${dx * dx + dy * dy}$. Find the equation of the tangent at this point, in the form $y = mx + c$.`, how: ex(), expr: `(${m})*x+(${c})`, a: `y = ${F(-dx, dy)}x${c ? ` ${c < 0 ? '-' : '+'} ${fracOf(Math.abs(c))}` : ''}`,
        sol: [`\\text{Gradient of the radius} = ${F(dy, dx)}`, `\\text{Tangent gradient} = ${F(-dx, dy)}`, `y - ${sq(y1)} = ${F(-dx, dy)}(x - ${sq(x1)})`, `y = ${F(-dx, dy)}x${c ? ` ${c < 0 ? '-' : '+'} ${fracOf(Math.abs(c))}` : ''}`] };
    }
    const s = r.int(1, 5), R2 = 2 * s * s;
    return { q: `Find the values of $k$ for which the line $y = x + k$ is a tangent to the circle $x^2 + y^2 = ${R2}$.`, how: nums, nums: [2 * s, -2 * s], a: `k = \\pm ${2 * s}`,
      sol: [`x^2 + (x + k)^2 = ${R2}`, `2x^2 + 2kx + k^2 - ${R2} = 0`, `\\text{Tangent: } (2k)^2 - 4(2)(k^2 - ${R2}) = 0`, `k^2 = ${2 * R2}, \\ k = \\pm ${2 * s}`] };
  };
  G['am-radians'] = (r) => {
    const t = r.int(0, 4);
    if (t === 0) {
      const [p, q] = r.pick([[1, 6], [1, 4], [1, 3], [2, 3], [3, 4], [5, 6], [7, 6], [5, 4], [4, 3], [3, 2], [5, 3], [7, 4], [11, 6]]), d = (180 * p) / q;
      return { q: `Write $${d}°$ in radians, as a multiple of $\\pi$.`, how: 'Type a number; you may use pi, e.g. 2pi/3.', nums: [(p * Math.PI) / q], a: `\\frac{${p === 1 ? '' : p}\\pi}{${q}}`,
        sol: [`${d}° = ${d} \\times \\frac{\\pi}{180}`, `= \\frac{${p === 1 ? '' : p}\\pi}{${q}}`] };
    }
    if (t === 1) {
      const R = r.int(3, 15), th = r.pick([0.6, 0.8, 1.2, 1.5, 2, 2.4, 0.9]), s = R * th, A = 0.5 * R * R * th, arc = r() < 0.5;
      return { q: `A sector has radius $${R}$ cm and angle $${th}$ radians. Find its ${arc ? 'arc length' : 'area'}.`, how: one, nums: [arc ? s : A], a: arc ? `${rd(s, 4)} \\text{ cm}` : `${rd(A, 4)} \\text{ cm}^2`,
        sol: arc ? [`s = r\\theta = ${R} \\times ${th}`, `= ${rd(s, 4)}`] : [`A = \\frac12r^2\\theta = \\frac12 \\times ${R}^2 \\times ${th}`, `= ${rd(A, 4)}`] };
    }
    if (t === 2) {
      const R = r.int(4, 12), th = r.pick([0.8, 1.2, 1.5, 2, 2.5, 1.1]), S = 0.5 * R * R * (th - Math.sin(th));
      return { q: `A chord cuts off a segment from a circle of radius $${R}$ cm; the chord subtends $${th}$ radians at the centre. Find the area of the segment, correct to 3 significant figures.`, how: sf3, nums: [S], sf: 3, a: `${EL.sig(S, 3)} \\text{ cm}^2`,
        sol: [`\\frac12r^2\\theta - \\frac12r^2\\sin\\theta`, `= \\frac12(${R})^2(${th} - \\sin ${th})`, `= ${EL.sig(S, 3)}`] };
    }
    if (t === 3) {
      const R = r.int(4, 10), th = r.pick([0.5, 0.8, 1.2, 1.5, 2]), A = 0.5 * R * R * th, P2 = 2 * R + R * th;
      return { q: `A sector of a circle of radius $${R}$ cm has area $${rd(A, 4)}$ cm$^2$. Find its perimeter.`, how: one, nums: [P2], a: `${rd(P2, 4)} \\text{ cm}`,
        sol: [`\\frac12(${R})^2\\theta = ${rd(A, 4)}, \\text{ so } \\theta = ${th}`, `\\text{Perimeter} = 2r + r\\theta = ${2 * R} + ${R}(${th})`, `= ${rd(P2, 4)}`] };
    }
    const th = r.pick([0.5, 1, 1.5, 2, 2.5, 3, 0.7]), d = (th * 180) / Math.PI;
    return { q: `Convert $${th}$ radians to degrees, correct to 1 decimal place.`, how: dp(1), nums: [d], dp: 1, a: `${rd(d, 1)}°`, sol: [`${th} \\times \\frac{180}{\\pi}`, `= ${rd(d, 1)}°`] };
  };
  G['am-trigfn'] = (r) => {
    const t = r.int(0, 3);
    if (t === 0) {
      const fn = r.pick(['sin', 'cos', 'tan']), d = r.pick([30, 45, 60, 120, 135, 150, 210, 225, 240, 300, 315, 330]), v = amTrig(fn, d);
      return { q: `Find the exact value of $\\${fn} ${d}°$.`, how: 'Type the exact value, e.g. sqrt(3)/2 or -1/2.', nums: [v], a: amExact(v),
        sol: [`\\text{Reference angle } ${d <= 180 ? 180 - d < d ? 180 - d : d : d < 270 ? d - 180 : 360 - d}°`, `\\text{${d < 90 ? 'First' : d < 180 ? 'Second' : d < 270 ? 'Third' : 'Fourth'} quadrant: } \\${fn} \\text{ is ${v < 0 ? 'negative' : 'positive'}}`, `\\${fn} ${d}° = ${amExact(v)}`] };
    }
    if (t === 1) {
      const a = r.nz(-4, 5), b = r.pick([1, 2, 3, 4, 0.5]), c = r.int(-4, 4), fn = r.pick(['sin', 'cos']), ask = r.int(0, 2), bT = b === 1 ? '' : b === 0.5 ? '\\tfrac12' : b;
      const ans = ask === 0 ? Math.abs(a) + c : ask === 1 ? c - Math.abs(a) : 360 / b;
      return { q: `For $y = ${a === 1 ? '' : a === -1 ? '-' : a}\\${fn} ${bT}x ${sg(c)}$, with $x$ in degrees, find ${ask === 0 ? 'the greatest value of $y$' : ask === 1 ? 'the least value of $y$' : 'the period'}.`, how: one, nums: [ans], a: ask === 2 ? `${ans}°` : String(ans),
        sol: ask === 2 ? [`\\text{Period} = \\frac{360°}{${b}}`, `= ${ans}°`] : [`\\text{Amplitude } |${a}| = ${Math.abs(a)}`, `${ask === 0 ? 'y_{\\max}' : 'y_{\\min}'} = ${c} ${ask === 0 ? '+' : '-'} ${Math.abs(a)} = ${ans}`] };
    }
    if (t === 2) {
      const fn = r.pick(['sec', 'cosec', 'cot']), d = r.pick(fn === 'cot' ? [30, 45, 60, 120, 135, 150] : fn === 'sec' ? [45, 60, 120, 135, 300, 315] : [30, 45, 150, 135, 210, 330]), v = amTrig(fn, d);
      return { q: `Find the exact value of $\\${fn === 'cosec' ? 'operatorname{cosec}' : fn} ${d}°$.`, how: 'Type the exact value, e.g. 2/sqrt(3) or -sqrt(2).', nums: [v], a: amExact(v),
        sol: [`\\${fn === 'cosec' ? 'operatorname{cosec}' : fn} ${d}° = \\frac{1}{\\${fn === 'sec' ? 'cos' : fn === 'cosec' ? 'sin' : 'tan'} ${d}°}`, `= \\frac{1}{${amExact(1 / v)}}`, `= ${amExact(v)}`] };
    }
    const [p, h, q] = r.pick([[3, 5, 4], [5, 13, 12], [8, 17, 15], [7, 25, 24], [4, 5, 3]]), quad = r.pick([2, 3, 4]);
    const sn = quad === 2 ? p : -p, cs = quad === 4 ? q : -q, want = r.pick(['cos', 'tan']), v = want === 'cos' ? cs / h : sn / cs;
    return { q: `Given that $\\sin x = ${F(sn, h)}$ and $${quad === 2 ? '90° < x < 180°' : quad === 3 ? '180° < x < 270°' : '270° < x < 360°'}$, find the exact value of $\\${want} x$.`, how: 'Type the exact value, e.g. -3/4.', nums: [v], a: want === 'cos' ? F(cs, h) : F(sn, cs),
      sol: [`\\cos^2 x = 1 - \\left(${F(sn, h)}\\right)^2 = ${F(q * q, h * h)}`, `\\cos x = ${F(cs, h)} \\text{ (${quad === 4 ? 'positive' : 'negative'} in this quadrant)}`, want === 'cos' ? `\\cos x = ${F(cs, h)}` : `\\tan x = \\frac{\\sin x}{\\cos x} = ${F(sn, cs)}`] };
  };
  /* equations whose solutions are known exactly: [equation, solutions in degrees for 0° ≤ x ≤ 360°, working] */
  const AMEQ = [
    ['2\\cos^2 x - \\cos x - 1 = 0', [0, 120, 240, 360], ['(2\\cos x + 1)(\\cos x - 1) = 0', '\\cos x = -\\tfrac12 \\text{ or } \\cos x = 1']],
    ['2\\sin^2 x - \\sin x - 1 = 0', [90, 210, 330], ['(2\\sin x + 1)(\\sin x - 1) = 0', '\\sin x = -\\tfrac12 \\text{ or } \\sin x = 1']],
    ['2\\sin^2 x + 3\\cos x = 3', [0, 60, 300, 360], ['2(1 - \\cos^2 x) + 3\\cos x = 3', '2\\cos^2 x - 3\\cos x + 1 = 0', '(2\\cos x - 1)(\\cos x - 1) = 0']],
    ['\\tan^2 x = 3', [60, 120, 240, 300], ['\\tan x = \\pm\\sqrt{3}']],
    ['2\\cos^2 x = 1 + \\sin x', [30, 150, 270], ['2(1 - \\sin^2 x) = 1 + \\sin x', '2\\sin^2 x + \\sin x - 1 = 0', '(2\\sin x - 1)(\\sin x + 1) = 0']],
    ['\\sec^2 x = 2\\tan x', [45, 225], ['1 + \\tan^2 x = 2\\tan x', '(\\tan x - 1)^2 = 0', '\\tan x = 1']],
    ['\\sin x = \\sqrt{3}\\cos x', [60, 240], ['\\tan x = \\sqrt{3}']],
    ['4\\sin^2 x = 3', [60, 120, 240, 300], ['\\sin x = \\pm\\tfrac{\\sqrt{3}}{2}']],
    ['2\\sin x\\cos x = \\sin x', [0, 60, 180, 300, 360], ['\\sin x(2\\cos x - 1) = 0', '\\sin x = 0 \\text{ or } \\cos x = \\tfrac12']]
  ];
  G['am-trigeq'] = (r) => {
    const t = r.int(0, 2);
    if (t === 0) {
      const fn = r.pick(['sin', 'cos', 'tan']), k = fn === 'tan' ? r.pick([0.5, 1.5, 2, 3, -0.8, -2]) : r.pick([0.2, 0.3, 0.4, 0.6, 0.7, 0.8, -0.3, -0.6]);
      const a0 = fn === 'sin' ? Math.asin(k) : fn === 'cos' ? Math.acos(k) : Math.atan(k), d0 = (a0 * 180) / Math.PI;
      const sols = (fn === 'sin' ? [d0, 180 - d0] : fn === 'cos' ? [d0, 360 - d0] : [d0, d0 + 180]).map((d) => ((d % 360) + 360) % 360).sort((a, b) => a - b);
      return { q: `Solve $\\${fn} x = ${k}$ for $0° \\le x \\le 360°$, giving your answers correct to 1 decimal place.`, how: 'Type both values, separated by a comma, to 1 decimal place.', nums: sols, dp: 1, a: sols.map((d) => rd(d, 1) + '°').join(', '),
        sol: [`\\text{Calculator: } x = ${rd(d0, 1)}°`, `\\text{${fn === 'sin' ? 'Also } 180° - x' : fn === 'cos' ? 'Also } 360° - x' : 'Also } x + 180°'}`, `x = ${sols.map((d) => rd(d, 1) + '°').join(', \\ ')}`] };
    }
    if (t === 1) {
      const fn = r.pick(['sin', 'cos']), d = r.pick([30, 45, 60]), m = r.pick([2, 3]), v = amTrig(fn, d), base = fn === 'sin' ? [d, 180 - d] : [d, 360 - d], sols = [];
      for (let k = 0; k < m; k++) base.forEach((b) => { const x = (b + 360 * k) / m; if (x <= 180 + 1e-9) sols.push(x); });
      const all = [...new Set(sols.map((x) => rd(x, 6)))].sort((a, b) => a - b);
      return { q: `Solve $\\${fn} ${m}x = ${amExact(v)}$ for $0° \\le x \\le 180°$.`, how: nums, nums: all, a: all.map((x) => x + '°').join(', '),
        sol: [`${m}x \\text{ lies in } 0° \\le ${m}x \\le ${180 * m}°`, `${m}x = ${base.join('°, ')}° \\text{ and those } + 360°`, `x = ${all.join('°, ')}°`] };
    }
    const [eq, xs, w] = r.pick(AMEQ);
    return { q: `Solve $${eq}$ for $0° \\le x \\le 360°$.`, how: nums, nums: xs, a: xs.map((x) => x + '°').join(', '), sol: w.concat([`x = ${xs.join('°, ')}°`]) };
  };
  G['am-perm'] = (r) => {
    const t = r.int(0, 4);
    if (t === 0) { const w = r.pick(['PRISM', 'GARDEN', 'NUMBER', 'FORMULA', 'CABLE', 'MOTHER', 'PLANETS']), n = w.length, v = amFact(n);
      return { q: `In how many different ways can the ${n} letters of the word ${w} be arranged?`, how: one, nums: [v], a: String(v), sol: [`${n} \\text{ different letters: } ${n}!`, `= ${v}`] }; }
    if (t === 1) { const n = r.int(6, 12), k = r.int(2, 4), sel = r() < 0.5, v = sel ? amC(n, k) : amC(n, k) * amFact(k);
      return { q: sel ? `A team of ${k} is chosen from ${n} students. How many different teams are possible?` : `From ${n} students, a ${['', '', 'captain and a vice-captain', 'president, secretary and treasurer', 'first, second, third and fourth speaker'][k]} are chosen. In how many ways can this be done?`, how: one, nums: [v], a: String(v),
        sol: sel ? [`\\text{Order does not matter: } {}^{${n}}C_{${k}}`, `= ${v}`] : [`\\text{Order matters: } {}^{${n}}P_{${k}}`, `= ${v}`] }; }
    if (t === 2) { const n = r.int(5, 8), v = 2 * amFact(n - 1);
      return { q: `${n} people stand in a line. Two of them, Ali and Bea, must stand next to each other. How many arrangements are possible?`, how: one, nums: [v], a: String(v),
        sol: [`\\text{Treat Ali and Bea as one block: } ${n - 1} \\text{ items, } ${n - 1}!`, `\\text{The block can be AB or BA: } \\times 2`, `2 \\times ${n - 1}! = ${v}`] }; }
    if (t === 3) { const m = r.int(5, 9), w = r.int(4, 7), k = r.int(4, 6), j = r.int(1, Math.min(w, k - 1)), v = amC(w, j) * amC(m, k - j);
      return { q: `A committee of ${k} is chosen from ${m} men and ${w} women. How many committees have exactly ${j} wom${j === 1 ? 'an' : 'en'}?`, how: one, nums: [v], a: String(v),
        sol: [`{}^{${w}}C_{${j}} \\times {}^{${m}}C_{${k - j}}`, `= ${amC(w, j)} \\times ${amC(m, k - j)}`, `= ${v}`] }; }
    const n = r.int(8, 12), s = r.int(2, 4), k = r.int(3, 5), v = amC(n, k) - amC(n - s, k);
    return { q: `A group of ${k} is chosen from ${n} people, ${s} of whom are teachers. How many groups contain at least one teacher?`, how: one, nums: [v], a: String(v),
      sol: [`\\text{All groups } - \\text{ groups with no teacher}`, `{}^{${n}}C_{${k}} - {}^{${n - s}}C_{${k}} = ${amC(n, k)} - ${amC(n - s, k)}`, `= ${v}`] };
  };
  G['am-binom'] = (r) => {
    const t = r.int(0, 2);
    if (t === 0) {
      const n = r.int(4, 8), a = r.nz(-3, 3), b = r.nz(-4, 4), k = r.int(1, Math.min(4, n - 1)), v = amC(n, k) * a ** (n - k) * b ** k;
      return { q: `Find the coefficient of $x^{${k}}$ in the expansion of $(${a} ${b < 0 ? '-' : '+'} ${Math.abs(b) === 1 ? '' : Math.abs(b)}x)^{${n}}$.`, how: one, nums: [v], a: String(v),
        sol: [`{}^{${n}}C_{${k}}(${a})^{${n - k}}(${b}x)^{${k}}`, `= ${amC(n, k)} \\times ${a ** (n - k)} \\times ${b ** k}x^{${k}}`, `\\text{Coefficient } ${v}`] };
    }
    if (t === 1) {
      const n = r.int(4, 9), k = r.nz(-4, 5), c1 = n * k;
      return { q: `The coefficient of $x$ in the expansion of $(1 + kx)^{${n}}$ is $${c1}$. Find $k$, and then the coefficient of $x^2$. Type $k$ then the coefficient of $x^2$.`, how: 'Type k, then the coefficient, separated by a comma.', nums: [k, amC(n, 2) * k * k], ordered: true, a: `k = ${k}, \\ ${amC(n, 2) * k * k}`,
        sol: [`${n}k = ${c1}, \\text{ so } k = ${k}`, `{}^{${n}}C_2 k^2 = ${amC(n, 2)} \\times ${k * k}`, `= ${amC(n, 2) * k * k}`] };
    }
    const n = r.pick([4, 6, 8]), a = r.nz(-3, 3), k = n / 2, v = amC(n, k) * a ** k;
    return { q: `Find the term independent of $x$ in the expansion of $\\left(x ${a < 0 ? '-' : '+'} \\frac{${Math.abs(a)}}{x}\\right)^{${n}}$.`, how: one, nums: [v], a: String(v),
      sol: [`\\text{General term } {}^{${n}}C_r\\,x^{${n} - r}\\left(\\frac{${a}}{x}\\right)^r`, `\\text{Power of } x: ${n} - 2r = 0, \\text{ so } r = ${k}`, `{}^{${n}}C_{${k}}(${a})^{${k}} = ${v}`] };
  };
  G['am-apgp'] = (r) => {
    const t = r.int(0, 3);
    if (t === 0) {
      const a = r.int(-8, 15), d = r.nz(-5, 7), n = r.int(10, 40), sum = r() < 0.5, v = sum ? (n / 2) * (2 * a + (n - 1) * d) : a + (n - 1) * d;
      return { q: `An arithmetic progression has first term $${a}$ and common difference $${d}$. Find ${sum ? `the sum of the first $${n}$ terms` : `the $${n}$th term`}.`, how: one, nums: [v], a: String(v),
        sol: sum ? [`S_{${n}} = \\frac{${n}}{2}[2(${a}) + ${n - 1}(${d})]`, `= ${v}`] : [`u_{${n}} = ${a} + ${n - 1}(${d})`, `= ${v}`] };
    }
    if (t === 1) {
      const a = r.int(-6, 12), d = r.nz(-4, 6), p = r.int(2, 5), q = p + r.int(3, 8), n = r.int(12, 30), up = a + (p - 1) * d, uq = a + (q - 1) * d, S = (n / 2) * (2 * a + (n - 1) * d);
      const th = (n) => n + (n % 10 === 1 && n !== 11 ? 'st' : n % 10 === 2 && n !== 12 ? 'nd' : n % 10 === 3 && n !== 13 ? 'rd' : 'th');
      return { q: `The ${th(p)} term of an arithmetic progression is $${up}$ and the ${th(q)} term is $${uq}$. Find the sum of the first $${n}$ terms.`, how: one, nums: [S], a: String(S),
        sol: [`a + ${p - 1}d = ${up}, \\ a + ${q - 1}d = ${uq}`, `${q - p}d = ${uq - up}, \\text{ so } d = ${d}, \\ a = ${a}`, `S_{${n}} = \\frac{${n}}{2}[2(${a}) + ${n - 1}(${d})] = ${S}`] };
    }
    if (t === 2) {
      const a = r.int(2, 9) * r.sign(), rr = r.pick([2, 3, -2, 0.5, -0.5]), n = r.int(5, 9), S = (a * (1 - rr ** n)) / (1 - rr);
      return { q: `A geometric progression has first term $${a}$ and common ratio $${rr}$. Find the sum of the first $${n}$ terms.`, how: one, nums: [S], a: String(rd(S, 6)),
        sol: [`S_{${n}} = \\frac{${a}(1 - (${rr})^{${n}})}{1 - (${rr})}`, `= ${rd(S, 6)}`] };
    }
    const [p, q] = r.pick([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [-1, 2], [-1, 3], [1, 5], [2, 5]]), rr = p / q, a = r.int(2, 12) * q, Sinf = a / (1 - rr);
    return { q: `A geometric progression has first term $${a}$ and sum to infinity $${fracOf(Sinf)}$. Find the common ratio.`, how: one, nums: [rr], a: F(p, q),
      sol: [`\\frac{${a}}{1 - r} = ${fracOf(Sinf)}`, `1 - r = ${fracOf(a / Sinf)}`, `r = ${F(p, q)}`] };
  };
  G['am-vectors'] = (r) => {
    const t = r.int(0, 3), V = (x, y) => (tm(x, '\\mathbf i', true) + tm(y, '\\mathbf j', !x)) || '\\mathbf 0';
    if (t === 0) {
      const [a, b] = r.pick([[3, 4], [5, 12], [8, 15], [6, 8], [2, 5], [1, 3], [7, 24]]).map((v) => v * r.sign()), m = Math.sqrt(a * a + b * b), ok = Number.isInteger(m);
      return { q: `Find the magnitude of the vector $${V(a, b)}$${ok ? '' : ', correct to 3 significant figures'}.`, how: ok ? one : sf3, nums: [m], sf: ok ? undefined : 3, a: ok ? String(m) : `\\sqrt{${a * a + b * b}} = ${m.toPrecision(3)}`,
        sol: [`\\sqrt{${sq(a)}^2 + ${sq(b)}^2}`, `= \\sqrt{${a * a + b * b}}`].concat(ok ? [`= ${m}`] : []) };
    }
    if (t === 1) {
      const [a, b] = r.pick([[3, 4], [5, 12], [8, 15], [6, 8]]).map((v) => v * r.sign()), m = Math.sqrt(a * a + b * b), k = r.int(2, 5) * (m % 5 === 0 ? 5 : m), s = k / m;
      return { q: `Find the vector of magnitude $${k}$ in the direction of $${V(a, b)}$. Type its $\\mathbf i$ and $\\mathbf j$ components.`, how: 'Type the i and j components, separated by a comma.', nums: [a * s, b * s], ordered: true, a: V(a * s, b * s),
        sol: [`|${V(a, b)}| = ${m}`, `\\frac{${k}}{${m}}(${V(a, b)})`, `= ${V(a * s, b * s)}`] };
    }
    if (t === 2) {
      const A = [r.int(-6, 6), r.int(-6, 6)], B = [r.int(-6, 6), r.int(-6, 6)], ab = [B[0] - A[0], B[1] - A[1]];
      return { q: `$A$ and $B$ have position vectors $${V(...A)}$ and $${V(...B)}$. Find $\\overrightarrow{AB}$. Type its $\\mathbf i$ and $\\mathbf j$ components.`, how: 'Type the i and j components, separated by a comma.', nums: ab, ordered: true, a: V(...ab),
        sol: [`\\overrightarrow{AB} = \\mathbf b - \\mathbf a`, `= (${V(...B)}) - (${V(...A)})`, `= ${V(...ab)}`] };
    }
    const r0 = [r.int(-5, 5), r.int(-5, 5)], v = [r.nz(-4, 5), r.nz(-4, 5)], T = r.int(2, 6), p = [r0[0] + T * v[0], r0[1] + T * v[1]];
    return { q: `A particle starts at the point with position vector $${V(...r0)}$ and moves with constant velocity $(${V(...v)})$ m s$^{-1}$. Find its position vector after $${T}$ seconds. Type the $\\mathbf i$ and $\\mathbf j$ components.`, how: 'Type the i and j components, separated by a comma.', nums: p, ordered: true, a: V(...p),
      sol: [`\\mathbf r = \\mathbf r_0 + t\\mathbf v`, `= (${V(...r0)}) + ${T}(${V(...v)})`, `= ${V(...p)}`] };
  };
  G['am-diff'] = (r) => {
    const t = r.int(0, 5);
    if (t === 0) {
      const a = r.nz(-5, 6), n = r.pick([3, 4, -1, -2, 0.5, 1.5]), b = r.nz(-6, 6), m = r.pick([2, -1, 0.5]);
      const pw = (c, k) => `${c === 1 ? '' : c === -1 ? '-' : c}x${k === 1 ? '' : `^{${k}}`}`, d1 = a * n, d2 = b * m, dT = `${pw(rd(d1, 4), rd(n - 1, 4))} ${d2 < 0 ? '-' : '+'} ${pw(rd(Math.abs(d2), 4), rd(m - 1, 4))}`;
      return { q: `Find $\\frac{dy}{dx}$ when $y = ${pw(a, n)} ${b < 0 ? '-' : '+'} ${pw(Math.abs(b), m)}$.`, how: ex(), expr: `${d1}x^(${n - 1})+(${d2})x^(${m - 1})`, a: dT,
        sol: [`\\frac{d}{dx}x^n = nx^{n-1}`, `\\frac{dy}{dx} = ${dT}`] };
    }
    if (t === 1) {
      const a = r.int(2, 5), b = r.nz(-5, 5), n = r.int(3, 6), c = n * a;
      return { q: `Differentiate $(${P([a, b])})^{${n}}$ with respect to $x$.`, how: ex(), expr: `${c}*(${a}x+(${b}))^${n - 1}`, a: `${c}(${P([a, b])})^{${n - 1}}`,
        sol: [`\\text{Chain rule: } ${n}(${P([a, b])})^{${n - 1}} \\times ${a}`, `= ${c}(${P([a, b])})^{${n - 1}}`] };
    }
    if (t === 2) {
      const k = r.nz(-4, 5), lnc = r() < 0.5, a = r.int(1, 5), b = r.int(1, 6);
      return lnc ? { q: `Differentiate $\\ln(${P([a, b])})$ with respect to $x$.`, how: ex(), expr: `${a}/(${a}x+${b})`, a: `\\frac{${a}}{${P([a, b])}}`, sol: [`\\frac{d}{dx}\\ln u = \\frac{1}{u}\\frac{du}{dx}`, `= \\frac{${a}}{${P([a, b])}}`] }
        : { q: `Differentiate $e^{${k === 1 ? '' : k === -1 ? '-' : k}x}$ with respect to $x$.`, how: ex(), expr: `${k}*exp(${k}x)`, a: `${k === 1 ? '' : k === -1 ? '-' : k}e^{${k === 1 ? '' : k === -1 ? '-' : k}x}`, sol: [`\\frac{d}{dx}e^{kx} = ke^{kx}`, `= ${k}e^{${k}x}`] };
    }
    if (t === 3) {
      const n = r.int(2, 4), k = r.nz(-3, 3), kT = k === 1 ? '' : k === -1 ? '-' : k;
      return { q: `Differentiate $x^{${n}}e^{${kT}x}$ with respect to $x$.`, how: ex(), expr: `${n}x^${n - 1}*exp(${k}x)+${k}x^${n}*exp(${k}x)`, a: `${n}x${n === 2 ? '' : `^{${n - 1}}`}e^{${kT}x} ${k < 0 ? '-' : '+'} ${Math.abs(k) === 1 ? '' : Math.abs(k)}x^{${n}}e^{${kT}x}`,
        sol: [`u = x^{${n}}, \\ v = e^{${kT}x}`, `u\\frac{dv}{dx} + v\\frac{du}{dx} = x^{${n}} \\cdot ${k < 0 ? `(${kT}e^{${kT}x})` : `${kT}e^{${kT}x}`} + e^{${kT}x} \\cdot ${n}x${n === 2 ? '' : `^{${n - 1}}`}`, `= ${n}x${n === 2 ? '' : `^{${n - 1}}`}e^{${kT}x} ${k < 0 ? '-' : '+'} ${Math.abs(k) === 1 ? '' : Math.abs(k)}x^{${n}}e^{${kT}x}`] };
    }
    if (t === 4) {
      const fn = r.pick(['sin', 'cos', 'tan']), k = r.int(2, 5), a = r.int(1, 4), aT = a === 1 ? '' : a;
      const d = fn === 'sin' ? [`${a * k}*cos(${k}x)`, `${a * k}\\cos ${k}x`] : fn === 'cos' ? [`-${a * k}*sin(${k}x)`, `-${a * k}\\sin ${k}x`] : [`${a * k}/cos(${k}x)^2`, `${a * k}\\sec^2 ${k}x`];
      return { q: `Differentiate $${aT}\\${fn} ${k}x$ with respect to $x$ ($x$ in radians).`, how: 'Type an expression in x, e.g. 3cos(2x).', expr: d[0], a: d[1], sol: [`\\frac{d}{dx}\\${fn} kx = ${fn === 'sin' ? 'k\\cos kx' : fn === 'cos' ? '-k\\sin kx' : 'k\\sec^2 kx'}`, `= ${d[1]}`] };
    }
    const a = r.int(1, 4), b = r.nz(-5, 5), c = r.int(1, 3), d = r.nz(-5, 5), top = a * d - b * c;
    if (!top) return G['am-diff'](r);
    return { q: `Find $\\frac{dy}{dx}$ when $y = \\dfrac{${P([a, b])}}{${P([c, d])}}$.`, how: ex(), expr: `${top}/(${c}x+(${d}))^2`, a: `\\frac{${top}}{(${P([c, d])})^2}`,
      sol: [`\\frac{v\\frac{du}{dx} - u\\frac{dv}{dx}}{v^2} = \\frac{(${P([c, d])})(${a}) - (${P([a, b])})(${c})}{(${P([c, d])})^2}`, `= \\frac{${top}}{(${P([c, d])})^2}`] };
  };
  G['am-diffapp'] = (r) => {
    const t = r.int(0, 4);
    if (t === 0) {
      const cs = [r.nz(-2, 2), r.int(-4, 4), r.int(-6, 6), r.int(-5, 5)], a = r.int(-3, 3), g = 3 * cs[0] * a * a + 2 * cs[1] * a + cs[2];
      return { q: `Find the gradient of the curve $y = ${P(cs)}$ at the point where $x = ${a}$.`, how: one, nums: [g], a: String(g),
        sol: [`\\frac{dy}{dx} = ${P([3 * cs[0], 2 * cs[1], cs[2]])}`, `x = ${a}: \\ ${amSub([3 * cs[0], 2 * cs[1], cs[2]], a)} = ${g}`] };
    }
    if (t === 1) {
      const cs = [1, r.int(-4, 4), r.int(-5, 5)], a = r.int(-3, 3), y0 = amVal(cs, a), g = 2 * a + cs[1];
      if (!g) return G['am-diffapp'](r);
      const m = -1 / g, c = y0 - m * a;
      return { q: `Find the equation of the normal to $y = ${P(cs)}$ at the point where $x = ${a}$, in the form $y = mx + c$.`, how: ex(), expr: `(${m})*x+(${c})`, a: `y = ${F(-1, g)}x${c ? ` ${c < 0 ? '-' : '+'} ${fracOf(Math.abs(c))}` : ''}`,
        sol: [`\\frac{dy}{dx} = ${P([2, cs[1]])} = ${g} \\text{ at } x = ${a}`, `\\text{Normal gradient } ${F(-1, g)}, \\text{ point } (${a}, ${y0})`, `y - ${sq(y0)} = ${F(-1, g)}(x - ${sq(a)})`, `y = ${F(-1, g)}x${c ? ` ${c < 0 ? '-' : '+'} ${fracOf(Math.abs(c))}` : ''}`] };
    }
    if (t === 2) {
      const p = r.int(-4, 2), q = p + 2 * r.int(1, 3), b = (-3 * (p + q)) / 2, c = 3 * p * q, d = r.int(-6, 6);
      return { q: `Find the $x$-coordinates of the stationary points of $y = ${P([1, b, c, d])}$.`, how: nums, nums: [p, q], a: `x = ${p} \\text{ and } x = ${q}`,
        sol: [`\\frac{dy}{dx} = ${P([3, 2 * b, c])} = 0`, `3(x ${sg(-p)})(x ${sg(-q)}) = 0`, `x = ${p} \\text{ or } x = ${q}`] };
    }
    if (t === 3) {
      const k = r.int(2, 12), r0 = r.int(3, 10), v = k / (2 * Math.PI * r0);
      return { q: `The area of a circle increases at $${k}$ cm$^2$ s$^{-1}$. Find the rate at which the radius is increasing when the radius is $${r0}$ cm, correct to 3 significant figures.`, how: sf3, nums: [v], sf: 3, a: `${EL.sig(v, 3)} \\text{ cm s}^{-1}`,
        sol: [`A = \\pi r^2, \\ \\frac{dA}{dr} = 2\\pi r`, `\\frac{dr}{dt} = \\frac{dA}{dt} \\div \\frac{dA}{dr} = \\frac{${k}}{2\\pi(${r0})}`, `= ${EL.sig(v, 3)}`] };
    }
    const a = r.int(1, 4), h = r.pick([0.01, 0.02, 0.05, -0.01, 0.03]), cs = [1, 0, r.int(-5, 5), r.int(-5, 5)], g = 3 * a * a + cs[2], dy = g * h;
    return { q: `$y = ${P(cs)}$. Use differentiation to find the approximate change in $y$ when $x$ increases from $${a}$ to $${rd(a + h, 2)}$.`, how: one, nums: [dy], tol: 1e-6, a: String(rd(dy, 4)),
      sol: [`\\frac{dy}{dx} = ${P([3, 0, cs[2]])} = ${g} \\text{ at } x = ${a}`, `\\delta y \\approx \\frac{dy}{dx}\\,\\delta x = ${g} \\times ${h}`, `= ${rd(dy, 4)}`] };
  };
  G['am-int'] = (r) => {
    const t = r.int(0, 4);
    if (t === 0) {
      const a = r.nz(-4, 6), n = r.pick([2, 3, -2, -3, 0.5]), b = r.nz(-6, 6), A = a / (n + 1);
      return { q: `Find $\\int (${a === 1 ? '' : a === -1 ? '-' : a}x^{${n}} ${sg(b)})\\,dx$.`, how: 'Type an expression in x; the + c is optional.', expr: `${A}x^(${n + 1})+${b}x`, diffConst: true, a: `${fracOf(A)}x^{${n + 1}} ${b < 0 ? '-' : '+'} ${Math.abs(b) === 1 ? '' : Math.abs(b)}x + c`,
        sol: [`\\int x^n\\,dx = \\frac{x^{n+1}}{n+1}`, `= ${fracOf(A)}x^{${n + 1}} ${b < 0 ? '-' : '+'} ${Math.abs(b) === 1 ? '' : Math.abs(b)}x + c`] };
    }
    if (t === 1) {
      const a = r.int(2, 5), b = r.nz(-5, 5), n = r.int(2, 5), den = a * (n + 1);
      return { q: `Find $\\int (${P([a, b])})^{${n}}\\,dx$.`, how: 'Type an expression in x; the + c is optional.', expr: `(${a}x+(${b}))^${n + 1}/${den}`, diffConst: true, a: `\\frac{(${P([a, b])})^{${n + 1}}}{${den}} + c`,
        sol: [`\\int (ax + b)^n\\,dx = \\frac{(ax + b)^{n+1}}{a(n + 1)}`, `= \\frac{(${P([a, b])})^{${n + 1}}}{${den}} + c`] };
    }
    if (t === 2) {
      const cs = [r.int(-2, 3), r.int(-4, 4), r.int(-5, 5)], A = r.int(-2, 1), B = A + r.int(1, 3);
      const Fv = (x) => (cs[0] * x ** 3) / 3 + (cs[1] * x * x) / 2 + cs[2] * x, v = Fv(B) - Fv(A);
      return { q: `Evaluate $\\int_{${A}}^{${B}} (${P(cs)})\\,dx$.`, how: one, nums: [v], a: fracOf(v),
        sol: [`\\left[${ex2([cs[0] / 3, 'x^3'], [cs[1] / 2, 'x^2'], [cs[2], 'x']).replace(/(\d+\.\d+)/g, (m) => fracOf(+m))}\\right]_{${A}}^{${B}}`, `= ${fracOf(Fv(B))} - (${fracOf(Fv(A))})`, `= ${fracOf(v)}`] };
    }
    if (t === 3) {
      const k = r.pick([1, 2, 3, 0.5]), B = r.pick([1, 2]), v = (Math.exp(k * B) - 1) / k;
      return { q: `Evaluate $\\int_0^{${B}} e^{${k === 1 ? '' : k === 0.5 ? '\\frac{x}{2}' : k}${k === 0.5 ? '' : 'x'}}\\,dx$, correct to 3 significant figures.`, how: sf3, nums: [v], sf: 3, a: String(EL.sig(v, 3)),
        sol: [`\\left[\\frac{1}{${k}}e^{${k}x}\\right]_0^{${B}}`, `= \\frac{1}{${k}}(e^{${rd(k * B, 3)}} - 1)`, `= ${EL.sig(v, 3)}`] };
    }
    const k = r.int(1, 6), A = (k ** 3) / 6;
    return { q: `Find the area of the region enclosed by the curve $y = x^2$ and the line $y = ${k === 1 ? '' : k}x$.`, how: one, nums: [A], a: fracOf(A),
      sol: [`x^2 = ${k}x \\text{ at } x = 0 \\text{ and } x = ${k}`, `\\int_0^{${k}} (${k === 1 ? '' : k}x - x^2)\\,dx = \\left[${fracOf(k / 2)}x^2 - \\tfrac13x^3\\right]_0^{${k}}`, `= ${fracOf(A)}`] };
  };
  G['am-kinem'] = (r) => {
    const t = r.int(0, 3);
    if (t === 0) {
      const p = r.int(1, 6), q = r.int(1, 12), T = r.int(1, 5), v = 3 * T * T - 2 * p * T + q;
      return { q: `A particle moves in a straight line so that its displacement from $O$ after $t$ seconds is $s = t^3 - ${p}t^2 + ${q}t$ metres. Find its velocity when $t = ${T}$.`, how: one, nums: [v], a: `${v} \\text{ m s}^{-1}`,
        sol: [`v = \\frac{ds}{dt} = 3t^2 - ${2 * p}t + ${q}`, `t = ${T}: \\ v = ${3 * T * T} - ${2 * p * T} + ${q} = ${v}`] };
    }
    if (t === 1) {
      const a = r.int(1, 4), b = a + r.int(1, 5);
      return { q: `The velocity of a particle is $v = t^2 - ${a + b}t + ${a * b}$ m s$^{-1}$. Find the times when the particle is instantaneously at rest.`, how: nums, nums: [a, b], a: `t = ${a} \\text{ and } t = ${b}`,
        sol: [`v = 0: \\ t^2 - ${a + b}t + ${a * b} = 0`, `(t - ${a})(t - ${b}) = 0`, `t = ${a} \\text{ or } ${b}`] };
    }
    if (t === 2) {
      const k = r.int(1, 4), c = r.int(1, 9), T = r.int(1, 4), s = k * T * T * T / 3 * 3 / 3 + c * T, S = k * T ** 3 + c * T;
      return { q: `A particle starts at $O$ with velocity $v = ${3 * k}t^2 + ${c}$ m s$^{-1}$. Find its displacement from $O$ when $t = ${T}$.`, how: one, nums: [S], a: `${S} \\text{ m}`,
        sol: [`s = \\int (${3 * k}t^2 + ${c})\\,dt = ${k === 1 ? '' : k}t^3 + ${c}t + c`, `s = 0 \\text{ when } t = 0, \\text{ so } c = 0`, `t = ${T}: \\ s = ${S}`] };
    }
    const u = r.int(-5, 8), a1 = r.int(1, 4), b1 = r.int(-3, 5), T = r.int(1, 5), v = u + a1 * T * T + b1 * T;
    return { q: `A particle has acceleration $a = ${2 * a1}t ${sg(b1)}$ m s$^{-2}$ and initial velocity $${u}$ m s$^{-1}$. Find its velocity when $t = ${T}$.`, how: one, nums: [v], a: `${v} \\text{ m s}^{-1}`,
      sol: [`v = \\int (${2 * a1}t ${sg(b1)})\\,dt = ${a1 === 1 ? '' : a1}t^2 ${tm(b1, 't')} + c`, `v = ${u} \\text{ when } t = 0, \\text{ so } c = ${u}`, `t = ${T}: \\ v = ${v}`] };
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
  /* ma-param helpers: "2 + 5\cos t", "(x - 2)", " + 3" and a coefficient that drops a 1 */
  const mpLin_ = (c, k, fn) => (c === 0 ? '' : `${c} + `) + `${k === 1 ? '' : k}${fn}`;
  const mpSh_ = (s, v) => (v === 0 ? s : `(${s} ${v > 0 ? '-' : '+'} ${Math.abs(v)})`);
  const mpK_ = (v) => (v === 0 ? '' : v < 0 ? ` - ${-v}` : ` + ${v}`);
  const mpC_ = (p, q) => { const s = F(p, q); return s === '1' ? '' : s; };
  const mpT_ = (v, s) => (v === 0 ? '' : `${v < 0 ? ' - ' : ' + '}${Math.abs(v) === 1 ? '' : Math.abs(v)}${s}`);
  G['ma-param'] = (r) => {
    const kind = r.int(0, 6);
    if (kind === 1) { /* a circle: centre and radius */
      const a = r.int(-6, 6), b = r.int(-6, 6), rr = r.int(2, 9);
      return { q: `A curve has parametric equations $x = ${mpLin_(a, rr, '\\cos t')}$, $y = ${mpLin_(b, rr, '\\sin t')}$, $0 \\le t < 2\\pi$. Show that the curve is a circle, and find its centre and radius. Type the centre's coordinates, then the radius.`, how: 'Type a, b, r separated by commas.', ordered: true, nums: [a, b, rr], a: `(${a}, ${b}),\\ r = ${rr}`,
        sol: [`\\cos t = \\dfrac{x${mpK_(-a)}}{${rr}},\\quad \\sin t = \\dfrac{y${mpK_(-b)}}{${rr}}`, `\\cos^2 t + \\sin^2 t = 1 \\Rightarrow ${mpSh_('x', a)}^2 + ${mpSh_('y', b)}^2 = ${rr * rr}`, `\\text{centre } (${a}, ${b}),\\ \\text{radius } ${rr}`] };
    }
    if (kind === 2) { /* a trigonometric parameter: use an identity */
      const a = r.int(2, 5), b = r.int(1, 6), v = r.int(0, 3);
      const [xt, yt, how2, expr, ans] = [
        [`${a}\\sin t`, `${b}\\cos 2t`, `\\cos 2t = 1 - 2\\sin^2 t = 1 - \\dfrac{2x^2}{${a * a}}`, `${b}-${2 * b}*x^2/${a * a}`, `${b} - ${mpC_(2 * b, a * a)}x^2`],
        [`${a}\\cos t`, `${b}\\cos 2t`, `\\cos 2t = 2\\cos^2 t - 1 = \\dfrac{2x^2}{${a * a}} - 1`, `${2 * b}*x^2/${a * a}-${b}`, `${mpC_(2 * b, a * a)}x^2 - ${b}`],
        [`${a}\\tan t`, `${b}\\sec^2 t`, `\\sec^2 t = 1 + \\tan^2 t = 1 + \\dfrac{x^2}{${a * a}}`, `${b}+${b}*x^2/${a * a}`, `${b} + ${mpC_(b, a * a)}x^2`],
        [`${a}\\cos t`, `${b}\\sin^2 t`, `\\sin^2 t = 1 - \\cos^2 t = 1 - \\dfrac{x^2}{${a * a}}`, `${b}-${b}*x^2/${a * a}`, `${b} - ${mpC_(b, a * a)}x^2`]][v];
      return { q: `A curve has parametric equations $x = ${xt}$, $y = ${yt}$. Find a Cartesian equation of the curve in the form $y = f(x)$.`, how: ex(), expr, a: `y = ${ans}`,
        sol: [`${v === 2 ? '\\tan' : v === 0 ? '\\sin' : '\\cos'} t = \\dfrac{x}{${a}}`, how2, `y = ${b === 1 ? '' : b}\\left(${how2.split('=').pop().trim()}\\right) = ${ans}`] };
    }
    if (kind === 3) { /* a reciprocal curve */
      const a = r.int(1, 4), p = r.int(-4, 4), b = r.int(1, 6);
      return { q: `A curve has parametric equations $x = ${a === 1 ? '' : a}t${mpK_(p)}$, $y = \\dfrac{${b}}{t}$, $t \\ne 0$. Find a Cartesian equation of the curve in the form $y = f(x)$.`, how: ex(), expr: `${a * b}/(x-(${p}))`, a: `y = \\dfrac{${a * b}}{x${mpK_(-p)}}`,
        sol: [`t = \\dfrac{x${mpK_(-p)}}{${a}}`, `y = ${b} \\div \\dfrac{x${mpK_(-p)}}{${a}}`, `y = \\dfrac{${a * b}}{x${mpK_(-p)}}`] };
    }
    if (kind === 4) { /* meeting a line */
      const t1 = r.int(-4, 4), t2 = t1 + 2 * r.nz(-3, 3); if (t2 < -5 || t2 > 5) return G['ma-param'](r);
      const s = (t1 + t2) / 2, pr = t1 * t2, yTerm = s === 0 ? '' : `${s > 0 ? ' - ' : ' + '}${Math.abs(s) === 1 ? '' : Math.abs(s)}y`;
      const [u, w] = t1 < t2 ? [t1, t2] : [t2, t1];
      return { q: `The curve $C$ has parametric equations $x = t^2$, $y = 2t$. Find the coordinates of the points where $C$ meets the line $x${yTerm}${mpK_(pr)} = 0$.`, how: 'Type both points, e.g. (4, 4), (1, -2).', nums: [u * u, 2 * u, w * w, 2 * w], a: `(${u * u}, ${2 * u}),\\ (${w * w}, ${2 * w})`,
        sol: [`t^2${s === 0 ? '' : `${s > 0 ? ' - ' : ' + '}${Math.abs(s) === 1 ? '' : Math.abs(s)}(2t)`}${mpK_(pr)} = 0`, `${P([1, -2 * s, pr], 't')} = 0 \\Rightarrow ${mpSh_('t', u)}${mpSh_('t', w)} = 0`, `t = ${u} \\text{ or } t = ${w}`, `(${u * u}, ${2 * u}) \\text{ and } (${w * w}, ${2 * w})`] };
    }
    if (kind === 5) { /* modelling: constant velocity */
      if (r() < 0.5) {
        const T = r.int(2, 8), qv = r.int(1, 5), y0 = qv * T, p = r.nz(-4, 6), x0 = r.int(-10, 10), X = x0 + p * T;
        return { q: `A particle moves in a plane so that its position at time $t$ seconds is given by $x = ${x0 === 0 ? mpT_(p, 't').replace(' + ', '').replace(' - ', '-') : x0 + mpT_(p, 't')}$, $y = ${y0} - ${qv === 1 ? '' : qv}t$ (in metres). Find the time when the particle crosses the $x$-axis, and the value of $x$ there.`, how: 'Type t, then x, separated by a comma.', ordered: true, nums: [T, X], a: `t = ${T},\\ x = ${X}`,
          sol: [`\\text{On the } x\\text{-axis, } y = 0`, `${y0} - ${qv === 1 ? '' : qv}t = 0 \\Rightarrow t = ${T}`, `x = ${x0} + ${sq(p)} \\times ${T} = ${X}`] };
      }
      const T = r.int(2, 6), p = r.nz(-4, 5), qv = r.nz(-4, 5), x0 = r.int(-8, 8), y0 = r.int(-8, 8), t2 = r.int(1, 12); if (t2 === T) return G['ma-param'](r);
      return { q: `A boat moves with constant velocity. At time $t = 0$ hours it is at $(${x0}, ${y0})$ and at $t = ${T}$ it is at $(${x0 + p * T}, ${y0 + qv * T})$, where distances are in km. Find its position at $t = ${t2}$.`, how: 'Type x, y separated by a comma.', ordered: true, nums: [x0 + p * t2, y0 + qv * t2], a: `(${x0 + p * t2}, ${y0 + qv * t2})`,
        sol: [`\\text{Each hour: } \\dfrac{${p * T}}{${T}} = ${p} \\text{ in } x,\\ \\dfrac{${qv * T}}{${T}} = ${qv} \\text{ in } y`, `x = ${x0}${mpT_(p, 't')},\\quad y = ${y0}${mpT_(qv, 't')}`, `t = ${t2}: (${x0 + p * t2}, ${y0 + qv * t2})`] };
    }
    if (kind === 6) { /* the domain of the Cartesian form */
      if (r() < 0.5) {
        const p = r.int(-5, 5), m = r.int(1, 4), n = r.int(1, 4), c = r.int(-3, 3), hi = p + Math.max(m, n) ** 2;
        return { q: `A curve has parametric equations $x = t^2${mpK_(p)}$, $y = 3t${mpK_(c)}$, $-${m} \\le t \\le ${n}$. Find the domain of the Cartesian equation of the curve: type the least and the greatest value of $x$.`, how: 'Type the least value, then the greatest, separated by a comma.', ordered: true, nums: [p, hi], a: `${p} \\le x \\le ${hi}`,
          sol: [`t^2 \\text{ is least at } t = 0 \\text{, so the least } x \\text{ is } ${p}`, `t^2 \\text{ is greatest at } t = ${m >= n ? -m : n}: \\ x = ${Math.max(m, n) ** 2}${mpK_(p)} = ${hi}`, `${p} \\le x \\le ${hi}`] };
      }
      const p = r.int(-5, 5), k = r.int(2, 6), sin = r() < 0.5;
      return { q: `A curve has parametric equations $x = ${p === 0 ? '' : `${p} + `}${k}\\${sin ? 'sin' : 'cos'} t$, $y = ${sin ? '\\cos' : '\\sin'} t$, $0 \\le t \\le ${sin ? '\\pi' : '\\tfrac{\\pi}{2}'}$. Find the domain of the Cartesian equation of the curve: type the least and the greatest value of $x$.`, how: 'Type the least value, then the greatest, separated by a comma.', ordered: true, nums: [p, p + k], a: `${p} \\le x \\le ${p + k}`,
        sol: [`\\text{For } 0 \\le t \\le ${sin ? '\\pi' : '\\tfrac{\\pi}{2}'}: \\ 0 \\le \\${sin ? 'sin' : 'cos'} t \\le 1`, `${p} \\le x \\le ${p} + ${k} = ${p + k}`] };
    }
    const a = r.int(2, 6), b = r.int(1, 7);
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
  /* ma-trig1: angles in all four quadrants, exact values, the two identities and trigonometric equations */
  /* every u in [lo, hi) degrees with sin u, cos u or tan u equal to v */
  const maT1Roots = (fn, v, lo, hi) => {
    if (fn !== 'tan' && Math.abs(v) > 1 + 1e-12) return [];
    const w = fn === 'tan' ? v : Math.max(-1, Math.min(1, v)), a = (fn === 'sin' ? Math.asin(w) : fn === 'cos' ? Math.acos(w) : Math.atan(w)) / deg;
    const base = fn === 'sin' ? [a, 180 - a] : fn === 'cos' ? [a, -a] : [a], per = fn === 'tan' ? 180 : 360, out = [];
    base.forEach((b) => { for (let u = b - per * (Math.ceil((b - lo) / per) + 1); u < hi + per; u += per) if (u > lo - 1e-7 && u < hi - 1e-7) out.push(+rd(u, 6) || 0); });
    return [...new Set(out)].sort((p, q) => p - q); };
  const maT1Deg = (xs) => (xs.length ? xs.map((x) => (Math.abs(x - Math.round(x)) < 1e-6 ? String(Math.round(x)) : rd(x, 1).toFixed(1)) + '^\\circ').join(',\\ ') : '\\text{no solutions}');
  const maT1Exact = (fn, v) => { const t = [[0.5, '\\tfrac12'], [Math.SQRT1_2, '\\tfrac{\\sqrt2}{2}'], [Math.sqrt(3) / 2, '\\tfrac{\\sqrt3}{2}'], [1, '1'], [0, '0'], [Math.sqrt(3), '\\sqrt3'], [1 / Math.sqrt(3), '\\tfrac{1}{\\sqrt3}']].find((e) => Math.abs(Math.abs(v) - e[0]) < 1e-9);
    return t ? (v < 0 && t[0] ? '-' : '') + t[1] : String(rd(v, 4)); };
  const maT1Terms = (ts) => { let s = ''; ts.forEach(([c, sym]) => { if (!c) return; const a = Math.abs(c); s += (s ? (c < 0 ? ' - ' : ' + ') : c < 0 ? '-' : '') + (a === 1 && sym ? '' : a) + sym; }); return s || '0'; };
  /* the factor (b f - a) for the root a/b of a quadratic in f */
  const maT1Fac = ([a, b], f) => (a === 0 ? f : `(${b === 1 ? '' : b}${f} ${a < 0 ? '+' : '-'} ${Math.abs(a)})`);
  const maT1How = 'Type every solution in degrees, separated by commas.';
  G['ma-trig1'] = (r) => {
    const m = r.int(0, 7);
    if (m === 1) {
      const k = r.pick([1, 1, 2, 3]), kx = k === 1 ? 'x' : k + 'x';
      if (k === 1 && r() < 0.5) { const v = r.pick([-4, -3, -2.5, -1.5, -0.8, -0.4, 0.3, 0.6, 1.2, 1.5, 2, 2.5, 3, 4, 5]), xs = maT1Roots('tan', v, 0, 360), p = Math.atan(v) / deg;
        return { q: `Solve $\\tan x = ${v}$ for $0^\\circ \\le x < 360^\\circ$, giving your answers to 1 decimal place.`, how: maT1How + ' Give them to 1 decimal place.', nums: xs, dp: 1, a: maT1Deg(xs),
          sol: [`\\text{Principal value: } \\tan^{-1}(${v}) = ${rd(p, 2).toFixed(2)}^\\circ`, `\\tan \\text{ repeats every } 180^\\circ\\text{: add or subtract } 180^\\circ \\text{ to stay in the interval}`, `x = ${maT1Deg(xs)}`] }; }
      const [v, tex] = r.pick([[1, '1'], [Math.sqrt(3), '\\sqrt3'], [1 / Math.sqrt(3), '\\tfrac{1}{\\sqrt3}'], [-1, '-1'], [-Math.sqrt(3), '-\\sqrt3'], [-1 / Math.sqrt(3), '-\\tfrac{1}{\\sqrt3}']]);
      const us = maT1Roots('tan', v, 0, 360 * k), xs = us.map((u) => rd(u / k, 6)), p = rd(Math.atan(v) / deg, 6);
      return { q: `Solve $\\tan ${kx} = ${tex}$ for $0^\\circ \\le x < 360^\\circ$.`, how: maT1How, nums: xs, tol: 0.01, a: maT1Deg(xs),
        sol: [`\\text{Principal value: } ${kx} = ${p}^\\circ`].concat(k > 1 ? [`0^\\circ \\le ${kx} < ${360 * k}^\\circ\\text{, and } \\tan \\text{ repeats every } 180^\\circ`, `${kx} = ${maT1Deg(us)}`, `x = ${maT1Deg(xs)}`] : [`\\text{Add } 180^\\circ\\text{: } x = ${maT1Deg(xs)}`]) };
    }
    if (m === 2) {
      const fn = r.pick(['sin', 'cos']), s = r() < 0.5 ? 1 : -1, al = r.pick([10, 15, 20, 25, 30, 40, 45, 50, 60, 70, 80]);
      const [v, tex] = r.pick([[0.5, '\\tfrac12'], [-0.5, '-\\tfrac12'], [Math.SQRT1_2, '\\tfrac{\\sqrt2}{2}'], [Math.sqrt(3) / 2, '\\tfrac{\\sqrt3}{2}'], [-Math.sqrt(3) / 2, '-\\tfrac{\\sqrt3}{2}'], [-Math.SQRT1_2, '-\\tfrac{\\sqrt2}{2}']]);
      const lo = s * al, us = maT1Roots(fn, v, lo, 360 + lo), xs = us.map((u) => rd(u - lo, 6)), arg = `x ${s < 0 ? '-' : '+'} ${al}^\\circ`, p = rd((fn === 'sin' ? Math.asin(v) : Math.acos(v)) / deg, 6);
      return { q: `Solve $\\${fn}(${arg}) = ${tex}$ for $0^\\circ \\le x < 360^\\circ$.`, how: maT1How, nums: xs, tol: 0.01, a: maT1Deg(xs),
        sol: [`\\text{Shift the interval: } ${lo}^\\circ \\le ${arg} < ${360 + lo}^\\circ`, `\\text{Principal value } ${p}^\\circ\\text{; the other from } ${fn === 'sin' ? '180^\\circ - ' + p + '^\\circ' : '360^\\circ - ' + p + '^\\circ'}`, `${arg} = ${maT1Deg(us)}`, `x = ${maT1Deg(xs)}`] };
    }
    if (m === 3 || m === 4) {
      const fn = m === 4 ? 'cos' : r.pick(['sin', 'cos']), f = `\\${fn}\\theta`, f2 = `\\${fn}^2\\theta`, roots = [[1, 2], [-1, 2], [1, 1], [-1, 1], [0, 1], [2, 1], [-2, 1], [3, 1], [-3, 2], [3, 2]];
      const r1 = r.pick(roots.slice(0, 5)); let r2 = r.pick(roots);
      while (r2[0] * r1[1] === r1[0] * r2[1] || (m === 4 && r1[0] * r2[1] + r2[0] * r1[1] === 0)) r2 = r.pick(roots);
      const A = r1[1] * r2[1], B = -(r1[1] * r2[0] + r2[1] * r1[0]), C = r1[0] * r2[0];
      const vals = [r1, r2].map(([a, b]) => a / b), xs = [...new Set(vals.flatMap((v) => maT1Roots(fn, v, 0, 360)))].sort((p, q) => p - q);
      const each = [r1, r2].map(([a, b]) => `${f} = ${F(a, b)}` + (Math.abs(a / b) > 1 ? `\\text{: no solutions, since } -1 \\le ${f} \\le 1` : `\\text{: } \\theta = ${maT1Deg(maT1Roots(fn, a / b, 0, 360))}`));
      const facs = [r1, r2].sort((p, q) => (p[0] === 0 ? -1 : q[0] === 0 ? 1 : 0)).map((x) => maT1Fac(x, f)).join('');
      const quad = maT1Terms([[A, f2], [B, f], [C, '']]);
      if (m === 3) return { q: `Solve $${quad} = 0$ for $0^\\circ \\le \\theta < 360^\\circ$.`, how: maT1How, nums: xs, tol: 0.01, a: maT1Deg(xs),
        sol: [`\\text{A quadratic in } ${f}\\text{: } ${facs} = 0`].concat(each, [`\\theta = ${maT1Deg(xs)}`]) };
      /* A cos^2 + B cos + C = 0 written with sin^2: A sin^2 - B cos - (A + C) = 0 */
      return { q: `Solve $${maT1Terms([[A, '\\sin^2\\theta'], [-B, '\\cos\\theta'], [-(A + C), '']])} = 0$ for $0^\\circ \\le \\theta < 360^\\circ$.`, how: maT1How, nums: xs, tol: 0.01, a: maT1Deg(xs),
        sol: [`\\text{Use } \\sin^2\\theta = 1 - \\cos^2\\theta\\text{: } ${A === 1 ? '' : A}(1 - \\cos^2\\theta)${maT1Terms([[1, 'Z'], [-B, '\\cos\\theta'], [-(A + C), '']]).slice(1)} = 0`, `${quad} = 0 \\quad\\Rightarrow\\quad ${facs} = 0`].concat(each, [`\\theta = ${maT1Deg(xs)}`]) };
    }
    if (m === 5) {
      let a = r.int(1, 7), b = r.nz(-9, 9); if (Math.abs(a) === Math.abs(b)) b = b < 0 ? b - 1 : b + 1;
      const xs = maT1Roots('tan', b / a, 0, 360);
      return { q: `Solve $${a === 1 ? '' : a}\\sin\\theta = ${b}\\cos\\theta$ for $0^\\circ \\le \\theta < 360^\\circ$, giving your answers to 1 decimal place.`, how: maT1How + ' Give them to 1 decimal place.', nums: xs, dp: 1, a: maT1Deg(xs),
        sol: [`\\cos\\theta = 0 \\text{ would make } \\sin\\theta = \\pm 1\\text{, which does not fit, so divide by } \\cos\\theta`, `\\tan\\theta = ${F(b, a)}`, `\\text{Principal value } ${rd(Math.atan(b / a) / deg, 2).toFixed(2)}^\\circ\\text{; add } 180^\\circ \\text{ as needed}`, `\\theta = ${maT1Deg(xs)}`] };
    }
    if (m === 6) {
      const [p, q, h] = r.pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [4, 3, 5], [12, 5, 13], [20, 21, 29]]), Q = r.int(1, 4), giv = r.pick(['sin', 'cos']), want = r.pick([giv === 'sin' ? 'cos' : 'sin', 'tan']);
      const sS = Q <= 2 ? 1 : -1, sC = Q === 1 || Q === 4 ? 1 : -1, sin = [sS * p, h], cos = [sC * q, h], g = giv === 'sin' ? sin : cos;
      const rng = ['0^\\circ < \\theta < 90^\\circ', '90^\\circ < \\theta < 180^\\circ', '180^\\circ < \\theta < 270^\\circ', '270^\\circ < \\theta < 360^\\circ'][Q - 1];
      const o = giv === 'sin' ? cos : sin, other = giv === 'sin' ? 'cos' : 'sin', ans = want === 'tan' ? [sin[0], cos[0]] : o;
      return { q: `Given that $\\${giv}\\theta = ${F(g[0], h)}$ and $${rng}$, find the exact value of $\\${want}\\theta$.`, how: one, nums: [ans[0] / ans[1]], a: F(ans[0], ans[1]),
        sol: [`\\${other}^2\\theta = 1 - \\${giv}^2\\theta = 1 - \\tfrac{${g[0] * g[0]}}{${h * h}} = \\tfrac{${o[0] * o[0]}}{${h * h}}`, `\\text{For } ${rng}\\text{, } \\${other}\\theta ${o[0] > 0 ? '> 0' : '< 0'}\\text{, so } \\${other}\\theta = ${F(o[0], h)}`].concat(want === 'tan' ? [`\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta} = \\dfrac{${F(sin[0], h)}}{${F(cos[0], h)}} = ${F(sin[0], cos[0])}`] : []) };
    }
    if (m === 7) {
      const fn = r.pick(['sin', 'cos', 'tan']), ref = r.pick([30, 45, 60]), Q = r.int(2, 4), ang = r() < 0.15 ? -ref * r.pick([1, 5, 7]) / (1) : [0, ref, 180 - ref, 180 + ref, 360 - ref][Q];
      const v = fn === 'sin' ? Math.sin(ang * deg) : fn === 'cos' ? Math.cos(ang * deg) : Math.tan(ang * deg), pos = v > 0;
      const a0 = ((ang % 360) + 360) % 360, quad = a0 < 90 ? 1 : a0 < 180 ? 2 : a0 < 270 ? 3 : 4;
      return { q: `Find the exact value of $\\${fn}(${ang}^\\circ)$.`, how: one, nums: [v], a: maT1Exact(fn, v),
        sol: (ang < 0 ? [`${ang}^\\circ \\text{ is the same angle as } ${a0}^\\circ`] : []).concat([`${a0}^\\circ \\text{ is in quadrant ${quad}, where } \\${fn} \\text{ is ${pos ? 'positive' : 'negative'}}`, `\\text{Its angle to the } x\\text{-axis is } ${ref}^\\circ`, `\\${fn}(${ang}^\\circ) = ${pos ? '' : '-'}\\${fn} ${ref}^\\circ = ${maT1Exact(fn, v)}`]) };
    }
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
  /* ma-int2 helpers: a coefficient that drops a 1, and the trapezium rule's curves */
  const miC_ = (p, q) => { const s = F(p, q); return s === '1' ? '' : s === '-1' ? '-' : s; };
  const miCurves_ = [
    ['\\sqrt{1 + x^2}', (x) => Math.sqrt(1 + x * x)], ['\\dfrac{1}{1 + x^2}', (x) => 1 / (1 + x * x)], ['\\ln(1 + x)', (x) => Math.log(1 + x)],
    ['e^{-x^2}', (x) => Math.exp(-x * x)], ['\\sqrt{x^3 + 1}', (x) => Math.sqrt(x ** 3 + 1)], ['xe^{-x}', (x) => x * Math.exp(-x)], ['\\dfrac{x}{x + 1}', (x) => x / (x + 1)]];
  G['ma-int2'] = (r) => {
    const kind = r.int(0, 11);
    if (kind === 1) { /* the reverse chain rule */
      const a = r.int(2, 5), b = r.nz(-6, 6), n = r.int(3, 7), d = a * (n + 1);
      return { q: `Find $\\displaystyle\\int (${P([a, b])})^{${n}}\\,dx$. (Leave out $+c$.)`, how: ex(), expr: `(${a}x+(${b}))^${n + 1}/${d}`, diffConst: true, a: `\\dfrac{(${P([a, b])})^{${n + 1}}}{${d}} + c`,
        sol: [`\\displaystyle\\int (ax + b)^n\\,dx = \\dfrac{(ax + b)^{n+1}}{a(n + 1)} + c`, `= \\dfrac{(${P([a, b])})^{${n + 1}}}{${a} \\times ${n + 1}} + c`, `= \\dfrac{(${P([a, b])})^{${n + 1}}}{${d}} + c`] };
    }
    if (kind === 2) { /* f'(x)/f(x) */
      const k = r.int(1, 8), c = r.int(1, 9);
      if (r() < 0.5) return { q: `Find $\\displaystyle\\int \\dfrac{${k === 1 ? '' : k}x}{x^2 + ${c}}\\,dx$. (Leave out $+c$.)`, how: ex(), expr: `${k}/2*ln(x^2+${c})`, diffConst: true, a: `${miC_(k, 2)}\\ln(x^2 + ${c}) + c`,
        sol: [`\\dfrac{d}{dx}(x^2 + ${c}) = 2x`, `\\dfrac{${k === 1 ? '' : k}x}{x^2 + ${c}} = ${F(k, 2)} \\times \\dfrac{2x}{x^2 + ${c}}`, `\\displaystyle\\int \\dfrac{f'(x)}{f(x)}\\,dx = \\ln|f(x)| + c \\Rightarrow ${miC_(k, 2)}\\ln(x^2 + ${c}) + c`] };
      return { q: `Find $\\displaystyle\\int \\dfrac{${k === 1 ? '' : k}e^x}{e^x + ${c}}\\,dx$. (Leave out $+c$.)`, how: ex(), expr: `${k}*ln(e^x+${c})`, diffConst: true, a: `${k === 1 ? '' : k}\\ln(e^x + ${c}) + c`,
        sol: [`\\dfrac{d}{dx}(e^x + ${c}) = e^x`, `\\text{The top is } ${k === 1 ? '' : `${k} \\times `}\\text{the derivative of the bottom}`, `${k === 1 ? '' : k}\\ln(e^x + ${c}) + c`] };
    }
    if (kind === 3) { /* standard trigonometric integrals */
      const A = r.int(1, 6), k = r.int(2, 5);
      if (r() < 0.3) return { q: `Find $\\displaystyle\\int ${A === 1 ? '' : A}\\sec^2 ${k}x\\,dx$. (Leave out $+c$.)`, how: ex(), expr: `${A}/${k}*tan(${k}x)`, diffConst: true, a: `${miC_(A, k)}\\tan ${k}x + c`,
        sol: [`\\displaystyle\\int \\sec^2 kx\\,dx = \\dfrac{1}{k}\\tan kx + c`, `${A} \\times \\dfrac{1}{${k}}\\tan ${k}x = ${miC_(A, k)}\\tan ${k}x + c`] };
      const B = r.int(1, 6), m = r.int(2, 5);
      return { q: `Find $\\displaystyle\\int (${A === 1 ? '' : A}\\cos ${k}x + ${B === 1 ? '' : B}\\sin ${m}x)\\,dx$. (Leave out $+c$.)`, how: ex(), expr: `${A}/${k}*sin(${k}x)-${B}/${m}*cos(${m}x)`, diffConst: true, a: `${miC_(A, k)}\\sin ${k}x - ${miC_(B, m)}\\cos ${m}x + c`,
        sol: [`\\displaystyle\\int \\cos kx\\,dx = \\dfrac{1}{k}\\sin kx,\\quad \\int \\sin kx\\,dx = -\\dfrac{1}{k}\\cos kx`, `${A} \\times \\dfrac{1}{${k}}\\sin ${k}x - ${B} \\times \\dfrac{1}{${m}}\\cos ${m}x`, `= ${miC_(A, k)}\\sin ${k}x - ${miC_(B, m)}\\cos ${m}x + c`] };
    }
    if (kind === 4) { /* use an identity first */
      const A = r.pick([1, 2, 4, 6]), k = r.int(1, 3), v = r.int(0, 2), kx = k === 1 ? 'x' : `${k}x`;
      if (v === 2) return { q: `Find $\\displaystyle\\int ${A === 1 ? '' : A}\\tan^2 ${kx}\\,dx$. (Leave out $+c$.)`, how: ex(), expr: `${A}/${k}*tan(${k}x)-${A}x`, diffConst: true, a: `${miC_(A, k)}\\tan ${kx} - ${A === 1 ? '' : A}x + c`,
        sol: [`\\tan^2 ${kx} = \\sec^2 ${kx} - 1`, `\\displaystyle\\int ${A === 1 ? '' : A}(\\sec^2 ${kx} - 1)\\,dx`, `= ${miC_(A, k)}\\tan ${kx} - ${A === 1 ? '' : A}x + c`] };
      const s = v === 0, fn = s ? 'sin' : 'cos';
      return { q: `Find $\\displaystyle\\int ${A === 1 ? '' : A}\\${fn}^2 ${kx}\\,dx$. (Leave out $+c$.)`, how: ex(), expr: `${A}x/2${s ? '-' : '+'}${A}/${4 * k}*sin(${2 * k}x)`, diffConst: true, a: `${miC_(A, 2)}x ${s ? '-' : '+'} ${miC_(A, 4 * k)}\\sin ${2 * k}x + c`,
        sol: [`\\${fn}^2 ${kx} = \\tfrac12(1 ${s ? '-' : '+'} \\cos ${2 * k}x)`, `\\displaystyle\\int ${F(A, 2)}(1 ${s ? '-' : '+'} \\cos ${2 * k}x)\\,dx = ${F(A, 2)}\\left(x ${s ? '-' : '+'} \\tfrac{1}{${2 * k}}\\sin ${2 * k}x\\right)`, `= ${miC_(A, 2)}x ${s ? '-' : '+'} ${miC_(A, 4 * k)}\\sin ${2 * k}x + c`] };
    }
    if (kind === 5) { /* substitution, with the limits changed */
      const m = r.int(1, 2), c = r.int(1, 3), n = r.int(2, 3), U = m * m + c, num = U ** (n + 1) - c ** (n + 1), den = 2 * (n + 1);
      return { q: `Use the substitution $u = x^2 + ${c}$ to find the exact value of $\\displaystyle\\int_0^{${m}} x(x^2 + ${c})^{${n}}\\,dx$.`, how: one, nums: [num / den], a: F(num, den),
        sol: [`\\dfrac{du}{dx} = 2x \\Rightarrow x\\,dx = \\tfrac12\\,du`, `x = 0 \\Rightarrow u = ${c},\\quad x = ${m} \\Rightarrow u = ${U}`, `\\displaystyle\\int_{${c}}^{${U}} \\tfrac12u^{${n}}\\,du = \\left[\\dfrac{u^{${n + 1}}}{${den}}\\right]_{${c}}^{${U}}`, `= \\dfrac{${U ** (n + 1)} - ${c ** (n + 1)}}{${den}} = ${F(num, den)}`] };
    }
    if (kind === 6) { /* by parts with ln x */
      const n = r.int(0, 2), b = r.int(2, 5), N = n + 1, v = (b ** N * Math.log(b)) / N - (b ** N - 1) / (N * N);
      const xn = n === 0 ? '' : n === 1 ? 'x' : 'x^2', vv = n === 0 ? 'x' : `\\dfrac{x^{${N}}}{${N}}`;
      return { q: `Use integration by parts to find $\\displaystyle\\int_1^{${b}} ${xn}\\ln x\\,dx$, giving your answer to 3 significant figures.`, how: sf3, sf: 3, nums: [v], tol: 0.005, a: EL.sig(v, 3) + '',
        sol: [`u = \\ln x,\\ \\dfrac{dv}{dx} = ${xn || '1'} \\Rightarrow \\dfrac{du}{dx} = \\dfrac1x,\\ v = ${vv}`, `\\displaystyle\\int ${xn}\\ln x\\,dx = ${vv}\\ln x - \\int ${n === 0 ? '1' : (n === 1 ? '\\dfrac{x}{2}' : `\\dfrac{x^{${n}}}{${N}}`)}\\,dx = ${vv}\\ln x - ${n === 0 ? 'x' : `\\dfrac{x^{${N}}}{${N * N}}`}`, `\\left[${vv}\\ln x - ${n === 0 ? 'x' : `\\dfrac{x^{${N}}}{${N * N}}`}\\right]_1^{${b}} = ${F(b ** N, N)}\\ln ${b} - ${F(b ** N - 1, N * N)}`, `= ${EL.sig(v, 4)}`] };
    }
    if (kind === 7) { /* partial fractions, then logarithms */
      const p = r.int(0, 4), q = r.int(1, 5), A = r.int(1, 5), B = r.int(1, 5); if (p === q) return G['ma-int2'](r);
      const lo = r.int(1, 2), hi = lo + r.int(1, 3), v = A * Math.log((hi + p) / (lo + p)) + B * Math.log((hi + q) / (lo + q));
      const bp = p === 0 ? 'x' : `(x + ${p})`, bq = `(x + ${q})`;
      return { q: `Use partial fractions to find $\\displaystyle\\int_{${lo}}^{${hi}} \\dfrac{${P([A + B, A * q + B * p])}}{${bp}${bq}}\\,dx$, giving your answer to 3 significant figures.`, how: sf3, sf: 3, nums: [v], tol: 0.005, a: EL.sig(v, 3) + '',
        sol: [`\\dfrac{${P([A + B, A * q + B * p])}}{${bp}${bq}} = \\dfrac{${A}}{${p === 0 ? 'x' : `x + ${p}`}} + \\dfrac{${B}}{x + ${q}}`, `\\left[${A === 1 ? '' : A}\\ln ${p === 0 ? 'x' : `(x + ${p})`} + ${B === 1 ? '' : B}\\ln(x + ${q})\\right]_{${lo}}^{${hi}}`, `= ${A === 1 ? '' : A}\\ln\\dfrac{${hi + p}}{${lo + p}} + ${B === 1 ? '' : B}\\ln\\dfrac{${hi + q}}{${lo + q}} = ${EL.sig(v, 4)}`] };
    }
    if (kind === 8) { /* the trapezium rule */
      const [tex, f] = r.pick(miCurves_), a = r.int(0, 1), [h, n] = r.pick([[0.5, 4], [0.25, 4], [0.5, 3], [0.5, 2], [1, 3], [0.25, 2]]), b = a + h * n;
      const ys = Array.from({ length: n + 1 }, (_, i) => f(a + i * h)), v = (h / 2) * (ys[0] + ys[n] + 2 * ys.slice(1, n).reduce((s, y) => s + y, 0));
      return { q: `Use the trapezium rule with $${n}$ strips to estimate $\\displaystyle\\int_{${a}}^{${b}} ${tex}\\,dx$, giving your answer to 3 significant figures.`, how: sf3, sf: 3, nums: [v], tol: 0.005, a: EL.sig(v, 3) + '',
        sol: [`h = \\dfrac{${b} - ${a}}{${n}} = ${h}`, `y = ${ys.map((y) => rd(y, 4)).join(',\\ ')}`, `\\tfrac{${h}}{2}\\left[${rd(ys[0], 4)} + ${rd(ys[n], 4)} + 2(${ys.slice(1, n).map((y) => rd(y, 4)).join(' + ')})\\right]`, `= ${EL.sig(v, 4)}`] };
    }
    if (kind === 9) { /* separable differential equations */
      const v2 = r.int(0, 3);
      if (v2 === 0) { const k = r.pick([0.1, 0.2, 0.3, 0.5, -0.1, -0.2, -0.4]), y0 = r.int(2, 50), X = r.int(1, 6), Y = y0 * Math.exp(k * X);
        return { q: `Solve $\\dfrac{dy}{dx} = ${k}y$, given that $y = ${y0}$ when $x = 0$, and find $y$ when $x = ${X}$, to 3 significant figures.`, how: sf3, sf: 3, nums: [Y], tol: 0.005, a: EL.sig(Y, 3) + '',
          sol: [`\\displaystyle\\int \\dfrac1y\\,dy = \\int ${k}\\,dx \\Rightarrow \\ln y = ${k}x + c`, `y = Ae^{${k}x},\\ x = 0: A = ${y0}`, `y = ${y0}e^{${rd(k * X, 2)}} = ${EL.sig(Y, 4)}`] }; }
      if (v2 === 1) { const k = r.pick([0.1, 0.2, 0.4, 0.5, 1, -0.5, -1]), y0 = r.int(2, 20), X = r.pick([0.5, 1, 1.5, 2]), Y = y0 * Math.exp((k * X * X) / 2);
        return { q: `Solve $\\dfrac{dy}{dx} = ${k === 1 ? '' : k === -1 ? '-' : k}xy$, given that $y = ${y0}$ when $x = 0$, and find $y$ when $x = ${X}$, to 3 significant figures.`, how: sf3, sf: 3, nums: [Y], tol: 0.005, a: EL.sig(Y, 3) + '',
          sol: [`\\displaystyle\\int \\dfrac1y\\,dy = \\int ${k === 1 ? '' : k === -1 ? '-' : k}x\\,dx \\Rightarrow \\ln y = ${rd(k / 2, 2)}x^2 + c`, `y = Ae^{${rd(k / 2, 2)}x^2},\\ A = ${y0}`, `y = ${y0}e^{${rd((k * X * X) / 2, 4)}} = ${EL.sig(Y, 4)}`] }; }
      if (v2 === 2) { const [y0, X, Y] = r.pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [6, 8, 10], [8, 6, 10], [8, 15, 17], [7, 24, 25]]);
        return { q: `Solve $\\dfrac{dy}{dx} = \\dfrac{x}{y}$, $y > 0$, given that $y = ${y0}$ when $x = 0$, and find $y$ when $x = ${X}$.`, how: one, nums: [Y], a: String(Y),
          sol: [`\\displaystyle\\int y\\,dy = \\int x\\,dx \\Rightarrow \\tfrac12y^2 = \\tfrac12x^2 + c`, `y^2 = x^2 + ${y0 * y0}`, `x = ${X}: y^2 = ${X * X + y0 * y0} \\Rightarrow y = ${Y}`] }; }
      const k = r.int(2, 3), x0 = r.int(1, 2), y0 = r.int(1, 5), X = x0 * r.int(2, 3), Y = y0 * (X / x0) ** k;
      return { q: `Solve $\\dfrac{dy}{dx} = \\dfrac{${k}y}{x}$, for $x, y > 0$, given that $y = ${y0}$ when $x = ${x0}$, and find $y$ when $x = ${X}$.`, how: one, nums: [Y], a: String(Y),
        sol: [`\\displaystyle\\int \\dfrac1y\\,dy = \\int \\dfrac{${k}}{x}\\,dx \\Rightarrow \\ln y = ${k}\\ln x + c`, `y = Ax^{${k}},\\ ${y0} = A(${x0})^{${k}} \\Rightarrow A = ${F(y0, x0 ** k)}`, `y = ${F(y0, x0 ** k)} \\times ${X}^{${k}} = ${Y}`] };
    }
    if (kind === 10) { /* the area under a parametric curve */
      const p = r.int(1, 4), q = r.int(1, 5), T = r.int(1, 4), num = 2 * p * q * T ** 3;
      return { q: `A curve has parametric equations $x = ${p === 1 ? '' : p}t^2$, $y = ${q === 1 ? '' : q}t$, $t \\ge 0$. Find the exact area of the region bounded by the curve, the $x$-axis and the line $x = ${p * T * T}$.`, how: one, nums: [num / 3], a: F(num, 3),
        sol: [`\\dfrac{dx}{dt} = ${2 * p}t;\\ x = ${p * T * T} \\Rightarrow t = ${T}`, `\\text{Area} = \\displaystyle\\int_0^{${T}} y\\dfrac{dx}{dt}\\,dt = \\int_0^{${T}} ${2 * p * q}t^2\\,dt`, `= \\left[\\dfrac{${2 * p * q}t^3}{3}\\right]_0^{${T}} = ${F(num, 3)}`] };
    }
    if (kind === 11) { /* the limit of a sum */
      const k = r.int(1, 6), c = r.int(0, 2), d = c + r.int(1, 3), num = k * (d ** 3 - c ** 3);
      return { q: `Write $\\displaystyle\\lim_{\\delta x \\to 0}\\sum_{x = ${c}}^{${d}} ${k === 1 ? '' : k}x^2\\,\\delta x$ as an integral, and find its exact value.`, how: one, nums: [num / 3], a: F(num, 3),
        sol: [`\\displaystyle\\lim_{\\delta x \\to 0}\\sum f(x)\\,\\delta x = \\int_{${c}}^{${d}} ${k === 1 ? '' : k}x^2\\,dx`, `= \\left[\\dfrac{${k === 1 ? '' : k}x^3}{3}\\right]_{${c}}^{${d}} = \\dfrac{${k * d ** 3} - ${k * c ** 3}}{3}`, `= ${F(num, 3)}`] };
    }
    const k = r.int(1, 5), kx = k === 1 ? 'x' : `${k}x`, ov = k === 1 ? '' : `\\tfrac{1}{${k}}`;
    return { q: `Find $\\displaystyle\\int x e^{${kx}}\\,dx$. (Leave out $+c$.)`, how: ex(), expr: `x*e^(${k}x)/${k}-e^(${k}x)/${k * k}`, diffConst: true, a: k === 1 ? 'xe^{x} - e^{x} + c' : `\\dfrac{x}{${k}}e^{${k}x} - \\dfrac{1}{${k * k}}e^{${k}x} + c`,
      sol: [`u = x,\\ \\dfrac{dv}{dx} = e^{${kx}} \\Rightarrow v = ${ov}e^{${kx}}`, `\\int = ${k === 1 ? 'x' : `\\tfrac{x}{${k}}`}e^{${kx}} - \\int ${ov}e^{${kx}}\\,dx`, `= ${k === 1 ? 'x' : `\\tfrac{x}{${k}}`}e^{${kx}} - ${k === 1 ? '' : `\\tfrac{1}{${k * k}}`}e^{${kx}} + c`] };
  };
  /* ma-numeric: a function with one root, its derivative, a rearrangement x = g(x), and the root itself */
  const mnFn_ = (r) => { let o = mnFn1_(r); for (let i = 0; i < 20 && Math.abs(o.root * 10 - Math.round(o.root * 10)) < 0.05; i++) o = mnFn1_(r); return o; };
  const mnStart_ = (o) => { const R = o.root, c = [Math.floor(R), Math.ceil(R), Math.floor(R * 2) / 2, Math.ceil(R * 2) / 2].filter((x) => x > 0 && Math.abs(x - R) >= 0.1).sort((a, b) => Math.abs(a - R) - Math.abs(b - R)); return c.length ? c[0] : rd(R + 0.3, 1); };
  const mnFn1_ = (r) => {
    const kind = r.int(0, 4);
    let o;
    if (kind === 0) { const p = r.int(1, 6), q = r.int(3, 30); o = { tex: `x^3 + ${p === 1 ? '' : p}x - ${q}`, f: (x) => x ** 3 + p * x - q, d: (x) => 3 * x * x + p, dtex: `3x^2 + ${p}`, g: (x) => Math.cbrt(q - p * x), gtex: `\\sqrt[3]{${q} - ${p === 1 ? '' : p}x_n}`, lo: 0, hi: 10 }; }
    else if (kind === 1) { const k = r.int(2, 9); o = { tex: `e^x + x - ${k}`, f: (x) => Math.exp(x) + x - k, d: (x) => Math.exp(x) + 1, dtex: 'e^x + 1', g: (x) => Math.log(k - x), gtex: `\\ln(${k} - x_n)`, lo: 0, hi: k }; }
    else if (kind === 2) { const k = r.int(2, 6); o = { tex: `\\ln x + x - ${k}`, f: (x) => Math.log(x) + x - k, d: (x) => 1 / x + 1, dtex: '\\dfrac{1}{x} + 1', g: (x) => k - Math.log(x), gtex: `${k} - \\ln x_n`, lo: 1, hi: k }; }
    else if (kind === 3) { const k = r.int(3, 30); o = { tex: `x^4 + x - ${k}`, f: (x) => x ** 4 + x - k, d: (x) => 4 * x ** 3 + 1, dtex: '4x^3 + 1', g: (x) => Math.pow(k - x, 0.25), gtex: `\\sqrt[4]{${k} - x_n}`, lo: 0, hi: 3 }; }
    else { const a = r.int(1, 4); o = { tex: `${a === 1 ? '' : a}x - \\cos x`, f: (x) => a * x - Math.cos(x), d: (x) => a + Math.sin(x), dtex: `${a} + \\sin x`, g: (x) => Math.cos(x) / a, gtex: a === 1 ? '\\cos x_n' : `\\dfrac{\\cos x_n}{${a}}`, lo: 0, hi: 1.6, rad: true }; }
    let lo = o.lo, hi = o.hi; for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if (o.f(m) < 0) lo = m; else hi = m; }
    o.root = (lo + hi) / 2;
    const h = 1e-6; o.gd = Math.abs((o.g(o.root + h) - o.g(o.root - h)) / (2 * h));
    return o;
  };
  const mnRad_ = (o) => (o.rad ? ', where $x$ is in radians' : '');
  G['ma-numeric'] = (r) => {
    const kind = r.int(0, 6);
    if (kind === 1) { /* a change of sign */
      const o = mnFn_(r), a = Math.floor(o.root * 10) / 10, b = rd(a + 0.1, 1), fa = o.f(a), fb = o.f(b);
      if (Math.abs(fa) < 0.002 || Math.abs(fb) < 0.002) return G['ma-numeric'](r);
      return { q: `$f(x) = ${o.tex}$${mnRad_(o)}. Find $f(${rd(a, 1)})$ and $f(${b})$, each to 3 decimal places, and hence show that $f(x) = 0$ has a root between $${rd(a, 1)}$ and $${b}$.`, how: 'Type both values to 3 decimal places, separated by a comma.', ordered: true, dp: 3, nums: [fa, fb], tol: 6e-4, a: `f(${rd(a, 1)}) = ${rd(fa, 3).toFixed(3)},\\ f(${b}) = ${rd(fb, 3).toFixed(3)}`,
        sol: [`f(${rd(a, 1)}) = ${rd(fa, 3).toFixed(3)}`, `f(${b}) = ${rd(fb, 3).toFixed(3)}`, `\\text{There is a change of sign and } f \\text{ is continuous, so there is a root between } ${rd(a, 1)} \\text{ and } ${b}`] };
    }
    if (kind === 2 || kind === 3) { /* iteration: three steps, or on to the root */
      let o = mnFn_(r); for (let i = 0; i < 6 && o.gd > 0.75; i++) o = mnFn_(r);
      if (o.gd > 0.75) return G['ma-numeric'](r);
      const x0 = mnStart_(o), xs = [x0]; for (let i = 0; i < 3; i++) xs.push(o.g(xs[i]));
      const lead = `The equation $${o.tex} = 0$${mnRad_(o)}${o.rad ? ',' : ''} can be rearranged as $x = ${o.gtex.replace(/x_n/g, 'x')}$.`;
      if (kind === 2) return { q: `${lead} Use the iteration $x_{n+1} = ${o.gtex}$ with $x_0 = ${x0}$ to find $x_1$, $x_2$ and $x_3$, each to 4 decimal places.`, how: 'Type x₁, x₂, x₃ to 4 decimal places, separated by commas.', ordered: true, dp: 4, nums: xs.slice(1), tol: 6e-5, a: xs.slice(1).map((v, i) => `x_${i + 1} = ${rd(v, 4).toFixed(4)}`).join(',\\ '),
        sol: [`x_1 = ${o.gtex.replace(/x_n/g, `(${x0})`)} = ${rd(xs[1], 5)}`, `x_2 = ${rd(xs[2], 5)}\\ \\text{(keep the full value each time)}`, `x_3 = ${rd(xs[3], 5)}`, `x_1 = ${rd(xs[1], 4).toFixed(4)},\\ x_2 = ${rd(xs[2], 4).toFixed(4)},\\ x_3 = ${rd(xs[3], 4).toFixed(4)}`] };
      const z = o.root * 1000; if (Math.abs(z - Math.floor(z) - 0.5) < 0.08) return G['ma-numeric'](r);
      return { q: `${lead} Use the iteration $x_{n+1} = ${o.gtex}$ with $x_0 = ${x0}$ repeatedly to find the root, correct to 3 decimal places.`, how: dp(3), dp: 3, nums: [o.root], tol: 6e-4, a: rd(o.root, 3).toFixed(3),
        sol: [`x_1 = ${rd(xs[1], 4)},\\ x_2 = ${rd(xs[2], 4)},\\ x_3 = ${rd(xs[3], 4)},\\ \\ldots`, `\\text{The iterates settle at } ${rd(o.root, 5)}`, `\\text{Check: } f(${rd(rd(o.root, 3) - 0.0005, 4)}) \\text{ and } f(${rd(rd(o.root, 3) + 0.0005, 4)}) \\text{ have opposite signs}`, `\\text{root} = ${rd(o.root, 3).toFixed(3)}`] };
    }
    if (kind === 4) { /* Newton–Raphson on other functions, two steps */
      const o = mnFn_(r), x0 = mnStart_(o), x1 = x0 - o.f(x0) / o.d(x0), x2 = x1 - o.f(x1) / o.d(x1);
      return { q: `$f(x) = ${o.tex}$${mnRad_(o)}. Use the Newton–Raphson method with $x_0 = ${x0}$ to find $x_1$ and $x_2$, each to 4 decimal places.`, how: 'Type x₁, x₂ to 4 decimal places, separated by a comma.', ordered: true, dp: 4, nums: [x1, x2], tol: 6e-5, a: `x_1 = ${rd(x1, 4).toFixed(4)},\\ x_2 = ${rd(x2, 4).toFixed(4)}`,
        sol: [`f'(x) = ${o.dtex}`, `x_1 = ${x0} - \\dfrac{f(${x0})}{f'(${x0})} = ${x0} - \\dfrac{${rd(o.f(x0), 5)}}{${rd(o.d(x0), 5)}} = ${rd(x1, 5)}`, `x_2 = x_1 - \\dfrac{f(x_1)}{f'(x_1)} = ${rd(x2, 5)}`] };
    }
    if (kind === 5) { /* where Newton–Raphson fails */
      if (r() < 0.5) {
        const k = r.int(1, 4), c = r.nz(-9, 9);
        return { q: `$f(x) = x^3 - ${3 * k * k}x ${c < 0 ? '-' : '+'} ${Math.abs(c)}$. Find the two values of $x_0$ for which the Newton–Raphson method fails at the first step.`, how: nums, nums: [k, -k], a: `x_0 = \\pm ${k}`,
          sol: [`f'(x) = 3x^2 - ${3 * k * k}`, `\\text{The method divides by } f'(x_0) \\text{, so it fails where } f'(x_0) = 0`, `3x^2 = ${3 * k * k} \\Rightarrow x = \\pm ${k}`] };
      }
      const a = 3 * r.int(1, 3), b = r.nz(-9, 9);
      return { q: `$f(x) = x^3 - ${a}x^2 ${b < 0 ? '-' : '+'} ${Math.abs(b)}$. Find the two values of $x_0$ for which the Newton–Raphson method fails at the first step.`, how: nums, nums: [0, (2 * a) / 3], a: `x_0 = 0,\\ x_0 = ${(2 * a) / 3}`,
        sol: [`f'(x) = 3x^2 - ${2 * a}x = x(3x - ${2 * a})`, `\\text{The tangent is horizontal where } f'(x_0) = 0 \\text{, so it never meets the } x\\text{-axis}`, `x_0 = 0 \\text{ or } x_0 = ${(2 * a) / 3}`] };
    }
    if (kind === 6) { /* the interval [n, n + 1] */
      const o = mnFn_(r), n = Math.floor(o.root); if (Math.abs(o.f(n)) < 1e-9 || Math.abs(o.root - n) < 1e-6) return G['ma-numeric'](r);
      return { q: `The equation $${o.tex} = 0$${mnRad_(o)}${o.rad ? ',' : ''} has exactly one positive root, $\\alpha$. Find the integer $n$ such that $n < \\alpha < n + 1$.`, how: one, nums: [n], a: `n = ${n}`,
        sol: [`f(${n}) = ${rd(o.f(n), 3)} < 0`, `f(${n + 1}) = ${rd(o.f(n + 1), 3)} > 0`, `\\text{Change of sign, and } f \\text{ is continuous, so } ${n} < \\alpha < ${n + 1}`] };
    }
    let c = r.int(2, 30); while (Number.isInteger(Math.cbrt(c))) c = r.int(2, 30);
    const x0 = Math.round(Math.cbrt(c) * 10) / 10 || 1, x1 = x0 - (x0 ** 3 - c) / (3 * x0 * x0);
    return { q: `Apply one step of the Newton–Raphson method to $f(x) = x^3 - ${c}$, starting from $x_0 = ${x0}$. Give $x_1$ to 4 decimal places.`, how: dp(4), dp: 4, nums: [x1], tol: 6e-5, a: rd(x1, 4).toFixed(4), sol: [`f'(x) = 3x^2`, `x_1 = ${x0} - \\dfrac{${x0}^3 - ${c}}{3(${x0})^2} = ${rd(x1, 5)}`] };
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
  /* fm-calc, fm-volumes, fm-volumes2, fm-polar, fm-hyper helpers: p/q of a unit such as \pi as TeX, the hint for
     exact answers, a coefficient that drops a 1, a fraction string that drops a 1, and a value to 3 s.f. as text */
  const fmvPi_ = (p, q = 1, u = '\\pi') => { const g = EL.gcd(p, q); p /= g; q /= g; const n = (p === 1 ? '' : p) + u; return q === 1 ? n : `\\tfrac{${n}}{${q}}`; };
  const fmvHow_ = (eg) => `Type an exact answer such as ${eg}, or a number to 3 significant figures.`;
  const fmvC_ = (c, v) => (c === 1 ? v : c + v);
  const fmvK_ = (s, v) => (s === '1' ? v : s + v);
  const fmvS3_ = (v) => (Math.abs(v) >= 100 ? String(EL.sig(v, 3)) : v.toPrecision(3));
  G['fm-calc'] = (r) => {
    const mode = r.int(0, 5);
    if (mode === 0) { const k = r.int(2, 6), c = r.pick([1, 1, 2, 3, 4]), cs = c === 1 ? '' : c;
      return { q: `Evaluate the improper integral $\\displaystyle\\int_0^{\\infty} ${cs}e^{-${k}x}\\,dx$.`, how: one, nums: [c / k], a: F(c, k),
        sol: [`\\int_0^t ${cs}e^{-${k}x}\\,dx = ${F(c, k)}\\left(1 - e^{-${k}t}\\right)`, `\\text{As } t \\to \\infty,\\ e^{-${k}t} \\to 0, \\text{ so the integral is } ${F(c, k)}`] }; }
    if (mode === 1) {
      const f = r.int(0, 4);
      if (f === 0) { const a = r.int(2, 6); return { q: `Find the mean value of $f(x) = x^2$ on the interval $[0, ${a}]$.`, how: one, nums: [(a * a) / 3], a: F(a * a, 3), sol: [`\\tfrac{1}{${a}}\\int_0^{${a}} x^2\\,dx = \\tfrac{1}{${a}} \\cdot \\tfrac{${a}^3}{3} = ${F(a * a, 3)}`] }; }
      if (f === 1) { const a = r.int(2, 6); return { q: `Find the mean value of $f(x) = x^3$ on the interval $[0, ${a}]$.`, how: one, nums: [a ** 3 / 4], a: F(a ** 3, 4),
        sol: [`\\text{Mean value} = \\tfrac{1}{${a} - 0}\\int_0^{${a}} x^3\\,dx`, `= \\tfrac{1}{${a}}\\left[\\tfrac{x^4}{4}\\right]_0^{${a}} = \\tfrac{1}{${a}} \\cdot \\tfrac{${a ** 4}}{4}`, `= ${F(a ** 3, 4)}`] }; }
      if (f === 2) { const b = r.int(2, 6), a = b * b; return { q: `Find the mean value of $f(x) = \\sqrt{x}$ on the interval $[0, ${a}]$.`, how: one, nums: [(2 * b) / 3], a: F(2 * b, 3),
        sol: [`\\text{Mean value} = \\tfrac{1}{${a}}\\int_0^{${a}} x^{\\frac12}\\,dx`, `= \\tfrac{1}{${a}}\\left[\\tfrac23x^{\\frac32}\\right]_0^{${a}} = \\tfrac{1}{${a}} \\cdot \\tfrac23 \\cdot ${b ** 3}`, `= ${F(2 * b, 3)}`] }; }
      if (f === 3) { const n = r.int(3, 9), v = Math.log(n) / (n - 1); return { q: `Find the mean value of $f(x) = \\dfrac{1}{x}$ on the interval $[1, ${n}]$, giving your answer to 3 significant figures.`, how: sf3, sf: 3, nums: [v], a: v.toPrecision(3),
        sol: [`\\text{Mean value} = \\tfrac{1}{${n} - 1}\\int_1^{${n}} \\tfrac{1}{x}\\,dx = \\tfrac{1}{${n - 1}}\\left[\\ln x\\right]_1^{${n}}`, `= \\tfrac{\\ln ${n}}{${n - 1}} = ${EL.sig(v, 4)}`] }; }
      const a = r.int(2, 5); return { q: `Find the exact mean value of $f(x) = \\dfrac{1}{${a * a} + x^2}$ on the interval $[0, ${a}]$.`, how: fmvHow_('pi/16'), sf: 3, nums: [Math.PI / (4 * a * a)], a: fmvPi_(1, 4 * a * a),
        sol: [`\\text{Mean value} = \\tfrac{1}{${a}}\\int_0^{${a}} \\dfrac{1}{${a * a} + x^2}\\,dx`, `= \\tfrac{1}{${a}}\\left[\\tfrac{1}{${a}}\\arctan\\tfrac{x}{${a}}\\right]_0^{${a}} = \\tfrac{1}{${a * a}}\\arctan 1`, `= \\tfrac{1}{${a * a}} \\cdot \\tfrac{\\pi}{4} = ${fmvPi_(1, 4 * a * a)}`] };
    }
    if (mode === 2) { const a = r.int(1, 5); return { q: `Evaluate $\\displaystyle\\int_0^{${a}} \\frac{1}{${a * a} + x^2}\\,dx$, to 4 decimal places.`, how: dp(4), nums: [Math.PI / (4 * a)], tol: 6e-5, a: `\\tfrac{\\pi}{${4 * a}}`, sol: [`\\left[\\tfrac{1}{${a}}\\arctan\\tfrac{x}{${a}}\\right]_0^{${a}} = \\tfrac{1}{${a}} \\cdot \\tfrac{\\pi}{4}`] }; }
    if (mode === 3) {
      const f = r.int(0, 4);
      if (f <= 1) { const n = f + 2, a = r.int(1, 5), c = r.int(1, 6), k = c * (n - 1), xp = n === 2 ? 'x' : 'x^2', tp = n === 2 ? 't' : 't^2', v = F(c, a ** (n - 1));
        return { q: `Evaluate $\\displaystyle\\int_{${a}}^{\\infty} \\frac{${k}}{x^{${n}}}\\,dx$.`, how: one, nums: [c / a ** (n - 1)], a: v,
          sol: [`\\int_{${a}}^{t} ${fmvC_(k, `x^{-${n}}`)}\\,dx = \\left[-\\dfrac{${c}}{${xp}}\\right]_{${a}}^{t} = ${v} - \\dfrac{${c}}{${tp}}`, `\\text{As } t \\to \\infty,\\ \\dfrac{${c}}{${tp}} \\to 0`, `\\text{so the integral is } ${v}`] }; }
      if (f === 2) { const b = r.int(1, 5), k = r.int(1, 4); return { q: `Evaluate $\\displaystyle\\int_0^{${b * b}} \\frac{${k}}{\\sqrt{x}}\\,dx$.`, how: one, nums: [2 * k * b], a: String(2 * k * b),
        sol: [`\\text{The integrand is undefined at } x = 0, \\text{ so integrate from } t \\text{ and let } t \\to 0^+`, `\\int_t^{${b * b}} ${fmvC_(k, 'x^{-\\frac12}')}\\,dx = \\left[${2 * k}\\sqrt{x}\\right]_t^{${b * b}} = ${2 * k * b} - ${2 * k}\\sqrt{t}`, `\\text{As } t \\to 0^+,\\ ${2 * k}\\sqrt{t} \\to 0, \\text{ so the integral is } ${2 * k * b}`] }; }
      if (f === 3) { const k = r.int(1, 6), kx = fmvC_(k, 'x^2'), kt = fmvC_(k, 't^2'); return { q: `Evaluate $\\displaystyle\\int_0^{\\infty} xe^{-${kx}}\\,dx$.`, how: one, nums: [1 / (2 * k)], a: F(1, 2 * k),
        sol: [`\\int_0^{t} xe^{-${kx}}\\,dx = \\left[-\\tfrac{1}{${2 * k}}e^{-${kx}}\\right]_0^{t}`, `= \\tfrac{1}{${2 * k}}\\left(1 - e^{-${kt}}\\right)`, `\\text{As } t \\to \\infty,\\ e^{-${kt}} \\to 0, \\text{ so the integral is } \\tfrac{1}{${2 * k}}`] }; }
      const n = r.int(1, 6); return { q: `Use partial fractions to evaluate $\\displaystyle\\int_1^{\\infty} \\frac{${n}}{x(x + ${n})}\\,dx$.`, how: fmvHow_('ln 3'), sf: 3, nums: [Math.log(n + 1)], a: `\\ln ${n + 1}`,
        sol: [`\\dfrac{${n}}{x(x + ${n})} = \\dfrac{1}{x} - \\dfrac{1}{x + ${n}}`, `\\int_1^{t} = \\left[\\ln\\dfrac{x}{x + ${n}}\\right]_1^{t} = \\ln\\dfrac{t}{t + ${n}} - \\ln\\dfrac{1}{${n + 1}}`, `\\text{As } t \\to \\infty,\\ \\dfrac{t}{t + ${n}} \\to 1, \\text{ so } \\ln\\dfrac{t}{t + ${n}} \\to 0`, `\\text{The integral is } \\ln ${n + 1}`] };
    }
    if (mode === 4) {
      const f = r.int(0, 4), k = r.int(2, 5), a = r.int(3, 7);
      if (f === 0) return { q: `Differentiate $y = \\arctan(${k}x)$.`, how: ex(), expr: `${k}/(1+${k * k}x^2)`, a: `\\dfrac{${k}}{1 + ${k * k}x^2}`,
        sol: [`\\dfrac{d}{dx}\\arctan u = \\dfrac{1}{1 + u^2}\\cdot\\dfrac{du}{dx}, \\text{ with } u = ${k}x`, `\\dfrac{dy}{dx} = \\dfrac{1}{1 + (${k}x)^2} \\times ${k} = \\dfrac{${k}}{1 + ${k * k}x^2}`] };
      if (f === 1 || f === 2) { const cos = f === 2, s = cos ? '-' : ''; return { q: `Differentiate $y = \\${cos ? 'arccos' : 'arcsin'}\\left(\\dfrac{x}{${a}}\\right)$, simplifying your answer.`, how: ex(), expr: `${s}1/sqrt(${a * a}-x^2)`, a: `${s}\\dfrac{1}{\\sqrt{${a * a} - x^2}}`,
        sol: [`\\dfrac{d}{dx}\\${cos ? 'arccos' : 'arcsin'} u = ${s}\\dfrac{1}{\\sqrt{1 - u^2}}\\cdot\\dfrac{du}{dx}, \\text{ with } u = \\dfrac{x}{${a}}`, `\\dfrac{dy}{dx} = ${s}\\dfrac{1}{\\sqrt{1 - \\frac{x^2}{${a * a}}}} \\times \\dfrac{1}{${a}}`, `= ${s}\\dfrac{1}{\\sqrt{${a * a} - x^2}}`] }; }
      if (f === 3) { const n = r.int(2, 3), d = n === 2 ? 'x' : 'x^2'; return { q: `Differentiate $y = \\arctan(x^${n})$.`, how: ex(), expr: `${n}x^${n - 1}/(1+x^${2 * n})`, a: `\\dfrac{${n}${d}}{1 + x^{${2 * n}}}`,
        sol: [`u = x^${n},\\ \\dfrac{du}{dx} = ${n}${d}`, `\\dfrac{dy}{dx} = \\dfrac{1}{1 + (x^${n})^2} \\times ${n}${d} = \\dfrac{${n}${d}}{1 + x^{${2 * n}}}`] }; }
      const m = k - 1, mx = fmvC_(m, 'x'), at = m === 1 ? '\\arctan x' : `\\arctan(${m}x)`;
      return { q: `Differentiate $y = x${m === 1 ? '\\arctan x' : `\\arctan(${m}x)`}$.`, how: ex(), expr: `arctan(${m}x)+${m}x/(1+${m * m}x^2)`, a: `${at} + \\dfrac{${mx}}{1 + ${fmvC_(m * m, 'x^2')}}`,
        sol: [`\\text{Product rule: } \\dfrac{dy}{dx} = 1 \\cdot ${at} + x \\cdot \\dfrac{${m}}{1 + ${fmvC_(m * m, 'x^2')}}`, `= ${at} + \\dfrac{${mx}}{1 + ${fmvC_(m * m, 'x^2')}}`] };
    }
    if (r() < 0.5) { const b = r.int(2, 4), a = r.pick([1, 2, 3, 4, 5].filter((x) => x !== b && EL.gcd(x, b) === 1));
      return { q: `Find the exact value of $\\displaystyle\\int_0^{${F(a, b)}} \\frac{1}{${a * a} + ${b * b}x^2}\\,dx$.`, how: fmvHow_('pi/12'), sf: 3, nums: [Math.PI / (4 * a * b)], a: fmvPi_(1, 4 * a * b),
        sol: [`\\dfrac{1}{${a * a} + ${b * b}x^2} = \\dfrac{1}{${b * b}}\\cdot\\dfrac{1}{${F(a * a, b * b)} + x^2}`, `\\int \\dfrac{1}{${a * a} + ${b * b}x^2}\\,dx = \\dfrac{1}{${b * b}}\\cdot\\dfrac{${b}}{${a}}\\arctan\\dfrac{${b}x}{${a}} = \\dfrac{1}{${a * b}}\\arctan\\dfrac{${b}x}{${a}}`, `= \\dfrac{1}{${a * b}}\\left(\\arctan 1 - \\arctan 0\\right) = \\dfrac{1}{${a * b}}\\cdot\\dfrac{\\pi}{4}`, `= ${fmvPi_(1, 4 * a * b)}`] }; }
    const b = r.int(2, 4), a = r.pick([1, 2, 3, 4, 5, 6, 7].filter((x) => EL.gcd(x, b) === 1));
    return { q: `Find the exact value of $\\displaystyle\\int_0^{${F(a, 2 * b)}} \\frac{1}{\\sqrt{${a * a} - ${b * b}x^2}}\\,dx$.`, how: fmvHow_('pi/12'), sf: 3, nums: [Math.PI / (6 * b)], a: fmvPi_(1, 6 * b),
      sol: [`\\sqrt{${a * a} - ${b * b}x^2} = ${b}\\sqrt{${F(a * a, b * b)} - x^2}`, `\\int \\dfrac{1}{${b}\\sqrt{${F(a * a, b * b)} - x^2}}\\,dx = \\dfrac{1}{${b}}\\arcsin\\dfrac{${b}x}{${a}}`, `= \\dfrac{1}{${b}}\\left(\\arcsin\\tfrac12 - \\arcsin 0\\right) = \\dfrac{1}{${b}}\\cdot\\dfrac{\\pi}{6}`, `= ${fmvPi_(1, 6 * b)}`] };
  };
  G['fm-volumes'] = (r) => {
    const t = r.int(0, 5), H = fmvHow_('8pi/3');
    if (t === 0) { const a = r.int(1, 4), h = r.int(1, 4);
      /* y = a sqrt(x) from 0 to h, rotated: V = pi ∫ a² x dx = pi a² h²/2 */
      return { q: `The region under $y = ${a}\\sqrt{x}$ from $x = 0$ to $x = ${h}$ is rotated $2\\pi$ about the $x$-axis. Find the volume (3 s.f.).`, how: sf3, nums: [(Math.PI * a * a * h * h) / 2], tol: 0.005, a: `${F(a * a * h * h, 2)}\\pi`, sol: [`V = \\pi\\int_0^{${h}} ${a * a}x\\,dx = \\pi\\left[\\tfrac{${a * a}}{2}x^2\\right]_0^{${h}} = ${F(a * a * h * h, 2)}\\pi`] }; }
    if (t === 1) { const m = r.int(1, 3), c = r.int(0, 4), h = r.int(1, 3), mx = fmvC_(m, 'x');
      if (!c) { const N = m * m * h ** 3; return { q: `The region bounded by the line $y = ${mx}$, the $x$-axis and the line $x = ${h}$ is rotated through $2\\pi$ about the $x$-axis to form a cone. Find the exact volume of the cone.`, how: H, sf: 3, nums: [(Math.PI * N) / 3], a: fmvPi_(N, 3),
        sol: [`V = \\pi\\int_0^{${h}} ${fmvC_(m * m, 'x^2')}\\,dx = \\pi\\left[${fmvK_(F(m * m, 3), 'x^3')}\\right]_0^{${h}}`, `= ${fmvPi_(N, 3)}`, `\\text{Check: } \\tfrac13\\pi r^2h \\text{ with } r = ${m * h},\\ h = ${h} \\text{ gives } ${fmvPi_(N, 3)}`] }; }
      const N = m * m * h ** 3 + 3 * m * c * h * h + 3 * c * c * h;
      return { q: `The region bounded by the line $y = ${mx} + ${c}$, the coordinate axes and the line $x = ${h}$ is rotated through $2\\pi$ about the $x$-axis. Find the exact volume of the solid formed.`, how: H, sf: 3, nums: [(Math.PI * N) / 3], a: fmvPi_(N, 3),
        sol: [`V = \\pi\\int_0^{${h}} (${mx} + ${c})^2\\,dx = \\pi\\int_0^{${h}} \\left(${P([m * m, 2 * m * c, c * c])}\\right)dx`, `= \\pi\\left[${fmvK_(F(m * m, 3), 'x^3')} + ${fmvC_(m * c, 'x^2')} + ${fmvC_(c * c, 'x')}\\right]_0^{${h}}`, `= \\pi\\left(${F(m * m * h ** 3, 3)} + ${m * c * h * h} + ${c * c * h}\\right) = ${fmvPi_(N, 3)}`] };
    }
    if (t === 2) { const k = r.int(1, 4), d = r.int(0, 2), Hh = r.int(1, 6), top = d + Hh, yd = d ? `y - ${d}` : 'y', x2 = k === 1 ? yd : `\\tfrac{${yd}}{${k}}`, x2i = k === 1 && d ? `(${yd})` : x2;
      return { q: `The region bounded by the curve $y = ${fmvC_(k, 'x^2')}${d ? ' + ' + d : ''}$, the $y$-axis and the line $y = ${top}$, for $x \\ge 0$, is rotated through $2\\pi$ about the $y$-axis. Find the exact volume of the solid formed.`, how: fmvHow_('9pi/2'), sf: 3, nums: [(Math.PI * Hh * Hh) / (2 * k)], a: fmvPi_(Hh * Hh, 2 * k),
        sol: [`x^2 = ${x2}`, `V = \\pi\\int_{${d}}^{${top}} x^2\\,dy = \\pi\\int_{${d}}^{${top}} ${x2i}\\,dy`, `= \\pi\\left[\\tfrac{${d ? `(${yd})^2` : 'y^2'}}{${2 * k}}\\right]_{${d}}^{${top}} = \\pi \\cdot \\tfrac{${Hh * Hh}}{${2 * k}}`, `= ${fmvPi_(Hh * Hh, 2 * k)}`] }; }
    if (t === 3) { const k = r.int(1, 4), a = r.int(2, 6);
      return { q: `The region bounded by the curve $y = \\dfrac{${k}}{x}$, the $x$-axis and the lines $x = 1$ and $x = ${a}$ is rotated through $2\\pi$ about the $x$-axis. Find the exact volume of the solid formed.`, how: H, sf: 3, nums: [(Math.PI * k * k * (a - 1)) / a], a: fmvPi_(k * k * (a - 1), a),
        sol: [`V = \\pi\\int_1^{${a}} \\dfrac{${k * k}}{x^2}\\,dx`, `= \\pi\\left[-\\dfrac{${k * k}}{x}\\right]_1^{${a}}`, `= \\pi\\left(${k * k} - ${F(k * k, a)}\\right) = ${fmvPi_(k * k * (a - 1), a)}`] }; }
    if (t === 4) { const a = r.int(1, 3), n = r.int(1, 3), L = a * n * n, ax = fmvC_(a, 'x^2');
      return { q: `The region bounded by the curve $y = ${ax}$, the $y$-axis and the line $y = ${L}$ is rotated through $2\\pi$ about the $x$-axis. Find the exact volume of the solid formed.`, how: H, sf: 3, nums: [(4 * Math.PI * a * a * n ** 5) / 5], a: fmvPi_(4 * a * a * n ** 5, 5),
        sol: [`\\text{The curve meets } y = ${L} \\text{ where } ${ax} = ${L}, \\text{ so } x = ${n}`, `\\text{Cylinder: } \\pi(${L})^2(${n}) = ${fmvPi_(L * L * n)}`, `\\text{Under the curve: } \\pi\\int_0^{${n}} ${fmvC_(a * a, 'x^4')}\\,dx = \\pi\\left[${fmvK_(F(a * a, 5), 'x^5')}\\right]_0^{${n}} = ${fmvPi_(a * a * n ** 5, 5)}`, `V = ${fmvPi_(L * L * n)} - ${fmvPi_(a * a * n ** 5, 5)} = ${fmvPi_(4 * a * a * n ** 5, 5)}`] }; }
    const k = r.int(2, 6), Hh = r.int(5, 12), obj = r.pick(['bowl', 'glass', 'vase']), v = (Math.PI * k * Hh * Hh) / 2;
    return { q: `The inside of a ${obj} is modelled by rotating the curve $y = \\tfrac{1}{${k}}x^2$, for $0 \\le y \\le ${Hh}$, through $2\\pi$ about the $y$-axis, with units in centimetres. Find the capacity of the ${obj} in millilitres, to 3 significant figures.`, how: sf3, sf: 3, nums: [v], a: `${fmvS3_(v)}\\text{ ml}`,
      sol: [`x^2 = ${k}y`, `V = \\pi\\int_0^{${Hh}} ${k}y\\,dy = \\pi\\left[${fmvK_(F(k, 2), 'y^2')}\\right]_0^{${Hh}} = ${fmvPi_(k * Hh * Hh, 2)}`, `= ${EL.sig(v, 4)} \\text{ cm}^3, \\text{ and } 1 \\text{ cm}^3 = 1 \\text{ ml}`, `\\text{Capacity} \\approx ${fmvS3_(v)} \\text{ ml}`] };
  };
  G['fm-vectors'] = (r) => {
    const a = r.nz(-4, 4), b = r.nz(-4, 4), c = r.nz(-4, 4), d = r.int(-9, 9), x = r.int(-4, 4), y = r.int(-4, 4), z = r.int(-4, 4);
    const v = Math.abs(a * x + b * y + c * z - d) / Math.sqrt(a * a + b * b + c * c);
    return { q: `Find the distance from $(${x}, ${y}, ${z})$ to the plane $${a}x ${b < 0 ? '-' : '+'} ${Math.abs(b)}y ${c < 0 ? '-' : '+'} ${Math.abs(c)}z = ${d}$, to 3 s.f.`, how: sf3, nums: [v], tol: 0.005, a: EL.sig(v, 3) + '', sol: [`\\dfrac{|${a}(${x}) + ${b}(${y}) + ${c}(${z}) - ${d}|}{\\sqrt{${a * a + b * b + c * c}}}`] };
  };
  /* fm-polar: angles with cos and sin as [n, k, d] = n√k/d, and r times such a value as TeX */
  const fmpAng_ = [['\\tfrac{\\pi}{6}', [1, 3, 2], [1, 1, 2]], ['\\tfrac{\\pi}{4}', [1, 2, 2], [1, 2, 2]], ['\\tfrac{\\pi}{3}', [1, 1, 2], [1, 3, 2]], ['\\tfrac{2\\pi}{3}', [-1, 1, 2], [1, 3, 2]], ['\\tfrac{3\\pi}{4}', [-1, 2, 2], [1, 2, 2]],
    ['\\tfrac{5\\pi}{6}', [-1, 3, 2], [1, 1, 2]], ['-\\tfrac{\\pi}{3}', [1, 1, 2], [-1, 3, 2]], ['-\\tfrac{3\\pi}{4}', [-1, 2, 2], [-1, 2, 2]], ['-\\tfrac{5\\pi}{6}', [-1, 3, 2], [-1, 1, 2]], ['\\tfrac{\\pi}{2}', [0, 1, 1], [1, 1, 1]]];
  const fmpSv_ = (R, [n, k, d]) => { let p = R * n, q = d; if (!p) return '0'; const g = EL.gcd(p, q); p /= g; q /= g; if (k === 1) return F(p, q); const b = (Math.abs(p) === 1 ? '' : Math.abs(p)) + `\\sqrt{${k}}`; return (p < 0 ? '-' : '') + (q === 1 ? b : `\\tfrac{${b}}{${q}}`); };
  G['fm-polar'] = (r) => {
    const t = r.int(0, 6), th = '\\theta';
    if (t === 0) { const a = r.int(1, 5);
      return { q: `Find the area enclosed by the curve $r = ${a}(1 + \\cos\\theta)$, $0 \\le \\theta < 2\\pi$, to 3 s.f.`, how: sf3, nums: [1.5 * Math.PI * a * a], tol: 0.005, a: `${F(3 * a * a, 2)}\\pi`, sol: [`\\tfrac12\\int_0^{2\\pi} ${a * a}(1 + \\cos\\theta)^2 d\\theta`, `= \\tfrac{${a * a}}{2}\\left(2\\pi + 0 + \\pi\\right) = ${F(3 * a * a, 2)}\\pi`] }; }
    if (t === 1) { const c = r.int(2, 8), d = r.int(1, c - 1), fn = r.pick(['cos', 'sin']), N = 2 * c * c + d * d;
      return { q: `Find the exact area enclosed by the curve $r = ${c} + ${fmvC_(d, `\\${fn}\\theta`)}$, $0 \\le \\theta < 2\\pi$.`, how: fmvHow_('33pi/2'), sf: 3, nums: [(Math.PI * N) / 2], a: fmvPi_(N, 2),
        sol: [`A = \\tfrac12\\int_0^{2\\pi} (${c} + ${fmvC_(d, `\\${fn}\\theta`)})^2\\,d\\theta = \\tfrac12\\int_0^{2\\pi} \\left(${c * c} + ${2 * c * d}\\${fn}\\theta + ${fmvC_(d * d, `\\${fn}^2\\theta`)}\\right)d\\theta`, `\\int_0^{2\\pi}\\${fn}\\theta\\,d\\theta = 0 \\text{ and } \\int_0^{2\\pi}\\${fn}^2\\theta\\,d\\theta = \\pi`, `A = \\tfrac12\\left(${2 * c * c}\\pi + ${fmvC_(d * d, '\\pi')}\\right) = ${fmvPi_(N, 2)}`] }; }
    if (t === 2) {
      if (r() < 0.5) { const R = r.int(2, 8), [tx, cs, sn] = r.pick(fmpAng_), X = fmpSv_(R, cs), Y = fmpSv_(R, sn), val = ([n, k, d]) => (R * n * Math.sqrt(k)) / d, at = tx[0] === '-' ? `\\left(${tx}\\right)` : tx;
        return { q: `The point $P$ has polar coordinates $\\left(${R}, ${tx}\\right)$. Find the Cartesian coordinates of $P$.`, how: 'Type x, y separated by a comma. Exact forms such as 2sqrt(3) are fine.', ordered: true, nums: [val(cs), val(sn)], a: `\\left(${X}, ${Y}\\right)`,
          sol: [`x = r\\cos\\theta = ${R}\\cos${at} = ${X}`, `y = r\\sin\\theta = ${R}\\sin${at} = ${Y}`] }; }
      const [p, q, R] = r.pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17], [6, 8, 10], [8, 6, 10]]), sx = r.pick([1, -1]), sy = r.pick([1, -1]), x = sx * p, y = sy * q, al = Math.atan2(q, p), T = Math.atan2(y, x);
      const quad = sx > 0 && sy > 0 ? `\\text{The point is in the first quadrant, so } \\theta = ${EL.sig(al, 4)}` : sx < 0 && sy > 0 ? `\\text{The point is in the second quadrant, so } \\theta = \\pi - ${EL.sig(al, 4)} = ${EL.sig(T, 4)}` : sx < 0 ? `\\text{The point is in the third quadrant, so } \\theta = -(\\pi - ${EL.sig(al, 4)}) = ${EL.sig(T, 4)}` : `\\text{The point is in the fourth quadrant, so } \\theta = -${EL.sig(al, 4)}`;
      return { q: `The point $Q$ has Cartesian coordinates $(${x}, ${y})$. Find its polar coordinates $(r, \\theta)$, where $r > 0$ and $-\\pi < \\theta \\le \\pi$, giving $\\theta$ to 3 significant figures.`, how: 'Type r, θ separated by a comma, with θ in radians to 3 significant figures.', ordered: true, sf: 3, nums: [R, T], a: `\\left(${R}, ${T.toPrecision(3)}\\right)`,
        sol: [`r = \\sqrt{(${x})^2 + (${y})^2} = \\sqrt{${R * R}} = ${R}`, `\\arctan\\dfrac{${q}}{${p}} = ${EL.sig(al, 4)}`, quad] };
    }
    if (t === 3) {
      if (r() < 0.6) { const k = r.int(1, 5), [bt, nu, de] = r.pick([['\\tfrac{\\pi}{2}', 1, 48], ['\\pi', 1, 6], ['2\\pi', 8, 6]]);
        return { q: `Find the exact area swept out by the radius of the spiral $r = ${fmvC_(k, th)}$ as $\\theta$ increases from $0$ to $${bt}$.`, how: fmvHow_('pi^3/6'), sf: 3, nums: [(k * k * nu * Math.PI ** 3) / de], a: fmvPi_(k * k * nu, de, '\\pi^3'),
          sol: [`A = \\tfrac12\\int_0^{${bt}} ${fmvC_(k * k, '\\theta^2')}\\,d\\theta = ${fmvK_(F(k * k, 6), '\\left[\\theta^3\\right]')}_0^{${bt}}`, `= ${fmvK_(F(k * k, 6), `\\left(${bt}\\right)^3`)} = ${fmvPi_(k * k * nu, de, '\\pi^3')}`] }; }
      const a = r.int(1, 4), b = r.pick([0.5, 1, 1.5, 2]), v = (a * a * (Math.exp(2 * b) - 1)) / 4;
      return { q: `Find the area swept out by the radius of the curve $r = ${fmvC_(a, 'e^{\\theta}')}$ as $\\theta$ increases from $0$ to $${b}$, giving your answer to 3 significant figures.`, how: sf3, sf: 3, nums: [v], a: fmvS3_(v),
        sol: [`A = \\tfrac12\\int_0^{${b}} ${fmvC_(a * a, 'e^{2\\theta}')}\\,d\\theta = ${fmvK_(F(a * a, 4), '\\left[e^{2\\theta}\\right]')}_0^{${b}}`, `= ${fmvK_(F(a * a, 4), `\\left(e^{${2 * b}} - 1\\right)`)} = ${EL.sig(v, 4)}`] };
    }
    if (t === 4) {
      if (r() < 0.65) { const a = r.int(1, 6), n = r.int(2, 5), cos = r() < 0.5, fn = cos ? 'cos' : 'sin', lo = cos ? `-\\frac{\\pi}{${2 * n}}` : '0', hi = cos ? `\\frac{\\pi}{${2 * n}}` : `\\frac{\\pi}{${n}}`;
        return { q: `Find the exact area of one loop of the curve $r = ${fmvC_(a, `\\${fn} ${n}\\theta`)}$.`, how: fmvHow_('pi/8'), sf: 3, nums: [(Math.PI * a * a) / (4 * n)], a: fmvPi_(a * a, 4 * n),
          sol: [`\\text{One loop: } ${lo} \\le \\theta \\le ${hi}`, `A = \\tfrac12\\int_{${lo}}^{${hi}} ${fmvC_(a * a, `\\${fn}^2 ${n}\\theta`)}\\,d\\theta = ${fmvK_(F(a * a, 4), `\\int_{${lo}}^{${hi}} (1 ${cos ? '+' : '-'} \\cos ${2 * n}\\theta)\\,d\\theta`)}`, `= ${fmvK_(F(a * a, 4), `\\left[\\theta ${cos ? '+' : '-'} \\tfrac{1}{${2 * n}}\\sin ${2 * n}\\theta\\right]_{${lo}}^{${hi}}`)} = ${fmvK_(F(a * a, 4), `\\cdot\\tfrac{\\pi}{${n}}`).replace(/^\\cdot/, '')}`, `= ${fmvPi_(a * a, 4 * n)}`] }; }
      const a = r.int(1, 6), cos = r() < 0.5, fn = cos ? 'cos' : 'sin', lo = cos ? '-\\frac{\\pi}{4}' : '0', hi = cos ? '\\frac{\\pi}{4}' : '\\frac{\\pi}{2}';
      return { q: `Find the total area enclosed by the curve $r^2 = ${fmvC_(a * a, `\\${fn} 2\\theta`)}$.`, how: one, nums: [a * a], a: String(a * a),
        sol: [`r^2 \\ge 0 \\text{ for } ${lo} \\le \\theta \\le ${hi} \\text{, one loop; the other loop is the same by symmetry}`, `\\text{One loop: } \\tfrac12\\int_{${lo}}^{${hi}} ${fmvC_(a * a, `\\${fn} 2\\theta`)}\\,d\\theta = ${fmvK_(F(a * a, 2), `\\left[${cos ? '' : '-'}\\tfrac12${cos ? '\\sin' : '\\cos'} 2\\theta\\right]_{${lo}}^{${hi}}`)} = ${F(a * a, 2)}`, `\\text{Total area} = 2 \\times ${F(a * a, 2)} = ${a * a}`] };
    }
    if (t === 5) { const k = r.int(2, 8), sin = r() < 0.5, fn = sin ? 'sin' : 'cos', b = r.int(0, 2), k2 = k * k, sg = sin ? '-' : '+';
      const [bt, inner, den, val, half] = [['\\tfrac{\\pi}{4}', `\\pi ${sg} 2`, 16, Math.PI + (sin ? -2 : 2), '\\tfrac12'], ['\\tfrac{\\pi}{3}', `4\\pi ${sg} 3\\sqrt{3}`, 48, 4 * Math.PI + (sin ? -1 : 1) * 3 * Math.sqrt(3), '\\tfrac{\\sqrt{3}}{4}'], ['\\tfrac{\\pi}{2}', '', 8, Math.PI, '']][b];
      const ans = inner ? fmvK_(F(k2, den), `\\left(${inner}\\right)`) : fmvPi_(k2, 8);
      return { q: `Find the exact area swept out by the radius of the curve $r = ${k}\\${fn}\\theta$ as $\\theta$ increases from $0$ to $${bt}$.`, how: fmvHow_('(pi - 2)/4'), sf: 3, nums: [(k2 * val) / den], a: ans,
        sol: [`A = \\tfrac12\\int_0^{${bt}} ${k2}\\${fn}^2\\theta\\,d\\theta = ${fmvK_(F(k2, 4), `\\int_0^{${bt}} (1 ${sg === '-' ? '-' : '+'} \\cos 2\\theta)\\,d\\theta`)}`, `= ${fmvK_(F(k2, 4), `\\left[\\theta ${sg} \\tfrac12\\sin 2\\theta\\right]_0^{${bt}}`)}`, `= ${fmvK_(F(k2, 4), `\\left(${bt}${half ? ` ${sg} ${half}` : ''}\\right)`)} = ${ans}`] }; }
    const s = r.int(0, 2);
    if (s === 0) { const a = r.int(1, 6), par = r() < 0.5, A = a === 1 ? '' : a, cv = a === 1 ? '1 + \\cos\\theta' : `${a}(1 + \\cos\\theta)`;
      const sol = par ? [`y = r\\sin\\theta = ${A}(\\sin\\theta + \\sin\\theta\\cos\\theta) = ${A}\\left(\\sin\\theta + \\tfrac12\\sin 2\\theta\\right)`, `\\dfrac{dy}{d\\theta} = ${A}(\\cos\\theta + \\cos 2\\theta) = 0 \\Rightarrow 2\\cos^2\\theta + \\cos\\theta - 1 = 0`, `(2\\cos\\theta - 1)(\\cos\\theta + 1) = 0, \\text{ and } 0 < \\theta < \\pi, \\text{ so } \\cos\\theta = \\tfrac12`, `\\theta = \\tfrac{\\pi}{3},\\ r = ${A}\\left(1 + \\tfrac12\\right) = ${F(3 * a, 2)}`]
        : [`x = r\\cos\\theta = ${A}(\\cos\\theta + \\cos^2\\theta)`, `\\dfrac{dx}{d\\theta} = ${A}(-\\sin\\theta - 2\\sin\\theta\\cos\\theta) = -${A}\\sin\\theta(1 + 2\\cos\\theta) = 0`, `\\sin\\theta \\ne 0 \\text{ for } 0 < \\theta < \\pi, \\text{ so } \\cos\\theta = -\\tfrac12`, `\\theta = \\tfrac{2\\pi}{3},\\ r = ${A}\\left(1 - \\tfrac12\\right) = ${F(a, 2)}`];
      return { q: `Find the polar coordinates of the point on the curve $r = ${cv}$, $0 < \\theta < \\pi$, where the tangent is ${par ? 'parallel' : 'perpendicular'} to the initial line.`, how: 'Type r, θ separated by a comma: exact forms such as pi/3, or numbers to 3 significant figures.', ordered: true, sf: 3,
        nums: par ? [1.5 * a, Math.PI / 3] : [a / 2, (2 * Math.PI) / 3], a: par ? `\\left(${F(3 * a, 2)}, \\tfrac{\\pi}{3}\\right)` : `\\left(${F(a, 2)}, \\tfrac{2\\pi}{3}\\right)`, sol }; }
    if (s === 1) { const [p, q] = r.pick([[3, 2], [5, 3], [5, 4], [7, 4], [7, 5], [4, 3], [6, 5], [7, 6], [9, 5], [8, 5]]), T = Math.acos(-p / (2 * q));
      return { q: `Find the polar coordinates of the point on the curve $r = ${p} + ${q}\\cos\\theta$, $0 < \\theta < \\pi$, where the tangent is perpendicular to the initial line. Give $\\theta$ to 3 significant figures.`, how: 'Type r, θ separated by a comma, with θ in radians to 3 significant figures.', ordered: true, sf: 3, nums: [p / 2, T], a: `\\left(${F(p, 2)}, ${T.toPrecision(3)}\\right)`,
        sol: [`x = r\\cos\\theta = ${p}\\cos\\theta + ${q}\\cos^2\\theta`, `\\dfrac{dx}{d\\theta} = -${p}\\sin\\theta - ${2 * q}\\sin\\theta\\cos\\theta = -\\sin\\theta(${p} + ${2 * q}\\cos\\theta) = 0`, `\\sin\\theta \\ne 0, \\text{ so } \\cos\\theta = -${F(p, 2 * q)} \\text{ and } \\theta = ${EL.sig(T, 4)}`, `r = ${p} + ${q}\\left(-${F(p, 2 * q)}\\right) = ${F(p, 2)}`] }; }
    const [q, p] = r.pick([[1, 3], [1, 4], [1, 5], [2, 5], [2, 7], [1, 6], [3, 7], [3, 8], [2, 9]]), c = q / (p - q), T = Math.acos(c);
    return { q: `The curves $r = ${p}\\cos\\theta$ and $r = ${q === 1 ? '1 + \\cos\\theta' : `${q}(1 + \\cos\\theta)`}$ meet at the point $P$, where $0 < \\theta < \\tfrac{\\pi}{2}$. Find the polar coordinates of $P$, giving $\\theta$ to 3 significant figures.`, how: 'Type r, θ separated by a comma, with θ in radians to 3 significant figures.', ordered: true, sf: 3, nums: [p * c, T], a: `\\left(${F(p * q, p - q)}, ${T.toPrecision(3)}\\right)`,
      sol: [`${p}\\cos\\theta = ${q === 1 ? '1 + \\cos\\theta' : `${q}(1 + \\cos\\theta)`} \\Rightarrow ${fmvC_(p - q, '\\cos\\theta')} = ${q}`, `\\cos\\theta = ${F(q, p - q)},\\ \\theta = ${EL.sig(T, 4)}`, `r = ${p} \\times ${F(q, p - q)} = ${F(p * q, p - q)}`] };
  };
  /* fm-hyper: a cosh x + b sinh x = c, each giving two rational values of e^x; a fraction n/d with d ≤ 5; ln(n/d) as TeX */
  const fmhEq_ = [[4, -1, 8], [4, 1, 8], [5, -2, 11], [5, -1, 7], [5, 1, 7], [6, -2, 9], [6, 2, 9], [7, -5, 5], [7, -3, 11], [7, -2, 9], [7, -1, 8], [7, 1, 8], [7, 2, 9], [7, 3, 11], [7, 5, 5], [8, -7, 4],
    [8, -4, 7], [8, 1, 12], [8, 4, 7], [8, 7, 4], [9, -7, 6], [9, -6, 7], [9, -3, 11], [9, -1, 12], [9, 1, 12], [9, 3, 11], [9, 6, 7], [9, 7, 6], [3, -1, 3], [5, -1, 5], [3, 1, 3], [4, -2, 4]];
  const fmhRat_ = (v) => { for (let d = 1; d <= 5; d++) { const n = Math.round(v * d); if (Math.abs(n - v * d) < 1e-9) { const g = EL.gcd(n, d); return [n / g, d / g]; } } return null; };
  const fmhLn_ = (n, d) => { const g = EL.gcd(n, d); n /= g; d /= g; return n === d ? '0' : d === 1 ? `\\ln ${n}` : n === 1 ? `-\\ln ${d}` : `\\ln\\tfrac{${n}}{${d}}`; };
  G['fm-hyper'] = (r) => {
    const t = r.int(0, 6);
    if (t === 0) { const k = r.int(2, 9), x = Math.log(k + Math.sqrt(k * k - 1));
      return { q: `Solve $\\cosh x = ${k}$, giving both answers to 3 s.f.`, how: 'Type both values, separated by a comma.', sf: 3, nums: [x, -x], a: `x = \\pm\\ln(${k} + \\sqrt{${k * k - 1}})`, sol: [`x = \\pm\\operatorname{arcosh} ${k} = \\pm\\ln\\left(${k} + \\sqrt{${k * k - 1}}\\right) = \\pm ${EL.sig(x, 4)}`] }; }
    if (t === 1) {
      if (r() < 0.5) { const c = r.int(1, 3), m = r.int(1, 9), S = m * m + c * c, x = Math.asinh(m / c), lnT = c === 1 ? `\\ln\\left(${m} + \\sqrt{${S}}\\right)` : `\\ln\\left(\\dfrac{${m} + \\sqrt{${S}}}{${c}}\\right)`;
        if (EL.gcd(m, c) !== 1) return G['fm-hyper'](r);
        return { q: `Solve $${c === 1 ? '' : c}\\sinh x = ${m}$, giving your answer to 3 significant figures.`, how: sf3, sf: 3, nums: [x], a: `x = ${lnT} = ${x.toPrecision(3)}`,
          sol: [`\\sinh x = ${F(m, c)}, \\text{ and } \\sinh \\text{ is one-to-one, so there is one solution}`, `x = \\operatorname{arsinh}${F(m, c)} = \\ln\\left(${F(m, c)} + \\sqrt{${F(m * m, c * c)} + 1}\\right)`, `= ${lnT} = ${EL.sig(x, 4)}`] }; }
      const [p, q] = r.pick([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [5, 7]]), x = 0.5 * Math.log((q + p) / (q - p)), Kt = F(q + p, q - p);
      return { q: `Solve $\\tanh x = ${F(p, q)}$, giving your answer in the form $\\tfrac12\\ln k$.`, how: fmvHow_('1/2 ln 3'), sf: 3, nums: [x], a: `x = \\tfrac12\\ln ${Kt}`,
        sol: [`x = \\operatorname{artanh}${F(p, q)} = \\tfrac12\\ln\\left(\\dfrac{1 + ${F(p, q)}}{1 - ${F(p, q)}}\\right)`, `= \\tfrac12\\ln\\left(\\dfrac{${F(q + p, q)}}{${F(q - p, q)}}\\right) = \\tfrac12\\ln ${Kt}`] };
    }
    if (t === 2) {
      if (r() < 0.55) { const n = r.int(2, 9), fn = r.pick(['sinh', 'cosh', 'tanh']), e = `e^{\\ln ${n}}`, ei = `e^{-\\ln ${n}}`, fr = `\\frac{1}{${n}}`;
        const [v, top] = fn === 'sinh' ? [F(n * n - 1, 2 * n), `\\dfrac{${e} - ${ei}}{2} = \\dfrac{${n} - ${fr}}{2}`] : fn === 'cosh' ? [F(n * n + 1, 2 * n), `\\dfrac{${e} + ${ei}}{2} = \\dfrac{${n} + ${fr}}{2}`] : [F(n * n - 1, n * n + 1), `\\dfrac{${e} - ${ei}}{${e} + ${ei}} = \\dfrac{${n} - ${fr}}{${n} + ${fr}}`];
        const num = fn === 'sinh' ? (n * n - 1) / (2 * n) : fn === 'cosh' ? (n * n + 1) / (2 * n) : (n * n - 1) / (n * n + 1);
        return { q: `Find the exact value of $\\${fn}(\\ln ${n})$.`, how: one, nums: [num], a: v, sol: [`\\${fn}(\\ln ${n}) = ${top}`, `= ${v}`] }; }
      const [p, q, h] = r.pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17], [7, 24, 25], [24, 7, 25]]);
      return { q: `Given that $\\sinh x = ${F(p, q)}$, find the exact values of $\\cosh x$ and $\\tanh x$.`, how: 'Type cosh x, then tanh x, separated by a comma. Fractions like 5/4 are fine.', ordered: true, nums: [h / q, p / h], a: `\\cosh x = ${F(h, q)},\\ \\tanh x = ${F(p, h)}`,
        sol: [`\\cosh^2x = 1 + \\sinh^2x = 1 + ${F(p * p, q * q)} = ${F(h * h, q * q)}`, `\\cosh x \\ge 1, \\text{ so } \\cosh x = ${F(h, q)}`, `\\tanh x = \\dfrac{\\sinh x}{\\cosh x} = \\dfrac{${F(p, q)}}{${F(h, q)}} = ${F(p, h)}`] };
    }
    if (t === 3) { const [a, b, c] = r.pick(fmhEq_), A = a + b, B = a - b, D = Math.sqrt(c * c - a * a + b * b), [n1, d1] = fmhRat_((c + D) / A), [n2, d2] = fmhRat_((c - D) / A), k = A / (d1 * d2);
      const fac = (n, d) => `(${fmvC_(d, 'u')} - ${n})`, eq = `${a}\\cosh x ${b < 0 ? '-' : '+'} ${fmvC_(Math.abs(b), '\\sinh x')} = ${c}`;
      return { q: `Solve $${eq}$, giving your answers in terms of natural logarithms.`, how: 'Type both values separated by a comma, exactly (such as ln 2, -ln 3) or to 3 significant figures.', sf: 3, nums: [Math.log(n1 / d1), Math.log(n2 / d2)], a: `x = ${fmhLn_(n1, d1)},\\ x = ${fmhLn_(n2, d2)}`,
        sol: [`${a}\\cdot\\dfrac{e^x + e^{-x}}{2} ${b < 0 ? '-' : '+'} ${Math.abs(b) === 1 ? '' : Math.abs(b) + '\\cdot'}\\dfrac{e^x - e^{-x}}{2} = ${c}`, `${fmvC_(A, 'e^x')} + ${fmvC_(B, 'e^{-x}')} = ${2 * c}`, `\\text{Multiply by } e^x \\text{ and let } u = e^x: \\ ${P([A, -2 * c, B], 'u')} = 0`,
          `${k === 1 ? '' : k}${fac(n1, d1)}${fac(n2, d2)} = 0, \\text{ so } e^x = ${F(n1, d1)} \\text{ or } e^x = ${F(n2, d2)}`, `x = ${fmhLn_(n1, d1)} \\text{ or } x = ${fmhLn_(n2, d2)}`] }; }
    if (t === 4) { const f = r.int(0, 4), k = r.int(2, 4);
      if (f === 0) { const A = r.int(1, 4), B = r.int(1, 4), m = r.int(2, 4), y = `${fmvC_(A, `\\sinh ${k}x`)} + ${fmvC_(B, `\\cosh ${m}x`)}`;
        return { q: `Differentiate $y = ${y}$.`, how: ex(), expr: `${A * k}cosh(${k}x)+${B * m}sinh(${m}x)`, a: `${A * k}\\cosh(${k}x) + ${B * m}\\sinh(${m}x)`,
          sol: [`\\dfrac{d}{dx}\\sinh ${k}x = ${k}\\cosh ${k}x, \\quad \\dfrac{d}{dx}\\cosh ${m}x = ${m}\\sinh ${m}x`, `\\dfrac{dy}{dx} = ${A * k}\\cosh ${k}x + ${B * m}\\sinh ${m}x`] }; }
      if (f === 1) return { q: `Differentiate $y = x^2\\cosh ${k}x$.`, how: ex(), expr: `2x*cosh(${k}x)+${k}x^2*sinh(${k}x)`, a: `2x\\cosh(${k}x) + ${k}x^2\\sinh(${k}x)`,
        sol: [`\\text{Product rule with } u = x^2,\\ v = \\cosh ${k}x`, `\\dfrac{dy}{dx} = 2x\\cosh ${k}x + x^2 \\cdot ${k}\\sinh ${k}x`, `= 2x\\cosh ${k}x + ${k}x^2\\sinh ${k}x`] };
      if (f === 2) { const kk = k - 1, kx = fmvC_(kk, 'x');
        return { q: `Differentiate $y = \\ln(\\cosh ${kx})$.`, how: ex(), expr: `${kk}tanh(${kk}x)`, a: `${kk === 1 ? '' : kk}\\tanh(${kx})`,
          sol: [`\\dfrac{dy}{dx} = \\dfrac{1}{\\cosh ${kx}} \\times ${kk === 1 ? '\\sinh x' : `${kk}\\sinh ${kx}`}`, `= ${kk === 1 ? '' : kk}\\tanh ${kx}`] }; }
      if (f === 3) { const kk = k - 1, kx = fmvC_(kk, 'x');
        return { q: `Differentiate $y = e^{${kx}}\\sinh x$.`, how: ex(), expr: `e^(${kk}x)*(${kk}sinh(x)+cosh(x))`, a: `e^{${kx}}\\left(${fmvC_(kk, '\\sinh(x)')} + \\cosh(x)\\right)`,
          sol: [`\\text{Product rule with } u = e^{${kx}},\\ v = \\sinh x`, `\\dfrac{dy}{dx} = ${fmvC_(kk, `e^{${kx}}`)}\\sinh x + e^{${kx}}\\cosh x`, `= e^{${kx}}\\left(${fmvC_(kk, '\\sinh x')} + \\cosh x\\right)`] }; }
      const kk = k - 1, kx = fmvC_(kk, 'x');
      return { q: `Differentiate $y = \\sinh^2 ${kx}$.`, how: ex(), expr: `${2 * kk}sinh(${kk}x)cosh(${kk}x)`, a: `${kk === 1 ? '' : kk}\\sinh(${2 * kk}x)`,
        sol: [`\\text{Chain rule: } \\dfrac{dy}{dx} = 2\\sinh ${kx} \\times ${kk === 1 ? '\\cosh x' : `${kk}\\cosh ${kx}`}`, `= ${2 * kk}\\sinh ${kx}\\cosh ${kx}`, `= ${kk === 1 ? '' : kk}\\sinh ${2 * kk}x, \\text{ since } \\sinh 2u = 2\\sinh u\\cosh u`] };
    }
    if (t === 5) { const [p, q, h] = r.pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17]]), m = r.int(1, 2), M = m * q;
      if (r() < 0.5) return { q: `Find the exact value of $\\displaystyle\\int_0^{${m * p}} \\frac{1}{\\sqrt{x^2 + ${M * M}}}\\,dx$.`, how: fmvHow_('ln 2'), sf: 3, nums: [Math.log((p + h) / q)], a: fmhLn_(p + h, q),
        sol: [`\\int \\dfrac{1}{\\sqrt{x^2 + ${M}^2}}\\,dx = \\operatorname{arsinh}\\dfrac{x}{${M}}`, `= \\operatorname{arsinh}${F(p, q)} - 0 = \\ln\\left(${F(p, q)} + \\sqrt{${F(p * p, q * q)} + 1}\\right)`, `= \\ln\\left(${F(p, q)} + ${F(h, q)}\\right) = ${fmhLn_(p + h, q)}`] };
      return { q: `Find the exact value of $\\displaystyle\\int_{${M}}^{${m * h}} \\frac{1}{\\sqrt{x^2 - ${M * M}}}\\,dx$.`, how: fmvHow_('ln 2'), sf: 3, nums: [Math.log((h + p) / q)], a: fmhLn_(h + p, q),
        sol: [`\\int \\dfrac{1}{\\sqrt{x^2 - ${M}^2}}\\,dx = \\operatorname{arcosh}\\dfrac{x}{${M}}`, `= \\operatorname{arcosh}${F(h, q)} - \\operatorname{arcosh}1 = \\ln\\left(${F(h, q)} + \\sqrt{${F(h * h, q * q)} - 1}\\right) - 0`, `= \\ln\\left(${F(h, q)} + ${F(p, q)}\\right) = ${fmhLn_(h + p, q)}`] }; }
    const k = r.int(1, 2), n = k === 1 ? r.int(2, 5) : r.int(2, 3), N = n ** k, kx = fmvC_(k, 'x'), kl = k === 1 ? `\\ln ${n}` : `2\\ln ${n}`;
    if (r() < 0.5) return { q: `Find the gradient of the curve $y = \\tanh ${kx}$ at the point where $x = \\ln ${n}$.`, how: one, nums: [(4 * k * N * N) / (N * N + 1) ** 2], a: F(4 * k * N * N, (N * N + 1) ** 2),
      sol: [`\\dfrac{dy}{dx} = ${k === 1 ? '' : k}\\operatorname{sech}^2 ${kx}`, `\\cosh(${kl}) = ${k === 1 ? '' : `\\cosh(\\ln ${N}) = `}\\tfrac12\\left(${N} + \\tfrac{1}{${N}}\\right) = ${F(N * N + 1, 2 * N)}`, `\\dfrac{dy}{dx} = ${k === 1 ? '' : `${k} \\times `}\\left(${F(2 * N, N * N + 1)}\\right)^2 = ${F(4 * k * N * N, (N * N + 1) ** 2)}`] };
    const cosh = r() < 0.5, v = cosh ? F(N * N - 1, 2 * k * N) : F((N - 1) ** 2, 2 * k * N), val = cosh ? (N * N - 1) / (2 * k * N) : (N - 1) ** 2 / (2 * k * N), co = k === 1 ? '' : '\\tfrac12';
    return { q: `Find the exact value of $\\displaystyle\\int_0^{\\ln ${n}} \\${cosh ? 'cosh' : 'sinh'} ${kx}\\,dx$.`, how: one, nums: [val], a: v,
      sol: [`\\int \\${cosh ? 'cosh' : 'sinh'} ${kx}\\,dx = ${co}\\${cosh ? 'sinh' : 'cosh'} ${kx}`, cosh ? `= ${co}\\sinh(${kl}) - 0 = ${co}\\cdot\\tfrac12\\left(${N} - \\tfrac{1}{${N}}\\right)`.replace('\\cdot', k === 1 ? '' : '\\cdot') : `= ${co}\\left(\\cosh(${kl}) - \\cosh 0\\right) = ${co}\\left(\\tfrac12\\left(${N} + \\tfrac{1}{${N}}\\right) - 1\\right)`, `= ${v}`] };
  };
  G['fm-de'] = (r) => {
    const p = r.nz(-5, 4), q = r.nz(-5, 4); if (p === q) return G['fm-de'](r);
    return { q: `Find the roots of the auxiliary equation for $y'' ${-(p + q) < 0 ? '-' : '+'} ${Math.abs(p + q)}y' ${p * q < 0 ? '-' : '+'} ${Math.abs(p * q)}y = 0$.`, how: nums, nums: [p, q], a: `m = ${p},\\ ${q}`, sol: [`m^2 ${-(p + q) < 0 ? '-' : '+'} ${Math.abs(p + q)}m ${p * q < 0 ? '-' : '+'} ${Math.abs(p * q)} = 0`, `(m - ${p})(m - ${q}) = 0`, `y = Ae^{${p}x} + Be^{${q}x}`] };
  };
  /* fp1-tform: values of t = tan(θ/2) as p/q, a coefficient without a written 1, and expressions written in t */
  const fpTform_T = [[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [2, 1], [3, 1], [3, 2], [5, 2], [4, 3], [5, 3], [1, 6], [5, 6], [1, 7], [3, 7]];
  const fpTform_co = (v, s) => (v === 1 ? s : v === -1 ? '-' + s : v + s);
  const fpTform_lin = (a, b) => `${fpTform_co(a, 't')} ${b < 0 ? '-' : '+'} ${Math.abs(b)}`;
  const fpTform_rt = (n) => (Number.isInteger(Math.sqrt(n)) ? String(Math.sqrt(n)) : `\\sqrt{${n}}`);
  const fpTform_ID = [
    ['\\dfrac{1 - \\cos\\theta}{\\sin\\theta}', 't', 't', ['\\dfrac{(1 + t^2) - (1 - t^2)}{2t} = \\dfrac{2t^2}{2t}']],
    ['\\dfrac{1 + \\cos\\theta}{\\sin\\theta}', '1/t', '\\dfrac{1}{t}', ['\\dfrac{(1 + t^2) + (1 - t^2)}{2t} = \\dfrac{2}{2t}']],
    ['\\dfrac{\\sin\\theta}{1 + \\cos\\theta}', 't', 't', ['\\dfrac{2t}{(1 + t^2) + (1 - t^2)} = \\dfrac{2t}{2}']],
    ['\\dfrac{1 - \\cos\\theta}{1 + \\cos\\theta}', 't^2', 't^2', ['\\dfrac{(1 + t^2) - (1 - t^2)}{(1 + t^2) + (1 - t^2)} = \\dfrac{2t^2}{2}']],
    ['\\sec\\theta + \\tan\\theta', '(1+t)/(1-t)', '\\dfrac{1 + t}{1 - t}', ['\\dfrac{1 + \\sin\\theta}{\\cos\\theta} = \\dfrac{(1 + t^2) + 2t}{1 - t^2}', '= \\dfrac{(1 + t)^2}{(1 - t)(1 + t)}']],
    ['\\sec\\theta - \\tan\\theta', '(1-t)/(1+t)', '\\dfrac{1 - t}{1 + t}', ['\\dfrac{1 - \\sin\\theta}{\\cos\\theta} = \\dfrac{(1 + t^2) - 2t}{1 - t^2}', '= \\dfrac{(1 - t)^2}{(1 - t)(1 + t)}']],
    ['\\operatorname{cosec}\\theta + \\cot\\theta', '1/t', '\\dfrac{1}{t}', ['\\dfrac{1 + \\cos\\theta}{\\sin\\theta} = \\dfrac{(1 + t^2) + (1 - t^2)}{2t} = \\dfrac{2}{2t}']],
    ['\\operatorname{cosec}\\theta - \\cot\\theta', 't', 't', ['\\dfrac{1 - \\cos\\theta}{\\sin\\theta} = \\dfrac{(1 + t^2) - (1 - t^2)}{2t} = \\dfrac{2t^2}{2t}']],
    ['\\dfrac{\\cos\\theta}{1 + \\sin\\theta}', '(1-t)/(1+t)', '\\dfrac{1 - t}{1 + t}', ['\\dfrac{1 - t^2}{(1 + t^2) + 2t} = \\dfrac{(1 - t)(1 + t)}{(1 + t)^2}']],
    ['\\dfrac{1 + \\sin\\theta}{1 - \\sin\\theta}', '((1+t)/(1-t))^2', '\\dfrac{(1 + t)^2}{(1 - t)^2}', ['\\dfrac{(1 + t^2) + 2t}{(1 + t^2) - 2t} = \\dfrac{(1 + t)^2}{(1 - t)^2}']]
  ];
  G['fp1-tform'] = (r) => {
    const fam = r.int(0, 5);
    if (fam === 1) {
      /* exact sin, cos or tan from t = p/q */
      const [p, q] = r.pick(fpTform_T), fn = r.pick(['sin', 'cos', 'tan']), T = F(p, q), S = p * p + q * q;
      let [n, d, f] = fn === 'sin' ? [2 * p * q, S, '\\dfrac{2t}{1 + t^2}'] : fn === 'cos' ? [q * q - p * p, S, '\\dfrac{1 - t^2}{1 + t^2}'] : [2 * p * q, q * q - p * p, '\\dfrac{2t}{1 - t^2}'];
      if (d < 0) { n = -n; d = -d; }
      const top = fn === 'cos' ? `1 - \\left(${T}\\right)^2` : `2 \\times ${T}`, bot = `${fn === 'tan' ? '1 -' : '1 +'} \\left(${T}\\right)^2`;
      return { q: `Given that $\\tan\\frac{\\theta}{2} = ${T}$, use the $t$-formulae to find the exact value of $\\${fn}\\theta$.`, how: one, nums: [n / d], a: F(n, d),
        sol: [`\\${fn}\\theta = ${f}, \\quad t = ${T}`, `= \\dfrac{${top}}{${bot}}`, q === 1 ? `= ${F(n, d)}` : `\\text{Multiply top and bottom by } ${q * q}: \\ \\dfrac{${n}}{${d}}${EL.gcd(n, d) > 1 ? ` = ${F(n, d)}` : ''}`] };
    }
    if (fam === 2) {
      /* back from cos θ or tan θ to t */
      const [p, q] = r.pick(fpTform_T);
      if (p > q || r() < 0.5) {
        const g = EL.gcd(q * q - p * p, q * q + p * p), A = (q * q - p * p) / g, B = (q * q + p * p) / g;
        return { q: `Given that $\\cos\\theta = ${F(A, B)}$ and $0 < \\theta < \\pi$, use the $t$-formula for $\\cos\\theta$ to find the exact value of $\\tan\\frac{\\theta}{2}$.`, how: one, nums: [p / q], a: F(p, q),
          sol: [`\\dfrac{1 - t^2}{1 + t^2} = ${F(A, B)}`, `${B}(1 - t^2) = ${A < 0 ? `-${fpTform_co(-A, '(1 + t^2)')}` : fpTform_co(A, '(1 + t^2)')} \\Rightarrow ${fpTform_co(B + A, 't^2')} = ${B - A}`, `t^2 = ${F(B - A, B + A)}`, `0 < \\tfrac{\\theta}{2} < \\tfrac{\\pi}{2} \\text{, so } t > 0: \\ t = ${F(p, q)}`] };
      }
      const g = EL.gcd(2 * p * q, q * q - p * p), m = (2 * p * q) / g, n = (q * q - p * p) / g;
      return { q: `Given that $\\tan\\theta = ${F(m, n)}$ and $0 < \\theta < \\tfrac{\\pi}{2}$, use the $t$-formula for $\\tan\\theta$ to find the exact value of $\\tan\\frac{\\theta}{2}$.`, how: one, nums: [p / q], a: F(p, q),
        sol: [`\\dfrac{2t}{1 - t^2} = ${F(m, n)} \\Rightarrow ${2 * n}t = ${fpTform_co(m, '(1 - t^2)')}`, `${fpTform_co(m, 't^2')} + ${2 * n}t - ${m} = 0`, `(${fpTform_lin(q, -p)})(${fpTform_lin(p, q)}) = 0`, `0 < \\tfrac{\\theta}{2} < \\tfrac{\\pi}{4} \\text{, so } t > 0: \\ t = ${F(p, q)}`] };
    }
    if (fam === 3) {
      /* a cos θ + b sin θ = c through a quadratic in t, with θ = π checked on its own */
      let a, b, c, D;
      do { a = r.nz(-5, 5); b = r.nz(-5, 5); c = r() < 0.3 ? -a : r.int(-5, 5); D = a * a + b * b - c * c; } while (D < 0);
      const A2 = a + c, C0 = c - a, sD = Math.sqrt(D), ex = Number.isInteger(sD), sgn = A2 < 0 ? -1 : 1;
      let ts = A2 === 0 ? [C0 / (2 * b)] : [(b + sD) / A2, (b - sD) / A2];
      ts = ts.filter((t, i) => ts.findIndex((u) => Math.abs(u - t) < 1e-12) === i);
      const th = ts.map((t) => { const v = 2 * Math.atan(t); return v < -1e-12 ? v + 2 * Math.PI : Math.abs(v) < 1e-12 ? 0 : v; });
      if (A2 === 0) th.push(Math.PI);
      th.sort((x, y) => x - y);
      const lhs = ex2([a, '\\cos\\theta'], [b, '\\sin\\theta']), show = (v) => (v === 0 ? '0' : v === Math.PI ? '\\pi' : v.toPrecision(3));
      const tTeX = A2 === 0 ? `t = ${F(C0, 2 * b)}` : ex ? `t = ${[...new Set([F(b + sD, A2), F(b - sD, A2)])].join(',\\ ')}` : `t = \\dfrac{${2 * b * sgn} \\pm \\sqrt{${4 * D}}}{${2 * A2 * sgn}} = ${ts.map((t) => rd(t, 4)).join(',\\ ')}`;
      return { q: `Use the substitution $t = \\tan\\frac{\\theta}{2}$ to solve $${lhs} = ${c}$ for $0 \\le \\theta < 2\\pi$. Give your answers in radians to 3 significant figures.`, how: 'Type every solution in radians, to 3 s.f., separated by commas.', sf: 3, nums: th, tol: 0.005, a: `\\theta = ${th.map(show).join(',\\ ')}`,
        sol: [`${fpTform_co(a, '(1 - t^2)')} ${b < 0 ? '-' : '+'} ${2 * Math.abs(b)}t = ${c === 0 ? '0' : fpTform_co(c, '(1 + t^2)')}`, `${ex2([A2 * sgn, 't^2'], [-2 * b * sgn, 't'], [C0 * sgn, ''])} = 0`, tTeX,
          `\\theta = 2\\arctan t${ts.some((t) => t < 0) ? ' \\text{ (add } 2\\pi \\text{ to a negative angle)}' : ''}: \\ \\theta = ${th.filter((v) => A2 !== 0 || v !== Math.PI).map(show).join(',\\ ')}`,
          A2 === 0 ? `\\theta = \\pi: \\ ${-a} = ${c} \\text{, so } \\theta = \\pi \\text{ is a solution too}` : `\\theta = \\pi: \\ ${-a} \\ne ${c} \\text{, so it is not a solution}`] };
    }
    if (fam === 4) {
      /* write an expression in t */
      const [X, e, A, mid] = r.pick(fpTform_ID);
      return { q: `Given that $t = \\tan\\frac{\\theta}{2}$, express $${X}$ in terms of $t$, in its simplest form.`, how: ex('t'), expr: e, vars: ['t'], a: A,
        sol: [`\\sin\\theta = \\dfrac{2t}{1 + t^2},\\ \\cos\\theta = \\dfrac{1 - t^2}{1 + t^2} \\text{; multiply top and bottom by } 1 + t^2`, `${X} = ${mid[0]}`].concat(mid.slice(1), [`= ${A}`]) };
    }
    if (fam === 5) {
      /* the Weierstrass substitution in a definite integral */
      const a = r.int(2, 6), b = r.nz(1 - a, a - 1), sin = r() < 0.5, R = a * a - b * b, rt = fpTform_rt(R);
      const v = sin ? (2 / Math.sqrt(R)) * (Math.atan((a + b) / Math.sqrt(R)) - Math.atan(b / Math.sqrt(R))) : (2 / Math.sqrt(R)) * Math.atan(Math.sqrt((a - b) / (a + b)));
      const f = sin ? '\\sin' : '\\cos', k2 = Number.isInteger(Math.sqrt(R)) ? F(2, Math.sqrt(R)) : `\\dfrac{2}{${rt}}`, den = sin ? ex2([a, 't^2'], [2 * b, 't'], [a, '']) : ex2([a + b, ''], [a - b, 't^2']);
      return { q: `Use the substitution $t = \\tan\\frac{x}{2}$ to evaluate $\\displaystyle\\int_0^{\\pi/2} \\dfrac{1}{${a} ${b < 0 ? '-' : '+'} ${fpTform_co(Math.abs(b), f)} x}\\,dx$, giving your answer to 3 significant figures.`, how: sf3, sf: 3, nums: [v], tol: 0.005, a: v.toPrecision(3),
        sol: [`dx = \\dfrac{2}{1 + t^2}\\,dt, \\text{ and } x = 0 \\to \\tfrac{\\pi}{2} \\text{ gives } t = 0 \\to 1`,
          `${a} ${b < 0 ? '-' : '+'} ${Math.abs(b) === 1 ? '' : Math.abs(b) + ' \\cdot '}${sin ? '\\dfrac{2t}{1 + t^2}' : '\\dfrac{1 - t^2}{1 + t^2}'} = \\dfrac{${den}}{1 + t^2}`,
          `\\text{So the integral is } \\displaystyle\\int_0^1 \\dfrac{2}{${den}}\\,dt`,
          sin ? `= \\left[${k2}\\arctan\\dfrac{${fpTform_co(a, 't')} ${b < 0 ? '-' : '+'} ${Math.abs(b)}}{${rt}}\\right]_0^1` : `= \\left[${k2}\\arctan\\left(t\\sqrt{${F(a - b, a + b)}}\\right)\\right]_0^1`,
          `= ${v.toPrecision(3)}`] };
    }
    const t = r.int(1, 9) / r.pick([1, 2, 4, 5, 10]), s = (2 * t) / (1 + t * t);
    return { q: `If $t = \\tan\\frac{\\theta}{2} = ${rd(t, 4)}$, find $\\sin\\theta$ (3 s.f.).`, how: sf3, sf: 3, nums: [s], tol: 0.005, a: s.toPrecision(3),
      sol: [`\\sin\\theta = \\dfrac{2t}{1 + t^2}`, `= \\dfrac{2 \\times ${rd(t, 4)}}{1 + ${rd(t, 4)}^2} = \\dfrac{${rd(2 * t, 4)}}{${rd(1 + t * t, 4)}}`, `= ${s.toPrecision(3)}`] };
  };
  G['fp2-number'] = (r) => {
    const a = r.int(30, 400), b = r.int(20, 300);
    return { q: `Use Euclid’s algorithm to find $\\gcd(${a}, ${b})$.`, how: one, nums: [EL.gcd(a, b)], a: String(EL.gcd(a, b)), sol: [`\\text{Repeat } a = qb + r \\text{ with } (a, b) \\to (b, r) \\text{ until } r = 0`] };
  };
  /* fs1-poisson helpers: P(X = k) and P(X ≤ k) for Po(l), and a probability to 4 d.p. */
  const fpP_ = (l, k) => { let v = Math.exp(-l); for (let i = 1; i <= k; i++) v *= l / i; return v; };
  const fpC_ = (l, k) => { let s = 0; for (let i = 0; i <= k; i++) s += fpP_(l, i); return s; };
  const fp4_ = (v) => rd(v, 4).toFixed(4);
  const fpOk_ = (v) => v > 0.0006 && v < 0.9994;
  const fpQ_ = (v, sol, q) => ({ q, how: dp(4), dp: 4, nums: [v], tol: 6e-5, a: fp4_(v), sol });
  G['fs1-poisson'] = (r) => {
    const kind = r.int(0, 8), L = [1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5, 5.5, 6, 7, 8];
    if (kind === 1) { /* P(X ≤ k) */
      const l = r.pick(L), k = r.int(1, 8), v = fpC_(l, k); if (!fpOk_(v)) return G['fs1-poisson'](r);
      return fpQ_(v, [`P(X \\le ${k}) = \\displaystyle\\sum_{x = 0}^{${k}} \\dfrac{e^{-${l}}(${l})^x}{x!}`, `= ${fp4_(v)}`], `$X \\sim \\text{Po}(${l})$. Find $P(X \\le ${k})$, to 4 decimal places.`);
    }
    if (kind === 2) { /* P(X ≥ k) and P(X > k) */
      const l = r.pick(L), k = r.int(1, 8), strict = r() < 0.4, lo = strict ? k : k - 1, v = 1 - fpC_(l, lo); if (!fpOk_(v)) return G['fs1-poisson'](r);
      return fpQ_(v, [`P(X ${strict ? '>' : '\\ge'} ${k}) = 1 - P(X \\le ${lo})`, `= 1 - ${fp4_(fpC_(l, lo))} = ${fp4_(v)}`], `$X \\sim \\text{Po}(${l})$. Find $P(X ${strict ? '>' : '\\ge'} ${k})$, to 4 decimal places.`);
    }
    if (kind === 3) { /* between two values */
      const l = r.pick(L), a = r.int(1, 5), b = a + r.int(1, 5), ls = r() < 0.5, lo = ls ? a : a - 1, v = fpC_(l, b) - fpC_(l, lo);
      if (!fpOk_(v)) return G['fs1-poisson'](r);
      return fpQ_(v, [`P(${a} ${ls ? '<' : '\\le'} X \\le ${b}) = P(X \\le ${b}) - P(X \\le ${lo})`, `= ${fp4_(fpC_(l, b))} - ${fp4_(fpC_(l, lo))} = ${fp4_(v)}`], `$X \\sim \\text{Po}(${l})$. Find $P(${a} ${ls ? '<' : '\\le'} X \\le ${b})$, to 4 decimal places.`);
    }
    if (kind === 4) { /* scale the rate to the interval */
      const [what, per, unit, mults, noun] = r.pick([['Calls arrive at a call centre', 'hour', 'hours', [2, 3, 0.5], 'calls'], ['Emails arrive in an inbox', 'hour', 'hours', [2, 4, 0.5], 'emails'], ['Flaws occur in a roll of cloth', 'metre', 'metres', [2, 3, 5], 'flaws'], ['Cars pass a checkpoint', 'minute', 'minutes', [2, 3, 5], 'cars'], ['Typing errors occur in a report', 'page', 'pages', [2, 3, 4], 'typing errors']]);
      const rate = r.pick([0.5, 1, 1.5, 2, 2.5, 3]), m = r.pick(mults), l = rd(rate * m, 4), w = r.int(0, 2), k = r.int(1, 6);
      const one1 = noun.replace(/s$/, ''), nk = k === 1 ? one1 : noun, ask = w === 0 ? `exactly $${k}$ ${nk}` : w === 1 ? `at most $${k}$ ${nk}` : `at least one ${one1}`;
      const v = w === 0 ? fpP_(l, k) : w === 1 ? fpC_(l, k) : 1 - fpP_(l, 0); if (!fpOk_(v)) return G['fs1-poisson'](r);
      const n = m === 0.5 ? (per === 'hour' ? '30 minutes' : 'half a ' + per) : `${m} ${unit}`;
      return fpQ_(v, [`\\text{Rate } ${rate} \\text{ per ${per}, so in ${n}: } X \\sim \\text{Po}(${l})`, w === 0 ? `P(X = ${k}) = \\dfrac{e^{-${l}}(${l})^{${k}}}{${k}!}` : w === 1 ? `P(X \\le ${k}) = \\displaystyle\\sum_{x = 0}^{${k}} \\dfrac{e^{-${l}}(${l})^x}{x!}` : `P(X \\ge 1) = 1 - P(X = 0) = 1 - e^{-${l}}`, `= ${fp4_(v)}`],
        `${what} at random, at an average rate of $${rate}$ per ${per}. Find the probability of ${ask} in ${n}, to 4 decimal places.`);
    }
    if (kind === 5) { /* adding independent Poisson variables */
      const a = r.pick([0.5, 1, 1.5, 2, 2.5, 3]), b = r.pick([0.5, 1, 1.5, 2, 3, 3.5]), l = rd(a + b, 2), k = r.int(1, 6), le = r() < 0.5, v = le ? fpC_(l, k) : fpP_(l, k);
      if (!fpOk_(v)) return G['fs1-poisson'](r);
      return fpQ_(v, [`X + Y \\sim \\text{Po}(${a} + ${b}) = \\text{Po}(${l})`, le ? `P(X + Y \\le ${k}) = \\displaystyle\\sum_{x = 0}^{${k}} \\dfrac{e^{-${l}}(${l})^x}{x!}` : `P(X + Y = ${k}) = \\dfrac{e^{-${l}}(${l})^{${k}}}{${k}!}`, `= ${fp4_(v)}`],
        `$X \\sim \\text{Po}(${a})$ and $Y \\sim \\text{Po}(${b})$ are independent. Find $P(X + Y ${le ? '\\le' : '='} ${k})$, to 4 decimal places.`);
    }
    if (kind === 6) { /* the Poisson approximation to the binomial */
      const n = r.pick([100, 150, 200, 250, 300, 400, 500]), p = r.pick([0.005, 0.01, 0.015, 0.02]), l = rd(n * p, 4); if (l > 8) return G['fs1-poisson'](r);
      const k = r.int(0, 5), le = r() < 0.6, v = le ? fpC_(l, k) : fpP_(l, k); if (!fpOk_(v)) return G['fs1-poisson'](r);
      return fpQ_(v, [`n \\text{ is large and } p \\text{ is small, so } X \\approx \\text{Po}(${n} \\times ${p}) = \\text{Po}(${l})`, le ? `P(X \\le ${k}) \\approx \\displaystyle\\sum_{x = 0}^{${k}} \\dfrac{e^{-${l}}(${l})^x}{x!}` : `P(X = ${k}) \\approx \\dfrac{e^{-${l}}(${l})^{${k}}}{${k}!}`, `= ${fp4_(v)}`],
        `$X \\sim B(${n}, ${p})$. Use a suitable Poisson approximation to estimate $P(X ${le ? '\\le' : '='} ${k})$, to 4 decimal places.`);
    }
    if (kind === 7) { /* finding λ */
      if (r() < 0.5) { const n = r.int(1, 6);
        return { q: `$X \\sim \\text{Po}(\\lambda)$ and $P(X = ${n}) = P(X = ${n + 1})$. Find $\\lambda$.`, how: one, nums: [n + 1], a: `\\lambda = ${n + 1}`,
          sol: [`\\dfrac{e^{-\\lambda}\\lambda^{${n}}}{${n}!} = \\dfrac{e^{-\\lambda}\\lambda^{${n + 1}}}{${n + 1}!}`, `1 = \\dfrac{\\lambda}{${n + 1}}`, `\\lambda = ${n + 1}`] }; }
      const p0 = r.pick([0.05, 0.1, 0.15, 0.2, 0.25, 0.3, 0.4, 0.45]), l = -Math.log(p0);
      return { q: `$X \\sim \\text{Po}(\\lambda)$ and $P(X = 0) = ${p0}$. Find $\\lambda$, to 3 significant figures.`, how: sf3, sf: 3, nums: [l], tol: 0.005, a: `\\lambda = ${EL.sig(l, 3)}`,
        sol: [`P(X = 0) = e^{-\\lambda} = ${p0}`, `\\lambda = -\\ln ${p0} = ${EL.sig(l, 4)}`] };
    }
    if (kind === 8) { /* a Poisson probability inside a binomial one */
      const l = r.pick([0.5, 1, 1.5, 2, 2.5]), d = r.pick([5, 6, 7]), j = r.int(1, 3), p = fpP_(l, 0), v = C(d, j) * p ** j * (1 - p) ** (d - j);
      if (!fpOk_(v)) return G['fs1-poisson'](r);
      return fpQ_(v, [`P(\\text{no faults on a day}) = e^{-${l}} = ${rd(p, 5)}`, `Y \\sim B(${d}, ${rd(p, 5)})`, `P(Y = ${j}) = \\dbinom{${d}}{${j}}(${rd(p, 5)})^{${j}}(${rd(1 - p, 5)})^{${d - j}} = ${fp4_(v)}`],
        `The number of faults reported on a computer network each day follows $\\text{Po}(${l})$. Find the probability that, in a period of $${d}$ days, there are exactly $${j}$ days with no faults, to 4 decimal places.`);
    }
    const l = r.pick(L), k = r.int(0, 6), v = fpP_(l, k); if (!fpOk_(v)) return G['fs1-poisson'](r);
    return { q: `$X \\sim \\text{Po}(${l})$. Find $P(X = ${k})$ to 4 decimal places.`, how: dp(4), dp: 4, nums: [v], tol: 6e-5, a: fp4_(v), sol: [`\\dfrac{e^{-${l}}(${l})^{${k}}}{${k}!} = ${rd(v, 5)}`] };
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
  /* ma-trigfun: sec, cosec and cot, their graphs, the identities with sec^2 and cosec^2, and the inverse functions */
  const maTfSurd = (v) => { const t = [[0, '0'], [0.5, '\\tfrac12'], [Math.SQRT1_2, '\\tfrac{\\sqrt2}{2}'], [Math.sqrt(3) / 2, '\\tfrac{\\sqrt3}{2}'], [1, '1'], [2, '2'], [Math.SQRT2, '\\sqrt2'], [2 / Math.sqrt(3), '\\tfrac{2\\sqrt3}{3}'], [Math.sqrt(3), '\\sqrt3'], [1 / Math.sqrt(3), '\\tfrac{\\sqrt3}{3}']].find((e) => Math.abs(Math.abs(v) - e[0]) < 1e-9);
    return t ? (v < 0 && t[0] ? '-' : '') + t[1] : String(v); };
  /* k pi / d in its simplest form */
  const maTfPi = (k, d) => { const g = EL.gcd(Math.abs(k), d); k /= g; d /= g; if (k === 0) return '0'; const top = `${k < 0 ? '-' : ''}${Math.abs(k) === 1 ? '' : Math.abs(k)}\\pi`; return d === 1 ? top : `${k < 0 ? '-' : ''}\\tfrac{${Math.abs(k) === 1 ? '' : Math.abs(k)}\\pi}{${d}}`; };
  const maTfDeg = (xs) => xs.map((x) => (Math.abs(x - Math.round(x)) < 1e-6 ? String(Math.round(x)) : rd(x, 1).toFixed(1)) + '^\\circ').join(',\\ ');
  const maTfName = { sec: '\\sec', cosec: '\\operatorname{cosec}', cot: '\\cot', tan: '\\tan' };
  const maTfTriples = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [4, 3, 5], [12, 5, 13], [15, 8, 17], [20, 21, 29]];
  G['ma-trigfun'] = (r) => {
    const m = r.int(0, 6);
    if (m === 1) {
      const fn = r.pick(['sec', 'cosec', 'cot']), d = r.pick([3, 4, 6]), k = r.int(1, 2 * d - 1), x = (k * Math.PI) / d;
      const base = fn === 'sec' ? 'cos' : fn === 'cosec' ? 'sin' : 'tan', bv = fn === 'sec' ? Math.cos(x) : fn === 'cosec' ? Math.sin(x) : Math.tan(x);
      if (Math.abs(bv) < 1e-9 || Math.abs(bv) > 1e6) return G['ma-trigfun'](r);
      const v = 1 / bv, ang = maTfPi(k, d);
      return { q: `Find the exact value of $${maTfName[fn]}\\left(${ang}\\right)$.`, how: one, nums: [v], a: maTfSurd(v),
        sol: [`${maTfName[fn]}\\,x = \\dfrac{1}{\\${base} x}`, `\\${base}\\left(${ang}\\right) = ${maTfSurd(bv)}`, `${maTfName[fn]}\\left(${ang}\\right) = \\dfrac{1}{${maTfSurd(bv)}} = ${maTfSurd(v)}`] };
    }
    if (m === 2) {
      const sec = r() < 0.5, fn = sec ? '\\sec' : '\\operatorname{cosec}', t = sec ? '\\tan' : '\\cot', base = sec ? 'cos' : 'sin', pool = [2, -2, 1, -1, 0, 3, -3];
      const s1 = r.pick(pool.slice(0, 4)); let s2 = r.pick(pool); while (s2 === s1 || s2 === -s1) s2 = r.pick(pool);
      const Bq = -(s1 + s2), Cq = s1 * s2 + 1, rt = (s) => { if (s === 0) return []; const v = 1 / s, a = (sec ? Math.acos(v) : Math.asin(v)) / deg, b = sec ? [a, 360 - a] : [a, 180 - a]; return [...new Set(b.map((x) => +rd(((x % 360) + 360) % 360, 6) || 0))].sort((u, w) => u - w); };
      const xs = [...new Set([s1, s2].flatMap(rt))].sort((p, q) => p - q), exact = xs.every((x) => Math.abs(x - Math.round(x)) < 1e-6);
      const lhs = `${t}^2\\theta${Bq ? ` ${Bq < 0 ? '-' : '+'} ${Math.abs(Bq) === 1 ? '' : Math.abs(Bq)}${fn}\\theta` : ''}${Cq ? ` ${Cq < 0 ? '-' : '+'} ${Math.abs(Cq)}` : ''}`;
      const fac = (s) => (s === 0 ? `${fn}\\theta` : `(${fn}\\theta ${s < 0 ? '+' : '-'} ${Math.abs(s)})`), facs = [s1, s2].sort((p, q) => (p === 0 ? -1 : q === 0 ? 1 : 0)).map(fac).join('');
      const each = [s1, s2].map((s) => (s === 0 ? `${fn}\\theta = 0\\text{: no solutions, since } |${fn}\\theta| \\ge 1` : `${fn}\\theta = ${s} \\Rightarrow \\${base}\\theta = ${F(1, s)}\\text{: } \\theta = ${maTfDeg(rt(s))}`));
      return { q: `Solve $${lhs} = 0$ for $0^\\circ \\le \\theta < 360^\\circ$${exact ? '' : ', giving your answers to 1 decimal place where they are not exact'}.`, how: 'Type every solution in degrees, separated by commas.', nums: xs, ...(exact ? { tol: 0.01 } : { dp: 1 }), a: maTfDeg(xs),
        sol: [`${t}^2\\theta = ${fn}^2\\theta - 1`, `${fn}^2\\theta${Bq ? ` ${Bq < 0 ? '-' : '+'} ${Math.abs(Bq) === 1 ? '' : Math.abs(Bq)}${fn}\\theta` : ''}${s1 * s2 ? ` ${s1 * s2 < 0 ? '-' : '+'} ${Math.abs(s1 * s2)}` : ''} = 0 \\quad\\Rightarrow\\quad ${facs} = 0`].concat(each, [`\\theta = ${maTfDeg(xs)}`]) };
    }
    if (m === 3) {
      const [p, q, h] = r.pick(maTfTriples), Q = r.int(1, 4), sS = Q <= 2 ? 1 : -1, sC = Q === 1 || Q === 4 ? 1 : -1;
      const rng = ['0^\\circ < x < 90^\\circ', '90^\\circ < x < 180^\\circ', '180^\\circ < x < 270^\\circ', '270^\\circ < x < 360^\\circ'][Q - 1];
      if (r() < 0.5) { const want = r.pick(['cot', 'sec']), cot = [sC * q, sS * p], sec = [h, sC * q], ans = want === 'cot' ? cot : sec;
        return { q: `Given that $\\operatorname{cosec} x = ${F(sS * h, p)}$ and $${rng}$, find the exact value of $${maTfName[want]}\\,x$.`, how: one, nums: [ans[0] / ans[1]], a: F(ans[0], ans[1]),
          sol: [`\\cot^2 x = \\operatorname{cosec}^2 x - 1 = \\tfrac{${h * h}}{${p * p}} - 1 = \\tfrac{${q * q}}{${p * p}}`, `\\text{For } ${rng}\\text{, } \\cot x ${sC * sS > 0 ? '> 0' : '< 0'}\\text{, so } \\cot x = ${F(cot[0], cot[1])}`].concat(want === 'sec' ? [`\\cos x = \\cot x \\sin x = ${F(cot[0], cot[1])} \\times ${F(sS * p, h)} = ${F(sC * q, h)}`, `\\sec x = ${F(h, sC * q)}`] : []) }; }
      const tan = [sS * p, sC * q];
      return { q: `Given that $\\sec x = ${F(sC * h, q)}$ and $${rng}$, find the exact value of $\\tan x$.`, how: one, nums: [tan[0] / tan[1]], a: F(tan[0], tan[1]),
        sol: [`\\tan^2 x = \\sec^2 x - 1 = \\tfrac{${h * h}}{${q * q}} - 1 = \\tfrac{${p * p}}{${q * q}}`, `\\text{For } ${rng}\\text{, } \\tan x ${tan[0] * tan[1] > 0 ? '> 0' : '< 0'}`, `\\tan x = ${F(tan[0], tan[1])}`] };
    }
    if (m === 4) {
      const fn = r.pick(['arcsin', 'arccos', 'arctan']), b = fn.slice(3);
      const v = r.pick(fn === 'arctan' ? [1, -1, Math.sqrt(3), -Math.sqrt(3), 1 / Math.sqrt(3), -1 / Math.sqrt(3)] : [0.5, -0.5, Math.SQRT1_2, -Math.SQRT1_2, Math.sqrt(3) / 2, -Math.sqrt(3) / 2, 1, -1]);
      const ans = fn === 'arcsin' ? Math.asin(v) : fn === 'arccos' ? Math.acos(v) : Math.atan(v), ref = Math.abs(fn === 'arcsin' ? Math.asin(v) : fn === 'arccos' ? Math.acos(Math.abs(v)) : Math.atan(v));
      const at = maTfPi(Math.round((ans * 12) / Math.PI), 12), rt = maTfPi(Math.round((ref * 12) / Math.PI), 12), vt = maTfSurd(v);
      const rng = { arcsin: '\\left[-\\tfrac{\\pi}{2}, \\tfrac{\\pi}{2}\\right]', arccos: '[0, \\pi]', arctan: '\\left(-\\tfrac{\\pi}{2}, \\tfrac{\\pi}{2}\\right)' }[fn];
      return { q: `Find the exact value of $\\${fn}\\left(${vt}\\right)$, in radians.`, how: 'Type the angle in radians; pi is fine, e.g. 2pi/3.', nums: [ans], a: at,
        sol: [`\\${fn} \\text{ gives the angle in } ${rng}`, `\\${b}\\left(${rt}\\right) = ${maTfSurd(Math.abs(v))}`].concat(v < 0 ? [fn === 'arccos' ? `\\cos(\\pi - x) = -\\cos x\\text{, so the angle is } \\pi - ${rt}` : `\\${b}(-x) = -\\${b}\\,x\\text{, so the angle is } -${rt}`] : [], [`\\${fn}\\left(${vt}\\right) = ${at}`]) };
    }
    if (m === 5) {
      const [p, q, h] = r.pick(maTfTriples), s = r() < 0.4 ? -1 : 1;
      const [outer, val] = r.pick([['cos', 'arcsin'], ['tan', 'arcsin'], ['sin', 'arccos'], ['tan', 'arccos'], ['sin', 'arctan'], ['cos', 'arctan']]);
      const inner = val === 'arctan' ? [s * p, q] : [s * p, h];
      /* alpha has sin = sp/h (arcsin), cos = sp/h (arccos) or tan = sp/q (arctan); the third side of the triangle is q (or h) */
      const [num, den] = val === 'arcsin' ? (outer === 'cos' ? [q, h] : [s * p, q]) : val === 'arccos' ? (outer === 'sin' ? [q, h] : [s * q, p]) : outer === 'sin' ? [s * p, h] : [q, h];
      const where = val === 'arccos' ? (s < 0 ? '\\tfrac{\\pi}{2} < \\alpha < \\pi' : '0 < \\alpha < \\tfrac{\\pi}{2}') : s < 0 ? '-\\tfrac{\\pi}{2} < \\alpha < 0' : '0 < \\alpha < \\tfrac{\\pi}{2}';
      return { q: `Find the exact value of $\\${outer}\\left(\\${val}\\left(${F(inner[0], inner[1])}\\right)\\right)$.`, how: one, nums: [num / den], a: F(num, den),
        sol: [`\\text{Let } \\alpha = \\${val}\\left(${F(inner[0], inner[1])}\\right)\\text{, so } \\${val.slice(3)}\\alpha = ${F(inner[0], inner[1])} \\text{ and } ${where}`, `\\text{Use a right-angled triangle with sides } ${p}, ${q}, ${h}\\text{, since } ${p}^2 + ${q}^2 = ${h}^2`,
          `\\${outer}\\alpha \\text{ is ${num < 0 ? 'negative' : 'positive'} here, so } \\${outer}\\alpha = ${F(num, den)}`] };
    }
    if (m === 6) {
      const fn = r.pick(['sec', 'cosec']), a = r.int(1, 5), b = r.nz(-6, 6), p = b - a, q = b + a;
      if (r() < 0.4) { const [t, u, v] = r.pick([[[3, 4, 5], 'tan', 'sec'], [[4, 3, 5], 'tan', 'sec'], [[5, 12, 13], 'cot', 'cosec'], [[8, 15, 17], 'cot', 'cosec'], [[12, 5, 13], 'tan', 'sec'], [[7, 24, 25], 'cot', 'cosec']]), [x, y, z] = t;
        return { q: `Given that $${maTfName[u]}\\,\\theta = ${F(x, y)}$, find the exact value of $${maTfName[v]}^2\\theta$.`, how: one, nums: [(z * z) / (y * y)], a: F(z * z, y * y),
          sol: [`${maTfName[v]}^2\\theta = 1 + ${maTfName[u]}^2\\theta`, `= 1 + \\tfrac{${x * x}}{${y * y}} = ${F(z * z, y * y)}`] }; }
      return { q: `The range of $y = ${a === 1 ? '' : a}${maTfName[fn]}\\,x ${b < 0 ? '-' : '+'} ${Math.abs(b)}$ is $y \\le p$ or $y \\ge q$. Find $p$ and $q$.`, how: 'Type p, q separated by a comma.', ordered: true, nums: [p, q], a: `p = ${p},\\ q = ${q}`,
        sol: [`${maTfName[fn]}\\,x \\le -1 \\text{ or } ${maTfName[fn]}\\,x \\ge 1`].concat(a === 1 ? [] : [`${a}${maTfName[fn]}\\,x \\le ${-a} \\text{ or } ${a}${maTfName[fn]}\\,x \\ge ${a}`], [`y \\le ${-a} ${b < 0 ? '-' : '+'} ${Math.abs(b)} = ${p} \\text{ or } y \\ge ${a} ${b < 0 ? '-' : '+'} ${Math.abs(b)} = ${q}`]) };
    }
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
    const t = r.int(0, 7), H = fmvHow_('8pi/3');
    if (t === 0) { const k = r.pick([0.5, 1, 1.5, 2]), a = r.pick([1, 2, 0.5]), v = (Math.PI * (Math.exp(2 * k * a) - 1)) / (2 * k), ek = (k === 1 ? '' : k) + 'x', k2 = 2 * k, e2 = (k2 === 1 ? '' : k2) + 'x';
      return { q: `The region under $y = e^{${ek}}$ from $x = 0$ to $x = ${a}$ is rotated through $2\\pi$ about the $x$-axis. Find the volume, to 3 s.f.`, how: sf3, sf: 3, nums: [v], a: fmvS3_(v),
        sol: [`V = \\pi\\int_0^{${a}} e^{${e2}}\\,dx`, `= \\pi\\left[${k2 === 1 ? '' : `\\tfrac{1}{${k2}}`}e^{${e2}}\\right]_0^{${a}} = ${EL.sig(v, 4)}`] }; }
    if (t === 2) { const a = r.int(1, 4), b = r.int(0, 2), p = a * a, [bt, tn, s3, q] = [['\\tfrac{\\pi}{6}', 1 / Math.sqrt(3), true, 3], ['\\tfrac{\\pi}{4}', 1, false, 1], ['\\tfrac{\\pi}{3}', Math.sqrt(3), true, 1]][b];
      const g = EL.gcd(p, q), pp = p / g, qq = q / g, body = `${pp === 1 ? '' : pp}${s3 ? '\\sqrt{3}\\,' : ''}\\pi`, ans = qq === 1 ? body : `\\tfrac{${body}}{${qq}}`;
      return { q: `The region bounded by the curve $y = ${fmvC_(a, '\\sec x')}$, the coordinate axes and the line $x = ${bt}$ is rotated through $2\\pi$ about the $x$-axis. Find the exact volume of the solid formed.`, how: fmvHow_('sqrt(3)pi'), sf: 3, nums: [Math.PI * p * tn], a: ans,
        sol: [`V = \\pi\\int_0^{${bt}} ${fmvC_(p, '\\sec^2x')}\\,dx`, `= \\pi\\left[${fmvC_(p, '\\tan x')}\\right]_0^{${bt}} = ${fmvC_(p, '\\pi')}\\tan ${bt}`, `= ${ans}`] }; }
    if (t === 3) { const a = r.int(1, 4), k = r.int(1, 3), kx = fmvC_(k, 'x'), lim = `\\tfrac{\\pi}{${2 * k}}`, h = fmvPi_(a * a, 2);
      return { q: `The region bounded by the curve $y = ${fmvC_(a, `\\cos ${kx}`)}$, for $0 \\le x \\le ${lim}$, and the coordinate axes is rotated through $2\\pi$ about the $x$-axis. Find the exact volume of the solid formed.`, how: fmvHow_('pi^2/4'), sf: 3, nums: [(a * a * Math.PI * Math.PI) / (4 * k)], a: fmvPi_(a * a, 4 * k, '\\pi^2'),
        sol: [`V = \\pi\\int_0^{${lim}} ${fmvC_(a * a, `\\cos^2 ${kx}`)}\\,dx = ${h}\\int_0^{${lim}} (1 + \\cos ${2 * k}x)\\,dx`, `= ${h}\\left[x + \\tfrac{1}{${2 * k}}\\sin ${2 * k}x\\right]_0^{${lim}}`, `= ${h} \\cdot ${lim} = ${fmvPi_(a * a, 4 * k, '\\pi^2')}`] }; }
    if (t === 4) { const k = r.int(1, 3), A = r.pick([0.5, 1, 1.5, 2]), cosh = r() < 0.5, fn = cosh ? 'cosh' : 'sinh', sg = cosh ? '+' : '-', v = ((Math.PI * k * k) / 2) * (Math.sinh(2 * A) / 2 + (cosh ? A : -A)), h = fmvPi_(k * k, 2);
      return { q: `The region bounded by the curve $y = ${fmvC_(k, `\\${fn} x`)}$, ${cosh ? 'the coordinate axes' : 'the $x$-axis'} and the line $x = ${A}$ is rotated through $2\\pi$ about the $x$-axis. Find the volume of the solid formed, to 3 significant figures.`, how: sf3, sf: 3, nums: [v], a: fmvS3_(v),
        sol: [`\\${fn}^2x = \\tfrac12(\\cosh 2x ${sg} 1)`, `V = \\pi\\int_0^{${A}} ${fmvC_(k * k, `\\${fn}^2x`)}\\,dx = ${h}\\int_0^{${A}} (\\cosh 2x ${sg} 1)\\,dx`, `= ${h}\\left[\\tfrac12\\sinh 2x ${sg} x\\right]_0^{${A}}`, `= ${h}\\left(\\tfrac12\\sinh ${2 * A} ${sg} ${A}\\right) = ${EL.sig(v, 4)}`] }; }
    if (t === 5) { const s = r.int(0, 2);
      if (s === 0) { const p = r.int(1, 3), q = r.int(1, 3), T = r.int(1, 3), N = p * q * q * T ** 4;
        return { q: `A curve has parametric equations $x = ${fmvC_(p, 't^2')}$, $y = ${fmvC_(q, 't')}$, for $0 \\le t \\le ${T}$. The region between the curve, the $x$-axis and the line $x = ${p * T * T}$ is rotated through $2\\pi$ about the $x$-axis. Find the exact volume of the solid formed.`, how: H, sf: 3, nums: [(Math.PI * N) / 2], a: fmvPi_(N, 2),
          sol: [`\\dfrac{dx}{dt} = ${fmvC_(2 * p, 't')}`, `V = \\pi\\int_0^{${T}} y^2\\dfrac{dx}{dt}\\,dt = \\pi\\int_0^{${T}} (${fmvC_(q * q, 't^2')})(${fmvC_(2 * p, 't')})\\,dt = \\pi\\int_0^{${T}} ${fmvC_(2 * p * q * q, 't^3')}\\,dt`, `= \\pi\\left[${fmvK_(F(p * q * q, 2), 't^4')}\\right]_0^{${T}} = ${fmvPi_(N, 2)}`] }; }
      if (s === 1) { const p = r.int(1, 3), q = r.int(1, 3), T = r.int(1, 3), N = p * p * q * T ** 4;
        return { q: `A curve has parametric equations $x = ${fmvC_(p, 't')}$, $y = ${fmvC_(q, 't^2')}$, for $0 \\le t \\le ${T}$. The region between the curve, the $y$-axis and the line $y = ${q * T * T}$ is rotated through $2\\pi$ about the $y$-axis. Find the exact volume of the solid formed.`, how: H, sf: 3, nums: [(Math.PI * N) / 2], a: fmvPi_(N, 2),
          sol: [`\\dfrac{dy}{dt} = ${fmvC_(2 * q, 't')}`, `V = \\pi\\int_0^{${T}} x^2\\dfrac{dy}{dt}\\,dt = \\pi\\int_0^{${T}} (${fmvC_(p * p, 't^2')})(${fmvC_(2 * q, 't')})\\,dt = \\pi\\int_0^{${T}} ${fmvC_(2 * p * p * q, 't^3')}\\,dt`, `= \\pi\\left[${fmvK_(F(p * p * q, 2), 't^4')}\\right]_0^{${T}} = ${fmvPi_(N, 2)}`] }; }
      const a = r.int(2, 6), b = r.pick([1, 2, 3, 4].filter((x) => x !== a)), N = 4 * a * b * b;
      return { q: `The curve with parametric equations $x = ${a}\\cos t$, $y = ${fmvC_(b, '\\sin t')}$, for $0 \\le t \\le \\pi$, and the $x$-axis enclose a region. It is rotated through $2\\pi$ about the $x$-axis. Find the exact volume of the solid formed.`, how: H, sf: 3, nums: [(Math.PI * N) / 3], a: fmvPi_(N, 3),
        sol: [`\\dfrac{dx}{dt} = -${a}\\sin t;\\ x = -${a} \\text{ at } t = \\pi \\text{ and } x = ${a} \\text{ at } t = 0`, `V = \\pi\\int_{\\pi}^{0} ${fmvC_(b * b, '\\sin^2t')}(-${a}\\sin t)\\,dt = ${a * b * b}\\pi\\int_0^{\\pi} \\sin^3t\\,dt`, `\\int_0^{\\pi} \\sin^3t\\,dt = \\int_0^{\\pi} (1 - \\cos^2t)\\sin t\\,dt = \\left[-\\cos t + \\tfrac13\\cos^3t\\right]_0^{\\pi} = \\tfrac43`, `V = ${a * b * b}\\pi \\cdot \\tfrac43 = ${fmvPi_(N, 3)}`] };
    }
    if (t === 6) { const k = r.int(1, 4);
      if (r() < 0.5) return { q: `The region bounded by the line $y = ${fmvC_(k, 'x')}$ and the curve $y = x^2$ is rotated through $2\\pi$ about the $x$-axis. Find the exact volume of the solid formed.`, how: H, sf: 3, nums: [(2 * Math.PI * k ** 5) / 15], a: fmvPi_(2 * k ** 5, 15),
        sol: [`\\text{They meet where } x^2 = ${fmvC_(k, 'x')}, \\text{ so } x = 0 \\text{ and } x = ${k}`, `V = \\pi\\int_0^{${k}} \\left(${fmvC_(k * k, 'x^2')} - x^4\\right)dx`, `= \\pi\\left[${fmvK_(F(k * k, 3), 'x^3')} - \\tfrac15x^5\\right]_0^{${k}} = \\pi\\left(${F(k ** 5, 3)} - ${F(k ** 5, 5)}\\right)`, `= ${fmvPi_(2 * k ** 5, 15)}`] };
      return { q: `The region bounded by the curve $y = ${fmvC_(k, '\\sqrt{x}')}$ and the line $y = x$ is rotated through $2\\pi$ about the $x$-axis. Find the exact volume of the solid formed.`, how: H, sf: 3, nums: [(Math.PI * k ** 6) / 6], a: fmvPi_(k ** 6, 6),
        sol: [`\\text{They meet where } ${fmvC_(k, '\\sqrt{x}')} = x, \\text{ so } x = 0 \\text{ and } x = ${k * k}`, `V = \\pi\\int_0^{${k * k}} \\left(${fmvC_(k * k, 'x')} - x^2\\right)dx`, `= \\pi\\left[${fmvK_(F(k * k, 2), 'x^2')} - \\tfrac13x^3\\right]_0^{${k * k}} = \\pi\\left(${F(k ** 6, 2)} - ${F(k ** 6, 3)}\\right)`, `= ${fmvPi_(k ** 6, 6)}`] }; }
    if (t === 7) { const a = r.int(1, 3), n = r.int(2, 5), L = fmvC_(a, `\\ln ${n}`), e = a === 1 ? '2y' : `\\frac{2y}{${a}}`;
      return { q: `The region bounded by the curve $y = ${fmvC_(a, '\\ln x')}$, the coordinate axes and the line $y = ${L}$ is rotated through $2\\pi$ about the $y$-axis. Find the exact volume of the solid formed.`, how: fmvHow_('3pi/2'), sf: 3, nums: [(Math.PI * a * (n * n - 1)) / 2], a: fmvPi_(a * (n * n - 1), 2),
        sol: [`x = e^{${a === 1 ? 'y' : `\\frac{y}{${a}}`}}, \\text{ so } x^2 = e^{${e}}`, `V = \\pi\\int_0^{${L}} e^{${e}}\\,dy = ${fmvPi_(a, 2)}\\left[e^{${e}}\\right]_0^{${L}}`, `= ${fmvPi_(a, 2)}\\left(${n * n} - 1\\right) = ${fmvPi_(a * (n * n - 1), 2)}`] }; }
    const A = r.int(1, 5), v = (A * A * Math.PI * Math.PI) / 2;
    return { q: `The region under $y = ${A === 1 ? '' : A}\\sin x$ for $0 \\le x \\le \\pi$ is rotated through $2\\pi$ about the $x$-axis. Find the exact volume.`, how: 'Type an exact form such as 9pi^2/2, or a number to 3 significant figures.', sf: 3, nums: [v], a: fmvPi_(A * A, 2, '\\pi^2'),
      sol: [`V = \\pi\\int_0^\\pi ${A * A === 1 ? '' : A * A}\\sin^2x\\,dx = ${fmvPi_(A * A, 2)}\\int_0^\\pi(1 - \\cos 2x)\\,dx`, `= ${fmvPi_(A * A, 2)} \\cdot \\pi = ${fmvPi_(A * A, 2, '\\pi^2')}`] };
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
  /* fp1-taylor: k!, a power of (x − a) or of a multiple of x, a coefficient times a power, and polynomials with fraction coefficients */
  const fpTaylor_f = [1, 1, 2, 6, 24, 120];
  const fpTaylor_pw = (v, n) => (n === 1 ? v : /^[a-z]$/.test(v) ? `${v}^{${n}}` : `(${v})^{${n}}`);
  const fpTaylor_cf = (n, d, v) => (n * d < 0 ? '-' : '') + (Math.abs(n) === Math.abs(d) ? v : F(Math.abs(n), Math.abs(d)) + v);
  const fpTaylor_poly = (cs, v = 'x') => { let s = ''; cs.forEach(([n, d], i) => { if (!n) return; const neg = n * d < 0, g = EL.gcd(n, d), N = Math.abs(n / g), M = Math.abs(d / g);
    const mag = M === 1 ? (N === 1 && i ? '' : String(N)) : `\\tfrac{${N}}{${M}}`; s += (s ? (neg ? ' - ' : ' + ') : neg ? '-' : '') + mag + (i ? fpTaylor_pw(v, i) : ''); }); return s || '0'; };
  /* exact sin and cos at the angles used: [numerator, denominator, number under the root] */
  const fpTaylor_ang = [['\\tfrac{\\pi}{6}', [1, 2, 1], [1, 2, 3]], ['\\tfrac{\\pi}{4}', [1, 2, 2], [1, 2, 2]], ['\\tfrac{\\pi}{3}', [1, 2, 3], [1, 2, 1]], ['\\tfrac{\\pi}{2}', [1, 1, 1], [0, 1, 1]], ['\\pi', [0, 1, 1], [-1, 1, 1]], ['\\tfrac{2\\pi}{3}', [1, 2, 3], [-1, 2, 1]]];
  const fpTaylor_surd = (n, d, s) => { const g = EL.gcd(n, d); n /= g; d /= g; if (s === 1) return F(n, d); const top = `${Math.abs(n) === 1 ? '' : Math.abs(n)}\\sqrt{${s}}`; return (n < 0 ? '-' : '') + (d === 1 ? top : `\\dfrac{${top}}{${d}}`); };
  G['fp1-taylor'] = (r) => {
    const fam = r.int(0, 5);
    if (fam === 2) {
      /* a polynomial rewritten in powers of (x − a) */
      const n = r.int(3, 5), a = r.nz(-3, 3), k = r.int(1, n - 1), dk = fpTaylor_f[n] / fpTaylor_f[n - k], v = (dk * a ** (n - k)) / fpTaylor_f[k];
      return { q: `Find the coefficient of $${fpTaylor_pw(`x ${sg(-a)}`, k)}$ in the Taylor series of $x^{${n}}$ about $x = ${a}$.`, how: one, nums: [v], a: String(v),
        sol: [`f^{(${k})}(x) = ${dk}${fpTaylor_pw('x', n - k)}`, `f^{(${k})}(${a}) = ${dk} \\times ${n - k === 1 ? sq(a) : `${sq(a)}^{${n - k}}`} = ${dk * a ** (n - k)}`, k === 1 ? `\\text{Coefficient} = f'(${a}) = ${v}` : `\\text{Coefficient} = \\dfrac{f^{(${k})}(${a})}{${k}!} = \\dfrac{${dk * a ** (n - k)}}{${fpTaylor_f[k]}} = ${v}`] };
    }
    if (fam === 3) {
      /* a coefficient of 1/x, √x, sin x or cos x about a point other than 0 */
      const kind = r.int(0, 2), k = r.int(1, 3);
      if (kind === 0) { const a = r.pick([1, 2, 3, 4, -1, -2]), s = k % 2 ? -1 : 1, d = a ** (k + 1), num = s * fpTaylor_f[k];
        return { q: `Find the coefficient of $(x ${sg(-a)})^{${k}}$ in the Taylor series of $\\dfrac{1}{x}$ about $x = ${a}$.`, how: one, nums: [s / d], a: F(s, d),
          sol: [`f^{(${k})}(x) = ${s < 0 ? '-' : ''}\\dfrac{${fpTaylor_f[k]}}{x^{${k + 1}}}`, `f^{(${k})}(${a}) = ${F(num, d)}`, `\\text{Coefficient} = \\dfrac{f^{(${k})}(${a})}{${k}!} = ${F(s, d)}`] }; }
      if (kind === 1) { const m = r.int(1, 4), a = m * m, D = [[1, 2], [-1, 4], [3, 8]][k - 1], val = [D[0], D[1] * m ** (2 * k - 1)], c = F(val[0], val[1] * fpTaylor_f[k]);
        const der = ['\\tfrac12x^{-1/2}', '-\\tfrac14x^{-3/2}', '\\tfrac38x^{-5/2}'][k - 1];
        return { q: `Find the coefficient of $(x - ${a})^{${k}}$ in the Taylor series of $\\sqrt{x}$ about $x = ${a}$.`, how: one, nums: [val[0] / (val[1] * fpTaylor_f[k])], a: c,
          sol: [`f^{(${k})}(x) = ${der}`, `f^{(${k})}(${a}) = ${F(val[0], val[1])}`, `\\text{Coefficient} = \\dfrac{f^{(${k})}(${a})}{${k}!} = ${c}`] }; }
      let A, fn, val;
      do { A = r.pick(fpTaylor_ang); fn = r.pick(['sin', 'cos']); const sgn = fn === 'sin' ? [1, -1, -1][k - 1] : [-1, -1, 1][k - 1], useSin = fn === 'sin' ? k === 2 : k !== 2, b = useSin ? A[1] : A[2]; val = [sgn * b[0], b[1], b[2]]; } while (!val[0]);
      const der = fn === 'sin' ? ['\\cos x', '-\\sin x', '-\\cos x'][k - 1] : ['-\\sin x', '-\\cos x', '\\sin x'][k - 1], c = fpTaylor_surd(val[0], val[1] * fpTaylor_f[k], val[2]);
      return { q: `Find the coefficient of $\\left(x - ${A[0]}\\right)^{${k}}$ in the Taylor series of $\\${fn} x$ about $x = ${A[0]}$.`, how: one, nums: [(val[0] / (val[1] * fpTaylor_f[k])) * Math.sqrt(val[2])], a: c,
        sol: [`f^{(${k})}(x) = ${der}`, `f^{(${k})}\\left(${A[0]}\\right) = ${fpTaylor_surd(val[0], val[1], val[2])}`, `\\text{Coefficient} = \\dfrac{f^{(${k})}(${A[0]})}{${k}!} = ${c}`] };
    }
    if (fam === 4) {
      /* an estimate from the first few terms */
      const kind = r.int(0, 2);
      let q, E, sol, h = r.pick([0.1, 0.2, 0.3, -0.1, -0.2, 0.05]);
      if (kind === 0) { const m = r.pick([2, 3, 4, 5, 10]), a = m * m, X = rd(a + h, 4); E = m + h / (2 * m) - (h * h) / (8 * m ** 3);
        q = `Use the Taylor series of $\\sqrt{x}$ about $x = ${a}$, up to the term in $(x - ${a})^2$, to estimate $\\sqrt{${X}}$. Give your answer to 5 decimal places.`;
        sol = [`\\sqrt{x} \\approx ${m} + \\dfrac{x - ${a}}{${2 * m}} - \\dfrac{(x - ${a})^2}{${8 * m ** 3}}`, `x - ${a} = ${h}`, `\\sqrt{${X}} \\approx ${m} ${h < 0 ? '-' : '+'} \\dfrac{${Math.abs(h)}}{${2 * m}} - \\dfrac{${sq(h)}^2}{${8 * m ** 3}} = ${rd(E, 5).toFixed(5)}`]; }
      else if (kind === 1) { const X = rd(1 + h, 4); E = h - (h * h) / 2 + h ** 3 / 3;
        q = `Use the Taylor series of $\\ln x$ about $x = 1$, up to the term in $(x - 1)^3$, to estimate $\\ln ${X}$. Give your answer to 5 decimal places.`;
        sol = [`\\ln x \\approx (x - 1) - \\tfrac12(x - 1)^2 + \\tfrac13(x - 1)^3`, `x - 1 = ${h}`, `\\ln ${X} \\approx ${h} - \\tfrac12${sq(h)}^2 + \\tfrac13${sq(h)}^3 = ${rd(E, 5).toFixed(5)}`]; }
      else { const a = r.pick([2, 4, 5]), X = rd(a + h, 4); E = 1 / a - h / a ** 2 + (h * h) / a ** 3;
        q = `Use the Taylor series of $\\dfrac{1}{x}$ about $x = ${a}$, up to the term in $(x - ${a})^2$, to estimate $\\dfrac{1}{${X}}$. Give your answer to 5 decimal places.`;
        sol = [`\\dfrac{1}{x} \\approx \\dfrac{1}{${a}} - \\dfrac{x - ${a}}{${a * a}} + \\dfrac{(x - ${a})^2}{${a ** 3}}`, `x - ${a} = ${h}`, `\\dfrac{1}{${X}} \\approx \\dfrac{1}{${a}} ${h < 0 ? '+' : '-'} \\dfrac{${Math.abs(h)}}{${a * a}} + \\dfrac{${sq(h)}^2}{${a ** 3}} = ${rd(E, 5).toFixed(5)}`]; }
      if (Math.abs(((Math.abs(E) * 1e5) % 1) - 0.5) < 1e-6) return G['fp1-taylor'](r);   /* a tie at the 5th place would round either way */
      return { q, how: dp(5), dp: 5, nums: [E], tol: 6e-6, a: rd(E, 5).toFixed(5), sol };
    }
    if (fam === 5) {
      /* a series solution of a differential equation, up to x³ */
      const kind = r.int(0, 2);
      let q, cs, sol;
      if (kind === 0) { let a, b, c; do { a = r.nz(-3, 3); b = r.nz(-3, 3); c = r.nz(-3, 3); } while (a + b * b * c === 0); const y2 = a + b * b * c, y3 = b * y2;
        cs = [[c, 1], [b * c, 1], [y2, 2], [y3, 6]];
        q = `Find the series solution of $\\dfrac{dy}{dx} = ${ex2([a, 'x'], [b, 'y'])}$, given that $y = ${c}$ when $x = 0$, in ascending powers of $x$ up to and including the term in $x^3$.`;
        sol = [`y'(0) = ${ex2([a, '(0)'], [b, `(${c})`])} = ${b * c}`, `y'' = ${ex2([a, ''], [b, "y'"])} \\Rightarrow y''(0) = ${y2}`, `y''' = ${tm(b, "y''", true)} \\Rightarrow y'''(0) = ${y3}`]; }
      else if (kind === 1) { let p, qq; do { p = r.nz(-3, 3); qq = r.nz(-3, 3); } while (p + qq === 0); const c = r.int(1, 3), d = r.nz(-2, 2), y2 = -qq * c, y3 = -(p + qq) * d;
        cs = [[c, 1], [d, 1], [y2, 2], [y3, 6]];
        q = `Find the series solution of $\\dfrac{d^2y}{dx^2} ${tm(p, 'x\\dfrac{dy}{dx}')} ${tm(qq, 'y')} = 0$, given that $y = ${c}$ and $\\dfrac{dy}{dx} = ${d}$ when $x = 0$, in ascending powers of $x$ up to and including the term in $x^3$.`;
        sol = [`y'' = ${ex2([-p, "xy'"], [-qq, 'y'])} \\Rightarrow y''(0) = ${y2}`, `\\text{Differentiate: } y''' = ${ex2([-p - qq, "y'"], [-p, "xy''"])} \\Rightarrow y'''(0) = ${y3}`]; }
      else { const m = r.pick([1, 2]), c = r.pick([1, -1, 2, -2]), y1 = c * c, y2 = m === 1 ? 1 + 2 * c * y1 : 2 * c * y1, y3 = m === 1 ? 2 * y1 * y1 + 2 * c * y2 : 2 + 2 * y1 * y1 + 2 * c * y2;
        cs = [[c, 1], [y1, 1], [y2, 2], [y3, 6]];
        q = `Find the series solution of $\\dfrac{dy}{dx} = ${m === 1 ? 'x' : 'x^2'} + y^2$, given that $y = ${c}$ when $x = 0$, in ascending powers of $x$ up to and including the term in $x^3$.`;
        sol = [`y'(0) = ${sq(c)}^2 = ${y1}`, `y'' = ${m === 1 ? '1' : '2x'} + 2yy' \\Rightarrow y''(0) = ${y2}`, `y''' = ${m === 1 ? '' : '2 + '}2(y')^2 + 2yy'' \\Rightarrow y'''(0) = ${y3}`]; }
      const P3 = fpTaylor_poly(cs);
      return { q, how: ex(), expr: cs.map(([n, d], i) => `(${n}/${d})*x^${i}`).join('+'), a: `y = ${P3}`,
        sol: sol.concat([`y = y(0) + y'(0)x + \\dfrac{y''(0)}{2!}x^2 + \\dfrac{y'''(0)}{3!}x^3`, `y = ${P3}`]) };
    }
    if (fam === 1) {
      /* a limit from series */
      const kind = r.int(0, 8), a = r.int(1, kind === 2 || kind === 3 || kind === 5 ? 4 : 5);
      let b = r.int(1, 4); if (kind >= 6 && b === a) b = a === 1 ? 2 : a - 1;
      const ax = a === 1 ? 'x' : `${a}x`, bx = b === 1 ? 'x' : `${b}x`, P = (n) => fpTaylor_pw(ax, n), dv = (n) => `\\text{Divide by } x^${n} \\text{ and let } x \\to 0`;
      const L = [
        [`\\dfrac{1 - \\cos ${ax}}{x^2}`, (a * a) / 2, F(a * a, 2), [`\\cos ${ax} = 1 - \\dfrac{${P(2)}}{2} + \\dfrac{${P(4)}}{24} - \\cdots`, `\\dfrac{1 - \\cos ${ax}}{x^2} = ${F(a * a, 2)} - ${fpTaylor_cf(a ** 4, 24, 'x^2')} + \\cdots \\to ${F(a * a, 2)}`]],
        [`\\dfrac{e^{${ax}} - 1 - ${ax}}{x^2}`, (a * a) / 2, F(a * a, 2), [`e^{${ax}} = 1 + ${ax} + \\dfrac{${P(2)}}{2} + \\dfrac{${P(3)}}{6} + \\cdots`, `e^{${ax}} - 1 - ${ax} = ${fpTaylor_cf(a * a, 2, 'x^2')} + ${fpTaylor_cf(a ** 3, 6, 'x^3')} + \\cdots`, `${dv(2)}: \\ ${F(a * a, 2)}`]],
        [`\\dfrac{${ax} - \\sin ${ax}}{x^3}`, a ** 3 / 6, F(a ** 3, 6), [`\\sin ${ax} = ${ax} - \\dfrac{${P(3)}}{6} + \\dfrac{${P(5)}}{120} - \\cdots`, `${ax} - \\sin ${ax} = ${fpTaylor_cf(a ** 3, 6, 'x^3')} - ${fpTaylor_cf(a ** 5, 120, 'x^5')} + \\cdots`, `${dv(3)}: \\ ${F(a ** 3, 6)}`]],
        [`\\dfrac{\\tan ${ax} - ${ax}}{x^3}`, a ** 3 / 3, F(a ** 3, 3), [`\\tan ${ax} = ${ax} + \\dfrac{${P(3)}}{3} + \\cdots`, `\\tan ${ax} - ${ax} = ${fpTaylor_cf(a ** 3, 3, 'x^3')} + \\cdots`, `${dv(3)}: \\ ${F(a ** 3, 3)}`]],
        [`\\dfrac{${ax} - \\ln(1 + ${ax})}{x^2}`, (a * a) / 2, F(a * a, 2), [`\\ln(1 + ${ax}) = ${ax} - \\dfrac{${P(2)}}{2} + \\dfrac{${P(3)}}{3} - \\cdots`, `${ax} - \\ln(1 + ${ax}) = ${fpTaylor_cf(a * a, 2, 'x^2')} - ${fpTaylor_cf(a ** 3, 3, 'x^3')} + \\cdots`, `${dv(2)}: \\ ${F(a * a, 2)}`]],
        [`\\dfrac{${ax} - \\arctan ${ax}}{x^3}`, a ** 3 / 3, F(a ** 3, 3), [`\\arctan ${ax} = ${ax} - \\dfrac{${P(3)}}{3} + \\cdots`, `${ax} - \\arctan ${ax} = ${fpTaylor_cf(a ** 3, 3, 'x^3')} - \\cdots`, `${dv(3)}: \\ ${F(a ** 3, 3)}`]],
        [`\\dfrac{1 - \\cos ${ax}}{x\\sin ${bx}}`, (a * a) / (2 * b), F(a * a, 2 * b), [`1 - \\cos ${ax} = ${fpTaylor_cf(a * a, 2, 'x^2')} - \\cdots`, `x\\sin ${bx} = ${fpTaylor_cf(b, 1, 'x^2')} - \\cdots`, `\\text{Divide top and bottom by } x^2 \\text{ and let } x \\to 0: \\ \\dfrac{${a * a}}{${2 * b}}${EL.gcd(a * a, 2 * b) > 1 ? ` = ${F(a * a, 2 * b)}` : ''}`]],
        [`\\dfrac{e^{${ax}} - 1}{\\sin ${bx}}`, a / b, F(a, b), [`e^{${ax}} - 1 = ${ax} + \\cdots`, `\\sin ${bx} = ${bx} - \\cdots`, `\\text{Divide top and bottom by } x \\text{ and let } x \\to 0: \\ ${F(a, b)}`]],
        [`\\dfrac{\\ln(1 + ${ax})}{e^{${bx}} - 1}`, a / b, F(a, b), [`\\ln(1 + ${ax}) = ${ax} - \\cdots`, `e^{${bx}} - 1 = ${bx} + \\cdots`, `\\text{Divide top and bottom by } x \\text{ and let } x \\to 0: \\ ${F(a, b)}`]]
      ][kind];
      if (kind === 0) return { q: `Use series expansions to find $\\displaystyle\\lim_{x \\to 0} \\dfrac{1 - \\cos ${a === 1 ? '' : a}x}{x^2}$.`, how: one, nums: [(a * a) / 2], a: F(a * a, 2),
        sol: [`\\cos ${a === 1 ? '' : a}x = 1 - \\tfrac{(${a}x)^2}{2} + \\cdots`, `\\dfrac{1 - \\cos ${a === 1 ? '' : a}x}{x^2} = \\tfrac{${a * a}}{2} + O(x^2) \\to ${F(a * a, 2)}`] };
      return { q: `Use series expansions to find $\\displaystyle\\lim_{x \\to 0} ${L[0]}$.`, how: one, nums: [L[1]], a: L[2], sol: L[3] };
    }
    /* a coefficient in the Taylor series of ln x about x = a */
    const a = r.pick([1, 1, 2, 3, 4]), k = r.int(1, a === 1 ? 5 : 3), s = k % 2 ? 1 : -1;
    if (a === 1) return { q: `Find the coefficient of $(x - 1)^{${k}}$ in the Taylor series of $\\ln x$ about $x = 1$.`, how: one, nums: [s / k], a: F(s, k),
      sol: [`\\ln x = \\ln\\bigl(1 + (x - 1)\\bigr) = (x - 1) - \\tfrac{(x - 1)^2}{2} + \\tfrac{(x - 1)^3}{3} - \\cdots`, `\\text{Coefficient} = ${F(s, k)}`] };
    const d = k * a ** k;
    return { q: `Find the coefficient of $(x - ${a})^{${k}}$ in the Taylor series of $\\ln x$ about $x = ${a}$.`, how: one, nums: [s / d], a: F(s, d),
      sol: [`f^{(${k})}(x) = ${s < 0 ? '-' : ''}\\dfrac{${fpTaylor_f[k - 1]}}{${fpTaylor_pw('x', k)}}`, `f^{(${k})}(${a}) = ${F(s * fpTaylor_f[k - 1], a ** k)}`, `\\text{Coefficient} = \\dfrac{f^{(${k})}(${a})}{${k}!} = ${F(s, d)}`] };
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
  /* fp2-integ: an exact multiple of π, a coefficient without a written 1, and exact or 4 d.p. answers */
  const fp2Integ_pi = (n, d) => { const g = EL.gcd(n, d); n /= g; d /= g; const top = `${Math.abs(n) === 1 ? '' : Math.abs(n)}\\pi`; return (n < 0 ? '-' : '') + (d === 1 ? top : `\\dfrac{${top}}{${d}}`); };
  const fp2Integ_co = (v, s) => (v === 1 ? s : v + s);
  const fp2Integ_piHow = 'Type a number; you may use pi, e.g. 2pi/3.';
  const fp2Integ_4 = (v) => rd(v, 4).toFixed(4);
  G['fp2-integ'] = (r) => {
    const fam = r.int(0, 5);
    if (fam === 0) {
      /* arc length of y = (2/3)x^(3/2) */
      const ends = [0, 3, 8, 15, 24, 35], i = r.int(0, 4), j = r.int(i + 1, 5), p = ends[i], q = ends[j], P = Math.sqrt(1 + p), Q = Math.sqrt(1 + q), s = (2 * (Q ** 3 - P ** 3)) / 3;
      return { q: `Find the length of the curve $y = \\tfrac23x^{3/2}$ from $x = ${p}$ to $x = ${q}$.`, how: one, nums: [s], tol: 1e-6, a: F(2 * (Q ** 3 - P ** 3), 3),
        sol: [`\\dfrac{dy}{dx} = x^{1/2}, \\text{ so } 1 + \\left(\\dfrac{dy}{dx}\\right)^2 = 1 + x`, `s = \\displaystyle\\int_{${p}}^{${q}}\\sqrt{1 + x}\\,dx = \\left[\\tfrac23(1 + x)^{3/2}\\right]_{${p}}^{${q}}`, `= \\tfrac23\\left(${Q}^3 - ${P}^3\\right) = ${F(2 * (Q ** 3 - P ** 3), 3)}`] };
    }
    if (fam === 1) {
      /* I_n = e − nI_{n−1}, for ∫x^n e^x or ∫(ln x)^n */
      const n = r.int(2, 6), ln = r() < 0.4, seq = [Math.E - 1]; for (let k = 1; k <= n; k++) seq.push(Math.E - k * seq[k - 1]);
      const I = ln ? 'J' : 'I';
      return { q: ln ? `$J_n = \\displaystyle\\int_1^e (\\ln x)^n\\,dx$ satisfies $J_n = e - nJ_{n-1}$ for $n \\ge 1$. Find $J_{${n}}$, to 4 decimal places.` : `$I_n = \\displaystyle\\int_0^1 x^ne^x\\,dx$ satisfies $I_n = e - nI_{n-1}$. Find $I_{${n}}$, to 4 decimal places.`, how: dp(4), dp: 4, nums: [seq[n]], tol: 6e-5, a: fp2Integ_4(seq[n]),
        sol: [`${I}_0 = ${ln ? '\\displaystyle\\int_1^e 1\\,dx' : '\\displaystyle\\int_0^1 e^x\\,dx'} = e - 1 = ${rd(seq[0], 5)}`].concat(seq.slice(1).map((v, k) => `${I}_${k + 1} = e - ${k ? k + 1 : ''}${I}_${k} = ${rd(v, 5)}`)) };
    }
    if (fam === 2) {
      /* using a reduction formula that is given */
      const kind = r.int(0, 2);
      if (kind === 0) { const fn = r.pick(['sin', 'cos']), n = r.int(2, 8), ev = n % 2 === 0; let N = 1, D = ev ? 2 : 1; const st = [ev ? 'I_0 = \\tfrac{\\pi}{2}' : 'I_1 = 1'];
        for (let k = ev ? 2 : 3; k <= n; k += 2) { N *= k - 1; D *= k; st.push(`I_{${k}} = \\tfrac{${k - 1}}{${k}}I_{${k - 2}} = ${ev ? fp2Integ_pi(N, D) : F(N, D)}`); }
        return { q: `$I_n = \\displaystyle\\int_0^{\\pi/2}\\${fn}^n x\\,dx$ satisfies $nI_n = (n - 1)I_{n-2}$ for $n \\ge 2$. Find the exact value of $I_{${n}}$.`, how: ev ? fp2Integ_piHow : one, nums: [ev ? (N / D) * Math.PI : N / D], a: ev ? fp2Integ_pi(N, D) : F(N, D),
          sol: [`I_n = \\tfrac{n - 1}{n}I_{n-2}`].concat(st) }; }
      if (kind === 1) { const n = r.int(2, 7), ev = n % 2 === 0; let R = 0, s = 1, v = ev ? Math.PI / 4 : Math.log(2) / 2; const base = ev ? '\\tfrac{\\pi}{4}' : '\\tfrac12\\ln 2', st = [`I_${ev ? 0 : 1} = ${base}`];
        for (let k = ev ? 2 : 3; k <= n; k += 2) { R = 1 / (k - 1) - R; s = -s; v = 1 / (k - 1) - v; st.push(`I_{${k}} = ${k === 2 ? '1' : `\\tfrac{1}{${k - 1}}`} - I_{${k - 2}} = ${s > 0 ? `${base} ${R < 0 ? '-' : '+'} ${fracOf(Math.abs(R))}` : `${fracOf(R)} - ${base}`}`); }
        return { q: `$I_n = \\displaystyle\\int_0^{\\pi/4}\\tan^n x\\,dx$ satisfies $I_n = \\dfrac{1}{n - 1} - I_{n-2}$ for $n \\ge 2$. Find $I_{${n}}$, to 4 decimal places.`, how: dp(4), dp: 4, nums: [v], tol: 6e-5, a: fp2Integ_4(v),
          sol: st.concat([`= ${fp2Integ_4(v)}`]) }; }
      const n = r.int(2, 5), I = [1, 1]; for (let k = 2; k <= n; k++) I.push(k * (Math.PI / 2) ** (k - 1) - k * (k - 1) * I[k - 2]);
      const st = [`I_${n % 2} = 1`]; for (let k = 2 + (n % 2); k <= n; k += 2) st.push(`I_{${k}} = ${k}\\left(\\tfrac{\\pi}{2}\\right)^{${k - 1}} - ${k * (k - 1)}I_{${k - 2}} = ${rd(I[k], 5)}`);
      return { q: `$I_n = \\displaystyle\\int_0^{\\pi/2} x^n\\sin x\\,dx$ satisfies $I_n = n\\left(\\tfrac{\\pi}{2}\\right)^{n-1} - n(n - 1)I_{n-2}$ for $n \\ge 2$. Find $I_{${n}}$, to 4 decimal places.`, how: dp(4), dp: 4, nums: [I[n]], tol: 6e-5, a: fp2Integ_4(I[n]),
        sol: st.concat([`I_{${n}} = ${fp2Integ_4(I[n])} \\text{ to 4 d.p.}`]) };
    }
    if (fam === 3) {
      /* arc length of other curves y = f(x) */
      const kind = r.int(0, 2);
      if (kind === 0) { const p = r.int(1, 3), q = r.int(p + 1, 4), Fx = (x) => x ** 3 / 6 - 1 / (2 * x), s = Fx(q) - Fx(p);
        return { q: `Find the length of the curve $y = \\dfrac{x^3}{6} + \\dfrac{1}{2x}$ from $x = ${p}$ to $x = ${q}$.`, how: one, nums: [s], tol: 1e-6, a: fracOf(s),
          sol: [`\\dfrac{dy}{dx} = \\dfrac{x^2}{2} - \\dfrac{1}{2x^2}`, `1 + \\left(\\dfrac{dy}{dx}\\right)^2 = \\left(\\dfrac{x^2}{2} + \\dfrac{1}{2x^2}\\right)^2`, `s = \\displaystyle\\int_{${p}}^{${q}}\\left(\\dfrac{x^2}{2} + \\dfrac{1}{2x^2}\\right)dx = \\left[\\dfrac{x^3}{6} - \\dfrac{1}{2x}\\right]_{${p}}^{${q}}`, `= ${fracOf(s)}`] }; }
      if (kind === 1) { const a = r.int(1, 3), k = r.int(2, 5), s = (a * (k * k - 1)) / (2 * k), xa = a === 1 ? 'x' : `\\tfrac{x}{${a}}`;
        return { q: `Find the length of the curve $y = ${a === 1 ? '' : a}\\cosh ${xa}$ from $x = 0$ to $x = ${a === 1 ? '' : a}\\ln ${k}$.`, how: one, nums: [s], tol: 1e-6, a: fracOf(s),
          sol: [`\\dfrac{dy}{dx} = \\sinh ${xa}, \\text{ and } 1 + \\sinh^2 ${xa} = \\cosh^2 ${xa}`, `s = \\displaystyle\\int_0^{${a === 1 ? '' : a}\\ln ${k}}\\cosh ${xa}\\,dx = \\left[${a === 1 ? '' : a}\\sinh ${xa}\\right]_0^{${a === 1 ? '' : a}\\ln ${k}}`, `= ${a === 1 ? '' : a}\\sinh(\\ln ${k}) = ${a === 1 ? '' : a}\\cdot\\tfrac12\\left(${k} - \\tfrac{1}{${k}}\\right) = ${fracOf(s)}`] }; }
      const p = r.int(1, 3), q = r.int(p + 1, 6), s = (q * q - p * p) / 4 + Math.log(q / p) / 2;
      return { q: `Find the length of the curve $y = \\dfrac{x^2}{4} - \\dfrac{\\ln x}{2}$ from $x = ${p}$ to $x = ${q}$, giving your answer to 3 significant figures.`, how: sf3, sf: 3, nums: [s], tol: 0.005, a: s.toPrecision(3),
        sol: [`\\dfrac{dy}{dx} = \\dfrac{x}{2} - \\dfrac{1}{2x}, \\text{ so } 1 + \\left(\\dfrac{dy}{dx}\\right)^2 = \\left(\\dfrac{x}{2} + \\dfrac{1}{2x}\\right)^2`, `s = \\displaystyle\\int_{${p}}^{${q}}\\left(\\dfrac{x}{2} + \\dfrac{1}{2x}\\right)dx = \\left[\\dfrac{x^2}{4} + \\dfrac{\\ln x}{2}\\right]_{${p}}^{${q}}`, `= ${F(q * q - p * p, 4)} + \\tfrac12\\ln ${fracOf(q / p)} = ${s.toPrecision(3)}`] };
    }
    if (fam === 4) {
      /* arc length in parametric or polar form */
      const kind = r.int(0, 3), a = r.int(1, 4), A = a === 1 ? '' : String(a);
      if (kind === 0) { const [bT, m] = r.pick([['\\tfrac{2\\pi}{3}', 1], ['\\pi', 2], ['\\tfrac{4\\pi}{3}', 3], ['2\\pi', 4]]), s = 2 * a * m;
        return { q: `A cycloid has parametric equations $x = ${A}(t - \\sin t)$, $y = ${A}(1 - \\cos t)$. Find the length of the arc from $t = 0$ to $t = ${bT}$.`, how: one, nums: [s], a: String(s),
          sol: [`\\dfrac{dx}{dt} = ${A}(1 - \\cos t),\\ \\dfrac{dy}{dt} = ${A}\\sin t`, `\\left(\\dfrac{dx}{dt}\\right)^2 + \\left(\\dfrac{dy}{dt}\\right)^2 = ${fp2Integ_co(a * a, '(2 - 2\\cos t)')} = ${4 * a * a}\\sin^2\\tfrac{t}{2}`, `s = \\displaystyle\\int_0^{${bT}} ${2 * a}\\sin\\tfrac{t}{2}\\,dt = \\left[-${4 * a}\\cos\\tfrac{t}{2}\\right]_0^{${bT}}`, `= ${s}`] }; }
      if (kind === 1) { const whole = r() < 0.5, s = whole ? 6 * a : (3 * a) / 2;
        return { q: `Find the length of ${whole ? 'the whole curve' : 'the arc'} $x = ${A}\\cos^3 t$, $y = ${A}\\sin^3 t$, ${whole ? '$0 \\le t \\le 2\\pi$' : 'from $t = 0$ to $t = \\tfrac{\\pi}{2}$'}.`, how: one, nums: [s], a: F(2 * s, 2),
          sol: [`\\dfrac{dx}{dt} = -${3 * a}\\cos^2 t\\sin t,\\ \\dfrac{dy}{dt} = ${3 * a}\\sin^2 t\\cos t`, `\\left(\\dfrac{dx}{dt}\\right)^2 + \\left(\\dfrac{dy}{dt}\\right)^2 = ${9 * a * a}\\sin^2 t\\cos^2 t`, `\\displaystyle\\int_0^{\\pi/2} ${3 * a}\\sin t\\cos t\\,dt = \\left[${F(3 * a, 2)}\\sin^2 t\\right]_0^{\\pi/2} = ${F(3 * a, 2)}`].concat(whole ? [`\\text{By symmetry, four equal arcs: } s = 4 \\times ${F(3 * a, 2)} = ${6 * a}`] : []) }; }
      if (kind === 2) { const [bT, half, val, vT] = r.pick([['\\tfrac{\\pi}{3}', '\\tfrac{\\pi}{6}', 2 * a, String(2 * a)], ['\\tfrac{\\pi}{2}', '\\tfrac{\\pi}{4}', 2 * a * Math.SQRT2, `${2 * a}\\sqrt{2}`], ['\\tfrac{2\\pi}{3}', '\\tfrac{\\pi}{3}', 2 * a * Math.sqrt(3), `${2 * a}\\sqrt{3}`], ['\\pi', '\\tfrac{\\pi}{2}', 4 * a, String(4 * a)], ['2\\pi', '', 8 * a, String(8 * a)]]);
        const whole = !half;
        return { q: whole ? `Find the length of the whole cardioid $r = ${A}(1 + \\cos\\theta)$, $0 \\le \\theta < 2\\pi$.` : `Find the length of the cardioid $r = ${A}(1 + \\cos\\theta)$ from $\\theta = 0$ to $\\theta = ${bT}$.`, how: one, nums: [val], a: vT,
          sol: [`r^2 + \\left(\\dfrac{dr}{d\\theta}\\right)^2 = ${fp2Integ_co(a * a, '(1 + \\cos\\theta)^2')} + ${fp2Integ_co(a * a, '\\sin^2\\theta')} = ${2 * a * a}(1 + \\cos\\theta) = ${4 * a * a}\\cos^2\\tfrac{\\theta}{2}`,
            whole ? `\\text{By symmetry, } s = 2\\displaystyle\\int_0^{\\pi} ${2 * a}\\cos\\tfrac{\\theta}{2}\\,d\\theta = 2\\left[${4 * a}\\sin\\tfrac{\\theta}{2}\\right]_0^{\\pi}` : `s = \\displaystyle\\int_0^{${bT}} ${2 * a}\\cos\\tfrac{\\theta}{2}\\,d\\theta = \\left[${4 * a}\\sin\\tfrac{\\theta}{2}\\right]_0^{${bT}}`,
            whole ? `= 2 \\times ${4 * a} = ${8 * a}` : `= ${4 * a}\\sin ${half} = ${vT}`] }; }
      const [bT, B] = r.pick([['\\sqrt{3}', 2], ['2\\sqrt{2}', 3], ['\\sqrt{15}', 4]]), s = (2 * a * (B ** 3 - 1)) / 3;
      return { q: `A curve has parametric equations $x = ${A}t^2$, $y = ${F(2 * a, 3)}t^3$. Find the length of the curve from $t = 0$ to $t = ${bT}$.`, how: one, nums: [s], tol: 1e-6, a: F(2 * a * (B ** 3 - 1), 3),
        sol: [`\\dfrac{dx}{dt} = ${2 * a}t,\\ \\dfrac{dy}{dt} = ${2 * a}t^2`, `\\sqrt{\\left(\\dfrac{dx}{dt}\\right)^2 + \\left(\\dfrac{dy}{dt}\\right)^2} = ${2 * a}t\\sqrt{1 + t^2}`, `s = \\displaystyle\\int_0^{${bT}} ${2 * a}t\\sqrt{1 + t^2}\\,dt = \\left[${F(2 * a, 3)}(1 + t^2)^{3/2}\\right]_0^{${bT}}`, `= ${F(2 * a, 3)}\\left(${B}^3 - 1\\right) = ${F(2 * a * (B ** 3 - 1), 3)}`] };
    }
    /* the area of a surface of revolution */
    const kind = r.int(0, 3);
    if (kind === 0) { const [n, d, hy] = r.pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17]]), h = r.int(1, 6), N = n * hy * h * h, Dn = d * d;
      return { q: `The line $y = ${F(n, d)}x$, $0 \\le x \\le ${h}$, is rotated through $2\\pi$ radians about the $x$-axis. Find the exact area of the curved surface formed.`, how: fp2Integ_piHow, nums: [(N / Dn) * Math.PI], a: fp2Integ_pi(N, Dn),
        sol: [`\\dfrac{dy}{dx} = ${F(n, d)}, \\ \\sqrt{1 + \\left(${F(n, d)}\\right)^2} = ${F(hy, d)}`, `S = 2\\pi\\displaystyle\\int_0^{${h}} ${F(n, d)}x \\cdot ${F(hy, d)}\\,dx = 2\\pi \\cdot ${F(n * hy, Dn)}\\left[\\tfrac{x^2}{2}\\right]_0^{${h}}`, `= ${fp2Integ_pi(N, Dn)}`] }; }
    if (kind === 1) { const [c, b] = r.pick([[1, 2], [1, 6], [1, 12], [2, 3], [2, 8], [2, 15], [4, 5], [4, 12]]), q4 = (c * c) / 4, S3 = ((b + q4) ** 1.5 - q4 ** 1.5) * 4 * c, C = c === 1 ? '' : String(c);
      return { q: `The curve $y = ${C}\\sqrt{x}$, $0 \\le x \\le ${b}$, is rotated through $2\\pi$ radians about the $x$-axis. Find the exact area of the surface formed.`, how: fp2Integ_piHow, nums: [(S3 / 3) * Math.PI], a: fp2Integ_pi(Math.round(S3), 3),
        sol: [`y\\sqrt{1 + \\left(\\dfrac{dy}{dx}\\right)^2} = ${C}\\sqrt{x}\\sqrt{1 + \\dfrac{${c * c}}{4x}} = ${C}\\sqrt{x + ${F(c * c, 4)}}`, `S = 2\\pi\\displaystyle\\int_0^{${b}} ${C}\\sqrt{x + ${F(c * c, 4)}}\\,dx = ${fp2Integ_pi(4 * c, 3)}\\left[\\left(x + ${F(c * c, 4)}\\right)^{3/2}\\right]_0^{${b}}`, `= ${fp2Integ_pi(4 * c, 3)}\\left(${fracOf((b + q4) ** 1.5)} - ${fracOf(q4 ** 1.5)}\\right) = ${fp2Integ_pi(Math.round(S3), 3)}`] }; }
    if (kind === 2) { const R = r.int(2, 6), p = r.int(-R, R - 1), q = r.int(p + 1, R), N = 2 * R * (q - p);
      return { q: `The curve $y = \\sqrt{${R * R} - x^2}$, $${p} \\le x \\le ${q}$, is rotated through $2\\pi$ radians about the $x$-axis. Find the exact area of the surface formed.`, how: fp2Integ_piHow, nums: [N * Math.PI], a: fp2Integ_pi(N, 1),
        sol: [`\\dfrac{dy}{dx} = -\\dfrac{x}{y}, \\text{ so } y\\sqrt{1 + \\dfrac{x^2}{y^2}} = \\sqrt{y^2 + x^2} = ${R}`, `S = 2\\pi\\displaystyle\\int_{${p}}^{${q}} ${R}\\,dx = ${2 * R}\\pi\\left(${q} - ${sq(p)}\\right)`, `= ${fp2Integ_pi(N, 1)}`] }; }
    const [bT, B] = r.pick([['\\sqrt{2}', 3], ['\\sqrt{6}', 5], ['2\\sqrt{3}', 7]]), N = B ** 3 - 1;
    return { q: `The curve $y = x^2$, $0 \\le x \\le ${bT}$, is rotated through $2\\pi$ radians about the $y$-axis. Find the exact area of the surface formed.`, how: fp2Integ_piHow, nums: [(N / 6) * Math.PI], a: fp2Integ_pi(N, 6),
      sol: [`\\text{About the } y\\text{-axis the radius is } x: \\ S = 2\\pi\\displaystyle\\int x\\,ds = 2\\pi\\int_0^{${bT}} x\\sqrt{1 + 4x^2}\\,dx`, `= 2\\pi\\left[\\tfrac{1}{12}(1 + 4x^2)^{3/2}\\right]_0^{${bT}}`, `= \\tfrac{\\pi}{6}\\left(${B}^3 - 1\\right) = ${fp2Integ_pi(N, 6)}`] };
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
  /* fs2-cont helpers: the density n x^(n-1) / a^n on [0, a], written simply */
  const fcPdf_ = (n, a) => { const c = F(n, a ** n); return `${c === '1' ? '' : c}${n === 1 ? '' : n === 2 ? 'x' : `x^{${n - 1}}`}`; };
  G['fs2-cont'] = (r) => {
    const kind = r.int(0, 9);
    if (kind === 3) { /* find k for other densities */
      const a = r.int(2, 6), v = r.int(0, 3);
      if (v === 0) return { q: `$f(x) = kx(${a} - x)$ for $0 \\le x \\le ${a}$, and $0$ otherwise, is a probability density function. Find $k$.`, how: one, nums: [6 / a ** 3], a: F(6, a ** 3),
        sol: [`\\displaystyle\\int_0^{${a}} k(${a}x - x^2)\\,dx = k\\left[\\dfrac{${a}x^2}{2} - \\dfrac{x^3}{3}\\right]_0^{${a}}`, `= k\\left(${F(a ** 3, 2)} - ${F(a ** 3, 3)}\\right) = ${F(a ** 3, 6)}k = 1`, `k = ${F(6, a ** 3)}`] };
      if (v === 1) { const c = r.int(1, 4), den = a * a + 2 * c * a;
        return { q: `$f(x) = k(x + ${c})$ for $0 \\le x \\le ${a}$, and $0$ otherwise, is a probability density function. Find $k$.`, how: one, nums: [2 / den], a: F(2, den),
          sol: [`\\displaystyle\\int_0^{${a}} k(x + ${c})\\,dx = k\\left[\\dfrac{x^2}{2} + ${c}x\\right]_0^{${a}}`, `= k\\left(${F(a * a, 2)} + ${c * a}\\right) = ${F(den, 2)}k = 1`, `k = ${F(2, den)}`] }; }
      if (v === 2) return { q: `$f(x) = kx^3$ for $0 \\le x \\le ${a}$, and $0$ otherwise, is a probability density function. Find $k$.`, how: one, nums: [4 / a ** 4], a: F(4, a ** 4),
        sol: [`\\displaystyle\\int_0^{${a}} kx^3\\,dx = \\dfrac{k(${a})^4}{4} = ${F(a ** 4, 4)}k = 1`, `k = ${F(4, a ** 4)}`] };
      return { q: `$f(x) = \\dfrac{k}{x^2}$ for $1 \\le x \\le ${a}$, and $0$ otherwise, is a probability density function. Find $k$.`, how: one, nums: [a / (a - 1)], a: F(a, a - 1),
        sol: [`\\displaystyle\\int_1^{${a}} kx^{-2}\\,dx = k\\left[-\\dfrac1x\\right]_1^{${a}} = k\\left(1 - \\tfrac{1}{${a}}\\right)`, `${F(a - 1, a)}k = 1 \\Rightarrow k = ${F(a, a - 1)}`] };
    }
    if (kind === 4) { /* a probability as an area */
      const n = r.int(1, 3) + 1, a = r.int(2, 6), lo = r.int(0, a - 1), hi = r.int(lo + 1, a); if (lo === 0 && hi === a) return G['fs2-cont'](r);
      const num = hi ** n - lo ** n, den = a ** n, ask = lo === 0 ? `X < ${hi}` : hi === a ? `X > ${lo}` : `${lo} < X < ${hi}`;
      return { q: `$X$ has probability density function $f(x) = ${fcPdf_(n, a)}$ for $0 \\le x \\le ${a}$, and $0$ otherwise. Find $P(${ask})$.`, how: one, nums: [num / den], a: F(num, den),
        sol: [`P(${ask}) = \\displaystyle\\int_{${lo}}^{${hi}} ${fcPdf_(n, a)}\\,dx = \\left[\\dfrac{x^{${n}}}{${den}}\\right]_{${lo}}^{${hi}}`, `= \\dfrac{${hi ** n} - ${lo ** n}}{${den}} = ${F(num, den)}`] };
    }
    if (kind === 5) { /* the variance */
      const n = r.int(2, 4), a = r.int(1, 6), vn = n * a * a, vd = (n + 1) ** 2 * (n + 2);
      return { q: `$X$ has probability density function $f(x) = ${fcPdf_(n, a)}$ for $0 \\le x \\le ${a}$, and $0$ otherwise. Find $\\operatorname{Var}(X)$.`, how: one, nums: [vn / vd], a: F(vn, vd),
        sol: [`E(X) = \\displaystyle\\int_0^{${a}} x f(x)\\,dx = ${F(n * a, n + 1)}`, `E(X^2) = \\displaystyle\\int_0^{${a}} x^2 f(x)\\,dx = ${F(n * a * a, n + 2)}`, `\\operatorname{Var}(X) = ${F(n * a * a, n + 2)} - \\left(${F(n * a, n + 1)}\\right)^2 = ${F(vn, vd)}`] };
    }
    if (kind === 6) { /* the continuous uniform distribution */
      const a = r.int(-5, 6), w = r.int(2, 12), b = a + w, v = r.int(0, 2);
      if (v === 0) return { q: `$X$ is uniformly distributed on $[${a}, ${b}]$. Find $E(X)$ and $\\operatorname{Var}(X)$.`, how: 'Type E(X), then Var(X), separated by a comma.', ordered: true, nums: [(a + b) / 2, (w * w) / 12], a: `E(X) = ${F(a + b, 2)},\\ \\operatorname{Var}(X) = ${F(w * w, 12)}`,
        sol: [`E(X) = \\dfrac{${a} + ${sq(b)}}{2} = ${F(a + b, 2)}`, `\\operatorname{Var}(X) = \\dfrac{(${b} - ${sq(a)})^2}{12} = ${EL.gcd(w * w, 12) > 1 ? `\\dfrac{${w * w}}{12} = ` : ''}${F(w * w, 12)}`] };
      if (v === 1) { const c = r.int(a, b - 1), d = r.int(c + 1, b); if (c === a && d === b) return G['fs2-cont'](r);
        return { q: `$X$ is uniformly distributed on $[${a}, ${b}]$. Find $P(${c} < X < ${d})$.`, how: one, nums: [(d - c) / w], a: F(d - c, w),
          sol: [`f(x) = \\dfrac{1}{${w}} \\text{ for } ${a} \\le x \\le ${b}`, `P(${c} < X < ${d}) = \\dfrac{${d} - ${sq(c)}}{${w}} = ${F(d - c, w)}`] }; }
      const h = r.int(1, 6), m = r.int(-4, 8);
      return { q: `$X$ is uniformly distributed on $[a, b]$, with $E(X) = ${m}$ and $\\operatorname{Var}(X) = ${F(h * h, 3)}$. Find $a$ and $b$.`, how: 'Type a, then b, separated by a comma.', ordered: true, nums: [m - h, m + h], a: `a = ${m - h},\\ b = ${m + h}`,
        sol: [`\\dfrac{a + b}{2} = ${m} \\Rightarrow a + b = ${2 * m}`, `\\dfrac{(b - a)^2}{12} = ${F(h * h, 3)} \\Rightarrow (b - a)^2 = ${4 * h * h} \\Rightarrow b - a = ${2 * h}`, `a = ${m - h},\\ b = ${m + h}`] };
    }
    if (kind === 7) { /* from the cumulative distribution function */
      const n = r.int(2, 3), a = r.int(2, 5), den = a ** n, Fx = `\\dfrac{x^{${n}}}{${den}}`, lead = `$X$ has cumulative distribution function $F(x) = 0$ for $x < 0$, $F(x) = ${Fx}$ for $0 \\le x \\le ${a}$, and $F(x) = 1$ for $x > ${a}$.`;
      if (r() < 0.5) { const [pc, name] = r.pick([[0.75, 'upper quartile'], [0.25, 'lower quartile'], [0.9, '90th percentile'], [0.1, '10th percentile'], [0.8, '80th percentile']]), v = a * pc ** (1 / n);
        return { q: `${lead} Find the ${name} of $X$, to 3 significant figures.`, how: sf3, sf: 3, nums: [v], tol: 0.005, a: EL.sig(v, 3) + '',
          sol: [`F(q) = ${pc} \\Rightarrow \\dfrac{q^{${n}}}{${den}} = ${pc}`, `q^{${n}} = ${rd(pc * den, 4)}`, `q = ${n === 2 ? `\\sqrt{${rd(pc * den, 4)}}` : `\\sqrt[3]{${rd(pc * den, 4)}}`} = ${EL.sig(v, 4)}`] }; }
      const lo = r.int(0, a - 1), hi = r.int(lo + 1, a); if (lo === 0 && hi === a) return G['fs2-cont'](r);
      return { q: `${lead} Find $P(${lo} < X \\le ${hi})$.`, how: one, nums: [(hi ** n - lo ** n) / den], a: F(hi ** n - lo ** n, den),
        sol: [`P(${lo} < X \\le ${hi}) = F(${hi}) - F(${lo})`, `= \\dfrac{${hi ** n}}{${den}} - \\dfrac{${lo ** n}}{${den}} = ${F(hi ** n - lo ** n, den)}`] };
    }
    if (kind === 8) { /* the mode */
      const a = r.int(2, 9), v = r.int(0, 2);
      if (v === 0) return { q: `$X$ has probability density function $f(x) = kx^2(${a} - x)$ for $0 \\le x \\le ${a}$, and $0$ otherwise, where $k$ is a positive constant. Find the mode of $X$.`, how: one, nums: [(2 * a) / 3], a: F(2 * a, 3),
        sol: [`f'(x) = k(${2 * a}x - 3x^2) = kx(${2 * a} - 3x)`, `f'(x) = 0 \\Rightarrow x = ${F(2 * a, 3)} \\ (\\text{not } 0 \\text{, where } f = 0)`, `\\text{mode} = ${F(2 * a, 3)}`] };
      if (v === 1) return { q: `$X$ has probability density function $f(x) = kx(${a} - x)^2$ for $0 \\le x \\le ${a}$, and $0$ otherwise, where $k$ is a positive constant. Find the mode of $X$.`, how: one, nums: [a / 3], a: F(a, 3),
        sol: [`f'(x) = k\\left[(${a} - x)^2 - 2x(${a} - x)\\right] = k(${a} - x)(${a} - 3x)`, `f'(x) = 0 \\Rightarrow x = ${F(a, 3)} \\ (\\text{at } x = ${a},\\ f = 0)`, `\\text{mode} = ${F(a, 3)}`] };
      const m = a / Math.sqrt(3);
      return { q: `$X$ has probability density function $f(x) = kx(${a * a} - x^2)$ for $0 \\le x \\le ${a}$, and $0$ otherwise, where $k$ is a positive constant. Find the mode of $X$, to 3 significant figures.`, how: sf3, sf: 3, nums: [m], tol: 0.005, a: EL.sig(m, 3) + '',
        sol: [`f'(x) = k(${a * a} - 3x^2)`, `f'(x) = 0 \\Rightarrow x^2 = ${F(a * a, 3)},\\ x = \\dfrac{${a}}{\\sqrt3}`, `\\text{mode} = ${EL.sig(m, 4)}`] };
    }
    if (kind === 9) { /* expectations of functions of X */
      const a = r.int(2, 6), v = r.int(0, 2), pdf = fcPdf_(2, a), lead = `$X$ has probability density function $f(x) = ${pdf}$ for $0 \\le x \\le ${a}$, and $0$ otherwise.`;
      if (v === 0) { const c = r.nz(-4, 5), d = r.int(-6, 6), num = 2 * a * c + 3 * d, Y = `${c === 1 ? '' : c === -1 ? '-' : c}X${d === 0 ? '' : d < 0 ? ` - ${-d}` : ` + ${d}`}`;
        return { q: `${lead} Find $E(${Y})$.`, how: one, nums: [num / 3], a: F(num, 3),
          sol: [`E(X) = \\displaystyle\\int_0^{${a}} x \\cdot ${pdf}\\,dx = ${F(2 * a, 3)}`, `E(${Y}) = ${c === 1 ? '' : c === -1 ? '-' : c}E(X)${d === 0 ? '' : d < 0 ? ` - ${-d}` : ` + ${d}`}`, `= ${c} \\times ${F(2 * a, 3)}${d === 0 ? '' : d < 0 ? ` - ${-d}` : ` + ${d}`} = ${F(num, 3)}`] }; }
      if (v === 1) return { q: `${lead} Find $E\\left(\\dfrac{1}{X}\\right)$.`, how: one, nums: [2 / a], a: F(2, a),
        sol: [`E\\left(\\dfrac1X\\right) = \\displaystyle\\int_0^{${a}} \\dfrac1x \\cdot ${pdf}\\,dx = \\int_0^{${a}} ${F(2, a * a)}\\,dx`, `= ${F(2, a * a)} \\times ${a} = ${F(2, a)}`] };
      const c = r.int(2, 5);
      return { q: `${lead} Find $\\operatorname{Var}(${c}X)$.`, how: one, nums: [(c * c * a * a) / 18], a: F(c * c * a * a, 18),
        sol: [`E(X) = ${F(2 * a, 3)},\\quad E(X^2) = \\displaystyle\\int_0^{${a}} x^2 \\cdot ${pdf}\\,dx = ${F(a * a, 2)}`, `\\operatorname{Var}(X) = ${F(a * a, 2)} - \\left(${F(2 * a, 3)}\\right)^2 = ${F(a * a, 18)}`, `\\operatorname{Var}(${c}X) = ${c * c} \\times ${F(a * a, 18)} = ${F(c * c * a * a, 18)}`] };
    }
    const a = r.int(1, 6), t = kind;
    if (t === 0) return { q: `$f(x) = kx^2$ for $0 \\le x \\le ${a}$ (and 0 otherwise) is a probability density function. Find $k$.`, how: one, nums: [3 / a ** 3], a: F(3, a ** 3), sol: [`\\int_0^{${a}} kx^2\\,dx = \\dfrac{k(${a})^3}{3} = 1`, `k = ${F(3, a ** 3)}`] };
    if (t === 1) return { q: `$X$ has probability density function $f(x) = \\dfrac{3x^2}{${a ** 3}}$ for $0 \\le x \\le ${a}$. Find $E(X)$.`, how: one, nums: [(3 * a) / 4], a: F(3 * a, 4), sol: [`E(X) = \\int_0^{${a}} x \\cdot \\dfrac{3x^2}{${a ** 3}}\\,dx = \\dfrac{3}{${a ** 3}} \\cdot \\dfrac{${a}^4}{4} = ${F(3 * a, 4)}`] };
    const m = a / Math.SQRT2;
    return { q: `$X$ has probability density function $f(x) = \\dfrac{2x}{${a * a}}$ for $0 \\le x \\le ${a}$. Find the median of $X$, to 3 s.f.`, how: sf3, sf: 3, nums: [m], a: EL.sig(m, 3) + '', sol: [`F(m) = \\dfrac{m^2}{${a * a}} = \\tfrac12`, `m = \\dfrac{${a}}{\\sqrt2} = ${EL.sig(m, 4)}`] };
  };
  G['fs2-combo'] = (r) => {
    /* the difference of the means stays within 1.8 standard deviations, so the answer is never a bare 0.000 or 1.000 */
    const s1 = r.int(2, 8), s2 = r.int(2, 8), vv = s1 * s1 + s2 * s2, lim = Math.floor(1.8 * Math.sqrt(vv)), mean = r.int(-lim, lim), m1 = r.int(25, 60), m2 = m1 - mean, z = -mean / Math.sqrt(vv), v = 1 - Phi(z);
    return { q: `$X \\sim N(${m1}, ${s1 * s1})$ and $Y \\sim N(${m2}, ${s2 * s2})$ are independent. Find $P(X > Y)$, to 3 decimal places.`, how: dp(3), nums: [v], tol: 6e-4, a: EL.round(v, 3).toFixed(3),
      sol: [`X - Y \\sim N(${mean}, ${s1 * s1} + ${s2 * s2}) = N(${mean}, ${vv})`, `P(X - Y > 0) = P\\left(Z > \\dfrac{0 - ${sq(mean)}}{\\sqrt{${vv}}}\\right) = P(Z > ${rd(z, 3)})`, `= ${EL.round(v, 3).toFixed(3)}`] };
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

  /* ---------- IGCSE Core (Cambridge 0580 Core, C1–C9) ---------- */
  /* IGCSE Core · Number (C1.1–C1.16) */
  {
    const gcdA = EL.gcd;
    const bigA = (n) => (Math.abs(n) < 10000 ? String(n) : String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\\,'));
    const moneyA = (v) => { const c = Math.round(v * 100) / 100; return Number.isInteger(c) ? String(c) : c.toFixed(2); };
    const cents = (v) => (Math.round(v * 100) / 100).toFixed(2);
    const pad2 = (n) => String(n).padStart(2, '0');
    const clock24 = (t) => { t = ((t % 1440) + 1440) % 1440; return `${pad2(Math.floor(t / 60))} ${pad2(t % 60)}`; };
    const clock12 = (t) => { t = ((t % 1440) + 1440) % 1440; const h = Math.floor(t / 60), m = t % 60; return `${h % 12 === 0 ? 12 : h % 12}.${pad2(m)} ${h < 12 ? 'a.m.' : 'p.m.'}`; };
    const hmA = (mins) => { const h = Math.floor(mins / 60), m = mins % 60; return [h ? `${h} \\text{ h}` : '', m || !h ? `${m} \\text{ min}` : ''].filter(Boolean).join(' \\ '); };
    const hmHow = 'Type the hours and the minutes, separated by a comma (for example 3, 25).';
    const clockHow = 'Type the hour and the minutes of the 24-hour time, separated by a comma (for example 15, 05).';
    const listHow = 'Type the numbers separated by commas.';
    const ratioHow = 'Type the numbers of the ratio in order, separated by commas (for example 2, 3, 4).';
    const pctHow = 'Type the percentage as a number, without the % sign.';
    const sfHow = 'Type the number in full or in standard form, for example 45000 or 4.5 x 10^4.';
    const shuffleA = (r, a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
    const W1 = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' ');
    const W10 = ',,twenty,thirty,forty,fifty,sixty,seventy,eighty,ninety'.split(',');
    const w99 = (n) => (n < 20 ? W1[n] : W10[Math.floor(n / 10)] + (n % 10 ? '-' + W1[n % 10] : ''));
    const w999 = (n) => { const h = Math.floor(n / 100), t = n % 100; return [h ? W1[h] + ' hundred' : '', h && t ? 'and' : '', t ? w99(t) : ''].filter(Boolean).join(' '); };
    const inWords = (n) => {
      const g = [[1e9, 'billion'], [1e6, 'million'], [1e3, 'thousand']], out = []; let rest = n;
      g.forEach(([v, name]) => { const k = Math.floor(rest / v); if (k) { out.push(w999(k) + ' ' + name); rest -= k * v; } });
      if (rest) out.push(out.length && rest < 100 ? 'and ' + w99(rest) : w999(rest));
      return out.join(' ');
    };

    /* ---------- C1.1–C1.2 types of number and sets ---------- */
    const PRA = [2, 3, 5, 7];
    G['ic-types'] = (r) => {
      const k = r.int(0, 7);
      if (k === 0) {
        const g = r.pick([2, 3, 4, 5, 6, 8]), a0 = r.int(2, 7), b0 = r.int(2, 7);
        if (gcdA(a0, b0) !== 1 || a0 === b0) return G['ic-types'](r);
        const a = g * a0, b = g * b0, lcm = g * a0 * b0, hcf = r() < 0.5, big = Math.max(a, b), small = Math.min(a, b);
        if (hcf) return { q: `Find the highest common factor (HCF) of $${a}$ and $${b}$.`, how: one, nums: [g], a: String(g),
          sol: [`${a} = ${g} \\times ${a0},\\quad ${b} = ${g} \\times ${b0}`, `\\text{HCF} = ${g}`] };
        const ms = []; for (let m = big; m <= lcm; m += big) ms.push(m);
        return { q: `Find the lowest common multiple (LCM) of $${a}$ and $${b}$.`, how: one, nums: [lcm], a: String(lcm),
          sol: [`\\text{Multiples of } ${big}: ${ms.join(', ')}`, `${lcm} \\div ${small} = ${lcm / small}, \\text{ so LCM} = ${lcm}`] };
      }
      if (k === 1) {
        const e = [r.int(1, 3), r.int(0, 2), r.int(0, 1), r.int(0, 1)], N = e.reduce((s, x, i) => s * PRA[i] ** x, 1);
        if (N < 24 || N > 420 || e.filter(Boolean).length < 2) return G['ic-types'](r);
        const list = e.flatMap((x, i) => Array(x).fill(PRA[i])), pf = e.map((x, i) => (x ? (x === 1 ? `${PRA[i]}` : `${PRA[i]}^{${x}}`) : '')).filter(Boolean).join(' \\times ');
        return { q: `Write $${N}$ as a product of its prime factors.`, how: 'Type the prime factors separated by commas, repeating any that repeat (for example 2, 2, 3).', nums: list, a: pf,
          sol: [`${N} = ${list.join(' \\times ')}`, `= ${pf}`] };
      }
      if (k === 2) {
        const kind = r.pick(['prime', 'square', 'cube']);
        const pools = { prime: [[11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53], [1, 9, 15, 21, 27, 33, 39, 49, 51, 57, 63, 91]],
          square: [[16, 25, 36, 49, 64, 81, 100, 121, 144, 169], [8, 12, 18, 20, 24, 32, 40, 50, 60, 90]],
          cube: [[8, 27, 64, 125, 1000], [9, 16, 18, 24, 36, 48, 81, 100, 30, 50]] }[kind];
        const yes = shuffleA(r, pools[0]).slice(0, r.int(1, 2)), no = shuffleA(r, pools[1]).slice(0, 6 - yes.length), list = shuffleA(r, yes.concat(no));
        const name = { prime: 'prime numbers', square: 'square numbers', cube: 'cube numbers' }[kind];
        const why = { prime: (v) => `${v} \\text{ has only the factors } 1 \\text{ and } ${v}`, square: (v) => `${v} = ${Math.round(Math.sqrt(v))}^2`, cube: (v) => `${v} = ${Math.round(Math.cbrt(v))}^3` }[kind];
        return { q: `From the list $${list.join(',\\ ')}$, write down all the ${name}.`, how: listHow, nums: yes, a: yes.slice().sort((x, y) => x - y).join(',\\ '), d: 1,
          sol: yes.map(why).concat(kind === 'prime' && list.includes(1) ? ['1 \\text{ is not prime: it has only one factor}'] : []) };
      }
      if (k === 3) {
        const t = r.int(0, 2);
        if (t === 0) { const n = r.int(2, 12); return { q: `Write down the reciprocal of $${n}$.`, how: one, nums: [1 / n], a: `\\tfrac{1}{${n}}`, sol: [`\\text{reciprocal of } ${n} = 1 \\div ${n} = \\tfrac{1}{${n}}`] }; }
        if (t === 1) { const b = r.int(3, 9), a = r.int(2, b - 1); if (gcdA(a, b) !== 1) return G['ic-types'](r);
          return { q: `Write down the reciprocal of $\\dfrac{${a}}{${b}}$.`, how: one, nums: [b / a], a: `\\tfrac{${b}}{${a}}`, sol: [`\\text{Turn the fraction upside down: } \\tfrac{${b}}{${a}}`] }; }
        const [dv, rv] = r.pick([[0.5, 2], [0.25, 4], [0.2, 5], [0.125, 8], [0.4, 2.5], [0.1, 10]]);
        return { q: `Find the reciprocal of $${dv}$.`, how: one, nums: [rv], a: String(rv), sol: [`1 \\div ${dv} = ${rv}`] };
      }
      if (k === 4) {
        const both = r.int(2, 9), oA = r.int(3, 14), oB = r.int(3, 14), nei = r.int(1, 8), N = both + oA + oB + nei, nA = oA + both, nB = oB + both;
        const [A, B, what] = r.pick([['play football', 'play tennis', 'students'], ['have a cat', 'have a dog', 'people'], ['study Art', 'study Music', 'students']]);
        if (r() < 0.5) return { q: `There are ${N} ${what} in a group. ${nA} ${A}, ${nB} ${B} and ${nei} do neither. How many ${A.split(' ')[0] === 'have' ? 'have both' : 'do both'}?`, how: one, nums: [both], a: String(both),
          sol: [`\\text{In at least one set: } ${N} - ${nei} = ${N - nei}`, `${nA} + ${nB} = ${nA + nB}`, `\\text{Both: } ${nA + nB} - ${N - nei} = ${both}`] };
        return { q: `There are ${N} ${what} in a group. ${nA} ${A}, ${nB} ${B} and ${both} do both. How many do neither?`, how: one, nums: [nei], a: String(nei),
          sol: [`\\text{Only the first: } ${nA} - ${both} = ${oA},\\quad \\text{only the second: } ${nB} - ${both} = ${oB}`, `${oA} + ${both} + ${oB} = ${N - nei}`, `\\text{Neither: } ${N} - ${N - nei} = ${nei}`] };
      }
      if (k === 5) {
        const N = r.int(12, 20), m = r.int(2, 4), E = Array.from({ length: N }, (_, i) => i + 1);
        const [bName, bTest] = r.pick([['an even number', (x) => x % 2 === 0], ['an odd number', (x) => x % 2 === 1], ['a prime number', (x) => x > 1 && [2, 3, 5, 7, 11, 13, 17, 19].includes(x)], ['a square number', (x) => [1, 4, 9, 16].includes(x)], ['a factor of 24', (x) => 24 % x === 0]]);
        const A = E.filter((x) => x % m === 0), B = E.filter(bTest), I = A.filter((x) => B.includes(x)), U = E.filter((x) => A.includes(x) || B.includes(x));
        const ask = r.int(0, 2), set = (s) => `\\{${s.join(', ')}\\}`;
        const stem = `$\\mathscr E = \\{x : x \\text{ is an integer}, 1 \\le x \\le ${N}\\}$, $A = \\{x : x \\text{ is a multiple of } ${m}\\}$ and $B = \\{x : x \\text{ is ${bName}}\\}$.`;
        if (ask === 0 && I.length) return { q: `${stem} List the elements of $A \\cap B$.`, how: listHow, nums: I, a: set(I), sol: [`A = ${set(A)}`, `B = ${set(B)}`, `A \\cap B = ${set(I)}`] };
        if (ask === 1) return { q: `${stem} Find $n(A \\cup B)$.`, how: one, nums: [U.length], a: String(U.length), sol: [`A = ${set(A)}`, `B = ${set(B)}`, `A \\cup B = ${set(U)}, \\text{ so } n(A \\cup B) = ${U.length}`] };
        return { q: `${stem} Find $n(A')$.`, how: one, nums: [N - A.length], a: String(N - A.length), sol: [`n(A) = ${A.length}`, `n(A') = ${N} - ${A.length} = ${N - A.length}`] };
      }
      if (k === 6) {
        const a = r.pick([6, 8, 10, 12, 15]), b = r.pick([8, 9, 10, 12, 14, 15, 18, 20]); if (a === b || a % b === 0 || b % a === 0) return G['ic-types'](r);
        const l = (a * b) / gcdA(a, b), ma = [], mb = []; for (let x = a; x <= l; x += a) ma.push(x); for (let x = b; x <= l; x += b) mb.push(x);
        if (l > 120) return G['ic-types'](r);
        return { q: `Bus A leaves a bus station every ${a} minutes and bus B every ${b} minutes. They both leave together at 8 a.m. After how many minutes do they next leave together?`, how: one, nums: [l], a: `${l} \\text{ minutes}`,
          sol: [`\\text{A: } ${ma.join(', ')}`, `\\text{B: } ${mb.join(', ')}`, `\\text{LCM of } ${a} \\text{ and } ${b} = ${l}`] };
      }
      const N = r.pick([1e6, 1e9, 1e3]) * r.int(1, 9) + (r() < 0.5 ? r.int(0, 9) * 1e4 : 0) + (r() < 0.6 ? r.int(1, 99) : r.int(1, 999));
      return { q: `Write <b>${inWords(N)}</b> in figures.`, how: 'Type the number in figures, with no spaces or commas.', nums: [N], a: bigA(N), d: 1,
        sol: [`${bigA(N)}`] };
    };

    /* ---------- C1.3–C1.6 powers, roots, fractions, decimals, the four operations ---------- */
    G['ic-fdp'] = (r) => {
      const k = r.int(0, 6);
      if (k === 0) {
        const t = r.int(0, 3);
        if (t === 0) { const n = r.int(4, 15); return { q: `Write down the value of $\\sqrt{${n * n}}$.`, how: one, nums: [n], a: String(n), sol: [`${n} \\times ${n} = ${n * n}, \\text{ so } \\sqrt{${n * n}} = ${n}`] }; }
        if (t === 1) { const n = r.pick([2, 3, 4, 5, 10]); return { q: `Write down the value of $\\sqrt[3]{${n ** 3}}$.`, how: one, nums: [n], a: String(n), sol: [`${n} \\times ${n} \\times ${n} = ${n ** 3}, \\text{ so } \\sqrt[3]{${n ** 3}} = ${n}`] }; }
        if (t === 2) { const a = r.int(2, 9), c = r.pick([2, 3, 4, 5]); return { q: `Work out $${a}^2 \\times \\sqrt[3]{${c ** 3}}$.`, how: one, nums: [a * a * c], a: String(a * a * c), sol: [`${a}^2 = ${a * a},\\quad \\sqrt[3]{${c ** 3}} = ${c}`, `${a * a} \\times ${c} = ${a * a * c}`] }; }
        const [b, n] = r.pick([[2, 4], [2, 5], [2, 6], [3, 4], [10, 4], [2, 10], [3, 5]]);
        return { q: `Work out $${b}^{${n}}$.`, how: one, nums: [b ** n], a: String(b ** n), sol: [`${Array(n).fill(b).join(' \\times ')} = ${b ** n}`] };
      }
      if (k === 1) {
        const [p, q] = r.pick([[1, 4], [3, 4], [2, 5], [3, 5], [4, 5], [1, 8], [3, 8], [5, 8], [7, 8], [7, 20], [9, 20], [3, 25], [7, 10], [13, 20], [11, 25], [17, 50]]), v = p / q, pc = rd(v * 100, 4), t = r.int(0, 2);
        if (t === 0) return { q: `Write $\\dfrac{${p}}{${q}}$ as a decimal.`, how: one, nums: [v], a: String(v), sol: [`${p} \\div ${q} = ${v}`] };
        if (t === 1) return { q: `Write $\\dfrac{${p}}{${q}}$ as a percentage.`, how: pctHow, nums: [pc], a: `${pc}\\%`, sol: [`${p} \\div ${q} = ${v}`, `${v} \\times 100 = ${pc}\\%`] };
        const dl = String(v).split('.')[1].length, den = 10 ** dl, top = rd(v * den, 0);
        return { q: `Write $${v}$ as a fraction in its simplest form.`, how: 'Type a fraction such as 7/20.', nums: [v], a: `\\tfrac{${p}}{${q}}`, sol: [`${v} = \\dfrac{${top}}{${den}}`, `= \\dfrac{${p}}{${q}} \\text{ (dividing top and bottom by } ${top / p}\\text{)}`] };
      }
      if (k === 2) {
        const b = r.pick([3, 4, 5, 6, 8]), d = r.pick([2, 3, 4, 5, 6, 9, 10]), a = r.int(1, b - 1), c = r.int(1, d - 1), op = r.pick(['+', '-', '\\times', '\\div']);
        if (gcdA(a, b) !== 1 || gcdA(c, d) !== 1 || b === d) return G['ic-fdp'](r);
        const L = (b * d) / gcdA(b, d);
        if (op === '+' || op === '-') { const s = op === '+' ? 1 : -1, n = a * (L / b) + s * c * (L / d);
          return { q: `Work out $\\dfrac{${a}}{${b}} ${op} \\dfrac{${c}}{${d}}$. Give your answer as a fraction in its simplest form.`, how: one, nums: [n / L], a: F(n, L),
            sol: [`= \\dfrac{${a * (L / b)}}{${L}} ${op} \\dfrac{${c * (L / d)}}{${L}}`, `= \\dfrac{${n}}{${L}}`].concat(F(n, L) !== `\\tfrac{${n}}{${L}}` ? [`= ${F(n, L)}`] : []) };
        }
        if (op === '\\times') return { q: `Work out $\\dfrac{${a}}{${b}} \\times \\dfrac{${c}}{${d}}$. Give your answer in its simplest form.`, how: one, nums: [(a * c) / (b * d)], a: F(a * c, b * d),
          sol: [`= \\dfrac{${a} \\times ${c}}{${b} \\times ${d}} = \\dfrac{${a * c}}{${b * d}}`, `= ${F(a * c, b * d)}`] };
        return { q: `Work out $\\dfrac{${a}}{${b}} \\div \\dfrac{${c}}{${d}}$. Give your answer in its simplest form.`, how: one, nums: [(a * d) / (b * c)], a: F(a * d, b * c),
          sol: [`= \\dfrac{${a}}{${b}} \\times \\dfrac{${d}}{${c}}`, `= \\dfrac{${a * d}}{${b * c}} = ${F(a * d, b * c)}`] };
      }
      if (k === 3) {
        const w1 = r.int(1, 3), d1 = r.pick([2, 3, 4, 5]), n1 = r.int(1, d1 - 1), w2 = r.int(1, 2), d2 = r.pick([2, 3, 4, 5, 6]), n2 = r.int(1, d2 - 1), op = r.pick(['+', '\\times', '\\div']);
        if (gcdA(n1, d1) !== 1 || gcdA(n2, d2) !== 1) return G['ic-fdp'](r);
        const t1 = w1 * d1 + n1, t2 = w2 * d2 + n2;
        const [N, D] = op === '+' ? [t1 * d2 + t2 * d1, d1 * d2] : op === '\\times' ? [t1 * t2, d1 * d2] : [t1 * d2, d1 * t2];
        if (N <= D || (N / gcdA(N, D)) % (D / gcdA(N, D)) === 0) return G['ic-fdp'](r);
        const g = gcdA(N, D), n = N / g, dd = D / g, w = Math.floor(n / dd), m = n - w * dd, mixed = m === 0 ? String(w) : `${w || ''}\\tfrac{${m}}{${dd}}`;
        const mid = op === '+' ? `\\dfrac{${t1 * d2}}{${d1 * d2}} + \\dfrac{${t2 * d1}}{${d1 * d2}}` : op === '\\times' ? `\\dfrac{${t1} \\times ${t2}}{${d1} \\times ${d2}}` : `\\dfrac{${t1}}{${d1}} \\times \\dfrac{${d2}}{${t2}}`;
        return { q: `Work out $${w1}\\tfrac{${n1}}{${d1}} ${op} ${w2}\\tfrac{${n2}}{${d2}}$. Give your answer as a mixed number in its simplest form.`, how: 'Type an improper fraction such as 17/6, or a mixed number as 2+5/6.', nums: [N / D], tol: 1e-7, a: mixed,
          sol: [`= \\dfrac{${t1}}{${d1}} ${op} \\dfrac{${t2}}{${d2}}`, `= ${mid} = \\dfrac{${N}}{${D}}`, `= ${mixed}`] };
      }
      if (k === 4) {
        const a = r.int(2, 9), b = r.int(2, 6), c = r.int(2, 6), t = r.int(0, 4);
        if (t === 0) return { q: `Work out $${a} + ${b} \\times ${c}$.`, how: one, nums: [a + b * c], a: String(a + b * c), sol: [`${b} \\times ${c} = ${b * c} \\text{ first}`, `${a} + ${b * c} = ${a + b * c}`] };
        if (t === 1) return { q: `Work out $(${a} + ${b}) \\times ${c}$.`, how: one, nums: [(a + b) * c], a: String((a + b) * c), sol: [`\\text{Brackets first: } ${a} + ${b} = ${a + b}`, `${a + b} \\times ${c} = ${(a + b) * c}`] };
        if (t === 2) return { q: `Work out $${a * c} - ${b}^2 \\div ${b}$.`, how: one, nums: [a * c - b], a: String(a * c - b), sol: [`${b}^2 = ${b * b}, \\quad ${b * b} \\div ${b} = ${b}`, `${a * c} - ${b} = ${a * c - b}`] };
        if (t === 3) return { q: `Work out $-${a} \\times ${b} + ${c * 5}$.`, how: one, nums: [-a * b + c * 5], a: String(-a * b + c * 5), sol: [`-${a} \\times ${b} = -${a * b}`, `-${a * b} + ${c * 5} = ${-a * b + c * 5}`] };
        return { q: `Work out $(-${a}) \\times (-${b}) - ${c}$.`, how: one, nums: [a * b - c], a: String(a * b - c), sol: [`(-${a}) \\times (-${b}) = ${a * b} \\text{ (negative times negative is positive)}`, `${a * b} - ${c} = ${a * b - c}`] };
      }
      if (k === 5) {
        const t0 = -r.int(2, 15), up = r.int(5, 20), place = r.pick(['At midnight', 'At 6 a.m.', 'At dawn']);
        if (r() < 0.5) return { q: `${place} the temperature was $${t0}\\,^\\circ\\text{C}$. By midday it had risen by $${up}$ degrees. Find the temperature at midday.`, how: one, nums: [t0 + up], a: `${t0 + up}\\,^\\circ\\text{C}`, sol: [`${t0} + ${up} = ${t0 + up}`] };
        const hi = r.int(1, 12);
        return { q: `The temperature in a town was $${hi}\\,^\\circ\\text{C}$ in the afternoon and $${t0}\\,^\\circ\\text{C}$ at night. By how many degrees did the temperature fall?`, how: one, nums: [hi - t0], a: `${hi - t0} \\text{ degrees}`, sol: [`${hi} - (${t0}) = ${hi} + ${-t0} = ${hi - t0}`] };
      }
      const pool = [[0.25, '\\tfrac14'], [0.3, '30\\%'], [0.35, '\\tfrac{7}{20}'], [0.375, '\\tfrac38'], [0.4, '0.4'], [0.42, '42\\%'], [0.45, '0.45'], [0.48, '\\tfrac{12}{25}'], [0.5, '\\tfrac12'], [0.55, '55\\%'], [0.6, '\\tfrac35'], [0.625, '\\tfrac58'], [0.65, '0.65'], [0.7, '70\\%'], [0.72, '\\tfrac{18}{25}'], [0.75, '0.75'], [0.8, '\\tfrac45']];
      const s = r.int(0, pool.length - 5), pick = shuffleA(r, pool.slice(s, s + 5)).slice(0, 4), sorted = pick.slice().sort((x, y) => x[0] - y[0]);
      return { q: `Write these in order of size, starting with the smallest: $${pick.map((x) => x[1]).join(', \\quad ')}$.`, how: 'Type them as decimals, smallest first, separated by commas.', nums: sorted.map((x) => x[0]), ordered: true, a: sorted.map((x) => x[1]).join(' < '),
        sol: [pick.filter((x) => x[1] !== String(x[0])).map((x) => `${x[1]} = ${x[0]}`).join(', \\quad '), sorted.map((x) => x[1]).join(' < ')] };
    };

    /* ---------- C1.7–C1.8 indices and standard form ---------- */
    const sfTex = (v) => { const e = Math.floor(Math.log10(Math.abs(v)) + 1e-9), m = rd(v / 10 ** e, 6); return `${m} \\times 10^{${e}}`; };
    G['ic-stdform'] = (r) => {
      const k = r.int(0, 5);
      if (k === 0) {
        const m = r.int(11, 99) / 10, e = r.pick([3, 4, 5, 6, 7, -2, -3, -4, -5]), v = rd(m * 10 ** e, 12);
        const full = e > 0 ? bigA(v) : String(v);
        return { q: `Write $${full}$ in standard form.`, how: sfHow, nums: [v], tol: 1e-9, a: `${m} \\times 10^{${e}}`, d: 1,
          sol: [`${m} \\text{ lies between 1 and 10}`, `\\text{the point moves ${Math.abs(e)} places, so } ${full} = ${m} \\times 10^{${e}}`] };
      }
      if (k === 1) {
        const m = r.int(11, 99) / 10, e = r.pick([3, 4, 5, 6, -2, -3, -4]), v = rd(m * 10 ** e, 12), full = e > 0 ? bigA(v) : String(v);
        return { q: `Write $${m} \\times 10^{${e}}$ as an ordinary number.`, how: 'Type the number in full, with no spaces or commas.', nums: [v], tol: 1e-9, a: full,
          sol: [`\\text{Move the digits ${Math.abs(e)} places ${e > 0 ? 'to make it bigger' : 'to make it smaller'}}`, `= ${full}`] };
      }
      if (k === 2) {
        const b = r.pick([2, 3, 5, 7, 10]), p = r.int(2, 9), q = r.int(2, 6), t = r.int(0, 2);
        if (t === 0) return { q: `$${b}^{${p}} \\times ${b}^{${q}} = ${b}^{k}$. Find the value of $k$.`, how: one, nums: [p + q], a: `k = ${p + q}`, sol: [`\\text{Multiply: add the indices}`, `${p} + ${q} = ${p + q}`] };
        if (t === 1) return { q: `$${b}^{${p + q}} \\div ${b}^{${q}} = ${b}^{k}$. Find the value of $k$.`, how: one, nums: [p], a: `k = ${p}`, sol: [`\\text{Divide: subtract the indices}`, `${p + q} - ${q} = ${p}`] };
        return { q: `$(${b}^{${p}})^{${q}} = ${b}^{k}$. Find the value of $k$.`, how: one, nums: [p * q], a: `k = ${p * q}`, sol: [`\\text{A power of a power: multiply the indices}`, `${p} \\times ${q} = ${p * q}`] };
      }
      if (k === 3) {
        const t = r.int(0, 3);
        if (t === 0) { const b = r.int(2, 9), n = b <= 4 ? r.int(1, 3) : r.int(1, 2); return { q: `Find the value of $${b}^{-${n}}$.`, how: 'Type a fraction such as 1/49.', nums: [1 / b ** n], tol: 1e-9, a: `\\tfrac{1}{${b ** n}}`, sol: [`${b}^{-${n}} = \\dfrac{1}{${b}^{${n}}} = \\dfrac{1}{${b ** n}}`] }; }
        if (t === 1) { const b = r.int(2, 99); return { q: `Write down the value of $${b}^0$.`, how: one, nums: [1], a: '1', sol: [`\\text{Any non-zero number to the power 0 is } 1`] }; }
        if (t === 2) { const b = r.pick([2, 3, 5]), m = r.int(2, 5), n = r.int(m + 1, m + 3), v = b ** (n - m); return { q: `Find the value of $${b}^{-${m}} \\times ${b}^{${n}}$.`, how: one, nums: [v], a: String(v), sol: [`${b}^{-${m} + ${n}} = ${b}^{${n - m}}`, `= ${v}`] }; }
        const n = r.int(2, 4); return { q: `Write $10^{-${n}}$ as a decimal.`, how: one, nums: [10 ** -n], tol: 1e-9, a: (10 ** -n).toFixed(n), sol: [`10^{-${n}} = \\dfrac{1}{${10 ** n}} = ${(10 ** -n).toFixed(n)}`] };
      }
      const A = r.int(12, 95) / 10, n = r.int(2, 8), B = r.int(12, 95) / 10, m = r.nz(-5, 5), mul = k === 4;
      if (A * 10 % 10 === 0 || B * 10 % 10 === 0) return G['ic-stdform'](r);
      const v = mul ? A * B * 10 ** (n + m) : (A / B) * 10 ** (n - m), mant = mul ? rd(A * B, 4) : rd(A / B, 6);
      if (!mul && Math.abs(rd(A / B, 2) - A / B) > 1e-9) return G['ic-stdform'](r);
      const ans = sfTex(v);
      if (/10\^\{0\}/.test(ans)) return G['ic-stdform'](r);
      return { q: `Use your calculator to work out $(${A} \\times 10^{${n}}) ${mul ? '\\times' : '\\div'} (${B} \\times 10^{${m}})$. Give your answer in standard form.`, how: 'Type standard form like 2.4 x 10^4.', nums: [v], sf: 3, a: ans,
        sol: [`${A} ${mul ? '\\times' : '\\div'} ${B} = ${mant}`, `10^{${n}} ${mul ? '\\times' : '\\div'} 10^{${m}} = 10^{${mul ? n + m : n - m}}`, `${mant} \\times 10^{${mul ? n + m : n - m}} = ${ans}`] };
    };

    /* ---------- C1.9–C1.10 estimation and limits of accuracy ---------- */
    G['ic-accuracy'] = (r) => {
      const k = r.int(0, 5);
      if (k === 0) {
        const X = r.int(100000, 999999), dps = r.int(1, 3), x = X / 10000, cut = 10 ** (4 - dps);
        if (X % cut === cut / 2 || X % 10 === 0) return G['ic-accuracy'](r);
        const v = Math.round(X / cut) / 10 ** dps;
        return { q: `Write $${x}$ correct to ${dps} decimal place${dps > 1 ? 's' : ''}.`, how: dp(dps), nums: [v], dp: dps, a: v.toFixed(dps),
          sol: [`\\text{The next digit is } ${String(X)[2 + dps]}${+String(X)[2 + dps] >= 5 ? ' \\ge 5, \\text{ so round up}' : ' < 5, \\text{ so round down}'}`, `${v.toFixed(dps)}`] };
      }
      if (k === 1) {
        const D = r.int(1000, 9999), e = r.pick([-6, -5, -4, -3, -2, 1, 2]), s = r.int(1, 3), x = rd(D * 10 ** e, 10), cut = 10 ** (4 - s);
        if (D % cut === cut / 2 || D % cut === 0 || Math.round(D / cut) * cut === 10000) return G['ic-accuracy'](r);
        const v = rd(Math.round(D / cut) * cut * 10 ** e, 10), shown = e >= 0 ? bigA(x) : x.toFixed(-e), vs = e >= 0 ? bigA(v) : v.toFixed(Math.max(0, s - 4 - e));
        return { q: `Write $${shown}$ correct to ${s} significant figure${s > 1 ? 's' : ''}.`, how: `Type the number, correct to ${s} significant figure${s > 1 ? 's' : ''}.`, nums: [v], sf: s, a: vs,
          sol: [`\\text{Count ${s} figure${s > 1 ? 's' : ''} from the first non-zero digit; the next digit is } ${String(D)[s]}`, `${vs}`] };
      }
      if (k === 2) {
        const x = r.int(1001, 99999), u = r.pick([10, 100, 1000]); if (x % u === u / 2) return G['ic-accuracy'](r);
        const v = Math.round(x / u) * u;
        return { q: `Write $${bigA(x)}$ correct to the nearest ${bigA(u)}.`, how: one, nums: [v], a: bigA(v), d: 1, sol: [`${bigA(x)} \\text{ lies between } ${bigA(Math.floor(x / u) * u)} \\text{ and } ${bigA(Math.ceil(x / u) * u)}`, `\\text{nearer to } ${bigA(v)}`] };
      }
      if (k === 3) {
        const b1 = r.pick([20, 30, 40, 50, 60, 70, 80, 90, 200, 300]), b2 = r.int(2, 9), b3 = r.pick([2, 3, 4, 5, 0.2, 0.5]);
        const x1 = rd(b1 + (b1 / 10) * r.int(-4, 4) / 1 + r.int(1, 9) / 10, 1), x2 = rd(b2 + r.int(-40, 40) / 100, 2), x3 = b3 < 1 ? rd(b3 + r.int(-40, 40) / 1000, 3) : rd(b3 + r.int(-40, 40) / 100, 2);
        const r1 = EL.sig(x1, 1), r2 = EL.sig(x2, 1), r3 = EL.sig(x3, 1), est = rd((r1 * r2) / r3, 6);
        if (!Number.isInteger(est) || r1 !== b1 || r2 !== b2 || r3 !== b3) return G['ic-accuracy'](r);
        return { q: `By rounding each number correct to 1 significant figure, estimate the value of $\\dfrac{${x1} \\times ${x2}}{${x3}}$.`, how: one, nums: [est], a: String(est),
          sol: [`${x1} \\approx ${r1},\\quad ${x2} \\approx ${r2},\\quad ${x3} \\approx ${r3}`, `\\dfrac{${r1} \\times ${r2}}{${r3}} = \\dfrac{${rd(r1 * r2, 4)}}{${r3}}`, `= ${est}`] };
      }
      if (k === 4) {
        const [u, un, unit] = r.pick([[1, 'the nearest centimetre', 'cm'], [10, 'the nearest 10 metres', 'm'], [0.1, '1 decimal place', 'kg'], [5, 'the nearest 5 grams', 'g'], [100, 'the nearest 100 kilometres', ''], [1, 'the nearest kilogram', 'kg']]);
        const L = rd(u * r.int(3, 60), 2), lo = rd(L - u / 2, 3), hi = rd(L + u / 2, 3), what = unit === '' ? 'The length of a river is' : unit === 'cm' ? 'A length is' : unit === 'm' ? 'The height of a hill is' : unit === 'g' ? 'The mass of a letter is' : 'The mass of a bag is';
        if (unit === '' && L < 1000) return G['ic-accuracy'](r);
        return { q: `${what} $${unit === '' ? bigA(L) : u === 0.1 ? L.toFixed(1) : L}$${unit ? ' ' + unit : ' km'}, correct to ${un}. Write down the lower bound and the upper bound.`, how: 'Type the lower bound, then the upper bound, separated by a comma.', nums: [lo, hi], ordered: true, a: `${lo} \\le x < ${hi}`,
          sol: [`\\text{Half of } ${u} \\text{ is } ${u / 2}`, `${L} - ${u / 2} = ${lo},\\quad ${L} + ${u / 2} = ${hi}`] };
      }
      const N = r.int(80, 400), c = r.pick([12, 15, 24, 30, 40, 45, 52]); if (N % c === 0) return G['ic-accuracy'](r);
      if (r() < 0.5) return { q: `${N} people go on a school trip. Each bus holds ${c} people. How many buses are needed?`, how: one, nums: [Math.ceil(N / c)], a: String(Math.ceil(N / c)),
        sol: [`${N} \\div ${c} = ${rd(N / c, 2)}${Math.abs(rd(N / c, 2) - N / c) > 1e-9 ? '\\ldots' : ''}`, `\\text{Everyone needs a seat, so round up: } ${Math.ceil(N / c)}`] };
      return { q: `A farm has ${N} eggs. They are packed in boxes of ${c}. How many boxes can be completely filled?`, how: one, nums: [Math.floor(N / c)], a: String(Math.floor(N / c)),
        sol: [`${N} \\div ${c} = ${rd(N / c, 2)}${Math.abs(rd(N / c, 2) - N / c) > 1e-9 ? '\\ldots' : ''}`, `\\text{Only full boxes count, so round down: } ${Math.floor(N / c)}`] };
    };

    /* ---------- C1.11–C1.12 ratio, proportion and rates ---------- */
    G['ic-ratio'] = (r) => {
      const k = r.int(0, 7);
      if (k === 0) {
        const three = r() < 0.5, p = [r.int(1, 6), r.int(1, 6), r.int(1, 6)].slice(0, three ? 3 : 2), g = r.pick([2, 3, 4, 5, 6, 10]);
        if (p.reduce(gcdA) !== 1 || p.every((x) => x === p[0])) return G['ic-ratio'](r);
        const big = p.map((x) => x * g);
        return { q: `Write the ratio $${big.join(' : ')}$ in its simplest form.`, how: ratioHow, nums: p, ordered: true, a: p.join(' : '), sol: [`\\text{Divide every part by } ${g}`, `${p.join(' : ')}`] };
      }
      if (k === 1) {
        const p = [r.int(1, 7), r.int(1, 7)].concat(r() < 0.4 ? [r.int(1, 5)] : []), u = r.pick([3, 4, 5, 6, 8, 12, 15, 20, 25]), tot = u * p.reduce((s, x) => s + x, 0);
        if (p.reduce(gcdA) !== 1 || p.every((x) => x === p[0])) return G['ic-ratio'](r);
        const sh = p.map((x) => x * u);
        return { q: `Share &#36;${tot} in the ratio $${p.join(' : ')}$.`, how: 'Type the shares in order, separated by commas.', nums: sh, ordered: true, a: sh.map((x) => `\\$${x}`).join(',\\ '),
          sol: [`${p.join(' + ')} = ${p.reduce((s, x) => s + x, 0)} \\text{ parts}`, `\\text{one part} = ${tot} \\div ${p.reduce((s, x) => s + x, 0)} = ${u}`, sh.map((x, i) => `${p[i]} \\times ${u} = ${x}`).join(',\\quad ')] };
      }
      if (k === 2) {
        const n = r.pick([2, 4, 5, 6, 8]), per = r.pick([25, 30, 40, 50, 60, 75, 80]), m = r.pick([3, 6, 10, 12, 15]), food = r.pick(['flour', 'rice', 'sugar', 'butter']);
        if (m === n) return G['ic-ratio'](r);
        return { q: `A recipe for ${n} people uses ${n * per} g of ${food}. How much ${food} is needed for ${m} people?`, how: one, nums: [m * per], a: `${m * per} \\text{ g}`,
          sol: [`\\text{For 1 person: } ${n * per} \\div ${n} = ${per} \\text{ g}`, `\\text{For ${m} people: } ${per} \\times ${m} = ${m * per} \\text{ g}`] };
      }
      if (k === 3) {
        const S = r.pick([25000, 50000, 20000, 100000, 200000]), d = r.int(12, 90) / 10, cm = rd(d * S, 6), km = rd(cm / 100000, 6);
        return { q: `The scale of a map is $1 : ${bigA(S)}$. Two towns are ${d} cm apart on the map. Find the real distance between them in kilometres.`, how: one, nums: [km], tol: 1e-6, a: `${km} \\text{ km}`,
          sol: [`${d} \\times ${bigA(S)} = ${bigA(cm)} \\text{ cm}`, `${bigA(cm)} \\div 100 = ${bigA(rd(cm / 100, 4))} \\text{ m}`, `${bigA(rd(cm / 100, 4))} \\div 1000 = ${km} \\text{ km}`] };
      }
      if (k === 4) {
        const v = r.pick([8, 12, 16, 20, 24, 36, 40, 48, 60, 72, 80]), h = r.int(0, 3), m = r.pick([15, 30, 45]), D = rd(v * (h + m / 60), 4);
        if (!Number.isInteger(D)) return G['ic-ratio'](r);
        const T = rd(h + m / 60, 4), who = v < 30 ? 'A cyclist' : 'A car';
        return { q: `${who} travels ${D} km in ${h ? `${h} hour${h > 1 ? 's' : ''} ` : ''}${m} minutes. Find the average speed in km/h.`, how: one, nums: [v], a: `${v} \\text{ km/h}`,
          sol: [`${h ? `${h} \\text{ h }` : ''}${m} \\text{ min} = ${T} \\text{ h}`, `${D} \\div ${T} = ${v} \\text{ km/h}`] };
      }
      if (k === 5) {
        const pa = r.pick([1.2, 1.5, 1.8, 2.4, 3, 3.6]), ma = r.pick([200, 250, 300, 400, 500]), mb = r.pick([400, 500, 600, 750, 1000]);
        if (mb <= ma || mb % 100 || ma % 50) return G['ic-ratio'](r);
        const ua = pa / (ma / 100), ub = ua * r.pick([0.8, 0.9, 1.1, 1.25]), pb = rd(ub * (mb / 100), 2);
        if (Math.abs(rd(pb / (mb / 100), 4) - ub) > 1e-9 || Math.abs(rd(ua, 2) - ua) > 1e-9 || Math.abs(rd(ub, 2) - ub) > 1e-9) return G['ic-ratio'](r);
        const best = ua < ub ? ma : mb;
        return { q: `A small pack of rice has mass ${ma} g and costs &#36;${cents(pa)}. A large pack has mass ${mb} g and costs &#36;${cents(pb)}. Which pack is better value? Type its mass in grams.`, how: one, nums: [best], a: `\\text{the ${best === ma ? 'small' : 'large'} pack (${best} g)}`,
          sol: [`\\text{small: } ${cents(pa)} \\div ${ma / 100} = ${cents(ua)} \\text{ per 100 g}`, `\\text{large: } ${cents(pb)} \\div ${mb / 100} = ${cents(ub)} \\text{ per 100 g}`, `\\text{the ${best === ma ? 'small' : 'large'} pack costs less for each 100 g}`] };
      }
      if (k === 6) {
        const t = r.int(0, 4);
        if (t === 0) { const rate = r.pick([8.5, 9, 10.5, 12, 12.5, 14, 15.5]), h = r.int(6, 38); return { q: `A worker is paid &#36;${moneyA(rate)} per hour. Find the pay for ${h} hours.`, how: one, nums: [rd(rate * h, 2)], a: `\\$${moneyA(rate * h)}`, sol: [`${rate} \\times ${h} = ${moneyA(rate * h)}`] }; }
        if (t === 1) { const e = r.pick([12, 14, 15, 16, 18, 20]), L = r.int(15, 50); return { q: `A car travels ${e * L} km and uses ${L} litres of fuel. Find the fuel consumption in kilometres per litre.`, how: one, nums: [e], a: `${e} \\text{ km/litre}`, sol: [`${e * L} \\div ${L} = ${e} \\text{ km per litre}`] }; }
        if (t === 2) { const d = r.pick([2.5, 2.7, 7.8, 8.9, 11.3, 0.8]), V = r.int(10, 80); return { q: `A block has volume ${V} cm$^3$ and mass ${rd(d * V, 2)} g. Using $\\text{density} = \\dfrac{\\text{mass}}{\\text{volume}}$, find its density in g/cm$^3$.`, how: one, nums: [d], a: `${d} \\text{ g/cm}^3`, sol: [`\\text{density} = ${rd(d * V, 2)} \\div ${V} = ${d} \\text{ g/cm}^3`] }; }
        if (t === 3) { const A = r.pick([0.5, 2, 4, 5, 8]), P = r.pick([20, 25, 40, 50, 120, 150]); return { q: `A force of ${rd(P * A, 2)} newtons acts on an area of ${A} m$^2$. Using $\\text{pressure} = \\dfrac{\\text{force}}{\\text{area}}$, find the pressure in newtons per m$^2$.`, how: one, nums: [P], a: `${P} \\text{ N/m}^2`, sol: [`\\text{pressure} = ${rd(P * A, 2)} \\div ${A} = ${P} \\text{ N/m}^2`] }; }
        const pd = r.pick([40, 80, 120, 250, 350]), ar = r.pick([12, 25, 40, 60, 150]);
        return { q: `An island has an area of ${ar} km$^2$ and a population of ${bigA(pd * ar)}. Using $\\text{population density} = \\dfrac{\\text{population}}{\\text{area}}$, find the population density in people per km$^2$.`, how: one, nums: [pd], a: `${pd} \\text{ people per km}^2`, sol: [`${bigA(pd * ar)} \\div ${ar} = ${pd}`] };
      }
      const L = r.pick([20, 25, 40, 60, 75, 120]), mins = r.pick([8, 12, 15, 20, 30]);
      if (r() < 0.5) return { q: `Water flows into a tank at ${L} litres per minute. How many litres flow in ${mins} minutes?`, how: one, nums: [L * mins], a: `${L * mins} \\text{ litres}`, sol: [`${L} \\times ${mins} = ${L * mins} \\text{ litres}`] };
      return { q: `A tank holds ${L * mins} litres. It is filled at ${L} litres per minute. How many minutes does it take to fill the empty tank?`, how: one, nums: [mins], a: `${mins} \\text{ minutes}`, sol: [`${L * mins} \\div ${L} = ${mins} \\text{ minutes}`] };
    };

    /* ---------- C1.13–C1.16 percentages, calculator, time and money ---------- */
    G['ic-percent'] = (r) => {
      const k = r.int(0, 10);
      if (k === 0) {
        const p = r.pick([5, 10, 15, 20, 25, 30, 35, 40, 60, 75, 120, 150]), Q = r.int(2, 40) * 20, v = rd((p * Q) / 100, 2);
        return { q: `Find ${p}% of ${Q}${r() < 0.5 ? ' kg' : ''}.`, how: one, nums: [v], a: String(v), sol: [`${p}\\% = ${p / 100}`, `${p / 100} \\times ${Q} = ${v}`] };
      }
      if (k === 1) {
        const b = r.pick([20, 25, 40, 50, 80, 200, 250]), p = r.pick([10, 15, 20, 30, 35, 40, 45, 60, 64, 72, 80, 125, 140]), a = rd((p * b) / 100, 4);
        if (!Number.isInteger(a)) return G['ic-percent'](r);
        const [what, of] = r.pick([[`A student scores ${a} out of ${b} in a test.`, 'What percentage is this?'], [`Express ${a} as a percentage of ${b}.`, '']]);
        return { q: `${what} ${of}`.trim(), how: pctHow, nums: [p], a: `${p}\\%`, sol: [`\\dfrac{${a}}{${b}} \\times 100`, `= ${p}\\%`] };
      }
      if (k === 2) {
        const P = r.int(4, 60) * 10, p = r.pick([5, 10, 12, 15, 20, 25, 30, 35, 40]), t = r.int(0, 2), up = t === 2;
        const m = rd(1 + (up ? p : -p) / 100, 2), v = rd(P * m, 2);
        const q = t === 0 ? `A jacket costs &#36;${P}. In a sale there is a discount of ${p}%. Find the sale price.` : t === 1 ? `Decrease ${P} by ${p}%.` : `A worker earns &#36;${P} a week. She gets a pay rise of ${p}%. Find her new weekly pay.`;
        return { q, how: one, nums: [v], a: t === 1 ? String(v) : `\\$${moneyA(v)}`,
          sol: [`${p}\\% \\text{ of } ${P} = ${rd((P * p) / 100, 2)}`, `${P} ${up ? '+' : '-'} ${rd((P * p) / 100, 2)} = ${moneyA(v)}`, `\\text{or } ${P} \\times ${m} = ${moneyA(v)}`] };
      }
      if (k === 3) {
        const B = r.int(10, 80) * 5, p = r.pick([5, 10, 12, 15, 20, 25, 30, 40]), prof = r() < 0.65, S = rd(B * (1 + (prof ? p : -p) / 100), 2);
        return { q: `A shop buys a ${r.pick(['bicycle', 'table', 'camera', 'guitar'])} for &#36;${B} and sells it for &#36;${moneyA(S)}. Find the percentage ${prof ? 'profit' : 'loss'}.`, how: pctHow, nums: [p], a: `${p}\\%`,
          sol: [`\\text{${prof ? 'profit' : 'loss'}} = ${prof ? `${moneyA(S)} - ${B}` : `${B} - ${moneyA(S)}`} = ${moneyA(Math.abs(S - B))}`, `\\dfrac{${moneyA(Math.abs(S - B))}}{${B}} \\times 100`, `= ${p}\\%`] };
      }
      if (k === 4) {
        const P = r.int(5, 60) * 100, R = r.pick([2, 2.5, 3, 3.5, 4, 5, 6]), T = r.int(2, 8), I = rd((P * R * T) / 100, 2), tot = r() < 0.5;
        return { q: `&#36;${P} is invested at ${R}% per year simple interest. Find the ${tot ? 'total value of the investment' : 'total interest'} after ${T} years.`, how: one, nums: [tot ? P + I : I], a: `\\$${moneyA(tot ? P + I : I)}`,
          sol: [`\\text{interest for 1 year} = ${R}\\% \\text{ of } ${P} = ${rd((P * R) / 100, 2)}`, `\\text{for ${T} years: } ${rd((P * R) / 100, 2)} \\times ${T} = ${moneyA(I)}`].concat(tot ? [`${P} + ${moneyA(I)} = ${moneyA(P + I)}`] : []) };
      }
      if (k === 5) {
        const P = r.int(5, 50) * 100, R = r.pick([2, 3, 4, 5, 6, 1.5, 2.5]), n = r.int(2, 5), A = P * (1 + R / 100) ** n;
        return { q: `&#36;${P} is invested at ${R}% per year compound interest. Find the value of the investment after ${n} years. Give your answer correct to the nearest cent.`, how: dp(2), nums: [rd(A, 2)], dp: 2, a: `\\$${cents(A)}`,
          sol: [`\\text{multiplier} = 1 + ${R / 100} = ${rd(1 + R / 100, 4)}`, `${P} \\times ${rd(1 + R / 100, 4)}^{${n}}`, `= ${cents(A)}`] };
      }
      if (k === 6) {
        const t = r.int(1, 23) * 60 + r.pick([5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55]), to24 = r() < 0.5, h = Math.floor(t / 60), m = t % 60;
        if (to24) return { q: `Write ${clock12(t)} in the 24-hour clock.`, how: clockHow, nums: [h, m], ordered: true, a: `\\text{${clock24(t)}}`, d: 1, sol: [h >= 12 ? `\\text{p.m.: add 12 to the hour (except 12 p.m.)}` : `\\text{a.m.: keep the hour, with a 0 in front if needed}`, `\\text{${clock24(t)}}`] };
        return { q: `A clock shows the 24-hour time ${clock24(t)}. Write this time using the 12-hour clock, with a.m. or p.m.`, how: 'Type the hour and the minutes separated by a comma (for example 3, 15); the answer below says a.m. or p.m.', nums: [h % 12 === 0 ? 12 : h % 12, m], ordered: true, a: `\\text{${clock12(t)}}`, d: 1,
          sol: [h === 12 ? `\\text{the hour after midday, so p.m.}` : h > 12 ? `${h} - 12 = ${h - 12}, \\text{ p.m.}` : `\\text{before 12 00, so a.m.}`, `\\text{${clock12(t)}}`] };
      }
      if (k === 7) {
        const s = r.int(5 * 60, 20 * 60) + r.pick([0, 5, 10, 15, 20, 25, 35, 40, 50]), dur = r.int(40, 320), e = s + dur, over = e >= 1440;
        if (over) return G['ic-percent'](r);
        const toHour = 60 - (s % 60);
        return { q: `A ${r.pick(['train', 'bus', 'ferry'])} leaves at ${clock24(s)} and arrives at ${clock24(e)} the same day. How long does the journey take?`, how: hmHow, nums: [Math.floor(dur / 60), dur % 60], ordered: true, a: hmA(dur),
          sol: s % 60 && dur > toHour ? [`\\text{${clock24(s)} to ${clock24(s + toHour)}} = ${toHour} \\text{ min}`, `\\text{${clock24(s + toHour)} to ${clock24(e)}} = ${hmA(e - s - toHour)}`, `\\text{total} = ${hmA(dur)}`] : [`\\text{${clock24(s)} to ${clock24(e)}} = ${hmA(dur)}`] };
      }
      if (k === 8) {
        const diff = r.pick([2, 3, 5, 7, 8]), ahead = r() < 0.5, dep = r.int(6, 15) * 60 + r.pick([0, 15, 30, 45]), fl = r.int(2, 9) * 60 + r.pick([0, 15, 20, 30, 40, 45]), arr = dep + fl + (ahead ? diff : -diff) * 60;
        if (arr >= 1440 || arr < 0) return G['ic-percent'](r);
        return { q: `A plane leaves city A at ${clock24(dep)} local time. The flight takes ${Math.floor(fl / 60)} hours${fl % 60 ? ` ${fl % 60} minutes` : ''}. The local time in city B is ${diff} hours ${ahead ? 'ahead of' : 'behind'} city A. Find the local time in city B when the plane lands.`, how: clockHow, nums: [Math.floor(arr / 60), arr % 60], ordered: true, a: `\\text{${clock24(arr)}}`,
          sol: [`\\text{In city A time it lands at ${clock24(dep + fl)}}`, `\\text{City B is ${diff} h ${ahead ? 'ahead, so add' : 'behind, so subtract'} ${diff} h}`, `\\text{${clock24(arr)}}`] };
      }
      if (k === 9) {
        const [cur, rate] = r.pick([['euros (€)', 0.92], ['pounds (£)', 0.79], ['ringgit (RM)', 4.7], ['rupees', 83.5], ['yen', 150]]), D = r.int(4, 60) * 10, to = r() < 0.6;
        if (to) return { q: `The exchange rate is &#36;1 = ${rate} ${cur}. Change &#36;${D} into ${cur.split(' ')[0]}.`, how: one, nums: [rd(D * rate, 2)], a: `${moneyA(D * rate)} \\text{ ${cur.split(' ')[0]}}`, sol: [`${D} \\times ${rate} = ${moneyA(D * rate)}`] };
        const amt = rd(D * rate, 2);
        return { q: `The exchange rate is &#36;1 = ${rate} ${cur}. Change ${moneyA(amt)} ${cur.split(' ')[0]} into dollars.`, how: one, nums: [D], a: `\\$${D}`, sol: [`${moneyA(amt)} \\div ${rate} = ${D}`] };
      }
      const t = r.int(0, 2);
      if (t === 0) { const h = r.int(1, 5), q4 = r.pick([0.25, 0.5, 0.75, 0.1, 0.2, 0.4, 0.6, 0.8]), m = Math.round(q4 * 60); return { q: `A calculator shows a time of $${rd(h + q4, 2)}$ hours. Write this in hours and minutes.`, how: hmHow, nums: [h, m], ordered: true, a: hmA(h * 60 + m), sol: [`${q4} \\times 60 = ${m} \\text{ minutes}`, `${hmA(h * 60 + m)}`] }; }
      if (t === 1) { const h = r.int(1, 6), m = r.pick([15, 30, 45, 6, 12, 18, 24, 36, 48]), v = rd(h + m / 60, 4); return { q: `Write ${h} hours ${m} minutes in hours, as a decimal, ready to enter on a calculator.`, how: one, nums: [v], a: `${v} \\text{ hours}`, sol: [`${m} \\div 60 = ${rd(m / 60, 4)}`, `${h} + ${rd(m / 60, 4)} = ${v}`] }; }
      const n = r.int(3, 9), each = r.pick([1.2, 2.4, 3.6, 4.8, 0.6, 1.5, 2.5]), tot = rd(n * each, 2);
      return { q: `${n} pens cost &#36;${cents(each)} each. A calculator shows the total cost as $${tot}$. Write the total cost as it should be written in dollars and cents.`, how: one, nums: [tot], a: `\\$${cents(tot)}`, d: 1, sol: [`${n} \\times ${cents(each)} = ${tot}`, `\\text{money has 2 decimal places: } \\$${cents(tot)}`] };
    };
  }
  /* ---------- IGCSE Core · Algebra and graphs (C2.1–C2.11) ---------- */
  {
    const sgn = (v) => (v < 0 ? `- ${-v}` : `+ ${v}`);
    const br = (v) => (v < 0 ? `(${v})` : String(v));
    const T = (c, s, first) => EL.term(c, s, first);
    const two = (A, a, B, b) => (T(A, a, true) + T(B, b, !A)) || '0';
    const ints = (lo, hi, inLo, inHi) => { const o = []; for (let n = Math.ceil(lo); n <= Math.floor(hi); n++) { if ((n === lo && !inLo) || (n === hi && !inHi)) continue; o.push(n); } return o; };
    const list = 'Type the numbers, separated by commas.';
    /* a table of TeX cells (each cell is wrapped in TeX dollars here, so this source has no doubled TeX dollars when it is merged) */
    const tbl = (rows) => `<table class="qt">${rows.map((rw) => `<tr>${rw.map((c, i) => (i ? `<td>$ ${c}$</td>` : `<th>$ ${c}$</th>`)).join('')}</tr>`).join('')}</table>`;
    const pw = (s, n) => (n === 1 ? s : `${s}^{${n}}`);

    G['ic-manip'] = (r) => {
      const k = r.int(0, 5);
      if (k === 0) {
        const a = r.nz(-5, 6), b = r.nz(-6, 5), p = r.int(2, 6), q = r.nz(-5, 5), v = p * a + q * b;
        return { q: `Find the value of $ ${p}a ${q < 0 ? '-' : '+'} ${Math.abs(q) === 1 ? '' : Math.abs(q)}b$ when $a = ${a}$ and $b = ${b}$.`, how: one, nums: [v], a: String(v),
          sol: [`${p} \\times ${br(a)} ${q < 0 ? '-' : '+'} ${Math.abs(q) === 1 ? '' : Math.abs(q) + ' \\times '}${br(b)}`, `= ${p * a} ${sgn(q * b)} = ${v}`] };
      }
      if (k === 1) {
        const x = r.nz(-5, 5), q = r.nz(-6, 6), c = r.int(-9, 9), v = x * x + q * x + c;
        return { q: `Find the value of $ ${P([1, q, c])}$ when $x = ${x}$.`, how: one, nums: [v], a: String(v),
          sol: [`(${x})^2 ${q < 0 ? '-' : '+'} ${Math.abs(q)} \\times ${br(x)}${c ? ' ' + sgn(c) : ''}`, `= ${x * x} ${sgn(q * x)}${c ? ' ' + sgn(c) : ''} = ${v}`] };
      }
      if (k === 2) {
        const p = r.nz(-6, 9), q = r.nz(-8, 8), s = r.nz(-7, 7), t = r.nz(-8, 8); if (p + s === 0 || q + t === 0) return G['ic-manip'](r);
        const A = p + s, B = q + t;
        return { q: `Simplify $ ${two(p, 'a', q, 'b')}${T(s, 'a')}${T(t, 'b')}$.`, how: 'Type an expression in a and b, e.g. 3a - 2b.', expr: `${A}*a+(${B})*b`, vars: ['a', 'b'], a: two(A, 'a', B, 'b'),
          sol: [`\\text{Collect the } a \\text{ terms and the } b \\text{ terms: } ${two(p, 'a', s, 'a')} = ${T(A, 'a', true)},\\ \\ ${two(q, 'b', t, 'b')} = ${T(B, 'b', true)}`, `= ${two(A, 'a', B, 'b')}`] };
      }
      if (k === 3) {
        const p = r.int(2, 6), a = r.int(1, 4), b = r.nz(-7, 7), q = r.nz(-5, 5), c = r.int(1, 4), d = r.nz(-7, 7), X = p * a + q * c, C = p * b + q * d;
        if (X === 0 || C === 0 || Math.abs(q) === 1) return G['ic-manip'](r);
        return { q: `Expand and simplify $ ${p}(${P([a, b])}) ${q < 0 ? '-' : '+'} ${Math.abs(q)}(${P([c, d])})$.`, how: ex(), expr: `${X}*x+(${C})`, a: P([X, C]),
          sol: [`${p}(${P([a, b])}) = ${P([p * a, p * b])}`, `${q}(${P([c, d])}) = ${P([q * c, q * d])}`, `${P([p * a, p * b])}${T(q * c, 'x')}${T(q * d, '')} = ${P([X, C])}`] };
      }
      if (k === 4) {
        const a = r.pick([1, 1, 2, 3]), b = r.nz(-7, 7), c = r.pick([1, 1, 2]), d = r.nz(-7, 7), co = [a * c, a * d + b * c, b * d];
        if (co[1] === 0) return G['ic-manip'](r);
        return { q: `Expand and simplify $(${P([a, b])})(${P([c, d])})$.`, how: ex(), expr: `(${a}*x+(${b}))*(${c}*x+(${d}))`, a: P(co), d: 2,
          sol: [`${T(a * c, 'x^2', true)}${T(a * d, 'x')}${T(b * c, 'x')}${T(b * d, '')}`, `= ${P(co)}`] };
      }
      const h = r.int(2, 8), p = r.int(1, 6), q = r.nz(-9, 9), f = r.int(0, 2);
      if (EL.gcd(p, Math.abs(q)) !== 1) return G['ic-manip'](r);
      if (f === 0) return { q: `Factorise $ ${P([h * p, h * q])}$.`, how: ex(), expr: `${h}*(${p}*x+(${q}))`, a: `${h}(${P([p, q])})`,
        sol: [`\\text{The highest common factor of } ${h * p}x \\text{ and } ${h * Math.abs(q)} \\text{ is } ${h}`, `${h}(${P([p, q])})`] };
      if (f === 1) return { q: `Factorise completely $ ${h * p}x^2 ${sgn(h * q)}x$.`, how: ex(), expr: `${h}*x*(${p}*x+(${q}))`, a: `${h}x(${P([p, q])})`,
        sol: [`\\text{The highest common factor of } ${h * p}x^2 \\text{ and } ${h * Math.abs(q)}x \\text{ is } ${h}x`, `${h}x(${P([p, q])})`] };
      return { q: `Factorise completely $ ${h * p}x^2 ${sgn(h * q)}xy$.`, how: 'Type an expression in x and y, e.g. 2x(x + 3y).', expr: `${h}*x*(${p}*x+(${q})*y)`, vars: ['x', 'y'], a: `${h}x(${two(p, 'x', q, 'y')})`,
        sol: [`\\text{The highest common factor of } ${h * p}x^2 \\text{ and } ${h * Math.abs(q)}xy \\text{ is } ${h}x`, `${h}x(${two(p, 'x', q, 'y')})`] };
    };

    G['ic-indices'] = (r) => {
      const k = r.int(0, 5);
      if (k === 0) {
        const b = r.pick([2, 3, 4, 5, 10]), n = r.int(b === 2 ? -5 : b === 10 ? -3 : -3, 0), v = b ** n;
        if (n === 0) return { q: `Write down the value of $ ${b * r.int(1, 9)}^0$.`, how: one, nums: [1], a: '1', sol: [`\\text{Any number (except 0) to the power 0 is } 1`] };
        return { q: `Find the value of $ ${b}^{${n}}$. Give your answer as a fraction.`, how: one, nums: [v], a: `\\tfrac{1}{${b ** -n}}`,
          sol: n === -1 ? [`${b}^{-1} = \\dfrac{1}{${b}}`] : [`${b}^{${n}} = \\dfrac{1}{${b}^{${-n}}}`, `= \\dfrac{1}{${b ** -n}}`] };
      }
      if (k === 1) {
        const p = r.int(2, 6), q = r.int(2, 7), m = r.int(2, 8), n = r.nz(-5, 6); if (m + n < 1) return G['ic-indices'](r);
        return { q: `Simplify $ ${p}x^{${m}} \\times ${q}${pw('x', n)}$.`, how: ex(), expr: `${p * q}*x^(${m + n})`, a: `${p * q}${pw('x', m + n)}`,
          sol: [`${p} \\times ${q} = ${p * q}`, `x^{${m}} \\times ${pw('x', n)} = x^{${m} ${n < 0 ? '-' : '+'} ${Math.abs(n)}} = ${pw('x', m + n)}`] };
      }
      if (k === 2) {
        const q = r.int(2, 5), kk = r.int(2, 6), m = r.int(3, 9), n = r.nz(-3, 8); if (m - n < 1) return G['ic-indices'](r);
        return { q: `Simplify $ ${q * kk}a^{${m}} \\div ${q}${pw('a', n)}$.`, how: ex('a'), expr: `${kk}*a^(${m - n})`, vars: ['a'], a: `${kk}${pw('a', m - n)}`,
          sol: [`${q * kk} \\div ${q} = ${kk}`, `a^{${m}} \\div ${pw('a', n)} = a^{${m} - ${br(n)}} = ${pw('a', m - n)}`] };
      }
      if (k === 3) {
        const p = r.int(2, 5), m = r.int(2, 5), n = p > 3 ? 2 : r.int(2, 3), y = r.int(0, 3);
        if (!y) return { q: `Simplify $(${p}x^{${m}})^{${n}}$.`, how: ex(), expr: `${p ** n}*x^${m * n}`, a: `${p ** n}x^{${m * n}}`,
          sol: [`${p}^{${n}} = ${p ** n}`, `(x^{${m}})^{${n}} = x^{${m} \\times ${n}} = x^{${m * n}}`] };
        return { q: `Simplify $(${p}x^{${m}}${pw('y', y)})^{${n}}$.`, how: 'Type an expression in x and y, e.g. 8x^6y^3.', expr: `${p ** n}*x^${m * n}*y^${y * n}`, vars: ['x', 'y'], a: `${p ** n}x^{${m * n}}y^{${y * n}}`, d: 2,
          sol: [`${p}^{${n}} = ${p ** n}`, `(x^{${m}})^{${n}} = x^{${m * n}}`, `(${pw('y', y)})^{${n}} = y^{${y * n}}`] };
      }
      if (k === 4) {
        const p = r.int(2, 7), q = r.int(2, 6), m1 = r.int(3, 8), m2 = r.int(-6, -1), n1 = r.int(1, 5), n2 = r.int(1, 4); if (m1 + m2 < 1) return G['ic-indices'](r);
        return { q: `Simplify $ ${p}x^{${m1}}${pw('y', n1)} \\times ${q}x^{${m2}}${pw('y', n2)}$.`, how: 'Type an expression in x and y, e.g. 30x^2y^5.', expr: `${p * q}*x^(${m1 + m2})*y^${n1 + n2}`, vars: ['x', 'y'], a: `${p * q}${pw('x', m1 + m2)}y^{${n1 + n2}}`,
          sol: [`${p} \\times ${q} = ${p * q}`, `x^{${m1}} \\times x^{${m2}} = x^{${m1} - ${-m2}} = ${pw('x', m1 + m2)}`, `${pw('y', n1)} \\times ${pw('y', n2)} = y^{${n1 + n2}}`] };
      }
      const b = r.pick([2, 2, 3, 4, 5, 10]), x = r.int(b === 2 ? -4 : -2, b === 2 ? 7 : b === 10 ? 4 : 4), N = x < 0 ? `\\dfrac{1}{${b ** -x}}` : String(b ** x);
      return { q: `Find the value of $x$ when $ ${b}^x = ${N}$.`, how: one, nums: [x], a: `x = ${x}`,
        sol: [x === 0 ? `1 = ${b}^0` : x < 0 ? `\\dfrac{1}{${b ** -x}} = \\dfrac{1}{${pw(String(b), -x)}} = ${b}^{${x}}` : `${b ** x} = ${pw(String(b), x)}`, `x = ${x}`] };
    };

    G['ic-linear'] = (r) => {
      const k = r.int(0, 4);
      if (k === 0) {
        const x0 = r.nz(-9, 12), a = r.int(2, 9), b = r.nz(-15, 15), c = a * x0 + b;
        return { q: `Solve $ ${a}x ${sgn(b)} = ${c}$.`, how: one, nums: [x0], a: `x = ${x0}`, sol: [`${a}x = ${c} ${sgn(-b)} = ${c - b}`, `x = ${c - b} \\div ${a} = ${x0}`] };
      }
      if (k === 1) {
        const x0 = r.int(-6, 10), a = r.int(2, 9), c = r.int(1, 8), b = r.nz(-12, 12); if (a === c) return G['ic-linear'](r);
        const d = a * x0 + b - c * x0; if (d === 0) return G['ic-linear'](r);
        return { q: `Solve $ ${a}x ${sgn(b)} = ${c === 1 ? '' : c}x ${sgn(d)}$.`, how: one, nums: [x0], a: `x = ${x0}`,
          sol: [`${a}x - ${c === 1 ? '' : c}x = ${d} ${sgn(-b)}`, `${a - c}x = ${d - b}`, `x = ${x0}`] };
      }
      if (k === 2) {
        const A = r.int(1, 20), B = r.int(2, 6), S = r.int(2, 5), Tt = r.nz(-8, 8), num = A - S * Tt, den = S + B, x0 = num / den;
        if (Math.abs(Math.round(x0 * 100) - x0 * 100) > 1e-9) return G['ic-linear'](r);
        return { q: `Solve $ ${A} - ${B}x = ${S}(x ${sgn(Tt)})$.`, how: one, nums: [x0], a: `x = ${rd(x0, 2)}`,
          sol: [`${A} - ${B}x = ${S}x ${sgn(S * Tt)}`, `${A} ${sgn(-S * Tt)} = ${S}x + ${B}x \\Rightarrow ${num} = ${den}x`, `x = ${num} \\div ${den} = ${rd(x0, 2)}`] };
      }
      if (k === 3) {
        const x = r.nz(-5, 8), y = r.nz(-5, 8), a1 = r.int(1, 5), a2 = r.int(1, 5), b1 = r.nz(-4, 4), b2 = r.pick([b1, -b1, r.nz(-4, 4)]);
        if (a1 * b2 - a2 * b1 === 0) return G['ic-linear'](r);
        const c1 = a1 * x + b1 * y, c2 = a2 * x + b2 * y, L = (Math.abs(b1) * Math.abs(b2)) / EL.gcd(Math.abs(b1), Math.abs(b2)), m1 = L / Math.abs(b1), m2 = L / Math.abs(b2), same = b1 * b2 > 0;
        const X = same ? m1 * a1 - m2 * a2 : m1 * a1 + m2 * a2, C = same ? m1 * c1 - m2 * c2 : m1 * c1 + m2 * c2;
        const e1 = `${two(a1, 'x', b1, 'y')} = ${c1}`, e2 = `${two(a2, 'x', b2, 'y')} = ${c2}`;
        return { q: `Solve the simultaneous equations $ ${e1}$ and $ ${e2}$. Type $x$ then $y$.`, how: 'Type x, y separated by a comma.', nums: [x, y], ordered: true, a: `x = ${x},\\ y = ${y}`, d: 2,
          sol: [m1 === 1 && m2 === 1 ? `\\text{The } y \\text{ terms are } ${T(b1, 'y', true)} \\text{ and } ${T(b2, 'y', true)}\\text{: ${same ? 'subtract' : 'add'} the equations}` : `\\text{Multiply the first equation by } ${m1} \\text{ and the second by } ${m2}\\text{, then ${same ? 'subtract' : 'add'}}`,
            X === 1 ? `x = ${C}` : `${T(X, 'x', true)} = ${C} \\Rightarrow x = ${x}`, `${a1 === 1 ? '' : a1 + ' \\times '}${br(x)}${T(b1, 'y')} = ${c1} \\Rightarrow y = ${y}`] };
      }
      const f = r.int(0, 4);
      if (f === 0) { const p = r.int(2, 9), q = r.nz(-12, 12);
        return { q: `Make $x$ the subject of $y = ${p}x ${sgn(q)}$.`, how: 'Type an expression in y, e.g. (y - 3)/2.', expr: `(y-(${q}))/${p}`, vars: ['y'], a: `x = \\dfrac{y ${sgn(-q)}}{${p}}`,
          sol: [`y ${sgn(-q)} = ${p}x`, `x = \\dfrac{y ${sgn(-q)}}{${p}}`] }; }
      if (f === 1) return { q: `Make $t$ the subject of the formula $v = u + at$.`, how: 'Type an expression in v, u and a.', expr: '(v-u)/a', vars: ['v', 'u', 'a'], a: `t = \\dfrac{v - u}{a}`, sol: [`v - u = at`, `t = \\dfrac{v - u}{a}`] };
      if (f === 2) return { q: `Make $w$ the subject of the formula $P = 2l + 2w$.`, how: 'Type an expression in P and l.', expr: '(p-2*l)/2', vars: ['p', 'l'], a: `w = \\dfrac{P - 2l}{2}`, sol: [`P - 2l = 2w`, `w = \\dfrac{P - 2l}{2}`] };
      if (f === 3) return { q: `Make $h$ the subject of the formula $A = \\dfrac{bh}{2}$.`, how: 'Type an expression in A and b.', expr: '2*a/b', vars: ['a', 'b'], a: `h = \\dfrac{2A}{b}`, sol: [`2A = bh`, `h = \\dfrac{2A}{b}`] };
      const p = r.int(2, 9), q = r.int(1, 15);
      return { q: `Make $x$ the subject of $y = ${q} - ${p}x$.`, how: 'Type an expression in y, e.g. (3 - y)/2.', expr: `(${q}-y)/${p}`, vars: ['y'], a: `x = \\dfrac{${q} - y}{${p}}`, sol: [`${p}x = ${q} - y`, `x = \\dfrac{${q} - y}{${p}}`] };
    };

    G['ic-ineq'] = (r) => {
      const k = r.int(0, 4);
      if (k === 0) {
        const lo = r.int(-6, 2), hi = lo + r.int(2, 6), iL = r() < 0.5, iH = r() < 0.5, ns = ints(lo, hi, iL, iH), v = r.pick(['x', 'n']);
        return { q: `$ ${v}$ is an integer. List all the values of $ ${v}$ that satisfy $ ${lo} ${iL ? '\\le' : '<'} ${v} ${iH ? '\\le' : '<'} ${hi}$.`, how: list, nums: ns, a: ns.join(',\\ '),
          sol: [`${lo} \\text{ is ${iL ? '' : 'not '}included and } ${hi} \\text{ is ${iH ? '' : 'not '}included}`, `${v} = ${ns.join(',\\ ')}`] };
      }
      if (k === 1) {
        const c = r.int(-12, 12) / 2, gt = r() < 0.5, inc = Number.isInteger(c) && r() < 0.5, sym = gt ? (inc ? '\\ge' : '>') : inc ? '\\le' : '<';
        const v = gt ? (inc ? c : Math.floor(c) + 1) : inc ? c : Math.ceil(c) - 1;
        return { q: `Write down the ${gt ? 'smallest' : 'largest'} integer that satisfies $x ${sym} ${c}$.`, how: one, nums: [v], a: String(v),
          sol: [`x ${sym} ${c} \\text{: } ${c} \\text{ ${inc ? 'is' : 'is not'} included}`, `\\text{The ${gt ? 'smallest' : 'largest'} integer is } ${v}`] };
      }
      if (k === 2) {
        const a = r.int(-6, 2), b = a + r.int(2, 6), iA = r() < 0.5, iB = r() < 0.5, ns = ints(a, b, iA, iB);
        return { q: `$x$ is an integer with $x ${iA ? '\\ge' : '>'} ${a}$ and $x ${iB ? '\\le' : '<'} ${b}$. List all the possible values of $x$.`, how: list, nums: ns, a: ns.join(',\\ '),
          sol: [`\\text{Both together: } ${a} ${iA ? '\\le' : '<'} x ${iB ? '\\le' : '<'} ${b}`, `${a} \\text{ is ${iA ? '' : 'not '}included and } ${b} \\text{ is ${iB ? '' : 'not '}included}`, `x = ${ns.join(',\\ ')}`] };
      }
      if (k === 3) {
        const lo = r.int(10, 14) * 10, hi = lo + r.int(2, 6) * 10, iH = r() < 0.5, n = hi - lo + (iH ? 1 : 0);
        return { q: `A ride is only for people whose height, $h$ cm, satisfies $ ${lo} \\le h ${iH ? '\\le' : '<'} ${hi}$. Heights are measured to the nearest whole centimetre. How many different whole-number heights are allowed?`, how: one, nums: [n], a: String(n),
          sol: [`\\text{From } ${lo} \\text{ to } ${iH ? hi : hi - 1} \\text{ inclusive}`, `${iH ? hi : hi - 1} - ${lo} + 1 = ${n}`] };
      }
      const a = r.int(-4, 0), b = a + r.int(2, 5), iA = r() < 0.5, iB = r() < 0.5, cands = [a - 0.5, a, a + 0.5, rd((a + b) / 2, 1), b - 0.1, b, b + 0.5].filter((v, i, s) => s.indexOf(v) === i);
      const ok = cands.filter((v) => (iA ? v >= a : v > a) && (iB ? v <= b : v < b));
      return { q: `Here are some numbers: $ ${cands.join(',\\ \\ ')}$. Which of them satisfy $ ${a} ${iA ? '\\le' : '<'} x ${iB ? '\\le' : '<'} ${b}$?`, how: list, nums: ok, a: ok.join(',\\ '), d: 1,
        sol: [`${a} \\text{ is ${iA ? '' : 'not '}included and } ${b} \\text{ is ${iB ? '' : 'not '}included}`, ok.join(',\\ ')] };
    };

    G['ic-seq'] = (r) => {
      const k = r.int(0, 5);
      if (k === 0) {
        const a = r.int(-10, 20), d = r.nz(-6, 9), s = [0, 1, 2, 3].map((i) => a + i * d);
        return { q: `Write down the next two terms of the sequence $ ${s.join(',\\ ')},\\ \\ldots$ `, how: 'Type the two terms in order, separated by a comma.', nums: [a + 4 * d, a + 5 * d], ordered: true, a: `${a + 4 * d},\\ ${a + 5 * d}`,
          sol: [`\\text{The terms go ${d > 0 ? 'up' : 'down'} by } ${Math.abs(d)} \\text{ each time}`, `${a + 3 * d} ${sgn(d)} = ${a + 4 * d},\\ \\ ${a + 4 * d} ${sgn(d)} = ${a + 5 * d}`] };
      }
      if (k === 1) {
        const a = r.int(1, 8), d0 = r.int(1, 4), s = r.int(1, 2), t = [a]; for (let i = 0; i < 5; i++) t.push(t[i] + d0 + i * s);
        return { q: `Write down the next two terms of the sequence $ ${t.slice(0, 5).join(',\\ ')},\\ \\ldots$ `, how: 'Type the two terms in order, separated by a comma.', nums: [t[5], t[5] + d0 + 5 * s], ordered: true, a: `${t[5]},\\ ${t[5] + d0 + 5 * s}`,
          sol: [`\\text{The differences are } ${[0, 1, 2, 3].map((i) => d0 + i * s).join(',\\ ')} \\text{: they go up by } ${s}`, `${t[4]} + ${d0 + 4 * s} = ${t[5]},\\ \\ ${t[5]} + ${d0 + 5 * s} = ${t[5] + d0 + 5 * s}`] };
      }
      if (k === 2) {
        const d = r.nz(-7, 9), c = r.int(-10, 12), s = [1, 2, 3, 4, 5].map((n) => d * n + c);
        return { q: `Find an expression for the $n$th term of the sequence $ ${s.slice(0, 4).join(',\\ ')},\\ \\ldots$ `, how: ex('n'), expr: `${d}*n+(${c})`, vars: ['n'], a: P([d, c], 'n'),
          sol: [`\\text{The common difference is } ${d} \\text{, so the } n\\text{th term starts } ${T(d, 'n', true)}`, `${s[0]} - ${br(d)} = ${c} \\Rightarrow ${P([d, c], 'n')}`] };
      }
      if (k === 3) {
        const m = r.pick([1, 1, 1, 2, 3]), c = r.int(-5, 10), s = [1, 2, 3, 4, 5].map((n) => m * n * n + c);
        if (m === 1 && c === 0) return G['ic-seq'](r);
        return { q: `Find an expression for the $n$th term of the sequence $ ${s.slice(0, 4).join(',\\ ')},\\ \\ldots$ `, how: ex('n'), expr: `${m}*n^2+(${c})`, vars: ['n'], a: P([m, 0, c], 'n'),
          sol: [`\\text{Compare with the square numbers } 1,\\ 4,\\ 9,\\ 16`, m === 1 ? `\\text{Each term is } ${Math.abs(c)} \\text{ ${c < 0 ? 'less' : 'more'} than } n^2` : `${m}n^2\\text{: } ${[1, 4, 9, 16].map((v) => m * v).join(',\\ ')}${c ? `\\text{, and each term is } ${Math.abs(c)} \\text{ ${c < 0 ? 'less' : 'more'}}` : ''}`, `n\\text{th term} = ${P([m, 0, c], 'n')}`] };
      }
      if (k === 4) {
        const m = r.pick([1, 1, 2]), c = r.int(-5, 10), s = [1, 2, 3, 4].map((n) => m * n ** 3 + c);
        if (m === 1 && c === 0) return G['ic-seq'](r);
        return { q: `Find an expression for the $n$th term of the sequence $ ${s.join(',\\ ')},\\ \\ldots$ `, how: ex('n'), expr: `${m}*n^3+(${c})`, vars: ['n'], a: P([m, 0, 0, c], 'n'),
          sol: [`\\text{Compare with the cube numbers } 1,\\ 8,\\ 27,\\ 64`, m === 1 ? `\\text{Each term is } ${Math.abs(c)} \\text{ ${c < 0 ? 'less' : 'more'} than } n^3` : `2n^3\\text{: } 2,\\ 16,\\ 54,\\ 128${c ? `\\text{, and each term is } ${Math.abs(c)} \\text{ ${c < 0 ? 'less' : 'more'}}` : ''}`, `n\\text{th term} = ${P([m, 0, 0, c], 'n')}`] };
      }
      const f = r.int(0, 2), N = r.int(10, 50);
      if (f === 0) { const d = r.nz(-6, 9), c = r.int(-10, 10);
        return { q: `The $n$th term of a sequence is $ ${P([d, c], 'n')}$. Find the ${N}th term.`, how: one, nums: [d * N + c], a: String(d * N + c), sol: [`${d} \\times ${N} ${sgn(c)}`.replace(' + 0', '').replace(' - 0', ''), `= ${d * N + c}`] }; }
      if (f === 1) { const d = r.int(2, 9), c = r.int(-10, 10), n = r.int(12, 60), v = d * n + c;
        return { q: `The $n$th term of a sequence is $ ${P([d, c], 'n')}$. Which term is equal to $ ${v}$?`, how: one, nums: [n], a: `\\text{the } ${n}\\text{th term}`, sol: [`${P([d, c], 'n')} = ${v}`, `${d}n = ${v - c} \\Rightarrow n = ${n}`] }; }
      const c = r.int(-5, 9), n = r.int(5, 12);
      return { q: `The $n$th term of a sequence is $ ${P([1, 0, c], 'n')}$. Find the ${n}th term.`, how: one, nums: [n * n + c], a: String(n * n + c), sol: [`${n}^2 ${c ? sgn(c) : ''}`, `= ${n * n + c}`] };
    };

    G['ic-practical'] = (r) => {
      const k = r.int(0, 4);
      if (k === 0) {
        const T0 = r.pick([12, 15, 20, 24, 30, 36, 40, 45, 48, 90]), v = r.int(4, 18) * 5, D = (v * T0) / 60;
        if (!Number.isInteger(D * 10)) return G['ic-practical'](r);
        return { q: `A car travels $ ${D}$ km in $ ${T0}$ minutes. Find its average speed in km/h.`, how: one, nums: [v], a: `${v} \\text{ km/h}`,
          sol: [`${T0} \\text{ minutes} = \\dfrac{${T0}}{60} \\text{ hours}`, `${D} \\div \\dfrac{${T0}}{60} = ${D} \\times \\dfrac{60}{${T0}} = ${v} \\text{ km/h}`] };
      }
      if (k === 1) {
        const v = r.pick([8, 10, 12, 15, 16, 18, 20, 24]), T0 = r.pick([15, 20, 30, 40, 45, 50, 75, 90]), D = (v * T0) / 60;
        if (!Number.isInteger(D * 10)) return G['ic-practical'](r);
        return { q: `A cyclist rides $ ${D}$ km at an average speed of $ ${v}$ km/h. How many minutes does this take?`, how: one, nums: [T0], a: `${T0} \\text{ minutes}`,
          sol: [`\\text{time} = \\dfrac{${D}}{${v}} \\text{ hours}`, `\\dfrac{${D}}{${v}} \\times 60 = ${T0} \\text{ minutes}`] };
      }
      if (k === 2) {
        const [A, B, u1, u2] = r.pick([[50, 80, 'miles', 'kilometres'], [10, 8, 'dollars', 'euros'], [20, 9, 'pounds', 'kilograms'], [100, 360, 'dollars', 'ringgit'], [5, 40, 'gallons', 'pints']]), m = r.pick([2, 3, 4, 5, 6, 10]) / r.pick([1, 2, 5]), x = A * m, y = B * m;
        if (!Number.isInteger(x * 10) || !Number.isInteger(y * 10)) return G['ic-practical'](r);
        return { q: `A conversion graph is a straight line through $(0, 0)$ and $(${A}, ${B})$, with ${u1} across and ${u2} up. Use it to change $ ${x}$ ${u1} into ${u2}.`, how: one, nums: [y], a: `${rd(y, 2)} \\text{ ${u2}}`,
          sol: [`${A} \\text{ ${u1}} = ${B} \\text{ ${u2}}`, `${x} = ${A} \\times ${rd(m, 3)} \\text{, so } ${B} \\times ${rd(m, 3)} = ${rd(y, 2)}`] };
      }
      if (k === 3) {
        const V0 = r.int(0, 20) * 10, rate = r.int(2, 25), t = r.int(3, 12), V1 = V0 + rate * t;
        return { q: `Water flows into a tank at a constant rate. The graph of volume against time is a straight line from $(0, ${V0})$ to $(${t}, ${V1})$, with time in minutes and volume in litres. Find the rate at which the water flows in, in litres per minute.`, how: one, nums: [rate], a: `${rate} \\text{ litres per minute}`,
          sol: [`\\text{rate} = \\text{gradient} = \\dfrac{${V1} - ${V0}}{${t}}`, `= ${rate} \\text{ litres per minute}`] };
      }
      const v1 = r.pick([30, 40, 45, 48, 60, 72]), t1 = r.pick([20, 30, 40, 45]), s = r.pick([10, 15, 20, 30]), v2 = r.pick([36, 40, 48, 50, 60, 80]), t2 = r.pick([15, 30, 45]);
      const d1 = (v1 * t1) / 60, d2 = (v2 * t2) / 60, tot = t1 + s + t2, av = ((d1 + d2) * 60) / tot;
      if (!Number.isInteger(d1) || !Number.isInteger(d2) || Math.abs(av * 100 - Math.round(av * 100)) > 1e-9) return G['ic-practical'](r);
      return { q: `A bus travels $ ${d1}$ km in $ ${t1}$ minutes, stops for $ ${s}$ minutes, then travels $ ${d2}$ km in $ ${t2}$ minutes. Find the average speed for the whole journey, including the stop, in km/h.`, how: one, nums: [av], a: `${rd(av, 2)} \\text{ km/h}`,
        sol: [`\\text{total distance} = ${d1} + ${d2} = ${d1 + d2} \\text{ km}`, `\\text{total time} = ${t1} + ${s} + ${t2} = ${tot} \\text{ minutes} = ${F(tot, 60)} \\text{ h}`, `${d1 + d2} \\div ${F(tot, 60)} = ${rd(av, 2)} \\text{ km/h}`] };
    };

    G['ic-graphs'] = (r) => {
      const k = r.int(0, 5);
      if (k === 0) {
        const s = r.pick([1, 1, -1]), b = r.int(-5, 5), c = r.int(-9, 9), x = r.int(-3, 3), y = s * x * x + b * x + c;
        return { q: `Complete the table of values: find the value of $y = ${P([s, b, c])}$ when $x = ${x}$.`, how: one, nums: [y], a: String(y),
          sol: [`y = ${s < 0 ? '-' : ''}(${x})^2${b ? ` ${b < 0 ? '-' : '+'} ${Math.abs(b) === 1 ? '' : Math.abs(b) + ' \\times '}${br(x)}` : ''}${c ? ' ' + sgn(c) : ''}`, `= ${y}`] };
      }
      if (k === 1) {
        const a = r.pick([-12, -8, -6, -4, 2, 3, 4, 5, 6, 8, 10, 12]), x = r.pick([-4, -2, -1, -0.5, 0.5, 1, 2, 4, 5]), y = a / x;
        return { q: `Find the value of $y = ${a < 0 ? '-' : ''}\\dfrac{${Math.abs(a)}}{x}$ when $x = ${x}$.`, how: one, nums: [y], a: String(rd(y, 4)), sol: [`y = \\dfrac{${a}}{${x}}`, `= ${rd(y, 4)}`] };
      }
      if (k === 2) {
        const p = r.int(-3, 1), q = p + r.int(1, 4), b = -(p + q), c = p * q, xs = []; for (let x = p - 1; x <= q + 1; x++) xs.push(x);
        return { q: `Here is a table of values for $y = ${P([1, b, c])}$. ${tbl([['x', ...xs], ['y', ...xs.map((x) => x * x + b * x + c)]])} Use the table to solve $ ${P([1, b, c])} = 0$.`, how: nums, nums: [p, q], a: `x = ${p} \\text{ or } x = ${q}`,
          sol: [`\\text{The solutions are where } y = 0 \\text{, where the graph crosses the } x\\text{-axis}`, `x = ${p} \\text{ or } x = ${q}`] };
      }
      if (k === 3) {
        const p = r.int(-6, 3), q = p + r.int(1, 8), h = (p + q) / 2;
        return { q: `The graph of $y = ${P([1, -(p + q), p * q])}$ crosses the $x$-axis at $x = ${p}$ and $x = ${q}$. Find the equation of its line of symmetry. It is $x = k$: type $k$.`, how: one, nums: [h], a: `x = ${h}`,
          sol: [`\\text{The line of symmetry is halfway between the roots}`, `x = \\dfrac{${p} + ${br(q)}}{2} = ${h}`] };
      }
      if (k === 4) {
        const c = r.nz(-6, 4), s = r.int(1, 5), K = s * s + c;
        return { q: `The curve $y = ${P([1, 0, c])}$ and the line $y = ${K}$ are drawn on the same grid. Find the $x$-coordinates of the points where they meet.`, how: nums, nums: [s, -s], a: `x = ${s} \\text{ or } x = -${s}`, d: 2,
          sol: [`${P([1, 0, c])} = ${K}`, `x^2 = ${K} ${sgn(-c)} = ${s * s}`, `x = ${s} \\text{ or } x = -${s}`] };
      }
      const p = r.int(-3, 0), q = p + r.int(2, 4), m = p + q, c = -p * q, xs = []; for (let x = p - 1; x <= q + 1; x++) xs.push(x);
      if (m === 0 && c === 0) return G['ic-graphs'](r);
      return { q: `The table shows values of $y = x^2$ and of $y = ${P([m, c])}$. ${tbl([['x', ...xs], ['x^2', ...xs.map((x) => x * x)], [P([m, c]), ...xs.map((x) => m * x + c)]])} Find the $x$-coordinates of the points where the line meets the curve.`, how: nums, nums: [p, q], a: `x = ${p} \\text{ or } x = ${q}`, d: 2,
        sol: [`\\text{The graphs meet where the two } y \\text{ values are equal}`, `\\text{At } x = ${p}\\text{: both are } ${p * p} \\text{; at } x = ${q}\\text{: both are } ${q * q}`, `x = ${p} \\text{ or } x = ${q}`] };
    };
  }
  {
    /* group C: coordinate geometry and geometry (C3.1–C3.6, C4.1–C4.7) */
    const xyH = 'Type the x- and y-coordinates, separated by a comma.';
    const eqH = 'Type the equation as y = …, e.g. y = 3x - 2.';
    const brH = 'Type the bearing in degrees, e.g. 245.';
    const neg = (v) => (v < 0 ? `(${v})` : String(v));
    /* y = mx + c written out, with no "+ 0" and no "1x" */
    const yx = (m, c) => { let s = m === 0 ? '' : m === 1 ? 'x' : m === -1 ? '-x' : F(m * 2, 2) + 'x'; if (c !== 0) s += s ? (c > 0 ? ' + ' : ' - ') + Math.abs(c) : String(c); return s || '0'; };
    const b3 = (v) => String(v).padStart(3, '0');
    const pm = (v) => (v < 0 ? `- ${Math.abs(v)}` : `+ ${v}`);

    G['ic-lines'] = (r) => {
      const t = r.int(0, 6);
      if (t === 0) {
        const x = r.int(-6, 6), y = r.int(-6, 6), dx = r.nz(-5, 5), dy = r.nz(-5, 5);
        return { q: `$A$ is the point $(${x}, ${y})$. The point $B$ is ${Math.abs(dx)} units to the ${dx > 0 ? 'right' : 'left'} of $A$ and ${Math.abs(dy)} units ${dy > 0 ? 'above' : 'below'} $A$. Find the coordinates of $B$.`, how: xyH, nums: [x + dx, y + dy], ordered: true, a: `(${x + dx}, ${y + dy})`,
          sol: [`x = ${x} ${pm(dx)} = ${x + dx}`, `y = ${y} ${pm(dy)} = ${y + dy}`] };
      }
      if (t === 1) {
        const x1 = r.int(-6, 2), x2 = x1 + r.int(2, 7), y1 = r.int(-6, 2), y2 = y1 + r.int(2, 7), up = r() < 0.5;
        const A = [x1, up ? y1 : y2], B = [x2, up ? y1 : y2], C = [x2, up ? y2 : y1], D = [x1, up ? y2 : y1];
        return { q: `$ABCD$ is a rectangle with sides parallel to the axes. $A$ is $(${A})$, $B$ is $(${B})$ and $C$ is $(${C})$. Find the coordinates of $D$.`, how: xyH, nums: D, ordered: true, a: `(${D[0]}, ${D[1]})`,
          sol: [`AD \\text{ is parallel to } BC \\text{, which is vertical, so } D \\text{ has the same } x \\text{ as } A: ${D[0]}`, `DC \\text{ is parallel to } AB \\text{, which is horizontal, so } D \\text{ has the same } y \\text{ as } C: ${D[1]}`, `D = (${D[0]}, ${D[1]})`] };
      }
      if (t === 2) {
        const m = r.nz(-4, 5), c = r.int(-6, 6), x = r.int(-3, 4), y = m * x + c;
        return { q: `Find the value of $y$ on the line $y = ${yx(m, c)}$ when $x = ${x}$.`, how: one, nums: [y], a: `y = ${y}`,
          sol: [`y = ${m === 1 ? '' : m === -1 ? '-' : m + ' \\times '}${neg(x)} ${c ? pm(c) : ''} = ${y}`] };
      }
      if (t === 3) {
        const m = r.nz(-3, 3), c = r.int(-4, 4), xs = [-1, 0, 1, 2, 3], ys = xs.map((x) => m * x + c);
        return { q: `Complete the table of values for $y = ${yx(m, c)}$ for $x = -1, 0, 1, 2$ and $3$. Type the five values of $y$ in order.`, how: 'Type the five values in order, separated by commas.', nums: ys, ordered: true, a: ys.join(',\\ '),
          sol: [`x = -1: \\ y = ${m * -1 + c}`, `x = 0: \\ y = ${c}, \\quad x = 1: \\ y = ${m + c}`, `x = 2: \\ y = ${2 * m + c}, \\quad x = 3: \\ y = ${3 * m + c}`] };
      }
      if (t === 4) {
        const run = r.int(1, 4), rise = r.nz(-8, 8), x1 = r.int(-5, 2), y1 = r.int(-4, 4), x2 = x1 + run, y2 = y1 + rise;
        return { q: `A straight line is drawn on a grid where each square is 1 unit. The line passes through the grid points $(${x1}, ${y1})$ and $(${x2}, ${y2})$. Count squares to find the gradient of the line.`, how: one, nums: [rise / run], a: F(rise, run),
          sol: [`\\text{Across: from } x = ${x1} \\text{ to } x = ${x2} \\text{ is } ${run} \\text{ unit${run > 1 ? 's' : ''}}`, `\\text{${rise > 0 ? 'Up' : 'Down'}: from } y = ${y1} \\text{ to } y = ${y2} \\text{ is } ${Math.abs(rise)} \\text{ unit${Math.abs(rise) > 1 ? 's' : ''}${rise < 0 ? ', so the rise is } ' + rise : '}'}`, `\\text{gradient} = \\dfrac{\\text{rise}}{\\text{run}} = \\dfrac{${rise}}{${run}} = ${F(rise, run)}`] };
      }
      if (t === 5) {
        const run = r.pick([2, 3, 4, 5]), m = r.nz(-4, 4), rise = m * run, up = rise > 0;
        return { q: `A straight line on a grid goes ${up ? 'up' : 'down'} ${Math.abs(rise)} units for every ${run} unit${run > 1 ? 's' : ''} it goes to the right. Find the gradient of the line.`, how: one, nums: [m], a: String(m),
          sol: [`\\text{gradient} = \\dfrac{\\text{rise}}{\\text{run}} = \\dfrac{${rise}}{${run}} = ${m}${up ? '' : ' \\text{ (the line goes down, so the gradient is negative)}'}`] };
      }
      const m = r.pick([-3, -2, 2, 3, 4, 5]), c = r.nz(-6, 6), k = r.nz(-4, 5), v = m * k + c;
      return { q: `The point $(k, ${v})$ lies on the line $y = ${yx(m, c)}$. Find the value of $k$.`, how: one, nums: [k], a: `k = ${k}`,
        sol: [`${v} = ${m}k ${pm(c)}`, `${m}k = ${v} ${pm(-c)} = ${v - c}`, `k = ${v - c} \\div ${neg(m)} = ${k}`] };
    };

    G['ic-lineq'] = (r) => {
      const t = r.int(0, 5);
      if (t === 0) {
        const m = r.nz(-6, 6), c = r.nz(-9, 9), back = r() < 0.4;
        const eq = back ? `y = ${c} ${m < 0 ? '-' : '+'} ${Math.abs(m) === 1 ? '' : Math.abs(m)}x` : `y = ${yx(m, c)}`;
        return { q: `Write down the gradient and the $y$-intercept of the line $${eq}$. Type the gradient, then the $y$-intercept.`, how: 'Type the gradient and the y-intercept, separated by a comma.', nums: [m, c], ordered: true, a: `\\text{gradient } ${m}, \\ y\\text{-intercept } ${c}`,
          sol: back ? [`${eq} \\text{ is the same line as } y = ${yx(m, c)}`, `m = ${m}, \\quad c = ${c}`] : [`y = mx + c: \\quad m = ${m}, \\quad c = ${c}`] };
      }
      if (t === 1) {
        const a = r.int(-6, 6), b = r.int(-6, 6), d = b + r.nz(-6, 6), vert = r() < 0.5;
        const P = vert ? [[a, b], [a, d]] : [[b, a], [d, a]];
        return { q: `A straight line passes through the points $(${P[0]})$ and $(${P[1]})$. Its equation is $${vert ? 'x' : 'y'} = k$. Find the value of $k$.`, how: one, nums: [a], a: `${vert ? 'x' : 'y'} = ${a}`,
          sol: [`\\text{Both points have } ${vert ? 'x' : 'y'} = ${a}\\text{, so the line is ${vert ? 'vertical' : 'horizontal'}: } ${vert ? 'x' : 'y'} = ${a}`] };
      }
      if (t === 2) {
        const m = r.nz(-5, 5), c0 = r.int(-6, 6), p = r.int(-4, 4), q = r.int(-8, 8), c = q - m * p;
        if (c === c0) return G['ic-lineq'](r);
        return { q: `Find the equation of the line that is parallel to $y = ${yx(m, c0)}$ and passes through the point $(${p}, ${q})$.`, how: eqH, expr: `${m}*x+(${c})`, a: `y = ${yx(m, c)}`,
          sol: [`\\text{Parallel lines have the same gradient: } m = ${m}`, `${q} = ${m} \\times ${neg(p)} + c \\;\\Rightarrow\\; c = ${q} ${pm(-m * p)} = ${c}`, `y = ${yx(m, c)}`] };
      }
      if (t === 3) {
        const run = r.pick([1, 2, 3]), m = r.nz(-3, 3), c = r.int(-5, 5), p = run * r.int(1, 2), q = c + m * p;
        return { q: `The graph of a straight line crosses the $y$-axis at $(0, ${c})$ and passes through the grid point $(${p}, ${q})$. Find the equation of the line.`, how: eqH, expr: `${m}*x+(${c})`, a: `y = ${yx(m, c)}`,
          sol: [`c = ${c} \\text{ (where the line crosses the } y\\text{-axis)}`, `\\text{From } (0, ${c}) \\text{ to } (${p}, ${q}): \\text{ across } ${p}, \\text{ ${m > 0 ? 'up' : 'down'} } ${Math.abs(m * p)}, \\text{ so } m = \\dfrac{${m * p}}{${p}} = ${m}`, `y = ${yx(m, c)}`] };
      }
      if (t === 4) {
        const m = r.nz(-5, 5), c0 = r.int(-6, 6), c = r.int(-8, 8);
        if (c === c0) return G['ic-lineq'](r);
        return { q: `A line is parallel to $y = ${yx(m, c0)}$ and crosses the $y$-axis at $(0, ${c})$. Write down its equation.`, how: eqH, expr: `${m}*x+(${c})`, a: `y = ${yx(m, c)}`,
          sol: [`\\text{Same gradient, } ${m}\\text{; } y\\text{-intercept } ${c}`, `y = ${yx(m, c)}`] };
      }
      const m = r.nz(-5, 5), c = r.int(-6, 6), x = r.int(-3, 4), k = m * x + c;
      return { q: `The point $(${x}, k)$ lies on the line $y = ${yx(m, c)}$. Find the value of $k$.`, how: one, nums: [k], a: `k = ${k}`,
        sol: [`k = ${m === 1 ? '' : m === -1 ? '-' : m + ' \\times '}${neg(x)} ${c ? pm(c) : ''} = ${k}`] };
    };

    G['ic-construct'] = (r) => {
      const t = r.int(0, 6);
      if (t === 0) {
        const b = r.int(1, 359), back = (b + 180) % 360;
        if (b === 180) return G['ic-construct'](r);
        return { q: `The bearing of $B$ from $A$ is $${b3(b)}^\\circ$. Find the bearing of $A$ from $B$.`, how: brH, nums: [back], a: `${b3(back)}^\\circ`,
          sol: [`\\text{The bearing back differs by } 180^\\circ`, `${b} ${b < 180 ? '+' : '-'} 180 = ${b3(back)}^\\circ`] };
      }
      if (t === 1) {
        const sc = r.pick([10000, 20000, 25000, 50000, 100000]), cm = r.int(4, 40) / 2, km = (cm * sc) / 100000;
        return { q: `A map has a scale of $1 : ${th(sc)}$. Two villages are ${cm} cm apart on the map. Find the actual distance between them in kilometres.`, how: one, nums: [km], a: `${rd(km, 4)}\\ \\text{km}`,
          sol: [`${cm} \\times ${th(sc)} = ${th(rd(cm * sc, 2))}\\ \\text{cm}`, `${th(rd(cm * sc, 2))} \\div ${th(100000)} = ${rd(km, 4)}\\ \\text{km}`] };
      }
      if (t === 2) {
        const k = r.pick([2, 4, 5, 10, 20]), cm = r.int(5, 40) / 2, m = cm * k;
        return { q: `In a scale drawing, 1 cm represents ${k} m. A wall is ${m} m long. How long is the wall on the drawing?`, how: one, nums: [cm], a: `${cm}\\ \\text{cm}`,
          sol: [`${m} \\div ${k} = ${cm}\\ \\text{cm}`] };
      }
      if (t === 3) {
        const S = [['cube', 6, 12, 8], ['cuboid', 6, 12, 8], ['triangular prism', 5, 9, 6], ['square-based pyramid', 5, 8, 5], ['triangular-based pyramid', 4, 6, 4], ['pentagonal prism', 7, 15, 10], ['hexagonal prism', 8, 18, 12]], [name, f, e, v] = r.pick(S), w = r.int(0, 2);
        const word = ['faces', 'edges', 'vertices'][w], val = [f, e, v][w];
        return { q: `How many ${word} does a ${name} have?`, how: one, nums: [val], a: String(val),
          sol: [`\\text{A ${name} has ${f} faces, ${e} edges and ${v} vertices}`] };
      }
      if (t === 4) {
        const D = [['north', 0], ['north-east', 45], ['east', 90], ['south-east', 135], ['south', 180], ['south-west', 225], ['west', 270], ['north-west', 315]], [w, b] = r.pick(D), back = r() < 0.5;
        const v = back ? (b + 180) % 360 : b;
        return { q: `The point $Q$ is due ${w} of the point $P$. Write down the bearing of $${back ? 'P' : 'Q'}$ from $${back ? 'Q' : 'P'}$.`, how: brH, nums: [v], a: `${b3(v)}^\\circ`,
          sol: back ? [`\\text{The bearing of } Q \\text{ from } P \\text{ is } ${b3(b)}^\\circ`, `\\text{The bearing back differs by } 180^\\circ: \\ ${b3(v)}^\\circ`] : [`\\text{Due ${w}, measured clockwise from north: } ${b3(v)}^\\circ`] };
      }
      if (t === 5) {
        const a = r.int(2, 9), b = r.int(2, 8), c = r.int(1, 6), S = 2 * (a * b + b * c + a * c);
        return { q: `A cuboid measures ${a} cm by ${b} cm by ${c} cm. Its net is made of six rectangles. Find the total area of the net.`, how: one, nums: [S], a: `${S}\\ \\text{cm}^2`,
          sol: [`\\text{Two rectangles } ${a} \\times ${b}: \\ 2 \\times ${a * b} = ${2 * a * b}`, `\\text{Two rectangles } ${b} \\times ${c}: \\ 2 \\times ${b * c} = ${2 * b * c}`, `\\text{Two rectangles } ${a} \\times ${c}: \\ 2 \\times ${a * c} = ${2 * a * c}`, `${2 * a * b} + ${2 * b * c} + ${2 * a * c} = ${S}\\ \\text{cm}^2`] };
      }
      const sc = r.pick([20000, 25000, 50000, 100000]), cm = r.int(3, 30) / 2, km = (cm * sc) / 100000;
      return { q: `A map has a scale of $1 : ${th(sc)}$. The real distance between two towns is ${rd(km, 4)} km. How far apart are the towns on the map, in centimetres?`, how: one, nums: [cm], a: `${cm}\\ \\text{cm}`,
        sol: [`${rd(km, 4)}\\ \\text{km} = ${th(rd(km * 100000, 2))}\\ \\text{cm}`, `${th(rd(km * 100000, 2))} \\div ${th(sc)} = ${cm}\\ \\text{cm}`, `\\text{Check: } ${cm} \\times ${th(sc)} = ${th(rd(km * 100000, 2))}\\ \\text{cm}`] };
    };

    G['ic-similar'] = (r) => {
      const t = r.int(0, 5), K = [1.5, 2, 2.5, 3, 4];
      if (t === 0) {
        const k = r.pick(K.concat([0.5])), a = k === 0.5 ? r.int(3, 9) * 2 : r.int(2, 9) * 2, b = a * k;
        return { q: `Two shapes are similar. A side of length ${a} cm on the first shape matches a side of length ${b} cm on the second. Find the scale factor from the first shape to the second.`, how: one, nums: [k], a: String(k),
          sol: [`k = ${b} \\div ${a} = ${k}`] };
      }
      if (t === 1) {
        const k = r.pick(K), w = r.int(2, 9), h = w + r.int(1, 6), H = h * k;
        return { q: `Rectangle $A$ is ${w} cm wide and ${h} cm long. Rectangle $B$ is similar to $A$ and is ${H} cm long. How wide is rectangle $B$?`, how: one, nums: [w * k], a: `${w * k}\\ \\text{cm}`,
          sol: [`k = ${H} \\div ${h} = ${k}`, `${w} \\times ${k} = ${w * k}\\ \\text{cm}`] };
      }
      if (t === 2) {
        const k = r.pick(K), ab = r.int(2, 8), bc = r.int(3, 9), back = r() < 0.5;
        return back ? { q: `Triangle $PQR$ is an enlargement of triangle $ABC$, with $A$ matching $P$, $B$ matching $Q$ and $C$ matching $R$. $AB = ${ab}$ cm, $PQ = ${ab * k}$ cm and $QR = ${bc * k}$ cm. Find $BC$.`, how: one, nums: [bc], a: `BC = ${bc}\\ \\text{cm}`,
          sol: [`k = ${ab * k} \\div ${ab} = ${k}`, `BC = ${bc * k} \\div ${k} = ${bc}\\ \\text{cm}`] }
          : { q: `Triangles $ABC$ and $PQR$ are similar, with $A$ matching $P$, $B$ matching $Q$ and $C$ matching $R$. $AB = ${ab}$ cm, $BC = ${bc}$ cm and $PQ = ${ab * k}$ cm. Find $QR$.`, how: one, nums: [bc * k], a: `QR = ${bc * k}\\ \\text{cm}`,
            sol: [`k = ${ab * k} \\div ${ab} = ${k}`, `QR = ${bc} \\times ${k} = ${bc * k}\\ \\text{cm}`] };
      }
      if (t === 3) {
        const ad = r.int(2, 8), db = r.int(1, 8), de = r.int(2, 9), bc = (de * (ad + db)) / ad;
        if (!Number.isInteger(bc * 2)) return G['ic-similar'](r);
        return { q: `In triangle $ABC$, $D$ is on $AB$ and $E$ is on $AC$, with $DE$ parallel to $BC$. $AD = ${ad}$ cm, $DB = ${db}$ cm and $DE = ${de}$ cm. Find $BC$.`, how: one, nums: [bc], a: `BC = ${bc}\\ \\text{cm}`,
          sol: [`\\text{Triangle } ADE \\text{ is similar to triangle } ABC; \\ AB = ${ad} + ${db} = ${ad + db}`, `k = \\dfrac{AB}{AD} = \\dfrac{${ad + db}}{${ad}}`, `BC = ${de} \\times \\dfrac{${ad + db}}{${ad}} = ${bc}\\ \\text{cm}`] };
      }
      if (t === 4) {
        const k = r.pick(K), ad = r.int(2, 6) * 2, de = r.int(2, 8), ab = ad * k, bc = de * k;
        return { q: `In triangle $ABC$, $D$ is on $AB$ and $E$ is on $AC$, with $DE$ parallel to $BC$. $AD = ${ad}$ cm, $DE = ${de}$ cm and $BC = ${bc}$ cm. Find $DB$.`, how: one, nums: [ab - ad], a: `DB = ${ab - ad}\\ \\text{cm}`,
          sol: [`k = BC \\div DE = ${bc} \\div ${de} = ${k}`, `AB = ${ad} \\times ${k} = ${ab}`, `DB = ${ab} - ${ad} = ${ab - ad}\\ \\text{cm}`] };
      }
      const k = r.pick([1.5, 2, 2.5, 3]), w = r.pick([6, 8, 10, 12]), h = w + r.pick([2, 4, 5, 6]);
      return { q: `A photo ${w} cm wide and ${h} cm high is enlarged to a similar photo ${w * k} cm wide. Find the height of the enlarged photo.`, how: one, nums: [h * k], a: `${h * k}\\ \\text{cm}`,
        sol: [`k = ${w * k} \\div ${w} = ${k}`, `${h} \\times ${k} = ${h * k}\\ \\text{cm}`] };
    };

    G['ic-angles'] = (r) => {
      const t = r.int(0, 6);
      if (t === 0) {
        const kind = r.int(0, 2);
        if (kind === 0) { const a = r.int(12, 168); return { q: `Two angles lie together on a straight line. One of them is $${a}^\\circ$. Find the other angle.`, how: one, nums: [180 - a], a: `${180 - a}^\\circ`, sol: [`\\text{Angles on a straight line add up to } 180^\\circ: \\ 180 - ${a} = ${180 - a}^\\circ`] }; }
        if (kind === 1) { const a = r.int(40, 130), b = r.int(40, 130), c = r.int(30, 120), x = 360 - a - b - c; if (x < 15) return G['ic-angles'](r);
          return { q: `Four angles meet at a point. Three of them are $${a}^\\circ$, $${b}^\\circ$ and $${c}^\\circ$. Find the fourth angle.`, how: one, nums: [x], a: `${x}^\\circ`, sol: [`\\text{Angles at a point add up to } 360^\\circ`, `360 - ${a} - ${b} - ${c} = ${x}^\\circ`] }; }
        const a = r.int(20, 160);
        return { q: `Two straight lines cross. One of the four angles formed is $${a}^\\circ$. Find the angle vertically opposite it, and the angle next to it.`, how: 'Type the two angles in that order, separated by a comma.', nums: [a, 180 - a], ordered: true, a: `${a}^\\circ, \\ ${180 - a}^\\circ`,
          sol: [`\\text{Vertically opposite angles are equal: } ${a}^\\circ`, `\\text{Angles on a straight line: } 180 - ${a} = ${180 - a}^\\circ`] };
      }
      if (t === 1) {
        if (r() < 0.5) { const a = r.int(25, 100), b = r.int(20, 150 - a), c = 180 - a - b;
          return { q: `Two angles of a triangle are $${a}^\\circ$ and $${b}^\\circ$. Find the third angle.`, how: one, nums: [c], a: `${c}^\\circ`, sol: [`\\text{Angles in a triangle add up to } 180^\\circ: \\ 180 - ${a} - ${b} = ${c}^\\circ`] }; }
        const top = r.int(10, 70) * 2, base = (180 - top) / 2;
        return { q: `Triangle $ABC$ is isosceles with $AB = AC$. Angle $BAC = ${top}^\\circ$. Find angle $ABC$.`, how: one, nums: [base], a: `${base}^\\circ`,
          sol: [`\\text{Angle } ABC = \\text{angle } ACB \\text{ (base angles of an isosceles triangle)}`, `(180 - ${top}) \\div 2 = ${base}^\\circ`] };
      }
      if (t === 2) {
        const n = r.pick([3, 4, 5, 6, 8, 9, 10, 12, 15, 18, 20]), w = r.int(0, 2), e = 360 / n;
        if (w === 0) return { q: `Find the size of one exterior angle of a regular polygon with ${n} sides.`, how: one, nums: [e], a: `${e}^\\circ`, sol: [`360 \\div ${n} = ${e}^\\circ`] };
        if (w === 1) return { q: `Find the size of one interior angle of a regular polygon with ${n} sides.`, how: one, nums: [180 - e], a: `${180 - e}^\\circ`, sol: [`\\text{Exterior angle} = 360 \\div ${n} = ${e}^\\circ`, `\\text{Interior angle} = 180 - ${e} = ${180 - e}^\\circ`] };
        return { q: `Each interior angle of a regular polygon is $${180 - e}^\\circ$. How many sides does the polygon have?`, how: one, nums: [n], a: String(n), sol: [`\\text{Exterior angle} = 180 - ${180 - e} = ${e}^\\circ`, `n = 360 \\div ${e} = ${n}`] };
      }
      if (t === 3) {
        const n = r.int(4, 12), nm = { 4: 'quadrilateral', 5: 'pentagon', 6: 'hexagon', 8: 'octagon', 10: 'decagon' }[n];
        return { q: `Find the sum of the interior angles of ${nm ? 'a ' + nm : `a polygon with ${n} sides`}.`, how: one, nums: [(n - 2) * 180], a: `${(n - 2) * 180}^\\circ`,
          sol: [`(${n} - 2) \\times 180 = ${n - 2} \\times 180 = ${(n - 2) * 180}^\\circ`] };
      }
      if (t === 4) {
        const x = r.int(15, 45), p = r.int(2, 3), a = r.int(-10, 20), b = 180 - (p + 1) * x - a, co = r() < 0.5;
        if (co) {
          if (b <= -30 || b >= 60 || p * x + a <= 20 || x + b <= 20) return G['ic-angles'](r);
          return { q: `A straight line crosses two parallel lines. Two co-interior angles are $(${p}x ${pm(a)})^\\circ$ and $(x ${pm(b)})^\\circ$. Find the value of $x$.`, how: one, nums: [x], a: `x = ${x}`,
            sol: [`\\text{Co-interior angles add up to } 180^\\circ: \\ ${p}x ${pm(a)} + x ${pm(b)} = 180`, `${p + 1}x ${pm(a + b)} = 180`, `x = ${180 - a - b} \\div ${p + 1} = ${x}`] };
        }
        const X = r.int(20, 50), c = r.int(5, 30), d = X - c, A = p * X - c, qx = p - 1 === 1 ? 'x' : `${p - 1}x`;
        if (d < 2 || A <= 15 || A >= 165) return G['ic-angles'](r);
        return { q: `A straight line crosses two parallel lines. Two alternate angles are $(${p}x - ${c})^\\circ$ and $(${qx} + ${d})^\\circ$. Find the value of $x$.`, how: one, nums: [X], a: `x = ${X}`,
          sol: [`\\text{Alternate angles are equal: } ${p}x - ${c} = ${qx} + ${d}`, `x = ${d} + ${c} = ${X}`, `\\text{Check: both angles are } ${A}^\\circ`] };
      }
      if (t === 5) {
        const S = [['a square', 4, 4], ['a rectangle', 2, 2], ['a rhombus', 2, 2], ['a parallelogram', 0, 2], ['a kite', 1, 1], ['an isosceles trapezium', 1, 1], ['an equilateral triangle', 3, 3], ['an isosceles triangle', 1, 1], ['a regular pentagon', 5, 5], ['a regular hexagon', 6, 6], ['a regular octagon', 8, 8]], [name, l, o] = r.pick(S), rot = r() < 0.5;
        return { q: rot ? `Write down the order of rotational symmetry of ${name}.` : `How many lines of symmetry does ${name} have?`, how: one, nums: [rot ? o : l], a: String(rot ? o : l),
          sol: [`\\text{${name.replace(/^an? /, (m) => m[0].toUpperCase() + m.slice(1))} has ${l} line${l === 1 ? '' : 's'} of symmetry and rotational symmetry of order ${o}}`] };
      }
      const k = r.pick([[1, 2, 3, 4], [2, 3, 4, 6], [1, 2, 2, 4], [3, 4, 5, 6], [2, 2, 3, 5], [1, 3, 4, 4]]), s = k.reduce((a, b) => a + b, 0), x = 360 / s;
      if (!Number.isInteger(x)) return G['ic-angles'](r);
      const big = Math.max(...k) * x, tx = (c) => (c === 1 ? 'x' : c + 'x');
      return { q: `The angles of a quadrilateral are $${tx(k[0])}^\\circ$, $${tx(k[1])}^\\circ$, $${tx(k[2])}^\\circ$ and $${tx(k[3])}^\\circ$. Find the largest angle.`, how: one, nums: [big], a: `${big}^\\circ`,
        sol: [`\\text{Angles in a quadrilateral add up to } 360^\\circ: \\ ${s}x = 360`, `x = ${x}`, `\\text{Largest} = ${Math.max(...k)} \\times ${x} = ${big}^\\circ`] };
    };

    G['ic-circles'] = (r) => {
      const t = r.int(0, 6);
      if (t === 0) {
        const x = r.int(15, 75);
        return { q: `$AB$ is a diameter of a circle and $C$ is a point on the circle. Angle $CAB = ${x}^\\circ$. Find angle $ABC$.`, how: one, nums: [90 - x], a: `${90 - x}^\\circ`,
          sol: [`\\text{Angle } ACB = 90^\\circ \\text{ (angle in a semicircle)}`, `\\text{Angle } ABC = 180 - 90 - ${x} = ${90 - x}^\\circ \\text{ (angles in a triangle)}`] };
      }
      if (t === 1) {
        const x = r.int(20, 70);
        return { q: `$PT$ is a tangent to a circle with centre $O$, touching the circle at $T$. Angle $TOP = ${x}^\\circ$. Find angle $OPT$.`, how: one, nums: [90 - x], a: `${90 - x}^\\circ`,
          sol: [`\\text{Angle } OTP = 90^\\circ \\text{ (tangent perpendicular to radius)}`, `\\text{Angle } OPT = 180 - 90 - ${x} = ${90 - x}^\\circ`] };
      }
      if (t === 2) {
        const x = r.int(10, 80) * 2, b = (180 - x) / 2;
        return { q: `$A$ and $B$ are points on a circle with centre $O$. Angle $AOB = ${x}^\\circ$. Find angle $OAB$.`, how: one, nums: [b], a: `${b}^\\circ`,
          sol: [`OA = OB \\text{ (radii), so triangle } OAB \\text{ is isosceles}`, `\\text{Angle } OAB = (180 - ${x}) \\div 2 = ${b}^\\circ`] };
      }
      if (t === 3) {
        const y = r.int(20, 75);
        return { q: `$TA$ is a tangent to a circle with centre $O$, touching the circle at $A$. $AB$ is a chord, and angle $TAB = ${y}^\\circ$. Find angle $AOB$.`, how: one, nums: [2 * y], a: `${2 * y}^\\circ`,
          sol: [`\\text{Angle } OAT = 90^\\circ \\text{ (tangent perpendicular to radius), so angle } OAB = 90 - ${y} = ${90 - y}^\\circ`, `\\text{Angle } OBA = ${90 - y}^\\circ \\text{ (}OA = OB\\text{, isosceles triangle)}`, `\\text{Angle } AOB = 180 - 2 \\times ${90 - y} = ${2 * y}^\\circ`] };
      }
      if (t === 4) {
        const [a, b] = r.pick([[1, 2], [2, 3], [1, 5], [1, 4], [4, 5], [2, 7], [3, 7], [1, 8], [7, 8]]), x = 90 / (a + b), tx = (c) => (c === 1 ? 'x' : c + 'x');
        return { q: `$AB$ is a diameter of a circle and $C$ is a point on the circle. Angle $CAB = ${tx(a)}^\\circ$ and angle $CBA = ${tx(b)}^\\circ$. Find the value of $x$.`, how: one, nums: [x], a: `x = ${x}`,
          sol: [`\\text{Angle } ACB = 90^\\circ \\text{ (angle in a semicircle)}`, `${tx(a)} + ${tx(b)} = 180 - 90 = 90 \\;\\Rightarrow\\; ${a + b}x = 90`, `x = ${x}`] };
      }
      if (t === 5) {
        const [u, v, w] = r.pick([[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17], [9, 12, 15], [7, 24, 25]]), ask = r() < 0.5;
        return ask ? { q: `A circle with centre $O$ has radius ${u} cm. $PT$ is a tangent touching the circle at $T$, and $PT = ${v}$ cm. Find the length of $OP$.`, how: one, nums: [w], a: `OP = ${w}\\ \\text{cm}`,
          sol: [`\\text{Angle } OTP = 90^\\circ \\text{ (tangent perpendicular to radius)}`, `OP^2 = ${u}^2 + ${v}^2 = ${u * u + v * v}`, `OP = \\sqrt{${w * w}} = ${w}\\ \\text{cm}`] }
          : { q: `A circle with centre $O$ has radius ${u} cm. $PT$ is a tangent touching the circle at $T$, and $OP = ${w}$ cm. Find the length of $PT$.`, how: one, nums: [v], a: `PT = ${v}\\ \\text{cm}`,
            sol: [`\\text{Angle } OTP = 90^\\circ \\text{ (tangent perpendicular to radius)}`, `PT^2 = ${w}^2 - ${u}^2 = ${v * v}`, `PT = \\sqrt{${v * v}} = ${v}\\ \\text{cm}`] };
      }
      const x = r.int(14, 34) * 5;
      return { q: `$PA$ and $PB$ are tangents to a circle with centre $O$, touching it at $A$ and $B$. Angle $AOB = ${x}^\\circ$. Find angle $APB$.`, how: one, nums: [180 - x], a: `${180 - x}^\\circ`,
        sol: [`\\text{Angles } OAP \\text{ and } OBP \\text{ are both } 90^\\circ \\text{ (tangent perpendicular to radius)}`, `\\text{Angles in the quadrilateral } OAPB \\text{ add up to } 360^\\circ`, `\\text{Angle } APB = 360 - 90 - 90 - ${x} = ${180 - x}^\\circ`] };
    };
  }
  {
    /* ---------- IGCSE Core, group D: mensuration, trigonometry, transformations ---------- */
    const p3c = (v) => (Math.abs(v) >= 100 ? String(EL.sig(v, 3)) : Number(v).toPrecision(3));
    const f1c = (v) => rd(v, 1).toFixed(1);
    const thou = (n) => (Math.abs(n) < 10000 ? String(n) : String(n).replace(/^(\d+)/, (w) => w.replace(/\B(?=(\d{3})+(?!\d))/g, '\\,')));
    const U = (u) => `\\ \\text{${u}}`, U2 = (u) => `\\ \\text{${u}}^2`, U3 = (u) => `\\ \\text{${u}}^3`;
    const piHow = 'Type your answer in terms of pi, e.g. 25pi.';
    const xyHow = 'Type x, y separated by a comma.';
    const pt = (x, y) => `(${x}, ${y})`;
    const brg = (v) => { const t = f1c(v); return (v < 10 ? '00' : v < 100 ? '0' : '') + t; };

    G['ic-area'] = (r) => {
      const k = r.int(0, 7);
      if (k === 0) {
        const [a, b, f] = r.pick([['km', 'm', 1000], ['m', 'cm', 100], ['cm', 'mm', 10], ['kg', 'g', 1000], ['l', 'ml', 1000], ['m', 'km', 1000], ['g', 'kg', 1000], ['mm', 'cm', 10], ['ml', 'l', 1000], ['cm', 'm', 100]]);
        const up = ['km', 'kg', 'l'].includes(a) || (a === 'm' && b === 'cm') || (a === 'cm' && b === 'mm');
        if (up) { const v = r.int(11, 99) / 10, w = rd(v * f, 6);
          return { q: `Change \x24${v}$ ${a} into ${b}.`, how: one, nums: [w], a: `${thou(w)}${U(b)}`, sol: [`1${U(a)} = ${f}${U(b)}`, `${v} \\times ${f} = ${thou(w)}`] }; }
        const w = r.int(11, 99) / 10, v = rd(w * f, 6);
        return { q: `Change \x24${thou(v)}$ ${a} into ${b}.`, how: one, nums: [w], a: `${w}${U(b)}`, sol: [`1${U(b)} = ${f}${U(a)}`, `${thou(v)} \\div ${f} = ${w}`] };
      }
      if (k === 1) {
        const [a, b, L] = r.pick([['m', 'cm', 100], ['cm', 'mm', 10], ['km', 'm', 1000]]), f = L * L, up = r() < 0.5;
        if (up) { const v = r.int(11, 99) / 10, w = rd(v * f, 6);
          return { q: `Change \x24${v}\\ \\text{${a}}^2$ into ${b}$^2$.`, how: one, nums: [w], a: `${thou(w)}${U2(b)}`, sol: [`1${U2(a)} = ${L} \\times ${L} = ${thou(f)}${U2(b)}`, `${v} \\times ${thou(f)} = ${thou(w)}`] }; }
        const w = r.int(11, 99) / 10, v = rd(w * f, 6);
        return { q: `Change \x24${thou(v)}\\ \\text{${b}}^2$ into ${a}$^2$.`, how: one, nums: [w], a: `${w}${U2(a)}`, sol: [`1${U2(a)} = ${L} \\times ${L} = ${thou(f)}${U2(b)}`, `${thou(v)} \\div ${thou(f)} = ${w}`] };
      }
      if (k === 2) {
        const m = r.int(0, 3);
        if (m === 0) { const v = r.int(12, 95) / 10, w = rd(v * 1000, 6);
          return { q: `A water tank holds \x24${v}\\ \\text{m}^3$. How many litres is this?`, how: one, nums: [w], a: `${thou(w)}\\ \\text{litres}`, sol: [`1\\ \\text{m}^3 = 1000\\ \\text{litres}`, `${v} \\times 1000 = ${thou(w)}`] }; }
        if (m === 1) { const v = r.int(12, 95) / 10, w = rd(v * 1000, 6);
          return { q: `A bottle holds \x24${v}$ litres. How many cm$^3$ is this?`, how: one, nums: [w], a: `${thou(w)}${U3('cm')}`, sol: [`1\\ \\text{litre} = 1000${U3('cm')}`, `${v} \\times 1000 = ${thou(w)}`] }; }
        if (m === 2) { const w = r.int(12, 95) / 10, v = rd(w * 1000, 6);
          return { q: `A jug holds \x24${thou(v)}\\ \\text{cm}^3$ of juice. How many litres is this?`, how: one, nums: [w], a: `${w}\\ \\text{litres}`, sol: [`1000${U3('cm')} = 1\\ \\text{litre}`, `${thou(v)} \\div 1000 = ${w}`] }; }
        const v = r.int(12, 95) / 10, w = rd(v * 1e6, 6);
        return { q: `Change \x24${v}\\ \\text{m}^3$ into cm$^3$.`, how: one, nums: [w], a: `${thou(w)}${U3('cm')}`, sol: [`1\\ \\text{m}^3 = 100 \\times 100 \\times 100 = 1\\,000\\,000${U3('cm')}`, `${v} \\times 1\\,000\\,000 = ${thou(w)}`] };
      }
      if (k === 3) {
        const s = r.int(0, 4), a = r.int(4, 15), b = r.int(3, 12), h = r.int(3, 10);
        if (s === 0) return { q: `A rectangle is \x24${a}$ cm long and \x24${b}$ cm wide. Find its area.`, how: one, nums: [a * b], a: `${a * b}${U2('cm')}`, sol: [`A = ${a} \\times ${b} = ${a * b}`] };
        if (s === 1) return { q: `A rectangle is \x24${a}$ cm long and \x24${b}$ cm wide. Find its perimeter.`, how: one, nums: [2 * (a + b)], a: `${2 * (a + b)}${U('cm')}`, sol: [`${a} + ${b} + ${a} + ${b} = ${2 * (a + b)}`] };
        if (s === 2) return { q: `A triangle has base \x24${a}$ cm and perpendicular height \x24${h}$ cm. Find its area.`, how: one, nums: [(a * h) / 2], a: `${(a * h) / 2}${U2('cm')}`, sol: [`A = \\tfrac12 \\times ${a} \\times ${h}`, `= ${(a * h) / 2}`] };
        if (s === 3) { const sl = h + r.int(1, 3);
          return { q: `A parallelogram has base \x24${a}$ cm, sloping sides of \x24${sl}$ cm and perpendicular height \x24${h}$ cm. Find its area.`, how: one, nums: [a * h], a: `${a * h}${U2('cm')}`, sol: [`A = \\text{base} \\times \\text{perpendicular height}`, `= ${a} \\times ${h} = ${a * h}`] }; }
        const c = a + r.int(2, 6);
        return { q: `A trapezium has parallel sides of \x24${a}$ cm and \x24${c}$ cm. The perpendicular distance between them is \x24${h}$ cm. Find its area.`, how: one, nums: [((a + c) * h) / 2], a: `${((a + c) * h) / 2}${U2('cm')}`, sol: [`A = \\tfrac12(${a} + ${c}) \\times ${h}`, `= ${((a + c) * h) / 2}`] };
      }
      if (k === 4) {
        if (r() < 0.5) { const l = r.int(5, 16), w = r.int(2, 12), A = l * w;
          return { q: `A rectangle has area \x24${A}\\ \\text{cm}^2$ and length \x24${l}$ cm. Find its perimeter.`, how: one, nums: [2 * (l + w)], a: `${2 * (l + w)}${U('cm')}`, sol: [`\\text{width} = ${A} \\div ${l} = ${w}`, `\\text{perimeter} = 2 \\times (${l} + ${w})`, `= ${2 * (l + w)}`] }; }
        const a = r.int(3, 12), c = a + r.int(2, 8), h = r.int(2, 12), A = ((a + c) * h) / 2;
        return { q: `A trapezium has parallel sides of \x24${a}$ cm and \x24${c}$ cm and an area of \x24${A}\\ \\text{cm}^2$. Find the perpendicular distance between the parallel sides.`, how: one, nums: [h], a: `${h}${U('cm')}`, sol: [`\\tfrac12(${a} + ${c}) \\times h = ${A}`, `${(a + c) / 2}h = ${A}`, `h = ${A} \\div ${(a + c) / 2} = ${h}`] };
      }
      if (k === 5) {
        const R = r.int(2, 15), dia = r() < 0.4, area = r() < 0.5, exact = r() < 0.35, giv = dia ? `diameter \x24${2 * R}$ cm` : `radius \x24${R}$ cm`;
        const v = area ? Math.PI * R * R : 2 * Math.PI * R, kk = area ? R * R : 2 * R;
        const pre = dia ? [`r = ${2 * R} \\div 2 = ${R}`] : [];
        if (exact) return { q: `A circle has ${giv}. Find its ${area ? 'area' : 'circumference'}, giving your answer in terms of $\\pi$.`, how: piHow, nums: [v], a: `${kk}\\pi${area ? U2('cm') : U('cm')}`,
          sol: pre.concat([area ? `A = \\pi \\times ${R}^2 = ${kk}\\pi` : `C = 2 \\times \\pi \\times ${R} = ${kk}\\pi`]) };
        return { q: `A circle has ${giv}. Find its ${area ? 'area' : 'circumference'}, correct to 3 significant figures.`, how: sf3, nums: [v], sf: 3, a: `${p3c(v)}${area ? U2('cm') : U('cm')}`,
          sol: pre.concat([area ? `A = \\pi \\times ${R}^2` : `C = 2 \\times \\pi \\times ${R}`, `= ${EL.sig(v, 5)}\\ldots = ${p3c(v)}`]) };
      }
      if (k === 6) {
        const th = r.pick([30, 40, 45, 60, 72, 90, 120, 180]), R = r.int(3, 14), n = 360 / th, w = r.int(0, 2);
        const arc = (2 * Math.PI * R) / n, A = (Math.PI * R * R) / n, fr0 = `\\dfrac{${th}}{360} = \\dfrac{1}{${n}}`;
        if (w === 0) return { q: `A sector of a circle has radius \x24${R}$ cm and angle \x24${th}^\\circ$. Find its area, correct to 3 significant figures.`, how: sf3, nums: [A], sf: 3, a: `${p3c(A)}${U2('cm')}`, sol: [fr0, `\\tfrac{1}{${n}} \\times \\pi \\times ${R}^2 = ${p3c(A)}`] };
        if (w === 1) return { q: `A sector of a circle has radius \x24${R}$ cm and angle \x24${th}^\\circ$. Find its arc length, correct to 3 significant figures.`, how: sf3, nums: [arc], sf: 3, a: `${p3c(arc)}${U('cm')}`, sol: [fr0, `\\tfrac{1}{${n}} \\times 2 \\times \\pi \\times ${R} = ${p3c(arc)}`] };
        return { q: `A sector of a circle has radius \x24${R}$ cm and angle \x24${th}^\\circ$. Find its perimeter, correct to 3 significant figures.`, how: sf3, nums: [arc + 2 * R], sf: 3, a: `${p3c(arc + 2 * R)}${U('cm')}`,
          sol: [fr0, `\\text{arc} = \\tfrac{1}{${n}} \\times 2 \\times \\pi \\times ${R} = ${EL.sig(arc, 5)}\\ldots`, `\\text{perimeter} = \\text{arc} + ${R} + ${R} = ${p3c(arc + 2 * R)}`] };
      }
      if (r() < 0.5) { const C = r.int(20, 120), rr = C / (2 * Math.PI);
        return { q: `The circumference of a circle is \x24${C}$ cm. Find its radius, correct to 3 significant figures.`, how: sf3, nums: [rr], sf: 3, a: `${p3c(rr)}${U('cm')}`, sol: [`2\\pi r = ${C}`, `r = \\dfrac{${C}}{2\\pi}`, `= ${p3c(rr)}`] }; }
      const A = r.int(20, 400), rr = Math.sqrt(A / Math.PI);
      return { q: `The area of a circle is \x24${A}\\ \\text{cm}^2$. Find its radius, correct to 3 significant figures.`, how: sf3, nums: [rr], sf: 3, a: `${p3c(rr)}${U('cm')}`, sol: [`\\pi r^2 = ${A}`, `r^2 = \\dfrac{${A}}{\\pi} = ${EL.sig(A / Math.PI, 5)}\\ldots`, `r = ${p3c(rr)}`] };
    };

    G['ic-volume'] = (r) => {
      const k = r.int(0, 7);
      if (k === 0) { const l = r.int(2, 12), w = r.int(2, 10), h = r.int(2, 9);
        return { q: `A cuboid measures \x24${l}$ cm by \x24${w}$ cm by \x24${h}$ cm. Find its volume.`, how: one, nums: [l * w * h], a: `${l * w * h}${U3('cm')}`, sol: [`V = ${l} \\times ${w} \\times ${h} = ${l * w * h}`] }; }
      if (k === 1) { const l = r.int(2, 12), w = r.int(2, 10), h = r.int(2, 9), S = 2 * (l * w + l * h + w * h);
        return { q: `A cuboid measures \x24${l}$ cm by \x24${w}$ cm by \x24${h}$ cm. Find its total surface area.`, how: one, nums: [S], a: `${S}${U2('cm')}`,
          sol: [`\\text{faces: } ${l} \\times ${w} = ${l * w},\\ ${l} \\times ${h} = ${l * h},\\ ${w} \\times ${h} = ${w * h}`, `\\text{each face appears twice}`, `2 \\times (${l * w} + ${l * h} + ${w * h}) = ${S}`] }; }
      if (k === 2) { const b = r.int(3, 12), h = r.int(2, 10), L = r.int(5, 20), A = (b * h) / 2;
        return { q: `A prism has a triangular cross-section with base \x24${b}$ cm and perpendicular height \x24${h}$ cm. The prism is \x24${L}$ cm long. Find its volume.`, how: one, nums: [A * L], a: `${A * L}${U3('cm')}`, sol: [`\\text{cross-section} = \\tfrac12 \\times ${b} \\times ${h} = ${A}`, `V = ${A} \\times ${L} = ${A * L}`] }; }
      if (k === 3) { const R = r.int(2, 10), h = r.int(3, 20), vol = r() < 0.6, exact = r() < 0.35, v = vol ? Math.PI * R * R * h : 2 * Math.PI * R * h, kk = vol ? R * R * h : 2 * R * h;
        const what = vol ? 'volume' : 'curved surface area', u = vol ? U3('cm') : U2('cm'), f = vol ? `V = \\pi \\times ${R}^2 \\times ${h}` : `A = 2 \\times \\pi \\times ${R} \\times ${h}`;
        if (exact) return { q: `A cylinder has radius \x24${R}$ cm and height \x24${h}$ cm. Find its ${what}, giving your answer in terms of $\\pi$.`, how: piHow, nums: [v], a: `${kk}\\pi${u}`, sol: [`${f} = ${kk}\\pi`] };
        return { q: `A cylinder has radius \x24${R}$ cm and height \x24${h}$ cm. Find its ${what}, correct to 3 significant figures.`, how: sf3, nums: [v], sf: 3, a: `${p3c(v)}${u}`, sol: [f, `= ${EL.sig(v, 6)}\\ldots = ${p3c(v)}`] }; }
      if (k === 4) { const R = r.int(2, 12), m = r.int(0, 2);
        if (m === 0) { const v = (4 / 3) * Math.PI * R ** 3; return { q: `A sphere has radius \x24${R}$ cm. Find its volume, correct to 3 significant figures.`, how: sf3, nums: [v], sf: 3, a: `${p3c(v)}${U3('cm')}`, sol: [`V = \\tfrac43 \\times \\pi \\times ${R}^3`, `= ${EL.sig(v, 6)}\\ldots = ${p3c(v)}`] }; }
        if (m === 1) { const v = 4 * Math.PI * R * R; return { q: `A sphere has radius \x24${R}$ cm. Find its surface area, correct to 3 significant figures.`, how: sf3, nums: [v], sf: 3, a: `${p3c(v)}${U2('cm')}`, sol: [`A = 4 \\times \\pi \\times ${R}^2`, `= ${EL.sig(v, 6)}\\ldots = ${p3c(v)}`] }; }
        const v = (2 / 3) * Math.PI * R ** 3;
        return { q: `A solid is half of a sphere of radius \x24${R}$ cm. Find its volume, correct to 3 significant figures.`, how: sf3, nums: [v], sf: 3, a: `${p3c(v)}${U3('cm')}`, sol: [`\\text{whole sphere: } \\tfrac43 \\times \\pi \\times ${R}^3 = ${EL.sig(2 * v, 5)}\\ldots`, `\\text{half of it: } ${EL.sig(2 * v, 5)}\\ldots \\div 2`, `= ${p3c(v)}`] };
      }
      if (k === 5) { const h = r.int(3, 15);
        if (r() < 0.5) { const s = r.int(2, 12), h3 = 3 * r.int(1, 5), v = (s * s * h3) / 3;
          return { q: `A pyramid has a square base of side \x24${s}$ cm and a vertical height of \x24${h3}$ cm. Find its volume.`, how: one, nums: [v], a: `${v}${U3('cm')}`, sol: [`\\text{base area} = ${s}^2 = ${s * s}`, `V = \\tfrac13 \\times ${s * s} \\times ${h3} = ${v}`] }; }
        const R = r.int(2, 10), v = (Math.PI * R * R * h) / 3;
        return { q: `A cone has base radius \x24${R}$ cm and vertical height \x24${h}$ cm. Find its volume, correct to 3 significant figures.`, how: sf3, nums: [v], sf: 3, a: `${p3c(v)}${U3('cm')}`, sol: [`V = \\tfrac13 \\times \\pi \\times ${R}^2 \\times ${h}`, `= ${EL.sig(v, 6)}\\ldots = ${p3c(v)}`] }; }
      if (k === 6) {
        if (r() < 0.5) { const w = r.pick([4, 6, 8, 10, 12]), l = r.int(w + 2, 20), rr = w / 2, A = l * w + (Math.PI * rr * rr) / 2;
          return { q: `A shape is made from a rectangle \x24${l}$ cm by \x24${w}$ cm and a semicircle with diameter \x24${w}$ cm on one of the shorter sides. Find the area of the shape, correct to 3 significant figures.`, how: sf3, nums: [A], sf: 3, a: `${p3c(A)}${U2('cm')}`,
            sol: [`\\text{rectangle} = ${l} \\times ${w} = ${l * w}`, `\\text{semicircle} = \\tfrac12 \\times \\pi \\times ${rr}^2 = ${EL.sig((Math.PI * rr * rr) / 2, 5)}\\ldots`, `\\text{total} = ${p3c(A)}`] }; }
        const R = r.int(2, 8), H = r.int(4, 15), h = r.int(3, 10), V = Math.PI * R * R * H + (Math.PI * R * R * h) / 3;
        return { q: `A solid is a cylinder of radius \x24${R}$ cm and height \x24${H}$ cm with a cone of radius \x24${R}$ cm and vertical height \x24${h}$ cm on top. Find the total volume, correct to 3 significant figures.`, how: sf3, nums: [V], sf: 3, a: `${p3c(V)}${U3('cm')}`,
          sol: [`\\text{cylinder} = \\pi \\times ${R}^2 \\times ${H} = ${EL.sig(Math.PI * R * R * H, 5)}\\ldots`, `\\text{cone} = \\tfrac13 \\times \\pi \\times ${R}^2 \\times ${h} = ${EL.sig((Math.PI * R * R * h) / 3, 5)}\\ldots`, `\\text{total} = ${p3c(V)}`] };
      }
      const l = r.int(10, 60), w = r.int(10, 40), h = r.int(10, 50), V = l * w * h;
      if (r() < 0.5) return { q: `A fish tank is a cuboid \x24${l}$ cm by \x24${w}$ cm by \x24${h}$ cm. How many litres of water does it hold when it is full?`, how: one, nums: [V / 1000], a: `${V / 1000}\\ \\text{litres}`, sol: [`V = ${l} \\times ${w} \\times ${h} = ${thou(V)}${U3('cm')}`, `${thou(V)} \\div 1000 = ${V / 1000}`] };
      return { q: `A cuboid has volume \x24${thou(V)}\\ \\text{cm}^3$. Its base is \x24${l}$ cm by \x24${w}$ cm. Find its height.`, how: one, nums: [h], a: `${h}${U('cm')}`, sol: [`\\text{base area} = ${l} \\times ${w} = ${l * w}`, `h = ${thou(V)} \\div ${l * w} = ${h}`] };
    };

    const TRIP = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [6, 8, 10], [9, 12, 15], [20, 21, 29]];
    G['ic-pyth'] = (r) => {
      const k = r.int(0, 5);
      if (k === 0) {
        if (r() < 0.4) { const [a, b, c] = r.pick(TRIP);
          return { q: `A right-angled triangle has shorter sides \x24${a}$ cm and \x24${b}$ cm. Find the length of the hypotenuse.`, how: one, nums: [c], a: `${c}${U('cm')}`, sol: [`c^2 = ${a}^2 + ${b}^2 = ${a * a} + ${b * b} = ${c * c}`, `c = \\sqrt{${c * c}} = ${c}`] }; }
        const a = r.int(3, 15), b = r.int(3, 15), c = Math.hypot(a, b);
        if (Number.isInteger(c)) return G['ic-pyth'](r);
        return { q: `A right-angled triangle has shorter sides \x24${a}$ cm and \x24${b}$ cm. Find the length of the hypotenuse, correct to 3 significant figures.`, how: sf3, nums: [c], sf: 3, a: `${p3c(c)}${U('cm')}`, sol: [`c^2 = ${a}^2 + ${b}^2 = ${a * a + b * b}`, `c = \\sqrt{${a * a + b * b}} = ${p3c(c)}`] };
      }
      if (k === 1) {
        const c = r.int(8, 20), b = r.int(3, c - 1), a = Math.sqrt(c * c - b * b);
        if (Number.isInteger(a)) return { q: `The hypotenuse of a right-angled triangle is \x24${c}$ cm and one of the other sides is \x24${b}$ cm. Find the length of the third side.`, how: one, nums: [a], a: `${a}${U('cm')}`, sol: [`a^2 = ${c}^2 - ${b}^2 = ${c * c - b * b}`, `a = ${a}`] };
        return { q: `The hypotenuse of a right-angled triangle is \x24${c}$ cm and one of the other sides is \x24${b}$ cm. Find the length of the third side, correct to 3 significant figures.`, how: sf3, nums: [a], sf: 3, a: `${p3c(a)}${U('cm')}`, sol: [`a^2 = ${c}^2 - ${b}^2 = ${c * c - b * b}`, `a = \\sqrt{${c * c - b * b}} = ${p3c(a)}`] };
      }
      if (k === 2) { const L = r.int(4, 10), d = r.int(8, (L - 1) * 5) / 10, hh = Math.sqrt(L * L - d * d);
        return { q: `A ladder \x24${L}$ m long leans against a vertical wall. Its foot is on horizontal ground, \x24${d}$ m from the wall. How far up the wall does the ladder reach? Give your answer correct to 3 significant figures.`, how: sf3, nums: [hh], sf: 3, a: `${p3c(hh)}${U('m')}`, sol: [`h^2 = ${L}^2 - ${d}^2 = ${rd(L * L - d * d, 4)}`, `h = \\sqrt{${rd(L * L - d * d, 4)}} = ${p3c(hh)}`] }; }
      if (k === 3) { const n = r.int(2, 15), e = r.int(2, 15), dir = r.pick([['north', 'east'], ['south', 'west'], ['north', 'west'], ['south', 'east']]), c = Math.hypot(n, e);
        if (Number.isInteger(c)) return { q: `A walker goes \x24${n}$ km due ${dir[0]} and then \x24${e}$ km due ${dir[1]}. How far is the walker from the starting point?`, how: one, nums: [c], a: `${c}${U('km')}`, sol: [`d^2 = ${n}^2 + ${e}^2 = ${n * n + e * e}`, `d = ${c}`] };
        return { q: `A walker goes \x24${n}$ km due ${dir[0]} and then \x24${e}$ km due ${dir[1]}. How far is the walker from the starting point? Give your answer correct to 3 significant figures.`, how: sf3, nums: [c], sf: 3, a: `${p3c(c)}${U('km')}`, sol: [`d^2 = ${n}^2 + ${e}^2 = ${n * n + e * e}`, `d = \\sqrt{${n * n + e * e}} = ${p3c(c)}`] }; }
      if (k === 4) { const b = 2 * r.int(2, 8), s = r.int(b / 2 + 1, 15), h = Math.sqrt(s * s - (b / 2) ** 2), area = r() < 0.5, v = area ? (b * h) / 2 : h;
        const st = [`\\text{The height meets the base at its midpoint: half the base is } ${b / 2}`, `h^2 = ${s}^2 - ${b / 2}^2 = ${s * s - (b * b) / 4}`, `h = \\sqrt{${s * s - (b * b) / 4}} = ${EL.sig(h, 5)}${Number.isInteger(h) ? '' : '\\ldots'}`];
        return { q: `An isosceles triangle has two sides of \x24${s}$ cm and a base of \x24${b}$ cm. Find its ${area ? 'area' : 'perpendicular height'}, correct to 3 significant figures.`, how: sf3, nums: [v], sf: 3, a: `${p3c(v)}${area ? U2('cm') : U('cm')}`,
          sol: area ? st.concat([`\\text{area} = \\tfrac12 \\times ${b} \\times ${EL.sig(h, 5)} = ${p3c(v)}`]) : st }; }
      const a = r.int(3, 12), b = r.int(3, 12), c = Math.hypot(a, b), P0 = a + b + c;
      return { q: `A right-angled triangle has shorter sides \x24${a}$ cm and \x24${b}$ cm. Find its perimeter, correct to 3 significant figures.`, how: sf3, nums: [P0], sf: 3, a: `${p3c(P0)}${U('cm')}`,
        sol: [`c^2 = ${a}^2 + ${b}^2 = ${a * a + b * b}`, `c = ${EL.sig(c, 5)}${Number.isInteger(c) ? '' : '\\ldots'}`, `\\text{perimeter} = ${a} + ${b} + ${EL.sig(c, 5)} = ${p3c(P0)}`] };
    };

    G['ic-trig'] = (r) => {
      const k = r.int(0, 5), th = r.int(15, 75), D = th * deg;
      const stem = `Triangle $ABC$ has a right angle at $B$.`;
      if (k === 0) { const h = r.int(5, 25), v = h * Math.sin(D);
        return { q: `${stem} $AC = ${h}$ cm and angle $BAC = ${th}^\\circ$. Find $BC$, correct to 3 significant figures.`, how: sf3, nums: [v], sf: 3, a: `${p3c(v)}${U('cm')}`, sol: [`\\sin ${th}^\\circ = \\dfrac{BC}{${h}}`, `BC = ${h}\\sin ${th}^\\circ = ${p3c(v)}`] }; }
      if (k === 1) { const h = r.int(5, 25), v = h * Math.cos(D);
        return { q: `${stem} $AC = ${h}$ cm and angle $BAC = ${th}^\\circ$. Find $AB$, correct to 3 significant figures.`, how: sf3, nums: [v], sf: 3, a: `${p3c(v)}${U('cm')}`, sol: [`\\cos ${th}^\\circ = \\dfrac{AB}{${h}}`, `AB = ${h}\\cos ${th}^\\circ = ${p3c(v)}`] }; }
      if (k === 2) { const a = r.int(4, 20), v = a * Math.tan(D);
        return { q: `${stem} $AB = ${a}$ cm and angle $BAC = ${th}^\\circ$. Find $BC$, correct to 3 significant figures.`, how: sf3, nums: [v], sf: 3, a: `${p3c(v)}${U('cm')}`, sol: [`\\tan ${th}^\\circ = \\dfrac{BC}{${a}}`, `BC = ${a}\\tan ${th}^\\circ = ${p3c(v)}`] }; }
      if (k === 3) { const o = r.int(3, 18);
        if (r() < 0.5) { const v = o / Math.sin(D);
          return { q: `${stem} $BC = ${o}$ cm and angle $BAC = ${th}^\\circ$. Find $AC$, correct to 3 significant figures.`, how: sf3, nums: [v], sf: 3, a: `${p3c(v)}${U('cm')}`, sol: [`\\sin ${th}^\\circ = \\dfrac{${o}}{AC}`, `AC \\times \\sin ${th}^\\circ = ${o}`, `AC = \\dfrac{${o}}{\\sin ${th}^\\circ} = ${p3c(v)}`] }; }
        const v = o / Math.tan(D);
        return { q: `${stem} $BC = ${o}$ cm and angle $BAC = ${th}^\\circ$. Find $AB$, correct to 3 significant figures.`, how: sf3, nums: [v], sf: 3, a: `${p3c(v)}${U('cm')}`, sol: [`\\tan ${th}^\\circ = \\dfrac{${o}}{AB}`, `AB \\times \\tan ${th}^\\circ = ${o}`, `AB = \\dfrac{${o}}{\\tan ${th}^\\circ} = ${p3c(v)}`] }; }
      if (k === 4) { const m = r.int(0, 2), a = r.int(3, 15), c = r.int(a + 1, a + 12);
        const [give, fn, num, den] = m === 0 ? [`$BC = ${a}$ cm and $AB = ${c}$ cm`, 'tan', a, c] : m === 1 ? [`$BC = ${a}$ cm and $AC = ${c}$ cm`, 'sin', a, c] : [`$AB = ${a}$ cm and $AC = ${c}$ cm`, 'cos', a, c];
        const v = (fn === 'tan' ? Math.atan(num / den) : fn === 'sin' ? Math.asin(num / den) : Math.acos(num / den)) / deg;
        return { q: `${stem} ${give}. Find angle $BAC$, correct to 1 decimal place.`, how: dp(1), nums: [v], dp: 1, a: `${f1c(v)}^\\circ`, sol: [`\\${fn} A = \\dfrac{${num}}{${den}}`, `A = \\${fn}^{-1}\\left(\\dfrac{${num}}{${den}}\\right) = ${f1c(v)}^\\circ`] }; }
      const n = r.int(3, 20), e = r.int(3, 20), [d1, d2] = r.pick([['north', 'east'], ['south', 'east'], ['south', 'west'], ['north', 'west']]), a = Math.atan(e / n) / deg;
      const b = d1 === 'north' ? (d2 === 'east' ? a : 360 - a) : d2 === 'east' ? 180 - a : 180 + a;
      const last = d1 === 'north' ? (d2 === 'east' ? `\\text{bearing} = ${f1c(a)}^\\circ` : `\\text{bearing} = 360^\\circ - ${f1c(a)}^\\circ`) : d2 === 'east' ? `\\text{bearing} = 180^\\circ - ${f1c(a)}^\\circ` : `\\text{bearing} = 180^\\circ + ${f1c(a)}^\\circ`;
      return { q: `A boat sails \x24${n}$ km due ${d1} from a harbour $H$, then \x24${e}$ km due ${d2} to a point $P$. Find the bearing of $P$ from $H$, correct to 1 decimal place.`, how: dp(1), nums: [b], dp: 1, a: `${brg(b)}^\\circ`,
        sol: [`\\text{angle between the ${d1} line and } HP: \\tan\\theta = \\dfrac{${e}}{${n}}`, `\\theta = ${f1c(a)}^\\circ`, `${last} = ${brg(b)}^\\circ`] };
    };

    G['ic-transform'] = (r) => {
      const k = r.int(0, 7), x = r.nz(-6, 6), y = r.nz(-6, 6);
      const ans = (X, Y, sol) => ({ how: xyHow, ordered: true, nums: [X, Y], a: pt(F(Math.round(X * 2), 2), F(Math.round(Y * 2), 2)), sol });
      if (k === 0) { if (r() < 0.5) { const a = r.int(-4, 4), X = 2 * a - x; if (X === x) return G['ic-transform'](r);
          return Object.assign({ q: `The point \x24${pt(x, y)}$ is reflected in the line ${a === 0 ? '$x = 0$ (the $y$-axis)' : `$x = ${a}\x24`}. Find the coordinates of its image.` }, ans(X, y, [`\\text{It is } ${Math.abs(x - a)} \\text{ unit${Math.abs(x - a) === 1 ? '' : 's'} from the line, so the image is the same distance on the other side}`, `(${X}, ${y})`])); }
        const b = r.int(-4, 4), Y = 2 * b - y; if (Y === y) return G['ic-transform'](r);
        return Object.assign({ q: `The point \x24${pt(x, y)}$ is reflected in the line ${b === 0 ? '$y = 0$ (the $x$-axis)' : `$y = ${b}\x24`}. Find the coordinates of its image.` }, ans(x, Y, [`\\text{It is } ${Math.abs(y - b)} \\text{ unit${Math.abs(y - b) === 1 ? '' : 's'} from the line, so the image is the same distance on the other side}`, `(${x}, ${Y})`])); }
      if (k === 1) { const m = r.int(0, 2), [X, Y, t, rule] = m === 0 ? [y, -x, '$90^\\circ$ clockwise', '(x, y) \\to (y, -x)'] : m === 1 ? [-y, x, '$90^\\circ$ anticlockwise', '(x, y) \\to (-y, x)'] : [-x, -y, 'through $180^\\circ\x24', '(x, y) \\to (-x, -y)'];
        return Object.assign({ q: `The point \x24${pt(x, y)}$ is rotated ${t} about the origin. Find the coordinates of its image.` }, ans(X, Y, [rule, `(${x}, ${y}) \\to (${X}, ${Y})`])); }
      if (k === 2) { const p = r.nz(-6, 6), q = r.nz(-6, 6);
        return Object.assign({ q: `The point \x24${pt(x, y)}$ is translated by the vector $\\begin{pmatrix} ${p} \\\\ ${q} \\end{pmatrix}$. Find the coordinates of its image.` }, ans(x + p, y + q, [`(${x} + ${p < 0 ? `(${p})` : p},\\ ${y} + ${q < 0 ? `(${q})` : q}) = (${x + p}, ${y + q})`])); }
      if (k === 3) { const s = r.pick([2, 3, 0.5]), X0 = s === 0.5 ? 2 * Math.round(x / 2) : x, Y0 = s === 0.5 ? 2 * Math.round(y / 2) : y;
        return Object.assign({ q: `The point \x24${pt(X0, Y0)}$ is enlarged with scale factor \x24${F(s * 2, 2)}$ and centre $(0, 0)$. Find the coordinates of its image.` }, ans(s * X0, s * Y0, [`\\text{Multiply each coordinate by } ${F(s * 2, 2)}`, `(${s * X0}, ${s * Y0})`])); }
      if (k === 4) { const p = r.int(-6, 6), q = r.int(-6, 6);
        if (p === 0 && q === 0) return G['ic-transform'](r);
        return { q: `A translation maps the point $A${pt(x, y)}$ onto $B${pt(x + p, y + q)}$. Find the column vector of the translation. Type the top number, then the bottom number.`, how: 'Type the top number, then the bottom number, separated by a comma.', ordered: true, nums: [p, q], a: `\\begin{pmatrix} ${p} \\\\ ${q} \\end{pmatrix}`,
          sol: [`\\text{across: } ${x + p} - ${x < 0 ? `(${x})` : x} = ${p},\\quad \\text{up: } ${y + q} - ${y < 0 ? `(${y})` : y} = ${q}`] }; }
      if (k === 5) { const [a, b] = r.pick([[2, 5], [4, 10], [3, 12], [6, 2], [8, 4], [5, 15], [4, 6], [9, 3], [6, 9], [10, 4]]);
        return { q: `A shape is enlarged. A side of length \x24${a}$ cm on the shape becomes \x24${b}$ cm on the image. Find the scale factor of the enlargement.`, how: one, nums: [b / a], a: F(b, a), sol: [`\\text{scale factor} = \\dfrac{\\text{image length}}{\\text{object length}} = \\dfrac{${b}}{${a}} = ${F(b, a)}`] }; }
      if (k === 6) { const s = r.pick([2, 3, 0.5]), cx = r.int(-3, 3), cy = r.int(-3, 3), dx = s === 0.5 ? 2 * r.int(-3, 3) : r.int(-3, 3), dy = s === 0.5 ? 2 * r.int(-3, 3) : r.int(-3, 3);
        if (!dx && !dy) return G['ic-transform'](r);
        const X = cx + s * dx, Y = cy + s * dy, S = F(s * 2, 2);
        return Object.assign({ q: `The point \x24${pt(cx + dx, cy + dy)}$ is enlarged with scale factor \x24${S}$ and centre \x24${pt(cx, cy)}$. Find the coordinates of its image.` }, ans(X, Y,
          [`\\text{from the centre to the point: } \\begin{pmatrix} ${dx} \\\\ ${dy} \\end{pmatrix}`, `${S} \\times \\begin{pmatrix} ${dx} \\\\ ${dy} \\end{pmatrix} = \\begin{pmatrix} ${s * dx} \\\\ ${s * dy} \\end{pmatrix}`, `(${cx} + ${s * dx < 0 ? `(${s * dx})` : s * dx},\\ ${cy} + ${s * dy < 0 ? `(${s * dy})` : s * dy}) = (${X}, ${Y})`])); }
      /* a rotation about a vertex of a triangle */
      const A = [r.int(-3, 3), r.int(-3, 3)], u = r.int(2, 4), v = r.int(2, 4), B = [A[0] + u, A[1]], C = [A[0], A[1] + v], m = r.int(0, 2);
      const [dx, dy] = [C[0] - A[0], C[1] - A[1]], [rx, ry, t] = m === 0 ? [dy, -dx, '$90^\\circ$ clockwise'] : m === 1 ? [-dy, dx, '$90^\\circ$ anticlockwise'] : [-dx, -dy, 'through $180^\\circ\x24'];
      const X = A[0] + rx, Y = A[1] + ry;
      return Object.assign({ q: `Triangle $ABC$ has vertices $A${pt(...A)}$, $B${pt(...B)}$ and $C${pt(...C)}$. It is rotated ${t} about $A$. Find the coordinates of the image of $C$.` }, ans(X, Y,
        [`\\text{from } A \\text{ to } C: \\begin{pmatrix} ${dx} \\\\ ${dy} \\end{pmatrix}`, `\\text{turned } ${m === 0 ? '90^\\circ \\text{ clockwise}' : m === 1 ? '90^\\circ \\text{ anticlockwise}' : '180^\\circ'}: \\begin{pmatrix} ${rx} \\\\ ${ry} \\end{pmatrix}`, `\\text{image of } C = (${X}, ${Y})`]));
    };
  }
  {
    /* ---------- IGCSE Core · Probability and Statistics (C8.1–C9.5): with replacement only, ungrouped data only ---------- */
    const cT = (head, rows) => `<table class="qt"><tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr>${rows.map((rw) => `<tr>${rw.map((c, i) => (i ? `<td>${c}</td>` : `<th>${c}</th>`)).join('')}</tr>`).join('')}</table>`;
    const cSum = (a) => a.reduce((s, v) => s + v, 0);
    /* a fraction, and its simplest form when that is different */
    const cFr = (p, q) => { const s = F(p, q); return s === `\\tfrac{${p}}{${q}}` ? s : `\\tfrac{${p}}{${q}} = ${s}`; };
    /* a number written exactly when it ends within 2 decimal places, otherwise to 1 decimal place */
    const cEx = (v) => (Math.abs(v * 100 - Math.round(v * 100)) < 1e-9 ? String(rd(v, 2)) : rd(v, 1).toFixed(1));
    const cOne1 = 'Type a number, correct to 1 decimal place.';
    const cList = (a) => a.join(',\\ ');
    /* an ordered stem-and-leaf diagram (stems are tens) with its key */
    const cSL = (vals, key) => { const st = {}; vals.forEach((v) => (st[Math.floor(v / 10)] = st[Math.floor(v / 10)] || []).push(v % 10)); const lo = Math.floor(Math.min(...vals) / 10), hi = Math.floor(Math.max(...vals) / 10), rows = [];
      for (let s = lo; s <= hi; s++) rows.push(`${s} & ${(st[s] || []).sort((a, b) => a - b).join('\\ ')}`);
      return `$$\\begin{array}{r|l} ${rows.join(' \\\\ ')} \\end{array}$$ Key: $${key[0]} \\mid ${key[1]}$ means $${key[0] * 10 + key[1]}$.`; };
    const cPrime = (n) => { if (n < 2) return false; for (let k = 2; k * k <= n; k++) if (n % k === 0) return false; return true; };

    G['ic-prob'] = (r) => {
      const m = r.int(0, 6);
      if (m === 0) {
        const n = [r.int(2, 9), r.int(2, 9), r.int(1, 8)], N = cSum(n), k = r.int(0, 2), c = ['red', 'blue', 'green'][k];
        return { q: `A bag contains $${n[0]}$ red, $${n[1]}$ blue and $${n[2]}$ green counters only. A counter is taken at random. Find the probability that it is ${c}.`, how: one, nums: [n[k] / N], a: F(n[k], N),
          sol: [`\\text{total} = ${n[0]} + ${n[1]} + ${n[2]} = ${N}`, `\\text{probability} = ${cFr(n[k], N)}`] };
      }
      if (m === 1) {
        const k = r.int(3, 17) * 5 + r.pick([0, 0, 2, 3]), pc = r() < 0.35, c = r.pick(['blue', 'red', 'a six', 'late', 'rain']);
        const what = c === 'late' ? ['a bus is late', 'the bus is not late'] : c === 'rain' ? ['it rains tomorrow', 'it does not rain tomorrow'] : c === 'a six' ? ['a biased dice lands on a six', 'it does not land on a six'] : [`a counter taken from a bag is ${c}`, `the counter is not ${c}`];
        if (pc) return { q: `The probability that ${what[0]} is $${k}\\%$. Find the probability that ${what[1]}. Give your answer as a percentage.`, how: 'Type the percentage as a number, e.g. 35.', nums: [100 - k], a: `${100 - k}\\%`, sol: [`100\\% - ${k}\\% = ${100 - k}\\%`] };
        return { q: `The probability that ${what[0]} is $${rd(k / 100, 2)}$. Find the probability that ${what[1]}.`, how: one, nums: [(100 - k) / 100], a: String(rd((100 - k) / 100, 2)), sol: [`1 - ${rd(k / 100, 2)} = ${rd((100 - k) / 100, 2)}`] };
      }
      if (m === 2) {
        if (r() < 0.5) {
          const N = r.pick([60, 120, 150, 240, 300, 600]), e = r.pick([[`a ${r.pick(['two', 'three', 'five'])}`, 1], ['an even number', 3], ['a number greater than 4', 2], ['a number less than 3', 2]]);
          return { q: `A fair dice is rolled $${N}$ times. How many times would you expect it to land on ${e[0]}?`, how: one, nums: [(N * e[1]) / 6], a: String((N * e[1]) / 6), d: 1,
            sol: [`\\text{probability} = \\tfrac{${e[1]}}{6}${e[1] > 1 ? ` = ${F(e[1], 6)}` : ''}`, `${N} \\times ${F(e[1], 6)} = ${(N * e[1]) / 6}`] };
        }
        const k = r.int(12, 19) * 5, N = r.pick([200, 300, 400, 500, 800, 1000]), [thing, does, doo] = r.pick([['seed', 'grows', 'grow'], ['light bulb', 'works', 'work'], ['plant', 'flowers', 'flower'], ['egg', 'hatches', 'hatch']]);
        return { q: `The probability that a ${thing} ${does} is $${rd(k / 100, 2)}$. There are $${N}$ ${thing}s. Find the expected number that ${doo}.`, how: one, nums: [(k * N) / 100], a: String((k * N) / 100), d: 1,
          sol: [`\\text{expected number} = ${N} \\times ${rd(k / 100, 2)} = ${(k * N) / 100}`] };
      }
      if (m === 3) {
        const T = r.pick([40, 50, 80, 100, 200]), f = [r.int(T / 10, T / 4), r.int(T / 10, T / 4), r.int(T / 10, T / 4)]; f.push(T - cSum(f));
        const cols = ['Red', 'Blue', 'Green', 'Yellow'], k = r.int(0, 3), tbl = cT(['Colour', ...cols], [['Frequency', ...f]]);
        if (r() < 0.45) return { q: `A spinner is spun $${T}$ times. The results are shown in the table.${tbl}Find the relative frequency of ${cols[k].toLowerCase()}.`, how: one, nums: [f[k] / T], a: F(f[k], T), d: 1,
          sol: [`\\text{relative frequency} = ${cFr(f[k], T)}`] };
        const x = r.pick([2, 3, 4, 5, 10]), M = T * x;
        return { q: `A spinner is spun $${T}$ times. The results are shown in the table.${tbl}The spinner is spun another $${M}$ times. Use the results to estimate how many times it will land on ${cols[k].toLowerCase()}.`, how: one, nums: [f[k] * x], a: String(f[k] * x), d: 2,
          sol: [`\\text{relative frequency of ${cols[k].toLowerCase()}} = \\tfrac{${f[k]}}{${T}}`, `${M} \\times \\tfrac{${f[k]}}{${T}} = ${f[k] * x}`] };
      }
      if (m === 4) {
        const kind = r.int(0, 2);
        for (let t = 0; t < 60; t++) {
          const u = r.int(1, 8) * 5, a1 = r.int(1, 8) * 5, a2 = kind === 0 ? r.int(1, 8) * 5 : 100 - a1 - (kind + 1) * u, a3 = kind === 0 ? 100 - a1 - a2 - u : 0;
          if (a2 < 5 || (kind === 0 && a3 < 5)) continue;
          const p = (v) => rd(v / 100, 2), x = p(u);
          if (kind === 0) return { q: `A spinner can land on A, B, C or D.${cT(['Letter', 'A', 'B', 'C', 'D'], [['Probability', p(a1), p(a2), p(a3), '']])}Find the probability that it lands on D.`, how: one, nums: [u / 100], a: String(x), d: 1,
            sol: [`\\text{The probabilities add up to } 1`, `1 - (${p(a1)} + ${p(a2)} + ${p(a3)}) = ${x}`] };
          const k = kind + 1, s2 = kind === 1 ? ['x', 'x'] : ['x', '2x'];
          return { q: `A spinner can land on A, B, C or D.${kind === 1 ? ' It is equally likely to land on C or D.' : ''}${cT(['Letter', 'A', 'B', 'C', 'D'], [['Probability', p(a1), p(a2), `$${s2[0]}$`, `$${s2[1]}$`]])}Find the value of $x$.`, how: one, nums: [u / 100], a: `x = ${x}`, d: 2,
            sol: [`${p(a1)} + ${p(a2)} + ${s2[0]} + ${s2[1]} = 1`, `${k}x = 1 - ${p(a1 + a2)} = ${p(k * u)}`, `x = ${p(k * u)} \\div ${k} = ${x}`] };
        }
        return G['ic-prob'](r);
      }
      if (m === 5) {
        const N = r.pick([10, 12, 15, 20, 25, 30]), ks = [['a prime number', cPrime], ['a multiple of 3', (n) => n % 3 === 0], ['a square number', (n) => Number.isInteger(Math.sqrt(n))], ['an odd number', (n) => n % 2 === 1], ['a multiple of 4', (n) => n % 4 === 0]];
        const [w, f] = r.pick(ks), hit = []; for (let n = 1; n <= N; n++) if (f(n)) hit.push(n);
        return { q: `$${N}$ cards are numbered from $1$ to $${N}$. One card is taken at random. Find the probability that the number on it is ${w}.`, how: one, nums: [hit.length / N], a: F(hit.length, N),
          sol: [`${hit.join(',\\ ')}: \\ ${hit.length} \\text{ cards}`, `\\text{probability} = ${cFr(hit.length, N)}`] };
      }
      const N = r.pick([20, 24, 30, 36, 40, 48, 60]), dn = r.pick([3, 4, 5, 6, 8, 10, 12].filter((d) => N % d === 0)), nn = r.int(1, dn - 1);
      if (EL.gcd(nn, dn) !== 1) return G['ic-prob'](r);
      return { q: `A box contains $${N}$ pens. A pen is taken at random. The probability that it is black is $\\tfrac{${nn}}{${dn}}$. How many black pens are in the box?`, how: one, nums: [(N * nn) / dn], a: String((N * nn) / dn), d: 1,
        sol: [`\\tfrac{${nn}}{${dn}} \\times ${N} = ${(N * nn) / dn}`] };
    };

    G['ic-combined'] = (r) => {
      const m = r.int(0, 6);
      if (m === 0 || m === 1) {
        const A = r.pick([4, 6, 6]), B = r.pick([4, 5, 6]), out = []; for (let i = 1; i <= A; i++) for (let j = 1; j <= B; j++) out.push([i, j]);
        const dev = A === 6 && B === 6 ? 'Two fair dice are rolled' : `A fair spinner numbered $1$ to $${A}$ and a fair spinner numbered $1$ to $${B}$ are both spun`;
        let w, f;
        if (m === 0) { const s = r.int(3, A + B - 1); w = `the total is $${s}$`; f = ([i, j]) => i + j === s; }
        else { const k = r.int(0, 3), s = r.int(Math.max(4, A + B - 6), A + B - 2);
          [w, f] = [[`the total is more than $${s}$`, ([i, j]) => i + j > s], ['both numbers are the same', ([i, j]) => i === j], ['both numbers are odd', ([i, j]) => i % 2 === 1 && j % 2 === 1], ['the product of the two numbers is even', ([i, j]) => (i * j) % 2 === 0]][k]; }
        const hit = out.filter(f), list = hit.length <= 8 ? hit.map(([i, j]) => `(${i}, ${j})`).join(',\\ ') + `: \\ ${hit.length} \\text{ outcomes}` : `\\text{counting on the sample space diagram: } ${hit.length} \\text{ outcomes}`;
        return { q: `${dev}. Find the probability that ${w}.`, how: one, nums: [hit.length / (A * B)], a: F(hit.length, A * B),
          sol: [`${A} \\times ${B} = ${A * B} \\text{ equally likely outcomes}`, list, `\\text{probability} = ${cFr(hit.length, A * B)}`] };
      }
      if (m === 2) {
        const [w, k] = r.pick([['a six', 1], ['an even number', 3], ['a number less than 3', 2], ['a square number', 2], ['a prime number', 3]]), h = r.pick(['a head', 'a tail']);
        return { q: `A fair coin is thrown and a fair dice is rolled. Find the probability of getting ${h} and ${w}.`, how: one, nums: [k / 12], a: F(k, 12),
          sol: [`\\tfrac12 \\times ${F(k, 6)}`, `= ${F(k, 12)}`] };
      }
      if (m === 3) {
        const R0 = r.int(2, 8), B0 = r.int(2, 8), N = R0 + B0;
        if (r() < 0.5) return { q: `A bag contains $${R0}$ red and $${B0}$ blue beads. A bead is taken at random and replaced. A second bead is then taken at random. Find the probability that both beads are red.`, how: one, nums: [(R0 * R0) / (N * N)], a: F(R0 * R0, N * N),
          sol: [`\\tfrac{${R0}}{${N}} \\times \\tfrac{${R0}}{${N}}`, `= ${cFr(R0 * R0, N * N)}`] };
        return { q: `A bag contains $${R0}$ red and $${B0}$ blue beads. A bead is taken at random and replaced. A second bead is then taken at random. Find the probability that the two beads are the same colour.`, how: one, nums: [(R0 * R0 + B0 * B0) / (N * N)], a: F(R0 * R0 + B0 * B0, N * N),
          sol: [`\\text{both red: } \\tfrac{${R0}}{${N}} \\times \\tfrac{${R0}}{${N}} = \\tfrac{${R0 * R0}}{${N * N}}`, `\\text{both blue: } \\tfrac{${B0}}{${N}} \\times \\tfrac{${B0}}{${N}} = \\tfrac{${B0 * B0}}{${N * N}}`, `\\tfrac{${R0 * R0}}{${N * N}} + \\tfrac{${B0 * B0}}{${N * N}} = ${cFr(R0 * R0 + B0 * B0, N * N)}`] };
      }
      if (m === 4) {
        const C = r.pick([
          { k: [1, 4], stem: (p) => `The probability that a train is late on any day is $${p}$, independently of other days.`, w: ['the train is late on both of two days', 'the train is on time on both of two days', 'the train is late on exactly one of two days'], ev: ['late', 'on time'] },
          { k: [2, 4], stem: (p) => `The probability that it rains on any day is $${p}$, independently of other days.`, w: ['it rains on both of two days', 'it is dry on both of two days', 'it rains on exactly one of two days'], ev: ['rain', 'dry'] },
          { k: [6, 9], stem: (p) => `A footballer takes two penalties. The probability that the footballer scores a penalty is $${p}$, and the two penalties are independent.`, w: ['the footballer scores both penalties', 'the footballer scores neither penalty', 'the footballer scores exactly one of the penalties'], ev: ['scores', 'misses'] }]);
        const p = r.int(C.k[0], C.k[1]) / 10, q = rd(1 - p, 1), t = r.int(0, 2), st = C.stem(p);
        if (t === 0) return { q: `${st} Find the probability that ${C.w[0]}.`, how: one, nums: [p * p], a: String(rd(p * p, 2)), sol: [`${p} \\times ${p} = ${rd(p * p, 2)}`] };
        if (t === 1) return { q: `${st} Find the probability that ${C.w[1]}.`, how: one, nums: [q * q], a: String(rd(q * q, 2)), sol: [`\\text{probability ${C.ev[1]}} = 1 - ${p} = ${q}`, `${q} \\times ${q} = ${rd(q * q, 2)}`] };
        return { q: `${st} Find the probability that ${C.w[2]}.`, how: one, nums: [2 * p * q], a: String(rd(2 * p * q, 2)),
          sol: [`\\text{${C.ev[0]} then ${C.ev[1]}: } ${p} \\times ${q} = ${rd(p * q, 2)}`, `\\text{${C.ev[1]} then ${C.ev[0]}: } ${q} \\times ${p} = ${rd(p * q, 2)}`, `${rd(p * q, 2)} + ${rd(p * q, 2)} = ${rd(2 * p * q, 2)}`] };
      }
      if (m === 5) {
        const a = r.int(3, 15), b = r.int(2, 10), c = r.int(3, 15), n = r.int(2, 10), N = a + b + c + n, [S1, S2] = r.pick([['football', 'tennis'], ['a cat', 'a dog'], ['French', 'Spanish']]), k = r.int(0, 3);
        const verb = S1 === 'football' ? 'play' : S1 === 'a cat' ? 'have' : 'study', v3 = { play: 'plays', have: 'has', study: 'studies' }[verb];
        const w = [[`${v3} both`, b], [`${v3} ${S1} or ${S2} or both`, a + b + c], [`${v3} neither`, n], [`${v3} exactly one of them`, a + c]][k];
        return { q: `A Venn diagram shows $${N}$ students. $${a}$ ${verb} ${S1} only, $${b}$ ${verb} both ${S1} and ${S2}, $${c}$ ${verb} ${S2} only and $${n}$ ${verb} neither. A student is chosen at random. Find the probability that the student ${w[0]}.`, how: one, nums: [w[1] / N], a: F(w[1], N),
          sol: [`${a} + ${b} + ${c} + ${n} = ${N} \\text{ students}`, `\\text{probability} = ${cFr(w[1], N)}`] };
      }
      const N = r.pick([30, 32, 40]), both = r.int(3, 8), A = both + r.int(4, 12), B = both + r.int(4, 10), nei = N - (A + B - both); if (nei < 1) return G['ic-combined'](r);
      return { q: `There are $${N}$ students in a class. $${A}$ have a pet dog, $${B}$ have a pet cat and $${both}$ have both. A student is chosen at random. Find the probability that the student has neither a dog nor a cat.`, how: one, nums: [nei / N], a: F(nei, N),
        sol: [`\\text{dog only} = ${A} - ${both} = ${A - both},\\quad \\text{cat only} = ${B} - ${both} = ${B - both}`, `\\text{neither} = ${N} - ${A - both} - ${both} - ${B - both} = ${nei}`, `\\text{probability} = ${cFr(nei, N)}`] };
    };

    G['ic-averages'] = (r) => {
      const m = r.int(0, 7);
      if (m === 0) {
        const n = r.pick([4, 5, 5, 8]), L = Array.from({ length: n }, () => r.int(2, 30)), S = cSum(L);
        return { q: `Find the mean of these numbers: $${cList(L)}$.`, how: one, nums: [S / n], a: String(rd(S / n, 4)),
          sol: [`\\text{total} = ${L.join(' + ')} = ${S}`, `\\text{mean} = \\dfrac{${S}}{${n}} = ${rd(S / n, 4)}`] };
      }
      if (m === 1) {
        const n = r.int(6, 9), L = Array.from({ length: n }, () => r.int(1, 40)), O = [...L].sort((a, b) => a - b), med = n % 2 ? O[(n - 1) / 2] : (O[n / 2 - 1] + O[n / 2]) / 2;
        return { q: `Find the median of these numbers: $${cList(L)}$.`, how: one, nums: [med], a: String(med),
          sol: [`\\text{in order: } ${cList(O)}`, n % 2 ? `\\text{the middle (${(n + 1) / 2}\\text{th}) value} = ${med}` : `\\text{median} = \\dfrac{${O[n / 2 - 1]} + ${O[n / 2]}}{2} = ${med}`] };
      }
      if (m === 2) {
        const n = r.int(7, 10), temp = r() < 0.5, L = Array.from({ length: n }, () => (temp ? r.int(-6, 15) : r.int(2, 60))), hi = Math.max(...L), lo = Math.min(...L);
        return { q: temp ? `The midnight temperatures, in $^\\circ$C, on ${n} days were: $${cList(L)}$. Find the range.` : `Find the range of these numbers: $${cList(L)}$.`, how: one, nums: [hi - lo], a: String(hi - lo),
          sol: [`\\text{largest} - \\text{smallest} = ${hi} - ${lo < 0 ? `(${lo})` : lo} = ${hi - lo}`] };
      }
      if (m === 3) {
        const [thing, unit, x0] = r.pick([['goals scored in some football matches', 'Goals', 0], ['people in some cars', 'People', 1], ['pets owned by some students', 'Pets', 0], ['books read last month by some students', 'Books', 0]]);
        const xs = [0, 1, 2, 3, 4].map((v) => v + x0), fs = xs.map(() => r.int(1, 12)), N = cSum(fs), S = cSum(xs.map((x, i) => x * fs[i]));
        const exact = Math.abs((S / N) * 100 - Math.round((S / N) * 100)) < 1e-9;
        return { q: `The table shows the numbers of ${thing}.${cT([unit, ...xs], [['Frequency', ...fs]])}Calculate the mean.${exact ? '' : ' Give your answer correct to 1 decimal place.'}`, how: exact ? one : cOne1, nums: [S / N], a: cEx(S / N),
          sol: [`\\text{total} = ${xs.map((x, i) => `${x} \\times ${fs[i]}`).join(' + ')} = ${S}`, `\\text{number of values} = ${fs.join(' + ')} = ${N}`, `\\text{mean} = \\dfrac{${S}}{${N}} = ${cEx(S / N)}`] };
      }
      if (m === 4) {
        const xs = [1, 2, 3, 4, 5, 6], fs = xs.map(() => r.int(1, 9)), N = cSum(fs), cf = []; fs.reduce((s, f, i) => (cf[i] = s + f), 0);
        const at = (k) => xs[cf.findIndex((c) => c >= k)], med = N % 2 ? at((N + 1) / 2) : (at(N / 2) + at(N / 2 + 1)) / 2;
        return { q: `The table shows the scores when a dice was rolled $${N}$ times.${cT(['Score', ...xs], [['Frequency', ...fs]])}Find the median score.`, how: one, nums: [med], a: String(med),
          sol: [N % 2 ? `\\text{the median is the } \\tfrac{${N} + 1}{2} = ${(N + 1) / 2}\\text{th value}` : `\\text{the median is halfway between the } ${N / 2}\\text{th and } ${N / 2 + 1}\\text{th values}`, `\\text{running totals: } ${cf.join(',\\ ')}`, `\\text{median} = ${med}`] };
      }
      if (m === 5) {
        const n = r.int(4, 6), M = r.int(5, 20), L = Array.from({ length: n - 1 }, () => r.int(Math.max(1, M - 8), M + 8)), miss = n * M - cSum(L);
        if (miss < 1 || miss > 40) return G['ic-averages'](r);
        return { q: `The mean of ${n} numbers is $${M}$. ${['', '', '', 'Three', 'Four', 'Five'][n - 1]} of the numbers are $${cList(L)}$. Find the other number.`, how: one, nums: [miss], a: String(miss),
          sol: [`\\text{total of all ${n}} = ${n} \\times ${M} = ${n * M}`, `\\text{total of the other ${n - 1}} = ${cSum(L)}`, `${n * M} - ${cSum(L)} = ${miss}`] };
      }
      if (m === 6) {
        const a = r.int(4, 15), b = r.int(4, 15), c = r.int(4, 15), d = r.int(4, 15), [R1, R2, C1, C2] = r.pick([['Boys', 'Girls', 'Walk', 'Bus'], ['Year 10', 'Year 11', 'Football', 'Tennis'], ['Adults', 'Children', 'Tea', 'Coffee']]), k = r.int(0, 3);
        const cells = [[a, b, a + b], [c, d, c + d], [a + c, b + d, a + b + c + d]], [hr, hc] = [[0, 0], [0, 1], [1, 0], [1, 1]][k], ans = cells[hr][hc], rowT = cells[hr][2], other = cells[hr][1 - hc];
        const show = cells.map((row, i) => row.map((v, j) => (i === hr && j === hc ? '?' : i === 1 - hr && j === hc ? '' : v)));
        return { q: `The two-way table shows some information about a group of people.${cT(['', C1, C2, 'Total'], [[R1, ...show[0]], [R2, ...show[1]], ['Total', ...show[2]]])}Find the missing number marked ?.`, how: one, nums: [ans], a: String(ans),
          sol: [`\\text{row total} - \\text{other number in the row} = ${rowT} - ${other} = ${ans}`] };
      }
      const xs = [0, 1, 2, 3, 4, 5], fs = xs.map(() => r.int(1, 14)), mx = Math.max(...fs);
      if (fs.filter((f) => f === mx).length > 1) return G['ic-averages'](r);
      const mode = xs[fs.indexOf(mx)];
      return { q: `The table shows the numbers of brothers and sisters that some students have.${cT(['Number', ...xs], [['Frequency', ...fs]])}Write down the mode.`, how: one, nums: [mode], a: String(mode),
        sol: [`\\text{the highest frequency is } ${mx}`, `\\text{mode} = ${mode}`] };
    };

    G['ic-charts'] = (r) => {
      const m = r.int(0, 6);
      if (m === 0 || m === 1) {
        for (let t = 0; t < 50; t++) {
          const N = r.pick([20, 24, 30, 36, 40, 45, 60, 72, 90, 120, 180]), f = r.int(1, Math.floor(N / 2)), ang = (f * 360) / N;
          if (!Number.isInteger(ang)) continue;
          const [what, grp] = r.pick([['travel to school by bus', 'students'], ['chose red as their favourite colour', 'people'], ['have a dog', 'families'], ['play football', 'students']]);
          if (m === 0) return { q: `In a survey of $${N}$ ${grp}, $${f}$ ${what}. This is shown in a pie chart. Find the sector angle for the ${grp} who ${what}.`, how: 'Type the angle in degrees.', nums: [ang], a: `${ang}^\\circ`, d: 1,
            sol: [`\\dfrac{${f}}{${N}} \\times 360^\\circ = ${ang}^\\circ`] };
          return { q: `A pie chart shows the results of a survey of $${N}$ ${grp}. The sector for the ${grp} who ${what} has an angle of $${ang}^\\circ$. How many of the ${grp} ${what}?`, how: one, nums: [f], a: String(f), d: 1,
            sol: [`\\dfrac{${ang}}{360} \\times ${N} = ${f}`] };
        }
        return G['ic-charts'](r);
      }
      if (m === 2) {
        const A = r.pick([20, 24, 30, 36, 40, 45, 60, 72, 90]), k = r.int(2, 12), P0 = (A / EL.gcd(A, 360)) * k, tot = (P0 * 360) / A;
        return { q: `In a pie chart, a sector of angle $${A}^\\circ$ represents $${P0}$ people. How many people does the whole pie chart represent?`, how: one, nums: [tot], a: String(tot),
          sol: [`360 \\div ${A} = ${360 / A}`, `${P0} \\times ${360 / A} = ${tot}`] };
      }
      if (m === 3) {
        const k = r.pick([2, 4, 6, 8, 10, 20]), w = r.int(1, 6), half = r() < 0.6, item = r.pick(['cars', 'books', 'ice creams', 'letters']), n = w * k + (half ? k / 2 : 0);
        if (r() < 0.5) return { q: `In a pictogram, one whole symbol represents $${k}$ ${item}. One row has $${w}$ whole symbol${w > 1 ? 's' : ''}${half ? ' and a half symbol' : ''}. How many ${item} does the row represent?`, how: one, nums: [n], a: String(n), d: 1,
          sol: [`${w} \\times ${k}${half ? ` + ${k / 2}` : ''} = ${n}`] };
        return { q: `In a pictogram, one whole symbol represents $${k}$ ${item}. How many symbols are needed to show $${n}$ ${item}?`, how: one, nums: [n / k], a: String(n / k), d: 1,
          sol: [`${n} \\div ${k} = ${n / k}`] };
      }
      if (m === 4) {
        const n = r.pick([11, 13, 15]), lo = r.int(1, 4) * 10, vals = Array.from({ length: n }, () => r.int(lo, lo + 39)).sort((a, b) => a - b), key = [Math.floor(vals[1] / 10), vals[1] % 10];
        if (r() < 0.5) return { q: `The stem-and-leaf diagram shows the marks of $${n}$ students. ${cSL(vals, key)} Find the median mark.`, how: one, nums: [vals[(n - 1) / 2]], a: String(vals[(n - 1) / 2]),
          sol: [`\\tfrac{${n} + 1}{2} = ${(n + 1) / 2}, \\text{ so the median is the } ${(n + 1) / 2}\\text{th mark}`, `\\text{median} = ${vals[(n - 1) / 2]}`] };
        return { q: `The stem-and-leaf diagram shows the marks of $${n}$ students. ${cSL(vals, key)} Find the range of the marks.`, how: one, nums: [vals[n - 1] - vals[0]], a: String(vals[n - 1] - vals[0]),
          sol: [`${vals[n - 1]} - ${vals[0]} = ${vals[n - 1] - vals[0]}`] };
      }
      if (m === 5) {
        const xs = [0, 1, 2, 3, 4, 5], fs = xs.map(() => r.int(1, 12)), c = r.int(1, 3), more = cSum(fs.slice(c + 1)), N = cSum(fs), tbl = cT(['Number of visits', ...xs], [['Frequency', ...fs]]);
        if (r() < 0.5) return { q: `The frequency table shows the number of times some students went to the cinema last month.${tbl}How many students went more than ${c === 1 ? 'once' : c === 2 ? 'twice' : '3 times'}?`, how: one, nums: [more], a: String(more), d: 1,
          sol: [`${fs.slice(c + 1).join(' + ')} = ${more}`] };
        return { q: `The frequency table shows the number of times some students went to the cinema last month.${tbl}How many students are in the survey?`, how: one, nums: [N], a: String(N), d: 1,
          sol: [`${fs.join(' + ')} = ${N}`] };
      }
      const a = r.int(5, 20), b = r.int(5, 20), c = r.int(5, 20), grp = r.pick(['Year 9', 'Year 10', 'Year 11']), k = r.int(0, 2);
      return { q: `A composite bar chart shows how the students in ${grp} travel to school. The bar for ${grp} is split into three parts: walk from $0$ to $${a}$, bus from $${a}$ to $${a + b}$, and car from $${a + b}$ to $${a + b + c}$. How many of these students travel ${['on foot', 'by bus', 'by car'][k]}?`, how: one, nums: [[a, b, c][k]], a: String([a, b, c][k]), d: 1,
        sol: [k === 0 ? `${a} - 0 = ${a}` : k === 1 ? `${a + b} - ${a} = ${b}` : `${a + b + c} - ${a + b} = ${c}`] };
    };

    G['ic-scatter'] = (r) => {
      const m = r.pick([0, 0, 1, 2]);
      if (m === 2) {
        const n = r.int(7, 8), up = r() < 0.5, step = r.pick([2, 5]), xs = Array.from({ length: n }, (_, i) => 10 + i * step), ys = xs.map((x) => (up ? 20 + 2 * x : 150 - 2 * x) + r.int(-3, 3)), k = r.int(1, n - 2);
        ys[k] += r.pick([-1, 1]) * r.int(30, 40);
        return { q: `The table shows some values of $x$ and $y$.${cT(['$x$', ...xs], [['$y$', ...ys]])}On a scatter diagram, one point does not follow the trend of the others. Write down its value of $x$.`, how: one, nums: [xs[k]], a: String(xs[k]), d: 1,
          sol: [`\\text{The other points show ${up ? 'positive' : 'negative'} correlation: } y \\text{ ${up ? 'increases' : 'decreases'} steadily as } x \\text{ increases}`, `(${xs[k]}, ${ys[k]}) \\text{ is far from this trend, so } x = ${xs[k]}`] };
      }
      const C = r.pick([
        { who: 'Some students recorded the number of hours, $x$, they revised and their test mark, $y$.', g: [3, 4, 5, 6], c: [15, 40], X: [1, 9] },
        { who: 'A café recorded the midday temperature, $x$ $^\\circ$C, and the number of ice creams sold, $y$, on some days.', g: [4, 5, 6, 8], c: [-40, -10], X: [16, 30] },
        { who: 'The age, $x$ years, and the value, $y$ dollars, of some cars were recorded.', g: [-900, -800, -750, -600], c: [18, 24], X: [1, 9], big: 500 },
        { who: 'Some students recorded the time, $x$ hours, they spent playing computer games and the number of hours they slept, $y$, one night.', g: [-0.5], c: [9, 10], X: [1, 5], half: true }]);
      const g = r.pick(C.g), c0 = r.int(C.c[0], C.c[1]) * (C.big || 1), lin = `y = ${g}x ${c0 < 0 ? '-' : '+'} ${Math.abs(c0)}`;
      const x = C.half ? r.int(C.X[0] * 2, C.X[1] * 2) / 2 : r.int(C.X[0], C.X[1]), y = rd(g * x + c0, 2);
      if (m === 0) return { q: `${C.who} The equation of the line of best fit is $${lin}$. Use it to estimate $y$ when $x = ${x}$.`, how: one, nums: [y], a: String(y), d: 1,
        sol: [`y = ${g} \\times ${x} ${c0 < 0 ? '-' : '+'} ${Math.abs(c0)} = ${y}`] };
      return { q: `${C.who} The equation of the line of best fit is $${lin}$. Use it to estimate $x$ when $y = ${y}$.`, how: one, nums: [x], a: String(x), d: 2,
        sol: [`${y} = ${g}x ${c0 < 0 ? '-' : '+'} ${Math.abs(c0)}`, `${g}x = ${y} ${c0 < 0 ? '+' : '-'} ${Math.abs(c0)} = ${rd(y - c0, 2)}`, `x = ${rd(y - c0, 2)} \\div ${g < 0 ? `(${g})` : g} = ${x}`] };
    };
  }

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

  /* an answer rounded to the precision asked for keeps its trailing zeros: 3.10 to 2 decimal places, not 3.1.
     Only the number that ends an answer or a step changes (the result after an equals sign, before any units), and
     only when it was rounded: an exact answer such as x = -3 may be given exactly, as on a mark scheme. */
  const shown = (w, o) => { const v = Math.abs(w); if (o.dp != null) return EL.round(v, o.dp).toFixed(o.dp); const s = v.toPrecision(o.sf); return /e/.test(s) ? null : s; };
  const padAns = (t, o, step) => {
    if (typeof t !== 'string' || (o.dp == null && !o.sf) || !Array.isArray(o.nums)) return t;
    const want = o.nums.filter(Number.isFinite).map((w) => ({ w: Math.abs(w), s: shown(w, o) })).filter((x) => x.s);
    if (!want.length) return t;
    const end = step ? /(?<![\w.^_{\\(])(\d+(?:\.\d+)?)((?:\s|\\ |\^\\circ|°|\\%|\\text\{[^}]*\}|\^\{?-?\d+\}?|\\right\)|\))*)$/ : /(?<![\w.^_{\\])(\d+(?:\.\d+)?)((?:\s|\\ |\^\\circ|°|\\%|\\text\{[^}]*\}|\^\{?-?\d+\}?|\\right\)|\))*)$/;
    return t.split(/(,|;|\\text\{ (?:or|and) \}|\\quad|\\qquad)/).map((seg) => {
      if (step && !/=|\\approx/.test(seg) && !/^(?:\s|\\ |-|\\text\{[^}]*\})*\d+(?:\.\d+)?[^\d]*$/.test(seg)) return seg;
      return seg.replace(end, (m, num, tail) => {
        const v = +num, hit = want.find((x) => Math.abs(v - +x.s) <= 1e-9 * Math.max(1, v) && x.s.length > num.length && Math.abs(v - x.w) > 1e-9 * Math.max(1, x.w));
        return hit ? hit.s + tail : m;
      });
    }).join('');
  };
  EL.padAns = padAns;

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
      o.a = padAns(o.a, o); if (Array.isArray(o.sol)) o.sol = o.sol.map((l) => padAns(l, o, true));
      return o;
    };
  });
})();
